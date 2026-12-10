// ══════════════════ DEMO DATA (used by "See where others went" — untouched from the original prototype) ══════════════════
const TRIPS_DEMO = {
  colombia2025: { label: 'Colombia Trip', color: '#7c3aed', emoji: '🇨🇴', startDate: '2025-03-14', endDate: '2025-03-19' },
  yosemite2023: { label: 'Yosemite Trip', color: '#16a34a', emoji: '🏕️', startDate: '2023-07-08', endDate: '2023-07-09' },
};
const CATS = {
  food:         { icon: '🍽️', label: 'Food',      color: '#e8520a' },
  nature:       { icon: '🌿', label: 'Nature',    color: '#16a34a' },
  culture:      { icon: '🏛️', label: 'Culture',   color: '#7c3aed' },
  market:       { icon: '🛍️', label: 'Market',    color: '#f59e0b' },
  nightlife:    { icon: '🎵', label: 'Nightlife', color: '#ec4899' },
  activity:     { icon: '🚲', label: 'Activity',  color: '#0ea5e9' },
  stay:         { icon: '🏨', label: 'Stay',      color: '#64748b' },
  transport:    { icon: '✈️', label: 'Transport', color: '#94a3b8' },
  neighborhood: { icon: '🏘️', label: 'Area',      color: '#a78bfa' },
};
const PLACES_DEMO = [
  { id:19, trip:'colombia2025', name:'Bogota Bike Tours',           cat:'activity',     lat:4.6097,  lng:-74.0817, note:'' },
  { id:20, trip:'colombia2025', name:'4.40 Music Hall',             cat:'nightlife',    lat:4.6480,  lng:-74.0540, note:'' },
  { id:21, trip:'colombia2025', name:'Andino Shopping Mall',        cat:'market',       lat:4.6658,  lng:-74.0528, note:"Catalina's recommendation" },
  { id:22, trip:'colombia2025', name:'El Goce Pagano',              cat:'nightlife',    lat:4.6480,  lng:-74.0580, note:'Driver-recommended salsa spot 💃' },
  { id:23, trip:'colombia2025', name:'El Dorado Airport (BOG)',     cat:'transport',    lat:4.7016,  lng:-74.1469, note:'' },
  { id:24, trip:'colombia2025', name:'Sabaneta',                    cat:'neighborhood', lat:6.1511,  lng:-75.6161, note:'' },
  { id:25, trip:'colombia2025', name:'Plaza Cisneros',              cat:'culture',      lat:6.2442,  lng:-75.5812, note:'Medellín' },
  { id:26, trip:'colombia2025', name:'Porton de Provenza',          cat:'food',         lat:6.2076,  lng:-75.5684, note:'El Poblado' },
  { id:27, trip:'colombia2025', name:'Santafé Mall',                cat:'market',       lat:6.1895,  lng:-75.5784, note:'' },
  { id:28, trip:'colombia2025', name:'Jose Maria Cordova Airport',  cat:'transport',    lat:6.1645,  lng:-75.4231, note:'' },
  { id:29, trip:'colombia2025', name:"Restaurante Mondongo's",      cat:'food',         lat:6.2100,  lng:-75.5673, note:'El Poblado' },
  { id:30, trip:'colombia2025', name:'Medellín Es Sabor-Champi',    cat:'food',         lat:6.2100,  lng:-75.5690, note:'' },
  { id:31, trip:'colombia2025', name:'Lineal La Frontera Park',     cat:'nature',       lat:6.1870,  lng:-75.5760, note:'Run club' },
  { id:32, trip:'colombia2025', name:'Salvo Patria',                cat:'food',         lat:6.2494,  lng:-75.5623, note:'' },
  { id:33, trip:'colombia2025', name:'Crepes & Waffles Las Aguas',  cat:'food',         lat:4.6013,  lng:-74.0702, note:'' },
  { id:34, trip:'colombia2025', name:'Restaurante Abbiocco',        cat:'food',         lat:6.2085,  lng:-75.5680, note:'Bella strongly recommends ⭐' },
  { id:35, trip:'colombia2025', name:'Plaza Botero',                cat:'culture',      lat:6.2517,  lng:-75.5636, note:'Medellín' },
  { id:36, trip:'colombia2025', name:'San Javier',                  cat:'culture',      lat:6.2451,  lng:-75.5989, note:'Remarkable slum-to-park transformation' },
  { id:37, trip:'colombia2025', name:'Museum of Antioquia',         cat:'culture',      lat:6.2516,  lng:-75.5634, note:'' },
  { id:38, trip:'colombia2025', name:'Museo Nacional de Colombia',  cat:'culture',      lat:4.6146,  lng:-74.0693, note:'' },
  { id:39, trip:'colombia2025', name:'MAMBO (Modern Art Museum)',   cat:'culture',      lat:4.6003,  lng:-74.0716, note:'Bogotá' },
  { id:40, trip:'colombia2025', name:'Museo Quinta de Bolívar',     cat:'culture',      lat:4.6002,  lng:-74.0638, note:"Bolívar's home · Free Wed afternoons" },
  { id:41, trip:'colombia2025', name:'El Chato',                    cat:'food',         lat:4.6589,  lng:-74.0599, note:'' },
  { id:42, trip:'colombia2025', name:'Tierra Chapinero',            cat:'food',         lat:4.6477,  lng:-74.0590, note:'' },
  { id:43, trip:'colombia2025', name:'Parque de la 93',             cat:'neighborhood', lat:4.6760,  lng:-74.0513, note:'' },
  { id:44, trip:'colombia2025', name:'La Perseverancia Market',     cat:'market',       lat:4.6171,  lng:-74.0617, note:'Food market' },
  { id:45, trip:'colombia2025', name:'San Victorino',               cat:'market',       lat:4.5988,  lng:-74.0777, note:'Street market' },
  { id:46, trip:'colombia2025', name:'Museo de Arte Miguel Urrutia',cat:'culture',      lat:4.6013,  lng:-74.0697, note:'' },
  { id:47, trip:'colombia2025', name:'Café Matuca',                 cat:'food',         lat:4.6070,  lng:-74.0700, note:'' },
  { id:48, trip:'colombia2025', name:'University of the Andes',     cat:'culture',      lat:4.5996,  lng:-74.0656, note:'Great architecture — downhill walk' },
  { id:49, trip:'colombia2025', name:'Santuario Ntra Sra del Carmen',cat:'culture',     lat:4.6104,  lng:-74.0676, note:'' },
  { id:50, trip:'colombia2025', name:'Gold Museum',                 cat:'culture',      lat:4.6019,  lng:-74.0712, note:'' },
  { id:51, trip:'colombia2025', name:'Santa Fe (neighborhood)',     cat:'neighborhood', lat:4.5994,  lng:-74.0823, note:'⚠️ Unsafe — avoid' },
  { id:52, trip:'colombia2025', name:'Plaza de Bolívar',            cat:'culture',      lat:4.5981,  lng:-74.0759, note:'' },
  { id:53, trip:'colombia2025', name:'Usaquén Flea Market',         cat:'market',       lat:4.7025,  lng:-74.0313, note:"Bogotá's best artisan market" },
  { id:54, trip:'colombia2025', name:'Botero Museum',               cat:'culture',      lat:4.5981,  lng:-74.0755, note:'' },
  { id:55, trip:'colombia2025', name:'Monserrate',                  cat:'culture',      lat:4.6053,  lng:-74.0567, note:'Go for sunset · Buy tickets early!' },
  { id:56, trip:'colombia2025', name:'La Candelaria',               cat:'neighborhood', lat:4.5983,  lng:-74.0760, note:'Old town' },
  { id:57, trip:'colombia2025', name:'Viajero Bogota Hostel & Spa', cat:'stay',         lat:4.6258,  lng:-74.0786, note:'' },
  { id:58, trip:'colombia2025', name:'Viajero Hostel Medellín',     cat:'stay',         lat:6.2094,  lng:-75.5681, note:'Rooftop bar' },
  { id:59, trip:'colombia2025', name:'THEATRON',                    cat:'nightlife',    lat:4.6447,  lng:-74.0619, note:"One of South America's biggest clubs" },
  { id:60, trip:'yosemite2023', name:'Yosemite Falls',              cat:'nature',       lat:37.7654, lng:-119.5960, note:'Round trip 6h · Worth every step' },
  { id:61, trip:'yosemite2023', name:'South Entrance',              cat:'transport',    lat:37.5098, lng:-119.6463, note:'' },
  { id:62, trip:'yosemite2023', name:'Airbnb (Koon Hollar)',        cat:'stay',         lat:37.4990, lng:-119.9765, note:'' },
  { id:63, trip:'yosemite2023', name:'Glacier Point',               cat:'nature',       lat:37.7308, lng:-119.5736, note:'Face-to-face with Half Dome' },
  { id:64, trip:'yosemite2023', name:'Swinging Bridge Trail',       cat:'nature',       lat:37.7419, lng:-119.5927, note:'' },
  { id:65, trip:'yosemite2023', name:'Yosemite Valley View',        cat:'nature',       lat:37.7230, lng:-119.6479, note:'Great for sunset' },
  { id:66, trip:'yosemite2023', name:'El Capitan',                  cat:'nature',       lat:37.7341, lng:-119.6378, note:'' },
  { id:67, trip:'yosemite2023', name:'Mirror Lake Trail',           cat:'nature',       lat:37.7441, lng:-119.5544, note:'' },
  { id:68, trip:'yosemite2023', name:'Bridalveil Fall',             cat:'nature',       lat:37.7165, lng:-119.6516, note:'Drive-up viewpoint' },
  { id:69, trip:'yosemite2023', name:'Tunnel View',                 cat:'nature',       lat:37.7186, lng:-119.6785, note:'Driveable' },
];

// Pre-seeded rating/comment for the demo, so it opens looking like a lived-in trip
// journal instead of an empty imported list. Places not listed here stay unrated and clickable.
const DEMO_RATINGS = {
  20: { rating: 4, comment: 'Live salsa till 2am, the dance floor packed the second the band started.' },
  21: { rating: 3, comment: "Fine mall, mostly went for the food court Catalina swore by." },
  22: { rating: 5, comment: 'Driver-recommended salsa spot 💃 — best night of the trip, hands down.' },
  29: { rating: 4, comment: 'The mondongo (tripe soup) is a whole event. Came hungry, left stuffed.' },
  30: { rating: 4, comment: 'Street-food stall recommendation that turned into the best $4 I spent all trip.' },
  32: { rating: 5, comment: 'Tasting menu that made me reconsider what Colombian food even is.' },
  34: { rating: 5, comment: 'Bella strongly recommends ⭐ — she was right. Best meal of the whole trip.' },
  35: { rating: 4, comment: "Chunky bronze cats and horses everywhere — Botero's sense of humor in public art form." },
  36: { rating: 5, comment: "Used to be one of Medellín's most dangerous barrios — now has outdoor escalators and a park. Wild turnaround." },
  48: { rating: 4, comment: 'Wandered onto campus on a whim — beautiful buildings, steep walk back down.' },
  53: { rating: 5, comment: "Bogotá's best artisan market — bought way more than I planned to carry home." },
  55: { rating: 5, comment: 'Sunset from the top of Bogotá — bought tickets a day early, glad we did, the line was long.' },
  57: { rating: 4, comment: 'Clean, social, good breakfast — solid home base for Bogotá.' },
  58: { rating: 4, comment: 'Rooftop bar made this the easiest hostel to make friends at.' },
  59: { rating: 5, comment: "One of South America's biggest clubs — multiple rooms, multiple genres, we didn't leave till sunrise." },
  60: { rating: 5, comment: 'Round trip 6h — legs were done, the view was not overrated.' },
  62: { rating: 4, comment: 'Quiet cabin outside the park, 20 min to the entrance — worth the tradeoff for the price.' },
  63: { rating: 5, comment: 'Face to face with Half Dome at golden hour. Drive up, no hike required — almost feels like cheating.' },
  65: { rating: 4, comment: "Pull-off on the way out of the valley — great for sunset, easy to miss if you're not looking." },
  66: { rating: 4, comment: 'Watched a tiny dot of a climber inch up the face through binoculars for way too long.' },
  68: { rating: 3, comment: "Short walk from the parking lot — nice, but skip if you've already seen the bigger falls." },
  69: { rating: 5, comment: "The classic postcard shot of the valley. Pull over, it's worth the two minutes." },
};

// The demo shows only these places, in this visit order, so it opens with a route
// (Bogotá → flight → Medellín; Yosemite). Invented, like DEMO_RATINGS.
const DEMO_ORDER = [57, 48, 55, 22, 21, 20, 59, 53, 58, 29, 35, 36, 30, 34, 32, 62, 68, 69, 65, 60, 66, 63];
// Visit dates, so the demo's list opens grouped by day. Invented too.
const DEMO_DATES = {
  '2025-03-14': [57, 48, 55], '2025-03-15': [22, 21, 20], '2025-03-16': [59, 53],
  '2025-03-17': [58, 29, 35, 36], '2025-03-18': [30, 34], '2025-03-19': [32],
  '2023-07-08': [62, 68, 69, 65], '2023-07-09': [60, 66, 63],
};

// ══════════════════ LIVE STATE (populated by the demo, an import, or a shared link) ══════════════════
let TRIPS = {};
let places = [];
let ratings = {};
let isDemo = false;
// loadedKey says what is on screen: 'demo', 'map:<id>' (owner or viewer), or null.
const state = { dateOpenId: null, trip: 'all', cat: 'all', query: '', activeId: null, editingId: null, viewer: false, loadedKey: null, showRoute: true, mapId: null, top: false,
  day: 'all', collapsed: new Set() };   // day: 'all' | 'YYYY-MM-DD' | 'none' (undated); collapsed: list sections folded shut

// ══════════════════ SAVED MAPS ══════════════════
// The server (MAPS KV) is the source of truth. localStorage holds this browser's index of maps it
// can edit ({ id, token, title, count, updatedAt }) plus a backup copy of each map, so
// edits that never reached the server (tab closed mid-save, offline) aren't lost.
// `current` is the map being edited in this tab — null in demo and viewer mode.
let current = null;   // { id, token, dirty, saved, inFlight }
const LS_INDEX = 'pinbook.myMaps.v1';
const lsCopyKey = id => 'pinbook.map.' + id;
const MAP_ID_RE = /^[A-Za-z0-9]{4,16}$/;

function lsGet(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } }
function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch { return false; } }
function lsDel(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } }

