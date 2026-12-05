/* Canvas plotter with pan/zoom. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h;

  class Plot {
    constructor(parent, o) {
      this.o = Object.assign({ xmin: -10, xmax: 10, ymin: -7, ymax: 7, height: 340, pan: true, zoom: false, buttons: true, equal: false, grid: true, readout: true }, o || {});
      this.home = { xmin: this.o.xmin, xmax: this.o.xmax, ymin: this.o.ymin, ymax: this.o.ymax };
      Object.assign(this, this.home);
      this.items = [];
      this.canvas = h('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.wrap = h('div', { class: 'plot' }, this.canvas);
      if (this.o.buttons) {
        this.wrap.appendChild(h('div', { class: 'pz' },
          h('button', { type: 'button', title: 'Zoom in', onclick: () => this.zoomBy(0.7) }, '+'),
          h('button', { type: 'button', title: 'Zoom out', onclick: () => this.zoomBy(1 / 0.7) }, '−'),
          h('button', { type: 'button', title: 'Reset view', onclick: () => this.reset() }, '⟲')));
      }
      this.read = h('div', { class: 'readout' }); this.read.hidden = true;
      this.wrap.appendChild(this.read);
      parent.appendChild(this.wrap);
      // On touch screens a zoom-only plot must not trap the page: one finger moving up or down scrolls the page,
      // sideways pans the plot, and two fingers pinch-zoom. Plots with draggable points keep full control.
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      this.canvas.style.touchAction = this.o.onDrag || (this.o.zoom && !coarse) ? 'none' : 'pan-y';
      this.canvas.style.cursor = this.o.onDrag || this.o.onClick ? 'crosshair' : (this.o.pan ? 'grab' : 'default');
      this._bind();
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.wrap);
      Plot.all.add(this);
      this.resize();
    }
    resize() {
      const w = this.wrap.clientWidth || 600;
      const hh = Math.round(Math.min(this.o.height, Math.max(220, w * 0.9)));
      const dpr = window.devicePixelRatio || 1;
      if (this.W === w && this.H === hh && this.dpr === dpr) return;
      this.W = w; this.H = hh; this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(hh * dpr);
      this.canvas.style.height = hh + 'px';
      this.draw();
    }
    _equalize() {
      if (!this.o.equal || !this.W) return;
      const cy = (this.ymin + this.ymax) / 2, half = (this.xmax - this.xmin) * this.H / this.W / 2;
      this.ymin = cy - half; this.ymax = cy + half;
    }
    X(x) { return (x - this.xmin) / (this.xmax - this.xmin) * this.W; }
    Y(y) { return this.H - (y - this.ymin) / (this.ymax - this.ymin) * this.H; }
    wx(px) { return this.xmin + px / this.W * (this.xmax - this.xmin); }
    wy(py) { return this.ymin + (this.H - py) / this.H * (this.ymax - this.ymin); }
    setView(xmin, xmax, ymin, ymax) { this.xmin = xmin; this.xmax = xmax; this.ymin = ymin; this.ymax = ymax; this.home = { xmin, xmax, ymin, ymax }; this.draw(); }
    reset() { Object.assign(this, this.home); this.draw(); this.o.onView && this.o.onView(this); }
    zoomBy(k, cx, cy) {
      if (cx == null) { cx = (this.xmin + this.xmax) / 2; cy = (this.ymin + this.ymax) / 2; }
      const span = (this.xmax - this.xmin) * k;
      if (span < 1e-9 || span > 1e9) return;
      this.xmin = cx + (this.xmin - cx) * k; this.xmax = cx + (this.xmax - cx) * k;
      this.ymin = cy + (this.ymin - cy) * k; this.ymax = cy + (this.ymax - cy) * k;
      this.draw(); this.o.onView && this.o.onView(this);
    }
    _pos(e) { const r = this.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    _bind() {
      const c = this.canvas, ptrs = new Map();
      let last = null, moved = 0, pinch = 0;
      c.addEventListener('pointerdown', e => {
        const p = this._pos(e); ptrs.set(e.pointerId, p); last = p; moved = 0;
        try { c.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        if (ptrs.size === 2) { const a = [...ptrs.values()]; pinch = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); }
        if (this.o.onDrag) this.o.onDrag(this.wx(p[0]), this.wy(p[1]), 'down');
        else if (this.o.pan) c.style.cursor = 'grabbing';
      });
      c.addEventListener('pointermove', e => {
        const p = this._pos(e);
        if (this.o.readout) { this.read.hidden = false; this.read.textContent = '(' + M.fmt(this.wx(p[0]), 3) + ', ' + M.fmt(this.wy(p[1]), 3) + ')'; }
        this.o.onHover && this.o.onHover(this.wx(p[0]), this.wy(p[1]));
        if (!ptrs.has(e.pointerId)) return;
        ptrs.set(e.pointerId, p);
        if (ptrs.size === 2 && this.o.zoom) {
          const a = [...ptrs.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
          if (pinch > 0 && d > 0) this.zoomBy(pinch / d, this.wx((a[0][0] + a[1][0]) / 2), this.wy((a[0][1] + a[1][1]) / 2));
          pinch = d; return;
        }
        const dx = p[0] - last[0], dy = p[1] - last[1]; moved += Math.abs(dx) + Math.abs(dy); last = p;
        if (this.o.onDrag) this.o.onDrag(this.wx(p[0]), this.wy(p[1]), 'move');
        else if (this.o.pan) {
          const sx = dx / this.W * (this.xmax - this.xmin), sy = dy / this.H * (this.ymax - this.ymin);
          this.xmin -= sx; this.xmax -= sx; this.ymin += sy; this.ymax += sy; this.draw(); this.o.onView && this.o.onView(this);
        }
      });
      const up = e => {
        if (!ptrs.has(e.pointerId)) return;
        const p = this._pos(e); ptrs.delete(e.pointerId); pinch = 0;
        if (!this.o.onDrag && this.o.pan) c.style.cursor = this.o.onClick ? 'crosshair' : 'grab';
        if (e.type === 'pointerup' && moved < 6 && this.o.onClick) this.o.onClick(this.wx(p[0]), this.wy(p[1]));
      };
      c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
      c.addEventListener('pointerleave', () => { this.read.hidden = true; });
      c.addEventListener('wheel', e => {
        if (!this.o.zoom) return;
        e.preventDefault();
        const p = this._pos(e);
        this.zoomBy(e.deltaY > 0 ? 1.15 : 1 / 1.15, this.wx(p[0]), this.wy(p[1]));
      }, { passive: false });
    }
    col(name) {
      if (!name) name = 'c1';
      if (/^(c[1-6]|text|muted|grid|axis|accent|good|bad|panel)$/.test(name)) return this.css.getPropertyValue('--' + name).trim();
      return name;
    }
    clear() { this.items = []; return this; }
    add(item) { this.items.push(item); return this; }
    fn(f, color, extra) { return this.add(Object.assign({ type: 'fn', f, color }, extra)); }
    custom(draw) { return this.add({ type: 'custom', draw }); }

    static step(span, px) {
      const raw = span / Math.max(2, px / 70), pow = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / pow;
      return pow * (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10);
    }
    draw() {
      if (!this.W) return;
      this._equalize();
      const ctx = this.ctx, W = this.W, H = this.H;
      this.css = getComputedStyle(document.documentElement);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.font = '11px system-ui, sans-serif';
      if (this.o.grid) this._grid();
      for (const it of this.items) {
        ctx.save();
        try {
          if (it.type === 'fn') this._fn(it);
          else if (it.type === 'param') this._param(it);
          else if (it.type === 'points') { if (it.line) this.path(it.pts, it.color, it.width || 2); if (it.r !== 0) it.pts.forEach(p => this.dot(p[0], p[1], it.color, it.r || 3.5)); }
          else if (it.type === 'custom') it.draw(this);
        } catch (e) { /* keep drawing other items */ }
        ctx.restore();
      }
    }
    _grid() {
      const ctx = this.ctx, W = this.W, H = this.H;
      const sx = Plot.step(this.xmax - this.xmin, W), sy = Plot.step(this.ymax - this.ymin, H);
      const lab = v => String(+v.toPrecision(8));
      ctx.lineWidth = 1; ctx.strokeStyle = this.col('grid'); ctx.beginPath();
      for (let x = Math.ceil(this.xmin / sx) * sx; x <= this.xmax; x += sx) { const px = Math.round(this.X(x)) + .5; ctx.moveTo(px, 0); ctx.lineTo(px, H); }
      for (let y = Math.ceil(this.ymin / sy) * sy; y <= this.ymax; y += sy) { const py = Math.round(this.Y(y)) + .5; ctx.moveTo(0, py); ctx.lineTo(W, py); }
      ctx.stroke();
      ctx.strokeStyle = this.col('axis'); ctx.lineWidth = 1.3; ctx.beginPath();
      const x0 = Math.round(this.X(0)) + .5, y0 = Math.round(this.Y(0)) + .5;
      ctx.moveTo(0, y0); ctx.lineTo(W, y0); ctx.moveTo(x0, 0); ctx.lineTo(x0, H); ctx.stroke();
      ctx.fillStyle = this.col('muted');
      const ly = Math.min(Math.max(y0 + 13, 12), H - 4), lx = Math.min(Math.max(x0 - 5, 26), W - 4);
      ctx.textAlign = 'center';
      for (let x = Math.ceil(this.xmin / sx) * sx; x <= this.xmax; x += sx) { if (Math.abs(x) < sx / 2) continue; ctx.fillText(lab(x), this.X(x), ly); }
      ctx.textAlign = 'right';
      for (let y = Math.ceil(this.ymin / sy) * sy; y <= this.ymax; y += sy) { if (Math.abs(y) < sy / 2) continue; ctx.fillText(lab(y), lx, this.Y(y) + 4); }
    }
    _fn(it) {
      const ctx = this.ctx, H = this.H;
      const a = it.domain ? Math.max(it.domain[0], this.xmin) : this.xmin, b = it.domain ? Math.min(it.domain[1], this.xmax) : this.xmax;
      if (!(b > a)) return;
      const n = Math.max(2, Math.round((this.X(b) - this.X(a)) * 2));
      ctx.strokeStyle = this.col(it.color); ctx.lineWidth = it.width || 2.2; ctx.lineJoin = 'round';
      if (it.dash) ctx.setLineDash(it.dash);
      ctx.beginPath();
      let pen = false, py0 = 0;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n, y = it.f(x);
        if (!isFinite(y)) { pen = false; continue; }
        const px = this.X(x), py = Math.max(-1e5, Math.min(1e5, this.Y(y)));
        // break the path across vertical asymptotes
        if (pen && Math.abs(py - py0) > H && ((py < 0 && py0 > H) || (py > H && py0 < 0))) pen = false;
        if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        pen = true; py0 = py;
      }
      ctx.stroke();
    }
    _param(it) {
      const n = it.n || 800, pts = [];
      for (let i = 0; i <= n; i++) { const t = it.t0 + (it.t1 - it.t0) * i / n; pts.push([it.x(t), it.y(t)]); }
      this.path(pts, it.color, it.width || 2.2);
    }
    // ---- drawing helpers (world coordinates) ----
    path(pts, color, w, dash) {
      const ctx = this.ctx; ctx.save();
      ctx.strokeStyle = this.col(color); ctx.lineWidth = w || 2; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); let pen = false;
      for (const p of pts) {
        if (!isFinite(p[0]) || !isFinite(p[1])) { pen = false; continue; }
        const px = this.X(p[0]), py = Math.max(-1e5, Math.min(1e5, this.Y(p[1])));
        if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py); pen = true;
      }
      ctx.stroke(); ctx.restore();
    }
    line(x1, y1, x2, y2, color, w, dash) { this.path([[x1, y1], [x2, y2]], color, w, dash); }
    dot(x, y, color, r) {
      const ctx = this.ctx; ctx.save(); ctx.fillStyle = this.col(color); ctx.beginPath();
      ctx.arc(this.X(x), this.Y(y), r || 4.5, 0, 7); ctx.fill(); ctx.restore();
    }
    text(s, x, y, color, align, dx, dy) {
      const ctx = this.ctx; ctx.save(); ctx.fillStyle = this.col(color || 'text'); ctx.textAlign = align || 'left';
      ctx.font = '600 12px system-ui, sans-serif';
      ctx.fillText(s, this.X(x) + (dx == null ? 6 : dx), this.Y(y) + (dy == null ? -6 : dy)); ctx.restore();
    }
    poly(pts, fill, stroke, alpha) {
      const ctx = this.ctx; ctx.save(); ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(this.X(p[0]), this.Y(p[1])) : ctx.moveTo(this.X(p[0]), this.Y(p[1])));
      ctx.closePath();
      if (fill) { ctx.globalAlpha = alpha == null ? 0.25 : alpha; ctx.fillStyle = this.col(fill); ctx.fill(); ctx.globalAlpha = 1; }
      if (stroke) { ctx.strokeStyle = this.col(stroke); ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.restore();
    }
    area(f, a, b, color, alpha, g) {
      const n = 200, pts = [];
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); pts.push([x, isFinite(y) ? y : 0]); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; pts.push([x, g ? g(x) : 0]); }
      this.poly(pts, color, null, alpha);
    }
    circle(cx, cy, r, color, w, fill) {
      const ctx = this.ctx; ctx.save(); ctx.beginPath();
      ctx.ellipse(this.X(cx), this.Y(cy), Math.abs(this.X(r) - this.X(0)), Math.abs(this.Y(r) - this.Y(0)), 0, 0, 7);
      if (fill) { ctx.globalAlpha = .2; ctx.fillStyle = this.col(fill); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.strokeStyle = this.col(color); ctx.lineWidth = w || 2; ctx.stroke(); ctx.restore();
    }
    arrow(x1, y1, x2, y2, color, w) {
      const ctx = this.ctx, ax = this.X(x1), ay = this.Y(y1), bx = this.X(x2), by = this.Y(y2);
      const ang = Math.atan2(by - ay, bx - ax), L = Math.min(10, Math.hypot(bx - ax, by - ay) * 0.45);
      ctx.save(); ctx.strokeStyle = ctx.fillStyle = this.col(color); ctx.lineWidth = w || 2.2;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by);
      ctx.lineTo(bx - L * Math.cos(ang - 0.4), by - L * Math.sin(ang - 0.4));
      ctx.lineTo(bx - L * Math.cos(ang + 0.4), by - L * Math.sin(ang + 0.4));
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // slope field for y' = f(x, y)
    slopes(f, color) {
      const ctx = this.ctx, nx = Math.round(this.W / 26), ny = Math.round(this.H / 26);
      const sxp = this.W / (this.xmax - this.xmin), syp = this.H / (this.ymax - this.ymin);
      ctx.save(); ctx.strokeStyle = this.col(color || 'muted'); ctx.lineWidth = 1.1; ctx.globalAlpha = .75; ctx.beginPath();
      for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
        const x = this.xmin + (this.xmax - this.xmin) * i / nx, y = this.ymin + (this.ymax - this.ymin) * j / ny, m = f(x, y);
        if (!isFinite(m)) continue;
        const ang = Math.atan2(m * syp, sxp), dx = 8 * Math.cos(ang), dy = 8 * Math.sin(ang), px = this.X(x), py = this.Y(y);
        ctx.moveTo(px - dx, py + dy); ctx.lineTo(px + dx, py - dy);
      }
      ctx.stroke(); ctx.restore();
    }
  }
  Plot.all = new Set();
  M.Plot = Plot;
  M.redrawPlots = function () {
    Plot.all.forEach(p => { if (!p.canvas.isConnected) { p.ro.disconnect(); Plot.all.delete(p); } else p.draw(); });
  };
})();
