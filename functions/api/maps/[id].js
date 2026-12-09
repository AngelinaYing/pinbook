import { tokenMatches, readMapBody, viewerView, ownerView, json } from '../../_lib/maps.js';
import { logEvent } from '../../_lib/events.js';
import { removedPhotoKeys } from '../../_lib/photos.js';

async function load(env, id) {
  const raw = await env.MAPS.get(id);
  return raw ? JSON.parse(raw) : null;
}

// GET /api/maps/:id — with a valid X-Edit-Token header returns the full map (owner);
// otherwise only visited places (viewer).
export async function onRequestGet({ params, request, env }) {
  const record = await load(env, params.id);
  if (!record) return json({ error: 'Map not found.' }, 404);

  const token = request.headers.get('X-Edit-Token');
  if (token && await tokenMatches(record, token)) {
    logEvent(env, 'owner_opened', { mapId: params.id });
    return json(ownerView(record));
  }
  logEvent(env, 'share_viewed', { mapId: params.id });
  return json(viewerView(record));
}

// PUT /api/maps/:id — replace trips/places. Requires the edit token.
export async function onRequestPut({ params, request, env, waitUntil }) {
  const record = await load(env, params.id);
  if (!record) return json({ error: 'Map not found.' }, 404);
  if (!await tokenMatches(record, request.headers.get('X-Edit-Token'))) {
    return json({ error: "You don't have permission to edit this map." }, 403);
  }

  const { data, error, status } = await readMapBody(request);
  if (error) return json({ error }, status);

  const updatedAt = new Date().toISOString();
  await env.MAPS.put(params.id, JSON.stringify({ ...record, ...data, updatedAt }));
  logEvent(env, 'map_saved', { mapId: params.id, n: data.places.length });

  // Photos removed from the map (or whose place was deleted) are deleted from storage.
  const gone = removedPhotoKeys(params.id, record.places, data.places);
  if (gone.length && env.PHOTOS) waitUntil(env.PHOTOS.delete(gone).catch(() => {}));
  return json({ ok: true, updatedAt });
}
