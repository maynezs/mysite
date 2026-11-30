const state = {
  currentClass: null,
  currentTopic: null,
  currentTasks: [],
  selectedAnswers: {},
   progress: {
    completed: 0,
    correct: 0,
    incorrect: 0,
    total: 0,
    answeredIds: new Set()  // чтобы не считать повторные проверки
  },
  theme: localStorage.getItem('theme') || 'dark',
  customTasks: JSON.parse(localStorage.getItem('customTasks') || '[]'),
  board: {
    isDrawing: false,
    color: '#FF4D4D',
    size: 2,
    lineMode: false,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    savedImageData: null
  },
  control: {
    mode: 'test', // 'test' или 'control'
    variant1: [],
    variant2: [],
    answers: {},
    startTime: null,
    timerInterval: null,
    elapsedSeconds: 0,
    results: null,
    sectionTitle: '' // название раздела для контрольной
  }
};

// ===== ШРИФТ ДЛЯ КИРИЛЛИЦЫ В PDF =====
let cyrillicFontBase64 = null;
let fontLoaded = false;

function loadCyrillicFont() {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', 'https://cdn.jsdelivr.net/gh/googlefonts/roboto@main/src/hinted/Roboto-Regular.ttf', true);
  xhr.responseType = 'arraybuffer';
  xhr.onload = function() {
    if (xhr.status === 200) {
      try {
        const bytes = new Uint8Array(xhr.response);
        let binary = '';
        const chunkSize = 8192;
        for (let i = 0; i < bytes.length; i += chunkSize) {
          const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
          binary += String.fromCharCode.apply(null, chunk);
        }
        cyrillicFontBase64 = btoa(binary);
        fontLoaded = true;
        console.log('✅ Шрифт Roboto загружен для PDF');
      } catch (e) {
        console.error('Ошибка конвертации шрифта', e);
      }
    }
  };
  xhr.onerror = function() {
    console.error('Не удалось загрузить шрифт Roboto');
  };
  xhr.send();
}

// Функция применения шрифта к документу
function applyCyrillicFont(doc) {
  if (cyrillicFontBase64) {
    try {
      doc.addFileToVFS('Roboto-Regular.ttf', cyrillicFontBase64);
      doc.addFont('Roboto-Regular.ttf', 'Roboto', 'normal');
      doc.setFont('Roboto');
      return true;
    } catch (e) {
      console.error('Ошибка применения шрифта', e);
      return false;
    }
  }
  return false;
}

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  loadCyrillicFont();  // ← ДОБАВЛЕНО: загружаем шрифт для PDF
  bindEvents();
  initBoard();
  initAdmin();
});

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  state.theme = theme;
  const btn = $('#btn-theme');
  if (btn) btn.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// ✅ ИСПРАВЛЕНО: теперь использует state.currentClass
function renderThemes() {
  const container = $('#themes-list');
  if (!container) return;
  container.innerHTML = '';
  const classData = APP_DATA[state.currentClass];  // ← БЫЛО: APP_DATA[5]
  if (!classData) return;
  classData.sections.forEach(section => {
    const secDiv = document.createElement('div');
    secDiv.className = 'theme-section';
    const header = document.createElement('div');
    header.className = 'theme-section-header';
    header.innerHTML = `<span>${section.title}</span><span>▼</span>`;
    const topicsDiv = document.createElement('div');
    topicsDiv.className = 'theme-topics';
    section.topics.forEach(topic => {
      const item = document.createElement('div');
      item.className = 'topic-item';
      item.textContent = topic.title;
      item.addEventListener('click', () => openTopic(topic));
      topicsDiv.appendChild(item);
    });
    header.addEventListener('click', () => {
      topicsDiv.style.display = topicsDiv.style.display === 'none' ? 'flex' : 'none';
    });
    secDiv.appendChild(header);
    secDiv.appendChild(topicsDiv);
    container.appendChild(secDiv);
  });
}

function openTopic(topic) {
  state.currentTopic = topic;
  $('#tasks-title').textContent = topic.title;
  generateTasks(topic);
  showScreen('tasks');
}

function generateTasks(topic) {
  const allTasks = {
    easy: [...(topic.tasks.easy || [])],
    medium: [...(topic.tasks.medium || [])],
    hard: [...(topic.tasks.hard || [])]
  };
  state.customTasks.filter(t => t.topicId === topic.id).forEach(t => {
    if (allTasks[t.level]) allTasks[t.level].push(t);
  });
  const pickRandom = (arr, n) => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
  };
  const selected = [
    ...pickRandom(allTasks.easy, 4),
    ...pickRandom(allTasks.medium, 4),
    ...pickRandom(allTasks.hard, 2)
  ];
  state.currentTasks = selected;
  state.selectedAnswers = {};
  renderTasks();
  resetProgress();
}

// ===== ПРОГРЕСС-БАР =====
function resetProgress() {
  state.progress.completed = 0;
  state.progress.correct = 0;
  state.progress.incorrect = 0;
  state.progress.total = state.currentTasks.length;
  state.progress.answeredIds = new Set();
  updateProgressUI();
}

function updateProgressUI() {
  const p = state.progress;
  const percent = p.total > 0 ? (p.completed / p.total) * 100 : 0;
  
  const fill = $('#progress-fill');
  if (fill) fill.style.width = percent + '%';
  
  const completedEl = $('#progress-completed');
  const correctEl = $('#progress-correct');
  const incorrectEl = $('#progress-incorrect');
  
  if (completedEl) {
    completedEl.textContent = `${p.completed} / ${p.total}`;
    animateStat(completedEl);
  }
  if (correctEl) {
    correctEl.textContent = `✅ ${p.correct}`;
    animateStat(correctEl);
  }
  if (incorrectEl) {
    incorrectEl.textContent = `❌ ${p.incorrect}`;
    animateStat(incorrectEl);
  }
}

function animateStat(el) {
  el.classList.remove('updated');
  void el.offsetWidth; // перезапуск анимации
  el.classList.add('updated');
}

function recordAnswer(taskIndex, isCorrect) {
  // Если задание уже было засчитано — не считаем повторно
  if (state.progress.answeredIds.has(taskIndex)) return;
  
  state.progress.answeredIds.add(taskIndex);
  state.progress.completed++;
  if (isCorrect) {
    state.progress.correct++;
  } else {
    state.progress.incorrect++;
  }
  updateProgressUI();
  
  // Подсветка карточки
  const card = document.querySelector(`.task-card[data-index="${taskIndex}"]`);
  if (card) {
    card.classList.remove('answered-correct', 'answered-incorrect');
    void card.offsetWidth;
    card.classList.add(isCorrect ? 'answered-correct' : 'answered-incorrect');
  }
  
  // Поздравление при 100%
  if (state.progress.completed === state.progress.total) {
    setTimeout(() => {
      const percent = Math.round((state.progress.correct / state.progress.total) * 100);
      let message = `🎉 Все задания выполнены!\nРезультат: ${state.progress.correct} из ${state.progress.total} (${percent}%)`;
      if (percent === 100) message += '\n\n🏆 ИДЕАЛЬНО! Вы — молодец!';
      else if (percent >= 80) message += '\n\n⭐ Отличный результат!';
      else if (percent >= 60) message += '\n\n👍 Хороший результат!';
      else message += '\n\n📚 Стоит повторить тему.';
      alert(message);
    }, 500);
  }
}

