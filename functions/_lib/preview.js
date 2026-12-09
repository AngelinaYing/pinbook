// Link-preview (Open Graph / Twitter card) text for a shared map. Built from the viewer view only,
// so a preview never reveals places the owner didn't mark as visited.

const SITE_DESC = 'Pin the places you went, rate them, add photos and notes — then share one link with friends.';

function clip(s, n) { return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; }

export function defaultPreview(origin) {
  return {
    title: 'Pinbook — your travel journal, one pin at a time',
    ogTitle: 'Pinbook — your travel journal, one pin at a time',
    description: SITE_DESC,
    image: origin + '/og.png',
    url: origin + '/',
    noindex: false,
  };
}

export function mapPreview(view, mapId, origin) {
  const places = view.places || [];
  const usedTrips = [...new Set(places.map(p => p.trip))].map(k => view.trips?.[k]?.label).filter(Boolean);
  const labels = usedTrips.length ? usedTrips : Object.values(view.trips || {}).map(t => t?.label).filter(Boolean);
  const name = clip(labels.length > 2 ? `${labels[0]} + ${labels.length - 1} more trips` : labels.join(' & ') || 'A trip', 80);

  const days = new Set(places.map(p => p.date).filter(Boolean)).size;
  const top = places.filter(p => p.rating >= 4).sort((a, b) => b.rating - a.rating).slice(0, 3).map(p => p.name);
  const bits = [];
  if (places.length) bits.push(`${places.length} place${places.length === 1 ? '' : 's'}${days > 1 ? ` over ${days} days` : ''}`);
  if (top.length) bits.push(`Top picks: ${top.join(', ')}`);
  bits.push('A trip map made with Pinbook');

  // Cover image: a photo from the best-rated place that has one; otherwise the generic card.
  const withPhoto = places.filter(p => Array.isArray(p.photos) && p.photos.length)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];
  const image = withPhoto
    ? `${origin}/api/photos/${encodeURIComponent(mapId)}/${encodeURIComponent(withPhoto.photos[0])}.jpg`
    : origin + '/og.png';

  return {
    title: `${name} · Pinbook`,
    ogTitle: name,
    description: clip(bits.join(' · '), 200),
    image,
    url: `${origin}/?m=${encodeURIComponent(mapId)}`,
    noindex: true,   // personal maps: shareable, but keep them out of search engines
  };
}
