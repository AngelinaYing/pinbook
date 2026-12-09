import { viewerView } from './_lib/maps.js';
import { MAP_ID_RE } from './_lib/photos.js';
import { defaultPreview, mapPreview } from './_lib/preview.js';

// GET / — serves the static index.html, but fills in the link-preview tags first, so a shared
// map link (/?m=<id>) unfurls in iMessage/WhatsApp/Slack/social apps with the trip's name, a
// summary and a photo. Values go through HTMLRewriter's setAttribute/setInnerContent, which escape.
export async function onRequestGet(context) {
  const { request, env, next } = context;
  const res = await next();
  const type = res.headers.get('Content-Type') || '';
  if (!res.ok || !type.includes('text/html')) return res;

  const url = new URL(request.url);
  const mapId = url.searchParams.get('m');
  let pv = defaultPreview(url.origin);
  if (mapId && MAP_ID_RE.test(mapId)) {
    try {
      const raw = await env.MAPS.get(mapId);
      if (raw) pv = mapPreview(viewerView(JSON.parse(raw)), mapId, url.origin);
    } catch { /* fall back to the generic card */ }
  }

  const set = (sel, value) => [sel, { element(el) { el.setAttribute('content', value); } }];
  let rw = new HTMLRewriter()
    .on('title', { element(el) { el.setInnerContent(pv.title); } })
    .on(...set('meta[name="turnstile-sitekey"]', env.TURNSTILE_SITEKEY || ''))
    .on(...set('meta[name="description"]', pv.description))
    .on(...set('meta[property="og:title"]', pv.ogTitle))
    .on(...set('meta[property="og:description"]', pv.description))
    .on(...set('meta[property="og:image"]', pv.image))
    .on(...set('meta[property="og:url"]', pv.url))
    .on(...set('meta[name="twitter:title"]', pv.ogTitle))
    .on(...set('meta[name="twitter:description"]', pv.description))
    .on(...set('meta[name="twitter:image"]', pv.image));
  if (pv.noindex) rw = rw.on('head', { element(el) { el.append('<meta name="robots" content="noindex">', { html: true }); } });
  return rw.transform(res);
}