function myMaps() { return lsGet(LS_INDEX, []).filter(m => m && MAP_ID_RE.test(m.id)); }
function upsertMyMap(entry) {
  const list = myMaps();
  const prev = list.find(m => m.id === entry.id) || {};
  lsSet(LS_INDEX, [{ ...prev, ...entry }, ...list.filter(m => m.id !== entry.id)]);
}
function forgetMyMap(id) { lsSet(LS_INDEX, myMaps().filter(m => m.id !== id)); lsDel(lsCopyKey(id)); }
function tokenFor(id) { return myMaps().find(m => m.id === id)?.token || null; }
function mapSummary(data) {
  const ps = data.places || [];
  return {
    title: Object.values(data.trips || {}).map(t => t.label).join(' · ') || 'Untitled trip',
    count: ps.length,
  };
}
function viewUrl(id) { return `${location.origin}/?m=${id}`; }
function editUrl(id, token) { return `${location.origin}/?m=${id}#k=${token}`; }

// Lightweight usage counters (see functions/api/event.js). Never blocks or throws.
function track(name, mapId) {
  try {
    fetch('/api/event', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, mapId }), keepalive: true }).catch(() => {});
  } catch { /* ignore */ }
}

// ── autosave: every change marks the map dirty and backs it up locally right away; the server
// copy is updated once edits pause for SAVE_DELAY (keeps KV writes — 1,000/day on the free plan — low).
const SAVE_DELAY = 2500;
let saveTimer = null;

function setSaveStatus(s) {
  const el = document.getElementById('saveStatus');
  el.textContent = { saved: '✓ Saved', saving: 'Saving…', offline: '⚠ Offline — will retry', denied: '⚠ Can’t save — no edit access' }[s] || '';
  el.dataset.state = s || '';
}

function markDirty() {
  if (!current || state.viewer || isDemo) return;
  current.dirty++;
  lsSet(lsCopyKey(current.id), { data: buildMapPayload(), localAt: Date.now(), synced: false });
  setSaveStatus('saving');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, SAVE_DELAY);
}

async function flushSave({ keepalive = false } = {}) {
  clearTimeout(saveTimer);
  const target = current;
  if (!target || target.dirty === target.saved) return;
  if (target.inFlight && !keepalive) { saveTimer = setTimeout(flushSave, 1000); return; }

  const version = target.dirty;
  const data = buildMapPayload();          // computed synchronously, before anything can switch maps
  const body = JSON.stringify(data);
  target.inFlight = true;
  try {
    const res = await fetch('/api/maps/' + encodeURIComponent(target.id), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-Edit-Token': target.token },
      body,
      keepalive: keepalive && body.length < 60000,   // browsers cap keepalive bodies at 64KB
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) { const err = new Error(out.error || 'Save failed'); err.status = res.status; throw err; }
    target.saved = Math.max(target.saved, version);
    upsertMyMap({ id: target.id, ...mapSummary(data), updatedAt: out.updatedAt });
    if (target.dirty === version) lsSet(lsCopyKey(target.id), { data, localAt: Date.now(), synced: true });
    if (current === target) setSaveStatus(target.dirty === target.saved ? 'saved' : 'saving');
  } catch (e) {
    if (current === target) {
      setSaveStatus(e.status === 403 ? 'denied' : 'offline');
      if (e.status !== 403) saveTimer = setTimeout(flushSave, 10000);
    }
  } finally {
    target.inFlight = false;
  }
}

window.addEventListener('pagehide', () => flushSave({ keepalive: true }));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSave({ keepalive: true }); });

function escapeHtml(s){ return (s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function slugify(s) {
  const base = (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24);
  return base || ('trip' + Date.now());
}
const TRIP_COLORS = ['#e8520a', '#7c3aed', '#16a34a', '#0ea5e9', '#ec4899', '#f59e0b'];
function colorFor(slug) {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TRIP_COLORS[h % TRIP_COLORS.length];
}

// ══════════════════ MAP ══════════════════
let map, mapInited = false;
const markers = {};

function initMap() {
  map = L.map('map', { zoomControl: true }).setView([12, -82], 4);
  // OpenStreetMap's standard tiles in full colour, lightly warmed by a CSS filter (.osm-tiles in
  // style.css). CARTO's free basemaps (used before) started requiring an API key in
  // late 2026. OSM's tile policy is fine for light traffic; switch to a keyed provider if traffic grows.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
    maxZoom: 19, className: 'osm-tiles',
  }).addTo(map);
  addRouteControl();
  rebuildMarkers();
  // The layout can still be settling right after a map opens (narrow windows, phones), and a fit
  // computed at the wrong size lands somewhere odd. Re-fit on resizes during the first moments.
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      map.invalidateSize();
      if (Date.now() < refitUntil) fitTrip(state.trip, false);
    }).observe(document.getElementById('map'));
  }
}
let refitUntil = 0;

function rebuildMarkers() {
  Object.values(markers).forEach(m => map.removeLayer(m));
  Object.keys(markers).forEach(k => delete markers[k]);
  places.forEach(createMarker);
}

function createMarker(p) {
  const m = L.marker([p.lat, p.lng], { icon: makeIcon(p) })
    .bindPopup('', { maxWidth: 250 })
    .bindTooltip(p.name, { direction: 'top', offset: [0, -26], className: 'pin-tip' });
  m.on('tooltipopen', () => m.setTooltipContent(tooltipHtml(p)));
  m.on('popupopen',   () => m.setPopupContent(popupHtml(p)));
  m.on('click', () => {
    state.activeId = p.id;
    render();
    const el = document.getElementById('card-' + p.id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  // Only fires while the place's edit panel is open (dragging is enabled in render()).
  m.on('dragend', () => {
    const ll = m.getLatLng();
    p.lat = +ll.lat.toFixed(6); p.lng = +ll.lng.toFixed(6);
    markDirty();
  });
  m.addTo(map);
  markers[p.id] = m;
  return m;
}

// Values that come from saved map data end up in HTML/CSS, so never trust them raw.
function safeColor(c) { return /^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '#e8520a'; }

function makeIcon(p) {
  const cat = CATS[p.cat] || CATS.food;
  const r = ratings[p.id];
  const editing = state.editingId === p.id;
  const it = itin.byId[p.id];
  const badge = (it && routeVisible())
    ? `<div class="pin-stop" style="background:${it.color}">${it.stop}</div>` : '';
  return L.divIcon({
    className: editing ? 'pin-editing' : '',
    html: `<div style="position:relative;width:28px;height:28px;">${badge}<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
      background:${cat.color};border:2.5px solid white;
      box-shadow:0 2px 8px rgba(0,0,0,.28)${editing ? ',0 0 0 4px rgba(232,82,10,.45)' : ''};
      display:flex;align-items:center;justify-content:center;cursor:${editing ? 'grab' : 'pointer'};">
      <span style="transform:rotate(45deg);font-size:12px;line-height:1;">${cat.icon}</span></div></div>`,
    iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -30],
  });
}

// Optional visit date, stored as 'YYYY-MM-DD' (trip-local, no timezone).
function fmtDate(d) {
  if (!d) return '';
  const [y, m, dd] = d.split('-').map(Number);
  return new Date(y, m - 1, dd).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

// Header date: "Sat, Mar 14" (plus the year when several trips are listed together).
function fmtDay(d, withYear) {
  const [y, m, dd] = d.split('-').map(Number);
  return new Date(y, m - 1, dd).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}) });
}
const dayNumber = (d) => Math.round((Date.UTC(...d.split('-').map((n, i) => i === 1 ? n - 1 : +n))) / 864e5);

// ══════════════════ DATE SECTIONS ══════════════════
// Places with a visit date are listed (and routed) by date, in sections; within a day, the owner's
// drag order wins. Places without a date come last, under "No date yet". The sort is stable, so
// with no dates at all nothing moves.
function sortPlacesByDate() {
  const key = p => ratings[p.id]?.date || '9999-99-99';
  const sorted = places.map((p, i) => ({ p, i }))
    .sort((a, b) => (key(a.p) < key(b.p) ? -1 : key(a.p) > key(b.p) ? 1 : a.i - b.i))
    .map(x => x.p);
  if (sorted.some((p, i) => p !== places[i])) places = sorted;
}

// The list as HTML, with a collapsible header before each day once any shown place has a date.
function placeListHtml(show, canEdit) {
  if (!show.some(p => ratings[p.id].date)) return show.map(p => cardHtml(p, canEdit, show)).join('');
  const oneTrip = singleTrip();
  const counts = {};
  show.forEach(p => { const d = ratings[p.id].date || ''; counts[d] = (counts[d] || 0) + 1; });
  let html = '', last = null;
  show.forEach(p => {
    const d = ratings[p.id].date || '';
    const shut = state.collapsed.has(d);
    if (d !== last) {
      last = d;
      const n = counts[d];
      const color = d ? dayColor(p.trip, d) : '#bbb';
      const day = d && oneTrip ? dayLabel(p.trip, d) : '';
      const label = d
        ? `${day ? `<span class="dh-day" style="color:${color}">${day}</span>` : ''}<span class="dh-date">${escapeHtml(fmtDay(d, !oneTrip))}</span>`
        : '<span class="dh-date dh-none">No date yet</span>';
      html += `<div class="date-head${shut ? ' shut' : ''}" data-date="${escapeHtml(d)}" role="button" tabindex="0" aria-expanded="${!shut}"
          onclick="toggleDay('${escapeHtml(d)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleDay('${escapeHtml(d)}')}">
        <span class="dh-chev" aria-hidden="true">▾</span><span class="dh-dot" style="background:${color}"></span>${label}<span class="dh-n">${n} place${n === 1 ? '' : 's'}</span></div>`;
    }
    if (!shut) html += cardHtml(p, canEdit, show);
  });
  return html;
}
function singleTrip() {
  const tripKeys = Object.keys(TRIPS);
  return state.trip !== 'all' ? state.trip : (tripKeys.length === 1 ? tripKeys[0] : null);
}
function toggleDay(d) {
  if (state.collapsed.has(d)) state.collapsed.delete(d); else state.collapsed.add(d);
  render();
}

// Day chips under the category chips: show one day (list, pins and route) at a time.
function renderDayFilters() {
  const el = document.getElementById('dayFilters');
  const scope = places.filter(p => state.trip === 'all' || p.trip === state.trip);
  const dated = scope.filter(p => ratings[p.id].date);
  if (!dated.length) { el.hidden = true; el.innerHTML = ''; if (state.day !== 'all') state.day = 'all'; return; }
  const oneTrip = singleTrip();
  const firstOf = {};   // date -> first place on it (for its trip's day color/label)
  dated.forEach(p => { firstOf[ratings[p.id].date] ||= p; });
  const dates = Object.keys(firstOf).sort();
  const undated = scope.length - dated.length;
  if (state.day !== 'all' && !(firstOf[state.day] || (state.day === 'none' && undated))) state.day = 'all';
  const chip = (key, inner, n) =>
    `<button class="filter-chip day-chip ${state.day === key ? 'active' : ''}" data-day="${escapeHtml(key)}">${inner} <span class="chip-count">${n}</span></button>`;
  const html = [chip('all', 'All days', scope.length)];
  dates.forEach(d => {
    const p = firstOf[d], n = dated.filter(x => ratings[x.id].date === d).length;
    const name = oneTrip && dayLabel(p.trip, d) ? `${dayLabel(p.trip, d)} · ${fmtDay(d, false)}` : fmtDay(d, !oneTrip);
    html.push(chip(d, `<span class="dh-dot" style="background:${dayColor(p.trip, d)}"></span>${escapeHtml(name)}`, n));
  });
  if (undated) html.push(chip('none', 'No date', undated));
  el.innerHTML = html.join('');
  el.hidden = false;
}
function fitDay() {
  const pts = visible().map(p => [p.lat, p.lng]);
  if (!pts.length) return;
  if (pts.length === 1) map.setView(pts[0], 14, { animate: true });
  else map.fitBounds(pts, { padding: [60, 60], maxZoom: 15, animate: true });
}

// The date of the section a card sits in: the nearest header above it (or the first one, if the
// card was dragged above every header). undefined when the list has no sections.
function sectionDateOf(card) {
  let el = card.previousElementSibling;
  while (el && !el.classList.contains('date-head')) el = el.previousElementSibling;
  if (!el) { el = card.nextElementSibling; while (el && !el.classList.contains('date-head')) el = el.nextElementSibling; }
  return el ? el.dataset.date : undefined;
}

function tooltipHtml(p) {
  const r = ratings[p.id];
  const stars = (r.rating > 0)
    ? ` <span style="color:#fbbf24;">${'★'.repeat(r.rating)}</span>` : '';
  return `${escapeHtml(p.name)}${stars}`;
}

function popupHtml(p) {
  const r = ratings[p.id];
  const stars = (r.rating > 0)
    ? `<div style="font-size:14px;letter-spacing:1px;margin-top:5px;color:#f59e0b;">${'★'.repeat(r.rating)}<span style="color:#e8e4de;">${'★'.repeat(5 - r.rating)}</span></div>`
    : '';
  const comment = (r.comment && r.comment.trim())
    ? `<div style="font-size:11.5px;color:#555;margin-top:6px;line-height:1.45;border-left:2px solid #e8520a;padding-left:8px;">${escapeHtml(r.comment)}</div>`
    : '';
  const it = itin.byId[p.id];
  const whenBits = [it ? `<b style="color:${it.color}">${it.day ? it.day + ' · ' : ''}Stop ${it.stop}</b> of ${it.of}` : '', r.date ? '📅 ' + escapeHtml(fmtDate(r.date)) : ''].filter(Boolean);
  const when = whenBits.length ? `<div style="font-size:11px;color:#777;margin-top:3px;">${whenBits.join(' · ')}</div>` : '';
  const ph = (r.photos || []).length && state.mapId
    ? `<img class="popup-photo" src="${photoUrl(r.photos[0], true)}" alt="" onclick="openLightbox(event,${p.id},0)">` : '';
  return `<div style="font-family:-apple-system,sans-serif;min-width:150px;max-width:230px;">
    ${ph}<div style="font-weight:700;font-size:13px;margin-bottom:2px;">${escapeHtml(p.name)}</div>
    <div style="font-size:11px;color:#999;">${escapeHtml(CATS[p.cat]?.label || '')} · ${escapeHtml(TRIPS[p.trip]?.label || '')}</div>
    ${when}${stars}${comment}
    ${gmapsLink(p, 'popup-gmaps')}
  </div>`;
}

// animate=false when a map first opens: a long animated jump (e.g. Japan + Colorado) can stall
// in a background tab and leave the map at its starting view.
function fitTrip(trip, animate = true) {
  const pts = places.filter(p => trip === 'all' || p.trip === trip).map(p => [p.lat, p.lng]);
  if (!pts.length) { map.setView([25, 0], 2); return; }
  if (pts.length === 1) { map.setView(pts[0], 13, { animate }); }
  else { map.fitBounds(pts, { padding: [60, 60], maxZoom: trip === 'all' ? 6 : 12, animate }); }
}

