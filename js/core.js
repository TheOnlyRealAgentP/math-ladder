/* Math Ladder core helpers. MIT License. */
(function () {
  'use strict';
  const M = window.MATH = { courses: [], calcs: [], widgets: {}, gens: {}, genList: [] };

  // ---------- DOM ----------
  M.h = function (tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    const add = c => {
      if (c == null || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else e.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
    };
    kids.forEach(add);
    return e;
  };
  const h = M.h;

  M.typeset = function (node) {
    if (!window.renderMathInElement) return node;
    renderMathInElement(node, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
    return node;
  };
  M.texHTML = (s, display) => {
    try { return katex.renderToString(String(s), { throwOnError: false, displayMode: !!display }); }
    catch (e) { return M.esc(s); }
  };
  M.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- numbers ----------
  M.fmt = function (x, d) {
    if (d == null) d = 6;
    if (typeof x !== 'number') return String(x);
    if (isNaN(x)) return 'undefined';
    if (!isFinite(x)) return x > 0 ? '∞' : '-∞';
    const a = Math.abs(x);
    if (a < 1e-12) return '0';
    if (a >= 1e12 || a < 1e-6) return x.toExponential(Math.min(d, 6)).replace(/\.?0+e/, 'e');
    return String(+(+x.toPrecision(12)).toFixed(d));
  };
  M.gcd = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
  M.lcm = (a, b) => (a && b) ? Math.abs(a * b) / M.gcd(a, b) : 0;
  // Best rational approximation (continued fractions); null when x is not close to a simple fraction.
  M.frac = function (x, maxDen) {
    maxDen = maxDen || 1000;
    if (!isFinite(x)) return null;
    const sign = x < 0 ? -1 : 1; let v = Math.abs(x);
    let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = v;
    for (let i = 0; i < 30; i++) {
      const a = Math.floor(b);
      [h1, h0] = [a * h1 + h0, h1];
      [k1, k0] = [a * k1 + k0, k1];
      if (k1 > maxDen) return null;
      if (Math.abs(v - h1 / k1) < 1e-10 * Math.max(1, v)) return { n: sign * h1, d: k1 };
      const r = b - a; if (r < 1e-13) break; b = 1 / r;
    }
    return null;
  };
  // TeX for a number: integer, simple fraction, or decimal.
  M.ntex = function (x, d) {
    if (typeof x !== 'number' || !isFinite(x)) return M.fmt(x);
    if (Math.abs(x - Math.round(x)) < 1e-10) return String(Math.round(x));
    const f = M.frac(x, 500);
    if (f) return (f.n < 0 ? '-' : '') + '\\frac{' + Math.abs(f.n) + '}{' + f.d + '}';
    return M.fmt(x, d == null ? 4 : d);
  };
  M.fracTex = function (n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = M.gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  };

  // ---------- expressions ----------
  M.prep = s => String(s)
    .replace(/×|·/g, '*').replace(/÷/g, '/').replace(/−|–/g, '-').replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt').replace(/\*\*/g, '^').replace(/\bln\s*\(/g, 'log(')
    .replace(/\barc(sin|cos|tan)\b/g, 'a$1');
  const toNum = r => {
    if (typeof r === 'number') return r;
    if (r == null) return NaN;
    if (r.isComplex) return Math.abs(r.im) < 1e-12 ? r.re : NaN;
    if (r.isFraction || r.isBigNumber) return Number(r.valueOf());
    if (typeof r === 'boolean') return +r;
    return NaN;
  };
  // Compile "x^2 + y" into a fast numeric function of the named variables.
  M.fn = function (expr, vars) {
    vars = vars || ['x'];
    const c = math.compile(M.prep(expr));
    const scope = {};
    return function () {
      for (let i = 0; i < vars.length; i++) scope[vars[i]] = arguments[i];
      try { return toNum(c.evaluate(scope)); } catch (e) { return NaN; }
    };
  };
  M.num = function (s) {
    if (typeof s === 'number') return s;
    if (String(s).trim() === '') throw new Error('Enter a value');
    const r = toNum(math.evaluate(M.prep(s)));
    if (isNaN(r)) throw new Error('"' + s + '" is not a number');
    return r;
  };
  M.toTex = function (expr) {
    try { return math.parse(M.prep(expr)).toTex({ parenthesis: 'auto', implicit: 'hide' }); }
    catch (e) { return '\\text{' + String(expr).replace(/[\\{}$#%&_^~]/g, ' ') + '}'; }
  };
  // Symbolic derivative via math.js; returns a math.js node.
  M.diff = (expr, v) => math.simplify(math.derivative(M.prep(expr), v || 'x'));
  // nerdamer wrapper returning {tex, text}
  M.cas = function (cmd) {
    const r = nerdamer(cmd);
    return { tex: r.toTeX(), text: r.text('fractions'), obj: r };
  };

  // ---------- numerics ----------
  M.simpson = function (f, a, b, n) {
    n = n || 2000; if (n % 2) n++;
    const hh = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * hh) * (i % 2 ? 4 : 2);
    return s * hh / 3;
  };
  // RK4 for y' = f(x, y); returns array of [x, y]
  M.rk4 = function (f, x0, y0, x1, n) {
    n = n || 400; const hh = (x1 - x0) / n; const pts = [[x0, y0]]; let x = x0, y = y0;
    for (let i = 0; i < n; i++) {
      const k1 = f(x, y), k2 = f(x + hh / 2, y + hh * k1 / 2), k3 = f(x + hh / 2, y + hh * k2 / 2), k4 = f(x + hh, y + hh * k3);
      y += hh * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x += hh;
      if (!isFinite(y) || Math.abs(y) > 1e6) break;
      pts.push([x, y]);
    }
    return pts;
  };
  // RK4 for systems: f(t, Y) -> dY (arrays)
  M.rk4sys = function (f, t0, Y0, t1, n) {
    n = n || 600; const hh = (t1 - t0) / n; const out = [[t0, Y0.slice()]]; let t = t0, Y = Y0.slice();
    const ax = (A, B, s) => A.map((a, i) => a + s * B[i]);
    for (let i = 0; i < n; i++) {
      const k1 = f(t, Y), k2 = f(t + hh / 2, ax(Y, k1, hh / 2)), k3 = f(t + hh / 2, ax(Y, k2, hh / 2)), k4 = f(t + hh, ax(Y, k3, hh));
      Y = Y.map((y, j) => y + hh * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]) / 6); t += hh;
      if (Y.some(y => !isFinite(y) || Math.abs(y) > 1e6)) break;
      out.push([t, Y.slice()]);
    }
    return out;
  };
  // Find real roots of f on [a,b] by sign-change scan + bisection.
  M.roots = function (f, a, b, n) {
    n = n || 2000; const res = []; let x0 = a, y0 = f(a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + (b - a) * i / n, y1 = f(x1);
      if (isFinite(y0) && isFinite(y1)) {
        if (y0 === 0) res.push(x0);
        else if (y0 * y1 < 0) {
          let lo = x0, hi = x1, flo = y0;
          for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2, fm = f(mid); if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; } }
          const r = (lo + hi) / 2;
          if (Math.abs(f(r)) < 1e-6 * Math.max(1, Math.abs(y0), Math.abs(y1))) res.push(r);
        }
      }
      x0 = x1; y0 = y1;
    }
    if (y0 === 0) res.push(x0);
    return res.filter((r, i) => i === 0 || Math.abs(r - res[i - 1]) > 1e-9);
  };

  // ---------- checked symbolic results ----------
  // True when two expressions agree numerically at random points (optionally up to an additive constant).
  M.same = function (a, b, vars, range, upToConst) {
    vars = vars || ['x']; range = range || [0.35, 2.65];
    let fa, fb; try { fa = M.fn(a, vars); fb = M.fn(b, vars); } catch (e) { return false; }
    let good = 0, d0 = null;
    for (let i = 0; i < 14; i++) {
      const pt = vars.map(() => range[0] + Math.random() * (range[1] - range[0]));
      const u = fa.apply(null, pt), w = fb.apply(null, pt);
      if (!isFinite(u) && !isFinite(w)) continue;
      if (!isFinite(u) || !isFinite(w)) return false;
      let diff = u - w; if (upToConst) { if (d0 == null) d0 = diff; diff -= d0; }
      if (Math.abs(diff) > 1e-6 * Math.max(1, Math.abs(u), Math.abs(w))) return false;
      good++;
    }
    return good >= 4;
  };
  // Tidy nerdamer TeX: 2 \cdot x -> 2x
  M.ctex = t => String(t).replace(/(\d)\s*\\cdot\s*(?!\d)/g, '$1').replace(/\s*\\cdot\s*(?!\d)/g, '\\,');
  // Run a nerdamer command and keep the result only if it equals `ref` numerically. Returns TeX or null.
  M.casChecked = function (cmd, ref, vars) {
    try {
      const r = nerdamer(cmd), text = r.text('fractions');
      if (!M.same(text, ref, vars)) return null;
      return { tex: M.ctex(r.toTeX()), text };
    } catch (e) { return null; }
  };
  // Numerator and denominator coefficients (highest power first) of a rational expression in one variable.
  M.ratPoly = function (src) {
    const r = math.rationalize(M.prep(src), {}, true);
    if (r.variables.length > 1) throw new Error('Use a single variable.');
    const cf = node => {
      if (!node) return [1];
      const q = math.rationalize(node.toString(), {}, true);
      return (q.coefficients && q.coefficients.length ? q.coefficients.map(Number) : [Number(node.evaluate())]).reverse();
    };
    return { P: cf(r.numerator), Q: cf(r.denominator), v: r.variables[0] };
  };
  M.polyTex = function (cs, v) {
    v = v || 'x'; const n = cs.length - 1;
    const s = cs.map((c, i) => {
      if (Math.abs(c) < 1e-12) return ''; const pw = n - i, m = Math.abs(c);
      return (c < 0 ? '-' : '+') + (Math.abs(m - 1) < 1e-12 && pw ? '' : M.ntex(m)) + (pw ? v + (pw > 1 ? '^{' + pw + '}' : '') : '');
    }).join(' ').trim().replace(/^\+/, '');
    return s || '0';
  };

  // ---------- UI controls ----------
  M.slider = function (label, min, max, step, val, cb) {
    const b = h('b', null, M.fmt(val, 3));
    const input = h('input', { type: 'range', min, max, step, value: val });
    const el = h('label', { class: 'ctl' }, h('span', null, label + ' = ', b), input);
    input.addEventListener('input', () => { b.textContent = M.fmt(+input.value, 3); cb && cb(+input.value); });
    return { el, input, get value() { return +input.value; }, set value(v) { input.value = v; b.textContent = M.fmt(+v, 3); } };
  };
  M.field = function (label, val, cb, cls) {
    const input = h('input', { type: 'text', value: val, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
    const el = h('label', { class: 'ctl ' + (cls || '') }, h('span', null, label), input);
    if (cb) { input.addEventListener('input', () => cb(input.value)); }
    return { el, input, get value() { return input.value; }, set value(v) { input.value = v; }, num() { return M.num(input.value); } };
  };
  M.select = function (label, options, val, cb) {
    const input = h('select', null, options.map(o => {
      const [v, t] = Array.isArray(o) ? o : [o, o];
      return h('option', { value: v, selected: String(v) === String(val) }, t);
    }));
    const el = h('label', { class: 'ctl' }, h('span', null, label), input);
    if (cb) input.addEventListener('change', () => cb(input.value));
    return { el, input, get value() { return input.value; }, set value(v) { input.value = v; } };
  };
  M.btn = (label, cb, cls) => h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: cb }, label);
  M.controls = (...kids) => h('div', { class: 'controls' }, kids.map(k => (k && k.el) ? k.el : k));
  M.out = () => h('div', { class: 'out' });
  // Fill an output box with label/value rows. Values are HTML (may contain \( \) math).
  M.rows = function (out, rows) {
    out.innerHTML = '';
    rows.forEach(r => {
      if (!r) return;
      if (typeof r === 'string') out.appendChild(h('div', { html: r }));
      else out.appendChild(h('div', { class: 'row' }, h('span', null, r[0]), h('span', { html: r[1] })));
    });
    M.typeset(out);
  };
  M.err = (out, e) => { out.innerHTML = '<span class="err">' + M.esc(e && e.message ? e.message : e) + '</span>'; };
  M.frame = function (el, title) {
    el.classList.add('widget');
    el.innerHTML = '';
    if (title) el.appendChild(h('div', { class: 'wtitle' }, title));
    return el;
  };
  // Run fn now and whenever any of the given controls change; errors show in `out`.
  M.live = function (controls, out, fn) {
    const run = () => { try { fn(); } catch (e) { if (out) M.err(out, e); } };
    controls.forEach(c => (c.input || c).addEventListener('input', run));
    controls.forEach(c => { const i = c.input || c; if (i.tagName === 'SELECT') i.addEventListener('change', run); });
    run();
    return run;
  };

  // ---------- storage ----------
  M.store = {
    get(k, d) { try { const v = localStorage.getItem('ml:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ml:' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  // ---------- registration ----------
  M.course = c => M.courses.push(c);
  M.calc = c => M.calcs.push(c);
  M.gen = function (id, title, fn) { M.gens[id] = { id, title, fn }; M.genList.push(id); };
  M.rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  M.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  M.nz = (a, b) => { let v = 0; while (v === 0) v = M.rint(a, b); return v; };
})();
