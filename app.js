/* OSH E-Learning - shared code for all pages */

const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxWoSbLkKvljy9TO_yDyM-1Wa8uXq4y-COcu2OwG1INc341J7mAG9HtPUz7cbOval2V/exec',
  LOGO: 'assets/logo.png'   // optional: upload your logo here; hidden if missing
};

/* ---------- Language ---------- */
const I18N = {
  bm: {
    appTitle: 'E-Learning Keselamatan',
    appSub: 'Belajar, jawab kuiz, keputusan direkod',
    yourId: 'Masukkan No. Pekerja',
    idPlaceholder: 'Contoh: 100234',
    check: 'Semak',
    checking: 'Menyemak...',
    isThisYou: 'Adakah ini anda?',
    yesMe: 'Ya, ini saya',
    notMe: 'Bukan',
    hello: 'Hai',
    change: 'Tukar pekerja',
    modules: 'Modul latihan',
    loading: 'Memuatkan...',
    questions: 'soalan',
    passMark: 'Lulus',
    passed: 'Lulus',
    notTaken: 'Belum diambil',
    failedLast: 'Belum lulus',
    dueSoonChip: 'Ulang sebelum',
    overdueChip: 'Perlu ulang semula',
    progress: '{d} daripada {n} modul selesai',
    remaining: 'Baki',
    allDone: 'Tahniah! Semua modul telah selesai.',
    start: 'Mula',
    noModules: 'Tiada modul untuk seksyen anda.',
    needId: 'Sila masukkan No. Pekerja dahulu.',
    back: 'Kembali',
    study: 'Bahan pembelajaran',
    page: 'Halaman',
    prev: 'Sebelum',
    next: 'Seterusnya',
    startQuiz: 'Mula kuiz',
    watchToEnd: 'Tonton video hingga habis untuk teruskan.',
    openPdf: 'Buka PDF',
    readPdf: 'Buka dan baca PDF untuk teruskan.',
    openLink: 'Buka bahan',
    noMaterial: 'Tiada bahan untuk modul ini. Anda boleh terus ke kuiz.',
    quiz: 'Kuiz',
    question: 'Soalan',
    submit: 'Hantar jawapan',
    sending: 'Menghantar...',
    score: 'Markah anda',
    resultPass: 'LULUS',
    resultFail: 'GAGAL',
    passMsg: 'Tahniah! Keputusan anda telah direkod.',
    failMsg: 'Markah lulus ialah {p}%. Sila ulang kaji bahan dan cuba lagi.',
    review: 'Semakan jawapan salah',
    yourAnswer: 'Jawapan anda',
    correctAnswer: 'Jawapan betul',
    retry: 'Ulang kaji dan cuba lagi',
    home: 'Ke senarai modul',
    cert: 'Sijil Tamat Latihan',
    certNote: 'Tangkap skrin ini sebagai bukti.',
    name: 'Nama',
    staffId: 'No. Pekerja',
    section: 'Seksyen',
    module: 'Modul',
    date: 'Tarikh',
    attempt: 'Cubaan',
    offlineSaved: 'Tiada talian. Jawapan disimpan dalam telefon dan akan dihantar secara automatik bila talian kembali.',
    queueSent: 'Jawapan tertangguh telah dihantar.',
    queueWaiting: 'jawapan menunggu untuk dihantar.',
    error: 'Ralat',
    tryAgain: 'Cuba lagi',
    // dashboard
    dashTitle: 'Dashboard Latihan',
    pin: 'Masukkan PIN seksyen',
    open: 'Buka',
    wrongPin: 'PIN salah',
    logout: 'Keluar',
    refresh: 'Muat semula',
    workers: 'Pekerja',
    completion: 'Tamat',
    overdue: 'Lewat',
    notStarted: 'Belum mula',
    bySection: 'Tamat ikut seksyen dan modul',
    list: 'Senarai pekerja',
    all: 'Semua',
    status: 'Status',
    lastPass: 'Lulus terakhir',
    due: 'Tarikh ulang',
    export: 'Muat turun CSV',
    updated: 'Dikemas kini',
    noRows: 'Tiada rekod.'
  },
  en: {
    appTitle: 'Safety E-Learning',
    appSub: 'Study, take the quiz, results recorded',
    yourId: 'Enter your Staff ID',
    idPlaceholder: 'Example: 100234',
    check: 'Check',
    checking: 'Checking...',
    isThisYou: 'Is this you?',
    yesMe: 'Yes, this is me',
    notMe: 'No',
    hello: 'Hi',
    change: 'Change worker',
    modules: 'Training modules',
    loading: 'Loading...',
    questions: 'questions',
    passMark: 'Pass',
    passed: 'Passed',
    notTaken: 'Not taken',
    failedLast: 'Not passed yet',
    dueSoonChip: 'Refresh before',
    overdueChip: 'Refresher overdue',
    progress: '{d} of {n} modules completed',
    remaining: 'Remaining',
    allDone: 'Well done! All modules completed.',
    start: 'Start',
    noModules: 'No modules for your section.',
    needId: 'Please enter your Staff ID first.',
    back: 'Back',
    study: 'Study material',
    page: 'Page',
    prev: 'Previous',
    next: 'Next',
    startQuiz: 'Start quiz',
    watchToEnd: 'Watch the video to the end to continue.',
    openPdf: 'Open PDF',
    readPdf: 'Open and read the PDF to continue.',
    openLink: 'Open material',
    noMaterial: 'No material for this module. You can go straight to the quiz.',
    quiz: 'Quiz',
    question: 'Question',
    submit: 'Submit answers',
    sending: 'Sending...',
    score: 'Your score',
    resultPass: 'PASS',
    resultFail: 'FAIL',
    passMsg: 'Well done! Your result has been recorded.',
    failMsg: 'The pass mark is {p}%. Please review the material and try again.',
    review: 'Review of wrong answers',
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    retry: 'Review and try again',
    home: 'Back to modules',
    cert: 'Training Completion',
    certNote: 'Take a screenshot as proof.',
    name: 'Name',
    staffId: 'Staff ID',
    section: 'Section',
    module: 'Module',
    date: 'Date',
    attempt: 'Attempt',
    offlineSaved: 'No connection. Your answers are saved on this phone and will be sent automatically when you are back online.',
    queueSent: 'Pending answers have been sent.',
    queueWaiting: 'answers waiting to be sent.',
    error: 'Error',
    tryAgain: 'Try again',
    dashTitle: 'Training Dashboard',
    pin: 'Enter section PIN',
    open: 'Open',
    wrongPin: 'Wrong PIN',
    logout: 'Log out',
    refresh: 'Refresh',
    workers: 'Workers',
    completion: 'Completed',
    overdue: 'Overdue',
    notStarted: 'Not started',
    bySection: 'Completion by section and module',
    list: 'Worker list',
    all: 'All',
    status: 'Status',
    lastPass: 'Last pass',
    due: 'Refresher due',
    export: 'Download CSV',
    updated: 'Updated',
    noRows: 'No records.'
  }
};

