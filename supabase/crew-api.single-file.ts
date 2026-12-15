// SINGLE-FILE VERSION of supabase/functions/crew-api – paste into Supabase > Edge Functions > crew-api.
// Generated with esbuild from index.ts, core.js, adapters.js, supabase-auth.js and backend.js. Do not edit by hand.
// supabase/functions/crew-api/index.ts
import postgres from "npm:postgres@3.4.5";

// supabase/functions/crew-api/adapters.js
function utf8(str) {
  if (Array.isArray(str)) return str.map((b) => b & 255);
  return Array.from(new TextEncoder().encode(String(str)));
}
var K = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
var ror = (x, n) => x >>> n | x << 32 - n;
function sha256(bytes) {
  const H = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
  const l = bytes.length, msg = bytes.slice();
  msg.push(128);
  while (msg.length % 64 !== 56) msg.push(0);
  const bits = l * 8;
  for (let i = 7; i >= 0; i--) msg.push(i >= 4 ? 0 : bits >>> i * 8 & 255);
  const w = new Array(64);
  for (let o = 0; o < msg.length; o += 64) {
    for (let t = 0; t < 16; t++) w[t] = msg[o + 4 * t] << 24 | msg[o + 4 * t + 1] << 16 | msg[o + 4 * t + 2] << 8 | msg[o + 4 * t + 3];
    for (let t = 16; t < 64; t++) {
      const s0 = ror(w[t - 15], 7) ^ ror(w[t - 15], 18) ^ w[t - 15] >>> 3, s1 = ror(w[t - 2], 17) ^ ror(w[t - 2], 19) ^ w[t - 2] >>> 10;
      w[t] = w[t - 16] + s0 + w[t - 7] + s1 | 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let t = 0; t < 64; t++) {
      const S1 = ror(e, 6) ^ ror(e, 11) ^ ror(e, 25), ch = e & f ^ ~e & g, t1 = h + S1 + ch + K[t] + w[t] | 0;
      const S0 = ror(a, 2) ^ ror(a, 13) ^ ror(a, 22), mj = a & b ^ a & c ^ b & c, t2 = S0 + mj | 0;
      h = g;
      g = f;
      f = e;
      e = d + t1 | 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 | 0;
    }
    H[0] = H[0] + a | 0;
    H[1] = H[1] + b | 0;
    H[2] = H[2] + c | 0;
    H[3] = H[3] + d | 0;
    H[4] = H[4] + e | 0;
    H[5] = H[5] + f | 0;
    H[6] = H[6] + g | 0;
    H[7] = H[7] + h | 0;
  }
  const out = [];
  H.forEach((x) => out.push(x >>> 24 & 255, x >>> 16 & 255, x >>> 8 & 255, x & 255));
  return out;
}
function hmac(msg, key) {
  let k = utf8(key);
  if (k.length > 64) k = sha256(k);
  while (k.length < 64) k.push(0);
  const ipad = k.map((b) => b ^ 54), opad = k.map((b) => b ^ 92);
  return sha256(opad.concat(sha256(ipad.concat(utf8(msg)))));
}
var signed = (bytes) => bytes.map((b) => b > 127 ? b - 256 : b);
function b64url(bytes) {
  let bin = "";
  utf8(bytes).forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_");
}
var TZ = "America/Chicago";
function parts(d) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    weekday: "long"
  });
  const o = {};
  f.formatToParts(d).forEach((p) => {
    o[p.type] = p.value;
  });
  return o;
}
function formatDate(d, tz, pat) {
  const p = parts(d), mm = ("0" + p.month).slice(-2), dd = ("0" + p.day).slice(-2);
  if (pat === "yyyy-MM-dd") return p.year + "-" + mm + "-" + dd;
  if (pat === "M/d/yyyy") return p.month + "/" + p.day + "/" + p.year;
  return p.month + "/" + p.day + "/" + String(p.year).slice(2) + " " + p.hour + ":" + p.minute + " " + p.dayPeriod;
}
function store(v) {
  if (v === null || v === void 0) return "";
  if (v instanceof Date) return formatDate(v, TZ, "datetime");
  if (typeof v === "string" && v.charAt(0) === "'") return v.slice(1);
  return v;
}
var show = (v) => v === null || v === void 0 ? "" : String(v);
var Sheet = class {
  constructor(name, rows) {
    this.name = name;
    this.rows = rows;
    this.dirty = false;
    this.appended = [];
    this.rewritten = false;
  }
  getName() {
    return this.name;
  }
  getLastRow() {
    for (let r = this.rows.length - 1; r >= 0; r--) if ((this.rows[r] || []).some((v) => v !== "" && v !== null && v !== void 0)) return r + 1;
    return 0;
  }
  getLastColumn() {
    let m = 0;
    this.rows.forEach((r) => {
      if (r && r.length > m) m = r.length;
    });
    return m;
  }
  getRange(row, col, nr, nc) {
    return new Range(this, row, col, nr || 1, nc || 1);
  }
  appendRow(arr) {
    const row = arr.map(store);
    this.rows[this.getLastRow()] = row;
    this.dirty = true;
    this.appended.push(row);
  }
};
var Range = class {
  constructor(sh, r, c, nr, nc) {
    this.sh = sh;
    this.r = r;
    this.c = c;
    this.nr = nr;
    this.nc = nc;
  }
  _get(fmt) {
    const out = [];
    for (let i = 0; i < this.nr; i++) {
      const row = this.sh.rows[this.r - 1 + i] || [], line = [];
      for (let j = 0; j < this.nc; j++) line.push(fmt(row[this.c - 1 + j]));
      out.push(line);
    }
    return out;
  }
  getDisplayValues() {
    return this._get(show);
  }
  getValues() {
    return this._get((v) => v === void 0 ? "" : v);
  }
  setValues(vals) {
    if (this.r === 1) throw new Error("The header row cannot be changed from the site.");
    for (let i = 0; i < vals.length; i++) {
      const ri = this.r - 1 + i;
      this.sh.rows[ri] = this.sh.rows[ri] || [];
      for (let j = 0; j < vals[i].length; j++) this.sh.rows[ri][this.c - 1 + j] = store(vals[i][j]);
    }
    this.sh.dirty = true;
    this.sh.rewritten = true;
    return this;
  }
  setValue(v) {
    return this.setValues([[v]]);
  }
  clearContent() {
    const blank2 = [];
    for (let i = 0; i < this.nr; i++) {
      const l = [];
      for (let j = 0; j < this.nc; j++) l.push("");
      blank2.push(l);
    }
    return this.setValues(blank2);
  }
};
function makeServices(state) {
  const sheets = {};
  Object.keys(state.sheets).forEach((n) => {
    sheets[n] = new Sheet(n, state.sheets[n]);
  });
  const changes = { props: {}, cachePut: {}, cacheDel: {}, mail: [] };
  const now = () => Date.now();
  const services = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetByName: (n) => sheets[n] || null }),
      flush: () => {
      }
    },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (k) => state.props[k] === void 0 ? null : state.props[k],
      setProperty: (k, v) => {
        state.props[k] = String(v);
        changes.props[k] = String(v);
      }
    }) },
    CacheService: { getScriptCache: () => ({
      get: (k) => {
        const o = state.cache[k];
        if (!o || o.exp < now()) return null;
        return o.v;
      },
      put: (k, v, ttl) => {
        const o = { v: String(v), exp: now() + Math.min(ttl || 600, 21600) * 1e3 };
        state.cache[k] = o;
        changes.cachePut[k] = o;
        delete changes.cacheDel[k];
      },
      remove: (k) => {
        delete state.cache[k];
        delete changes.cachePut[k];
        changes.cacheDel[k] = true;
      }
    }) },
    // Writes are serialized by a Postgres lock taken in core.js, so this lock can always succeed.
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock: () => {
    }, releaseLock: () => {
    } }) },
    MailApp: {
      sendEmail: (a, b, c) => {
        const m = typeof a === "object" ? a : { to: a, subject: b, body: c };
        changes.mail.push(m);
        state.mailCount++;
      },
      getRemainingDailyQuota: () => Math.max(0, state.mailLimit - state.mailCount)
    },
    Session: { getScriptTimeZone: () => TZ, getEffectiveUser: () => ({ getEmail: () => state.adminEmail || "" }) },
    Utilities: {
      DigestAlgorithm: { SHA_256: "SHA_256" },
      computeDigest: (alg, s) => signed(sha256(utf8(s))),
      computeHmacSha256Signature: (v, k) => signed(hmac(v, k)),
      base64EncodeWebSafe: b64url,
      getUuid: () => crypto.randomUUID(),
      formatDate
    },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (s) => ({ s, setMimeType() {
      return this;
    } }) },
    Logger: { log: (x) => console.log(x) }
  };
  return { services, sheets, changes };
}

