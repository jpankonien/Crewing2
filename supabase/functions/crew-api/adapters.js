/*
 * Local adapters for backend/crew-backend.js. The backend calls objects named
 * SpreadsheetApp, CacheService, PropertiesService, MailApp, Utilities, ... – here they
 * are plain JavaScript over rows loaded from Postgres for one request (no Google services).
 * Everything is synchronous; core.js loads before and saves after.
 * Emails the backend "sends" are only collected; core.js hands sign-in codes to Supabase Auth.
 */

/* ---------- SHA-256 / HMAC (pure JS, returns signed byte arrays) ---------- */
function utf8(str) {
  if (Array.isArray(str)) return str.map((b) => b & 255);
  return Array.from(new TextEncoder().encode(String(str)));
}
const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
const ror = (x, n) => (x >>> n) | (x << (32 - n));
function sha256(bytes) {
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const l = bytes.length, msg = bytes.slice(); msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  const bits = l * 8;
  for (let i = 7; i >= 0; i--) msg.push(i >= 4 ? 0 : (bits >>> (i * 8)) & 255);
  const w = new Array(64);
  for (let o = 0; o < msg.length; o += 64) {
    for (let t = 0; t < 16; t++) w[t] = (msg[o+4*t]<<24)|(msg[o+4*t+1]<<16)|(msg[o+4*t+2]<<8)|msg[o+4*t+3];
    for (let t = 16; t < 64; t++) {
      const s0 = ror(w[t-15],7)^ror(w[t-15],18)^(w[t-15]>>>3), s1 = ror(w[t-2],17)^ror(w[t-2],19)^(w[t-2]>>>10);
      w[t] = (w[t-16]+s0+w[t-7]+s1)|0;
    }
    let a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for (let t = 0; t < 64; t++) {
      const S1 = ror(e,6)^ror(e,11)^ror(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[t]+w[t])|0;
      const S0 = ror(a,2)^ror(a,13)^ror(a,22), mj = (a&b)^(a&c)^(b&c), t2 = (S0+mj)|0;
      h=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
  }
  const out = []; H.forEach((x) => out.push((x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255));
  return out;
}
function hmac(msg, key) {
  let k = utf8(key); if (k.length > 64) k = sha256(k);
  while (k.length < 64) k.push(0);
  const ipad = k.map((b) => b ^ 0x36), opad = k.map((b) => b ^ 0x5c);
  return sha256(opad.concat(sha256(ipad.concat(utf8(msg)))));
}
const signed = (bytes) => bytes.map((b) => (b > 127 ? b - 256 : b));
function b64url(bytes) {
  let bin = ''; utf8(bytes).forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_');
}
export function sha256Hex(s) { return sha256(utf8(s)).map((b) => ('0' + b.toString(16)).slice(-2)).join(''); }

/* ---------- display formatting like Google Sheets ---------- */
export const TZ = 'America/Chicago';
function parts(d) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true, weekday: 'long' });
  const o = {}; f.formatToParts(d).forEach((p) => { o[p.type] = p.value; }); return o;
}
export function formatDate(d, tz, pat) {
  const p = parts(d), mm = ('0' + p.month).slice(-2), dd = ('0' + p.day).slice(-2);
  if (pat === 'yyyy-MM-dd') return p.year + '-' + mm + '-' + dd;
  if (pat === 'M/d/yyyy') return p.month + '/' + p.day + '/' + p.year;
  return p.month + '/' + p.day + '/' + String(p.year).slice(2) + ' ' + p.hour + ':' + p.minute + ' ' + p.dayPeriod;
}
function store(v) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) return formatDate(v, TZ, 'datetime');
  if (typeof v === 'string' && v.charAt(0) === "'") return v.slice(1);
  return v;
}
const show = (v) => (v === null || v === undefined ? '' : String(v));