// ══════════════════ FILTER / SEARCH ══════════════════
function visible() {
  const q = state.query.trim().toLowerCase();
  return places.filter(p =>
    (state.trip === 'all' || p.trip === state.trip) &&
    (state.cat === 'all' || p.cat === state.cat) &&
    (!state.top || isTopPick(p)) &&
    (state.day === 'all' || dayKey(p) === state.day) &&
    (!q || p.name.toLowerCase().includes(q) || (p.note || '').toLowerCase().includes(q) || (ratings[p.id].comment || '').toLowerCase().includes(q))
  );
}
// "Top picks" = places rated 4★ or more.
function isTopPick(p) { return ratings[p.id]?.rating >= 4; }

// Link that opens the place in Google Maps: by Place ID (added via search), by CID (imported from
// Takeout), or by coordinates as a fallback. Values are checked before going into the URL.
function gmapsUrl(p) {
  if (typeof p.placeId === 'string' && /^[A-Za-z0-9_-]{10,300}$/.test(p.placeId)) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}&query_place_id=${encodeURIComponent(p.placeId)}`;
  }
  if (/^\d{1,25}$/.test(String(p.cid || ''))) return `https://maps.google.com/?cid=${p.cid}`;
  return `https://www.google.com/maps/search/?api=1&query=${Number(p.lat).toFixed(6)},${Number(p.lng).toFixed(6)}`;
}
function gmapsLink(p, cls) {
  return `<a class="${cls}" href="${escapeHtml(gmapsUrl(p))}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Open in Google Maps ↗</a>`;
}

function catCounts() {
  const scope = places.filter(p => state.trip === 'all' || p.trip === state.trip);
  const c = { all: scope.length };
  scope.forEach(p => { c[p.cat] = (c[p.cat] || 0) + 1; });
  return c;
}

// ══════════════════ ITINERARY + ROUTE ══════════════════
// A trip's "stops" are its places in list order — the owner sets that order by
// dragging cards in the sidebar. Stops are numbered per trip and drawn in the trip's color.
// The route is straight lines between consecutive stops (road routing would cost money).
const LONG_JUMP_M = 100000;   // > 100 km between stops reads as a flight/long drive → dashed
let itin = { byId: {}, trips: {} };
let routeLayer = null, routeCtlBtn = null;

// Each day of a trip is its own leg: stops are numbered from 1 per day and drawn in that day's
// color, and the route only joins stops on the same day. Undated places form one leg per trip
// in the trip's color, so a trip with no dates at all still gets a single route.
function computeItinerary() {
  const byId = {}, trips = {};
  Object.keys(TRIPS).forEach(tk => {
    const legs = [];
    places.filter(p => p.trip === tk).forEach(p => {   // places are date-sorted, so days are contiguous
      const d = ratings[p.id]?.date || '';
      const leg = legs.find(l => l.date === d) || (legs.push({ date: d, stops: [] }), legs[legs.length - 1]);
      leg.stops.push(p);
    });
    if (!legs.length) return;
    legs.forEach(l => {
      const color = l.date ? dayColor(tk, l.date) : safeColor(TRIPS[tk].color);
      const day = l.date ? dayLabel(tk, l.date) : '';
      l.color = color;
      l.stops.forEach((p, i) => { byId[p.id] = { stop: i + 1, of: l.stops.length, color, day }; });
    });
    trips[tk] = legs;
  });
  return { byId, trips };
}

// ══════════════════ DAYS ══════════════════
// Day 1 is the trip's start date, or its earliest dated place if that comes first. Colors go by
// the order of the trip's dated days, so neighbouring days always differ.
const DAY_COLORS = ['#E2554F', '#2E9E8F', '#3B5F9E', '#D99A1E', '#8B5CC4', '#D9568F', '#4A9A3A', '#2F86C9'];
let days = {};   // tripKey -> { dates: [sorted unique], day1 }
function computeDays() {
  days = {};
  Object.keys(TRIPS).forEach(tk => {
    const dates = [...new Set(places.filter(p => p.trip === tk && ratings[p.id]?.date).map(p => ratings[p.id].date))].sort();
    const start = TRIPS[tk]?.startDate;
    const day1 = start && /^\d{4}-\d{2}-\d{2}$/.test(start) && (!dates[0] || start <= dates[0]) ? start : dates[0];
    days[tk] = { dates, day1 };
  });
}
function dayColor(tk, date) {
  const i = days[tk]?.dates.indexOf(date);
  return i >= 0 ? DAY_COLORS[i % DAY_COLORS.length] : safeColor(TRIPS[tk]?.color);
}
function dayLabel(tk, date) {
  const d1 = days[tk]?.day1;
  return d1 ? `Day ${dayNumber(date) - dayNumber(d1) + 1}` : '';
}
const dayKey = p => ratings[p.id]?.date || 'none';

// The route only makes sense when every stop is on the map — hide it while filtering.
function routeVisible() {
  return state.showRoute && state.cat === 'all' && !state.top && !state.query.trim();
}
function routeTripsInScope() {
  return Object.keys(itin.trips).filter(tk => state.trip === 'all' || state.trip === tk);
}

function drawRoute() {
  if (!routeLayer) routeLayer = L.layerGroup().addTo(map);
  routeLayer.clearLayers();
  const inScope = routeTripsInScope();
  const legs = inScope.flatMap(tk => itin.trips[tk])
    .filter(l => state.day === 'all' || (l.date || 'none') === state.day);
  const hasRoute = legs.some(l => l.stops.length > 1);

  if (routeCtlBtn) {
    routeCtlBtn.style.display = hasRoute ? '' : 'none';
    const filtering = state.cat !== 'all' || state.top || !!state.query.trim();
    routeCtlBtn.classList.toggle('on', state.showRoute && !filtering);
    routeCtlBtn.disabled = filtering;
    routeCtlBtn.textContent = filtering ? 'Route hidden while filtering' : (state.showRoute ? '↝ Route on' : '↝ Route off');
  }
  if (!hasRoute || !routeVisible()) return;

  legs.forEach(({ stops, color }) => {
    for (let i = 1; i < stops.length; i++) {
      const a = stops[i - 1], b = stops[i];
      const A = L.latLng(a.lat, a.lng), B = L.latLng(b.lat, b.lng);
      const dist = A.distanceTo(B);
      // Long jumps (flights, long drives) are dashed; everything else is a solid line.
      const dash = dist > LONG_JUMP_M ? '10 8' : null;
      L.polyline([A, B], {
        color, weight: 3, opacity: 0.8, dashArray: dash,
        interactive: false, lineCap: 'round',
      }).addTo(routeLayer);
      if (dist < 40) continue;   // same spot — no room for an arrow
      // Direction in projected (screen) space is the same at every zoom level, so compute it once.
      const pa = map.project(A, 10), pb = map.project(B, 10);
      const deg = Math.atan2(pb.y - pa.y, pb.x - pa.x) * 180 / Math.PI;
      const mid = map.unproject(pa.add(pb).divideBy(2), 10);
      L.marker(mid, {
        icon: L.divIcon({ className: 'route-arrow', iconSize: [14, 14], iconAnchor: [7, 7],
          html: `<div class="ra" style="transform:rotate(${deg.toFixed(1)}deg);border-left-color:${color}"></div>` }),
        interactive: false, keyboard: false, zIndexOffset: -1000,
      }).addTo(routeLayer);
    }
  });
}

function addRouteControl() {
  const RouteCtl = L.Control.extend({
    onAdd() {
      const b = L.DomUtil.create('button', 'route-toggle');
      b.type = 'button';
      L.DomEvent.disableClickPropagation(b);
      b.addEventListener('click', () => { state.showRoute = !state.showRoute; render(); });
      routeCtlBtn = b;
      return b;
    },
  });
  new RouteCtl({ position: 'topright' }).addTo(map);
}

// ══════════════════ BOT CHECK (Turnstile) ══════════════════
// Creating a trip, importing, searching places and uploading photos need a short-lived "pass".
// We get one by solving Cloudflare Turnstile once (usually invisible — it only shows a checkbox
// when Cloudflare wants an interaction) and redeeming the token at /api/verify. The pass lasts
// ~2 hours and is kept in localStorage. See functions/_lib/turnstile.js.
const PASS_KEY = 'pinbook.pass.v1';
let passPromise = null;
let turnstileReady = null;
let cancelCheck = null;   // set while a challenge is showing; the overlay's Cancel calls it

function storedPass() {
  const p = lsGet(PASS_KEY, null);
  return p && p.pass && p.expiresAt > Date.now() + 60_000 ? p.pass : null;
}

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileReady) return turnstileReady;
  turnstileReady = new Promise((resolve, reject) => {
    window.onTurnstileLoad = () => resolve(window.turnstile);
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
    s.async = true; s.defer = true;
    s.onerror = () => { turnstileReady = null; reject(new Error("Couldn't load the bot check — check your connection, or allow challenges.cloudflare.com if you use a blocker.")); };
    document.head.appendChild(s);
  });
  return turnstileReady;
}

function getPass() {
  const have = storedPass();
  if (have) return Promise.resolve(have);
  if (passPromise) return passPromise;
  passPromise = (async () => {
    const sitekey = document.querySelector('meta[name="turnstile-sitekey"]')?.content;
    if (!sitekey) throw new Error("The bot check isn't configured.");
    const ts = await loadTurnstile();
    const overlay = document.getElementById('tsOverlay');
    const box = document.getElementById('tsBox');
    box.innerHTML = '';
    const token = await new Promise((resolve, reject) => {
      cancelCheck = () => { overlay.classList.remove('open'); ts.remove(id); reject(new Error('Bot check cancelled.')); };
      const id = ts.render(box, {
        sitekey, action: 'pass', appearance: 'interaction-only',
        'before-interactive-callback': () => overlay.classList.add('open'),
        callback: t => { overlay.classList.remove('open'); ts.remove(id); resolve(t); },
        'error-callback': () => { overlay.classList.remove('open'); ts.remove(id); reject(new Error("Couldn't complete the bot check. Please try again.")); return true; },
        'expired-callback': () => ts.reset(id),
      });
    });
    const res = await fetch('/api/verify', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.pass) throw new Error(out.error || "Couldn't verify you're human. Please try again.");
    lsSet(PASS_KEY, { pass: out.pass, expiresAt: out.expiresAt });
    return out.pass;
  })().finally(() => { passPromise = null; cancelCheck = null; });
  return passPromise;
}

// Start the check early (e.g. when the user focuses search) so the pass is ready when needed.
function warmPass() { if (!storedPass()) getPass().catch(() => {}); }

// fetch() for endpoints that need a pass: attaches it, and on "pass_required" gets a fresh one
// and retries once. Bodies must be re-sendable (strings / FormData).
async function passFetch(url, opts = {}) {
  const send = pass => fetch(url, { ...opts, headers: { ...(opts.headers || {}), 'X-Pinbook-Pass': pass } });
  let res = await send(await getPass());
  if (res.status === 401) {
    const out = await res.clone().json().catch(() => ({}));
    if (out.code === 'pass_required') { lsDel(PASS_KEY); res = await send(await getPass()); }
  }
  return res;
}

// ══════════════════ PHOTOS ══════════════════
// Up to 10 photos per place. Each photo is shrunk here before upload (≤1600px JPEG plus a
// ≤400px thumbnail) — that keeps storage tiny and the re-encode strips EXIF, so GPS/camera data
// never leaves the device. The server returns an id; the place's `photos` list is saved with the map.
const MAX_PHOTOS = 10;
const uploading = {};   // placeId → photos still uploading (shows placeholder tiles)

function photoUrl(photoId, thumb) {
  return `/api/photos/${encodeURIComponent(state.mapId)}/${encodeURIComponent(photoId)}${thumb ? '_t' : ''}.jpg`;
}

async function decodeImage(file) {
  try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch {}
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { URL.revokeObjectURL(url); }
}

function encodeJpeg(src, maxEdge, quality) {
  const w0 = src.width, h0 = src.height;
  const scale = Math.min(1, maxEdge / Math.max(w0, h0));
  const c = document.createElement('canvas');
  c.width = Math.round(w0 * scale); c.height = Math.round(h0 * scale);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);   // transparent PNGs → white, not black
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('encode')), 'image/jpeg', quality));
}

async function shrinkPhoto(file) {
  let img;
  try { img = await decodeImage(file); }
  catch { throw new Error(/heic|heif/i.test(file.type + file.name) ? "This browser can't open HEIC photos — try Safari, or export as JPEG." : "Couldn't read that image."); }
  let full = await encodeJpeg(img, 1600, 0.82);
  if (full.size > 1_400_000) full = await encodeJpeg(img, 1400, 0.7);
  const thumb = await encodeJpeg(img, 400, 0.75);
  if (img.close) img.close();
  return { full, thumb };
}

async function addPhotos(placeId, fileList) {
  if (!current || state.viewer) return;
  const r = ratings[placeId];
  const target = current;
  const room = MAX_PHOTOS - (r.photos || []).length - (uploading[placeId] || 0);
  const files = [...fileList].filter(f => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name));
  if (!files.length) return;
  if (room <= 0) { showToast(`A place can have up to ${MAX_PHOTOS} photos.`); return; }
  if (files.length > room) showToast(`Only adding ${room} — a place can have up to ${MAX_PHOTOS} photos.`);
  const batch = files.slice(0, room);
  uploading[placeId] = (uploading[placeId] || 0) + batch.length;
  render();
  for (const file of batch) {
    try {
      const { full, thumb } = await shrinkPhoto(file);
      const fd = new FormData();
      fd.append('full', full, 'full.jpg');
      fd.append('thumb', thumb, 'thumb.jpg');
      const res = await passFetch('/api/photos?map=' + encodeURIComponent(target.id), {
        method: 'POST', headers: { 'X-Edit-Token': target.token }, body: fd,
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.id) throw new Error(out.error || 'Upload failed — check your connection.');
      if (current !== target || !ratings[placeId]) continue;   // switched maps or deleted the place meanwhile
      ratings[placeId].photos = [...(ratings[placeId].photos || []), out.id];
      markDirty();
    } catch (e) {
      showToast(e.message || 'Upload failed.');
    } finally {
      uploading[placeId] = Math.max(0, (uploading[placeId] || 1) - 1);
      if (current === target) render();
    }
  }
}

function removePhoto(e, placeId, photoId) {
  e.stopPropagation();
  if (!confirm('Remove this photo?')) return;
  const r = ratings[placeId];
  r.photos = (r.photos || []).filter(id => id !== photoId);
  markDirty();
  render();
}

