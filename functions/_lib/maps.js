// Shared helpers for saved maps: edit tokens, validation, viewer filtering, JSON responses.
//
// A saved map in the MAPS KV namespace looks like:
//   { trips, places, createdAt, updatedAt, editTokenHash }
// The edit token itself is never stored — only its SHA-256 hash — so whoever holds the token
// (the creator's browser, or their private edit link) can update the map, and nobody else can.
// Maps saved before edit tokens existed have no editTokenHash and are permanently read-only.

export const MAX_PLACES = 500;
export const MAX_BODY_BYTES = 1_000_000;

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

  const { trips, places } = body || {};
  if (!trips || typeof trips !== 'object' || Array.isArray(trips) || !Array.isArray(places) || !places.length) {
    return { error: 'Missing trips or places.', status: 400 };
  }
  if (places.length > MAX_PLACES) {
    return { error: `That's ${places.length} places — a map is capped at ${MAX_PLACES}.`, status: 400 };
  }
  const bad = places.find(p => !p || typeof p.name !== 'string' || typeof p.lat !== 'number' || typeof p.lng !== 'number');
  if (bad) return { error: 'Every place needs a name and coordinates.', status: 400 };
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
