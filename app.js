{
/* AutoHDR Studio concept: tool pages + live feed. Data: window.D (built from the AutoHDR designer kit). */
const D = window.D;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NOW = new Date(new Date(D.now).getTime() + 3600e3);
const DAY = 864e5;
const TYPES = { 'photo-models': 'Photo model', 'photo-presets': 'Photo preset', 'video-presets': 'Video preset', 'video-templates': 'Video template' };
const TYPEP = { 'photo-models': 'Photo models', 'photo-presets': 'Photo presets', 'video-presets': 'Video presets', 'video-templates': 'Video templates' };
const ICON = {
  heart: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  share: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg>',
  star: '<svg class="ico f" viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
  remix: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0113.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 01-13.7 5.6L4 15.3M4 20v-4.7h4.7"/></svg>',
  feed: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8.5v7l5.5-3.5z"/></svg>',
  wand: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 20L15 9m2-5v3m-1.5-1.5h3M19 11v2m-1-1h2M9 4v2M8 5h2"/></svg>',
  trophy: '<svg class="ico" viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4v1a4 4 0 004 4m8-5h4v1a4 4 0 01-4 4M12 13v4m-4 3h8l-1-3H9z"/></svg>',
  plus: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  user: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  upload: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 16V4m0 0L7 9m5-5l5 5M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3"/></svg>',
  play: '<svg class="ico f" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>',
  mute: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6m0-6l-4 6"/></svg>',
  vol: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
  x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  grid: '<svg class="ico" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  list: '<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="11" rx="2"/><path d="M5 18h14M5 21h9"/></svg>',
  check: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  arrows: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg>',
  fire: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 21c-4 0-7-2.7-7-6.5 0-3.8 3.4-5.6 4-9.5 2.6 1.6 3.8 3.8 3.6 6.3 1-.6 1.8-1.7 2-3 2 1.8 3.4 4 3.4 6.4 0 3.6-2.6 6.3-6 6.3z"/></svg>',
  rec: '<svg class="ico" viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="15" r="2.5"/></svg>',
  crown: '<svg class="ico" viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
  medal: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="15" r="5"/><path d="M8.5 11L6 3h4l2 5 2-5h4l-2.5 8"/></svg>',
  spark: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l1.8 5.5L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.5z"/></svg>',
  eye: '<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
};

/* ---------- data ---------- */
const TOOL = Object.fromEntries(D.tools.map(t => [t.id, t]));
const A = D.assets;
const SHOOT = Object.fromEntries(D.shoots.map(s => [s.id, s]));
const S = load();
function load() { try { return Object.assign({ likes: {}, rates: {}, mine: [], xp: 120, days: 3, last: '', fol: {}, done: {} }, JSON.parse(localStorage.getItem('ahdr-studio') || '{}')); } catch (e) { return { likes: {}, rates: {}, mine: [], xp: 120, days: 3, last: '', fol: {}, done: {} }; } }
function save() { try { localStorage.setItem('ahdr-studio', JSON.stringify(S)); } catch (e) { } }
const toolOfPost = p => p.tool || (p.a && A[p.a] ? A[p.a].t : null);
function allPosts() { return S.mine.concat(D.posts); }
const POST = () => Object.fromEntries(allPosts().map(p => [p.id, p]));
function likes(p) { return p.l + (S.likes[p.id] ? 1 : 0); }
function rating(p) { const n = 12 + (p.l % 20); const mine = S.rates[p.id]; return mine ? (p.r * n + mine) / (n + 1) : p.r; }
const age = p => (NOW - new Date(p.at)) / DAY;
function ago(at) { const d = (NOW - new Date(at)) / 1000; if (d < 60) return 'just now'; if (d < 3600) return Math.floor(d / 60) + 'm'; if (d < 86400) return Math.floor(d / 3600) + 'h'; if (d < 86400 * 7) return Math.floor(d / 86400) + 'd'; return new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
const hot = p => (likes(p) + rating(p) * 30) / Math.pow(age(p) + 2, 1.15);
function hue(n) { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function av(name, cls = '') { const h = hue(name); const pal = [['#30d4f1', '#96effe'], ['#4dffbf', '#30d4f1'], ['#ffd27a', '#ff9f7a'], ['#96effe', '#b9a7ff'], ['#7af0c8', '#d5ff8a']][h % 5]; const ini = name === 'You' ? 'Y' : name.split(' ').map(w => w[0]).slice(0, 2).join(''); return `<span class="av ${cls}" style="background:linear-gradient(135deg,${pal[0]},${pal[1]})">${esc(ini)}</span>`; }
const points = p => likes(p) + Math.round(rating(p) * 10);
const authorPts = {}; for (const p of D.posts) authorPts[p.au] = (authorPts[p.au] || 0) + points(p);
function level(name) { const pts = name === 'You' ? S.xp : (authorPts[name] || 0); return Math.min(50, Math.floor(Math.sqrt(pts / 18)) + 1); }
const lvl = n => `<span class="lvl" title="Creator level">Lv ${level(n)}</span>`;
const stars = (r, sz = '') => `<span class="stars ${sz}">${[1, 2, 3, 4, 5].map(i => `<span style="opacity:${r >= i - .25 ? 1 : .25}">${ICON.star}</span>`).join('')}</span>`;
const thumb = a => a ? (a.v ? a.o.poster : a.o.src) : '';
function postAssets(p) { if (p.ty === 'shoot') return (SHOOT[p.s]?.a || []).map(id => A[id]).filter(Boolean); if (p.mineAssets) return p.mineAssets.map(id => A[id]); return p.a && A[p.a] ? [A[p.a]] : []; }
function toolStats(id) { const ps = D.posts.filter(p => toolOfPost(p) === id); const n = ps.length + S.mine.filter(p => toolOfPost(p) === id).length; const r = ps.length ? ps.reduce((s, p) => s + p.r, 0) / ps.length : 4.5; return { n, r }; }
function shareUrl(h) { let base = location.href.split('#')[0]; try { if (document.referrer && /claude\.(ai|site)/.test(document.referrer)) base = document.referrer.split('#')[0]; } catch (e) { } return base + '#' + h; }
// weekly winners
const weekPosts = D.posts.filter(p => age(p) <= 7);
const weekWinner = weekPosts.slice().sort((a, b) => points(b) - points(a))[0];
const dayTop = new Set(D.posts.filter(p => age(p) <= 1.5).sort((a, b) => points(b) - points(a)).slice(0, 10).map(p => p.id));

/* ---------- shell ---------- */
const app = $('#app');
let route = '', F = { type: 'all', tool: null, time: 'all', minR: 0, sort: 'hot', view: 'stream' };
let LB = { tab: 'photographers', win: 'week' };
function shell() {
  document.body.insertAdjacentHTML('afterbegin', `<canvas id="sky"></canvas><div class="glow"></div>
  <header class="hd"><a class="brand" href="#feed"><img src="brand/logo.png" alt="">AutoHDR</a>
  <nav class="nav" aria-label="Main"><a href="#create" data-r="create">Create</a><a href="#feed" data-r="feed">Live feed</a><a href="#tonight" data-r="tonight">Tonight</a><a href="#leaders" data-r="leaders">Leaderboard</a></nav>
  <div class="hd-r"><button class="me-chip" id="me">${av('You')}<span>Lv <b id="melv">${level('You')}</b></span><span class="streak">${ICON.fire.replace('class="ico"', 'class="ico" style="width:15px;height:15px"')} ${S.days}</span></button><a class="btn mint sm" href="#create">${ICON.upload}Start editing</a></div></header>
  <nav class="tabs" aria-label="Tabs"><a href="#feed" data-r="feed">${ICON.feed}Feed</a><a href="#create" data-r="create">${ICON.wand}Create</a><a class="plus" href="#create" aria-label="New edit"><span>${ICON.plus}</span></a><a href="#tonight" data-r="tonight">${ICON.crown}Tonight</a><a href="#leaders" data-r="leaders">${ICON.trophy}Top</a></nav>`);
  $('#me').onclick = meSheet;
  sky();
}
function setNav(r) { $$('[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === r)); }
function toast(t) { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2200); }
function xp(n, el) { S.xp += n; save(); $('#melv').textContent = level('You'); if (!el) return; const r = el.getBoundingClientRect(); const d = document.createElement('div'); d.className = 'xp'; d.textContent = '+' + n + ' XP'; d.style.left = r.left + r.width / 2 - 20 + 'px'; d.style.top = r.top - 10 + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1200); }

/* ---------- router ---------- */
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
addEventListener('hashchange', render);
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'feed';
  cleanup(); document.body.classList.remove('recmode', 'cta');
  if (h.startsWith('tool-') && TOOL[h.slice(5)]) { route = 'tool'; toolPage(TOOL[h.slice(5)]); }
  else if (h.startsWith('post-')) { route = 'post'; postPage(h.slice(5)); }
  else if (h.startsWith('examples-') && TOOL[h.slice(9)]) { route = 'feed'; F = { ...F, tool: h.slice(9), type: 'all' }; feedPage(); }
  else if (h === 'create' || h.startsWith('create-')) { route = 'create'; createPage(h.slice(7)); }
  else if (h === 'leaders') { route = 'leaders'; leadersPage(); }
  else if (h === 'tonight') { route = 'tonight'; tonightPage(); }
  else if (h === 'about') { route = 'about'; aboutPage(); }
  else { route = 'feed'; feedPage(); }
  setNav(route === 'tool' ? 'create' : route === 'post' ? 'feed' : route);
  scrollTo(0, 0);
}
let cleaners = [];
function cleanup() { cleaners.forEach(f => { try { f(); } catch (e) { } }); cleaners = []; $$('video').forEach(v => v.pause()); $$('.scrim').forEach(x => x.remove()); }

/* ---------- video autoplay + timeline sync ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && e.intersectionRatio > .55) { v.play().catch(() => { }); } else v.pause(); }), { threshold: [0, .55, .9] });
function autoVideos(root) { $$('video[data-auto]', root).forEach(v => io.observe(v)); cleaners.push(() => $$('video[data-auto]', root).forEach(v => io.unobserve(v))); }
function activeIdx(a, t) { const tl = a.o.tl; if (!tl.length) return 0; const s = t >= a.o.dur ? tl[tl.length - 1] : tl.find(x => x[1] <= t && t < x[2]) || tl[tl.length - 1]; return s[0]; }
function syncVideo(v, a, cb) {
  let stop = false; const tick = () => { if (stop) return; cb(activeIdx(a, v.currentTime), v.currentTime); if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); };
  if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); else v.addEventListener('timeupdate', () => cb(activeIdx(a, v.currentTime), v.currentTime));
  ['loadedmetadata', 'seeked', 'ended', 'play'].forEach(ev => v.addEventListener(ev, () => { cb(activeIdx(a, v.currentTime), v.currentTime); if (ev === 'play' && v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); }));
  cleaners.push(() => stop = true);
}

/* ---------- FEED ---------- */
function filtered() {
  let ps = allPosts().filter(p => postAssets(p).length);
  if (F.type === 'shoot') ps = ps.filter(p => p.ty === 'shoot');
  else if (F.type === 'photo') ps = ps.filter(p => p.ty !== 'shoot' && postAssets(p)[0] && !postAssets(p)[0].v);
  else if (F.type === 'video') ps = ps.filter(p => p.ty !== 'shoot' && postAssets(p)[0]?.v);
  else if (TYPES[F.type]) ps = ps.filter(p => { const t = TOOL[toolOfPost(p)]; return p.ty !== 'shoot' && t && t.type === F.type; });
  if (F.tool) ps = ps.filter(p => toolOfPost(p) === F.tool || (p.ty === 'shoot' && postAssets(p).some(a => a.t === F.tool)));
  const win = { today: 1.5, week: 7, month: 31 }[F.time]; if (win) ps = ps.filter(p => age(p) <= win || p.mine);
  if (F.minR) ps = ps.filter(p => rating(p) >= F.minR);
  const k = F.sort === 'new' ? p => -age(p) : F.sort === 'top' ? p => points(p) : hot;
  ps.sort((a, b) => (b.mine ? 1e9 : 0) - (a.mine ? 1e9 : 0) || k(b) - k(a));
  // de-duplicate identical media in a row
  const seen = new Set(); return ps.filter(p => { const key = p.ty === 'shoot' ? p.s + p.au : p.a + p.au; if (seen.has(key)) return false; seen.add(key); return true; });
}
let feedN = 12;
function feedPage() {
  feedN = 12;
  const t = F.tool && TOOL[F.tool];
  const fresh = D.posts.filter(p => p.ty !== 'shoot' && postAssets(p)[0]).sort((a, b) => age(a) - age(b)).filter((p, i, arr) => arr.findIndex(q => q.au === p.au) === i).slice(0, 10);
  app.innerHTML = `<div class="wrap">
  ${F.tool ? '' : spotHTML()}
  <div class="fbar"><div class="fbar-row chips" role="tablist" aria-label="What to show">${[['all', 'For you'], ['shoot', 'Shoots'], ['photo', 'Photos'], ['video', 'Videos'], ...Object.entries(TYPEP)].map(([k, l]) => `<button class="chip ${F.type === k ? 'on' : ''}" data-ty="${k}">${l}</button>`).join('')}</div>
  <div class="fbar-row chips">${t ? `<button class="chip x" id="clr">Made with ${esc(t.name)} ${ICON.x.replace('class="ico"', 'class="ico" style="width:14px;height:14px;vertical-align:-2px"')}</button>` : ''}
   <label class="sel"><span class="sr">Sort</span><select id="sort"><option value="hot">Trending</option><option value="new">Newest</option><option value="top">Top rated</option></select></label>
   <label class="sel"><span class="sr">Time</span><select id="time"><option value="all">All time</option><option value="today">Today</option><option value="week">This week</option><option value="month">This month</option></select></label>
   <label class="sel"><span class="sr">Rating</span><select id="minr"><option value="0">Any rating</option><option value="4">4★ and up</option><option value="4.5">4.5★ and up</option></select></label>
   <label class="sel"><span class="sr">Tool</span><select id="tool"><option value="">Any tool</option>${D.tools.map(x => `<option value="${x.id}" ${F.tool === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
   <span class="seg" style="margin-left:auto"><button data-v="stream" class="${F.view === 'stream' ? 'on' : ''}" aria-label="Stream view">${ICON.list.replace('class="ico"', 'class="ico" style="width:16px;height:16px"')}</button><button data-v="grid" class="${F.view === 'grid' ? 'on' : ''}" aria-label="Grid view">${ICON.grid.replace('class="ico"', 'class="ico" style="width:16px;height:16px"')}</button></span></div></div>
  <div class="layout"><div>
   ${t ? `<div class="card" style="display:flex;gap:14px;align-items:center;margin:8px 0 18px"><img src="${thumb(A[t.creator])}" alt="" style="width:64px;height:64px;border-radius:12px;object-fit:cover"><div style="flex:1"><b>${esc(t.name)}</b><div class="mute" style="font-size:13px">${TYPES[t.type]} by ${esc(t.by)} · ${toolStats(t.id).n} posts</div></div><a class="btn mint sm" href="#tool-${t.id}">${ICON.remix}Try it</a></div>` : `
   <section class="lane"><h2>${ICON.spark.replace('class="ico"', 'class="ico" style="color:var(--mint)"')}Fresh today <span class="pill">New photographers get seen first</span></h2><div class="row">${fresh.map(p => { const a = postAssets(p)[0]; return `<a class="fresh" href="#post-${p.id}"><img loading="lazy" src="${thumb(a)}" alt="${esc(a.o.alt)}"><span class="ring">${av(p.au)}</span><span class="who"><b>${esc(p.au)}</b>${ago(p.at)} ago</span></a>`; }).join('')}</div></section>`}
   <div id="list"></div><div id="more" style="height:40px"></div></div>
   <aside class="rail">${railHTML()}</aside></div></div>`;
  $('#sort').value = F.sort; $('#time').value = F.time; $('#minr').value = String(F.minR);
  $$('[data-ty]').forEach(b => b.onclick = () => { F.type = b.dataset.ty; feedPage(); });
  $('#sort').onchange = e => { F.sort = e.target.value; feedPage(); };
  $('#time').onchange = e => { F.time = e.target.value; feedPage(); };
  $('#minr').onchange = e => { F.minR = +e.target.value; feedPage(); };
  $('#tool').onchange = e => { F.tool = e.target.value || null; feedPage(); };
  $$('[data-v]').forEach(b => b.onclick = () => { F.view = b.dataset.v; feedPage(); });
  if ($('#clr')) $('#clr').onclick = () => { F.tool = null; history.replaceState(null, '', '#feed'); feedPage(); };
  railWire();
  const list = filtered();
  const box = $('#list');
  if (!list.length) { box.innerHTML = `<div class="empty"><h2>No posts match yet</h2><p class="mute">Be the first to post with these filters. Your work goes straight to the top of the feed.</p><a class="btn mint" href="#create">${ICON.upload}Start an edit</a></div>`; return; }
  const draw = () => {
    const part = list.slice(0, feedN);
    if (F.view === 'grid') box.innerHTML = `<div class="grid">${part.map(gridItem).join('')}</div>`;
    else { box.innerHTML = `<div class="stream">${part.map(postHTML).join('')}</div>`; wirePosts(box); }
  };
  draw();
  const mo = new IntersectionObserver(es => { if (es[0].isIntersecting && feedN < list.length) { feedN += 10; draw(); } }, { rootMargin: '800px' });
  mo.observe($('#more')); cleaners.push(() => mo.disconnect());
  wireSpot();
}
function gridItem(p) { const as = postAssets(p), a = as[0], t = TOOL[toolOfPost(p)]; return `<a class="gi" href="#post-${p.id}"><img loading="lazy" src="${thumb(a)}" alt="${esc(a.o.alt)}"><span class="ty pill">${p.ty === 'shoot' ? as.length + ' shots' : a.v ? ICON.play.replace('class="ico f"', 'class="ico f" style="width:12px;height:12px"') + ' Video' : 'Photo'}</span><span class="ov"><span>${esc(p.au)}<br><span class="dim">${t ? esc(t.name) : esc(SHOOT[p.s]?.name || '')}</span></span><span>${ICON.heart.replace('class="ico"', 'class="ico" style="width:13px;height:13px;vertical-align:-2px"')} ${likes(p)}</span></span></a>`; }

function mediaHTML(p, big) {
  const as = postAssets(p);
  if (p.ty === 'shoot' || as.length > 1) return `<div class="media"><div class="slides">${as.map((a, i) => `<div class="slide" data-i="${i}">${a.v ? `<video muted loop playsinline preload="none" poster="${a.o.poster}" src="${a.o.src}" data-auto></video>` : `<img loading="lazy" src="${a.o.src}" alt="${esc(a.o.alt)}">`}${!a.v && a.i[0] ? `<div class="before"><img loading="lazy" src="${a.i[0].src}" alt=""></div>` : ''}</div>`).join('')}</div>
    <span class="tag-ba pill">${as.length} shots · ${esc(SHOOT[p.s]?.name || 'Shoot')}</span><span class="hold pill" data-hold>${ICON.eye.replace('class="ico"', 'class="ico" style="width:14px;height:14px"')} Hold for before</span><div class="dots">${as.slice(0, 12).map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
  const a = as[0];
  if (a.v) return `<div class="media ${big ? '' : ''}"><video muted loop playsinline preload="metadata" poster="${a.o.poster}" src="${a.o.src}" data-auto data-sync="${a.id}"></video><span class="tag-ba pill m">${ICON.play.replace('class="ico f"', 'class="ico f" style="width:12px;height:12px"')} ${TYPES[TOOL[a.t]?.type] || 'Video'}</span><button class="sound" aria-label="Turn sound on">${ICON.mute}</button></div>
    ${a.i.length > 1 ? `<div class="strip" data-strip="${a.id}" aria-label="Input photos in order">${a.i.slice(0, 30).map((x, i) => `<button data-seek="${x.r[0] ? x.r[0][0] : 0}" aria-label="Photo ${i + 1}: ${esc(x.alt)}"><img loading="lazy" src="${x.src}" alt=""><b>${i + 1}</b></button>`).join('')}</div>` : ''}`;
  return `<div class="media"><img loading="lazy" src="${a.o.src}" alt="${esc(a.o.alt)}">${a.i[0] ? `<div class="before"><img loading="lazy" src="${a.i[0].src}" alt=""></div><span class="hold pill" data-hold>${ICON.eye.replace('class="ico"', 'class="ico" style="width:14px;height:14px"')} Hold for before</span>` : ''}<span class="tag-ba pill">${TYPES[TOOL[a.t]?.type] || 'Photo'}</span></div>`;
}
function postHTML(p) {
  const as = postAssets(p), t = TOOL[toolOfPost(p)] || TOOL[as[0]?.t];
  const st = t ? toolStats(t.id) : null, mr = S.rates[p.id] || 0;
  const win = weekWinner && p.id === weekWinner.id ? '<span class="badge-win">#1 this week</span>' : dayTop.has(p.id) ? '<span class="badge-win" style="background:linear-gradient(90deg,#30d4f1,#96effe);color:#001418">Daily top 10</span>' : '';
  return `<article class="post" data-p="${p.id}">${win}${mediaHTML(p)}
  <div class="meta"><div class="who-row">${av(p.au)}<div style="flex:1"><a class="n" href="#post-${p.id}">${esc(p.au)}</a> ${lvl(p.au)}<div class="t">${ago(p.at)}${p.ty === 'shoot' ? ' · whole shoot' : ''}${p.remixOf ? ` · <a class="remix" href="#post-${p.remixOf}">${ICON.remix.replace('class="ico"', 'class="ico" style="width:12px;height:12px;vertical-align:-2px"')} recreated from ${esc(POST()[p.remixOf]?.au || 'a post')}</a>` : ''}</div></div><a class="btn mint sm recreate" href="#tool-${t ? t.id : ''}" data-remix="${p.id}">${ICON.remix}Recreate</a></div>
  ${t ? `<a class="toolchip" href="#tool-${t.id}"><img loading="lazy" src="${thumb(A[t.creator])}" alt=""><span style="flex:1"><span class="k">Made with ${TYPES[t.type].toLowerCase()}</span><br><b>${esc(t.name)}</b> <span class="dim">by ${esc(t.by)}</span></span><span class="dim" style="font-size:12px;text-align:right">${st.n}<br>recreations</span></a>` : ''}
  <div class="acts"><button class="act ${S.likes[p.id] ? 'liked' : ''}" data-like aria-pressed="${!!S.likes[p.id]}">${ICON.heart}<span>${likes(p)}</span></button><button class="act" data-share>${ICON.share}Share</button>
  <span class="rate" role="group" aria-label="Rate this post">${[1, 2, 3, 4, 5].map(i => `<button data-rate="${i}" class="${(mr || 0) >= i ? 'on' : ''}" aria-label="Rate ${i} out of 5">${ICON.star}</button>`).join('')}<span class="avg">${rating(p).toFixed(1)}</span></span></div></div></article>`;
}
function wirePosts(root) {
  autoVideos(root);
  $$('.post', root).forEach(el => {
    const id = el.dataset.p, p = POST()[id];
    $('[data-like]', el).onclick = e => { S.likes[id] = !S.likes[id]; save(); const b = e.currentTarget; b.classList.toggle('liked', S.likes[id]); b.querySelector('span').textContent = likes(p); if (S.likes[id]) xp(1, b); };
    $('[data-share]', el).onclick = () => shareSheet(p);
    $$('[data-rate]', el).forEach(b => b.onclick = () => { const v = +b.dataset.rate; S.rates[id] = v; save(); $$('[data-rate]', el).forEach(x => x.classList.toggle('on', +x.dataset.rate <= v)); $('.avg', el).textContent = rating(p).toFixed(1); xp(2, b); toast('Thanks for rating ' + p.au + '’s work'); });
    const rc = $('[data-remix]', el); if (rc) rc.onclick = e => { e.preventDefault(); recreate(p, el); };
    const media = $('.media', el);
    const hold = $('[data-hold]', el);
    if (media && hold) {
      const on = () => media.classList.add('peek'), off = () => media.classList.remove('peek');
      hold.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hold.addEventListener(ev, off));
      let tm; media.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; tm = setTimeout(on, 260); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => media.addEventListener(ev, () => { clearTimeout(tm); off(); }));
      media.addEventListener('contextmenu', e => e.preventDefault());
    }
    const sl = $('.slides', el);
    if (sl) sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); $$('.dots i', el).forEach((d, k) => d.classList.toggle('on', k === Math.min(i, 11))); el.dataset.cur = i; }, { passive: true });
    const v = $('video[data-sync]', el);
    if (v) {
      const a = A[v.dataset.sync], strip = $('[data-strip]', el);
      $('.sound', el).onclick = e => { v.muted = !v.muted; e.currentTarget.innerHTML = v.muted ? ICON.mute : ICON.vol; if (!v.muted) v.play().catch(() => { }); };
      if (strip) { const bs = $$('button', strip); syncVideo(v, a, i => { bs.forEach((b, k) => b.classList.toggle('on', k === i)); const b = bs[i]; if (b && b.classList.contains('on') && !b.dataset.vis) { strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + 26, behavior: 'smooth' }); } }); bs.forEach(b => b.onclick = () => { v.currentTime = +b.dataset.seek + .01; v.play().catch(() => { }); }); }
    }
  });
}
function recreate(p, el) {
  let a = postAssets(p)[0];
  if (el && el.dataset.cur) a = postAssets(p)[+el.dataset.cur] || a;
  const tid = toolOfPost(p) || a?.t;
  sessionStorage.setItem('ahdr-remix', JSON.stringify({ from: p.id, asset: a?.id }));
  go('tool-' + tid);
}
function railHTML() {
  const lb = leaderboard('photographers', 'week').slice(0, 5);
  const ch = TOOL['melt-blue-hour'] || D.tools.find(t => t.type === 'photo-presets');
  const end = new Date(NOW); end.setUTCDate(end.getUTCDate() + ((7 - end.getUTCDay()) % 7 || 7)); end.setUTCHours(0, 0, 0, 0);
  const builders = leaderboard('builders', 'month').slice(0, 3);
  return `<div class="card"><h3>Top photographers <span class="pill">This week</span></h3><div class="lb">${lb.map((r, i) => `<a href="#leaders"><span class="rk ${i < 3 ? 'g' : ''}">${i + 1}</span>${av(r.name)}<span>${esc(r.name)}</span><span class="sc">${r.pts.toLocaleString()} pts</span></a>`).join('')}</div><a class="btn ghost sm" style="width:100%;margin-top:10px" href="#leaders">See the full leaderboard</a></div>
  <div class="card chal"><img src="${A[ch.creator].o.src}" alt=""><div class="in"><span class="pill m" style="justify-self:start">${ICON.crown.replace('class="ico"', 'class="ico" style="width:13px;height:13px"')} Weekly challenge</span><b style="font-size:17px">Blue Hour week</b><p class="mute" style="font-size:14px">Post your best twilight made with ${esc(ch.name)}. The top-rated post wins the weekly crown and a feature on AutoHDR’s channels.</p><p style="font-size:13px">Ends in <span class="cd" data-end="${end.toISOString()}">…</span></p><a class="btn mint sm" href="#tool-${ch.id}">${ICON.upload}Enter with your photo</a></div></div>
  <div class="card"><h3>Tool builders <span class="pill">This month</span></h3><div class="lb">${builders.map((r, i) => `<a href="#leaders"><span class="rk ${i < 3 ? 'g' : ''}">${i + 1}</span>${av(r.name)}<span>${esc(r.name)}</span><span class="sc">${r.n} recreations</span></a>`).join('')}</div></div>
  <p class="note">Sample people, dates and scores from the AutoHDR design kit. Media is real example output.</p>`;
}
function railWire() { const el = $('.cd[data-end]'); if (!el) return; const end = new Date(el.dataset.end); const f = () => { const s = Math.max(0, (end - NOW) / 1000 - (performance.now() / 1000)); const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = Math.floor(s % 60); el.textContent = `${d}d ${h}h ${String(m).padStart(2, '0')}m ${String(x).padStart(2, '0')}s`; }; f(); const t = setInterval(f, 1000); cleaners.push(() => clearInterval(t)); }

