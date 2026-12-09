import { generateId } from '../../_lib/id.js';
import { generateToken, hashToken, readMapBody, json } from '../../_lib/maps.js';
import { logEvent } from '../../_lib/events.js';
import { requirePass } from '../../_lib/turnstile.js';

// POST /api/maps — create a saved map. Returns its id plus a secret edit token
// (shown to the creator once; only its hash is stored).
export async function onRequestPost({ request, env }) {
  const denied = await requirePass(request, env); if (denied) return denied;
  const { data, error, status } = await readMapBody(request);
  if (error) return json({ error }, status);

  let id;
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateId();
    const existing = await env.MAPS.get(candidate);
    if (!existing) { id = candidate; break; }
  }
  if (!id) return json({ error: 'Could not allocate a map id, try again.' }, 500);

  const editToken = generateToken();
  const now = new Date().toISOString();
  const record = { ...data, createdAt: now, updatedAt: now, editTokenHash: await hashToken(editToken) };
  await env.MAPS.put(id, JSON.stringify(record));
  logEvent(env, 'map_created', { mapId: id, n: data.places.length });

  const origin = new URL(request.url).origin;
  return json({
    id,
    editToken,
    updatedAt: now,
    url: `${origin}/?m=${id}`,
    editUrl: `${origin}/?m=${id}#k=${editToken}`,
  }, 201);
}
