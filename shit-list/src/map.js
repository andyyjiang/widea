import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { BUILDINGS } from './data.js';

const STYLE = d => `https://tiles.openfreemap.org/styles/${d ? 'dark' : 'liberty'}`;
const ROUTER = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/';

export function metersBetween([lng1, lat1], [lng2, lat2]) {
  const R = 6371000, toR = Math.PI / 180;
  const dLat = (lat2 - lat1) * toR, dLng = (lng2 - lng1) * toR;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * toR) * Math.cos(lat2 * toR) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
// Walking estimate when we don't have a real route: paths aren't straight, ~1.3 m/s pace.
export const walkMinutes = m => Math.max(1, Math.round((m * 1.3) / 1.35 / 60));
export const fmtDist = m => (m < 160 ? `${Math.round(m * 3.281 / 10) * 10} ft` : `${(m / 1609.34).toFixed(m < 1609 ? 2 : 1)} mi`);

function circle([lng, lat], radius, steps = 64) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    pts.push([lng + (radius * Math.cos(t)) / (111320 * Math.cos(lat * Math.PI / 180)), lat + (radius * Math.sin(t)) / 111320]);
  }
  return { type: 'Feature', geometry: { type: 'Polygon', coordinates: [pts] } };
}
const empty = { type: 'FeatureCollection', features: [] };