/* ---------- leaderboard ---------- */
function leaderboard(tab, win) {
  const w = { day: 1.5, week: 7, month: 31, all: 1e9 }[win];
  const ps = allPosts().filter(p => age(p) <= w);
  const m = {};
  if (tab === 'builders') {
    for (const p of ps) { const t = TOOL[toolOfPost(p)]; if (!t) continue; const r = m[t.by] || (m[t.by] = { name: t.by, pts: 0, n: 0, tools: new Set(), best: null }); r.n++; r.pts += 10 + Math.round(likes(p) / 2); r.tools.add(t.name); if (!r.best || likes(p) > likes(r.best)) r.best = p; }
    for (const r of Object.values(m)) r.sub = [...r.tools].slice(0, 2).join(', ') + (r.tools.size > 2 ? ` +${r.tools.size - 2}` : '');
  } else {
    for (const p of ps) { const r = m[p.au] || (m[p.au] = { name: p.au, pts: 0, n: 0, best: null }); r.n++; r.pts += points(p); if (!r.best || points(p) > points(r.best)) r.best = p; }
    for (const r of Object.values(m)) r.sub = `${r.n} ${r.n === 1 ? 'post' : 'posts'} · Lv ${level(r.name)}`;
  }
  const list = Object.values(m).sort((a, b) => b.pts - a.pts);
  // movement versus the window before
  if (w < 1e8) { const prev = {}; allPosts().filter(p => age(p) > w && age(p) <= 2 * w).forEach(p => { const k = tab === 'builders' ? TOOL[toolOfPost(p)]?.by : p.au; if (k) prev[k] = (prev[k] || 0) + points(p); }); const pr = Object.entries(prev).sort((a, b) => b[1] - a[1]).map(x => x[0]); list.forEach((r, i) => { const j = pr.indexOf(r.name); r.mv = j < 0 ? 'new' : j - i; }); }
  return list;
}
function leadersPage() {
  const tabs = [['photographers', 'Photographers'], ['builders', 'Tool builders'], ['rising', 'Rising']];
  const tab = LB.tab === 'rising' ? 'photographers' : LB.tab;
  let list = leaderboard(tab, LB.tab === 'rising' ? 'week' : LB.win);
  if (LB.tab === 'rising') list = list.filter(r => r.mv === 'new' || r.mv > 0).sort((a, b) => (b.mv === 'new' ? 99 : b.mv) - (a.mv === 'new' ? 99 : a.mv));
  const you = S.mine.length ? { name: 'You', pts: S.mine.reduce((s, p) => s + points(p), 0), sub: `${S.mine.length} ${S.mine.length === 1 ? 'post' : 'posts'} · Lv ${level('You')}` } : null;
  const top = list.slice(0, 3);
  const pic = r => r.best ? thumb(postAssets(r.best)[0]) : '';
  const all = D.posts.slice();
  const mostLiked = all.slice().sort((a, b) => likes(b) - likes(a))[0];
  const topShoot = all.filter(p => p.ty === 'shoot').sort((a, b) => b.r - a.r || b.l - a.l)[0];
  const tcount = {}; all.forEach(p => { const t = toolOfPost(p); if (t) tcount[t] = (tcount[t] || 0) + 1; }); const mostTool = TOOL[Object.entries(tcount).sort((a, b) => b[1] - a[1])[0][0]];
  const bestVid = all.filter(p => p.ty !== 'shoot' && postAssets(p)[0]?.v).sort((a, b) => points(b) - points(a))[0];
  app.innerHTML = `<div class="wrap"><section class="ld-hd"><span class="pill m">${ICON.crown.replace('class="ico"', 'class="ico" style="width:13px;height:13px"')} Season 1 · Week ${weekNo()}</span><h1>Who’s shooting the best work</h1><p class="mute" style="max-width:560px">Stars from other photographers and likes earn points. Every recreation of a tool earns its builder points. Daily boards reset at midnight, so anyone can make the top 10 today.</p>
  <div class="chips" style="justify-content:center">${tabs.map(([k, l]) => `<button class="chip ${LB.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>
  ${LB.tab === 'rising' ? '<p class="note">Biggest climbers since last week, plus photographers new to the board</p>' : `<span class="seg">${[['day', 'Today'], ['week', 'Week'], ['month', 'Month'], ['all', 'All time']].map(([k, l]) => `<button data-win="${k}" class="${LB.win === k ? 'on' : ''}">${l}</button>`).join('')}</span>`}</section>
  ${list.length ? `<div class="podium">${[1, 0, 2].map(i => top[i] ? `<a class="pd p${i + 1}" href="${top[i].best ? '#post-' + top[i].best.id : '#leaders'}">${i === 0 ? '<span class="crown">#1</span>' : ''}<div class="pic"><img src="${pic(top[i])}" alt=""></div>${av(top[i].name)}<b>${esc(top[i].name)}</b><span class="sc">${top[i].pts.toLocaleString()}</span><span class="dim" style="font-size:11px">${LB.tab === 'builders' ? top[i].n + ' recreations' : 'points'}</span></a>` : '<div></div>').join('')}</div>
  <div class="ltable">${you && tab === 'photographers' ? `<div class="lr you"><span class="rk">You</span>${av('You')}<span class="nm"><b>You</b><span>${you.sub}${list[9] ? ` · <span class="mint">${Math.max(0, list[9].pts - you.pts + 1).toLocaleString()} points to the top 10</span>` : ''}</span></span><span class="sc">${you.pts}<small>points</small></span></div>` : ''}
  ${list.slice(3, 20).map((r, i) => `<div class="lr"><span class="rk">${i + 4}</span>${av(r.name)}<span class="nm"><b>${esc(r.name)}</b><span>${esc(r.sub)} · ${list[i + 2].pts - r.pts + 1 > 0 ? `<span class="mint">${(list[i + 2].pts - r.pts + 1).toLocaleString()} to pass ${esc(list[i + 2].name.split(' ')[0])}</span>` : ''}</span></span><span class="sc">${r.pts.toLocaleString()}<small>${r.mv === 'new' ? '<span class="mv up">New</span>' : r.mv > 0 ? `<span class="mv up">▲ ${r.mv}</span>` : r.mv < 0 ? `<span class="mv dn">▼ ${-r.mv}</span>` : 'points'}</small></span></div>`).join('')}</div>` : `<div class="empty"><h2>No posts in this window yet</h2><p class="mute">Post today and you start at the top.</p><a class="btn mint" href="#create">Start an edit</a></div>`}
  <div class="sec-t" style="max-width:1000px;margin-inline:auto"><h2>All-time records</h2><span class="note">Break one and your name stays here</span></div>
  <div class="records">${[[mostLiked, 'Most liked post'], [topShoot, 'Highest rated shoot'], [bestVid, 'Top video'], [{ tool: mostTool }, 'Most recreated tool']].map(([p, k]) => p.tool && !p.id ? `<a class="rec" href="#tool-${p.tool.id}"><img src="${thumb(A[p.tool.creator])}" alt=""><div class="in"><span class="k">${k}</span><b>${esc(p.tool.name)}</b><span class="dim" style="font-size:13px">by ${esc(p.tool.by)} · ${tcount[p.tool.id]} recreations</span></div></a>` : `<a class="rec" href="#post-${p.id}"><img src="${thumb(postAssets(p)[0])}" alt=""><div class="in"><span class="k">${k}</span><b>${esc(p.au)}</b><span class="dim" style="font-size:13px">${likes(p)} likes · ${p.r.toFixed(1)}★ · ${esc(SHOOT[p.s]?.name || '')}</span></div></a>`).join('')}</div>
  <div class="how">${[[ICON.spark, 'Get seen on day one', 'Your first posts land in Fresh today at the top of the feed, and the daily board resets every midnight.'], [ICON.crown, 'Weekly crown', 'The top post each week gets the crown on its post and a feature on AutoHDR’s channels.'], [ICON.remix, 'Builders climb too', 'Each time someone recreates your tool and posts it, you earn points and credit on their post.'], [ICON.fire, 'Streaks and levels', 'Post or rate every day to keep your streak. Levels and badges never reset.']].map(([i, h, d]) => `<div class="card"><h3 style="justify-content:flex-start">${i.replace('class="ico"', 'class="ico" style="color:var(--mint)"')}${h}</h3><p>${d}</p></div>`).join('')}</div>
  <p class="note" style="text-align:center;margin-top:18px">Scores use the sample posts in the AutoHDR design kit.</p></div>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { LB.tab = b.dataset.tab; leadersPage(); });
  $$('[data-win]').forEach(b => b.onclick = () => { LB.win = b.dataset.win; leadersPage(); });
}
function weekNo() { const d = new Date(NOW); const j = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return Math.ceil(((d - j) / DAY + j.getUTCDay() + 1) / 7); }

