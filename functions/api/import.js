import { resolveRow } from '../_lib/pipeline.js';
import { logEvent } from '../_lib/events.js';
import { requirePass } from '../_lib/turnstile.js';

// POST /api/import { rows: [{ name, note, url }], bias? } — look up one *batch* of saved places.
// The browser splits a Takeout list into batches of up to MAX_ROWS and calls this repeatedly,
// because each uncached row is up to 3 Google requests (see resolveRow) and a Function invocation
// may only make ~50 outgoing requests on the free plan. Returns { places } in the same order as rows
// (no ids — the browser assigns them). bias = { low:{lat,lng}, high:{lat,lng} } around found places.
const MAX_ROWS = 15;

export async function onRequestPost({ request, env }) {
  const denied = await requirePass(request, env); if (denied) return denied;
  if (!env.GOOGLE_MAPS_KEY) return json({ error: 'Server is missing GOOGLE_MAPS_KEY.' }, 500);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'Expected JSON body.' }, 400); }

  const { rows } = body || {};
  if (!Array.isArray(rows) || !rows.length) return json({ error: 'No places to look up.' }, 400);
  if (rows.length > MAX_ROWS) return json({ error: `Send at most ${MAX_ROWS} places per request.` }, 400);
  const bias = validBias(body.bias);

  const places = [];
  for (const row of rows) {
    const name = typeof row?.name === 'string' ? row.name.trim().slice(0, 200) : '';
    if (!name) { places.push(null); continue; }
    const clean = { name, note: typeof row.note === 'string' ? row.note.slice(0, 2000) : '', url: typeof row.url === 'string' ? row.url.slice(0, 2000) : '' };
    places.push(await resolveRow(clean, { apiKey: env.GOOGLE_MAPS_KEY, lang: 'en', cache: env.GEOCODE_CACHE, bias }));
  }

  logEvent(env, 'import_run', { n: rows.length });
  return json({ places });
}

function validBias(b) {
  const ok = (v, lim) => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= lim;
  if (!b || !b.low || !b.high) return undefined;
  if (![b.low.lat, b.high.lat].every(v => ok(v, 90)) || ![b.low.lng, b.high.lng].every(v => ok(v, 180))) return undefined;
  if (b.low.lat >= b.high.lat || b.low.lng >= b.high.lng) return undefined;
  return { low: { lat: b.low.lat, lng: b.low.lng }, high: { lat: b.high.lat, lng: b.high.lng } };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