function store(key, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem(key));
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch (e) { return null; }
}
function lang() { return store('lang') || 'bm'; }
function t(key, vars) {
  let s = (I18N[lang()] || I18N.bm)[key] || I18N.bm[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function pick(bm, en) { return lang() === 'en' ? (en || bm) : (bm || en); }

/* ---------- Helpers ---------- */
function $(sel) { return document.querySelector(sel); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function fmtDate(d) {
  if (!d) return '-';
  const x = new Date(d);
  if (isNaN(x)) return '-';
  return String(x.getDate()).padStart(2, '0') + '/' + String(x.getMonth() + 1).padStart(2, '0') + '/' + x.getFullYear();
}
function uid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Header with logo, title and language switch */
function renderHeader(title, backHref) {
  const h = document.createElement('header');
  h.className = 'top';
  h.innerHTML =
    (backHref ? `<a class="back" href="${backHref}" aria-label="${t('back')}">&#8592;</a>` : '') +
    `<img class="logo" src="${CONFIG.LOGO}" alt="" onerror="this.remove()">` +
    `<div class="title">${esc(title)}</div>` +
    `<div class="lang"><button data-l="bm" class="${lang() === 'bm' ? 'on' : ''}">BM</button>` +
    `<button data-l="en" class="${lang() === 'en' ? 'on' : ''}">EN</button></div>`;
  h.querySelectorAll('.lang button').forEach(b => b.onclick = () => { store('lang', b.dataset.l); location.reload(); });
  document.body.prepend(h);
}

/* ---------- API ---------- */
class ApiError extends Error {}

async function apiGet(action, params) {
  const u = new URL(CONFIG.API_URL);
  u.searchParams.set('action', action);
  Object.keys(params || {}).forEach(k => u.searchParams.set(k, params[k]));
  const r = await fetch(u.toString());
  const j = await r.json();
  if (!j.ok) throw new ApiError(j.error || 'Error');
  return j;
}

async function apiPost(body) {
  // no Content-Type header = text/plain, which Apps Script accepts without a CORS preflight
  const r = await fetch(CONFIG.API_URL, { method: 'POST', body: JSON.stringify(body) });
  const j = await r.json();
  if (!j.ok) throw new ApiError(j.error || 'Error');
  return j;
}

/* ---------- Worker, local history, offline queue ---------- */
function getWorker() { return store('worker'); }

function saveHistory(moduleId, res) {
  const h = store('history') || {};
  const prev = h[moduleId];
  // keep a pass once earned; otherwise keep the latest result
  if (!(prev && prev.result === 'Pass' && res.result !== 'Pass')) {
    h[moduleId] = { result: res.result, score: res.score, date: res.date || new Date().toISOString() };
  }
  store('history', h);
}

function queueAttempt(body) {
  const q = store('queue') || [];
  q.push(body);
  store('queue', q);
}

async function flushQueue() {
  const q = store('queue') || [];
  if (!q.length) return { sent: 0, left: 0 };
  const left = [];
  let sent = 0;
  for (const item of q) {
    try {
      const res = await apiPost(item);
      saveHistory(item.moduleId, res);
      sent++;
    } catch (e) {
      if (!(e instanceof ApiError)) left.push(item); // network problem: keep for later
    }
  }
  store('queue', left);
  return { sent, left: left.length };
}
