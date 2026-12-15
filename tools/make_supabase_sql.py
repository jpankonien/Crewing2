#!/usr/bin/env python3
"""
Builds the Supabase SQL for the crew database.

  python3 tools/make_supabase_sql.py setup  > supabase/setup.sql
  python3 tools/make_supabase_sql.py csv  <folder of tab CSVs>  > import_data.sql
  python3 tools/make_supabase_sql.py seed demo/seed.js         > demo_data.sql

Every Sheet tab becomes a table in the `crewdb` schema with the SAME column
headers, so backend/crew-backend.js (which finds columns by header text) runs unchanged.
Grey formula columns are left out - the backend never reads them.
"""
import csv, json, re, sys, pathlib

# Sheet tab -> (table name, input columns in order)
TABLES = [
    ("Master Schedule", "master_schedule", ["Game Code", "Date", "Day of the Week", "Time (Game / Tip)",
        "On-Air Time (if different)", "Sport", "Opponent", "Game", "Team TRI", "Venue", "NETWORK", "SPECIALS",
        "Broadcast Crew", "On-Site Crew", "Videoboard Crew", "Broadcast Control Room", "Videoboard Control Room",
        "Encoder", "Audio", "Cameras", "RF?", "Locked", "Locked By", "Locked At", "Copied From Game", "Notes"]),
    ("Master Key Columns", "master_key_columns", ["Column Header", "Position", "Occurrence #", "Notes"]),
    ("Sports", "sports", ["Sport Code", "Sport", "Default Venue", "Example On-Air", "Example Tip/Game Time", "Notes"]),
    ("Positions", "positions", ["Position", "Category", "Crew", "Counts As (if not itself)", "Label Pattern",
        "Trainable", "Order", "Active", "Notes"]),
    ("Camera Positions", "camera_positions", ["Camera Position ID", "Venue", "Description", "Type",
        "Pathway to PCR", "Active", "Notes"]),
    ("Equipment", "equipment", ["Camera Model", "Lens", "Notes"]),
    ("Default Schedule", "default_schedule", ["Sport Code", "Order", "Label", "Anchor", "Offset (±H:MM)",
        "Crew Call?", "Crew Call For", "Notes"]),
    ("Locations", "locations", ["Location", "Type", "Parent Venue", "Notes"]),
    ("Roster", "roster", None),  # base columns + one training column per trainable position (from the data)
    ("Game Positions", "game_positions", ["Game Code", "Crew", "Order", "Slot Label", "Position", "Camera #",
        "Camera Position ID", "Camera Model", "Lens", "CCU", "Pathway Override", "Assigned Email", "Source",
        "Copied From", "Notes"]),
    ("Game POV Cameras", "game_pov_cameras", ["Game Code", "Order", "Camera #", "Camera Position ID",
        "Camera Model", "Lens", "FS", "Pathway Override", "Notes"]),
    ("Game Schedule", "game_schedule", ["Game Code", "Order", "Label", "Anchor", "Offset (±H:MM)",
        "Fixed Time Override", "Crew Call?", "Crew Call For", "Source", "Notes"]),
    ("Game Strike", "game_strike", ["Game Code", "Order", "Department", "Instruction"]),
    ("Availability", "availability", ["Game Code", "Email", "Status", "Note", "Updated At"]),
    ("Change Log", "change_log", ["Timestamp", "User Email", "Action", "Game Code", "Tab", "Item",
        "Old Value", "New Value"]),
]
ROSTER_BASE = ["Name", "Email", "Phone", "Title", "Status", "Editor", "Admin", "Hide Phone", "Joined", "Notes"]
DEFAULT_TRAINING = ["Camera – Hard", "Camera – Handheld", "Camera – PTZ", "Producer", "Director", "AD", "AP", "TD",
    "EIC", "PCR Engineer", "A1", "V", "Xpression", "Xpression/Tagboard", "Scorebug", "Dash", "Tape", "Talent Spotter",
    "Spotter", "O Stats", "RED HAT", "On Site E2", "TOC", "A2", "Parab", "Production Assistant", "Piero", "Utility",
    "Tessera", "BV Producer", "BV Director", "Tape Producer", "BV TD", "Dak", "BV Xpression", "Clips", "BV Tape",
    "OPS PCR", "OPS Field"]

def ident(s): return '"' + s.replace('"', '""') + '"'
def lit(v):
    v = "" if v is None else str(v)
    v = re.sub(r"[‎‏‪-‮]", "", v)
    return "'" + v.replace("'", "''") + "'"

