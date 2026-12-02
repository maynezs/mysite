/* КОД//КВЕСТ — главное приложение: экраны, запуск программ, прогресс. */
(function () {
  'use strict';
  const CK = window.CK, E = window.CKEngine, B = window.CKBlocks;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const icon = (name, cls) => `<svg class="icon ${cls || ''}"><use href="#i-${name}"/></svg>`;
  const app = $('#app');

  // ---------------- прогресс ----------------
  const PKEY = 'ck_progress_v1';
  function loadProgress() {
    try { return Object.assign({ xp: 0, stars: {}, last: null, sound: true, custom: null }, JSON.parse(localStorage.getItem(PKEY) || '{}')); }
    catch (e) { return { xp: 0, stars: {}, last: null, sound: true, custom: null }; }
  }
  function saveProgress() { try { localStorage.setItem(PKEY, JSON.stringify(state.progress)); } catch (e) {} }
  function totalStars() { return Object.values(state.progress.stars).reduce((a, b) => a + b, 0); }
  function moduleStars(track, mod) {
    let s = 0, done = 0;
    CK.MISSIONS.filter((m) => m.track === track && m.module === mod).forEach((m) => { const st = state.progress.stars[m.id] || 0; s += st; if (st > 0) done++; });
    return { stars: s, done };
  }
  function trackProgress(track) {
    const ms = CK.MISSIONS.filter((m) => m.track === track);
    const done = ms.filter((m) => state.progress.stars[m.id] > 0).length;
    return { done, total: ms.length, stars: ms.reduce((a, m) => a + (state.progress.stars[m.id] || 0), 0) };
  }

  // ---------------- звук ----------------
  let audioCtx = null;
  function beep(freq, dur, type, vol) {
    if (!state.progress.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'square'; o.frequency.value = freq;
      g.gain.value = vol || 0.06;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }
  function playSound(event) {
    switch (event) {
      case 'coin': beep(880, 0.12, 'square'); setTimeout(() => beep(1320, 0.1, 'square'), 60); break;
      case 'move': beep(220, 0.04, 'triangle', 0.03); break;
      case 'turn': beep(330, 0.04, 'triangle', 0.03); break;
      case 'attack': beep(150, 0.15, 'sawtooth'); break;
      case 'bossdown': beep(400, 0.2, 'square'); setTimeout(() => beep(600, 0.2, 'square'), 120); setTimeout(() => beep(800, 0.3, 'square'), 240); break;
      case 'bump': beep(100, 0.1, 'sawtooth', 0.05); break;
      case 'fail': beep(200, 0.3, 'sawtooth'); setTimeout(() => beep(150, 0.4, 'sawtooth'), 150); break;
      case 'shield': beep(600, 0.1, 'sine'); break;
    }
  }
  function successSound() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.2, 'square', 0.07), i * 120)); }

  // ---------------- состояние ----------------
  const state = {
    screen: 'home', track: null, module: 1, missionIndex: 1,
    mission: null, world: null, renderer: null,
    running: false, stepMode: false, stepGate: null, speed: 320,
    worker: null, workerReady: false, workerLoading: false, pyodideFailed: false, runId: 0, watchdog: null,
    progress: loadProgress(),
    sandbox: false, sandboxEdit: false, sandboxTool: 'wall',
    showPython: false, blocklyInjected: false,
  };

  // ---------------- toast / modal ----------------
  function toast(msg, kind) {
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || ''); t.textContent = msg;
    $('#toastWrap').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = '.3s'; setTimeout(() => t.remove(), 300); }, 2600);
  }
  function modal(html, cls) {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-backdrop"><div class="modal ${cls || ''}">${html}</div></div>`;
    root.querySelector('.modal-backdrop').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeModal(); });
    return root.querySelector('.modal');
  }
  function closeModal() { $('#modalRoot').innerHTML = ''; }

  // ---------------- навигация ----------------
  function setScreen(name) {
    state.screen = name;
    $('#navHome').classList.toggle('active', name === 'home');
    $('#navModules').classList.toggle('active', name === 'modules' || name === 'editor');
    $('#navSandbox').classList.toggle('active', name === 'sandbox');
  }
  function goHome() { stopRun(); setScreen('home'); renderHome(); }
  function goModules() { stopRun(); if (!state.track) state.track = state.progress.last ? state.progress.last.track : 'junior'; setScreen('modules'); renderModules(); }
  function goSandbox() { stopRun(); state.sandbox = true; setScreen('sandbox'); renderEditor(true); }

  $('#logoBtn').addEventListener('click', goHome);
  $('#navHome').addEventListener('click', goHome);
  $('#navModules').addEventListener('click', goModules);
  $('#navSandbox').addEventListener('click', goSandbox);
  $('#helpBtn').addEventListener('click', showHelp);
  $('#soundBtn').addEventListener('click', () => {
    state.progress.sound = !state.progress.sound; saveProgress(); updateSoundBtn();
    toast(state.progress.sound ? 'Звук включён' : 'Звук выключен');
  });
  function updateSoundBtn() { $('#soundBtn').innerHTML = icon(state.progress.sound ? 'volume-2' : 'volume-x'); }
  function updateXP() { $('#xpValue').textContent = state.progress.xp; }

  // ---------------- главный экран ----------------
  function renderHome() {
    const tp = CK.TRACKS.map((t) => trackProgress(t.id));
    app.innerHTML = `
      <div class="screen">
        <div class="hero">
          <h1>Программируй. Играй. Побеждай.</h1>
          <p>Собирай программы из визуальных блоков, управляй героем и проходи мини-игры. Настоящий Python под капотом — от первого шага до победы над боссом.</p>
          <div class="meme-row">
            <span class="meme-tag">🐱 Космо-кот</span><span class="meme-tag">🤖 Неон-раннер</span>
            <span class="meme-tag">🦫 Капибара-курьер</span><span class="meme-tag">👾 Баг-лорд</span>
            <span class="meme-tag">✨ GG без доната</span>
          </div>
        </div>
        <div class="tracks">
          ${CK.TRACKS.map((t, i) => `
            <button class="track-card" data-track="${t.id}" style="--tc:${t.color}">
              <div class="tc-top"><span class="tc-tag">${t.tag}</span><canvas data-mascot="${t.mascot}"></canvas></div>
              <h3>${t.title}</h3>
              <div class="tc-age">${t.age} · ${t.grade}</div>
              <p>${t.blurb}</p>
              <div class="tc-skills">${t.skills.map((s) => `<span>${s}</span>`).join('')}</div>
              <div class="tc-progress"><div class="progress-bar"><i style="width:${tp[i].done / tp[i].total * 100}%"></i></div><span>${tp[i].done}/${tp[i].total}</span></div>
            </button>`).join('')}
        </div>
        <div class="stats-row">
          <div class="stat">${icon('star')} ${totalStars()} <small>звёзд</small></div>
          <div class="stat">${icon('zap')} ${state.progress.xp} <small>XP</small></div>
          <div class="stat">${icon('trophy')} ${Object.values(state.progress.stars).filter((s) => s > 0).length} <small>миссий</small></div>
          ${state.progress.last ? `<button class="btn btn-primary" id="continueBtn">${icon('play')} Продолжить</button>` : ''}
          <button class="btn btn-ghost" id="resetProgress">${icon('rotate-ccw')} Сбросить прогресс</button>
        </div>
      </div>`;
    $$('[data-mascot]').forEach((c) => window.CKDrawMascot(c, c.dataset.mascot));
    $$('.track-card').forEach((c) => c.addEventListener('click', () => { state.track = c.dataset.track; goModules(); }));
    const cont = $('#continueBtn');
    if (cont) cont.addEventListener('click', () => { const l = state.progress.last; state.track = l.track; state.sandbox = false; openEditor(l.track, l.module, l.index); });
    $('#resetProgress').addEventListener('click', () => {
      modal(`<h2>Сбросить прогресс?</h2><p>Все звёзды и XP будут удалены. Это нельзя отменить.</p>
        <div class="modal-btns"><button class="btn btn-secondary" id="mCancel">Отмена</button><button class="btn btn-stop" id="mOk">Сбросить</button></div>`);
      $('#mCancel').addEventListener('click', closeModal);
      $('#mOk').addEventListener('click', () => { state.progress = { xp: 0, stars: {}, last: null, sound: state.progress.sound, custom: null }; saveProgress(); updateXP(); closeModal(); renderHome(); toast('Прогресс сброшен'); });
    });
  }

  // ---------------- модули ----------------
  function renderModules() {
    const track = CK.TRACKS.find((t) => t.id === state.track);
    app.innerHTML = `
      <div class="screen">
        <div class="page-head">
          <button class="back-btn" id="backHome">${icon('arrow-left')} Главная</button>
          <div><h2 style="color:${track.color}">${track.title}</h2><div class="sub">${track.age} · ${track.grade} · 5 модулей · ${CK.MISSIONS_PER_MODULE * 5} миссий</div></div>
        </div>
        <div class="modules-grid">
          ${CK.MODULES.map((m, i) => {
            const pr = moduleStars(state.track, i + 1);
            return `<div class="module-card" data-mod="${i + 1}" style="--mc:${m.color}">
              <div class="mc-icon">${icon(m.icon, 'lg')}</div>
              <h3>${i + 1}. ${m.title}</h3><p>${m.desc}</p>
              <div class="mc-groups">${m.groups.map((g) => `<span>${g}</span>`).join('')}</div>
              <div class="mc-foot">
                <div class="mc-stars">${[1, 2, 3].map((s) => icon('star', pr.stars >= s * CK.MISSIONS_PER_MODULE ? '' : 'empty')).join('')}</div>
                <span class="mc-count">${pr.done}/${CK.MISSIONS_PER_MODULE} миссий · ${pr.stars}★</span>
              </div>
            </div>`;
          }).join('')}
          <div class="module-card sandbox-card" id="sandboxCard" style="--mc:#fbbf24">
            <div class="mc-icon">${icon('wand-sparkles', 'lg')}</div>
            <h3>Песочница: своя мини-игра</h3>
            <p>Нарисуй карту, расставь ловушки и кристаллы, запрограммируй героя. Все блоки доступны!</p>
            <div class="mc-foot"><span class="mc-count">Свободный режим</span>${icon('chevron-right')}</div>
          </div>
        </div>
      </div>`;
    $('#backHome').addEventListener('click', goHome);
    $$('.module-card[data-mod]').forEach((c) => c.addEventListener('click', () => {
      const mod = Number(c.dataset.mod);
      const ms = CK.MISSIONS.filter((m) => m.track === state.track && m.module === mod);
      const next = ms.find((m) => !state.progress.stars[m.id]) || ms[0];
      openEditor(state.track, mod, next.index);
    }));
    $('#sandboxCard').addEventListener('click', goSandbox);
  }

  // ---------------- редактор ----------------
  function getMission(track, mod, idx) { return CK.MISSIONS.find((m) => m.track === track && m.module === mod && m.index === idx); }
  function allAllowed() { return ['move', 'turn_left', 'turn_right', 'wait', 'say', 'attack', 'shield', 'repeat', 'while', 'if', 'if_else', 'sensor', 'compare', 'logic', 'not', 'number', 'var', 'set_var', 'change_var', 'list_create', 'list_add', 'list_len', 'list_get', 'def_func', 'call_func']; }

  function sandboxMission() {
    const saved = state.progress.custom;
    const map = saved || [
      '##########',
      '#S..c....#',
      '#.##.##..#',
      '#..c..h..#',
      '#.##.##..#',
      '#....c..G#',
      '##########',
    ];
    return {
      id: 'sandbox', track: state.track || 'junior', module: 0, index: 0,
      title: 'Своя мини-игра', story: 'Нарисуй карту и запрограммируй героя!', goal: 'Дойди до портала. Редактируй карту кнопками ниже.',
      map, startDir: 0, theme: 'meme', allowed: allAllowed(), required: [], solution: [], par: 0, hints: [],
      bossHP: (map.join('').match(/B/g) || []).length ? 3 : 0, req: { coins: 'none' }, energy: 100,
    };
  }

  function openEditor(track, mod, idx) {
    stopRun();
    state.sandbox = false; state.track = track; state.module = mod; state.missionIndex = idx;
    state.mission = getMission(track, mod, idx);
    state.progress.last = { track, module: mod, index: idx }; saveProgress();
    setScreen('editor');
    renderEditor(false);
  }

  function renderEditor(sandbox) {
    state.sandbox = sandbox;
    if (sandbox) { state.mission = sandboxMission(); state.track = state.track || 'junior'; }
    const m = state.mission;
    const mod = CK.MODULES[m.module - 1];
    const track = CK.TRACKS.find((t) => t.id === m.track);
    const themeName = CK.THEME_NAMES[m.theme];
    app.innerHTML = `
      <div class="screen editor">
        <div class="ed-top">
          <button class="back-btn" id="edBack">${icon('arrow-left')} ${sandbox ? 'Модули' : 'Модули'}</button>
          <div class="mission-title">
            <div class="mt-mod">${sandbox ? 'Песочница' : (mod ? 'Модуль ' + m.module + ' · ' + mod.title : '')} · ${themeName}</div>
            <h3>${sandbox ? m.title : 'Миссия ' + m.index + '/' + CK.MISSIONS_PER_MODULE + ': ' + m.title}</h3>
            <div class="mt-goal">${icon('target')} ${m.goal}</div>
          </div>
          ${sandbox ? '' : `<div class="mission-chips">${Array.from({ length: CK.MISSIONS_PER_MODULE }, (_, k) => k + 1).map((i) => {
            const mm = getMission(m.track, m.module, i); const done = state.progress.stars[mm.id] > 0;
            return `<button data-mi="${i}" class="${i === m.index ? 'active' : ''} ${done ? 'done' : ''}">${i}</button>`;
          }).join('')}</div>`}
        </div>
        <div class="ed-main">
          <section class="stage-panel">
            <div class="stage-hud" id="hud"></div>
            ${sandbox ? `<div class="sandbox-tools" id="sandboxTools">
              <span style="font-size:12px;font-weight:800;color:var(--muted)">Карта:</span>
              ${[['wall', 'Стена'], ['floor', 'Пол'], ['coin', 'Кристалл'], ['hazard', 'Ловушка'], ['start', 'Старт'], ['goal', 'Финиш'], ['boss', 'Босс']].map(([t, l]) => `<button class="tool-btn ${t === state.sandboxTool ? 'active' : ''}" data-tool="${t}">${l}</button>`).join('')}
              <button class="tool-btn" id="saveMap">${icon('save')} Сохранить</button>
              <button class="tool-btn" id="clearMap">${icon('trash-2')} Очистить</button>
            </div>` : ''}
            <div class="stage-wrap" id="stageWrap"><canvas id="game"></canvas><div class="stage-overlay" id="stageOverlay"></div></div>
            <div class="stage-controls">
              <button class="btn btn-primary" id="runBtn">${icon('play')} Запустить</button>
              <button class="btn btn-secondary" id="stepBtn">${icon('step-forward')} Шаг</button>
              <button class="btn btn-secondary" id="resetBtn">${icon('rotate-ccw')} Сброс</button>
              <div class="speed-control">${icon('timer')} <input type="range" id="speedRange" min="80" max="800" step="40" value="${900 - state.speed}"> <span id="speedLabel">скорость</span></div>
            </div>
            <div class="log" id="log"><div class="log-line">Готов к запуску. Собери программу из блоков →</div></div>
          </section>
          <section class="code-panel">
            <div class="code-head">
              <span class="ch-title">${icon('blocks')} Программа</span>
              <span class="py-badge" id="pyBadge">Python</span>
              <span class="spacer"></span>
              <button class="icon-btn" id="undoBtn" title="Отменить">${icon('rotate-ccw')}</button>
              <button class="icon-btn" id="clearBtn" title="Очистить">${icon('trash-2')}</button>
              <button class="btn btn-ghost" id="pythonToggle">${icon('code-2')} Python</button>
            </div>
            <div class="code-body">
              <div class="palette" id="palette"></div>
              <div class="blockly-wrap"><div id="blockly"></div></div>
            </div>
            <div class="python-view" id="pythonView" hidden><pre><code id="pythonCode"></code></pre></div>
          </section>
        </div>
        <div class="ed-bottom">
          <div class="hint-box">${icon('lightbulb')} <span id="hintText">${m.story || 'Перетащи блоки из библиотеки на поле или нажми на блок, чтобы добавить его в конец программы.'}</span></div>
          ${sandbox ? '' : `<div class="star-criteria">${icon('star')} 3★: используй ${m.required.map((r) => CK.BLOCK_LABELS[r] || r).join(', ') || 'любые блоки'} и ≤ ${m.par + 2} блоков</div>`}
          <div class="block-count" id="blockCount">Блоков: 0</div>
          ${sandbox ? '' : `<button class="btn btn-ghost" id="hintBtn">${icon('lightbulb')} Подсказка</button>`}
        </div>
      </div>`;

    // renderer
    if (state.renderer) state.renderer.stop();
    state.renderer = new window.CKRenderer($('#game'));
    state.world = new E.World(m);
    state.renderer.setWorld(state.world.snapshot(), m.theme, track ? track.mascot : 'cat');
    state.renderer.start();
    updateHUD();

    // blockly
    B.inject($('#blockly'), onBlocksChanged);
    B.renderPalette($('#palette'), m.allowed, () => {});
    // загрузить сохранённую программу
    const savedKey = 'ck_blocks_' + m.id;
    try {
      const saved = localStorage.getItem(savedKey);
      if (saved) B.load(JSON.parse(saved)); else B.clear();
    } catch (e) { B.clear(); }
    onBlocksChanged();
    requestAnimationFrame(() => B.resize());

    // события
    $('#edBack').addEventListener('click', () => { stopRun(); goModules(); });
    $$('.mission-chips button').forEach((b) => b.addEventListener('click', () => openEditor(m.track, m.module, Number(b.dataset.mi))));
    $('#runBtn').addEventListener('click', () => { if (state.running) stopRun(); else startRun(false); });
    $('#stepBtn').addEventListener('click', () => { if (!state.running) startRun(true); else if (state.stepGate) { const g = state.stepGate; state.stepGate = null; g(); } });
    $('#resetBtn').addEventListener('click', resetWorld);
    $('#speedRange').addEventListener('input', (e) => { state.speed = 900 - Number(e.target.value); });
    $('#undoBtn').addEventListener('click', () => B.undo());
    $('#clearBtn').addEventListener('click', () => { B.clear(); onBlocksChanged(); });
    $('#pythonToggle').addEventListener('click', () => { state.showPython = !state.showPython; $('#pythonView').hidden = !state.showPython; updatePythonView(); });
    if (!sandbox) {
      let hintIdx = 0;
      $('#hintBtn').addEventListener('click', () => {
        if (!m.hints.length) { toast('Подсказок пока нет'); return; }
        $('#hintText').textContent = m.hints[hintIdx % m.hints.length]; hintIdx++;
      });
    }
    if (sandbox) initSandboxTools();
    initWorker();
    updatePyBadge();
    updateControls();
  }

  function onBlocksChanged() {
    if (!state.mission) return;
    const ast = B.getAST();
    const count = E.countBlocks(ast);
    const bc = $('#blockCount'); if (bc) bc.textContent = 'Блоков: ' + count;
    try { localStorage.setItem('ck_blocks_' + state.mission.id, JSON.stringify(B.save())); } catch (e) {}
    if (state.showPython) updatePythonView();
  }

  function updatePythonView() {
    const el = $('#pythonCode'); if (!el) return;
    const code = E.generatePython(B.getAST(), state.mission);
    el.innerHTML = highlightPython(code);
  }
  function highlightPython(code) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const re = /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(await|async|def|for|while|if|else|in|range|not|and|or|pass|return|len)\b|\b(\d+)\b|\b(game)\b/g;
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="str">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="kw">' + esc(m[3]) + '</span>';
      else if (m[4]) out += '<span class="num">' + esc(m[4]) + '</span>';
      else if (m[5]) out += '<span class="fn">' + esc(m[5]) + '</span>';
      last = re.lastIndex;
    }
    out += esc(code.slice(last));
    return out;
  }

  function updateHUD() {
    const w = state.world; if (!w) return;
    const hud = $('#hud'); if (!hud) return;
    const s = w.snapshot();
    let varsHtml = '';
    const vk = Object.keys(s.vars); const lk = Object.keys(s.lists);
    if (vk.length || lk.length) {
      varsHtml = `<span class="hud-item vars">${icon('variable')} ` +
        vk.map((k) => `${k}=${s.vars[k]}`).join(' ') +
        (vk.length && lk.length ? ' · ' : '') +
        lk.map((k) => `${k}[${s.lists[k].length}]`).join(' ') + '</span>';
    }
    hud.innerHTML = `
      <span class="hud-item coins">${icon('gem')} ${s.collected}/${s.totalCoins}</span>
      <span class="hud-item energy">${icon('zap')} ${s.energy}</span>
      ${s.bossMaxHP ? `<span class="hud-item boss">${icon('swords')} Босс ${s.bossHP}/${s.bossMaxHP}</span>` : ''}
      <span class="hud-item">${icon('footprints')} ${s.steps}</span>
      ${varsHtml}`;
  }

  function addLog(msg, kind) {
    const log = $('#log'); if (!log) return;
    const line = document.createElement('div');
    line.className = 'log-line ' + (kind === 'fail' ? 'err' : kind === 'coin' || kind === 'bossdown' ? 'ok' : '');
    line.textContent = msg;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
    while (log.children.length > 40) log.removeChild(log.firstChild);
  }
  function clearLog() { const log = $('#log'); if (log) log.innerHTML = ''; }

  function showBubble(text) {
    const ov = $('#stageOverlay'); if (!ov) return;
    const b = document.createElement('div'); b.className = 'stage-bubble'; b.textContent = text;
    ov.appendChild(b);
    setTimeout(() => b.remove(), 1600);
  }

  function updateControls() {
    const run = $('#runBtn'), step = $('#stepBtn');
    if (!run) return;
    if (state.running) { run.className = 'btn btn-stop'; run.innerHTML = icon('pause') + ' Стоп'; }
    else { run.className = 'btn btn-primary'; run.innerHTML = icon('play') + ' Запустить'; }
    step.disabled = false;
    step.innerHTML = icon('step-forward') + (state.running && state.stepMode ? ' Далее' : ' Шаг');
  }

  function resetWorld() {
    stopRun();
    state.world.reset();
    state.renderer.setWorld(state.world.snapshot(), state.mission.theme, (CK.TRACKS.find((t) => t.id === state.mission.track) || {}).mascot || 'cat');
    $('#stageOverlay').innerHTML = '';
    updateHUD(); clearLog(); addLog('Мир сброшен. Герой на старте.');
  }

  // ---------------- анимация ----------------
  function tweenPlayer(from, to, dir, ms) {
    return new Promise((resolve) => {
      const start = performance.now();
      const st = state.renderer.state;
      const step = (now) => {
        const t = Math.min(1, (now - start) / ms);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        st.player.x = from.x + (to.x - from.x) * e;
        st.player.y = from.y + (to.y - from.y) * e;
        st.player.dir = dir;
        if (t < 1) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
  }
  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
  function waitForStep() { return new Promise((r) => { state.stepGate = r; updateControls(); }); }

  async function animateAction(name, old, res) {
    const w = state.world, st = state.renderer.state;
    const dur = Math.max(60, state.speed);
    if (name === 'move') {
      st.player.dir = w.player.dir;
      if (res.event === 'bump') { await sleep(dur * 0.4); }
      else await tweenPlayer(old, w.player, w.player.dir, dur);
    } else if (name === 'turn_left' || name === 'turn_right') {
      st.player.dir = w.player.dir; await sleep(dur * 0.4);
    } else if (name === 'attack') {
      const c = state.renderer.cellCenter(w.player.x, w.player.y);
      state.renderer.spawn('attack', c.x, c.y);
      await sleep(dur * 0.6);
    } else if (name === 'shield') { st.shield = w.shield; await sleep(dur * 0.4); }
    else if (name === 'say') { await sleep(dur * 0.5); }
    else { await sleep(dur * 0.4); }
    st.player.x = w.player.x; st.player.y = w.player.y; st.player.dir = w.player.dir;
    st.shield = w.shield; st.energy = w.energy; st.bossHP = w.bossHP;
    st.coins = Array.from(w.coinCells); st.collected = w.collected; st.steps = w.steps;
  }

  const SENSORS = ['wall_ahead', 'coin_ahead', 'hazard_ahead', 'at_goal', 'boss_ahead', 'item_ahead', 'energy', 'score', 'steps'];
  async function handleCommand(name, args) {
    const w = state.world;
    if (w.status === 'success' || w.status === 'fail') return { ok: false, status: w.status };
    if (name === 'track') { w.track(args.name, args.value); updateHUD(); return args.value; }
    if (SENSORS.includes(name)) { return w.sensor(name); }
    const old = { x: w.player.x, y: w.player.y };
    const res = w.command(name, args);
    await animateAction(name, old, res);
    updateHUD();
    if (res.message) addLog(res.message, res.event);
    if (res.event && res.event !== 'move' && res.event !== 'turn') {
      const c = state.renderer.cellCenter(w.player.x, w.player.y);
      state.renderer.spawn(res.event, c.x, c.y);
      if (res.event === 'coin') state.renderer.float('+10', c.x, c.y - 14, '#fbbf24');
      if (res.event === 'bossdown') state.renderer.float('BOSS DOWN!', c.x, c.y - 20, '#a855f7');
    }
    if (name === 'say') showBubble(args.text);
    playSound(res.event);
    if (w.status === 'success') { await finishRun('success'); }
    else if (w.status === 'fail') { await finishRun('fail'); }
    else if (state.stepMode) { await waitForStep(); }
    return res;
  }

  // ---------------- запуск ----------------
  function startRun(stepMode) {
    const ast = B.getAST();
    if (!ast.length) { toast('Сначала собери программу из блоков!', 'err'); return; }
    stopRun();
    state.world.reset();
    state.renderer.setWorld(state.world.snapshot(), state.mission.theme, (CK.TRACKS.find((t) => t.id === state.mission.track) || {}).mascot || 'cat');
    $('#stageOverlay').innerHTML = '';
    updateHUD(); clearLog();
    state.running = true; state.stepMode = stepMode; state.stepGate = null;
    updateControls();
    addLog(stepMode ? 'Пошаговый режим. Нажми «Далее» после каждого действия.' : 'Запуск программы…');
    state.runId++;
    const runId = state.runId;
    if (state.workerReady && !state.pyodideFailed) {
      const code = E.generatePython(ast, state.mission);
      addLog('Python 3.12 выполняет программу…');
      state.worker.postMessage({ type: 'run', code, run: runId });
      state.watchdog = setTimeout(() => { if (state.running && state.runId === runId) { addLog('Программа слишком долго выполняется. Остановлено.', 'fail'); stopRun(); toast('Остановлено: проверь циклы', 'err'); } }, 30000);
    } else {
      E.runAST(ast, state.world, { exec: handleCommand, delay: () => Promise.resolve(), track: () => updateHUD() })
        .then(() => { if (state.running && state.runId === runId) finishRun(state.world.status === 'success' ? 'success' : state.world.status === 'fail' ? 'fail' : 'incomplete'); })
        .catch((e) => { addLog('Ошибка: ' + e.message, 'fail'); if (state.running) finishRun('fail'); });
    }
  }

  function stopRun() {
    if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = null; }
    if (state.stepGate) { const g = state.stepGate; state.stepGate = null; g(); }
    if (state.running && state.worker) { try { state.worker.postMessage({ type: 'abort' }); } catch (e) {} }
    state.running = false; state.stepMode = false;
    updateControls();
  }

  async function finishRun(result) {
    if (!state.running) return;
    state.running = false;
    if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = null; }
    if (state.stepGate) { const g = state.stepGate; state.stepGate = null; g(); }
    if (state.worker) { try { state.worker.postMessage({ type: 'abort' }); } catch (e) {} }
    updateControls();
    const w = state.world;
    if (result === 'success') {
      successSound();
      const c = state.renderer.cellCenter(w.player.x, w.player.y);
      for (let i = 0; i < 4; i++) setTimeout(() => state.renderer.spawn('bossdown', c.x + (Math.random() - 0.5) * 60, c.y + (Math.random() - 0.5) * 60), i * 120);
      if (!state.sandbox) {
        const ast = B.getAST();
        const used = E.usedTypes(ast);
        const count = E.countBlocks(ast);
        const reqOk = state.mission.required.every((r) => used.has(r));
        let stars = 1;
        if (reqOk && count <= state.mission.par + 2) stars = 3;
        else if (reqOk || count <= state.mission.par * 2) stars = 2;
        const prev = state.progress.stars[state.mission.id] || 0;
        const first = prev === 0;
        const gained = stars * 50 + (first ? 100 : 0);
        if (stars > prev) state.progress.stars[state.mission.id] = stars;
        state.progress.xp += gained;
        saveProgress(); updateXP();
        showSuccessModal(stars, gained, first);
      } else {
        showStageStatus('success', 'Получилось!', 'Твоя мини-игра пройдена. 🎉');
        toast('Мини-игра пройдена!', 'ok');
      }
    } else if (result === 'fail') {
      playSound('fail');
      showStageStatus('fail', 'Не вышло', w.message || 'Попробуй ещё раз!');
      addLog(w.message || 'Ошибка', 'fail');
    } else {
      showStageStatus('fail', 'Цель не достигнута', 'Программа закончилась, но герой не дошёл до портала. Добавь команды!');
    }
  }

  function showStageStatus(kind, title, text) {
    const ov = $('#stageOverlay'); if (!ov) return;
    ov.innerHTML = `<div class="stage-status ${kind}"><div class="ss-box"><h3>${title}</h3><p style="color:var(--muted);margin-bottom:14px">${text}</p><button class="btn btn-secondary" id="ssClose">${icon('rotate-ccw')} Ещё раз</button></div></div>`;
    $('#ssClose').addEventListener('click', () => { ov.innerHTML = ''; resetWorld(); });
  }

  function showSuccessModal(stars, gained, first) {
    const m = state.mission;
    const next = getMission(m.track, m.module, m.index + 1);
    const nextMod = !next && m.module < 5 ? getMission(m.track, m.module + 1, 1) : null;
    const mBtn = modal(`
      <button class="icon-btn close-x" id="mClose">${icon('x')}</button>
      <h2>Миссия пройдена!</h2>
      <p>${m.title}</p>
      <div class="stars-big">${[1, 2, 3].map((s) => icon('star', s <= stars ? 'lit' : '')).join('')}</div>
      <div class="xp-gain">+${gained} XP ${first ? '· первый раз! 🔥' : ''}</div>
      <div class="modal-btns">
        <button class="btn btn-secondary" id="mRetry">${icon('rotate-ccw')} Повторить</button>
        ${next ? `<button class="btn btn-primary" id="mNext">Следующая миссия ${icon('chevron-right')}</button>` :
          nextMod ? `<button class="btn btn-primary" id="mNextMod">Следующий модуль ${icon('chevron-right')}</button>` :
          `<button class="btn btn-primary" id="mModules">${icon('map')} К модулям</button>`}
      </div>`, 'success');
    $('#mClose').addEventListener('click', closeModal);
    $('#mRetry').addEventListener('click', () => { closeModal(); resetWorld(); });
    if (next) $('#mNext').addEventListener('click', () => { closeModal(); openEditor(m.track, m.module, m.index + 1); });
    if (nextMod) $('#mNextMod').addEventListener('click', () => { closeModal(); openEditor(m.track, m.module + 1, 1); });
    if ($('#mModules')) $('#mModules').addEventListener('click', () => { closeModal(); goModules(); });
  }

  // ---------------- Python worker ----------------
  function initWorker() {
    if (state.worker || state.workerLoading || state.pyodideFailed) { updatePyBadge(); return; }
    state.workerLoading = true; updatePyBadge();
    try {
      const w = new Worker('js/python-worker.js');
      state.worker = w;
      w.onmessage = (ev) => {
        const msg = ev.data;
        if (msg.type === 'ready') { state.workerReady = true; state.workerLoading = false; updatePyBadge(); }
        else if (msg.type === 'init-error') { state.workerLoading = false; state.pyodideFailed = true; state.workerReady = false; updatePyBadge(); addLog('Python-движок недоступен, используем режим блоков.'); }
        else if (msg.type === 'cmd') {
          if (msg.run !== state.runId || !state.running) { w.postMessage({ type: 'cmd-result', id: msg.id, result: { ok: false } }); return; }
          handleCommand(msg.name, msg.args).then((result) => { w.postMessage({ type: 'cmd-result', id: msg.id, result }); });
        }
        else if (msg.type === 'done') { if (msg.run === state.runId && state.running) finishRun(state.world.status === 'success' ? 'success' : state.world.status === 'fail' ? 'fail' : 'incomplete'); }
        else if (msg.type === 'error') { if (msg.run === state.runId) { addLog('Python: ' + msg.message, 'fail'); if (state.running) finishRun('fail'); } }
        else if (msg.type === 'log') { addLog('print: ' + msg.text); }
      };
      w.onerror = () => { state.workerLoading = false; state.pyodideFailed = true; state.workerReady = false; updatePyBadge(); };
    } catch (e) { state.workerLoading = false; state.pyodideFailed = true; updatePyBadge(); }
  }
  function updatePyBadge() {
    const b = $('#pyBadge'); if (!b) return;
    if (state.workerReady) { b.textContent = 'Python 3.12 ✓'; b.className = 'py-badge ready'; }
    else if (state.workerLoading) { b.textContent = 'Python…'; b.className = 'py-badge loading'; }
    else if (state.pyodideFailed) { b.textContent = 'Режим блоков'; b.className = 'py-badge'; }
    else { b.textContent = 'Python'; b.className = 'py-badge'; }
  }

  // ---------------- песочница ----------------
  function initSandboxTools() {
    const canvas = $('#game');
    $$('#sandboxTools .tool-btn[data-tool]').forEach((b) => b.addEventListener('click', () => {
      state.sandboxTool = b.dataset.tool;
      $$('#sandboxTools .tool-btn[data-tool]').forEach((x) => x.classList.toggle('active', x === b));
    }));
    $('#saveMap').addEventListener('click', () => { state.progress.custom = state.mission.map.slice(); saveProgress(); toast('Карта сохранена!', 'ok'); });
    $('#clearMap').addEventListener('click', () => {
      const map = state.mission.map.map((r, y) => r.split('').map((c, x) => (y === 0 || y === state.mission.map.length - 1 || x === 0 || x === r.length - 1) ? '#' : '.').join(''));
      map[1] = map[1].slice(0, 1) + 'S' + map[1].slice(2);
      const lh = map.length - 2, lw = map[0].length - 2;
      map[lh] = map[lh].slice(0, lw) + 'G' + map[lh].slice(lw + 1);
      state.mission.map = map; state.mission.bossHP = 0;
      resetWorld(); toast('Карта очищена');
    });
    let painting = false;
    const paint = (e) => {
      if (state.running) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left), y = (e.clientY - rect.top);
      const L = state.renderer.layout(); if (!L) return;
      const cx = Math.floor((x - L.ox) / L.cell), cy = Math.floor((y - L.oy) / L.cell);
      if (cx < 0 || cy < 0 || cx >= state.mission.map[0].length || cy >= state.mission.map.length) return;
      const rows = state.mission.map.map((r) => r.split(''));
      const tool = state.sandboxTool;
      const ch = { wall: '#', floor: '.', coin: 'c', hazard: 'h', start: 'S', goal: 'G', boss: 'B' }[tool] || '.';
      if (tool === 'start' || tool === 'goal') {
        for (let yy = 0; yy < rows.length; yy++) for (let xx = 0; xx < rows[yy].length; xx++) if (rows[yy][xx] === ch) rows[yy][xx] = '.';
      }
      rows[cy][cx] = ch;
      state.mission.map = rows.map((r) => r.join(''));
      state.mission.bossHP = (state.mission.map.join('').match(/B/g) || []).length ? 3 : 0;
      state.world = new E.World(state.mission);
      state.renderer.setWorld(state.world.snapshot(), state.mission.theme, 'cat');
      updateHUD();
    };
    canvas.addEventListener('pointerdown', (e) => { painting = true; paint(e); });
    canvas.addEventListener('pointermove', (e) => { if (painting) paint(e); });
    window.addEventListener('pointerup', () => { painting = false; });
    canvas.style.cursor = 'crosshair';
  }

  // ---------------- помощь ----------------
  function showHelp() {
    modal(`
      <button class="icon-btn close-x" id="mClose">${icon('x')}</button>
      <h2>Как играть</h2>
      <div class="help-content">
        <h3>🎯 Цель</h3><p>Собери программу из блоков, чтобы герой дошёл до портала, собрал кристаллы и победил босса.</p>
        <h3>🧩 Блоки</h3>
        <ul>
          <li><b>Нажми</b> на блок в библиотеке — он добавится в конец программы (или внутрь выбранного блока).</li>
          <li><b>Перетащи</b> блок из библиотеки на поле — он встанет в нужное место.</li>
          <li>Блоки на поле можно <b>перетаскивать</b>, соединять и вкладывать друг в друга (циклы, условия).</li>
          <li>Удалить блок: перетащи его в корзину 🗑 или выдели и нажми <kbd>Delete</kbd>.</li>
        </ul>
        <h3>▶ Запуск</h3>
        <ul><li><b>Запустить</b> — выполнить всю программу.</li><li><b>Шаг</b> — пошаговый режим: каждое действие по кнопке «Далее».</li><li><b>Сброс</b> — вернуть героя на старт.</li></ul>
        <h3>🐍 Python</h3><p>Кнопка <b>Python</b> показывает настоящий код, который генерируется из блоков. Он выполняется в браузере (Pyodide). Если Python недоступен, работает встроенный режим блоков.</p>
        <h3>⭐ Звёзды</h3><p>3 звезды — если использованы нужные блоки и программа короткая. Чем эффективнее код, тем больше XP!</p>
        <h3>📱 Устройства</h3><p>Работает на телефоне, планшете и ПК. На телефоне удобно добавлять блоки нажатием.</p>
      </div>
      <div class="modal-btns" style="margin-top:16px"><button class="btn btn-primary" id="mOk">Понятно!</button></div>`);
    $('#mClose').addEventListener('click', closeModal);
    $('#mOk').addEventListener('click', closeModal);
  }

  // ---------------- resize ----------------
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (state.renderer) state.renderer.resize(); B.resize(); }, 150);
  });

  // ---------------- старт ----------------
  updateSoundBtn(); updateXP();
  renderHome();
})();