function photoStripHtml(p, canEdit) {
  const r = ratings[p.id];
  const ids = r.photos || [];
  const busy = (canEdit && uploading[p.id]) || 0;
  const canAdd = canEdit && current;
  if (!ids.length && !busy && !canAdd) return '';
  const thumbs = ids.map((id, i) => `
    <div class="ph">
      <img src="${photoUrl(id, true)}" alt="" loading="lazy" onclick="openLightbox(event,${p.id},${i})">
      ${canEdit ? `<button class="ph-x" onclick="removePhoto(event,${p.id},'${id}')" title="Remove photo" aria-label="Remove photo">×</button>` : ''}
    </div>`).join('');
  const pending = Array.from({ length: busy }, () => '<div class="ph ph-loading"><span></span></div>').join('');
  const room = MAX_PHOTOS - ids.length - busy;
  const add = canAdd && room > 0 ? `
    <label class="ph-add${ids.length || busy ? '' : ' wide'}" onclick="event.stopPropagation()" title="Add photos">
      <input type="file" accept="image/*" multiple onchange="addPhotos(${p.id}, this.files); this.value=''">
      📷${ids.length || busy ? '' : ' Add photos'}
    </label>` : '';
  return `<div class="photo-strip" onclick="event.stopPropagation()">${thumbs}${pending}${add}</div>`;
}

// Full-screen viewer: arrows / swipe to move, Esc or backdrop to close.
let lb = null;   // { placeId, i }
function openLightbox(e, placeId, i) {
  if (e) e.stopPropagation();
  lb = { placeId, i };
  document.getElementById('lightbox').classList.add('open');
  showLightbox();
}
function showLightbox() {
  const p = places.find(x => x.id === lb.placeId);
  const ids = ratings[lb.placeId]?.photos || [];
  if (!p || !ids.length) return closeLightbox();
  lb.i = (lb.i + ids.length) % ids.length;
  document.getElementById('lbImg').src = photoUrl(ids[lb.i], false);
  document.getElementById('lbCap').textContent = `${p.name}${ids.length > 1 ? ` · ${lb.i + 1} / ${ids.length}` : ''}`;
  document.querySelectorAll('.lb-nav').forEach(b => { b.style.display = ids.length > 1 ? '' : 'none'; });
}
function stepLightbox(d, e) { if (e) e.stopPropagation(); if (!lb) return; lb.i += d; showLightbox(); }
function closeLightbox() {
  lb = null;
  document.getElementById('lightbox').classList.remove('open');
  document.getElementById('lbImg').removeAttribute('src');
}
document.addEventListener('keydown', e => {
  if (!lb) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowRight') stepLightbox(1);
  else if (e.key === 'ArrowLeft') stepLightbox(-1);
});
(() => {
  let x0 = null;
  const el = document.getElementById('lightbox');
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
  });
})();

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 4000);
}

// ══════════════════ RENDER ══════════════════
function renderTripTabs() {
  const tabs = [{ key: 'all', label: 'All Trips', color: '#1a1a1a', emoji: '' }]
    .concat(Object.keys(TRIPS).map(t => ({ key: t, label: TRIPS[t].label, color: safeColor(TRIPS[t].color), emoji: TRIPS[t].emoji })));
  document.getElementById('tripTabs').innerHTML = tabs.map(t => {
    const active = state.trip === t.key;
    return `<button class="trip-tab ${active ? 'active' : ''}" data-trip="${escapeHtml(t.key)}"
      style="${active ? `background:${t.color}` : ''}">${t.emoji ? escapeHtml(t.emoji) + ' ' : ''}${escapeHtml(t.label)}</button>`;
  }).join('');
}
function renderFilters() {
  const counts = catCounts();
  const cats = Object.keys(CATS).filter(c => counts[c]);
  const chips = [{ key: 'all', label: 'All', icon: '' }]
    .concat(cats.map(c => ({ key: c, label: CATS[c].label, icon: CATS[c].icon })));
  const topN = places.filter(p => (state.trip === 'all' || p.trip === state.trip) && isTopPick(p)).length;
  if (!topN && state.top) state.top = false;
  const html = chips.map(c => {
    const active = state.cat === c.key && !(c.key === 'all' && state.top);
    return `<button class="filter-chip ${active ? 'active' : ''}" data-cat="${c.key}">${c.icon ? c.icon + ' ' : ''}${c.label} <span class="chip-count">${counts[c.key] || 0}</span></button>`;
  });
  if (topN) {
    html.splice(1, 0, `<button class="filter-chip top-chip ${state.top ? 'active' : ''}" data-top="1" title="Places rated 4★ or more">★ Top picks <span class="chip-count">${topN}</span></button>`);
  }
  document.getElementById('filters').innerHTML = html.join('');
}

function render() {
  sortPlacesByDate();
  computeDays();
  itin = computeItinerary();
  const show = visible();
  const showIds = new Set(show.map(p => p.id));
  const canEdit = !state.viewer;

  places.forEach(p => {
    const m = markers[p.id];
    if (!m) return;
    const inView = showIds.has(p.id);
    if (inView && !map.hasLayer(m)) m.addTo(map);
    if (!inView && map.hasLayer(m)) map.removeLayer(m);
    m.setIcon(makeIcon(p));
    // setIcon swaps the DOM element, so re-attach drag handling to the new one.
    if (m.dragging) { m.dragging.disable(); if (canEdit && state.editingId === p.id && inView) m.dragging.enable(); }
    if (m.isPopupOpen && m.isPopupOpen()) m.setPopupContent(popupHtml(p));
  });
  drawRoute();

  if (state.viewer) {
    document.getElementById('stats').textContent = `${show.length} place${show.length === 1 ? "" : "s"} visited`;
  } else {
    const ratedN = show.filter(p => ratings[p.id].rating > 0).length;
    document.getElementById('stats').textContent = `${show.length} place${show.length === 1 ? '' : 's'} · ${ratedN} rated`;
  }

  renderFilters();
  renderDayFilters();

  const list = document.getElementById('placeList');
  if (!places.length) {
    list.innerHTML = canEdit && current
      ? `<div class="empty-state empty-start"><b>No places yet.</b><br/>Search above for the first place you went — a café, a viewpoint, your hotel.</div>`
      : '<div class="empty-state">No places yet.</div>';
  } else if (!show.length) {
    list.innerHTML = '<div class="empty-state">No places match your search.</div>';
  } else {
    list.innerHTML = placeListHtml(show, canEdit);
  }
}

function cardHtml(p, canEdit, show) {
  const r = ratings[p.id];
  const active = state.activeId === p.id;
  const editing = canEdit && state.editingId === p.id;
  const trip = TRIPS[p.trip] || {};
  const stars = (canEdit || r.rating > 0)
    ? `<div class="stars">${[1,2,3,4,5].map(n =>
        `<span class="star ${r.rating >= n ? 'on' : ''}"${canEdit ? ` onclick="setRating(event,${p.id},${n})"` : ''}>★</span>`).join('')}</div>`
    : '';

  let body;
  if (!canEdit) {
    body = (r.comment && r.comment.trim()) ? `<div class="comment-static">${escapeHtml(r.comment)}</div>` : '';
  } else {
    body = `<div class="comment-wrap">
         <textarea class="comment-input" rows="2" placeholder="Add a memory from this place…"
           onclick="event.stopPropagation()" oninput="setComment(${p.id}, this.value)">${escapeHtml(r.comment)}</textarea>
       </div>`;
  }

  const it = itin.byId[p.id];
  const handle = canEdit && show.length > 1
    ? `<button type="button" class="drag-handle" aria-label="Move ${escapeHtml(p.name)} — drag, or use the arrow keys"
        title="Drag to reorder" onclick="event.stopPropagation()"
        onpointerdown="startCardDrag(event,${p.id})" onkeydown="moveCardKey(event,${p.id})">⠿</button>` : '';

  // Optional date: owners get a small "Add date" link until they set one; viewers see it as text.
  let when = '';
  if (canEdit && (r.date || state.dateOpenId === p.id)) {
    const min = trip.startDate ? ` min="${escapeHtml(trip.startDate)}"` : '';
    const max = trip.endDate ? ` max="${escapeHtml(trip.endDate)}"` : '';
    when = `<div class="card-when" onclick="event.stopPropagation()">
        <span class="when-ico" aria-hidden="true">📅</span>
        <input type="date" class="when-date" id="date-${p.id}" aria-label="Date visited (optional)" value="${escapeHtml(r.date || '')}"${min}${max}
          onchange="setDate(${p.id}, this.value)" onblur="closeDateIfEmpty(${p.id})">
        ${r.date ? `<button type="button" class="when-clear" onclick="setDate(${p.id}, '', true)" title="Remove date" aria-label="Remove date">✕</button>` : ''}
      </div>`;
  } else if (canEdit) {
    when = `<button type="button" class="when-add" onclick="openDate(event, ${p.id})">📅 Add date</button>`;
  } else if (r.date) {
    when = `<div class="card-when static">📅 ${escapeHtml(fmtDate(r.date))}</div>`;
  }

  const actions = !canEdit
    ? (stars ? `<div class="card-actions">${stars}</div>` : '')
    : `<div class="card-actions" onclick="event.stopPropagation()">${stars}</div>`;

  const editBtn = canEdit
    ? `<button class="card-more ${editing ? 'on' : ''}" onclick="toggleEdit(event,${p.id})" title="Edit place" aria-label="Edit place">⋯</button>`
    : '';
  const editPanel = editing ? `
    <div class="card-edit" onclick="event.stopPropagation()">
      <label class="edit-field">Category
        <select onchange="setCat(${p.id}, this.value)">
          ${Object.keys(CATS).map(c => `<option value="${c}" ${p.cat === c ? 'selected' : ''}>${CATS[c].icon} ${CATS[c].label}</option>`).join('')}
        </select>
      </label>
      <div class="edit-hint">📍 Pin in the wrong spot? Drag it on the map.</div>
      <div class="edit-row">
        <button class="edit-delete" onclick="deletePlace(${p.id})">Delete place</button>
        <button class="edit-done" onclick="toggleEdit(event,${p.id})">Done</button>
      </div>
    </div>` : '';

  return `
    <div class="place-card ${active ? 'highlighted' : ''} ${editing ? 'editing' : ''}" id="card-${p.id}" onclick="selectCard(${p.id})">
      <div class="card-top">
        ${handle}<span class="cat-icon">${CATS[p.cat]?.icon || '📍'}</span>
        ${it ? `<span class="stop-badge" style="background:${it.color}" title="${it.day ? it.day + ' · ' : ''}Stop ${it.stop} of ${it.of}">${it.stop}</span>` : ''}
        <span class="card-name">${escapeHtml(p.name)}</span>
        <div class="trip-dot" style="background:${safeColor(trip.color)}" title="${escapeHtml(trip.label || '')}"></div>
        ${editBtn}
      </div>
      ${when}
      ${actions}
      ${body}
      ${photoStripHtml(p, canEdit)}
      ${active || !canEdit ? gmapsLink(p, 'card-gmaps') : ''}
      ${editPanel}
    </div>`;
}