def columns(tab, sheet_rows=None):
    for t, name, cols in TABLES:
        if t == tab:
            if cols is not None: return cols
            if sheet_rows:
                hdr = [str(h).strip() for h in sheet_rows[0]]
                after = hdr[hdr.index("Notes") + 1:] if "Notes" in hdr else []
                return ROSTER_BASE + [h for h in after if h]
            return ROSTER_BASE + DEFAULT_TRAINING
    raise KeyError(tab)

def setup_sql():
    out = ["-- Crew Site database: one table per former Sheet tab (schema crewdb).",
           "-- Run once in Supabase > SQL Editor. Safe to re-run (creates only what's missing).",
           "create schema if not exists crewdb;", ""]
    for tab, name, _ in TABLES:
        cols = columns(tab)
        out.append(f"-- Tab: {tab}")
        out.append(f"create table if not exists crewdb.{name} (\n  _row bigint generated always as identity primary key,\n"
                   + ",\n".join(f"  {ident(c)} text not null default ''" for c in cols) + "\n);")
    out += ["",
            "-- Settings the backend keeps (token secret, app name, site URL).",
            "create table if not exists crewdb.app_props (key text primary key, value text not null);",
            "-- Short-lived data: sign-in codes, rate limits, daily email count.",
            "create table if not exists crewdb.app_cache (key text primary key, value text not null, expires_at timestamptz not null);",
            "",
            "-- Lock it down: only the Edge Function (connecting as the database owner) can read or write.",
            "-- The website never talks to these tables directly.",
            "revoke all on schema crewdb from public, anon, authenticated;",
            "revoke all on all tables in schema crewdb from public, anon, authenticated;",
            "alter default privileges in schema crewdb revoke all on tables from public, anon, authenticated;"]
    for _, name, _ in TABLES:
        out.append(f"alter table crewdb.{name} enable row level security;")
    out += ["alter table crewdb.app_props enable row level security;",
            "alter table crewdb.app_cache enable row level security;", "",
            "-- Defaults (edit the values to suit; APP_NAME shows in emails, SITE_URL in approval emails).",
            "insert into crewdb.app_props (key, value) values ('APP_NAME', 'Crew Site') on conflict (key) do nothing;",
            "insert into crewdb.app_props (key, value) values ('SITE_URL', '') on conflict (key) do nothing;",
            "insert into crewdb.app_props (key, value)",
            "  values ('TOKEN_SECRET', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))",
            "  on conflict (key) do nothing;", ""]
    return "\n".join(out)

def data_sql(sheets, label):
    """sheets: {tab: [header_row, row, row, ...]} -> SQL that replaces every table's rows."""
    out = [f"-- Data import ({label}). Replaces the rows of every crewdb table. Run AFTER setup.sql.",
           "set client_min_messages = warning;", "begin;"]
    for tab, name, _ in TABLES:
        rows = sheets.get(tab)
        if rows is None: continue
        cols = columns(tab, rows)
        if tab == "Roster":  # make sure every training column exists
            for c in cols:
                out.append(f"alter table crewdb.roster add column if not exists {ident(c)} text not null default '';")
        hdr = [str(h).strip() for h in rows[0]]
        pos = {c: hdr.index(c) for c in cols if c in hdr}
        body = []
        for r in rows[1:]:
            vals = [r[pos[c]] if c in pos and pos[c] < len(r) else "" for c in cols]
            vals = ["" if v is None else str(v).strip() for v in vals]
            if not any(vals): continue      # skip fully blank rows
            body.append(vals)
        out.append(f"delete from crewdb.{name};")
        for i in range(0, len(body), 500):
            chunk = body[i:i + 500]
            out.append(f"insert into crewdb.{name} ({', '.join(ident(c) for c in cols)}) values\n" +
                       ",\n".join("  (" + ", ".join(lit(v) for v in row) + ")" for row in chunk) + ";")
    out.append("commit;")
    return "\n".join(out)

if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "setup":
        print(setup_sql())
    elif mode == "csv":
        folder = pathlib.Path(sys.argv[2]); sheets = {}
        for tab, _, _ in TABLES:
            f = folder / (tab.replace(" ", "_") + ".csv")
            if f.exists(): sheets[tab] = list(csv.reader(open(f, encoding="utf-8")))
        print(data_sql(sheets, "from Google Sheet CSVs"))
    elif mode == "seed":
        txt = pathlib.Path(sys.argv[2]).read_text(encoding="utf-8")
        seed = json.loads(txt[txt.index("{"):txt.rstrip().rstrip(";").rindex("}") + 1])
        print(data_sql(seed["sheets"], "demo seed"))