/* ---------- Sheets (each tracks whether it changed, and whether only by appends) ---------- */
class Sheet {
  constructor(name, rows) { this.name = name; this.rows = rows; this.dirty = false; this.appended = []; this.rewritten = false; }
  getName() { return this.name; }
  getLastRow() {
    for (let r = this.rows.length - 1; r >= 0; r--) if ((this.rows[r] || []).some((v) => v !== '' && v !== null && v !== undefined)) return r + 1;
    return 0;
  }
  getLastColumn() { let m = 0; this.rows.forEach((r) => { if (r && r.length > m) m = r.length; }); return m; }
  getRange(row, col, nr, nc) { return new Range(this, row, col, nr || 1, nc || 1); }
  appendRow(arr) {
    const row = arr.map(store);
    this.rows[this.getLastRow()] = row; this.dirty = true; this.appended.push(row);
  }
}
class Range {
  constructor(sh, r, c, nr, nc) { this.sh = sh; this.r = r; this.c = c; this.nr = nr; this.nc = nc; }
  _get(fmt) {
    const out = [];
    for (let i = 0; i < this.nr; i++) {
      const row = this.sh.rows[this.r - 1 + i] || [], line = [];
      for (let j = 0; j < this.nc; j++) line.push(fmt(row[this.c - 1 + j]));
      out.push(line);
    }
    return out;
  }
  getDisplayValues() { return this._get(show); }
  getValues() { return this._get((v) => (v === undefined ? '' : v)); }
  setValues(vals) {
    if (this.r === 1) throw new Error('The header row cannot be changed from the site.');
    for (let i = 0; i < vals.length; i++) {
      const ri = this.r - 1 + i; this.sh.rows[ri] = this.sh.rows[ri] || [];
      for (let j = 0; j < vals[i].length; j++) this.sh.rows[ri][this.c - 1 + j] = store(vals[i][j]);
    }
    this.sh.dirty = true; this.sh.rewritten = true; return this;
  }
  setValue(v) { return this.setValues([[v]]); }
  clearContent() {
    const blank = []; for (let i = 0; i < this.nr; i++) { const l = []; for (let j = 0; j < this.nc; j++) l.push(''); blank.push(l); }
    return this.setValues(blank);
  }
}

/**
 * Builds the adapter objects for one request.
 * state = { sheets: {tab: [[headers], [row]...]}, props: {k: v}, cache: {k: {v, exp}}, mailCount, mailLimit, adminEmail }
 */
export function makeServices(state) {
  const sheets = {};
  Object.keys(state.sheets).forEach((n) => { sheets[n] = new Sheet(n, state.sheets[n]); });
  const changes = { props: {}, cachePut: {}, cacheDel: {}, mail: [] };
  const now = () => Date.now();

  const services = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetByName: (n) => sheets[n] || null }),
      flush: () => {}
    },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (k) => (state.props[k] === undefined ? null : state.props[k]),
      setProperty: (k, v) => { state.props[k] = String(v); changes.props[k] = String(v); }
    }) },
    CacheService: { getScriptCache: () => ({
      get: (k) => { const o = state.cache[k]; if (!o || o.exp < now()) return null; return o.v; },
      put: (k, v, ttl) => {
        const o = { v: String(v), exp: now() + Math.min(ttl || 600, 21600) * 1000 };
        state.cache[k] = o; changes.cachePut[k] = o; delete changes.cacheDel[k];
      },
      remove: (k) => { delete state.cache[k]; delete changes.cachePut[k]; changes.cacheDel[k] = true; }
    }) },
    // Writes are serialized by a Postgres lock taken in core.js, so this lock can always succeed.
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock: () => {}, releaseLock: () => {} }) },
    MailApp: {
      sendEmail: (a, b, c) => {
        const m = typeof a === 'object' ? a : { to: a, subject: b, body: c };
        changes.mail.push(m); state.mailCount++;
      },
      getRemainingDailyQuota: () => Math.max(0, state.mailLimit - state.mailCount)
    },
    Session: { getScriptTimeZone: () => TZ, getEffectiveUser: () => ({ getEmail: () => state.adminEmail || '' }) },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'SHA_256' },
      computeDigest: (alg, s) => signed(sha256(utf8(s))),
      computeHmacSha256Signature: (v, k) => signed(hmac(v, k)),
      base64EncodeWebSafe: b64url,
      getUuid: () => crypto.randomUUID(),
      formatDate
    },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
    Logger: { log: (x) => console.log(x) }
  };
  return { services, sheets, changes };
}
