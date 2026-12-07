/* Math Ladder graphing calculator: expression list, canvas renderer, sliders, tables, regressions. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, GL = M.GL, Pt = GL.Pt, Poly = GL.Poly, isL = Array.isArray;
  const COLORS = ['#e11d48', '#2563eb', '#059669', '#9333ea', '#d97706', '#0891b2', '#64748b'];
  const RESERVED = new Set(['x', 'y', 'e']), VARNAME = /^[A-Za-z](_[A-Za-z0-9]+)?$/, XY = ['x', 'y', 'r', 'theta'];
  const num = v => (typeof v === 'number' ? v : v === true ? 1 : v === false ? 0 : NaN);
  const fmt = (v, d) => M.fmt(v, d == null ? 5 : d);
  const bin = (op, a, b) => ({ t: 'bin', op, a, b });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const enc = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
  const isPts = v => v instanceof Pt || v instanceof Poly || (isL(v) && v.length > 0 && v.every(p => p instanceof Pt));
  const quote = names => names.map(n => '"' + GL.pretty(n) + '"').join(names.length === 2 ? ' and ' : ', ');

  const TABLE = { type: 'table', cols: [{ head: 'x_1', cells: ['1', '2', '3', '4', '5', '6'] }, { head: 'y_1', cells: ['2.1', '3.9', '6.2', '7.8', '10.1', '12.2'] }] };
  const EXAMPLES = [
    ['Line with sliders', ['y = m x + b', 'm = 1', 'b = 2', '(0, b)']],
    ['Parabola in vertex form', ['y = a(x - h)^2 + k', 'a = 1', 'h = 2', 'k = -3', '(h, k)']],
    ['Sine wave', ['y = a sin(b x + c)', 'a = 2', 'b = 1', 'c = 0']],
    ['Circle, ellipse and a half-plane', ['x^2 + y^2 = 25', 'x^2/9 + y^2/4 <= 1', 'y > x + 4']],
    ['Piecewise function', ['f(x) = {x < 0: -x, x < 2: x^2, 4}', 'y = f(x - 3) {x > 3}']],
    ['Tangent line', ['f(x) = x^3 - 3x', 'a = 1', "y = f'(a)(x - a) + f(a)", '(a, f(a))', "f'(a)"]],
    ['Area under a curve', ['f(x) = sin(x) + 2', 'a = 0', 'b = 3', '0 <= y <= f(x) {a <= x <= b}', 'int(f(x), x, a, b)']],
    ['Taylor polynomials of e^x', ['y = e^x', 'y = sum(x^n / n!, n, 0, k)', { text: 'k = 3', slider: { min: '0', max: '10', step: '1' } }]],
    ['Parametric curve', [{ text: '(sin(a t), cos(b t))', dom: { min: '0', max: '2pi' } }, { text: 'a = 3', slider: { min: '1', max: '8', step: '1' } }, { text: 'b = 2', slider: { min: '1', max: '8', step: '1' } }]],
    ['Polar rose', ['r = cos(n theta)', { text: 'n = 3', slider: { min: '1', max: '10', step: '1' } }, 'r = 1']],
    ['Fit a line to data', [TABLE, 'y_1 ~ m x_1 + b', 'y = m x + b']],
    ['Family of curves from a list', ['y = c x^2', 'c = [-2, -1, -0.5, 0.5, 1, 2]', '[(n, n^2) for n = [-3...3]]']]
  ];
  const HELP = [
    ['A curve', 'y = x^2 - 3   or just   x^2 - 3'], ['Sideways curve', 'x = y^2'], ['Any equation in x and y', 'x^2 + y^2 = 25'],
    ['Shade a region', 'y > x + 1,   x^2 + y^2 <= 9,   1 < x < 3'], ['Limit where it draws', 'y = x^2 {x > 0}'],
    ['Piecewise', 'y = {x < 0: -x, x < 2: x^2, 4}'], ['Slider', 'a = 1   then use a anywhere'], ['Your own function', 'f(x) = x^3 - 3x   then f(2), f(x - 1)'],
    ['Derivative', "f'(x),   f''(x),   d/dx sin(x)"], ['Integral', 'int(x^2, x, 0, 1)'], ['Sum and product', 'sum(1/n^2, n, 1, 100),   prod(n, n, 1, 5)'],
    ['Point', '(2, 3)   or   (a, b)  and drag it'], ['Parametric curve', '(cos(t), sin(2t))'], ['Polar curve', 'r = 1 + cos(theta)'],
    ['List', '[1, 2, 3],   [1...10],   [0, 0.5...3]'], ['List from a rule', '[n^2 for n = [1...5]]'], ['Pick from a list', 'L[2],   L[L > 3]'],
    ['Statistics', 'mean(L), median(L), stdev(L), total(L), corr(x_1, y_1)'], ['Fit data', 'y_1 ~ m x_1 + b   (add a table first)'],
    ['Polygon', 'polygon((0,0), (3,0), (1,2))'], ['Subscripts', 'x_1  or  x1'], ['Other functions', 'sqrt cbrt root(x, n) abs |x| ln log log_2(x) exp floor ceil round mod sign min max gcd lcm nCr nPr n! arcsin arccos arctan sinh cosh tanh sec csc cot']
  ];
  const KEYS = [
    ['x', 'x'], ['y', 'y'], ['x²', '^2'], ['xⁿ', '^'], ['√', 'sqrt(', ')'], ['|x|', '|', '|'], ['π', 'pi'], ['θ', 'theta'],
    ['(', '('], [')', ')'], [',', ', '], ['=', ' = '], ['<', ' < '], ['>', ' > '], ['≤', ' <= '], ['≥', ' >= '],
    ['sin', 'sin(', ')'], ['cos', 'cos(', ')'], ['tan', 'tan(', ')'], ['ln', 'ln(', ')'], ['log', 'log(', ')'], ['e', 'e'], ['{ }', ' {', '}'], ['[ ]', '[', ']'],
    ['d/dx', 'd/dx '], ["f'", "'"], ['∫', 'int(', ', x, 0, 1)'], ['Σ', 'sum(', ', n, 1, 10)'], ['n!', '!'], ['…', '...'], ['~', ' ~ '], ['a_n', '_']
  ];

  let uid = 0;
  const mkRow = spec => {
    const r = Object.assign({ type: 'expr', text: '', color: null, hidden: false }, typeof spec === 'string' ? { text: spec } : JSON.parse(JSON.stringify(spec || {})));
    r.id = ++uid; if (r.type === 'table') r.cols.forEach(c => { c.cells = c.cells || []; });
    return r;
  };
  const clean = r => {
    const o = { type: r.type, text: r.text, color: r.color };
    if (r.hidden) o.hidden = true;
    ['style', 'slider', 'dom'].forEach(k => { if (r[k]) o[k] = r[k]; });
    if (r.type === 'table') { o.cols = r.cols.map(c => ({ head: c.head, cells: c.cells.slice(0, c.cells.reduce((m, v, i) => (String(v || '').trim() ? i + 1 : m), 0)), color: c.color, hidden: c.hidden || undefined })); delete o.text; }
    return o;
  };

  function page(parts) {
    // ---------- state ----------
    const S = { rows: [], opts: { deg: false, grid: 'cart', numbers: true, xlabel: '', ylabel: '' } };
    const V = { cx: 0, cy: 0, sx: 0, sy: 0, W: 600, H: 400 };
    let colorN = 0, sel = null, lastInp = null, ctxNow = null, defRows = {}, version = 0;
    let hits = [], pois = [], pins = [], hover = null, busy = false, busyT = 0, drawQ = false, saveT = 0, ticking = false, lastTick = 0;
    const undo = [], redo = [];
    const setState = st => {
      S.rows = (st.rows || []).map(mkRow); if (!S.rows.length) S.rows = [mkRow('')];
      Object.assign(S.opts, { deg: false, grid: 'cart', numbers: true, xlabel: '', ylabel: '' }, st.opts || {});
      S.rows.forEach(r => { if (r.type === 'table') r.cols.forEach(c => { if (!c.color) c.color = COLORS[colorN++ % COLORS.length]; }); else if (!r.color) r.color = COLORS[colorN++ % COLORS.length]; });
      if (st.view && st.view.sx > 0) Object.assign(V, { cx: st.view.cx, cy: st.view.cy, sx: st.view.sx, sy: st.view.sy }); else V.sx = 0;
      pins = []; sel = null;
    };
    const snap = withView => JSON.stringify({ rows: S.rows.map(clean), opts: S.opts, view: withView ? { cx: V.cx, cy: V.cy, sx: V.sx, sy: V.sy } : undefined });
    const fromExample = list => ({ rows: list });
    let first = null;
    if (parts && parts[0]) { try { first = JSON.parse(dec(parts[0])); history.replaceState(null, '', '#/graph'); } catch (e) { first = null; } }
    if (!first) first = M.store.get('gc', null);
    setState(first && first.rows ? first : fromExample(['y = x^2 - 3', 'y = sin(2x)', '']));

    // ---------- DOM ----------
    const cv = h('canvas', { class: 'gccanvas', tabindex: '0', 'aria-label': 'Graph' }), g2 = cv.getContext('2d');
    const tip = h('div', { class: 'gctip' }); tip.hidden = true;
    const toast = h('div', { class: 'gctoast' }); toast.hidden = true;
    const list = h('div', { class: 'gclist' }), keys = h('div', { class: 'gckeys' });
    const pop = h('div', { class: 'gcpop' }); pop.hidden = true;
    const say = t => { toast.textContent = t; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(() => { toast.hidden = true; }, 2200); };
    const ib = (label, title, cb, cls) => h('button', { type: 'button', class: 'gcbtn ' + (cls || ''), title, 'aria-label': title, onclick: cb }, label);
    const closePop = () => { pop.hidden = true; pop.innerHTML = ''; };
    const openPop = (anchor, kids, wide) => {
      pop.innerHTML = ''; pop.className = 'gcpop' + (wide ? ' wide' : ''); pop.append(...[].concat(kids).flat(Infinity).filter(Boolean)); pop.hidden = false;
      const a = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
      pop.style.left = clamp(a.left, 8, Math.max(8, innerWidth - pw - 8)) + 'px';
      pop.style.top = (a.bottom + ph + 8 > innerHeight ? Math.max(8, a.top - ph - 6) : a.bottom + 6) + 'px';
      pop.anchor = anchor;
    };
    const menuItem = (label, cb, cls) => h('button', { type: 'button', class: 'gcitem ' + (cls || ''), onclick: () => { closePop(); cb(); } }, label);
    const bar = h('div', { class: 'gcbar' });
    const view = h('div', { class: 'gcview' }, cv, tip, toast,
      h('div', { class: 'gczoom' },
        ib('⚙', 'Graph settings', e => settings(e.currentTarget)), ib('+', 'Zoom in', () => zoomAt(V.W / 2, V.H / 2, 0.6, 0.6)), ib('−', 'Zoom out', () => zoomAt(V.W / 2, V.H / 2, 1 / 0.6, 1 / 0.6)), ib('⌂', 'Back to the starting view', () => { home(); draw(); saveSoon(); })));
    const side = h('div', { class: 'gcside' }, bar, list, keys);
    const root = h('div', { class: 'gc' }, side, view, pop);
    root.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !(pop.anchor && pop.anchor.contains(e.target))) closePop(); }, true);
    root.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

    // ---------- analysis: read every row, work out definitions in order, then decide how each row is drawn ----------
    function readHead(T, text) {
      const id = i => T[i].t === 'id' && VARNAME.test(T[i].v), op = (i, v) => T[i] && T[i].t === 'op' && T[i].v === v;
      if (id(0) && op(1, '=')) { const n = T[0].v; return RESERVED.has(n) || n === 'r' ? null : { k: 'var', name: n, raw: text.slice(0, T[1].p).trim(), body: text.slice(T[1].p + 1) }; }
      if (id(0) && op(1, '(')) {
        const ps = []; let i = 2;
        for (;;) { if (!T[i] || T[i].t !== 'id' || !(VARNAME.test(T[i].v) || T[i].v === 'theta')) return null; ps.push(T[i].v); i++; if (op(i, ',')) { i++; continue; } break; }
        if (!op(i, ')') || !op(i + 1, '=')) return null;
        const n = T[0].v, body = text.slice(T[i + 1].p + 1); if (RESERVED.has(n)) return null;
        if (n === 'r' && ps.length === 1 && ps[0] === 'theta') return { k: 'polar', body };
        return { k: 'fn', name: n, params: ps, raw: text.slice(0, T[i + 1].p).trim(), body };
      }
      return null;
    }
    function analyze() {
      version++;
      GL.R.deg = !!S.opts.deg;
      const G = { v: Object.create(null), f: Object.create(null) }, ctx = { G, vars: Object.create(null), fns: Object.create(null) };
      const defs = new Map(), fnAr = {}, items = [], failed = new Set(), done = new Set();
      const C = (node, params) => GL.compile(node, params, ctx);
      const own = (name, it) => { if (defs.has(name)) return false; defs.set(name, it); return true; };
      defRows = {};
      // pass 1: who defines what
      S.rows.forEach(r => {
        r.out = null; r.err = null; r.undef = null; r.head = null; r.ast = null; r.tex = null; r.free = null;
        if (r.type === 'table') {
          r.cols.forEach(c => {
            c.err = null; c.calc = false; c.vals = []; c.name = null; c.ast = null;
            const hd = GL.norm(c.head || '').trim(); if (!hd) return;
            let T; try { T = GL.lex(hd); } catch (e) { c.err = e.message; return; }
            if (T.length === 2 && T[0].t === 'id' && VARNAME.test(T[0].v) && !RESERVED.has(T[0].v)) {
              const it = { kind: 'col', r, c, names: [T[0].v] };
              if (own(T[0].v, it)) { c.name = T[0].v; items.push(it); } else c.err = '"' + GL.pretty(T[0].v) + '" is already defined';
            } else c.calc = true;
          });
          return;
        }
        if (r.type !== 'expr') return;
        let text = GL.norm(r.text); if (!text.trim()) return;
        let T; try { T = GL.lex(text); } catch (e) { r.err = e.message; return; }
        let hd = readHead(T, text);
        if (hd && hd.k === 'polar') { text = 'r = ' + hd.body; hd = null; }
        r.src = text;
        if (hd) {
          const it = { kind: hd.k, r, names: [hd.name] };
          if (!own(hd.name, it)) { r.err = '"' + GL.pretty(hd.name) + '" is already defined in another row'; return; }
          r.head = hd; r.item = it; items.push(it); if (hd.k === 'fn') fnAr[hd.name] = hd.params.length;
        }
      });
      // pass 2: parse
      const bad = (it, msg) => { it.names.forEach(n => failed.add(n)); it.dead = true; if (it.c) it.c.err = it.c.err || msg; else it.r.err = it.r.err || msg; };
      S.rows.forEach(r => {
        if (r.type === 'table') {
          r.cols.forEach(c => {
            c.fns = c.cells.map(t => { if (!String(t || '').trim()) return null; try { return GL.parse(t, fnAr); } catch (e) { return e; } });
            if (c.calc) { try { c.ast = GL.parse(c.head, fnAr); } catch (e) { c.err = e.message; } }
          });
          return;
        }
        if (r.type !== 'expr' || r.err || !r.src) return;
        const hd = r.head;
        try { r.ast = GL.parse(hd ? hd.body : r.src, fnAr); } catch (e) { r.err = e.message; if (hd) bad(r.item, e.message); return; }
        r.free = GL.free(r.ast, hd && hd.k === 'fn' ? hd.params : []);
        r.tex = (hd ? (hd.k === 'fn' ? GL.texName(hd.name) + '\\left(' + hd.params.map(GL.texName).join(',') + '\\right)' : GL.texName(hd.name)) + '=' : '') + GL.tex(r.ast);
        if (!hd && r.ast.t === 'cmp' && r.ast.ops.includes('~')) {
          if (r.ast.ops.length > 1) { r.err = 'Use one "~" with the data on the left, like y_1 ~ m x_1 + b'; return; }
          r.item = { kind: 'reg', r, names: [] }; items.push(r.item);
        }
      });
      // regression parameters are the names nobody else defines
      items.filter(it => it.kind === 'reg').forEach(it => { [...it.r.free.vars].forEach(n => { if (!defs.has(n) && !RESERVED.has(n) && VARNAME.test(n)) { defs.set(n, it); it.names.push(n); } }); });
      // pass 3: resolve in dependency order
      items.forEach(it => {
        if (it.dead) return;
        let vars, fns;
        if (it.kind === 'col') { vars = new Set(); fns = new Set(); it.c.fns.forEach(a => { if (a && !(a instanceof Error)) { const f = GL.free(a); f.vars.forEach(v => vars.add(v)); f.fns.forEach(v => fns.add(v)); } }); }
        else { vars = it.r.free.vars; fns = it.r.free.fns; }
        it.deps = [...vars, ...fns].filter(n => defs.has(n) && (defs.get(n) !== it || it.kind === 'fn'));
        it.und = [...vars].filter(n => !defs.has(n));
      });
      const needDefined = (it, r) => {
        if (!it.und.length) return;
        const xy = it.und.filter(n => RESERVED.has(n) || n === 'r' || n === 'theta');
        if (xy.length && it.kind === 'var') throw new Error('"' + GL.pretty(it.names[0]) + '" cannot depend on ' + xy[0] + '. To make a function, write ' + GL.pretty(it.names[0]) + '(' + xy[0] + ') = …');
        if (r) r.undef = it.und.filter(n => VARNAME.test(n) && !RESERVED.has(n) && n !== 'r');
        throw new Error(quote(it.und) + (it.und.length > 1 ? ' are' : ' is') + ' not defined yet.');
      };
      const order = [];
      const resolve = it => {
        const r = it.r;
        if (it.kind === 'var') {
          needDefined(it, r);
          const c = C(r.ast, []), v = c.fn(), name = it.names[0];
          G.v[name] = v; ctx.vars[name] = typeof v === 'number' || typeof v === 'boolean' ? 'n' : 'x';
          const lit = r.ast.t === 'num' || (r.ast.t === 'neg' && r.ast.a.t === 'num');
          r.out = { kind: 'var', name, value: v, slider: lit }; if (lit) defRows[name] = r;
        } else if (it.kind === 'fn') {
          needDefined(it, r);
          const c = C(r.ast, r.head.params), name = it.names[0];
          G.f[name] = c.fn; ctx.fns[name] = { arity: r.head.params.length, ty: c.ty };
          r.out = { kind: 'fn', name, f: r.head.params.length === 1 ? c.fn : null };
        } else if (it.kind === 'col') {
          needDefined(it, null);
          const c = it.c, n = c.cells.reduce((m, v, i) => (String(v || '').trim() ? i + 1 : m), 0);
          c.vals = []; for (let i = 0; i < n; i++) { const a = c.fns[i]; let v = NaN; if (a && !(a instanceof Error)) { try { v = num(C(a, []).fn()); } catch (e) { v = NaN; } } c.vals.push(v); }
          G.v[c.name] = c.vals; ctx.vars[c.name] = 'x';
        } else {
          const lhs = r.ast.terms[0], rhs = r.ast.terms[1], Pn = it.names;
          const extra = [...r.free.vars].filter(n => !defs.has(n)); if (extra.length) throw new Error('Use the names of your data lists here, not ' + quote(extra));
          const c = C(bin('-', lhs, rhs), Pn), res = p => { const v = c.fn.apply(null, p); return isL(v) ? v.map(num) : [num(v)]; };
          const n = res(Pn.map(() => 1)).length; if (!n) throw new Error('There is no data to fit yet');
          const ft = GL.fit(res, Pn.length);
          Pn.forEach((nm, i) => { G.v[nm] = ft.p[i]; ctx.vars[nm] = 'n'; });
          let r2 = null;
          if (!Pn.some(p => GL.free(lhs).vars.has(p))) { try { const yv = C(lhs, []).fn(); if (isL(yv)) { const ys = yv.map(num).slice(0, n), m = ys.reduce((s, v) => s + v, 0) / n, st = ys.reduce((s, v) => s + (v - m) * (v - m), 0); if (st > 0) r2 = 1 - ft.sse / st; } } catch (e) { r2 = null; } }
          r.out = { kind: 'reg', params: Pn.map((nm, i) => [nm, ft.p[i]]), r2, rmse: Math.sqrt(ft.sse / n), n };
        }
      };
      let pend = items.filter(it => !it.dead);
      for (let guard = 0; guard < 400 && pend.length; guard++) {
        let prog = false;
        pend = pend.filter(it => {
          const fd = it.deps.find(d => failed.has(d));
          if (fd) { bad(it, '"' + GL.pretty(fd) + '" has an error, so this cannot be worked out'); prog = true; return false; }
          if (!it.deps.every(d => done.has(d))) return true;
          try { resolve(it); it.names.forEach(n => done.add(n)); order.push(it); } catch (e) { bad(it, e.message); }
          prog = true; return false;
        });
        if (!prog) break;
      }
      pend.forEach(it => bad(it, it.kind === 'fn' && it.deps.includes(it.names[0]) ? 'A function cannot use itself' : 'These definitions depend on each other in a circle'));
      ctxNow = ctx;
      // pass 4: rows that only draw or evaluate
      S.rows.forEach(r => {
        if (r.type === 'table') {
          r.cols.forEach(c => {
            if (!c.calc || c.err || !c.ast) return;
            try {
              const f = GL.free(c.ast), b = [...f.vars].find(n => failed.has(n)), u = [...f.vars].filter(n => !(n in ctx.vars));
              if (b) throw new Error('"' + GL.pretty(b) + '" has an error'); if (u.length) throw new Error(quote(u) + ' not defined');
              const v = C(c.ast, []).fn(), n = r.cols[0].vals.length; c.vals = isL(v) ? v.map(num) : new Array(n).fill(num(v));
            } catch (e) { c.err = e.message; }
          });
          r.out = { kind: 'table' }; return;
        }
        if (r.type !== 'expr' || r.err || !r.ast) return;
        if (r.head) { if (r.out && r.out.kind === 'var' && r.ast.t === 'pt') r.out.drag = dragSpec(r.ast); return; }
        if (r.item) return;
        try { r.out = classify(r, ctx, failed, C); } catch (e) { r.err = e.message; r.out = null; }
      });
      if (sel && !S.rows.includes(sel)) sel = null;
    }
    function dragSpec(ast) {
      const one = n => (n.t === 'num' || (n.t === 'neg' && n.a.t === 'num') ? { lit: true } : n.t === 'var' && defRows[n.n] ? { row: defRows[n.n], name: n.n } : null);
      const a = one(ast.a), b = one(ast.b);
      return a || b ? { a, b } : null;
    }
    function classify(r, ctx, failed, C) {
      const ast = r.ast, fv = [...r.free.vars];
      const fb = fv.find(n => failed.has(n)) || [...r.free.fns].find(n => failed.has(n));
      if (fb) throw new Error('"' + GL.pretty(fb) + '" has an error, so this cannot be drawn');
      const un = fv.filter(n => !(n in ctx.vars)), has = n => un.includes(n);
      const undef = ok => {
        const names = un.filter(n => !ok.includes(n)); if (!names.length) return;
        r.undef = names.filter(n => VARNAME.test(n) && !RESERVED.has(n) && n !== 'r');
        throw new Error(quote(names) + (names.length > 1 ? ' are' : ' is') + ' not defined yet.');
      };
      const th = S.opts.deg ? 180 / Math.PI : 1;
      const useP = has('r') || has('theta');
      const wrap = f => (useP ? (x, y) => { let a = Math.atan2(y, x); if (a < 0) a += 2 * Math.PI; return num(f(x, y, Math.hypot(x, y), a * th)); } : (x, y) => num(f(x, y)));
      const fx = f => { let v; try { v = f(0.123456); } catch (e) { v = NaN; } return { kind: 'fx', fs: isL(v) ? v.map((_, i) => x => { const u = f(x); return isL(u) ? num(u[i]) : NaN; }) : [x => num(f(x))] }; };
      if (ast.t !== 'cmp') {
        if (has('y') || has('r')) throw new Error('To graph this, make it an equation or an inequality, like y = … or … < …');
        if (has('x')) { undef(['x']); return fx(C(ast, ['x']).fn); }
        if (has('theta')) { undef(['theta']); return { kind: 'polar', f: C(ast, ['theta']).fn }; }
        if (has('t') && un.length === 1) { const c = C(ast, ['t']); let v; try { v = c.fn(0.5); } catch (e) { v = null; } if (v instanceof Pt || (isL(v) && v[0] instanceof Pt)) return { kind: 'param', f: c.fn }; }
        undef([]);
        const c = C(ast, []), v = c.fn();
        return { kind: 'value', value: v, drag: ast.t === 'pt' ? dragSpec(ast) : null };
      }
      const ops = ast.ops, T = ast.terms;
      const isV = (n, v) => n.t === 'var' && n.n === v && has(v);
      const only = (n, ok) => [...GL.free(n).vars].every(v => v in ctx.vars || ok.includes(v));
      if (ops.length === 1 && ops[0] === '=') {
        for (const [a, b] of [[T[0], T[1]], [T[1], T[0]]]) {
          if (isV(a, 'y') && only(b, ['x'])) return fx(C(b, ['x']).fn);
          if (isV(a, 'x') && only(b, ['y'])) { const f = C(b, ['y']).fn; return { kind: 'fy', fs: [y => num(f(y))] }; }
          if (isV(a, 'r') && only(b, ['theta'])) return { kind: 'polar', f: C(b, ['theta']).fn };
        }
        undef(XY);
        return { kind: 'implicit', F: wrap(C(bin('-', T[0], T[1]), useP ? XY : ['x', 'y']).fn) };
      }
      if (ops.every(o => o === '=')) throw new Error('Use only one = sign in a row');
      if (ops.includes('=')) throw new Error('Use either = or an inequality in one row, not both');
      undef(XY);
      const gs = ops.map((o, i) => wrap(C(o === '<' || o === '<=' ? bin('-', T[i + 1], T[i]) : bin('-', T[i], T[i + 1]), useP ? XY : ['x', 'y']).fn));
      const F = gs.length === 1 ? gs[0] : (x, y) => { let m = Infinity; for (let i = 0; i < gs.length; i++) { const v = gs[i](x, y); if (!(v === v)) return NaN; if (v < m) m = v; } return m; };
      return { kind: 'ineq', F, strict: ops.some(o => o === '<' || o === '>') };
    }
    const constOf = (text, dflt) => { if (!String(text || '').trim()) return dflt; try { const v = num(GL.compile(GL.parse(text, {}), [], ctxNow).fn()); return isFinite(v) ? v : dflt; } catch (e) { return dflt; } };
    const style = r => Object.assign({ line: 'solid', width: 2.5, fill: 0.25, label: false, lines: false }, r.style);
    const plotted = r => { const o = r.out; if (!o || r.err) return false; if (o.kind === 'fn') return !!o.f; if (o.kind === 'value' || o.kind === 'var') return isPts(o.value); return o.kind !== 'reg'; };

    // ---------- view ----------
    const X = x => (x - V.cx) / V.sx + V.W / 2, Y = y => V.H / 2 - (y - V.cy) / V.sy;
    const wx = px => V.cx + (px - V.W / 2) * V.sx, wy = py => V.cy - (py - V.H / 2) * V.sy;
    const home = () => { V.cx = 0; V.cy = 0; V.sx = V.sy = 20 / Math.max(300, V.W); };
    function zoomAt(px, py, kx, ky) {
      const x0 = wx(px), y0 = wy(py);
      V.sx = clamp(V.sx * kx, 1e-13, 1e13); V.sy = clamp(V.sy * ky, 1e-13, 1e13);
      V.cx = x0 - (px - V.W / 2) * V.sx; V.cy = y0 + (py - V.H / 2) * V.sy;
      moving(); draw(); saveSoon();
    }
    // While the view is moving, implicit curves use a coarse grid; they sharpen once it stops.
    const moving = () => { busy = true; clearTimeout(busyT); busyT = setTimeout(() => { busy = false; draw(); }, 160); };
    function resize() {
      const w = view.clientWidth, hh = view.clientHeight; if (!w || !hh) return;
      const dpr = window.devicePixelRatio || 1;
      V.W = w; V.H = hh; if (!V.sx) home();
      cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr); V.dpr = dpr;
      paint();
    }
    const draw = () => { if (drawQ) return; drawQ = true; requestAnimationFrame(() => { drawQ = false; if (root.isConnected) paint(); }); };

    // ---------- sampling ----------
    function sampleFx(f, swap) {
      // A slow function (an integral inside, say) is sampled every few pixels instead of every pixel.
      const t0 = performance.now(); for (let i = 0; i < 12; i++) f(wx(V.W * (i + 0.37) / 12));
      const cost = performance.now() - t0, stride = (cost > 6 ? 8 : cost > 1.2 ? 4 : 1) * (busy && cost > 1.2 ? 2 : 1);
      const n = Math.ceil((swap ? V.H : V.W) / stride), a = swap ? wy(V.H) : wx(0), step = (swap ? V.sy : V.sx) * stride, pix = swap ? V.sx : V.sy, polys = [];
      let cur = [], px = 0, py = 0, prevOK = true;
      const edge = (x0, x1) => { for (let k = 0; k < 14; k++) { const m = (x0 + x1) / 2; if (isFinite(f(m))) x0 = m; else x1 = m; } return x0; };
      const jump = (x0, y0, x1, y1) => {
        const d0 = Math.abs(y1 - y0);
        for (let k = 0; k < 12; k++) { const m = (x0 + x1) / 2, ym = f(m); if (!isFinite(ym)) return [x0, y0, x1, y1]; if (Math.abs(ym - y0) > Math.abs(y1 - ym)) { x1 = m; y1 = ym; } else { x0 = m; y0 = ym; } }
        return Math.abs(y1 - y0) > 0.3 * d0 ? [x0, y0, x1, y1] : null;
      };
      for (let i = -1; i <= n + 1; i++) {
        const x = a + i * step, y = f(x);
        if (!isFinite(y)) { if (cur.length) { const e = edge(px, x); if (e !== px) cur.push([e, f(e)]); polys.push(cur); cur = []; } prevOK = false; px = x; continue; }
        if (!cur.length) { if (!prevOK) { const e = edge(x, px); if (e !== x) cur.push([e, f(e)]); } }
        else if (Math.abs(y - py) > 6 * pix) { const j = jump(px, py, x, y); if (j) { cur.push([j[0], j[1]]); polys.push(cur); cur = [[j[2], j[3]]]; } }
        cur.push([x, y]); px = x; py = y; prevOK = true;
      }
      if (cur.length) polys.push(cur);
      return swap ? polys.map(p => p.map(q => [q[1], q[0]])) : polys;
    }
    function sampleParam(f, a, b, n) {
      const out = [], lim = 3 * Math.max(V.W, V.H); let curs = [];
      for (let i = 0; i <= n; i++) {
        let v; try { v = f(a + (b - a) * i / n); } catch (e) { v = null; }
        const ps = isL(v) ? v : [v];
        for (let k = 0; k < ps.length; k++) {
          const p = ps[k], cur = curs[k] || (curs[k] = []);
          if (p instanceof Pt && isFinite(p.x) && isFinite(p.y)) {
            if (cur.length) { const l = cur[cur.length - 1]; if (Math.abs(X(p.x) - X(l[0])) > lim || Math.abs(Y(p.y) - Y(l[1])) > lim) { out.push(cur); curs[k] = [[p.x, p.y]]; continue; } }
            cur.push([p.x, p.y]);
          } else if (cur.length) { out.push(cur); curs[k] = []; }
        }
      }
      curs.forEach(c => { if (c && c.length) out.push(c); });
      return out;
    }
    function field(F, g) {
      const nx = Math.ceil(V.W / g) + 2, ny = Math.ceil(V.H / g) + 2, v = new Float64Array(nx * ny);
      for (let j = 0; j < ny; j++) { const y = wy(j * g); for (let i = 0; i < nx; i++) v[j * nx + i] = F(wx(i * g), y); }
      return { v, nx, ny, g };
    }
    const SEG = { 1: 'lb', 2: 'br', 3: 'lr', 4: 'tr', 6: 'tb', 7: 'tl', 8: 'tl', 9: 'tb', 11: 'tr', 12: 'lr', 13: 'br', 14: 'lb' };
    function contour(fl, F) {
      const { v, nx, ny, g } = fl, segs = [];
      for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        const a = v[j * nx + i], b = v[j * nx + i + 1], c = v[(j + 1) * nx + i + 1], d = v[(j + 1) * nx + i];
        if (!(a === a && b === b && c === c && d === d)) continue;
        const idx = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const x0 = i * g, y0 = j * g, big = Math.max(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d));
        const pt = e => (e === 't' ? [x0 + g * a / (a - b), y0] : e === 'b' ? [x0 + g * d / (d - c), y0 + g] : e === 'l' ? [x0, y0 + g * a / (a - d)] : [x0 + g, y0 + g * b / (b - c)]);
        const mid = (a + b + c + d) / 4 > 0;
        const prs = idx === 5 ? (mid ? ['tl', 'br'] : ['tr', 'lb']) : idx === 10 ? (mid ? ['tr', 'lb'] : ['tl', 'br']) : [SEG[idx]];
        for (const s of prs) {
          const p = pt(s[0]), q = pt(s[1]);
          // a sign change across a pole (like 1/x) is not a curve: there the function is huge between the corners
          const fm = F(wx((p[0] + q[0]) / 2), wy((p[1] + q[1]) / 2)); if (!(Math.abs(fm) <= 0.6 * big)) continue;
          segs.push(p[0], p[1], q[0], q[1]);
        }
      }
      return segs;
    }

    // ---------- painting ----------
    let css = null;
    const col = n => css.getPropertyValue(n).trim();
    const nice = raw => { const p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
    const dash = (st, w) => (st === 'dashed' ? [w * 3, w * 2.4] : st === 'dotted' ? [0.1, w * 2.2] : []);
    function grid() {
      const W = V.W, H = V.H, o = S.opts, gx = nice(V.sx * 90), gy = nice(V.sy * 90);
      const minor = s => { const lead = Math.round(s / Math.pow(10, Math.floor(Math.log10(s) + 1e-9))); return s / (lead === 2 ? 4 : 5); };
      const lines = (step, vert, a) => {
        g2.globalAlpha = a; g2.beginPath();
        if (vert) for (let x = Math.ceil(wx(0) / step) * step; x <= wx(W); x += step) { const p = Math.round(X(x)) + 0.5; g2.moveTo(p, 0); g2.lineTo(p, H); }
        else for (let y = Math.ceil(wy(H) / step) * step; y <= wy(0); y += step) { const p = Math.round(Y(y)) + 0.5; g2.moveTo(0, p); g2.lineTo(W, p); }
        g2.stroke(); g2.globalAlpha = 1;
      };
      g2.lineWidth = 1; g2.strokeStyle = col('--grid'); g2.setLineDash([]);
      if (o.grid === 'cart') { lines(minor(gx), true, 0.45); lines(minor(gy), false, 0.45); lines(gx, true, 1); lines(gy, false, 1); }
      else if (o.grid === 'polar') {
        const ox = X(0), oy = Y(0), far = Math.max(Math.hypot(wx(0), wy(0)), Math.hypot(wx(W), wy(0)), Math.hypot(wx(0), wy(H)), Math.hypot(wx(W), wy(H)));
        const near = (wx(0) <= 0 && wx(W) >= 0 && wy(H) <= 0 && wy(0) >= 0) ? 0 : Math.max(0, Math.max(wx(0), -wx(W), wy(H), -wy(0)));
        g2.beginPath();
        for (let k = Math.max(1, Math.floor(near / gx)); k * gx <= far && k < 4000; k++) { g2.moveTo(ox + k * gx / V.sx, oy); g2.ellipse(ox, oy, k * gx / V.sx, k * gx / V.sy, 0, 0, 2 * Math.PI); }
        const R = far / Math.min(V.sx, V.sy) + 10; for (let a = 0; a < 12; a++) { g2.moveTo(ox, oy); g2.lineTo(ox + R * Math.cos(a * Math.PI / 6), oy - R * Math.sin(a * Math.PI / 6)); }
        g2.stroke();
      }
      if (o.grid === 'none' && !o.numbers) return;
      // axes
      const ax = X(0), ay = Y(0);
      g2.strokeStyle = col('--axis'); g2.lineWidth = 1.4; g2.beginPath();
      if (ay >= 0 && ay <= H) { g2.moveTo(0, Math.round(ay) + 0.5); g2.lineTo(W, Math.round(ay) + 0.5); }
      if (ax >= 0 && ax <= W) { g2.moveTo(Math.round(ax) + 0.5, 0); g2.lineTo(Math.round(ax) + 0.5, H); }
      g2.stroke();
      if (o.numbers) {
        g2.font = '12px system-ui, sans-serif'; g2.fillStyle = col('--muted'); g2.strokeStyle = col('--panel'); g2.lineWidth = 3; g2.lineJoin = 'round';
        const lab = (t, x, y) => { g2.strokeText(t, x, y); g2.fillText(t, x, y); };
        const ly = clamp(ay, 0, H) + (clamp(ay, 0, H) > H - 20 ? -7 : 15);
        g2.textAlign = 'center';
        for (let x = Math.ceil(wx(0) / gx) * gx; x <= wx(W); x += gx) { if (Math.abs(x) < gx / 2) continue; lab(fmt(+x.toPrecision(12), 8), X(x), ly); }
        const cxp = clamp(ax, 0, W), left = cxp > 34; g2.textAlign = left ? 'right' : 'left';
        for (let y = Math.ceil(wy(H) / gy) * gy; y <= wy(0); y += gy) { if (Math.abs(y) < gy / 2) continue; lab(fmt(+y.toPrecision(12), 8), cxp + (left ? -6 : 6), Y(y) + 4); }
        if (ax >= 0 && ax <= W && ay >= 0 && ay <= H) { g2.textAlign = 'right'; lab('0', ax - 6, ay + 15); }
      }
      g2.font = 'italic 14px Georgia, serif'; g2.fillStyle = col('--text'); g2.textAlign = 'right';
      if (o.xlabel) g2.fillText(o.xlabel, W - 10, clamp(ay, 22, H - 8) - 8);
      if (o.ylabel) { g2.textAlign = 'left'; g2.fillText(o.ylabel, clamp(ax, 4, W - 60) + 8, 18); }
    }
    function stroke(polys, color, st, reg) {
      g2.strokeStyle = color; g2.lineWidth = st.width; g2.lineJoin = 'round'; g2.lineCap = st.line === 'dotted' ? 'round' : 'butt'; g2.setLineDash(dash(st.line, st.width));
      g2.beginPath();
      const flatPts = [];
      polys.forEach(p => {
        for (let i = 0; i < p.length; i++) {
          const sx = clamp(X(p[i][0]), -1e5, 1e5), sy = clamp(Y(p[i][1]), -1e5, 1e5);
          if (i) g2.lineTo(sx, sy); else g2.moveTo(sx, sy);
          if (reg) flatPts.push(sx, sy, p[i][0], p[i][1]);
        }
        if (p.length === 1) g2.lineTo(X(p[0][0]) + 0.01, Y(p[0][1]));
      });
      g2.stroke(); g2.setLineDash([]);
      return flatPts;
    }
    function dots(ps, r, color, st, drag) {
      ps.forEach(p => {
        if (!(p instanceof Pt) || !isFinite(p.x) || !isFinite(p.y)) return;
        const sx = X(p.x), sy = Y(p.y); if (sx < -20 || sx > V.W + 20 || sy < -20 || sy > V.H + 20) return;
        if (drag) { g2.globalAlpha = 0.25; g2.fillStyle = color; g2.beginPath(); g2.arc(sx, sy, 11, 0, 7); g2.fill(); g2.globalAlpha = 1; }
        g2.fillStyle = color; g2.beginPath(); g2.arc(sx, sy, 2 + st.width, 0, 7); g2.fill();
        if (st.label) label('(' + fmt(p.x, 4) + ', ' + fmt(p.y, 4) + ')', sx, sy, color);
        hits.push({ r, kind: 'pt', x: p.x, y: p.y, drag });
      });
    }
    function label(t, sx, sy, color) {
      g2.font = '600 12.5px system-ui, sans-serif'; g2.textAlign = 'left';
      const w = g2.measureText(t).width, lx = sx + 10 + w > V.W ? sx - 10 - w : sx + 10, ly = sy - 10 < 14 ? sy + 20 : sy - 10;
      g2.strokeStyle = col('--panel'); g2.lineWidth = 4; g2.lineJoin = 'round'; g2.strokeText(t, lx, ly); g2.fillStyle = color || col('--text'); g2.fillText(t, lx, ly);
    }
    function geom(v, r, color, st, drag) {
      if (v instanceof Poly) {
        if (v.pts.length < 2) return;
        g2.beginPath(); v.pts.forEach((p, i) => (i ? g2.lineTo(X(p.x), Y(p.y)) : g2.moveTo(X(p.x), Y(p.y)))); g2.closePath();
        g2.globalAlpha = st.fill; g2.fillStyle = color; g2.fill(); g2.globalAlpha = 1;
        g2.strokeStyle = color; g2.lineWidth = st.width; g2.setLineDash(dash(st.line, st.width)); g2.stroke(); g2.setLineDash([]);
        return;
      }
      const ps = isL(v) ? v : [v];
      if (st.lines && ps.length > 1) stroke([ps.filter(p => p instanceof Pt && isFinite(p.x) && isFinite(p.y)).map(p => [p.x, p.y])], color, st);
      dots(ps, r, color, st, drag);
    }
    function region(o, r, color, st) {
      const g = busy ? 9 : 3, fl = field(o.F, g);
      if (o.kind === 'ineq') {
        const off = region.cv || (region.cv = document.createElement('canvas')); off.width = fl.nx; off.height = fl.ny;
        const c2 = off.getContext('2d'), img = c2.createImageData(fl.nx, fl.ny), d = img.data;
        const m = /^#(..)(..)(..)$/.exec(color) || [0, '88', '88', '88'], R = parseInt(m[1], 16), Gc = parseInt(m[2], 16), B = parseInt(m[3], 16), al = Math.round(255 * st.fill);
        for (let k = 0; k < fl.v.length; k++) if (fl.v[k] > 0) { d[4 * k] = R; d[4 * k + 1] = Gc; d[4 * k + 2] = B; d[4 * k + 3] = al; }
        c2.putImageData(img, 0, 0);
        g2.imageSmoothingEnabled = true; g2.drawImage(off, -g / 2, -g / 2, fl.nx * g, fl.ny * g);
      }
      const segs = contour(fl, o.F), line = o.kind === 'ineq' && o.strict && st.line === 'solid' ? 'dashed' : st.line;
      g2.strokeStyle = color; g2.lineWidth = st.width; g2.lineCap = 'round'; g2.setLineDash(dash(line, st.width)); g2.beginPath();
      for (let k = 0; k < segs.length; k += 4) { g2.moveTo(segs[k], segs[k + 1]); g2.lineTo(segs[k + 2], segs[k + 3]); }
      g2.stroke(); g2.setLineDash([]); g2.lineCap = 'butt';
      if (o.kind === 'implicit') { const fp = []; for (let k = 0; k < segs.length; k += 4) fp.push(segs[k], segs[k + 1], wx(segs[k]), wy(segs[k + 1])); hits.push({ r, kind: 'poly', pts: fp }); }
    }
    function drawRow(r) {
      const o = r.out, st = style(r), color = r.color;
      if (o.kind === 'table') {
        const c0 = r.cols[0]; if (!c0) return;
        r.cols.forEach((c, j) => { if (!j || c.hidden || c.err) return; const ps = []; for (let i = 0; i < Math.min(c0.vals.length, c.vals.length); i++) ps.push(new Pt(c0.vals[i], c.vals[i])); geom(ps, r, c.color, st, null); });
        return;
      }
      if (o.kind === 'fx' || o.kind === 'fy' || o.kind === 'fn') {
        const fs = o.fs || [x => num(o.f(x))], swap = o.kind === 'fy';
        fs.forEach(f => { const g = x => { try { return f(x); } catch (e) { return NaN; } }; stroke(sampleFx(g, swap), color, st); hits.push({ r, kind: swap ? 'fy' : 'fx', f: g }); });
      } else if (o.kind === 'polar' || o.kind === 'param') {
        const deg = S.opts.deg, a = constOf(r.dom && r.dom.min, 0), b = constOf(r.dom && r.dom.max, o.kind === 'param' ? 1 : deg ? 2160 : 12 * Math.PI);
        const f = o.kind === 'param' ? o.f : t => GL.R.P(GL.R.mul(o.f(t), GL.F.cos(t)), GL.R.mul(o.f(t), GL.F.sin(t)));
        const turns = o.kind === 'polar' ? Math.abs(b - a) / (deg ? 360 : 2 * Math.PI) : 4;
        hits.push({ r, kind: 'poly', pts: stroke(sampleParam(f, a, b, Math.round(clamp(turns * 420, 600, 6000))), color, st, true) });
      } else if (o.kind === 'implicit' || o.kind === 'ineq') region(o, r, color, st);
      else if (isPts(o.value)) geom(o.value, r, color, st, o.drag);
    }
    function findPois(r) {
      const o = r.out, key = r.id + '|' + version + '|' + V.cx + '|' + V.sx + '|' + V.W;
      if (r.poiKey === key) return r.pois;
      const out = [], fs = o.fs || (o.f ? [x => num(o.f(x))] : []);
      if (fs.length === 1 && (o.kind === 'fx' || o.kind === 'fn')) {
        const f = x => { try { return fs[0](x); } catch (e) { return NaN; } }, a = wx(0), b = wx(V.W), n = Math.min(1200, Math.round(V.W));
        const add = (x, t) => {
          const y = f(x); if (!isFinite(y) || out.length >= 80) return;
          const same = out.find(p => Math.abs(p.x - x) < 2 * V.sx && Math.abs(p.y - y) < 2 * V.sy);
          if (same) { if (!same.t.includes(t)) same.t += ', ' + t; } else out.push({ x: Math.abs(x) < 1e-9 ? 0 : x, y: Math.abs(y) < 1e-9 ? 0 : y, t });
        };
        M.roots(f, a, b, n).forEach(x => add(x, 'zero'));
        const d = x => (f(x + 1e-6 * Math.max(1, Math.abs(x))) - f(x - 1e-6 * Math.max(1, Math.abs(x)))) / (2e-6 * Math.max(1, Math.abs(x)));
        M.roots(d, a, b, n).forEach(x => { const hh = (b - a) / n, y = f(x), l = f(x - hh), rr = f(x + hh); if (isFinite(l) && isFinite(rr) && ((y >= l && y >= rr) || (y <= l && y <= rr)) && (y !== l || y !== rr)) add(x, y >= l && y >= rr ? 'maximum' : 'minimum'); });
        if (a <= 0 && b >= 0) add(0, 'y-intercept');
        S.rows.forEach(q => {
          if (q === r || q.hidden || !q.out || q.err) return;
          const qs = q.out.kind === 'fx' ? q.out.fs : q.out.kind === 'fn' && q.out.f ? [x => num(q.out.f(x))] : [];
          qs.forEach(gf => M.roots(x => { try { return f(x) - gf(x); } catch (e) { return NaN; } }, a, b, n).forEach(x => add(x, 'intersection')));
        });
      }
      r.poiKey = key; r.pois = out; return out;
    }
    function paint() {
      css = getComputedStyle(document.documentElement);
      g2.setTransform(V.dpr || 1, 0, 0, V.dpr || 1, 0, 0);
      g2.fillStyle = col('--panel'); g2.fillRect(0, 0, V.W, V.H);
      grid(); hits = []; pois = [];
      S.rows.forEach(r => { if (!r.hidden && plotted(r)) { try { drawRow(r); } catch (e) { /* a row that fails to draw is skipped */ } } });
      if (sel && !sel.hidden && plotted(sel) && !busy) {
        pois = findPois(sel);
        pois.forEach(p => { g2.beginPath(); g2.arc(X(p.x), Y(p.y), 4, 0, 7); g2.fillStyle = col('--panel'); g2.fill(); g2.lineWidth = 1.6; g2.strokeStyle = col('--muted'); g2.stroke(); });
      }
      pins.forEach(p => { g2.beginPath(); g2.arc(X(p.x), Y(p.y), 4.5, 0, 7); g2.fillStyle = p.color; g2.fill(); label('(' + fmt(p.x, 4) + ', ' + fmt(p.y, 4) + ')', X(p.x), Y(p.y)); });
      if (hover) { g2.beginPath(); g2.arc(X(hover.x), Y(hover.y), 5.5, 0, 7); g2.fillStyle = hover.color; g2.fill(); g2.lineWidth = 2; g2.strokeStyle = col('--panel'); g2.stroke(); }
    }

    // ---------- pointer: pan, zoom, trace, drag points ----------
    const ptrs = new Map(); let mode = null;
    const pos = e => { const b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    function probe(p) {
      let best = null;
      const take = (d, x, y, r, extra) => { if (d < 12 && (!best || d < best.d - (r === sel ? 3 : 0))) best = Object.assign({ d, x, y, color: r ? r.color : col('--muted'), r }, extra); };
      pois.forEach(q => take(Math.hypot(X(q.x) - p.x, Y(q.y) - p.y) - 4, q.x, q.y, sel, { note: q.t }));
      if (best) return best;
      hits.forEach(hq => {
        if (hq.kind === 'pt') take(Math.hypot(X(hq.x) - p.x, Y(hq.y) - p.y) - 3, hq.x, hq.y, hq.r, { drag: hq.drag });
        else if (hq.kind === 'fx') { const x = wx(p.x), y = hq.f(x); if (isFinite(y)) take(Math.abs(Y(y) - p.y), x, y, hq.r); }
        else if (hq.kind === 'fy') { const y = wy(p.y), x = hq.f(y); if (isFinite(x)) take(Math.abs(X(x) - p.x), x, y, hq.r); }
        else { const a = hq.pts; let bd = 144, bi = -1; for (let i = 0; i < a.length; i += 4) { const dx = a[i] - p.x, dy = a[i + 1] - p.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; bi = i; } } if (bi >= 0) take(Math.sqrt(bd), a[bi + 2], a[bi + 3], hq.r); }
      });
      return best;
    }
    function showTip(b) {
      hover = b; if (!b) { tip.hidden = true; return; }
      tip.textContent = (b.note ? b.note + '  ' : '') + '(' + fmt(b.x, 4) + ', ' + fmt(b.y, 4) + ')'; tip.hidden = false;
      const tx = X(b.x) + 14, ty = Y(b.y) - 34;
      tip.style.left = clamp(tx, 4, Math.max(4, V.W - tip.offsetWidth - 4)) + 'px'; tip.style.top = (ty < 4 ? Y(b.y) + 14 : ty) + 'px';
    }
    const setVal = (r, v) => { r.text = r.head.raw + ' = ' + String(+(+v).toFixed(8)); if (r.el && r.el.inp !== document.activeElement) r.el.inp.value = r.text; };
    function dragTo(hit, p) {
      const r = hit.r, o = r.out, d = o.drag, digs = clamp(Math.ceil(-Math.log10(Math.min(V.sx, V.sy))) , 0, 10);
      const x = +wx(p.x).toFixed(digs), y = +wy(p.y).toFixed(digs);
      const part = (s, v, old) => (s && s.lit ? String(v) : s ? s.name : old);
      if (d.a && d.a.row) setVal(d.a.row, x);
      if (d.b && d.b.row) setVal(d.b.row, y);
      if ((d.a && d.a.lit) || (d.b && d.b.lit)) {
        if (!(d.a && d.b)) return change();
        r.text = (r.head ? r.head.raw + ' = ' : '') + '(' + part(d.a, x) + ', ' + part(d.b, y) + ')'; if (r.el) r.el.inp.value = r.text;
      }
      change();
    }
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId); const p = pos(e); ptrs.set(e.pointerId, p);
      if (ptrs.size === 1) { const b = probe(p); mode = b && b.drag ? { t: 'drag', hit: b } : { t: 'pan', x: p.x, y: p.y, moved: false }; if (mode.t === 'drag') showTip(null); }
      else if (ptrs.size === 2) { const a = [...ptrs.values()]; mode = { t: 'pinch', d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) }; showTip(null); }
    });
    cv.addEventListener('pointermove', e => {
      const p = pos(e);
      if (!ptrs.has(e.pointerId)) { if (e.pointerType !== 'touch') { const b = probe(p); showTip(b); cv.style.cursor = b && b.drag ? 'move' : b ? 'crosshair' : 'grab'; draw(); } return; }
      const old = ptrs.get(e.pointerId); ptrs.set(e.pointerId, p);
      if (!mode) return;
      if (mode.t === 'drag') dragTo(mode.hit, p);
      else if (mode.t === 'pan') {
        if (!mode.moved && Math.hypot(p.x - mode.x, p.y - mode.y) < 4) return;
        mode.moved = true; showTip(null); V.cx -= (p.x - old.x) * V.sx; V.cy += (p.y - old.y) * V.sy; moving(); draw();
      } else if (mode.t === 'pinch' && ptrs.size === 2) {
        const a = [...ptrs.values()], d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), k = mode.d / Math.max(d, 1); mode.d = d;
        zoomAt((a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2, k, k);
      }
    });
    const up = e => {
      if (!ptrs.has(e.pointerId)) return; const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId);
      if (mode && mode.t === 'pan' && !mode.moved) {
        // a click or tap: pin the coordinates of the point under it, or remove a pin
        const b = probe(p), k = pins.findIndex(q => Math.hypot(X(q.x) - p.x, Y(q.y) - p.y) < 10);
        if (k >= 0) pins.splice(k, 1); else if (b) { pins.push({ x: b.x, y: b.y, color: b.color }); if (b.r && b.r !== sel) { sel = b.r; } }
        showTip(e.pointerType === 'touch' ? null : b); draw();
      }
      if (mode && mode.t === 'pan' && mode.moved) saveSoon();
      mode = ptrs.size ? mode : null; if (ptrs.size === 1 && mode && mode.t === 'pinch') { const q = [...ptrs.values()][0]; mode = { t: 'pan', x: q.x, y: q.y, moved: true }; }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', () => { if (!ptrs.size) { showTip(null); draw(); } });
    cv.addEventListener('wheel', e => { e.preventDefault(); const p = pos(e), k = Math.exp(clamp(e.deltaY, -300, 300) * 0.0016); zoomAt(p.x, p.y, e.altKey ? 1 : k, e.shiftKey ? 1 : k); showTip(null); }, { passive: false });
    cv.addEventListener('keydown', e => {
      const s = 40; if (e.key === 'ArrowLeft') V.cx -= s * V.sx; else if (e.key === 'ArrowRight') V.cx += s * V.sx; else if (e.key === 'ArrowUp') V.cy += s * V.sy; else if (e.key === 'ArrowDown') V.cy -= s * V.sy;
      else if (e.key === '+' || e.key === '=') return zoomAt(V.W / 2, V.H / 2, 0.7, 0.7); else if (e.key === '-') return zoomAt(V.W / 2, V.H / 2, 1 / 0.7, 1 / 0.7); else return;
      e.preventDefault(); draw(); saveSoon();
    });

    // ---------- change handling, undo, saving ----------
    function change(structural) {
      analyze(); if (structural) renderList(); else S.rows.forEach(refresh);
      draw(); saveSoon();
    }
    function saveSoon() {
      clearTimeout(saveT);
      saveT = setTimeout(() => {
        M.store.set('gc', JSON.parse(snap(true)));
        const s = snap(false); if (undo[undo.length - 1] !== s) { undo.push(s); if (undo.length > 120) undo.shift(); redo.length = 0; }
      }, 500);
    }
    const restore = s => { const v = { cx: V.cx, cy: V.cy, sx: V.sx, sy: V.sy }, st = JSON.parse(s); st.view = v; setState(st); change(true); };
    const doUndo = () => { const cur = snap(false); if (undo.length && undo[undo.length - 1] === cur) undo.pop(); if (!undo.length) { undo.push(cur); return say('Nothing to undo'); } redo.push(cur); restore(undo[undo.length - 1]); };
    const doRedo = () => { if (!redo.length) return say('Nothing to redo'); const s = redo.pop(); undo.push(s); restore(s); };
    const loadState = st => { undo.push(snap(false)); setState(st); if (!V.sx) home(); change(true); };

    // ---------- expression list ----------
    const addRow = (spec, after, focus) => {
      const r = mkRow(spec); if (r.type === 'table') r.cols.forEach(c => { c.color = c.color || COLORS[colorN++ % COLORS.length]; }); else r.color = r.color || COLORS[colorN++ % COLORS.length];
      const i = after ? S.rows.indexOf(after) + 1 : S.rows.length; S.rows.splice(i, 0, r); change(true);
      if (focus !== false) focusRow(r);
      return r;
    };
    const focusRow = r => { const el = r && r.el && (r.el.inp || r.el.root.querySelector('input,textarea')); if (el) { el.focus(); if (el.setSelectionRange) { const n = el.value.length; el.setSelectionRange(n, n); } } };
    const delRow = r => { const i = S.rows.indexOf(r); S.rows.splice(i, 1); if (!S.rows.length) S.rows.push(mkRow('')); if (!S.rows[0].color) S.rows[0].color = COLORS[colorN++ % COLORS.length]; change(true); focusRow(S.rows[Math.max(0, i - 1)]); };
    const showVal = v => {
      if (typeof v === 'boolean') return String(v);
      if (typeof v === 'number') return v === v ? fmt(v, 6) : 'undefined';
      if (isL(v) && v.every(u => typeof u === 'number' || typeof u === 'boolean')) return '[' + v.slice(0, 8).map(u => fmt(num(u), 4)).join(', ') + (v.length > 8 ? ', … ' + v.length + ' items' : '') + ']';
      if (v instanceof Pt) return '';
      return '';
    };
    const sld = r => {
      const s = r.slider || {}, v = r.out.value; let min = constOf(s.min, -10), max = constOf(s.max, 10); const step = Math.abs(constOf(s.step, 0));
      if (max <= min) max = min + 1; if (v < min) min = v; if (v > max) max = v;
      return { min, max, step };
    };
    function stylePop(r, anchor) {
      const st = style(r), set = (k, v) => { r.style = Object.assign({}, r.style, { [k]: v }); refresh(r); draw(); saveSoon(); };
      const sw = h('div', { class: 'gcsw' }, COLORS.map(c => h('button', { type: 'button', style: 'background:' + c, class: c === r.color ? 'on' : '', title: 'Colour', onclick: () => { r.color = c; refresh(r); draw(); saveSoon(); closePop(); } })),
        h('input', { type: 'color', value: /^#/.test(r.color) ? r.color : '#000000', title: 'Any colour', oninput: e => { r.color = e.target.value; refresh(r); draw(); saveSoon(); } }));
      const sel2 = h('select', { onchange: e => set('line', e.target.value) }, ['solid', 'dashed', 'dotted'].map(v => h('option', { value: v, selected: st.line === v }, v)));
      const rng = (k, min, max, step) => h('input', { type: 'range', min, max, step, value: st[k], oninput: e => set(k, +e.target.value) });
      const chk = (k, t) => h('label', { class: 'gcchk' }, h('input', { type: 'checkbox', checked: st[k], onchange: e => set(k, e.target.checked) }), t);
      openPop(anchor, [h('div', { class: 'gcpoph' }, 'Style'), sw,
        h('label', { class: 'gcf' }, 'Line', sel2), h('label', { class: 'gcf' }, 'Thickness', rng('width', 1, 8, 0.5)), h('label', { class: 'gcf' }, 'Shading', rng('fill', 0, 0.8, 0.05)),
        chk('label', 'Label points with coordinates'), chk('lines', 'Connect points with lines'),
        h('div', { class: 'gcrow2' }, menuItem('Duplicate', () => addRow(clean(r), r)), menuItem('Delete', () => delRow(r), 'danger'))]);
    }
    function exprEl(r) {
      const dot = h('button', { class: 'gdot', type: 'button', title: 'Show or hide this graph', onclick: () => { r.hidden = !r.hidden; refresh(r); draw(); saveSoon(); } });
      const inp = h('input', { class: 'ginp', type: 'text', value: r.text, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', 'aria-label': 'Expression', placeholder: 'Type here, for example  y = x^2' });
      const math = h('div', { class: 'gmath' }), val = h('div', { class: 'gval' }), msg = h('div', { class: 'gmsg' }), extra = h('div', { class: 'gextra' });
      const more = ib('⋯', 'Colour, style, duplicate', e => stylePop(r, e.currentTarget), 'mini'), del = ib('×', 'Delete this row', () => delRow(r), 'mini');
      const rootEl = h('div', { class: 'grow' }, h('div', { class: 'gleft' }, dot), h('div', { class: 'gbody' }, h('div', { class: 'gline' }, inp, math), val, msg, extra), h('div', { class: 'gtools' }, del, more));
      inp.addEventListener('input', () => { r.text = inp.value; change(); });
      inp.addEventListener('focus', () => { rootEl.classList.add('focus'); lastInp = inp; if (sel !== r) { sel = r; draw(); } });
      inp.addEventListener('blur', () => rootEl.classList.remove('focus'));
      inp.addEventListener('keydown', e => {
        const i = S.rows.indexOf(r);
        if (e.key === 'Enter') { e.preventDefault(); addRow('', r); }
        else if (e.key === 'Backspace' && !inp.value && S.rows.length > 1) { e.preventDefault(); delRow(r); }
        else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); focusRow(S.rows[i - 1]); }
        else if (e.key === 'ArrowDown' && i < S.rows.length - 1) { e.preventDefault(); focusRow(S.rows[i + 1]); }
        else if (e.key === 'z' && (e.ctrlKey || e.metaKey) && !inp.value) { e.preventDefault(); doUndo(); }
      });
      r.el = { root: rootEl, dot, inp, math, val, msg, extra, sig: null, tex: null };
      return rootEl;
    }
    function refresh(r) {
      const el = r.el; if (!el) return;
      if (r.type === 'table') return refreshTable(r);
      if (r.type !== 'expr') return;
      const o = r.out, pl = plotted(r);
      el.dot.style.setProperty('--c', r.color); el.dot.className = 'gdot ' + (pl ? (r.hidden ? 'off' : 'on') : 'none'); el.dot.disabled = !pl;
      el.root.classList.toggle('pretty', !!r.tex); el.root.classList.toggle('bad', !!r.err);
      if (r.tex !== el.tex) { el.math.innerHTML = r.tex ? M.texHTML(r.tex) : ''; el.tex = r.tex; }
      const v = o && !r.err && (o.kind === 'value' || (o.kind === 'var' && !o.slider)) ? showVal(o.value) : '';
      el.val.textContent = v ? '= ' + v : ''; el.val.hidden = !v;
      el.msg.innerHTML = ''; el.msg.hidden = !r.err;
      if (r.err) {
        el.msg.append(r.err);
        if (r.undef && r.undef.length) {
          const mk = names => () => { let at = r; names.forEach(n => { at = addRow(n.replace(/_(.+)/, '_{$1}').replace(/_\{(\w)\}$/, '_$1') + ' = 1', at, false); }); };
          el.msg.append(h('span', null, ' Add a slider: ', r.undef.map(n => h('button', { type: 'button', class: 'gcchip', onclick: mk([n]) }, GL.pretty(n))), r.undef.length > 1 ? h('button', { type: 'button', class: 'gcchip', onclick: mk(r.undef) }, 'all') : null));
        }
      }
      const sig = !o || r.err ? '' : o.kind === 'var' && o.slider ? 'slider' : o.kind === 'polar' || o.kind === 'param' ? 'dom' + o.kind : o.kind === 'reg' ? 'reg' : '';
      if (sig !== el.sig) { el.extra.innerHTML = ''; el.sig = sig; el.ui = null; }
      if (sig === 'slider') {
        const s = sld(r);
        if (!el.ui) {
          const rg = h('input', { type: 'range', 'aria-label': 'Slider' }), small = (k, ph) => h('input', { type: 'text', class: 'gsm', value: (r.slider && r.slider[k]) || '', placeholder: ph, 'aria-label': k, oninput: e => { r.slider = Object.assign({}, r.slider, { [k]: e.target.value }); refresh(r); saveSoon(); } });
          const play = ib('▶', 'Animate this slider', () => { r.play = !r.play; refresh(r); if (r.play && !ticking) { ticking = true; lastTick = 0; requestAnimationFrame(tick); } }, 'mini');
          rg.addEventListener('input', () => { setVal(r, +rg.value); change(); });
          el.ui = { rg, play, lo: small('min', '-10'), hi: small('max', '10'), stp: small('step', 'step') };
          el.extra.append(h('div', { class: 'gslider' }, play, el.ui.lo, rg, el.ui.hi, el.ui.stp));
        }
        const u = el.ui; u.rg.min = s.min; u.rg.max = s.max; u.rg.step = s.step || (s.max - s.min) / 400;
        if (document.activeElement !== u.rg) u.rg.value = o.value;
        u.play.textContent = r.play ? '❚❚' : '▶';
      } else if (sig.startsWith('dom')) {
        if (!el.ui) {
          const nm = o.kind === 'param' ? 't' : 'θ', f = (k, ph) => h('input', { type: 'text', class: 'gsm', value: (r.dom && r.dom[k]) || '', placeholder: ph, 'aria-label': nm + ' ' + k, oninput: e => { r.dom = Object.assign({}, r.dom, { [k]: e.target.value }); draw(); saveSoon(); } });
          el.ui = 1; el.extra.append(h('div', { class: 'gdom' }, f('min', '0'), ' ≤ ' + nm + ' ≤ ', f('max', o.kind === 'param' ? '1' : S.opts.deg ? '2160' : '12pi')));
        }
      } else if (sig === 'reg') {
        el.extra.innerHTML = '';
        const lists = [...GL.free(r.ast.terms[1]).vars].filter(n => ctxNow.vars[n] === 'x');
        el.extra.append(h('div', { class: 'greg' },
          o.params.map(p => h('span', null, h('b', null, GL.pretty(p[0])), ' = ' + fmt(p[1], 5))),
          o.r2 != null ? h('span', null, h('b', null, 'R²'), ' = ' + fmt(o.r2, 4)) : null, h('span', null, h('b', null, 'RMSE'), ' = ' + fmt(o.rmse, 4)),
          lists.length === 1 ? h('button', { type: 'button', class: 'gcchip', onclick: () => {
            const nm = lists[0], i = nm.indexOf('_'), b = nm.slice(0, i < 0 ? nm.length : i), s = i < 0 ? '' : nm.slice(i + 1);
            const re = new RegExp(b + (s ? '(?:_\\{?' + s + '\\}?|' + s + ')' : '') + '(?![0-9A-Za-z_])', 'g');
            addRow('y = ' + r.src.slice(r.src.indexOf('~') + 1).trim().replace(re, 'x'), r, false);
          } }, 'Plot this fit') : null));
      }
    }
    // tables
    function tableEl(r) {
      const tbl = h('table', { class: 'gtable' });
      const cell = (c, i) => {
        const inp = h('input', { type: 'text', value: c.cells[i] || '', spellcheck: 'false', autocomplete: 'off', 'aria-label': 'Table value' });
        inp.addEventListener('input', () => { c.cells[i] = inp.value; if (i >= tbl.tBodies[0].rows.length - 1 && inp.value.trim()) grow(); change(); });
        inp.addEventListener('keydown', e => {
          const ci = r.cols.indexOf(c), go = (cc, ii) => { const t = tbl.querySelector('[data-c="' + cc + '"][data-i="' + ii + '"]'); if (t) { e.preventDefault(); t.focus(); t.select(); } };
          if (e.key === 'Enter' || e.key === 'ArrowDown') go(ci, i + 1); else if (e.key === 'ArrowUp') go(ci, i - 1);
        });
        inp.addEventListener('paste', e => {
          const t = (e.clipboardData || window.clipboardData).getData('text'); if (!/[\t\n]/.test(t.trim())) return;
          e.preventDefault(); const ci = r.cols.indexOf(c);
          t.replace(/\r/g, '').split('\n').filter(l => l.trim()).forEach((line, a) => line.split(/\t|,(?=\S)/).forEach((v, b) => {
            while (!r.cols[ci + b]) r.cols.push({ head: nextName(), cells: [], color: COLORS[colorN++ % COLORS.length] });
            r.cols[ci + b].cells[i + a] = v.trim();
          }));
          change(true);
        });
        inp.dataset.c = r.cols.indexOf(c); inp.dataset.i = i;
        return inp;
      };
      const rowsN = () => Math.max(2, r.cols.reduce((m, c) => Math.max(m, c.cells.reduce((mm, v, i) => (String(v || '').trim() ? i + 1 : mm), 0)), 0) + 1);
      const nextName = () => { const used = new Set(); S.rows.forEach(q => q.type === 'table' && q.cols.forEach(c => used.add(GL.norm(c.head || '').trim()))); for (const b of ['y', 'z', 'w', 'u', 'v']) for (let k = 1; k < 30; k++) if (!used.has(b + '_' + k)) return b + '_' + k; return 'q_1'; };
      const grow = () => { const i = tbl.tBodies[0].rows.length; tbl.tBodies[0].append(h('tr', null, r.cols.map(c => h('td', null, cell(c, i))), h('td'))); };
      const head = h('tr', null, r.cols.map((c, j) => {
        const d = h('button', { type: 'button', class: 'gdot ' + (j ? (c.hidden ? 'off' : 'on') : 'none'), style: '--c:' + c.color, title: j ? 'Show or hide these points' : 'The first column is the horizontal value', disabled: !j, onclick: () => { c.hidden = !c.hidden; d.className = 'gdot ' + (c.hidden ? 'off' : 'on'); draw(); saveSoon(); } });
        const hi = h('input', { type: 'text', value: c.head, spellcheck: 'false', autocomplete: 'off', 'aria-label': 'Column name or formula', placeholder: 'name' });
        hi.addEventListener('input', () => { c.head = hi.value; change(); });
        c.hel = hi;
        return h('th', null, h('div', { class: 'gth' }, d, hi, r.cols.length > 1 ? ib('×', 'Delete this column', () => { r.cols.splice(j, 1); change(true); }, 'mini') : null));
      }), h('th', null, ib('+', 'Add a column', () => { r.cols.push({ head: nextName(), cells: [], color: COLORS[colorN++ % COLORS.length] }); change(true); }, 'mini')));
      tbl.append(h('thead', null, head), h('tbody'));
      for (let i = 0, n = rowsN(); i < n; i++) grow();
      const msg = h('div', { class: 'gmsg' });
      const rootEl = h('div', { class: 'grow gtab' }, h('div', { class: 'gleft' }, h('span', { class: 'gicon', title: 'Table' }, '▦')), h('div', { class: 'gbody' }, h('div', { class: 'gtwrap' }, tbl), msg,
        h('div', { class: 'hint' }, 'Paste from a spreadsheet, or make a column from a formula such as 2x_1.')), h('div', { class: 'gtools' }, ib('×', 'Delete this table', () => delRow(r), 'mini')));
      r.el = { root: rootEl, tbl, msg };
      return rootEl;
    }
    function refreshTable(r) {
      const errs = [];
      r.cols.forEach((c, j) => {
        if (c.err) errs.push((c.head || 'Column ' + (j + 1)) + ': ' + c.err);
        r.el.tbl.querySelectorAll('tbody [data-c="' + j + '"]').forEach(inp => {
          const i = +inp.dataset.i; inp.readOnly = !!c.calc; inp.classList.toggle('calc', !!c.calc);
          if (c.calc) inp.value = i < c.vals.length && c.vals[i] === c.vals[i] ? fmt(c.vals[i], 5) : ''; else if (document.activeElement !== inp && inp.value !== (c.cells[i] || '')) inp.value = c.cells[i] || '';
          inp.classList.toggle('badcell', !c.calc && c.fns && c.fns[i] instanceof Error);
        });
      });
      r.el.msg.textContent = errs.join('  '); r.el.msg.hidden = !errs.length;
    }
    function noteEl(r) {
      const ta = h('textarea', { class: 'gnote', rows: '1', placeholder: 'Write a note', 'aria-label': 'Note' }); ta.value = r.text;
      const fit = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px'; };
      ta.addEventListener('input', () => { r.text = ta.value; fit(); saveSoon(); }); setTimeout(fit);
      const rootEl = h('div', { class: 'grow gnoterow' }, h('div', { class: 'gleft' }, h('span', { class: 'gicon', title: 'Note' }, '“')), h('div', { class: 'gbody' }, ta), h('div', { class: 'gtools' }, ib('×', 'Delete this note', () => delRow(r), 'mini')));
      r.el = { root: rootEl, inp: ta };
      return rootEl;
    }
    function renderList() {
      const act = document.activeElement, was = S.rows.find(r => r.el && r.el.root.contains(act));
      list.innerHTML = '';
      S.rows.forEach(r => { list.append(r.type === 'table' ? tableEl(r) : r.type === 'note' ? noteEl(r) : exprEl(r)); refresh(r); });
      list.append(h('div', { class: 'gcadd' }, h('button', { type: 'button', class: 'gcitem', onclick: () => addRow('') }, '+ Expression'),
        h('button', { type: 'button', class: 'gcitem', onclick: () => { const used = new Set(); S.rows.forEach(q => q.type === 'table' && q.cols.forEach(c => used.add(c.head))); let k = 1; while (used.has('x_' + k) || used.has('y_' + k)) k++; addRow({ type: 'table', cols: [{ head: 'x_' + k, cells: [] }, { head: 'y_' + k, cells: [] }] }); } }, '+ Table'),
        h('button', { type: 'button', class: 'gcitem', onclick: () => addRow({ type: 'note', text: '' }) }, '+ Note')));
      if (was && was.el && S.rows.includes(was)) focusRow(was);
    }
    function tick(ts) {
      const rs = S.rows.filter(r => r.play && r.out && r.out.kind === 'var' && r.out.slider && !r.err);
      if (!root.isConnected || !rs.length) { ticking = false; S.rows.forEach(r => { if (r.play && !rs.includes(r)) r.play = false; }); return; }
      const dt = lastTick ? Math.min(0.1, (ts - lastTick) / 1000) : 0; lastTick = ts;
      rs.forEach(r => {
        const s = sld(r); r.raw = (r.raw == null || Math.abs(r.raw - r.out.value) > (s.step || 0) + 1e-9 ? r.out.value : r.raw) + (r.dir || 1) * (s.max - s.min) * dt / 6;
        if (r.raw >= s.max) { r.raw = s.max; r.dir = -1; } else if (r.raw <= s.min) { r.raw = s.min; r.dir = 1; }
        setVal(r, s.step ? Math.round(r.raw / s.step) * s.step : r.raw);
      });
      analyze(); S.rows.forEach(refresh); draw();
      requestAnimationFrame(tick);
    }

    // ---------- toolbar, menus, keypad ----------
    function settings(anchor) {
      const f = (label, get, set) => { const i = h('input', { type: 'text', class: 'gsm', value: fmt(get(), 6) }); i.addEventListener('change', () => { const v = constOf(i.value, NaN); if (isFinite(v)) { set(v); draw(); saveSoon(); } }); return h('label', { class: 'gcf' }, label, i); };
      const span = () => [wx(0), wx(V.W), wy(V.H), wy(0)];
      const setX = (a, b) => { if (b > a) { V.sx = (b - a) / V.W; V.cx = (a + b) / 2; } }, setY = (a, b) => { if (b > a) { V.sy = (b - a) / V.H; V.cy = (a + b) / 2; } };
      const o = S.opts, opt = (k, v) => { o[k] = v; change(); };
      openPop(anchor, [h('div', { class: 'gcpoph' }, 'Graph settings'),
        h('div', { class: 'gcgrid2' }, f('x from', () => span()[0], v => setX(v, span()[1])), f('x to', () => span()[1], v => setX(span()[0], v)), f('y from', () => span()[2], v => setY(v, span()[3])), f('y to', () => span()[3], v => setY(span()[2], v))),
        h('div', { class: 'gcrow2' }, menuItem('Make squares square', () => { V.sy = V.sx; draw(); saveSoon(); }), menuItem('Starting view', () => { home(); draw(); saveSoon(); })),
        h('label', { class: 'gcf' }, 'Grid', h('select', { onchange: e => opt('grid', e.target.value) }, [['cart', 'Square grid'], ['polar', 'Polar grid'], ['none', 'No grid']].map(a => h('option', { value: a[0], selected: o.grid === a[0] }, a[1])))),
        h('label', { class: 'gcf' }, 'Angles', h('select', { onchange: e => opt('deg', e.target.value === 'deg') }, [['rad', 'Radians'], ['deg', 'Degrees']].map(a => h('option', { value: a[0], selected: (o.deg ? 'deg' : 'rad') === a[0] }, a[1])))),
        h('label', { class: 'gcchk' }, h('input', { type: 'checkbox', checked: o.numbers, onchange: e => opt('numbers', e.target.checked) }), 'Numbers on the axes'),
        h('label', { class: 'gcf' }, 'x-axis label', h('input', { type: 'text', value: o.xlabel, oninput: e => { o.xlabel = e.target.value; draw(); saveSoon(); } })),
        h('label', { class: 'gcf' }, 'y-axis label', h('input', { type: 'text', value: o.ylabel, oninput: e => { o.ylabel = e.target.value; draw(); saveSoon(); } })),
        h('p', { class: 'hint' }, 'Scroll to zoom. Hold Shift to zoom only sideways, Alt to zoom only up and down.')]);
    }
    function saveMenu(anchor) {
      const saved = M.store.get('gcsaved', {}), names = Object.keys(saved).sort();
      openPop(anchor, [h('div', { class: 'gcpoph' }, 'Save and open'),
        menuItem('Save this graph as…', () => { const n = (window.prompt('Name for this graph', '') || '').trim(); if (!n) return; const all = M.store.get('gcsaved', {}); all[n] = JSON.parse(snap(true)); M.store.set('gcsaved', all); say('Saved "' + n + '" in this browser'); }),
        names.length ? h('div', { class: 'gcsub' }, 'Saved in this browser') : null,
        names.map(n => h('div', { class: 'gcsaved' }, menuItem(n, () => loadState(saved[n])), ib('×', 'Delete ' + n, () => { const all = M.store.get('gcsaved', {}); delete all[n]; M.store.set('gcsaved', all); closePop(); say('Deleted "' + n + '"'); }, 'mini'))),
        h('div', { class: 'gcsub' }, 'Other'),
        menuItem('Copy a link to this graph', () => { const url = location.href.split('#')[0] + '#/graph/' + enc(snap(true)); const ok = () => say('Link copied'); if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, () => window.prompt('Copy this link', url)); else window.prompt('Copy this link', url); }),
        menuItem('Download a picture (PNG)', () => { hover = null; paint(); cv.toBlob(b => { const a = h('a', { href: URL.createObjectURL(b), download: 'graph.png' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }); }),
        menuItem('Start a blank graph', () => loadState({ rows: [''] }))]);
    }
    const examples = anchor => openPop(anchor, [h('div', { class: 'gcpoph' }, 'Examples'), EXAMPLES.map(e => menuItem(e[0], () => loadState(fromExample(e[1]))))]);
    const help = anchor => openPop(anchor, [h('div', { class: 'gcpoph' }, 'What you can type'),
      h('table', { class: 'gchelp' }, HELP.map(r => h('tr', null, h('th', null, r[0]), h('td', null, h('code', null, r[1]))))),
      h('p', { class: 'hint' }, 'Multiplication needs no sign: 2x, a sin(x), (x + 1)(x - 2). Click a row, then click a grey dot on its curve for zeros, peaks and crossings. Click any curve to pin a point; click the pin to remove it. Drag the graph to move it.')], true);
    function insert(before, after) {
      const inp = lastInp && lastInp.isConnected ? lastInp : (S.rows.find(r => r.type === 'expr') || addRow('')).el.inp;
      const a = inp.selectionStart == null ? inp.value.length : inp.selectionStart, b = inp.selectionEnd == null ? a : inp.selectionEnd, mid = inp.value.slice(a, b);
      inp.value = inp.value.slice(0, a) + before + mid + (after || '') + inp.value.slice(b);
      inp.focus(); const c = a + before.length + (mid && after ? mid.length + after.length : mid.length); inp.setSelectionRange(c, c);
      inp.dispatchEvent(new Event('input'));
    }
    const kp = h('div', { class: 'gckp' }, KEYS.map(k => h('button', { type: 'button', title: 'Insert ' + k[1].trim() + (k[2] || ''), onpointerdown: e => e.preventDefault(), onclick: () => insert(k[1], k[2]) }, k[0])));
    const kpOn = () => M.store.get('gckeys', innerWidth > 700);
    const kpBtn = ib('Keys', 'Show or hide the math keypad', () => { M.store.set('gckeys', !kpOn()); kp.hidden = !kpOn(); kpBtn.classList.toggle('on', kpOn()); });
    kp.hidden = !kpOn(); kpBtn.classList.toggle('on', kpOn()); keys.append(kp);
    bar.append(ib('↶', 'Undo', doUndo), ib('↷', 'Redo', doRedo), ib('Examples', 'Load an example graph', e => examples(e.currentTarget)), ib('Save', 'Save, open, share, download', e => saveMenu(e.currentTarget)), kpBtn, ib('Help', 'What you can type', e => help(e.currentTarget)));

    // ---------- start ----------
    analyze(); renderList();
    new ResizeObserver(() => { if (root.isConnected) resize(); }).observe(view);
    setTimeout(() => { resize(); undo.push(snap(false)); });
    root._gc = { S, V, analyze, change, paint, addRow, loadState, probe: p => probe(p), hits: () => hits, findPois, X, Y };
    return root;
  }

  M.graph = { page, examples: EXAMPLES };
})();
