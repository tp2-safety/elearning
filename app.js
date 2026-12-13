/* Safety E-Learning v3.1 - shared code (worker app and supervisor dashboard) */

const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxWoSbLkKvljy9TO_yDyM-1Wa8uXq4y-COcu2OwG1INc341J7mAG9HtPUz7cbOval2V/exec',
  APP_NAME: 'Safety E-Learning',
  SITE_NAME: 'TP2',
  COMPANY: 'Faber-Castell',
  LOGO: 'media/logo-white.png',      // for dark backgrounds (header, login, certificate band)
  LOGO_DARK: 'media/logo-green.png', // for white backgrounds (intro, certificate card)
  VERSION: '3.1'
};

/* ---------- Language ---------- */
const I18N = {
  bm: {
    appTitle: 'E-Learning Keselamatan',
    appSub: 'Belajar, jawab kuiz, keputusan direkod',
    tagline: 'Latihan keselamatan dalam genggaman anda',
    staffId: 'No. Pekerja',
    idPlaceholder: 'Contoh: 100234',
    login: 'Log masuk',
    loggingIn: 'Menyemak...',
    logout: 'Keluar',
    welcome: 'Selamat datang',
    modulesDone: 'modul selesai',
    allDone: 'Tahniah! Semua modul anda telah selesai.',
    keepGoing: 'Teruskan! {n} modul lagi.',
    toDo: 'Perlu diselesaikan',
    completed: 'Selesai',
    nothingToDo: 'Tiada modul tertunggak. Syabas!',
    noModules: 'Tiada modul untuk seksyen anda buat masa ini.',
    home: 'Utama',
    records: 'Rekod Saya',
    recordsTitle: 'Rekod latihan saya',
    recordsEmpty: 'Belum ada rekod. Mulakan modul pertama anda.',
    attempts: 'cubaan',
    passedCount: 'lulus',
    min: 'min',
    questions: 'soalan',
    passMark: 'Lulus',
    passed: 'Lulus',
    notTaken: 'Belum diambil',
    failedLast: 'Belum lulus',
    dueSoonChip: 'Ulang sebelum',
    overdueChip: 'Perlu ulang',
    newChip: 'Baru',
    catBasic: 'Asas Keselamatan',
    catSection: 'SWI Seksyen',
    start: 'Mula',
    continueBtn: 'Teruskan',
    redo: 'Ulang',
    back: 'Kembali',
    stepStudy: 'Belajar',
    stepQuiz: 'Kuiz',
    stepResult: 'Keputusan',
    page: 'Bahagian',
    prev: 'Sebelum',
    next: 'Seterusnya',
    startQuiz: 'Mula kuiz',
    watchToEnd: 'Tonton video hingga habis untuk teruskan.',
    watched: 'Video selesai ditonton.',
    noSkip: 'Video tidak boleh dilangkau ke hadapan.',
    openPdf: 'Buka PDF',
    readPdf: 'Buka dan baca dokumen untuk teruskan.',
    openLink: 'Buka bahan',
    noMaterial: 'Tiada bahan untuk modul ini. Anda boleh terus ke kuiz.',
    question: 'Soalan',
    of: 'daripada',
    submit: 'Hantar jawapan',
    sending: 'Menghantar...',
    score: 'Markah',
    correctOf: '{c} betul daripada {n}',
    resultPass: 'LULUS',
    resultFail: 'BELUM LULUS',
    passMsg: 'Tahniah! Keputusan anda telah direkod.',
    failMsg: 'Markah lulus ialah {p}%. Ulang kaji bahan dan cuba lagi.',
    review: 'Semakan jawapan salah',
    yourAnswer: 'Jawapan anda',
    correctAnswer: 'Jawapan betul',
    retry: 'Ulang kaji dan cuba lagi',
    toHome: 'Ke halaman utama',
    cert: 'Sijil Tamat Latihan',
    certIntro: 'Dengan ini disahkan bahawa',
    certBody: 'telah berjaya menamatkan modul',
    certNote: 'Tangkap skrin ini sebagai bukti.',
    name: 'Nama',
    section: 'Seksyen',
    module: 'Modul',
    date: 'Tarikh',
    attempt: 'Cubaan',
    offlineSaved: 'Tiada talian. Jawapan disimpan dalam telefon dan akan dihantar secara automatik bila talian kembali.',
    queueSent: 'Jawapan tertangguh telah dihantar.',
    queueWaiting: 'jawapan menunggu untuk dihantar.',
    error: 'Ralat',
    tryAgain: 'Cuba lagi',
    ID_NOT_FOUND: 'No. Pekerja tidak berdaftar atau tidak aktif.',
    MODULE_NOT_FOUND: 'Modul tidak dijumpai atau belum dibuka.',
    greetMorning: 'Selamat pagi',
    greetNoon: 'Selamat tengah hari',
    greetAfternoon: 'Selamat petang',
    greetEvening: 'Selamat malam',
    ob1T: 'Tonton dan belajar',
    ob1D: 'Video pendek dan perkara penting tentang keselamatan di tempat kerja anda.',
    ob2T: 'Jawab kuiz',
    ob2D: 'Lihat jawapan betul serta-merta selepas setiap soalan.',
    ob3T: 'Kumpul lencana',
    ob3D: 'Lulus modul untuk dapat sijil, mata dan lencana. Bantu seksyen anda ke tempat pertama!',
    skip: 'Langkau',
    getStarted: 'Mula sekarang',
    check: 'Semak',
    isThisYou: 'Adakah ini anda?',
    yesMe: 'Ya, ini saya',
    notMe: 'Bukan saya',
    navModules: 'Modul',
    navAwards: 'Pencapaian',
    navProfile: 'Profil',
    nextForYou: 'Seterusnya untuk anda',
    allDoneTitle: 'Semua modul selesai!',
    allDoneSub: 'Anda telah lengkapkan semua latihan. Modul baharu akan muncul setiap bulan.',
    tipTitle: 'Tip keselamatan hari ini',
    anotherTip: 'Tip lain',
    sectionRank: 'Kedudukan seksyen anda',
    rankOf: 'No. {r} daripada {n} seksyen',
    seeAll: 'Lihat semua',
    points: 'mata',
    level: 'Tahap',
    filterAll: 'Semua',
    filterTodo: 'Perlu buat',
    filterDone: 'Selesai',
    whatYouLearn: 'Apa yang anda akan belajar',
    morePoints: '+{n} lagi',
    startLearning: 'Mula belajar',
    learnAgain: 'Belajar semula',
    viewCert: 'Lihat sijil',
    lastResult: 'Keputusan terakhir',
    keyPointsTitle: 'Perkara penting',
    keyPointsHint: 'Tekan setiap kad bila anda faham.',
    understood: 'Faham',
    stepKey: 'Ingat',
    correctFb: 'Betul!',
    wrongFb: 'Kurang tepat',
    theAnswerIs: 'Jawapan betul: {x}',
    seeResult: 'Lihat keputusan',
    checking: 'Menyemak...',
    noConnection: 'Tiada talian. Sila cuba lagi.',
    SESSION_EXPIRED: 'Sesi kuiz tamat. Sila mula semula.',
    leaveQuiz: 'Keluar dari kuiz? Jawapan anda tidak akan direkod.',
    pointsEarned: '+{n} mata',
    newBadge: 'Lencana baharu!',
    great: 'Hebat!',
    saveCert: 'Simpan sijil',
    myPoints: 'Mata saya',
    nextLevel: '{n} mata lagi ke tahap {l}',
    maxLevel: 'Tahap tertinggi dicapai!',
    badgesTitle: 'Lencana',
    sectionBoard: 'Kedudukan seksyen',
    yourSection: 'Seksyen anda',
    boardNote: 'Peratus modul selesai bagi setiap seksyen.',
    howToUse: 'Cara guna',
    language: 'Bahasa',
    switchUser: 'Tukar pengguna',
    version: 'Versi',
    lv: ['Perantis', 'Peka', 'Pelindung', 'Wira', 'Juara'],
    b_first: ['Langkah Pertama', 'Lulus modul pertama'],
    b_perfect: ['Skor Sempurna', 'Dapat 100% dalam satu modul'],
    b_oneshot: ['Sekali Cuba', 'Lulus modul pada cubaan pertama'],
    b_three: ['Rajin Belajar', 'Lulus 3 modul'],
    b_basic: ['Asas Lengkap', 'Selesai semua modul Asas Keselamatan'],
    b_clear: ['Tiada Tertunggak', 'Semua modul anda selesai'],
    // dashboard
    dashTitle: 'Dashboard Latihan',
    pinSection: 'Masukkan PIN seksyen',
    open: 'Buka',
    wrongPin: 'PIN salah',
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
    tagline: 'Safety training in your hands',
    staffId: 'Staff ID',
    idPlaceholder: 'Example: 100234',
    login: 'Log in',
    loggingIn: 'Checking...',
    logout: 'Log out',
    welcome: 'Welcome',
    modulesDone: 'modules done',
    allDone: 'Well done! All your modules are complete.',
    keepGoing: 'Keep going! {n} more to go.',
    toDo: 'To do',
    completed: 'Completed',
    nothingToDo: 'Nothing outstanding. Great job!',
    noModules: 'No modules for your section yet.',
    home: 'Home',
    records: 'My Records',
    recordsTitle: 'My training records',
    recordsEmpty: 'No records yet. Start your first module.',
    attempts: 'attempts',
    passedCount: 'passed',
    min: 'min',
    questions: 'questions',
    passMark: 'Pass',
    passed: 'Passed',
    notTaken: 'Not taken',
    failedLast: 'Not passed yet',
    dueSoonChip: 'Refresh before',
    overdueChip: 'Refresher due',
    newChip: 'New',
    catBasic: 'Basic Safety',
    catSection: 'Section SWI',
    start: 'Start',
    continueBtn: 'Continue',
    redo: 'Redo',
    back: 'Back',
    stepStudy: 'Study',
    stepQuiz: 'Quiz',
    stepResult: 'Result',
    page: 'Part',
    prev: 'Previous',
    next: 'Next',
    startQuiz: 'Start quiz',
    watchToEnd: 'Watch the video to the end to continue.',
    watched: 'Video completed.',
    noSkip: 'You cannot skip ahead in this video.',
    openPdf: 'Open PDF',
    readPdf: 'Open and read the document to continue.',
    openLink: 'Open material',
    noMaterial: 'No material for this module. You can go straight to the quiz.',
    question: 'Question',
    of: 'of',
    submit: 'Submit answers',
    sending: 'Sending...',
    score: 'Score',
    correctOf: '{c} correct out of {n}',
    resultPass: 'PASSED',
    resultFail: 'NOT PASSED',
    passMsg: 'Well done! Your result has been recorded.',
    failMsg: 'The pass mark is {p}%. Review the material and try again.',
    review: 'Review of wrong answers',
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    retry: 'Review and try again',
    toHome: 'Back to home',
    cert: 'Certificate of Completion',
    certIntro: 'This is to certify that',
    certBody: 'has successfully completed the module',
    certNote: 'Take a screenshot as proof.',
    name: 'Name',
    section: 'Section',
    module: 'Module',
    date: 'Date',
    attempt: 'Attempt',
    offlineSaved: 'No connection. Your answers are saved on this phone and will be sent automatically when you are back online.',
    queueSent: 'Pending answers have been sent.',
    queueWaiting: 'answers waiting to be sent.',
    error: 'Error',
    tryAgain: 'Try again',
    ID_NOT_FOUND: 'Staff ID not registered or not active.',
    MODULE_NOT_FOUND: 'Module not found or not released yet.',
    greetMorning: 'Good morning',
    greetNoon: 'Good afternoon',
    greetAfternoon: 'Good afternoon',
    greetEvening: 'Good evening',
    ob1T: 'Watch and learn',
    ob1D: 'Short videos and key points about safety at your workplace.',
    ob2T: 'Take the quiz',
    ob2D: 'See the right answer straight after every question.',
    ob3T: 'Collect badges',
    ob3D: 'Pass modules to earn certificates, points and badges. Help your section reach number one!',
    skip: 'Skip',
    getStarted: 'Get started',
    check: 'Check',
    isThisYou: 'Is this you?',
    yesMe: 'Yes, this is me',
    notMe: 'Not me',
    navModules: 'Modules',
    navAwards: 'Awards',
    navProfile: 'Profile',
    nextForYou: 'Next for you',
    allDoneTitle: 'All modules done!',
    allDoneSub: 'You have completed all your training. New modules appear every month.',
    tipTitle: 'Safety tip of the day',
    anotherTip: 'Another tip',
    sectionRank: 'Your section ranking',
    rankOf: 'No. {r} of {n} sections',
    seeAll: 'See all',
    points: 'points',
    level: 'Level',
    filterAll: 'All',
    filterTodo: 'To do',
    filterDone: 'Done',
    whatYouLearn: 'What you will learn',
    morePoints: '+{n} more',
    startLearning: 'Start learning',
    learnAgain: 'Learn again',
    viewCert: 'View certificate',
    lastResult: 'Last result',
    keyPointsTitle: 'Key points',
    keyPointsHint: 'Tap each card once you understand it.',
    understood: 'Got it',
    stepKey: 'Remember',
    correctFb: 'Correct!',
    wrongFb: 'Not quite',
    theAnswerIs: 'Correct answer: {x}',
    seeResult: 'See result',
    checking: 'Checking...',
    noConnection: 'No connection. Please try again.',
    SESSION_EXPIRED: 'Quiz session ended. Please start again.',
    leaveQuiz: 'Leave the quiz? Your answers will not be recorded.',
    pointsEarned: '+{n} points',
    newBadge: 'New badge!',
    great: 'Great!',
    saveCert: 'Save certificate',
    myPoints: 'My points',
    nextLevel: '{n} more points to {l}',
    maxLevel: 'Top level reached!',
    badgesTitle: 'Badges',
    sectionBoard: 'Section ranking',
    yourSection: 'Your section',
    boardNote: 'Percentage of modules completed in each section.',
    howToUse: 'How to use',
    language: 'Language',
    switchUser: 'Switch user',
    version: 'Version',
    lv: ['Apprentice', 'Aware', 'Protector', 'Hero', 'Champion'],
    b_first: ['First Step', 'Pass your first module'],
    b_perfect: ['Perfect Score', 'Score 100% in a module'],
    b_oneshot: ['First Try', 'Pass a module on the first attempt'],
    b_three: ['Keen Learner', 'Pass 3 modules'],
    b_basic: ['Basics Complete', 'Finish all Basic Safety modules'],
    b_clear: ['All Clear', 'All your modules are done'],
    dashTitle: 'Training Dashboard',
    pinSection: 'Enter section PIN',
    open: 'Open',
    wrongPin: 'Wrong PIN',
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
  let s = (I18N[lang()] || I18N.bm)[key];
  if (s === undefined) s = I18N.bm[key];
  if (s === undefined) s = key;
  if (vars && typeof s === 'string') Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function pick(bm, en) { return lang() === 'en' ? (en || bm) : (bm || en); }

/* ---------- Daily safety tips (edit freely: [BM, EN]) ---------- */
const TIPS = [
  ['Pegang susur tangan setiap kali menggunakan tangga.', 'Always hold the handrail on the stairs.'],
  ['Laporkan tindakan dan keadaan tidak selamat (UAUC) dengan segera.', 'Report unsafe acts and conditions (UAUC) right away.'],
  ['Pakai PPE yang betul untuk tugas anda, setiap masa.', 'Wear the right PPE for your task, every time.'],
  ['Jangan halang laluan kecemasan dan pintu keluar.', 'Never block emergency routes and exits.'],
  ['Kenali titik berkumpul anda sebelum kecemasan berlaku.', 'Know your assembly point before an emergency happens.'],
  ['Baca label dan SDS sebelum menggunakan bahan kimia.', 'Read the label and SDS before using a chemical.'],
  ['Angkat dengan kaki, bukan belakang. Minta bantuan untuk beban berat.', 'Lift with your legs, not your back. Ask for help with heavy loads.'],
  ['Jangan tanggalkan atau pintas pengadang mesin.', 'Never remove or bypass machine guards.'],
  ['Pastikan kawasan kerja bersih dan tersusun.', 'Keep your work area clean and tidy.'],
  ['Simpan telefon semasa berjalan di kawasan pengeluaran.', 'Put your phone away when walking on the production floor.'],
  ['Berhenti dan tanya jika anda tidak pasti cara yang selamat.', 'Stop and ask if you are unsure of the safe way.'],
  ['Ikut laluan pejalan kaki dan beri laluan kepada forklift.', 'Use pedestrian walkways and give way to forklifts.']
];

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
function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}
function uid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function initials(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase(); }

/* ---------- Material helpers ---------- */
function ytId(url) {
  const m = String(url).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
function driveId(url) {
  const m = String(url).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]{20,})/);
  return m ? m[1] : null;
}
function isVideoFile(url) { return /\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(url); }
function imageSrc(url) {
  const d = driveId(url);
  return d ? `https://drive.google.com/thumbnail?id=${d}&sz=w1600` : url;
}
/* Card picture: Thumbnail column, else the YouTube cover, else none */
function moduleThumb(m) {
  if (m.thumbnail) return imageSrc(m.thumbnail);
  for (const l of (m.links || [])) {
    const y = ytId(l);
    if (y) return `https://img.youtube.com/vi/${y}/hqdefault.jpg`;
    if (/\.(jpe?g|png|webp)(\?|$)/i.test(l)) return imageSrc(l);
  }
  return '';
}
function isNew(m) {
  if (!m.releaseDate) return false;
  const d = new Date(m.releaseDate);
  return !isNaN(d) && (Date.now() - d.getTime()) < 14 * 864e5;
}

