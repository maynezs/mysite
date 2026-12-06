'use strict';
/* ===== Универсальный помощник по информатике ===== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const state = {
  currentClass: null,
  currentTopic: null,
  currentSection: null,
  currentTasks: [],
  answers: {},
  progress: { completed: 0, correct: 0, incorrect: 0, total: 0, answered: new Set() },
  theme: localStorage.getItem('theme') || 'dark',
  sound: localStorage.getItem('sound') !== 'off',
  customTasks: JSON.parse(localStorage.getItem('customTasks') || '[]'),
  best: JSON.parse(localStorage.getItem('bestResults') || '{}'),
  board: { color: '#FF4D4D', size: 2, lineMode: false, eraser: false, drawing: false, lastX: 0, lastY: 0, startX: 0, startY: 0, snapshot: null, undo: [] },
  control: { mode: 'test', tasks: [], answers: {}, startTime: null, timer: null, elapsed: 0, results: null, sectionTitle: '', topicId: '' }
};

/* ===== Звук (WebAudio, включён по умолчанию, глобальный mute) ===== */
const Sound = {
  ctx: null,
  ensure() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, dur, type = 'sine', vol = 0.07, when = 0) {
    if (!state.sound) return; this.ensure(); if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  click() { this.tone(660, 0.06, 'triangle', 0.04); },
  correct() { this.tone(523, 0.12, 'sine'); this.tone(784, 0.18, 'sine', 0.07, 0.1); },
  wrong() { this.tone(180, 0.25, 'square', 0.05); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, 'sine', 0.08, i * 0.12)); },
  flip() { this.tone(440, 0.05, 'triangle', 0.03); }
};

/* ===== Тосты ===== */
function toast(msg, type = 'info', action) {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `<span>${msg}</span>`;
  if (action) {
    const b = document.createElement('button');
    b.className = 'toast-action'; b.textContent = action.label;
    b.onclick = () => { action.fn(); dismiss(); };
    el.appendChild(b);
  }
  $('#toast-container').appendChild(el);
  const dismiss = () => { el.classList.add('leaving'); setTimeout(() => el.remove(), 300); };
  setTimeout(dismiss, action ? 6000 : 3200);
}

/* ===== Диалог подтверждения ===== */
function confirmDialog(text) {
  return new Promise(resolve => {
    const modal = $('#modal-confirm');
    $('#confirm-text').textContent = text;
    modal.classList.add('active');
    const done = v => { modal.classList.remove('active'); $('#confirm-ok').onclick = $('#confirm-cancel').onclick = null; resolve(v); };
    $('#confirm-ok').onclick = () => done(true);
    $('#confirm-cancel').onclick = () => done(false);
  });
}

/* ===== Тема и звук ===== */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme); state.theme = theme;
  $('#btn-theme').textContent = theme === 'dark' ? '🌙' : '☀️';
}
function applySound() {
  localStorage.setItem('sound', state.sound ? 'on' : 'off');
  const b = $('#btn-sound');
  b.textContent = state.sound ? '🔊' : '🔇';
  b.classList.toggle('muted', !state.sound);
  b.title = state.sound ? 'Звук включён' : 'Звук выключен';
}

/* ===== Экраны ===== */
async function showScreen(name) {
  if (state.control.timer && name !== 'control' && name !== 'results') {
    const ok = await confirmDialog('Работа ещё идёт. Покинуть страницу? Результаты будут потеряны.');
    if (!ok) return;
    stopTimer();
  }
  $$('.screen').forEach(s => s.classList.remove('active'));
  const target = $('#screen-' + name);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0 });
  if (name === 'class') { state.currentClass = null; state.currentTopic = null; }
}

/* ===== Классы ===== */
function renderClasses() {
  const grid = $('#class-grid'); grid.innerHTML = '';
  const emojis = { 5: '🌱', 6: '🚀', 7: '⚡', 8: '🔬' };
  [5, 6, 7, 8].forEach(n => {
    const data = APP_DATA[n];
    if (n === 8 && !data) return;
    const btn = document.createElement('button');
    btn.className = 'class-card' + (data ? '' : ' disabled');
    btn.dataset.class = n;
    let meta = 'Скоро';
    if (data) {
      const topics = data.sections.reduce((a, s) => a + s.topics.length, 0);
      const tasks = data.sections.reduce((a, s) => a + s.topics.reduce((b, t) => b + countTasks(t), 0), 0);
      meta = `${topics} тем · ${tasks} заданий`;
    }
    btn.innerHTML = `<span class="class-emoji">${emojis[n]}</span>${n} класс<span class="class-meta">${meta}</span>${data ? '' : '<span class="soon-badge">скоро</span>'}`;
    if (data) btn.addEventListener('click', () => { Sound.click(); state.currentClass = n; renderThemes(); showScreen('themes'); });
    grid.appendChild(btn);
  });
}
function countTasks(topic) {
  return ['easy', 'medium', 'hard'].reduce((a, l) => a + (topic.tasks[l] || []).length, 0)
    + state.customTasks.filter(t => t.topicId === topic.id).length;
}

/* ===== Темы ===== */
function renderThemes(filter = '') {
  const container = $('#themes-list'); container.innerHTML = '';
  const data = APP_DATA[state.currentClass]; if (!data) return;
  $('#themes-title').textContent = `${state.currentClass} класс — выберите тему`;
  const q = filter.trim().toLowerCase();
  let found = 0;
  data.sections.forEach(section => {
    const topics = section.topics.filter(t => !q || t.title.toLowerCase().includes(q) || section.title.toLowerCase().includes(q));
    if (!topics.length) return;
    found += topics.length;
    const sec = document.createElement('div'); sec.className = 'theme-section';
    const header = document.createElement('div'); header.className = 'theme-section-header';
    header.innerHTML = `<span>${section.title}</span><span class="chev">▼</span>`;
    const list = document.createElement('div'); list.className = 'theme-topics';
    topics.forEach(topic => {
      const item = document.createElement('div'); item.className = 'topic-item';
      const best = state.best['test:' + topic.id];
      item.innerHTML = `<span>${topic.title}</span>${best !== undefined ? `<span class="topic-badge">🏆 ${best}%</span>` : ''}`;
      item.addEventListener('click', () => { Sound.flip(); openTopic(topic, section); });
      list.appendChild(item);
    });
    header.addEventListener('click', () => { Sound.flip(); sec.classList.toggle('collapsed'); });
    sec.appendChild(header); sec.appendChild(list); container.appendChild(sec);
  });
  if (!found) container.innerHTML = '<div class="themes-empty">Ничего не найдено. Попробуйте другой запрос.</div>';
}
function openTopic(topic, section) {
  state.currentTopic = topic;
  state.currentSection = section || findSection(topic);
  $('#tasks-title').textContent = topic.title;
  generateTasks();
  showScreen('tasks');
}
function findSection(topic) {
  const data = APP_DATA[state.currentClass];
  return data ? data.sections.find(s => s.topics.some(t => t.id === topic.id)) : null;
}

