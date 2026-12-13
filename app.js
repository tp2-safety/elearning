@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

:root {
  --navy: #0f2238;
  --navy-2: #173352;
  --green: #1d8a4c;
  --green-2: #23a45b;
  --green-bg: #e5f4eb;
  --amber: #f2b230;
  --amber-bg: #fdf3dc;
  --red: #d2413f;
  --red-bg: #fbe8e7;
  --ink: #14202e;
  --muted: #5d6b7c;
  --line: #e1e6ed;
  --bg: #f2f5f8;
  --card: #ffffff;
  --radius: 14px;
  --good: var(--green);
  --warn: var(--amber);
  --bad: var(--red);
  --shadow: 0 1px 2px rgba(15, 34, 56, .06), 0 4px 14px rgba(15, 34, 56, .06);
  --head: 'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
  --body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: var(--body); background: var(--bg); color: var(--ink);
  font-size: 16px; line-height: 1.5; -webkit-text-size-adjust: 100%;
}
h1, h2, h3 { font-family: var(--head); line-height: 1.25; margin: 0; }
h1 { font-size: 22px; font-weight: 700; }
h2 { font-size: 17px; font-weight: 600; }
main { max-width: 720px; margin: 0 auto; padding: 16px 14px 96px; }
main.wide { max-width: 1100px; padding-bottom: 48px; }
.hidden { display: none !important; }
.muted { color: var(--muted); font-size: 14px; }
.center { text-align: center; }

