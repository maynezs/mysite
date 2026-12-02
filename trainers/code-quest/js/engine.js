/* КОД//КВЕСТ — игровой мир, генератор Python и безопасный интерпретатор блоков.
   Работает в браузере и в Node (для тестов). */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CKEngine = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // вправо, вниз, влево, вверх
  const DIR_NAMES = ['вправо', 'вниз', 'влево', 'вверх'];

  class World {
    constructor(mission) {
      this.mission = mission;
      this.rows = mission.map;
      this.h = this.rows.length;
      this.w = this.rows[0].length;
      this.reset();
    }
    reset() {
      this.walls = new Set(); this.coinCells = new Set(); this.hazards = new Set();
      this.start = { x: 0, y: 0 }; this.goal = { x: 0, y: 0 }; this.bossCell = null;
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const ch = this.rows[y][x], k = x + ',' + y;
        if (ch === '#') this.walls.add(k);
        if (ch === 'c') this.coinCells.add(k);
        if (ch === 'h') this.hazards.add(k);
        if (ch === 'S') this.start = { x, y };
        if (ch === 'G') this.goal = { x, y };
        if (ch === 'B') this.bossCell = { x, y };
      }
      this.totalCoins = this.coinCells.size;
      this.player = { x: this.start.x, y: this.start.y, dir: this.mission.startDir || 0 };
      this.energy = this.mission.energy || 100;
      this.maxEnergy = this.energy;
      this.shield = false;
      this.collected = 0;
      this.score = 0;
      this.steps = 0;
      this.actions = 0;
      this.bossHP = this.mission.bossHP || 0;
      this.bossMaxHP = this.bossHP;
      this.vars = {};
      this.lists = {};
      this.status = 'idle'; // idle | running | success | fail
      this.message = '';
      this.events = [];
    }
    key(x, y) { return x + ',' + y; }
    cell(x, y) {
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return '#';
      return this.rows[y][x];
    }
    isWall(x, y) { return this.cell(x, y) === '#'; }
    ahead() { const d = DIRS[this.player.dir]; return { x: this.player.x + d[0], y: this.player.y + d[1] }; }
    bossAlive() { return this.bossHP > 0 && this.bossCell; }
    bossAhead() {
      if (!this.bossAlive()) return false;
      const a = this.ahead(); return a.x === this.bossCell.x && a.y === this.bossCell.y;
    }
    atGoal() { return this.player.x === this.goal.x && this.player.y === this.goal.y; }
    sensor(name) {
      const a = this.ahead();
      switch (name) {
        case 'wall_ahead': return this.isWall(a.x, a.y);
        case 'coin_ahead': return this.coinCells.has(this.key(a.x, a.y));
        case 'hazard_ahead': return this.hazards.has(this.key(a.x, a.y));
        case 'at_goal': return this.atGoal();
        case 'boss_ahead': return this.bossAhead();
        case 'item_ahead': return this.coinCells.has(this.key(a.x, a.y)) ? 'gem' : '';
        case 'energy': return this.energy;
        case 'score': return this.score;
        case 'steps': return this.steps;
        default: return false;
      }
    }
    track(name, value) {
      if (Array.isArray(value)) this.lists[name] = value.slice();
      else this.vars[name] = value;
    }
    requirementsMet() {
      const req = this.mission.req || {};
      if (req.coins === 'all' && this.collected < this.totalCoins) return false;
      if (req.boss && this.bossHP > 0) return false;
      if (req.varMin) for (const k in req.varMin) if ((this.vars[k] || 0) < req.varMin[k]) return false;
      if (req.listMin) for (const k in req.listMin) if ((this.lists[k] || []).length < req.listMin[k]) return false;
      return true;
    }
    checkSuccess() {
      if (this.status === 'fail') return false;
      if (this.atGoal() && this.requirementsMet()) { this.status = 'success'; this.message = 'Миссия выполнена!'; return true; }
      return false;
    }
    fail(msg) { this.status = 'fail'; this.message = msg; }
    // Выполнить игровую команду. Возвращает {ok, value, event, message}
    command(name, args = {}) {
      if (this.status === 'fail' || this.status === 'success') return { ok: false, message: this.message };
      this.actions++;
      if (this.actions > 600) { this.fail('Слишком много действий! Проверь циклы.'); return { ok: false, message: this.message }; }
      const p = this.player;
      let event = null, message = '', value;
      switch (name) {
        case 'move': {
          const a = this.ahead(); const k = this.key(a.x, a.y);
          if (this.isWall(a.x, a.y)) { this.energy = Math.max(0, this.energy - 2); message = 'Бам! Стена.'; event = 'bump'; break; }
          if (this.bossAlive() && a.x === this.bossCell.x && a.y === this.bossCell.y) { message = 'Босс не пропускает!'; event = 'bump'; break; }
          if (this.hazards.has(k)) {
            if (this.shield) { this.shield = false; message = 'Щит поглотил ловушку!'; event = 'shield'; }
            else { this.fail('Ой! Ловушка. Попробуй ещё раз.'); event = 'fail'; break; }
          }
          p.x = a.x; p.y = a.y; this.steps++;
          if (this.coinCells.has(k)) { this.coinCells.delete(k); this.collected++; this.score += 10; event = 'coin'; message = '+10 кристалл!'; }
          else event = 'move';
          break;
        }
        case 'turn_left': p.dir = (p.dir + 3) % 4; event = 'turn'; break;
        case 'turn_right': p.dir = (p.dir + 1) % 4; event = 'turn'; break;
        case 'wait': this.steps++; event = 'wait'; message = 'Ждём…'; break;
        case 'say': message = String(args.text || ''); event = 'say'; break;
        case 'shield': this.shield = true; this.energy = Math.max(0, this.energy - 3); event = 'shield'; message = 'Щит активирован!'; break;
        case 'attack': {
          if (!this.bossAhead()) { message = 'Босс не впереди!'; event = 'bump'; break; }
          this.bossHP--; this.energy = Math.max(0, this.energy - 5);
          if (this.shield) { this.shield = false; message = 'Атака! Щит блокирует ответ.'; event = 'attack'; }
          else { this.energy = Math.max(0, this.energy - 15); message = 'Атака! Босс отвечает (-15 энергии).'; event = 'hurt'; }
          if (this.bossHP <= 0) { message = 'Босс повержен! GG!'; event = 'bossdown'; }
          break;
        }
        case 'track': this.track(args.name, args.value); value = args.value; break;
        default:
          if (name in { wall_ahead: 1, coin_ahead: 1, hazard_ahead: 1, at_goal: 1, boss_ahead: 1, item_ahead: 1, energy: 1, score: 1, steps: 1 }) {
            value = this.sensor(name);
          } else { message = 'Неизвестная команда: ' + name; }
      }
      if (this.energy <= 0 && this.status !== 'fail') this.fail('Энергия закончилась!');
      this.checkSuccess();
      return { ok: this.status !== 'fail', value, event, message, status: this.status };
    }
    snapshot() {
      return {
        player: { ...this.player }, energy: this.energy, maxEnergy: this.maxEnergy, shield: this.shield,
        collected: this.collected, totalCoins: this.totalCoins, score: this.score, steps: this.steps,
        bossHP: this.bossHP, bossMaxHP: this.bossMaxHP, bossCell: this.bossCell,
        coins: Array.from(this.coinCells), status: this.status, message: this.message,
        vars: { ...this.vars }, lists: JSON.parse(JSON.stringify(this.lists)),
        goal: this.goal, w: this.w, h: this.h, rows: this.rows,
      };
    }
  }

  // ---------- генератор Python ----------
  const SENSOR_FN = {
    wall_ahead: 'wall_ahead', coin_ahead: 'coin_ahead', hazard_ahead: 'hazard_ahead',
    at_goal: 'at_goal', boss_ahead: 'boss_ahead', item_ahead: 'item_ahead',
    energy: 'energy', score: 'score', steps: 'steps',
  };
  const safeName = (n) => String(n || 'x').replace(/[^a-zA-Z0-9_]/g, '_').replace(/^(\d)/, '_$1') || 'x';

  function expr(node) {
    if (node == null) return 'None';
    if (typeof node === 'number') return String(node);
    if (typeof node === 'string') return JSON.stringify(node);
    switch (node.type) {
      case 'number': return String(Number(node.value) || 0);
      case 'sensor': return `await game.${SENSOR_FN[node.name] || node.name}()`;
      case 'var': return safeName(node.name);
      case 'compare': {
        const op = { '<': '<', '>': '>', '<=': '<=', '>=': '>=', '==': '==', '!=': '!=' }[node.op] || '==';
        return `(${expr(node.left)} ${op} ${expr(node.right)})`;
      }
      case 'logic': return `(${expr(node.left)} ${node.op === 'or' ? 'or' : 'and'} ${expr(node.right)})`;
      case 'not': return `(not ${expr(node.value)})`;
      case 'list_len': return `len(${safeName(node.name)})`;
      case 'list_get': return `${safeName(node.name)}[${expr(node.index)}]`;
      default: return 'None';
    }
  }

  function generatePython(ast, mission) {
    const lines = ['# КОД//КВЕСТ — Python 3', '# Команды игры асинхронные: await ждёт завершения действия.', ''];
    const indent = (n) => '    '.repeat(n);
    function emitBlock(b, d) {
      const pad = indent(d);
      switch (b.type) {
        case 'move': lines.push(pad + 'await game.move()'); break;
        case 'turn_left': lines.push(pad + 'await game.turn_left()'); break;
        case 'turn_right': lines.push(pad + 'await game.turn_right()'); break;
        case 'wait': lines.push(pad + 'await game.wait()'); break;
        case 'say': lines.push(pad + `await game.say(${JSON.stringify(String(b.text || ''))})`); break;
        case 'attack': lines.push(pad + 'await game.attack()'); break;
        case 'shield': lines.push(pad + 'await game.shield()'); break;
        case 'repeat':
          lines.push(pad + `for _ in range(${expr(b.count)}):`);
          emitBody(b.body, d + 1); break;
        case 'while':
          lines.push(pad + `while ${expr(b.cond)}:`);
          emitBody(b.body, d + 1); break;
        case 'if':
          lines.push(pad + `if ${expr(b.cond)}:`);
          emitBody(b.body, d + 1);
          if (b.else && b.else.length) { lines.push(pad + 'else:'); emitBody(b.else, d + 1); }
          break;
        case 'set_var': {
          const n = safeName(b.name);
          lines.push(pad + `${n} = ${expr(b.value)}`);
          lines.push(pad + `await game.track(${JSON.stringify(n)}, ${n})`); break;
        }
        case 'change_var': {
          const n = safeName(b.name); const delta = Number(b.delta && b.delta.value != null ? b.delta.value : b.delta) || 0;
          lines.push(pad + `${n} += ${delta}`);
          lines.push(pad + `await game.track(${JSON.stringify(n)}, ${n})`); break;
        }
        case 'list_create': {
          const n = safeName(b.name);
          lines.push(pad + `${n} = []`);
          lines.push(pad + `await game.track(${JSON.stringify(n)}, ${n})`); break;
        }
        case 'list_add': {
          const n = safeName(b.name);
          lines.push(pad + `${n}.append(${expr(b.value)})`);
          lines.push(pad + `await game.track(${JSON.stringify(n)}, ${n})`); break;
        }
        case 'def_func': {
          const n = safeName(b.name);
          lines.push(pad + `async def ${n}():`);
          emitBody(b.body, d + 1); lines.push(''); break;
        }
        case 'call_func': lines.push(pad + `await ${safeName(b.name)}()`); break;
        default: lines.push(pad + '# неизвестный блок');
      }
    }
    function emitBody(body, d) {
      if (!body || !body.length) { lines.push(indent(d) + 'pass'); return; }
      body.forEach((b) => emitBlock(b, d));
    }
    emitBody(ast, 0);
    return lines.join('\n');
  }

  // ---------- безопасный интерпретатор блоков (fallback без Pyodide) ----------
  async function runAST(ast, world, hooks = {}) {
    const env = Object.create(null);
    const funcs = Object.create(null);
    let depth = 0;
    const delay = hooks.delay || (() => Promise.resolve());
    const exec = hooks.exec || (async (name, args) => { await delay(120); return world.command(name, args); });
    const track = async (name, value) => { world.track(name, value); if (hooks.track) hooks.track(name, value); };

    async function evalValue(node) {
      if (node == null) return null;
      if (typeof node === 'number') return node;
      if (typeof node === 'string') return node;
      if (typeof node === 'boolean') return node;
      switch (node.type) {
        case 'number': return Number(node.value) || 0;
        case 'sensor': return world.sensor(node.name);
        case 'var': return env[safeName(node.name)] || 0;
        case 'compare': {
          const l = await evalValue(node.left), r = await evalValue(node.right);
          switch (node.op) { case '<': return l < r; case '>': return l > r; case '<=': return l <= r; case '>=': return l >= r; case '!=': return l != r; default: return l == r; }
        }
        case 'logic': {
          const l = await evalValue(node.left);
          if (node.op === 'and') return l ? await evalValue(node.right) : l;
          return l ? l : await evalValue(node.right);
        }
        case 'not': return !(await evalValue(node.value));
        case 'list_len': return (env[safeName(node.name)] || []).length;
        case 'list_get': { const arr = env[safeName(node.name)] || []; const i = await evalValue(node.index); return arr[i] || ''; }
        default: return null;
      }
    }
    async function execBody(body) {
      if (!body) return;
      for (const b of body) {
        if (world.status === 'fail' || world.status === 'success') return;
        await execBlock(b);
      }
    }
    async function execBlock(b) {
      if (world.status === 'fail' || world.status === 'success') return;
      if (++depth > 200) { world.fail('Слишком глубокая вложенность!'); return; }
      try {
        switch (b.type) {
          case 'move': case 'turn_left': case 'turn_right': case 'wait': case 'attack': case 'shield':
            await exec(b.type, {}); break;
          case 'say': await exec('say', { text: b.text }); break;
          case 'repeat': {
            const n = Math.max(0, Math.min(200, Number(await evalValue(b.count)) || 0));
            for (let i = 0; i < n; i++) { await execBody(b.body); if (world.status !== 'running' && world.status !== 'idle') break; }
            break;
          }
          case 'while': {
            let guard = 0;
            while (await evalValue(b.cond)) {
              await execBody(b.body);
              if (world.status === 'fail' || world.status === 'success') break;
              if (++guard > 300) { world.fail('Цикл не останавливается! Добавь условие выхода.'); break; }
            }
            break;
          }
          case 'if':
            if (await evalValue(b.cond)) await execBody(b.body); else await execBody(b.else);
            break;
          case 'set_var': { const n = safeName(b.name); env[n] = await evalValue(b.value); await track(n, env[n]); break; }
          case 'change_var': { const n = safeName(b.name); const d = Number(b.delta && b.delta.value != null ? b.delta.value : b.delta) || 0; env[n] = (env[n] || 0) + d; await track(n, env[n]); break; }
          case 'list_create': { const n = safeName(b.name); env[n] = []; await track(n, env[n]); break; }
          case 'list_add': { const n = safeName(b.name); env[n] = env[n] || []; env[n].push(await evalValue(b.value)); await track(n, env[n]); break; }
          case 'def_func': funcs[safeName(b.name)] = b.body || []; break;
          case 'call_func': {
            const f = funcs[safeName(b.name)];
            if (!f) { world.fail('Функция не найдена: ' + b.name); break; }
            await execBody(f); break;
          }
          default: break;
        }
      } finally { depth--; }
    }
    world.status = 'running';
    await execBody(ast);
    if (world.status === 'running') { world.checkSuccess(); if (world.status === 'running') { world.status = 'idle'; } }
    return world.snapshot();
  }

  // ---------- утилиты для AST ----------
  function usedTypes(ast) {
    const set = new Set();
    const walk = (x) => {
      if (Array.isArray(x)) return x.forEach(walk);
      if (!x || typeof x !== 'object') return;
      if (x.type) set.add(x.type === 'if' && x.else && x.else.length ? 'if_else' : x.type);
      ['body', 'else'].forEach((k) => x[k] && walk(x[k]));
      ['cond', 'value', 'left', 'right', 'count', 'index'].forEach((k) => x[k] && walk(x[k]));
    };
    walk(ast);
    return set;
  }
  function countBlocks(ast) {
    let n = 0;
    const walk = (x) => {
      if (Array.isArray(x)) return x.forEach(walk);
      if (!x || typeof x !== 'object') return;
      if (x.type && x.type !== 'number') n++;
      ['body', 'else'].forEach((k) => x[k] && walk(x[k]));
      ['cond', 'value', 'left', 'right', 'count', 'index'].forEach((k) => x[k] && walk(x[k]));
    };
    walk(ast);
    return n;
  }

  return { World, generatePython, runAST, usedTypes, countBlocks, safeName, DIRS, DIR_NAMES };
});
