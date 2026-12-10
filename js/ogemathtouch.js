/* ===== ОГЭ-тренажёр · тема «миллиметровка / экзаменационный蓝图» ===== */
:root{
  --bg:#0f1322; --bg2:#171c30; --card:#1d2338; --card2:#262e4a; --line:#323b5e;
  --grid:rgba(122,144,224,.08);
  --text:#edf0fb; --muted:#9aa4c4; --faint:#6d7694;
  --brand:#4f8dff; --brand-deep:#2b5fc7; --brand-soft:#1c3158;
  --green:#35d49a; --green-deep:#1f9e6e; --green-soft:#14352b;
  --red:#f27d84; --red-deep:#c2545c; --red-soft:#3c2230;
  --gold:#f2b544; --gold-deep:#c08a2d; --gold-soft:#3a2f1c;
  --violet:#9a8cf0; --violet-deep:#6f5fd0; --violet-soft:#2b2650;
  --cyan:#57c8ea; --magenta:#e08bc7;
  --shadow:0 10px 30px rgba(3,6,18,.45);
  --radius:18px; --base:16px; --tap:48px;
  color-scheme:dark;
}
body.light{
  --bg:#eef2fa; --bg2:#e4e9f6; --card:#ffffff; --card2:#f2f5fc; --line:#d7deef;
  --grid:rgba(64,94,190,.10);
  --text:#1d2440; --muted:#5a6488; --faint:#8b93b2;
  --brand:#2f6fe0; --brand-deep:#2456b4; --brand-soft:#dfe9fb;
  --green:#149e6c; --green-deep:#0e7a52; --green-soft:#dcf4e9;
  --red:#d94f5c; --red-deep:#b03a46; --red-soft:#fbe3e6;
  --gold:#c98a1b; --gold-deep:#a37014; --gold-soft:#f9eed6;
  --violet:#6a58cf; --violet-deep:#5243a8; --violet-soft:#e9e5fa;
  --shadow:0 10px 26px rgba(38,54,110,.14);
  color-scheme:light;
}
body.touch{ --base:22px; --tap:68px; --radius:24px; }