// supabase/functions/crew-api/backend.js
function makeBackend({
  SpreadsheetApp,
  PropertiesService,
  CacheService,
  LockService,
  MailApp,
  Session,
  Utilities,
  ContentService,
  Logger
}) {
  var CFG = {
    TOKEN_DAYS: 30,
    // how long a sign-in lasts
    CODE_TTL_SEC: 600,
    // sign-in code lifetime (10 min)
    CODE_MAX_TRIES: 5,
    // wrong guesses before a code is burned
    CODE_MAX_PER_HOUR: 5,
    // codes per email per hour
    JOIN_MAX_PER_HOUR: 20,
    // join requests site-wide per hour
    NOTE_MAX: 300
  };
  var TABS = {
    MASTER: "Master Schedule",
    KEYS: "Master Key Columns",
    SPORTS: "Sports",
    POS: "Positions",
    CAMS: "Camera Positions",
    DSCHED: "Default Schedule",
    LOC: "Locations",
    ROSTER: "Roster",
    EQUIP: "Equipment",
    GPOS: "Game Positions",
    GPOV: "Game POV Cameras",
    GSCHED: "Game Schedule",
    GSTRIKE: "Game Strike",
    AVAIL: "Availability",
    LOG: "Change Log"
  };
  var H = {
    MASTER: {
      code: "Game Code",
      date: "Date",
      time: "Time (Game / Tip)",
      onAir: "On-Air Time (if different)",
      sport: "Sport",
      opp: "Opponent",
      game: "Game",
      tri: "Team TRI",
      venue: "Venue",
      network: "NETWORK",
      specials: "SPECIALS",
      bc: "Broadcast Crew",
      os: "On-Site Crew",
      vb: "Videoboard Crew",
      bcr: "Broadcast Control Room",
      vcr: "Videoboard Control Room",
      encoder: "Encoder",
      locked: "Locked",
      lockedBy: "Locked By",
      lockedAt: "Locked At",
      copiedFrom: "Copied From Game",
      notes: "Notes"
    },
    SPORTS: { code: "Sport Code", name: "Sport", venue: "Default Venue" },
    POS: {
      name: "Position",
      category: "Category",
      crew: "Crew",
      countsAs: "Counts As (if not itself)",
      pattern: "Label Pattern",
      trainable: "Trainable",
      order: "Order",
      active: "Active"
    },
    CAMS: {
      id: "Camera Position ID",
      venue: "Venue",
      desc: "Description",
      type: "Type",
      path: "Pathway to PCR",
      active: "Active"
    },
    DSCHED: {
      sport: "Sport Code",
      order: "Order",
      label: "Label",
      anchor: "Anchor",
      offset: "Offset (\xB1H:MM)",
      crewCall: "Crew Call?",
      crewCallFor: "Crew Call For",
      notes: "Notes"
    },
    LOC: { name: "Location", type: "Type", parent: "Parent Venue" },
    ROSTER: {
      email: "Email",
      name: "Name",
      phone: "Phone",
      title: "Title",
      status: "Status",
      editor: "Editor",
      admin: "Admin",
      hide: "Hide Phone",
      joined: "Joined",
      notes: "Notes"
    },
    GPOS: {
      game: "Game Code",
      crew: "Crew",
      order: "Order",
      slot: "Slot Label",
      position: "Position",
      camNum: "Camera #",
      camId: "Camera Position ID",
      model: "Camera Model",
      lens: "Lens",
      ccu: "CCU",
      pathOverride: "Pathway Override",
      email: "Assigned Email",
      source: "Source",
      copiedFrom: "Copied From",
      notes: "Notes"
    },
    GPOV: {
      game: "Game Code",
      order: "Order",
      camNum: "Camera #",
      camId: "Camera Position ID",
      model: "Camera Model",
      lens: "Lens",
      fs: "FS",
      pathOverride: "Pathway Override",
      notes: "Notes"
    },
    GSCHED: {
      game: "Game Code",
      order: "Order",
      label: "Label",
      anchor: "Anchor",
      offset: "Offset (\xB1H:MM)",
      override: "Fixed Time Override",
      crewCall: "Crew Call?",
      crewCallFor: "Crew Call For",
      source: "Source",
      notes: "Notes"
    },
    GSTRIKE: { game: "Game Code", order: "Order", dept: "Department", instr: "Instruction" },
    AVAIL: { game: "Game Code", email: "Email", status: "Status", note: "Note", updated: "Updated At" }
  };
  var CREWS = ["Broadcast", "On-Site", "Videoboard"];
  var STATUSES = ["Available", "Maybe", "Unavailable"];
  var CAMERA_OP = "Camera Operator";
  var ROUTES = {
    // public
    publicSchedule: { level: "public", fn: apiPublicSchedule_ },
    requestCode: { level: "public", fn: apiRequestCode_ },
    verifyCode: { level: "public", fn: apiVerifyCode_ },
    requestJoin: { level: "public", fn: apiRequestJoin_ },
    verifyJoin: { level: "public", fn: apiVerifyJoin_ },
    // members
    me: { level: "member", fn: apiMe_ },
    games: { level: "member", fn: apiGames_ },
    setAvailability: { level: "member", fn: apiSetAvailability_, write: true },
    crewSheet: { level: "member", fn: apiCrewSheet_ },
    myProfile: { level: "member", fn: apiMyProfile_ },
    // editors
    editorData: { level: "editor", fn: apiEditorData_ },
    gameRows: { level: "editor", fn: apiGameRows_ },
    saveGame: { level: "editor", fn: apiSaveGame_, write: true },
    people: { level: "editor", fn: apiPeople_ },
    // admins
    setLock: { level: "admin", fn: apiSetLock_, write: true },
    approve: { level: "admin", fn: apiApprove_, write: true }
  };
  function handle_(req) {
    MEMO = {};
    var lock = null;
    try {
      req = req || {};
      var route = ROUTES[req.action];
      if (!route) throw err_("BAD", "Unknown action.");
      var user = route.level === "public" ? null : auth_(req, route.level);
      if (route.write) {
        lock = LockService.getScriptLock();
        if (!lock.tryLock(2e4)) throw err_("BUSY", "The site is busy \u2013 please try again.");
      }
      var data = route.fn(req, user);
      return { ok: true, data };
    } catch (e) {
      if (e && e.appCode) return { ok: false, error: e.message, code: e.appCode };
      console.error(e && e.stack ? e.stack : e);
      return { ok: false, error: "Server error: " + (e && e.message ? e.message : e), code: "SERVER" };
    } finally {
      if (lock) {
        try {
          SpreadsheetApp.flush();
        } catch (x) {
        }
        lock.releaseLock();
      }
    }
  }
  function err_(code, msg) {
    var e = new Error(msg);
    e.appCode = code;
    return e;
  }
  function checkSetup2() {
    var problems = [];
    var map = {
      MASTER: H.MASTER,
      SPORTS: H.SPORTS,
      POS: H.POS,
      CAMS: H.CAMS,
      DSCHED: H.DSCHED,
      LOC: H.LOC,
      ROSTER: H.ROSTER,
      GPOS: H.GPOS,
      GPOV: H.GPOV,
      GSCHED: H.GSCHED,
      GSTRIKE: H.GSTRIKE,
      AVAIL: H.AVAIL
    };
    Object.keys(map).forEach(function(k) {
      try {
        readTable_(TABS[k], map[k]);
      } catch (e) {
        problems.push("\u2022 " + e.message);
      }
    });
    try {
      equipment_();
    } catch (e) {
      problems.push("\u2022 " + e.message);
    }
    if (!ss_().getSheetByName(TABS.LOG)) problems.push('\u2022 Missing tab "' + TABS.LOG + '"');
    Logger.log(problems.length ? problems.join("\n") : "All tabs and headers found.");
    return problems;
  }
  var MEMO = {};
  function ss_() {
    if (!MEMO._ss) MEMO._ss = SpreadsheetApp.getActiveSpreadsheet();
    return MEMO._ss;
  }
  function sheet_(tab) {
    var sh = ss_().getSheetByName(tab);
    if (!sh) throw err_("SETUP", 'Missing table for "' + tab + '" in the database (schema crewdb).');
    return sh;
  }
  function norm_(s) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase();
  }
  function str_(v) {
    return String(v == null ? "" : v).trim();
  }
  function yes_(v) {
    return /^(y|yes|true)$/i.test(str_(v));
  }
  function readTable_(tab, map, opts2) {
    opts2 = opts2 || {};
    var key = tab + (opts2.allCols ? ":all" : "");
    if (MEMO[key]) return MEMO[key];
    var sh = sheet_(tab);
    var lastCol = Math.max(sh.getLastColumn(), 1);
    var headers = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
    var hn = headers.map(norm_);
    var idx = {}, maxIdx = 0;
    Object.keys(map).forEach(function(k2) {
      var i = hn.indexOf(norm_(map[k2]));
      if (i < 0) throw err_("SETUP", 'Missing column "' + map[k2] + '" on tab "' + tab + '".');
      idx[k2] = i;
      if (i > maxIdx) maxIdx = i;
    });
    var width = opts2.allCols ? lastCol : maxIdx + 1;
    var lastRow = sh.getLastRow();
    var vals = lastRow > 1 ? sh.getRange(2, 1, lastRow - 1, width).getDisplayValues() : [];
    var first = Object.keys(map)[0];
    var rows = [];
    for (var r = 0; r < vals.length; r++) {
      if (str_(vals[r][idx[first]]) === "") continue;
      var o = { _row: r + 2, _raw: vals[r] };
      for (var k in idx) o[k] = str_(vals[r][idx[k]]);
      rows.push(o);
    }
    var t = { sh, idx, rows, width, headers, lastDataRow: rows.length ? rows[rows.length - 1]._row : 1 };
    MEMO[key] = t;
    return t;
  }
  function cell_(v) {
    if (v === null || v === void 0 || v === "") return "";
    if (v instanceof Date || typeof v === "number" || typeof v === "boolean") return v;
    return "'" + String(v);
  }
  function rewriteBlock_(tab, map, keep, newRows) {
    var t = readTable_(tab, map);
    var cols = Object.keys(map);
    var width = 0;
    cols.forEach(function(k) {
      width = Math.max(width, t.idx[k] + 1);
    });
    var out = [];
    var oldCount = t.lastDataRow - 1;
    var raw = oldCount > 0 ? t.sh.getRange(2, 1, oldCount, width).getValues() : [];
    t.rows.forEach(function(r) {
      if (!keep(r)) return;
      out.push(raw[r._row - 2].map(function(v) {
        return v === "" || v === null ? "" : cell_(v);
      }));
    });
    newRows.forEach(function(o) {
      var arr = [];
      for (var i = 0; i < width; i++) arr.push("");
      cols.forEach(function(k) {
        if (o[k] !== void 0) arr[t.idx[k]] = cell_(o[k]);
      });
      out.push(arr);
    });
    if (oldCount > 0) t.sh.getRange(2, 1, oldCount, width).clearContent();
    if (out.length) t.sh.getRange(2, 1, out.length, width).setValues(out);
    delete MEMO[tab];
    delete MEMO[tab + ":all"];
  }
  function setCells_(tab, map, rowNum, values) {
    var t = readTable_(tab, map);
    Object.keys(values).forEach(function(k) {
      t.sh.getRange(rowNum, t.idx[k] + 1).setValue(cell_(values[k]));
    });
    delete MEMO[tab];
    delete MEMO[tab + ":all"];
  }
  function log_(user, action, game, tab, item, oldV, newV) {
    try {
      sheet_(TABS.LOG).appendRow([
        /* @__PURE__ */ new Date(),
        cell_(user ? user.email : ""),
        cell_(action),
        cell_(game || ""),
        cell_(tab || ""),
        cell_(item || ""),
        cell_(oldV || ""),
        cell_(newV || "")
      ]);
    } catch (e) {
      console.error("log failed: " + e);
    }
  }
  function tz_() {
    return Session.getScriptTimeZone() || "America/Chicago";
  }
  function today_() {
    return Utilities.formatDate(/* @__PURE__ */ new Date(), tz_(), "yyyy-MM-dd");
  }
  function isoDate_(s) {
    s = str_(s);
    var m;
    if (m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)) return m[1] + "-" + pad_(m[2]) + "-" + pad_(m[3]);
    if (m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/)) {
      var y = m[3].length === 2 ? "20" + m[3] : m[3];
      return y + "-" + pad_(m[1]) + "-" + pad_(m[2]);
    }
    return "";
  }
  function pad_(n) {
    n = String(n);
    return n.length < 2 ? "0" + n : n;
  }
  function parseTime_(s) {
    s = str_(s).toUpperCase();
    var m = s.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/);
    if (!m) return null;
    var h = Number(m[1]), mi = Number(m[2]);
    if (m[3] === "PM" && h < 12) h += 12;
    if (m[3] === "AM" && h === 12) h = 0;
    if (h > 23 || mi > 59) return null;
    return h * 60 + mi;
  }
  function fmtTime_(min) {
    if (min === null || min === void 0) return "";
    min = (min % 1440 + 1440) % 1440;
    var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? "PM" : "AM";
    var hh = h % 12 === 0 ? 12 : h % 12;
    return hh + ":" + pad_(m) + " " + ap;
  }
  function parseOffset_(s) {
    var m = str_(s).match(/^([+-])?(\d{1,2}):(\d{2})$/);
    if (!m || Number(m[3]) > 59) return null;
    var v = Number(m[2]) * 60 + Number(m[3]);
    return m[1] === "-" ? -v : v;
  }
  function scheduleTimes_(game, rows) {
    var gt = parseTime_(game.time);
    var oa = parseTime_(game.onAir);
    if (oa === null) oa = gt;
    return rows.map(function(r) {
      var ov = parseTime_(r.override);
      if (ov !== null) return fmtTime_(ov);
      var base = r.anchor === "On-Air" ? oa : gt;
      var off = parseOffset_(r.offset);
      if (base === null) return "TBD";
      if (off === null) return "";
      return fmtTime_(base + off);
    });
  }
  function sports_() {
    return readTable_(TABS.SPORTS, H.SPORTS).rows.map(function(r) {
      return { code: r.code, name: r.name, venue: r.venue };
    });
  }
  function games_() {
    if (MEMO._games) return MEMO._games;
    var byName = {};
    sports_().forEach(function(s) {
      byName[norm_(s.name)] = s.code;
    });
    var list = readTable_(TABS.MASTER, H.MASTER).rows.map(function(r) {
      return {
        code: r.code,
        date: isoDate_(r.date),
        dateText: r.date,
        time: r.time,
        onAir: r.onAir,
        sport: r.sport,
        sportCode: byName[norm_(r.sport)] || "",
        opp: r.opp,
        game: r.game,
        tri: r.tri,
        venue: r.venue,
        network: r.network,
        specials: r.specials,
        crews: { Broadcast: yes_(r.bc), "On-Site": yes_(r.os), Videoboard: yes_(r.vb) },
        bcr: r.bcr,
        vcr: r.vcr,
        encoder: r.encoder,
        locked: yes_(r.locked),
        lockedBy: r.lockedBy,
        lockedAt: r.lockedAt,
        copiedFrom: r.copiedFrom,
        notes: r.notes,
        _row: r._row
      };
    });
    list.sort(function(a, b) {
      return (a.date + pad4_(parseTime_(a.time))).localeCompare(b.date + pad4_(parseTime_(b.time)));
    });
    MEMO._games = list;
    return list;
  }
  function pad4_(n) {
    n = n === null ? 9999 : n;
    return ("0000" + n).slice(-4);
  }
  function game_(code) {
    code = str_(code);
    var g = games_().filter(function(x) {
      return x.code === code;
    })[0];
    if (!g) throw err_("NOTFOUND", 'Game "' + code + '" is not on the Master Schedule.');
    return g;
  }
  function publicGame_(g) {
    return {
      code: g.code,
      date: g.date,
      time: g.time || "TBD",
      onAir: g.onAir,
      sport: g.sport,
      sportCode: g.sportCode,
      opp: g.opp,
      network: g.network,
      specials: g.specials,
      venue: g.venue,
      crews: g.crews,
      bcr: g.bcr,
      vcr: g.vcr,
      locked: g.locked,
      lockedBy: g.lockedBy,
      lockedAt: g.lockedAt,
      copiedFrom: g.copiedFrom
    };
  }
  function catalog_() {
    return readTable_(TABS.POS, H.POS).rows.map(function(r) {
      return {
        name: r.name,
        category: r.category,
        crew: r.crew,
        countsAs: r.countsAs || r.name,
        pattern: r.pattern,
        trainable: yes_(r.trainable),
        order: Number(r.order) || 999,
        active: !/^n/i.test(r.active)
      };
    });
  }
  function catalogMap_() {
    if (MEMO._cat) return MEMO._cat;
    var m = {};
    catalog_().forEach(function(p) {
      m[p.name] = p;
    });
    MEMO._cat = m;
    return m;
  }
  function countsAs_(pos) {
    var p = catalogMap_()[pos];
    return p ? p.countsAs : pos;
  }
  function cameras_() {
    return readTable_(TABS.CAMS, H.CAMS).rows.map(function(r) {
      return { id: r.id, venue: r.venue, desc: r.desc, type: r.type, path: r.path, active: !/^n/i.test(r.active) };
    });
  }
  function cameraMap_() {
    if (MEMO._cam) return MEMO._cam;
    var m = {};
    cameras_().forEach(function(c) {
      m[c.id] = c;
    });
    MEMO._cam = m;
    return m;
  }
  function equipment_() {
    if (MEMO._equip) return MEMO._equip;
    var sh = sheet_(TABS.EQUIP);
    var lastCol = Math.max(sh.getLastColumn(), 1), lastRow = sh.getLastRow();
    var hn = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0].map(norm_);
    var mi = hn.indexOf(norm_("Camera Model")), li = hn.indexOf(norm_("Lens"));
    if (mi < 0) throw err_("SETUP", 'Missing column "Camera Model" on tab "' + TABS.EQUIP + '".');
    if (li < 0) throw err_("SETUP", 'Missing column "Lens" on tab "' + TABS.EQUIP + '".');
    var vals = lastRow > 1 ? sh.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues() : [];
    function col(i) {
      var seen = {}, out = [];
      vals.forEach(function(r) {
        var v = str_(r[i]);
        if (v && !seen[v]) {
          seen[v] = 1;
          out.push(v);
        }
      });
      return out;
    }
    MEMO._equip = { models: col(mi), lenses: col(li) };
    return MEMO._equip;
  }
  function locations_() {
    return readTable_(TABS.LOC, H.LOC).rows.map(function(r) {
      return { name: r.name, type: r.type, parent: r.parent };
    });
  }
  function roster_() {
    if (MEMO._roster) return MEMO._roster;
    var t = readTable_(TABS.ROSTER, H.ROSTER, { allCols: true });
    var trainStart = t.idx.notes + 1;
    var trainCols = [];
    for (var c = trainStart; c < t.headers.length; c++) if (str_(t.headers[c])) trainCols.push({ i: c, key: str_(t.headers[c]) });
    var list = t.rows.map(function(r) {
      var training = {};
      trainCols.forEach(function(tc) {
        var v = str_(r._raw[tc.i]);
        if (v && !/^not\s*trained$/i.test(v)) training[tc.key] = v;
      });
      return {
        email: r.email.toLowerCase(),
        name: r.name,
        phone: r.phone,
        title: r.title,
        status: r.status || "Active",
        editor: yes_(r.editor) || yes_(r.admin),
        admin: yes_(r.admin),
        hide: yes_(r.hide),
        joined: r.joined,
        training,
        _row: r._row
      };
    });
    MEMO._roster = { list, trainKeys: trainCols.map(function(x) {
      return x.key;
    }), table: t };
    return MEMO._roster;
  }
  function person_(email) {
    email = str_(email).toLowerCase();
    return roster_().list.filter(function(p) {
      return p.email === email;
    })[0] || null;
  }
  function gamePositions_(code) {
    return readTable_(TABS.GPOS, H.GPOS).rows.filter(function(r) {
      return r.game === code;
    }).map(posRow_).sort(posSort_);
  }
  function posRow_(r) {
    return {
      crew: r.crew,
      order: Number(r.order) || 0,
      slot: r.slot,
      position: r.position,
      camNum: r.camNum,
      camId: r.camId,
      model: r.model,
      lens: r.lens,
      ccu: r.ccu,
      pathOverride: r.pathOverride,
      email: r.email.toLowerCase(),
      source: r.source,
      copiedFrom: r.copiedFrom,
      notes: r.notes
    };
  }
  function gamePov_(code) {
    return readTable_(TABS.GPOV, H.GPOV).rows.filter(function(r) {
      return r.game === code;
    }).map(function(r) {
      return {
        order: Number(r.order) || 0,
        camNum: r.camNum,
        camId: r.camId,
        model: r.model,
        lens: r.lens,
        fs: r.fs,
        pathOverride: r.pathOverride,
        notes: r.notes
      };
    }).sort(function(a, b) {
      return a.order - b.order;
    });
  }
  function gameClass_(g) {
    var n = str_(g.network).toUpperCase();
    if (!g.crews.Broadcast || n.indexOf("VIDEOBOARD") >= 0) return "VIDEOBOARD";
    if (!n) return "";
    if (n.indexOf("ESPN+") >= 0) return "ESPN+";
    if (n.indexOf("STREAM") >= 0) return "STREAM";
    return "LINEAR";
  }
  function sportGroup_(code) {
    return code === "MBB" || code === "WBB" ? "BB" : code;
  }
  function posSort_(a, b) {
    var ca = CREWS.indexOf(a.crew), cb = CREWS.indexOf(b.crew);
    return ca !== cb ? ca - cb : a.order - b.order;
  }
  function gameSchedule_(code) {
    return readTable_(TABS.GSCHED, H.GSCHED).rows.filter(function(r) {
      return r.game === code;
    }).map(function(r) {
      return {
        order: Number(r.order) || 0,
        label: r.label,
        anchor: r.anchor || "Tip/Game Time",
        offset: r.offset,
        override: r.override,
        crewCall: yes_(r.crewCall),
        crewCallFor: r.crewCallFor,
        source: r.source,
        notes: r.notes
      };
    }).sort(function(a, b) {
      return a.order - b.order;
    });
  }
  function defaultSchedule_(sportCode) {
    return readTable_(TABS.DSCHED, H.DSCHED).rows.filter(function(r) {
      return r.sport === sportCode;
    }).map(function(r) {
      return {
        order: Number(r.order) || 0,
        label: r.label,
        anchor: r.anchor || "Tip/Game Time",
        offset: r.offset,
        override: "",
        crewCall: yes_(r.crewCall),
        crewCallFor: r.crewCallFor,
        source: "Default",
        notes: r.notes
      };
    }).sort(function(a, b) {
      return a.order - b.order;
    });
  }
  function gameStrike_(code) {
    return readTable_(TABS.GSTRIKE, H.GSTRIKE).rows.filter(function(r) {
      return r.game === code;
    }).map(function(r) {
      return { order: Number(r.order) || 0, dept: r.dept, instr: r.instr };
    }).sort(function(a, b) {
      return a.order - b.order;
    });
  }
  function availability_() {
    return readTable_(TABS.AVAIL, H.AVAIL).rows.map(function(r) {
      return { game: r.game, email: r.email.toLowerCase(), status: r.status, note: r.note, updated: r.updated };
    });
  }
  function runCounts_() {
    if (MEMO._runs) return MEMO._runs;
    var today2 = today_(), dates = {}, cams = cameraMap_(), out = {};
    games_().forEach(function(g) {
      dates[g.code] = g.date;
    });
    readTable_(TABS.GPOS, H.GPOS).rows.forEach(function(r) {
      var email = r.email.toLowerCase();
      if (!email) return;
      var d = dates[r.game] || "";
      var bucket = d && d < today2 ? "done" : "sched";
      var keys = [countsAs_(r.position)];
      if (keys[0] === CAMERA_OP && cams[r.camId]) keys.push("Camera \u2013 " + cams[r.camId].type);
      out[email] = out[email] || {};
      keys.forEach(function(k) {
        out[email][k] = out[email][k] || { done: 0, sched: 0 };
        out[email][k][bucket]++;
      });
    });
    MEMO._runs = out;
    return out;
  }
  function versionOf_(code) {
    var g = game_(code);
    var payload = JSON.stringify([
      gamePositions_(code),
      gamePov_(code),
      gameSchedule_(code),
      gameStrike_(code),
      g.crews,
      g.bcr,
      g.vcr,
      g.locked
    ]);
    return hash_(payload).slice(0, 16);
  }
  function appName_() {
    return PropertiesService.getScriptProperties().getProperty("APP_NAME") || "Crew Site";
  }
  function secret_() {
    var p = PropertiesService.getScriptProperties();
    var s = p.getProperty("TOKEN_SECRET");
    if (!s) {
      s = Utilities.getUuid() + Utilities.getUuid();
      p.setProperty("TOKEN_SECRET", s);
    }
    return s;
  }
  function hash_(s) {
    return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(function(b) {
      return ("0" + ((b + 256) % 256).toString(16)).slice(-2);
    }).join("");
  }
  function hmac_(s) {
    return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, secret_())).replace(/=+$/, "");
  }
  function safeEq_(a, b) {
    a = String(a);
    b = String(b);
    if (a.length !== b.length) return false;
    var d = 0;
    for (var i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return d === 0;
  }
  function makeToken_(email) {
    var body = email + "|" + (Date.now() + CFG.TOKEN_DAYS * 864e5);
    return body + "|" + hmac_(body);
  }
  function readToken_(t) {
    var p = String(t || "").split("|");
    if (p.length !== 3) return null;
    var body = p[0] + "|" + p[1];
    if (!safeEq_(hmac_(body), p[2])) return null;
    if (Number(p[1]) < Date.now()) return null;
    return p[0];
  }
  function auth_(req, level) {
    var email = readToken_(req.token);
    if (!email) throw err_("AUTH", "Please sign in.");
    var p = person_(email);
    if (!p || p.status !== "Active") throw err_("AUTH", "Your account is not active.");
    if (level === "editor" && !p.editor) throw err_("FORBIDDEN", "Editors only.");
    if (level === "admin" && !p.admin) throw err_("FORBIDDEN", "Admins only.");
    return p;
  }
  function newCode_() {
    var hex = Utilities.getUuid().replace(/-/g, "").slice(0, 12);
    return ("000000" + parseInt(hex, 16) % 1e6).slice(-6);
  }
  function validEmail_(e) {
    return /^[^\s@|]+@[^\s@|]+\.[^\s@|]+$/.test(e) && e.length <= 120;
  }
  function rateLimit_(key, max) {
    var c = CacheService.getScriptCache();
    var n = Number(c.get(key) || 0);
    if (n >= max) return false;
    c.put(key, String(n + 1), 3600);
    return true;
  }
  function sendCode_(email, code, purpose) {
    if (MailApp.getRemainingDailyQuota() < 1) throw err_("QUOTA", "Email limit reached for today \u2013 try again tomorrow.");
    var what = purpose === "join" ? "confirm your request to join" : "sign in";
    MailApp.sendEmail({
      to: email,
      subject: appName_() + " code: " + code,
      body: "Your code to " + what + " is " + code + ".\n\nIt expires in 10 minutes. If you did not request this, you can ignore this email."
    });
  }
  function apiRequestCode_(req) {
    var email = str_(req.email).toLowerCase();
    var generic = { message: "If that email is on the roster, a code is on its way. Check your inbox (and spam)." };
    if (!validEmail_(email)) throw err_("BAD", "Enter a valid email address.");
    if (!rateLimit_("rl:" + hash_(email), CFG.CODE_MAX_PER_HOUR)) throw err_("RATE", "Too many codes requested. Try again in an hour.");
    var p = person_(email);
    if (!p || p.status !== "Active") return generic;
    var code = newCode_();
    CacheService.getScriptCache().put("otp:" + hash_(email), JSON.stringify({ h: hash_(code + email), n: 0 }), CFG.CODE_TTL_SEC);
    sendCode_(email, code, "signin");
    return generic;
  }
  function checkCode_(prefix, email, code) {
    var c = CacheService.getScriptCache(), key = prefix + hash_(email);
    var raw = c.get(key);
    if (!raw) throw err_("CODE", "That code has expired. Request a new one.");
    var o = JSON.parse(raw);
    if (o.n >= CFG.CODE_MAX_TRIES) {
      c.remove(key);
      throw err_("CODE", "Too many wrong tries. Request a new code.");
    }
    if (!safeEq_(o.h, hash_(str_(code) + email))) {
      o.n++;
      c.put(key, JSON.stringify(o), CFG.CODE_TTL_SEC);
      throw err_("CODE", "That code is not right. " + (CFG.CODE_MAX_TRIES - o.n) + " tries left.");
    }
    c.remove(key);
    return o;
  }
  function apiVerifyCode_(req) {
    var email = str_(req.email).toLowerCase();
    checkCode_("otp:", email, req.code);
    var p = person_(email);
    if (!p || p.status !== "Active") throw err_("AUTH", "Your account is not active.");
    return { token: makeToken_(email), user: userOut_(p) };
  }
  function apiRequestJoin_(req) {
    var email = str_(req.email).toLowerCase();
    var name = str_(req.name).slice(0, 80), phone = str_(req.phone).slice(0, 30), title = str_(req.title);
    if (!name) throw err_("BAD", "Enter your name.");
    if (!validEmail_(email)) throw err_("BAD", "Enter a valid email address.");
    if (["Student", "Freelance", "Staff"].indexOf(title) < 0) throw err_("BAD", "Choose Student, Freelance or Staff.");
    if (!rateLimit_("rlj:all", CFG.JOIN_MAX_PER_HOUR) || !rateLimit_("rl:" + hash_(email), CFG.CODE_MAX_PER_HOUR))
      throw err_("RATE", "Too many requests. Try again later.");
    var msg = { message: "Check your email for a 6-digit code to confirm your request." };
    if (person_(email)) {
      if (MailApp.getRemainingDailyQuota() > 0)
        MailApp.sendEmail(
          email,
          appName_() + ": you are already on the roster",
          "Someone asked to join " + appName_() + " with this email. You are already on the roster \u2013 just sign in with this email. If your account is still pending, staff will approve it soon."
        );
      return msg;
    }
    var code = newCode_();
    CacheService.getScriptCache().put(
      "join:" + hash_(email),
      JSON.stringify({ h: hash_(code + email), n: 0, name, phone, title }),
      CFG.CODE_TTL_SEC
    );
    sendCode_(email, code, "join");
    return msg;
  }
  function apiVerifyJoin_(req) {
    var email = str_(req.email).toLowerCase();
    var o = checkCode_("join:", email, req.code);
    if (person_(email)) return { message: "You are already on the roster." };
    var t = roster_().table;
    var row = [];
    for (var i = 0; i < t.headers.length; i++) row.push("");
    var vals = {
      email,
      name: o.name,
      phone: o.phone,
      title: o.title,
      status: "Pending",
      editor: "N",
      admin: "N",
      hide: "N",
      joined: Utilities.formatDate(/* @__PURE__ */ new Date(), tz_(), "M/d/yyyy"),
      notes: "Requested via site"
    };
    Object.keys(vals).forEach(function(k) {
      row[t.idx[k]] = k === "joined" ? vals[k] : cell_(vals[k]);
    });
    t.sh.appendRow(row);
    log_({ email }, "Join request", "", TABS.ROSTER, email, "", "Pending");
    return { message: "Thanks! Your request is in. You can sign in once staff approve it." };
  }
  function userOut_(p) {
    return { email: p.email, name: p.name, title: p.title, editor: p.editor, admin: p.admin };
  }
  function apiPublicSchedule_() {
    var today2 = today_();
    return {
      app: appName_(),
      games: games_().filter(function(g) {
        return g.date >= today2;
      }).slice(0, 300).map(function(g) {
        return {
          code: g.code,
          date: g.date,
          time: g.time || "TBD",
          sport: g.sport,
          opp: g.opp,
          network: g.network,
          crews: g.crews
        };
      })
    };
  }
  function apiMe_(req, user) {
    return { user: userOut_(user), app: appName_(), today: today_() };
  }
  function canEdit_(user, g) {
    if (!user.editor) return { ok: false, why: "Editors only." };
    if (g.locked) return { ok: false, why: "Locked" + (g.lockedBy ? " by " + g.lockedBy : "") + ". An admin can unlock it." };
    if (g.date && g.date < today_() && !user.admin) return { ok: false, why: "This game is in the past. Only admins can change it." };
    return { ok: true, why: "" };
  }
  function apiGames_(req, user) {
    var mine = {}, slots = {}, filled = {};
    readTable_(TABS.GPOS, H.GPOS).rows.forEach(function(r) {
      slots[r.game] = (slots[r.game] || 0) + 1;
      if (r.email) filled[r.game] = (filled[r.game] || 0) + 1;
      if (r.email.toLowerCase() === user.email) (mine[r.game] = mine[r.game] || []).push(r.slot);
    });
    var av = {};
    availability_().forEach(function(a) {
      if (a.email === user.email) av[a.game] = { status: a.status, note: a.note };
    });
    return {
      user: userOut_(user),
      today: today_(),
      sports: sports_(),
      games: games_().map(function(g) {
        var o = publicGame_(g);
        o.mine = mine[g.code] || [];
        o.availability = av[g.code] || null;
        o.slots = slots[g.code] || 0;
        o.filled = filled[g.code] || 0;
        return o;
      })
    };
  }
  function apiSetAvailability_(req, user) {
    var g = game_(req.game);
    var status = str_(req.status), note = str_(req.note).slice(0, CFG.NOTE_MAX);
    if (status && STATUSES.indexOf(status) < 0) throw err_("BAD", "Pick Available, Maybe or Unavailable.");
    if (g.locked) throw err_("LOCKED", "This game is locked.");
    if (g.date && g.date < today_()) throw err_("PAST", "This game has already happened.");
    var old = availability_().filter(function(a) {
      return a.game === g.code && a.email === user.email;
    })[0];
    rewriteBlock_(
      TABS.AVAIL,
      H.AVAIL,
      function(r) {
        return !(r.game === g.code && r.email.toLowerCase() === user.email);
      },
      status ? [{ game: g.code, email: user.email, status, note, updated: /* @__PURE__ */ new Date() }] : []
    );
    log_(
      user,
      "Availability",
      g.code,
      TABS.AVAIL,
      user.email,
      old ? old.status + (old.note ? " \u2013 " + old.note : "") : "",
      status ? status + (note ? " \u2013 " + note : "") : "(cleared)"
    );
    return { status, note };
  }
  function apiCrewSheet_(req, user) {
    var g = game_(req.game);
    var cams = cameraMap_(), cat = catalogMap_();
    var people = {};
    roster_().list.forEach(function(p) {
      people[p.email] = p;
    });
    var positions = gamePositions_(g.code).filter(function(p) {
      return g.crews[p.crew];
    }).map(function(p) {
      var who = people[p.email];
      var cam = cams[p.camId] || null;
      return {
        crew: p.crew,
        slot: p.slot,
        position: p.position,
        notes: p.notes,
        camNum: p.camNum,
        ccu: p.ccu,
        model: p.model,
        lens: p.lens,
        cam: cam ? { id: cam.id, desc: cam.desc, type: cam.type, path: p.pathOverride || cam.path } : null,
        isCamera: (cat[p.position] ? cat[p.position].countsAs : p.position) === CAMERA_OP,
        name: who ? who.name : p.email ? p.email : "",
        phone: who && (!who.hide || user.editor) ? who.phone : "",
        email: who ? who.email : p.email,
        me: p.email === user.email
      };
    });
    var sched = gameSchedule_(g.code);
    var usingDefault = false;
    if (!sched.length) {
      sched = defaultSchedule_(g.sportCode);
      usingDefault = sched.length > 0;
    }
    var times = scheduleTimes_(g, sched);
    sched = sched.map(function(r, i) {
      r.timeText = times[i];
      return r;
    });
    var pov = gamePov_(g.code).map(function(v) {
      var cam = cams[v.camId] || null;
      return {
        camNum: v.camNum,
        fs: v.fs,
        notes: v.notes,
        model: v.model,
        lens: v.lens,
        cam: cam ? { id: cam.id, desc: cam.desc, type: cam.type, path: v.pathOverride || cam.path } : null
      };
    });
    return {
      game: publicGame_(g),
      positions,
      pov,
      schedule: sched,
      scheduleIsDefault: usingDefault,
      strike: gameStrike_(g.code),
      canEdit: canEdit_(user, g).ok,
      user: userOut_(user)
    };
  }
  function apiMyProfile_(req, user) {
    var runs = runCounts_()[user.email] || {};
    var today2 = today_(), list = [];
    var gm = {};
    games_().forEach(function(g) {
      gm[g.code] = g;
    });
    readTable_(TABS.GPOS, H.GPOS).rows.forEach(function(r) {
      if (r.email.toLowerCase() !== user.email) return;
      var g = gm[r.game];
      if (!g) return;
      list.push({ code: g.code, date: g.date, time: g.time, sport: g.sport, opp: g.opp, slot: r.slot, crew: r.crew, upcoming: g.date >= today2 });
    });
    list.sort(function(a, b) {
      return a.date.localeCompare(b.date);
    });
    return { user: userOut_(user), training: user.training, trainKeys: roster_().trainKeys, runs, assignments: list };
  }
  function apiEditorData_(req, user) {
    var g = game_(req.game);
    var ce = canEdit_(user, g);
    var sched = gameSchedule_(g.code), usingDefault = false;
    if (!sched.length) {
      sched = defaultSchedule_(g.sportCode);
      usingDefault = true;
    }
    var avail = {};
    availability_().forEach(function(a) {
      if (a.game === g.code) avail[a.email] = { status: a.status, note: a.note, updated: a.updated };
    });
    var sameDay = {}, codes = {};
    games_().forEach(function(x) {
      if (x.date === g.date && x.code !== g.code) codes[x.code] = true;
    });
    var slotsPerGame = {}, povPerGame = {};
    readTable_(TABS.GPOV, H.GPOV).rows.forEach(function(r) {
      povPerGame[r.game] = (povPerGame[r.game] || 0) + 1;
    });
    readTable_(TABS.GPOS, H.GPOS).rows.forEach(function(r) {
      slotsPerGame[r.game] = (slotsPerGame[r.game] || 0) + 1;
      var e = r.email.toLowerCase();
      if (codes[r.game] && e) (sameDay[e] = sameDay[e] || []).push(r.game + " (" + r.slot + ")");
    });
    var runs = runCounts_();
    var people = roster_().list.filter(function(p) {
      return p.status === "Active";
    }).map(function(p) {
      return {
        email: p.email,
        name: p.name,
        title: p.title,
        training: p.training,
        runs: runs[p.email] || {},
        sameDay: sameDay[p.email] || []
      };
    }).sort(function(a, b) {
      return a.name.localeCompare(b.name);
    });
    var myNet = gameClass_(g), myGroup = sportGroup_(g.sportCode);
    var copyable = games_().filter(function(x) {
      return (slotsPerGame[x.code] || povPerGame[x.code]) && x.code !== g.code;
    }).map(function(x) {
      var sameNet = !!myNet && gameClass_(x) === myNet, sameSport = sportGroup_(x.sportCode) === myGroup;
      return {
        code: x.code,
        date: x.date,
        sport: x.sport,
        sportCode: x.sportCode,
        opp: x.opp,
        network: x.network,
        netClass: gameClass_(x),
        slots: slotsPerGame[x.code] || 0,
        pov: povPerGame[x.code] || 0,
        match: sameNet && sameSport ? "best" : sameSport ? "sport" : sameNet ? "network" : "other"
      };
    });
    var rank = { best: 0, sport: 1, network: 2, other: 3 };
    copyable.sort(function(a, b) {
      return rank[a.match] - rank[b.match] || b.date.localeCompare(a.date);
    });
    return {
      user: userOut_(user),
      today: today_(),
      game: publicGame_(g),
      canEdit: ce.ok,
      whyNot: ce.why,
      positions: gamePositions_(g.code),
      pov: gamePov_(g.code),
      netClass: myNet,
      schedule: sched,
      scheduleIsDefault: usingDefault,
      strike: gameStrike_(g.code),
      defaultSchedule: defaultSchedule_(g.sportCode),
      catalog: catalog_(),
      cameras: cameras_(),
      equipment: equipment_(),
      locations: locations_(),
      people,
      availability: avail,
      copyable,
      version: versionOf_(g.code)
    };
  }
  function apiGameRows_(req) {
    var g = game_(req.game);
    var sched = gameSchedule_(g.code);
    return {
      game: publicGame_(g),
      positions: gamePositions_(g.code).map(function(p) {
        p.ccu = "";
        return p;
      }),
      pov: gamePov_(g.code).map(function(v) {
        v.fs = "";
        return v;
      }),
      schedule: sched.length ? sched : defaultSchedule_(g.sportCode),
      strike: gameStrike_(g.code)
    };
  }
  function apiSaveGame_(req, user) {
    var g = game_(req.game);
    var ce = canEdit_(user, g);
    if (!ce.ok) throw err_("LOCKED", ce.why);
    if (str_(req.version) !== versionOf_(g.code))
      throw err_("CONFLICT", "Someone else saved this crew sheet since you opened it. Reload to see their changes.");
    var cat = catalogMap_(), cams = cameraMap_();
    var active = {};
    roster_().list.forEach(function(p) {
      if (p.status === "Active") active[p.email] = p;
    });
    var locs = {};
    locations_().forEach(function(l) {
      locs[l.name] = true;
    });
    var c = req.crews || {};
    var master = {
      bc: c.Broadcast ? "Y" : "N",
      os: c["On-Site"] ? "Y" : "N",
      vb: c.Videoboard ? "Y" : "N",
      bcr: str_(c.bcr),
      vcr: str_(c.vcr)
    };
    if (master.bcr && !locs[master.bcr]) throw err_("BAD", 'Unknown control room "' + master.bcr + '".');
    if (master.vcr && !locs[master.vcr]) throw err_("BAD", 'Unknown control room "' + master.vcr + '".');
    if (req.copiedFrom) master.copiedFrom = str_(req.copiedFrom).slice(0, 60);
    var orderBy = {};
    var positions = (req.positions || []).map(function(p, i) {
      var crew = str_(p.crew), pos = str_(p.position), email = str_(p.email).toLowerCase();
      if (CREWS.indexOf(crew) < 0) throw err_("BAD", "Row " + (i + 1) + ': unknown crew "' + crew + '".');
      if (!cat[pos]) throw err_("BAD", "Row " + (i + 1) + ': unknown position "' + pos + '".');
      if (email && !active[email]) throw err_("BAD", "Row " + (i + 1) + ": " + email + " is not an active roster member.");
      var camId = str_(p.camId);
      if (camId && !cams[camId]) throw err_("BAD", "Row " + (i + 1) + ': unknown camera position "' + camId + '".');
      var camNum = str_(p.camNum);
      if (camNum && !/^[A-Za-z0-9 -]{1,8}$/.test(camNum)) throw err_("BAD", "Row " + (i + 1) + ": camera number looks wrong.");
      orderBy[crew] = (orderBy[crew] || 0) + 1;
      return {
        game: g.code,
        crew,
        order: orderBy[crew],
        slot: str_(p.slot).slice(0, 40) || pos,
        position: pos,
        camNum: camNum ? isNaN(Number(camNum)) ? camNum : Number(camNum) : "",
        camId,
        model: str_(p.model).slice(0, 40),
        lens: str_(p.lens).slice(0, 40),
        ccu: str_(p.ccu).slice(0, 30),
        pathOverride: str_(p.pathOverride).slice(0, 200),
        email,
        source: ["Added", "Copied", "Imported"].indexOf(str_(p.source)) >= 0 ? str_(p.source) : "Added",
        copiedFrom: str_(p.copiedFrom).slice(0, 60),
        notes: str_(p.notes).slice(0, 120)
      };
    });
    if (positions.length > 200) throw err_("BAD", "Too many slots (max 200).");
    var keepPov = !Array.isArray(req.pov);
    var pov = (req.pov || []).filter(function(v) {
      return str_(v.camId) || str_(v.camNum);
    }).map(function(v, i) {
      var camId = str_(v.camId), camNum = str_(v.camNum);
      if (camId && !cams[camId]) throw err_("BAD", "POV camera " + (i + 1) + ': unknown camera position "' + camId + '".');
      if (camNum && !/^[A-Za-z0-9 -]{1,8}$/.test(camNum)) throw err_("BAD", "POV camera " + (i + 1) + ": camera number looks wrong.");
      return {
        game: g.code,
        order: i + 1,
        camNum: camNum ? isNaN(Number(camNum)) ? camNum : Number(camNum) : "",
        camId,
        model: str_(v.model).slice(0, 40),
        lens: str_(v.lens).slice(0, 40),
        fs: str_(v.fs).slice(0, 30),
        pathOverride: str_(v.pathOverride).slice(0, 200),
        notes: str_(v.notes).slice(0, 120)
      };
    });
    if (pov.length > 100) throw err_("BAD", "Too many POV cameras (max 100).");
    var schedule = (req.schedule || []).map(function(r, i) {
      var anchor = r.anchor === "On-Air" ? "On-Air" : "Tip/Game Time";
      var off = str_(r.offset);
      if (off && parseOffset_(off) === null) throw err_("BAD", "Schedule row " + (i + 1) + ": offset must look like -4:45 or +0:15.");
      var ov = str_(r.override);
      if (ov && parseTime_(ov) === null) throw err_("BAD", "Schedule row " + (i + 1) + ": fixed time must look like 6:00 AM.");
      var forList = String(r.crewCallFor || "").split(",").map(str_).filter(function(x) {
        return CREWS.indexOf(x) >= 0;
      });
      return {
        game: g.code,
        order: i + 1,
        label: str_(r.label).slice(0, 120) || "(untitled)",
        anchor,
        offset: off && off.charAt(0) !== "-" && off.charAt(0) !== "+" && off !== "0:00" ? "+" + off : off,
        override: ov ? fmtTime_(parseTime_(ov)) : "",
        crewCall: r.crewCall ? "Y" : "N",
        crewCallFor: forList.join(", "),
        source: ["Default", "Added", "Copied"].indexOf(str_(r.source)) >= 0 ? str_(r.source) : "Added",
        notes: str_(r.notes).slice(0, 120)
      };
    });
    var strike = (req.strike || []).filter(function(s) {
      return str_(s.dept) || str_(s.instr);
    }).map(function(s, i) {
      return { game: g.code, order: i + 1, dept: str_(s.dept).slice(0, 40), instr: str_(s.instr).slice(0, 200) };
    });
    var before = {};
    gamePositions_(g.code).forEach(function(p) {
      before[p.crew + "|" + p.slot] = p.email;
    });
    var after = {};
    positions.forEach(function(p) {
      after[p.crew + "|" + p.slot] = p.email;
    });
    var changes = [];
    Object.keys(after).forEach(function(k) {
      if ((before[k] || "") !== after[k]) changes.push([k.split("|")[1], before[k] || "", after[k] || "(open)"]);
    });
    Object.keys(before).forEach(function(k) {
      if (!(k in after) && before[k]) changes.push([k.split("|")[1], before[k], "(slot removed)"]);
    });
    rewriteBlock_(TABS.GPOS, H.GPOS, function(r) {
      return r.game !== g.code;
    }, positions);
    if (!keepPov) rewriteBlock_(TABS.GPOV, H.GPOV, function(r) {
      return r.game !== g.code;
    }, pov);
    rewriteBlock_(TABS.GSCHED, H.GSCHED, function(r) {
      return r.game !== g.code;
    }, schedule);
    rewriteBlock_(TABS.GSTRIKE, H.GSTRIKE, function(r) {
      return r.game !== g.code;
    }, strike);
    setCells_(TABS.MASTER, H.MASTER, g._row, master);
    log_(user, "Save crew sheet", g.code, TABS.GPOS, positions.length + " slots, " + (keepPov ? "POV unchanged" : pov.length + " POV cameras") + ", " + schedule.length + " schedule items", "", "");
    changes.slice(0, 60).forEach(function(ch) {
      log_(user, "Assign", g.code, TABS.GPOS, ch[0], ch[1], ch[2]);
    });
    MEMO = {};
    return { version: versionOf_(g.code), saved: positions.length };
  }
  function apiPeople_(req, user) {
    var runs = runCounts_();
    return {
      user: userOut_(user),
      trainKeys: roster_().trainKeys,
      people: roster_().list.map(function(p) {
        var r = runs[p.email] || {}, done = 0, sched = 0;
        Object.keys(r).forEach(function(k) {
          if (k.indexOf("Camera \u2013 ") === 0) return;
          done += r[k].done;
          sched += r[k].sched;
        });
        return {
          email: p.email,
          name: p.name,
          title: p.title,
          status: p.status,
          editor: p.editor,
          admin: p.admin,
          phone: p.phone,
          joined: p.joined,
          training: p.training,
          runs: r,
          done,
          sched
        };
      }).sort(function(a, b) {
        return a.name.localeCompare(b.name);
      })
    };
  }
  function apiSetLock_(req, user) {
    var g = game_(req.game);
    var on = !!req.locked;
    setCells_(TABS.MASTER, H.MASTER, g._row, on ? { locked: "Y", lockedBy: user.email, lockedAt: /* @__PURE__ */ new Date() } : { locked: "N", lockedBy: "", lockedAt: "" });
    log_(user, on ? "Lock" : "Unlock", g.code, TABS.MASTER, "Locked", on ? "N" : "Y", on ? "Y" : "N");
    MEMO = {};
    return { locked: on, version: versionOf_(g.code) };
  }
  function apiApprove_(req, user) {
    var p = person_(req.email);
    if (!p) throw err_("NOTFOUND", "Not on the roster.");
    var approve = req.decision === "approve";
    var status = approve ? "Active" : "Inactive";
    setCells_(TABS.ROSTER, H.ROSTER, p._row, { status });
    log_(user, approve ? "Approve member" : "Deny member", "", TABS.ROSTER, p.email, p.status, status);
    if (approve && MailApp.getRemainingDailyQuota() > 0) {
      var site = PropertiesService.getScriptProperties().getProperty("SITE_URL") || "";
      MailApp.sendEmail(
        p.email,
        appName_() + ": you are approved",
        "You have been approved on " + appName_() + ". Sign in with this email" + (site ? " at " + site : "") + "."
      );
    }
    return { email: p.email, status };
  }
  return { handle_, checkSetup: checkSetup2, ROUTES };
}

