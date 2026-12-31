/* AutoHDR concept: tool pages + live feed, built around one idea: every photo develops from its blueprint. Data: window.D (from the AutoHDR designer kit). */
(() => {
const D = window.D;
const ROOT = document.documentElement.dataset.root || '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const M = s => s ? (/^(blob:|data:|https?:)/.test(s) ? s : ROOT + s) : '';
const GRAY = new Set(["c09-01.jpg", "cp2-input.jpg", "i15-030.jpg", "i18-004.jpg", "i18-009.jpg", "i20-027.jpg", "m20-027.jpg", "p09-002.jpg", "ti06-13.jpg", "ti10-22.jpg"]);
const BP = s => s && !/^(blob:|data:)/.test(s) ? 'bp/' + s.split('/').pop() : s;
const NOW = new Date(new Date(D.now).getTime() + 3600e3);
const DAY = 864e5;
const TYPES = { 'photo-models': 'Photo model', 'photo-presets': 'Photo preset', 'video-presets': 'Video preset', 'video-templates': 'Video template' };
const TYPEP = { 'photo-models': 'Photo models', 'photo-presets': 'Photo presets', 'video-presets': 'Video presets', 'video-templates': 'Video templates' };
const TYPED = { 'photo-models': 'Edit every photo in a shoot with one consistent look.', 'photo-presets': 'Turn one finished photo into a scene: twilight, construction, a new sky.', 'video-presets': 'A short clip made from a few photos, in a set order.', 'video-templates': 'A full vertical tour from your listing photos, cut to music.' };
const I = (p, f) => `<svg class="ico${f ? ' f' : ''}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = {
  heart: I('<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>'),
  share: I('<path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>'),
  star: I('<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/>', 1),
  remix: I('<path d="M4 12a8 8 0 0113.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 01-13.7 5.6L4 15.3M4 20v-4.7h4.7"/>'),
  feed: I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8.5v7l5.5-3.5z"/>'),
  tools: I('<path d="M4 20L15 9m2-5v3m-1.5-1.5h3M19 11v2m-1-1h2M9 4v2M8 5h2"/>'),
  trophy: I('<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4v1a4 4 0 004 4m8-5h4v1a4 4 0 01-4 4M12 13v4m-4 3h8l-1-3H9z"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  upload: I('<path d="M12 16V4m0 0L7 9m5-5l5 5M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>'),
  play: I('<path d="M7 4.5v15l12-7.5z"/>', 1),
  mute: I('<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6m0-6l-4 6"/>'),
  vol: I('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
  x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  eye: I('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  filter: I('<path d="M4 6h16M7 12h10M10 18h4"/>'),
  alert: I('<path d="M12 8v5m0 3.5v.01M10.3 3.8L2.6 17.5A2 2 0 004.3 20.5h15.4a2 2 0 001.7-3L13.7 3.8a2 2 0 00-3.4 0z"/>'),
  user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  rec: I('<rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="15" r="2.5"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
  download: I('<path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16"/>'),
  copy: I('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>'),
  swap: I('<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'),
  lines: I('<path d="M3 21l6-8 4 5 3-4 5 7M3 3h18v18H3z"/>')
};

/* ---------- data ---------- */
D.tools.forEach(t => t.inputs.forEach(x => { if (t.type === 'photo-presets') x.n = x.n.replace(/finished/i, 'edited'); }));
const TOOL = Object.fromEntries(D.tools.map(t => [t.id, t]));
const A = D.assets;
const SHOOT = Object.fromEntries(D.shoots.map(s => [s.id, s]));
const KEY = 'ahdr-develop';
const S = (() => { const d = { likes: {}, rates: {}, mine: [], xp: 140, streak: 4, day: '', today: 0, fol: {} }; try { return Object.assign(d, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return d; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const todayKey = NOW.toISOString().slice(0, 10);
if (S.day !== todayKey) { S.day = todayKey; S.today = 0; save(); }
const GOAL = 5;

const toolOf = p => p.tool || (p.a && A[p.a] ? A[p.a].t : null);
const allPosts = () => S.mine.concat(D.posts);
const POSTS = () => Object.fromEntries(allPosts().map(p => [p.id, p]));
const hue = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const likes = p => p.l + (S.likes[p.id] ? 1 : 0);
const nRates = p => 12 + (p.l % 20);
const rating = p => { const m = S.rates[p.id]; return m ? (p.r * nRates(p) + m) / (nRates(p) + 1) : p.r; };
const age = p => (NOW - new Date(p.at)) / DAY;
const recs = p => p.mine ? 0 : (hue(p.id) % 9) + Math.floor(p.l / 90);
const points = p => likes(p) + Math.round(rating(p) * 10) + recs(p) * 5;
const thumb = a => a ? (a.v ? a.o.poster : a.o.src) : '';
function postAssets(p) { if (p.ty === 'shoot') return (SHOOT[p.s]?.a || []).map(id => A[id]).filter(Boolean); if (p.mineAssets) return p.mineAssets.map(id => A[id]).filter(Boolean); return p.a && A[p.a] ? [A[p.a]] : []; }
function ago(at) { const d = (NOW - new Date(at)) / 1000; if (d < 90) return 'just now'; if (d < 3600) return Math.floor(d / 60) + 'm ago'; if (d < 86400) return Math.floor(d / 3600) + 'h ago'; if (d < 86400 * 7) return Math.floor(d / 86400) + 'd ago'; return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
const authorPts = {}; for (const p of D.posts) authorPts[p.au] = (authorPts[p.au] || 0) + points(p);
const level = name => name === 'You' ? Math.floor(S.xp / 100) + 1 : Math.min(60, Math.floor(Math.sqrt((authorPts[name] || 0) / 16)) + 1);
const lvl = n => `<span class="lvl" title="Level">Lv ${level(n)}</span>`;
function av(name, cls = '') { const h = hue(name); const pal = [['#30d4f1', '#96effe'], ['#4dffbf', '#30d4f1'], ['#ffd27a', '#ff9f7a'], ['#96effe', '#b9a7ff'], ['#7af0c8', '#d5ff8a']][h % 5]; const ini = name === 'You' ? 'Y' : name.split(' ').map(w => w[0]).slice(0, 2).join(''); return `<span class="av ${cls}" style="background:linear-gradient(135deg,${pal[0]},${pal[1]})" aria-hidden="true">${esc(ini)}</span>`; }
const firstPost = {}; D.posts.slice().sort((a, b) => new Date(a.at) - new Date(b.at)).forEach(p => { firstPost[p.au] ??= p.id; });
function toolStats(id) { const ps = allPosts().filter(p => toolOf(p) === id); const r = ps.length ? ps.reduce((s, p) => s + rating(p), 0) / ps.length : 4.6; return { n: ps.length, r }; }

/* The darkroom: posts from the last 24 hours develop as members rate them. 10 ratings and they're in the live feed. */
const NEED = 10;
const isFresh = p => p.mine ? !p.devd : age(p) < 1;
const devCount = p => p.mine ? (p.dc || 0) : Math.min(NEED, [2, 3, 4, 5, 6, 9][hue(p.id) % 6] + (S.rates[p.id] ? 1 : 0));
const developing = p => isFresh(p) && devCount(p) < NEED;

/* ---------- media helpers ---------- */
function dv(a, { p = 100, cls = '', src, bp, alt, lazy = true, edge = true, dev = false } = {}) {
  const s = src || thumb(a), b = bp || BP(s);
  if (p >= 100 && !dev && !cls) return `<div class="dv plain"><img class="ph" src="${M(s)}" alt="${esc(alt ?? a?.o?.alt ?? '')}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" onload="this.classList.add('ok')"></div>`;
  return `<div class="dv ${cls}" style="--p:${p}%"><img class="bp" src="${M(b)}" alt="" ${lazy ? 'loading="lazy"' : ''} decoding="async"><img class="ph" src="${M(s)}" alt="${esc(alt ?? a?.o?.alt ?? '')}" ${lazy ? 'loading="lazy"' : ''} decoding="async">${edge ? '<i class="edge"></i>' : ''}</div>`;
}
const seen = new Set();
const devIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; devIO.unobserve(e.target); develop(e.target, +(e.target.dataset.to || 100)); }), { rootMargin: '0px 0px -12% 0px' });
function develop(el, to = 100, dur) {
  const imgs = $$('img', el);
  Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => { }) : 0)).then(() => {
    el.classList.add('anim', 'dev'); if (dur) el.style.transitionDuration = dur + 'ms';
    requestAnimationFrame(() => requestAnimationFrame(() => el.style.setProperty('--p', to + '%')));
    setTimeout(() => el.classList.remove('dev'), (dur || 1300) + 100);
  });
}
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function watchDevelop(root) {
  $$('.dv[data-in]', root).forEach(el => { const k = el.dataset.in; if (RM || seen.has(k)) { el.style.setProperty('--p', (el.dataset.to || 100) + '%'); return; } seen.add(k); el.style.setProperty('--p', '0%'); devIO.observe(el); });
}
const vIO = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && e.intersectionRatio > .5) v.play().catch(() => { }); else v.pause(); }), { threshold: [0, .5, .9] });
function autoVideos(root) { $$('video[data-auto]', root).forEach(v => { vIO.observe(v); v.addEventListener('playing', () => v.classList.add('on'), { once: true }); }); cleaners.push(() => $$('video[data-auto]', root).forEach(v => vIO.unobserve(v))); }

/* ---------- shell ---------- */
const app = $('#app');
let cleaners = [];
function ringSVG() { const c = 2 * Math.PI * 12, k = Math.min(1, S.today / GOAL); return `<svg viewBox="0 0 30 30" aria-hidden="true"><circle class="bg" cx="15" cy="15" r="12"/><circle class="fg" cx="15" cy="15" r="12" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - k)}"/></svg>`; }
function shell() {
  document.body.insertAdjacentHTML('afterbegin', `<canvas id="sky" aria-hidden="true"></canvas><div class="glow" aria-hidden="true"></div><div class="facebox">Your face here</div>
  <header class="hd"><a class="brand" href="#feed" aria-label="AutoHDR live feed"><img src="${ROOT}brand/logo.png" alt="">AutoHDR</a>
  <nav class="nav" aria-label="Main"><a href="#feed" data-r="feed">Live</a><a href="#tools" data-r="tools">Tools</a><a href="#leaders" data-r="leaders">Leaderboard</a><a href="#story" data-r="story">Case study</a></nav>
  <div class="hd-r"><button class="ring" id="ring" aria-label="Your darkroom goal and level">${ringSVG()}<span><b id="rn">${Math.min(S.today, GOAL)}/${GOAL}</b> developed today</span></button><a class="btn mint sm" href="#tools">${ICON.upload}Start editing</a></div></header>
  <nav class="tabs" aria-label="Tabs"><a href="#feed" data-r="feed">${ICON.feed}Live</a><a href="#tools" data-r="tools">${ICON.tools}Tools</a><a class="plus" href="#tools" aria-label="Start editing"><span>${ICON.plus}</span></a><a href="#leaders" data-r="leaders">${ICON.trophy}Top</a><a href="#me" data-r="me" id="metab">${ICON.user}You</a></nav>`);
  $('#ring').onclick = meSheet; $('#metab').onclick = e => { e.preventDefault(); meSheet(); };
  sky();
}
function updRing() { const r = $('#ring'); if (r) { r.querySelector('svg').outerHTML = ringSVG(); $('#rn').textContent = `${Math.min(S.today, GOAL)}/${GOAL}`; } }
function setNav(r) { $$('[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === r)); }
function toast(t) { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); }
function xp(n, el) { S.xp += n; save(); if (!el) return; const r = el.getBoundingClientRect(); const d = document.createElement('div'); d.className = 'xp'; d.textContent = '+' + n + ' XP'; d.style.left = r.right + 6 + 'px'; d.style.top = r.top + r.height / 2 - 10 + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1200); }

