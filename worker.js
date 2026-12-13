/* Safety E-Learning v3 - worker app (single page, hash routes) */

const D = { modules: [], status: {}, records: [], board: null, loaded: false };
const learn = {};      // moduleId -> { seen: [], kp: [] } progress on the study screens
let Q = null;          // the quiz in progress
let lastResult = null; // result screen data
let filter = 'todo';

const view = $('#view');
const bar = $('#bar');
const tabs = $('#tabs');

/* ================= small UI helpers ================= */
function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* not supported */ } }
function toast(msg, kind) {
  const el = $('#toast');
  el.textContent = msg;
  el.className = 'toast show ' + (kind || '');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.className = 'toast'; }, 2600);
}
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function greet() {
  const h = new Date().getHours();
  return h < 12 ? t('greetMorning') : h < 14 ? t('greetNoon') : h < 19 ? t('greetAfternoon') : t('greetEvening');
}
function icon(name, s) {
  s = s || 22;
  const P = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.8L7 21l5-3 5 3-1.5-7.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><path d="M12 17h.01"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h11"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4"/><path d="M7 5H4a3 3 0 0 0 3 4"/>',
    download: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"/><path d="M8.5 12l2.4 2.4L15.5 10"/>'
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
}

/* top bar: { title, back, close, right } */
function setBar(o) {
  o = o || {};
  const w = getWorker();
  let left = o.back ? `<button class="icon-btn" id="barBack" aria-label="${t('back')}">${icon('back', 24)}</button>`
           : o.close ? `<button class="icon-btn" id="barBack" aria-label="${t('back')}">${icon('close', 22)}</button>`
           : `<img class="hlogo" src="${CONFIG.LOGO}" alt="${esc(CONFIG.COMPANY)}" onerror="this.outerHTML='<span class=&quot;brand-mark&quot;>${icon('shield', 20).replace(/"/g, '&quot;')}</span>'">`;
  const right = o.right != null ? o.right
    : (w ? `<button class="avatar-btn" id="barAvatar" aria-label="${t('navProfile')}">${esc(initials(w.name))}</button>` : '');
  bar.innerHTML = `${left}<div class="title">${esc(o.title != null ? o.title : CONFIG.APP_NAME)}</div>${right}`;
  bar.className = 'top' + (o.clear ? ' clear' : '');
  if (o.back || o.close) $('#barBack').onclick = o.onBack || (() => history.length > 1 ? history.back() : go('#/home'));
  const av = $('#barAvatar'); if (av) av.onclick = () => go('#/profile');
}
function setTabs(active) {
  if (!active) { tabs.classList.add('hidden'); document.body.classList.remove('has-tabs'); return; }
  const items = [['home', 'home', t('home')], ['modules', 'book', t('navModules')], ['awards', 'award', t('navAwards')], ['profile', 'user', t('navProfile')]];
  tabs.innerHTML = items.map(([k, ic, label]) =>
    `<button data-k="${k}" class="${k === active ? 'on' : ''}">${icon(ic, 22)}<span>${label}</span></button>`).join('');
  tabs.classList.remove('hidden');
  document.body.classList.add('has-tabs');
  tabs.querySelectorAll('button').forEach(b => b.onclick = () => go('#/' + b.dataset.k));
}
function render(html) {
  view.innerHTML = html;
  view.classList.remove('enter');
  void view.offsetWidth; // restart the enter animation
  view.classList.add('enter');
  window.scrollTo(0, 0);
}
function loading() { render('<div class="skeleton" style="height:150px;margin-bottom:14px"></div><div class="skeleton" style="height:96px;margin-bottom:10px"></div><div class="skeleton" style="height:96px"></div>'); }
function errorView(err) {
  if (err && err.code === 'ID_NOT_FOUND') return signOut();
  render(`<div class="empty-state">${icon('refresh', 40)}<h2>${t('error')}</h2><p>${esc(err && err.message || err)}</p>
    <button class="btn" id="retryLoad">${t('tryAgain')}</button></div>`);
  $('#retryLoad').onclick = () => { D.loaded = false; route(); };
}

/* ================= data ================= */
async function loadAll(force) {
  if (D.loaded && !force) return;
  const [m, s, r] = await Promise.all([
    apiGet('getModules'),
    apiPost(authBody({ action: 'myStatus' })),
    apiPost(authBody({ action: 'myRecords' }))
  ]);
  const w = getWorker();
  D.modules = m.modules.filter(x => {
    const tg = String(x.targets || 'ALL').split(',').map(v => v.trim().toUpperCase());
    return tg.includes('ALL') || tg.includes(String(w.section).toUpperCase());
  });
  D.status = {};
  s.status.forEach(x => { D.status[x.moduleId] = x; });
  D.records = r.records;
  D.loaded = true;
}
async function loadBoard() {
  try { D.board = (await apiGet('getLeaderboard')).sections; } catch (e) { D.board = D.board || []; }
}
function mod(id) { return D.modules.find(m => m.id === id); }
function st(m) {
  const s = D.status[m.id];
  const code = s ? s.status : 'Not started';
  return { code, done: code === 'Done' || code === 'Due soon', row: s || {} };
}
function chipFor(m) {
  const s = st(m);
  if (s.code === 'Done') return `<span class="chip good">${icon('check', 12)} ${t('passed')}</span>`;
  if (s.code === 'Due soon') return `<span class="chip warn">${t('dueSoonChip')} ${fmtDate(s.row.due)}</span>`;
  if (s.code === 'Overdue') return `<span class="chip bad">${t('overdueChip')}</span>`;
  if (s.code === 'Not passed') return `<span class="chip bad">${t('failedLast')}</span>`;
  return `<span class="chip none">${t('notTaken')}</span>`;
}
function bestPass(id) {
  return D.records.filter(r => r.moduleId === id && r.result === 'Pass')
    .sort((a, b) => (b.score - a.score) || (new Date(b.date) - new Date(a.date)))[0];
}
function catLabel(m) { return /seksyen|section/i.test(m.category) ? t('catSection') : t('catBasic'); }
function metaLine(m) {
  return [m.durationMin ? `${m.durationMin} ${t('min')}` : '', `${m.questions} ${t('questions')}`].filter(Boolean).join(' · ');
}
function thumbHtml(m, cls) {
  const img = moduleThumb(m);
  const hasVideo = (m.links || []).some(l => ytId(l) || isVideoFile(l));
  return `<div class="thumb ${cls || ''}">
    ${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
    <div class="ph">${icon('shield', 26)}<span>${esc(m.id)}</span></div>
    ${st(m).done ? `<div class="done-badge">${icon('check', 30)}</div>` : (hasVideo && img ? `<div class="play">${icon('play', 12)}</div>` : '')}
  </div>`;
}
function card(m) {
  return `<button class="mcard" data-id="${esc(m.id)}">
      ${thumbHtml(m)}
      <div class="mbody">
        <div class="mcat">${esc(catLabel(m))}</div>
        <div class="mtitle">${esc(pick(m.titleBM, m.titleEN))}</div>
        <div class="mmeta">${esc(metaLine(m))}</div>
        <div class="mchips">${chipFor(m)}${isNew(m) && !st(m).done ? `<span class="chip new">${t('newChip')}</span>` : ''}</div>
      </div>
    </button>`;
}
function bindCards(root) {
  (root || view).querySelectorAll('[data-id]').forEach(b => b.onclick = () => go('#/m/' + encodeURIComponent(b.dataset.id)));
}
function todoSorted() {
  const rank = { 'Overdue': 0, 'Not passed': 1, 'Not started': 2 };
  return D.modules.filter(m => !st(m).done).sort((a, b) => (rank[st(a).code] ?? 3) - (rank[st(b).code] ?? 3));
}

