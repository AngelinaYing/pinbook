// Ported from reference/pipeline.mjs — same logic, adapted to run in a Cloudflare Pages Function
// (KV instead of a local file cache, no Node fs/CLI). Keep in sync if the categorization rules change.

// Prototype's category keys: food nature culture market nightlife activity stay transport neighborhood
const TYPE_TO_CAT = {
  restaurant: 'food', cafe: 'food', coffee_shop: 'food', bakery: 'food', food: 'food',
  meal_takeaway: 'food', meal_delivery: 'food', ice_cream_shop: 'food',
  bar: 'nightlife', night_club: 'nightlife',
  park: 'nature', national_park: 'nature', natural_feature: 'nature', hiking_area: 'nature',
  campground: 'nature', beach: 'nature',
  museum: 'culture', art_gallery: 'culture', tourist_attraction: 'culture', historical_landmark: 'culture',
  church: 'culture', place_of_worship: 'culture', hindu_temple: 'culture', mosque: 'culture',
  synagogue: 'culture', university: 'culture', library: 'culture', monument: 'culture', cultural_landmark: 'culture',
  shopping_mall: 'market', market: 'market', supermarket: 'market', department_store: 'market',
  store: 'market', clothing_store: 'market', flea_market: 'market',
  lodging: 'stay', hotel: 'stay', hostel: 'stay', resort_hotel: 'stay', bed_and_breakfast: 'stay',
  airport: 'transport', international_airport: 'transport', transit_station: 'transport',
  bus_station: 'transport', subway_station: 'transport', train_station: 'transport', light_rail_station: 'transport',
  locality: 'neighborhood', sublocality: 'neighborhood', neighborhood: 'neighborhood',
};

const KEYWORD_RULES = [
  [/airport|aeropuerto/i, 'transport'],
  [/museo|museum|gallery|galer|monumento?|catedral|cathedral|iglesia|church|santuario|universi|library|biblioteca|plaza|candelaria/i, 'culture'],
  [/mall|mercado|market|shopping|comercial|flea|victorino/i, 'market'],
  [/hostel|hotel|viajero|airbnb|hospedaje|lodge/i, 'stay'],
  [/park|parque|falls?|lago?|beach|playa|island|isla|trail|cerro|natural|tayrona|glacier|monserrate|point|lineal|frontera/i, 'nature'],
  [/club|theatron|music hall|discoteca|\bbar\b|pagano|goce/i, 'nightlife'],
  [/cafe|caf[eé]|coffee|restaurante?|crepes|waffles|grill|bbq|pizz|goce|champi|mondongo|matuca|chato|abbiocco|salvo|tierra|soloio|provenza/i, 'food'],
  [/bike|tour|trek|run club/i, 'activity'],
];

export function keywordCat(name) {
  for (const [re, cat] of KEYWORD_RULES) if (re.test(name)) return cat;
  return 'activity';
}

export function typesToCat(types = []) {
  for (const t of types) if (TYPE_TO_CAT[t]) return TYPE_TO_CAT[t];
  return null;
}

export function extractIds(url = '') {
  const m = url.match(/!1s(0x[0-9a-f]+):(0x[0-9a-f]+)/i);
  if (!m) return { featureId: null, cid: null };
  let cid = null;
  try { cid = BigInt(m[2]).toString(10); } catch { /* leave null */ }
  return { featureId: `${m[1]}:${m[2]}`, cid };
}

export const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

export function cityFrom(place) {
  const comps = place?.addressComponents || [];
  const pick = t => comps.find(c => c.types?.includes(t))?.longText;
  return pick('locality') || pick('administrative_area_level_2') || pick('administrative_area_level_1') || null;
}

// ---- Lookup (cost-minimized; see README "Search costs") ----
// 1. A Takeout link holds the place's feature id ("!1s0x…:0x…"). A classic Google place id
//    ("ChIJ…") is just that feature id, base64-encoded — so we build the place id ourselves and
//    ask Place Details for Essentials fields only: one cheap call, and the exact saved place.
// 2. No link (or Google no longer knows that id): Text Search asking for place ids only (free,
//    unlimited SKU), then the same Essentials Place Details call.
// Never add Pro fields (displayName, googleMapsUri, rating, …) to either field mask.

const DETAILS_FIELDS = 'id,location,types,addressComponents';