function renderTasks() {
  const container = $('#tasks-container');
  container.innerHTML = '';
  state.currentTasks.forEach((task, index) => {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.dataset.index = index;
    let levelText = task.level === 'easy' ? 'Простое' : task.level === 'medium' ? 'Среднее' : 'Сложное';
    let headerHtml = `
      <div class="task-header">
        <span class="task-level ${task.level}">${levelText}</span>
        <span style="font-size:0.8rem;color:var(--text-secondary);">#${index + 1}</span>
      </div>
      <div class="task-question">${task.question}</div>
    `;
    card.innerHTML = headerHtml;

    const body = document.createElement('div');
    body.className = 'task-body';

    if (task.type === 'choice') {
      const choicesDiv = document.createElement('div');
      choicesDiv.className = 'task-choices';
      task.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          choicesDiv.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          state.selectedAnswers[index] = opt;
        });
        choicesDiv.appendChild(btn);
      });
      body.appendChild(choicesDiv);
      body.appendChild(createCheckBtn(index, task, card));
    } else if (task.type === 'input') {
      const inputGroup = document.createElement('div');
      inputGroup.className = 'task-input-group';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'task-input';
      input.placeholder = 'Введите ответ...';
      input.addEventListener('input', () => { state.selectedAnswers[index] = input.value; });
      inputGroup.appendChild(input);
      inputGroup.appendChild(createCheckBtn(index, task, card));
      body.appendChild(inputGroup);
    } else if (task.type === 'truefalse') {
      const tfDiv = document.createElement('div');
      tfDiv.className = 'game-truefalse';
      const btnTrue = document.createElement('button');
      btnTrue.className = 'tf-btn tf-true';
      btnTrue.textContent = '✅ Верно';
      btnTrue.addEventListener('click', () => {
        tfDiv.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
        btnTrue.classList.add('selected');
        state.selectedAnswers[index] = true;
      });
      const btnFalse = document.createElement('button');
      btnFalse.className = 'tf-btn tf-false';
      btnFalse.textContent = '❌ Неверно';
      btnFalse.addEventListener('click', () => {
        tfDiv.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
        btnFalse.classList.add('selected');
        state.selectedAnswers[index] = false;
      });
      tfDiv.appendChild(btnTrue);
      tfDiv.appendChild(btnFalse);
      body.appendChild(tfDiv);
      body.appendChild(createCheckBtn(index, task, card));
    } else if (task.type === 'order') {
      const list = document.createElement('ul');
      list.className = 'game-order-list';
      const shuffled = [...task.items].sort(() => Math.random() - 0.5);
      state.selectedAnswers[index] = [...shuffled];
      shuffled.forEach((itemText, i) => {
        const li = document.createElement('li');
        li.className = 'game-order-item';
        li.innerHTML = `
          <span>${itemText}</span>
          <div class="order-controls">
            <button class="btn-small move-up" data-idx="${i}">▲</button>
            <button class="btn-small move-down" data-idx="${i}">▼</button>
          </div>
        `;
        list.appendChild(li);
      });
      list.addEventListener('click', (e) => {
        if (e.target.classList.contains('move-up') || e.target.classList.contains('move-down')) {
          const idx = parseInt(e.target.dataset.idx);
          const isUp = e.target.classList.contains('move-up');
          const arr = state.selectedAnswers[index];
          if (isUp && idx > 0) [arr[idx], arr[idx - 1]] = [arr[idx - 1], arr[idx]];
          else if (!isUp && idx < arr.length - 1) [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
          const newList = Array.from(list.children);
          arr.forEach((text, i) => { newList[i].querySelector('span').textContent = text; });
        }
      });
      body.appendChild(list);
      body.appendChild(createCheckBtn(index, task, card));
    } else if (task.type === 'match') {
      const matchDiv = document.createElement('div');
      matchDiv.className = 'game-match';
      const leftCol = document.createElement('div'); leftCol.className = 'match-col';
      const rightCol = document.createElement('div'); rightCol.className = 'match-col';
      task.pairs.forEach((pair, i) => {
        const btn = document.createElement('button');
        btn.className = 'match-btn left-btn'; btn.textContent = pair.left; btn.dataset.idx = i;
        leftCol.appendChild(btn);
      });
      const shuffledRights = task.pairs.map((p, i) => ({ text: p.right, idx: i })).sort(() => Math.random() - 0.5);
      shuffledRights.forEach((item) => {
        const btn = document.createElement('button');
        btn.className = 'match-btn right-btn'; btn.textContent = item.text; btn.dataset.idx = item.idx;
        rightCol.appendChild(btn);
      });
      matchDiv.appendChild(leftCol); matchDiv.appendChild(rightCol);
      body.appendChild(matchDiv);
      let selectedLeft = null;
      matchDiv.addEventListener('click', (e) => {
        if (e.target.classList.contains('left-btn')) {
          matchDiv.querySelectorAll('.left-btn').forEach(b => b.classList.remove('selected'));
          e.target.classList.add('selected');
          selectedLeft = e.target;
        } else if (e.target.classList.contains('right-btn') && selectedLeft) {
          if (e.target.classList.contains('matched')) return;
          if (selectedLeft.dataset.idx === e.target.dataset.idx) {
            selectedLeft.classList.add('matched'); e.target.classList.add('matched');
            selectedLeft.classList.remove('selected'); selectedLeft = null;
            state.selectedAnswers[index] = (state.selectedAnswers[index] || 0) + 1;
          } else {
            e.target.classList.add('wrong');
            setTimeout(() => e.target.classList.remove('wrong'), 500);
          }
        }
      });
      state.selectedAnswers[index + '_total'] = task.pairs.length;
      body.appendChild(createCheckBtn(index, task, card));
    } else if (task.type === 'categorize') {
      const catDiv = document.createElement('div');
      catDiv.className = 'game-categorize';
      const itemsPool = document.createElement('div');
      itemsPool.className = 'cat-items-pool';
      const shuffledItems = [...task.items].sort(() => Math.random() - 0.5);
      state.selectedAnswers[index] = {};
      shuffledItems.forEach(item => {
        const el = document.createElement('div');
        el.className = 'cat-item';
        el.textContent = item.text;
        el.dataset.cat = item.cat;
        el.addEventListener('click', () => {
          itemsPool.querySelectorAll('.cat-item').forEach(i => i.classList.remove('selected'));
          el.classList.add('selected');
        });
        itemsPool.appendChild(el);
      });
      const binsDiv = document.createElement('div');
      binsDiv.className = 'cat-bins';
      task.categories.forEach(cat => {
        const bin = document.createElement('div');
        bin.className = 'cat-bin';
        bin.dataset.cat = cat;
        const title = document.createElement('h4');
        title.textContent = cat;
        bin.appendChild(title);
        const dropZone = document.createElement('div');
        dropZone.className = 'cat-drop-zone';
        bin.appendChild(dropZone);
        bin.addEventListener('click', () => {
          const selected = itemsPool.querySelector('.cat-item.selected');
          if (selected) {
            selected.classList.remove('selected');
            dropZone.appendChild(selected);
            state.selectedAnswers[index][selected.textContent] = cat;
          }
        });
        binsDiv.appendChild(bin);
      });
      itemsPool.addEventListener('click', (e) => {
        if (e.target.classList.contains('cat-item') && e.target.parentElement.classList.contains('cat-drop-zone')) {
          itemsPool.appendChild(e.target);
          delete state.selectedAnswers[index][e.target.textContent];
        }
      });
      catDiv.appendChild(itemsPool);
      catDiv.appendChild(binsDiv);
      body.appendChild(catDiv);
      body.appendChild(createCheckBtn(index, task, card));
    }

    const solBtn = document.createElement('button');
    solBtn.className = 'btn-small';
    solBtn.textContent = '👁 Решение';
    solBtn.style.marginTop = '8px';
    solBtn.style.marginLeft = '8px';
    solBtn.addEventListener('click', () => {
      const solDiv = card.querySelector('.task-solution');
      solDiv.textContent = task.solution || 'Решение не указано.';
      solDiv.classList.toggle('visible');
    });
    body.appendChild(solBtn);
    card.appendChild(body);

    const feedback = document.createElement('div');
    feedback.className = 'task-feedback';
    card.appendChild(feedback);

    const solDiv = document.createElement('div');
    solDiv.className = 'task-solution';
    card.appendChild(solDiv);

    container.appendChild(card);
  });
}

