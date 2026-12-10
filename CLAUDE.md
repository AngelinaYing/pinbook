# Pinbook — orientation for Claude

Read this first in any new session on this repo — it front-loads the context a fresh session won't have.

## What this is

Pinbook turns a Google Maps "Saved places" Takeout export into a personal, shareable travel map. The user (Angie) is building this as both a real product and a portfolio piece. She's technical (CS background, uses Claude Code daily) but wants **fully spelled-out step-by-step instructions for one-off account/CLI auth flows** (`wrangler login`, `gh auth login`, git config) — don't just hand her a bare command, write out each prompt and the exact choice to make.

Full product spec, phased framework (Discovery → Planning → Building → Polish → Handoff), and the original hand-off files are in this repo's git history (first commit) — read `git log` if you need the original brief verbatim.

## Where things actually live

- **Live site:** https://pinbook-bd9.pages.dev
- **Repo:** https://github.com/AngelinaYing/pinbook (public)
- **Cloudflare Pages project:** `pinbook` (account: angelinayyt@gmail.com)
- **KV namespaces:** `GEOCODE_CACHE` (CID → resolved place, shared/permanent cache) and `MAPS` (mapId → saved map JSON incl. `editTokenHash`) — ids are in `wrangler.toml`
- **Place search:** `functions/api/places/*` + `functions/_lib/places.js` — Google Places Autocomplete + Essentials-only Place Details. Keep it cheap: never request Pro/Enterprise fields (e.g. `displayName`, rating, photos) in the details field mask; name comes from the suggestion. Cost caps live in Google Cloud quotas (README "Search costs").
- **Import lookup:** `functions/_lib/pipeline.js` builds the `ChIJ…` place id from the Takeout link's feature id and calls Essentials Place Details (one call per place); fallback is IDs-only Text Search (free). Same rule: no Pro fields in either field mask.
- **Link previews:** `functions/index.js` intercepts `GET /` and rewrites the meta tags in `public/index.html` (one KV read when `?m=` is present). If you change those tags in `index.html`, keep the selectors in `functions/index.js` in sync.
- **Bot check:** Turnstile → `/api/verify` → 2-hour signed pass (`X-Pinbook-Pass`), required by create-map, import, place search and photo upload via `requirePass()` in `functions/_lib/turnstile.js`. Any new endpoint that costs money or storage should call it too. Client calls go through `passFetch()` in `app.js`. `TURNSTILE_SECRET` is a Pages secret; never ask the user to paste it into chat.
- **Photos:** R2 bucket `pinbook-photos` (binding `PHOTOS`), `functions/api/photos/*` + `functions/_lib/photos.js`. A place's `photos` is a list of 16-char ids; objects are `<mapId>/<id>` and `<mapId>/<id>_t`. The map PUT deletes objects whose ids disappeared — keep that diff working if you change how places are saved.
- **Analytics Engine:** dataset `pinbook_events` (binding `EVENTS`) — usage counters, read with `scripts/stats.sh` (needs a gitignored `.stats.env`, see README)
- **Secrets:** `GOOGLE_MAPS_KEY` lives as a Cloudflare Pages secret (production env) and in the user's local `.dev.vars` (gitignored). **Never** ask the user to paste it into chat — if it's needed for a shell command, pipe it from `.dev.vars` directly (see git log for the pattern used during setup) so it never enters your own output.

## Architecture (read `README.md` for the full run/deploy guide)

Static frontend (`public/`) + Cloudflare Pages Functions (`functions/api/`) + two KV namespaces. No separate backend, no database, no build step, no framework — deliberately simple. `functions/_lib/pipeline.js` is a port of the original standalone `reference/pipeline.mjs` CLI script, adapted to run in the Workers runtime (KV instead of a local file cache).

`public/app.js` is one file holding all client state and rendering — it runs in three modes (demo via `isDemo`, viewer via `state.viewer`, or owner editing a saved map via `current`) that share the same render/map code. Any user edit must call `markDirty()` to autosave. Saved map data (trip labels, colors, place ids) renders into viewers' HTML — always `escapeHtml()` text and `safeColor()` colors, and keep the server-side shape checks in `functions/_lib/maps.js`. Read the top of the file (state vars + SAVED MAPS block) before editing rendering logic.

## Decisions already made — don't re-litigate these without asking

- No user accounts, no login (still true in v2). Ownership = a secret edit token kept in the browser (`localStorage`) and in a private edit link `/?m=<id>#k=<token>`; the server stores only its SHA-256 hash.
- **Share links are stable and owner-editable** (decided with the user 2026-12-09, replacing v1's "new read-only snapshot per share"). Viewers always get a read-only view built by the server (`viewerView` in `functions/_lib/maps.js`).
- **No went/skipped (user, 2026-12-10):** every place on a map counts as visited — it's a travel blog. Old saved `visited` fields are ignored. Places with a date are listed and routed by date in "Day N" sections (`sortPlacesByDate` / `placeListHtml` in `app.js`); dragging a card under another day's header re-dates it. Each day is its own route leg with its own color (`DAY_COLORS`), stops numbered per day; the route never joins different days. Day sections collapse (list only); day chips (`state.day`) filter list, pins and route. The Taste Profile panel was removed on request.
- **v2 direction (user, 2026-12-09):** creating trips ("albums") and adding places by **in-app search** becomes the default; Google Takeout import becomes an optional add-on. Also in scope now: visit timestamps per place, auto route arrows showing the agenda, and **photos per place** (reverses the v1 "no photos" cut). Build for the map *maker* first, then the friend viewing it. **Minimize Google Places API cost** (proxy through a Function, session tokens, caching, hard quotas). Phased plan in `ROADMAP.md`.
- Imports: the whole Takeout `.zip` is read in the browser; each ticked saved list becomes a trip on one map. `/api/import` handles one small batch per call (Function subrequest cap) — keep batching if you change it.
- The demo dataset (`PLACES_DEMO` / `DEMO_RATINGS` in `app.js`) is intentionally curated/embellished, not the user's real original data — Colombia '24 was deleted entirely per explicit request, and ratings/comments on ~28 places were invented to make the demo look lived-in. Treat it as fair game to keep editing for polish, it's not sacred data.

## Before you touch account/infra state

Creating KV namespaces, setting secrets, deploying, or pushing to GitHub are all real actions against the user's live accounts — this project is **already live and public**, so redeploys are low-risk (just updates the live site) but always deploy from a clean `git status` and push to `main` after, don't let the working tree and deployed site drift apart silently.

## Known gaps worth surfacing proactively if relevant

- **KV write cap:** free plan ≈ 1,000 writes/day account-wide. Autosave is debounced (2.5s) to stay well under it; if traffic grows, move maps to D1.
- **Basemap:** OpenStreetMap tiles (CARTO started requiring an API key in late 2026). OSM's tile policy is fine for light use — switch to a keyed provider before any real traffic.

- Costly endpoints are behind a Turnstile pass, but there's no per-IP rate limiting. Google Cloud quotas are the hard cost cap.

Full run/change/deploy instructions: `README.md`. Full v2 idea list and known limitations: `ROADMAP.md`.
