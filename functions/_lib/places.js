// Google Places API (New) helpers for in-app place search.
//
// Cost model (keep it this way — see ROADMAP "Cost rule"):
//  - The browser never sees the API key; it calls /api/places/* which call Google.
//  - Each search uses a session token: the autocomplete requests typed during one search plus the
//    single Place Details call that ends it are billed as one session.
//  - Place Details asks only for Essentials-tier fields (no displayName/rating/photos/etc.) — the
//    place's name comes from the autocomplete suggestion instead.
//  - Hard caps live in Google Cloud (per-day quotas + budget alert) — see README "Search costs".

import { typesToCat, keywordCat, cityFrom } from './pipeline.js';

const SESSION_RE = /^[A-Za-z0-9_-]{8,36}$/;
const PLACE_ID_RE = /^[A-Za-z0-9_-]{10,300}$/;

export function validSession(s) { return typeof s === 'string' && SESSION_RE.test(s); }
export function validPlaceId(s) { return typeof s === 'string' && PLACE_ID_RE.test(s); }

// Only accept browser calls from our own pages (blocks other sites from using our quota through
// visitors' browsers). Scripts can still fake this — Google-side quotas are the real cap.
export function sameOrigin(request) {
  const origin = request.headers.get('Origin');
  return !origin || origin === new URL(request.url).origin;
}

export async function autocomplete(input, { apiKey, sessionToken, bias }) {
  const body = { input, sessionToken, languageCode: 'en' };
  if (bias && Number.isFinite(bias.lat) && Number.isFinite(bias.lng)) {
    body.locationBias = { circle: { center: { latitude: bias.lat, longitude: bias.lng }, radius: 50000 } };
  }
  const res = await fetch('https://places.googleapis.com/v1/places:autocomplete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': apiKey },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Places autocomplete ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return (data.suggestions || [])
    .map(s => s.placePrediction)
    .filter(Boolean)
    .slice(0, 6)
    .map(p => ({
      placeId: p.placeId,
      main: p.structuredFormat?.mainText?.text || p.text?.text || '',
      secondary: p.structuredFormat?.secondaryText?.text || '',
    }));
}

export async function placeDetails(placeId, { apiKey, sessionToken, nameHint = '' }) {
  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en&sessionToken=${encodeURIComponent(sessionToken)}`;
  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'id,location,types,addressComponents,formattedAddress',
    },
  });
  if (!res.ok) throw new Error(`Place details ${res.status}: ${await res.text()}`);
  const p = await res.json();
  if (!p.location) throw new Error('Place has no location.');
  return {
    placeId: p.id,
    lat: p.location.latitude,
    lng: p.location.longitude,
    city: cityFrom(p),
    cat: typesToCat(p.types) || keywordCat(nameHint),
    address: p.formattedAddress || '',
  };
}
