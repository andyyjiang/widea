import './style.css';
import { CAMPUSES, BUILDINGS as B, SPOTS, SP, LBL, SUBS, G, flagTxt, singleTxt, migrate, floorTxt, stallTxt } from './data.js';
import { createMap, metersBetween, walkMinutes, fmtDist } from './map.js';
import { load, save, genHandle } from './store.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));

let S = load();
const persist = () => save(S);

/* ---------------- bathrooms the user marks (this device only) ---------------- */
const MARK_G = ['m', 'w', 'all', 'u'];
const LIM = { desc: 80, floor: 20, note: 200 };
const clip = (v, n) => String(v ?? '').trim().slice(0, n);
function cleanMark(m) {
  return { id: m.id, campus: typeof m.campus === 'string' ? m.campus : 'usc', b: Object.hasOwn(B, m.b) ? m.b : 'other',
    desc: clip(m.desc, LIM.desc), floor: clip(m.floor, LIM.floor), g: MARK_G.includes(m.g) ? m.g : 'u', single: !!m.single,
    note: clip(m.note, LIM.note), ll: [+m.ll[0], +m.ll[1]], at: Number.isFinite(m.at) ? m.at : Date.now(), ...(Number.isFinite(m.edited) ? { edited: m.edited } : {}) };
}
const validMark = m => m && typeof m.id === 'string' && /^u_[a-z0-9]+$/i.test(m.id) && Array.isArray(m.ll) && m.ll.length === 2
  && Math.abs(+m.ll[0]) <= 180 && Math.abs(+m.ll[1]) <= 90 && typeof m.desc === 'string' && m.desc.trim();
// Older saved state has no marks. Drop bad or duplicate entries.
S.marks = Array.isArray(S.marks) ? S.marks.filter((m, i, a) => validMark(m) && a.findIndex(x => x?.id === m.id) === i).map(cleanMark) : [];
const markSpot = m => ({ id: m.id, b: m.b, name: m.desc, floor: m.floor || '?', g: m.g, stalls: '?', acc: false, single: m.single, quirk: '',
  flag: '', access: '', campus: m.campus, ll: m.ll, retired: false, mine: true, note: m.note, at: m.at });
