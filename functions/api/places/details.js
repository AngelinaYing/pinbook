import { placeDetails, validSession, validPlaceId, sameOrigin } from '../../_lib/places.js';
import { json } from '../../_lib/maps.js';
import { requirePass } from '../../_lib/turnstile.js';
import { logEvent } from '../../_lib/events.js';

// GET /api/places/details?id=<placeId>&session=<token>&name=<suggestion text>
// Ends a search session. Returns { placeId, lat, lng, city, cat, address }.
export async function onRequestGet({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'Forbidden.' }, 403);
  const denied = await requirePass(request, env); if (denied) return denied;
  if (!env.GOOGLE_MAPS_KEY) return json({ error: 'Server is missing GOOGLE_MAPS_KEY.' }, 500);

  const q = new URL(request.url).searchParams;
  const id = q.get('id'), session = q.get('session');
  if (!validPlaceId(id) || !validSession(session)) return json({ error: 'Bad request.' }, 400);

  try {
    const place = await placeDetails(id, {
      apiKey: env.GOOGLE_MAPS_KEY, sessionToken: session, nameHint: (q.get('name') || '').slice(0, 120),
    });
    logEvent(env, 'place_added');
    return json(place);
  } catch (e) {
    console.error(e.message);
    return json({ error: "Couldn't load that place. Try another result." }, 502);
  }
}
