/* КОД//КВЕСТ — Web Worker с настоящим Python (Pyodide).
   Игровые команды — асинхронные мосты в основной поток. */
'use strict';
let pyodide = null;
let ready = false;
let aborted = false;
let currentRun = 0;
let cmdId = 0;
const pending = new Map();

function toJs(value) {
  try {
    if (value && typeof value.toJs === 'function') return value.toJs({ depth: 3 });
  } catch (e) { /* ignore */ }
  return value;
}

function call(name, args) {
  if (aborted) return Promise.reject(new Error('ABORT'));
  return new Promise((resolve, reject) => {
    const id = ++cmdId;
    pending.set(id, { resolve, reject });
    self.postMessage({ type: 'cmd', id, name, args: args || {}, run: currentRun });
  });
}

const game = {
  move: () => call('move'),
  turn_left: () => call('turn_left'),
  turn_right: () => call('turn_right'),
  wait: () => call('wait'),
  say: (text) => call('say', { text: String(text) }),
  attack: () => call('attack'),
  shield: () => call('shield'),
  wall_ahead: () => call('wall_ahead'),
  coin_ahead: () => call('coin_ahead'),
  hazard_ahead: () => call('hazard_ahead'),
  at_goal: () => call('at_goal'),
  boss_ahead: () => call('boss_ahead'),
  item_ahead: () => call('item_ahead'),
  energy: () => call('energy'),
  score: () => call('score'),
  steps: () => call('steps'),
  track: (name, value) => call('track', { name: String(name), value: toJs(value) }),
};

async function init() {
  try {
    importScripts('../vendor/pyodide/pyodide.js');
    pyodide = await loadPyodide({ indexURL: '../vendor/pyodide/' });
    pyodide.globals.set('game', game);
    pyodide.globals.set('ck_log', (s) => self.postMessage({ type: 'log', text: String(s) }));
    // перехват print
    pyodide.runPython(`
import sys
class _CKPrint:
    def write(self, s):
        if s and s.strip():
            ck_log(s)
    def flush(self):
        pass
sys.stdout = _CKPrint()
sys.stderr = _CKPrint()
`);
    ready = true;
    self.postMessage({ type: 'ready' });
  } catch (e) {
    self.postMessage({ type: 'init-error', message: String(e && e.message || e) });
  }
}

self.onmessage = async (ev) => {
  const msg = ev.data;
  if (msg.type === 'init') { if (!ready && !pyodide) init(); return; }
  if (msg.type === 'abort') {
    aborted = true;
    for (const [, p] of pending) p.reject(new Error('ABORT'));
    pending.clear();
    return;
  }
  if (msg.type === 'cmd-result') {
    const p = pending.get(msg.id);
    if (p) { pending.delete(msg.id); p.resolve(msg.result); }
    return;
  }
  if (msg.type === 'run') {
    if (!ready) { self.postMessage({ type: 'error', run: msg.run, message: 'Python ещё не загружен' }); return; }
    aborted = false; currentRun = msg.run;
    try {
      pyodide.globals.set('game', game);
      await pyodide.runPythonAsync(msg.code, { globals: pyodide.globals });
      if (!aborted) self.postMessage({ type: 'done', run: msg.run });
    } catch (e) {
      const m = String(e && e.message || e);
      if (!aborted && !m.includes('ABORT')) self.postMessage({ type: 'error', run: msg.run, message: m });
      else if (!aborted) self.postMessage({ type: 'done', run: msg.run });
    }
    return;
  }
};

init();
