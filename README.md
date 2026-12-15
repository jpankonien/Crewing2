# Crew Site – Supabase edition

Crew sign-up and crew sheets for broadcast/videoboard productions. Runs entirely on **GitHub Pages + Supabase** –
no Google Sheets, no Apps Script, no other services.

| Piece | Where it runs |
|---|---|
| **Website** | GitHub Pages (`index.html`, `js/app.js`) |
| **Backend logic** | Supabase Edge Function `crew-api` (`backend/crew-backend.js`) |
| **Database** | Supabase Postgres, schema `crewdb` – one table per area (roster, master schedule, …) |
| **Email** | Supabase Auth – sign-in and join codes go out through your project's Authentication email settings |

It's much faster (typically well under half a second per click instead of several seconds), and the
database is never reachable from the browser – only through the Edge Function, which checks every request.

**What people can do**

| Who | Can |
|---|---|
| Anyone | See the upcoming schedule (no names). Request to join the roster. |
| Roster member (Active) | Sign in with an emailed 6-digit code. Mark Available / Maybe / Unavailable + a note on each game. See crew sheets (shareable link, printable). See their own assignments, run counts and training. |
| Editor (Roster `Editor` = Y) | Build and edit crew sheets for today and future games: crews on/off, control rooms, slots, cameras, assignments, schedule, strike plan. Copy from a previous game. See everyone's run counts. |
| Admin (Roster `Admin` = Y) | Everything an editor can do, plus: **add, edit and delete games** (Games → + Add game / Edit details), **add, edit and remove people** including access and training dates (People → + Add person / Edit), lock/unlock games, approve or deny join requests, and edit past games. |

**On the site, admins can** add/edit/delete games and people (details, Editor/Admin access, training dates), and on
**People** filter the roster (status, title, role, search) and **✉ Copy emails** of everyone shown – separated by `; `,
ready to paste into To or BCC. Every change is recorded in the change log.

Less frequent setup lists (positions, camera positions, equipment, sports, default schedules, locations) are edited in
**Supabase → Table Editor → schema `crewdb`**, which works like a spreadsheet.

---

## Try it first (demo mode)

Open `index.html` through any web server with `API_URL` left blank in `js/config.js` – the site runs the real backend
code in your browser against fake sample data. Sign-in codes are shown on screen.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

---

## Set it up (about 30 minutes)

### 1. Create the database
1. In your Supabase project, open **SQL Editor → New query**.
2. Paste all of **`supabase/setup.sql`** and click **Run**. This creates the `crewdb` tables, locks them so only the
   backend can reach them, and creates the sign-in token secret.