// supabase/functions/crew-api/core.js
var TABLES = [
  ["Master Schedule", "master_schedule"],
  ["Master Key Columns", "master_key_columns"],
  ["Sports", "sports"],
  ["Positions", "positions"],
  ["Camera Positions", "camera_positions"],
  ["Equipment", "equipment"],
  ["Default Schedule", "default_schedule"],
  ["Locations", "locations"],
  ["Roster", "roster"],
  ["Game Positions", "game_positions"],
  ["Game POV Cameras", "game_pov_cameras"],
  ["Game Schedule", "game_schedule"],
  ["Game Strike", "game_strike"],
  ["Availability", "availability"],
  ["Change Log", "change_log"]
];
var TABLE_OF = Object.fromEntries(TABLES);
var WRITE_ACTIONS = /* @__PURE__ */ new Set([
  "setAvailability",
  "saveGame",
  "setLock",
  "approve",
  "requestCode",
  "verifyCode",
  "requestJoin",
  "verifyJoin"
]);
var LOCK_KEY = 7428101;
var q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
var today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(/* @__PURE__ */ new Date());
async function loadState(tx, withLock) {
  if (withLock) await tx.unsafe("select pg_advisory_xact_lock($1)", [LOCK_KEY]);
  const cols = await tx.unsafe(
    `select table_name, array_agg(column_name::text order by ordinal_position) as cols
       from information_schema.columns where table_schema = 'crewdb' group by table_name`
  );
  const headerOf = {};
  cols.forEach((r) => {
    headerOf[r.table_name] = r.cols.filter((c) => c !== "_row");
  });
  const selects = TABLES.map(([, t]) => `(select coalesce(json_agg(x order by x._row), '[]'::json) from crewdb.${t} x) as ${t}`).join(",\n");
  const [data] = await tx.unsafe(`select ${selects}`);
  const sheets = {};
  for (const [tab, t] of TABLES) {
    const header = headerOf[t];
    if (!header) continue;
    const rows = (typeof data[t] === "string" ? JSON.parse(data[t]) : data[t]) || [];
    sheets[tab] = [header.slice()].concat(rows.map((r) => header.map((h) => r[h] == null ? "" : r[h])));
  }
  const props = {};
  (await tx.unsafe("select key, value from crewdb.app_props")).forEach((r) => {
    props[r.key] = r.value;
  });
  const cache = {};
  (await tx.unsafe(`select key, value, (extract(epoch from expires_at) * 1000)::float8 as exp
                      from crewdb.app_cache where expires_at > now()`)).forEach((r) => {
    cache[r.key] = { v: r.value, exp: Number(r.exp) };
  });
  const mk = "mailcount:" + today();
  return { sheets, props, cache, mailCount: Number((cache[mk] || {}).v || 0), mailKey: mk };
}
async function insertRows(tx, table, header, rows) {
  const width = header.length;
  for (let i = 0; i < rows.length; i += 1e3) {
    const chunk = rows.slice(i, i + 1e3), params = [], values = [];
    chunk.forEach((r) => {
      const ph = [];
      for (let c = 0; c < width; c++) {
        const v = r[c];
        params.push(v == null ? "" : String(v));
        ph.push("$" + params.length);
      }
      values.push("(" + ph.join(",") + ")");
    });
    await tx.unsafe(`insert into crewdb.${table} (${header.map(q).join(",")}) values ${values.join(",")}`, params);
  }
}
var blank = (r) => !(r || []).some((v) => v !== "" && v !== null && v !== void 0);
async function saveState(tx, state, sheets, changes, withLock) {
  for (const [tab, sh] of Object.entries(sheets)) {
    if (!sh.dirty) continue;
    if (!withLock) {
      console.warn('Ignoring an unexpected change to "' + tab + '" from a read-only request.');
      continue;
    }
    const t = TABLE_OF[tab], header = sh.rows[0];
    if (!sh.rewritten) {
      await insertRows(tx, t, header, sh.appended.filter((r) => !blank(r)));
    } else {
      await tx.unsafe(`delete from crewdb.${t}`);
      await insertRows(tx, t, header, sh.rows.slice(1).filter((r) => !blank(r)));
    }
  }
  for (const [k, v] of Object.entries(changes.props)) {
    await tx.unsafe("insert into crewdb.app_props (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value", [k, v]);
  }
  if (changes.mail.length) {
    const end = new Date(Date.now() + 36 * 36e5);
    changes.cachePut[state.mailKey] = { v: String(state.mailCount), exp: end.getTime() };
  }
  for (const [k, o] of Object.entries(changes.cachePut)) {
    await tx.unsafe(`insert into crewdb.app_cache (key, value, expires_at) values ($1, $2, to_timestamp($3 / 1000.0))
                     on conflict (key) do update set value = excluded.value, expires_at = excluded.expires_at`, [k, o.v, o.exp]);
  }
  for (const k of Object.keys(changes.cacheDel)) await tx.unsafe("delete from crewdb.app_cache where key = $1", [k]);
  if (withLock) await tx.unsafe("delete from crewdb.app_cache where expires_at < now()");
}
var SEND_FLOWS = { requestCode: "signin", requestJoin: "join" };
var VERIFY_FLOWS = { verifyCode: "signin", verifyJoin: "join" };
var codeKey = (flow, email) => "sbcode:" + flow + ":" + String(email || "").trim().toLowerCase();
async function handleRequest(sql2, req, opts2 = {}) {
  req = req || {};
  const action = req.action, withLock = WRITE_ACTIONS.has(action);
  const vflow = VERIFY_FLOWS[action], sflow = SEND_FLOWS[action];
  const authOk = vflow ? await opts2.checkCode(String(req.email || "").trim().toLowerCase(), req.code) : false;
  let result;
  const sendTo = [], notSent = [];
  await sql2.begin(async (tx) => {
    const state = await loadState(tx, withLock);
    state.mailLimit = opts2.mailLimit || 400;
    state.adminEmail = opts2.adminEmail || "";
    const { services, sheets, changes } = makeServices(state);
    let run = req, vkey = null;
    if (vflow) {
      vkey = codeKey(vflow, req.email);
      run = Object.assign({}, req, { code: authOk && state.cache[vkey] ? state.cache[vkey].v : "wrong-code" });
    }
    result = makeBackend(services).handle_(run);
    if (vkey && result && result.ok) {
      delete changes.cachePut[vkey];
      changes.cacheDel[vkey] = true;
    }
    const mails = changes.mail;
    changes.mail = [];
    for (const m of mails) {
      const code = sflow && (String(m.subject || "").match(/code: (\d{6})$/) || [])[1];
      if (code) {
        changes.cachePut[codeKey(sflow, m.to)] = { v: code, exp: Date.now() + 6e5 };
        changes.mail.push(m);
        sendTo.push(String(m.to).toLowerCase());
      } else notSent.push(m);
    }
    await saveState(tx, state, sheets, changes, withLock);
  });
  for (const to of sendTo) {
    try {
      await opts2.sendCode(to);
    } catch (e) {
      console.error("Code email to " + to + " failed: " + (e && e.message ? e.message : e));
    }
  }
  notSent.forEach((m) => console.log('Not emailed (Supabase only sends sign-in codes): "' + m.subject + '" to ' + m.to));
  return result;
}
async function checkSetup(sql2) {
  let problems = [];
  await sql2.begin(async (tx) => {
    const state = await loadState(tx, false);
    state.mailLimit = 0;
    const { services } = makeServices(state);
    problems = makeBackend(services).checkSetup();
  });
  return problems;
}