/* ================= points, levels, badges ================= */
function pointsFrom(records) {
  let pts = 0;
  const ids = [...new Set(records.filter(r => r.result === 'Pass').map(r => r.moduleId))];
  ids.forEach(id => {
    const rs = records.filter(r => r.moduleId === id);
    pts += 100;
    if (rs.some(r => r.result === 'Pass' && Number(r.score) === 100)) pts += 50;
    if (rs.some(r => r.result === 'Pass' && Number(r.attemptNo) === 1)) pts += 20;
  });
  return pts;
}
const LEVELS = [0, 200, 500, 1000, 2000];
function levelOf(pts) {
  let i = 0;
  LEVELS.forEach((v, k) => { if (pts >= v) i = k; });
  return { i, name: t('lv')[i], next: LEVELS[i + 1], nextName: t('lv')[i + 1] };
}
function badges(records) {
  const passIds = new Set(records.filter(r => r.result === 'Pass').map(r => r.moduleId));
  const basic = D.modules.filter(m => !/seksyen|section/i.test(m.category));
  const doneAll = D.modules.filter(m => st(m).done).length;
  return [
    { k: 'b_first', ic: 'star', got: passIds.size >= 1, prog: [Math.min(passIds.size, 1), 1] },
    { k: 'b_oneshot', ic: 'check', got: records.some(r => r.result === 'Pass' && Number(r.attemptNo) === 1) },
    { k: 'b_perfect', ic: 'trophy', got: records.some(r => Number(r.score) === 100) },
    { k: 'b_three', ic: 'book', got: passIds.size >= 3, prog: [Math.min(passIds.size, 3), 3] },
    { k: 'b_basic', ic: 'shield', got: basic.length > 0 && basic.every(m => passIds.has(m.id)), prog: [basic.filter(m => passIds.has(m.id)).length, basic.length] },
    { k: 'b_clear', ic: 'award', got: D.modules.length > 0 && doneAll === D.modules.length, prog: [doneAll, D.modules.length] }
  ].map(b => Object.assign(b, { name: t(b.k)[0], desc: t(b.k)[1] }));
}

/* ================= router ================= */
async function route() {
  const h = location.hash || '#/home';
  const parts = h.replace(/^#\//, '').split('/').map(decodeURIComponent);
  const w = getWorker();
  if (!store('seenIntro') && parts[0] !== 'welcome') return go('#/welcome');
  if (!w && !['welcome', 'login'].includes(parts[0])) return go('#/login');

  if (parts[0] === 'welcome') return viewWelcome();
  if (parts[0] === 'login') return w ? go('#/home') : viewLogin();

  if (!D.loaded) {
    setBar(); setTabs(['home', 'modules', 'awards', 'profile'].includes(parts[0]) ? parts[0] : null); loading();
    try { await loadAll(); } catch (e) { return errorView(e); }
  }
  switch (parts[0]) {
    case 'modules': return viewModules();
    case 'awards': return viewAwards();
    case 'profile': return viewProfile();
    case 'cert': return viewCert(parts[1]);
    case 'm':
      if (!mod(parts[1])) return go('#/home');
      if (parts[2] === 'learn') return viewLearn(parts[1], 0);
      if (parts[2] === 'quiz') return Q && Q.moduleId === parts[1] ? viewQuestion() : go('#/m/' + parts[1]);
      if (parts[2] === 'result') return lastResult && lastResult.moduleId === parts[1] ? viewResult() : go('#/m/' + parts[1]);
      return viewDetail(parts[1]);
    default: return viewHome();
  }
}
window.addEventListener('hashchange', route);

/* ================= onboarding ================= */
function viewWelcome() {
  setBar({ right: '' }); setTabs(null);
  const slides = [['book', t('ob1T'), t('ob1D')], ['check', t('ob2T'), t('ob2D')], ['trophy', t('ob3T'), t('ob3D')]];
  let i = 0;
  const draw = () => {
    render(`<div class="welcome">
      <img class="welcome-logo" src="${CONFIG.LOGO_DARK}" alt="${esc(CONFIG.COMPANY)}">
      <div class="wslide" id="wslide">
        <div class="wart"><div class="wcircle">${icon(slides[i][0], 64)}</div><div class="stripe"></div></div>
        <h1>${slides[i][1]}</h1><p>${slides[i][2]}</p>
      </div>
      <div class="wdots">${slides.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="wbtns">
        ${i < 2 ? `<button class="btn light" id="wskip">${t('skip')}</button>` : ''}
        <button class="btn" id="wnext">${i < 2 ? t('next') : t('getStarted')}</button>
      </div></div>`);
    const done = () => { store('seenIntro', true); go(getWorker() ? '#/home' : '#/login'); };
    $('#wnext').onclick = () => { if (i < 2) { i++; draw(); } else done(); };
    if ($('#wskip')) $('#wskip').onclick = done;
    let x0 = null;
    const el = $('#wslide');
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (dx < -50 && i < 2) { i++; draw(); } else if (dx > 50 && i > 0) { i--; draw(); }
      x0 = null;
    });
  };
  draw();
}