function createCheckBtn(index, task, card) {
  const checkBtn = document.createElement('button');
  checkBtn.className = 'btn btn-primary';
  checkBtn.textContent = 'Проверить';
  checkBtn.style.marginTop = '10px';
  checkBtn.addEventListener('click', () => checkAnswer(index, task, card));
  return checkBtn;
}

function checkAnswer(index, task, card) {
  const feedback = card.querySelector('.task-feedback');
  let isCorrect = false;
  if (task.type === 'choice' || task.type === 'input') {
    const userAnswer = (state.selectedAnswers[index] || '').toString().trim().toLowerCase().replace(/ё/g, 'е');
    const correctAnswer = (task.answer || '').toString().trim().toLowerCase().replace(/ё/g, 'е');
    isCorrect = userAnswer === correctAnswer;
    if (!isCorrect) feedback.textContent = `❌ Неверно. Правильный ответ: ${task.answer}`;
  } else if (task.type === 'truefalse') {
    isCorrect = state.selectedAnswers[index] === task.answer;
    if (!isCorrect) feedback.textContent = `❌ Неверно. Правильный ответ: ${task.answer ? 'Верно' : 'Неверно'}`;
  } else if (task.type === 'order') {
    const userOrder = state.selectedAnswers[index].map(s => s.toLowerCase().trim());
    const correctOrder = task.correct.map(s => s.toLowerCase().trim());
    isCorrect = JSON.stringify(userOrder) === JSON.stringify(correctOrder);
    if (!isCorrect) feedback.textContent = '❌ Порядок неверный.';
  } else if (task.type === 'match') {
    const matchedCount = state.selectedAnswers[index] || 0;
    isCorrect = matchedCount === state.selectedAnswers[index + '_total'];
    if (!isCorrect) feedback.textContent = `❌ Сопоставлено ${matchedCount} из ${state.selectedAnswers[index + '_total']} пар.`;
  } else if (task.type === 'categorize') {
    const userAnswers = state.selectedAnswers[index] || {};
    const totalItems = task.items.length;
    let correctCount = 0;
    task.items.forEach(item => {
      if (userAnswers[item.text] === item.cat) correctCount++;
    });
    isCorrect = correctCount === totalItems;
    if (!isCorrect) feedback.textContent = `❌ Распределено верно ${correctCount} из ${totalItems} предметов.`;
  }
  if (isCorrect) {
    feedback.textContent = '✅ Верно!';
    feedback.className = 'task-feedback correct';
  } else {
    feedback.className = 'task-feedback incorrect';
  }
  feedback.style.display = 'block';
  const solDiv = card.querySelector('.task-solution');
  solDiv.textContent = task.solution || 'Решение не указано.';
  solDiv.classList.add('visible');
  recordAnswer(index, isCorrect);
}

function showScreen(name) {
  // Защита от случайного ухода с контрольной
  if (state.control.timerInterval && name !== 'control' && name !== 'results') {
    if (!confirm('Контрольная работа идёт. Покинуть страницу? Результаты будут потеряны.')) return;
    stopTimer();
  }
  $$('.screen').forEach(s => s.classList.remove('active'));
  const target = $(`#screen-${name}`);
  if (target) target.classList.add('active');
  if (name === 'class') {
    state.currentClass = null;
    state.currentTopic = null;
  }
}

function bindEvents() {

  $$('.class-card:not(.disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currentClass = parseInt(btn.dataset.class);
      renderThemes();  // ← ДОБАВЛЕНО: перерисовка тем для выбранного класса
      showScreen('themes');
    });
  });

  $('#btn-home').addEventListener('click', () => showScreen('class'));

  $('#btn-theme').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  $('#btn-theory').addEventListener('click', () => {
    if (!state.currentTopic) return;
    $('#theory-text').textContent = state.currentTopic.theory || 'Теория не добавлена.';
    $('#modal-theory').classList.add('active');
  });

  $$('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('.modal').classList.remove('active'));
  });
  $('#modal-theory').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });

  $('#btn-new-tasks').addEventListener('click', () => {
    if (state.currentTopic) generateTasks(state.currentTopic);
  });

$('#btn-test').addEventListener('click', startTestWork);
$('#btn-control').addEventListener('click', startControlWork);
$('#btn-finish-control').addEventListener('click', finishControlWork);
$('#btn-back-to-themes').addEventListener('click', () => {
  state.control.results = null;
  showScreen('themes');

});


// ===== НОВЫЕ КНОПКИ СКАЧИВАНИЯ PDF =====
  $('#btn-download-test-pdf').addEventListener('click', generateTestPDFDirect);
  $('#btn-download-control-pdf').addEventListener('click', generateControlPDFDirect);
  $('#btn-calc').addEventListener('click', () => $('#calculator').classList.toggle('hidden'));
  $$('#calculator .panel-close').forEach(btn => {
    btn.addEventListener('click', () => $('#calculator').classList.add('hidden'));
  });
  initCalculator();

  $('#btn-board').addEventListener('click', () => {
    $('#board-panel').classList.remove('hidden');
    resizeBoard();
  });
  $$('#board-panel .panel-close').forEach(btn => {
    btn.addEventListener('click', () => $('#board-panel').classList.add('hidden'));
  });
}