// supabase/functions/crew-api/supabase-auth.js
var env = (k) => (globalThis.Deno ? Deno.env.get(k) : globalThis.process?.env?.[k]) || "";
function apiKey() {
  if (env("SUPABASE_PUBLIC_KEY")) return env("SUPABASE_PUBLIC_KEY");
  try {
    const keys = JSON.parse(env("SUPABASE_PUBLISHABLE_KEYS") || "{}");
    if (keys.default) return keys.default;
    const first = Object.values(keys)[0];
    if (first) return first;
  } catch {
  }
  return env("SUPABASE_ANON_KEY");
}
async function post(path, body) {
  const r = await fetch(env("SUPABASE_URL") + "/auth/v1/" + path, {
    method: "POST",
    headers: { apikey: apiKey(), "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return { ok: r.ok, status: r.status, text: r.ok ? "" : (await r.text()).slice(0, 300) };
}
async function sendCode(email) {
  const r = await post("otp", { email, create_user: true });
  if (!r.ok) throw new Error("Supabase Auth could not send the code (" + r.status + "): " + r.text);
}
async function checkCode(email, code) {
  if (!/^\d{4,10}$/.test(String(code || ""))) return false;
  const r = await post("verify", { type: "email", email, token: String(code) });
  if (!r.ok && r.status >= 500) console.error("Supabase Auth verify error " + r.status + ": " + r.text);
  return r.ok;
}

// supabase/functions/crew-api/index.ts
var sql = postgres(Deno.env.get("SUPABASE_DB_URL"), { prepare: false, max: 4, idle_timeout: 20, onnotice: () => {
} });
var ORIGIN = Deno.env.get("ALLOWED_ORIGIN") || "*";
var opts = {
  sendCode,
  checkCode,
  mailLimit: Number(Deno.env.get("MAIL_DAILY_LIMIT") || 400)
};
function reply(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": ORIGIN,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return reply({}, 204);
  try {
    if (req.method === "GET") {
      const problems = await checkSetup(sql);
      return reply({ ok: true, data: { status: problems.length ? "setup problems" : "running", problems } });
    }
    if (req.method !== "POST") return reply({ ok: false, error: "Bad request", code: "BAD" }, 405);
    const text = await req.text();
    if (text.length > 5e5) return reply({ ok: false, error: "Request too large.", code: "BAD" }, 413);
    let body;
    try {
      body = JSON.parse(text || "{}");
    } catch {
      return reply({ ok: false, error: "Bad request", code: "BAD" });
    }
    return reply(await handleRequest(sql, body, opts));
  } catch (e) {
    console.error(e);
    return reply({ ok: false, error: "Server error \u2013 please try again.", code: "SERVER" }, 500);
  }
});
