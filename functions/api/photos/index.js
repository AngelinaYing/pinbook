import { tokenMatches, json } from '../../_lib/maps.js';
import { logEvent } from '../../_lib/events.js';
import { requirePass } from '../../_lib/turnstile.js';
import {
  MAP_ID_RE, MAX_PHOTOS_PER_MAP, MAX_FULL_BYTES, MAX_THUMB_BYTES, newPhotoId, isJpeg, photoIds,
} from '../../_lib/photos.js';

// POST /api/photos?map=<id> — multipart form with `full` and `thumb` JPEGs (already shrunk by the
// browser). Requires the map's edit token. Returns { id }; the client then adds the id to the
// place's `photos` list and autosaves the map.
export async function onRequestPost({ request, env }) {
  if (!env.PHOTOS) return json({ error: 'Photo storage is not set up yet.' }, 503);
  const denied = await requirePass(request, env); if (denied) return denied;
  const mapId = new URL(request.url).searchParams.get('map') || '';
  if (!MAP_ID_RE.test(mapId)) return json({ error: 'Bad request.' }, 400);

  const raw = await env.MAPS.get(mapId);
  if (!raw) return json({ error: 'Map not found.' }, 404);
  const record = JSON.parse(raw);
  if (!await tokenMatches(record, request.headers.get('X-Edit-Token'))) {
    return json({ error: "You don't have permission to edit this map." }, 403);
  }
  if (photoIds(record.places).size >= MAX_PHOTOS_PER_MAP) {
    return json({ error: `This map already has ${MAX_PHOTOS_PER_MAP} photos — that's the limit.` }, 400);
  }
  if (Number(request.headers.get('Content-Length') || 0) > MAX_FULL_BYTES + MAX_THUMB_BYTES + 10_000) {
    return json({ error: 'Photo is too large.' }, 413);
  }

  let form;
  try { form = await request.formData(); } catch { return json({ error: 'Expected a photo upload.' }, 400); }
  const full = form.get('full'), thumb = form.get('thumb');
  if (!full || !thumb || typeof full === 'string' || typeof thumb === 'string') {
    return json({ error: 'Expected a photo upload.' }, 400);
  }
  if (full.size > MAX_FULL_BYTES || thumb.size > MAX_THUMB_BYTES) return json({ error: 'Photo is too large.' }, 413);
  const [fullBuf, thumbBuf] = await Promise.all([full.arrayBuffer(), thumb.arrayBuffer()]);
  // Only JPEGs, checked by content — these are served back to viewers.
  if (!isJpeg(fullBuf) || !isJpeg(thumbBuf)) return json({ error: 'Photos must be JPEG.' }, 415);

  const id = newPhotoId();
  const meta = { httpMetadata: { contentType: 'image/jpeg' } };
  await Promise.all([
    env.PHOTOS.put(`${mapId}/${id}`, fullBuf, meta),
    env.PHOTOS.put(`${mapId}/${id}_t`, thumbBuf, meta),
  ]);
  logEvent(env, 'photo_added', { mapId, n: full.size });
  return json({ id }, 201);
}