function initCalculator() {
  const display = $('#calc-display');
  let current = '0';
  let previous = null;
  let operator = null;
  let resetNext = false;
  const updateDisplay = () => { display.value = current; };
  $$('#calculator .calc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.val;
      const action = btn.dataset.action;
      if (action === 'clear') {
        current = '0'; previous = null; operator = null; resetNext = false;
      } else if (action === 'equals') {
        if (operator && previous !== null) {
          const a = parseFloat(previous);
          const b = parseFloat(current);
          let result = 0;
          switch (operator) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/': result = b !== 0 ? a / b : 'Ошибка'; break;
          }
          current = result.toString();
          previous = null; operator = null; resetNext = true;
        }
      } else if (['+', '-', '*', '/'].includes(val)) {
        if (operator && previous !== null && !resetNext) {
          const a = parseFloat(previous);
          const b = parseFloat(current);
          let result = 0;
          switch (operator) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/': result = b !== 0 ? a / b : 'Ошибка'; break;
          }
          current = result.toString();
        }
        previous = current;
        operator = val;
        resetNext = true;
      } else {
        if (resetNext) { current = '0'; resetNext = false; }
        if (val === '.' && current.includes('.')) return;
        current = current === '0' && val !== '.' ? val : current + val;
      }
      updateDisplay();
    });
  });
}

