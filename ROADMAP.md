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

### Phase 2 — Create trips in the app (the new default)
- "New trip" → name + optional dates → search box (Places Autocomplete through a Function) → pick → pin drops.
- Edit a place's category, drag a pin to fix its location, delete a place.
- **Visit timestamp per place** — date (constrained to the trip's dates) + optional time; undated places group under "Unscheduled".
- Landing page rewrite: "Start a trip" is the primary CTA; "Already saved places in Google Maps? Import them" becomes a secondary add-on link. (Don't promise photos in copy until Phase 4 ships.)
- Turnstile (free) on search/save endpoints once they're open to the public.

### Phase 3 — Route & agenda
- Order places by visit time; numbered pins; arrows between consecutive stops (straight lines — road routing costs money).
- Per-day colors, dashed lines for long jumps (flights), "Show route" toggle.
- "Day 1 / Day 2" itinerary view in the sidebar, also for viewers.

### Phase 4 — Photos per place
- Client-side resize/compress (~1600px WebP) before upload; store in Cloudflare R2 (10 GB free, no egress fees). Up to 10 per place.
- Gallery in the place card + map popup, visible to viewers.
- Setup note: enabling R2 may require adding a payment method in Cloudflare even on the free tier.

### Phase 5 — Google Maps import (the add-on)
- Accept the Takeout `.zip` directly; pick which saved lists become trips (this delivers multi-trip maps).
- Geocode in batches from the browser with a progress bar. Today `/api/import` geocodes up to 300 rows sequentially in a single request — likely to hit the Workers free-plan subrequest cap (~50) on large uncached lists; untested, verify with `fixtures/takeout-2026-08-16.zip` → `Japan 2026.csv`.
- Drop the required 2-letter region code (infer it).

### Phase 6 — Sharing polish
- Dynamic Open Graph / link-preview cards per map.
- "Open in Google Maps" per place, "Top picks" view, 4★+ filter for friends.
- Export map as image/PDF.

## Known limitations

- **No accounts (by design).** Losing both the browser's `localStorage` and the private edit link means losing edit access (the share link keeps working). The share modal tells users to bookmark the edit link.
- **Last write wins** if the same map is edited in two tabs/devices at once. No conflict detection yet.
- **KV free-plan write cap (~1,000/day, account-wide).** Debounced autosave keeps usage low; move maps to D1 if traffic grows.
- **Basemap on OpenStreetMap's volunteer tile servers.** Fine for light traffic per their policy; switch to a keyed provider (MapTiler/Stadia/CARTO key) before any real launch.
- **No rate limiting** on `/api/import`, `/api/maps`, `/api/event`. Add Turnstile / a Cloudflare rate-limiting rule before promoting the site.
- **No expiration / deletion** of saved maps. "Remove" in My trips only forgets the map in this browser.
- **Maps created before Phase 1** have no edit token, so they stay read-only forever.
- **CSV edge cases** — the pipeline assumes clean Takeout "Saved" CSVs; non-English locales and unusual list layouts are untested.

## Explicitly not planned unless requested

- User accounts / login (revisit only if multi-device management becomes a real pain point).
- Real road routing between stops (costs money; straight arrows are enough for an agenda).