function selectCard(id) {
  state.activeId = id;
  const p = places.find(x => x.id === id);
  if (p) { map.setView([p.lat, p.lng], Math.max(map.getZoom(), 14), { animate: true }); markers[id].openPopup(); }
  render();
}
function setRating(e, id, val) {
  if (state.viewer) return;
  e.stopPropagation();
  ratings[id].rating = ratings[id].rating === val ? 0 : val;
  render();
  markDirty();
}
function setComment(id, val) {
  if (state.viewer) return;
  ratings[id].comment = val;   // no re-render (keeps textarea focus); refresh popup if open
  markDirty();
  const m = markers[id];
  if (m && m.isPopupOpen && m.isPopupOpen()) m.setPopupContent(popupHtml(places.find(p => p.id === id)));
}
function setDate(id, val, rerender = false) {
  if (state.viewer || !ratings[id]) return;
  ratings[id].date = /^\d{4}-\d{2}-\d{2}$/.test(val || '') ? val : '';
  markDirty();
  if (rerender) { state.dateOpenId = null; render(); return; }
  const m = markers[id];
  if (m && m.isPopupOpen && m.isPopupOpen()) m.setPopupContent(popupHtml(places.find(p => p.id === id)));
}
function openDate(e, id) {
  e.stopPropagation();
  state.dateOpenId = id;
  render();
  const input = document.getElementById('date-' + id);
  if (input) { input.focus(); try { input.showPicker(); } catch {} }
}
// Re-render on blur so a newly set date gets its ✕, and an untouched empty field collapses back.
function closeDateIfEmpty(id) {
  if (cardDrag) return;
  if (state.dateOpenId === id || ratings[id]?.date) {
    state.dateOpenId = null;
    setTimeout(() => { render(); document.getElementById('card-' + id)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 0);
  }
}
function toggleEdit(e, id) {
  e.stopPropagation();
  state.editingId = state.editingId === id ? null : id;
  state.activeId = id;
  const p = places.find(x => x.id === id);
  if (p && state.editingId) map.setView([p.lat, p.lng], Math.max(map.getZoom(), 15), { animate: true });
  render();
}
function setCat(id, cat) {
  if (state.viewer || !CATS[cat]) return;
  const p = places.find(x => x.id === id);
  if (!p) return;
  p.cat = cat;
  render();
  markDirty();
}
function deletePlace(id) {
  if (state.viewer) return;
  const p = places.find(x => x.id === id);
  const n = (ratings[id]?.photos || []).length;
  if (!p || !confirm(`Delete "${p.name}" from this trip?${n ? ` Its ${n} photo${n === 1 ? '' : 's'} will be deleted too.` : ''}`)) return;
  places = places.filter(x => x.id !== id);
  delete ratings[id];
  if (markers[id]) { map.removeLayer(markers[id]); delete markers[id]; }
  if (state.editingId === id) state.editingId = null;
  if (state.activeId === id) state.activeId = null;
  render();
  markDirty();
}

// ── reorder: drag a card by its ⠿ handle (mouse or touch), or focus the handle and use ↑/↓.
// The list order is the trip's visit order, so it also drives the route. Only the cards on
// screen are reordered: they swap among the slots they already hold in `places`, so places
// hidden by a filter or another trip's tab keep their positions.
function applyOrder(ids) {
  const want = new Set(ids);
  const byId = new Map(places.map(p => [p.id, p]));
  let k = 0;
  const next = places.map(p => (want.has(p.id) ? byId.get(ids[k++]) : p));
  if (next.every((p, i) => p === places[i])) return false;
  places = next;
  render();
  markDirty();
  return true;
}
function shownCardIds() {
  return [...document.querySelectorAll('#placeList .place-card')].map(c => Number(c.id.slice(5)));
}

function moveCardKey(e, id) {
  const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
  if (!dir || state.viewer) return;
  e.preventDefault(); e.stopPropagation();
  const ids = shownCardIds(), i = ids.indexOf(id), j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return;
  const nextDate = ratings[ids[j]].date || '';
  let moved;
  if (document.querySelector('#placeList .date-head') && (ratings[id].date || '') !== nextDate) {
    // Into the neighbouring day: take its date; the date sort puts the card at that day's edge.
    ratings[id].date = nextDate;
    render(); markDirty(); moved = true;
  } else {
    [ids[i], ids[j]] = [ids[j], ids[i]];
    moved = applyOrder(ids);
  }
  if (moved) {
    const h = document.querySelector(`#card-${id} .drag-handle`);
    if (h) { h.focus(); h.scrollIntoView({ block: 'nearest' }); }
  }
}

let cardDrag = null;
function startCardDrag(e, id) {
  if (state.viewer || (e.pointerType === 'mouse' && e.button !== 0)) return;
  if (cardDrag) endCardDrag();
  const card = document.getElementById('card-' + id);
  const list = document.getElementById('placeList');
  if (!card) return;
  e.preventDefault(); e.stopPropagation();
  if (document.activeElement && document.activeElement !== e.currentTarget) document.activeElement.blur();
  // On phones the whole sidebar scrolls, on desktop the list does — autoscroll whichever it is.
  let scroller = list;
  while (scroller && scroller !== document.body && scroller.scrollHeight <= scroller.clientHeight) scroller = scroller.parentElement;
  const rect = card.getBoundingClientRect();
  cardDrag = { id, card, list, scroller, pointerId: e.pointerId, ty: 0, y: e.clientY,
               grab: e.clientY - rect.top, h: rect.height, raf: 0 };
  card.classList.add('dragging');
  list.classList.add('reordering');
  document.body.classList.add('card-dragging');
  // Listen on the window, not the handle: the card's DOM position changes mid-drag, and a
  // pointer capture on the handle would be lost the first time it did.
  window.addEventListener('pointermove', onCardDragMove, { passive: false });
  window.addEventListener('pointerup', endCardDrag);
  window.addEventListener('pointercancel', endCardDrag);
  window.addEventListener('blur', endCardDrag);
  cardDrag.raf = requestAnimationFrame(cardDragFrame);
}
// Where an element sits in client coordinates ignoring any transform on it (offsetTop is
// layout-only, so in-flight slide animations don't confuse the swap test).
function naturalTop(el, d) {
  return d.card.getBoundingClientRect().top - d.ty + (el.offsetTop - d.card.offsetTop);
}
// Slide a card from where it was to where it now is (FLIP).
function slideFrom(el, oldTop) {
  const dy = oldTop - el.getBoundingClientRect().top;
  if (!dy) return;
  el.style.transition = 'none';
  el.style.transform = `translateY(${dy}px)`;
  el.getBoundingClientRect();
  el.style.transition = 'transform .16s ease';
  el.style.transform = '';
}
function positionCardDrag() {
  const d = cardDrag;
  const center = d.y - d.grab + d.h / 2;
  // Swap with a neighbour once the dragged card's centre passes the neighbour's middle. The
  // neighbour is what moves in the DOM, so the dragged card (and the pointer on it) stays put.
  for (let guard = 0; guard < 200; guard++) {
    const prev = d.card.previousElementSibling, next = d.card.nextElementSibling;
    if ((prev?.classList.contains('place-card') || prev?.classList.contains('date-head')) && center < naturalTop(prev, d) + prev.offsetHeight / 2) {
      const old = prev.getBoundingClientRect().top;
      d.list.insertBefore(prev, d.card.nextElementSibling);
      slideFrom(prev, old);
      continue;
    }
    if ((next?.classList.contains('place-card') || next?.classList.contains('date-head')) && center > naturalTop(next, d) + next.offsetHeight / 2) {
      const old = next.getBoundingClientRect().top;
      d.list.insertBefore(next, d.card);
      slideFrom(next, old);
      continue;
    }
    break;
  }
  // Keep the card under the pointer: where it would sit untransformed, versus where the pointer is.
  const natural = d.card.getBoundingClientRect().top - d.ty;
  d.ty = d.y - d.grab - natural;
  d.card.style.transform = `translateY(${d.ty}px)`;
}
function onCardDragMove(e) {
  if (!cardDrag || e.pointerId !== cardDrag.pointerId) return;
  e.preventDefault();
  cardDrag.y = e.clientY;
}
// One update per frame: follow the pointer, swap neighbours, autoscroll near the edges.
function cardDragFrame() {
  const d = cardDrag; if (!d) return;
  if (d.scroller) {
    const r = d.scroller.getBoundingClientRect(), edge = 56;
    const v = d.y < r.top + edge ? -(r.top + edge - d.y) / 3
            : d.y > r.bottom - edge ? (d.y - (r.bottom - edge)) / 3 : 0;
    if (v) d.scroller.scrollTop += Math.max(-18, Math.min(18, v));
  }
  positionCardDrag();
  d.raf = requestAnimationFrame(cardDragFrame);
}
function endCardDrag(e) {
  const d = cardDrag; if (!d) return;
  if (e && e.pointerId !== undefined && e.pointerId !== d.pointerId) return;
  cardDrag = null;
  cancelAnimationFrame(d.raf);
  window.removeEventListener('pointermove', onCardDragMove);
  window.removeEventListener('pointerup', endCardDrag);
  window.removeEventListener('pointercancel', endCardDrag);
  window.removeEventListener('blur', endCardDrag);
  d.list.classList.remove('reordering');
  document.body.classList.remove('card-dragging');
  // Settle the card into its slot, then save the new order.
  const card = d.card;
  card.style.transition = 'transform .14s ease';
  card.style.transform = '';
  setTimeout(() => {
    card.classList.remove('dragging');
    card.style.transition = '';
    // Dropped under another day's header: the place takes that day's date.
    const sec = sectionDateOf(card);
    const redated = sec !== undefined && ratings[d.id] && sec !== (ratings[d.id].date || '');
    if (redated) ratings[d.id].date = sec;
    const ids = shownCardIds();
    if (applyOrder(ids)) return;
    if (redated) { render(); markDirty(); return; }
    document.querySelectorAll('#placeList .place-card').forEach(c => { c.style.transition = ''; c.style.transform = ''; });
  }, 140);
}

// ══════════════════ LISTENERS (delegated) ══════════════════
document.getElementById('tripTabs').addEventListener('click', e => {
  const b = e.target.closest('.trip-tab'); if (!b) return;
  state.trip = b.dataset.trip; state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.activeId = null;
  renderTripTabs(); fitTrip(state.trip); render();
});
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('.filter-chip'); if (!b) return;
  if (b.dataset.top) state.top = !state.top;          // combines with a category
  else { state.cat = b.dataset.cat; if (b.dataset.cat === 'all') state.top = false; }
  state.activeId = null; render();
});
document.getElementById('dayFilters').addEventListener('click', e => {
  const b = e.target.closest('.day-chip'); if (!b) return;
  state.day = b.dataset.day; state.activeId = null;
  if (state.day !== 'all') state.collapsed.delete(state.day === 'none' ? '' : state.day);
  render();
  if (state.day === 'all') fitTrip(state.trip); else fitDay();
});
document.getElementById('searchInput').addEventListener('input', e => {
  state.query = e.target.value; state.activeId = null; render();
});

// ══════════════════ SHOW APP / DEMO / NAVIGATION ══════════════════
function showApp() {
  document.getElementById('landing').classList.add('hide');
  document.getElementById('review').classList.remove('show');
  document.getElementById('statusScreen').classList.remove('show');
  document.getElementById('app').classList.add('show');
  document.body.classList.add('in-app');
  document.body.classList.toggle('viewer-mode', state.viewer);
  document.getElementById('shareBtn').style.display = state.viewer ? 'none' : '';
  document.getElementById('viewerBadge').innerHTML = state.viewer
    ? `<div class="viewer-badge">👀 Shared map · <a href="/">Make your own</a></div>`
    : (isDemo ? `<a class="demo-cta" href="#get-started" onclick="goToUpload();return false;">✦ Map my own trip</a>` : '');
  if (state.viewer || isDemo) setSaveStatus('');
  // Adding places (search costs API calls) and editing the trip are for saved maps the owner opened.
  document.body.classList.toggle('can-add', !!current && !state.viewer && !isDemo);
  closeAddResults();

  if (!mapInited) { initMap(); mapInited = true; } else { rebuildMarkers(); }
  renderTripTabs();
  refitUntil = Date.now() + 1500;
  setTimeout(() => { map.invalidateSize(); fitTrip(state.trip, false); render(); }, 60);
}

function showLandingUI(scrollToUpload) {
  flushSave();
  document.getElementById('app').classList.remove('show');
  document.getElementById('review').classList.remove('show');
  document.getElementById('statusScreen').classList.remove('show');
  document.getElementById('landing').classList.remove('hide');
  document.body.classList.remove('in-app');
  document.body.classList.remove('viewer-mode');
  renderMyTrips();
  if (scrollToUpload) document.getElementById('get-started').scrollIntoView({ behavior: 'smooth' });
}

function goHome() {
  showLandingUI(false);
  history.pushState({ inApp: false }, '', '/');
}
function goToUpload() {
  warmPass();
  showLandingUI(true);
  history.pushState({ inApp: false }, '', '/');
}

// Every in-app view gets a real history entry so the browser Back button returns to the landing
// page, and Forward/Back between views re-opens the right one.
window.addEventListener('popstate', (e) => {
  const s = e.state;
  if (!s || !s.inApp) { showLandingUI(false); return; }
  const key = s.demo ? 'demo' : (s.mapId ? 'map:' + s.mapId : null);
  if (!key || key === state.loadedKey) showApp();
  else if (s.demo) enterDemo({ push: false });
  else openMap(s.mapId, { asViewer: !!s.asViewer, history: 'none' });
});

function enterDemo({ push = true } = {}) {
  flushSave();
  current = null;
  TRIPS = JSON.parse(JSON.stringify(TRIPS_DEMO));
  places = DEMO_ORDER.map(id => ({ ...PLACES_DEMO.find(p => p.id === id) }));
  ratings = {};
  places.forEach(p => {
    const date = Object.keys(DEMO_DATES).find(d => DEMO_DATES[d].includes(p.id)) || '';
    ratings[p.id] = { rating: 0, comment: p.note || '', ...DEMO_RATINGS[p.id], date, photos: [] };
  });
  isDemo = true;
  state.mapId = null;
  state.viewer = false; state.trip = 'all'; state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.query = ''; state.activeId = null; state.editingId = null;
  state.loadedKey = 'demo';
  document.getElementById('searchInput').value = '';
  showApp();
  if (push) { history.pushState({ inApp: true, demo: true }, '', '/#demo'); track('demo_opened'); }
}

// ══════════════════ OPEN A SAVED MAP (owner or viewer) ══════════════════
// history: 'push' (navigating from inside the site), 'replace' (arrived via the URL), 'none' (popstate).
async function openMap(id, { asViewer = false, history: hist = 'replace' } = {}) {
  flushSave();
  const token = asViewer ? null : tokenFor(id);
  document.getElementById('landing').classList.add('hide');
  document.getElementById('app').classList.remove('show');
  document.body.classList.remove('in-app');
  showStatus('Loading map…', '');

  let data = null, fetchErr = null;
  try {
    const res = await fetch('/api/maps/' + encodeURIComponent(id), { headers: token ? { 'X-Edit-Token': token } : {} });
    const out = await res.json().catch(() => ({}));
    if (res.ok) data = out; else fetchErr = res.status === 404 ? 'notfound' : 'error';
  } catch { fetchErr = 'network'; }

  // A token the server rejects is useless — drop it so this browser stops treating the map as its own.
  if (token && data && !data.canEdit) forgetMyMap(id);

  // This browser has edits the server never got (tab closed mid-save, or offline): prefer them.
  let pendingPush = false;
  const local = token ? lsGet(lsCopyKey(id), null) : null;
  if (local && !local.synced && local.data && ((data && data.canEdit) || fetchErr === 'network')) {
    data = { ...local.data, canEdit: true };
    pendingPush = true;
  }

  if (!data) {
    if (fetchErr === 'notfound') showStatus("This map link doesn't exist or was removed.", '', true);
    else showStatus("Couldn't load this map.", 'Check your connection and refresh to try again.', true);
    return;
  }

  if (data.canEdit) {
    loadOwnerData(id, token, data);
  } else {
    if (!(data.places || []).length) {
      showStatus('This map has no places yet.', 'The person who made it hasn’t added anything yet.', true);
      return;
    }
    if (asViewer) track('viewer_preview_opened', id);
    loadViewerData(data, id);
  }

  const url = '/?m=' + id + (asViewer ? '&view=1' : '');
  const hs = { inApp: true, mapId: id, asViewer };
  if (hist === 'push') history.pushState(hs, '', url);
  else if (hist === 'replace') history.replaceState(hs, '', url);

  if (pendingPush) markDirty(); else if (data.canEdit) setSaveStatus('saved');
}

function splitPlaces(rawPlaces) {
  const ps = [], rs = {};
  // Maps saved before Dec 10 2026 (every place carried a `time` field then) were listed by visit
  // date + time. Keep that as the list order once; the next save drops `time`, so from then on
  // the owner's own drag order wins and the optional date is only a label.
  const whenKey = p => (p.date || '9999-12-31') + 'T' + (p.time || '99:99');
  const ordered = rawPlaces.some(p => p && 'time' in p)
    ? rawPlaces.map((p, i) => ({ p, i })).sort((a, b) => whenKey(a.p).localeCompare(whenKey(b.p)) || a.i - b.i).map(x => x.p)
    : rawPlaces;
  // `visited` is from before every place counted as visited (Dec 2026): dropped on load.
  ordered.forEach(({ visited, rating, comment, date, time, photos, ...p }) => {
    p.id = Number(p.id);   // ids end up in inline handlers — never let a string through
    if (!Number.isFinite(p.id)) return;
    ps.push(p);
    rs[p.id] = { rating: rating || 0, comment: comment || '',
      date: typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
      photos: Array.isArray(photos) ? photos.filter(x => typeof x === 'string' && /^[A-Za-z0-9_-]{16}$/.test(x)) : [] };
  });
  return { ps, rs };
}

function loadOwnerData(id, token, data) {
  const { ps, rs } = splitPlaces(data.places || []);
  TRIPS = data.trips || {};
  places = ps; ratings = rs;
  current = { id, token, dirty: 0, saved: 0, inFlight: false };
  state.mapId = id;
  upsertMyMap({ id, token, ...mapSummary(data), updatedAt: data.updatedAt });
  const tripKeys = Object.keys(TRIPS);
  isDemo = false;
  state.viewer = false; state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.query = ''; state.activeId = null; state.editingId = null;
  state.trip = tripKeys.length === 1 ? tripKeys[0] : 'all';
  state.loadedKey = 'map:' + id;
  document.getElementById('searchInput').value = '';
  showApp();
}