function initBoard() {
  const canvas = $('#board-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  $$('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.board.color = btn.dataset.color;
    });
  });

  $$('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.board.size = parseInt(btn.dataset.size);
    });
  });

  $('#btn-line-mode').addEventListener('click', () => {
    state.board.lineMode = !state.board.lineMode;
    $('#btn-line-mode').classList.toggle('active');
  });

  $('#btn-clear-board').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  $('#board-mode').addEventListener('change', (e) => {
    const mode = e.target.value;
    const panel = $('#board-panel');
    panel.dataset.mode = mode;
    if (mode === 'overlay') panel.classList.add('transparent-overlay');
    else panel.classList.remove('transparent-overlay');
  });

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };


  const startDraw = (e) => {
    e.preventDefault();
    state.board.isDrawing = true;
    const pos = getPos(e);
    state.board.lastX = pos.x;
    state.board.lastY = pos.y;
    if (state.board.lineMode) {
      state.board.startX = pos.x;
      state.board.startY = pos.y;
      state.board.savedImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }
  };

  const draw = (e) => {
    if (!state.board.isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.strokeStyle = state.board.color;
    ctx.lineWidth = state.board.size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (state.board.lineMode) {
      ctx.putImageData(state.board.savedImageData, 0, 0);
      ctx.beginPath();
      ctx.moveTo(state.board.startX, state.board.startY);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(state.board.lastX, state.board.lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      state.board.lastX = pos.x;
      state.board.lastY = pos.y;
    }
  };

  const stopDraw = () => {
    state.board.isDrawing = false;
  };

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', stopDraw);
}

function resizeBoard() {
  const canvas = $('#board-canvas');
  const panel = $('#board-panel');
  if (!canvas || !panel) return;
  const rect = panel.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height - 100;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ===== УТИЛИТЫ ДЛЯ СБОРА ЗАДАНИЙ =====
function collectTopicTasks(topic) {
  const allTasks = {
    easy: [...(topic.tasks.easy || [])],
    medium: [...(topic.tasks.medium || [])],
    hard: [...(topic.tasks.hard || [])]
  };
  state.customTasks.filter(t => t.topicId === topic.id).forEach(t => {
    if (allTasks[t.level]) allTasks[t.level].push(t);
  });
  return allTasks;
}

function pickRandom(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function selectRandomTasks(allTasks, easyCount, mediumCount, hardCount) {
  return [
    ...pickRandom(allTasks.easy, easyCount),
    ...pickRandom(allTasks.medium, mediumCount),
    ...pickRandom(allTasks.hard, hardCount)
  ].sort(() => Math.random() - 0.5);
}

// ===== ПРОВЕРОЧНАЯ РАБОТА (по теме) =====
function startTestWork() {
  if (!state.currentTopic) {
    alert('Сначала выберите тему.');
    return;
  }
  const topic = state.currentTopic;
  const allTasks = collectTopicTasks(topic);
  
  if (allTasks.easy.length < 4 || allTasks.medium.length < 4 || allTasks.hard.length < 2) {
    alert(`Недостаточно заданий для проверочной.\nНужно: 4 простых, 4 средних, 2 сложных.\nЕсть: ${allTasks.easy.length} простых, ${allTasks.medium.length} средних, ${allTasks.hard.length} сложных.`);
    return;
  }

  const tasks = selectRandomTasks(allTasks, 4, 4, 2);
  startAssessment('test', tasks, `Проверочная работа по теме: ${topic.title}`);
}

// ===== КОНТРОЛЬНАЯ РАБОТА (по разделу) =====
function startControlWork() {
  if (!state.currentTopic || !state.currentClass) {
    alert('Сначала выберите тему.');
    return;
  }

  // Находим раздел (главу), к которой принадлежит текущая тема
  const classData = APP_DATA[state.currentClass];
  let currentSection = null;
  for (const section of classData.sections) {
    if (section.topics.some(t => t.id === state.currentTopic.id)) {
      currentSection = section;
      break;
    }
  }

  if (!currentSection) {
    alert('Не удалось найти раздел.');
    return;
  }

  // Собираем задания из ВСЕХ тем раздела
  const allTasks = { easy: [], medium: [], hard: [] };
  currentSection.topics.forEach(topic => {
    const topicTasks = collectTopicTasks(topic);
    allTasks.easy = allTasks.easy.concat(topicTasks.easy);
    allTasks.medium = allTasks.medium.concat(topicTasks.medium);
    allTasks.hard = allTasks.hard.concat(topicTasks.hard);
  });

  if (allTasks.easy.length < 8 || allTasks.medium.length < 8 || allTasks.hard.length < 4) {
    alert(`Недостаточно заданий для контрольной по разделу.\nНужно: 8 простых, 8 средних, 4 сложных.\nЕсть: ${allTasks.easy.length} простых, ${allTasks.medium.length} средних, ${allTasks.hard.length} сложных.\n\nРаздел: ${currentSection.title}`);
    return;
  }

  const tasks = selectRandomTasks(allTasks, 8, 8, 4);
  state.control.sectionTitle = currentSection.title;
  startAssessment('control', tasks, `Контрольная работа по разделу: ${currentSection.title}`);
}

// ===== ОБЩАЯ ФУНКЦИЯ ЗАПУСКА =====
function startAssessment(mode, tasks, title) {
  state.control.mode = mode;
  state.control.variant1 = tasks;
  state.control.answers = {};
  state.control.startTime = Date.now();
  state.control.elapsedSeconds = 0;

  // Генерируем второй вариант (для контрольной)
  if (mode === 'control') {
    const v1Ids = new Set(tasks.map(t => t.id));
    const allTasks = { easy: [], medium: [], hard: [] };
    
    const classData = APP_DATA[state.currentClass];
    let currentSection = null;
    for (const section of classData.sections) {
      if (section.topics.some(t => t.id === state.currentTopic.id)) {
        currentSection = section;
        break;
      }
    }
    
    if (currentSection) {
      currentSection.topics.forEach(topic => {
        const topicTasks = collectTopicTasks(topic);
        allTasks.easy = allTasks.easy.concat(topicTasks.easy.filter(t => !v1Ids.has(t.id)));
        allTasks.medium = allTasks.medium.concat(topicTasks.medium.filter(t => !v1Ids.has(t.id)));
        allTasks.hard = allTasks.hard.concat(topicTasks.hard.filter(t => !v1Ids.has(t.id)));
      });
    }

    let v2;
    if (allTasks.easy.length >= 8 && allTasks.medium.length >= 8 && allTasks.hard.length >= 4) {
      v2 = selectRandomTasks(allTasks, 8, 8, 4);
    } else {
      v2 = selectRandomTasks({
        easy: allTasks.easy.length > 0 ? allTasks.easy : collectTopicTasks(state.currentTopic).easy,
        medium: allTasks.medium.length > 0 ? allTasks.medium : collectTopicTasks(state.currentTopic).medium,
        hard: allTasks.hard.length > 0 ? allTasks.hard : collectTopicTasks(state.currentTopic).hard
      }, 8, 8, 4);
    }
    state.control.variant2 = v2;
  } else {
    state.control.variant2 = [];
  }

  $('#control-title').textContent = title;
  $('#control-subtitle').textContent = `Вариант 1 | Всего заданий: ${tasks.length}`;
  $('#control-total').textContent = tasks.length;

  renderControlTasks(tasks);
  startTimer();
  showScreen('control');
}
function renderControlTasks(tasks) {
  const container = $('#control-container');
  container.innerHTML = '';
  tasks.forEach((task, index) => {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.dataset.index = index;

    const levelText = task.level === 'easy' ? 'Простое' : task.level === 'medium' ? 'Среднее' : 'Сложное';
    card.innerHTML = `
      <div class="task-header">
        <span class="task-level ${task.level}">${levelText}</span>
        <span style="font-size:0.8rem;color:var(--text-secondary);">№${index + 1}</span>
      </div>
      <div class="task-question">${task.question}</div>
    `;

    const body = document.createElement('div');
    body.className = 'task-body';

    if (task.type === 'choice') {
      const choicesDiv = document.createElement('div');
      choicesDiv.className = 'task-choices';
      task.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          choicesDiv.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          state.control.answers[index] = opt;
        });
        choicesDiv.appendChild(btn);
      });
      body.appendChild(choicesDiv);
    } else if (task.type === 'input') {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'task-input';
      input.placeholder = 'Введите ответ...';
      input.style.width = '100%';
      input.addEventListener('input', () => {
        state.control.answers[index] = input.value;
      });
      body.appendChild(input);
    } else if (task.type === 'truefalse') {
      const tfDiv = document.createElement('div');
      tfDiv.className = 'game-truefalse';
      const btnTrue = document.createElement('button');
      btnTrue.className = 'tf-btn tf-true';
      btnTrue.textContent = '✅ Верно';
      btnTrue.addEventListener('click', () => {
        tfDiv.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
        btnTrue.classList.add('selected');
        state.control.answers[index] = true;
      });
      const btnFalse = document.createElement('button');
      btnFalse.className = 'tf-btn tf-false';
      btnFalse.textContent = '❌ Неверно';
      btnFalse.addEventListener('click', () => {
        tfDiv.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
        btnFalse.classList.add('selected');
        state.control.answers[index] = false;
      });
      tfDiv.appendChild(btnTrue);
      tfDiv.appendChild(btnFalse);
      body.appendChild(tfDiv);
    } else if (task.type === 'order') {
      const list = document.createElement('ul');
      list.className = 'game-order-list';
      const shuffled = [...task.items].sort(() => Math.random() - 0.5);
      state.control.answers[index] = [...shuffled];
      shuffled.forEach((itemText, i) => {
        const li = document.createElement('li');
        li.className = 'game-order-item';
        li.innerHTML = `
          <span>${itemText}</span>
          <div class="order-controls">
            <button class="btn-small move-up" data-idx="${i}">▲</button>
            <button class="btn-small move-down" data-idx="${i}">▼</button>
          </div>
        `;
        list.appendChild(li);
      });
      list.addEventListener('click', (e) => {
        if (e.target.classList.contains('move-up') || e.target.classList.contains('move-down')) {
          const idx = parseInt(e.target.dataset.idx);
          const isUp = e.target.classList.contains('move-up');
          const arr = state.control.answers[index];
          if (isUp && idx > 0) [arr[idx], arr[idx - 1]] = [arr[idx - 1], arr[idx]];
          else if (!isUp && idx < arr.length - 1) [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
          const newList = Array.from(list.children);
          arr.forEach((text, i) => { newList[i].querySelector('span').textContent = text; });
        }
      });
      body.appendChild(list);
    } else if (task.type === 'match') {
      const matchDiv = document.createElement('div');
      matchDiv.className = 'game-match';
      const leftCol = document.createElement('div'); leftCol.className = 'match-col';
      const rightCol = document.createElement('div'); rightCol.className = 'match-col';
      task.pairs.forEach((pair, i) => {
        const btn = document.createElement('button');
        btn.className = 'match-btn left-btn'; btn.textContent = pair.left; btn.dataset.idx = i;
        leftCol.appendChild(btn);
      });
      const shuffledRights = task.pairs.map((p, i) => ({ text: p.right, idx: i })).sort(() => Math.random() - 0.5);
      shuffledRights.forEach((item) => {
        const btn = document.createElement('button');
        btn.className = 'match-btn right-btn'; btn.textContent = item.text; btn.dataset.idx = item.idx;
        rightCol.appendChild(btn);
      });
      matchDiv.appendChild(leftCol); matchDiv.appendChild(rightCol);
      body.appendChild(matchDiv);
      state.control.answers[index] = { matched: 0, total: task.pairs.length };
      let selectedLeft = null;
      matchDiv.addEventListener('click', (e) => {
        if (e.target.classList.contains('left-btn')) {
          matchDiv.querySelectorAll('.left-btn').forEach(b => b.classList.remove('selected'));
          e.target.classList.add('selected');
          selectedLeft = e.target;
        } else if (e.target.classList.contains('right-btn') && selectedLeft) {
          if (e.target.classList.contains('matched')) return;
          if (selectedLeft.dataset.idx === e.target.dataset.idx) {
            selectedLeft.classList.add('matched'); e.target.classList.add('matched');
            selectedLeft.classList.remove('selected'); selectedLeft = null;
            state.control.answers[index].matched++;
          } else {
            e.target.classList.add('wrong');
            setTimeout(() => e.target.classList.remove('wrong'), 500);
          }
        }
      });
    } else if (task.type === 'categorize') {
      const catDiv = document.createElement('div');
      catDiv.className = 'game-categorize';
      const itemsPool = document.createElement('div');
      itemsPool.className = 'cat-items-pool';
      const shuffledItems = [...task.items].sort(() => Math.random() - 0.5);
      state.control.answers[index] = {};
      shuffledItems.forEach(item => {
        const el = document.createElement('div');
        el.className = 'cat-item';
        el.textContent = item.text;
        el.dataset.cat = item.cat;
        el.addEventListener('click', () => {
          itemsPool.querySelectorAll('.cat-item').forEach(i => i.classList.remove('selected'));
          el.classList.add('selected');
        });
        itemsPool.appendChild(el);
      });
      const binsDiv = document.createElement('div');
      binsDiv.className = 'cat-bins';
      task.categories.forEach(cat => {
        const bin = document.createElement('div');
        bin.className = 'cat-bin';
        bin.dataset.cat = cat;
        const title = document.createElement('h4');
        title.textContent = cat;
        bin.appendChild(title);
        const dropZone = document.createElement('div');
        dropZone.className = 'cat-drop-zone';
        bin.appendChild(dropZone);
        bin.addEventListener('click', () => {
          const selected = itemsPool.querySelector('.cat-item.selected');
          if (selected) {
            selected.classList.remove('selected');
            dropZone.appendChild(selected);
            state.control.answers[index][selected.textContent] = cat;
          }
        });
        binsDiv.appendChild(bin);
      });
      itemsPool.addEventListener('click', (e) => {
        if (e.target.classList.contains('cat-item') && e.target.parentElement.classList.contains('cat-drop-zone')) {
          itemsPool.appendChild(e.target);
          delete state.control.answers[index][e.target.textContent];
        }
      });
      catDiv.appendChild(itemsPool);
      catDiv.appendChild(binsDiv);
      body.appendChild(catDiv);
    }

    card.appendChild(body);
    container.appendChild(card);
  });
}

