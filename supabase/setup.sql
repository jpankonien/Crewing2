-- Crew Site database: one table per former Sheet tab (schema crewdb).
-- Run once in Supabase > SQL Editor. Safe to re-run (creates only what's missing).
create schema if not exists crewdb;

-- Tab: Master Schedule
create table if not exists crewdb.master_schedule (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Date" text not null default '',
  "Day of the Week" text not null default '',
  "Time (Game / Tip)" text not null default '',
  "On-Air Time (if different)" text not null default '',
  "Sport" text not null default '',
  "Opponent" text not null default '',
  "Game" text not null default '',
  "Team TRI" text not null default '',
  "Venue" text not null default '',
  "NETWORK" text not null default '',
  "SPECIALS" text not null default '',
  "Broadcast Crew" text not null default '',
  "On-Site Crew" text not null default '',
  "Videoboard Crew" text not null default '',
  "Broadcast Control Room" text not null default '',
  "Videoboard Control Room" text not null default '',
  "Encoder" text not null default '',
  "Audio" text not null default '',
  "Cameras" text not null default '',
  "RF?" text not null default '',
  "Locked" text not null default '',
  "Locked By" text not null default '',
  "Locked At" text not null default '',
  "Copied From Game" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Master Key Columns
create table if not exists crewdb.master_key_columns (
  _row bigint generated always as identity primary key,
  "Column Header" text not null default '',
  "Position" text not null default '',
  "Occurrence #" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Sports
create table if not exists crewdb.sports (
  _row bigint generated always as identity primary key,
  "Sport Code" text not null default '',
  "Sport" text not null default '',
  "Default Venue" text not null default '',
  "Example On-Air" text not null default '',
  "Example Tip/Game Time" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Positions
create table if not exists crewdb.positions (
  _row bigint generated always as identity primary key,
  "Position" text not null default '',
  "Category" text not null default '',
  "Crew" text not null default '',
  "Counts As (if not itself)" text not null default '',
  "Label Pattern" text not null default '',
  "Trainable" text not null default '',
  "Order" text not null default '',
  "Active" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Camera Positions
create table if not exists crewdb.camera_positions (
  _row bigint generated always as identity primary key,
  "Camera Position ID" text not null default '',
  "Venue" text not null default '',
  "Description" text not null default '',
  "Type" text not null default '',
  "Pathway to PCR" text not null default '',
  "Active" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Equipment
create table if not exists crewdb.equipment (
  _row bigint generated always as identity primary key,
  "Camera Model" text not null default '',
  "Lens" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Default Schedule
create table if not exists crewdb.default_schedule (
  _row bigint generated always as identity primary key,
  "Sport Code" text not null default '',
  "Order" text not null default '',
  "Label" text not null default '',
  "Anchor" text not null default '',
  "Offset (±H:MM)" text not null default '',
  "Crew Call?" text not null default '',
  "Crew Call For" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Locations
create table if not exists crewdb.locations (
  _row bigint generated always as identity primary key,
  "Location" text not null default '',
  "Type" text not null default '',
  "Parent Venue" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Roster
create table if not exists crewdb.roster (
  _row bigint generated always as identity primary key,
  "Name" text not null default '',
  "Email" text not null default '',
  "Phone" text not null default '',
  "Title" text not null default '',
  "Status" text not null default '',
  "Editor" text not null default '',
  "Admin" text not null default '',
  "Hide Phone" text not null default '',
  "Joined" text not null default '',
  "Notes" text not null default '',
  "Camera – Hard" text not null default '',
  "Camera – Handheld" text not null default '',
  "Camera – PTZ" text not null default '',
  "Producer" text not null default '',
  "Director" text not null default '',
  "AD" text not null default '',
  "AP" text not null default '',
  "TD" text not null default '',
  "EIC" text not null default '',
  "PCR Engineer" text not null default '',
  "A1" text not null default '',
  "V" text not null default '',
  "Xpression" text not null default '',
  "Xpression/Tagboard" text not null default '',
  "Scorebug" text not null default '',
  "Dash" text not null default '',
  "Tape" text not null default '',
  "Talent Spotter" text not null default '',
  "Spotter" text not null default '',
  "O Stats" text not null default '',
  "RED HAT" text not null default '',
  "On Site E2" text not null default '',
  "TOC" text not null default '',
  "A2" text not null default '',
  "Parab" text not null default '',
  "Production Assistant" text not null default '',
  "Piero" text not null default '',
  "Utility" text not null default '',
  "Tessera" text not null default '',
  "BV Producer" text not null default '',
  "BV Director" text not null default '',
  "Tape Producer" text not null default '',
  "BV TD" text not null default '',
  "Dak" text not null default '',
  "BV Xpression" text not null default '',
  "Clips" text not null default '',
  "BV Tape" text not null default '',
  "OPS PCR" text not null default '',
  "OPS Field" text not null default ''
);
-- Tab: Game Positions
create table if not exists crewdb.game_positions (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Crew" text not null default '',
  "Order" text not null default '',
  "Slot Label" text not null default '',
  "Position" text not null default '',
  "Camera #" text not null default '',
  "Camera Position ID" text not null default '',
  "Camera Model" text not null default '',
  "Lens" text not null default '',
  "CCU" text not null default '',
  "Pathway Override" text not null default '',
  "Assigned Email" text not null default '',
  "Source" text not null default '',
  "Copied From" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Game POV Cameras
create table if not exists crewdb.game_pov_cameras (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Order" text not null default '',
  "Camera #" text not null default '',
  "Camera Position ID" text not null default '',
  "Camera Model" text not null default '',
  "Lens" text not null default '',
  "FS" text not null default '',
  "Pathway Override" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Game Schedule
create table if not exists crewdb.game_schedule (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Order" text not null default '',
  "Label" text not null default '',
  "Anchor" text not null default '',
  "Offset (±H:MM)" text not null default '',
  "Fixed Time Override" text not null default '',
  "Crew Call?" text not null default '',
  "Crew Call For" text not null default '',
  "Source" text not null default '',
  "Notes" text not null default ''
);
-- Tab: Game Strike
create table if not exists crewdb.game_strike (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Order" text not null default '',
  "Department" text not null default '',
  "Instruction" text not null default ''
);
-- Tab: Availability
create table if not exists crewdb.availability (
  _row bigint generated always as identity primary key,
  "Game Code" text not null default '',
  "Email" text not null default '',
  "Status" text not null default '',
  "Note" text not null default '',
  "Updated At" text not null default ''
);
-- Tab: Change Log
create table if not exists crewdb.change_log (
  _row bigint generated always as identity primary key,
  "Timestamp" text not null default '',
  "User Email" text not null default '',
  "Action" text not null default '',
  "Game Code" text not null default '',
  "Tab" text not null default '',
  "Item" text not null default '',
  "Old Value" text not null default '',
  "New Value" text not null default ''
);

-- Settings the backend keeps (token secret, app name, site URL).
create table if not exists crewdb.app_props (key text primary key, value text not null);
-- Short-lived data: sign-in codes, rate limits, daily email count.
create table if not exists crewdb.app_cache (key text primary key, value text not null, expires_at timestamptz not null);

-- Lock it down: only the Edge Function (connecting as the database owner) can read or write.
-- The website never talks to these tables directly.
revoke all on schema crewdb from public, anon, authenticated;
revoke all on all tables in schema crewdb from public, anon, authenticated;
alter default privileges in schema crewdb revoke all on tables from public, anon, authenticated;
alter table crewdb.master_schedule enable row level security;
alter table crewdb.master_key_columns enable row level security;
alter table crewdb.sports enable row level security;
alter table crewdb.positions enable row level security;
alter table crewdb.camera_positions enable row level security;
alter table crewdb.equipment enable row level security;
alter table crewdb.default_schedule enable row level security;
alter table crewdb.locations enable row level security;
alter table crewdb.roster enable row level security;
alter table crewdb.game_positions enable row level security;
alter table crewdb.game_pov_cameras enable row level security;
alter table crewdb.game_schedule enable row level security;
alter table crewdb.game_strike enable row level security;
alter table crewdb.availability enable row level security;
alter table crewdb.change_log enable row level security;
alter table crewdb.app_props enable row level security;
alter table crewdb.app_cache enable row level security;

-- Defaults (edit the values to suit; APP_NAME shows in emails, SITE_URL in approval emails).
insert into crewdb.app_props (key, value) values ('APP_NAME', 'Crew Site') on conflict (key) do nothing;
insert into crewdb.app_props (key, value) values ('SITE_URL', '') on conflict (key) do nothing;
insert into crewdb.app_props (key, value)
  values ('TOKEN_SECRET', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))
  on conflict (key) do nothing;