export function createMap(el, { campus, spots: initSpots, pinFor, ratingOf, neverIds, onSelect, onLocation, onFollowChange, onMapError }) {
  const darkQ = matchMedia('(prefers-color-scheme: dark)');
  const map = new maplibregl.Map({
    container: el, style: STYLE(darkQ.matches), bounds: campus.bounds,
    fitBoundsOptions: { padding: 30 }, maxPitch: 70, attributionControl: { compact: true }, cooperativeGestures: false,
  });
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  map.addControl(new maplibregl.ScaleControl({ unit: 'imperial', maxWidth: 90 }), 'bottom-right');

  let ready = false; const queue = [];
  const whenReady = fn => (ready ? fn() : queue.push(fn));
  function addLayers() {
    if (!map.getSource('acc')) map.addSource('acc', { type: 'geojson', data: empty });
    if (!map.getSource('route')) map.addSource('route', { type: 'geojson', data: empty });
    if (!map.getLayer('acc-fill')) {
      map.addLayer({ id: 'acc-fill', type: 'fill', source: 'acc', paint: { 'fill-color': '#1a73e8', 'fill-opacity': 0.12 } });
      map.addLayer({ id: 'acc-line', type: 'line', source: 'acc', paint: { 'line-color': '#1a73e8', 'line-opacity': 0.35, 'line-width': 1 } });
      map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 6, 19, 14] } });
      map.addLayer({ id: 'route-line', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#990000', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 3, 19, 8], 'line-dasharray': [0.1, 1.8] } });
    }
  }
  map.on('load', () => { addLayers(); ready = true; queue.splice(0).forEach(f => f()); lastAcc && setAcc(lastAcc); lastRoute && map.getSource('route').setData(lastRoute); });
  map.on('style.load', () => { styleOk = true; if (ready) { addLayers(); lastAcc && setAcc(lastAcc); lastRoute && map.getSource('route').setData(lastRoute); } if (styleFailed && !usingFallback) { styleFailed = false; onMapError?.(false); } });

  // If the tile style can't be fetched, 'load' never fires and the dot/route would wait forever.
  // Fall back to a plain background style so the app's own layers and markers still work.
  let styleOk = false, styleFailed = false, usingFallback = false, fallbackSet = false;
  map.on('error', e => {
    if (styleOk || fallbackSet) return; // only failures while the style itself is loading
    const url = e?.error?.url || '';
    if (url && !url.includes('/styles/')) return;
    fallbackSet = true; styleFailed = true; usingFallback = true;
    map.setStyle({ version: 8, sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': darkQ.matches ? '#222' : '#eee' } }] }, { diff: false });
    onMapError?.(true);
  });
  function retryStyle() {
    styleOk = false; fallbackSet = false; usingFallback = false;
    map.setStyle(STYLE(darkQ.matches), { diff: false });
  }
  addEventListener('online', () => styleFailed && retryStyle());
  darkQ.addEventListener?.('change', e => map.setStyle(STYLE(e.matches)));

  // ---- bathroom pins (HTML markers so they can be playful) ----
  // spots can change at runtime (bathrooms the user marks on this device), see setSpots below.
  let spots = initSpots.slice();
  const markers = {};
  let selected = null;
  function addMarker(s) {
    const outer = document.createElement('div');
    outer.innerHTML = '<button type="button" class="mk"><span class="mk-head"></span><span class="mk-tail"></span><span class="mk-lbl"></span></button>';
    outer.firstChild.addEventListener('click', e => { e.stopPropagation(); onSelect(s.id); });
    markers[s.id] = new maplibregl.Marker({ element: outer, anchor: 'bottom' }).setLngLat(s.ll).addTo(map);
  }
  spots.forEach(addMarker);
  function refreshPins() {
    for (const s of spots) {
      const p = pinFor(s), outer = markers[s.id].getElement(), node = outer.firstChild;
      node.querySelector('.mk-head').textContent = p.text;
      node.querySelector('.mk-lbl').textContent = s.name;
      node.className = `mk ${p.cls}${selected === s.id ? ' sel' : ''}`;
      node.setAttribute('aria-label', p.aria);
      outer.style.zIndex = selected === s.id ? 5 : p.z;
      node.tabIndex = p.cls.includes('dim') ? -1 : 0;
      outer.style.pointerEvents = p.cls.includes('dim') && selected !== s.id ? 'none' : '';
    }
    applyGroups(true); mergeOverlaps(); queueLabels();
  }
  // Pin labels show at and above this zoom (class z-near on the map container).
  const LABEL_Z = 17.4;
  const zoomCls = () => el.classList.toggle('z-near', map.getZoom() >= LABEL_Z);
  map.on('zoom', zoomCls); zoomCls();

  // ---- one count marker per building below zoom 17 (buildings with 2+ spots) ----
  const GROUP_Z = 17;
  let groups = {};
  const grpMarkers = {};
  function buildGroups() {
    groups = {};
    // Spots outside a listed building (user marks with no building) are never grouped.
    for (const s of spots) if (BUILDINGS[s.b]) (groups[s.b] = groups[s.b] || []).push(s);
    for (const b of Object.keys(groups)) if (groups[b].length < 2) delete groups[b];
    for (const b of Object.keys(grpMarkers)) if (!groups[b]) { shown.delete(grpMarkers[b].getElement()); grpMarkers[b].remove(); delete grpMarkers[b]; delete grpLive[b]; }
    for (const b of Object.keys(groups)) {
      if (grpMarkers[b]) continue;
      const outer = document.createElement('div');
      outer.innerHTML = '<button type="button" class="mk grp"><span class="mk-head"></span><span class="mk-tail"></span><span class="grp-best" hidden></span><span class="grp-avoid" hidden></span></button>';
      outer.firstChild.addEventListener('click', e => { e.stopPropagation(); expandGroup(groups[b]); });
      grpMarkers[b] = new maplibregl.Marker({ element: outer, anchor: 'bottom' }).setLngLat(BUILDINGS[b].ll).addTo(map);
    }
  }
  const shown = new Map();
  const show = (outer, v) => { if (shown.get(outer) !== v) { shown.set(outer, v); outer.style.display = v ? '' : 'none'; } };
  const isShown = outer => shown.get(outer) !== false;
  // Best rating among the visible spots, whether any is on the Avoid list, and whether all are flagged.
  function summarize(live, never) {
    let best = null;
    for (const x of live) { const sc = ratingOf(x.s); if (sc != null && x.p.cls.startsWith('rated') && (!best || sc > best.sc)) best = { sc, cls: x.p.cls.replace(' dim', '') }; }
    return { best, avoid: live.some(x => never.has(x.s.id)), flagged: live.length > 0 && live.every(x => x.p.cls.includes('flagged')) };
  }
  function paintCount(node, n, { best, avoid, flagged }, dim) {
    node.querySelector('.mk-head').textContent = String(n);
    // The head stays neutral so the number reads as a count; the rating tier colors only the badge.
    const badge = node.querySelector('.grp-best');
    badge.textContent = best ? String(best.sc) : '';
    badge.hidden = !best;
    badge.className = `grp-best${best ? ' ' + best.cls.replace('rated', '').trim() : ''}`;
    node.querySelector('.grp-avoid').hidden = !avoid;
    node.className = `mk grp${flagged ? ' flagged' : ''}${dim ? ' dim' : ''}`;
  }
  let lastGrouped = null;
  function applyGroups(force) {
    const grouped = map.getZoom() < GROUP_Z;
    if (!force && grouped === lastGrouped) return;
    lastGrouped = grouped;
    clearMerge();
    const never = neverIds();
    for (const [b, list] of Object.entries(groups)) {
      const rest = list.filter(s => s.id !== selected);
      for (const s of list) show(markers[s.id].getElement(), !grouped || s.id === selected);
      const outer = grpMarkers[b].getElement(), node = outer.firstChild;
      show(outer, grouped && rest.length > 0);
      if (!rest.length) continue;
      const live = rest.map(s => ({ s, p: pinFor(s) })).filter(x => !x.p.cls.includes('dim'));
      const n = live.length, dim = n === 0, sum = summarize(live, never);
      grpLive[b] = live.map(x => x.s);
      paintCount(node, dim ? rest.length : n, sum, dim);
      node.setAttribute('aria-label', `${BUILDINGS[b].n}, ${dim ? rest.length : n} bathroom${(dim ? rest.length : n) === 1 ? '' : 's'}${sum.best ? ', best rated ' + sum.best.sc : ''}${dim ? ', hidden by filter' : ''}`);
      node.tabIndex = dim ? -1 : 0;
      outer.style.zIndex = dim ? 0 : 4;
      outer.style.pointerEvents = dim ? 'none' : '';
    }
    queueLabels();
  }
  const grpLive = {};
  buildGroups();
  // Replace the spot list (marks added, moved or deleted): add/remove/move markers, regroup, repaint.
  function setSpots(list) {
    clearMerge();
    const ids = new Set(list.map(s => s.id));
    for (const id of Object.keys(markers)) if (!ids.has(id)) { shown.delete(markers[id].getElement()); markers[id].remove(); delete markers[id]; }
    for (const s of list) { if (!markers[s.id]) addMarker(s); else markers[s.id].setLngLat(s.ll); }
    spots = list.slice();
    // Groups may have broken up: show every pin again, then applyGroups hides the ones still grouped.
    for (const s of spots) show(markers[s.id].getElement(), true);
    if (selected && !ids.has(selected)) selected = null;
    lastGrouped = null;
    buildGroups(); refreshPins();
  }

  // ---- close zoom: hide pin labels that overlap each other, the UI or the map edge ----
  let labelRaf = 0;
  function queueLabels() { if (!labelRaf) labelRaf = requestAnimationFrame(() => { labelRaf = 0; labelPass(); }); }
  const hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  function labelPass() {
    const lbls = spots.map(s => ({ s, outer: markers[s.id].getElement(), lbl: markers[s.id].getElement().querySelector('.mk-lbl') }));
    for (const x of lbls) { x.lbl.classList.remove('lbl-off'); x.lbl.style.transform = ''; }
    const box = el.getBoundingClientRect();
    // The selected label is never hidden; nudge it inside the map if it would be cut off at an edge.
    const sel = lbls.find(x => x.s.id === selected && isShown(x.outer));
    const head = sel && sel.outer.querySelector('.mk-head').getBoundingClientRect();
    if (head && head.right > box.left && head.left < box.right && head.bottom > box.top && head.top < box.bottom) {
      const r = sel.lbl.getBoundingClientRect();
      const dx = r.left < box.left + 4 ? box.left + 4 - r.left : r.right > box.right - 4 ? box.right - 4 - r.right : 0;
      if (dx && r.width) sel.lbl.style.transform = `translateX(calc(-50% + ${Math.round(dx)}px))`;
    }
    if (!el.classList.contains('z-near')) return;
    const from = me ? me.ll : map.getCenter().toArray();
    const rank = x => { if (x.s.id === selected) return 0; const c = pinFor(x.s).cls; if (c.includes('dim')) return 3; return c.startsWith('rated') || c.includes('never') || c.includes('flagged') ? 1 : 2; };
    const list = lbls.filter(x => isShown(x.outer)).map(x => ({ ...x, r: rank(x), d: metersBetween(from, x.s.ll) }));
    list.sort((a, b) => a.r - b.r || a.d - b.d);
    const blocks = [];
    const dot = meMarker._map && meEl.querySelector('.me-dot').getBoundingClientRect();
    if (dot) blocks.push(dot);
    for (const q of ['.maplibregl-ctrl-top-right', '.maplibregl-ctrl-bottom-right', '#locBtn', '#panel']) {
      const n = document.querySelector(q), r = n && n.offsetParent !== null && n.getBoundingClientRect();
      if (r && r.width && r.height) blocks.push(r);
    }
    const kept = [];
    const rects = list.map(x => x.lbl.getBoundingClientRect());
    list.forEach((x, i) => {
      const r = rects[i];
      if (!r.width) return;
      if (x.s.id !== selected) {
        const out = r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom;
        if (out || kept.some(k => hit(k, r)) || blocks.some(k => hit(k, r))) { x.lbl.classList.add('lbl-off'); return; }
      }
      kept.push(x.s.id === selected ? x.lbl.getBoundingClientRect() : r);
    });
  }

  // ---- campus-wide zoom: merge markers that would overlap on screen into one count marker ----
  const MERGE_Z = 16, MERGE_PX = 44;
  const mergePool = [];
  let mergeHidden = [];
  function mergeMarker(i) {
    if (mergePool[i]) return mergePool[i];
    const outer = document.createElement('div');
    outer.innerHTML = '<button type="button" class="mk grp"><span class="mk-head"></span><span class="mk-tail"></span><span class="grp-best" hidden></span><span class="grp-avoid" hidden></span></button>';
    const m = { marker: new maplibregl.Marker({ element: outer, anchor: 'bottom' }).setLngLat([0, 0]), spots: [] };
    outer.firstChild.addEventListener('click', e => { e.stopPropagation(); expandGroup(m.spots, true); });
    show(outer, false); m.marker.addTo(map);
    return (mergePool[i] = m);
  }
  function clearMerge() {
    mergeHidden.forEach(o => show(o, true)); mergeHidden = [];
    mergePool.forEach(m => show(m.marker.getElement(), false));
  }
  function mergeOverlaps() {
    clearMerge();
    if (map.getZoom() >= MERGE_Z) return;
    // Visible, tappable markers: building count markers and single pins (not dim, not the selected pin).
    let items = [];
    for (const [b, mk] of Object.entries(grpMarkers)) {
      const o = mk.getElement();
      if (isShown(o) && !o.firstChild.classList.contains('dim')) items.push({ outers: [o], ll: BUILDINGS[b].ll, spots: grpLive[b], w: 1 });
    }
    for (const s of spots) {
      const o = markers[s.id].getElement();
      if (s.id === selected || !isShown(o) || o.firstChild.classList.contains('dim')) continue;
      items.push({ outers: [o], ll: s.ll, spots: [s], w: 1 });
    }
    // Greedy: biggest first, join any marker within MERGE_PX of a cluster's seed; repeat until nothing merges.
    for (let pass = 0; pass < 8; pass++) {
      items.forEach(it => { it.pt = map.project(it.ll); });
      items.sort((x, y) => y.spots.length - x.spots.length);
      const out = [];
      let merged = false;
      for (const it of items) {
        const c = out.find(c => Math.hypot(c.pt.x - it.pt.x, c.pt.y - it.pt.y) < MERGE_PX);
        if (!c) { out.push({ ...it, members: [it] }); continue; }
        c.members.push(it); merged = true;
      }
      items = out.map(c => {
        if (c.members.length === 1) return c.members[0];
        const w = c.members.reduce((a, m) => a + m.w, 0);
        const ll = [0, 1].map(k => c.members.reduce((a, m) => a + m.ll[k] * m.w, 0) / w);
        return { outers: c.members.flatMap(m => m.outers), ll, spots: c.members.flatMap(m => m.spots), w };
      });
      if (!merged) break;
    }
    const never = neverIds();
    let i = 0;
    for (const it of items) {
      if (it.outers.length < 2) continue;
      const m = mergeMarker(i++), outer = m.marker.getElement(), node = outer.firstChild;
      m.spots = it.spots;
      it.outers.forEach(o => { show(o, false); mergeHidden.push(o); });
      const sum = summarize(it.spots.map(s => ({ s, p: pinFor(s) })), never);
      paintCount(node, it.spots.length, sum, false);
      node.setAttribute('aria-label', `${it.spots.length} bathrooms${sum.best ? ', best rated ' + sum.best.sc : ''}, tap to zoom in`);
      outer.style.zIndex = 4;
      m.marker.setLngLat(it.ll);
      show(outer, true);
    }
  }
  map.on('zoom', () => applyGroups());
  map.on('zoomend', () => applyGroups());
  map.on('moveend', mergeOverlaps);
  map.on('moveend', queueLabels);
  map.on('zoomend', queueLabels);
  function expandGroup(list, merged) {
    const b = new maplibregl.LngLatBounds();
    list.forEach(s => b.extend(s.ll));
    setFollow(false);
    const fp = fitPad(); fp.top += 40; // room for the pins standing above their points
    const opts = { padding: fp, maxZoom: 18.5, duration: 800 };
    map.setPadding({ top: 0, right: 0, bottom: 0, left: 0 });
    const cam = map.cameraForBounds(b, opts);
    if (cam && (cam.zoom >= LABEL_Z || (merged && cam.zoom > map.getZoom() + 0.5))) fitTo(b, opts);
    else map.flyTo({ center: b.getCenter(), zoom: merged ? Math.max(17.8, map.getZoom() + 1) : 17.8, padding: pad, duration: 800 });
  }

  // ---- the blue dot ----
  const meEl = document.createElement('div');
  meEl.className = 'me'; meEl.innerHTML = '<span class="me-cone"></span><span class="me-halo"></span><span class="me-dot"></span>';
  const meMarker = new maplibregl.Marker({ element: meEl, anchor: 'center', pitchAlignment: 'map', rotationAlignment: 'map' });
  meMarker.getElement().style.zIndex = 6; // above pins (0-5) and building count markers (4)
  let me = null, follow = false, watchId = null, lastAcc = null, lastRoute = null, firstFix = true, demo = false;
  function setAcc(f) { lastAcc = f; whenReady(() => map.getSource('acc').setData(f)); }
  function setFollow(v) { follow = v; onFollowChange?.(v); }
  map.on('dragstart', () => follow && setFollow(false));

  function place(pos, fake) {
    me = { ll: [pos.coords.longitude, pos.coords.latitude], acc: pos.coords.accuracy || 10, heading: pos.coords.heading, fake: !!fake, at: Date.now() };
    meMarker.setLngLat(me.ll); if (!meMarker._map) { meMarker.addTo(map); meMarker.getElement().style.zIndex = 6; }
    meEl.classList.toggle('has-heading', Number.isFinite(me.heading));
    if (Number.isFinite(me.heading)) meEl.querySelector('.me-cone').style.transform = `rotate(${me.heading}deg)`;
    meEl.classList.toggle('fake', !!fake);
    setAcc(circle(me.ll, Math.min(me.acc, 400)));
    const far = metersBetween(me.ll, campus.center) > 3000;
    if (firstFix) { firstFix = false; if (!far) { setFollow(true); map.flyTo({ center: me.ll, zoom: 17.2, duration: 1600, padding: pad }); } }
    else if (follow) map.easeTo({ center: me.ll, duration: 600, padding: pad });
    onLocation({ status: fake ? 'demo' : far ? 'far' : 'on', me });
  }
  function locate() {
    if (me && !follow) { setFollow(true); map.flyTo({ center: me.ll, zoom: Math.max(map.getZoom(), 17), duration: 900, padding: pad }); return; }
    if (watchId != null || demo) return;
    if (!('geolocation' in navigator)) return onLocation({ status: 'unavailable' });
    if (!window.isSecureContext) return onLocation({ status: 'insecure' });
    onLocation({ status: 'asking' });
    watchId = navigator.geolocation.watchPosition(p => place(p), err => {
      // Timeouts / brief signal loss: keep the watch and the last fix. Only a denial (or no fix ever) stops tracking.
      if (err.code !== 1 && me) {
        const far = metersBetween(me.ll, campus.center) > 3000;
        onLocation({ status: me.fake ? 'demo' : far ? 'far' : 'on', me, stale: true });
        return;
      }
      watchId != null && navigator.geolocation.clearWatch(watchId); watchId = null;
      meMarker.remove(); setAcc(empty);
      if (err.code === 1) me = null;
      onLocation({ status: err.code === 1 ? 'denied' : 'error' });
    }, { enableHighAccuracy: true, maximumAge: 4000, timeout: 25000 });
  }
  function teleport(ll) {
    if (watchId != null) navigator.geolocation.clearWatch(watchId);
    watchId = null; demo = true; firstFix = true;
    place({ coords: { longitude: ll[0], latitude: ll[1], accuracy: 12, heading: null } }, true);
  }
  function stopDemo() { demo = false; me = null; meMarker.remove(); setAcc(empty); firstFix = true; locate(); }

  // ---- walking route ----
  let routeReq = 0;
  async function routeTo(to, opts = {}) {
    if (!me) return null;
    const id = ++routeReq, from = [...me.ll];
    let r;
    try {
      const ctl = AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined;
      const res = await fetch(`${ROUTER}${from.join(',')};${to.join(',')}?overview=full&geometries=geojson`, { signal: ctl });
      const j = await res.json();
      if (j.code !== 'Ok' || !j.routes?.length) throw new Error('no route');
      const rt = j.routes[0], c = rt.geometry.coordinates;
      // The router snaps the start to the nearest path; start the line at the blue dot itself.
      if (c.length && metersBetween(c[0], from) > 3) c.unshift(from);
      r = { geometry: rt.geometry, meters: rt.distance, minutes: Math.max(1, Math.round(rt.duration / 60)), approx: false };
    } catch {
      // Background re-routes keep the current line instead of swapping in a straight one.
      if (opts.fallback === false) return null;
      const m = metersBetween(from, to);
      r = { geometry: { type: 'LineString', coordinates: [from, to] }, meters: m, minutes: walkMinutes(m), approx: true };
    }
    r.from = from;
    if (id !== routeReq) return null;
    lastRoute = { type: 'Feature', geometry: r.geometry };
    whenReady(() => map.getSource('route').setData(lastRoute));
    if (opts.fit === false) return r;
    const b = new maplibregl.LngLatBounds();
    r.geometry.coordinates.forEach(c => b.extend(c)); b.extend(to); b.extend(me.ll);
    setFollow(false);
    const fp = fitPad(); fp.top += 50; // room for the pin standing above its point
    fitTo(b, { padding: fp, maxZoom: 17.8, duration: 1100 });
    return r;
  }
  function clearRoute() { routeReq++; lastRoute = null; whenReady(() => map.getSource('route').setData(empty)); }

  let pad = { top: 10, right: 10, bottom: 10, left: 10 };
  // Where the UI covers the map (side panel / bottom sheet). Passed explicitly to every camera move,
  // because fitBounds rewrites the map's own padding and mixing the two shifts the framing.
  function setPadding(p) { pad = { ...pad, ...p }; queueLabels(); }
  const fitPad = () => { const v = innerWidth < 760 ? 64 : 80; return { top: pad.top + v, right: pad.right + v, bottom: pad.bottom + v, left: pad.left + v }; };

  function select(id, fly = true) {
    selected = id; refreshPins();
    if (id && fly) {
      const s = spots.find(x => x.id === id);
      // If the user is on campus and close by, frame both the blue dot and the pin.
      if (me && metersBetween(me.ll, campus.center) <= 3000 && metersBetween(me.ll, s.ll) <= 1200) {
        const fp = fitPad(); fp.top += 40; // room for the pin standing above its point
        fitTo(new maplibregl.LngLatBounds(me.ll, me.ll).extend(s.ll), { padding: fp, maxZoom: 18, duration: 900 });
      } else map.flyTo({ center: s.ll, zoom: Math.max(map.getZoom(), 17.4), duration: 900, padding: pad });
      setFollow(false);
    }
  }
  // fitBounds adds its padding to whatever padding the map already has (set by earlier flyTo calls),
  // so clear the map's own padding first and pass the full UI-aware padding here.
  function fitTo(bounds, opts) { map.setPadding({ top: 0, right: 0, bottom: 0, left: 0 }); map.fitBounds(bounds, opts); }
  function fitCampus() { setFollow(false); fitTo(campus.bounds, { padding: fitPad(), duration: 900 }); }
  map.on('click', () => onSelect(null));
  // Phones: pan (same zoom) if the pin is off screen or under the bottom sheet.
  function panIfHidden(ll) {
    const pt = map.project(ll), w = el.clientWidth, h = el.clientHeight;
    if (pt.x >= 0 && pt.x <= w && pt.y >= 40 && pt.y <= h - pad.bottom - 40) return;
    map.easeTo({ center: ll, padding: pad, duration: 400 });
  }

  // The map point under the middle of the uncovered area (used to place a pin with a fixed crosshair).
  function viewPoint() {
    const w = el.clientWidth, h = el.clientHeight;
    return { x: pad.left + (w - pad.left - pad.right) / 2, y: pad.top + (h - pad.top - pad.bottom) / 2 };
  }
  function viewCenter() { const p = viewPoint(); return map.unproject([p.x, p.y]).toArray(); }
  function centerOn(ll, zoom) { setFollow(false); map.flyTo({ center: ll, zoom: Math.max(map.getZoom(), zoom || 18), padding: pad, duration: 700 }); }

  refreshPins();
  if (import.meta.env.DEV) window.__map = map;
  return { map, refreshPins, setSpots, viewPoint, viewCenter, centerOn, select, locate, teleport, stopDemo, routeTo, clearRoute, setPadding, fitCampus, panIfHidden, retryStyle, get me() { return me; }, resize: () => map.resize() };
}
