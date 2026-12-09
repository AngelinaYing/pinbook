import { MAP_ID_RE } from '../../../_lib/photos.js';

// GET /api/photos/<mapId>/<photoId>.jpg (full) or <photoId>_t.jpg (thumbnail).
// Photo ids are random and never reused, so responses can be cached forever.
export async function onRequestGet({ params, env }) {
  const m = /^([A-Za-z0-9_-]{16})(_t)?\.jpg$/.exec(params.file || '');
  if (!env.PHOTOS || !m || !MAP_ID_RE.test(params.mapId || '')) return new Response('Not found', { status: 404 });
  const obj = await env.PHOTOS.get(`${params.mapId}/${m[1]}${m[2] || ''}`);
  if (!obj) return new Response('Not found', { status: 404 });
  return new Response(obj.body, {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'ETag': obj.httpEtag,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
