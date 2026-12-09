import { json } from '../_lib/maps.js';
import { verifyTurnstile, issuePass } from '../_lib/turnstile.js';

// POST /api/verify { token } — redeem a Turnstile token (action "pass") for a 2-hour signed pass.
export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Expected JSON body.' }, 400); }
  const ok = await verifyTurnstile(body?.token, env, request.headers.get('CF-Connecting-IP'));
  if (!ok) return json({ error: "Couldn't verify you're human. Please try again.", code: 'turnstile_failed' }, 403);
  return json(await issuePass(env));
}
