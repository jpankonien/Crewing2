/*
 * Runs backend/crew-backend.js for one request against the crewdb tables in Postgres.
 *
 *   1. open a transaction (and take a lock for anything that writes)
 *   2. load every table into memory as rows (header row first)
 *   3. run the backend's handle_(request) with the local adapters (adapters.js)
 *   4. write back only the tables that changed, plus codes/settings
 *   5. commit, then have Supabase Auth email any sign-in / join codes
 *
 * Email: the backend decides WHO gets a code (only Active roster members for sign-in,
 * anyone for a join request, with its rate limits). Supabase Auth sends and checks the
 * actual code. Other notices (e.g. "you are approved") are not emailed.
 */
import { makeServices } from './adapters.js';
import { makeBackend } from './backend.js';

export const TABLES = [
  ['Master Schedule', 'master_schedule'], ['Master Key Columns', 'master_key_columns'], ['Sports', 'sports'],
  ['Positions', 'positions'], ['Camera Positions', 'camera_positions'], ['Equipment', 'equipment'],
  ['Default Schedule', 'default_schedule'], ['Locations', 'locations'], ['Roster', 'roster'],
  ['Game Positions', 'game_positions'], ['Game POV Cameras', 'game_pov_cameras'], ['Game Schedule', 'game_schedule'],
  ['Game Strike', 'game_strike'], ['Availability', 'availability'], ['Change Log', 'change_log']
];
const TABLE_OF = Object.fromEntries(TABLES);

// Actions that change data (tabs, sign-in codes or rate limits) run one at a time.
const WRITE_ACTIONS = new Set(['setAvailability', 'saveGame', 'setLock', 'approve',
  'requestCode', 'verifyCode', 'requestJoin', 'verifyJoin']);
const LOCK_KEY = 7428101;

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());

async function loadState(tx, withLock) {
  if (withLock) await tx.unsafe('select pg_advisory_xact_lock($1)', [LOCK_KEY]);
  const cols = await tx.unsafe(
    `select table_name, array_agg(column_name::text order by ordinal_position) as cols
       from information_schema.columns where table_schema = 'crewdb' group by table_name`);
  const headerOf = {};
  cols.forEach((r) => { headerOf[r.table_name] = r.cols.filter((c) => c !== '_row'); });

  const selects = TABLES.map(([, t]) =>
    `(select coalesce(json_agg(x order by x._row), '[]'::json) from crewdb.${t} x) as ${t}`).join(',\n');
  const [data] = await tx.unsafe(`select ${selects}`);

  const sheets = {};
  for (const [tab, t] of TABLES) {
    const header = headerOf[t];
    if (!header) continue;                          // table missing -> reported as a setup problem
    const rows = (typeof data[t] === 'string' ? JSON.parse(data[t]) : data[t]) || [];
    sheets[tab] = [header.slice()].concat(rows.map((r) => header.map((h) => (r[h] == null ? '' : r[h]))));
  }
  const props = {};
  (await tx.unsafe('select key, value from crewdb.app_props')).forEach((r) => { props[r.key] = r.value; });
  const cache = {};
  (await tx.unsafe(`select key, value, (extract(epoch from expires_at) * 1000)::float8 as exp
                      from crewdb.app_cache where expires_at > now()`))
    .forEach((r) => { cache[r.key] = { v: r.value, exp: Number(r.exp) }; });
  const mk = 'mailcount:' + today();
  return { sheets, props, cache, mailCount: Number((cache[mk] || {}).v || 0), mailKey: mk };
}

async function insertRows(tx, table, header, rows) {
  const width = header.length;
  for (let i = 0; i < rows.length; i += 1000) {
    const chunk = rows.slice(i, i + 1000), params = [], values = [];
    chunk.forEach((r) => {
      const ph = [];
      for (let c = 0; c < width; c++) { const v = r[c]; params.push(v == null ? '' : String(v)); ph.push('$' + params.length); }
      values.push('(' + ph.join(',') + ')');
    });
    await tx.unsafe(`insert into crewdb.${table} (${header.map(q).join(',')}) values ${values.join(',')}`, params);
  }
}
const blank = (r) => !(r || []).some((v) => v !== '' && v !== null && v !== undefined);