/* ================= login (staff ID only, confirm name) ================= */
function viewLogin() {
  setBar({ right: langSwitch() }); setTabs(null); bindLang();
  render(`<div class="login-hero">
      <img class="hero-logo" src="${CONFIG.LOGO}" alt="${esc(CONFIG.COMPANY)}">
      <h1>${esc(CONFIG.APP_NAME)}</h1><p>${t('tagline')}</p><div class="stripe"></div>
    </div>
    <form class="card" id="loginForm" autocomplete="off">
      <label for="staffId">${t('staffId')}</label>
      <input type="text" id="staffId" placeholder="${t('idPlaceholder')}" autocapitalize="characters" enterkeyhint="go">
      <div style="height:12px"></div>
      <button class="btn block" id="loginBtn" type="submit">${t('check')}</button>
      <div id="loginErr"></div>
    </form>
    <div class="card hidden" id="confirmCard">
      <p class="muted" style="margin:0 0 12px">${t('isThisYou')}</p>
      <div class="who-row"><div class="avatar lg" id="cAv"></div><div><div class="who-name" id="cName"></div><div class="muted" id="cMeta"></div></div></div>
      <div class="row" style="margin-top:16px"><button class="btn light" id="noBtn">${t('notMe')}</button><button class="btn" id="yesBtn">${t('yesMe')}</button></div>
    </div>`);
  let found = null;
  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    const id = $('#staffId').value.trim();
    if (!id) return $('#staffId').focus();
    $('#loginErr').innerHTML = '';
    $('#loginBtn').disabled = true; $('#loginBtn').textContent = t('loggingIn');
    try {
      found = await apiPost({ action: 'login', staffId: id });
      $('#cAv').textContent = initials(found.name);
      $('#cName').textContent = found.name;
      $('#cMeta').textContent = found.staffId + ' · ' + found.section;
      $('#loginForm').classList.add('hidden');
      $('#confirmCard').classList.remove('hidden');
    } catch (err) {
      $('#loginErr').innerHTML = `<div class="msg err">${esc(err instanceof ApiError ? err.message : t('noConnection'))}</div>`;
    } finally {
      $('#loginBtn').disabled = false; $('#loginBtn').textContent = t('check');
    }
  };
  $('#yesBtn').onclick = () => {
    store('worker', { staffId: found.staffId, name: found.name, section: found.section });
    D.loaded = false; vibrate(20); go('#/home');
  };
  $('#noBtn').onclick = () => { $('#confirmCard').classList.add('hidden'); $('#loginForm').classList.remove('hidden'); $('#staffId').value = ''; $('#staffId').focus(); };
}
function langSwitch() {
  return `<div class="lang"><button data-l="bm" class="${lang() === 'bm' ? 'on' : ''}">BM</button><button data-l="en" class="${lang() === 'en' ? 'on' : ''}">EN</button></div>`;
}
function bindLang() { document.querySelectorAll('.lang button').forEach(b => b.onclick = () => { store('lang', b.dataset.l); route(); }); }

/* ================= home ================= */
function viewHome() {
  setBar(); setTabs('home');
  const w = getWorker();
  const n = D.modules.length, d = D.modules.filter(m => st(m).done).length;
  const pts = pointsFrom(D.records), lv = levelOf(pts);
  const next = todoSorted()[0];
  const tipIdx = Math.floor(Date.now() / 864e5) % TIPS.length;

  render(`
    <section class="hero">
      <div class="ringwrap">${ring(n ? d / n : 0, 96, 9, '#2fbf6c', `${d}/${n}`, t('modulesDone'))}</div>
      <div class="info">
        <div class="hello">${greet()},</div>
        <div class="who">${esc(w.name)}</div>
        <div class="meta">${esc(w.section)}</div>
        <div class="hero-chips"><span class="hchip">${icon('star', 14)} ${pts} ${t('points')}</span><span class="hchip">${t('level')} ${lv.i + 1} · ${esc(lv.name)}</span></div>
      </div>
    </section>

    <div class="section-head"><h2>${t('nextForYou')}</h2></div>
    ${next ? `<button class="feature" data-id="${esc(next.id)}">
        ${thumbHtml(next, 'wide')}
        <div class="fbody">
          <div class="mcat">${esc(catLabel(next))}</div>
          <div class="ftitle">${esc(pick(next.titleBM, next.titleEN))}</div>
          <div class="frow"><span class="mmeta">${esc(metaLine(next))}</span>${chipFor(next)}</div>
          <span class="btn sm">${icon('play', 14)} ${st(next).code === 'Not started' ? t('start') : t('continueBtn')}</span>
        </div>
      </button>`
    : `<div class="celebrate card">${icon('trophy', 44)}<h2>${n ? t('allDoneTitle') : t('noModules')}</h2>${n ? `<p class="muted">${t('allDoneSub')}</p>` : ''}</div>`}

    <div class="tip card" id="tipCard">
      <div class="tip-ic">${icon('bulb', 24)}</div>
      <div class="tip-body"><div class="tip-title">${t('tipTitle')}</div><div class="tip-text" id="tipText">${esc(pick(TIPS[tipIdx][0], TIPS[tipIdx][1]))}</div></div>
      <button class="link" id="tipNext">${t('anotherTip')}</button>
    </div>

    <button class="card rankcard" id="rankCard"><div class="spinner sm"></div></button>

    <div class="section-head"><h2>${t('toDo')}</h2><button class="link" id="seeAll">${t('seeAll')}</button></div>
    <div id="todo">${todoSorted().slice(1, 4).map(card).join('') || `<div class="empty">${t('nothingToDo')}</div>`}</div>
  `);
  bindCards();
  let ti = tipIdx;
  $('#tipNext').onclick = () => {
    ti = (ti + 1) % TIPS.length;
    const el = $('#tipText'); el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
    el.textContent = pick(TIPS[ti][0], TIPS[ti][1]);
  };
  $('#seeAll').onclick = () => { filter = 'all'; go('#/modules'); };
  $('#rankCard').onclick = () => go('#/awards');
  const drawRank = () => {
    const el = $('#rankCard'); if (!el) return;
    const b = D.board || [];
    const k = b.findIndex(x => String(x.section).toUpperCase() === String(w.section).toUpperCase());
    if (k < 0) { el.classList.add('hidden'); return; }
    el.innerHTML = `<div class="rank-no">#${k + 1}</div>
      <div style="flex:1;min-width:0;text-align:left"><div class="tip-title">${t('sectionRank')}</div>
      <div class="rank-sub">${esc(w.section)} · ${t('rankOf', { r: k + 1, n: b.length })}</div>
      <div class="bar"><div class="track"><div class="fill" style="width:${b[k].pct}%"></div></div><span>${b[k].pct}%</span></div></div>`;
  };
  if (D.board) drawRank(); else loadBoard().then(drawRank);
}

