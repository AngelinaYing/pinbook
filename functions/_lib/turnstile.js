// Bot check (Cloudflare Turnstile).
//
// Search autocomplete fires on every pause in typing and photos upload one by one, but a
// Turnstile token can be redeemed only once. So the browser solves Turnstile once, POSTs the
// token to /api/verify, and gets back a signed "pass" valid for PASS_TTL. The costly / abusable
// endpoints (create map, import, place search, photo upload) require that pass in the
// X-Pinbook-Pass header. Owner autosaves (PUT with an edit token) don't.
//
// Config: TURNSTILE_SECRET (secret; also the HMAC key for passes) and TURNSTILE_HOSTNAMES
// (comma-separated frontend hostnames siteverify must report — production never includes localhost).

import { json } from './maps.js';

export const PASS_ACTION = 'pass';
const PASS_TTL_MS = 2 * 60 * 60 * 1000;
const enc = new TextEncoder();

function b64url(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64url(s) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', enc.encode('pinbook-pass:' + secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

// Canonical siteverify: success, expected action, approved hostname. Fails closed.
export async function verifyTurnstile(token, env, ip) {
  const hostnames = new Set((env.TURNSTILE_HOSTNAMES || '').split(',').map(h => h.trim()).filter(Boolean));
  if (!env.TURNSTILE_SECRET || !hostnames.size) return false;
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  let result;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, ...(ip ? { remoteip: ip } : {}) }),
    });
    if (!r.ok) return false;
    result = await r.json();
  } catch {
    return false;
  }
  // Cloudflare's published *testing* secret (local dev only) returns no action; its replies are
  // flagged result_with_testing_key. A real secret never sets that flag, so production always
  // requires the real action.
  const actionOk = result.action === PASS_ACTION || result.metadata?.result_with_testing_key === true;
  return result.success === true && actionOk && hostnames.has(result.hostname);
}

export async function issuePass(env) {
  const exp = Date.now() + PASS_TTL_MS;
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(env.TURNSTILE_SECRET), enc.encode(`pass|${exp}`));
  return { pass: `${exp}.${b64url(sig)}`, expiresAt: exp };
}

async function passValid(pass, env) {
  if (!env.TURNSTILE_SECRET || typeof pass !== 'string' || pass.length > 200) return false;
  const [expStr, sig] = pass.split('.');
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now() || exp > Date.now() + PASS_TTL_MS + 60_000 || !sig) return false;
  try {
    return await crypto.subtle.verify('HMAC', await hmacKey(env.TURNSTILE_SECRET), fromB64url(sig), enc.encode(`pass|${exp}`));
  } catch {
    return false;
  }
}

// Returns null when the request carries a valid pass, otherwise the 401 response to send.
export async function requirePass(request, env) {
  if (!env.TURNSTILE_SECRET) return json({ error: "The bot check isn't configured on the server." }, 503);
  if (await passValid(request.headers.get('X-Pinbook-Pass'), env)) return null;
  return json({ error: 'Please complete the quick bot check and try again.', code: 'pass_required' }, 401);
}