const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// "0xA:0xB" -> "ChIJ…" (protobuf: field 1 fixed64 A, field 2 fixed64 B, wrapped as field 1 bytes).
export function placeIdFromFeature(featureId) {
  const m = /^(0x[0-9a-f]{1,16}):(0x[0-9a-f]{1,16})$/i.exec(featureId || '');
  if (!m) return null;
  const buf = new Uint8Array(20), view = new DataView(buf.buffer);
  buf[0] = 0x0a; buf[1] = 0x12; buf[2] = 0x09; view.setBigUint64(3, BigInt(m[1]), true);
  buf[11] = 0x11; view.setBigUint64(12, BigInt(m[2]), true);
  return b64url(buf);
}

// "ChIJ…" -> "0xA:0xB", or null for place ids in another format.
export function featureFromPlaceId(id) {
  try {
    const bin = atob(id.replace(/-/g, '+').replace(/_/g, '/'));
    if (bin.length < 20 || bin.charCodeAt(0) !== 0x0a || bin.charCodeAt(2) !== 0x09 || bin.charCodeAt(11) !== 0x11) return null;
    const view = new DataView(Uint8Array.from(bin, c => c.charCodeAt(0)).buffer);
    return `0x${view.getBigUint64(3, true).toString(16)}:0x${view.getBigUint64(12, true).toString(16)}`;
  } catch { return null; }
}

// Essentials Place Details. Returns null when Google doesn't know the id (404/400).
export async function essentialDetails(placeId, { apiKey, lang = 'en' }) {
  const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}`, {
    headers: { 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': DETAILS_FIELDS },
  });
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Place details ${res.status}: ${await res.text()}`);
  const p = await res.json();
  return p.location ? p : null;
}

// Text Search (IDs Only — free). bias: optional { low: {lat,lng}, high: {lat,lng} }, a soft
// preference for results inside that box (the area covered by the list's already-found places).
export async function searchId(query, { apiKey, lang = 'en', bias }) {
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': 'places.id' },
    body: JSON.stringify({
      textQuery: query, languageCode: lang,
      locationBias: bias ? { rectangle: {
        low: { latitude: bias.low.lat, longitude: bias.low.lng },
        high: { latitude: bias.high.lat, longitude: bias.high.lng },
      } } : undefined,
    }),
  });
  if (!res.ok) throw new Error(`Places API ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.places?.[0]?.id || null;
}

// One row ({ name, note, url }) -> a resolved place fragment (no id/trip yet — caller assigns those).
// Up to 3 Google requests per uncached row (direct details, then search + details) — import.js
// sizes its batches for that.
export async function resolveRow(row, { apiKey, lang, cache, bias }) {
  const { featureId, cid } = extractIds(row.url);
  const cacheKey = cid || norm(row.name);
  const miss = extra => ({ lat: null, lng: null, city: null, cat: keywordCat(row.name), name: row.name, note: row.note, cid, needsReview: true, ...extra });

  let cached = null;
  if (cache) {
    try { cached = await cache.get(cacheKey, 'json'); } catch { /* cache is best-effort */ }
  }
  if (cached) return { ...cached, name: row.name, note: row.note, cid, needsReview: false };

  try {
    let p = null, needsReview = false;
    const direct = placeIdFromFeature(featureId);
    if (direct) p = await essentialDetails(direct, { apiKey, lang });
    if (!p) {
      const id = await searchId(row.name, { apiKey, lang, bias });
      if (!id) return miss();
      p = await essentialDetails(id, { apiKey, lang });
      if (!p) return miss();
      // The saved link points at one exact place; a search hit that decodes to a different one
      // is a guess (e.g. another branch of a chain) — show it on the review screen.
      const f = featureFromPlaceId(p.id || id);
      if (featureId && f && f !== featureId.toLowerCase()) needsReview = true;
    }
    const resolved = {
      placeId: p.id || null,
      lat: p.location.latitude,
      lng: p.location.longitude,
      city: cityFrom(p),
      cat: typesToCat(p.types) || keywordCat(row.name),
    };
    if (cache && !needsReview) { try { await cache.put(cacheKey, JSON.stringify(resolved)); } catch { /* best-effort */ } }
    return { ...resolved, name: row.name, note: row.note, cid, needsReview };
  } catch (e) {
    return miss({ error: e.message });
  }
}