function loadViewerData(data, id) {
  const { ps, rs } = splitPlaces(data.places || []);
  TRIPS = data.trips || {};
  places = ps; ratings = rs;
  current = null;
  state.mapId = id;
  const tripKeys = Object.keys(TRIPS);
  isDemo = false;
  state.viewer = true; state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.query = ''; state.activeId = null; state.editingId = null;
  state.trip = tripKeys.length === 1 ? tripKeys[0] : 'all';
  state.loadedKey = 'map:' + id;
  document.getElementById('searchInput').value = '';
  showApp();
}

// ══════════════════ ADD A PLACE (search) ══════════════════
// Cost controls on this side: wait for 3+ characters and a 300ms typing pause, cancel stale
// requests, reuse results for queries already typed, and group everything typed before a pick
// into one Google "session" (one session token, ended by the details call).
const addInput = document.getElementById('addInput');
const addResultsEl = document.getElementById('addResults');
let addSession = null, addTimer = null, addAbort = null, addItems = [], addIndex = -1;
const addCache = new Map();   // `${session-agnostic query}` -> suggestions (for this page load)

function newSessionToken() {
  return (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''));
}

function searchBias() {
  const pts = places.filter(p => state.trip === 'all' || p.trip === state.trip);
  if (pts.length) {
    return { lat: pts.reduce((s, p) => s + p.lat, 0) / pts.length, lng: pts.reduce((s, p) => s + p.lng, 0) / pts.length };
  }
  if (map && map.getZoom() >= 8) { const c = map.getCenter(); return { lat: c.lat, lng: c.lng }; }
  return undefined;
}

function closeAddResults() {
  addItems = []; addIndex = -1;
  addResultsEl.innerHTML = ''; addResultsEl.classList.remove('show');
}

function showAddMessage(text, isErr) {
  addItems = []; addIndex = -1;
  addResultsEl.innerHTML = `<div class="add-msg ${isErr ? 'err' : ''}">${escapeHtml(text)}</div>`;
  addResultsEl.classList.add('show');
}

function showAddResults(items) {
  addItems = items; addIndex = items.length ? 0 : -1;
  if (!items.length) { showAddMessage('No matches — try adding the city, e.g. "Café Matuca Bogotá".'); return; }
  addResultsEl.innerHTML = items.map((s, i) => `
    <button type="button" class="add-result ${i === addIndex ? 'on' : ''}" data-i="${i}">
      <span class="ar-main">${escapeHtml(s.main)}</span>
      <span class="ar-sec">${escapeHtml(s.secondary)}</span>
    </button>`).join('') + '<div class="add-attrib">Search by Google</div>';
  addResultsEl.classList.add('show');
}

function highlightAdd(i) {
  if (!addItems.length) return;
  addIndex = (i + addItems.length) % addItems.length;
  addResultsEl.querySelectorAll('.add-result').forEach((b, j) => b.classList.toggle('on', j === addIndex));
}

addInput.addEventListener('input', () => {
  clearTimeout(addTimer);
  const q = addInput.value.trim();
  if (q.length < 3) { if (addAbort) addAbort.abort(); closeAddResults(); return; }
  const cacheKey = q.toLowerCase() + '|' + state.trip;
  if (addCache.has(cacheKey)) { showAddResults(addCache.get(cacheKey)); return; }
  addTimer = setTimeout(() => runAutocomplete(q, cacheKey), 300);
});

addInput.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); highlightAdd(addIndex + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); highlightAdd(addIndex - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); if (addItems[addIndex]) pickSuggestion(addItems[addIndex]); }
  else if (e.key === 'Escape') { closeAddResults(); addInput.blur(); }
});

addResultsEl.addEventListener('mousedown', e => e.preventDefault());   // keep input focus while clicking
addResultsEl.addEventListener('click', e => {
  const b = e.target.closest('.add-result');
  if (b && addItems[+b.dataset.i]) pickSuggestion(addItems[+b.dataset.i]);
});
addInput.addEventListener('blur', () => setTimeout(closeAddResults, 150));
addInput.addEventListener('focus', () => { warmPass(); if (addInput.value.trim().length >= 3) addInput.dispatchEvent(new Event('input')); });

async function runAutocomplete(q, cacheKey) {
  if (!addSession) addSession = newSessionToken();
  if (addAbort) addAbort.abort();
  addAbort = new AbortController();
  try {
    const res = await passFetch('/api/places/autocomplete', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input: q, sessionToken: addSession, bias: searchBias() }),
      signal: addAbort.signal,
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || 'Search is unavailable right now.');
    addCache.set(cacheKey, out.suggestions || []);
    if (addInput.value.trim() === q && document.activeElement === addInput) showAddResults(out.suggestions || []);
  } catch (e) {
    if (e.name === 'AbortError') return;
    showAddMessage(e.message === 'Failed to fetch' ? 'You seem to be offline.' : e.message, true);
  }
}

let pickingId = null;   // guards against a double-click adding the same place twice
async function pickSuggestion(s) {
  if (pickingId === s.placeId) return;
  const existing = places.find(p => p.placeId === s.placeId && (state.trip === 'all' || p.trip === state.trip));
  if (existing) {
    addInput.value = ''; closeAddResults();
    selectCard(existing.id);
    document.getElementById('card-' + existing.id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }
  const session = addSession || newSessionToken();
  addSession = null;   // a details call ends the session; the next search starts a new one
  showAddMessage(`Adding ${s.main}…`);
  try {
    const qs = new URLSearchParams({ id: s.placeId, session, name: s.main });
    pickingId = s.placeId;
    const res = await passFetch('/api/places/details?' + qs).finally(() => { pickingId = null; });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d.error || "Couldn't add that place.");
    addInput.value = '';
    closeAddResults();
    addPlace({ ...d, name: s.main });
  } catch (e) {
    showAddMessage(e.message === 'Failed to fetch' ? 'You seem to be offline.' : e.message, true);
  }
}

function nextPlaceId() { return places.reduce((m, p) => Math.max(m, p.id), 0) + 1; }

function addPlace(d) {
  const trip = (state.trip !== 'all' && TRIPS[state.trip]) ? state.trip : Object.keys(TRIPS)[0];
  const id = nextPlaceId();
  const p = { id, trip, name: d.name, cat: CATS[d.cat] ? d.cat : 'activity', lat: d.lat, lng: d.lng,
              city: d.city || null, placeId: d.placeId, address: d.address || '', note: '' };
  places.push(p);
  ratings[id] = { rating: 0, comment: '', date: '', photos: [] };
  createMarker(p);
  state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.query = ''; document.getElementById('searchInput').value = '';
  state.activeId = id; state.editingId = null;
  map.setView([p.lat, p.lng], Math.max(map.getZoom(), 14), { animate: true });
  render();
  markDirty();
  const card = document.getElementById('card-' + id);
  if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); card.classList.add('just-added'); }
}

// ══════════════════ LANDING: ROUTE ══════════════════
// The hero map's route ends at its last pin (880,592 in the drawing), heading down-left.
// From there one smooth dotted line sweeps across the sea into the left margin and runs
// down the page through each section's pin, meandering a little between them.
const HERO_ROUTE_END = [880, 592], HERO_ROUTE_DIR = [-0.509, 0.861]; // keep in sync with the route path in index.html

function smoothPath(pts, startDir) {
  // a curve through every point: each point's tangent follows its neighbours,
  // and handles are a third of the segment, so it never loops
  const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const tan = pts.map((p, i) => {
    if (i === 0 && startDir) return startDir;
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    return unit(b[0] - a[0], b[1] - a[1]);
  });
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], h = Math.hypot(bx - ax, by - ay) / 3;
    d += ` C${(ax + tan[i][0] * h).toFixed(1)} ${(ay + tan[i][1] * h).toFixed(1)} ${(bx - tan[i + 1][0] * h).toFixed(1)} ${(by - tan[i + 1][1] * h).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
  }
  return d;
}

function drawHeroRoute() {
  const landing = document.getElementById('landing');
  const path = document.getElementById('lpTrail');
  if (!path || landing.classList.contains('hide') || getComputedStyle(path.ownerSVGElement).display === 'none') return;
  const m = landing.querySelector('.lp-map').getScreenCTM();
  if (!m) return;
  const L = landing.getBoundingClientRect();
  const heroBottom = landing.querySelector('.lp-hero').getBoundingClientRect().bottom - L.top;
  const routeX = Math.max(26, L.width / 2 - 612);              // same as --route-x
  const edge = Math.max(64, L.width / 2 - 576);                // same as --edge (content starts here)
  const swayL = Math.min(46, routeX - 12), swayR = Math.min(14, edge - routeX - 22);
  // each section pin's tip (pin symbol: 32x44, tip at y = 42)
  const tips = [...landing.querySelectorAll('.lp-stop')].map(el => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2 - L.left, r.top + r.height * 42 / 44 - L.top];
  });
  if (!tips.length) return;
  const start = [HERO_ROUTE_END[0] * m.a + m.e - L.left, HERO_ROUTE_END[1] * m.d + m.f - L.top];
  // sweep across the bottom of the hero, then meander down the margin between pins
  const pts = [start, [(start[0] + routeX) / 2, heroBottom - 24]];
  const sway = [1, .55, .85, .7];
  let k = 0;
  tips.forEach((t, i) => {
    if (i > 0) {
      const [px, py] = tips[i - 1], n = Math.max(1, Math.round((t[1] - py) / 650));
      for (let j = 1; j <= n; j++) {
        const left = k % 2 === 0, f = sway[k % sway.length]; k++;
        pts.push([routeX + (left ? -swayL : swayR) * f, py + (t[1] - py) * j / (n + 1)]);
      }
    }
    pts.push(t);
  });
  path.setAttribute('d', smoothPath(pts, HERO_ROUTE_DIR));
}
if (window.ResizeObserver) new ResizeObserver(drawHeroRoute).observe(document.getElementById('landing'));
if (document.fonts) document.fonts.ready.then(drawHeroRoute);
drawHeroRoute();

// ══════════════════ LANDING: TABLE OF CONTENTS ══════════════════
// The section bar appears once the hero (with its route-stop links) is out of view,
// and marks whichever section is in the middle of the screen.
(function landingToc() {
  const toc = document.getElementById('lpToc');
  const hero = document.querySelector('.lp-hero');
  if (!toc || !hero || !window.IntersectionObserver) return;
  new IntersectionObserver(([e]) => toc.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0))
    .observe(hero);
  const links = [...toc.querySelectorAll('.lp-toc-links a')];
  const strip = toc.querySelector('.lp-toc-links');
  const mark = id => links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    a.toggleAttribute('aria-current', on);
    // on a phone the links scroll sideways: keep the current one in view
    if (on) strip.scrollTo({ left: a.offsetLeft - strip.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2 });
  });
  const seen = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) mark(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['uses', 'how', 'get-started', 'myTrips', 'start'].forEach(id => { const el = document.getElementById(id); if (el) seen.observe(el); });
})();

// ══════════════════ NEW TRIP / EDIT TRIP ══════════════════
let tripModalMode = 'create';

function openNewTrip() {
  warmPass();
  tripModalMode = 'create';
  document.getElementById('tripModalTitle').textContent = 'Start a trip';
  document.getElementById('tripModalSub').textContent = 'Name it now — add places, dates and notes as you go. You can change all of this later.';
  document.getElementById('tmName').value = '';
  document.getElementById('tmStart').value = '';
  document.getElementById('tmEnd').value = '';
  document.getElementById('tmSubmit').textContent = 'Create trip';
  document.getElementById('tmImport').hidden = false;
  openTripModal();
}

function openEditTrip() {
  if (!current) return;
  const key = (state.trip !== 'all' && TRIPS[state.trip]) ? state.trip : Object.keys(TRIPS)[0];
  const t = TRIPS[key];
  if (!t) return;
  tripModalMode = 'edit:' + key;
  document.getElementById('tripModalTitle').textContent = 'Edit trip';
  document.getElementById('tripModalSub').textContent = 'Dates are optional — they limit which days you can pick for each place.';
  document.getElementById('tmName').value = t.label || '';
  document.getElementById('tmStart').value = t.startDate || '';
  document.getElementById('tmEnd').value = t.endDate || '';
  document.getElementById('tmSubmit').textContent = 'Save';
  document.getElementById('tmImport').hidden = true;
  openTripModal();
}

function openTripModal() {
  const st = document.getElementById('tmStatus');
  st.textContent = ''; st.classList.remove('err');
  document.getElementById('tmSubmit').disabled = false;
  document.getElementById('tripModal').classList.add('show');
  setTimeout(() => document.getElementById('tmName').focus(), 30);
}

function closeTripModal(e) {
  if (!e || e.target === document.getElementById('tripModal'))
    document.getElementById('tripModal').classList.remove('show');
}

document.getElementById('tmStart').addEventListener('change', e => {
  const end = document.getElementById('tmEnd');
  end.min = e.target.value || '';
  if (e.target.value && (!end.value || end.value < e.target.value)) end.value = e.target.value;
});

async function submitTripModal(e) {
  e.preventDefault();
  const label = document.getElementById('tmName').value.trim();
  const startDate = document.getElementById('tmStart').value;
  const endDate = document.getElementById('tmEnd').value;
  const st = document.getElementById('tmStatus');
  st.classList.add('err');
  if (!label) { st.textContent = 'Give your trip a name.'; return false; }
  if (startDate && endDate && endDate < startDate) { st.textContent = 'The end date is before the start date.'; return false; }
  st.textContent = ''; st.classList.remove('err');

  if (tripModalMode.startsWith('edit:')) {
    const key = tripModalMode.slice(5);
    TRIPS[key] = { ...TRIPS[key], label, startDate: startDate || undefined, endDate: endDate || undefined };
    renderTripTabs(); render(); markDirty();
    closeTripModal();
    return false;
  }

  const key = slugify(label);
  const trips = { [key]: { label, color: colorFor(key), emoji: '📍', startDate: startDate || undefined, endDate: endDate || undefined } };
  const btn = document.getElementById('tmSubmit');
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>Creating…';
  try {
    const res = await passFetch('/api/maps', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ trips, places: [] }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || 'Could not create your trip.');
    const data = { trips, places: [], updatedAt: out.updatedAt };
    flushSave();
    loadOwnerData(out.id, out.editToken, data);
    lsSet(lsCopyKey(out.id), { data: { trips, places: [] }, localAt: Date.now(), synced: true });
    history.pushState({ inApp: true, mapId: out.id }, '', '/?m=' + out.id);
    setSaveStatus('saved');
    closeTripModal();
    track('trip_started', out.id);
    setTimeout(() => addInput.focus(), 120);
  } catch (err) {
    st.textContent = err.message === 'Failed to fetch' ? 'You seem to be offline.' : err.message;
    st.classList.add('err');
  } finally {
    btn.disabled = false; btn.textContent = 'Create trip';
  }
  return false;
}

// ══════════════════ MY TRIPS (landing page list of maps this browser can edit) ══════════════════
function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (!isFinite(s)) return '';
  if (s < 60) return 'just now';
  const units = [[60, 'minute'], [3600, 'hour'], [86400, 'day'], [2592000, 'month'], [31536000, 'year']];
  let i = 0; while (i < units.length - 1 && s >= units[i + 1][0]) i++;
  const n = Math.floor(s / units[i][0]);
  return `${n} ${units[i][1]}${n === 1 ? '' : 's'} ago`;
}

function renderMyTrips() {
  const list = myMaps();
  // The fourth pin on the hero map always leads here; with no trips yet the section
  // says so and points to starting one or to the shared sample trip.
  document.getElementById('myTripsFull').hidden = !list.length;
  document.getElementById('myTripsEmpty').hidden = !!list.length;
  document.getElementById('navMyTripsLabel').textContent = list.length ? `Your trips (${list.length})` : 'Your trips';
  document.getElementById('myTripsGrid').innerHTML = list.map(m => `
    <div class="mt-card">
      <button class="mt-open" data-id="${escapeHtml(m.id)}">
        <span class="mt-title">${escapeHtml(m.title || 'Untitled trip')}</span>
        <span class="mt-meta">${m.count != null ? `${m.count} place${m.count === 1 ? '' : 's'}` : 'Not opened yet'}${m.updatedAt ? ' · edited ' + timeAgo(m.updatedAt) : ''}</span>
      </button>
      <button class="mt-forget" data-id="${escapeHtml(m.id)}" title="Remove from this browser" aria-label="Remove from this browser">✕</button>
    </div>`).join('') + `<button class="mt-new" onclick="openNewTrip()">＋ New trip</button>`;
}

document.getElementById('myTripsGrid').addEventListener('click', e => {
  const open = e.target.closest('.mt-open');
  if (open) { openMap(open.dataset.id, { history: 'push' }); return; }
  const forget = e.target.closest('.mt-forget');
  if (forget) {
    const m = myMaps().find(x => x.id === forget.dataset.id);
    if (!m) return;
    const ok = confirm(`Remove "${m.title || 'this trip'}" from this browser?\n\nThe map stays online and its share link keeps working, but you'll need your private edit link to edit it again.`);
    if (ok) { forgetMyMap(m.id); renderMyTrips(); }
  }
});