// ===== Таймер =====
function startTimer() {
  stopTimer();
  state.control.timerInterval = setInterval(() => {
    state.control.elapsedSeconds = Math.floor((Date.now() - state.control.startTime) / 1000);
    const mins = Math.floor(state.control.elapsedSeconds / 60).toString().padStart(2, '0');
    const secs = (state.control.elapsedSeconds % 60).toString().padStart(2, '0');
    $('#control-timer').textContent = `${mins}:${secs}`;
  }, 1000);
}

function stopTimer() {
  if (state.control.timerInterval) {
    clearInterval(state.control.timerInterval);
    state.control.timerInterval = null;
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

// ===== Завершение контрольной =====
function finishControlWork() {
  const unanswered = state.control.variant1.length - Object.keys(state.control.answers).length;
  if (unanswered > 0) {
    if (!confirm(`Вы не ответили на ${unanswered} заданий. Завершить работу?`)) return;
  } else {
    if (!confirm('Завершить контрольную работу?')) return;
  }

  stopTimer();
  const tasks = state.control.variant1;
  let correctCount = 0;
  const reviewData = [];

  tasks.forEach((task, index) => {
    const userAnswer = state.control.answers[index];
    const isCorrect = checkControlAnswer(task, userAnswer);
    if (isCorrect) correctCount++;
    reviewData.push({ task, userAnswer, isCorrect });
  });

  const total = tasks.length;
  const percent = Math.round((correctCount / total) * 100);
  const grade = calculateGrade(percent);

  state.control.results = {
    correctCount,
    total,
    percent,
    grade,
    time: state.control.elapsedSeconds,
    review: reviewData
  };

  renderResults();
  showScreen('results');
}

function checkControlAnswer(task, userAnswer) {
  if (userAnswer === undefined || userAnswer === null || userAnswer === '') return false;

  if (task.type === 'choice' || task.type === 'input') {
    const ua = userAnswer.toString().trim().toLowerCase().replace(/ё/g, 'е');
    const ca = (task.answer || '').toString().trim().toLowerCase().replace(/ё/g, 'е');
    return ua === ca;
  } else if (task.type === 'truefalse') {
    return userAnswer === task.answer;
  } else if (task.type === 'order') {
    const ua = userAnswer.map(s => s.toLowerCase().trim());
    const ca = task.correct.map(s => s.toLowerCase().trim());
    return JSON.stringify(ua) === JSON.stringify(ca);
  } else if (task.type === 'match') {
    return userAnswer.matched === userAnswer.total;
  } else if (task.type === 'categorize') {
    const totalItems = task.items.length;
    let correctCount = 0;
    task.items.forEach(item => {
      if (userAnswer[item.text] === item.cat) correctCount++;
    });
    return correctCount === totalItems;
  }
  return false;
}

function calculateGrade(percent) {
  if (percent >= 90) return 5;
  if (percent >= 75) return 4;
  if (percent >= 50) return 3;
  return 2;
}

function renderResults() {
  const r = state.control.results;
  const gradeEl = $('#results-grade');
  gradeEl.textContent = r.grade;
  gradeEl.className = 'results-grade-circle grade-' + r.grade;

  $('#results-correct').textContent = r.correctCount;
  $('#results-total').textContent = r.total;
  $('#results-percent').textContent = r.percent;
  $('#results-time').textContent = formatTime(r.time);

  const reviewContainer = $('#results-review');
  reviewContainer.innerHTML = '';
  r.review.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'review-card ' + (item.isCorrect ? 'correct' : 'incorrect');

    let userAnswerText = '—';
    if (item.userAnswer !== undefined && item.userAnswer !== null) {
      if (typeof item.userAnswer === 'boolean') userAnswerText = item.userAnswer ? 'Верно' : 'Неверно';
      else if (Array.isArray(item.userAnswer)) userAnswerText = item.userAnswer.join(' → ');
      else if (typeof item.userAnswer === 'object') userAnswerText = JSON.stringify(item.userAnswer);
      else userAnswerText = item.userAnswer.toString() || '—';
    }

    let correctAnswerText = '';
    if (item.task.type === 'choice' || item.task.type === 'input') correctAnswerText = item.task.answer;
    else if (item.task.type === 'truefalse') correctAnswerText = item.task.answer ? 'Верно' : 'Неверно';
    else if (item.task.type === 'order') correctAnswerText = item.task.correct.join(' → ');
    else if (item.task.type === 'match') correctAnswerText = item.task.pairs.map(p => `${p.left} ↔ ${p.right}`).join('; ');
    else if (item.task.type === 'categorize') correctAnswerText = item.task.items.map(it => `${it.text} → ${it.cat}`).join('; ');

    card.innerHTML = `
      <div class="review-header">
        <span>№${i + 1}. <span class="task-level ${item.task.level}" style="font-size:0.7rem;">${item.task.level}</span></span>
        <span class="review-status ${item.isCorrect ? 'correct' : 'incorrect'}">${item.isCorrect ? '✅ Верно' : '❌ Неверно'}</span>
      </div>
      <div class="review-question">${item.task.question}</div>
      <div class="review-answers">
        <div class="your-answer">Ваш ответ: ${userAnswerText}</div>
        <div class="correct-answer">Правильный ответ: ${correctAnswerText}</div>
      </div>
      <div class="review-solution">💡 ${item.task.solution || 'Решение не указано.'}</div>
    `;
    reviewContainer.appendChild(card);
  });
}