async function saveState(tx, state, sheets, changes, withLock) {
  for (const [tab, sh] of Object.entries(sheets)) {
    if (!sh.dirty) continue;
    if (!withLock) { console.warn('Ignoring an unexpected change to "' + tab + '" from a read-only request.'); continue; }
    const t = TABLE_OF[tab], header = sh.rows[0];
    if (!sh.rewritten) {
      await insertRows(tx, t, header, sh.appended.filter((r) => !blank(r)));
    } else {
      await tx.unsafe(`delete from crewdb.${t}`);
      await insertRows(tx, t, header, sh.rows.slice(1).filter((r) => !blank(r)));
    }
  }
  for (const [k, v] of Object.entries(changes.props)) {
    await tx.unsafe('insert into crewdb.app_props (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value', [k, v]);
  }
  if (changes.mail.length) {
    const end = new Date(Date.now() + 36 * 3600e3);
    changes.cachePut[state.mailKey] = { v: String(state.mailCount), exp: end.getTime() };
  }
  for (const [k, o] of Object.entries(changes.cachePut)) {
    await tx.unsafe(`insert into crewdb.app_cache (key, value, expires_at) values ($1, $2, to_timestamp($3 / 1000.0))
                     on conflict (key) do update set value = excluded.value, expires_at = excluded.expires_at`, [k, o.v, o.exp]);
  }
  for (const k of Object.keys(changes.cacheDel)) await tx.unsafe('delete from crewdb.app_cache where key = $1', [k]);
  if (withLock) await tx.unsafe('delete from crewdb.app_cache where expires_at < now()');
}

const SEND_FLOWS = { requestCode: 'signin', requestJoin: 'join' };
const VERIFY_FLOWS = { verifyCode: 'signin', verifyJoin: 'join' };
const codeKey = (flow, email) => 'sbcode:' + flow + ':' + String(email || '').trim().toLowerCase();

/**
 * sql: a postgres.js client.
 * opts: { sendCode(email) -> Promise, checkCode(email, code) -> Promise<boolean>, mailLimit }
 * Returns { ok, data } or { ok:false, error, code } – the format the website expects.
 */
export async function handleRequest(sql, req, opts = {}) {
  req = req || {};
  const action = req.action, withLock = WRITE_ACTIONS.has(action);
  const vflow = VERIFY_FLOWS[action], sflow = SEND_FLOWS[action];

  // Supabase Auth checks the code the person typed (before we touch the database).
  const authOk = vflow ? await opts.checkCode(String(req.email || '').trim().toLowerCase(), req.code) : false;

  let result; const sendTo = [], notSent = [];
  await sql.begin(async (tx) => {
    const state = await loadState(tx, withLock);
    state.mailLimit = opts.mailLimit || 400;
    state.adminEmail = opts.adminEmail || '';
    const { services, sheets, changes } = makeServices(state);

    let run = req, vkey = null;
    if (vflow) {
      // Hand the backend its own one-time code only if Supabase confirmed the typed one.
      // Otherwise it counts a wrong try (5 tries, then the code is burned).
      vkey = codeKey(vflow, req.email);
      run = Object.assign({}, req, { code: authOk && state.cache[vkey] ? state.cache[vkey].v : 'wrong-code' });
    }
    result = makeBackend(services).handle_(run);
    if (vkey && result && result.ok) { delete changes.cachePut[vkey]; changes.cacheDel[vkey] = true; }

    // The backend "emails" its code to the people it approved for one; Supabase sends the real one.
    const mails = changes.mail; changes.mail = [];
    for (const m of mails) {
      const code = sflow && (String(m.subject || '').match(/code: (\d{6})$/) || [])[1];
      if (code) {
        changes.cachePut[codeKey(sflow, m.to)] = { v: code, exp: Date.now() + 600e3 };
        changes.mail.push(m); sendTo.push(String(m.to).toLowerCase());
      } else notSent.push(m);
    }
    await saveState(tx, state, sheets, changes, withLock);
  });

  for (const to of sendTo) {
    try { await opts.sendCode(to); }
    catch (e) { console.error('Code email to ' + to + ' failed: ' + (e && e.message ? e.message : e)); }
  }
  notSent.forEach((m) => console.log('Not emailed (Supabase only sends sign-in codes): "' + m.subject + '" to ' + m.to));
  return result;
}

/** Lists missing tables/columns. */
export async function checkSetup(sql) {
  let problems = [];
  await sql.begin(async (tx) => {
    const state = await loadState(tx, false);
    state.mailLimit = 0;
    const { services } = makeServices(state);
    problems = makeBackend(services).checkSetup();
  });
  return problems;
}