// ══════════════════ SHARE ══════════════════
function buildMapPayload(trips = TRIPS, ps = places, rs = ratings) {
  return {
    trips: { ...trips },   // all trips, even empty ones — a new trip starts with no places
    places: ps.map(p => ({ ...p, ...rs[p.id] })),
  };
}

function snapshotHtml() {
  const trips = [...new Set(places.map(p => p.trip))].map(t => TRIPS[t]?.label).join(', ') || 'None yet';
  const bycat = {};
  places.filter(p => ratings[p.id].rating > 0).forEach(p => {
    if (!bycat[p.cat]) bycat[p.cat] = { sum: 0, n: 0 };
    bycat[p.cat].sum += ratings[p.id].rating; bycat[p.cat].n++;
  });
  const best = Object.entries(bycat).sort((a, b) => (b[1].sum / b[1].n) - (a[1].sum / a[1].n))[0];
  const fav = best ? `${CATS[best[0]]?.icon} ${CATS[best[0]]?.label}` : '—';
  const notes = places.filter(p => ratings[p.id].comment && ratings[p.id].comment.trim()).length;
  return `
    <b>What friends will see</b>
    📍 ${places.length} place${places.length === 1 ? '' : 's'}<br/>
    🗺️ Trips: ${escapeHtml(trips)}<br/>
    ❤️ Top category: ${fav}<br/>
    📝 Notes kept: ${notes}`;
}

function openShare() {
  document.getElementById('modalSummary').innerHTML = snapshotHtml();
  const links = document.getElementById('modalLinks');
  const preview = document.getElementById('modalPreview');
  const btn = document.getElementById('modalPrimaryBtn');
  const statusEl = document.getElementById('modalStatus');
  statusEl.textContent = ''; statusEl.classList.remove('err');

  if (isDemo || !current) {
    links.hidden = true; preview.hidden = true;
    statusEl.textContent = "You're looking at someone else's shared trip. Start your own to get a link you can share.";
    btn.textContent = '✦ Map my own trip';
    btn.onclick = () => { closeShare(); goToUpload(); };
  } else {
    flushSave();   // make sure friends see the latest version
    links.hidden = false; preview.hidden = false;
    document.getElementById('modalLinkInput').value = viewUrl(current.id);
    document.getElementById('modalEditInput').value = editUrl(current.id, current.token);
    preview.href = viewUrl(current.id) + '&view=1';
    if (!places.length) { statusEl.textContent = 'Add at least one place — your map is empty so far.'; statusEl.classList.add('err'); }
    btn.textContent = 'Done';
    btn.onclick = () => closeShare();
  }
  document.getElementById('modalOverlay').classList.add('show');
}

function copyLink(kind, btnEl) {
  const input = document.getElementById(kind === 'edit' ? 'modalEditInput' : 'modalLinkInput');
  const done = () => { btnEl.textContent = 'Copied ✓'; setTimeout(() => { btnEl.textContent = 'Copy'; }, 1400); };
  navigator.clipboard.writeText(input.value).then(done).catch(() => { input.select(); });
  track(kind === 'edit' ? 'edit_link_copied' : 'view_link_copied', current?.id);
}

function closeShare(e) {
  if (!e || e.target === document.getElementById('modalOverlay'))
    document.getElementById('modalOverlay').classList.remove('show');
}

// ══════════════════ IMPORT (Google Takeout) ══════════════════
// Optional add-on. Accepts the whole Takeout .zip (read here in the browser — nothing is uploaded
// but the place names/links being looked up) or a single list's .csv. Each saved list the user
// ticks becomes a trip. Places are looked up in small batches through /api/import (one Google
// request per uncached place; a Function can only make ~50 per call), with a progress bar.
const IMPORT_MAX = 500;          // same cap as a saved map
const IMPORT_BATCH = 10;
const IMPORT_CONCURRENCY = 4;
const GOOGLE_DEFAULT_LISTS = /^(favou?rite places|want to go|default list|starred places|travel plans|saved places)$/i;

let importLists = [];   // [{ name, label, rows: [{name,note,url}], on }]
let importCancel = false;

const dropEl = document.getElementById('drop');
const fileInput = document.getElementById('file');

['dragover', 'dragenter'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.remove('over'); }));
dropEl.addEventListener('drop', e => { if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); });
fileInput.addEventListener('change', e => { if (e.target.files[0]) handleFile(e.target.files[0]); });

// The Start-a-trip dialog has its own drop zone: hand the file to the landing import form,
// which shows the list picker under the Google Maps instructions.
const tmDrop = document.getElementById('tmDrop');
const tmFile = document.getElementById('tmFile');
function importFromTripModal(file) {
  document.getElementById('tripModal').classList.remove('show');
  goToUpload();
  handleFile(file);
}
['dragover', 'dragenter'].forEach(ev => tmDrop.addEventListener(ev, e => { e.preventDefault(); tmDrop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => tmDrop.addEventListener(ev, e => { e.preventDefault(); tmDrop.classList.remove('over'); }));
tmDrop.addEventListener('drop', e => { if (e.dataTransfer.files[0]) importFromTripModal(e.dataTransfer.files[0]); });
tmFile.addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importFromTripModal(f); });

function showDropResult(html) {
  const el = document.getElementById('dropResult');
  el.innerHTML = html;
  el.classList.toggle('show', !!html);
}

// Minimal .zip reader: central directory + stored/deflated entries via DecompressionStream.
// Only .csv entries are decompressed. Takeout "Saved" exports are small and never ZIP64.
async function readZipCsvs(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  const dv = new DataView(buf.buffer);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('not a zip');
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const out = [];
  for (let k = 0; k < count; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('bad zip');
    const method = dv.getUint16(p + 10, true);
    const csize = dv.getUint32(p + 20, true), usize = dv.getUint32(p + 24, true);
    const nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
    const off = dv.getUint32(p + 42, true);
    const path = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + elen + clen;
    if (!/\.csv$/i.test(path) || usize > 5_000_000) continue;
    const start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
    const data = buf.subarray(start, start + csize);
    let bytes;
    if (method === 0) bytes = data;
    else if (method === 8) {
      bytes = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    } else continue;
    out.push({ path, text: new TextDecoder().decode(bytes) });
  }
  return out;
}

// A saved-list CSV has Title / Note / URL columns. Anything else in the zip is ignored.
function parseListCsv(text) {
  const res = Papa.parse(text, { header: true, skipEmptyLines: true });
  const fields = res.meta.fields || [];
  if (!fields.includes('Title') || !fields.includes('URL')) return null;
  return res.data
    .filter(r => (r.Title || '').trim())
    .map(r => ({ name: (r.Title || '').trim(), note: (r.Note || '').trim(), url: (r.URL || '').trim() }));
}

async function handleFile(file) {
  const lower = file.name.toLowerCase();
  showDropResult('');
  let lists = [];
  try {
    if (lower.endsWith('.zip')) {
      if (file.size > 300_000_000) throw new Error("That export is very large — in Google Takeout, select only \"Saved\" and export again.");
      document.getElementById('dropTitle').textContent = 'Reading your export…';
      const csvs = await readZipCsvs(file);
      lists = csvs.map(c => ({ name: c.path.split('/').pop().replace(/\.csv$/i, ''), rows: parseListCsv(c.text) }))
        .filter(l => l.rows && l.rows.length)
        .sort((a, b) => a.name.localeCompare(b.name));
      if (!lists.length) throw new Error('No saved lists found in that .zip. Make sure the export includes "Saved".');
    } else if (lower.endsWith('.csv')) {
      const rows = parseListCsv(await file.text());
      if (!rows || !rows.length) throw new Error("No places found in that file. Make sure it's a list from Google Takeout \"Saved\".");
      lists = [{ name: file.name.replace(/\.csv$/i, ''), rows }];
    } else {
      throw new Error('Drop the .zip from Google Takeout (or one list\'s .csv).');
    }
  } catch (err) {
    resetDrop();
    showDropResult(`<span class="err">${escapeHtml(err.message === 'not a zip' || err.message === 'bad zip' ? "Couldn't open that .zip — try downloading it from Google Takeout again." : err.message)}</span>`);
    return;
  }
  importLists = lists.map(l => ({
    name: l.name,
    label: l.name.replace(/[_]+/g, ' ').trim().slice(0, 80),
    rows: l.rows,
    on: lists.length === 1,
    isDefault: GOOGLE_DEFAULT_LISTS.test(l.name.trim()),
  }));
  document.getElementById('dropTitle').textContent = `✓ ${file.name}`;
  document.getElementById('dropSub').textContent = `${lists.length} list${lists.length === 1 ? '' : 's'} found — click to choose a different file`;
  dropEl.classList.add('has-file');
  renderImportLists();
}