// ===== ГЕНЕРАЦИЯ PDF ПРОВЕРОЧНОЙ БЕЗ ЗАПУСКА ЭЛЕКТРОННОЙ ВЕРСИИ =====
function generateTestPDFDirect() {
  if (!state.currentTopic) {
    alert('Сначала выберите тему.');
    return;
  }
  const topic = state.currentTopic;
  const allTasks = collectTopicTasks(topic);

  if (allTasks.easy.length < 4 || allTasks.medium.length < 4 || allTasks.hard.length < 2) {
    alert(`Недостаточно заданий для проверочной.\nНужно: 4 простых, 4 средних, 2 сложных.\nЕсть: ${allTasks.easy.length} простых, ${allTasks.medium.length} средних, ${allTasks.hard.length} сложных.`);
    return;
  }

  // Генерируем 2 варианта
  const v1 = selectRandomTasks(allTasks, 4, 4, 2);
  const v1Ids = new Set(v1.map(t => t.id));
  const pool2 = {
    easy: allTasks.easy.filter(t => !v1Ids.has(t.id)),
    medium: allTasks.medium.filter(t => !v1Ids.has(t.id)),
    hard: allTasks.hard.filter(t => !v1Ids.has(t.id))
  };
  let v2;
  if (pool2.easy.length >= 4 && pool2.medium.length >= 4 && pool2.hard.length >= 2) {
    v2 = selectRandomTasks(pool2, 4, 4, 2);
  } else {
    v2 = selectRandomTasks(allTasks, 4, 4, 2);
  }

  buildAssessmentPDF({
    title: 'ПРОВЕРОЧНАЯ РАБОТА',
    subtitle: `Тема: ${topic.title}`,
    classNum: state.currentClass,
    v1: v1,
    v2: v2,
    isControl: false,
    fileName: `проверочная_${topic.id}_${new Date().toISOString().slice(0, 10)}.pdf`
  });
}

// ===== ГЕНЕРАЦИЯ PDF КОНТРОЛЬНОЙ БЕЗ ЗАПУСКА ЭЛЕКТРОННОЙ ВЕРСИИ =====
function generateControlPDFDirect() {
  if (!state.currentTopic || !state.currentClass) {
    alert('Сначала выберите тему.');
    return;
  }

  // Находим раздел
  const classData = APP_DATA[state.currentClass];
  let currentSection = null;
  for (const section of classData.sections) {
    if (section.topics.some(t => t.id === state.currentTopic.id)) {
      currentSection = section;
      break;
    }
  }
  if (!currentSection) {
    alert('Не удалось найти раздел.');
    return;
  }

  // Собираем задания из ВСЕХ тем раздела
  const allTasks = { easy: [], medium: [], hard: [] };
  currentSection.topics.forEach(topic => {
    const topicTasks = collectTopicTasks(topic);
    allTasks.easy = allTasks.easy.concat(topicTasks.easy);
    allTasks.medium = allTasks.medium.concat(topicTasks.medium);
    allTasks.hard = allTasks.hard.concat(topicTasks.hard);
  });

  if (allTasks.easy.length < 8 || allTasks.medium.length < 8 || allTasks.hard.length < 4) {
    alert(`Недостаточно заданий для контрольной по разделу.\nНужно: 8 простых, 8 средних, 4 сложных.\nЕсть: ${allTasks.easy.length} простых, ${allTasks.medium.length} средних, ${allTasks.hard.length} сложных.\n\nРаздел: ${currentSection.title}`);
    return;
  }

  const v1 = selectRandomTasks(allTasks, 8, 8, 4);
  const v1Ids = new Set(v1.map(t => t.id));
  const pool2 = {
    easy: allTasks.easy.filter(t => !v1Ids.has(t.id)),
    medium: allTasks.medium.filter(t => !v1Ids.has(t.id)),
    hard: allTasks.hard.filter(t => !v1Ids.has(t.id))
  };
  let v2;
  if (pool2.easy.length >= 8 && pool2.medium.length >= 8 && pool2.hard.length >= 4) {
    v2 = selectRandomTasks(pool2, 8, 8, 4);
  } else {
    v2 = selectRandomTasks(allTasks, 8, 8, 4);
  }

  buildAssessmentPDF({
    title: 'КОНТРОЛЬНАЯ РАБОТА',
    subtitle: `Раздел: ${currentSection.title}`,
    classNum: state.currentClass,
    v1: v1,
    v2: v2,
    isControl: true,
    fileName: `контрольная_${currentSection.title.replace(/[^\wа-яА-ЯёЁ]/g, '_').slice(0, 30)}_${new Date().toISOString().slice(0, 10)}.pdf`
  });
}

