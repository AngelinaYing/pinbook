import { CLIENT_EVENTS, logEvent } from '../_lib/events.js';

// POST /api/event { name, mapId? } — client-side usage counters (allowlisted names only).
export async function onRequestPost({ request, env }) {
  let body = {};
  try { body = await request.json(); } catch { /* ignore */ }
  if (CLIENT_EVENTS.has(body.name)) {
    logEvent(env, body.name, { mapId: typeof body.mapId === 'string' ? body.mapId.slice(0, 16) : '' });
  }
  return new Response(null, { status: 204 });
}