3. New query: paste your data file (**`import_your_data.sql`**, sent separately – **never commit it to GitHub**, it has
   everyone's phone numbers) and **Run**. To try sample data instead, use `supabase/demo_data.sql`.
4. Optional: in **Table Editor → schema `crewdb` → `app_props`**, set `APP_NAME` (shown in emails, e.g.
   `Baylor Broadcast Crew`) and `SITE_URL` (your site link, used in approval emails).

### 2. Deploy the backend (Edge Function)
**Option A – Dashboard (no tools needed)**
1. **Edge Functions → Deploy a new function → Via Editor**. Name it **`crew-api`**.
2. Replace the starter code with everything in **`supabase/crew-api.single-file.ts`** and click **Deploy**.
3. Open the function's **Details / Settings** and turn **OFF "Verify JWT"** (Enforce JWT verification). The site has its
   own sign-in; with this on, every request is rejected with 401. Save.

**Option B – Supabase CLI** (from this folder): `supabase functions deploy crew-api --no-verify-jwt`

Your API URL is `https://<project-ref>.supabase.co/functions/v1/crew-api`. Opening it in a browser should show
`"status":"running"` (or a list of setup problems).

### 3. Email – Supabase Auth sends the codes
All email goes through **Supabase Auth**. In your Supabase project:

1. **Authentication → Sign In / Providers → Email**: enabled, and **Allow new users to sign up = ON**
   (Supabase keeps a login record per email; who is actually allowed in is still decided by the `roster` table).
2. **Authentication → Emails → SMTP Settings**: your custom SMTP (e.g. Gmail `smtp.gmail.com`, port 587,
   your Gmail address + a Google app password). Without custom SMTP, Supabase only emails your own team.
3. **Authentication → Emails → Templates**: in **both** *Magic Link* and *Confirm signup*, put the code in the body,
   e.g. `Your crew sign-in code: <strong>{{ .Token }}</strong>` and a subject like `Your crew code`.
4. **Email OTP length = 6** (Authentication → Sign In / Providers → Email, or Auth settings). The site's code box takes 6 digits.
5. **Authentication → Rate Limits**: raise *emails sent per hour* (e.g. 100) and, if people ever see
   "code is not right" for a correct code during busy times, raise *token verifications*.

How it fits together: the backend decides **who** may get a code (only Active roster members can sign in; anyone may
request to join; its own limits of 5 codes/hour per email and 5 tries per code still apply). Supabase Auth emails the
code and checks it. Unknown emails get the same on-screen message and no email, so the roster can't be probed.

Not emailed in this setup: the "you are approved" and "you are already on the roster" notices (Supabase Auth only
sends sign-in codes). Approved people simply sign in.

### 4. Publish the website
1. Create a **public** GitHub repo and upload everything in this folder **except** your data file.
2. Edit `js/config.js`: set `API_URL` to your function URL and `SITE_NAME`.
3. Repo **Settings › Pages** → *Deploy from a branch* → `main` / `(root)` → Save.
4. Open the site and sign in with your email (it must be on the `roster` table with Status = Active).

Optional Edge Function secret (Edge Functions → Secrets): `ALLOWED_ORIGIN` = your site's origin, e.g.
`https://yourname.github.io`, to limit which sites may call the API.

### Updating the backend later
`backend/crew-backend.js` is the single source of the backend logic (demo mode and tests run it too). After changing it:
```bash
node tools/build_edge.mjs                      # regenerates supabase/functions/crew-api/backend.js
npx esbuild supabase/functions/crew-api/index.ts --bundle --format=esm --platform=neutral \
  --external:'npm:*' --outfile=supabase/crew-api.single-file.ts   # only if you deploy by pasting
```
then redeploy the function (dashboard: paste the new single file; CLI: deploy again).

---

## Day-to-day admin (on the site)

Admins get a **Settings** tab with everything in one place:

| Task | Where on the site |
|---|---|
| App name, site address, "sign everyone out" | Settings → Site settings |
| Positions (crew, Counts As, trainable, order, active) | Settings → Positions. A new **trainable** position gets its training column added to the roster automatically |
| Camera positions per venue, type, pathway | Settings → Camera Positions |
| Camera models / lenses for the dropdowns | Settings → Equipment |
| Sports and default venues | Settings → Sports |
| Default game-day timelines | Settings → Default Schedule |
| Venues and control rooms | Settings → Locations |
| Master schedule export columns | Settings → Master Key Columns |
| Every game, bulk fixes | Settings → Master Schedule (or Games → + Add game / Edit details) |
| Every person and every roster column | Settings → Roster (or People → + Add person / Edit) |
| Email a group | People → filter → ✉ Copy emails |
| Who changed what | Settings → Change Log (read-only, newest first) |

Each table is a grid: edit cells, **+ Add row**, ↑ ↓ to reorder, ✕ to delete, filter box to find rows, then **Save changes**.
Saves are checked: blank or duplicate IDs, bad emails, removing your own admin access, and removing a game that already
has a crew sheet are all refused with a message. If two admins edit the same table at once, the second save is refused
and asks for a reload, so nothing gets overwritten.

Crew sheets themselves (slots, assignments, cameras, schedule, strike) are edited on each game by editors, as before.
Supabase's Table Editor (schema `crewdb`) still works as a back door; keep the column headers exactly as they are.

## Branding

Everything visual lives in **`brand/brand.js`** – no code changes needed:

- `siteName` – name in the header, browser tab and crew sheets
- `logo` – your logo in the top bar and top-left of every crew sheet; `sheetLogoRight` – optional second logo (e.g. conference) top-right of crew sheets; `favicon`
- `colors` – top bar, buttons/links, page background, crew-sheet section bars and rule line (bars print in color)
- `font` – optional font family and Google Fonts link
- `networkLogos` – which logo file goes with each NETWORK value on the Master Schedule

Put the image files in **`media/`** (`media/brand/` for your logos, `media/networks/` for network logos – expected file names are in `media/README.md`). A missing logo just falls back to the network name as text.

## How it works

- **Sign-in**: email → 6-digit code (10 minutes, 5 tries, 5 codes/hour per email). The site never says whether an email is on the roster. A successful sign-in gets a signed token good for 30 days. Only roster rows with Status = Active can sign in.
- **Join**: name, email, phone, title → email code to prove the address → added to Roster as **Pending** → an admin approves on the **People** page (or sets Status in `roster`).
- **Crew sheets** live at `#/game/<GameCode>` – share the link; viewers must sign in. Print / PDF from the page.
- **Editing**: editors can change today's and future games unless locked. Saving replaces that game's rows on Game Positions / Game Schedule / Game Strike and updates crews and control rooms on the Master Schedule. If someone else saved in the meantime you get a "someone else saved first" warning instead of overwriting them.
- **Run counts** (done vs scheduled) come from Game Positions + the game date. Cameras also count by Hard / Handheld / PTZ from the camera position's type.
- **Training** comes from the Roster training columns (a date = trained).
- **Change Log** records sign-ups, availability changes, saves, every assignment change, locks and approvals.
- **Under the hood** (`supabase/functions/crew-api/`): each request opens a database transaction, loads the tables as
  rows, runs the backend's `handle_()` with small local adapters (`adapters.js` – the backend was originally written
  against a spreadsheet-style API, so the adapters keep those names), writes back only what changed, commits, then asks
  Supabase Auth to email any code (`supabase-auth.js`). Anything that writes runs one at a time behind a Postgres lock, so
  simultaneous saves never overwrite each other.