/* ---------- CREATE (catalog) ---------- */
function createPage(type) {
  const ty = TYPES[type] ? type : 'all';
  app.innerHTML = `<div class="wrap"><section class="cat-hd"><span class="pill m">${D.tools.length} tools from AutoHDR’s creators</span><h1>Make something <em>worth posting</em></h1><p class="mute">Pick a look, add the photos it asks for, post the result.</p><label class="search"><span class="sr">Search tools</span>${ICON.search}<input id="q" placeholder="Search twilight, pool, kitchen, tour…" autocomplete="off"></label>
  <p style="font-size:15px;margin-top:6px"><b>What did you shoot?</b></p><div class="chips" id="shot">${SHOTS.map(([k, l]) => `<button class="chip ${CR.shot === k ? 'on' : ''}" data-shot="${k}">${l}</button>`).join('')}</div>
  <div class="chips" style="justify-content:center">${[['all', 'All tools'], ...Object.entries(TYPEP)].map(([k, l]) => `<button class="chip ${ty === k ? 'on' : ''}" data-ct="${k}">${l}</button>`).join('')}</div></section>${ty === 'all' || ty === 'video-presets' ? adHTML() : ''}<div id="tl"></div></div>`;
  const draw = q => {
    q = (q || '').toLowerCase();
    const groups = Object.keys(TYPES).filter(k => ty === 'all' || ty === k);
    $('#tl').innerHTML = groups.map(g => { const ts = D.tools.filter(t => t.type === g && shotOk(t) && (!q || (t.name + ' ' + t.d + ' ' + t.by + ' ' + t.inputs.map(x => x.n + ' ' + x.d).join(' ')).toLowerCase().includes(q))).sort((a, b) => toolStats(b.id).n - toolStats(a.id).n); return ts.length ? `<div class="sec-t"><h2>${TYPEP[g]}</h2><span class="dim" style="font-size:13px">${{ 'photo-models': 'Edit every photo in a shoot in one look', 'photo-presets': 'Restyle one finished photo', 'video-presets': 'Turn a few photos into a short clip', 'video-templates': 'Turn a whole shoot into a tour with music' }[g]}</span></div><div class="tgrid">${ts.map(toolCard).join('')}</div>` : ''; }).join('') || `<div class="empty"><h2>No tool matches “${esc(q)}”</h2><p class="mute">Try a room, a time of day or a creator’s name.</p></div>`;
    $$('.tc[data-v]').forEach(c => { const v = $('video', c); c.onmouseenter = () => v && v.play().catch(() => { }); c.onmouseleave = () => v && v.pause(); });
  };
  draw();
  $('#q').oninput = e => draw(e.target.value);
  $$('[data-shot]').forEach(b => b.onclick = () => { CR.shot = CR.shot === b.dataset.shot ? null : b.dataset.shot; $$('[data-shot]').forEach(x => x.classList.toggle('on', x.dataset.shot === CR.shot)); draw($('#q').value); if (CR.shot) $('#tl').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  wireAd();
  $$('[data-ct]').forEach(b => b.onclick = () => go(b.dataset.ct === 'all' ? 'create' : 'create-' + b.dataset.ct));
}
function toolCard(t) {
  const a = A[t.creator], st = toolStats(t.id);
  const pv = a.v ? `<video muted loop playsinline preload="none" poster="${a.o.poster}" src="${a.o.src}"></video><span class="pill" style="position:absolute;top:10px;left:10px">${ICON.play.replace('class="ico f"', 'class="ico f" style="width:11px;height:11px"')} ${a.o.dur.toFixed(0)}s</span>` : `<img loading="lazy" src="${a.o.src}" alt="${esc(a.o.alt)}">${a.i[0] ? `<div class="b"><img loading="lazy" src="${a.i[0].src}" alt=""></div>` : ''}`;
  const need = t.type === 'video-templates' ? `<span class="need"><i>${a.i.length}</i> photos</span>` : `<span class="need">${t.inputs.map((_, i) => `<i>${i + 1}</i>`).join('')} ${t.inputs.length === 1 ? 'photo' : 'photos'}</span>`;
  return `<a class="tc" href="#tool-${t.id}" ${a.v ? 'data-v' : ''}><div class="pv">${pv}</div><div class="bd"><h3>${esc(t.name)}</h3><p class="mute" style="font-size:14px">${esc(t.d)}</p><div class="ft">${need}<span>${stars(st.r)} ${st.r.toFixed(1)} · ${st.n} posts</span></div><span class="dim" style="font-size:12px">by ${esc(t.by)}</span></div></a>`;
}

/* ---------- TOOL PAGE ---------- */
function toolPage(t) {
  document.body.classList.add('cta');
  const remix = JSON.parse(sessionStorage.getItem('ahdr-remix') || 'null'); sessionStorage.removeItem('ahdr-remix');
  const exs = [t.creator, ...t.ex.filter(x => x !== t.creator)].map(id => A[id]).filter(Boolean);
  let cur = remix && exs.find(a => a.id === remix.asset) ? exs.findIndex(a => a.id === remix.asset) : 0;
  const st = toolStats(t.id);
  const isTpl = t.type === 'video-templates';
  const slots = isTpl ? [] : t.inputs.map(() => null); // user files per slot
  let tplFiles = null, sampleFrom = null, result = null;
  const others = allPosts().filter(p => toolOfPost(p) === t.id).sort((a, b) => points(b) - points(a));
  const whenTxt = (a, i) => { const r = a.i[i]?.r || []; if (!a.v || !r.length) return ''; return 'Plays at ' + r.map(x => x[0].toFixed(1) + '–' + x[1].toFixed(1) + 's').slice(0, 3).join(', '); };
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#create">Create</a><span>/</span><a href="#create-${t.type}">${TYPEP[t.type]}</a><span>/</span><span style="color:#fff">${esc(t.name)}</span></div>
  ${remix ? `<div class="result-bar" style="margin-top:12px"><p>${ICON.remix.replace('class="ico"', 'class="ico" style="vertical-align:-4px;color:var(--mint)"')} Recreating <b>${esc(POST()[remix.from]?.au || '')}</b>’s post. Add your photos below and post your version.</p></div>` : ''}
  <div class="tool"><div class="stage"><div class="screen"><div class="vw" id="vw"></div></div><div id="under"></div>
   <div class="chips" id="exs" aria-label="Examples">${exs.slice(0, 8).map((a, i) => `<button class="chip ${i === cur ? 'on' : ''}" data-ex="${i}">${i === 0 ? esc(t.label) : esc(SHOOT[a.s]?.name || 'Example ' + i)}</button>`).join('')}${others.length ? `<a class="chip" href="#examples-${t.id}">View all ${others.length} posts →</a>` : ''}</div></div>
  <div class="thead"><span style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill m">${TYPES[t.type]}</span>${AD.find(c => c[1] === t.id) ? `<a class="pill" href="#create">${ICON.play.replace('class="ico f"', 'class="ico f" style="width:11px;height:11px"')} Seen in the AutoHDR ad at 0:${String(AD.find(c => c[1] === t.id)[0]).padStart(2, '0')}</a>` : ''}</span><h1>${esc(t.name)}</h1><p class="d">${esc(t.d)}</p>
   <div class="by">${av(t.by)}<span>Built by <b>${esc(t.by)}</b></span>${stars(st.r)}<span class="mute">${st.r.toFixed(1)}</span></div>
   <div class="stats"><span><b>${st.n}</b>posts made</span><span><b>${isTpl ? exs[0].i.length : t.inputs.length}</b>${isTpl ? 'photos in the example' : t.inputs.length === 1 ? 'photo needed' : 'photos needed'}</span>${exs[0].v ? `<span><b>${exs[0].o.dur.toFixed(0)}s</b>result</span>` : ''}</div>
   </div><div class="tinfo"><div class="face">Your face here<br>(recording mode)</div>
   <div class="recipe" id="recipe"></div>
   <div class="ctas" id="ctas"></div>
   <div id="res"></div>
  </div></div>
  ${others.length ? `<div class="sub-h"><h2>What photographers made with it</h2><a class="btn ghost sm" href="#examples-${t.id}">View examples in the feed</a></div><div class="made">${others.filter((p, i, arr) => arr.findIndex(q => q.a === p.a) === i).slice(0, 8).map(gridItem).join('')}</div>${looksHTML(t)}` : ''}
  ${t.type === 'photo-models' || t.type === 'photo-presets' ? `<div class="sub-h"><h2>Before and after</h2><span class="dim" style="font-size:13px">Drag to compare. Same tool, different shoots.</span></div><div class="compare">${exs.filter(a => a.i[0]).slice(0, 8).map(a => `<div class="ci">${baHTML(a.i[0].src, a.o.src)}<p>${esc(SHOOT[a.s]?.name || t.label)}</p></div>`).join('')}</div>` : ''}
  <div class="more" style="height:20px"></div><div class="tool-pad"></div></div>
  <div class="cta-bar" id="ctabar"></div>`;
  $$('.compare .ba').forEach(wireBA);
  const vw = $('#vw'), under = $('#under');
  function stage() {
    const a = result ? result.asset : exs[cur];
    cleanupStage();
    if (a.v) {
      vw.innerHTML = `<video id="sv" ${result ? '' : 'muted'} loop playsinline autoplay preload="auto" poster="${a.o.poster}" src="${a.o.src}"></video><div class="lab"><span class="pill m">${result ? 'Your result' : 'Result'}</span><span class="pill">${a.o.dur.toFixed(1)}s</span></div><button class="sound" aria-label="Turn sound on">${ICON.mute}</button>`;
      const v = $('#sv'); v.muted = true; v.play().catch(() => { });
      $('.sound', vw).onclick = e => { v.muted = !v.muted; e.currentTarget.innerHTML = v.muted ? ICON.mute : ICON.vol; v.play().catch(() => { }); };
      const segs = a.o.tl.length ? a.o.tl : [[0, 0, a.o.dur]];
      under.innerHTML = `<div class="tl" id="tl" aria-label="Which photo plays when">${segs.map(s => `<div class="sg" data-i="${s[0]}" data-t="${s[1]}" style="flex-grow:${Math.max(.2, s[2] - s[1])}"><img src="${a.i[s[0]]?.src || ''}" alt=""><b>${isTpl ? '' : s[0] + 1}</b></div>`).join('')}<i class="ph" id="ph"></i></div><div class="now" id="now" aria-live="polite"></div>`;
      const ph = $('#ph'), now = $('#now'), sgs = $$('.sg', under);
      syncVideo(v, a, (i, tt) => {
        ph.style.left = (tt / (a.o.dur || 1) * 100) + '%';
        sgs.forEach(s => s.classList.toggle('on', +s.dataset.i === i && tt >= +s.dataset.t - .001 && (!s.nextElementSibling?.dataset?.t || tt < +s.nextElementSibling.dataset.t)));
        const name = isTpl ? (a.i[i]?.alt || '') : (t.inputs[i]?.n || a.i[i]?.alt || '');
        now.innerHTML = isTpl ? `<span class="pill">Photo ${i + 1} of ${a.i.length}</span><span>${esc(name)}</span>` : `<span class="pill m">Shot ${i + 1} of ${t.inputs.length}</span><b>${esc(name)}</b>`;
        $$('.slot').forEach((s, k) => s.classList.toggle('hot', k === i));
        $$('.mosaic div').forEach((s, k) => s.classList.toggle('on', k === i));
      });
      sgs.forEach(s => s.onclick = () => { v.currentTime = +s.dataset.t + .02; v.play().catch(() => { }); });
    } else {
      vw.innerHTML = a.i[0] ? baHTML(a.i[0].src, a.o.src, result ? 'Your photo' : 'Before', result ? 'Your result' : 'After') : `<img src="${a.o.src}" alt="${esc(a.o.alt)}">`;
      const ba = $('.ba', vw); if (ba) wireBA(ba, true);
      under.innerHTML = `<div class="now"><span class="pill">${ICON.arrows.replace('class="ico"', 'class="ico" style="width:14px;height:14px"')} Drag to compare</span><span class="mute">${esc(SHOOT[a.s]?.name || t.label)}</span></div>`;
    }
  }
  let stageCleaners = []; function cleanupStage() { stageCleaners.forEach(f => f()); stageCleaners = []; }
  function recipe() {
    const a = exs[cur];
    if (isTpl) {
      const n = a.i.length;
      $('#recipe').innerHTML = `<div class="recipe-h"><h2>What to upload</h2><span class="dim" style="font-size:13px">One edited shoot</span></div>
      <div class="drop" id="drop"><input type="file" accept="image/*" multiple aria-label="Add photos from your shoot">${ICON.upload.replace('class="ico"', 'class="ico" style="width:28px;height:28px;color:var(--mint)"')}<b>${tplFiles ? tplFiles.length + ' photos added' : `Add ${Math.max(10, n - 5)}–${n + 10} edited photos from one listing`}</b><span class="mute" style="font-size:13px">${esc(t.inputs[0]?.d || '')}</span>
      <div class="mosaic">${(tplFiles || a.i).slice(0, 48).map(x => `<div><img loading="lazy" src="${x.src || x}" alt=""></div>`).join('')}</div>
      <div class="check">${[[`At least ${Math.max(10, n - 5)} photos`, (tplFiles || []).length >= Math.max(10, n - 5)], ['Exterior shots for the opening and ending', !!tplFiles], ['Living spaces, kitchen and bedrooms', !!tplFiles], ['Music and cuts are built in', true]].map(([l, ok]) => `<div>${ok ? ICON.check.replace('class="ico"', 'class="ico ok" style="width:16px;height:16px"') : '<span style="width:16px;height:16px;border:1.5px solid var(--dim);border-radius:50%;display:inline-block"></span>'}${l}</div>`).join('')}</div></div>`;
      const inp = $('#drop input'), drop = $('#drop');
      inp.onchange = () => { if (inp.files.length) { tplFiles = [...inp.files].map(f => URL.createObjectURL(f)); sampleFrom = null; recipe(); ctas(); } };
      ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, () => drop.classList.add('over'))); ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, () => drop.classList.remove('over')));
      return;
    }
    $('#recipe').innerHTML = `<div class="recipe-h"><h2>${t.inputs.length > 1 ? `Upload ${t.inputs.length} photos, in this order` : 'Upload one photo'}</h2><span class="dim" style="font-size:13px">Example shown in each slot</span></div>
    ${t.inputs.map((x, i) => `<label class="slot ${slots[i] ? 'done' : ''}" data-slot="${i}"><span class="no">${slots[i] ? ICON.check.replace('class="ico"', 'class="ico" style="width:16px;height:16px"') : i + 1}</span><span class="ex"><img src="${a.i[i]?.src || a.i[0]?.src}" alt="Example: ${esc(a.i[i]?.alt || '')}"><img class="yours" src="${slots[i] || ''}" alt=""><small>${slots[i] ? 'Yours' : 'Example'}</small></span><span class="tx"><b>${esc(x.n)}</b><p>${esc(x.d)}</p>${t.inputs.length > 1 && whenTxt(a, i) ? `<span class="when">${whenTxt(a, i)}</span>` : ''}</span><input type="file" accept="image/*" ${t.type === 'photo-models' ? 'multiple' : ''} aria-label="Add ${esc(x.n)}"></label>`).join('')}`;
    $$('.slot').forEach(s => {
      const i = +s.dataset.slot, inp = $('input', s);
      inp.onchange = () => { if (inp.files[0]) { slots[i] = URL.createObjectURL(inp.files[0]); sampleFrom = null; recipe(); ctas(); xp(5, s); } };
      s.onmouseenter = () => { const v = $('#sv'); const r = exs[cur].i[i]?.r?.[0]; if (v && r) { v.currentTime = r[0] + .02; } };
    });
  }
  function ready() { return isTpl ? !!tplFiles : slots.every(Boolean); }
  function ctas() {
    const n = isTpl ? 0 : slots.filter(Boolean).length, need = isTpl ? 1 : slots.length;
    const main = ready() ? `<button class="btn mint" data-gen>${ICON.wand}Generate</button>` : isTpl ? `<label class="btn mint" style="position:relative">${ICON.upload}Add photos<input type="file" accept="image/*" multiple style="position:absolute;inset:0;opacity:0" data-pick></label>` : `<label class="btn mint" style="position:relative">${ICON.upload}${n ? `Add photo ${n + 1} of ${need}` : need > 1 ? `Add ${need} photos` : 'Upload a photo'}<input type="file" accept="image/*" ${need > 1 ? 'multiple' : ''} style="position:absolute;inset:0;opacity:0" data-pick></label>`;
    const html = `${main}<button class="btn ghost" data-sample>Try with sample photos</button><button class="btn ghost sm" data-rec title="Lay the page out for a vertical screen recording">${ICON.rec}Recording mode</button>`;
    $('#ctas').innerHTML = html; $('#ctabar').innerHTML = `${main}<button class="btn ghost" data-sample style="flex:0 0 auto">Sample</button>`;
    $$('[data-gen]').forEach(b => b.onclick = generate);
    $$('[data-sample]').forEach(b => b.onclick = useSample);
    $$('[data-rec]').forEach(b => b.onclick = () => { document.body.classList.toggle('recmode'); scrollTo(0, 0); toast(document.body.classList.contains('recmode') ? 'Recording mode: result on top, upload button at the bottom, room for your face' : 'Recording mode off'); });
    $$('[data-pick]').forEach(inp => inp.onchange = () => { const fs = [...inp.files]; if (!fs.length) return; if (isTpl) tplFiles = fs.map(f => URL.createObjectURL(f)); else { let k = 0; slots.forEach((s, i) => { if (!s && fs[k]) slots[i] = URL.createObjectURL(fs[k++]); }); } sampleFrom = null; recipe(); ctas(); });
  }
  function useSample() {
    const pick = exs.find((a, i) => i !== cur && a.i.length >= (isTpl ? 1 : t.inputs.length)) || exs[cur];
    sampleFrom = pick;
    if (isTpl) tplFiles = pick.i.map(x => x.src); else t.inputs.forEach((_, i) => slots[i] = pick.i[i]?.src || pick.i[0].src);
    recipe(); ctas(); toast('Sample photos from ' + (SHOOT[pick.s]?.name || 'the creator’s shoot') + ' added');
  }
  function generate() {
    const out = sampleFrom || exs[cur];
    const g = document.createElement('div'); g.className = 'gen'; g.innerHTML = `<canvas></canvas><span class="gl">Turning your photos into ${t.type.startsWith('video') ? 'video' : 'an edit'}…</span>`;
    $('.screen').append(g); $('.screen').scrollIntoView({ behavior: 'smooth', block: 'center' });
    bitsReveal($('canvas', g), thumb(out), 2600, () => {
      g.remove(); result = { asset: out, own: !sampleFrom }; stage();
      $('#res').innerHTML = `<div class="result-bar"><p><b>Your ${t.type.startsWith('video') ? 'video' : 'edit'} is ready.</b> ${result.own ? '<span class="mute">This concept plays the creator’s example in place of real processing.</span>' : 'Post it to the live feed and see how it ranks.'}</p><button class="btn mint sm" data-post>${ICON.upload}Post to feed</button><button class="btn ghost sm" data-again>Edit again</button></div>`;
      $('[data-post]').onclick = () => publishSheet(t, out, remix);
      $('[data-again]').onclick = () => { result = null; $('#res').innerHTML = ''; stage(); };
      xp(10, $('[data-post]'));
    });
  }
  $$('[data-ex]').forEach(b => b.onclick = () => { cur = +b.dataset.ex; result = null; $('#res').innerHTML = ''; $$('[data-ex]').forEach(x => x.classList.toggle('on', x === b)); stage(); recipe(); });
  stage(); recipe(); ctas();
  cleaners.push(cleanupStage);
}
function looksHTML(t) {
  if (t.type !== 'photo-models' && t.type !== 'photo-presets') return '';
  const peers = D.tools.filter(x => x.type === t.type && x.id !== t.id);
  return `<div class="sub-h"><h2>Compare other looks</h2><span class="dim" style="font-size:13px">${t.type === 'photo-models' ? 'Every model is trained by a different photographer' : 'Same idea, different styles'}</span></div><div class="compare">${peers.map(x => { const a = A[x.creator]; return `<a class="ci" href="#tool-${x.id}"><img loading="lazy" src="${a.o.src}" alt="${esc(a.o.alt)}" style="width:100%;aspect-ratio:4/3;object-fit:cover"><p><b style="color:#fff">${esc(x.name)}</b> · ${esc(x.by)}<br>${esc(x.d)}</p></a>`; }).join('')}</div>`;
}
function baHTML(before, after, lb = 'Before', la = 'After') { return `<div class="ba" style="--x:50%"><img src="${before}" alt="${lb}"><img class="top" src="${after}" alt="${la}"><span class="bar"></span><span class="knob">${ICON.arrows}</span><span class="l pill">${lb}</span><span class="r pill">${la}</span></div>`; }
function wireBA(el, intro) {
  const set = x => el.style.setProperty('--x', Math.max(0, Math.min(100, x)) + '%');
  const mv = e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); mv(e); el.onpointermove = mv; });
  el.addEventListener('pointerup', () => el.onpointermove = null);
  el.tabIndex = 0; el.setAttribute('role', 'slider'); el.setAttribute('aria-label', 'Before and after');
  el.addEventListener('keydown', e => { const x = parseFloat(el.style.getPropertyValue('--x')) || 50; if (e.key === 'ArrowLeft') set(x - 5); if (e.key === 'ArrowRight') set(x + 5); });
  if (intro && !matchMedia('(prefers-reduced-motion: reduce)').matches) { let t0 = null; const f = ts => { t0 ??= ts; const k = (ts - t0) / 1600; if (k > 1) return set(50); set(50 + Math.sin(k * Math.PI * 2) * 28 * (1 - k)); requestAnimationFrame(f); }; requestAnimationFrame(f); }
}

/* ---------- publish + share ---------- */
function sheet(html) { const s = document.createElement('div'); s.className = 'scrim'; s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="x" aria-label="Close">${ICON.x}</button>${html}</div>`; document.body.append(s); const close = () => s.remove(); s.onclick = e => { if (e.target === s) close(); }; $('.x', s).onclick = close; addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', k); } }); return s; }
function publishSheet(t, a, remix) {
  const sh = a.s && SHOOT[a.s];
  let pick = 'one';
  const s = sheet(`<h2>Post to the live feed</h2><p class="mute">Photographers see it in Fresh today, rate it and can recreate it.</p>
  <div class="opts"><button class="opt on" data-o="one"><img src="${thumb(a)}" alt=""><b>Just this ${a.v ? 'video' : 'photo'}<br><span>${esc(t.name)}</span></b></button>
  ${sh ? `<button class="opt" data-o="shoot"><img src="${thumb(A[sh.a[0]])}" alt=""><b>The whole shoot<br><span>${sh.a.length} results from ${esc(sh.name)}</span></b></button>` : ''}</div>
  <button class="btn mint" data-go>${ICON.upload}Post it</button>`);
  $$('[data-o]', s).forEach(b => b.onclick = () => { pick = b.dataset.o; $$('[data-o]', s).forEach(x => x.classList.toggle('on', x === b)); });
  $('[data-go]', s).onclick = () => {
    const id = 'you-' + Date.now().toString(36);
    const p = { id, mine: true, ty: pick === 'shoot' ? 'shoot' : t.type, au: 'You', l: 0, r: 0, at: NOW.toISOString(), s: a.s, a: a.id, tool: t.id, remixOf: remix?.from || null };
    S.mine.unshift(p); xp(25); save(); s.remove();
    go('post-' + id); setTimeout(() => shareSheet(p, true), 350);
  };
}
function shareSheet(p, fresh) {
  const a = postAssets(p)[0], t = TOOL[toolOfPost(p)] || TOOL[a?.t];
  const url = shareUrl('post-' + p.id);
  const s = sheet(`<h2>${fresh ? 'Posted. Now share it' : 'Share this post'}</h2><p class="mute">${fresh ? 'Friends who open your link can see your inputs and recreate it in one tap. You earn points when they post their version.' : 'Your friend sees who shot it and can recreate it with the same tool.'}</p>
  <div class="story"><img src="${thumb(a)}" alt=""><span class="logo"><img src="brand/logo.png" alt="">AutoHDR</span><span class="s-t"><b>${esc(p.au === 'You' ? 'My edit' : p.au)}</b>${t ? 'Made with ' + esc(t.name) : ''}<span class="pill m" style="justify-self:start;margin-top:4px">${ICON.remix.replace('class="ico"', 'class="ico" style="width:11px;height:11px"')} Recreate it</span></span></div>
  <div class="link"><span>${esc(url)}</span><button class="btn pri sm" data-copy>Copy link</button></div>
  <p class="note">Story-sized card for Instagram and TikTok. Links open the post without signing in.</p>`);
  $('[data-copy]', s).onclick = async e => { try { await navigator.clipboard.writeText(url); e.target.textContent = 'Copied'; xp(5, e.target); } catch (err) { e.target.textContent = 'Select the link above'; } };
}
function meSheet() {
  const lv = level('You'), cur = Math.pow(lv - 1, 2) * 18, nxt = Math.pow(lv, 2) * 18, pct = Math.round((S.xp - cur) / (nxt - cur) * 100);
  const posts = S.mine.length, liked = Object.values(S.likes).filter(Boolean).length, rated = Object.keys(S.rates).length;
  const badges = [['First post', posts > 0, ICON.upload], ['Critic: rate 5 posts', rated >= 5, ICON.star.replace('class="ico f"', 'class="ico f"')], ['3-day streak', S.days >= 3, ICON.fire], ['Recreator', S.mine.some(p => p.remixOf), ICON.remix], ['Daily top 10', false, ICON.medal], ['Weekly crown', false, ICON.crown], ['Tool builder', false, ICON.wand], ['100 recreations', false, ICON.spark]];
  sheet(`<div style="display:flex;gap:14px;align-items:center">${av('You', 'lg')}<div><h2>You</h2><span class="lvl">Level ${lv}</span> <span class="streak" style="font-size:13px">${S.days}-day streak</span></div></div>
  <div><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mute);margin-bottom:6px"><span>${S.xp} XP</span><span>Level ${lv + 1} at ${nxt} XP</span></div><div class="bar"><i style="width:${Math.max(4, Math.min(100, pct))}%"></i></div></div>
  <div class="me-grid"><div><b>${posts}</b><span>posts</span></div><div><b>${liked}</b><span>likes given</span></div><div><b>${rated}</b><span>ratings given</span></div></div>
  <h3 style="font-size:15px">Badges</h3><div class="badges">${badges.map(([n, ok, i]) => `<div class="bdg ${ok ? '' : 'lock'}">${i}${n}</div>`).join('')}</div>
  <p class="note">Earn XP by posting, rating, voting and sharing. Your progress stays in this browser for the demo. <a class="mint" href="#about" onclick="document.querySelector('.scrim').remove()">Why it’s designed this way</a></p>
  ${S.mine.length ? `<a class="btn ghost" href="#post-${S.mine[0].id}" onclick="document.querySelector('.scrim').remove()">See your latest post</a>` : `<a class="btn mint" href="#create" onclick="document.querySelector('.scrim').remove()">${ICON.upload}Make your first post</a>`}`);
}

/* ---------- POST PAGE ---------- */
function postPage(id) {
  const p = POST()[id];
  if (!p) { app.innerHTML = `<div class="wrap empty"><h2>This post isn’t here anymore</h2><a class="btn mint" href="#feed">Open the live feed</a></div>`; return; }
  const as = postAssets(p), t = TOOL[toolOfPost(p)] || TOOL[as[0]?.t];
  const vers = allPosts().filter(q => q.id !== p.id && t && toolOfPost(q) === t.id).sort((a, b) => points(b) - points(a)).slice(0, 12);
  const a = as[0];
  const names = t && t.type !== 'video-templates' ? t.inputs.map(x => x.n) : [];
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#feed">Live feed</a><span>/</span><span style="color:#fff">${esc(p.au)}</span></div><div class="pp"><div class="stream" style="max-width:none">${postHTML(p)}</div>
  <div class="tinfo"><div class="card" style="display:grid;gap:12px"><div class="who-row">${av(p.au, 'lg')}<div style="flex:1"><b style="font-size:18px">${esc(p.au)}</b> ${lvl(p.au)}<div class="dim" style="font-size:13px">${p.ty === 'shoot' ? 'Shared a whole shoot' : 'Shared a result'} · ${ago(p.at)}${SHOOT[p.s] ? ' · ' + esc(SHOOT[p.s].name) : ''}</div></div><button class="btn ghost sm" id="fol">${S.fol[p.au] ? 'Following' : 'Follow'}</button></div></div>
  ${a && a.i.length && p.ty !== 'shoot' ? `<div><div class="recipe-h" style="margin-bottom:8px"><h2 style="font-size:18px">What went in</h2><span class="dim" style="font-size:13px">${a.i.length} ${a.i.length === 1 ? 'photo' : 'photos'}, in order</span></div><div class="ins">${a.i.slice(0, 24).map((x, i) => `<figure><img loading="lazy" src="${x.src}" alt="${esc(x.alt)}"><figcaption>${i + 1}. ${esc(names[i] || x.alt)}</figcaption></figure>`).join('')}</div></div>` : ''}
  ${t ? `<div class="card" style="display:grid;gap:12px"><div style="display:flex;gap:12px;align-items:center"><img src="${thumb(A[t.creator])}" alt="" style="width:56px;height:56px;border-radius:12px;object-fit:cover"><div><span class="dim" style="font-size:12px">${TYPES[t.type]} by ${esc(t.by)}</span><br><b>${esc(t.name)}</b></div></div><p class="mute" style="font-size:14px">${esc(t.d)}</p><a class="btn mint" href="#tool-${t.id}" id="rc">${ICON.remix}Recreate with your photos</a><a class="btn ghost sm" href="#examples-${t.id}">View all ${toolStats(t.id).n} posts made with ${esc(t.name)}</a></div>` : ''}
  ${vers.length ? `<div><h2 style="font-size:18px;margin-bottom:8px">Other versions</h2><div class="versions">${vers.map(q => `<a href="#post-${q.id}"><img loading="lazy" src="${thumb(postAssets(q)[0])}" alt=""><span>${esc(q.au)}</span></a>`).join('')}</div></div>` : ''}
  </div></div></div>`;
  wirePosts(app);
  $('#fol').onclick = e => { S.fol[p.au] = !S.fol[p.au]; save(); e.target.textContent = S.fol[p.au] ? 'Following' : 'Follow'; };
  if ($('#rc')) $('#rc').onclick = e => { e.preventDefault(); recreate(p); };
}


/* ---------- spotlight hero ---------- */
function spotPost() { const c = D.posts.filter(p => p.ty !== 'shoot' && postAssets(p)[0] && !postAssets(p)[0].v && age(p) <= 3); return (c.length ? c : D.posts.filter(p => p.ty !== 'shoot' && postAssets(p)[0] && !postAssets(p)[0].v)).sort((a, b) => points(b) - points(a))[0]; }
function midnight() { const m = new Date(NOW); m.setUTCHours(24, 0, 0, 0); return m; }
function spotHTML() {
  const p = spotPost(), a = postAssets(p)[0], t = TOOL[toolOfPost(p)];
  return `<section class="spot" data-p="${p.id}"><img src="${a.o.src}" alt="${esc(a.o.alt)}"><canvas id="bits" aria-hidden="true"></canvas><div class="spot-t"><p class="k">Yesterday’s best photo</p><h1 class="nm">${esc(p.au)}</h1></div>
  <div class="spot-b"><a class="who-row" href="#post-${p.id}">${av(p.au)}<span><b>${esc(p.au)}</b> ${lvl(p.au)}<br><span class="mute" style="font-size:13px">with ${esc(t?.name || '')} by ${esc(t?.by || '')} · ${ICON.heart.replace('class="ico"', 'class="ico" style="width:13px;height:13px;vertical-align:-2px"')} ${likes(p).toLocaleString()}</span></span></a>
  <span class="ctas"><a class="btn pri" href="#tool-${t?.id}" data-spot-remix>${ICON.remix}Recreate</a><a class="btn ghost" href="#tonight">${ICON.crown}Vote tonight <span class="cd dim" data-mid></span></a></span></div></section>`;
}
function wireSpot() {
  const sp = $('.spot'); if (!sp) return;
  const p = POST()[sp.dataset.p];
  $('[data-spot-remix]', sp).onclick = e => { e.preventDefault(); recreate(p); };
  const cv = $('#bits', sp);
  if (!sessionStorage.getItem('ahdr-intro')) { sessionStorage.setItem('ahdr-intro', '1'); sp.classList.add('intro'); bitsReveal(cv, $('img', sp).src, 2600, () => { cv.remove(); sp.classList.remove('intro'); }); } else cv.remove();
  const el = $('[data-mid]', sp), end = midnight(), t0 = performance.now();
  const f = () => { const s = Math.max(0, (end - NOW) / 1000 - (performance.now() - t0) / 1000); el.textContent = `${Math.floor(s / 3600)}h ${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}m`; };
  f(); const iv = setInterval(f, 30000); cleaners.push(() => clearInterval(iv));
}

/* ---------- tool finder + the ad ---------- */
const CR = { shot: null };
const SHOTS = [['front', 'House front'], ['room', 'A room'], ['outdoor', 'Pool or yard'], ['shoot', 'A whole shoot'], ['video', 'I want a video']];
function shotOk(t) {
  if (!CR.shot) return true;
  const txt = (t.name + ' ' + t.d + ' ' + t.inputs.map(x => x.n + ' ' + x.d).join(' ')).toLowerCase();
  if (CR.shot === 'shoot') return t.type === 'photo-models' || t.type === 'video-templates';
  if (CR.shot === 'video') return t.type.startsWith('video');
  if (t.type === 'photo-models') return true;
  if (CR.shot === 'front') return /exterior|front|facade|house|sky|twilight|dusk/.test(txt);
  if (CR.shot === 'room') return /room|kitchen|bath|living|interior|window|bedroom|dining/.test(txt);
  if (CR.shot === 'outdoor') return /pool|yard|terrace|lawn|garden|courtyard|shore|patio|deck|outdoor|exterior/.test(txt);
  return true;
}
// chapters of AutoHDR's Instagram ad (from its on-screen captions), [second, tool id]
const AD = [[2, 'pool-pullback-and-whip'], [18, 'car-arrival-and-walk-to-door'], [24, 'two-angle-interior-detail-montage'], [26, 'warm-bathroom-shadow-detail-and-reveal'], [30, 'courtyard-sunrise-and-coastal-rush-montage'], [36, 'five-shot-sunlit-architecture-montage'], [40, 'pool-terrace-lifestyle'], [46, 'exterior-lights-out-and-interior-reveal'], [50, 'kitchen-wide-and-detail-burst'], [62, 'glass-doors-and-curtains-close']].filter(c => TOOL[c[1]]);
function adHTML() {
  return `<section class="ad"><div class="ad-v"><video id="adv" muted loop playsinline preload="metadata" poster="media/ad.jpg" src="media/ad.mp4"></video><span class="pill m" style="position:absolute;top:10px;left:10px">From AutoHDR’s Instagram</span></div>
  <div class="ad-c"><h2>Saw it in the ad? <span class="mint">Make it.</span></h2><p class="mute">The ad plays real video on top and the AutoHDR preset below. Tap the clip you liked.</p><div class="chap">${AD.map(([s, id]) => { const t = TOOL[id], a = A[t.creator]; return `<div class="ch" data-s="${s}"><button class="ch-t" data-seek="${s}"><span class="tm">0:${String(s).padStart(2, '0')}</span><img loading="lazy" src="${thumb(a)}" alt=""><span><b>${esc(t.name)}</b><span class="dim">${t.inputs.length} ${t.inputs.length === 1 ? 'photo' : 'photos'} · by ${esc(t.by)}</span></span></button><a class="btn ghost sm" href="#tool-${id}">Make this</a></div>`; }).join('')}</div></div></section>`;
}
function wireAd() {
  const v = $('#adv'); if (!v) return; io.observe(v); cleaners.push(() => io.unobserve(v));
  const chs = $$('.ch');
  const upd = () => { const t = v.currentTime; let k = -1; AD.forEach((c, i) => { if (t >= c[0] - .5) k = i; }); if (t > 54 && t < 61) k = -1; chs.forEach((c, i) => c.classList.toggle('on', i === k)); };
  v.addEventListener('timeupdate', upd);
  $$('[data-seek]', $('.chap')).forEach(b => b.onclick = () => { v.currentTime = +b.dataset.seek + .3; v.play().catch(() => { }); upd(); });
}

/* ---------- tonight: blind head-to-head voting ---------- */
function tonightPage() {
  const day = NOW.toISOString().slice(0, 10);
  const pool = D.posts.filter(p => p.ty !== 'shoot' && postAssets(p)[0] && !postAssets(p)[0].v).sort((a, b) => age(a) - age(b)).filter((p, i, arr) => arr.findIndex(q => q.a === p.a) === i).slice(0, 10);
  const pairs = [0, 1, 2, 3, 4].map(i => [pool[i * 2], pool[i * 2 + 1]]).filter(x => x[0] && x[1]);
  let k = 0; const picks = [];
  const done = S.voted === day;
  const end = () => {
    if (S.voted !== day) { S.voted = day; S.days += 1; save(); xp(25); const st = $('.me-chip .streak'); if (st) st.lastChild.textContent = ' ' + S.days; }
    scrollTo(0, 0);
    app.innerHTML = `<div class="wrap vote"><div class="vend card"><span class="pill m" style="justify-self:center">${ICON.check.replace('class="ico"', 'class="ico" style="width:14px;height:14px"')} Judged</span><h1>Your picks are in</h1><p class="mute">Tonight’s crown goes to the photo that wins the most head-to-heads. Results at midnight, in <span data-mid class="cd"></span>.</p>
    <div class="vpicks">${(picks.length ? picks : pairs.map(x => x[0])).map(p => `<a href="#post-${p.id}"><img src="${thumb(postAssets(p)[0])}" alt=""><span>${esc(p.au)}</span></a>`).join('')}</div>
    <div class="me-grid"><div><b class="streak">${S.days}</b><span>day streak</span></div><div><b>+25</b><span>XP tonight</span></div><div><b>${pairs.length}</b><span>matchups</span></div></div>
    <div class="ctas" style="justify-content:center"><a class="btn mint" href="#create">${ICON.upload}Post your own for tomorrow</a><a class="btn ghost" href="#feed">Back to the feed</a></div></div></div>`;
    const el = $('[data-mid]'), m = midnight(); el.textContent = `${Math.floor((m - NOW) / 3600e3)}h ${String(Math.floor((m - NOW) % 3600e3 / 60e3)).padStart(2, '0')}m`;
  };
  if (done || !pairs.length) return end();
  const draw = () => {
    const [x, y] = pairs[k];
    app.innerHTML = `<div class="wrap vote"><div class="vbar">${pairs.map((_, i) => `<i class="${i < k ? 'd' : i === k ? 'c' : ''}"></i>`).join('')}</div><h1>Which one wins tonight?</h1><p class="mute" style="text-align:center">Blind vote. You’ll see who shot each one after you pick.</p>
    <div class="vs">${[x, y].map((p, i) => { const a = postAssets(p)[0], t = TOOL[toolOfPost(p)]; return `<button class="vc" data-i="${i}"><img src="${a.o.src}" alt="${esc(a.o.alt)}"><span class="vr"><b>${esc(p.au)}</b>${t ? esc(t.name) : ''}</span></button>`; }).join('')}</div>
    <div class="ctas" style="justify-content:center"><button class="btn ghost sm" data-skip>Skip this pair</button></div></div>`;
    $$('.vc').forEach(b => b.onclick = () => { const i = +b.dataset.i; $('.vs').classList.add('done'); b.classList.add('win'); picks.push(pairs[k][i]); xp(3, b); setTimeout(next, 1100); });
    $('[data-skip]').onclick = next;
  };
  const next = () => { k++; if (k >= pairs.length) end(); else draw(); };
  draw();
}

/* ---------- about this design ---------- */
function aboutPage() {
  const items = [
    ['From an ad to the right upload', 'Every tool page leads with the result, then numbered upload slots in the order the tool needs them. Each slot shows the creator’s own example photo, so the two window views in Five Shot are told apart by picture, not by a paragraph. While the video plays, the timeline and the matching slot light up, so you can see where each photo lands.', 'tool-five-shot-sunlit-architecture-montage'],
    ['Saw it in the ad? Make it', 'The Create page plays AutoHDR’s Instagram ad with a chapter list of the presets in it. Tapping a moment jumps to that preset’s page, which is where an ad click lands.', 'create'],
    ['Try before you trust it', 'Try with sample photos fills every slot from a real shoot, and Generate shows the result in seconds. Recording mode puts the result at the top and the upload button at the bottom, with space between for an affiliate’s face.', 'tool-vice-city'],
    ['A feed worth checking daily', 'Yesterday’s best photo opens the feed with the photographer’s name in lights. Every post credits the photographer and the person who built the tool, has Recreate one tap away, and opens without signing in when shared.', 'feed'],
    ['Noticed on day one', 'Fresh today puts new photographers above the fold, the daily board resets at midnight, and Tonight asks everyone to judge five blind head-to-heads. Judging builds a streak, so there’s a reason to come back tomorrow.', 'tonight'],
    ['Worth it a year from now', 'Levels, badges and all-time records never reset. Tool builders get their own board, ranked by how often people recreate their work, and every row shows how many points it takes to pass the person above.', 'leaders']
  ];
  app.innerHTML = `<div class="wrap"><section class="cat-hd"><span class="pill m">About this design</span><h1>Six decisions, and <em>why</em></h1><p class="mute" style="max-width:600px">A concept for AutoHDR’s tool pages and live feed, built on the designer kit’s real tools, shoots and results. Uploads and processing are simulated, and people, scores and dates are the kit’s samples.</p></section>
  <div class="how" style="max-width:1100px">${items.map(([h, d, l], i) => `<a class="card" href="#${l}" style="display:grid;gap:8px"><span class="pill m" style="justify-self:start">${i + 1}</span><h3 style="justify-content:flex-start">${h}</h3><p>${d}</p><span class="mint" style="font-size:13px">See it →</span></a>`).join('')}</div></div>`;
}

/* ---------- binary → image (brand motion) ---------- */
function glyphField(cv, targets, opts = {}) {
  const ctx = cv.getContext('2d'); let W, H, dpr = Math.min(2, devicePixelRatio || 1);
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();
  return { ctx, get W() { return W; }, get H() { return H; }, size };
}
function bitsHouse(cv) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = glyphField(cv); const ctx = g.ctx;
  const off = document.createElement('canvas'); const ow = 160, oh = 90; off.width = ow; off.height = oh; const o = off.getContext('2d');
  o.fillStyle = '#fff'; o.beginPath(); o.moveTo(40, 46); o.lineTo(80, 14); o.lineTo(120, 46); o.lineTo(114, 46); o.lineTo(114, 84); o.lineTo(46, 84); o.lineTo(46, 46); o.closePath(); o.fill();
  o.fillRect(98, 18, 9, 18); o.globalCompositeOperation = 'destination-out'; o.fillRect(56, 54, 14, 12); o.fillRect(90, 54, 14, 12); o.fillRect(74, 62, 12, 22); o.globalCompositeOperation = 'source-over'; o.fillRect(10, 84, 140, 2);
  const dt = o.getImageData(0, 0, ow, oh).data; const pts = [];
  for (let y = 0; y < oh; y += 2) for (let x = 0; x < ow; x += 2) if (dt[(y * ow + x) * 4 + 3] > 128) pts.push([x / ow, y / oh]);
  const n = Math.min(pts.length, innerWidth < 700 ? 900 : 1700);
  const P = []; for (let i = 0; i < n; i++) { const t = pts[Math.floor(i * pts.length / n)]; P.push({ tx: t[0], ty: t[1], x: Math.random(), y: Math.random() * 1.2 - .1, d: Math.random() * 1.2, c: Math.random() < .5 ? '0' : '1' }); }
  let t0 = null, raf;
  const draw = ts => {
    t0 ??= ts; const k = reduce ? 1 : Math.min(1, (ts - t0) / 3200);
    const W = g.W, H = g.H, sc = Math.min(W * .62, H * 160 / 90 * .98), ox = (W - sc) / 2, oy = (H - sc * 90 / 160) / 2;
    ctx.clearRect(0, 0, W, H); ctx.font = `${Math.max(7, sc / 86)}px ui-monospace,Menlo,monospace`;
    for (const p of P) {
      const e = Math.max(0, Math.min(1, (k * 1.6 - p.d * .5))); const ee = 1 - Math.pow(1 - e, 3);
      const x = (p.x * W) * (1 - ee) + (ox + p.tx * sc) * ee, y = (p.y * H) * (1 - ee) + (oy + p.ty * sc * 90 / 160) * ee;
      if (Math.random() < .004) p.c = p.c === '0' ? '1' : '0';
      ctx.fillStyle = ee > .98 ? `rgba(150,239,254,${.55 + .45 * Math.sin(ts / 600 + p.tx * 12)})` : `rgba(48,212,241,${.25 + .6 * ee})`;
      ctx.fillText(p.c, x, y);
    }
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
  const ro = new ResizeObserver(() => g.size()); ro.observe(cv);
  cleaners.push(() => { cancelAnimationFrame(raf); ro.disconnect(); });
}
function bitsReveal(cv, src, dur, done) {
  const g = glyphField(cv), ctx = g.ctx; const img = new Image(); img.src = src;
  const start = () => {
    const W = g.W, H = g.H; const cols = innerWidth < 700 ? 54 : 84, cell = W / cols, rows = Math.ceil(H / cell);
    const off = document.createElement('canvas'); off.width = cols; off.height = rows; const o = off.getContext('2d');
    const r = Math.max(cols / img.width, rows / img.height); o.drawImage(img, (cols - img.width * r) / 2, (rows - img.height * r) / 2, img.width * r, img.height * r);
    const px = o.getImageData(0, 0, cols, rows).data; const P = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4; P.push({ x: Math.random() * W, y: Math.random() * H, tx: x * cell, ty: y * cell + cell, c: `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`, b: Math.random() < .5 ? '0' : '1', d: Math.random() * .4 + (y / rows) * .3 }); }
    let t0 = null;
    const f = ts => {
      t0 ??= ts; const k = (ts - t0) / dur;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.font = `bold ${cell * 1.05}px ui-monospace,Menlo,monospace`;
      const e = Math.max(0, Math.min(1, (k - .55) / .4));
      for (const p of P) { const q = Math.max(0, Math.min(1, (k * 1.5 - p.d))); const ee = 1 - Math.pow(1 - q, 3); const x = p.x + (p.tx - p.x) * ee, y = p.y + (p.ty - p.y) * ee; ctx.fillStyle = ee < .9 ? '#30d4f1' : p.c; ctx.fillText(Math.random() < .03 ? (p.b = p.b === '0' ? '1' : '0') : p.b, x, y); }
      if (e > 0) { ctx.globalAlpha = e; ctx.drawImage(img, (W - img.width * Math.max(W / img.width, H / img.height)) / 2, (H - img.height * Math.max(W / img.width, H / img.height)) / 2, img.width * Math.max(W / img.width, H / img.height), img.height * Math.max(W / img.width, H / img.height)); ctx.globalAlpha = 1; }
      if (k < 1) requestAnimationFrame(f); else done();
    };
    requestAnimationFrame(f);
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTimeout(done, 400); return; }
  img.complete && img.naturalWidth ? start() : (img.onload = start, img.onerror = done);
}
function sky() {
  const cv = $('#sky'), ctx = cv.getContext('2d'); let W, H; const st = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  for (let i = 0; i < 70; i++) st.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + .4, v: Math.random() * .00012 + .00003, a: Math.random() });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { st.forEach(p => { ctx.fillStyle = `rgba(48,212,241,${.2 + p.a * .5})`; ctx.fillRect(p.x * W, p.y * H, p.s, p.s); }); return; }
  const f = ts => { ctx.clearRect(0, 0, W, H); for (const p of st) { p.y -= p.v; if (p.y < 0) p.y = 1; ctx.fillStyle = `rgba(48,212,241,${.15 + .55 * Math.abs(Math.sin(ts / 2000 + p.a * 6))})`; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s, 0, 7); ctx.fill(); } requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

/* ---------- start ---------- */
const today = NOW.toISOString().slice(0, 10); if (S.last !== today) { S.last = today; save(); }
shell(); render();
}