/* ===== Сбор и выборка заданий ===== */
function collectTopicTasks(topic) {
  const all = { easy: [...(topic.tasks.easy || [])], medium: [...(topic.tasks.medium || [])], hard: [...(topic.tasks.hard || [])] };
  state.customTasks.filter(t => t.topicId === topic.id).forEach(t => { if (all[t.level]) all[t.level].push(t); });
  return all;
}
function collectSectionTasks(section) {
  const all = { easy: [], medium: [], hard: [] };
  section.topics.forEach(t => {
    const tt = collectTopicTasks(t);
    all.easy.push(...tt.easy); all.medium.push(...tt.medium); all.hard.push(...tt.hard);
  });
  return all;
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pickRandom(arr, n) { return shuffle(arr).slice(0, n); }
function selectRandomTasks(all, e, m, h) {
  return [...pickRandom(all.easy, e), ...pickRandom(all.medium, m), ...pickRandom(all.hard, h)];
}

/* ===== Практика ===== */
function generateTasks() {
  const topic = state.currentTopic; if (!topic) return;
  const all = collectTopicTasks(topic);
  state.currentTasks = selectRandomTasks(all, 4, 4, 2);
  state.answers = {};
  renderPractice();
  resetProgress();
}
function resetProgress() {
  state.progress = { completed: 0, correct: 0, incorrect: 0, total: state.currentTasks.length, answered: new Set() };
  updateProgressUI();
}
function updateProgressUI() {
  const p = state.progress;
  $('#progress-fill').style.width = (p.total ? p.completed / p.total * 100 : 0) + '%';
  [['#progress-completed', `${p.completed} / ${p.total}`], ['#progress-correct', `✅ ${p.correct}`], ['#progress-incorrect', `❌ ${p.incorrect}`]].forEach(([sel, txt]) => {
    const el = $(sel); el.textContent = txt; el.classList.remove('updated'); void el.offsetWidth; el.classList.add('updated');
  });
}
function recordAnswer(index, isCorrect, card) {
  if (state.progress.answered.has(index)) return;
  state.progress.answered.add(index);
  state.progress.completed++;
  isCorrect ? state.progress.correct++ : state.progress.incorrect++;
  updateProgressUI();
  card.classList.remove('answered-correct', 'answered-incorrect'); void card.offsetWidth;
  card.classList.add(isCorrect ? 'answered-correct' : 'answered-incorrect');
  if (state.progress.completed === state.progress.total) {
    const pct = Math.round(state.progress.correct / state.progress.total * 100);
    setTimeout(() => {
      if (pct === 100) { Sound.win(); confetti(); toast('🏆 ИДЕАЛЬНО! Все 10 заданий верно!', 'success'); }
      else if (pct >= 80) { Sound.win(); toast(`⭐ Отличный результат: ${pct}%`, 'success'); }
      else if (pct >= 60) toast(`👍 Хороший результат: ${pct}%`, 'info');
      else toast(`📚 Результат: ${pct}%. Стоит повторить тему.`, 'error');
    }, 450);
  }
}
function renderPractice() {
  const container = $('#tasks-container'); container.innerHTML = '';
  state.currentTasks.forEach((task, i) => {
    const card = document.createElement('div');
    card.className = 'task-card'; card.dataset.index = i;
    card.style.animationDelay = (i * 0.04) + 's';
    card.innerHTML = taskHeaderHTML(task, i);
    const body = buildTaskBody(task, i, state.answers);
    const checkBtn = document.createElement('button');
    checkBtn.className = 'btn btn-primary'; checkBtn.textContent = 'Проверить'; checkBtn.style.marginTop = '12px';
    checkBtn.addEventListener('click', () => checkPractice(i, task, card));
    body.appendChild(checkBtn);
    const solBtn = document.createElement('button');
    solBtn.className = 'btn-small'; solBtn.textContent = '👁 Решение'; solBtn.style.margin = '12px 0 0 8px';
    solBtn.addEventListener('click', () => { Sound.flip(); card.querySelector('.task-solution').classList.toggle('visible'); });
    body.appendChild(solBtn);
    card.appendChild(body);
    const fb = document.createElement('div'); fb.className = 'task-feedback'; card.appendChild(fb);
    const sol = document.createElement('div'); sol.className = 'task-solution';
    sol.textContent = task.solution || 'Решение не указано.'; card.appendChild(sol);
    container.appendChild(card);
  });
}
function taskHeaderHTML(task, i) {
  const lvl = { easy: 'Простое', medium: 'Среднее', hard: 'Сложное' }[task.level] || task.level;
  return `<div class="task-header"><span class="task-level ${task.level}">${lvl}</span><span class="task-num">#${i + 1}</span></div><div class="task-question">${task.question}</div>`;
}
function checkPractice(i, task, card) {
  const fb = card.querySelector('.task-feedback');
  const ok = evaluate(task, state.answers[i]);
  if (ok) { fb.textContent = '✅ Верно!'; fb.className = 'task-feedback correct'; Sound.correct(); }
  else {
    fb.textContent = '❌ Неверно. Правильный ответ: ' + correctAnswerText(task);
    fb.className = 'task-feedback incorrect'; Sound.wrong();
  }
  card.querySelector('.task-solution').classList.add('visible');
  recordAnswer(i, ok, card);
}

/* ===== Единая проверка ответа ===== */
const norm = s => String(s ?? '').trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
function evaluate(task, ans) {
  if (ans === undefined || ans === null || ans === '') return false;
  switch (task.type) {
    case 'choice': case 'input': return norm(ans) === norm(task.answer);
    case 'truefalse': return ans === task.answer;
    case 'order': return Array.isArray(ans) && JSON.stringify(ans.map(norm)) === JSON.stringify(task.correct.map(norm));
    case 'match': return typeof ans === 'object' && ans.matched === ans.total;
    case 'categorize': return task.items.every(it => ans[it.text] === it.cat);
    default: return false;
  }
}
function correctAnswerText(task) {
  switch (task.type) {
    case 'choice': case 'input': return task.answer;
    case 'truefalse': return task.answer ? 'Верно' : 'Неверно';
    case 'order': return task.correct.join(' → ');
    case 'match': return task.pairs.map(p => `${p.left} ↔ ${p.right}`).join('; ');
    case 'categorize': return task.items.map(it => `${it.text} → ${it.cat}`).join('; ');
    default: return '—';
  }
}
function userAnswerText(task, ans) {
  if (ans === undefined || ans === null || ans === '') return '—';
  if (typeof ans === 'boolean') return ans ? 'Верно' : 'Неверно';
  if (Array.isArray(ans)) return ans.join(' → ');
  if (task.type === 'match') return `Сопоставлено ${ans.matched} из ${ans.total} пар`;
  if (typeof ans === 'object') {
    const entries = Object.entries(ans);
    return entries.length ? entries.map(([k, v]) => `${k} → ${v}`).join('; ') : '—';
  }
  return String(ans);
}

/* ===== Конструктор тела задания (общий для практики и работ) ===== */
function buildTaskBody(task, index, answers) {
  const body = document.createElement('div'); body.className = 'task-body';
  if (task.type === 'choice') {
    const wrap = document.createElement('div'); wrap.className = 'task-choices';
    task.options.forEach(opt => {
      const b = document.createElement('button'); b.className = 'choice-btn'; b.textContent = opt;
      b.addEventListener('click', () => {
        Sound.click();
        wrap.querySelectorAll('.choice-btn').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected'); answers[index] = opt;
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
  } else if (task.type === 'input') {
    const group = document.createElement('div'); group.className = 'task-input-group';
    const inp = document.createElement('input');
    inp.type = 'text'; inp.className = 'task-input'; inp.placeholder = 'Введите ответ...';
    inp.addEventListener('input', () => { answers[index] = inp.value; });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const btn = body.querySelector('.btn-primary'); if (btn) btn.click(); }
    });
    group.appendChild(inp); body.appendChild(group);
  } else if (task.type === 'truefalse') {
    const wrap = document.createElement('div'); wrap.className = 'game-truefalse';
    [[true, '✅ Верно', 'tf-true'], [false, '❌ Неверно', 'tf-false']].forEach(([val, label, cls]) => {
      const b = document.createElement('button'); b.className = 'tf-btn ' + cls; b.textContent = label;
      b.addEventListener('click', () => {
        Sound.click();
        wrap.querySelectorAll('.tf-btn').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected'); answers[index] = val;
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
  } else if (task.type === 'order') {
    let order = shuffle(task.items);
    if (JSON.stringify(order) === JSON.stringify(task.correct) && order.length > 1) order = shuffle(order);
    answers[index] = [...order];
    const list = document.createElement('ul'); list.className = 'game-order-list';
    const render = () => {
      list.innerHTML = '';
      order.forEach((text, i) => {
        const li = document.createElement('li'); li.className = 'game-order-item';
        li.innerHTML = `<span>${text}</span><div class="order-controls"><button class="move-up" ${i === 0 ? 'disabled' : ''}>▲</button><button class="move-down" ${i === order.length - 1 ? 'disabled' : ''}>▼</button></div>`;
        li.querySelector('.move-up').addEventListener('click', () => { if (i > 0) { Sound.flip(); [order[i], order[i - 1]] = [order[i - 1], order[i]]; answers[index] = [...order]; render(); } });
        li.querySelector('.move-down').addEventListener('click', () => { if (i < order.length - 1) { Sound.flip(); [order[i], order[i + 1]] = [order[i + 1], order[i]]; answers[index] = [...order]; render(); } });
        list.appendChild(li);
      });
    };
    render(); body.appendChild(list);
  } else if (task.type === 'match') {
    answers[index] = { matched: 0, total: task.pairs.length };
    const wrap = document.createElement('div'); wrap.className = 'game-match';
    const left = document.createElement('div'); left.className = 'match-col';
    const right = document.createElement('div'); right.className = 'match-col';
    task.pairs.forEach((p, i) => {
      const b = document.createElement('button'); b.className = 'match-btn left-btn'; b.textContent = p.left; b.dataset.idx = i; left.appendChild(b);
    });
    shuffle(task.pairs.map((p, i) => ({ text: p.right, idx: i }))).forEach(item => {
      const b = document.createElement('button'); b.className = 'match-btn right-btn'; b.textContent = item.text; b.dataset.idx = item.idx; right.appendChild(b);
    });
    let selected = null;
    wrap.addEventListener('click', e => {
      const b = e.target.closest('.match-btn'); if (!b) return;
      if (b.classList.contains('matched')) return;
      if (b.classList.contains('left-btn')) {
        Sound.click();
        left.querySelectorAll('.match-btn').forEach(x => x.classList.remove('selected'));
        if (selected === b) { selected = null; return; }
        b.classList.add('selected'); selected = b;
      } else if (selected) {
        if (selected.dataset.idx === b.dataset.idx) {
          Sound.correct();
          selected.classList.add('matched'); b.classList.add('matched');
          selected.classList.remove('selected'); selected = null;
          answers[index].matched++;
        } else {
          Sound.wrong();
          b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500);
        }
      }
    });
    wrap.appendChild(left); wrap.appendChild(right); body.appendChild(wrap);
  } else if (task.type === 'categorize') {
    answers[index] = {};
    const wrap = document.createElement('div'); wrap.className = 'game-categorize';
    const pool = document.createElement('div'); pool.className = 'cat-items-pool';
    shuffle(task.items).forEach(item => {
      const el = document.createElement('div'); el.className = 'cat-item'; el.textContent = item.text; el.dataset.cat = item.cat;
      el.addEventListener('click', e => {
        e.stopPropagation(); Sound.click();
        if (el.parentElement.classList.contains('cat-drop-zone')) {
          pool.appendChild(el); delete answers[index][el.textContent];
        } else {
          pool.querySelectorAll('.cat-item').forEach(x => x.classList.remove('selected'));
          el.classList.add('selected');
        }
      });
      pool.appendChild(el);
    });
    const bins = document.createElement('div'); bins.className = 'cat-bins';
    task.categories.forEach(cat => {
      const bin = document.createElement('div'); bin.className = 'cat-bin';
      const h = document.createElement('h4'); h.textContent = cat; bin.appendChild(h);
      const zone = document.createElement('div'); zone.className = 'cat-drop-zone'; bin.appendChild(zone);
      bin.addEventListener('click', () => {
        const sel = pool.querySelector('.cat-item.selected');
        if (sel) { Sound.flip(); sel.classList.remove('selected'); zone.appendChild(sel); answers[index][sel.textContent] = cat; }
      });
      bins.appendChild(bin);
    });
    wrap.appendChild(pool); wrap.appendChild(bins); body.appendChild(wrap);
  }
  return body;
}

/* ===== Проверочная и контрольная ===== */
function startTestWork() {
  const topic = state.currentTopic;
  if (!topic) { toast('Сначала выберите тему.', 'error'); return; }
  const all = collectTopicTasks(topic);
  if (all.easy.length < 4 || all.medium.length < 4 || all.hard.length < 2) {
    toast(`Недостаточно заданий: нужно 4/4/2, есть ${all.easy.length}/${all.medium.length}/${all.hard.length}.`, 'error'); return;
  }
  startAssessment('test', shuffle(selectRandomTasks(all, 4, 4, 2)), `Проверочная: ${topic.title}`);
}
function startControlWork() {
  const topic = state.currentTopic;
  if (!topic || !state.currentClass) { toast('Сначала выберите тему.', 'error'); return; }
  const section = findSection(topic);
  if (!section) { toast('Не удалось найти раздел.', 'error'); return; }
  const all = collectSectionTasks(section);
  if (all.easy.length < 8 || all.medium.length < 8 || all.hard.length < 4) {
    toast(`Недостаточно заданий в разделе: нужно 8/8/4, есть ${all.easy.length}/${all.medium.length}/${all.hard.length}.`, 'error'); return;
  }
  state.control.sectionTitle = section.title;
  startAssessment('control', shuffle(selectRandomTasks(all, 8, 8, 4)), `Контрольная: ${section.title}`);
}
function startAssessment(mode, tasks, title) {
  Sound.click();
  Object.assign(state.control, { mode, tasks, answers: {}, startTime: Date.now(), elapsed: 0, results: null, topicId: state.currentTopic ? state.currentTopic.id : '' });
  $('#control-title').textContent = title;
  $('#control-subtitle').textContent = mode === 'control' ? 'Контрольная работа по разделу · 20 заданий' : 'Проверочная работа по теме · 10 заданий';
  $('#control-total').textContent = tasks.length;
  const container = $('#control-container'); container.innerHTML = '';
  tasks.forEach((task, i) => {
    const card = document.createElement('div');
    card.className = 'task-card'; card.style.animationDelay = (i * 0.03) + 's';
    card.innerHTML = taskHeaderHTML(task, i);
    card.appendChild(buildTaskBody(task, i, state.control.answers));
    container.appendChild(card);
  });
  startTimer();
  showScreen('control');
}
function startTimer() {
  stopTimer();
  $('#control-timer').textContent = '00:00';
  state.control.timer = setInterval(() => {
    state.control.elapsed = Math.floor((Date.now() - state.control.startTime) / 1000);
    $('#control-timer').textContent = formatTime(state.control.elapsed);
  }, 1000);
}
function stopTimer() { if (state.control.timer) { clearInterval(state.control.timer); state.control.timer = null; } }
function formatTime(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
async function finishControlWork() {
  const c = state.control;
  const answeredCount = Object.keys(c.answers).filter(k => {
    const a = c.answers[k];
    if (a === '' || a === undefined) return false;
    if (typeof a === 'object' && !Array.isArray(a) && c.tasks[k] && c.tasks[k].type !== 'match' && Object.keys(a).length === 0) return false;
    return true;
  }).length;
  const unanswered = c.tasks.length - answeredCount;
  const msg = unanswered > 0 ? `Вы не ответили на ${unanswered} заданий. Завершить работу?` : 'Завершить работу и узнать результат?';
  if (!(await confirmDialog(msg))) return;
  stopTimer();
  let correct = 0;
  const review = c.tasks.map((task, i) => {
    const ans = c.answers[i];
    const ok = evaluate(task, ans);
    if (ok) correct++;
    return { task, userAnswer: ans, isCorrect: ok };
  });
  const total = c.tasks.length;
  const percent = Math.round(correct / total * 100);
  const grade = percent >= 90 ? 5 : percent >= 75 ? 4 : percent >= 50 ? 3 : 2;
  c.results = { correct, total, percent, grade, time: c.elapsed, review };
  const key = c.mode === 'test' ? 'test:' + c.topicId : 'control:' + c.sectionTitle;
  if (state.best[key] === undefined || percent > state.best[key]) {
    state.best[key] = percent;
    localStorage.setItem('bestResults', JSON.stringify(state.best));
  }
  renderResults();
  showScreen('results');
  if (grade >= 4) { Sound.win(); if (grade === 5) confetti(); } else Sound.flip();
}
function renderResults() {
  const r = state.control.results;
  const g = $('#results-grade');
  g.textContent = r.grade; g.className = 'results-grade-circle grade-' + r.grade;
  $('#results-correct').textContent = r.correct;
  $('#results-total').textContent = r.total;
  $('#results-percent').textContent = r.percent;
  $('#results-time').textContent = formatTime(r.time);
  const wrap = $('#results-review'); wrap.innerHTML = '';
  r.review.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'review-card ' + (item.isCorrect ? 'correct' : 'incorrect');
    card.innerHTML = `
      <div class="review-header"><span>№${i + 1} <span class="task-level ${item.task.level}" style="font-size:.68rem">${item.task.level}</span></span>
      <span class="review-status ${item.isCorrect ? 'correct' : 'incorrect'}">${item.isCorrect ? '✅ Верно' : '❌ Неверно'}</span></div>
      <div class="review-question">${item.task.question}</div>
      <div class="review-answers">
        <div class="your-answer">Ваш ответ: ${userAnswerText(item.task, item.userAnswer)}</div>
        ${item.isCorrect ? '' : `<div class="correct-answer">Правильный ответ: ${correctAnswerText(item.task)}</div>`}
      </div>
      <div class="review-solution">💡 ${item.task.solution || 'Решение не указано.'}</div>`;
    wrap.appendChild(card);
  });
}

/* ===== Конфетти ===== */
let confettiRAF = null;
function confetti() {
  const canvas = $('#confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  const colors = ['#4D79FF', '#4DFF7C', '#FFDE2A', '#FF4D4D', '#FF4DD8', '#9B4DFF', '#3ED6FF'];
  const parts = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * 0.4,
    w: 6 + Math.random() * 8, h: 8 + Math.random() * 10,
    vy: 2 + Math.random() * 3.5, vx: -1.5 + Math.random() * 3,
    rot: Math.random() * Math.PI, vr: -0.1 + Math.random() * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  const start = performance.now();
  if (confettiRAF) cancelAnimationFrame(confettiRAF);
  const tick = now => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = now - start;
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - t / 3200);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (t < 3200) confettiRAF = requestAnimationFrame(tick);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); confettiRAF = null; }
  };
  confettiRAF = requestAnimationFrame(tick);
}

/* ===== PDF ===== */
let fontB64 = null, fontPromise = null;
function loadFont() {
  if (fontPromise) return fontPromise;
  fontPromise = (async () => {
    const urls = [
      'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/fonts/Roboto/Roboto-Regular.ttf',
      'https://cdn.jsdelivr.net/gh/googlefonts/roboto@main/src/hinted/Roboto-Regular.ttf'
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const buf = new Uint8Array(await res.arrayBuffer());
        let bin = '';
        for (let i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
        fontB64 = btoa(bin);
        return true;
      } catch (e) { /* пробуем следующий источник */ }
    }
    return false;
  })();
  return fontPromise;
}
async function ensureJsPDF() {
  if (window.jspdf) return true;
  toast('Библиотека PDF ещё загружается. Попробуйте через пару секунд.', 'error');
  return false;
}
async function generateTestPDF(btn) {
  const topic = state.currentTopic;
  if (!topic) { toast('Сначала выберите тему.', 'error'); return; }
  const all = collectTopicTasks(topic);
  if (all.easy.length < 4 || all.medium.length < 4 || all.hard.length < 2) { toast('Недостаточно заданий для проверочной.', 'error'); return; }
  const v1 = selectRandomTasks(all, 4, 4, 2);
  const ids = new Set(v1.map(t => t.id));
  const pool2 = { easy: all.easy.filter(t => !ids.has(t.id)), medium: all.medium.filter(t => !ids.has(t.id)), hard: all.hard.filter(t => !ids.has(t.id)) };
  const v2 = (pool2.easy.length >= 4 && pool2.medium.length >= 4 && pool2.hard.length >= 2)
    ? selectRandomTasks(pool2, 4, 4, 2) : selectRandomTasks(all, 4, 4, 2);
  await buildAssessmentPDF(btn, {
    title: 'ПРОВЕРОЧНАЯ РАБОТА', subtitle: 'Тема: ' + topic.title, classNum: state.currentClass,
    v1, v2, isControl: false, fileName: `проверочная_${topic.id}_${new Date().toISOString().slice(0, 10)}.pdf`
  });
}
async function generateControlPDF(btn) {
  const topic = state.currentTopic;
  if (!topic || !state.currentClass) { toast('Сначала выберите тему.', 'error'); return; }
  const section = findSection(topic);
  if (!section) { toast('Не удалось найти раздел.', 'error'); return; }
  const all = collectSectionTasks(section);
  if (all.easy.length < 8 || all.medium.length < 8 || all.hard.length < 4) { toast('Недостаточно заданий в разделе для контрольной.', 'error'); return; }
  const v1 = selectRandomTasks(all, 8, 8, 4);
  const ids = new Set(v1.map(t => t.id));
  const pool2 = { easy: all.easy.filter(t => !ids.has(t.id)), medium: all.medium.filter(t => !ids.has(t.id)), hard: all.hard.filter(t => !ids.has(t.id)) };
  const v2 = (pool2.easy.length >= 8 && pool2.medium.length >= 8 && pool2.hard.length >= 4)
    ? selectRandomTasks(pool2, 8, 8, 4) : selectRandomTasks(all, 8, 8, 4);
  await buildAssessmentPDF(btn, {
    title: 'КОНТРОЛЬНАЯ РАБОТА', subtitle: 'Раздел: ' + section.title, classNum: state.currentClass,
    v1, v2, isControl: true,
    fileName: `контрольная_${section.title.replace(/[^\wа-яА-ЯёЁ]/g, '_').slice(0, 30)}_${new Date().toISOString().slice(0, 10)}.pdf`
  });
}
async function buildAssessmentPDF(btn, opts) {
  if (!(await ensureJsPDF())) return;
  const oldText = btn.textContent;
  btn.disabled = true; btn.textContent = '⏳ Подготовка…';
  const fontOk = await loadFont();
  if (!fontOk) {
    btn.disabled = false; btn.textContent = oldText;
    toast('Не удалось загрузить шрифт для кириллицы. Проверьте интернет и повторите.', 'error');
    return;
  }
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.addFileToVFS('Roboto-Regular.ttf', fontB64);
    doc.addFont('Roboto-Regular.ttf', 'Roboto', 'normal');
    doc.setFont('Roboto');
    const { title, subtitle, classNum, v1, v2, isControl, fileName } = opts;
    // Титул
    doc.setFontSize(20); doc.text(title, 105, 30, { align: 'center' });
    doc.setFontSize(12); doc.text(doc.splitTextToSize(subtitle, 170), 105, 45, { align: 'center' });
    doc.setFontSize(11); doc.text('Класс: ' + classNum, 105, 62, { align: 'center' });
    doc.setFontSize(10);
    doc.text('ФИО ученика: _________________________________', 20, 100);
    doc.text('Дата: _______________', 20, 112);
    doc.text('Вариант: _______', 20, 124);
    const renderVariant = (variant, vTitle) => {
      doc.addPage(); doc.setFontSize(16); doc.text(vTitle, 105, 15, { align: 'center' });
      let y = 26;
      variant.forEach((task, i) => {
        doc.setFontSize(11);
        const qLines = doc.splitTextToSize(`${i + 1}. ${task.question}`, 175);
        if (y + qLines.length * 5 > 278) { doc.addPage(); y = 15; }
        doc.text(qLines, 15, y); y += qLines.length * 5 + 2;
        doc.setFontSize(10);
        if (task.type === 'choice') {
          shuffle(task.options).forEach((opt, j) => {
            const lines = doc.splitTextToSize(`${String.fromCharCode(65 + j)}) ${opt}`, 168);
            if (y + lines.length * 5 > 282) { doc.addPage(); y = 15; }
            doc.text(lines, 20, y); y += lines.length * 5;
          });
        } else if (task.type === 'truefalse') {
          if (y > 282) { doc.addPage(); y = 15; }
          doc.text('[ ] Верно    [ ] Неверно', 20, y); y += 5;
        } else if (task.type === 'order') {
          const lines = doc.splitTextToSize('Элементы: ' + shuffle(task.items).join('; '), 168);
          if (y + lines.length * 5 > 282) { doc.addPage(); y = 15; }
          doc.text(lines, 20, y); y += lines.length * 5;
          doc.text('Порядок: ______________________________________', 20, y); y += 5;
        } else if (task.type === 'match') {
          const lines = doc.splitTextToSize('Слева: ' + task.pairs.map(p => p.left).join('; ') + ' | Справа: ' + shuffle(task.pairs.map(p => p.right)).join('; '), 168);
          if (y + lines.length * 5 > 282) { doc.addPage(); y = 15; }
          doc.text(lines, 20, y); y += lines.length * 5;
          doc.text('Пары: _________________________________________', 20, y); y += 5;
        } else if (task.type === 'categorize') {
          const lines = doc.splitTextToSize('Категории: ' + task.categories.join('; ') + ' | Элементы: ' + shuffle(task.items.map(x => x.text)).join('; '), 168);
          if (y + lines.length * 5 > 282) { doc.addPage(); y = 15; }
          doc.text(lines, 20, y); y += lines.length * 5;
          doc.text('Распределение: _________________________________', 20, y); y += 5;
        } else {
          if (y > 282) { doc.addPage(); y = 15; }
          doc.text('Ответ: __________________________________________', 20, y); y += 5;
        }
        y += 4;
      });
    };
    renderVariant(v1, 'ВАРИАНТ 1');
    renderVariant(v2, 'ВАРИАНТ 2');
    // Бланк ответов
    doc.addPage(); doc.setFontSize(16); doc.text('БЛАНК ОТВЕТОВ', 105, 15, { align: 'center' });
    doc.setFontSize(10); doc.text('Вариант 1', 15, 25); doc.text('Вариант 2', 110, 25);
    let y = 32;
    for (let i = 0; i < v1.length; i++) {
      if (y > 280) { doc.addPage(); y = 15; }
      doc.setFontSize(9);
      const n = String(i + 1).padStart(2, '0');
      doc.text(`${n}. ____________`, 15, y); doc.text(`${n}. ____________`, 110, y); y += 6;
    }
    // Ответы для учителя
    const renderKeys = (variant, vTitle, first) => {
      doc.addPage();
      if (first) { doc.setFontSize(16); doc.text('ОТВЕТЫ И РЕШЕНИЯ (для учителя)', 105, 15, { align: 'center' }); }
      doc.setFontSize(12); doc.text(vTitle, 15, first ? 28 : 15);
      let yy = first ? 35 : 22;
      variant.forEach((task, i) => {
        if (yy > 270) { doc.addPage(); yy = 15; }
        doc.setFontSize(10);
        const aLines = doc.splitTextToSize(`${i + 1}. ${correctAnswerText(task)}`, 175);
        doc.text(aLines, 15, yy); yy += aLines.length * 5;
        doc.setFontSize(8);
        const sLines = doc.splitTextToSize(task.solution || '—', 175);
        doc.text(sLines, 15, yy); yy += sLines.length * 4 + 2;
      });
      return yy;
    };
    renderKeys(v1, 'ВАРИАНТ 1', true);
    y = renderKeys(v2, 'ВАРИАНТ 2', false);
    if (y > 235) { doc.addPage(); y = 15; }
    y += 5; doc.setFontSize(11); doc.text('Шкала оценивания:', 15, y); y += 6; doc.setFontSize(9);
    const scale = isControl
      ? [['5 (отлично)', '90–100% (18–20 заданий)'], ['4 (хорошо)', '75–89% (15–17 заданий)'], ['3 (удовл.)', '50–74% (10–14 заданий)'], ['2 (неудовл.)', 'менее 50% (0–9 заданий)']]
      : [['5 (отлично)', '90–100% (9–10 заданий)'], ['4 (хорошо)', '75–89% (8 заданий)'], ['3 (удовл.)', '50–74% (5–7 заданий)'], ['2 (неудовл.)', 'менее 50% (0–4 заданий)']];
    scale.forEach(([g, d]) => { doc.text(`${g} — ${d}`, 20, y); y += 5; });
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = fileName; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    toast('📄 PDF сформирован: ' + fileName, 'success');
    Sound.correct();
  } catch (e) {
    console.error(e);
    toast('Ошибка при создании PDF.', 'error');
  }
  btn.disabled = false; btn.textContent = oldText;
}