/* ---------- Header ---------- */
function renderHeader(title, backHref, opts) {
  opts = opts || {};
  const old = document.querySelector('header.top');
  if (old) old.remove();
  const h = document.createElement('header');
  h.className = 'top';
  h.innerHTML =
    (backHref ? `<a class="back" href="${backHref}" aria-label="${t('back')}">&#8592;</a>` : '') +
    `<img class="logo" src="${CONFIG.LOGO}" alt="${esc(CONFIG.COMPANY)}" onerror="this.remove()">` +
    `<div class="title">${esc(title)}</div>` +
    `<div class="lang"><button data-l="bm" class="${lang() === 'bm' ? 'on' : ''}">BM</button>` +
    `<button data-l="en" class="${lang() === 'en' ? 'on' : ''}">EN</button></div>` +
    (opts.logout ? `<button class="icon-btn" id="logoutBtn" aria-label="${t('logout')}" title="${t('logout')}">${logoutIcon()}</button>` : '');
  h.querySelectorAll('.lang button').forEach(b => b.onclick = () => { store('lang', b.dataset.l); location.reload(); });
  document.body.prepend(h);
  if (opts.logout) h.querySelector('#logoutBtn').onclick = opts.logout;
}
function shieldIcon(s) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"/><path d="M8.5 12l2.4 2.4L15.5 10"/></svg>`;
}
function logoutIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h11"/></svg>`;
}
/* SVG progress ring */
function ring(pct, size, stroke, color, label, sub) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)} ${esc(sub || '')}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${size / 2} ${size / 2})" class="ring-arc"/>
    <text x="50%" y="${sub ? '46%' : '50%'}" text-anchor="middle" dominant-baseline="central" class="ring-label">${esc(label)}</text>
    ${sub ? `<text x="50%" y="66%" text-anchor="middle" dominant-baseline="central" class="ring-sub">${esc(sub)}</text>` : ''}
  </svg>`;
}

/* ---------- API ---------- */
class ApiError extends Error {
  constructor(code) { super(I18N.bm[code] ? t(code) : code); this.code = code; }
}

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

/* ---------- Session (worker), offline queue ---------- */
function getWorker() { return store('worker'); }
function authBody(extra) {
  const w = getWorker() || {};
  return Object.assign({ staffId: w.staffId }, extra || {});
}
function isAuthError(e) { return e && e.code === 'ID_NOT_FOUND'; }
function signOut() { store('worker', null); location.href = 'index.html'; }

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
    try { await apiPost(item); sent++; }
    catch (e) { if (!(e instanceof ApiError)) left.push(item); } // network problem: keep for later
  }
  store('queue', left);
  return { sent, left: left.length };
}
