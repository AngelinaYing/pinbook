# Roadmap & known limitations

Goal for v2 (set 2026-12-09): get real people using Pinbook by (1) making the experience smooth and (2) adding features that make it worth coming back to and sharing.

**Repositioning:** the default flow becomes *create a trip ("album") and add places by searching inside the app*. Google Maps Takeout import becomes an optional add-on, not the front door. Build for the person making the map first, then for the friend who opens the link.

**Cost rule:** keep Google Places API spend near zero — calls go through our own Functions (key never in the browser), use session tokens + debounce + min 3 chars, cache place details in `GEOCODE_CACHE`, and set hard daily quotas + a budget alert in Google Cloud.

## v2 phases

### ✅ Phase 1 — Foundation (shipped Dec 2026)
- Maps are saved on the server as soon as an import is confirmed; edits autosave (debounced 2.5s) with a local backup copy that's pushed on next open if a save never landed.
- Ownership without accounts: secret edit token (only its hash is stored), kept in `localStorage` and in a private edit link `/?m=<id>#k=<token>`.
- Stable share link per map; viewers get a server-filtered, visited-only, read-only view. "Preview as a friend" (`&view=1`).
- **My trips** list on the landing page (+ nav link).
- Usage counters via Workers Analytics Engine (`scripts/stats.sh`).
- Basemap switched from CARTO (now requires an API key) to OpenStreetMap tiles.

### ✅ Phase 2 — Create trips in the app (shipped Dec 2026)
- "Start a trip" → name + optional dates → empty saved map → "Add a place you went…" search (Places Autocomplete + Essentials-only Place Details through Functions, session tokens, debounce, client cache, same-origin check).
- Visit date + optional time per place (limited to the trip's dates, defaults to the previous place's date); list groups by day and sorts by time, undated → "Unscheduled". Dates show to viewers too.
- Per-place edit panel: category, drag the pin to move it, delete. "Edit trip" for name/dates.
- Landing page repositioned: "Start a trip" is the primary CTA; Google Maps import is an optional section.
- Server-side validation hardened (ids, trip keys, colors, dates) since saved values render in viewers' pages.
- Turnstile bot check added Dec 2026 (see README "Bot check").

### ✅ Phase 3 — Route & agenda (shipped Dec 2026)
- Dated, not-skipped places become the trip's stops in visit order (date → time → order added); numbered per day on pins and cards.
- Straight-line legs with direction arrows (road routing would cost money); each day has its own color; next-day hops are dotted gray; jumps > 100 km (flights, long drives) are dashed.
- "Route on/off" map toggle; the route hides while a category/text filter is active (it would skip stops).
- Sidebar day headers: "Day N · date · n places" (Day N counts from the trip start date), click to zoom to that day. Same for viewers.
- Demo has invented visit dates so it shows a route (Bogotá → flight → Medellín; two days in Yosemite).
- Ideas not done: animated "play the trip", per-day filter chips, a printable itinerary.

### ✅ Phase 4 — Photos per place (shipped Dec 2026)
- Up to 10 photos per visited place (300 per map). The browser shrinks each one before upload — JPEG ≤1600px (~100–400 KB) plus a ≤400px thumbnail — which also strips EXIF/GPS. JPEG rather than WebP because Safari can't encode WebP from a canvas.
- Stored in R2 (`PHOTOS` binding, bucket `pinbook-photos`); served by `/api/photos/<map>/<id>.jpg` with year-long caching. Server checks the edit token, sizes, and that files really are JPEGs.
- Thumbnail strip on cards, first photo in the pin popup, full-screen viewer (arrows / swipe / Esc). Viewers see photos of visited places.
- Removing a photo or deleting its place deletes it from R2 on the next save.
- Not done: captions, reordering, a cover photo per trip, HEIC in Chrome (Safari/iPhone convert automatically).

### ✅ Phase 5 — Google Maps import, the add-on (shipped Dec 2026)
- Drop the whole Takeout `.zip` (read in the browser — no unzip, no library) or a single list's `.csv`; tick which saved lists become trips; one map, several trips (≤500 places).
- Lookups run in batches of 10 (4 in parallel) from the browser with a progress bar + Cancel; a failed batch is retried once. Verified with `Japan 2026` (53 places): 6 s cold, ~1 s cached.
- Cost pass (Dec 2026): the place id is built from the Takeout link's feature id, so each imported place is one Place Details **Essentials** call ($5/1k after 10k free) instead of a Text Search **Pro** call ($32/1k after 5k free). Rows without a link use the free IDs-only Text Search. `Japan 2026`: 53 places = 53 Essentials calls, 0 searches.
- The region-code field is gone: the first batch of each list sets a soft location bias for the rest, and matches >1,500 km from the rest of a regional list are flagged on the review screen with a retry box.
- Imported places keep their Google Place ID (exact "Open in Google Maps" links).
- Not done: importing into an *existing* map, visit dates from Takeout (it has none), Google's "Labeled"/"Starred" GeoJSON files.

### ✅ Phase 6 — Sharing polish (shipped Dec 2026)
- Link-preview cards: `functions/index.js` fills the Open Graph / Twitter tags per shared map (trip name, "N places over N days · Top picks: …", a photo from the best-rated place with one, else `public/og.png`). Built from the viewer view, so unvisited places never leak. Map pages are `noindex`.
- "Open in Google Maps" on each place (popup, viewer cards, selected owner card): by Place ID, then Takeout CID, then coordinates.
- "★ Top picks" filter chip (visited + rated 4★+), combinable with a category.
- Not done: export map as image/PDF; a per-map rendered map image for previews (would need a rendering service).

## Known limitations

- **No accounts (by design).** Losing both the browser's `localStorage` and the private edit link means losing edit access (the share link keeps working). The share modal tells users to bookmark the edit link.
- **Last write wins** if the same map is edited in two tabs/devices at once. No conflict detection yet. With photos this matters more: a stale tab's save can remove (and so delete) photos added in another tab.
- **Photo abuse:** creating maps and uploading needs a Turnstile pass, but a human (or a solved challenge) gets a 2-hour pass and can still upload up to 300 photos per map. Add a Cloudflare rate-limiting rule on `/api/photos` if this ever becomes real.
- **Local dev in a OneDrive folder:** `wrangler pages dev` keeps its local KV in `.wrangler/` (SQLite). OneDrive sync can briefly lock those files → occasional `SQLITE_IOERR` 500s locally (the app retries saves). Production is unaffected.
- **KV free-plan write cap (~1,000/day, account-wide).** Debounced autosave keeps usage low; move maps to D1 if traffic grows.
- **Basemap on OpenStreetMap's volunteer tile servers.** Fine for light traffic per their policy; switch to a keyed provider (MapTiler/Stadia/CARTO key) before any real launch.
- **Bot check, not rate limiting:** `/api/maps` (create), `/api/import`, `/api/places/*` and `/api/photos` require a Turnstile pass (2 h, signed with `TURNSTILE_SECRET`); `/api/event` and owner saves don't. A pass isn't tied to an IP, so it could be reused for 2 h — Google Cloud quotas remain the hard cost cap.
- **No expiration / deletion** of saved maps. "Remove" in My trips only forgets the map in this browser.
- **Maps created before Phase 1** have no edit token, so they stay read-only forever.
- **CSV edge cases** — the pipeline assumes clean Takeout "Saved" CSVs; non-English locales and unusual list layouts are untested.

## Explicitly not planned unless requested

- User accounts / login (revisit only if multi-device management becomes a real pain point).
- Real road routing between stops (costs money; straight arrows are enough for an agenda).
