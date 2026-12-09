// Fire-and-forget usage counters via Workers Analytics Engine (binding EVENTS in wrangler.toml).
// If the binding is missing (or anything fails) this is a silent no-op — analytics must never
// break a real request. Locally, `wrangler pages dev` discards these data points.
//
// Each data point: blob1 = event name, blob2 = map id (or ''), double1 = a number (e.g. place count).
// See README "Usage stats" for how to query them.

export const CLIENT_EVENTS = new Set(['demo_opened', 'view_link_copied', 'edit_link_copied', 'viewer_preview_opened', 'trip_started']);

export function logEvent(env, name, { mapId = '', n = 1 } = {}) {
  try {
    env.EVENTS?.writeDataPoint({ blobs: [name, mapId], doubles: [n], indexes: [name] });
  } catch { /* never let analytics break a request */ }
}