/* ===== Калькулятор ===== */
function initCalculator() {
  const display = $('#calc-display');
  let current = '0', previous = null, operator = null, resetNext = false;
  const calc = (a, b, op) => op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : (b !== 0 ? a / b : 'Ошибка');
  const update = () => { display.value = current; };
  const press = val => {
    if (val === 'clear') { current = '0'; previous = null; operator = null; resetNext = false; }
    else if (val === 'equals') {
      if (operator && previous !== null) {
        const r = calc(parseFloat(previous), parseFloat(current), operator);
        current = typeof r === 'number' ? String(Math.round(r * 1e10) / 1e10) : r;
        previous = null; operator = null; resetNext = true;
      }
    } else if (['+', '-', '*', '/'].includes(val)) {
      if (operator && previous !== null && !resetNext) {
        const r = calc(parseFloat(previous), parseFloat(current), operator);
        current = typeof r === 'number' ? String(Math.round(r * 1e10) / 1e10) : r;
      }
      previous = current; operator = val; resetNext = true;
    } else {
      if (resetNext || current === 'Ошибка') { current = '0'; resetNext = false; }
      if (val === '.' && current.includes('.')) return;
      current = current === '0' && val !== '.' ? val : current + val;
    }
    update();
  };
  $$('#calculator .calc-btn').forEach(btn => btn.addEventListener('click', () => {
    Sound.click();
    press(btn.dataset.action === 'clear' ? 'clear' : btn.dataset.action === 'equals' ? 'equals' : btn.dataset.val);
  }));
  document.addEventListener('keydown', e => {
    if ($('#calculator').classList.contains('hidden')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const map = { Enter: 'equals', '=': 'equals', Escape: 'clear', c: 'clear', C: 'clear', Backspace: 'clear' };
    if (map[e.key]) { press(map[e.key]); e.preventDefault(); }
    else if (/^[0-9.+\-*/]$/.test(e.key)) { press(e.key); e.preventDefault(); }
  });
}

/* ===== Доска ===== */
function initBoard() {
  const canvas = $('#board-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const panel = $('#board-panel');
  const B = state.board;
  const pushUndo = () => {
    try {
      B.undo.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (B.undo.length > 15) B.undo.shift();
    } catch (e) {}
  };
  const resize = () => {
    if (panel.classList.contains('hidden')) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
    if (canvas.width === w && canvas.height === h) return;
    let copy = null;
    if (canvas.width > 0 && canvas.height > 0) {
      copy = document.createElement('canvas');
      copy.width = canvas.width; copy.height = canvas.height;
      copy.getContext('2d').drawImage(canvas, 0, 0);
    }
    canvas.width = w; canvas.height = h;
    if (copy) ctx.drawImage(copy, 0, 0, w, h);
    B.undo = [];
  };
  const getPos = e => {
    const rect = canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * (canvas.width / rect.width), y: (e.clientY - rect.top) * (canvas.height / rect.height) };
  };
  const stroke = (x1, y1, x2, y2) => {
    ctx.globalCompositeOperation = B.eraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = B.color;
    ctx.lineWidth = B.size * Math.min(devicePixelRatio || 1, 2);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  };
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    pushUndo();
    B.drawing = true;
    const p = getPos(e);
    B.lastX = p.x; B.lastY = p.y; B.startX = p.x; B.startY = p.y;
    if (B.lineMode) B.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    else stroke(p.x, p.y, p.x + 0.01, p.y + 0.01);
  });
  canvas.addEventListener('pointermove', e => {
    if (!B.drawing) return;
    e.preventDefault();
    const p = getPos(e);
    if (B.lineMode) { ctx.putImageData(B.snapshot, 0, 0); stroke(B.startX, B.startY, p.x, p.y); }
    else { stroke(B.lastX, B.lastY, p.x, p.y); B.lastX = p.x; B.lastY = p.y; }
  });
  const stop = () => { B.drawing = false; B.snapshot = null; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  $$('#board-colors .color-btn').forEach(btn => btn.addEventListener('click', () => {
    Sound.click();
    $$('#board-colors .color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); B.color = btn.dataset.color;
    B.eraser = false; $('#btn-eraser').classList.remove('active');
  }));
  $$('#board-sizes .size-btn').forEach(btn => btn.addEventListener('click', () => {
    Sound.click();
    $$('#board-sizes .size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); B.size = parseInt(btn.dataset.size);
  }));
  $('#btn-line-mode').addEventListener('click', () => { Sound.click(); B.lineMode = !B.lineMode; $('#btn-line-mode').classList.toggle('active', B.lineMode); });
  $('#btn-eraser').addEventListener('click', () => { Sound.click(); B.eraser = !B.eraser; $('#btn-eraser').classList.toggle('active', B.eraser); });
  $('#btn-undo-board').addEventListener('click', () => { Sound.flip(); const img = B.undo.pop(); if (img) ctx.putImageData(img, 0, 0); });
  $('#btn-clear-board').addEventListener('click', () => { Sound.flip(); pushUndo(); ctx.clearRect(0, 0, canvas.width, canvas.height); });
  $('#btn-save-board').addEventListener('click', () => {
    Sound.correct();
    const out = document.createElement('canvas');
    out.width = canvas.width; out.height = canvas.height;
    const octx = out.getContext('2d');
    if (panel.dataset.mode === 'clean') { octx.fillStyle = '#ffffff'; octx.fillRect(0, 0, out.width, out.height); }
    octx.drawImage(canvas, 0, 0);
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png'); a.download = 'доска.png'; a.click();
    toast('💾 Рисунок сохранён.', 'success');
  });
  $('#board-mode').addEventListener('change', e => {
    panel.dataset.mode = e.target.value;
    panel.classList.toggle('transparent-overlay', e.target.value === 'overlay');
  });
  panel.classList.add('transparent-overlay');
  window.addEventListener('resize', resize);
  window.__boardResize = resize;
}

/* ===== Админ-редактор ===== */
function initAdmin() {
  const params = new URLSearchParams(location.search);
  if (params.get('admin') === 'true') $('#admin-panel').classList.remove('hidden');
  const topicSel = $('#admin-topic');
  Object.keys(APP_DATA).sort().forEach(cls => {
    APP_DATA[cls].sections.forEach(sec => {
      const group = document.createElement('optgroup');
      group.label = `${cls} класс · ${sec.title}`;
      sec.topics.forEach(t => {
        const o = document.createElement('option'); o.value = t.id; o.textContent = t.title; group.appendChild(o);
      });
      topicSel.appendChild(group);
    });
  });
  const typeSel = $('#admin-type');
  const syncType = () => {
    const t = typeSel.value;
    $('#admin-choice-options').style.display = t === 'choice' ? 'block' : 'none';
    $('#admin-answer-wrap').style.display = t === 'truefalse' ? 'none' : 'flex';
    $('#admin-tf-wrap').style.display = t === 'truefalse' ? 'flex' : 'none';
  };
  typeSel.addEventListener('change', syncType); syncType();
  const renderList = () => {
    const list = $('#admin-list'); list.innerHTML = '';
    state.customTasks.forEach((t, i) => {
      const row = document.createElement('div'); row.className = 'admin-task-row';
      row.innerHTML = `<span title="${t.question}">${t.question}</span>`;
      const del = document.createElement('button'); del.className = 'admin-task-del'; del.textContent = '🗑'; del.title = 'Удалить';
      del.addEventListener('click', () => {
        const removed = state.customTasks.splice(i, 1)[0];
        localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
        renderList();
        toast('Задание удалено.', 'info', { label: 'Отменить', fn: () => {
          state.customTasks.splice(i, 0, removed);
          localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
          renderList();
        }});
      });
      row.appendChild(del); list.appendChild(row);
    });
  };
  renderList();
  $('#admin-save').addEventListener('click', () => {
    const question = $('#admin-question').value.trim();
    const type = typeSel.value;
    const topicId = topicSel.value || 'custom';
    const level = $('#admin-level').value;
    const solution = $('#admin-solution').value.trim();
    if (!question) { toast('Заполните вопрос.', 'error'); return; }
    const task = { id: 'custom_' + Date.now(), topicId, level, type, question, solution };
    if (type === 'choice') {
      const opts = ['#admin-opt1', '#admin-opt2', '#admin-opt3', '#admin-opt4'].map(s => $(s).value.trim());
      if (opts.some(o => !o)) { toast('Заполните все 4 варианта.', 'error'); return; }
      const answer = $('#admin-answer').value.trim();
      if (!opts.includes(answer)) { toast('Правильный ответ должен совпадать с одним из вариантов.', 'error'); return; }
      task.options = opts; task.answer = answer;
    } else if (type === 'truefalse') {
      task.answer = $('#admin-tf-answer').value === 'true';
    } else {
      const answer = $('#admin-answer').value.trim();
      if (!answer) { toast('Заполните правильный ответ.', 'error'); return; }
      task.answer = answer;
    }
    state.customTasks.push(task);
    localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
    ['#admin-question', '#admin-answer', '#admin-solution', '#admin-opt1', '#admin-opt2', '#admin-opt3', '#admin-opt4'].forEach(s => { $(s).value = ''; });
    renderList();
    toast('💾 Задание сохранено!', 'success'); Sound.correct();
  });
  $('#admin-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.customTasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'custom_tasks.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  });
  $('#admin-import').addEventListener('click', () => $('#admin-file-input').click());
  $('#admin-file-input').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!Array.isArray(imported)) throw new Error();
        const valid = imported.filter(t => t && t.question && t.type && t.level);
        state.customTasks.push(...valid);
        localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
        renderList();
        toast(`Импортировано ${valid.length} заданий.`, 'success');
      } catch (err) { toast('Ошибка чтения JSON.', 'error'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}

/* ===== События ===== */
function bindEvents() {
  $('#btn-home').addEventListener('click', () => { Sound.click(); showScreen('class'); });
  $('#btn-theme').addEventListener('click', () => { Sound.click(); applyTheme(state.theme === 'dark' ? 'light' : 'dark'); });
  $('#btn-sound').addEventListener('click', () => { state.sound = !state.sound; applySound(); if (state.sound) Sound.correct(); });
  $('#themes-search').addEventListener('input', e => renderThemes(e.target.value));
  $('#btn-theory').addEventListener('click', () => {
    if (!state.currentTopic) return;
    Sound.flip();
    $('#theory-text').textContent = state.currentTopic.theory || 'Теория не добавлена.';
    $('#modal-theory').classList.add('active');
  });
  $$('.modal-close').forEach(btn => btn.addEventListener('click', () => btn.closest('.modal').classList.remove('active')));
  $('#modal-theory').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.classList.remove('active'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal.active').forEach(m => { if (m.id !== 'modal-confirm') m.classList.remove('active'); }); });
  $('#btn-new-tasks').addEventListener('click', () => { Sound.click(); if (state.currentTopic) generateTasks(); });
  $('#btn-test').addEventListener('click', startTestWork);
  $('#btn-control').addEventListener('click', startControlWork);
  $('#btn-finish-control').addEventListener('click', finishControlWork);
  $('#btn-retry-work').addEventListener('click', () => {
    state.control.results = null;
    if (state.control.mode === 'test') startTestWork(); else startControlWork();
  });
  $('#btn-back-to-themes').addEventListener('click', () => {
    state.control.results = null;
    renderThemes($('#themes-search').value);
    showScreen('themes');
  });
  $('#btn-download-test-pdf').addEventListener('click', e => generateTestPDF(e.currentTarget));
  $('#btn-download-control-pdf').addEventListener('click', e => generateControlPDF(e.currentTarget));
  $('#btn-calc').addEventListener('click', () => { Sound.click(); $('#calculator').classList.toggle('hidden'); });
  $$('#calculator .panel-close').forEach(b => b.addEventListener('click', () => $('#calculator').classList.add('hidden')));
  $('#btn-board').addEventListener('click', () => {
    Sound.click();
    const panel = $('#board-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) requestAnimationFrame(() => window.__boardResize && window.__boardResize());
  });
  $$('#board-panel .panel-close').forEach(b => b.addEventListener('click', () => $('#board-panel').classList.add('hidden')));
  $$('#admin-panel .panel-close').forEach(b => b.addEventListener('click', () => $('#admin-panel').classList.add('hidden')));
}

/* ===== Старт ===== */
document.addEventListener('DOMContentLoaded', () => {
  normalizeData();
  applyTheme(state.theme);
  applySound();
  bindEvents();
  initCalculator();
  initBoard();
  initAdmin();
  renderClasses();
  loadFont(); // фоновая подготовка шрифта для PDF
});