/* ---------- router ---------- */
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
addEventListener('hashchange', render);
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'cover';
  cleaners.forEach(f => { try { f(); } catch (e) { } }); cleaners = [];
  $$('video').forEach(v => v.pause()); $$('.scrim,.dr').forEach(x => x.remove());
  document.body.classList.remove('recmode', 'tool', 'reelmode');
  let r = 'feed';
  if (h.startsWith('tool-') && TOOL[h.slice(5)]) { r = 'tools'; toolPage(TOOL[h.slice(5)]); }
  else if (h.startsWith('post-')) { r = 'feed'; postPage(h.slice(5)); }
  else if (h.startsWith('examples-') && TOOL[h.slice(9)]) { F = { ...F0, tool: h.slice(9) }; feedPage(); }
  else if (h === 'tools' || h.startsWith('tools-')) { r = 'tools'; toolsPage(h.slice(6)); }
  else if (h === 'leaders') { r = 'leaders'; leadersPage(); }
  else if (h === 'story') { r = 'story'; storyPage(); }
  else if (h === 'cover') { r = 'cover'; coverPage(); }
  else if (h.startsWith('u-')) { r = 'leaders'; profilePage(h.slice(2)); }
  else if (h === 'me' || h === 'you') { r = 'leaders'; profilePage('You'); }
  else if (h === 'darkroom') { feedPage(); darkroom(); }
  else { if (F.tool) F.tool = null; feedPage(); }
  setNav(r); scrollTo(0, 0);
  document.title = { tools: 'Tools · AutoHDR', leaders: 'Leaderboard · AutoHDR', story: 'Case study · AutoHDR' }[r] || 'Live · AutoHDR';
}