// Marks live in SP next to the listed spots so every lookup (card, route, ratings, lists) works the same.
function syncMarks() {
  for (const k of Object.keys(SP)) if (k.startsWith('u_')) delete SP[k];
  for (const m of S.marks) SP[m.id] = markSpot(m);
}
syncMarks();
if (migrate(S)) persist();
const bName = s => B[s.b]?.n || 'Building not listed';
const campusSpots = () => [...SPOTS, ...S.marks.map(m => SP[m.id])].filter(s => s.campus === cur.campus);
const markDate = s => new Date(s.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const flagB = s => (s.flag ? `<b>${esc(flagTxt(s))}</b>` : '');
const accB = s => (s.access ? `<b>${esc(s.access)}</b>` : '');
const qq = t => (/^[“"]/.test(t) ? t : '“' + t + '”');

/* ---------------- helpers ---------------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => (t.hidden = true), 2800); }
function boom(n = 26, set = ['💩', '✨', '🧻', '👑', '🎉']) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const e = document.createElement('span'); e.className = 'confetti'; e.textContent = set[i % set.length];
    e.style.left = Math.random() * 100 + 'vw'; e.style.animationDelay = Math.random() * 0.5 + 's'; e.style.fontSize = 1.2 + Math.random() * 1.4 + 'rem';
    document.body.appendChild(e); setTimeout(() => e.remove(), 2300);
  }
}
const mood = v => (!v ? 'meh' : v <= 2 ? 'sick' : v <= 4 ? 'sad' : v <= 6 ? 'meh' : v <= 9 ? 'happy' : 'ecstatic');
function mascot(m = 'happy', size = 120) {
  const mouth = { sick: '<path d="M50 74 q10 -8 20 0" fill="none" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/><text x="78" y="56" font-size="14">🤢</text>', sad: '<path d="M50 76 q10 -7 20 0" fill="none" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="66" r="2.5" fill="#6cc3ff"/>', meh: '<path d="M50 73 h20" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/>', happy: '<path d="M48 70 q12 12 24 0" fill="none" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/>', ecstatic: '<path d="M46 68 q14 20 28 0 z" fill="#990000" stroke="#2b1010" stroke-width="3"/><text x="2" y="30" font-size="16">✨</text><text x="96" y="40" font-size="14">✨</text>' }[m];
  const eyes = m === 'ecstatic' ? '<path d="M44 62 l6 -5 l6 5 M64 62 l6 -5 l6 5" fill="none" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/>' : m === 'sick' ? '<path d="M45 57 l8 8 M53 57 l-8 8 M67 57 l8 8 M75 57 l-8 8" stroke="#2b1010" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="50" cy="61" r="4.5" fill="#2b1010"/><circle cx="70" cy="61" r="4.5" fill="#2b1010"/><circle cx="51.5" cy="59.5" r="1.5" fill="#fff"/><circle cx="71.5" cy="59.5" r="1.5" fill="#fff"/>';
  return `<svg viewBox="0 0 120 150" width="${size}" height="${size * 1.25}" role="img" aria-label="Toilet mascot, looking ${m}">
 <path d="M36 30 Q52 -6 96 10 Q86 14 80 22 Q72 18 64 26 Q56 20 50 30 Z" fill="#990000" stroke="#2b1010" stroke-width="3" stroke-linejoin="round"/>
 <path d="M48 26 Q66 8 90 12 M54 28 Q68 16 84 18" fill="none" stroke="#ffcc00" stroke-width="2"/>
 <path d="M26 48 Q26 20 60 20 Q94 20 94 48 Z" fill="#ffcc00" stroke="#2b1010" stroke-width="3"/><path d="M60 22 V48" stroke="#2b1010" stroke-width="2"/>
 <rect x="28" y="44" width="64" height="42" rx="10" fill="#fffdf6" stroke="#2b1010" stroke-width="3"/>
 <rect x="80" y="50" width="12" height="5" rx="2" fill="#ffcc00" stroke="#2b1010" stroke-width="2"/>
 ${eyes}<circle cx="42" cy="70" r="4" fill="#ff9aa2" opacity=".7"/><circle cx="78" cy="70" r="4" fill="#ff9aa2" opacity=".7"/>${mouth}
 <ellipse cx="60" cy="92" rx="42" ry="9" fill="#fffdf6" stroke="#2b1010" stroke-width="3"/>
 <path d="M20 94 Q22 126 50 130 H70 Q98 126 100 94" fill="#fffdf6" stroke="#2b1010" stroke-width="3"/>
 <rect x="44" y="128" width="32" height="14" rx="4" fill="#fffdf6" stroke="#2b1010" stroke-width="3"/>
 <path d="M8 110 q6 -6 0 -12 q-6 -6 0 -12 M112 110 q6 -6 0 -12 q-6 -6 0 -12" fill="none" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round" opacity="${m === 'sick' || m === 'sad' ? 1 : 0}"/></svg>`;
}
const squig = (w = 120, c = '#ffcc00') => `<svg width="${w}" height="12" viewBox="0 0 ${w} 12" aria-hidden="true"><path d="M2 6 ${Array.from({ length: Math.floor(w / 12) }, (_, i) => `q3 ${i % 2 ? 6 : -6} 6 0 t6 0`).join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`;
function floaties(n) {
  const em = ['💩', '🧻', '✨', '🚽', '👑', '🪠', '⭐']; let s = '', seed = 7;
  for (let i = 0; i < n; i++) { seed = (seed * 16807) % 2147483647; const x = seed % 100; seed = (seed * 16807) % 2147483647; const y = seed % 90; s += `<span class="floaty" aria-hidden="true" style="left:${x}%;top:${y}%;animation-delay:${(i * 0.37) % 4}s;font-size:${1.2 + (i % 4) * 0.5}rem">${em[i % em.length]}</span>`; }
  return s;
}
function bubbles(key, v, big) {
  v = +v || 0;
  let h = `<div class="bubs ${big ? 'big' : ''}" role="radiogroup" aria-label="${esc(key === 'score' ? 'Overall rating' : (SUBS.find(s => s[0] === key) || [0, key])[1])}" data-k="${key}">`;
  for (let n = 1; n <= 10; n++) h += `<button type="button" class="bub ${n <= v ? 'on' : ''}" role="radio" aria-checked="${n === v}" tabindex="${n === (v || 1) ? 0 : -1}" data-n="${n}" aria-label="${n}: ${LBL[n]}">${n === 10 ? '👑' : n}</button>`;
  return h + '</div>';
}
function setBubs(g, v) { g.querySelectorAll('.bub').forEach(b => { const n = +b.dataset.n; b.classList.toggle('on', n <= v); b.setAttribute('aria-checked', n === v); b.tabIndex = n === (v || 1) ? 0 : -1; }); }

/* ---------------- routing ---------------- */
const cur = { campus: null, view: 'pick', q: '', chip: 'all', sort: 'score', sel: null, sheet: 'peek' };
const campus = () => CAMPUSES.find(c => c.slug === cur.campus);
function route() {
  const h = location.hash.slice(1).toLowerCase();
  if (!h) { if (S.campus && CAMPUSES.find(c => c.slug === S.campus && c.live)) { location.replace('#' + S.campus); return; } cur.campus = null; cur.view = 'pick'; return render(); }
  if (h === 'campuses') { cur.campus = null; cur.view = 'pick'; return render(); }
  const [slug, view] = h.split('-'); const c = CAMPUSES.find(x => x.slug === slug);
  if (!c || !c.live) { cur.campus = null; cur.view = 'pick'; render(); if (c) toast(c.name + ' isn’t available yet.'); return; }
  cur.campus = slug; cur.view = ['ratings', 'lists'].includes(view) ? view : 'home';
  if (S.campus !== slug) { S.campus = slug; persist(); }
  render();
}
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });

/* ---------------- header + views ---------------- */
function header() {
  const c = campus(), v = cur.view;
  $('#hdr').innerHTML = `<a class="logo" href="#${c ? c.slug : 'campuses'}"><span class="p">💩</span>Shit List${squig(110)}</a>
 ${c ? `<a class="campuschip" href="#campuses" title="Change campus">${esc(c.name)} · change</a>` : ''}
 ${c ? `<nav class="tabs"><a href="#${c.slug}" class="${v === 'home' ? 'on' : ''}">🗺️ Map</a><a href="#${c.slug}-ratings" class="${v === 'ratings' ? 'on' : ''}">⭐ Ratings</a><a href="#${c.slug}-lists" class="${v === 'lists' ? 'on' : ''}">📜 Lists</a></nav>` : ''}
 ${S.email ? `<span class="who" title="${esc(S.email)}">👤 ${esc(S.handle || S.email)}</span>` : ''}`;
}
function render() {
  header();
  const home = cur.view === 'home';
  document.body.classList.toggle('mapmode', home);
  $('#mapView').hidden = !home; $('#page').hidden = home;
  if (home) {
    ensureMap(); renderPanel(); requestAnimationFrame(() => { M.resize(); layoutPad(); });
    if (pendingSel && SP[pendingSel]) { const id = pendingSel; pendingSel = null; requestAnimationFrame(() => selectSpot(id)); }
    return;
  }
  if (placing) endPlace();
  $('#page').innerHTML = cur.view === 'pick' ? vPick() : cur.view === 'ratings' ? vRatings() : vLists();
}

function vPick() {
  return `<section class="hero band"><div class="wrap"><div>
 <h1>Shit List</h1>
 <p>Find the nearest bathroom on a live map, rate campus bathrooms from 1 to 10, and keep private lists of your favorites.</p>
 <p class="scrib" style="color:var(--gold)">No sign-up needed to start.</p></div><div class="masc">${mascot('ecstatic', 200)}</div></div>${floaties(14)}</section>
 <section class="band"><div class="wrap"><h2 style="font-size:2rem">Pick your campus</h2>${squig(160, '#990000')}
 <div class="campuses">${CAMPUSES.map(c => `<button class="card campus" data-campus="${c.slug}" ${c.live ? '' : 'disabled'}>${c.live ? '<span class="stamp">Open</span>' : ''}<h3>${esc(c.name)}</h3><div class="sw">${c.colors.map(x => `<i style="background:${x}"></i>`).join('')}</div><div class="note">${esc(c.full)}</div><div class="scrib" style="margin-top:6px;color:var(--redtx)">${esc(c.tag)}</div></button>`).join('')}</div>
 <p class="note" style="margin-top:18px">USC students can go straight to <a href="#usc">/#usc</a>.</p></div></section>
 <footer class="band"><div class="wrap scrib">Not affiliated with USC · Bathrooms sourced from r/USC threads (2019–2026) and USC’s all-gender restroom list; details may be out of date · Your ratings, lists and marked bathrooms are saved on this device only</div></footer>`;
}

function vMarks(c) {
  const ms = S.marks.filter(m => m.campus === c.slug).map(m => SP[m.id]);
  if (!ms.length) return '';
  return `<h2 style="font-size:1.6rem;margin-top:28px">Marked by you <span class="note" style="font-family:Nunito">(${ms.length})</span></h2>
 <div class="ratings">${ms.map(s => { const r = S.ratings[s.id]; return `<div class="card rrow" data-showmark="${s.id}" role="button" tabindex="0"><span class="blob">${r ? r.score : '–'}</span><div><b>${esc(s.name)}</b> <span class="note">${bldLine(s)}</span><div class="note">Marked ${esc(markDate(s))}</div></div><span class="note" style="text-align:right">Show on map</span></div>`; }).join('')}</div>`;
}
function vRatings() {
  const c = campus(); const rs = Object.entries(S.ratings).filter(([id]) => SP[id] && SP[id].campus === c.slug);
  if (!rs.length) return `<section class="band"><div class="wrap"><div class="card empty">${mascot('meh', 120)}<h2>You haven’t rated any bathrooms yet.</h2><a class="btn" href="#${c.slug}">🗺️ Open the map</a>${S.marks.length ? '<p class="note">Ratings and bathrooms you mark are saved on this device only.</p>' : ''}</div>${vMarks(c)}</div></section>`;
  const avg = rs.reduce((s, [, r]) => s + r.score, 0) / rs.length; const visits = rs.reduce((s, [, r]) => s + (r.visits || 1), 0);
  const byB = {}; rs.filter(([id]) => !SP[id].retired && B[SP[id].b]).forEach(([id, r]) => (byB[SP[id].b] = byB[SP[id].b] || []).push(r.score));
  const mean = a => a.reduce((x, y) => x + y) / a.length;
  const fav = Object.entries(byB).sort((a, b) => mean(b[1]) - mean(a[1]))[0];
  const srt = { score: (a, b) => b[1].score - a[1].score, recent: (a, b) => (b[1].last || 0) - (a[1].last || 0), building: (a, b) => bName(SP[a[0]]).localeCompare(bName(SP[b[0]])) }[cur.sort]; rs.sort(srt);
  return `<section class="band"><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.2rem)">My Ratings ⭐</h1><p class="scrib" style="margin:4px 0;color:var(--muted)">Ratings and bathrooms you mark are saved on this device only.</p>
 <div class="stats"><div class="card stat"><b>${rs.length}</b>rated</div><div class="card stat"><b>${avg.toFixed(1)}</b>your average</div><div class="card stat"><b>${visits}</b>visits logged</div><div class="card stat"><b style="font-size:1.3rem">${fav ? esc(B[fav[0]].n) : '—'}</b>favorite building</div></div>
 <div class="toolbar"><label for="sort" class="lbl" style="margin:0">Sort by</label><select id="sort" style="width:auto">${[['score', 'Score'], ['recent', 'Most recent'], ['building', 'Building']].map(([k, l]) => `<option value="${k}" ${cur.sort === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
 <div class="ratings">${rs.map(([id, r]) => `<div class="card rrow" data-spot="${id}" role="button" tabindex="0"><span class="blob">${r.score}</span><div><b>${esc(SP[id].name)}</b> <span class="note">${esc(bName(SP[id]))}${SP[id].mine ? ' · Marked by you' : ''}</span><div class="scrib" style="color:var(--redtx)">${esc(LBL[r.score])}${r.note ? ` · <span style="color:var(--ink)">${esc(r.note.slice(0, 80))}</span>` : ''}</div></div><span class="note" style="text-align:right">${r.visits || 1} visit${(r.visits || 1) > 1 ? 's' : ''}</span></div>`).join('')}</div>${vMarks(c)}</div></section>`;
}

function vLists() {
  const c = campus();
  if (!S.email) return `<section class="band"><div class="wrap"><div class="card empty">${mascot('happy', 130)}<h2>My Lists</h2><p class="scrib">Make private, ranked lists of bathrooms.</p><button class="btn red" id="startList">📜 Start a list</button><p class="note">You’ll need your school email to save lists.</p></div></div></section>`;
  return `<section class="band"><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.2rem)">My Lists 📜</h1><p class="scrib" style="margin:4px 0;color:var(--muted)">Private. Drag to reorder.</p>
 <form id="newList" class="toolbar"><input type="text" id="newListName" maxlength="40" placeholder="New list name" aria-label="New list name"><button class="btn" type="submit">➕ New list</button></form>
 <div class="lists">${S.lists.map((l, li) => `<div class="card list" data-list="${li}"><h3>${esc(l.name)} <span class="note" style="font-family:Nunito">(${l.items.length})</span><button class="mini" style="margin-left:auto" data-dellist="${li}" title="Delete list">${confirmDel === li ? 'Sure? 🗑️' : '🗑️'}</button></h3>
 ${l.items.length ? `<ol>${l.items.map((it, i) => { const s = SP[it.spot]; if (!s) return ''; const r = S.ratings[it.spot]; return `<li draggable="true" data-i="${i}"><span class="rank">${i + 1}</span><div><button class="li-name" data-spot="${s.id}">${esc(s.name)}</button> <span class="note">${esc(bName(s))}${r ? ' · ' + r.score + '/10' : ''}</span><input type="text" class="li-note" data-note="${i}" maxlength="80" value="${esc(it.note || '')}" placeholder="add a note…" aria-label="Note for ${esc(s.name)}"></div><span><button class="mini" data-mv="-1" data-i="${i}" aria-label="Move up">⬆</button><button class="mini" data-mv="1" data-i="${i}" aria-label="Move down">⬇</button><button class="mini" data-rm="${i}" aria-label="Remove">✕</button></span></li>`; }).join('')}</ol>` : `<p class="scrib" style="text-align:center">This list is empty.</p>`}
 <select data-addto="${li}" aria-label="Add a spot to ${esc(l.name)}"><option value="">➕ Add a bathroom…</option>${campusSpots().filter(s => !l.items.some(x => x.spot === s.id)).map(s => `<option value="${s.id}">${esc(bName(s))} · ${esc(s.name)}${s.mine ? ' (marked by you)' : ''}</option>`).join('')}</select></div>`).join('')}</div></div></section>`;
}
let confirmDel = null, pendingSel = null;

/* ---------------- the map ---------------- */
let M = null, loc = { status: 'idle' }, routeInfo = null, goPending = false, mapFailed = false;
// Background re-route while walking: at most every 30 s, after moving more than 30 m from the route's start.
let autoRouteAt = 0, autoRoutePending = false, manualRouting = false;
const neverIds = () => new Set(S.lists.filter(l => l.id === 'never' || /never|avoid/i.test(l.name)).flatMap(l => l.items.map(i => i.spot)));
function matches(s) {
  const q = cur.q.trim().toLowerCase(), r = S.ratings[s.id];
  if (q && !(s.name + ' ' + bName(s) + ' ' + s.quirk + ' ' + (s.note || '') + ' ' + (s.mine && s.floor !== '?' ? s.floor : '')).toLowerCase().includes(q)) return false;
  switch (cur.chip) { case 'single': return s.single; case 'allg': return s.g === 'all'; case 'mine': return !!r; case 'good': return r ? r.score >= 7 : false; default: return true; }
}
function pinFor(s) {
  const p = pinBase(s);
  // Bathrooms the user marked keep their rating colors but get a distinct outline.
  return s.mine ? { ...p, cls: p.cls + ' mine', aria: s.name + ', marked by you' + p.aria.slice(s.name.length) } : p;
}
function pinBase(s) {
  const r = S.ratings[s.id], dim = matches(s) ? '' : ' dim';
  // Filtered-out pins sit under matching ones and don't take taps.
  const z = n => (dim ? 0 : n), hid = dim ? ', hidden by filter' : '';
  if (neverIds().has(s.id)) return { text: '☠️', cls: 'never' + dim, z: z(1), aria: `${s.name}, on your Avoid list${hid}` };
  if (r) return { text: r.score === 10 ? '👑' : String(r.score), cls: `rated ${r.score >= 7 ? 'hi' : r.score <= 3 ? 'lo' : 'mid'}${dim}`, z: z(3), aria: `${s.name}, you rated ${r.score}${hid}` };
  // Often closed / ID-only / students advise against: same pin, drawn dashed and faded.
  const warn = [flagTxt(s), s.access].filter(Boolean);
  return { text: '💩', cls: 'unrated' + (warn.length ? ' flagged' : '') + dim, z: z(2), aria: `${s.name}, not rated yet${warn.map(w => ', ' + w).join('')}${hid}` };
}
function ensureMap() {
  if (M) return;
  const c = campus();
  M = createMap($('#map'), {
    campus: c, spots: campusSpots(), pinFor, neverIds, ratingOf: s => S.ratings[s.id]?.score ?? null,
    onSelect: id => { if (placing) return; if (!id && !isWide() && cur.sheet !== 'peek') setSheet('peek'); selectSpot(id, false); },
    onLocation: l => { loc = l; onLocTick(); if (goPending && l.me) { goPending = false; gottaGo(); } if (['denied', 'error', 'unavailable', 'insecure'].includes(l.status)) goPending = false; },
    onFollowChange: f => $('#locBtn')?.classList.toggle('on', f),
    onMapError: f => { mapFailed = f; renderStatus(); },
  });
  // Ask for location right away only if the browser already allowed it.
  navigator.permissions?.query({ name: 'geolocation' }).then(p => { if (p.state === 'granted') M.locate(); }).catch(() => {});
  addEventListener('resize', layoutPad);
  const p = $('#panel'), touch = () => { panelUsedAt = Date.now(); };
  ['pointerdown', 'wheel', 'scroll'].forEach(ev => p.addEventListener(ev, touch, { capture: true, passive: true }));
}
// Location ticks: update what changed in place, and re-sort the list only when the panel isn't in use.
let panelUsedAt = 0, statusSig = '', listOrder = '';
// Focus counts as "in use" for text fields and keyboard focus; a button that merely kept focus after a tap doesn't.
const panelBusy = () => { const f = document.activeElement; return Date.now() - panelUsedAt < 4000 || (!!f && !!$('#panel')?.contains(f) && f.matches('input, textarea, select, :focus-visible')); };
function statusKey() {
  const c = campus(), st = loc.status;
  const txt = st === 'on' ? Math.round(loc.me?.acc || 0) : st === 'far' && loc.me ? fmtDist(metersBetween(loc.me.ll, c.center)) : '';
  return `${st}|${loc.stale ? 1 : 0}|${txt}`;
}
function onLocTick() {
  const prevStatus = statusSig.split('|')[0], key = statusKey();
  if (key !== statusSig) renderStatus();
  const statusChanged = loc.status !== prevStatus;
  const order = listItems().map(x => x.s.id).join(',');
  if (statusChanged || (order !== listOrder && !panelBusy())) {
    const p = $('#panel'), f = document.activeElement?.closest?.('#panel [data-pick]')?.dataset.pick, top = p?.scrollTop;
    renderList();
    if (p) p.scrollTop = top;
    if (f) $(`#pList [data-pick="${f}"]`)?.focus({ preventScroll: true });
  } else {
    document.querySelectorAll('#pList .pdist[data-d]').forEach(e => { const s = SP[e.dataset.d], h = pdistHtml(distTo(s)); if (e.innerHTML !== h) e.innerHTML = h; });
  }
  checkRoute();
  renderSelStats();
}
function checkRoute() {
  if (!routeInfo || !loc.me || metersBetween(loc.me.ll, routeInfo.from) <= 30) return;
  routeInfo.stale = true;
  if (Date.now() - autoRouteAt <= 30000 || autoRoutePending || manualRouting) return;
  autoRouteAt = Date.now(); autoRoutePending = true;
  const id = routeInfo.id;
  M.routeTo(SP[id].ll, { fit: false, fallback: !!routeInfo.approx })
    .then(r => { if (r && routeInfo && routeInfo.id === id) routeInfo = { id, ...r }; })
    .catch(() => {})
    .finally(() => { autoRoutePending = false; renderSelStats(); });
}
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
const isWide = () => matchMedia('(min-width: 760px)').matches;
// Peek height: tall enough to show the selected card's action row (Walk / Open in Maps), 200-280px.
function peekHeight() {
  const p = $('#panel'), row = cur.sel && $('#selcard [data-routeme]')?.parentElement;
  if (isWide() || !row) { p.style.removeProperty('--peekH'); return 200; }
  const top = selTop($('#pSel')), saved = p.scrollTop;
  p.scrollTop = top;
  const measured = row.getBoundingClientRect().bottom - p.getBoundingClientRect().top + 14;
  p.scrollTop = saved;
  const inset = Math.max(0, parseFloat(getComputedStyle(p).paddingBottom) - 14);
  const h = Math.round(Math.min(280, Math.max(200, measured + inset)));
  p.style.setProperty('--peekH', h + 'px');
  return h;
}
function layoutPad() {
  if (!M) return;
  const p = $('#panel');
  // While placing a pin on a phone the sheet is hidden and the place bar takes its spot.
  if (placing && !isWide()) {
    const h = $('#placebar').offsetHeight + 12;
    document.documentElement.style.setProperty('--sheetH', h + 'px'); M.setPadding({ left: 0, bottom: h }); posXhair(); return;
  }
  const h = isWide() ? 0 : cur.sheet === 'peek' ? peekHeight() : Math.round(p.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--sheetH', h + 'px');
  if (isWide()) M.setPadding({ left: p.offsetWidth + 16, bottom: 0 });
  else M.setPadding({ left: 0, bottom: Math.min(h, innerHeight * 0.6) });
  posXhair();
}
function setSheet(s) {
  cur.sheet = s; $('#panel').dataset.sheet = s;
  // set the map's padding to the sheet's target height right away so camera moves frame the visible part
  const H = $('#mapView').clientHeight, h = s === 'peek' ? peekHeight() : s === 'half' ? H * 0.48 : H - 12;
  if (M && !isWide()) { document.documentElement.style.setProperty('--sheetH', Math.round(h) + 'px'); M.setPadding({ left: 0, bottom: Math.min(h, H * 0.6) }); }
  if (s === 'peek') {
    // Collapsing: show the selected card if there is one, else the top (Nearest bathroom).
    const sel = cur.sel && $('#pSel');
    $('#panel').scrollTo({ top: sel ? selTop(sel) : 0 });
  }
  setTimeout(layoutPad, 320);
}

function distTo(s) { return loc.me ? metersBetween(loc.me.ll, s.ll) : null; }
function renderPanel() {
  const p = $('#panel'); p.dataset.sheet = cur.sheet;
  if (cur.chip === 'acc') cur.chip = 'all';
  const chips = [['all', 'All'], ['good', '😍 My 7+'], ['mine', 'Rated by me'], ['single', '🔒 Single'], ['allg', 'All-gender']];
  p.innerHTML = `<button class="handle" id="handle" aria-label="Expand or collapse panel"><span></span></button>
  <button class="btn red go" id="goBtn">🚻 Nearest bathroom</button>
  <div class="statrow"><div id="pStatus"></div><button class="btn sm ghost markbtn" data-mark>＋ Mark a bathroom</button></div>
  <div id="pSel"></div>
  <div class="psearch"><input type="search" id="q" placeholder="🔍 Search bathrooms or buildings" value="${esc(cur.q)}" aria-label="Search bathrooms">
  <div class="chips">${chips.map(([k, l]) => `<button class="chip ${cur.chip === k ? 'on' : ''}" data-chip="${k}">${l}</button>`).join('')}</div></div>
  <div id="pList"></div>`;
  renderStatus(); renderSel(); renderList(); layoutPad();
}
function renderStatus() {
  const el = $('#pStatus'); if (!el) return;
  statusSig = statusKey();
  const c = campus(), st = loc.status;
  const tele = `<button class="linkbtn" data-teleport>Not on campus? Use ${esc(c.landmark.name)} as my location</button>`;
  const msg = {
    idle: `<button class="btn locbig" data-locate>📍 Show me where I am</button>${tele}`,
    asking: `<p class="locmsg">📡 Getting your location…</p>`,
    on: `<p class="locmsg"><span class="live"></span> You’re on the map · ±${Math.round(loc.me?.acc || 0)} m</p>${loc.stale ? '<p class="locmsg">Location signal weak. Showing last known position.</p>' : ''}`,
    far: `<p class="locmsg">🛫 You’re ${fmtDist(loc.me ? metersBetween(loc.me.ll, c.center) : 0)} from ${esc(c.name)}.</p>${tele}`,
    demo: `<p class="locmsg">Demo location: ${esc(c.landmark.name)}</p><button class="linkbtn" data-reallocate>📍 Use my real location instead</button>`,
    denied: `<p class="locmsg">Location is blocked. Allow it in your browser’s site settings to see yourself on the map.</p>${tele}`,
    error: `<p class="locmsg">Couldn’t get your location. Try again.</p><button class="btn sm ghost" data-locate>Try again</button> ${tele}`,
    unavailable: `<p class="locmsg">This browser can’t share location.</p>${tele}`,
    insecure: `<p class="locmsg">Location only works over https (or localhost).</p>${tele}`,
  }[st] || '';
  const mapMsg = mapFailed ? `<p class="locmsg">Map tiles didn't load. <button class="btn sm ghost" data-retrymap>Retry</button></p>` : '';
  el.innerHTML = `<div class="status">${mapMsg}${msg}</div>`;
}
const badges = s => `${s.g !== 'u' ? `<b>${G[s.g]}</b>` : ''}${s.single ? `<b>${singleTxt(s)}</b>` : s.stalls !== '?' ? `<b>${esc(stallTxt(s))}</b>` : ''}${flagB(s)}${accB(s)}`;
const floorOf = s => (!s.mine ? floorTxt(s) : s.floor === '?' ? '' : /^\d+$/.test(s.floor) ? 'Floor ' + s.floor : s.floor);
const bldLine = s => { const f = floorOf(s); return esc(bName(s)) + (f ? ' · ' + esc(f) : ''); };
// Walk time and distance for the selected spot (route if we have one, else a straight-line estimate).
function selWalk(s) {
  const d = distTo(s), far = loc.status === 'far';
  // A stale or straight-line route shows the live straight-line estimate instead of its own numbers.
  const ri = routeInfo && routeInfo.id === s.id && !routeInfo.stale && !(routeInfo.approx && d != null) ? routeInfo : null;
  return { ri, min: ri ? ri.minutes : d != null && !far ? walkMinutes(d) : null, dist: ri ? fmtDist(ri.meters) : d != null ? fmtDist(d) : null };
}
function selMiniText(s) { const w = selWalk(s); return w.dist == null ? '' : w.min == null ? w.dist : `${w.min} min walk · ${w.dist}`; }
function selStatsHtml(s) {
  const r = S.ratings[s.id], { ri, min, dist } = selWalk(s);
  return `<div><b>${ri ? min + ' min' : min != null ? '~' + min + ' min' : '—'}</b>walk${ri && !ri.approx ? '' : min != null ? ' (est.)' : ''}</div>
   <div><b>${dist ?? '—'}</b>${ri && !ri.approx ? 'by foot' : 'away'}</div>
   <div><b>${r ? (r.score === 10 ? '👑' : r.score) : '?'}</b>${r ? esc(LBL[r.score]) : 'you haven’t rated'}</div>`;
}
function renderSelStats() {
  const el = $('#selStats'), s = SP[cur.sel]; if (!el || !s) return;
  const h = selStatsHtml(s); if (el._h !== h) { el._h = h; el.innerHTML = h; }
  const mini = $('#selMini'), mt = selMiniText(s); if (mini && mini.textContent !== mt) mini.textContent = mt;
}
function renderSel() {
  const el = $('#pSel'); if (!el) return;
  const s = SP[cur.sel]; if (!s) { el.innerHTML = ''; return; }
  const r = S.ratings[s.id], ri = routeInfo && routeInfo.id === s.id ? routeInfo : null;
  const inLists = S.lists.filter(l => l.items.some(i => i.spot === s.id));
  const [lng, lat] = s.ll;
  const mapsHref = ios ? `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=w` : `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=walking`;
  const meta = badges(s);
  el.innerHTML = `<div class="selcard" id="selcard"><button class="x" data-unsel aria-label="Close">✕</button>
  <span class="bld">${bldLine(s)}</span> <span class="selmini" id="selMini">${esc(selMiniText(s))}</span><h3>${esc(s.name)}</h3>
  ${s.mine ? `<p class="note minetag">Marked by you · ${esc(markDate(s))}</p>` : ''}
  <div class="row2"><button class="btn sm" data-routeme>🚶 ${ri ? 'Re-route' : 'Walk me there'}</button><a class="btn sm ghost" data-maps href="${mapsHref}" target="_blank" rel="noopener">Open in Maps</a></div>
  <div class="selstats" id="selStats">${selStatsHtml(s)}</div>
  ${ri && ri.approx ? '<p class="note">route service unavailable, showing a straight line</p>' : ''}
  ${s.quirk ? `<p class="scrib" style="margin:2px 0 6px">${esc(qq(s.quirk))}</p>` : ''}
  ${s.mine && s.note ? `<p class="mnote">${esc(s.note)}</p>` : ''}
  ${meta ? `<span class="meta">${meta}</span>` : ''}
  ${s.mine ? `<div class="row2" style="margin-top:8px"><button class="btn sm ghost" data-editmark>Edit</button><button class="btn sm ghost" data-movemark>Move pin</button><button class="btn sm ghost" data-delmark>Delete</button></div>` : ''}
  <div class="row2" style="margin-top:8px"><button class="btn sm ghost" data-rate="${s.id}">⭐ ${r ? 'Edit rating' : 'Rate it'}</button>
  <select id="selAdd" style="width:auto" aria-label="Add to a list"><option value="">📜 ${inLists.length ? 'In ' + inLists.length + ' list' + (inLists.length > 1 ? 's' : '') : 'Add to list'}…</option>${S.lists.filter(l => !l.items.some(i => i.spot === s.id)).map(l => `<option value="${S.lists.indexOf(l)}">${esc(l.name)}</option>`).join('')}<option value="new">✨ New list…</option></select></div></div>`;
  $('#selStats')._h = selStatsHtml(s);
}
const pdistHtml = d => (d == null ? '' : loc.status === 'far' ? `<b>${fmtDist(d)}</b>` : `<b>${walkMinutes(d)} min</b><small>${fmtDist(d)}</small>`);
function listItems() {
  const c = campus();
  const items = campusSpots().filter(s => matches(s)).map(s => ({ s, d: distTo(s) }));
  if (loc.me) items.sort((a, b) => a.d - b.d); else items.sort((a, b) => (S.ratings[b.s.id]?.score || 0) - (S.ratings[a.s.id]?.score || 0) || bName(a.s).localeCompare(bName(b.s)));
  return items;
}
function renderList() {
  const el = $('#pList'); if (!el) return;
  const items = listItems();
  listOrder = items.map(x => x.s.id).join(',');
  el.innerHTML = `<h3 class="plh">${loc.me ? 'Nearest bathrooms' : 'All bathrooms'} <span class="note">${items.length}</span></h3>` + (items.length ? `<ul class="plist">${items.map(({ s, d }) => { const p = pinFor(s); return `<li><button class="prow ${cur.sel === s.id ? 'on' : ''}" data-pick="${s.id}"><span class="pbadge ${p.cls.replace(' dim', '')}">${p.text}</span><span class="pname"><b>${esc(s.name)}</b><small>${esc(bName(s))}${s.mine ? ' · Marked by you' : ''}</small>${(s.flag || s.access) ? `<small class="meta">${flagB(s)}${accB(s)}</small>` : ''}</span><span class="pdist" data-d="${s.id}">${pdistHtml(d)}</span></button></li>`; }).join('')}</ul>` : `<p class="scrib" style="text-align:center">No bathrooms match. Try fewer filters.</p>`);
}
const selTop = sel => Math.max(0, sel.offsetTop - ($('#handle')?.offsetHeight || 0) - 14);
function selectSpot(id, fly = true) {
  cur.sel = id || null;
  if (!id || (routeInfo && routeInfo.id !== id)) { routeInfo = null; M.clearRoute(); }
  // Set the sheet first so its padding is in place before the camera moves.
  if (id && !isWide() && cur.sheet !== 'half') setSheet('half');
  M.select(cur.sel, fly); renderSel(); renderList();
  // Pins tapped on the map don't move the camera; on phones, pan only if the sheet now covers the pin.
  if (id && !fly && !isWide()) M.panIfHidden(SP[id].ll);
  if (!id && !isWide() && cur.sheet === 'peek') { $('#panel').scrollTo({ top: 0 }); layoutPad(); } // keep Nearest bathroom in the peek
  const sel = id && $('#pSel');
  if (sel) {
    if (isWide()) sel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    else $('#panel').scrollTo({ top: selTop(sel), behavior: 'smooth' });
  }
}
async function routeMe(id) {
  if (!loc.me) { toast('Turn on location first so the route has a starting point.'); return; }
  const s = SP[id]; toast('Finding a walking route…');
  manualRouting = true;
  const r = await M.routeTo(s.ll).finally(() => { manualRouting = false; }); if (!r) return;
  routeInfo = { id, ...r }; renderSel();
  toast(`${r.minutes} min walk to ${s.name}.`);
}
function gottaGo() {
  if (placing) return;
  if (!loc.me) {
    if (['idle', 'error'].includes(loc.status)) { goPending = true; M.locate(); toast('Getting your location…'); }
    else if (loc.status === 'asking') { goPending = true; }
    else toast('This needs your location. Allow it, or use the campus demo location.');
    return;
  }
  if (loc.status === 'far') {
    // Too far for a walking route: show the campus and the distance instead.
    const c = campus(); selectSpot(null); M.fitCampus();
    toast(`You’re ${fmtDist(metersBetween(loc.me.ll, c.center))} from ${c.name}. Use ${c.landmark.name} as your location to try it.`);
    return;
  }
  const never = neverIds();
  const pick = strict => campusSpots().filter(s => !never.has(s.id) && !(S.ratings[s.id] && S.ratings[s.id].score <= 3)
      && (!strict || (matches(s) && ((!s.flag && !s.access) || S.ratings[s.id]?.score >= 7))))
    // each rating point above 5 is worth ~25 m of extra walking (capped at 100 m); below 5 costs 25 m/point
    .map(s => { const d = distTo(s), r = S.ratings[s.id]?.score || 5; return { s, d, r, key: d - 25 * Math.min(r - 5, 4) }; })
    .sort((a, b) => a.key - b.key)[0];
  let best = pick(true), fellBack = false;
  if (!best) { best = pick(false); fellBack = true; }
  if (!best) { toast('No bathrooms left: all are on your Avoid list or rated 3 or lower.'); return; }
  selectSpot(best.s.id, false);
  const filtered = cur.chip !== 'all' || !!cur.q.trim();
  routeMe(best.s.id).then(() => { if (fellBack) toast(filtered ? 'No bathroom matches this filter. Showing the nearest one.' : 'Showing the nearest one. It may be closed or need ID.'); });
}

/* ---------------- mark a bathroom: place a pin, then a short form ---------------- */
let placing = null, markDraft = null;
function startPlace(ll, msg, done) {
  if (!M) return;
  if ($('#dlg').open) $('#dlg').close();
  goPending = false;
  placing = { done, sheet: cur.sheet };
  if (!isWide() && cur.sheet !== 'peek') setSheet('peek');
  $('#placeMsg').textContent = msg;
  $('#mapView').classList.add('placing'); $('#placeUI').hidden = false; $('#panel').inert = true;
  layoutPad();
  M.centerOn(ll, 18);
  $('[data-placeok]').focus();
}
function posXhair() { if (!placing) return; const p = M.viewPoint(), x = $('#xhair'); x.style.left = p.x + 'px'; x.style.top = p.y + 'px'; if (isWide()) $('#placebar').style.left = p.x + 'px'; else $('#placebar').style.left = ''; }
// cancel: put the sheet back the way it was before placing.
function endPlace(cancel) {
  const sheet = placing?.sheet;
  placing = null;
  if (cancel) markDraft = null;
  $('#mapView').classList.remove('placing'); $('#placeUI').hidden = true; $('#panel').inert = false;
  if (cancel && sheet && !isWide() && sheet !== cur.sheet) setSheet(sheet); else layoutPad();
}
function markStartLL() { return loc.me && loc.status !== 'far' ? [...loc.me.ll] : M.viewCenter(); }
// Preselect the listed building whose centroid is closest to the pin, if it's within 80 m.
function nearBuilding(ll) {
  let best = null;
  for (const [k, b] of Object.entries(B)) { const d = metersBetween(ll, b.ll); if (d <= 80 && (!best || d < best.d)) best = { k, d }; }
  return best ? best.k : 'other';
}
function newMark(from) {
  if (placing) return;
  if (!from) markDraft = null;
  startPlace(from || markStartLL(), 'Move the map so the pin is on the bathroom.', ll => {
    const prev = markDraft && !markDraft.id ? markDraft : null;
    markDraft = { id: null, desc: '', floor: '', g: 'u', single: false, note: '', ...prev, ll, b: prev && prev.b !== nearBuilding(prev.ll) ? prev.b : nearBuilding(ll) };
    openMarkForm();
  });
}
function openMarkForm() {
  const d = markDraft, opts = Object.entries(B).sort((a, b) => a[1].n.localeCompare(b[1].n));
  const gl = [['m', 'Men’s'], ['w', 'Women’s'], ['all', 'All-gender'], ['u', 'Not sure']];
  $('#markBody').innerHTML = `<button class="x" data-closemark aria-label="Close">✕</button>
 <h2>${d.id ? 'Edit marked bathroom' : 'Mark a bathroom'}</h2>
 <p class="note" style="margin:4px 0 0">Saved on this device only. Only you can see it.</p>
 <form id="markForm" class="markform" novalidate>
  <label class="lbl" for="mkB">Building</label>
  <select id="mkB">${opts.map(([k, b]) => `<option value="${k}" ${d.b === k ? 'selected' : ''}>${esc(b.n)}</option>`).join('')}<option value="other" ${d.b === 'other' ? 'selected' : ''}>Other / not listed</option></select>
  <label class="lbl" for="mkDesc">Description (required)</label>
  <input type="text" id="mkDesc" maxlength="${LIM.desc}" required placeholder="e.g. 2nd floor by the elevator" value="${esc(d.desc)}" autocomplete="off">
  <p class="note" id="mkErr" hidden style="color:var(--redtx);margin:2px 0 0"></p>
  <label class="lbl" for="mkFloor">Floor (optional)</label>
  <input type="text" id="mkFloor" maxlength="${LIM.floor}" value="${esc(d.floor)}" autocomplete="off" style="max-width:200px">
  <fieldset class="mkg"><legend class="lbl">Gender</legend>${gl.map(([k, l]) => `<label><input type="radio" name="mkG" value="${k}" ${d.g === k ? 'checked' : ''}> ${l}</label>`).join('')}</fieldset>
  <label class="mkchk"><input type="checkbox" id="mkSingle" ${d.single ? 'checked' : ''}> Single-user room</label>
  <label class="lbl" for="mkNote">Note (optional)</label>
  <textarea id="mkNote" maxlength="${LIM.note}" rows="3">${esc(d.note)}</textarea>
  <div class="row2" style="margin-top:14px"><button class="btn red" type="submit">Save</button>${d.id ? '' : '<button class="btn ghost" type="button" data-markback>Back</button>'}<button class="btn ghost" type="button" data-closemark>Cancel</button></div>
 </form>`;
  if (!$('#markDlg').open) $('#markDlg').showModal();
  setTimeout(() => $('#mkDesc')?.focus(), 50);
}
// Current form values on top of the draft (used by Save and Back).
const readMarkForm = d => ({ ...d, b: $('#mkB').value, desc: clip($('#mkDesc').value, LIM.desc), floor: clip($('#mkFloor').value, LIM.floor),
  g: document.querySelector('input[name=mkG]:checked')?.value || 'u', single: $('#mkSingle').checked, note: clip($('#mkNote').value, LIM.note) });
function saveMarkForm() {
  const { b, desc, floor, g, single, note } = readMarkForm(markDraft);
  if (!desc) { const e = $('#mkErr'); e.hidden = false; e.textContent = 'Enter a description.'; $('#mkDesc').focus(); return; }
  const v = { b, desc, floor, g, single, note };
  let id = markDraft.id;
  if (id) {
    const i = S.marks.findIndex(m => m.id === id); if (i < 0) return;
    S.marks[i] = cleanMark({ ...S.marks[i], ...v, edited: Date.now() });
  } else {
    do id = 'u_' + Math.random().toString(36).slice(2, 10); while (SP[id]);
    S.marks.push(cleanMark({ id, campus: cur.campus, ll: markDraft.ll, at: Date.now(), ...v }));
  }
  persist(); markDraft = null; $('#markDlg').close();
  marksChanged();
  selectSpot(id, false);
  toast('Saved on this device.');
}
function marksChanged() { syncMarks(); if (M) M.setSpots(campusSpots()); if (cur.view === 'home') { renderSel(); renderList(); } else render(); }
function editMark(id) { const m = S.marks.find(x => x.id === id); if (!m) return; markDraft = { ...m }; openMarkForm(); }
function moveMark(id) {
  const m = S.marks.find(x => x.id === id); if (!m) return;
  startPlace(m.ll, 'Move the map so the pin is on the new spot.', ll => {
    const i = S.marks.findIndex(x => x.id === id); if (i < 0) return;
    S.marks[i] = cleanMark({ ...S.marks[i], ll, edited: Date.now() }); persist();
    if (routeInfo && routeInfo.id === id) { routeInfo = null; M.clearRoute(); }
    marksChanged(); selectSpot(id, false); toast('Pin moved.');
  });
}
function deleteMark(id) {
  const m = S.marks.find(x => x.id === id); if (!m) return;
  if (!confirm('Delete this marked bathroom? Its rating and list entries will also be removed.')) return;
  S.marks = S.marks.filter(x => x.id !== id);
  delete S.ratings[id];
  for (const l of S.lists) l.items = l.items.filter(it => it.spot !== id);
  persist();
  if (cur.sel === id) selectSpot(null);
  marksChanged(); if (M) M.refreshPins();
  toast('Marked bathroom deleted.');
}

/* ---------------- spot rating modal ---------------- */
let D = null, curSpot = null;
function openSpot(id) { const s = SP[id]; if (!s) return; curSpot = id; const r = S.ratings[id]; D = r ? clone(r) : { score: 0, subs: {}, note: '', public: false, text: '', tags: [] }; D.subs = D.subs || {}; D.tags = D.tags || []; renderSpot(); $('#dlg').showModal(); }
function renderSpot() {
  const s = SP[curSpot], r = S.ratings[curSpot]; const inLists = S.lists.filter(l => l.items.some(i => i.spot === curSpot));
  $('#dlgBody').innerHTML = `<button class="x" data-close aria-label="Close">✕</button>
 <div class="mhead"><div><span class="bld">${bldLine(s)}</span><h2>${esc(s.name)}</h2>${s.quirk ? `<p class="scrib" style="margin:4px 0">${esc(qq(s.quirk))}</p>` : ''}${badges(s) ? `<span class="meta">${badges(s)}</span>` : ''}</div><div id="mm">${mascot(mood(D.score), 110)}</div></div>
 <div class="sec"><h3>Your rating ${r ? `<span class="note" style="font-family:Nunito">· ${r.visits || 1} visit${(r.visits || 1) > 1 ? 's' : ''}</span>` : ''}</h3>${bubbles('score', D.score, true)}<div class="blbl" id="lbl-score">${D.score ? esc(LBL[D.score]) : 'Tap a number to rate.'}</div>
 <details ${Object.keys(D.subs).length ? 'open' : ''}><summary style="cursor:pointer;font-weight:800">Detailed scores (optional)</summary><div class="subs">${SUBS.map(([k, l]) => `<div class="row"><span>${l}</span>${bubbles(k, D.subs[k] || 0)}</div>`).join('')}</div></details>
 <label class="lbl" for="note" style="margin-top:12px">Private note</label><textarea id="note" maxlength="300" placeholder="Add a note…">${esc(D.note)}</textarea></div>
 <p class="note" style="margin:0">Ratings are saved on this device only.</p>
 <div class="sec row2"><button class="btn red" data-save>Save</button>${r ? `<button class="btn ghost sm" data-again>🔁 Log another visit</button><button class="btn ghost sm" data-forget>Delete rating</button>` : ''}</div>
 <div class="sec"><h3>Lists</h3><div class="row2">${inLists.map(l => `<span class="chip on">${esc(l.name)}</span>`).join('')}<select id="addList" style="width:auto"><option value="">➕ Add to a list…</option>${S.lists.filter(l => !l.items.some(i => i.spot === curSpot)).map(l => `<option value="${S.lists.indexOf(l)}">${esc(l.name)}</option>`).join('')}<option value="new">✨ New list…</option></select></div>
 <form id="mNewList" class="row2" style="margin-top:8px" hidden><input type="text" id="mNewName" maxlength="40" placeholder="List name" style="max-width:260px" aria-label="New list name"><button class="btn sm" type="submit">Create + add</button></form></div>`;
}
function saveSpot() {
  if (!D.score) { toast('Pick a rating first.'); return false; }
  const old = S.ratings[curSpot]; D.note = $('#note').value; const rt = $('#rtext'); if (rt) D.text = rt.value;
  S.ratings[curSpot] = { ...D, visits: old ? old.visits || 1 : 1, history: [...((old && old.history) || []), { s: D.score, at: Date.now() }].slice(-20), last: Date.now() };
  persist();
  if (D.score === 10) boom(36); else if (D.score <= 2) boom(14, ['🤢', '💨', '🪠']); else boom(10, ['✨', '💩']);
  toast('Rating saved.');
  return true;
}
function afterChange() { if (M && cur.view === 'home') { M.refreshPins(); renderSel(); renderList(); } else if (cur.view !== 'home') render(); }

/* ---------------- email gate (only for lists) ---------------- */
let pending = null, emailState = 'ask', emailDomain = '', pendingEmail = '';
function requireEmail(next) { if (S.email) return next(); pending = next; emailState = 'ask'; renderEmail(); $('#emailDlg').showModal(); setTimeout(() => $('#em')?.focus(), 50); }
function renderEmail() {
  $('#emailBody').innerHTML = `<button class="x" data-close-email aria-label="Close">✕</button>` + (emailState === 'ask'
    ? `<div style="text-align:center">${mascot('happy', 90)}</div><h2 style="text-align:center">Sign in</h2><p style="text-align:center" class="scrib">Enter your school email to save your lists.</p>
 <form id="emailForm"><label class="lbl" for="em">School email</label><input type="email" id="em" required placeholder="you@usc.edu" autocomplete="email"><p class="note" id="emErr" hidden style="color:var(--redtx)"></p><button class="btn red" style="margin-top:12px;width:100%;justify-content:center" type="submit">Continue</button></form><p class="note" style="text-align:center">Prototype: no magic link yet. @usc.edu emails go straight to USC.</p>`
    : `<h2>${esc(emailDomain)} isn’t supported yet</h2><p class="scrib">Pick a campus:</p><div class="campuses">${CAMPUSES.map(c => `<button class="card campus" data-pickc="${c.slug}" ${c.live ? '' : 'disabled'}><h3>${esc(c.name)}</h3><div class="sw">${c.colors.map(x => `<i style="background:${x}"></i>`).join('')}</div><div class="scrib" style="color:var(--redtx)">${esc(c.tag)}</div></button>`).join('')}</div><button class="btn ghost sm" style="margin-top:14px" data-back>← Use a different email</button>`);
}
function finishSignIn(email, slug) {
  S.email = email; S.handle = S.handle || genHandle();
  if (!S.lists.length) S.lists = [{ id: 'top5', name: 'Top 5', items: [] }, { id: 'backup', name: 'Backups', items: [] }, { id: 'never', name: 'Avoid', items: [] }];
  persist(); $('#emailDlg').close(); boom(20);
  const c = CAMPUSES.find(x => x.slug === slug);
  toast(slug === 'usc' && emailDomain.endsWith('usc.edu') ? 'Signed in with your USC email.' : 'Welcome to ' + c.name + ', ' + S.handle + '!');
  const go = pending; pending = null;
  if (cur.campus !== slug) location.hash = slug + (cur.view === 'lists' ? '-lists' : ''); else render();
  if (go) go();
}
function addToList(spotId, v, onNew) {
  requireEmail(() => {
    if (v === 'new' || !S.lists[+v]) { onNew(); return; }
    S.lists[+v].items.push({ spot: spotId, note: '' }); persist(); afterChange(); if ($('#dlg').open) renderSpot();
    toast('Added to ' + S.lists[+v].name + '.');
  });
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a,[data-spot],[data-pick],[data-showmark]'); if (!t) return; const d = t.dataset;
  if (d.campus) { location.hash = d.campus; return; }
  if (d.chip) {
    cur.chip = d.chip; document.querySelectorAll('[data-chip]').forEach(x => x.classList.toggle('on', x.dataset.chip === d.chip)); M.refreshPins(); renderList();
    if (!isWide() && t.closest('#panel')) { if (cur.sheet === 'peek') setSheet('half'); scrollPanelTo('.chips'); }
    return;
  }
  if ('locate' in d || t.id === 'locBtn') { M.locate(); return; }
  if ('teleport' in d) { M.teleport(campus().landmark.lngLat); toast('Using ' + campus().landmark.name + ' as your location.'); return; }
  if ('reallocate' in d) { M.stopDemo(); return; }
  if ('retrymap' in d) { M.retryStyle(); return; }
  if (t.id === 'goBtn') { gottaGo(); return; }
  if ('mark' in d) { newMark(); return; }
  if ('placeok' in d) { if (!placing) return; const ll = M.viewCenter(), done = placing.done; endPlace(); done(ll); return; }
  if ('placecancel' in d) { endPlace(true); return; }
  if ('closemark' in d) { markDraft = null; $('#markDlg').close(); return; }
  if ('markback' in d) { if (!markDraft || markDraft.id) return; markDraft = readMarkForm(markDraft); $('#markDlg').close(); newMark(markDraft.ll); return; }
  if ('editmark' in d) { editMark(cur.sel); return; }
  if ('movemark' in d) { moveMark(cur.sel); return; }
  if ('delmark' in d) { deleteMark(cur.sel); return; }
  if (d.showmark) { pendingSel = d.showmark; location.hash = cur.campus; return; }
  if (t.id === 'handle') { setSheet(cur.sheet === 'peek' ? 'half' : cur.sheet === 'half' ? 'full' : 'peek'); return; }
  if (d.pick) { selectSpot(d.pick); return; }
  if ('unsel' in d) { selectSpot(null); return; }
  if ('routeme' in d) { routeMe(cur.sel); return; }
  if (d.rate) { openSpot(d.rate); return; }
  if ('close' in d) { $('#dlg').close(); return; }
  if ('closeEmail' in d) { pending = null; $('#emailDlg').close(); return; }
  if (t.classList.contains('bub')) {
    const g = t.closest('.bubs'), n = +d.n; setBubs(g, n); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
    if (g.dataset.k === 'score') { D.score = n; $('#lbl-score').textContent = LBL[n]; $('#mm').innerHTML = mascot(mood(n), 110); if (n === 10) boom(12); } else D.subs[g.dataset.k] = n;
    return;
  }
  if ('save' in d) { if (saveSpot()) { $('#dlg').close(); afterChange(); } return; }
  if ('again' in d) { const r = S.ratings[curSpot]; r.visits = (r.visits || 1) + 1; r.last = Date.now(); persist(); toast('Visit #' + r.visits + ' logged.'); boom(8, ['💩']); renderSpot(); return; }
  if ('forget' in d) { delete S.ratings[curSpot]; persist(); $('#dlg').close(); afterChange(); toast('Rating deleted.'); return; }
  if (d.tag) { const i = D.tags.indexOf(d.tag); i < 0 ? D.tags.push(d.tag) : D.tags.splice(i, 1); t.classList.toggle('on'); return; }
  if (d.spot) { e.preventDefault(); openSpot(d.spot); return; }
  if (t.id === 'startList') { requireEmail(() => {}); return; }
  if (d.dellist !== undefined) { const i = +d.dellist; if (confirmDel === i) { S.lists.splice(i, 1); confirmDel = null; persist(); } else { confirmDel = i; setTimeout(() => { if (confirmDel === i) { confirmDel = null; render(); } }, 4000); } render(); return; }
  if (d.mv) { const li = +t.closest('[data-list]').dataset.list, i = +d.i, j = i + +d.mv; const it = S.lists[li].items; if (j < 0 || j >= it.length) return; [it[i], it[j]] = [it[j], it[i]]; persist(); render(); return; }
  if (d.rm !== undefined) { const li = +t.closest('[data-list]').dataset.list; S.lists[li].items.splice(+d.rm, 1); persist(); render(); return; }
  if (d.pickc) { finishSignIn(pendingEmail, d.pickc); return; }
  if ('back' in d) { emailState = 'ask'; renderEmail(); return; }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'emailForm') {
    const v = $('#em').value.trim().toLowerCase(), err = $('#emErr');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { err.hidden = false; err.textContent = 'Enter a valid email address.'; return; }
    pendingEmail = v; emailDomain = v.split('@')[1];
    const c = CAMPUSES.find(x => x.live && x.domains.some(dm => emailDomain === dm || emailDomain.endsWith('.' + dm)));
    if (c) finishSignIn(v, c.slug); else { emailState = 'pick'; renderEmail(); }
    return;
  }
  if (f.id === 'markForm') { saveMarkForm(); return; }
  if (f.id === 'newList') { const n = $('#newListName').value.trim(); if (!n) return toast('Name your list first.'); S.lists.push({ id: 'l' + Date.now(), name: n, items: [] }); persist(); render(); toast('List created.'); return; }
  if (f.id === 'mNewList') { const n = $('#mNewName').value.trim(); if (!n) return; S.lists.push({ id: 'l' + Date.now(), name: n, items: [{ spot: curSpot, note: '' }] }); persist(); renderSpot(); afterChange(); toast('Added to ' + n + '.'); return; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'sort') { cur.sort = t.value; render(); return; }
  if (t.id === 'addList') { const v = t.value; t.value = ''; if (!v) return; addToList(curSpot, v, () => { const f = $('#mNewList'); if (f) { f.hidden = false; $('#mNewName').focus(); } }); return; }
  if (t.id === 'selAdd') { const v = t.value; t.value = ''; if (!v) return; const id = cur.sel; addToList(id, v, () => openSpot(id)); return; }
  if (t.dataset.addto !== undefined && t.value) { S.lists[+t.dataset.addto].items.push({ spot: t.value, note: '' }); persist(); render(); return; }
  if (t.dataset.note !== undefined) { const li = +t.closest('[data-list]').dataset.list; S.lists[li].items[+t.dataset.note].note = t.value; persist(); return; }
});
// Phones: the peek sheet is too short for search results, so open it when the user starts searching or filtering.
function scrollPanelTo(sel) {
  const go = () => { const p = $('#panel'), el = p?.querySelector(sel); if (el) p.scrollTo({ top: Math.max(0, el.offsetTop - ($('#handle')?.offsetHeight || 0)) }); };
  requestAnimationFrame(go); setTimeout(go, 330); // again once the height transition is done
}
document.addEventListener('focusin', e => {
  if (e.target.id !== 'q' || isWide() || !e.target.closest('#panel')) return;
  if (cur.sheet !== 'full') setSheet('full');
  scrollPanelTo('.psearch');
});
document.addEventListener('input', e => { if (e.target.id === 'q') { cur.q = e.target.value; M.refreshPins(); renderList(); } });
document.addEventListener('mouseover', e => { const b = e.target.closest('.bub'); if (!b) return; const g = b.closest('.bubs'), n = +b.dataset.n; g.classList.add('previewing'); g.querySelectorAll('.bub').forEach(x => x.classList.toggle('pv', +x.dataset.n <= n)); if (g.dataset.k === 'score') $('#lbl-score').textContent = n + ' · ' + LBL[n]; });
document.addEventListener('mouseout', e => { const g = e.target.closest('.bubs'); if (!g || g.contains(e.relatedTarget)) return; g.classList.remove('previewing'); g.querySelectorAll('.pv').forEach(x => x.classList.remove('pv')); if (g.dataset.k === 'score' && D) $('#lbl-score').textContent = D.score ? LBL[D.score] : 'Tap a number to rate.'; });
document.addEventListener('keydown', e => {
  const b = e.target.closest?.('.bub');
  if (b && ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) { e.preventDefault(); const g = b.closest('.bubs'); const n = Math.min(10, Math.max(1, +b.dataset.n + (e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : -1))); const nb = g.querySelector(`[data-n="${n}"]`); nb.focus(); nb.click(); return; }
  const p = e.target.closest?.('.rrow'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); p.click(); }
  if (e.key === 'Escape' && placing && !document.querySelector('dialog[open]')) endPlace(true);
});
// swipe the bottom sheet
let sy = null;
document.addEventListener('pointerdown', e => { if (e.target.closest('#handle')) sy = e.clientY; });
document.addEventListener('pointerup', e => { if (sy == null) return; const dy = e.clientY - sy; sy = null; if (Math.abs(dy) < 30) return; const order = ['peek', 'half', 'full']; const i = order.indexOf(cur.sheet); setSheet(order[Math.max(0, Math.min(2, i + (dy < 0 ? 1 : -1)))]); e.preventDefault(); });
// drag to reorder list items
let drag = null;
document.addEventListener('dragstart', e => { const li = e.target.closest?.('li[data-i]'); if (!li) return; drag = { l: +li.closest('[data-list]').dataset.list, i: +li.dataset.i }; li.classList.add('drag'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'x'); } catch {} });
document.addEventListener('dragover', e => { const li = e.target.closest?.('li[data-i]'); if (!li || !drag) return; e.preventDefault(); document.querySelectorAll('li.over').forEach(x => x.classList.remove('over')); li.classList.add('over'); });
document.addEventListener('drop', e => { const li = e.target.closest?.('li[data-i]'); if (!li || !drag) return; e.preventDefault(); const l = +li.closest('[data-list]').dataset.list; if (l === drag.l) { const it = S.lists[l].items; const [m] = it.splice(drag.i, 1); it.splice(+li.dataset.i, 0, m); persist(); } drag = null; render(); });
document.addEventListener('dragend', () => { drag = null; document.querySelectorAll('.drag,.over').forEach(x => x.classList.remove('drag', 'over')); });

route();
