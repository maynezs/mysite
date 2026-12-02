/* КОД//КВЕСТ — Blockly: определения блоков, палитра, drag&drop, AST <-> блоки. */
(function () {
  'use strict';
  const CK = window.CK;
  const COLORS = {
    move: '#38bdf8', turn_left: '#38bdf8', turn_right: '#38bdf8', wait: '#38bdf8',
    say: '#22d3ee', attack: '#fb7185', shield: '#fb7185',
    repeat: '#f59e0b', while: '#f59e0b',
    if: '#a78bfa', if_else: '#a78bfa',
    sensor: '#c084fc', compare: '#c084fc', logic: '#c084fc', not: '#c084fc',
    set_var: '#34d399', change_var: '#34d399', var: '#34d399',
    list_create: '#2dd4bf', list_add: '#2dd4bf', list_len: '#2dd4bf', list_get: '#2dd4bf',
    def_func: '#f472b6', call_func: '#f472b6', number: '#64748b',
  };
  const ICONS = {
    move: 'arrow-right', turn_left: 'rotate-ccw', turn_right: 'rotate-ccw', wait: 'timer',
    say: 'cat', attack: 'swords', shield: 'shield', repeat: 'repeat-2', while: 'repeat-2',
    if: 'git-branch', if_else: 'git-branch', sensor: 'zap', compare: 'git-branch', logic: 'git-branch', not: 'git-branch',
    set_var: 'variable', change_var: 'variable', var: 'variable',
    list_create: 'list', list_add: 'list', list_len: 'list', list_get: 'list',
    def_func: 'function-square', call_func: 'function-square', number: 'code-2',
  };
  const SENSOR_OPTIONS = [
    ['стена впереди', 'wall_ahead'], ['кристалл впереди', 'coin_ahead'], ['ловушка впереди', 'hazard_ahead'],
    ['на финише', 'at_goal'], ['босс впереди', 'boss_ahead'], ['предмет впереди', 'item_ahead'],
    ['энергия', 'energy'], ['очки', 'score'], ['шаги', 'steps'],
  ];
  const VAR_OPTIONS = [['score', 'score'], ['energy', 'energy'], ['steps', 'steps']];
  const LIST_OPTIONS = [['inventory', 'inventory']];

  const DEFS = [
    { type: 'ck_move', message0: 'шаг вперёд →', previousStatement: null, nextStatement: null, colour: COLORS.move },
    { type: 'ck_turn_left', message0: 'повернуть ↺', previousStatement: null, nextStatement: null, colour: COLORS.turn_left },
    { type: 'ck_turn_right', message0: 'повернуть ↻', previousStatement: null, nextStatement: null, colour: COLORS.turn_right },
    { type: 'ck_wait', message0: 'ждать ⏸', previousStatement: null, nextStatement: null, colour: COLORS.wait },
    { type: 'ck_say', message0: 'сказать %1', args0: [{ type: 'field_input', name: 'TEXT', text: 'Привет!' }], previousStatement: null, nextStatement: null, colour: COLORS.say },
    { type: 'ck_attack', message0: 'атака ⚔', previousStatement: null, nextStatement: null, colour: COLORS.attack },
    { type: 'ck_shield', message0: 'щит 🛡', previousStatement: null, nextStatement: null, colour: COLORS.shield },
    { type: 'ck_repeat', message0: 'повторить %1 раз', args0: [{ type: 'input_value', name: 'COUNT' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COLORS.repeat },
    { type: 'ck_while', message0: 'повторять пока %1', args0: [{ type: 'input_value', name: 'COND' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COLORS.while },
    { type: 'ck_if', message0: 'если %1', args0: [{ type: 'input_value', name: 'COND' }], message1: 'то %1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COLORS.if },
    { type: 'ck_if_else', message0: 'если %1', args0: [{ type: 'input_value', name: 'COND' }], message1: 'то %1', args1: [{ type: 'input_statement', name: 'DO' }], message2: 'иначе %1', args2: [{ type: 'input_statement', name: 'ELSE' }], previousStatement: null, nextStatement: null, colour: COLORS.if_else },
    { type: 'ck_set_var', message0: 'установить %1 = %2', args0: [{ type: 'field_dropdown', name: 'NAME', options: VAR_OPTIONS }, { type: 'input_value', name: 'VALUE' }], previousStatement: null, nextStatement: null, colour: COLORS.set_var },
    { type: 'ck_change_var', message0: 'изменить %1 на %2', args0: [{ type: 'field_dropdown', name: 'NAME', options: VAR_OPTIONS }, { type: 'input_value', name: 'DELTA' }], previousStatement: null, nextStatement: null, colour: COLORS.change_var },
    { type: 'ck_list_create', message0: 'создать список %1', args0: [{ type: 'field_dropdown', name: 'NAME', options: LIST_OPTIONS }], previousStatement: null, nextStatement: null, colour: COLORS.list_create },
    { type: 'ck_list_add', message0: 'добавить в %1 %2', args0: [{ type: 'field_dropdown', name: 'NAME', options: LIST_OPTIONS }, { type: 'input_value', name: 'VALUE' }], previousStatement: null, nextStatement: null, colour: COLORS.list_add },
    { type: 'ck_list_len', message0: 'длина %1', args0: [{ type: 'field_dropdown', name: 'NAME', options: LIST_OPTIONS }], output: null, colour: COLORS.list_len },
    { type: 'ck_list_get', message0: '%1 [ %2 ]', args0: [{ type: 'field_dropdown', name: 'NAME', options: LIST_OPTIONS }, { type: 'input_value', name: 'INDEX' }], output: null, colour: COLORS.list_get },
    { type: 'ck_def_func', message0: 'моя функция %1', args0: [{ type: 'field_input', name: 'NAME', text: 'route' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COLORS.def_func },
    { type: 'ck_call_func', message0: 'вызвать %1', args0: [{ type: 'field_input', name: 'NAME', text: 'route' }], previousStatement: null, nextStatement: null, colour: COLORS.call_func },
    { type: 'ck_sensor', message0: '%1', args0: [{ type: 'field_dropdown', name: 'NAME', options: SENSOR_OPTIONS }], output: null, colour: COLORS.sensor },
    { type: 'ck_number', message0: '%1', args0: [{ type: 'field_number', name: 'NUM', value: 0 }], output: 'Number', colour: COLORS.number },
    { type: 'ck_var', message0: '%1', args0: [{ type: 'field_dropdown', name: 'NAME', options: VAR_OPTIONS }], output: null, colour: COLORS.var },
    { type: 'ck_compare', message0: '%1 %2 %3', args0: [{ type: 'input_value', name: 'LEFT' }, { type: 'field_dropdown', name: 'OP', options: [['<', '<'], ['>', '>'], ['≤', '<='], ['≥', '>='], ['=', '=='], ['≠', '!=']] }, { type: 'input_value', name: 'RIGHT' }], inputsInline: true, output: null, colour: COLORS.compare },
    { type: 'ck_logic', message0: '%1 %2 %3', args0: [{ type: 'input_value', name: 'A' }, { type: 'field_dropdown', name: 'OP', options: [['и', 'and'], ['или', 'or']] }, { type: 'input_value', name: 'B' }], inputsInline: true, output: null, colour: COLORS.logic },
    { type: 'ck_not', message0: 'не %1', args0: [{ type: 'input_value', name: 'VALUE' }], output: null, colour: COLORS.not },
  ];

  const TYPE_MAP = {}; // ck_* -> ast type
  DEFS.forEach((d) => { TYPE_MAP[d.type] = d.type.replace('ck_', ''); });
  const AST_TO_CK = {}; Object.keys(TYPE_MAP).forEach((k) => { AST_TO_CK[TYPE_MAP[k]] = k; });
  AST_TO_CK.if_else = 'ck_if_else';

  let workspace = null;
  let selectedBlock = null;
  let onChangeCb = null;

  let defined = false;
  function defineBlocks() {
    if (defined) return;
    Blockly.common.defineBlocksWithJsonArray(DEFS);
    defined = true;
  }

  function inject(el, onChange) {
    defineBlocks();
    if (workspace) { try { workspace.dispose(); } catch (e) {} workspace = null; }
    const theme = Blockly.Theme.defineTheme('ck', {
      base: Blockly.Themes.Zelos,
      componentStyles: {
        workspaceBackgroundColour: '#12141f',
        toolboxBackgroundColour: '#1a1d2e',
        toolboxForegroundColour: '#e8eaf6',
        flyoutBackgroundColour: '#1a1d2e',
        flyoutForegroundColour: '#e8eaf6',
        flyoutOpacity: 0.95,
        scrollbarColour: '#3a3f5c',
        scrollbarOpacity: 0.6,
        insertionMarkerColour: '#38bdf8',
        insertionMarkerOpacity: 0.5,
        cursorColour: '#38bdf8',
      },
      fontStyle: { family: 'Nunito, sans-serif', weight: 'bold', size: 12 },
    });
    workspace = Blockly.inject(el, {
      renderer: 'zelos',
      theme,
      media: 'vendor/blockly/media/',
      trashcan: true,
      zoom: { controls: true, wheel: true, pinch: true, startScale: 0.9, maxScale: 2, minScale: 0.4, scaleSpeed: 1.1 },
      grid: { spacing: 24, length: 3, colour: '#232741', snap: true },
      move: { scrollbars: true, drag: true, wheel: true },
      sounds: false,
    });
    onChangeCb = onChange;
    workspace.addChangeListener((e) => {
      if (e.type === Blockly.Events.SELECTED) selectedBlock = workspace.getBlockById(e.newElementId) || null;
      if (onChangeCb && !e.isUiEvent) onChangeCb();
      if (e.type === Blockly.Events.BLOCK_MOVE || e.type === Blockly.Events.BLOCK_CHANGE || e.type === Blockly.Events.BLOCK_CREATE || e.type === Blockly.Events.BLOCK_DELETE) {
        if (onChangeCb) onChangeCb();
      }
    });
    return workspace;
  }

  function resize() { if (workspace) Blockly.svgResize(workspace); }

  function attachShadow(block, inputName, type, fields) {
    const input = block.getInput(inputName);
    if (!input || !input.connection) return;
    const sh = workspace.newBlock(type);
    if (fields) for (const k in fields) sh.setFieldValue(fields[k], k);
    sh.setShadow(true);
    sh.initSvg(); sh.render();
    input.connection.connect(sh.outputConnection);
  }

  function makeBlock(astType) {
    const ckType = AST_TO_CK[astType] || ('ck_' + astType);
    const b = workspace.newBlock(ckType);
    switch (astType) {
      case 'repeat': attachShadow(b, 'COUNT', 'ck_number', { NUM: 3 }); break;
      case 'while': attachShadow(b, 'COND', 'ck_sensor', { NAME: 'wall_ahead' }); break;
      case 'if': case 'if_else': attachShadow(b, 'COND', 'ck_sensor', { NAME: 'wall_ahead' }); break;
      case 'set_var': attachShadow(b, 'VALUE', 'ck_number', { NUM: 0 }); break;
      case 'change_var': attachShadow(b, 'DELTA', 'ck_number', { NUM: 1 }); break;
      case 'list_add': attachShadow(b, 'VALUE', 'ck_sensor', { NAME: 'item_ahead' }); break;
      case 'list_get': attachShadow(b, 'INDEX', 'ck_number', { NUM: 0 }); break;
      case 'compare': attachShadow(b, 'LEFT', 'ck_sensor', { NAME: 'steps' }); attachShadow(b, 'RIGHT', 'ck_number', { NUM: 10 }); break;
      case 'logic': attachShadow(b, 'A', 'ck_sensor', { NAME: 'wall_ahead' }); attachShadow(b, 'B', 'ck_sensor', { NAME: 'coin_ahead' }); break;
      case 'not': attachShadow(b, 'VALUE', 'ck_sensor', { NAME: 'wall_ahead' }); break;
    }
    b.initSvg(); b.render();
    return b;
  }

  // ---------- AST -> Blockly ----------
  function valueToBlock(node) {
    if (node == null) return null;
    if (typeof node === 'number') { const b = workspace.newBlock('ck_number'); b.setFieldValue(node, 'NUM'); b.initSvg(); b.render(); return b; }
    const b = makeBlock(node.type);
    switch (node.type) {
      case 'sensor': b.setFieldValue(node.name, 'NAME'); break;
      case 'var': b.setFieldValue(node.name, 'NAME'); break;
      case 'number': b.setFieldValue(node.value, 'NUM'); break;
      case 'compare':
        b.setFieldValue(node.op, 'OP');
        connectValue(b, 'LEFT', node.left); connectValue(b, 'RIGHT', node.right); break;
      case 'logic':
        b.setFieldValue(node.op, 'OP');
        connectValue(b, 'A', node.left); connectValue(b, 'B', node.right); break;
      case 'not': connectValue(b, 'VALUE', node.value); break;
      case 'list_len': b.setFieldValue(node.name, 'NAME'); break;
      case 'list_get': b.setFieldValue(node.name, 'NAME'); connectValue(b, 'INDEX', node.index); break;
    }
    return b;
  }
  function connectValue(block, inputName, node) {
    const input = block.getInput(inputName);
    if (!input || !input.connection) return;
    // убрать тень
    const target = input.connection.targetBlock();
    if (target && target.isShadow()) target.dispose(false);
    const vb = valueToBlock(node);
    if (vb && vb.outputConnection) input.connection.connect(vb.outputConnection);
  }
  function stmtToBlock(node) {
    const hasElse = node.type === 'if' && node.else && node.else.length;
    const b = makeBlock(hasElse ? 'if_else' : node.type);
    switch (node.type) {
      case 'say': b.setFieldValue(node.text || '', 'TEXT'); break;
      case 'repeat': connectValue(b, 'COUNT', node.count); connectBody(b, 'DO', node.body); break;
      case 'while': connectValue(b, 'COND', node.cond); connectBody(b, 'DO', node.body); break;
      case 'if':
        connectValue(b, 'COND', node.cond); connectBody(b, 'DO', node.body);
        if (hasElse) connectBody(b, 'ELSE', node.else);
        break;
      case 'if_else': connectValue(b, 'COND', node.cond); connectBody(b, 'DO', node.body); connectBody(b, 'ELSE', node.else); break;
      case 'set_var': b.setFieldValue(node.name, 'NAME'); connectValue(b, 'VALUE', node.value); break;
      case 'change_var': b.setFieldValue(node.name, 'NAME'); connectValue(b, 'DELTA', node.delta); break;
      case 'list_create': b.setFieldValue(node.name, 'NAME'); break;
      case 'list_add': b.setFieldValue(node.name, 'NAME'); connectValue(b, 'VALUE', node.value); break;
      case 'def_func': b.setFieldValue(node.name, 'NAME'); connectBody(b, 'DO', node.body); break;
      case 'call_func': b.setFieldValue(node.name, 'NAME'); break;
    }
    return b;
  }
  function connectBody(block, inputName, body) {
    const input = block.getInput(inputName);
    if (!input || !input.connection || !body || !body.length) return;
    let first = null, prev = null;
    body.forEach((n) => {
      const cb = stmtToBlock(n);
      if (!first) first = cb;
      if (prev && prev.nextConnection && cb.previousConnection) prev.nextConnection.connect(cb.previousConnection);
      prev = cb;
    });
    if (first && first.previousConnection) input.connection.connect(first.previousConnection);
  }

  function loadAST(ast) {
    workspace.clear();
    let prev = null;
    ast.forEach((node, i) => {
      const b = stmtToBlock(node);
      if (prev && prev.nextConnection && b.previousConnection) {
        prev.nextConnection.connect(b.previousConnection);
      } else {
        b.moveBy(20, 20);
      }
      prev = b;
    });
    workspace.cleanUp();
    workspace.render();
    Blockly.svgResize(workspace);
  }

  // ---------- Blockly -> AST ----------
  function inputToValue(block, inputName) {
    const target = block.getInputTargetBlock(inputName);
    if (!target) return { type: 'number', value: 0 };
    return blockToValue(target);
  }
  function blockToValue(b) {
    const t = TYPE_MAP[b.type];
    switch (t) {
      case 'number': return { type: 'number', value: Number(b.getFieldValue('NUM')) || 0 };
      case 'sensor': return { type: 'sensor', name: b.getFieldValue('NAME') };
      case 'var': return { type: 'var', name: b.getFieldValue('NAME') };
      case 'compare': return { type: 'compare', op: b.getFieldValue('OP'), left: inputToValue(b, 'LEFT'), right: inputToValue(b, 'RIGHT') };
      case 'logic': return { type: 'logic', op: b.getFieldValue('OP'), left: inputToValue(b, 'A'), right: inputToValue(b, 'B') };
      case 'not': return { type: 'not', value: inputToValue(b, 'VALUE') };
      case 'list_len': return { type: 'list_len', name: b.getFieldValue('NAME') };
      case 'list_get': return { type: 'list_get', name: b.getFieldValue('NAME'), index: inputToValue(b, 'INDEX') };
      default: return { type: 'number', value: 0 };
    }
  }
  function stmtChain(block) {
    const out = [];
    let b = block;
    while (b) {
      if (!b.isShadow()) out.push(blockToStmt(b));
      b = b.getNextBlock();
    }
    return out;
  }
  function blockToStmt(b) {
    const t = TYPE_MAP[b.type];
    switch (t) {
      case 'move': case 'turn_left': case 'turn_right': case 'wait': case 'attack': case 'shield': return { type: t };
      case 'say': return { type: 'say', text: b.getFieldValue('TEXT') || '' };
      case 'repeat': return { type: 'repeat', count: inputToValue(b, 'COUNT'), body: stmtChain(b.getInputTargetBlock('DO')) };
      case 'while': return { type: 'while', cond: inputToValue(b, 'COND'), body: stmtChain(b.getInputTargetBlock('DO')) };
      case 'if': return { type: 'if', cond: inputToValue(b, 'COND'), body: stmtChain(b.getInputTargetBlock('DO')), else: [] };
      case 'if_else': return { type: 'if', cond: inputToValue(b, 'COND'), body: stmtChain(b.getInputTargetBlock('DO')), else: stmtChain(b.getInputTargetBlock('ELSE')) };
      case 'set_var': return { type: 'set_var', name: b.getFieldValue('NAME'), value: inputToValue(b, 'VALUE') };
      case 'change_var': return { type: 'change_var', name: b.getFieldValue('NAME'), delta: inputToValue(b, 'DELTA') };
      case 'list_create': return { type: 'list_create', name: b.getFieldValue('NAME') };
      case 'list_add': return { type: 'list_add', name: b.getFieldValue('NAME'), value: inputToValue(b, 'VALUE') };
      case 'def_func': return { type: 'def_func', name: b.getFieldValue('NAME') || 'route', body: stmtChain(b.getInputTargetBlock('DO')) };
      case 'call_func': return { type: 'call_func', name: b.getFieldValue('NAME') || 'route' };
      default: return { type: 'wait' };
    }
  }
  function getAST() {
    const tops = workspace.getTopBlocks(true); // ordered by position
    const ast = [];
    tops.forEach((b) => { if (!b.isShadow()) ast.push(...stmtChain(b)); });
    return ast;
  }

  function save() { return Blockly.serialization.workspaces.save(workspace); }
  function load(state) {
    workspace.clear();
    if (state) Blockly.serialization.workspaces.load(state, workspace);
    workspace.render();
  }
  function clear() { workspace.clear(); }
  function undo() { workspace.undo(false); }
  function redo() { workspace.undo(true); }

  // ---------- добавление блока ----------
  function appendToChain(block) {
    // найти конец цепочки от block
    let last = block;
    while (last.getNextBlock()) last = last.getNextBlock();
    return last;
  }
  function addBlockSmart(astType) {
    const b = makeBlock(astType);
    const isValue = !!b.outputConnection;
    if (isValue) {
      // значение: попробовать подключить к выбранному блоку
      if (selectedBlock) {
        const inputs = selectedBlock.inputList.filter((i) => i.type === Blockly.INPUT_VALUE && !i.connection.targetBlock());
        if (inputs.length) { inputs[0].connection.connect(b.outputConnection); workspace.render(); return b; }
      }
      b.moveBy(40, 40); workspace.render(); return b;
    }
    // statement
    if (selectedBlock) {
      const doInput = selectedBlock.getInput('DO');
      if (doInput && doInput.connection && !doInput.connection.targetBlock() && b.previousConnection) {
        doInput.connection.connect(b.previousConnection); workspace.render(); return b;
      }
      if (selectedBlock.nextConnection && b.previousConnection) {
        selectedBlock.nextConnection.connect(b.previousConnection); workspace.render(); return b;
      }
    }
    const tops = workspace.getTopBlocks(true).filter((x) => !x.isShadow() && x.previousConnection);
    if (tops.length) {
      const last = appendToChain(tops[tops.length - 1]);
      if (last.nextConnection && b.previousConnection) last.nextConnection.connect(b.previousConnection);
    } else {
      b.moveBy(20, 20);
    }
    workspace.render();
    return b;
  }

  function dropBlockAt(astType, clientX, clientY) {
    const wsPoint = Blockly.utils.svgMath.screenToWsCoordinates(workspace, new Blockly.utils.Coordinate(clientX, clientY));
    const b = makeBlock(astType);
    b.moveBy(wsPoint.x, wsPoint.y);
    // автоподключение к ближайшему совместимому соединению
    try {
      const conns = b.getConnections_(false);
      let best = null;
      for (const c of conns) {
        if (c.type === Blockly.PREVIOUS_STATEMENT || c.type === Blockly.OUTPUT_VALUE) {
          const res = c.closest(56, new Blockly.utils.Coordinate(0, 0));
          if (res && res.connection && (!best || res.radius < best.radius)) best = { from: c, to: res.connection, radius: res.radius };
        }
      }
      if (best) best.from.connect(best.to);
    } catch (e) { /* просто оставить блок */ }
    workspace.render();
    return b;
  }

  // ---------- палитра ----------
  const GROUPS = [
    { title: 'Движение', types: ['move', 'turn_left', 'turn_right', 'wait'] },
    { title: 'Действия', types: ['say', 'attack', 'shield'] },
    { title: 'Циклы', types: ['repeat', 'while'] },
    { title: 'Условия', types: ['if', 'if_else'] },
    { title: 'Датчики и логика', types: ['sensor', 'compare', 'logic', 'not', 'number', 'var'] },
    { title: 'Переменные', types: ['set_var', 'change_var'] },
    { title: 'Списки', types: ['list_create', 'list_add', 'list_len', 'list_get'] },
    { title: 'Функции', types: ['def_func', 'call_func'] },
  ];

  function renderPalette(container, allowed, onAdd) {
    container.innerHTML = '';
    const allowedSet = new Set(allowed);
    GROUPS.forEach((g) => {
      const types = g.types.filter((t) => allowedSet.has(t));
      if (!types.length) return;
      const sec = document.createElement('div');
      sec.className = 'pal-group';
      const h = document.createElement('div'); h.className = 'pal-title'; h.textContent = g.title;
      sec.appendChild(h);
      const row = document.createElement('div'); row.className = 'pal-row';
      types.forEach((t) => {
        const btn = document.createElement('button');
        btn.className = 'pal-block';
        btn.dataset.type = t;
        btn.style.setProperty('--bc', COLORS[t] || '#888');
        btn.innerHTML = `<span class="pal-dot"></span><span class="pal-label">${CK.BLOCK_LABELS[t] || t}</span>`;
        btn.title = 'Нажми, чтобы добавить в конец программы, или перетащи на поле';
        // tap vs drag
        let startX = 0, startY = 0, dragging = false, ghost = null;
        btn.addEventListener('pointerdown', (e) => {
          startX = e.clientX; startY = e.clientY; dragging = false;
          btn.setPointerCapture(e.pointerId);
        });
        btn.addEventListener('pointermove', (e) => {
          if (!btn.hasPointerCapture(e.pointerId)) return;
          const dx = e.clientX - startX, dy = e.clientY - startY;
          if (!dragging && Math.hypot(dx, dy) > 8) {
            dragging = true;
            ghost = btn.cloneNode(true);
            ghost.className = 'pal-ghost';
            ghost.style.setProperty('--bc', COLORS[t] || '#888');
            document.body.appendChild(ghost);
          }
          if (dragging && ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; }
        });
        btn.addEventListener('pointerup', (e) => {
          if (btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId);
          if (dragging && ghost) {
            ghost.remove(); ghost = null;
            const wsEl = document.getElementById('blockly');
            const r = wsEl.getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
              dropBlockAt(t, e.clientX, e.clientY);
              if (onChangeCb) onChangeCb();
            }
          } else {
            addBlockSmart(t);
            if (onChangeCb) onChangeCb();
            if (onAdd) onAdd(t);
          }
          dragging = false;
        });
        btn.addEventListener('pointercancel', () => { if (ghost) ghost.remove(); ghost = null; dragging = false; });
        row.appendChild(btn);
      });
      sec.appendChild(row);
      container.appendChild(sec);
    });
  }

  window.CKBlocks = {
    inject, resize, loadAST, getAST, save, load, clear, undo, redo,
    renderPalette, addBlockSmart, COLORS, ICONS, makeBlock,
    get workspace() { return workspace; },
  };
})();