/* ================= modules list ================= */
function viewModules() {
  setBar({ title: t('navModules') }); setTabs('modules');
  const f = { all: () => true, todo: m => !st(m).done, done: m => st(m).done };
  const list = D.modules.filter(f[filter] || f.all);
  const order = filter === 'todo' ? todoSorted().filter(m => list.includes(m)) : list;
  const count = k => D.modules.filter(f[k]).length;
  render(`<div class="seg">
      ${['todo', 'done', 'all'].map(k => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${t(k === 'todo' ? 'filterTodo' : k === 'done' ? 'filterDone' : 'filterAll')} <b>${count(k)}</b></button>`).join('')}
    </div>
    <div>${order.map(card).join('') || `<div class="empty">${filter === 'todo' ? t('nothingToDo') : t('noRows')}</div>`}</div>`);
  view.querySelectorAll('.seg button').forEach(b => b.onclick = () => { filter = b.dataset.f; viewModules(); });
  bindCards();
}

/* ================= module detail ================= */
function viewDetail(id) {
  const m = mod(id), s = st(m), bp = bestPass(id);
  const kps = pick(m.keyPointsBM && m.keyPointsBM.length ? m.keyPointsBM : null, m.keyPointsEN && m.keyPointsEN.length ? m.keyPointsEN : null) || [];
  const desc = pick(m.descBM, m.descEN);
  const last = D.records.find(r => r.moduleId === id);
  setBar({ back: true, title: '', clear: true, onBack: () => go('#/home') }); setTabs(null);
  render(`<div class="detail-hero">${thumbHtml(m, 'hero')}</div>
    <div class="detail">
      <div class="mcat">${esc(catLabel(m))}</div>
      <h1>${esc(pick(m.titleBM, m.titleEN))}</h1>
      <div class="facts">
        ${m.durationMin ? `<span>${icon('clock', 16)} ${m.durationMin} ${t('min')}</span>` : ''}
        <span>${icon('help', 16)} ${m.questions} ${t('questions')}</span>
        <span>${icon('award', 16)} ${t('passMark')} ${m.passMark}%</span>
      </div>
      <div style="margin:10px 0 4px">${chipFor(m)}</div>
      ${desc ? `<p class="desc">${esc(desc)}</p>` : ''}
      ${kps.length ? `<div class="card"><h2>${t('whatYouLearn')}</h2><ul class="kplist">
          ${kps.slice(0, 4).map(k => `<li>${icon('check', 16)}<span>${esc(k)}</span></li>`).join('')}
          ${kps.length > 4 ? `<li class="muted">${t('morePoints', { n: kps.length - 4 })}</li>` : ''}</ul></div>` : ''}
      ${last ? `<div class="card lastres"><span class="muted">${t('lastResult')}</span>
          <b class="${last.result === 'Pass' ? 'okc' : 'badc'}">${esc(last.score)}% · ${last.result === 'Pass' ? t('passed') : t('failedLast')}</b>
          <span class="muted">${fmtDate(last.date)}</span></div>` : ''}
    </div>
    <div class="cta">
      ${bp ? `<button class="btn light" id="certBtn">${icon('award', 18)} ${t('viewCert')}</button>` : ''}
      <button class="btn" id="startBtn">${icon('play', 16)} ${s.done ? t('learnAgain') : t('startLearning')}</button>
    </div>`);
  $('#startBtn').onclick = () => { learn[id] = null; go('#/m/' + encodeURIComponent(id) + '/learn'); };
  if (bp) $('#certBtn').onclick = () => go('#/cert/' + encodeURIComponent(id));
}

/* ================= learn: material pages, then key points ================= */
function pageType(m, url) {
  if (ytId(url)) return 'youtube';
  if (isVideoFile(url)) return 'video';
  if (/\.pdf(\?|$)/i.test(url)) return 'pdf';
  if (/\.(jpe?g|png|gif|webp)(\?|$)/i.test(url)) return 'image';
  if (driveId(url)) return m.type === 'pdf' ? 'pdf' : 'image';
  return 'link';
}
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise(resolve => {
    if (window.YT && YT.Player) return resolve(true);
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => resolve(false);
    window.onYouTubeIframeAPIReady = () => resolve(true);
    document.head.appendChild(s);
    setTimeout(() => resolve(!!(window.YT && YT.Player)), 10000);
  });
  return ytReady;
}
function learnSteps(m, cur) {
  const kps = keyPoints(m);
  const names = [t('stepStudy')].concat(kps.length ? [t('stepKey')] : []).concat([t('stepQuiz')]);
  return `<div class="steps">${names.map((n, i) => `<div class="s ${i === cur ? 'on' : (i < cur ? 'done' : '')}"><div class="bar"></div>${n}</div>`).join('')}</div>`;
}
function keyPoints(m) {
  const bm = m.keyPointsBM || [], en = m.keyPointsEN || [];
  return lang() === 'en' && en.length ? en : (bm.length ? bm : en);
}
function viewLearn(id, i) {
  const m = mod(id);
  const pages = (m.links || []).map(u => ({ url: u, type: pageType(m, u) }));
  learn[id] = learn[id] || { seen: pages.map(p => p.type === 'image'), kp: [] };
  const L = learn[id];
  setBar({ close: true, title: pick(m.titleBM, m.titleEN), right: '', onBack: () => go('#/m/' + encodeURIComponent(id)) }); setTabs(null);
  if (!pages.length || i >= pages.length) return viewKeyPoints(id);
  const p = pages[i], last = i === pages.length - 1;
  let media = '';
  if (p.type === 'image') media = `<div class="viewer"><img src="${esc(imageSrc(p.url))}" alt=""></div>`;
  else if (p.type === 'video') media = `<div class="viewer"><video id="vid" controls playsinline preload="metadata" controlslist="nodownload noplaybackrate" disablepictureinpicture
      ${m.thumbnail ? `poster="${esc(imageSrc(m.thumbnail))}"` : ''} src="${esc(p.url)}"></video></div>
      <div class="watchbar"><div class="track"><div class="fill" id="wfill"></div></div><span id="wtime">0:00</span></div>`;
  else if (p.type === 'youtube') media = `<div class="viewer"><div class="video"><div id="yt"></div></div></div>`;
  else media = `<div class="viewer doc"><div class="doc-ic">${icon('book', 40)}</div><a class="btn" id="openDoc" href="${esc(p.url)}" target="_blank" rel="noopener">${p.type === 'pdf' ? t('openPdf') : t('openLink')}</a></div>`;
  const hint = (p.type === 'video' || p.type === 'youtube') ? t('watchToEnd') : (p.type === 'image' ? '' : t('readPdf'));
  render(learnSteps(m, 0) +
    `${pages.length > 1 ? `<div class="muted" style="margin-bottom:8px">${t('page')} ${i + 1} ${t('of')} ${pages.length}</div>` : ''}
     ${media}
     <p class="hint-line" id="hint">${L.seen[i] ? (p.type === 'video' || p.type === 'youtube' ? icon('check', 16) + ' ' + t('watched') : '') : esc(hint)}</p>
     <div class="cta">
       ${i > 0 ? `<button class="btn light" id="prev">${t('prev')}</button>` : ''}
       <button class="btn" id="next">${t('next')}</button>
     </div>`);
  const nextBtn = $('#next');
  const refresh = () => {
    nextBtn.disabled = !L.seen[i];
    if (L.seen[i] && (p.type === 'video' || p.type === 'youtube')) $('#hint').innerHTML = icon('check', 16) + ' ' + t('watched');
    else if (L.seen[i]) $('#hint').textContent = '';
  };
  refresh();
  if (i > 0) $('#prev').onclick = () => viewLearn(id, i - 1);
  nextBtn.onclick = () => last ? viewKeyPoints(id) : viewLearn(id, i + 1);

  if (p.type === 'video') {
    const v = $('#vid');
    let maxT = 0;
    v.addEventListener('timeupdate', () => {
      if (!v.seeking && v.currentTime > maxT && v.currentTime - maxT < 2) maxT = v.currentTime;
      if (v.duration) {
        $('#wfill').style.width = Math.min(100, (L.seen[i] ? v.duration : maxT) / v.duration * 100) + '%';
        $('#wtime').textContent = fmtTime(v.currentTime) + ' / ' + fmtTime(v.duration);
      }
    });
    v.addEventListener('seeking', () => {
      if (!L.seen[i] && v.currentTime > maxT + 1) { v.currentTime = maxT; toast(t('noSkip')); }
    });
    v.addEventListener('ended', () => { L.seen[i] = true; $('#wfill').style.width = '100%'; refresh(); vibrate(20); });
  } else if (p.type === 'youtube') {
    loadYT().then(ok => {
      if (!ok) { L.seen[i] = true; refresh(); return; }
      new YT.Player('yt', { videoId: ytId(p.url), playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
        events: { onStateChange: e => { if (e.data === 0) { L.seen[i] = true; refresh(); vibrate(20); } } } });
    });
  } else if (p.type !== 'image') {
    $('#openDoc').onclick = () => setTimeout(() => { L.seen[i] = true; refresh(); }, 1500);
  }
}
function viewKeyPoints(id) {
  const m = mod(id), kps = keyPoints(m), L = learn[id];
  if (!kps.length) return startQuiz(id);
  const pages = (m.links || []).length;
  render(learnSteps(m, 1) +
    `<h1 style="margin-bottom:4px">${t('keyPointsTitle')}</h1><p class="muted" style="margin:0 0 14px">${t('keyPointsHint')}</p>
     <div class="kpcards">${kps.map((k, n) => `<button class="kpc ${L.kp[n] ? 'got' : ''}" data-n="${n}">
        <span class="kpn">${n + 1}</span><span class="kpt">${esc(k)}</span><span class="kpok">${icon('check', 18)}</span></button>`).join('')}</div>
     <div class="cta">
       ${pages ? `<button class="btn light" id="prev">${t('prev')}</button>` : ''}
       <button class="btn" id="next">${t('startQuiz')}</button>
     </div>`);
  const upd = () => { $('#next').disabled = kps.some((_, n) => !L.kp[n]); };
  view.querySelectorAll('.kpc').forEach(b => b.onclick = () => {
    const n = Number(b.dataset.n);
    L.kp[n] = !L.kp[n];
    b.classList.toggle('got', L.kp[n]);
    if (L.kp[n]) vibrate(12);
    upd();
  });
  upd();
  if (pages) $('#prev').onclick = () => viewLearn(id, pages - 1);
  $('#next').onclick = () => startQuiz(id);
}

/* ================= quiz with instant feedback ================= */
async function startQuiz(id) {
  const m = mod(id);
  render(learnSteps(m, keyPoints(m).length ? 2 : 1) + '<div class="spinner"></div>');
  try {
    const r = await apiPost(authBody({ action: 'startQuiz', moduleId: id }));
    Q = { moduleId: id, sessionId: r.sessionId, questions: r.questions.map(q => Object.assign(q, { options: q.type === 'TF' ? q.options : shuffle(q.options.slice()) })),
          i: 0, res: {}, start: new Date().toISOString(), badgesBefore: badges(D.records).filter(b => b.got).map(b => b.k) };
    location.hash = '#/m/' + encodeURIComponent(id) + '/quiz';
  } catch (err) {
    errorView(err);
  }
}
function viewQuestion() {
  const m = mod(Q.moduleId), q = Q.questions[Q.i], r = Q.res[q.id];
  const n = Q.questions.length, okCount = Object.values(Q.res).filter(x => x.correct).length;
  setBar({ close: true, title: pick(m.titleBM, m.titleEN), right: `<span class="score-pill">${icon('check', 14)} ${okCount}</span>`,
    onBack: () => { if (confirm(t('leaveQuiz'))) { Q = null; go('#/m/' + encodeURIComponent(m.id)); } } });
  setTabs(null);
  render(`<div class="qprog">${Q.questions.map((x, k) => `<i class="${Q.res[x.id] ? (Q.res[x.id].correct ? 'ok' : 'no') : (k === Q.i ? 'cur' : '')}"></i>`).join('')}</div>
    <div class="qnum">${t('question')} ${Q.i + 1} ${t('of')} ${n}</div>
    <div class="qtext">${esc(pick(q.textBM, q.textEN))}</div>
    ${q.image ? `<img class="qimg" src="${esc(imageSrc(q.image))}" alt="">` : ''}
    <div id="opts">${q.options.map((o, k) => `<button class="opt" data-k="${o.key}"><span class="k">${String.fromCharCode(65 + k)}</span><span class="ot">${esc(o.text)}</span><span class="om"></span></button>`).join('')}</div>
    <div id="fb"></div>`);
  if (r) return showFeedback(q, r);
  view.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(q, b));
}
async function answer(q, btn) {
  const all = view.querySelectorAll('.opt');
  all.forEach(b => { b.disabled = true; });
  btn.classList.add('sel', 'checking');
  try {
    const r = await apiPost({ action: 'checkAnswer', sessionId: Q.sessionId, questionId: q.id, answer: btn.dataset.k });
    Q.res[q.id] = r;
    vibrate(r.correct ? 25 : [60, 40, 60]);
    showFeedback(q, r);
  } catch (err) {
    btn.classList.remove('sel', 'checking');
    all.forEach(b => { b.disabled = false; });
    if (err.code === 'SESSION_EXPIRED') { const mid = Q.moduleId; toast(t('SESSION_EXPIRED'), 'bad'); Q = null; return go('#/m/' + encodeURIComponent(mid)); }
    toast(err instanceof ApiError ? err.message : t('noConnection'), 'bad');
  }
}
function showFeedback(q, r) {
  view.querySelectorAll('.opt').forEach(b => {
    b.disabled = true;
    b.classList.remove('checking');
    const k = b.dataset.k;
    if (k === r.correctKey) { b.classList.add('right'); b.querySelector('.om').innerHTML = icon('check', 20); }
    if (k === r.answer && !r.correct) { b.classList.add('wrong'); b.querySelector('.om').innerHTML = icon('x', 20); }
    if (k !== r.answer) b.classList.remove('sel');
  });
  const last = Q.i === Q.questions.length - 1;
  const correctText = (q.options.find(o => o.key === r.correctKey) || {}).text || r.correctKey;
  $('#fb').innerHTML = `<div class="fbsheet ${r.correct ? 'good' : 'bad'}">
      <div class="fbhead">${icon(r.correct ? 'check' : 'x', 22)} ${r.correct ? t('correctFb') : t('wrongFb')}</div>
      ${!r.correct ? `<div class="fbans">${t('theAnswerIs', { x: esc(correctText) })}</div>` : ''}
      ${r.explanation ? `<div class="fbwhy">${esc(r.explanation)}</div>` : ''}
      <button class="btn block ${r.correct ? '' : 'navy'}" id="fbNext">${last ? t('seeResult') : t('next')}</button>
    </div>`;
  const okCount = Object.values(Q.res).filter(x => x.correct).length;
  const pill = $('.score-pill'); if (pill) pill.innerHTML = icon('check', 14) + ' ' + okCount;
  const dots = view.querySelectorAll('.qprog i'); if (dots[Q.i]) dots[Q.i].className = r.correct ? 'ok' : 'no';
  $('#fbNext').onclick = () => { if (last) finish(); else { Q.i++; viewQuestion(); } };
  $('#fbNext').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
async function finish() {
  const btn = $('#fbNext');
  btn.disabled = true; btn.textContent = t('sending');
  const body = { action: 'finishQuiz', sessionId: Q.sessionId, clientAttemptId: uid(), staffId: getWorker().staffId,
                 moduleId: Q.moduleId, startTime: Q.start, endTime: new Date().toISOString(), deviceInfo: navigator.userAgent };
  try {
    const res = await apiPost(body);
    const before = Q.badgesBefore;
    const id = Q.moduleId;
    Q = null;
    await loadAll(true).catch(() => {});
    D.board = null;
    const after = badges(D.records).filter(b => b.got);
    lastResult = Object.assign(res, { moduleId: id, newBadges: after.filter(b => !before.includes(b.k)), points: pointsFrom(D.records) });
    location.hash = '#/m/' + encodeURIComponent(id) + '/result';
  } catch (err) {
    if (err instanceof ApiError) { toast(err.message, 'bad'); btn.disabled = false; btn.textContent = t('seeResult'); return; }
    queueAttempt(body);
    Q = null;
    render(`<div class="empty-state">${icon('refresh', 40)}<h2>${t('noConnection')}</h2><p>${t('offlineSaved')}</p>
      <button class="btn" onclick="location.hash='#/home'">${t('toHome')}</button></div>`);
  }
}

/* ================= result ================= */
function viewResult() {
  const R = lastResult, m = mod(R.moduleId), pass = R.result === 'Pass', w = getWorker();
  setBar({ close: true, title: pick(m.titleBM, m.titleEN), right: '', onBack: () => go('#/home') }); setTabs(null);
  const gained = pass ? 100 + (Number(R.score) === 100 ? 50 : 0) + (Number(R.attemptNo) === 1 ? 20 : 0) : 0;
  render(`<div class="result">
      ${ring(0, 140, 12, pass ? '#2fbf6c' : '#ef5350', '0%', t('score'))}
      <div><span class="verdict ${pass ? 'good' : 'bad'}">${pass ? t('resultPass') : t('resultFail')}</span></div>
      <p>${t('correctOf', { c: R.correct, n: R.total })}</p>
      ${pass && !R.duplicate ? `<div class="gain">${icon('star', 16)} ${t('pointsEarned', { n: gained })}</div>` : ''}
      <p class="sub2">${pass ? t('passMsg') : t('failMsg', { p: m.passMark })}</p>
    </div>
    ${pass ? certCardHtml(w, m, R) : ''}
    <div class="cta static">
      ${pass ? `<button class="btn light" id="saveCert">${icon('download', 18)} ${t('saveCert')}</button><button class="btn" id="homeBtn">${t('toHome')}</button>`
             : `<button class="btn light" id="homeBtn">${t('toHome')}</button><button class="btn" id="retryBtn">${t('retry')}</button>`}
    </div>`);
  animateRing(Number(R.score) || 0);
  $('#homeBtn').onclick = () => go('#/home');
  if (pass) {
    $('#saveCert').onclick = () => saveCertificate(w, m, R);
    setTimeout(() => confetti(), 350);
    vibrate([30, 40, 30]);
    if (R.newBadges && R.newBadges.length) setTimeout(() => badgeModal(R.newBadges), 1400);
  } else {
    $('#retryBtn').onclick = () => { learn[m.id] = null; go('#/m/' + encodeURIComponent(m.id) + '/learn'); };
  }
}
function animateRing(target) {
  const arc = view.querySelector('.result .ring-arc'), lab = view.querySelector('.result .ring-label');
  if (!arc) return;
  const c = Number(arc.getAttribute('stroke-dasharray'));
  const t0 = performance.now(), dur = 900;
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = target * e;
    arc.setAttribute('stroke-dashoffset', c * (1 - v / 100));
    lab.textContent = Math.round(v) + '%';
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function badgeModal(list) {
  const el = $('#sheet');
  el.innerHTML = `<div class="modal-bg"><div class="modal">
      <div class="mtag">${t('newBadge')}</div>
      ${list.map(b => `<div class="bigbadge">${icon(b.ic, 40)}</div><h2>${esc(b.name)}</h2><p class="muted">${esc(b.desc)}</p>`).join('')}
      <button class="btn block" id="mOk">${t('great')}</button></div></div>`;
  $('#mOk').onclick = () => { el.innerHTML = ''; };
}

/* ================= certificate ================= */
function certCardHtml(w, m, R) {
  return `<div class="cert"><div class="inner">
      <img class="cert-logo" src="${CONFIG.LOGO_DARK}" alt="${esc(CONFIG.COMPANY)}">
      <div class="ct">${t('cert')}</div>
      <div class="ci">${t('certIntro')}</div>
      <div class="cn">${esc(w.name)}</div>
      <div class="ci">${t('certBody')}</div>
      <div class="cm">${esc(pick(m.titleBM, m.titleEN))}</div>
      <div class="cgrid">
        <div><span>${t('staffId')}</span><b>${esc(w.staffId)}</b></div>
        <div><span>${t('date')}</span><b>${fmtDate(R.date)}</b></div>
        <div><span>${t('score')}</span><b>${esc(R.score)}%</b></div>
      </div>
      <div class="muted" style="margin-top:10px;font-size:12px">${esc(CONFIG.COMPANY)} · ${esc(CONFIG.APP_NAME)} · ${esc(w.section)}</div>
    </div><div class="stripe"></div></div>`;
}
function viewCert(id) {
  const m = mod(id), bp = bestPass(id), w = getWorker();
  if (!m || !bp) return go('#/m/' + encodeURIComponent(id));
  setBar({ back: true, title: t('cert'), right: '' }); setTabs(null);
  render(certCardHtml(w, m, bp) + `<div class="cta static"><button class="btn" id="saveCert">${icon('download', 18)} ${t('saveCert')}</button></div>`);
  $('#saveCert').onclick = () => saveCertificate(w, m, bp);
}
function wrapText(ctx, text, x, y, maxW, lh) {
  const words = String(text).split(' '); let line = '', lines = [];
  words.forEach(wd => { const test = line ? line + ' ' + wd : wd; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = wd; } else line = test; });
  lines.push(line);
  lines.forEach((l, k) => ctx.fillText(l, x, y + k * lh));
  return lines.length;
}
async function saveCertificate(w, m, R) {
  try { await document.fonts.ready; } catch (e) { /* ignore */ }
  const W = 1080, H = 1350, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  const head = "'Poppins', 'Segoe UI', Arial, sans-serif", body = "'Inter', 'Segoe UI', Arial, sans-serif";
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#0f2238'; x.fillRect(0, 0, W, 330);
  x.strokeStyle = '#0f2238'; x.lineWidth = 6; x.strokeRect(40, 370, W - 80, H - 470);
  // company logo in the top band
  const logo = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = CONFIG.LOGO; });
  if (logo) { const lw = 380, lh = lw * logo.height / logo.width; x.drawImage(logo, (W - lw) / 2, 48, lw, lh); }
  x.textAlign = 'center'; x.fillStyle = '#fff';
  x.font = `700 40px ${head}`; x.fillText(t('cert').toUpperCase(), W / 2, logo ? 250 : 200);
  x.fillStyle = 'rgba(255,255,255,.7)'; x.font = `400 28px ${body}`; x.fillText(CONFIG.APP_NAME, W / 2, logo ? 295 : 245);
  x.fillStyle = '#5d6b7c'; x.font = `400 34px ${body}`; x.fillText(t('certIntro'), W / 2, 480);
  x.fillStyle = '#0f2238'; x.font = `700 64px ${head}`; const nl = wrapText(x, w.name, W / 2, 570, W - 180, 74);
  let y = 570 + (nl - 1) * 74 + 80;
  x.fillStyle = '#5d6b7c'; x.font = `400 34px ${body}`; x.fillText(t('certBody'), W / 2, y);
  x.fillStyle = '#14202e'; x.font = `600 50px ${head}`; const ml = wrapText(x, pick(m.titleBM, m.titleEN), W / 2, y + 80, W - 200, 62);
  y = y + 80 + (ml - 1) * 62 + 90;
  x.strokeStyle = '#e1e6ed'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(110, y); x.lineTo(W - 110, y); x.stroke(); x.setLineDash([]);
  const cols = [[t('staffId'), w.staffId], [t('date'), fmtDate(R.date)], [t('score'), R.score + '%']];
  cols.forEach((cl, k) => {
    const cx = 110 + (W - 220) / 6 * (2 * k + 1);
    x.fillStyle = '#5d6b7c'; x.font = `400 30px ${body}`; x.fillText(cl[0], cx, y + 70);
    x.fillStyle = '#14202e'; x.font = `600 40px ${head}`; x.fillText(String(cl[1]), cx, y + 122);
  });
  x.fillStyle = '#5d6b7c'; x.font = `400 28px ${body}`; x.fillText(`${CONFIG.COMPANY} · ${w.section}`, W / 2, H - 140);
  // hazard stripe
  x.save(); x.beginPath(); x.rect(0, H - 60, W, 60); x.clip();
  x.fillStyle = '#0f2238'; x.fillRect(0, H - 60, W, 60); x.fillStyle = '#f2b230';
  for (let s = -60; s < W + 60; s += 60) { x.beginPath(); x.moveTo(s, H); x.lineTo(s + 30, H); x.lineTo(s + 90, H - 60); x.lineTo(s + 60, H - 60); x.closePath(); x.fill(); }
  x.restore();
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  const name = `Sijil_${m.id}_${w.staffId}.png`;
  try {
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: t('cert') }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ================= awards ================= */
function viewAwards() {
  setBar({ title: t('navAwards') }); setTabs('awards');
  const pts = pointsFrom(D.records), lv = levelOf(pts), bs = badges(D.records), w = getWorker();
  const toNext = lv.next != null ? lv.next - pts : 0;
  const pctLv = lv.next != null ? (pts - LEVELS[lv.i]) / (lv.next - LEVELS[lv.i]) : 1;
  render(`<section class="levelcard">
      <div class="lvl-badge">${lv.i + 1}</div>
      <div style="flex:1;min-width:0">
        <div class="hello">${t('myPoints')}</div>
        <div class="who">${pts} ${t('points')} · ${esc(lv.name)}</div>
        <div class="lvbar"><div style="width:${Math.round(pctLv * 100)}%"></div></div>
        <div class="meta">${lv.next != null ? t('nextLevel', { n: toNext, l: lv.nextName }) : t('maxLevel')}</div>
      </div>
    </section>
    <div class="section-head"><h2>${t('badgesTitle')}</h2><span class="count">${bs.filter(b => b.got).length}/${bs.length}</span></div>
    <div class="badges">${bs.map(b => `<div class="bdg ${b.got ? 'got' : ''}">
        <div class="bic">${icon(b.got ? b.ic : 'lock', 28)}</div><div class="bn">${esc(b.name)}</div><div class="bd">${esc(b.desc)}</div>
        ${!b.got && b.prog && b.prog[1] ? `<div class="bp">${b.prog[0]}/${b.prog[1]}</div>` : ''}</div>`).join('')}</div>
    <div class="section-head"><h2>${t('sectionBoard')}</h2></div>
    <div class="card" id="board"><div class="spinner sm"></div></div>`);
  const draw = () => {
    const b = D.board || [];
    $('#board').innerHTML = (b.length ? b.map((x, k) => {
      const me = String(x.section).toUpperCase() === String(w.section).toUpperCase();
      return `<div class="lb ${me ? 'me' : ''}"><div class="lbr ${k < 3 ? 'top' + (k + 1) : ''}">${k + 1}</div>
        <div style="flex:1;min-width:0"><div class="lbn">${esc(x.section)}${me ? ` <span class="chip good">${t('yourSection')}</span>` : ''}</div>
        <div class="bar"><div class="track"><div class="fill" style="width:${x.pct}%"></div></div><span>${x.pct}%</span></div></div></div>`;
    }).join('') : `<p class="muted">${t('noRows')}</p>`) + `<p class="muted small">${t('boardNote')}</p>`;
  };
  if (D.board) draw(); else loadBoard().then(draw);
}

/* ================= profile ================= */
function viewProfile() {
  setBar({ title: t('navProfile') }); setTabs('profile');
  const w = getWorker(), recs = D.records;
  render(`<section class="pcard">
      <div class="avatar xl">${esc(initials(w.name))}</div>
      <div><div class="who-name">${esc(w.name)}</div><div class="muted">${esc(w.staffId)} · ${esc(w.section)}</div></div>
    </section>
    <div class="card setting"><span>${t('language')}</span>${langSwitch()}</div>
    <div class="section-head"><h2>${t('recordsTitle')}</h2><span class="count">${recs.length}</span></div>
    <div class="card">${recs.length ? recs.map(x => {
      const ok = x.result === 'Pass';
      return `<button class="rec" ${ok && mod(x.moduleId) ? `data-cert="${esc(x.moduleId)}"` : ''}>
          <div class="sc ${ok ? 'good' : 'bad'}">${esc(x.score)}%</div>
          <div style="flex:1;min-width:0;text-align:left"><div class="rt">${esc(pick(x.titleBM, x.titleEN))}</div>
          <div class="rm">${fmtDate(x.date)} · ${t('attempt')} ${esc(x.attemptNo)}</div></div>
          <span class="chip ${ok ? 'good' : 'bad'}">${ok ? t('passed') : t('failedLast')}</span></button>`;
    }).join('') : `<p class="muted" style="margin:0">${t('recordsEmpty')}</p>`}</div>
    <div class="card menu">
      <button id="howTo">${icon('help', 20)} <span>${t('howToUse')}</span></button>
      <button id="refresh">${icon('refresh', 20)} <span>${t('refresh')}</span></button>
      <button id="switchUser" class="danger">${icon('out', 20)} <span>${t('switchUser')}</span></button>
    </div>
    <p class="muted center small">${esc(CONFIG.COMPANY)} · ${esc(CONFIG.APP_NAME)} · ${t('version')} ${CONFIG.VERSION}</p>`);
  bindLang();
  view.querySelectorAll('[data-cert]').forEach(b => b.onclick = () => go('#/cert/' + encodeURIComponent(b.dataset.cert)));
  $('#howTo').onclick = () => { store('seenIntro', null); go('#/welcome'); };
  $('#refresh').onclick = async () => { D.loaded = false; D.board = null; await route(); toast(t('updated')); };
  $('#switchUser').onclick = () => { store('worker', null); D.loaded = false; D.records = []; go('#/login'); };
}

/* ================= confetti ================= */
function confetti() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('#confetti'), x = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight; c.style.display = 'block';
  const colors = ['#2fbf6c', '#f2b230', '#ffffff', '#4aa3ff', '#ef5350'];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 14,
    vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[Math.floor(Math.random() * colors.length)] }));
  const t0 = performance.now();
  const step = now => {
    x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
    if (now - t0 < 2600) requestAnimationFrame(step); else { x.clearRect(0, 0, c.width, c.height); c.style.display = 'none'; }
  };
  requestAnimationFrame(step);
}

/* ================= start ================= */
(async function start() {
  const q = await flushQueue();
  if (q.sent) { D.loaded = false; toast(t('queueSent'), 'good'); }
  route();
})();
window.addEventListener('online', () => flushQueue().then(r => { if (r.sent) { D.loaded = false; toast(t('queueSent'), 'good'); } }));