/* ================= FEED ================= */
const F0 = { kind: 'all', tool: null, time: 'all', minR: 0, sort: 'hot' };
let F = { ...F0 };
const hot = p => (likes(p) + rating(p) * 30 + recs(p) * 12) / Math.pow(age(p) + 2, 1.1);
function feedList() {
  let ps = allPosts().filter(p => postAssets(p).length && !developing(p));
  const isV = p => postAssets(p)[0]?.v && !(p.ty === 'shoot' && postAssets(p).length > 1 && !p.mine);
  if (F.kind === 'shoot') ps = ps.filter(p => p.ty === 'shoot' && !isV(p) && postAssets(p).length > 1);
  else if (F.kind === 'photo') ps = ps.filter(p => p.ty !== 'shoot' && !isV(p));
  else if (F.kind === 'video') ps = ps.filter(isV);
  if (F.tool) ps = ps.filter(p => toolOf(p) === F.tool || (p.ty === 'shoot' && postAssets(p).some(a => a.t === F.tool)));
  const win = { day: 1, week: 7, month: 31 }[F.time]; if (win) ps = ps.filter(p => age(p) <= win || p.mine);
  if (F.minR) ps = ps.filter(p => rating(p) >= F.minR);
  const k = F.sort === 'new' ? p => -age(p) : F.sort === 'top' ? p => points(p) : hot;
  ps.sort((a, b) => (b.mine ? 1 : 0) - (a.mine ? 1 : 0) || k(b) - k(a));
  const dup = new Set(); return ps.filter(p => { const key = p.ty === 'shoot' ? p.s + p.au : p.mine ? p.id : p.a; if (dup.has(key)) return false; dup.add(key); return true; });
}
const trayList = () => allPosts().filter(p => isFresh(p) && postAssets(p).length).sort((a, b) => (b.mine ? 1 : 0) - (a.mine ? 1 : 0) || (developing(b) - developing(a)) || devCount(b) - devCount(a));
let shown = 18;
const REEL = () => matchMedia('(max-width: 700px)').matches && !F.tool;
function feedPage() {
  shown = 18; document.body.classList.toggle('reelmode', REEL());
  const tray = trayList(), dev = tray.filter(developing), t = F.tool && TOOL[F.tool];
  const nToday = allPosts().filter(p => age(p) < 1).length;
  const hp = !t && heroPost(), ha = hp && postAssets(hp)[0], ht = hp && TOOL[toolOf(hp)];
  app.innerHTML = `${hp ? `<section class="hero" aria-label="Today’s top edit">${dv(ha, { p: RM ? 100 : 0, lazy: false, dev: true, alt: ha.o.alt, bp: 'bp2/' + ha.o.src.split('/').pop() })}<div class="hero-in wrap">
    <a class="credit" href="#u-${encodeURIComponent(hp.au)}">${av(hp.au)}<span><b>${esc(hp.au)}</b> · ${esc(ht?.name || '')} · today’s top edit</span></a>
    <h1>Every edit on AutoHDR, live.</h1>
    <a class="btn white lg" href="#tool-${ht?.id}" data-remix="${hp.id}">${ICON.remix}Recreate this look</a></div><span class="cue" aria-hidden="true"></span></section>` : ''}
  <div class="wrap">${t ? `<div class="fhead"><div><span class="tag">${TYPES[t.type]} by ${esc(t.by)}</span><h1 style="margin-top:8px">Made with ${esc(t.name)}</h1><p class="sub">Every post below used this exact ${TYPES[t.type].toLowerCase()}.</p></div><a class="btn mint" href="#tool-${t.id}">${ICON.remix}Use ${esc(t.name)}</a></div>` : ''}
  ${!t && !REEL() ? trayHTML(tray, dev) : ''}
  <div class="bar" role="toolbar" aria-label="Feed filters"><div class="seg" role="tablist" aria-label="What to show">${[['all', 'All'], ['photo', 'Photos'], ['video', 'Videos'], ['shoot', 'Shoots']].map(([k, l]) => `<button role="tab" aria-selected="${F.kind === k}" class="${F.kind === k ? 'on' : ''}" data-k="${k}">${l}</button>`).join('')}</div>
    <span class="sp"></span><button class="btn sm" id="fb">${ICON.filter}Filter${nFilters() ? ` · ${nFilters()}` : ''}</button>
    <label class="sr" for="sort">Sort</label><select class="sel" id="sort"><option value="hot">Trending</option><option value="new">Newest</option><option value="top">Top rated</option></select></div>
  <div class="active">${activeChips()}</div>
  <div class="${REEL() ? 'reel' : 'grid'}" id="grid"></div><div class="more" id="more"></div></div>`;
  $('#sort').value = F.sort;
  $$('.seg [data-k]').forEach(b => b.onclick = () => { F.kind = b.dataset.k; feedPage(); if (REEL()) requestAnimationFrame(() => $('#grid .slide')?.scrollIntoView({ block: 'start' })); });
  $('#sort').onchange = e => { F.sort = e.target.value; fillGrid(true); };
  $('#fb').onclick = filterSheet;
  $$('.active [data-x]').forEach(b => b.onclick = () => { const k = b.dataset.x; F[k] = F0[k]; if (k === 'tool' && location.hash.startsWith('#examples-')) { history.replaceState(null, '', '#feed'); } feedPage(); });
  $('#dr-go')?.addEventListener('click', () => darkroom());
  $$('.dc[data-id]').forEach(b => b.onclick = () => darkroom(b.dataset.id));
  if (!RM && !seen.has('tray')) { seen.add('tray'); $$('.dc .dv').forEach((d, j) => { const to = d.style.getPropertyValue('--p'); d.style.setProperty('--p', '0%'); setTimeout(() => develop(d, parseFloat(to), 1400), 350 + j * 140); }); }
  watchDevelop(app);
  const hd = $('.hero .dv'); if (hd && !RM) setTimeout(() => develop(hd, 100, 2600), 150);
  $$('.hero [data-remix]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('ahdr-remix', a.dataset.remix); } catch (e) { } }));
  fillGrid(true);
}
function heroPost() { const c = D.posts.filter(p => p.ty !== 'shoot' && !developing(p) && age(p) <= 3 && postAssets(p)[0] && !postAssets(p)[0].v && TOOL[toolOf(p)]); return c.sort((a, b) => points(b) - points(a))[0]; }
function nFilters() { return (F.tool ? 1 : 0) + (F.time !== 'all' ? 1 : 0) + (F.minR ? 1 : 0); }
function activeChips() {
  const c = [];
  if (F.tool) c.push(`<button class="chip" data-x="tool">${esc(TOOL[F.tool].name)} ${ICON.x}</button>`);
  if (F.time !== 'all') c.push(`<button class="chip" data-x="time">${{ day: 'Last 24 hours', week: 'This week', month: 'This month' }[F.time]} ${ICON.x}</button>`);
  if (F.minR) c.push(`<button class="chip" data-x="minR">${F.minR}★ and up ${ICON.x}</button>`);
  return c.join('');
}
function trayHTML(tray, dev) {
  if (!tray.length) return '';
  const left = Math.max(0, GOAL - S.today), todo = dev.filter(p => !S.rates[p.id] && !p.mine).length;
  return `<section class="tray" aria-labelledby="trh"><div class="tray-h"><div><h2 id="trh">${ICON.lines}The darkroom</h2><p>${todo ? 'Rate new posts to develop them.' : 'You’re all caught up. You’ve rated every new post.'}</p></div>
  ${todo ? `<button class="btn" id="dr-go">${ICON.star}${left ? `Rate ${Math.min(left, todo)}` : 'Rate more'}</button>` : ''}</div>
  <div class="strip">${tray.slice(0, 14).map(p => { const a = postAssets(p)[0], n = devCount(p), done = n >= NEED; return `<button class="dc ${done ? 'done' : ''}" data-id="${p.id}" aria-label="${esc(p.au)}: ${done ? 'developed' : `${n} of ${NEED} ratings`}"><div style="position:relative">${dv(a, { p: Math.round(n / NEED * 100), edge: false })}${firstPost[p.au] === p.id || p.mine ? `<span class="pill first">${p.mine ? 'Yours' : 'First post'}</span>` : ''}<span class="meter" style="--p:${n / NEED * 100}%"><i></i></span></div>
  <div class="nm">${av(p.au)}<span>${esc(p.au)}</span></div><div class="st">${done ? 'Developed · live' : `${n}/${NEED} · ${ago(p.at)}`}</div></button>`; }).join('')}</div></section>`;
}
function fillGrid(reset) {
  const g = $('#grid'); if (!g) return;
  const ps = feedList();
  if (reset) shown = 18;
  if (!ps.length) { g.innerHTML = `<div class="empty" style="column-span:all"><h3>Nothing matches yet</h3><p>Try a longer time range or a lower rating.</p><button class="btn" style="margin-top:16px" id="clr">Clear filters</button></div>`; $('#clr').onclick = () => { F = { ...F0 }; go('feed'); }; $('#more').innerHTML = ''; return; }
  const reel = REEL();
  if (reel && F.kind === 'all') { const k = ps.findIndex(p => p.ty === 'shoot' && postAssets(p).length > 1 && !postAssets(p)[0]?.v); if (k > 2) { const [sh] = ps.splice(k, 1); ps.splice(2, 0, sh); } }
  const items = ps.slice(0, shown).map((p, i) => reel ? slideHTML(p, i) : cardHTML(p, i));
  if (!F.tool && items.length > 4) items.splice(reel ? 6 : 3, 0, reel ? `<div class="slide wkslide">${weekHTML()}</div>` : weekHTML());
  if (reel) { const dq = trayList().filter(x => developing(x) && !x.mine && !S.rates[x.id]); dq.slice(0, Math.ceil(items.length / 4)).forEach((x, j) => items.splice(1 + j * 5, 0, slideHTML(x, 1 + j * 5, true))); if (!dq.length) items.splice(1, 0, doneSlide()); const mine = trayList().filter(x => x.mine && developing(x)).slice(0, 1); mine.forEach(x => items.unshift(slideHTML(x, 0, true))); }
  const hp = heroPost(); if (hp && !F.tool) { const k = ps.findIndex(p => p.id === hp.id); if (k >= 0 && k < shown) items.splice(k + (k >= 3 ? 1 : 0), 1); }
  g.innerHTML = items.join('');
  $('#more').innerHTML = shown < ps.length ? `<button class="btn" id="mb">Show more</button>` : `<p class="dim" style="font-size:13px">You’re all caught up. New edits arrive in the darkroom first.</p>`;
  $('#mb')?.addEventListener('click', () => { shown += 18; fillGrid(); });
  wireCards(g); watchDevelop(g); autoVideos(g); if (reel) wireSlides(g);
  if ($('#mb')) { const so = new IntersectionObserver(es => { if (es[0].isIntersecting) { so.disconnect(); shown += 18; fillGrid(); } }, { rootMargin: '600px' }); so.observe($('#mb')); cleaners.push(() => so.disconnect()); }
}
const isTall = a => { const d = a && window.DIM?.[thumb(a).split('/').pop()]; return d ? d[0] / d[1] < .8 : false; };
function ratio(a) { const d = a && window.DIM?.[thumb(a).split('/').pop()]; if (d) { const r = d[0] / d[1]; return r < .7 ? '4/5' : `${d[0]}/${d[1]}`; } return a?.v ? '16/9' : '3/2'; }
function mediaHTML(p, { big, eager } = {}) {
  const as = postAssets(p), a = as[0]; if (!a) return '';
  const t = TOOL[toolOf(p)] || TOOL[a.t];
  const before = !a.v && a.i?.[0]?.src;
  const k = `${p.id}${big ? '-b' : ''}`;
  return `<div class="media" style="aspect-ratio:${ratio(a)}" data-post="${p.id}">${dv(a, { alt: a.o.alt, lazy: !(big || eager) })}${a.v ? `<video data-auto muted playsinline loop preload="none" poster="${M(a.o.poster)}" src="${M(a.o.src)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>` : ''}
  ${before ? `<img class="bfr" src="${M(a.i[0].src)}" alt="" loading="lazy">` : ''}
  <div class="tl">${p.ty === 'shoot' ? `<span class="pill">${as.length} shots</span>` : a.v ? `<span class="pill">${ICON.play}Video</span>` : ''}${firstPost[p.au] === p.id ? '<span class="pill">First post</span>' : ''}</div>
  ${before ? `<button class="pill hold" data-hold aria-label="Hold to see the original">${ICON.eye}Hold for original</button>` : ''}
  ${t ? `<a class="btn white sm rc" href="#tool-${t.id}" data-remix="${p.id}">${ICON.remix}Recreate</a>` : ''}</div>`;
}
function cardHTML(p, i = 9) {
  const t = TOOL[toolOf(p)] || TOOL[postAssets(p)[0]?.t];
  return `<article class="card">${mediaHTML(p, { eager: i < 6 })}<div class="meta"><a class="who" href="#u-${encodeURIComponent(p.au)}">${av(p.au)}<span style="min-width:0"><b>${esc(p.au)}</b> ${lvl(p.au)}${t ? `<span class="tool">${esc(t.name)} · ${ago(p.at)}</span>` : `<span class="tool">${esc(SHOOT[p.s]?.name || '')} · ${ago(p.at)}</span>`}</span></a>
  <button class="lk ${S.likes[p.id] ? 'on' : ''}" data-like="${p.id}" aria-pressed="${!!S.likes[p.id]}" aria-label="Like">${ICON.heart}<span>${likes(p)}</span></button></div></article>`;
}
function slideHTML(p, i, dvp) {
  const as = postAssets(p), a = as[0]; if (!a) return '';
  const t = TOOL[toolOf(p)] || TOOL[a.t], n = devCount(p), to = dvp ? n * 10 : 100;
  const key = `sl-${p.id}${dvp ? '-d' : ''}`;
  const shoot = p.ty === 'shoot' && !dvp && as.length > 1, before = !dvp && !shoot && !a.v && a.i?.[0]?.src;
  const pic = shoot ? `<div class="sl-car" aria-label="${as.length} shots, swipe sideways">${as.map((x, k) => `<div class="sl-sh">${dv(x, { p: 0, dev: true, lazy: k > 0 || i > 2, alt: x.o.alt }).replace('<div class="dv ', `<div data-in="${key}-${k}" class="dv `)}</div>`).join('')}</div>`
    : dv(a, { p: 0, dev: true, lazy: i > 2, alt: a.o.alt }).replace('<div class="dv ', `<div data-in="${key}" data-to="${to}" class="dv `) + (before ? `<img class="sl-bfr" src="${M(a.i[0].src)}" alt="The original photo, before the edit" loading="lazy" draggable="false">` : '');
  return `<article class="slide ${dvp ? 'dvp' : ''} ${p.mine ? 'mine' : ''}" data-post="${p.id}">${pic}${a.v && !dvp ? `<video data-auto muted playsinline loop preload="none" poster="${M(a.o.poster)}" src="${M(a.o.src)}"></video>` : ''}
  <div class="sl-t">${dvp ? `<span class="pill dvpill">${ICON.lines}${p.mine ? 'Yours · ' : 'In the darkroom · '}<b class="pc">${n * 10}%</b> developed</span>` : `${shoot ? `<span class="pill sl-cnt">1 / ${as.length}</span><span class="pill">Swipe for every shot</span>` : p.ty === 'shoot' ? `<span class="pill">${as.length} shots</span>` : a.v ? `<span class="pill">${ICON.play}Video</span>` : ''}${before ? `<span class="pill sl-hold">${ICON.eye}Hold for the original</span>` : ''}${firstPost[p.au] === p.id ? '<span class="pill">First post</span>' : ''}`}</div>${shoot ? `<div class="sl-dots">${as.slice(0, 12).map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>` : ''}
  <div class="sl-b"><a class="who" href="#u-${encodeURIComponent(p.au)}">${av(p.au)}<span><b>${esc(p.au)}</b> ${lvl(p.au)}<span class="tool">${t ? esc(t.name) + ' · ' : ''}${ago(p.at)}</span></span></a>
  ${dvp && p.mine ? `<div class="sl-act"><button class="btn mint lg" data-share="${p.id}">${ICON.share}Share it to get ratings</button></div><p class="sl-note" style="margin-top:-4px">Ten ratings and it’s live for everyone. First posts go to the front.</p>` : dvp ? `<div class="sl-rate"><div class="rate" role="group" aria-label="Rate to develop it">${[1, 2, 3, 4, 5].map(r => `<button data-r="${r}" aria-label="${r} star${r > 1 ? 's' : ''}">${ICON.star}</button>`).join('')}</div><p class="sl-note">Rate it. Each rating develops it 10% until it’s live for everyone.</p></div>`
    : `<div class="sl-act">${t ? `<a class="btn white lg" href="#tool-${t.id}" data-remix="${p.id}">${ICON.remix}Recreate</a>` : `<a class="btn white lg" href="#post-${p.id}">Open the shoot</a>`}<button class="ib lk ${S.likes[p.id] ? 'on' : ''}" data-like="${p.id}" aria-pressed="${!!S.likes[p.id]}" aria-label="Like">${ICON.heart}<span>${likes(p)}</span></button><button class="ib" data-share="${p.id}" aria-label="Share">${ICON.share}</button></div>`}</div></article>`;
}
function doneSlide() {
  const helped = Object.keys(S.rates).map(id => POSTS()[id]).filter(Boolean), live = helped.filter(p => devCount(p) >= NEED).length;
  return `<div class="slide wkslide caught"><div class="wk" style="text-align:center"><span class="tag">${ICON.lines}The darkroom</span><h3 style="margin:8px 0 6px">You’re all caught up</h3><p class="mute" style="font-size:14px">You’ve rated every new post${helped.length ? `, and ${live} went live` : ''}. New posts show up here first.</p><a class="btn mint" style="margin-top:14px" href="#tools">${ICON.upload}Post your own</a></div></div>`;
}
function wireSlides(root) {
  $$('.slide[data-post]', root).forEach(sl => {
    let held = false, ht;
    sl.addEventListener('click', e => { if (held) { held = false; return; } if (e.target.closest('a,button,.sl-car')) return; go('post-' + sl.dataset.post); });
    if ($('.sl-bfr', sl)) {
      const on = e => { if (e.target.closest('a,button')) return; ht = setTimeout(() => { held = true; sl.classList.add('orig'); }, 220); };
      const off = () => { clearTimeout(ht); if (sl.classList.contains('orig')) { sl.classList.remove('orig'); setTimeout(() => held = false, 400); } };
      sl.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => sl.addEventListener(ev, off));
      sl.addEventListener('contextmenu', e => e.preventDefault());
    }
    const car = $('.sl-car', sl); if (car) { const cnt = $('.sl-cnt', sl), dots = $$('.sl-dots i', sl), n = car.children.length; let last = 0;
      car.addEventListener('scroll', () => { const k = Math.round(car.scrollLeft / car.clientWidth); if (k === last) return; last = k; cnt.textContent = `${k + 1} / ${n}`; dots.forEach((d, j) => d.classList.toggle('on', j === Math.min(k, dots.length - 1))); }, { passive: true });
      car.addEventListener('click', e => { if (e.target.closest('a,button')) return; go('post-' + sl.dataset.post); }); }
    $('[data-share]', sl)?.addEventListener('click', () => shareSheet(POSTS()[sl.dataset.post]));
    const rb = $$('.rate button', sl); if (!rb.length) return;
    rb.forEach((b, k) => b.onclick = () => {
      if ($('.rate.locked', sl)) return; const p = POSTS()[sl.dataset.post];
      rb.forEach((x, j) => x.classList.toggle('h', j <= k)); $('.rate', sl).classList.add('locked');
      S.rates[p.id] = k + 1; S.today++; save(); updRing();
      const m = devCount(p), d = $('.dv', sl); $('.pc', sl).textContent = `${Math.min(100, m * 10)}%`; develop(d, Math.min(100, m * 10), RM ? 10 : 900);
      if (m >= NEED) { setTimeout(() => { d.classList.add('flash'); sl.classList.add('live'); $('.sl-note', sl).textContent = `Your rating sent ${p.au}’s edit live for everyone.`; $('.dvpill', sl).innerHTML = `${ICON.lines}Live`; }, 750); xp(15, b); }
      else { $('.sl-note', sl).textContent = `${NEED - m} more rating${NEED - m > 1 ? 's' : ''} and it goes live.`; xp(5, b); }
    });
  });
}
function weekHTML() {
  const top = board('photographers', 'week').slice(0, 3);
  return `<a class="wk" href="#leaders"><span class="tag" style="color:var(--gold)">${ICON.trophy}This week</span><h3 style="margin-top:6px">Who’s on top</h3>${top.map((r, i) => `<div class="row"><span class="n">${i + 1}</span>${av(r.name)}<span>${esc(r.name)}</span><span class="pts">${r.pts.toLocaleString()}</span></div>`).join('')}<div class="row" style="color:var(--ice)">See the full board →</div></a>`;
}
function wireCards(root) {
  $$('.media[data-post]', root).forEach(m => {
    m.addEventListener('click', e => { if (e.target.closest('a,button')) return; go('post-' + m.dataset.post); });
    const h = $('[data-hold]', m); if (h) { const on = e => { e.preventDefault(); m.classList.add('before'); }, off = () => m.classList.remove('before'); h.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => h.addEventListener(ev, off)); h.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(e); }); h.addEventListener('keyup', off); }
  });
  $$('[data-like]', root).forEach(b => b.onclick = () => { const id = b.dataset.like; S.likes[id] = !S.likes[id]; if (S.likes[id]) xp(1, b); save(); const p = POSTS()[id]; b.classList.toggle('on', !!S.likes[id]); b.setAttribute('aria-pressed', !!S.likes[id]); $('span', b).textContent = likes(p); });
  $$('[data-remix]', root).forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('ahdr-remix', a.dataset.remix); } catch (e) { } }));
}
function filterSheet() {
  const tmp = { ...F };
  const s = sheet(`<h2>Filter the feed</h2>
  <div class="fl"><label>Time</label><div class="opts" data-g="time">${[['all', 'All time'], ['day', 'Last 24 hours'], ['week', 'This week'], ['month', 'This month']].map(([k, l]) => `<button data-v="${k}" class="${tmp.time === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
  <div class="fl"><label>Rating</label><div class="opts" data-g="minR">${[[0, 'Any'], [4, '4★ and up'], [4.5, '4.5★ and up']].map(([k, l]) => `<button data-v="${k}" class="${tmp.minR == k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
  <div class="fl"><label for="tq">Tool</label><input id="tq" class="sel" style="background:rgba(10,10,10,.7);padding-right:14px;cursor:text" placeholder="Search 40 tools" autocomplete="off"><div class="toollist" id="tl"></div></div>
  <div style="display:flex;gap:10px"><button class="btn" id="fr">Reset</button><button class="btn mint" style="flex:1" id="fa">Show results</button></div>`);
  const list = q => { $('#tl', s).innerHTML = `<button data-t="" class="${!tmp.tool ? 'on' : ''}">Any tool</button>` + D.tools.filter(t => !q || t.name.toLowerCase().includes(q)).map(t => `<button data-t="${t.id}" class="${tmp.tool === t.id ? 'on' : ''}"><span>${esc(t.name)}</span><small>${TYPES[t.type]}</small></button>`).join(''); $$('#tl [data-t]', s).forEach(b => b.onclick = () => { tmp.tool = b.dataset.t || null; list(q); }); };
  list(''); $('#tq', s).oninput = e => list(e.target.value.trim().toLowerCase());
  $$('.opts [data-v]', s).forEach(b => b.onclick = () => { const g = b.parentElement.dataset.g; tmp[g] = g === 'minR' ? +b.dataset.v : b.dataset.v; $$('button', b.parentElement).forEach(x => x.classList.toggle('on', x === b)); });
  $('#fr', s).onclick = () => { F = { ...F0, kind: F.kind, sort: F.sort }; s.remove(); go('feed'); };
  $('#fa', s).onclick = () => { F = tmp; s.remove(); if (F.tool) go('examples-' + F.tool); else { if (location.hash.startsWith('#examples-')) history.replaceState(null, '', '#feed'); feedPage(); } };
}

/* ---------- darkroom session ---------- */
function darkroom(startId) {
  let q = trayList().filter(p => developing(p) && !S.rates[p.id] && !p.mine);
  if (startId) { const p = POSTS()[startId]; if (p && (!developing(p) || p.mine)) { go('post-' + startId); return; } q = [p, ...q.filter(x => x.id !== startId)].filter(Boolean); }
  if (!startId && !q.slice(0, 5).some(p => devCount(p) >= NEED - 1)) { const nine = q.find(p => devCount(p) >= NEED - 1) || trayList().find(p => developing(p) && !p.mine && devCount(p) >= NEED - 1); if (nine) q = [q[0], nine, ...q.slice(1).filter(x => x.id !== nine.id)].filter(Boolean); }
  q = q.slice(0, 5); const rated = [];
  const el = document.createElement('div'); el.className = 'dr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'The darkroom');
  document.body.append(el);
  let i = 0, done = 0;
  const close = () => { el.remove(); removeEventListener('keydown', key); if (location.hash === '#darkroom') history.replaceState(null, '', '#feed'); feedPage(); };
  const key = e => { if (e.key === 'Escape') close(); const n = +e.key; if (n >= 1 && n <= 5) { const b = $(`.rate [data-r="${n}"]`, el); if (b && !$('.rate.locked', el)) { b.classList.add('kb'); setTimeout(() => b.classList.remove('kb'), 220); b.click(); } } };
  addEventListener('keydown', key);
  const show = () => {
    if (!q.length || i >= q.length) return end();
    const p = q[i], a = postAssets(p)[0], n = devCount(p), t = TOOL[toolOf(p)];
    el.innerHTML = `<div class="dr-h"><div class="pg">${q.map((_, k) => `<i class="${k < i ? 'on' : ''}"></i>`).join('')}</div><button class="ib" id="drx" aria-label="Close">${ICON.x}</button></div>
    <div class="dr-b"><div class="dr-card"><div style="position:relative" id="drp">${dv(a, { p: 0, lazy: false, dev: true, alt: a.o.alt })}<span class="pill pct">${n * 10}% developed</span><div class="live-badge" aria-hidden="true"></div></div>
    <div><div class="dr-who">${av(p.au)}<div class="t"><b>${esc(p.au)}</b> ${lvl(p.au)}<div class="dim" style="font-size:13px">${t ? esc(t.name) + ' · ' : ''}${ago(p.at)}${firstPost[p.au] === p.id ? ' · first post' : ''}</div></div></div>
    <div class="dr-meter"><span>Developing</span><span class="bar2"><i id="dm" style="width:${n / NEED * 100}%"></i></span><b id="pct">${n}/${NEED}</b></div><div class="rate" role="group" aria-label="Rate this edit">${[1, 2, 3, 4, 5].map(r => `<button data-r="${r}" aria-label="${r} star${r > 1 ? 's' : ''}">${ICON.star}</button>`).join('')}</div><div class="burst" id="burst" aria-live="polite"></div></div></div></div>
    <div class="dr-f">Each rating moves it ${Math.round(100 / NEED)}% closer to the live feed.${matchMedia('(hover:hover)').matches && innerWidth > 700 ? ' Keys 1 to 5 work too.' : ''}</div>`;
    $('#drx', el).onclick = close;
    develop($('.dv', el), n / NEED * 100, RM ? 10 : 900);
    const rb = $$('.rate button', el); let armed = false; el.addEventListener('pointermove', () => armed = true, { once: true });
    rb.forEach((b, k) => { b.onmouseenter = () => { if (armed) rb.forEach((x, j) => x.classList.toggle('h', j <= k)); }; b.onmouseleave = () => { if (!$('.rate.locked', el)) rb.forEach(x => x.classList.remove('h')); };
      b.onclick = () => {
        rb.forEach((x, j) => x.classList.toggle('h', j <= k)); $('.rate', el).classList.add('locked');
        S.rates[p.id] = k + 1; S.today++; save(); updRing(); done++; rated.push(p);
        const m = devCount(p), dvEl = $('.dv', el); $('#pct', el).textContent = `${m}/${NEED}`; $('#dm', el).style.width = (m / NEED * 100) + '%'; $('.pct', el).textContent = `${m * 10}% developed`;
        develop(dvEl, m / NEED * 100, RM ? 10 : 800);
        if (m >= NEED) { setTimeout(() => { dvEl.classList.add('flash'); $('#drp', el).classList.add('live'); $('.pct', el).textContent = 'Live'; $('#burst', el).textContent = `Your rating sent ${p.au}’s edit live for everyone.`; }, 750); xp(15, b); }
        else { $('#burst', el).textContent = `${NEED - m} more rating${NEED - m > 1 ? 's' : ''} and it goes live.`; xp(5, b); }
        setTimeout(() => { i++; show(); }, m >= NEED ? 2400 : 1500);
      };
    });
  };
  const end = () => {
    const streak = S.today >= GOAL ? S.streak + (S.stk === todayKey ? 0 : 1) : S.streak;
    if (S.today >= GOAL && S.stk !== todayKey) { S.stk = todayKey; S.streak = streak; save(); }
    el.innerHTML = `<div class="dr-h"><div class="pg">${q.map(() => '<i class="on"></i>').join('')}</div><button class="ib" id="drx" aria-label="Close">${ICON.x}</button></div>
    <div class="dr-b"><div class="dr-end">${rated.length ? `<div class="devd" data-n="${rated.length}">${rated.map(r => { const m = devCount(r); return `<a href="#post-${r.id}" class="${m >= NEED ? 'is-live' : ''}">${dv(postAssets(r)[0], { p: 0, dev: true, lazy: false })}<span class="pill">${m >= NEED ? 'Live' : `${m * 10}%`}</span><small>${esc(r.au.split(' ')[0])}</small></a>`; }).join('')}</div>` : ringSVG().replace('<svg', '<svg class="endring" style="width:84px;height:84px;transform:rotate(-90deg)"')}<h2>${done ? (S.today >= GOAL ? 'Darkroom done for today' : `${done} developed`) : 'You’re all caught up'}</h2>
    <p class="mute">${done ? `You helped ${done} photographer${done > 1 ? 's' : ''} get seen today. ${S.today >= GOAL ? `That’s a ${streak}-day streak.` : `${GOAL - S.today} more to keep your streak.`}` : 'You’ve rated every new post. New ones show up here first, or post your own.'}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${rated.length ? `<button class="btn mint" id="drs">${ICON.share}Share</button>` : ''}<button class="btn" id="drb">Back to the feed</button><a class="btn ${rated.length ? '' : 'mint'}" href="#tools">${ICON.upload}Post your own</a></div></div></div>`;
    $$('.devd .dv', el).forEach((d, k) => setTimeout(() => develop(d, Math.min(100, devCount(rated[k]) / NEED * 100), RM ? 10 : 900), 120 * k));
    $$('.devd a', el).forEach(a => a.addEventListener('click', () => { el.remove(); removeEventListener('keydown', key); }));
    $('#drs', el)?.addEventListener('click', () => { const url = shareUrl('darkroom'), n = rated.filter(r => devCount(r) >= NEED).length, text = `I developed ${rated.length} new photo${rated.length > 1 ? 's' : ''} on AutoHDR${n ? `, and sent ${n} live` : ''}. Rate the next ones:`; if (navigator.share) navigator.share({ title: 'The AutoHDR darkroom', text, url }).catch(() => { }); else (navigator.clipboard?.writeText(text + ' ' + url) || Promise.reject()).then(() => toast('Link copied'), () => toast(url)); });
    $('#drx', el).onclick = close; $('#drb', el).onclick = close; $('a', el.lastElementChild).addEventListener('click', () => { el.remove(); removeEventListener('keydown', key); });
  };
  show();
}

/* ================= POST ================= */
function postPage(id) {
  const p = POSTS()[id];
  if (!p) { app.innerHTML = `<div class="wrap empty"><h3>This post isn’t here anymore</h3><p>It may have been removed.</p><a class="btn" style="margin-top:16px" href="#feed">Back to the live feed</a></div>`; return; }
  const as = postAssets(p), a = as[0], t = TOOL[toolOf(p)] || TOOL[a?.t];
  const fresh = developing(p);
  const others = allPosts().filter(x => x.id !== p.id && t && toolOf(x) === t.id && !developing(x)).sort((x, y) => points(y) - points(x)).slice(0, 10);
  const mine = S.rates[p.id] || 0;
  app.innerHTML = `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#feed">Live</a><span>/</span><span>${esc(p.au)}</span></nav>
  <div class="pp"><div><div id="pm">${mediaHTML(p, { big: true })}</div>${p.ty === 'shoot' ? `<div class="shotrail" role="tablist" aria-label="Shots in this shoot">${as.map((x, k) => `<button role="tab" class="${k ? '' : 'on'}" data-k="${k}" aria-label="Shot ${k + 1}"><img src="${M(thumb(x))}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
  <aside class="side">
    <div class="box who-row"><a href="#u-${encodeURIComponent(p.au)}">${av(p.au, 'lg')}</a><div class="t"><a href="#u-${encodeURIComponent(p.au)}"><b>${esc(p.au)} ${lvl(p.au)}</b></a><span>${p.ty === 'shoot' ? 'Shared a whole shoot' : 'Shared an edit'} · ${ago(p.at)}${SHOOT[p.s] ? ' · ' + esc(SHOOT[p.s].name) : ''}</span></div>${p.mine ? '' : `<button class="btn sm" id="fol">${S.fol[p.au] ? 'Following' : 'Follow'}</button>`}</div>
    ${t ? `<div class="box"><div class="made-with">${dv(A[t.creator] || a, { edge: false })}<div><small>${TYPES[t.type]} by ${esc(t.by)}</small><b>${esc(t.name)}</b></div></div>
      <a class="btn mint lg" style="width:100%" href="#tool-${t.id}" data-remix="${p.id}">${ICON.remix}Recreate with your photos</a>
      <p class="dim" style="font-size:13px;margin-top:10px;text-align:center">${t.inputs.length > 1 ? `Needs ${t.inputs.length} photos. The tool page shows which.` : 'One photo is all it takes.'}</p></div>` : ''}
    <div class="box">${fresh ? `<h3>Developing: ${devCount(p)}/${NEED} ratings</h3><p class="mute" style="font-size:14px;margin-bottom:10px">Rate it to help it go live.</p>` : `<h3>Rate it</h3>`}
      <div class="rstars" role="group" aria-label="Your rating">${[1, 2, 3, 4, 5].map(r => `<button data-r="${r}" class="${r <= mine ? 'h' : ''}" aria-label="${r} star${r > 1 ? 's' : ''}" aria-pressed="${r === mine}">${ICON.star}</button>`).join('')}<span class="v" id="rv">${rating(p).toFixed(1)} · ${nRates(p) + (mine ? 1 : 0)} ratings</span></div>
      <div style="display:flex;gap:8px;margin-top:14px"><button class="btn sm ${S.likes[p.id] ? '' : ''}" data-like="${p.id}" style="flex:1">${ICON.heart}<span>${likes(p)}</span></button><button class="btn sm" id="sh" style="flex:1">${ICON.share}Share</button></div></div>
    ${others.length ? `<div class="box"><h3>More made with ${esc(t.name)}</h3><div class="lineage">${others.map(o => `<a href="#post-${o.id}">${dv(postAssets(o)[0], { edge: false })}<span>${esc(o.au)}</span></a>`).join('')}</div></div>` : ''}
  </aside></div></div>`;
  if (fresh) { const pa = postAssets(p)[0], n = devCount(p); $('#pm .media').insertAdjacentHTML('beforeend', `<div style="position:absolute;inset:0;z-index:4">${dv(pa, { p: n / NEED * 100, dev: true, lazy: false })}</div><span class="pill" style="position:absolute;left:12px;bottom:12px;z-index:5">${n * 10}% developed · ${NEED - n} rating${NEED - n > 1 ? 's' : ''} to go live</span>`); }
  wireCards(app); watchDevelop(app); autoVideos(app);
  $$('.shotrail button').forEach(b => b.onclick = () => { const x = as[+b.dataset.k]; $$('.shotrail button').forEach(y => y.classList.toggle('on', y === b)); const fake = { ...p, ty: 'single', a: x.id, mineAssets: null }; $('#pm').innerHTML = mediaHTML(fake, { big: true }); wireCards($('#pm')); autoVideos($('#pm')); });
  $('#fol')?.addEventListener('click', e => { S.fol[p.au] = !S.fol[p.au]; save(); e.target.textContent = S.fol[p.au] ? 'Following' : 'Follow'; });
  $$('.rstars [data-r]').forEach(b => b.onclick = () => { const first = !S.rates[p.id]; S.rates[p.id] = +b.dataset.r; if (first) { S.today++; xp(5, b); updRing(); } save(); $$('.rstars [data-r]').forEach(x => { x.classList.toggle('h', +x.dataset.r <= S.rates[p.id]); x.setAttribute('aria-pressed', x === b); }); $('#rv').textContent = `${rating(p).toFixed(1)} · ${nRates(p) + 1} ratings`; if (first && fresh) { const d = $('#pm .media > div:last-of-type .dv'); if (d) develop(d, devCount(p) / NEED * 100, 800); } });
  $('#sh').onclick = () => shareSheet(p);
}

/* ================= TOOLS INDEX ================= */
let TQ = '';
function toolsPage(type) {
  toolCard.n = 0;
  const cur = TYPES[type] ? type : 'photo-models';
  app.innerHTML = `<div class="wrap"><div class="thero"><span class="tag"><span class="dot"></span>40 tools from AutoHDR’s creators</span><h1>Pick a look. Upload. Post.</h1><p>Each tool shows the result and the exact photos it needs.</p>
  <label class="search">${ICON.search}<span class="sr">Search tools</span><input id="tq" type="search" placeholder="Search twilight, pool, kitchen…" autocomplete="off" value="${esc(TQ)}"></label></div>
  <div class="tabs2" role="tablist" aria-label="Kind of tool">${Object.keys(TYPES).map(ty => `<a role="tab" aria-selected="${ty === cur}" class="${ty === cur ? 'on' : ''}" href="#tools-${ty}">${TYPEP[ty]}</a>`).join('')}</div>
  <div id="tres"></div></div>`;
  const draw = () => {
    const q = TQ.trim().toLowerCase();
    const ts = (q ? D.tools.filter(t => (t.name + ' ' + t.d + ' ' + t.by + ' ' + TYPES[t.type]).toLowerCase().includes(q)) : D.tools.filter(t => t.type === cur)).sort((a, b) => toolStats(b.id).n - toolStats(a.id).n);
    $$('.tabs2 a').forEach(x => x.classList.toggle('dim2', !!q));
    $('#tres').innerHTML = q ? (ts.length ? `<p class="mute" style="margin:6px 0 14px">${ts.length} tool${ts.length > 1 ? 's' : ''} match “${esc(TQ.trim())}”</p><div class="trow">${ts.map(toolCard).join('')}</div>` : `<div class="empty"><h3>No tool matches “${esc(TQ.trim())}”</h3><p>Try a room, a time of day or a builder’s name.</p></div>`)
      : `<p class="mute" style="margin:6px 0 16px">${TYPED[cur]}</p><div class="trow">${ts.map(toolCard).join('')}</div>`;
  };
  draw();
  $('#tq').oninput = e => { TQ = e.target.value; toolCard.n = 0; draw(); };
}
function toolCard(t) {
  const c = A[t.creator], st = toolStats(t.id);
  return `<a class="tc" href="#tool-${t.id}"><div class="media">${dv(c, { edge: false, lazy: (toolCard.n = (toolCard.n || 0) + 1) > 10 })}${c?.v ? `<span class="pill" style="position:absolute;left:10px;top:10px;z-index:3">${ICON.play}${Math.round(c.o.dur)}s</span>` : ''}
</div>
  <div class="nm">${esc(t.name)}</div><div class="sm">${t.inputs.length > 1 ? `${t.inputs.length} photos` : t.type === 'video-templates' ? '8+ photos' : '1 photo'} · by ${esc(t.by)}</div></a>`;
}

/* ================= TOOL PAGE ================= */
let up = [];
function toolPage(t) {
  document.body.classList.add('tool');
  const c = A[t.creator];
  const isV = t.type.startsWith('video'), isT = t.type === 'video-templates';
  const remixId = (() => { try { const r = sessionStorage.getItem('ahdr-remix'); sessionStorage.removeItem('ahdr-remix'); return r; } catch (e) { return null; } })();
  const rp = remixId && POSTS()[remixId] && toolOf(POSTS()[remixId]) === t.id ? POSTS()[remixId] : null;
  const N = isT ? 8 : t.inputs.length;
  up = new Array(isT ? 0 : N).fill(null);
  const posts = allPosts().filter(p => toolOf(p) === t.id && !developing(p)).sort((a, b) => points(b) - points(a));
  const uniq = []; const ua = new Set(); posts.forEach(p => { const k = postAssets(p)[0]?.id; if (!ua.has(k)) { ua.add(k); uniq.push(p); } });
  const avg = posts.length ? posts.reduce((x, p) => x + rating(p), 0) / posts.length : 0;
  const dur = c?.o?.dur ? Math.round(c.o.dur) : 0;
  const outLabel = { 'photo-models': 'Edited photos, same framing', 'photo-presets': 'Your photo with the new look', 'video-presets': `${dur}-second clip`, 'video-templates': `${dur}-second vertical tour` }[t.type];
  const inLabel = isT ? '8 to 25 listing photos' : t.inputs.length > 1 ? `${t.inputs.length} photos, in order` : t.type === 'photo-models' ? '1 photo or a bracket' : '1 edited photo';
  const head = isT ? 'Upload 8 to 25 photos like these' : N > 1 ? `Upload these ${N}, in this order` : 'Upload a photo like this';
  app.innerHTML = `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#tools">Tools</a><span>/</span><a href="#tools-${t.type}">${TYPEP[t.type]}</a><span>/</span><span>${esc(t.name)}</span></nav>
  <div class="tp">
  <div class="thead"><div class="kind">${TYPES[t.type]}${rp ? ` · <span style="color:#fff">Recreating ${esc(rp.au)}’s edit</span>` : ''}</div><h1>${esc(t.name)}</h1>
    <p class="lede">${esc(t.d)}</p>
    <div class="by">${av(t.by)}<span>by <b>${esc(t.by)}</b></span>${posts.length ? `<span class="sep"></span><span>★ ${avg.toFixed(1)}</span><span class="sep"></span><a href="#examples-${t.id}" style="text-decoration:underline;text-underline-offset:3px">${posts.length} post${posts.length > 1 ? 's' : ''}</a>` : ''}<button class="ib" id="rec" style="margin-left:auto;width:34px;height:34px" aria-label="Recording mode" title="Recording mode: keeps the top of the screen clear for your face">${ICON.rec}</button></div></div>
  <div class="stage"><div class="screen ${isTall(c) ? 'tall' : ''}" id="screen" style="aspect-ratio:${ratio(c)}">${stageHTML(t, c)}</div></div>
  <div class="tbody">
    <div class="io"><div><small>You upload</small><b>${inLabel}</b></div><div><small>You get</small><b>${outLabel}</b></div></div>
    <div class="shots"><h2>${head}</h2>${isT ? templateHTML(t, c) : `<div class="slots n${N}">${t.inputs.map((x, k) => slotHTML(t, c, x, k)).join('')}</div>`}
    <p class="sline" id="sline" aria-live="polite">${isT ? esc(t.inputs[0].d) : `${N > 1 ? '<b>1</b> ' : ''}<b>${esc(t.inputs[0].n)}.</b> ${esc(t.inputs[0].d)}`}</p></div>
    <div class="cta" id="cta">${ctaHTML(t, N)}</div>
    <input type="file" id="file" accept="image/*" multiple hidden>
  </div></div>
  <section class="made"><div class="made-h"><div><h2>Made with ${esc(t.name)}</h2><p class="mute" style="margin-top:6px">Real posts from the live feed.</p></div>${uniq.length > 6 ? `<a class="btn sm" href="#examples-${t.id}">See all ${posts.length}</a>` : ''}</div>
  ${uniq.length ? `<div class="grid ${uniq.length < 3 ? 'few' : ''}" id="mg">${uniq.slice(0, 6).map(cardHTML).join('')}</div>` : `<div class="empty"><h3>Nobody has posted with it yet</h3><p>Be the first. First posts go to the front of the darkroom.</p></div>`}</section></div>`;
  wireStage(t, c, c); wireCards(app); autoVideos($('#mg') || app);
  $('#rec').onclick = () => { document.body.classList.toggle('recmode'); toast(document.body.classList.contains('recmode') ? 'Recording mode: the top of the screen stays clear for your face' : 'Recording mode off'); };
  wireUpload(t, c, N);
}
function stageHTML(t, c) {
  if (c.v) return `${dv(c, { lazy: false, edge: false })}<video id="tv" src="${M(c.o.src)}" poster="${M(c.o.poster)}" muted playsinline loop autoplay preload="auto" style="position:absolute;inset:0"></video>
  <div class="cap"><span class="pill">${esc(t.label || 'Creator example')}</span></div><button class="ib snd" id="snd" aria-label="Turn sound on">${ICON.mute}</button>`;
  return `<div class="ba" id="ba" style="--x:50%"><img src="${M(c.i[0].src)}" alt="Before"><img class="top" src="${M(c.o.src)}" alt="${esc(c.o.alt)}"><span class="knob"></span><span class="pill l">Before</span><span class="pill r">After</span></div><div class="cap"><span class="pill">${esc(t.label || 'Creator example')}</span></div>`;
}
function slotHTML(t, c, x, k) {
  const src = c.i[k]?.src;
  return `<button class="slot" data-k="${k}" aria-label="Photo ${k + 1}: ${esc(x.n)}. ${esc(x.d)}"><span class="th"><img class="ex" src="${M(src)}" alt="" loading="eager"><span class="yours"></span><span class="no">${k + 1}</span><span class="ok">${ICON.check}</span><i class="pr"></i></span><span class="slab">${esc(x.n)}</span></button>`;
}
function templateHTML(t, c) {
  return `<div class="contact" id="contact">${c.i.slice(0, 12).map((x, k) => `<div class="ct"><img class="ex" src="${M(x.src)}" alt="" loading="lazy"><span class="yours"></span></div>`).join('')}</div>`;
}
function ctaHTML(t, N, state = 'empty') {
  const isT = t.type === 'video-templates';
  if (state === 'ready') return `<button class="btn mint lg" id="gen">${ICON.lines}Make my ${t.type.startsWith('video') ? 'video' : 'photo'}</button><button class="btn lg" id="clear">Start over</button>`;
  if (state === 'part') return `<button class="btn mint lg" id="upb">${ICON.upload}Add ${Math.max(1, N - up.filter(Boolean).length)} more</button><button class="btn lg" id="smp">Use samples</button>`;
  return `<button class="btn mint lg" id="upb">${ICON.upload}Upload ${isT ? 'photos' : N > 1 ? `${N} photos` : 'a photo'}</button><button class="btn lg" id="smp">Try sample${N > 1 ? 's' : ''}</button>`;
}
function setLine(t, k) { const l = $('#sline'); if (!l || t.type === 'video-templates') return; const x = t.inputs[k]; if (x) l.innerHTML = `${t.inputs.length > 1 ? `<b>${k + 1}</b> ` : ''}<b>${esc(x.n)}.</b> ${esc(x.d)}`; }
function wireStage(t, c, res) {
  const ba = $('#ba'); if (ba) wireBA(ba);
  $$('.slot').forEach(b => { b.addEventListener('mouseenter', () => setLine(t, +b.dataset.k)); b.addEventListener('focus', () => setLine(t, +b.dataset.k)); });
  const v = $('#screen video'); if (!v || !res.o.tl?.length) return;
  $('#snd') && ($('#snd').onclick = () => { v.muted = !v.muted; $('#snd').innerHTML = v.muted ? ICON.mute : ICON.vol; $('#snd').setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); });
  v.addEventListener('playing', () => v.classList.add('on'));
  const tl = res.o.tl, slots = $$('.slot');
  let last = -1, stop = false;
  const tick = () => {
    if (stop || !v.isConnected) return;
    const tt = v.currentTime + 0.15; const s = tl.find(x => x[1] <= tt && tt < x[2]) || tl[tl.length - 1]; const k = s ? s[0] : 0;
    slots.forEach((b, j) => { const seg = tl[j]; $('.pr', b).style.width = (j === k && seg ? Math.max(0, Math.min(1, (tt - seg[1]) / (seg[2] - seg[1]))) * 100 : 0) + '%'; });
    if (k !== last) { last = k; slots.forEach((b, j) => b.classList.toggle('on', j === k)); if (!$('.slot:hover')) setLine(t, k); }
    v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  };
  v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  v.addEventListener('play', () => { if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); });
  cleaners.push(() => { stop = true; });
  const seek = k => { const s = tl.find(x => x[0] === k); if (s) { v.currentTime = s[1] + .02; v.play().catch(() => { }); } };
  slots.forEach(b => { b.addEventListener('mouseenter', () => { if (!up.some(Boolean) || res !== c) seek(+b.dataset.k); }); b.addEventListener('click', () => { if (!up.some(Boolean) || res !== c) seek(+b.dataset.k); }); });
}
function wireBA(el) {
  let drag = false;
  const set = e => { const r = el.getBoundingClientRect(); const x = Math.max(0, Math.min(1, ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width)); el.style.setProperty('--x', x * 100 + '%'); };
  el.addEventListener('pointerdown', e => { drag = true; el.setPointerCapture?.(e.pointerId); set(e); });
  el.addEventListener('pointermove', e => { if (drag || e.pointerType === 'mouse') set(e); });
  el.addEventListener('pointerup', () => drag = false);
  el.addEventListener('pointerleave', () => { drag = false; });
  if (!RM) { let x = 50, dir = -1; const id = setInterval(() => { if (drag) return; x += dir * .6; if (x < 22 || x > 78) dir *= -1; el.style.setProperty('--x', x + '%'); }, 30); const stopA = () => clearInterval(id); el.addEventListener('pointerdown', stopA, { once: true }); el.addEventListener('pointerenter', stopA, { once: true }); setTimeout(stopA, 5000); cleaners.push(stopA); }
}
/* a filled slot: the user's photo develops from its drawing (samples), or fades in (their own files) */
function yoursHTML(src) { const own = /^blob:/.test(src); return own ? `<img src="${src}" alt="">` : `<div class="dv" style="--p:0%"><img class="bp" src="${M(BP(src))}" alt=""><img class="ph" src="${M(src)}" alt=""><i class="edge"></i></div>`; }
function wireUpload(t, c, N) {
  const isT = t.type === 'video-templates';
  const file = $('#file'); let sel = -1, sample = null;
  const state = () => { const n = up.filter(Boolean).length; return isT ? (n >= N ? 'ready' : n ? 'part' : 'empty') : n === N ? 'ready' : n ? 'part' : 'empty'; };
  const paint = () => {
    const cells = isT ? $$('#contact .ct') : $$('.slot');
    cells.forEach((b, k) => { const has = !!up[k], y = $('.yours', b); if (has && y.dataset.src !== up[k]) { y.dataset.src = up[k]; y.innerHTML = yoursHTML(up[k]); const d = $('.dv', y); if (d) develop(d, 100, RM ? 10 : 900); } if (!has) { y.dataset.src = ''; y.innerHTML = ''; } b.classList.toggle('full', has); b.classList.toggle('sel', sel === k); });
    $('#cta').innerHTML = ctaHTML(t, N, state()); wire();
    const h = $('.shots h2'); if (h) h.textContent = up.some(Boolean) ? (isT ? `Your ${up.length} photos` : N > 1 ? `Your ${N} photos, in order` : 'Your photo') : (isT ? 'Upload 8 to 25 photos like these' : N > 1 ? `Upload these ${N}, in this order` : 'Upload a photo like this');
  };
  const fill = (srcs, animate) => {
    if (isT) up = srcs.slice(0, 25); else srcs.slice(0, N).forEach(s => { const j = up.indexOf(null); if (j >= 0) up[j] = s; });
    if (!animate || RM) return paint();
    const keep = up.slice(); up = isT ? [] : up.map(() => null);
    keep.forEach((s, k) => setTimeout(() => { if (isT) up.push(s); else up[k] = s; paint(); }, 120 + k * (isT ? 80 : 260)));
  };
  const wire = () => {
    $('#upb') && ($('#upb').onclick = () => file.click());
    $('#smp') && ($('#smp').onclick = () => { sample = pickSample(t, c); up = isT ? [] : up.map(() => null); $('.shots').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' }); fill(sample.i.map(x => x.src), true); });
    $('#clear') && ($('#clear').onclick = () => { up = isT ? [] : up.map(() => null); sample = null; paint(); });
    $('#gen') && ($('#gen').onclick = () => generate(t, c, sample));
  };
  file.onchange = () => { const fs = [...file.files].filter(f => f.type.startsWith('image/')); if (!fs.length) { toast('Those files aren’t photos. Try JPG, PNG or HEIC.'); return; } sample = null; fill(fs.map(f => URL.createObjectURL(f)), true); file.value = ''; if (!isT && fs.length > N) toast(`This tool uses ${N} photos. The first ${N} are in.`); else if (!isT && N > 1) toast('Tap two photos to swap them'); };
  const zone = $('.tbody');
  ['dragenter', 'dragover'].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.remove('over'); }));
  zone.addEventListener('drop', e => { const fs = [...(e.dataTransfer?.files || [])].filter(f => f.type.startsWith('image/')); if (fs.length) { sample = null; fill(fs.map(f => URL.createObjectURL(f)), true); } });
  $$('.slot').forEach(b => b.addEventListener('click', () => { const k = +b.dataset.k; if (!up.some(Boolean)) return; if (sel < 0) { if (!up[k]) { file.click(); return; } sel = k; paint(); } else { if (sel !== k) { [up[sel], up[k]] = [up[k], up[sel]]; } sel = -1; paint(); } }));
  wire();
}
function pickSample(t, c) { const used = new Set(allPosts().filter(p => toolOf(p) === t.id).slice(0, 12).map(p => p.a)); const opts = (t.ex || []).map(id => A[id]).filter(a => a && a.i?.length >= (t.type === 'video-templates' ? 1 : t.inputs.length) && a.id !== c.id); return opts.find(a => !used.has(a.id)) || opts[0] || c; }
function generate(t, c, sample) {
  const res = sample || c, s = $('#screen'), own = !sample;
  s.closest('.stage').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  s.style.aspectRatio = ratio(res); s.classList.toggle('tall', isTall(res));
  s.innerHTML = `${dv(res, { p: 0, lazy: false, dev: true })}<div class="gen" id="gp"><span class="pill">${ICON.lines}Developing…</span></div>`;
  $('#cta').innerHTML = `<button class="btn mint lg" disabled>Developing your ${t.type.startsWith('video') ? 'video' : 'photo'}…</button>`;
  const d = $('.dv', s);
  setTimeout(() => $('#gp')?.remove(), 700);
  develop(d, 100, RM ? 10 : 2400);
  setTimeout(() => {
    d.classList.add('flash');
    if (res.v) { s.insertAdjacentHTML('beforeend', `<video src="${M(res.o.src)}" poster="${M(res.o.poster)}" muted playsinline loop autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2"></video>`); const nv = $('video', s); nv.addEventListener('playing', () => nv.classList.add('on'), { once: true }); nv.play().catch(() => { }); }
    s.insertAdjacentHTML('beforeend', `<div class="cap"><span class="pill">${own ? 'Example result · processing is simulated' : 'Your result'}</span></div>`);
    if (!res.v && res.i?.[0]?.src) { s.insertAdjacentHTML('beforeend', `<button class="pill bab" id="bat" aria-pressed="false">${ICON.eye}Before / after</button>`); }
    wireStage(t, c, res);
    $('#cta').innerHTML = `<button class="btn mint lg" id="pst">${ICON.upload}Post it</button><a class="btn lg" id="dl" href="${M(res.o.src)}" download>${ICON.download}Save</a><button class="btn lg" id="shr">${ICON.share}Share</button><button class="btn lg ghost" id="again" aria-label="Start over">${ICON.remix}</button>`;
    $('#pst').onclick = () => publishSheet(t, res, sample);
    $('#shr').onclick = () => { const url = shareUrl('tool-' + t.id); if (navigator.share) navigator.share({ title: t.name, text: `I made this with ${t.name} on AutoHDR`, url }).catch(() => { }); else (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copied. Friends open it and make their own.'), () => toast(url)); };
    $('#again').onclick = () => render();
    $('#bat')?.addEventListener('click', e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); $('#cmp')?.remove(); if (!on) return;
      s.insertAdjacentHTML('beforeend', `<div id="cmp" class="ba" style="--x:50%;position:absolute;inset:0;z-index:6"><img src="${M(res.i[0].src)}" alt="Before"><img class="top" src="${M(res.o.src)}" alt="After"><span class="knob"></span><span class="pill l">Before</span><span class="pill r">After</span></div>`); wireBA($('#cmp')); });
  }, RM ? 50 : 2500);
}
function publishSheet(t, res, sample) {
  const shoot = !res.v && sample?.s && SHOOT[sample.s];
  let which = 'one';
  const s = sheet(`<h2>Post to the live feed</h2><p class="mute" style="font-size:14px">It starts in the darkroom as a line drawing. Ten ratings from other photographers and it develops into the main feed.</p>
  <button class="opt on" data-w="one">${dv(res, { edge: false })}<span><b>Just this ${res.v ? 'video' : 'photo'}</b><span>${esc(t.name)}</span></span></button>
  ${shoot ? `<button class="opt" data-w="shoot"><img src="${M(thumb(A[shoot.a[0]]))}" alt=""><span><b>The whole shoot</b><span>${shoot.a.length} results from ${esc(shoot.name)}</span></span></button>` : ''}
  <button class="btn mint lg" id="go">Post it</button>`);
  $$('.opt', s).forEach(b => b.onclick = () => { which = b.dataset.w; $$('.opt', s).forEach(x => x.classList.toggle('on', x === b)); });
  $('#go', s).onclick = () => {
    const id = 'you-' + Date.now().toString(36);
    const p = { id, mine: true, au: 'You', l: 0, r: 0, at: NOW.toISOString(), tool: t.id, dc: 3, ty: which === 'shoot' ? 'shoot' : 'single', s: which === 'shoot' ? shoot.id : null, a: res.id, mineAssets: which === 'shoot' ? null : [res.id] };
    S.mine.unshift(p); xp(25); save(); s.remove();
    shareSheet(p, true);
  };
}
function shareUrl(h) { return location.href.split('#')[0] + '#' + h; }
function shareSheet(p, fresh) {
  const url = shareUrl('post-' + p.id), t = TOOL[toolOf(p)];
  const s = sheet(`<h2>${fresh ? 'Posted. Now get it developed.' : 'Share this edit'}</h2><p class="mute" style="font-size:14px">${fresh || developing(p) ? 'Send it to friends. Each rating develops it 10% until it’s live for everyone, and every friend who taps Recreate counts toward your rank.' : `Your friend opens it, sees who shot it and can recreate it with ${t ? esc(t.name) : 'the same tool'} in one tap.`}</p>
  <div class="link"><span>${esc(url)}</span><button class="btn sm white" id="cp">${ICON.copy}Copy</button></div>
  ${navigator.share ? `<button class="btn" id="ns">${ICON.share}More ways to share</button>` : ''}
  ${fresh ? `<button class="btn mint" id="see">See it in the darkroom</button>` : ''}`);
  $('#cp', s).onclick = () => { (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copied'), () => toast('Copy the link above')); };
  $('#ns', s)?.addEventListener('click', () => navigator.share({ title: 'AutoHDR', text: `Made with ${t ? t.name : 'AutoHDR'}`, url }).catch(() => { }));
  $('#see', s)?.addEventListener('click', () => { s.remove(); F = { ...F0 }; go('feed'); setTimeout(() => (REEL() ? $('.slide.mine') : $('.tray'))?.scrollIntoView({ behavior: 'smooth', block: REEL() ? 'start' : 'center' }), 250); });
}
function sheet(html) {
  const s = document.createElement('div'); s.className = 'scrim'; s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="ib x" aria-label="Close">${ICON.x}</button>${html}</div>`;
  document.body.append(s); const close = () => { s.remove(); removeEventListener('keydown', k); };
  const k = e => { if (e.key === 'Escape') close(); };
  s.onclick = e => { if (e.target === s) close(); }; $('.x', s).onclick = close; addEventListener('keydown', k);
  setTimeout(() => $('.sheet button:not(.x), .sheet input', s)?.focus({ preventScroll: true }), 50);
  watchDevelop(s);
  return s;
}

/* ================= LEADERBOARD ================= */
let LB = { tab: 'photographers', win: 'week' };
function board(tab, win) {
  const span = { day: 1, week: 7, month: 31, all: 1e9 }[win];
  const ps = allPosts().filter(p => !p.mine && age(p) <= span);
  const prev = allPosts().filter(p => !p.mine && age(p) > span && age(p) <= span * 2);
  const agg = (list, keyf) => { const m = {}; list.forEach(p => { const k = keyf(p); if (!k) return; (m[k] ??= { name: k, pts: 0, n: 0, recs: 0, best: [], tools: new Set() }); const r = m[k]; r.pts += points(p); r.n++; r.recs += recs(p); r.best.push(p); if (toolOf(p)) r.tools.add(toolOf(p)); }); return m; };
  const kf = tab === 'builders' ? p => TOOL[toolOf(p)]?.by : p => p.au;
  const cur = agg(ps, kf), old = agg(prev, kf);
  const oldRank = Object.values(old).sort((a, b) => b.pts - a.pts).map(r => r.name);
  const rows = Object.values(cur).sort((a, b) => b.pts - a.pts);
  rows.forEach((r, i) => { const o = oldRank.indexOf(r.name); r.move = o < 0 ? 'new' : o - i; r.best.sort((a, b) => points(b) - points(a)); });
  return rows;
}
function leadersPage() {
  const rows = board(LB.tab, LB.win), b = LB.tab === 'builders';
  const myPts = S.mine.reduce((s, p) => s + 40, 0) + S.xp;
  const myRank = rows.filter(r => r.pts > myPts).length + 1, ahead = rows[myRank - 2];
  app.innerHTML = `<div class="wrap"><div class="lb-h"><span class="tag" style="color:var(--gold)">${ICON.trophy}Season 1 · ${{ day: 'Today', week: 'This week', month: 'This month', all: 'All time' }[LB.win]}</span><h1>${b ? 'Top tool builders' : 'Top photographers'}</h1>
  <p>${b ? 'Builders climb when photographers post with their tools and rate the results.' : 'Ratings from the darkroom, likes, and every time someone recreates your edit. Today resets at midnight. All time never does.'}</p></div>
  <div class="lb-c"><div class="seg">${[['photographers', 'Photographers'], ['builders', 'Tool builders']].map(([k, l]) => `<button class="${LB.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="seg">${[['day', 'Today'], ['week', 'Week'], ['month', 'Month'], ['all', 'All time']].map(([k, l]) => `<button class="${LB.win === k ? 'on' : ''}" data-win="${k}">${l}</button>`).join('')}</div></div>
  ${rows.length >= 3 ? `<div class="podium">${[0, 1, 2].map(i => { const r = rows[i]; const p = r.best.find(x => { const z = postAssets(x)[0]; return z && !GRAY.has(thumb(z).split('/').pop()); }) || r.best[0]; const bt = b ? D.tools.filter(t => t.by === r.name).sort((x, y) => toolStats(y.id).n - toolStats(x.id).n)[0] : null; return `<a class="pod p${i + 1}" href="${bt ? `#tool-${bt.id}` : `#u-${encodeURIComponent(r.name)}`}">${dv(bt ? A[bt.creator] : postAssets(p)[0], { edge: false, dev: true, p: 0 }).replace('<div class="dv ', `<div data-in="pod-${LB.tab}-${LB.win}-${i}" class="dv `)}<div class="in"><span class="rk">${i + 1}</span>${b ? '' : av(r.name)}<b>${esc(r.name)}</b><span class="pts">${r.pts.toLocaleString()}</span><small>${b ? `${r.tools.size} tool${r.tools.size > 1 ? 's' : ''} · ${r.n} post${r.n > 1 ? 's' : ''} with them` : `${r.n} post${r.n > 1 ? 's' : ''} · recreated ${r.recs}×`}</small></div></a>`; }).join('')}</div>` : ''}
  <div class="lb" role="list">${(() => { const meRow = b ? '' : `<div class="lr me" role="listitem"><span class="rk">${myRank}</span><span class="nm">${av('You')}<div><b>You ${lvl('You')}</b><span>${ahead ? `${(ahead.pts - myPts + 1).toLocaleString()} points to pass ${esc(ahead.name)}` : 'You’re on top'}</span></div></span><span class="th"></span><span class="pts">${myPts.toLocaleString()}<small>points</small></span></div>`;
    const list = rows.slice(3, 20).map((r, i) => rowHTML(r, i + 4 + (!b && r.pts < myPts ? 1 : 0), b)); if (meRow) { const at = Math.max(0, Math.min(list.length, myRank - 4)); list.splice(at, 0, meRow); }
    return list.join('') || (rows.length < 3 ? `<div class="empty"><h3>Quiet so far</h3><p>No one has posted in this window yet. Be first.</p></div>` : ''); })()}</div>
  <div class="how"><div><b>Get developed</b><p>New posts land in the darkroom. Ten ratings and yours is live for everyone. First posts always go to the front.</p></div><div><b>Get recreated</b><p>Every time someone taps Recreate on your edit and posts, you earn 5 points. That’s how a good edit keeps paying.</p></div><div><b>Stay on the board</b><p>Weekly winners get featured on AutoHDR’s Instagram. All-time ranks stay on your profile for good.</p></div></div></div>`;
  $$('[data-tab]').forEach(x => x.onclick = () => { LB.tab = x.dataset.tab; leadersPage(); });
  $$('[data-win]').forEach(x => x.onclick = () => { LB.win = x.dataset.win; leadersPage(); });
  watchDevelop(app);
}
function rowHTML(r, n, b) {
  const mv = r.move === 'new' ? '<small class="up">new</small>' : r.move > 0 ? `<small class="up">▲${r.move}</small>` : r.move < 0 ? `<small class="down">▼${-r.move}</small>` : '<small class="dim">–</small>';
  const bt = b && D.tools.find(t => t.by === r.name); return `<a class="lr" role="listitem" href="${bt ? `#tool-${bt.id}` : `#u-${encodeURIComponent(r.name)}`}"><span class="rk">${n}${mv}</span><span class="nm">${b ? `<span class="av" style="background:#1a2f33;color:var(--ice)">${ICON.tools}</span>` : av(r.name)}<div><b>${esc(r.name)} ${b ? '' : lvl(r.name)}</b><span>${b ? [...r.tools].slice(0, 2).map(id => TOOL[id]?.name).join(', ') : `${r.n} post${r.n > 1 ? 's' : ''} · recreated ${r.recs}×`}</span></div></span><span class="th">${(b ? D.tools.filter(t => t.by === r.name).slice(0, 3).map(t => A[t.creator]) : r.best.slice(0, 3).map(p => postAssets(p)[0])).map(a => `<img src="${M(thumb(a))}" alt="" loading="lazy">`).join('')}</span><span class="pts">${r.pts.toLocaleString()}<small>points</small></span></a>`;
}

/* ================= PROFILE ================= */
function profilePage(enc) {
  const name = decodeURIComponent(enc);
  const ps = allPosts().filter(p => p.au === name && postAssets(p).length).sort((a, b) => points(b) - points(a));
  if (!ps.length) { app.innerHTML = `<div class="wrap empty"><h3>No posts from ${esc(name)} yet</h3><a class="btn" style="margin-top:16px" href="#feed">Back to the live feed</a></div>`; return; }
  const wk = board('photographers', 'week'), all = board('photographers', 'all');
  const rw = wk.findIndex(r => r.name === name) + 1, ra = all.findIndex(r => r.name === name) + 1;
  const pts = ps.reduce((x, p) => x + points(p), 0), rc = ps.reduce((x, p) => x + recs(p), 0), avg = ps.reduce((x, p) => x + rating(p), 0) / ps.length;
  const tools = {}; ps.forEach(p => { const t = toolOf(p); if (t) tools[t] = (tools[t] || 0) + 1; });
  const fav = Object.entries(tools).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => TOOL[id]).filter(Boolean);
  const me = name === 'You';
  app.innerHTML = `<div class="wrap"><div class="prof"><div class="prof-h">${av(name, 'xl')}<div><h1>${esc(name)}</h1><p class="mute">${lvl(name)} · ${ps.length} posts${fav.length ? ` · mostly ${fav.map(t => esc(t.name)).join(', ')}` : ''}</p></div>${me ? '' : `<button class="btn ${S.fol[name] ? '' : 'mint'}" id="fol">${S.fol[name] ? 'Following' : 'Follow'}</button>`}</div>
  <div class="stats"><div><b>${rw ? '#' + rw : '–'}</b><small>this week</small></div><div><b>${ra ? '#' + ra : '–'}</b><small>all time</small></div><div><b>${avg.toFixed(1)}★</b><small>average rating</small></div><div><b>${rc}×</b><small>recreated</small></div><div><b>${pts.toLocaleString()}</b><small>points</small></div></div></div>
  <div class="made-h" style="margin-top:34px"><h2>Best work</h2></div><div class="grid" id="pg">${ps.slice(0, 12).map(cardHTML).join('')}</div></div>`;
  wireCards(app); watchDevelop(app); autoVideos(app);
  $('#fol')?.addEventListener('click', e => { S.fol[name] = !S.fol[name]; save(); profilePage(enc); });
}

/* ================= ME ================= */
function meSheet() {
  const L = level('You'), cur = (L - 1) * 100, nxt = L * 100, pct = Math.max(4, Math.min(100, (S.xp - cur) / (nxt - cur) * 100));
  const posted = S.mine.length, rated = Object.keys(S.rates).length;
  const badges = [['First post', posted > 0], ['First develop', rated > 0], ['Darkroom 5', S.today >= GOAL], [`${S.streak}-day streak`, S.streak >= 3], ['Recreated 10×', false], ['Weekly top 10', false]];
  sheet(`<div class="who-row">${av('You', 'lg')}<div class="t"><b>You ${lvl('You')}</b><span>${S.xp} XP · ${nxt - S.xp} to level ${L + 1}. Ratings earn 5, developing a post 15, posting 25.</span></div></div>
  <div class="prog"><i style="width:${pct}%"></i></div>
  <div class="io"><div><small>Developed today</small><b>${Math.min(S.today, GOAL)} of ${GOAL}</b></div><div><small>Streak</small><b>${S.streak} days</b></div></div>
  <div class="badges">${badges.map(([n, g]) => `<div class="${g ? 'got' : ''}"><span class="e">${g ? '◆' : '◇'}</span>${esc(n)}</div>`).join('')}</div>
  <div style="display:flex;gap:8px">${S.mine.length ? `<a class="btn" style="flex:1" href="#u-You">Your profile</a>` : ''}<a class="btn mint" style="flex:1" href="#darkroom">${ICON.star}Rate new posts</a></div>`);
}

/* ================= CASE STUDY ================= */
function coverPage() {
  const hp = heroPost(), ha = hp && postAssets(hp)[0];
  const TR = innerWidth < 900 ? 'trailer-phone.mp4' : 'trailer-laptop.mp4';
  document.body.classList.add('covermode');
  app.innerHTML = `<section class="cover" aria-label="About this entry">${ha ? dv(ha, { p: RM ? 100 : 0, lazy: false, dev: true, alt: '', bp: 'bp2/' + ha.o.src.split('/').pop() }) : ''}
  <div class="cv-in"><div class="cv-meter" aria-hidden="true"><span class="cv-dot"></span><span id="cvm">Developing 0%</span><span class="cv-bar"><i id="cvb"></i></span></div>
  <h1>Every photo<br>develops.</h1>
  <p>A live feed and tool pages for AutoHDR, built on one idea: a photo starts as a line drawing and becomes the real image.<span class="cv-more"> You see it when the feed opens, while your result is made, and in the darkroom, where each rating develops a new post until it’s live.</span></p>
  <div class="cv-cta"><a class="btn mint lg" href="#feed">${ICON.feed}Open the prototype</a><button class="cv-txt" id="cvt">${ICON.play}Watch the trailer <small>1 min</small></button><a class="cv-txt" href="#story">${ICON.lines}Read the case study</a></div>
  <p class="cv-by">A concept for the AutoHDR UI/UX design challenge, by AJ</p></div></section>`;
  const d = $('.cover .dv'), m = $('#cvm'), bar = $('#cvb');
  const read = () => { if (!d || !d.isConnected) return; const v = Math.round(parseFloat(getComputedStyle(d).getPropertyValue('--p')) || 0); m.textContent = v >= 100 ? 'Developed · live' : `Developing ${v}%`; bar.style.width = v + '%'; if (v >= 100) $('.cv-meter').classList.add('done'); else requestAnimationFrame(read); };
  if (d && !RM) { setTimeout(() => develop(d, 100, 3400), 300); requestAnimationFrame(read); } else if (m) { m.textContent = 'Developed · live'; bar.style.width = '100%'; }
  $('#cvt').onclick = () => { const s = sheet(`<div class="cv-vid"><video controls autoplay playsinline src="${TR}" poster="${M(BP('media/c03.jpg'))}"></video></div>`); s.classList.add('vidsheet'); };
  cleaners.push(() => document.body.classList.remove('covermode'));
}
function storyPage() {
  const TRAILER = innerWidth < 900 ? 'trailer-phone.mp4' : 'trailer-laptop.mp4';
  const five = TOOL['five-shot-sunlit-architecture-montage'], c5 = A[five.creator];
  app.innerHTML = `<article class="wrap story">
  <span class="tag">Case study · AutoHDR tool pages and live feed</span><h1 style="margin-top:12px">Real photos to show what to upload. Line drawings for the moment it develops.</h1>
  <p class="lede">Two ideas carry this design. On tool pages, you see the creator’s real photos, numbered, lighting up as each one plays in the result. Across the product, AutoHDR’s bits-to-house hero becomes one motion: a photo starts as a line drawing and develops into the real image. It opens the feed, it shows your result being made, and it’s how new work gets seen.</p>
  <div class="fig"><video controls playsinline preload="metadata" poster="${M(BP('media/c03.jpg'))}" src="${TRAILER}" style="width:100%;display:block;background:#000;${innerWidth < 900 ? 'max-height:78dvh' : ''}"></video></div><p class="cap2">One minute, recorded in Chrome on the working site: tool page, upload, result, darkroom, feed and leaderboard.</p>
  <div class="fig shots5">${c5.i.map((x, k) => `<figure><img src="${M(x.src)}" alt="${esc(five.inputs[k].n)}" loading="lazy"><figcaption><b>${k + 1}</b> ${esc(five.inputs[k].n)}</figcaption></figure>`).join('')}</div><p class="cap2">The five photos Five Shot Sunlit Architecture Montage needs, as the tool page shows them.</p>
  <h2>1. The brief’s hard question</h2>
  <p>A photographer sees Five Shot Sunlit Architecture Montage in an ad. Which five photos do they need, can they tell the two window shots apart, and where does each land in the video?</p>
  <p><strong>Answer: the creator’s own five photos, in order, in sync with the video.</strong> Each slot shows a real example with a two-to-four-word name. As the clip plays, the matching slot lights up and fills a small progress bar, so you see shot 2 hand off to shot 3. Hover or tap a slot to read what it needs and jump the video there. On a phone, the video, all five slots and the upload button fit on one screen.</p>
  <p>Drop your photos in any order and tap two to swap them. Try the samples and each one develops from its line drawing into its slot. Then the result develops on the stage, ending on Post, Save and Share.</p>
  <h2>2. Getting noticed on day one</h2>
  <p>Big feeds reward people who already have followers. So every new post starts in <strong>the darkroom</strong>, a strip at the top of the live feed on a laptop, and posts inside the feed on a phone, that every member sees first. Posts show as drawings. Each rating develops them 10%. At ten ratings they go live. First posts always go to the front.</p>
  <p>On a phone the feed is one post per screen, and every post develops from its drawing as you arrive. Every fifth screen is a darkroom post you can rate right there, so getting new photographers seen is part of scrolling, not a separate chore. Your own new post sits first, with a Share button to bring in ratings. Press and hold any edit to see the original photo, and swipe sideways to go through a whole shoot.</p>
  <div class="loop"><div><b>Post</b>from any tool</div><div><b>Darkroom</b>starts as lines</div><div><b>Rated</b>by 10 members</div><div><b>Live</b>in the main feed</div><div><b>Recreated</b>friends post theirs</div></div>
  <p>Rating five a day is the daily habit, tracked by the ring in the header. It’s quick, it’s visual and it’s useful: your vote is what makes someone’s photo appear.</p>
  <h2>3. Why people stay for years</h2>
  <ul><li><strong>Recreations are the currency.</strong> Every Recreate that turns into a post earns the original photographer 5 points and counts toward the tool builder’s rank. Sharing is how you climb.</li>
  <li><strong>Boards at four time scales.</strong> Today resets nightly so anyone can win a day. All time never resets, so the greats stay visible.</li>
  <li><strong>Builders compete too.</strong> They rank by how many photographers post with their tools and how those posts are rated.</li></ul>
  <h2>4. Marketing and conversion</h2>
  <ul><li>Ad links land on the tool page with the result already playing and the upload button in reach of a thumb.</li><li>Recording mode keeps the top third of the phone clear for an affiliate’s face, with the result and the upload button below it.</li><li>Prospects see a live, unfiltered feed of real results, each with Recreate.</li></ul>
  <h2>5. What I left out on purpose</h2>
  <p>Comments, DMs, stories and follower counts. They add noise and reward the already-famous. Ratings, recreations and the darkroom do the social work with less text and fewer buttons.</p>
  <h2>6. What I’d test first</h2>
  <ul><li>Share of first-time visitors who upload from an ad link, with and without the synced example photos.</li><li>Darkroom completion: how many members rate five a day, and for how many days in a row.</li><li>Time for a first post to go live. The goal is under one hour.</li></ul>
  <p class="dim" style="margin-top:40px;font-size:13px">People, dates, scores and recreation counts are sample data from the AutoHDR design kit. Photos and videos are real example results. Uploads and processing are simulated.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><a class="btn mint" href="#tool-five-shot-sunlit-architecture-montage">Open the Five Shot tool page</a><a class="btn" href="#feed">Open the live feed</a></div></article>`;
  watchDevelop(app);
}

/* ---------- sky ---------- */
function sky() {
  const cv = $('#sky'), ctx = cv.getContext('2d'); let W, H; const st = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  for (let i = 0; i < 60; i++) st.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.4 + .3, v: Math.random() * .0001 + .00002, a: Math.random() });
  if (RM) { st.forEach(p => { ctx.fillStyle = `rgba(48,212,241,${.2 + p.a * .4})`; ctx.fillRect(p.x * W, p.y * H, p.s, p.s); }); return; }
  const f = ts => { ctx.clearRect(0, 0, W, H); for (const p of st) { p.y -= p.v; if (p.y < 0) p.y = 1; ctx.fillStyle = `rgba(48,212,241,${.12 + .45 * Math.abs(Math.sin(ts / 2200 + p.a * 6))})`; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s, 0, 7); ctx.fill(); } requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

shell(); render();
})();
