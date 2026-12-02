/* КОД//КВЕСТ — учебные данные: 3 возраста × 5 модулей × 15 миссий.
   Все карты и решения проверяются встроенным интерпретатором (см. tests). */
(function () {
  'use strict';

  // ---------- helpers для описания решений (AST блоков) ----------
  const mv = (n = 1) => Array.from({ length: n }, () => ({ type: 'move' }));
  const turn = (d) => ({ type: d === 'left' ? 'turn_left' : 'turn_right' });
  const rep = (n, body) => ({ type: 'repeat', count: n, body });
  const wh = (cond, body) => ({ type: 'while', cond, body });
  const iff = (cond, body, elseBody) => ({ type: 'if', cond, body, else: elseBody || [] });
  const say = (text) => ({ type: 'say', text });
  const setv = (name, value) => ({ type: 'set_var', name, value });
  const chg = (name, delta) => ({ type: 'change_var', name, delta });
  const def = (name, body) => ({ type: 'def_func', name, body });
  const call = (name) => ({ type: 'call_func', name });
  const sensor = (name) => ({ type: 'sensor', name });
  const num = (value) => ({ type: 'number', value });
  const vr = (name) => ({ type: 'var', name });
  const cmp = (op, left, right) => ({ type: 'compare', op, left, right });
  const logic = (op, left, right) => ({ type: 'logic', op, left, right });
  const not = (value) => ({ type: 'not', value });
  const lc = (name) => ({ type: 'list_create', name });
  const la = (name, value) => ({ type: 'list_add', name, value });
  const ll = (name) => ({ type: 'list_len', name });
  const atk = { type: 'attack' };
  const sh = { type: 'shield' };
  const wait = { type: 'wait' };

  const S = {
    wall: sensor('wall_ahead'),
    coin: sensor('coin_ahead'),
    hazard: sensor('hazard_ahead'),
    goal: sensor('at_goal'),
    boss: sensor('boss_ahead'),
    item: sensor('item_ahead'),
    energy: sensor('energy'),
    steps: sensor('steps'),
  };

  // ---------- генератор карт ----------
  function buildMap(w, h, path, opts = {}) {
    const g = Array.from({ length: h }, () => Array(w).fill('#'));
    const set = (x, y, ch) => { if (y >= 0 && y < h && x >= 0 && x < w) g[y][x] = ch; };
    path.forEach(([x, y]) => set(x, y, '.'));
    (opts.open || []).forEach(([x, y]) => set(x, y, '.'));
    const [sx, sy] = path[0];
    set(sx, sy, 'S');
    const [gx, gy] = path[path.length - 1];
    set(gx, gy, 'G');
    (opts.coins || []).forEach((i) => { const [x, y] = path[i]; if (!(x === sx && y === sy) && !(x === gx && y === gy)) set(x, y, 'c'); });
    (opts.hazards || []).forEach(([x, y]) => set(x, y, 'h'));
    if (opts.bossIndex != null) { const [x, y] = path[opts.bossIndex]; set(x, y, 'B'); }
    return g.map((r) => r.join(''));
  }

  function dirFromPath(path) {
    if (path.length < 2) return 0;
    const dx = path[1][0] - path[0][0], dy = path[1][1] - path[0][1];
    if (dx > 0) return 0; if (dy > 0) return 1; if (dx < 0) return 2; return 3;
  }

  const straight = (n, y = 1) => Array.from({ length: n + 1 }, (_, i) => [i, y]);
  const elbow = (a, b, x0 = 0, y0 = 1) => {
    const p = [];
    for (let i = 0; i <= a; i++) p.push([x0 + i, y0]);
    for (let j = 1; j <= b; j++) p.push([x0 + a, y0 + j]);
    return p;
  };
  const zig = (a, b, c) => {
    const p = elbow(a, b);
    const [x, y] = p[p.length - 1];
    for (let i = 1; i <= c; i++) p.push([x + i, y]);
    return p;
  };
  const stairs = (n, x0 = 0, y0 = 1) => {
    const p = [[x0, y0]];
    let x = x0, y = y0;
    for (let i = 0; i < n; i++) { x += 1; p.push([x, y]); y += 1; p.push([x, y]); }
    return p;
  };

  function countNodes(nodes) {
    let n = 0;
    const walk = (x) => {
      if (Array.isArray(x)) return x.forEach(walk);
      if (!x || typeof x !== 'object') return;
      n++;
      ['body', 'else'].forEach((k) => x[k] && walk(x[k]));
      ['cond', 'value', 'left', 'right'].forEach((k) => x[k] && walk(x[k]));
    };
    walk(nodes);
    return n;
  }

  const THEMES = ['cosmo', 'neon', 'capy', 'meme', 'boss'];
  const THEME_NAMES = {
    cosmo: 'Космо-кот', neon: 'Неон-раннер', capy: 'Капибара-курьер', meme: 'Мем-лаборатория', boss: 'Босс-баттл',
  };

  const MODULES = [
    { id: 'm1', title: 'Команды и порядок', icon: 'footprints', color: '#38bdf8', desc: 'Шаг, поворот, действие. Учимся мыслить как алгоритм.', groups: ['Движение', 'Действия'] },
    { id: 'm2', title: 'Циклы: повторяй!', icon: 'repeat-2', color: '#f59e0b', desc: 'Повторить N раз и while — пусть код работает за тебя.', groups: ['Циклы'] },
    { id: 'm3', title: 'Условия и датчики', icon: 'git-branch', color: '#a78bfa', desc: 'Если… то… иначе. Персонаж сам принимает решения.', groups: ['Условия', 'Датчики', 'Логика'] },
    { id: 'm4', title: 'Переменные и данные', icon: 'variable', color: '#34d399', desc: 'Счётчики, энергия, списки-инвентарь. Данные оживают.', groups: ['Переменные', 'Списки'] },
    { id: 'm5', title: 'Функции и мини-игра', icon: 'function-square', color: '#fb7185', desc: 'Собери свои команды и победи босса в финале.', groups: ['Функции', 'Босс'] },
  ];

  const TRACKS = [
    { id: 'junior', age: '7–9 лет', grade: '1–3 класс', title: 'Первый уровень', tag: 'НОВИЧОК', color: '#38bdf8', mascot: 'cat',
      blurb: 'Космо-кот учится ходить. Большие блоки, простые миссии, много мемов.',
      skills: ['Порядок команд', 'Повторения', 'Простые «если»', 'Счётчик', 'Своя команда'] },
    { id: 'middle', age: '10–12 лет', grade: '4–6 класс', title: 'Про-режим', tag: 'ПРО', color: '#a78bfa', mascot: 'robot',
      blurb: 'Неон-раннер и капибара-курьер. Циклы while, логика, списки и боссы.',
      skills: ['Алгоритмы', 'for / while', 'if / else / and / or', 'Переменные и списки', 'Функции'] },
    { id: 'senior', age: '13–14 лет', grade: '7–9 класс', title: 'Босс-режим', tag: 'БОСС', color: '#fb7185', mascot: 'capy',
      blurb: 'Вложенные циклы, сложные условия, структуры данных и финальный босс-баг.',
      skills: ['Декомпозиция', 'Вложенные циклы', 'Сложная логика', 'Структуры данных', 'Мини-проект'] },
  ];

  const BLOCK_LABELS = {
    move: 'шаг вперёд', turn_left: 'повернуть налево', turn_right: 'повернуть направо',
    wait: 'ждать', say: 'сказать', attack: 'атака', shield: 'щит',
    repeat: 'повторить N раз', while: 'повторять пока', if: 'если… то', if_else: 'если… то… иначе',
    set_var: 'установить переменную', change_var: 'изменить переменную',
    list_create: 'создать список', list_add: 'добавить в список', list_len: 'длина списка', list_get: 'элемент списка',
    def_func: 'моя функция', call_func: 'вызвать функцию',
    sensor: 'датчик', number: 'число', var: 'переменная', compare: 'сравнение', logic: 'и / или', not: 'не',
  };

  // какие блоки доступны в каждом модуле (накопительно)
  const BASE = ['move', 'turn_left', 'turn_right', 'say'];
  const ALLOWED = {
    junior: [
      [...BASE, 'wait'],
      [...BASE, 'wait', 'repeat', 'number'],
      [...BASE, 'wait', 'repeat', 'number', 'if', 'sensor'],
      [...BASE, 'wait', 'repeat', 'number', 'if', 'sensor', 'set_var', 'change_var', 'var', 'compare'],
      [...BASE, 'wait', 'repeat', 'number', 'if', 'sensor', 'set_var', 'change_var', 'var', 'compare', 'def_func', 'call_func', 'attack', 'shield'],
    ],
    middle: [
      [...BASE, 'wait', 'repeat', 'number'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic', 'set_var', 'change_var', 'var', 'list_create', 'list_add', 'list_len', 'list_get'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic', 'set_var', 'change_var', 'var', 'list_create', 'list_add', 'list_len', 'list_get', 'def_func', 'call_func', 'attack', 'shield'],
    ],
    senior: [
      [...BASE, 'wait', 'repeat', 'number', 'def_func', 'call_func'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'def_func', 'call_func'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic', 'def_func', 'call_func'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic', 'set_var', 'change_var', 'var', 'list_create', 'list_add', 'list_len', 'list_get', 'def_func', 'call_func'],
      [...BASE, 'wait', 'repeat', 'number', 'while', 'sensor', 'not', 'if', 'if_else', 'compare', 'logic', 'set_var', 'change_var', 'var', 'list_create', 'list_add', 'list_len', 'list_get', 'def_func', 'call_func', 'attack', 'shield'],
    ],
  };

  const MISSIONS = [];
  function add(track, mod, idx, cfg) {
    const path = cfg.path;
    const map = cfg.map || buildMap(cfg.w || Math.max(...path.map((p) => p[0])) + 2, cfg.h || Math.max(...path.map((p) => p[1])) + 2, path, cfg);
    const par = countNodes(cfg.solution);
    MISSIONS.push({
      id: `${track}-${mod}-${idx}`,
      track, module: mod, index: idx,
      title: cfg.title, story: cfg.story || '', goal: cfg.goal,
      map, startDir: cfg.startDir != null ? cfg.startDir : dirFromPath(path),
      theme: cfg.theme || THEMES[(mod - 1) % 5],
      allowed: ALLOWED[track][mod - 1],
      required: cfg.required || [],
      solution: cfg.solution,
      par,
      hints: cfg.hints || [],
      bossHP: cfg.bossHP || 0,
      req: cfg.req || { coins: 'all' },
      energy: cfg.energy || 100,
    });
  }

  // ================= JUNIOR =================
  add('junior', 1, 1, {
    title: 'Первый шаг', story: 'Космо-кот вышел в открытый космос. Доведи его до портала!',
    goal: 'Дойди до портала и собери все кристаллы.', path: straight(4), coins: [1, 2, 3],
    solution: [...mv(4)], hints: ['Блок «шаг вперёд» двигает кота на одну клетку вперёд.', 'Поставь 4 шага подряд — порядок важен!'],
  });
  add('junior', 1, 2, {
    title: 'Поворот направо', story: 'Портал внизу. Кот не умеет ходить боком — поверни его!',
    goal: 'Собери кристаллы и дойди до портала.', path: elbow(3, 3), coins: [1, 2, 4, 5],
    solution: [...mv(3), turn('right'), ...mv(3)], hints: ['Сначала иди вправо, потом поверни направо и иди вниз.', 'Поворот не двигает кота — он только меняет направление.'],
  });
  add('junior', 1, 3, {
    title: 'Зигзаг удачи', story: 'Мемный коридор: вправо, вниз, снова вправо. Собери всё!',
    goal: 'Собери все кристаллы и дойди до портала.', path: zig(2, 2, 2), coins: [1, 3, 5],
    solution: [...mv(2), turn('right'), ...mv(2), turn('left'), ...mv(2)], hints: ['После движения вниз поверни налево, чтобы снова идти вправо.', 'Считай клетки: 2 шага, поворот, 2 шага, поворот, 2 шага.'],
  });

  add('junior', 2, 1, {
    title: 'Длинный коридор', story: '8 шагов? Скучно! Пусть цикл сделает всё за тебя.',
    goal: 'Дойди до портала. Для 3 звёзд используй «повторить».', path: straight(8), coins: [2, 4, 6],
    solution: [rep(8, mv(1))], required: ['repeat'], hints: ['Внутри блока «повторить 8 раз» положи один шаг.', 'Цикл повторит вложенные команды 8 раз.'],
  });
  add('junior', 2, 2, {
    title: 'Лестница в небо', story: 'Ступеньки: шаг вправо, шаг вниз. Повтори этот узор!',
    goal: 'Поднимись по лестнице к порталу.', path: stairs(4), coins: [1, 3, 5, 7],
    solution: [rep(4, [...mv(1), turn('right'), ...mv(1), turn('left')])], required: ['repeat'],
    hints: ['Одна ступенька: шаг, поворот направо, шаг, поворот налево.', 'Положи эти 4 команды внутрь «повторить 4 раза».'],
  });
  add('junior', 2, 3, {
    title: 'Неон-забег', story: 'Скоростной забег на 10 клеток. Только цикл, только хардкор!',
    goal: 'Доберись до портала за один цикл.', path: straight(10), coins: [1, 3, 5, 7, 9],
    solution: [rep(10, mv(1))], required: ['repeat'], hints: ['Один блок «повторить 10 раз» + один шаг внутри.', 'Не клади 10 отдельных шагов — это не эффективно!'],
  });

  add('junior', 3, 1, {
    title: 'Умный поворот', story: 'Кот видит стену датчиком. Научи его поворачивать сам!',
    goal: 'Дойди до портала. Для 3 звёзд используй «если».', path: elbow(4, 4), coins: [1, 2, 5, 6],
    solution: [rep(8, [iff(S.wall, [turn('right')]), ...mv(1)])], required: ['if'],
    hints: ['Внутри цикла: если стена впереди — поверни направо, затем шаг.', 'Датчик «стена впереди» проверяет клетку перед котом.'],
  });
  add('junior', 3, 2, {
    title: 'Кристалльный радар', story: 'Кот комментирует каждый кристалл. Мемное комбо!',
    goal: 'Собери кристаллы и дойди до портала.', path: elbow(3, 3), coins: [1, 2, 4, 5],
    solution: [rep(3, [iff(S.coin, [say('Кристалл!')]), ...mv(1)]), turn('right'), rep(3, [iff(S.coin, [say('Ещё один!')]), ...mv(1)])],
    required: ['if'], hints: ['Если кристалл впереди — скажи что-нибудь, потом шаг.', 'После первого отрезка поверни направо.'],
  });
  add('junior', 3, 3, {
    title: 'Автопилот', story: 'Длинный коридор с поворотом. Кот должен справиться сам!',
    goal: 'Дойди до портала, используя датчик стены.', path: elbow(6, 5), coins: [2, 4, 7, 9],
    solution: [rep(11, [iff(S.wall, [turn('right')]), ...mv(1)])], required: ['if'],
    hints: ['Цикл на 11 шагов: если стена — поворот, потом шаг.', 'Кот сам повернёт, когда упрётся в стену.'],
  });

  add('junior', 4, 1, {
    title: 'Счётчик кристаллов', story: 'Считай кристаллы переменной score. Как в настоящей игре!',
    goal: 'Дойди до портала и набери score ≥ 3.', path: straight(5), coins: [1, 2, 3],
    req: { coins: 'all', varMin: { score: 3 } },
    solution: [setv('score', num(0)), rep(5, [iff(S.coin, [chg('score', num(1))]), ...mv(1)])],
    required: ['set_var', 'change_var'], hints: ['Сначала установи score = 0.', 'Если кристалл впереди — увеличь score на 1, потом шаг.'],
  });
  add('junior', 4, 2, {
    title: 'Береги энергию', story: 'Каждый шаг тратит 10 энергии. Дойди с запасом!',
    goal: 'Дойди до портала, сохранив energy ≥ 50.', path: straight(5), coins: [1, 3],
    req: { coins: 'all', varMin: { energy: 50 } },
    solution: [setv('energy', num(100)), rep(5, [...mv(1), chg('energy', num(-10))])],
    required: ['set_var', 'change_var'], hints: ['Установи energy = 100 перед циклом.', 'После каждого шага изменяй energy на -10.'],
  });
  add('junior', 4, 3, {
    title: 'Пять из пяти', story: 'Собери 5 кристаллов и посчитай их. GG!',
    goal: 'Собери все кристаллы, score ≥ 5.', path: straight(6), coins: [1, 2, 3, 4, 5],
    req: { coins: 'all', varMin: { score: 5 } },
    solution: [setv('score', num(0)), rep(6, [iff(S.coin, [chg('score', num(1))]), ...mv(1)])],
    required: ['set_var', 'change_var'], hints: ['score = 0, затем цикл: если кристалл — score + 1, шаг.', 'Кристаллы собираются автоматически, когда кот наступает на них.'],
  });

  add('junior', 5, 1, {
    title: 'Своя команда', story: 'Придумай команду «рывок» из 3 шагов и используй её дважды!',
    goal: 'Дойди до портала. Для 3 звёзд используй функцию.', path: straight(6), coins: [1, 3, 5],
    solution: [def('route', mv(3)), call('route'), call('route')], required: ['def_func', 'call_func'],
    hints: ['В блок «моя функция route» положи 3 шага.', 'Потом дважды вызови route — получится 6 шагов.'],
  });
  add('junior', 5, 2, {
    title: 'Комбо-ступеньки', story: 'Функция «ступенька» и цикл вызовов. Вот это комбо!',
    goal: 'Поднимись по лестнице к порталу.', path: stairs(3), coins: [1, 3, 5],
    solution: [def('step', [...mv(1), turn('right'), ...mv(1), turn('left')]), rep(3, [call('step')])],
    required: ['def_func', 'call_func'], hints: ['Функция step: шаг, поворот направо, шаг, поворот налево.', 'Повтори вызов step 3 раза.'],
  });
  add('junior', 5, 3, {
    title: 'Мини-босс', story: 'Баг-босс преградил путь! Атакуй и защищайся по очереди.',
    goal: 'Победи босса и дойди до портала.', path: straight(3), bossIndex: 2, bossHP: 2,
    req: { boss: true }, solution: [...mv(1), def('combo', [atk, sh]), call('combo'), call('combo'), ...mv(2)],
    required: ['def_func', 'call_func', 'attack'], hints: ['Подойди к боссу на 1 шаг.', 'Функция combo: атака + щит. Вызови её 2 раза, потом иди вперёд.'],
  });

  // ================= MIDDLE =================
  add('middle', 1, 1, {
    title: 'Капибара-курьер', story: 'Доставь посылку по маршруту с двумя поворотами.',
    goal: 'Собери всё и дойди до портала.', path: zig(4, 3, 3), coins: [1, 3, 5, 8],
    solution: [...mv(4), turn('right'), ...mv(3), turn('left'), ...mv(3)],
    hints: ['4 шага, поворот направо, 3 шага, поворот налево, 3 шага.', 'Следи за направлением: после движения вниз налево = вправо.'],
  });
  add('middle', 1, 2, {
    title: 'Серпантин', story: 'Три поворота подряд. Неон-раннер не сбавляет темп!',
    goal: 'Пройди серпантин и собери кристаллы.', path: zig(3, 2, 4), coins: [1, 4, 6, 8],
    solution: [...mv(3), turn('right'), ...mv(2), turn('left'), ...mv(4)],
    hints: ['Считай клетки до каждого поворота.', 'Поворот налево после движения вниз направляет вправо.'],
  });
  add('middle', 1, 3, {
    title: 'Лабиринт курьера', story: 'Длинный маршрут: вправо, вниз, вправо, вниз.',
    goal: 'Дойди до портала, собрав все кристаллы.', path: zig(5, 3, 4), coins: [2, 4, 7, 10],
    solution: [...mv(5), turn('right'), ...mv(3), turn('left'), ...mv(4)],
    hints: ['Разбей маршрут на отрезки: 5, 3, 4.', 'Между отрезками — повороты направо и налево.'],
  });

  add('middle', 2, 1, {
    title: 'While: до портала', story: 'Не считай шаги — пусть цикл работает, пока цель не достигнута.',
    goal: 'Дойди до портала. Для 3 звёзд используй while.', path: straight(9), coins: [2, 5, 7],
    solution: [wh(not(S.goal), mv(1))], required: ['while'],
    hints: ['Повторять пока НЕ «финиш впереди»… точнее пока не на финише.', 'Внутрь цикла положи один шаг.'],
  });
  add('middle', 2, 2, {
    title: 'Бесконечная лестница', story: 'Ступеньки повторяются, пока не достигнешь портала.',
    goal: 'Поднимись к порталу с помощью while.', path: stairs(5), coins: [1, 3, 5, 7, 9],
    solution: [wh(not(S.goal), [...mv(1), turn('right'), ...mv(1), turn('left')])], required: ['while'],
    hints: ['Тело цикла — одна ступенька: шаг, поворот, шаг, поворот.', 'Цикл остановится, когда кот окажется на портале.'],
  });
  add('middle', 2, 3, {
    title: 'Марафон', story: '12 клеток. Цикл while — твой лучший друг.',
    goal: 'Доберись до портала одним циклом.', path: straight(12), coins: [1, 4, 7, 10],
    solution: [wh(not(S.goal), mv(1))], required: ['while'],
    hints: ['Повторять пока не на финише: шаг.', 'Датчик «на финише» станет истинным на портале.'],
  });

  add('middle', 3, 1, {
    title: 'Если / иначе', story: 'Стена? Поворачивай. Нет? Иди. Полная автоматизация!',
    goal: 'Дойди до портала. Для 3 звёзд используй if/else.', path: elbow(5, 5), coins: [1, 3, 6, 8],
    solution: [wh(not(S.goal), [iff(S.wall, [turn('right')], mv(1))])], required: ['if_else', 'while'],
    hints: ['Внутри while: если стена — поворот направо, иначе — шаг.', 'Так кот сам пройдёт любой коридор с правыми поворотами.'],
  });
  add('middle', 3, 2, {
    title: 'Логика: и / или', story: 'Проверяй сразу два условия. Как настоящий прогер!',
    goal: 'Дойди до портала, используя логику.', path: elbow(6, 4), coins: [2, 4, 7, 9],
    solution: [wh(not(S.goal), [iff(logic('and', not(S.wall), not(S.goal)), mv(1), [turn('right')])])],
    required: ['logic', 'not'], hints: ['Если НЕ стена И НЕ финиш — шаг, иначе поворот.', 'Блок «и» требует истинности обоих условий.'],
  });
  add('middle', 3, 3, {
    title: 'Сравнение чисел', story: 'Ограничь число шагов сравнением. Защита от бесконечности!',
    goal: 'Дойди до портала, используя сравнение.', path: straight(8), coins: [1, 3, 5, 7],
    solution: [wh(logic('and', not(S.goal), cmp('<', S.steps, num(20))), mv(1))], required: ['compare'],
    hints: ['Повторять пока не финиш И шаги < 20.', 'Внутрь цикла положи один шаг.'],
  });

  add('middle', 4, 1, {
    title: 'Инвентарь', story: 'Собирай кристаллы в список inventory. Как в RPG!',
    goal: 'Собери ≥ 3 кристаллов в список и дойди до портала.', path: straight(6), coins: [1, 2, 3, 4],
    req: { coins: 'all', listMin: { inventory: 3 } },
    solution: [lc('inventory'), wh(not(S.goal), [iff(S.coin, [la('inventory', S.item)]), ...mv(1)])],
    required: ['list_create', 'list_add'], hints: ['Создай список inventory перед циклом.', 'Если кристалл впереди — добавь предмет впереди в список, потом шаг.'],
  });
  add('middle', 4, 2, {
    title: 'Счётчик + список', story: 'Считай кристаллы переменной и сохраняй в список.',
    goal: 'score ≥ 4 и ≥ 4 предмета в списке.', path: straight(7), coins: [1, 2, 3, 4, 5],
    req: { coins: 'all', varMin: { score: 4 }, listMin: { inventory: 4 } },
    solution: [setv('score', num(0)), lc('inventory'), wh(not(S.goal), [iff(S.coin, [chg('score', num(1)), la('inventory', S.item)]), ...mv(1)])],
    required: ['set_var', 'change_var', 'list_add'], hints: ['score = 0 и пустой список.', 'При кристалле: score + 1 и добавить предмет.'],
  });
  add('middle', 4, 3, {
    title: 'Длина списка', story: 'Используй длину списка как условие. Данные управляют игрой!',
    goal: 'Собери ≥ 3 предмета и дойди до портала.', path: elbow(4, 3), coins: [1, 2, 3, 5],
    req: { coins: 'all', listMin: { inventory: 3 } },
    solution: [lc('inventory'), wh(not(S.goal), [iff(S.coin, [la('inventory', S.item)]), iff(S.wall, [turn('right')], mv(1))]), iff(cmp('>=', ll('inventory'), num(3)), [say('Инвентарь полон!')])],
    required: ['list_create', 'list_add', 'list_len'], hints: ['Собирай предметы в список по пути.', 'Если стена — поверни направо, иначе шаг. В конце сравни длину списка с 3.'],
  });

  add('middle', 5, 1, {
    title: 'Функция-маршрут', story: 'Опиши отрезок маршрута функцией и вызови её несколько раз.',
    goal: 'Дойди до портала. Для 3 звёзд используй функцию.', path: straight(9), coins: [1, 4, 7],
    solution: [def('route', mv(3)), call('route'), call('route'), call('route')], required: ['def_func', 'call_func'],
    hints: ['Функция route = 3 шага.', 'Вызови route 3 раза.'],
  });
  add('middle', 5, 2, {
    title: 'Босс-комбо', story: 'Босс с 3 HP. Атака + щит = комбо. Повтори 3 раза!',
    goal: 'Победи босса и дойди до портала.', path: straight(4), bossIndex: 2, bossHP: 3,
    req: { boss: true }, solution: [...mv(1), def('combo', [atk, sh]), rep(3, [call('combo')]), ...mv(3)],
    required: ['def_func', 'call_func', 'attack'], hints: ['Подойди к боссу.', 'Функция combo: атака + щит. Повтори вызов 3 раза, затем иди вперёд.'],
  });
  add('middle', 5, 3, {
    title: 'Мини-проект: курьер vs баг', story: 'Собери кристаллы, победи босса и доставь посылку!',
    goal: 'Собери кристаллы, победи босса, дойди до портала.', path: straight(6), coins: [1, 2], bossIndex: 4, bossHP: 2,
    req: { coins: 'all', boss: true },
    solution: [...mv(3), def('combo', [atk, sh]), call('combo'), call('combo'), ...mv(3)],
    required: ['def_func', 'attack'], hints: ['Сначала собери кристаллы (3 шага).', 'Потом 2 комбо атака+щит и иди до портала.'],
  });

  // ================= SENIOR =================
  add('senior', 1, 1, {
    title: 'Декомпозиция', story: 'Разбей сложный маршрут на функции. Как в реальном проекте.',
    goal: 'Пройди маршрут. Для 3 звёзд используй функции.', path: zig(4, 3, 4), coins: [1, 5, 8],
    solution: [def('right', mv(4)), def('down', [...mv(3), turn('left')]), call('right'), turn('right'), call('down'), call('right')],
    required: ['def_func', 'call_func'], hints: ['Функция right: 4 шага. Функция down: 3 шага + поворот налево.', 'Вызови right, поверни направо, вызови down, вызови right.'],
  });
  add('senior', 1, 2, {
    title: 'Патруль', story: 'Функция «отрезок» и повторение. Патрулируем территорию!',
    goal: 'Пройди патрульный маршрут.', path: zig(5, 4, 5), coins: [2, 6, 10],
    solution: [def('seg', mv(5)), call('seg'), turn('right'), def('seg2', [...mv(4), turn('left')]), call('seg2'), call('seg')],
    required: ['def_func', 'call_func'], hints: ['Разбей маршрут на отрезки по 5, 4, 5 шагов.', 'Оформи отрезки как функции.'],
  });
  add('senior', 1, 3, {
    title: 'Архитектор кода', story: 'Сложный зигзаг. Спроектируй решение из функций.',
    goal: 'Дойди до портала, собрав все кристаллы.', path: zig(6, 4, 5), coins: [2, 5, 8, 12],
    solution: [def('a', mv(6)), def('b', [...mv(4), turn('left')]), def('c', mv(5)), call('a'), turn('right'), call('b'), call('c')],
    required: ['def_func', 'call_func'], hints: ['Отрезки: 6 вправо, 4 вниз, 5 вправо.', 'Оформи каждый отрезок как функцию.'],
  });

  add('senior', 2, 1, {
    title: 'Вложенные циклы', story: 'Цикл внутри цикла. Рисуй узоры движением!',
    goal: 'Пройди лестницу вложенными циклами.', path: stairs(6), coins: [1, 3, 5, 7, 9, 11],
    solution: [rep(2, [rep(3, [...mv(1), turn('right'), ...mv(1), turn('left')])])], required: ['repeat'],
    hints: ['Внешний цикл 2 раза, внутренний 3 раза.', 'Внутреннее тело — одна ступенька.'],
  });
  add('senior', 2, 2, {
    title: 'While + повтор', story: 'Комбинируй while и repeat. Гибкость — сила!',
    goal: 'Дойди до портала комбинацией циклов.', path: straight(12), coins: [2, 5, 8, 11],
    solution: [wh(not(S.goal), [rep(3, mv(1))])], required: ['while', 'repeat'],
    hints: ['Повторять пока не финиш: повторить 3 шага.', '12 делится на 3 — кот точно попадёт на портал.'],
  });
  add('senior', 2, 3, {
    title: 'Спираль', story: 'Вложенные циклы с поворотами. Почти спираль!',
    goal: 'Пройди маршрут вложенными циклами.', path: stairs(8), coins: [1, 4, 7, 10, 13, 15],
    solution: [rep(4, [rep(2, [...mv(1), turn('right'), ...mv(1), turn('left')])])], required: ['repeat'],
    hints: ['4 внешних × 2 внутренних = 8 ступенек.', 'Тело внутреннего цикла — ступенька.'],
  });

  add('senior', 3, 1, {
    title: 'Сложное условие', story: 'Комбинируй и/или/не для навигации.',
    goal: 'Дойди до портала со сложной логикой.', path: elbow(7, 5), coins: [2, 4, 8, 10],
    solution: [wh(not(S.goal), [iff(logic('or', S.wall, S.hazard), [turn('right')], mv(1))])],
    required: ['logic', 'if_else'], hints: ['Если стена ИЛИ ловушка — поворот, иначе шаг.', 'Цикл while до финиша.'],
  });
  add('senior', 3, 2, {
    title: 'Энергощит', story: 'Следи за энергией сравнением. Щит экономит силы!',
    goal: 'Победи босса, сохранив энергию.', path: straight(4), bossIndex: 2, bossHP: 3,
    req: { boss: true }, solution: [...mv(1), wh(cmp('>', S.energy, num(20)), [iff(S.boss, [sh, atk], mv(1))])],
    required: ['compare', 'if_else'], hints: ['Пока энергия > 20: если босс впереди — щит + атака, иначе шаг.', 'Щит перед атакой блокирует ответный удар.'],
  });
  add('senior', 3, 3, {
    title: 'Умный навигатор', story: 'Датчики + логика + сравнение. Полный автопилот!',
    goal: 'Дойди до портала, используя все виды условий.', path: elbow(8, 6), coins: [2, 5, 9, 12],
    solution: [wh(logic('and', not(S.goal), cmp('<', S.steps, num(40))), [iff(S.wall, [turn('right')], mv(1))])],
    required: ['logic', 'compare', 'if_else'], hints: ['Пока не финиш И шаги < 40.', 'Если стена — поворот, иначе шаг.'],
  });

  add('senior', 4, 1, {
    title: 'Инвентарь героя', story: 'Список + счётчик + условие. Полная RPG-механика!',
    goal: 'Собери ≥ 4 предмета, score ≥ 4, дойди до портала.', path: straight(8), coins: [1, 2, 3, 4, 5, 6],
    req: { coins: 'all', varMin: { score: 4 }, listMin: { inventory: 4 } },
    solution: [setv('score', num(0)), lc('inventory'), wh(not(S.goal), [iff(S.coin, [chg('score', num(1)), la('inventory', S.item)]), ...mv(1)])],
    required: ['set_var', 'list_add', 'change_var'], hints: ['score = 0, список inventory.', 'При кристалле: score + 1 и добавить предмет в список.'],
  });
  add('senior', 4, 2, {
    title: 'Анализ данных', story: 'После сбора проверь длину списка и первый элемент.',
    goal: 'Собери ≥ 3 предмета и проанализируй список.', path: elbow(5, 4), coins: [1, 2, 3, 6],
    req: { coins: 'all', listMin: { inventory: 3 } },
    solution: [lc('inventory'), wh(not(S.goal), [iff(S.coin, [la('inventory', S.item)]), iff(S.wall, [turn('right')], mv(1))]), iff(cmp('>=', ll('inventory'), num(3)), [say('Данных достаточно!')])],
    required: ['list_create', 'list_add', 'list_len', 'compare'], hints: ['Собери предметы в список.', 'Если стена — поворот, иначе шаг. В конце: если длина ≥ 3 — скажи фразу.'],
  });
  add('senior', 4, 3, {
    title: 'Энергоменеджмент', story: 'Переменная energy управляет щитом. Данные решают!',
    goal: 'Победи босса, управляя энергией через переменную.', path: straight(4), bossIndex: 2, bossHP: 3,
    req: { boss: true, varMin: { energy: 10 } },
    solution: [setv('energy', num(100)), ...mv(1), rep(3, [sh, atk, chg('energy', num(-20))]), ...mv(3)],
    required: ['set_var', 'change_var', 'attack'], hints: ['energy = 100, подойди к боссу.', '3 раза: щит, атака, energy - 20. Потом иди вперёд.'],
  });

  add('senior', 5, 1, {
    title: 'Функция + цикл', story: 'Функции внутри циклов. Чистый код, мощное решение.',
    goal: 'Пройди лестницу, используя функцию в цикле.', path: stairs(6), coins: [1, 3, 5, 7, 9, 11],
    solution: [def('step', [...mv(1), turn('right'), ...mv(1), turn('left')]), rep(6, [call('step')])],
    required: ['def_func', 'call_func', 'repeat'], hints: ['Функция step — одна ступенька.', 'Повтори вызов 6 раз.'],
  });
  add('senior', 5, 2, {
    title: 'Босс-баттл PRO', story: 'Босс с 4 HP. Функция комбо + цикл. Эпичная битва!',
    goal: 'Победи босса и дойди до портала.', path: straight(5), bossIndex: 2, bossHP: 4,
    req: { boss: true }, solution: [...mv(1), def('combo', [sh, atk]), rep(4, [call('combo')]), ...mv(4)],
    required: ['def_func', 'call_func', 'attack', 'repeat'], hints: ['Подойди к боссу.', 'Функция combo: щит + атака. Повтори 4 раза, затем иди до портала.'],
  });
  add('senior', 5, 3, {
    title: 'ФИНАЛ: Баг-лорд', story: 'Собери данные, победи Баг-лорда и спаси мир кода!',
    goal: 'Собери ≥ 3 кристалла, победи босса (4 HP), дойди до портала.', path: straight(8), coins: [1, 2, 3], bossIndex: 5, bossHP: 4,
    req: { coins: 'all', boss: true, listMin: { inventory: 3 } },
    solution: [lc('inventory'), ...mv(4), def('combo', [sh, atk]), rep(4, [call('combo')]), ...mv(4)],
    required: ['list_create', 'def_func', 'attack'], hints: ['Создай список и собери кристаллы (4 шага).', 'Функция combo: щит + атака, повтори 4 раза. Потом иди до портала.'],
  });

  // исправление финала: кристаллы должны попасть в список
  const final = MISSIONS.find((m) => m.id === 'senior-5-3');
  final.solution = [lc('inventory'), wh(S.coin, [la('inventory', S.item), ...mv(1)]), ...mv(1), def('combo', [sh, atk]), rep(4, [call('combo')]), ...mv(4)];
  final.par = countNodes(final.solution);


  // ================= ГЕНЕРАЦИЯ ДОПОЛНИТЕЛЬНЫХ МИССИЙ (4–15 в каждом модуле) =================
  // Сохраняем первые 3 авторские миссии каждого модуля и добавляем 12 новых
  // с растущей сложностью, разными картами, темами и проверяемыми решениями.
  const DIR_IDX = { R: 0, D: 1, L: 2, U: 3 };
  function segmentsRoute(segs) {
    const path = [[0, 1]];
    const actions = [];
    let x = 0, y = 1, dir = 0;
    for (const [d, len] of segs) {
      const target = DIR_IDX[d];
      const delta = (target - dir + 4) % 4;
      if (delta === 1) actions.push(turn('right'));
      else if (delta === 3) actions.push(turn('left'));
      else if (delta === 2) { actions.push(turn('right'), turn('right')); }
      dir = target;
      const [dx, dy] = DIRS_VEC[target];
      for (let i = 0; i < len; i++) { x += dx; y += dy; path.push([x, y]); actions.push({ type: 'move' }); }
    }
    return { path, actions };
  }
  const DIRS_VEC = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  function patternPath(k, a, b) {
    const segs = [];
    for (let i = 0; i < k; i++) { segs.push(['R', a], ['D', b]); }
    return segmentsRoute(segs).path;
  }
  function pickCoins(len, count) {
    const out = [];
    for (let i = 1; i <= count; i++) {
      const idx = Math.round((len - 1) * i / (count + 1));
      if (idx > 0 && idx < len - 1 && !out.includes(idx)) out.push(idx);
    }
    return out;
  }
  const GEN_TITLES = {
    1: ['Разминка', 'Маршрут курьера', 'Серпантин', 'Точный поворот', 'Лабиринт доставки', 'Патруль сектора', 'Зигзаг героя', 'Кольцевой обход', 'Миссия навигатора', 'Трасса чемпиона', 'Экзамен пилота', 'Финальный маршрут'],
    2: ['Экономь команды', 'Повтори узор', 'Цикл-ускоритель', 'Лестница PRO', 'Марафон повторов', 'Ритм-раннер', 'Автоповтор', 'Каскад циклов', 'Бесконечный драйв', 'Турбо-цикл', 'Мастер повторов', 'Цикл-чемпион'],
    3: ['Датчик включён', 'Умный коридор', 'Радар кристаллов', 'Автоповорот', 'Если — значит думаем', 'Логический маршрут', 'Сенсорный патруль', 'Ветвление кода', 'Автопилот v2', 'Условный рефлектор', 'Мастер условий', 'Экзамен автопилота'],
    4: ['Счётчик героя', 'Инвентарь RPG', 'Энергобаланс', 'Сбор данных', 'Кристалльный учёт', 'Список находок', 'Переменная удачи', 'Умный инвентарь', 'Дата-квест', 'Анализ маршрута', 'Мастер данных', 'Экзамен аналитика'],
    5: ['Своя функция', 'Комбо-удар', 'Функция-рывок', 'Босс-тренировка', 'Повторяй комбо', 'Мини-проект', 'Функциональный герой', 'Босс-раунд', 'Чистый код', 'Финальное комбо', 'Мастер функций', 'Босс-экзамен'],
  };
  const SHAPE_NAMES = ['коридор', 'поворот', 'серпантин', 'лестница', 'зигзаг', 'трасса'];

  TRACKS.forEach((track) => {
    const T = track.id;
    for (let mod = 1; mod <= 5; mod++) {
      for (let v = 1; v <= 12; v++) {
        const idx = v + 3;
        const theme = THEMES[(mod - 1 + v) % THEMES.length];
        const baseTitle = GEN_TITLES[mod][v - 1];
        const title = `${baseTitle} · ${v}/12`;
        let cfg = null;
        const grow = v; // 1..12

        if (mod === 1) {
          // Последовательности: разные маршруты с явными командами.
          const shapes = [
            () => segmentsRoute([['R', 3 + grow], ['D', 2 + Math.floor(grow / 2)], ['R', 2 + Math.floor(grow / 3)]]),
            () => segmentsRoute([['R', 2 + grow], ['D', 2 + Math.floor(grow / 2)], ['L', 2 + Math.floor(grow / 3)]]),
            () => segmentsRoute([['R', 3 + Math.floor(grow / 2)], ['D', 2], ['L', 2 + Math.floor(grow / 2)], ['D', 2], ['R', 3 + Math.floor(grow / 2)]]),
            () => { const n = 2 + Math.floor(grow / 2); const p = stairs(n); const acts = []; for (let i = 0; i < n; i++) acts.push({ type: 'move' }, turn('right'), { type: 'move' }, turn('left')); return { path: p, actions: acts }; },
          ];
          const r = shapes[(v - 1) % shapes.length]();
          const coins = pickCoins(r.path.length, Math.min(2 + Math.floor(grow / 2), 8));
          cfg = {
            title, story: `Маршрут «${SHAPE_NAMES[(v - 1) % SHAPE_NAMES.length]}». Проведи героя по клеткам, собери кристаллы и дойди до портала.`,
            goal: 'Собери все кристаллы и дойди до портала.', path: r.path, coins, solution: r.actions,
            hints: ['Разбей маршрут на прямые отрезки и повороты.', 'Сначала считай шаги до первого поворота, затем до второго.', 'Поворот меняет направление, но не двигает героя.'],
          };
        } else if (mod === 2) {
          // Циклы: повторение узора, лестницы и while.
          const kind = (v - 1) % 3;
          if (kind === 0) {
            const n = 5 + grow;
            const coins = pickCoins(n + 1, Math.min(2 + Math.floor(grow / 3), 6));
            let solution, required;
            if (T === 'junior') { solution = [rep(n, mv(1))]; required = ['repeat']; }
            else if (T === 'middle') { solution = [wh(not(S.goal), mv(1))]; required = ['while']; }
            else { const chunk = 3; const total = Math.ceil(n / chunk) * chunk; solution = [wh(not(S.goal), [rep(chunk, mv(1))])]; required = ['while', 'repeat']; cfg = null; }
            if (T === 'senior') {
              const total = Math.ceil(n / 3) * 3;
              cfg = { title, story: 'Комбинируй while и repeat: двигайся порциями по 3 шага до портала.', goal: 'Дойди до портала комбинацией циклов.', path: straight(total), coins: pickCoins(total + 1, 4), solution: [wh(not(S.goal), [rep(3, mv(1))])], required: ['while', 'repeat'], hints: ['Внутри while положи repeat на 3 шага.', 'Длина коридора кратна 3 — герой точно попадёт на финиш.'] };
            } else {
              cfg = { title, story: 'Длинный коридор. Пусть цикл сделает работу за тебя.', goal: 'Дойди до портала одним циклом.', path: straight(n), coins, solution, required, hints: ['Один цикл и один шаг внутри — эффективнее, чем много отдельных шагов.', 'Для while используй условие «не на финише».'] };
            }
          } else if (kind === 1) {
            const n = 2 + Math.floor(grow / 2);
            const p = stairs(n);
            const stepBody = [...mv(1), turn('right'), ...mv(1), turn('left')];
            let solution, required;
            if (T === 'junior') { solution = [rep(n, stepBody)]; required = ['repeat']; }
            else if (T === 'middle') { solution = [wh(not(S.goal), stepBody)]; required = ['while']; }
            else { const outer = 2; const inner = Math.ceil(n / outer); const total = outer * inner; solution = [rep(outer, [rep(inner, stepBody)])]; cfg = { title, story: 'Вложенные циклы: внешний цикл повторяет группы ступенек.', goal: 'Пройди лестницу вложенными циклами.', path: stairs(total), coins: pickCoins(2 * total + 1, Math.min(3 + Math.floor(grow / 3), 8)), solution, required: ['repeat'], hints: ['Внешний цикл × внутренний цикл = общее число ступенек.', 'Тело внутреннего цикла — одна ступенька.'] }; }
            if (T !== 'senior') cfg = { title, story: 'Ступеньки повторяются. Найди узор и повтори его.', goal: 'Поднимись по лестнице к порталу.', path: p, coins: pickCoins(p.length, Math.min(n, 7)), solution, required, hints: ['Одна ступенька: шаг, поворот направо, шаг, поворот налево.', 'Повтори тело цикла нужное число раз или используй while до финиша.'] };
          } else {
            const k = 2 + Math.floor(grow / 4); const a = 2 + Math.floor(grow / 3); const b = 1 + Math.floor(grow / 4);
            const p = patternPath(k, a, b);
            const body = [...mv(a), turn('right'), ...mv(b), turn('left')];
            let solution, required;
            if (T === 'junior') { solution = [rep(k, body)]; required = ['repeat']; }
            else if (T === 'middle') { solution = [wh(not(S.goal), body)]; required = ['while']; }
            else { solution = [rep(k, [rep(a, mv(1)), turn('right'), rep(b, mv(1)), turn('left')])]; required = ['repeat']; }
            cfg = { title, story: 'Повторяющийся узор: вправо, вниз, снова вправо. Найди ритм!', goal: 'Пройди узор циклом и дойди до портала.', path: p, coins: pickCoins(p.length, Math.min(3 + Math.floor(grow / 3), 8)), solution, required, hints: ['Один повтор: несколько шагов вправо, поворот, несколько шагов вниз, поворот обратно.', 'Сосчитай, сколько раз узор повторяется до портала.'] };
          }
        } else if (mod === 3) {
          const kind = (v - 1) % 2;
          if (kind === 0) {
            const a = 3 + Math.floor(grow / 2), b = 2 + Math.floor(grow / 2);
            const p = elbow(a, b); const total = a + b;
            let solution, required;
            if (T === 'junior') { solution = [rep(total, [iff(S.wall, [turn('right')]), ...mv(1)])]; required = ['if']; }
            else if (T === 'middle') { solution = [wh(not(S.goal), [iff(S.wall, [turn('right')], mv(1))])]; required = ['if_else', 'while']; }
            else { solution = [wh(not(S.goal), [iff(logic('or', S.wall, S.hazard), [turn('right')], mv(1))])]; required = ['logic', 'if_else']; }
            cfg = { title, story: 'Герой сам решает, когда повернуть. Используй датчик стены.', goal: 'Дойди до портала с помощью условий.', path: p, coins: pickCoins(p.length, Math.min(2 + Math.floor(grow / 3), 7)), solution, required, hints: ['Если стена впереди — поверни направо, иначе иди вперёд.', 'Цикл помогает не писать команды вручную для каждого шага.'] };
          } else {
            const n = 5 + grow; const p = straight(n); const coins = pickCoins(n + 1, Math.min(3 + Math.floor(grow / 3), 8));
            let solution, required;
            if (T === 'junior') { solution = [rep(n, [iff(S.coin, [say('Кристалл!')]), ...mv(1)])]; required = ['if']; }
            else if (T === 'middle') { solution = [wh(not(S.goal), [iff(S.coin, [say('Нашёл!'), ...mv(1)], mv(1))])]; required = ['if_else']; }
            else { solution = [wh(not(S.goal), [iff(logic('and', S.coin, not(S.wall)), [say('GG!'), ...mv(1)], mv(1))])]; required = ['logic', 'if_else']; }
            cfg = { title, story: 'Радар героя замечает кристаллы. Реагируй на датчик!', goal: 'Собери кристаллы и дойди до портала.', path: p, coins, solution, required, hints: ['Проверяй, есть ли кристалл впереди.', 'В одной ветке можно сказать фразу и сделать шаг, в другой — просто шаг.'] };
          }
        } else if (mod === 4) {
          const kind = (v - 1) % 3;
          const n = 5 + grow;
          if (T === 'junior' || kind === 0) {
            const p = straight(n); const coins = pickCoins(n + 1, Math.min(3 + Math.floor(grow / 3), 8));
            if (T === 'junior' && kind === 1) {
              const cost = 5; const left = 100 - cost * n;
              cfg = { title, story: 'Каждый шаг тратит энергию. Дойди с запасом!', goal: `Дойди до портала, сохранив energy ≥ ${left}.`, path: p, coins, req: { coins: 'all', varMin: { energy: left } }, solution: [setv('energy', num(100)), rep(n, [...mv(1), chg('energy', num(-cost))])], required: ['set_var', 'change_var'], hints: ['Установи energy = 100.', 'После каждого шага уменьшай energy на 5.'] };
            } else {
              const target = coins.length;
              let solution, required;
              if (T === 'junior') { solution = [setv('score', num(0)), rep(n, [iff(S.coin, [chg('score', num(1))]), ...mv(1)])]; required = ['set_var', 'change_var']; }
              else { solution = [setv('score', num(0)), lc('inventory'), wh(not(S.goal), [iff(S.coin, [chg('score', num(1)), la('inventory', S.item)]), ...mv(1)])]; required = ['set_var', 'change_var', 'list_add']; }
              cfg = { title, story: 'Считай находки как в настоящей игре: переменная и/или список.', goal: `Собери кристаллы, score ≥ ${target}${T === 'junior' ? '' : ' и предметы в списке'}.`, path: p, coins, req: T === 'junior' ? { coins: 'all', varMin: { score: target } } : { coins: 'all', varMin: { score: target }, listMin: { inventory: target } }, solution, required, hints: ['Перед циклом создай переменную score = 0' + (T === 'junior' ? '' : ' и список inventory') + '.', 'Когда кристалл впереди — увеличь score и сохрани предмет, потом шаг.'] };
            }
          } else {
            const a = 3 + Math.floor(grow / 2), b = 2 + Math.floor(grow / 3);
            const p = elbow(a, b); const coins = pickCoins(p.length, Math.min(3 + Math.floor(grow / 3), 8)); const target = coins.length;
            let solution, required;
            if (T === 'middle') { solution = [lc('inventory'), wh(not(S.goal), [iff(S.coin, [la('inventory', S.item)]), iff(S.wall, [turn('right')], mv(1))])]; required = ['list_create', 'list_add']; }
            else { solution = [setv('score', num(0)), lc('inventory'), wh(not(S.goal), [iff(S.coin, [chg('score', num(1)), la('inventory', S.item)]), iff(S.wall, [turn('right')], mv(1))])]; required = ['set_var', 'list_add', 'change_var']; }
            cfg = { title, story: 'Маршрут с поворотом и сбором данных. Совмести навигацию и инвентарь!', goal: `Собери ≥ ${target} предметов и дойди до портала.`, path: p, coins, req: T === 'middle' ? { coins: 'all', listMin: { inventory: target } } : { coins: 'all', varMin: { score: target }, listMin: { inventory: target } }, solution, required, hints: ['Собирай предметы в список, когда кристалл впереди.', 'Если стена — поверни направо, иначе шаг.'] };
          }
        } else if (mod === 5) {
          const kind = (v - 1) % 3;
          if (kind === 0) {
            const chunk = 2 + Math.floor(grow / 4); const times = 2 + Math.floor(grow / 3); const n = chunk * times;
            const p = straight(n); const coins = pickCoins(n + 1, Math.min(2 + Math.floor(grow / 3), 7));
            const solution = [def('route', mv(chunk)), rep(times, [call('route')])];
            cfg = { title, story: 'Опиши отрезок маршрута функцией и вызови её несколько раз.', goal: 'Дойди до портала, используя функцию.', path: p, coins, solution, required: ['def_func', 'call_func', 'repeat'], hints: ['Функция route содержит несколько шагов.', 'Повтори вызов функции нужное число раз.'] };
          } else {
            const hp = 2 + Math.floor(grow / 3); const approach = 1 + Math.floor(grow / 4); const after = 2 + Math.floor(grow / 3);
            const n = approach + 1 + after; const bossIndex = approach + 1;
            const p = straight(n); const coins = pickCoins(bossIndex, Math.min(1 + Math.floor(grow / 4), 4));
            const solution = [...mv(approach), def('combo', [sh, atk]), rep(hp, [call('combo')]), ...mv(after + 1)];
            cfg = { title, story: `Босс с ${hp} HP. Щит + атака = комбо. Повтори и победи!`, goal: 'Победи босса и дойди до портала.', path: p, coins, bossIndex, bossHP: hp, req: { coins: 'all', boss: true }, solution, required: ['def_func', 'call_func', 'attack', 'repeat'], hints: ['Подойди к боссу на расстояние удара.', 'Функция combo: щит, затем атака. Повтори её по числу HP босса.', 'После победы иди до портала.'] };
          }
        }
        if (cfg) { cfg.theme = theme; add(T, mod, idx, cfg); }
      }
    }
  });

  window.CK = window.CK || {};
  window.CK.TRACKS = TRACKS;
  window.CK.MODULES = MODULES;
  window.CK.MISSIONS = MISSIONS;
  window.CK.THEME_NAMES = THEME_NAMES;
  window.CK.BLOCK_LABELS = BLOCK_LABELS;
  window.CK.countNodes = countNodes;
  window.CK.MISSIONS_PER_MODULE = 15;
})();