function renderImportLists() {
  const el = document.getElementById('importLists');
  if (!importLists.length) { el.innerHTML = ''; el.classList.remove('show'); return; }
  const chosen = importLists.filter(l => l.on);
  const total = chosen.reduce((n, l) => n + l.rows.length, 0);
  const over = total > IMPORT_MAX;
  el.innerHTML = `
    <div class="il-head">${importLists.length > 1 ? 'Pick the lists you want — each becomes a trip' : 'This list becomes a trip'}</div>
    <div class="il-rows">
      ${importLists.map((l, i) => `
        <label class="il-row ${l.on ? 'on' : ''}">
          <input type="checkbox" class="il-check" data-i="${i}" ${l.on ? 'checked' : ''}>
          <span class="il-body">
            <input type="text" class="il-name" data-i="${i}" value="${escapeHtml(l.label)}" maxlength="80" aria-label="Trip name" ${l.on ? '' : 'tabindex="-1"'}>
            <span class="il-meta">${l.rows.length} place${l.rows.length === 1 ? '' : 's'}${l.isDefault ? ' · Google default list' : ''}</span>
          </span>
        </label>`).join('')}
    </div>
    ${over ? `<div class="il-warn">That's ${total} places — a map holds up to ${IMPORT_MAX}. Untick a list or two.</div>` : ''}
    <button type="button" class="btn-primary" id="importSubmit" style="width:100%;" ${!chosen.length || over ? 'disabled' : ''}
      onclick="startImport()">${chosen.length ? `Find ${total} place${total === 1 ? '' : 's'} on the map` : 'Pick at least one list'}</button>
    <div class="il-progress" id="importProgress"></div>`;
  el.classList.add('show');
}

document.getElementById('importLists').addEventListener('change', e => {
  const i = Number(e.target.dataset.i);
  if (e.target.classList.contains('il-check')) { importLists[i].on = e.target.checked; renderImportLists(); }
});
document.getElementById('importLists').addEventListener('input', e => {
  if (e.target.classList.contains('il-name')) importLists[Number(e.target.dataset.i)].label = e.target.value;
});
document.getElementById('importLists').addEventListener('click', e => {
  // Clicking into the name field shouldn't toggle the row's checkbox.
  if (e.target.classList.contains('il-name')) e.preventDefault();
});

function resetDrop() {
  dropEl.classList.remove('has-file');
  document.getElementById('dropTitle').textContent = 'Drop your Google Takeout .zip here';
  document.getElementById('dropSub').innerHTML = 'or <span class="linklike">browse your files</span> — a single list\'s .csv works too';
  fileInput.value = '';
}

function cancelImportForm() {
  importCancel = true;
  importLists = [];
  resetDrop();
  renderImportLists();
  showDropResult('');
}

// The area covered by a list's confidently-found places, padded — sent as a soft location bias so
// "Central Park" in a New York list doesn't land somewhere else. Skipped for lists spread worldwide.
function biasFor(found) {
  const pts = found.filter(p => p && p.lat != null && !p.needsReview);
  if (!pts.length) return undefined;
  const lats = pts.map(p => p.lat), lngs = pts.map(p => p.lng);
  const low = { lat: Math.max(-89.9, Math.min(...lats) - 0.3), lng: Math.max(-179.9, Math.min(...lngs) - 0.3) };
  const high = { lat: Math.min(89.9, Math.max(...lats) + 0.3), lng: Math.min(179.9, Math.max(...lngs) + 0.3) };
  if (high.lat - low.lat > 25 || high.lng - low.lng > 40) return undefined;
  return { low, high };
}

// Same-name places exist in several countries (e.g. Byodo-In Temple: Kyoto and Hawaii). When most
// of a list sits in one region, flag matches far outside it so the review screen asks about them.
function distKm(a, b) { return L.latLng(a.lat, a.lng).distanceTo(L.latLng(b.lat, b.lng)) / 1000; }
function flagFarAway(results) {
  const pts = results.filter(p => p && p.lat != null);
  if (pts.length < 4) return;
  const med = arr => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const center = { lat: med(pts.map(p => p.lat)), lng: med(pts.map(p => p.lng)) };
  const near = pts.filter(p => distKm(p, center) <= 1500);
  if (near.length < pts.length * 0.8) return;   // a list spread around the world — nothing is "far"
  pts.forEach(p => { if (distKm(p, center) > 1500) { p.far = true; p.needsReview = true; } });
}

async function lookupBatch(rows, bias) {
  const res = await passFetch('/api/import', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows, bias }),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error || 'Lookup failed.');
  return out.places || [];
}

function setImportProgress(done, total, label) {
  const el = document.getElementById('importProgress');
  if (!el) return;
  el.innerHTML = `<div class="il-bar"><span style="width:${Math.round(done / total * 100)}%"></span></div>
    <div class="il-ptext">${escapeHtml(label)} · ${done} / ${total} <button type="button" class="il-cancel" onclick="importCancel = true">Cancel</button></div>`;
}

async function startImport() {
  const chosen = importLists.filter(l => l.on);
  const total = chosen.reduce((n, l) => n + l.rows.length, 0);
  if (!chosen.length || total > IMPORT_MAX) return;
  if (chosen.some(l => !l.label.trim())) { showDropResult('<span class="err">Give every picked list a trip name.</span>'); return; }
  showDropResult('');
  importCancel = false;
  const btn = document.getElementById('importSubmit');
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>Finding your places…';
  document.querySelectorAll('#importLists input').forEach(i => { i.disabled = true; });

  const usedKeys = new Set();
  const trips = [];
  const found = [];
  let done = 0, nextId = 1;
  setImportProgress(0, total, 'Starting');
  try {
    for (const list of chosen) {
      let key = slugify(list.label.trim());
      for (let n = 2; usedKeys.has(key); n++) key = slugify(list.label.trim()).slice(0, 21) + n;
      usedKeys.add(key);
      trips.push({ key, label: list.label.trim().slice(0, 80) });
      const results = new Array(list.rows.length);
      const batches = [];
      for (let i = 0; i < list.rows.length; i += IMPORT_BATCH) batches.push(i);
      // First batch alone (it sets the bias), then the rest a few at a time.
      const run = async (start, bias) => {
        if (importCancel) throw new Error('cancelled');
        const rows = list.rows.slice(start, start + IMPORT_BATCH);
        let got;
        for (let attempt = 0; ; attempt++) {   // one retry for a failed batch, then mark its rows unresolved
          try { got = await lookupBatch(rows, bias); break; }
          catch (e) {
            if (e.message === 'Failed to fetch' && attempt) throw new Error('You seem to be offline.');
            if (attempt) { got = rows.map(() => null); break; }
          }
        }
        rows.forEach((r, j) => { results[start + j] = got[j] || { lat: null, lng: null, cat: 'area', needsReview: true }; });
        done += rows.length;
        setImportProgress(done, total, list.label.trim());
      };
      await run(batches[0]);
      const bias = biasFor(results);
      for (let b = 1; b < batches.length; b += IMPORT_CONCURRENCY) {
        await Promise.all(batches.slice(b, b + IMPORT_CONCURRENCY).map(s => run(s, bias)));
      }
      flagFarAway(results);
      list.rows.forEach((r, j) => {
        const g = results[j] || {};
        found.push({
          id: nextId++, trip: key, name: r.name, note: r.note, url: r.url,
          cid: g.cid || null, placeId: g.placeId || null,
          lat: g.lat ?? null, lng: g.lng ?? null, city: g.city || null, cat: g.cat || 'area',
          needsReview: !!g.needsReview, far: !!g.far,
        });
      });
    }
  } catch (err) {
    document.querySelectorAll('#importLists input').forEach(i => { i.disabled = false; });
    renderImportLists();
    if (err.message !== 'cancelled') showDropResult(`<span class="err">${escapeHtml(err.message)}</span>`);
    return;
  }
  startReview(trips, found);
}

// ══════════════════ REVIEW SCREEN ══════════════════
let draft = null;     // { trips: [{key,label}], places: [...] }
let draftGo = {};     // id -> boolean (import it or not) — only set for rows with coordinates

const hasCoords = p => p.lat != null && p.lng != null;

function startReview(trips, placesFound) {
  draft = { trips, places: placesFound };
  draftGo = {};
  placesFound.forEach(p => { if (hasCoords(p)) draftGo[p.id] = true; });
  document.getElementById('landing').classList.add('hide');
  document.getElementById('review').classList.add('show');
  window.scrollTo(0, 0);
  renderReview();
}

function cancelImport() {
  draft = null; draftGo = {};
  document.getElementById('review').classList.remove('show');
  document.getElementById('landing').classList.remove('hide');
  cancelImportForm();
}

function renderReview() {
  const resolved = draft.places.filter(hasCoords);
  const multi = draft.trips.length > 1;
  document.getElementById('reviewHeadline').textContent = multi ? `Review ${draft.trips.length} trips` : `Review "${draft.trips[0].label}"`;
  document.getElementById('reviewSub').textContent =
    `We matched ${resolved.length} of ${draft.places.length} places. Uncheck anything you didn't actually go to — it won't be added.`;

  const html = draft.trips.map(t => {
    const mine = draft.places.filter(p => p.trip === t.key);
    const ok = mine.filter(hasCoords), bad = mine.filter(p => !hasCoords(p));
    let h = multi ? `<div class="review-trip-head">${escapeHtml(t.label)} <span>${mine.length} place${mine.length === 1 ? '' : 's'}</span></div>` : '';
    if (bad.length) {
      h += `<div class="review-section">
        <div class="review-section-title"><span class="n">${bad.length}</span> need${bad.length === 1 ? 's' : ''} a second look</div>
        ${bad.map(p => `
          <div class="flag-group">
            <div class="review-row" style="border-bottom:none;">
              <div class="review-row-body">
                <div class="review-row-name">${escapeHtml(p.name)}<span class="review-badge">no confident match</span></div>
                ${p.note ? `<div class="review-row-meta">${escapeHtml(p.note)}</div>` : ''}
                <div class="review-fix">
                  <input type="text" class="fix-input" data-id="${p.id}" value="${escapeHtml(p.name)}">
                  <button class="retry-btn" data-id="${p.id}">Retry</button>
                </div>
              </div>
            </div>
          </div>`).join('')}
      </div>`;
    }
    const byCity = {};
    ok.forEach(p => { (byCity[p.city || 'Other'] ||= []).push(p); });
    const cities = Object.keys(byCity).sort((a, b) => byCity[b].length - byCity[a].length);
    if (cities.length) {
      h += `<div class="review-section">
        <div class="review-section-title"><span class="n">${ok.length}</span> matched</div>
        ${cities.map(city => {
          const group = t.key + '|' + city;
          return `<div class="review-city-group">
            <div class="review-city-head">${escapeHtml(city)} <span class="count">${byCity[city].length}</span>
              <button class="toggle-all" data-group="${escapeHtml(group)}">select all / none</button>
            </div>
            ${byCity[city].map(p => `
              <div class="review-row" data-group="${escapeHtml(group)}">
                <input type="checkbox" class="review-check" data-id="${p.id}" ${draftGo[p.id] ? 'checked' : ''}>
                <div class="review-row-body">
                  <div class="review-row-name">${escapeHtml(p.name)}${p.far ? '<span class="review-badge">far from the rest of this list</span>' : p.needsReview ? '<span class="review-badge">low confidence</span>' : ''}</div>
                  <div class="review-row-meta">${CATS[p.cat]?.icon || ''} ${CATS[p.cat]?.label || ''}${p.note ? ' · ' + escapeHtml(p.note) : ''}</div>
                  ${p.far ? `<div class="review-row-meta">Not the right one? Add a city and retry:</div>
                  <div class="review-fix">
                    <input type="text" class="fix-input" data-id="${p.id}" value="${escapeHtml(p.name)}">
                    <button class="retry-btn" data-id="${p.id}">Retry</button>
                  </div>` : ''}
                </div>
              </div>`).join('')}
          </div>`;
        }).join('')}
      </div>`;
    }
    return h;
  }).join('');

  document.getElementById('reviewBody').innerHTML = html;
  renderReviewSummary();
}

function renderReviewSummary() {
  const resolved = draft.places.filter(hasCoords);
  const included = resolved.filter(p => draftGo[p.id]);
  const total = draft.places.length;
  let text = `<b>${included.length}</b> place${included.length === 1 ? '' : 's'} will be on your map`;
  if (included.length !== resolved.length) text += ` · ${resolved.length - included.length} left out`;
  if (total > resolved.length) text += ` · ${total - resolved.length} unresolved`;
  document.getElementById('reviewSummary').innerHTML = text;
  document.getElementById('reviewContinue').disabled = included.length === 0;
}

document.getElementById('reviewBody').addEventListener('change', e => {
  if (e.target.classList.contains('review-check')) {
    draftGo[Number(e.target.dataset.id)] = e.target.checked;
    renderReviewSummary();
  }
});
document.getElementById('reviewBody').addEventListener('click', e => {
  const toggleBtn = e.target.closest('.toggle-all');
  if (toggleBtn) {
    const group = toggleBtn.dataset.group;
    const boxes = [...document.querySelectorAll('.review-row[data-group]')]
      .filter(r => r.dataset.group === group)
      .map(r => r.querySelector('.review-check'));
    const allOn = boxes.every(b => b.checked);
    boxes.forEach(b => { b.checked = !allOn; draftGo[Number(b.dataset.id)] = !allOn; });
    renderReviewSummary();
    return;
  }
  const retryBtn = e.target.closest('.retry-btn');
  if (retryBtn) retryRow(Number(retryBtn.dataset.id));
});

async function retryRow(id) {
  const p = draft.places.find(x => x.id === id);
  if (!p) return;
  const input = document.querySelector(`.fix-input[data-id="${id}"]`);
  const btn = document.querySelector(`.retry-btn[data-id="${id}"]`);
  const newName = (input?.value || p.name).trim();
  if (!newName) return;
  btn.disabled = true; btn.textContent = '…';
  try {
    const bias = biasFor(draft.places.filter(x => x.trip === p.trip));
    const [g] = await lookupBatch([{ name: newName, note: p.note, url: '' }], bias);
    if (!g || g.lat == null) throw new Error('No match.');
    Object.assign(p, { name: newName, lat: g.lat, lng: g.lng, city: g.city, cat: g.cat, placeId: g.placeId || null, needsReview: g.needsReview, far: false });
    draftGo[p.id] = true;
    renderReview();
  } catch (err) {
    btn.disabled = false; btn.textContent = 'Retry';
    if (input) input.title = err.message;
  }
}

// Creates the saved map on the server as soon as the review is confirmed — from here on every
// edit autosaves to it, and the share link is stable. Trips with no matched places are dropped.
async function confirmImport() {
  const resolved = draft.places.filter(p => hasCoords(p) && draftGo[p.id]);
  if (!resolved.length) return;
  const keep = draft.trips.filter(t => resolved.some(p => p.trip === t.key));
  const newTrips = {};
  keep.forEach(t => { newTrips[t.key] = { label: t.label, color: colorFor(t.key), emoji: '📍' }; });
  const newPlaces = resolved.map(p => {
    const o = { id: p.id, trip: p.trip, name: p.name, cat: p.cat, lat: p.lat, lng: p.lng, note: p.note, city: p.city };
    if (p.placeId) o.placeId = p.placeId;
    if (p.cid) o.cid = p.cid;
    return o;
  });
  const newRatings = {};
  resolved.forEach(p => {
    newRatings[p.id] = { rating: 0, comment: p.note || '', photos: [] };
  });
  const payload = buildMapPayload(newTrips, newPlaces, newRatings);

  const btn = document.getElementById('reviewContinue');
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>Saving your map…';
  let out;
  try {
    const res = await passFetch('/api/maps', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    });
    out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || 'Could not save your map.');
  } catch (err) {
    renderReviewSummary();
    document.getElementById('reviewSummary').innerHTML +=
      ` · <span class="err">${escapeHtml(err.message === 'Failed to fetch' ? 'You seem to be offline.' : err.message)} Try again.</span>`;
    btn.disabled = false; btn.textContent = 'Continue to my map →';
    return;
  }
  btn.disabled = false; btn.textContent = 'Continue to my map →';

  TRIPS = newTrips; places = newPlaces; ratings = newRatings;
  current = { id: out.id, token: out.editToken, dirty: 0, saved: 0, inFlight: false };
  state.mapId = out.id;
  upsertMyMap({ id: out.id, token: out.editToken, ...mapSummary(payload), updatedAt: out.updatedAt });
  lsSet(lsCopyKey(out.id), { data: payload, localAt: Date.now(), synced: true });

  isDemo = false;
  state.viewer = false; state.cat = 'all'; state.top = false; state.day = 'all'; state.collapsed.clear(); state.query = ''; state.activeId = null; state.editingId = null;
  state.trip = keep.length === 1 ? keep[0].key : 'all';
  state.loadedKey = 'map:' + out.id;
  document.getElementById('searchInput').value = '';
  document.getElementById('review').classList.remove('show');
  draft = null; draftGo = {};
  cancelImportForm();
  showApp();
  setSaveStatus('saved');
  history.pushState({ inApp: true, mapId: out.id }, '', '/?m=' + out.id);
}

// ══════════════════ STATUS SCREEN (loading / not found) ══════════════════
function showStatus(title, sub, isError) {
  document.getElementById('statusTitle').textContent = title;
  document.getElementById('statusSub').textContent = sub || '';
  document.getElementById('statusCta').style.display = isError ? 'inline-block' : 'none';
  document.getElementById('statusScreen').classList.add('show');
}

// ══════════════════ BOOT ══════════════════
(() => {
  const params = new URLSearchParams(location.search);
  const id = params.get('m');
  // A private edit link (/?m=<id>#k=<token>) hands this browser edit access. Store it, then strip
  // the token from the address bar so it isn't left on screen or in screenshots.
  const k = new URLSearchParams(location.hash.slice(1)).get('k');
  if (id && MAP_ID_RE.test(id) && k) {
    upsertMyMap({ id, token: k });
    history.replaceState(null, '', location.pathname + location.search);
  }
  renderMyTrips();
  if (id) openMap(id, { asViewer: params.get('view') === '1' });
  else if (location.hash === '#demo') { enterDemo({ push: false }); history.replaceState({ inApp: true, demo: true }, '', '/#demo'); }
})();