// ===== УНИВЕРСАЛЬНЫЙ ГЕНЕРАТОР PDF =====
function buildAssessmentPDF(opts) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  
  // ✅ ПРИМЕНЯЕМ ШРИФТ С КИРИЛЛИЦЕЙ
  if (!applyCyrillicFont(doc)) {
    alert('Шрифт ещё загружается. Попробуйте через несколько секунд.');
    return;
  }
  const { title, subtitle, classNum, v1, v2, isControl, fileName } = opts;

  // ===== СТРАНИЦА 1: Титульный лист =====
  doc.setFontSize(20);
  doc.text(title, 105, 30, { align: 'center' });
  doc.setFontSize(12);
  doc.text(subtitle, 105, 45, { align: 'center' });
  doc.setFontSize(11);
  doc.text(`Класс: ${classNum}`, 105, 60, { align: 'center' });
  doc.text('Вариант 1', 105, 75, { align: 'center' });
  doc.setFontSize(10);
  doc.text('ФИО ученика: _________________________________', 20, 100);
  doc.text('Дата: _______________', 20, 115);

  // Функция для вывода варианта
  function renderVariant(variant, variantTitle) {
    doc.addPage();
    doc.setFontSize(16);
    doc.text(variantTitle, 105, 15, { align: 'center' });
    let y = 25;
    variant.forEach((task, i) => {
      if (y > 270) { doc.addPage(); y = 15; }
      doc.setFontSize(11);
      const qLines = doc.splitTextToSize(`${i + 1}. ${task.question}`, 170);
      doc.text(qLines, 15, y);
      y += qLines.length * 5 + 2;
      if (task.type === 'choice') {
        task.options.forEach((opt, j) => {
          if (y > 280) { doc.addPage(); y = 15; }
          doc.setFontSize(10);
          doc.text(`${String.fromCharCode(65 + j)}) ${opt}`, 20, y);
          y += 5;
        });
      } else if (task.type === 'truefalse') {
        doc.setFontSize(10);
        doc.text('[ ] Верно    [ ] Неверно', 20, y);
        y += 5;
      } else {
        doc.setFontSize(10);
        doc.text('Ответ: __________________________________________', 20, y);
        y += 5;
      }
      y += 4;
    });
  }

  // ===== ВАРИАНТ 1 =====
  renderVariant(v1, 'ВАРИАНТ 1');

  // ===== ВАРИАНТ 2 =====
  renderVariant(v2, 'ВАРИАНТ 2');

  // ===== БЛАНК ОТВЕТОВ =====
  doc.addPage();
  doc.setFontSize(16);
  doc.text('БЛАНК ОТВЕТОВ', 105, 15, { align: 'center' });
  doc.setFontSize(10);
  doc.text('Вариант 1', 15, 25);
  doc.text('Вариант 2', 110, 25);
  let y = 32;
  const totalTasks = v1.length;
  for (let i = 0; i < totalTasks; i++) {
    if (y > 280) { doc.addPage(); y = 15; }
    doc.setFontSize(9);
    doc.text(`${(i + 1).toString().padStart(2, '0')}. ____________`, 15, y);
    doc.text(`${(i + 1).toString().padStart(2, '0')}. ____________`, 110, y);
    y += 6;
  }

  // ===== ОТВЕТЫ ДЛЯ УЧИТЕЛЯ: ВАРИАНТ 1 =====
  doc.addPage();
  doc.setFontSize(16);
  doc.text('ОТВЕТЫ И РЕШЕНИЯ (для учителя)', 105, 15, { align: 'center' });
  doc.setFontSize(12);
  doc.text('ВАРИАНТ 1', 15, 28);
  y = 35;
  v1.forEach((task, i) => {
    if (y > 270) { doc.addPage(); y = 15; }
    doc.setFontSize(10);
    doc.text(`${i + 1}. ${task.answer !== undefined ? task.answer : '—'}`, 15, y);
    y += 5;
    doc.setFontSize(8);
    const solLines = doc.splitTextToSize(`${task.solution || '—'}`, 170);
    doc.text(solLines, 15, y);
    y += solLines.length * 4 + 2;
  });

  // ===== ОТВЕТЫ ДЛЯ УЧИТЕЛЯ: ВАРИАНТ 2 =====
  doc.addPage();
  doc.setFontSize(12);
  doc.text('ВАРИАНТ 2', 15, 15);
  y = 22;
  v2.forEach((task, i) => {
    if (y > 270) { doc.addPage(); y = 15; }
    doc.setFontSize(10);
    doc.text(`${i + 1}. ${task.answer !== undefined ? task.answer : '—'}`, 15, y);
    y += 5;
    doc.setFontSize(8);
    const solLines = doc.splitTextToSize(`${task.solution || '—'}`, 170);
    doc.text(solLines, 15, y);
    y += solLines.length * 4 + 2;
  });

  // ===== ШКАЛА ОЦЕНИВАНИЯ =====
  if (y > 230) { doc.addPage(); y = 15; }
  y += 5;
  doc.setFontSize(11);
  doc.text('Шкала оценивания:', 15, y); y += 6;
  doc.setFontSize(9);
  if (isControl) {
    doc.text('5 (отлично)  — 90-100% правильных ответов (18-20 заданий)', 20, y); y += 5;
    doc.text('4 (хорошо)   — 75-89% правильных ответов (15-17 заданий)', 20, y); y += 5;
    doc.text('3 (удовл.)   — 50-74% правильных ответов (10-14 заданий)', 20, y); y += 5;
    doc.text('2 (неудовл.) — менее 50% правильных ответов (0-9 заданий)', 20, y);
  } else {
    doc.text('5 (отлично)  — 90-100% правильных ответов (9-10 заданий)', 20, y); y += 5;
    doc.text('4 (хорошо)   — 75-89% правильных ответов (7-8 заданий)', 20, y); y += 5;
    doc.text('3 (удовл.)   — 50-74% правильных ответов (5-6 заданий)', 20, y); y += 5;
    doc.text('2 (неудовл.) — менее 50% правильных ответов (0-4 заданий)', 20, y);
  }

  // ===== СКАЧИВАНИЕ =====
  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);
  if (window.WebApp && typeof window.WebApp.downloadFile === 'function') {
    window.WebApp.downloadFile({ url: url, fileName: fileName }).catch(() => {
      const a = document.createElement('a');
      a.href = url; a.download = fileName; a.click();
    });
  } else {
    const a = document.createElement('a');
    a.href = url; a.download = fileName; a.click();
  }
}

function initAdmin() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('admin') === 'true') {
    $('#admin-panel').classList.remove('hidden');
  }
  $('#admin-type').addEventListener('change', (e) => {
    $('#admin-choice-options').style.display = e.target.value === 'choice' ? 'block' : 'none';
  });
  $('#admin-save').addEventListener('click', () => {
    const topicId = state.currentTopic ? state.currentTopic.id : 'custom';
    const level = $('#admin-level').value;
    const question = $('#admin-question').value.trim();
    const type = $('#admin-type').value;
    const answer = $('#admin-answer').value.trim();
    const solution = $('#admin-solution').value.trim();
    if (!question || !answer) { alert('Заполните вопрос и ответ.'); return; }
    const newTask = {
      id: 'custom_' + Date.now(),
      topicId,
      level,
      type,
      question,
      answer,
      solution
    };
    if (type === 'choice') {
      newTask.options = [
        $('#admin-opt1').value.trim(),
        $('#admin-opt2').value.trim(),
        $('#admin-opt3').value.trim(),
        $('#admin-opt4').value.trim()
      ].filter(Boolean);
      if (newTask.options.length < 4) { alert('Заполните 4 варианта.'); return; }
    }
    state.customTasks.push(newTask);
    localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
    alert('Задание сохранено!');
    $('#admin-question').value = '';
    $('#admin-answer').value = '';
    $('#admin-solution').value = '';
    $('#admin-opt1').value = '';
    $('#admin-opt2').value = '';
    $('#admin-opt3').value = '';
    $('#admin-opt4').value = '';
  });
  $('#admin-export').addEventListener('click', () => {
    const data = JSON.stringify(state.customTasks, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'custom_tasks.json'; a.click();
  });
  $('#admin-import').addEventListener('click', () => $('#admin-file-input').click());
  $('#admin-file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (Array.isArray(imported)) {
          state.customTasks = state.customTasks.concat(imported);
          localStorage.setItem('customTasks', JSON.stringify(state.customTasks));
          alert(`Импортировано ${imported.length} заданий.`);
        } else {
          alert('Неверный формат файла.');
        }
      } catch (err) {
        alert('Ошибка чтения JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}