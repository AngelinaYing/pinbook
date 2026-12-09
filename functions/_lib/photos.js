// Photos per place, stored in the PHOTOS R2 bucket.
//
// The browser shrinks every photo before upload (JPEG, ≤1600px full + ≤400px thumbnail) — that
// re-encode also strips EXIF, so GPS/camera metadata never leaves the device. Objects live at
//   <mapId>/<photoId>      full size
//   <mapId>/<photoId>_t    thumbnail
// and a place lists its photo ids in `photos` (saved with the map in KV). Photo ids are random
// and unguessable; anyone with a map's share link can see the photos of its visited places.
// Removing an id from the map (or deleting the place) deletes the objects on the next save.

export const MAX_PHOTOS_PER_PLACE = 10;
export const MAX_PHOTOS_PER_MAP = 300;
export const MAX_FULL_BYTES = 1_500_000;
export const MAX_THUMB_BYTES = 200_000;
export const PHOTO_ID_RE = /^[A-Za-z0-9_-]{16}$/;
export const MAP_ID_RE = /^[A-Za-z0-9_-]{4,40}$/;

export function newPhotoId() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_');
}

export function isJpeg(buf) {
  const b = new Uint8Array(buf, 0, Math.min(3, buf.byteLength));
  return b.length === 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
}

export function photoIds(places) {
  const ids = new Set();
  (places || []).forEach(p => (Array.isArray(p.photos) ? p.photos : []).forEach(id => ids.add(id)));
  return ids;
}

// R2 keys for photos that were in the old saved map but aren't in the new one.
export function removedPhotoKeys(mapId, oldPlaces, newPlaces) {
  const keep = photoIds(newPlaces);
  const keys = [];
  photoIds(oldPlaces).forEach(id => { if (!keep.has(id)) keys.push(`${mapId}/${id}`, `${mapId}/${id}_t`); });
  return keys;
}