*{ box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
html,body{ margin:0; min-height:100%; }
html{ scrollbar-color:var(--line) var(--bg2); scrollbar-width:thin; }
::-webkit-scrollbar{ width:10px; height:10px; }
::-webkit-scrollbar-track{ background:var(--bg2); }
::-webkit-scrollbar-thumb{ background:var(--line); border-radius:99px; border:2px solid var(--bg2); }
::-webkit-scrollbar-thumb:hover{ background:var(--brand); }

body{
  font:400 var(--base)/1.5 "Nunito","Segoe UI",system-ui,-apple-system,Roboto,sans-serif;
  background:var(--bg); color:var(--text); overflow-x:hidden;
  transition:background-color .3s,color .3s;
}
button,input{ font:inherit; color:inherit; }

/* ---- живой фон: сетка, сияния, символы, зерно ---- */
.bg{ position:fixed; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
.bg .grid{
  position:absolute; inset:0;
  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);
  background-size:30px 30px;
  -webkit-mask-image:radial-gradient(120% 90% at 30% 0%,#000 30%,transparent 80%);
  mask-image:radial-gradient(120% 90% at 30% 0%,#000 30%,transparent 80%);
}
.bg .glow{ position:absolute; border-radius:50%; filter:blur(70px); opacity:.55; will-change:transform; }
.bg .g1{ width:520px; height:520px; left:-140px; top:-160px; background:var(--brand-soft); animation:drift1 26s ease-in-out infinite alternate; }
.bg .g2{ width:460px; height:460px; right:-120px; top:6%; background:var(--violet-soft); animation:drift2 34s ease-in-out infinite alternate; }
.bg .g3{ width:420px; height:420px; left:22%; bottom:-200px; background:var(--gold-soft); animation:drift3 40s ease-in-out infinite alternate; }
@keyframes drift1{ to{ transform:translate(60px,40px) scale(1.08); } }
@keyframes drift2{ to{ transform:translate(-50px,60px) scale(.94); } }
@keyframes drift3{ to{ transform:translate(70px,-50px) scale(1.06); } }
.bg .symbols span{
  position:absolute; left:var(--x); top:var(--y); font-size:var(--s);
  font-family:"Unbounded","Nunito",sans-serif; font-weight:700; color:var(--brand);
  opacity:.06; transform:rotate(var(--r)); user-select:none;
  animation:symfloat var(--d) ease-in-out infinite alternate;
}
body.light .bg .symbols span{ opacity:.08; }
@keyframes symfloat{
  from{ transform:translateY(0) rotate(var(--r)); }
  to{ transform:translateY(-26px) rotate(calc(var(--r) + 6deg)); }
}
.bg .grain{
  position:absolute; inset:0; opacity:.05; mix-blend-mode:soft-light;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E");
}

.app{ position:relative; z-index:1; max-width:980px; margin:0 auto;
  padding:calc(14px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) calc(96px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left)); }
body.touch .app{ max-width:1500px; padding:calc(24px + env(safe-area-inset-top)) calc(40px + env(safe-area-inset-right)) calc(120px + env(safe-area-inset-bottom)) calc(40px + env(safe-area-inset-left)); }

/* ---- шапка ---- */
.top{ display:flex; align-items:center; gap:12px; margin-bottom:18px; }
.logo{ display:flex; align-items:center; gap:12px; cursor:pointer; user-select:none; flex:1; min-width:0; }
.logo-icon{
  width:50px; height:50px; border-radius:15px; display:flex; align-items:center; justify-content:center; flex:none;
  background:linear-gradient(145deg,var(--brand),var(--violet-deep)); box-shadow:0 4px 0 var(--brand-deep);
  transition:transform .15s;
}
.logo:active .logo-icon{ transform:scale(.92); }
.logo-icon svg{ width:30px; height:30px; }
.logo b{ font-size:1.22em; font-weight:900; display:block; line-height:1.1; letter-spacing:.2px; }
.logo small{ color:var(--muted); font-size:.8em; }
.top-tools{ display:flex; gap:8px; }
.tool{
  width:var(--tap); height:var(--tap); border-radius:14px; border:1px solid var(--line); background:var(--card);
  display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 3px 0 var(--line);
  transition:transform .12s,background .2s,border-color .2s; flex:none; padding:0;
}
.tool:hover{ border-color:var(--brand); }
.tool:active{ transform:translateY(2px); box-shadow:0 1px 0 var(--line); }
.tool.on{ background:var(--brand-soft); border-color:var(--brand); color:var(--brand); }
body.light .tool.on{ color:var(--brand-deep); }
.tool svg{ width:22px; height:22px; stroke:currentColor; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
body.touch .tool svg{ width:30px; height:30px; }

.view{ animation:rise .35s ease both; }
@keyframes rise{ from{ opacity:0; transform:translateY(12px); } to{ opacity:1; transform:none; } }
@keyframes pop{ 0%{ transform:scale(.9); opacity:0; } 60%{ transform:scale(1.04); } 100%{ transform:scale(1); opacity:1; } }
@keyframes shake{ 0%,100%{ transform:translateX(0); } 20%{ transform:translateX(-7px); } 40%{ transform:translateX(6px); } 60%{ transform:translateX(-4px); } 80%{ transform:translateX(3px); } }
@keyframes pulse{ 0%,100%{ opacity:1; } 50%{ opacity:.55; } }

/* ---- главная ---- */
.hero{
  border-radius:var(--radius); padding:24px 22px; margin-bottom:16px; color:#fff; position:relative; overflow:hidden;
  background:linear-gradient(135deg,#2f6fe0 0%,#6a58cf 55%,#a05fd0 100%);
  border:1px solid rgba(255,255,255,.18); box-shadow:var(--shadow);
}
.hero::after{
  content:""; position:absolute; top:0; bottom:0; left:-60%; width:40%;
  background:linear-gradient(105deg,transparent,rgba(255,255,255,.16),transparent);
  transform:skewX(-18deg); animation:sheen 7s ease-in-out infinite; pointer-events:none;
}
@keyframes sheen{ 0%,55%{ left:-60%; } 85%,100%{ left:130%; } }
.hero h1{ margin:0 0 6px; font-family:"Unbounded","Nunito",sans-serif; font-size:1.5em; font-weight:900; line-height:1.15; }
.hero p{ margin:0; opacity:.88; }
.hero .stats{ display:flex; gap:10px; margin-top:16px; flex-wrap:wrap; }
.chip{ background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.14); border-radius:999px; padding:4px 12px; font-weight:800; font-size:.85em; display:inline-flex; align-items:center; gap:6px; }
.chip svg{ width:15px; height:15px; stroke:currentColor; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
.hero-deco{ position:absolute; right:-20px; top:-20px; width:160px; opacity:.18; }

.resume{
  background:var(--card); border:1px solid var(--line); border-left:5px solid var(--gold); border-radius:var(--radius);
  padding:16px 18px; margin-bottom:16px; box-shadow:var(--shadow); display:flex; gap:14px; align-items:center; flex-wrap:wrap;
  animation:rise .4s ease both;
}
.resume-info{ flex:1; min-width:200px; }
.resume-info b{ font-size:1.05em; font-weight:900; display:block; }
.resume-info span{ color:var(--muted); font-size:.9em; }
.resume .row{ flex:none; }
.resume .btn{ flex:none; }

.modes{ display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); grid-gap:14px; gap:14px; }
body.touch .modes{ grid-template-columns:repeat(3,1fr); grid-gap:24px; gap:24px; }
.mode{
  background:var(--card); border:1px solid var(--line); border-radius:var(--radius); padding:18px;
  box-shadow:var(--shadow); display:flex; flex-direction:column; gap:10px;
  transition:transform .18s,border-color .18s;
}
.mode:hover{ transform:translateY(-3px); border-color:var(--brand); }
.mode-head{ display:flex; align-items:center; gap:12px; }
.badge{ color:#fff; width:52px; height:52px; border-radius:16px; display:flex; align-items:center; justify-content:center; flex:none; }
.badge svg{ width:28px; height:28px; fill:none; stroke:#fff; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
.b-blue{ background:linear-gradient(145deg,var(--brand),var(--brand-deep)); box-shadow:0 4px 0 var(--brand-deep); }
.b-green{ background:linear-gradient(145deg,var(--green),var(--green-deep)); box-shadow:0 4px 0 var(--green-deep); }
.b-gold{ background:linear-gradient(145deg,var(--gold),var(--gold-deep)); box-shadow:0 4px 0 var(--gold-deep); }
.mode h3{ margin:0; font-size:1.15em; font-weight:900; }
.mode p{ margin:0; color:var(--muted); font-size:.92em; flex:1; }

.tips{ display:flex; gap:10px; flex-wrap:wrap; margin-top:16px; }
.tip{ display:inline-flex; align-items:center; gap:8px; color:var(--muted); font-size:.85em; background:var(--card); border:1px solid var(--line); border-radius:999px; padding:6px 14px; }
.tip b{ color:var(--text); font-weight:800; }

/* ---- кнопки ---- */
.row{ display:flex; gap:10px; flex-wrap:wrap; }
.row > .btn{ flex:1; }
.btn{
  min-height:var(--tap); border:0; border-radius:14px; padding:0 18px; font-weight:800; cursor:pointer;
  background:linear-gradient(180deg,#5a97ff,var(--brand)); color:#fff; box-shadow:0 4px 0 var(--brand-deep);
  transition:transform .1s,box-shadow .1s,filter .2s;
  display:inline-flex; align-items:center; justify-content:center; gap:8px; text-decoration:none;
}
body.light .btn{ background:linear-gradient(180deg,#4a86ec,var(--brand)); }
.btn:hover{ filter:brightness(1.07); }
.btn:active{ transform:translateY(3px); box-shadow:0 1px 0 var(--brand-deep); }
.btn.green{ background:linear-gradient(180deg,#43e0a8,var(--green)); box-shadow:0 4px 0 var(--green-deep); }
.btn.gold{ background:linear-gradient(180deg,#f6c45e,var(--gold)); box-shadow:0 4px 0 var(--gold-deep); color:#2b2210; }
.btn.ghost{ background:var(--card2); color:var(--text); box-shadow:0 4px 0 var(--line); border:1px solid var(--line); }
.btn.small{ min-height:calc(var(--tap) - 10px); padding:0 14px; font-size:.9em; }
.btn[disabled]{ opacity:.45; pointer-events:none; }
.btn svg{ width:18px; height:18px; stroke:currentColor; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }

/* ---- задание ---- */
.bar{ display:flex; align-items:center; gap:10px; margin-bottom:14px; flex-wrap:wrap; }
.bar h2{ margin:0; font-size:1.25em; font-weight:900; flex:1; min-width:180px; }
.timer{ font-weight:800; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:6px 12px; font-variant-numeric:tabular-nums; transition:color .3s,border-color .3s; }
.timer.warn{ color:var(--gold); border-color:var(--gold); }
.timer.danger{ color:var(--red); border-color:var(--red); animation:pulse 1s ease-in-out infinite; }
.count-chip,.streak{ font-weight:800; font-size:.88em; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:6px 12px; display:inline-flex; align-items:center; gap:6px; font-variant-numeric:tabular-nums; }
.streak{ color:var(--gold); border-color:var(--gold-deep); background:var(--gold-soft); }
.streak svg{ width:15px; height:15px; stroke:currentColor; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }

.progress{ height:10px; background:var(--card2); border-radius:99px; overflow:hidden; margin-bottom:14px; border:1px solid var(--line); }
.progress i{ display:block; height:100%; background:linear-gradient(90deg,var(--green),var(--brand)); border-radius:99px; transition:width .4s; }
.dots{ display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px; }
.dot{
  min-width:38px; height:38px; border-radius:11px; border:1px solid var(--line); background:var(--card);
  font-weight:800; cursor:pointer; transition:all .2s; padding:0;
}
body.touch .dot{ min-width:58px; height:58px; }
.dot:hover{ border-color:var(--brand); }
.dot.cur{ border-color:var(--brand); box-shadow:0 0 0 3px var(--brand-soft); }
.dot.done{ background:var(--brand-soft); }
.dot.ok{ background:var(--green-soft); border-color:var(--green); }
.dot.bad{ background:var(--red-soft); border-color:var(--red); }

.task{ background:var(--card); border:1px solid var(--line); border-radius:var(--radius); padding:20px; box-shadow:var(--shadow); margin-bottom:14px; }
.task-head{ display:flex; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap; }
.num{ background:linear-gradient(145deg,var(--brand),var(--brand-deep)); color:#fff; font-weight:900; border-radius:10px; padding:3px 12px; box-shadow:0 2px 0 var(--brand-deep); }
.num.p2{ background:linear-gradient(145deg,var(--violet),var(--violet-deep)); box-shadow:0 2px 0 var(--violet-deep); }
.topic{ color:var(--muted); font-size:.88em; }
.task-text{ font-size:1.05em; overflow-wrap:break-word; }
.answer-row{ display:flex; gap:10px; margin-top:16px; }
.input{
  flex:1; min-width:0; min-height:var(--tap); border-radius:14px; border:2px solid var(--line); background:var(--bg2);
  padding:0 14px; font-size:1.05em; font-weight:700; outline:none; transition:border-color .2s,box-shadow .2s;
}
.input:focus{ border-color:var(--brand); box-shadow:0 0 0 4px var(--brand-soft); }
.input.shake{ animation:shake .4s ease; border-color:var(--red); }

/* варианты ответа — кликабельные */
.opts{ margin:12px 0 0; padding:0; list-style:none; counter-reset:opt; }
.opts li{ counter-increment:opt; margin:6px 0; padding:10px 14px; border:1px solid var(--line); border-radius:12px; background:var(--bg2); transition:background .15s,border-color .15s,transform .1s; }
.opts li::before{ content:counter(opt) ") "; font-weight:900; color:var(--brand); margin-right:4px; }
body.light .opts li::before{ color:var(--brand-deep); }
.opts li.pickable{ cursor:pointer; }
.opts li.pickable:hover{ border-color:var(--brand); background:var(--card2); }
.opts li.pickable:active{ transform:scale(.99); }
.opts li.sel{ background:var(--brand-soft); border-color:var(--brand); }
.opts li.right{ background:var(--green-soft); border-color:var(--green); }
.opts li.right::before{ color:var(--green); }
.opts li.wrongpick{ background:var(--red-soft); border-color:var(--red); }
.opts li.wrongpick::before{ color:var(--red); }
.opts li.locked{ cursor:default; }
.opt-hint{ margin:8px 0 0; color:var(--faint); font-size:.85em; }
body.touch .opts li{ padding:14px 16px; }

.verdict{ margin-top:12px; border-radius:14px; padding:12px 14px; font-weight:800; animation:pop .35s ease both; border:1px solid transparent; }
.verdict.ok{ background:var(--green-soft); color:var(--green); border-color:var(--green-deep); }
.verdict.bad{ background:var(--red-soft); color:var(--red); border-color:var(--red-deep); animation:shake .4s ease; }
.solution{ margin-top:12px; background:var(--bg2); border-left:4px solid var(--gold); border-radius:12px; padding:12px 14px; animation:rise .3s ease both; }
.solution b.h{ color:var(--gold); }
.self{ display:flex; gap:8px; align-items:center; margin-top:12px; flex-wrap:wrap; }
.self .btn.on{ background:var(--green); box-shadow:0 4px 0 var(--green-deep); color:#fff; }

/* математическая вёрстка */
.fr{ display:inline-block; vertical-align:middle; text-align:center; margin:0 2px; font-size:.92em; line-height:1.25; }
.fr i{ display:block; font-style:normal; padding:0 3px; }
.fr i:first-child{ border-bottom:1.5px solid currentColor; }
.sq{ border-top:1.5px solid currentColor; padding:0 2px; }
.sys{ display:inline-block; border-left:2px solid currentColor; padding:2px 10px; margin:8px 0; border-radius:8px 0 0 8px; }
.center{ text-align:center; }
.fig{ display:block; max-width:280px; width:100%; margin:12px auto; }
.fig .gr{ stroke:var(--line); stroke-width:.04; }
.fig .pt{ fill:var(--brand); }
.fig .ptf{ fill:currentColor; }
.fig .lb{ font-size:.8px; fill:currentColor; font-weight:700; }
.fig .lb2{ font-size:11px; fill:currentColor; font-weight:700; }
.fig .tk{ font-size:.7px; fill:var(--muted); }
.fig .ax{ stroke:var(--muted); stroke-width:.06; }
.fig .fn{ stroke:var(--brand); stroke-width:.14; fill:none; }
.fig .sh{ fill:var(--brand-soft); stroke:var(--brand); stroke-width:2; }
.fig .shg{ fill:var(--brand-soft); stroke:var(--brand); stroke-width:.08; }
.fig .dash{ stroke:var(--muted); stroke-width:1.2; stroke-dasharray:4 3; }
.plots{ display:grid; grid-template-columns:repeat(3,1fr); grid-gap:8px; gap:8px; }
.plot{ text-align:center; }
.plot .fig{ margin:4px auto; }

/* ---- результаты ---- */
.result{ text-align:center; padding:26px 20px; }
.grade{
  width:120px; height:120px; margin:6px auto 12px; border-radius:34px; display:flex; align-items:center; justify-content:center;
  font-family:"Unbounded","Nunito",sans-serif; font-size:58px; font-weight:900; color:#fff; animation:pop .5s ease both;
}
.grade.g5{ background:linear-gradient(145deg,var(--green),var(--green-deep)); box-shadow:0 6px 0 var(--green-deep); }
.grade.g4{ background:linear-gradient(145deg,var(--brand),var(--brand-deep)); box-shadow:0 6px 0 var(--brand-deep); }
.grade.g3{ background:linear-gradient(145deg,var(--gold),var(--gold-deep)); box-shadow:0 6px 0 var(--gold-deep); }
.grade.g2{ background:linear-gradient(145deg,var(--red),var(--red-deep)); box-shadow:0 6px 0 var(--red-deep); }
.grade.gx{ background:linear-gradient(145deg,var(--violet),var(--violet-deep)); box-shadow:0 6px 0 var(--violet-deep); font-size:40px; }
.result h2{ margin:4px 0; font-weight:900; }
.score-line{ display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin:12px 0 16px; }
.score-line span{ background:var(--card2); border:1px solid var(--line); border-radius:12px; padding:6px 12px; font-weight:800; font-variant-numeric:tabular-nums; }
.groups{ max-width:520px; margin:0 auto 16px; text-align:left; }
.group-row{ display:grid; grid-template-columns:110px 1fr 64px; gap:10px; align-items:center; margin:6px 0; font-size:.9em; }
.group-row b{ font-weight:800; }
.group-bar{ height:9px; background:var(--card2); border:1px solid var(--line); border-radius:99px; overflow:hidden; }
.group-bar i{ display:block; height:100%; background:linear-gradient(90deg,var(--brand),var(--green)); border-radius:99px; transition:width .6s; }
.group-val{ text-align:right; font-weight:800; color:var(--muted); font-variant-numeric:tabular-nums; }
.filters{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:0 0 14px; }
.fbtn{ min-height:38px; padding:0 16px; border-radius:999px; border:1px solid var(--line); background:var(--card); font-weight:800; font-size:.88em; cursor:pointer; transition:all .15s; }
.fbtn:hover{ border-color:var(--brand); }
.fbtn.on{ background:var(--brand-soft); border-color:var(--brand); color:var(--brand); }
body.light .fbtn.on{ color:var(--brand-deep); }
.review{ text-align:left; }
.review .task-text{ font-size:1em; }

/* ---- шторки ---- */
.overlay{
  position:fixed; inset:0; background:rgba(6,8,16,.6); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px);
  display:flex; align-items:center; justify-content:center; z-index:40;
  opacity:0; pointer-events:none; transition:opacity .25s; padding:14px;
}
.overlay.show{ opacity:1; pointer-events:auto; }
.sheet{
  background:var(--card); border:1px solid var(--line); border-radius:var(--radius); width:100%; max-width:560px;
  max-height:88vh; overflow:auto; padding:20px; box-shadow:var(--shadow);
  transform:translateY(16px) scale(.98); transition:transform .25s;
  scrollbar-color:var(--line) var(--card);
}
body.touch .sheet{ max-width:900px; }
.overlay.show .sheet{ transform:none; }
.sheet-head{ display:flex; align-items:center; gap:10px; margin-bottom:12px; position:sticky; top:-20px; background:var(--card); padding:4px 0 8px; z-index:2; }
.sheet-head h3{ margin:0; flex:1; font-size:1.2em; font-weight:900; }
.ref h4{ margin:16px 0 6px; color:var(--brand); font-weight:900; }
body.light .ref h4{ color:var(--brand-deep); }
.ref p{ margin:4px 0; }
.ref .hint,.hint{ color:var(--muted); font-size:.9em; }
.tbl{ overflow-x:auto; margin:6px 0 4px; border-radius:12px; border:1px solid var(--line); }
.tbl table{ border-collapse:collapse; width:100%; font-variant-numeric:tabular-nums; }
.tbl th,.tbl td{ padding:6px 7px; text-align:center; border-bottom:1px solid var(--line); white-space:nowrap; }
.tbl tr:last-child th,.tbl tr:last-child td{ border-bottom:0; }
.tbl th{ background:var(--bg2); color:var(--brand); font-weight:800; }
body.light .tbl th{ color:var(--brand-deep); }
.tbl tr:nth-child(even) td{ background:var(--card2); }

/* ---- статистика ---- */
.stat-chips{ display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px; }
.stat-chips span{ background:var(--card2); border:1px solid var(--line); border-radius:12px; padding:6px 12px; font-weight:800; font-size:.9em; }
.stat-group{ margin:14px 0 6px; font-weight:900; color:var(--brand); }
body.light .stat-group{ color:var(--brand-deep); }
.stat-row{ display:grid; grid-template-columns:44px minmax(0,1fr) 110px 56px; gap:10px; align-items:center; margin:5px 0; font-size:.88em; }
.stat-n{ font-weight:900; color:var(--muted); }
.stat-topic{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.stat-bar{ height:8px; background:var(--card2); border:1px solid var(--line); border-radius:99px; overflow:hidden; }
.stat-bar i{ display:block; height:100%; background:linear-gradient(90deg,var(--brand),var(--green)); border-radius:99px; }
.stat-val{ text-align:right; font-weight:800; color:var(--muted); font-variant-numeric:tabular-nums; }
.stat-reset{ margin-top:16px; }

/* ---- доска ---- */
.board{
  position:fixed; inset:0; z-index:50; opacity:0; pointer-events:none; transition:opacity .25s,background .25s;
  background:rgba(6,8,16,.12);
}
.board.show{ opacity:1; pointer-events:auto; }
.board.paper{ background:var(--card); }
.board canvas{ position:absolute; inset:0; width:100%; height:100%; touch-action:none; cursor:crosshair; }
.board-bar{
  position:absolute; left:10px; right:10px; bottom:calc(14px + env(safe-area-inset-bottom)); margin:0 auto;
  display:flex; flex-wrap:wrap; justify-content:center; gap:8px;
  width:-webkit-fit-content; width:-moz-fit-content; width:fit-content; max-width:1100px;
  background:var(--card); border:1px solid var(--line); border-radius:20px; padding:6px; box-shadow:var(--shadow);
}
.bgroup{ display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
.bgroup.colors{ display:grid; grid-template-columns:repeat(6,auto); grid-gap:5px; gap:5px; }
.board-bar .tool{ flex-shrink:0; }
.bw{ display:block; flex-shrink:0; border-radius:50%; background:currentColor; }
.swatch{
  width:26px; height:26px; flex-shrink:0; border-radius:50%; border:2px solid var(--line);
  cursor:pointer; padding:0; transition:transform .15s;
}
.swatch.on{ border-color:var(--text); transform:scale(1.15); box-shadow:0 0 0 2px var(--brand); }
body.touch .swatch{ width:36px; height:36px; }

/* ---- калькулятор / выбор номера ---- */
.calc-screen{ background:var(--bg2); border:1px solid var(--line); border-radius:14px; padding:12px 14px; text-align:right; font-size:1.6em; font-weight:800; min-height:64px; word-break:break-all; margin-bottom:12px; font-variant-numeric:tabular-nums; }
.calc-screen small{ display:block; font-size:.5em; color:var(--muted); min-height:1.2em; }
.calc-keys{ display:grid; grid-template-columns:repeat(4,1fr); grid-gap:8px; gap:8px; }
.calc-keys .btn{ padding:0; }
.pick{ display:grid; grid-template-columns:repeat(auto-fill,minmax(56px,1fr)); grid-gap:8px; gap:8px; }
body.touch .pick{ grid-template-columns:repeat(auto-fill,minmax(84px,1fr)); }
.pick .btn{ padding:0; }

/* ---- прочее ---- */
.toast{
  position:fixed; left:50%; bottom:calc(84px + env(safe-area-inset-bottom)); transform:translate(-50%,20px);
  background:var(--card2); border:1px solid var(--line); padding:10px 18px; border-radius:14px; font-weight:800;
  opacity:0; transition:all .3s; z-index:80; box-shadow:var(--shadow); pointer-events:none; max-width:90vw; text-align:center;
}
.toast.show{ opacity:1; transform:translate(-50%,0); }
.footer{ text-align:center; color:var(--faint); margin-top:26px; font-size:.88em; }
.footer a{ color:var(--brand); font-weight:800; text-decoration:none; }
.footer a:hover{ text-decoration:underline; }
.linklike{ background:none; border:0; padding:0; color:var(--brand); font-weight:800; cursor:pointer; text-decoration:underline dotted; }
.linklike:hover{ text-decoration:underline; }
.dock{
  position:fixed; left:50%; bottom:calc(14px + env(safe-area-inset-bottom)); transform:translateX(-50%);
  display:flex; gap:8px; background:var(--card); border:1px solid var(--line); border-radius:20px; padding:6px;
  box-shadow:var(--shadow); z-index:30;
}
.fx{ position:fixed; inset:0; z-index:70; pointer-events:none; }
.print{ display:none; }

/* ---- совместимость ---- */
.no-flex-gap .top > * + *,.no-flex-gap .logo > * + *,.no-flex-gap .mode-head > * + *,
.no-flex-gap .task-head > * + *,.no-flex-gap .answer-row > * + *,.no-flex-gap .sheet-head > * + *,
.no-flex-gap .top-tools > * + *{ margin-left:10px; }
.no-flex-gap .dock > * + *{ margin-left:8px; }
.no-flex-gap .mode > * + *{ margin-top:10px; }
.no-flex-gap .row > *,.no-flex-gap .bar > *,.no-flex-gap .self > *,.no-flex-gap .score-line > *,.no-flex-gap .hero .stats > *,.no-flex-gap .tips > *,.no-flex-gap .filters > *,.no-flex-gap .stat-chips > *{ margin:4px; }
.no-flex-gap .dots > *,.no-flex-gap .bgroup:not(.colors) > *,.no-flex-gap .board-bar > *{ margin:3px; }
@supports not (display:grid){
  .modes,.plots,.calc-keys,.pick,.bgroup.colors{ display:flex; flex-wrap:wrap; }
  .modes > *{ flex:1 1 260px; margin:7px; }
  .plots > *{ flex:1 1 30%; }
  .calc-keys > *{ width:23%; margin:1%; }
  .pick > *{ width:56px; margin:4px; }
  body.touch .pick > *{ width:84px; }
  .bgroup.colors{ width:200px; }
  .bgroup.colors > *{ margin:3px; }
  .stat-row,.group-row{ display:flex; align-items:center; }
  .stat-row > *,.group-row > *{ margin-right:8px; }
  .stat-bar,.group-bar{ flex:1; }
}

@media (max-width:560px){
  .hero h1{ font-size:1.22em; }
  .logo small{ display:none; }
  .plots{ grid-template-columns:1fr; }
  .task{ padding:16px; }
  .stat-row{ grid-template-columns:38px minmax(0,1fr) 70px 48px; }
  .group-row{ grid-template-columns:92px 1fr 56px; }
  .bar h2{ font-size:1.1em; }
}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{ animation:none !important; transition:none !important; }
}

/* ---- печать ---- */
@media print{
  body{ background:#fff !important; color:#000; font-size:12pt; }
  .app,.dock,.overlay,.toast,.board,.bg,.fx{ display:none !important; }
  .print{ display:block; color:#000; font-family:"Times New Roman",serif; }
  .print h1{ font-size:16pt; text-align:center; margin:0 0 4px; }
  .print h2{ font-size:13pt; margin:14px 0 6px; border-bottom:1px solid #000; }
  .print .meta{ text-align:center; margin-bottom:10px; }
  .print .ptask{ break-inside:avoid; margin:0 0 10px; }
  .print .ptask .fig{ max-width:190px; }
  .print .fig .sh,.print .fig .shg{ fill:#eee; fill-opacity:1; stroke:#000; }
  .print .fig .lb,.print .fig .lb2,.print .fig .ptf{ fill:#000; }
  .print .fig .gr{ stroke:#bbb; }
  .print .fig .fn,.print .fig .ax{ stroke:#000; }
  .print .fig .pt{ fill:#000; }
  .print .opts{ list-style:decimal; padding-left:24px; }
  .print .opts li{ border:0; background:none; padding:0; margin:2px 0; }
  .print .opts li::before{ content:none; }
  .print .opt-hint{ display:none; }
  .print .ans-line{ margin-top:4px; }
  .print .page{ break-before:page; }
  .print table{ border-collapse:collapse; width:100%; }
  .print td,.print th{ border:1px solid #000; padding:3px 6px; vertical-align:top; font-size:10.5pt; }
}
