// Shared helpers for saved maps: edit tokens, validation, viewer filtering, JSON responses.
//
// A saved map in the MAPS KV namespace looks like:
//   { trips, places, createdAt, updatedAt, editTokenHash }
// The edit token itself is never stored — only its SHA-256 hash — so whoever holds the token
// (the creator's browser, or their private edit link) can update the map, and nobody else can.
// Maps saved before edit tokens existed have no editTokenHash and are permanently read-only.

export const MAX_PLACES = 500;
export const MAX_BODY_BYTES = 1_000_000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;
const KEY_RE = /^[A-Za-z0-9_-]{1,40}$/;
const COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const PHOTO_ID_RE = /^[A-Za-z0-9_-]{16}$/;
const MAX_PHOTOS_PER_PLACE = 10;

export function generateToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function hashToken(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function tokenMatches(record, token) {
  if (!record?.editTokenHash || !token) return false;
  return (await hashToken(token)) === record.editTokenHash;
}

// Reads and validates a { trips, places } body. Returns { data } or { error, status }.
export async function readMapBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { error: 'Map is too large to save.', status: 413 };
  let body;
  try { body = JSON.parse(text); } catch { return { error: 'Expected JSON body.', status: 400 }; }

  // A brand-new trip made in the app starts with zero places, so an empty list is fine.
  const { trips, places } = body || {};
  if (!trips || typeof trips !== 'object' || Array.isArray(trips) || !Object.keys(trips).length || !Array.isArray(places)) {
    return { error: 'Missing trips or places.', status: 400 };
  }
  // Keys, ids and colors end up in the viewer's HTML (attributes, inline handlers, CSS), so they
  // must have a boring, known shape. The client escapes text too — this is the second layer.
  if (Object.keys(trips).some(k => !KEY_RE.test(k))) return { error: 'Bad trip id.', status: 400 };
  const badTrip = Object.values(trips).find(t =>
    !t || (t.color && !COLOR_RE.test(t.color)) || (t.emoji && (typeof t.emoji !== 'string' || t.emoji.length > 16)) ||
    typeof t.label !== 'string' || !t.label.trim() || t.label.length > 80 ||
    (t.startDate && !DATE_RE.test(t.startDate)) || (t.endDate && !DATE_RE.test(t.endDate)));
  if (badTrip) return { error: 'Every trip needs a name (and dates, if any, as YYYY-MM-DD).', status: 400 };
  if (places.length > MAX_PLACES) {
    return { error: `That's ${places.length} places — a map is capped at ${MAX_PLACES}.`, status: 400 };
  }
  const bad = places.find(p => !p || !Number.isInteger(p.id) || !trips[p.trip] || typeof p.name !== 'string' ||
    typeof p.lat !== 'number' || typeof p.lng !== 'number' || (p.cat && typeof p.cat !== 'string'));
  if (bad) return { error: 'Every place needs an id, a trip, a name and coordinates.', status: 400 };
  const badWhen = places.find(p => (p.date && !DATE_RE.test(p.date)) || (p.time && !TIME_RE.test(p.time)));
  if (badWhen) return { error: 'Visit dates must be YYYY-MM-DD and times HH:MM.', status: 400 };
  if (places.some(p => p.photos !== undefined && (!Array.isArray(p.photos) ||
      p.photos.some(id => typeof id !== 'string' || !PHOTO_ID_RE.test(id))))) {
    return { error: 'Bad photo list.', status: 400 };
  }
  if (places.some(p => p.photos?.length > MAX_PHOTOS_PER_PLACE)) {
    return { error: `A place can have up to ${MAX_PHOTOS_PER_PLACE} photos.`, status: 400 };
  }
  return { data: { trips, places } };
}

// What a non-owner is allowed to see: visited places only, no internal fields.
export function viewerView(record) {
  return {
    trips: record.trips || {},
    places: (record.places || []).filter(p => p.visited === 'went'),
    updatedAt: record.updatedAt || record.createdAt || null,
    canEdit: false,
  };
}

export function ownerView(record) {
  return {
    trips: record.trips || {},
    places: record.places || [],
    createdAt: record.createdAt || null,
    updatedAt: record.updatedAt || record.createdAt || null,
    canEdit: true,
  };
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