## Security notes

- The `crewdb` tables have row-level security on and all access revoked from the browser roles; only the Edge Function
  (connecting as the database owner) can read or write them. The site holds no keys.
- Every request is checked server-side (token signature, roster status, role, lock, dates), exactly as before.
- Phone numbers are hidden on crew sheets for anyone with **Hide Phone = Y** (editors still see them).
- To sign **everyone** out immediately: in `app_props`, change `TOKEN_SECRET` to a new random value.
- To remove someone's access: set their `roster` Status to **Inactive** – it takes effect on their next click.
- Function logs (Edge Functions → crew-api → Logs) show server errors and failed emails.

## Files

```
index.html, css/, js/app.js      the site (unchanged)
js/config.js                     ← your settings (API_URL, SITE_NAME)
brand/brand.js, media/           ← colors, logos
backend/crew-backend.js          backend logic (source of truth)
supabase/setup.sql               creates the crewdb tables (run once)
supabase/demo_data.sql           sample data (optional)
supabase/functions/crew-api/     Edge Function: index.ts, core.js, adapters.js, supabase-auth.js, backend.js (generated)
supabase/crew-api.single-file.ts the same function as one file, for pasting into the dashboard
supabase/config.toml             CLI setting (JWT check off for crew-api)
demo/                            demo mode (runs the backend in the browser with fake data)
tools/                           build_edge.mjs, make_supabase_sql.py (CSV → SQL), original tests
```

## Troubleshooting

| Problem | Fix |
|---|---|
| "Could not reach the server" / 401 errors | `API_URL` must be the `/functions/v1/crew-api` URL, and **Verify JWT must be OFF** for the function. |
| Function URL shows setup problems | A table or column is missing/renamed – re-run `setup.sql`, check the header names. |
| No code email arrives | Check spam; confirm the person is **Active** on `roster`; check **Authentication → Logs** and **Edge Functions → crew-api → Logs**; confirm custom SMTP and that both templates contain `{{ .Token }}`. |
| Email arrives with a link but no number | Add `{{ .Token }}` to the *Magic Link* and *Confirm signup* templates. |
| Code has 8 digits | Set Email OTP length to 6. |
| "Email limit reached for today" | The function caps codes at 400/day; set the `MAIL_DAILY_LIMIT` secret to change it (and raise Supabase's email rate limit to match). |
| Backend changes don't show up | Run `node tools/build_edge.mjs` and redeploy the function. |
