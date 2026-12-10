# Pinbook

A personal travel journal on a map: start a trip, pin the places you went, put them in the order you visited, rate them, keep notes — then share one link with friends. Importing a Google Maps "saved places" export is an optional shortcut.

**Live:** https://pinbook-bd9.pages.dev
**Repo:** https://github.com/AngelinaYing/pinbook

## How it works

**Default flow — create in the app:**
1. **Start a trip** (landing page or "＋ New trip" in My trips): name + optional start/end dates. The map is saved immediately (empty).
2. **Add a place you went…** — type 3+ characters, pick a suggestion; the pin drops on the map. Search runs through `/api/places/*` (Google Places Autocomplete + Place Details, cost-capped — see "Search costs").
3. Each place card (owner only) has a **⠿ handle**: drag it to reorder the list (mouse or touch, the list autoscrolls), or focus it and press ↑/↓. The list order is the visit order. With a filter on, only the cards shown swap among themselves. A visit **date** is optional ("📅 Add date" on the card, limited to the trip's dates, ✕ to remove); it is only a label and doesn't change the order. Viewers see it too.
4. Visited places become the trip's **route** in list order: numbered stops in the trip's color, arrows between stops (dashed for jumps over 100 km), with a **Route on/off** toggle on the map.
5. **📷 Add photos** on a visited place (up to 10). They're shrunk in the browser (≤1600px JPEG + thumbnail, EXIF/GPS stripped) and stored in R2; tap a thumbnail for the full-screen viewer. Removing a photo or its place deletes it from storage.
6. **Sharing:** a shared link unfurls in iMessage/WhatsApp/Slack with the trip name, a summary and a photo. Friends can tap **Open in Google Maps** on any place and use the **★ Top picks** filter (4★+).
7. **⋯** on a card opens the edit panel: change category, drag the pin on the map to fix its location, delete the place. **✎ Edit trip** renames the trip / changes its dates.

**Optional — import from Google Maps:**
1. Export your **Saved** places from Google Maps via [Google Takeout](https://takeout.google.com).
2. Drop the whole Takeout **.zip** into Pinbook (or one list's .csv). The browser opens it locally (a small built-in zip reader, no library) and lists every saved list; tick the ones you want — **each becomes a trip on the same map** — and rename them if you like (up to 500 places total).
3. The browser looks places up in batches of 10 (4 at a time) through `/api/import`, with a progress bar. Each saved place's Takeout link contains its Google feature id, which *is* its place id (`ChIJ…` is that id base64-encoded), so the server asks Place Details (Essentials fields) for exactly that place — one cheap call, no search. Only rows without a usable link fall back to a free ID-only Text Search + the same details call; a search hit that isn't the linked place is flagged "low confidence". Each batch is one Function call because a Function may only make ~50 outgoing requests on the free plan. The first batch of a list sets a soft location bias for the rest; matches far (>1,500 km) from the rest of a regional list are flagged — e.g. a "Byodo-In Temple" saved in a Japan list that is really the Hawaii replica.
4. Review the results per trip, grouped by city — uncheck anything you didn't actually visit (it stays on the map, just faded), retry anything unmatched or flagged with a better name.
5. Confirming the review saves the map on the server right away. Rating and notes autosave as you go (a local backup copy covers closed tabs and offline moments).
6. **Share Map** shows two links: a **view-only link** for friends (visited places only, stays the same as you keep editing) and a **private edit link** (`/?m=<id>#k=<token>`) — the only way back into editing from another browser or device, since there are no accounts.
7. The landing page lists **My trips** — every map this browser can edit.

## Stack

- **Frontend:** static HTML/CSS/JS + [Leaflet](https://leafletjs.com/) — no build step, no framework.
- **Backend:** [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) — one project, one deploy, file-based API routes.
- **Storage:** Cloudflare KV — one namespace caches geocode results by CID (free re-imports), one stores saved maps. Each map stores only a SHA-256 *hash* of its edit token.
- **Usage stats:** Workers Analytics Engine (`EVENTS` binding) — see "Usage stats" below.
- **Basemap:** OpenStreetMap standard tiles, softened with a CSS filter (`.osm-tiles`). CARTO's free basemaps (used originally) started requiring an API key in late 2026.
- **Geocoding:** Google Places API (New) — Place Details (Essentials) by place id, Text Search (IDs only) as fallback.

```
public/
  index.html          landing + review screen + app shell (all three "pages" in one file, toggled via CSS classes)
  app.js              all client state + rendering — three modes share one render path: demo, owner (editable saved map), viewer (shared link).
                      Saved-map/autosave logic is the "SAVED MAPS" block near the top.
  style.css           includes a full mobile breakpoint at the bottom (@media max-width: 760px)
functions/
  api/import.js        POST: one batch (≤15) of saved-list rows -> places (Place Details Essentials, cached by CID in KV)
  api/maps/index.js     POST: create a saved map, returns { id, editToken, url, editUrl }
  api/maps/[id].js       GET: owner view with a valid X-Edit-Token header, else visited-only viewer view
                         PUT: update the map (requires X-Edit-Token)
  api/event.js           POST: client-side usage counters (allowlisted event names)
  api/places/autocomplete.js  POST: search suggestions (Google Places Autocomplete, session-token billed)
  api/places/details.js       GET: coordinates/category/city for a picked suggestion (ends the session)
  index.js               GET /: serves index.html with per-map link-preview (Open Graph) tags filled in
  _lib/preview.js        builds the preview title/description/image from the viewer view
  api/verify.js          POST: redeem a Turnstile token for a 2-hour pass
  _lib/turnstile.js      siteverify + signed pass + requirePass() used by the gated endpoints
  api/photos/index.js         POST ?map=<id>: upload one photo (full + thumb JPEG, needs the edit token)
  api/photos/[mapId]/[file].js  GET: serve a photo from R2
  _lib/photos.js         photo limits, id format, cleanup of removed photos
  _lib/places.js         Places API helpers + the cost rules (Essentials-only field mask, same-origin check)
  _lib/maps.js           edit-token hashing, map validation, owner/viewer views
  _lib/events.js         Analytics Engine logging helper (silent no-op if the binding is missing)
  _lib/pipeline.js      geocoding/categorization logic, ported from reference/pipeline.mjs for the Workers runtime
  _lib/id.js             short shareId generator
reference/            the original hand-built prototype (Prototype.html) + CLI pipeline (pipeline.mjs) this app was built from
fixtures/              real sample Takeout data used for testing: CSVs (Colombia, Yosemite)
                       + takeout-2026-08-16.zip (full Saved-lists export, 19 lists)
```

## Run it locally

```bash
npm install
cp .dev.vars.example .dev.vars   # then edit .dev.vars and paste in your own Google Places API key
npm run dev                       # wrangler pages dev, http://localhost:8788
```

Requires a Google Cloud project with **Places API (New)** enabled and billing configured (usage at this scale — dozens of calls per import, cached by CID — is effectively free, but Google requires a card on file). Create a key at [console.cloud.google.com](https://console.cloud.google.com/) → APIs & Services → Credentials, restrict it to Places API (New).

**Never commit `.dev.vars` or paste the key anywhere public** — it's already gitignored.

## Deploy

Deploys are manual (`wrangler pages deploy`), not CI/CD — there's no GitHub Actions workflow wired up. Every deploy is a conscious command:

```bash
git push                          # keep GitHub in sync — the deployed site and the repo should never silently drift apart
npx wrangler pages deploy public
```

One-time setup (already done for the live project, only needed again for a fresh Cloudflare account/project):

```bash
npx wrangler kv namespace create GEOCODE_CACHE   # paste the returned id into wrangler.toml
npx wrangler kv namespace create MAPS            # paste the returned id into wrangler.toml
npx wrangler r2 bucket create pinbook-photos     # R2 must be enabled on the account first (dashboard → R2)
npx wrangler pages project create pinbook
npx wrangler pages secret put GOOGLE_MAPS_KEY --project-name=pinbook   # pastes the key straight to Cloudflare, never into your shell history if piped from a file
```

## Common changes — where to look

| I want to... | Edit |
|---|---|
| Change hero copy, landing page text | `public/index.html` |
| Change colors, spacing, add a breakpoint | `public/style.css` — mobile rules are one block at the bottom |
| Change map/pin behavior, ratings, review screen logic | `public/app.js` |
| Change how a place gets categorized (food/nature/culture/...) | `functions/_lib/pipeline.js` → `TYPE_TO_CAT` (Google types) and `KEYWORD_RULES` (name-based fallback) |
| Change the demo dataset | `public/app.js` → `PLACES_DEMO` and `DEMO_RATINGS` near the top |
| Change what a shared map stores/shows | `functions/_lib/maps.js` (`viewerView`, validation) and `public/app.js` → `loadViewerData()` / `buildMapPayload()` |
| Change how place search works / what it costs | `functions/_lib/places.js` (field mask, bias radius) and `public/app.js` → "ADD A PLACE" block (debounce, min chars, cache) |
| Change the place card (reorder handle, edit panel) | `public/app.js` → `cardHtml()`; drag/keyboard reorder in `startCardDrag` / `moveCardKey` / `applyOrder` |
| Change the route / arrows | `public/app.js` → "ITINERARY + ROUTE" block (`computeItinerary`, `drawRoute`, `LONG_JUMP_M`) |
| Change the link-preview card | `functions/_lib/preview.js` (text, cover photo) and `public/og.png` (default image, 1200×630) |
| Change photo sizes / limits | `public/app.js` → "PHOTOS" block (`shrinkPhoto`, `MAX_PHOTOS`) and `functions/_lib/photos.js` (server caps) |
| Change the demo's visit order | `public/app.js` → `DEMO_ORDER` |
| Change autosave timing or what counts as an edit | `public/app.js` → `SAVE_DELAY`, `markDirty()` (called from `setVisited` / `setRating` / `setComment`) |
| Add a tracked usage event | Server: `logEvent(env, 'name', …)`; client: `track('name')` + add the name to `CLIENT_EVENTS` in `functions/_lib/events.js` |
| Add a new API route | New file under `functions/api/` — Cloudflare Pages uses file-based routing automatically, `[id].js` = dynamic segment |

After any change: `npm run dev` and click through the actual flow in a browser before deploying — there's no automated test suite.

## Maintaining it

- **Rotate the Google API key:** generate a new one in Google Cloud Console, restrict it to Places API (New), then `npx wrangler pages secret put GOOGLE_MAPS_KEY --project-name=pinbook` with the new value, then redeploy so the change definitely takes.
- **Check usage/cost:** Google Cloud Console → APIs & Services → Places API (New) → Metrics. Cloudflare Pages/Functions/KV usage: Cloudflare dashboard → the `pinbook` project. Both are comfortably inside free tiers at portfolio-project traffic levels.
- **See what's stored:** `npx wrangler kv key list --namespace-id=<id>` (ids are in `wrangler.toml`) to list geocode cache entries or saved maps; `npx wrangler kv key get <key> --namespace-id=<id>` to inspect one.
- `/api/import`, `/api/maps` (create), `/api/places/*` and `/api/photos` need a bot-check pass (below); there's no per-IP rate limiting — see `ROADMAP.md`.
- Each newly found place is one KV write to the geocode cache (free plan: ~1,000 writes/day account-wide), so a 500-place first-time import uses half a day's budget. Re-imports hit the cache.
- **KV write budget:** the free plan allows ~1,000 KV writes/day across the whole account. Autosave only writes after edits pause for 2.5s, so one editing session costs a handful of writes, not one per keystroke. If saves start failing with real traffic, that's the first thing to check (move maps to D1).

## Bot check (Cloudflare Turnstile)

Creating a trip, importing, place search and photo upload need a **pass**. The browser solves Turnstile once — usually invisibly; a "One quick check" box appears only when Cloudflare wants an interaction — and redeems the token at `/api/verify` (siteverify checks success, action `pass`, and that the hostname is in `TURNSTILE_HOSTNAMES`). The server returns a pass signed with `TURNSTILE_SECRET`, valid 2 hours, which the browser sends as `X-Pinbook-Pass`. Owner autosaves and friends' views don't need one. Code: `functions/_lib/turnstile.js`, `functions/api/verify.js`, the "BOT CHECK" block in `public/app.js`.

Config:
- `TURNSTILE_SITEKEY` (public) and `TURNSTILE_HOSTNAMES` (`pinbook-bd9.pages.dev`) — `[vars]` in `wrangler.toml`.
- `TURNSTILE_SECRET` — Pages secret: `npx wrangler pages secret put TURNSTILE_SECRET --project-name pinbook` (paste it at the prompt).
- Locally, `.dev.vars` uses Cloudflare's always-pass **testing** keys (`1x00…AA` site key / `1x00…AA` secret, `TURNSTILE_HOSTNAMES=example.com`). To try the real widget locally, put the real keys there and set `TURNSTILE_HOSTNAMES=localhost`.
- If the secret is missing, the gated endpoints return 503 — set it before deploying.

## Search costs (Google Places)

Everything Pinbook asks Google for is in the cheapest tiers:

| What | Google SKU | Free per month | After that |
|---|---|---|---|
| In-app search suggestions | Autocomplete — free when the search ends in a pick (session) | unlimited / 10,000 abandoned | ~$2.83 / 1,000 |
| Adding a picked place, and **each imported place** | Place Details **Essentials** | 10,000 | $5 / 1,000 |
| Import fallback for rows without a link | Text Search **Essentials (IDs Only)** | unlimited | free |

Rules that keep it that way: never add Pro/Enterprise fields (`displayName`, `googleMapsUri`, rating, photos…) to a field mask in `functions/_lib/places.js` or `functions/_lib/pipeline.js`, keep session tokens on search, and keep the KV cache (re-imports cost nothing). The browser waits for 3+ characters and a 300ms pause, cancels stale requests and reuses results it already has.

The real safety net is a **hard cap in Google Cloud**, so a bug or abuse can't run up a bill. One-time setup:

1. Go to https://console.cloud.google.com and pick the project that owns the Pinbook API key (top bar project picker).
2. Left menu → **APIs & Services** → **Enabled APIs & services** → click **Places API (New)**.
3. Open the **Quotas & System Limits** tab.
4. In the filter box, type `per day`. For each row below: **⋮** at the end of the row → **Edit quota** → **New value** → **Done** → **Submit request**. Lowering a quota applies immediately.
   - `GetPlaceRequest per day` → `330` (search adds *and* imports; 330 × 30 ≈ the 10,000 free → worst case $0/month)
   - `AutocompletePlacesRequest per day` → `330` (worst case $0/month)
   - `SearchTextRequest per day` → `300` (IDs-only, free — the cap just limits abuse)
   - If you only see **per minute** rows, cap those instead (e.g. `60`/min Autocomplete, `30`/min the others).
5. Budget alert (email only — it does *not* stop spending, the quotas above do): left menu → **Billing** → **Budgets & alerts** → **Create budget** → Scope: this project → Amount: `$10` → keep the 50% / 90% / 100% thresholds → **Finish**.

When a cap is hit, search shows "Search is unavailable right now." and imports leave places unmatched until the next day — the rest of the app keeps working. With 330 Place Details a day, a first-time import of a 500-place Takeout takes two days.

## Usage stats

Server and client events (`trip_started`, `place_added`, `map_created`, `map_saved`, `owner_opened`, `share_viewed`, `import_run`, `demo_opened`, `view_link_copied`, `edit_link_copied`, `viewer_preview_opened`) go to the Analytics Engine dataset `pinbook_events`. Nothing is recorded locally (`wrangler pages dev` discards writes), and the dataset only appears after the first deploy writes to it.

One-time setup to read them:

1. Go to https://dash.cloudflare.com, click the profile icon (top right) → **My Profile** → **API Tokens** → **Create Token**.
2. Scroll to **Create Custom Token** → **Get started**.
3. **Token name:** `Pinbook stats (read-only)`.
4. **Permissions:** pick `Account` → `Account Analytics` → `Read`. Nothing else.
5. **Account Resources:** `Include` → your account. Leave the rest as is → **Continue to summary** → **Create Token**.
6. Copy the token (it's shown only once).
7. Get your account ID: run `npx wrangler whoami` (or Dashboard → Workers & Pages → the Account ID in the right sidebar).
8. In the repo root, create a file named `.stats.env` (already gitignored) with two lines:
   ```
   CF_ACCOUNT_ID=<your account id>
   CF_API_TOKEN=<the token from step 6>
   ```
9. Run `scripts/stats.sh` (last 7 days) or `scripts/stats.sh 30`. Columns: event name, how many times it happened, and `total n` (summed place counts — e.g. places imported).

## Troubleshooting

- **"Server is missing GOOGLE_MAPS_KEY"** — the secret isn't set for the environment you're hitting. Locally, check `.dev.vars` exists and has the right line. In production, `npx wrangler pages secret list --project-name=pinbook` to confirm it's set, and note secrets only apply to *new* deployments after they're set — redeploy if you just added one.
- **A place resolves to totally the wrong location** — almost always the `region` field was left blank or the trip label doesn't read as a real place/region hint (the text query sent to Google is `"<place name>, <trip label>"`). Use a real region code and a trip label that's actually a place name.
- **Changes not showing on the live site** — confirm you ran `npx wrangler pages deploy public` after your last commit; git push alone does not deploy anything (no CI is wired up).

## Status & what's next

v1 shipped: upload → review → live map → real shareable link, deployed, mobile-responsive, public repo. v2 Phase 1 (Dec 2026): server-saved maps with edit tokens, autosave, My trips, stable share links, usage stats. v2 Phase 2 (Dec 2026): create trips + add places by search in the app, visit date/time per place, edit/move/delete places, landing page repositioned around starting a trip. v2 Phase 3 (Dec 2026): route arrows, numbered stops, per-day colors, Day N itinerary. v2 Phase 4 (Dec 2026): photos per place (R2). v2 Phase 5 (Dec 2026): Takeout .zip import, several lists → several trips. v2 Phase 6 (Dec 2026): link-preview cards, Open in Google Maps, Top picks. See [`ROADMAP.md`](ROADMAP.md) for known limitations and v2 ideas — start there when picking this back up.