/* ---------- header ---------- */
header.top {
  position: sticky; top: 0; z-index: 20;
  display: flex; align-items: center; gap: 10px;
  background: var(--navy); color: #fff; padding: 10px 14px; min-height: 56px;
}
header.top .title { flex: 1; font-family: var(--head); font-weight: 600; font-size: 17px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
header.top .brand-mark { width: 32px; height: 32px; border-radius: 9px; background: var(--green); display: flex; align-items: center; justify-content: center; flex: none; }
header.top .logo { height: 28px; width: auto; display: block; flex: none; }
header.top .back { color: #fff; text-decoration: none; font-size: 22px; width: 32px; text-align: center; }
header.top .lang { display: flex; border: 1px solid rgba(255,255,255,.35); border-radius: 8px; overflow: hidden; }
header.top .lang button { background: transparent; color: #fff; border: 0; padding: 6px 10px; font-size: 13px; cursor: pointer; font-weight: 600; }
header.top .lang button.on { background: #fff; color: var(--navy); }
.icon-btn { background: transparent; border: 0; color: #fff; padding: 6px; cursor: pointer; display: flex; border-radius: 8px; }
.icon-btn:hover { background: rgba(255,255,255,.1); }

/* ---------- cards, buttons, forms ---------- */
.card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 16px; margin-bottom: 14px; box-shadow: var(--shadow); }
label { display: block; font-weight: 600; font-size: 14px; margin-bottom: 6px; }
input[type=text], input[type=password], input[type=tel], select {
  width: 100%; font-size: 18px; padding: 13px 14px; border: 1.5px solid var(--line); border-radius: 12px; background: #fff; font-family: var(--body); color: var(--ink);
}
input:focus, select:focus { outline: none; border-color: var(--green); box-shadow: 0 0 0 3px rgba(29,138,76,.15); }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 50px; padding: 12px 20px; border-radius: 12px; border: 0;
  background: var(--green); color: #fff; font-size: 16px; font-weight: 600; cursor: pointer; text-decoration: none;
  font-family: var(--head); transition: transform .08s, background .15s;
}
.btn:active { transform: scale(.98); }
.btn:hover { background: var(--green-2); }
.btn.block { width: 100%; }
.btn.light { background: #e8eef5; color: var(--navy); }
.btn.light:hover { background: #dce5ef; }
.btn.good { background: var(--green); }
.btn.navy { background: var(--navy); }
.btn:disabled { background: #c6ced8; color: #fff; cursor: not-allowed; transform: none; }
.row { display: flex; gap: 10px; }
.row > * { flex: 1; }
.link { background: none; border: 0; color: var(--green); font-size: 14px; padding: 0; cursor: pointer; text-decoration: underline; font-weight: 600; }

.msg { border-radius: 12px; padding: 11px 13px; margin: 10px 0; font-size: 14px; }
.msg.err { background: var(--red-bg); color: var(--red); }
.msg.ok { background: var(--green-bg); color: var(--green); }
.msg.warn { background: var(--amber-bg); color: #8a5a00; }

.chip { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; padding: 3px 9px; border-radius: 999px; white-space: nowrap; }
.chip.good { background: var(--green-bg); color: var(--green); }
.chip.bad { background: var(--red-bg); color: var(--red); }
.chip.warn { background: var(--amber-bg); color: #8a5a00; }
.chip.none { background: #eceff3; color: var(--muted); }
.chip.new { background: var(--amber); color: var(--navy); }

.spinner { width: 30px; height: 30px; border: 3px solid #d5dbe4; border-top-color: var(--green); border-radius: 50%; animation: spin .8s linear infinite; margin: 28px auto; }
@keyframes spin { to { transform: rotate(360deg); } }
.skeleton { background: linear-gradient(90deg, #e8ecf1 0, #f3f5f8 50%, #e8ecf1 100%); background-size: 200% 100%; animation: shimmer 1.2s infinite; border-radius: var(--radius); }
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton, .spinner { animation: none; } }

/* ---------- login ---------- */
.login-hero { background: var(--navy); color: #fff; border-radius: 20px; padding: 28px 22px 24px; margin-bottom: 16px; position: relative; overflow: hidden; }
.login-hero .badge { width: 56px; height: 56px; border-radius: 16px; background: var(--green); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.login-hero h1 { font-size: 26px; }
.login-hero p { margin: 6px 0 0; color: rgba(255,255,255,.75); }
.login-hero .stripe { position: absolute; left: 0; right: 0; bottom: 0; height: 6px; background: repeating-linear-gradient(45deg, var(--amber) 0 12px, var(--navy) 12px 24px); }
.field { margin-bottom: 14px; }
.hint { font-size: 13px; color: var(--muted); margin-top: 6px; }
.pin-input { letter-spacing: .5em; font-family: var(--head); }

/* ---------- home ---------- */
.hero { background: var(--navy); color: #fff; border-radius: 20px; padding: 20px; display: flex; align-items: center; gap: 18px; margin-bottom: 18px; }
.hero .hello { font-size: 14px; color: rgba(255,255,255,.7); }
.hero .who { font-family: var(--head); font-size: 20px; font-weight: 600; line-height: 1.2; }
.hero .meta { font-size: 13px; color: rgba(255,255,255,.65); margin-top: 2px; }
.hero .nudge { margin-top: 10px; font-size: 14px; color: var(--amber); font-weight: 600; }
.hero .info { flex: 1; min-width: 0; }
.ring-label { font-family: var(--head); font-size: 20px; font-weight: 700; fill: #fff; }
.ring-sub { font-size: 10px; fill: rgba(255,255,255,.7); }
.ring-arc { transition: stroke-dashoffset .8s ease; }

.section-head { display: flex; align-items: center; justify-content: space-between; margin: 20px 2px 10px; }
.section-head h2 { font-size: 16px; }
.count { background: #e3e8ef; color: var(--muted); font-size: 12px; font-weight: 700; border-radius: 999px; padding: 2px 9px; }

.mcard {
  display: flex; gap: 12px; align-items: stretch; text-decoration: none; color: inherit;
  background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 10px; margin-bottom: 10px;
  box-shadow: var(--shadow); transition: transform .1s, box-shadow .15s;
}
.mcard:active { transform: scale(.99); }
.mcard:hover { box-shadow: 0 2px 4px rgba(15,34,56,.08), 0 10px 24px rgba(15,34,56,.08); }
.thumb { width: 118px; flex: none; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: var(--navy-2); position: relative; }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.thumb .ph { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #fff; font-family: var(--head); font-weight: 700; font-size: 18px; letter-spacing: .04em; }
.thumb .play { position: absolute; right: 6px; bottom: 6px; width: 26px; height: 26px; border-radius: 50%; background: rgba(15,34,56,.75); display: flex; align-items: center; justify-content: center; }
.thumb .done-badge { position: absolute; inset: 0; background: rgba(29,138,76,.55); display: flex; align-items: center; justify-content: center; }
.mbody { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 4px; }
.mcat { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--green); }
.mtitle { font-family: var(--head); font-weight: 600; font-size: 15px; line-height: 1.3; }
.mmeta { font-size: 12.5px; color: var(--muted); }
.mchips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.empty { text-align: center; padding: 22px 12px; color: var(--muted); background: var(--card); border: 1px dashed var(--line); border-radius: var(--radius); }

/* bottom nav */
nav.tabs {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 20; background: #fff; border-top: 1px solid var(--line);
  display: flex; justify-content: center; padding-bottom: env(safe-area-inset-bottom);
}
nav.tabs button { flex: 1; max-width: 240px; background: none; border: 0; padding: 9px 0 10px; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; font-weight: 600; color: var(--muted); cursor: pointer; font-family: var(--body); }
nav.tabs button.on { color: var(--green); }

/* records */
.rec { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); }
.rec:last-child { border-bottom: 0; }
.rec .sc { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: var(--head); font-weight: 700; font-size: 14px; flex: none; }
.rec .sc.good { background: var(--green-bg); color: var(--green); }
.rec .sc.bad { background: var(--red-bg); color: var(--red); }
.rec .rt { font-weight: 600; font-size: 15px; }
.rec .rm { font-size: 13px; color: var(--muted); }
.mini-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; }
.mini-stats div { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 12px; text-align: center; }
.mini-stats b { display: block; font-family: var(--head); font-size: 22px; }
.mini-stats span { font-size: 12px; color: var(--muted); }

/* ---------- module page ---------- */
.steps { display: flex; gap: 6px; margin: 2px 0 14px; }
.steps .s { flex: 1; text-align: center; font-size: 12px; font-weight: 600; color: var(--muted); }
.steps .s .bar { height: 5px; border-radius: 99px; background: #dfe4ea; margin-bottom: 6px; }
.steps .s.on { color: var(--navy); }
.steps .s.on .bar { background: var(--green); }
.steps .s.done .bar { background: var(--green); opacity: .45; }
.mod-title { margin-bottom: 4px; }
.sub { color: var(--muted); margin: 0 0 14px; font-size: 14px; }

.viewer { background: #000; border-radius: var(--radius); overflow: hidden; display: flex; align-items: center; justify-content: center; min-height: 200px; box-shadow: var(--shadow); }
.viewer img { width: 100%; height: auto; display: block; background: #fff; }
.viewer video { width: 100%; display: block; background: #000; max-height: 70vh; }
.viewer .video { position: relative; width: 100%; padding-top: 56.25%; }
.viewer .video > div, .viewer .video iframe { position: absolute; inset: 0; width: 100%; height: 100%; }
.viewer.doc { background: #fff; border: 1px solid var(--line); flex-direction: column; gap: 12px; padding: 28px 16px; }
.watchbar { display: flex; align-items: center; gap: 10px; margin-top: 10px; font-size: 13px; color: var(--muted); }
.watchbar .track { flex: 1; height: 6px; background: #dfe4ea; border-radius: 99px; overflow: hidden; }
.watchbar .fill { height: 100%; width: 0; background: var(--green); transition: width .3s; }
.nav { display: flex; gap: 10px; margin-top: 14px; }
.nav .btn { flex: 1; }

.qcard { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 18px 16px; box-shadow: var(--shadow); }
.qnum { font-size: 13px; font-weight: 700; color: var(--green); text-transform: uppercase; letter-spacing: .05em; }
.qtext { font-family: var(--head); font-size: 18px; font-weight: 600; margin: 6px 0 16px; line-height: 1.4; }
.qimg { width: 100%; border-radius: 10px; margin-bottom: 12px; border: 1px solid var(--line); }
.dots { display: flex; gap: 6px; justify-content: center; margin: 14px 0 0; }
.dots i { width: 8px; height: 8px; border-radius: 50%; background: #d5dbe4; display: block; }
.dots i.on { background: var(--green); width: 22px; border-radius: 99px; }
.dots i.ans { background: #9ccdb1; }
.opt {
  display: flex; align-items: center; gap: 12px; width: 100%; text-align: left;
  background: #fff; border: 2px solid var(--line); border-radius: 12px; padding: 14px; margin-bottom: 10px;
  font-size: 16px; color: var(--ink); cursor: pointer; font-family: var(--body); transition: border-color .12s, background .12s;
}
.opt .k {
  flex: none; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--line);
  display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; color: var(--muted); font-family: var(--head);
}
.opt.sel { border-color: var(--green); background: #f0f9f4; }
.opt.sel .k { background: var(--green); border-color: var(--green); color: #fff; }

.result { background: var(--navy); color: #fff; border-radius: 20px; padding: 24px 18px; text-align: center; margin-bottom: 16px; }
.result .verdict { display: inline-block; font-family: var(--head); font-weight: 700; letter-spacing: .1em; padding: 5px 16px; border-radius: 999px; margin-top: 10px; }
.result .verdict.good { background: var(--green); }
.result .verdict.bad { background: var(--red); }
.result p { color: rgba(255,255,255,.8); margin: 10px 0 0; }
.wrong { border-top: 1px solid var(--line); padding: 12px 0; }
.wrong:first-of-type { border-top: 0; }
.wrong .q { font-weight: 600; margin-bottom: 6px; }
.wrong .a { font-size: 14px; }
.wrong .a.x { color: var(--red); }
.wrong .a.v { color: var(--green); }
.wrong .why { font-size: 14px; color: var(--muted); margin-top: 4px; }

.cert { background: #fff; border-radius: 16px; padding: 6px; box-shadow: var(--shadow); margin-bottom: 16px; }
.cert .inner { border: 2px solid var(--navy); border-radius: 12px; padding: 22px 16px; text-align: center; position: relative; }
.cert .seal { width: 54px; height: 54px; border-radius: 50%; background: var(--green); color: #fff; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; }
.cert .ct { font-family: var(--head); font-size: 13px; font-weight: 700; letter-spacing: .14em; color: var(--green); text-transform: uppercase; }
.cert .ci { font-size: 13px; color: var(--muted); margin-top: 12px; }
.cert .cn { font-family: var(--head); font-size: 22px; font-weight: 700; color: var(--navy); margin: 2px 0; }
.cert .cm { font-family: var(--head); font-size: 17px; font-weight: 600; margin: 2px 0 12px; }
.cert .cgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; border-top: 1px dashed var(--line); padding-top: 12px; font-size: 13px; }
.cert .cgrid b { display: block; font-size: 14px; color: var(--ink); }
.cert .cgrid span { color: var(--muted); }
.cert .stripe { height: 6px; border-radius: 0 0 10px 10px; background: repeating-linear-gradient(45deg, var(--amber) 0 12px, var(--navy) 12px 24px); margin: 6px -6px -6px; }

/* ---------- dashboard (shared) ---------- */
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
.stat { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px; box-shadow: var(--shadow); }
.stat .v { font-family: var(--head); font-size: 26px; font-weight: 700; }
.stat .l { font-size: 13px; color: var(--muted); }
@media (max-width: 560px) { .stats { grid-template-columns: repeat(2, 1fr); } }
.tbl-wrap { overflow-x: auto; }
table.tbl { width: 100%; border-collapse: collapse; font-size: 14px; }
table.tbl th, table.tbl td { padding: 9px 10px; border-bottom: 1px solid var(--line); text-align: left; white-space: nowrap; }
table.tbl th { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: .03em; background: #f7f9fb; }
.bar { display: flex; align-items: center; gap: 8px; min-width: 120px; }
.bar .track { flex: 1; height: 8px; background: #e3e7ed; border-radius: 99px; overflow: hidden; }
.bar .fill { height: 100%; background: var(--green); }
.filters { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
.filters select { font-size: 14px; padding: 9px; }
@media (max-width: 560px) { .filters { grid-template-columns: 1fr; } }

/* =====================================================================
   v3 worker app
   ===================================================================== */
main { padding-bottom: 28px; }
body.has-tabs main { padding-bottom: 96px; }
#view.enter { animation: viewIn .28s ease-out; }
@keyframes viewIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { #view.enter { animation: none; } }
.small { font-size: 12px; }
button { font-family: inherit; }

header.top.clear { position: absolute; left: 0; right: 0; background: transparent; }
header.top.clear .icon-btn { background: rgba(15,34,56,.55); }
.avatar-btn { width: 36px; height: 36px; border-radius: 50%; border: 2px solid rgba(255,255,255,.5); background: var(--green); color: #fff;
  font-family: var(--head); font-weight: 700; font-size: 13px; cursor: pointer; flex: none; }
.avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--green); color: #fff; display: flex; align-items: center; justify-content: center;
  font-family: var(--head); font-weight: 700; flex: none; }
.avatar.lg { width: 56px; height: 56px; font-size: 20px; }
.avatar.xl { width: 72px; height: 72px; font-size: 26px; }
.who-row { display: flex; align-items: center; gap: 14px; }
.who-name { font-family: var(--head); font-weight: 700; font-size: 19px; }

/* bottom tabs: 4 items */
nav.tabs { box-shadow: 0 -4px 16px rgba(15,34,56,.06); }
nav.tabs button { position: relative; }
nav.tabs button.on::before { content: ''; position: absolute; top: 0; left: 30%; right: 30%; height: 3px; border-radius: 0 0 3px 3px; background: var(--green); }

/* empty and error states */
.empty-state { text-align: center; padding: 48px 16px; color: var(--muted); }
.empty-state h2 { color: var(--ink); margin: 12px 0 6px; }
.empty-state p { margin: 0 0 18px; }
.spinner.sm { width: 22px; height: 22px; margin: 8px auto; border-width: 2.5px; }

/* onboarding */
.welcome { min-height: calc(100vh - 120px); display: flex; flex-direction: column; justify-content: center; text-align: center; padding: 10px 4px; }
.wslide { animation: viewIn .3s ease-out; }
.wart { position: relative; width: 210px; height: 210px; margin: 0 auto 26px; border-radius: 50%; background: var(--navy); display: flex; align-items: center; justify-content: center; overflow: hidden; }
.wart .stripe { position: absolute; left: 0; right: 0; bottom: 0; height: 18px; background: repeating-linear-gradient(45deg, var(--amber) 0 14px, var(--navy) 14px 28px); }
.wcircle { width: 128px; height: 128px; border-radius: 50%; background: var(--green); color: #fff; display: flex; align-items: center; justify-content: center; }
.welcome h1 { font-size: 26px; margin-bottom: 10px; }
.welcome p { color: var(--muted); max-width: 340px; margin: 0 auto; font-size: 16px; }
.wdots { display: flex; gap: 8px; justify-content: center; margin: 28px 0; }
.wdots i { width: 9px; height: 9px; border-radius: 99px; background: #cdd5df; transition: width .2s; }
.wdots i.on { width: 26px; background: var(--green); }
.wbtns { display: flex; gap: 10px; }
.wbtns .btn { flex: 1; }

/* home hero */
.hero { gap: 16px; }
.ringwrap { flex: none; }
.hero-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.hchip { display: inline-flex; align-items: center; gap: 5px; background: rgba(255,255,255,.12); color: #fff; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; }
.hchip svg { color: var(--amber); }

/* module cards (buttons) */
.mcard { width: 100%; text-align: left; font: inherit; cursor: pointer; }
.thumb img { position: absolute; inset: 0; z-index: 1; }
.thumb .ph { flex-direction: column; gap: 4px; font-size: 12px; color: rgba(255,255,255,.85); }
.thumb .ph svg { color: var(--green-2); }
.thumb .play, .thumb .done-badge { z-index: 2; }
.thumb .play { color: #fff; }
.thumb .done-badge { color: #fff; }
.thumb.wide { width: 100%; border-radius: 12px 12px 0 0; aspect-ratio: 16 / 9; }
.thumb.wide .play { width: 46px; height: 46px; right: 50%; bottom: 50%; transform: translate(50%, 50%); }
.thumb.hero { width: 100%; border-radius: 0; aspect-ratio: 16 / 10; }

.feature { display: block; width: 100%; padding: 0; border: 1px solid var(--line); border-radius: var(--radius); background: var(--card); box-shadow: var(--shadow);
  text-align: left; cursor: pointer; overflow: hidden; margin-bottom: 14px; font: inherit; color: inherit; transition: transform .1s; }
.feature:active { transform: scale(.99); }
.fbody { padding: 14px 16px 16px; }
.ftitle { font-family: var(--head); font-weight: 700; font-size: 18px; margin: 2px 0 6px; }
.frow { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.btn.sm { min-height: 40px; padding: 8px 16px; font-size: 14px; }
.celebrate { text-align: center; padding: 24px 16px; color: var(--green); }
.celebrate h2 { color: var(--ink); margin: 8px 0 4px; }

.tip { display: flex; align-items: flex-start; gap: 12px; background: var(--amber-bg); border-color: #f5dea6; }
.tip-ic { width: 42px; height: 42px; border-radius: 12px; background: var(--amber); color: var(--navy); display: flex; align-items: center; justify-content: center; flex: none; }
.tip-body { flex: 1; min-width: 0; }
.tip-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: #8a5a00; }
.tip-text { font-weight: 600; margin-top: 3px; }
.tip-text.flip { animation: viewIn .3s ease-out; }
.tip .link { color: #8a5a00; white-space: nowrap; align-self: center; font-size: 13px; }

.rankcard { display: flex; align-items: center; gap: 14px; width: 100%; font: inherit; color: inherit; cursor: pointer; text-align: left; }
.rank-no { width: 54px; height: 54px; border-radius: 14px; background: var(--navy); color: #fff; font-family: var(--head); font-weight: 700; font-size: 20px; display: flex; align-items: center; justify-content: center; flex: none; }
.rankcard .tip-title { color: var(--green); }
.rank-sub { font-weight: 600; margin: 2px 0 6px; }

/* segmented filter */
.seg { display: flex; background: #e4e9ef; border-radius: 12px; padding: 4px; margin-bottom: 14px; }
.seg button { flex: 1; border: 0; background: transparent; padding: 9px 4px; border-radius: 9px; font-weight: 600; font-size: 14px; color: var(--muted); cursor: pointer; }
.seg button b { font-size: 12px; background: rgba(15,34,56,.08); border-radius: 99px; padding: 1px 7px; margin-left: 2px; }
.seg button.on { background: #fff; color: var(--navy); box-shadow: 0 1px 3px rgba(15,34,56,.12); }

/* detail */
.detail-hero { margin: -16px -14px 0; }
.detail { background: var(--bg); border-radius: 20px 20px 0 0; margin: -20px -14px 0; padding: 18px 16px 4px; position: relative; z-index: 3; }
.detail h1 { font-size: 23px; margin: 2px 0 10px; }
.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.facts span { display: inline-flex; align-items: center; gap: 5px; background: #fff; border: 1px solid var(--line); border-radius: 999px; padding: 5px 11px; font-size: 13px; font-weight: 600; color: var(--navy); }
.facts svg { color: var(--green); }
.desc { color: #3c4a5a; margin: 12px 0 14px; }
.kplist { list-style: none; padding: 0; margin: 10px 0 0; }
.kplist li { display: flex; gap: 10px; align-items: flex-start; padding: 6px 0; }
.kplist li svg { color: var(--green); flex: none; margin-top: 3px; }
.lastres { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.okc { color: var(--green); } .badc { color: var(--red); }

/* sticky bottom actions */
.cta { position: sticky; bottom: 0; z-index: 10; display: flex; gap: 10px; background: rgba(242,245,248,.96); backdrop-filter: blur(6px);
  margin: 14px -14px -28px; padding: 12px 14px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line); }
.cta .btn { flex: 1; }
.cta.static { position: static; background: none; border: 0; margin: 14px 0 0; padding: 0; backdrop-filter: none; }

/* learn */
.hint-line { display: flex; align-items: center; gap: 6px; color: var(--muted); font-size: 14px; min-height: 22px; margin: 10px 0 0; }
.hint-line svg { color: var(--green); }
.doc-ic { color: var(--navy); }
.kpcards { display: grid; gap: 10px; }
.kpc { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; background: #fff; border: 2px solid var(--line); border-radius: 14px; padding: 14px;
  font: inherit; font-size: 16px; color: var(--ink); cursor: pointer; transition: border-color .15s, background .15s, transform .1s; }
.kpc:active { transform: scale(.99); }
.kpn { width: 32px; height: 32px; border-radius: 10px; background: var(--navy); color: #fff; display: flex; align-items: center; justify-content: center; font-family: var(--head); font-weight: 700; flex: none; }
.kpt { flex: 1; font-weight: 600; }
.kpok { width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--line); color: transparent; display: flex; align-items: center; justify-content: center; flex: none; transition: all .15s; }
.kpc.got { border-color: var(--green); background: #f0f9f4; }
.kpc.got .kpok { background: var(--green); border-color: var(--green); color: #fff; animation: pop .25s ease-out; }
@keyframes pop { 0% { transform: scale(.6); } 70% { transform: scale(1.15); } 100% { transform: scale(1); } }

/* quiz */
.score-pill { display: inline-flex; align-items: center; gap: 4px; background: var(--green); color: #fff; font-weight: 700; font-size: 14px; border-radius: 999px; padding: 5px 11px; }
.qprog { display: flex; gap: 5px; margin: 2px 0 16px; }
.qprog i { flex: 1; height: 7px; border-radius: 99px; background: #dfe4ea; }
.qprog i.cur { background: var(--navy); }
.qprog i.ok { background: var(--green); }
.qprog i.no { background: var(--red); }
.opt { position: relative; }
.opt .ot { flex: 1; }
.opt .om { flex: none; display: flex; }
.opt:disabled { cursor: default; }
.opt.checking { animation: pulse 1s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: .55; } }
.opt.right { border-color: var(--green); background: var(--green-bg); color: #0d5a30; }
.opt.right .k { background: var(--green); border-color: var(--green); color: #fff; }
.opt.right .om { color: var(--green); }
.opt.wrong { border-color: var(--red); background: var(--red-bg); color: #8f201e; animation: shake .35s; }
.opt.wrong .k { background: var(--red); border-color: var(--red); color: #fff; }
.opt.wrong .om { color: var(--red); }
@keyframes shake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
.fbsheet { border-radius: 16px; padding: 16px; margin-top: 6px; animation: viewIn .25s ease-out; }
.fbsheet.good { background: var(--green-bg); }
.fbsheet.bad { background: var(--red-bg); }
.fbhead { display: flex; align-items: center; gap: 8px; font-family: var(--head); font-weight: 700; font-size: 19px; }
.fbsheet.good .fbhead { color: var(--green); }
.fbsheet.bad .fbhead { color: var(--red); }
.fbans { font-weight: 600; margin-top: 6px; }
.fbwhy { color: #3c4a5a; margin: 6px 0 0; font-size: 15px; }
.fbsheet .btn { margin-top: 14px; }

/* result */
.result .ring { margin: 0 auto; display: block; }
.gain { display: inline-flex; align-items: center; gap: 6px; background: var(--amber); color: var(--navy); font-weight: 700; border-radius: 999px; padding: 6px 14px; margin-top: 10px; animation: pop .4s ease-out .6s both; }
.result .sub2 { font-size: 15px; }
#confetti { position: fixed; inset: 0; pointer-events: none; z-index: 60; display: none; }
.modal-bg { position: fixed; inset: 0; z-index: 70; background: rgba(15,34,56,.55); display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn .2s; }
@keyframes fadeIn { from { opacity: 0; } }
.modal { background: #fff; border-radius: 22px; padding: 26px 20px 20px; max-width: 360px; width: 100%; text-align: center; animation: pop .35s ease-out; }
.mtag { display: inline-block; background: var(--amber); color: var(--navy); font-weight: 700; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; border-radius: 99px; padding: 4px 12px; margin-bottom: 14px; }
.bigbadge { width: 88px; height: 88px; border-radius: 50%; margin: 6px auto 10px; background: var(--green); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 8px var(--green-bg); }
.modal h2 { font-size: 20px; }
.modal p { margin: 4px 0 18px; }

/* awards */
.levelcard { background: var(--navy); color: #fff; border-radius: 20px; padding: 18px; display: flex; gap: 16px; align-items: center; }
.levelcard .hello { font-size: 13px; color: rgba(255,255,255,.7); }
.levelcard .who { font-family: var(--head); font-weight: 700; font-size: 19px; }
.levelcard .meta { font-size: 13px; color: rgba(255,255,255,.7); margin-top: 6px; }
.lvl-badge { width: 64px; height: 64px; border-radius: 18px; background: var(--amber); color: var(--navy); font-family: var(--head); font-weight: 700; font-size: 30px; display: flex; align-items: center; justify-content: center; flex: none; }
.lvbar { height: 8px; background: rgba(255,255,255,.15); border-radius: 99px; overflow: hidden; margin-top: 10px; }
.lvbar div { height: 100%; background: var(--green-2); border-radius: 99px; }
.badges { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
@media (min-width: 560px) { .badges { grid-template-columns: repeat(6, 1fr); } }
.bdg { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 12px 8px; text-align: center; box-shadow: var(--shadow); }
.bic { width: 54px; height: 54px; border-radius: 50%; margin: 0 auto 8px; display: flex; align-items: center; justify-content: center; background: #e9edf2; color: #9aa6b4; }
.bdg.got .bic { background: var(--green); color: #fff; box-shadow: 0 0 0 4px var(--green-bg); }
.bn { font-weight: 700; font-size: 13px; line-height: 1.25; }
.bd { font-size: 11px; color: var(--muted); margin-top: 3px; line-height: 1.3; }
.bp { font-size: 11px; font-weight: 700; color: var(--green); margin-top: 4px; }
.bdg:not(.got) .bn { color: var(--muted); }
.lb { display: flex; align-items: center; gap: 12px; padding: 10px 6px; border-radius: 12px; }
.lb.me { background: #f0f9f4; }
.lbr { width: 32px; height: 32px; border-radius: 50%; background: #e9edf2; color: var(--muted); font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; font-family: var(--head); }
.lbr.top1 { background: var(--amber); color: var(--navy); }
.lbr.top2 { background: #cfd6de; color: var(--navy); }
.lbr.top3 { background: #e2b48a; color: var(--navy); }
.lbn { font-weight: 600; margin-bottom: 4px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

/* profile */
.pcard { display: flex; align-items: center; gap: 16px; background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 18px; box-shadow: var(--shadow); margin-bottom: 14px; }
.setting { display: flex; align-items: center; justify-content: space-between; font-weight: 600; }
.setting .lang { display: flex; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.setting .lang button { background: #fff; border: 0; padding: 8px 14px; font-weight: 700; cursor: pointer; color: var(--muted); }
.setting .lang button.on { background: var(--navy); color: #fff; }
button.rec { width: 100%; background: none; border: 0; border-bottom: 1px solid var(--line); font: inherit; color: inherit; cursor: pointer; }
button.rec:last-child { border-bottom: 0; }
.menu { padding: 6px; }
.menu button { display: flex; align-items: center; gap: 12px; width: 100%; background: none; border: 0; padding: 13px 10px; font-size: 15px; font-weight: 600; color: var(--ink); cursor: pointer; border-radius: 10px; }
.menu button:hover { background: #f3f6f9; }
.menu button svg { color: var(--green); }
.menu button.danger, .menu button.danger svg { color: var(--red); }

/* toast */
.toast { position: fixed; left: 50%; bottom: 90px; transform: translate(-50%, 20px); z-index: 80; background: var(--navy); color: #fff; padding: 11px 16px;
  border-radius: 12px; font-size: 14px; font-weight: 600; opacity: 0; pointer-events: none; transition: all .25s; max-width: 90%; text-align: center; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
.toast.bad { background: var(--red); }
.toast.good { background: var(--green); }

/* company logo */
.hlogo { height: 28px; width: auto; display: block; flex: none; padding-right: 10px; margin-right: 2px; border-right: 1px solid rgba(255,255,255,.25); }
header.top .hlogo + .title { font-size: 15px; }
.hero-logo { height: 58px; width: auto; display: block; margin-bottom: 18px; }
.welcome-logo { height: 46px; width: auto; display: block; margin: 0 auto 26px; }
.cert-logo { height: 52px; width: auto; display: block; margin: 0 auto 12px; }
