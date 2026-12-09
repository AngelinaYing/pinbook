import { autocomplete, validSession, sameOrigin } from '../../_lib/places.js';
import { json } from '../../_lib/maps.js';
import { requirePass } from '../../_lib/turnstile.js';

// POST /api/places/autocomplete { input, sessionToken, bias?: { lat, lng } } -> { suggestions }
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'Forbidden.' }, 403);
  const denied = await requirePass(request, env); if (denied) return denied;
  if (!env.GOOGLE_MAPS_KEY) return json({ error: 'Server is missing GOOGLE_MAPS_KEY.' }, 500);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'Expected JSON body.' }, 400); }
  const input = typeof body?.input === 'string' ? body.input.trim() : '';
  if (input.length < 3 || input.length > 100) return json({ suggestions: [] });
  if (!validSession(body.sessionToken)) return json({ error: 'Missing session token.' }, 400);

  try {
    const suggestions = await autocomplete(input, {
      apiKey: env.GOOGLE_MAPS_KEY, sessionToken: body.sessionToken, bias: body.bias,
    });
    return json({ suggestions });
  } catch (e) {
    console.error(e.message);
    return json({ error: 'Search is unavailable right now.' }, 502);
  }
}
