global.window = {};
require('../js/data.js');
const E = require('../js/engine.js');
const { MISSIONS } = window.CK;
let fail = 0;
(async () => {
  for (const m of MISSIONS) {
    const w = new E.World(m);
    await E.runAST(m.solution, w, { delay: () => Promise.resolve(), exec: async (n, a) => w.command(n, a) });
    const ok = w.status === 'success';
    const used = E.usedTypes(m.solution);
    const reqOk = m.required.every(r => used.has(r));
    if (!ok || !reqOk) { fail++; console.log('FAIL', m.id, m.title, 'status=', w.status, 'msg=', w.message, 'reqOk=', reqOk, 'collected', w.collected + '/' + w.totalCoins, 'vars', w.vars, 'lists', Object.fromEntries(Object.entries(w.lists).map(([k,v])=>[k,v.length])), 'bossHP', w.bossHP); }
    else console.log('OK  ', m.id, m.title, 'blocks=', E.countBlocks(m.solution), 'par=', m.par);
  }
  console.log('\nTotal', MISSIONS.length, 'failed', fail);
  // export python for syntax check
  const fs = require('fs');
  fs.writeFileSync('tests/generated.json', JSON.stringify(MISSIONS.map(m => ({ id: m.id, code: E.generatePython(m.solution, m) })), null, 2));
  process.exit(fail ? 1 : 0);
})();
