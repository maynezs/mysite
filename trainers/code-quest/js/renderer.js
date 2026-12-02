/* КОД//КВЕСТ — canvas-рендер игрового мира: пиксель-арт, частицы, анимации. */
(function () {
  'use strict';

  const SPRITES = {
    cat: [
      '..X....X..', '..XX..XX..', '..XXXXXX..', '..XBXXBX..', '..XXXXXX..',
      '..XXNNXX..', '...XXXX...', '..XXXXXX..', '..X.XX.X..', '..X....X..',
    ],
    robot: [
      '...AAAA...', '..AAAAAA..', '..ABBBBA..', '..AAAAAA..', '...AAAA...',
      '..AAAAAA..', '..A.AA.A..', '..AAAAAA..', '..A....A..', '..AA..AA..',
    ],
    capy: [
      '..CCCCCC..', '.CCCCCCCC.', '.CBCCCCBC.', '.CCCCCCCC.', '.CCNNNNCC.',
      '..CCCCCC..', '..CCCCCC..', '..C.CC.C..', '..C....C..', '..........',
    ],
    boss: [
      '.P......P.', '..P....P..', '..PPPPPP..', '.PRPPPPRP.', '.PPPPPPPP.',
      '.PPBBBBPP.', '..PPPPPP..', '.P.PPPP.P.', '.P..PP..P.', '....PP....',
    ],
  };
  const PALETTES = {
    cat: { X: '#fbbf24', B: '#1f2937', N: '#fb7185' },
    robot: { A: '#94a3b8', B: '#22d3ee' },
    capy: { C: '#a16207', B: '#1f2937', N: '#713f12' },
    boss: { P: '#a855f7', R: '#ef4444', B: '#1f2937' },
  };
  const THEMES = {
    cosmo: { bg: '#0b1026', floor: '#151b3a', wall: '#2a3566', wallTop: '#3d4a8a', accent: '#38bdf8', grid: '#1e2650', stars: true },
    neon: { bg: '#0a0a1a', floor: '#141428', wall: '#2d1b4e', wallTop: '#4c2a85', accent: '#e879f9', grid: '#221a3d', stars: false },
    capy: { bg: '#141f10', floor: '#1e2c17', wall: '#33472a', wallTop: '#4a6b3d', accent: '#a3e635', grid: '#24331c', stars: false },
    meme: { bg: '#1f1235', floor: '#2a1a47', wall: '#43276e', wallTop: '#5e3a96', accent: '#fbbf24', grid: '#33205a', stars: true },
    boss: { bg: '#1a0a0f', floor: '#2a1219', wall: '#4a1f2a', wallTop: '#6b2f3d', accent: '#fb7185', grid: '#33161e', stars: false },
  };

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.state = null;
      this.theme = 'cosmo';
      this.mascot = 'cat';
      this.particles = [];
      this.floats = [];
      this.time = 0;
      this.shake = 0;
      this.running = false;
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this._raf = null;
      this.resize();
    }
    resize() {
      const parent = this.canvas.parentElement;
      const w = parent.clientWidth, h = parent.clientHeight;
      this.canvas.width = Math.max(1, Math.floor(w * this.dpr));
      this.canvas.height = Math.max(1, Math.floor(h * this.dpr));
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.W = w; this.H = h;
    }
    setWorld(state, theme, mascot) {
      this.state = state; this.theme = theme || 'cosmo'; this.mascot = mascot || 'cat';
    }
    spawn(event, cx, cy) {
      const colors = { coin: '#fbbf24', attack: '#fb7185', bossdown: '#a855f7', shield: '#38bdf8', bump: '#94a3b8', fail: '#ef4444', move: '#38bdf8' };
      const color = colors[event] || '#fff';
      const n = event === 'bossdown' ? 30 : event === 'coin' ? 14 : 8;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 30 + Math.random() * 90;
        this.particles.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, life: 0.6 + Math.random() * 0.5, t: 0, color, size: 2 + Math.random() * 3 });
      }
      if (event === 'bump' || event === 'fail') this.shake = 8;
      if (event === 'bossdown') this.shake = 12;
    }
    float(text, cx, cy, color) {
      this.floats.push({ text, x: cx, y: cy, t: 0, life: 1.4, color: color || '#fff' });
    }
    start() {
      if (this.running) return;
      this.running = true;
      let last = performance.now();
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        this.time += dt;
        this.update(dt);
        this.draw();
        this._raf = requestAnimationFrame(loop);
      };
      this._raf = requestAnimationFrame(loop);
    }
    stop() { this.running = false; if (this._raf) cancelAnimationFrame(this._raf); }
    update(dt) {
      this.particles = this.particles.filter((p) => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; return p.t < p.life; });
      this.floats = this.floats.filter((f) => { f.t += dt; f.y -= 24 * dt; return f.t < f.life; });
      this.shake = Math.max(0, this.shake - dt * 30);
    }
    layout() {
      const s = this.state; if (!s) return null;
      const pad = 18;
      const cell = Math.floor(Math.min((this.W - pad * 2) / s.w, (this.H - pad * 2) / s.h));
      const gw = cell * s.w, gh = cell * s.h;
      const ox = Math.floor((this.W - gw) / 2), oy = Math.floor((this.H - gh) / 2);
      return { cell, ox, oy };
    }
    cellCenter(x, y) {
      const L = this.layout(); if (!L) return { x: 0, y: 0 };
      return { x: L.ox + (x + 0.5) * L.cell, y: L.oy + (y + 0.5) * L.cell };
    }
    draw() {
      const ctx = this.ctx, s = this.state;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const th = THEMES[this.theme] || THEMES.cosmo;
      ctx.fillStyle = th.bg; ctx.fillRect(0, 0, this.W, this.H);
      if (!s) return;
      // фон-звёзды
      if (th.stars) {
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        for (let i = 0; i < 40; i++) {
          const x = (i * 97 % this.W), y = (i * 53 % this.H);
          const tw = 0.5 + 0.5 * Math.sin(this.time * 2 + i);
          ctx.globalAlpha = 0.2 + tw * 0.5;
          ctx.fillRect(x, y, 1.5, 1.5);
        }
        ctx.globalAlpha = 1;
      }
      const L = this.layout(); if (!L) return;
      const { cell, ox, oy } = L;
      ctx.save();
      if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
      // клетки
      const coinSet = new Set(s.coins);
      for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
        const px = ox + x * cell, py = oy + y * cell;
        const ch = this.charAt(x, y);
        if (ch === '#') {
          ctx.fillStyle = th.wall; this.rr(px + 1, py + 1, cell - 2, cell - 2, 4); ctx.fill();
          ctx.fillStyle = th.wallTop; this.rr(px + 1, py + 1, cell - 2, Math.max(3, cell * 0.22), 4); ctx.fill();
        } else {
          ctx.fillStyle = th.floor; this.rr(px + 1, py + 1, cell - 2, cell - 2, 3); ctx.fill();
          ctx.strokeStyle = th.grid; ctx.lineWidth = 1; ctx.strokeRect(px + 1.5, py + 1.5, cell - 3, cell - 3);
        }
      }
      // ловушки
      for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
        if (this.charAt(x, y) === 'h') this.drawHazard(ox + x * cell, oy + y * cell, cell);
      }
      // портал
      this.drawPortal(ox + s.goal.x * cell, oy + s.goal.y * cell, cell, th.accent);
      // кристаллы
      coinSet.forEach((k) => { const [x, y] = k.split(',').map(Number); this.drawGem(ox + x * cell, oy + y * cell, cell); });
      // босс
      if (s.bossCell && s.bossHP > 0) this.drawBoss(ox + s.bossCell.x * cell, oy + s.bossCell.y * cell, cell, s);
      // игрок
      const p = s.player;
      this.drawPlayer(ox + p.x * cell, oy + p.y * cell, cell, p.dir, s.shield, th.accent);
      ctx.restore();
      // частицы
      this.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, 1 - p.t / p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      });
      ctx.globalAlpha = 1;
      this.floats.forEach((f) => {
        ctx.globalAlpha = Math.max(0, 1 - f.t / f.life);
        ctx.fillStyle = f.color;
        ctx.font = 'bold 13px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;
    }
    charAt(x, y) {
      const s = this.state;
      if (!s || !s.rows) return '.';
      return (s.rows[y] && s.rows[y][x]) || '#';
    }
    rr(x, y, w, h, r) {
      const ctx = this.ctx;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
    drawSprite(name, px, py, cell, flip) {
      const spr = SPRITES[name] || SPRITES.cat;
      const pal = PALETTES[name] || PALETTES.cat;
      const n = spr.length, m = spr[0].length;
      const ps = Math.floor(cell * 0.78 / Math.max(n, m));
      const offx = px + (cell - ps * m) / 2, offy = py + (cell - ps * n) / 2;
      const ctx = this.ctx;
      for (let y = 0; y < n; y++) for (let x = 0; x < m; x++) {
        const ch = spr[y][flip ? m - 1 - x : x];
        if (ch === '.') continue;
        ctx.fillStyle = pal[ch] || '#fff';
        ctx.fillRect(Math.floor(offx + x * ps), Math.floor(offy + y * ps), ps, ps);
      }
    }
    drawPlayer(px, py, cell, dir, shield, accent) {
      const ctx = this.ctx;
      // тень
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(px + cell / 2, py + cell * 0.88, cell * 0.3, cell * 0.1, 0, 0, Math.PI * 2); ctx.fill();
      const bounce = Math.sin(this.time * 4) * cell * 0.02;
      this.drawSprite(this.mascot, px, py + bounce, cell, dir === 2);
      // направление
      const cx = px + cell / 2, cy = py + cell / 2;
      const ang = [0, Math.PI / 2, Math.PI, -Math.PI / 2][dir];
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = accent; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.moveTo(cell * 0.42, 0); ctx.lineTo(cell * 0.3, -cell * 0.08); ctx.lineTo(cell * 0.3, cell * 0.08); ctx.closePath(); ctx.fill();
      ctx.restore(); ctx.globalAlpha = 1;
      if (shield) {
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.globalAlpha = 0.6 + 0.3 * Math.sin(this.time * 6);
        ctx.beginPath(); ctx.arc(cx, cy, cell * 0.44, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
    drawGem(px, py, cell) {
      const ctx = this.ctx;
      const cx = px + cell / 2, cy = py + cell / 2 + Math.sin(this.time * 3 + px) * cell * 0.04;
      const r = cell * 0.22;
      ctx.save();
      ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 10;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.5); ctx.lineTo(cx + r * 0.4, cy); ctx.lineTo(cx, cy + r * 0.5); ctx.lineTo(cx - r * 0.4, cy); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    drawHazard(px, py, cell) {
      const ctx = this.ctx;
      ctx.fillStyle = '#ef4444';
      const n = 3, w = cell / n;
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        ctx.moveTo(px + i * w + 2, py + cell - 3);
        ctx.lineTo(px + i * w + w / 2, py + cell * 0.35);
        ctx.lineTo(px + (i + 1) * w - 2, py + cell - 3);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = 'rgba(239,68,68,0.25)';
      ctx.fillRect(px + 2, py + cell - 5, cell - 4, 3);
    }
    drawPortal(px, py, cell, accent) {
      const ctx = this.ctx;
      const cx = px + cell / 2, cy = py + cell / 2;
      const r = cell * 0.34;
      ctx.save();
      for (let i = 3; i >= 1; i--) {
        ctx.globalAlpha = 0.25 + 0.15 * Math.sin(this.time * 3 + i);
        ctx.strokeStyle = accent; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, r * (i / 3) * (0.9 + 0.1 * Math.sin(this.time * 2 + i)), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 0.9; ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    drawBoss(px, py, cell, s) {
      const ctx = this.ctx;
      const bounce = Math.sin(this.time * 3) * cell * 0.03;
      this.drawSprite('boss', px, py + bounce, cell, false);
      // HP bar
      const bw = cell * 0.8, bh = Math.max(3, cell * 0.08);
      const bx = px + (cell - bw) / 2, by = py - bh - 2;
      ctx.fillStyle = '#1f2937'; ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(bx, by, bw * (s.bossHP / s.bossMaxHP), bh);
    }
  }

  window.CKRenderer = Renderer;
  window.CKSprites = { SPRITES, PALETTES };
  window.CKDrawMascot = function (canvas, name) {
    const ctx = canvas.getContext('2d');
    const spr = SPRITES[name] || SPRITES.cat, pal = PALETTES[name] || PALETTES.cat;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = 64;
    canvas.width = size * dpr; canvas.height = size * dpr;
    canvas.style.width = size + 'px'; canvas.style.height = size + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const n = spr.length, m = spr[0].length, ps = Math.floor(size * 0.9 / Math.max(n, m));
    const ox = (size - ps * m) / 2, oy = (size - ps * n) / 2;
    for (let y = 0; y < n; y++) for (let x = 0; x < m; x++) {
      const ch = spr[y][x]; if (ch === '.') continue;
      ctx.fillStyle = pal[ch] || '#fff';
      ctx.fillRect(Math.floor(ox + x * ps), Math.floor(oy + y * ps), ps, ps);
    }
  };
})();
