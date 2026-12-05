/* Calculators, part 2: calculus, linear algebra, statistics, differential equations. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, W = M.widgets, f = (x, d) => M.fmt(x, d == null ? 6 : d), T = s => '\\(' + s + '\\)';
  const CALC = 'Calculus', LA = 'Linear algebra', ST = 'Statistics & probability', DE = 'Differential equations';
  const ALG = 'Algebra', GEO = 'Geometry & trigonometry', BASIC = 'Arithmetic & everyday';
  const parse = s => math.parse(M.prep(s));
  const symbols = s => [...new Set(parse(s).filter(n => n.isSymbolNode && typeof math[n.name] !== 'function' && !['e', 'pi', 'i', 'Infinity'].includes(n.name)).map(n => n.name))];
  const bound = s => { const t = String(s).trim().toLowerCase().replace('∞', 'inf'); return /^\+?inf/.test(t) ? Infinity : /^-inf/.test(t) ? -Infinity : M.num(s); };
  const btex = v => v === Infinity ? '\\infty' : v === -Infinity ? '-\\infty' : M.ntex(v);
  // integral that tolerates infinite limits
  const integ = (F, a, b) => {
    if (a === b) return 0;
    if (a > b) return -integ(F, b, a);
    if (isFinite(a) && isFinite(b)) return M.simpson(F, a, b, 4000);
    const mid = (g, n) => { let s = 0; for (let i = 0; i < n; i++) { const v = g((i + .5) / n); if (isFinite(v)) s += v; } return s / n; };
    if (isFinite(a)) return mid(t => F(a + t / (1 - t)) / ((1 - t) * (1 - t)), 200000);
    if (isFinite(b)) return mid(t => F(b - t / (1 - t)) / ((1 - t) * (1 - t)), 200000);
    return integ(F, -Infinity, 0) + integ(F, 0, Infinity);
  };

  // ---------- Derivative ----------
  M.calc({
    id: 'derivative', title: 'Derivative calculator', cat: CALC, desc: 'Symbolic derivatives of any order, the value at a point and the tangent line.',
    render(el) {
      const e = M.field('f =', 'x^3 * sin(2x)', null, 'grow'), v = M.field('with respect to', 'x', null, 'small'), n = M.select('Order', [1, 2, 3, 4], 1), at = M.field('at', '1', null, 'small'), out = M.out();
      el.append(M.controls(e, v, n, at));
      const p = new M.Plot(el, { height: 300, zoom: true });
      el.append(out);
      let F = null, D = null, A = NaN;
      p.custom(p => { if (!F) return; p._fn({ f: F, color: 'c1' }); p._fn({ f: D, color: 'c2' }); if (isFinite(A) && isFinite(F(A)) && +n.value === 1) { p._fn({ f: x => F(A) + D(A) * (x - A), color: 'c3', dash: [6, 4], width: 1.5 }); p.dot(A, F(A), 'c3'); } });
      M.live([e, v, n, at], out, () => {
        const va = v.value.trim() || 'x', src = M.prep(e.value); F = null;
        let node = parse(src); const ds = [];
        for (let i = 0; i < +n.value; i++) { node = math.simplify(math.derivative(node, va)); ds.push(node); }
        const lhs = +n.value === 1 ? '\\dfrac{d}{d' + va + '}' : '\\dfrac{d^{' + n.value + '}}{d' + va + '^{' + n.value + '}}';
        const rows = [['Function', T('f = ' + M.toTex(src))]];
        ds.forEach((d, i) => rows.push([i === ds.length - 1 ? 'Derivative' : 'Step ' + (i + 1), (i === ds.length - 1 ? '<b>' : '') + T((i === ds.length - 1 ? lhs + 'f' : 'f' + "'".repeat(i + 1)) + ' = ' + d.toTex()) + (i === ds.length - 1 ? '</b>' : '')]));
        rows.push(['As text', '<code>' + M.esc(node.toString()) + '</code>']);
        const sy = symbols(src);
        if (sy.every(s => s === va)) {
          F = M.fn(src, [va]); D = M.fn(node.toString(), [va]); A = at.value.trim() === '' ? NaN : at.num();
          if (isFinite(A)) {
            rows.push(['Value at ' + va + ' = ' + f(A), T('f = ' + f(F(A), 8) + ',\\quad f^{(' + n.value + ')} = ') + '<b>' + f(D(A), 8) + '</b>']);
            if (+n.value === 1) rows.push(['Tangent line', T('y = ' + f(D(A), 6) + '(x - ' + f(A) + ') + ' + f(F(A), 6)).replace(/\+ -/g, '- ').replace(/- -/g, '+ ')]);
          }
          rows.push(['Graph', 'blue: f, red: the derivative' + (+n.value === 1 ? ', dashed green: tangent line' : '')]);
        } else rows.push(['Note', 'Other letters (' + sy.filter(s => s !== va).join(', ') + ') are treated as constants, so this is a partial derivative.']);
        p.draw(); M.rows(out, rows);
      });
    }
  });

  // ---------- Integral ----------
  M.calc({
    id: 'integral', title: 'Integral calculator', cat: CALC, desc: 'Antiderivatives and definite integrals, including infinite limits, with the area shaded.',
    render(el) {
      const e = M.field('f(x) =', 'x * e^(-x)', null, 'grow'), a = M.field('from a', '0', null, 'small'), b = M.field('to b', '3', null, 'small'), out = M.out();
      el.append(M.controls(e, a, b), h('p', { class: 'hint' }, 'Leave the limits blank for an antiderivative only. Use inf or -inf for infinite limits.'));
      const p = new M.Plot(el, { height: 300, zoom: true });
      el.append(out);
      let F = null, A = NaN, B = NaN;
      p.custom(p => { if (!F) return; if (isFinite(A) && isFinite(B)) p.area(F, Math.max(Math.min(A, B), p.xmin), Math.min(Math.max(A, B), p.xmax), 'c1', .3); else if (!isNaN(A) && !isNaN(B)) p.area(F, Math.max(Math.min(A, B), p.xmin), Math.min(Math.max(A, B), p.xmax), 'c1', .3); p._fn({ f: F, color: 'c1' }); });
      M.live([e, a, b], out, () => {
        const src = M.prep(e.value); parse(src); F = M.fn(src);
        const rows = [['Integrand', T('f(x) = ' + M.toTex(src))]];
        let anti = null;
        try {
          const r = nerdamer('integrate(' + src + ', x)');
          if (!/integrate/.test(r.toString())) {
            // accept only if its numeric derivative matches the integrand
            const G = M.fn(r.text(), ['x']); let good = 0, bad = 0;
            for (let i = 0; i < 16; i++) { const x = 0.3 + i * 0.17, d = (G(x + 1e-5) - G(x - 1e-5)) / 2e-5, y = F(x); if (!isFinite(d) || !isFinite(y)) continue; Math.abs(d - y) <= 1e-5 * Math.max(1, Math.abs(y)) ? good++ : bad++; }
            if (good >= 4 && !bad) anti = r;
          }
        } catch (err) { /* none */ }
        rows.push(['Antiderivative', anti ? '<b>' + T('\\displaystyle\\int f\\,dx = ' + M.ctex(anti.toTeX()) + ' + C') + '</b>' : 'No elementary antiderivative found. Definite integrals are still computed numerically.']);
        const hasA = a.value.trim() !== '', hasB = b.value.trim() !== '';
        A = B = NaN;
        if (hasA && hasB) {
          A = bound(a.value); B = bound(b.value);
          const val = integ(F, A, B);
          rows.push(['Definite integral', T('\\displaystyle\\int_{' + btex(A) + '}^{' + btex(B) + '} f(x)\\,dx \\approx ') + '<b>' + (isFinite(val) ? f(val, 10) : 'diverges or is undefined') + '</b>' + (isFinite(val) && M.frac(val, 5000) && !Number.isInteger(val) ? ' &nbsp; ' + T('= ' + M.ntex(val)) : '')]);
          if (anti && isFinite(A) && isFinite(B)) { try { const G = M.fn(anti.text(), ['x']), ex = G(B) - G(A); if (isFinite(ex)) rows.push(['By the Fundamental Theorem', T('F(' + btex(B) + ') - F(' + btex(A) + ') = ' + f(G(B), 8) + ' - ' + f(G(A), 8) + ' = ' + f(ex, 10)).replace(/- -/g, '+ ')]); } catch (err) { /* skip */ } }
          if (isFinite(A) && isFinite(B) && A !== B) { rows.push(['Average value on [a, b]', f(val / (B - A), 8)]); rows.push(['Total area |f|', f(M.simpson(x => Math.abs(F(x)), Math.min(A, B), Math.max(A, B), 4000), 8)]); const w = Math.abs(B - A); p.setView(Math.min(A, B) - w * .3, Math.max(A, B) + w * .3, p.ymin, p.ymax); }
        }
        p.draw(); M.rows(out, rows);
      });
    }
  });

  // ---------- Limit ----------
  M.calc({
    id: 'limit', title: 'Limit calculator', cat: CALC, desc: 'Limits from both sides or at infinity, with a table of values that shows the trend.',
    render(el) {
      const e = M.field('f(x) =', 'sin(3x)/x', null, 'grow'), a = M.field('x approaches', '0', null, 'small'), out = M.out();
      el.append(M.controls(e, a));
      const p = new M.Plot(el, { height: 280, zoom: true });
      el.append(out);
      let F = () => NaN, A = 0, L = NaN;
      p.fn(x => F(x), 'c1'); p.custom(p => { if (isFinite(A) && isFinite(L)) { p.ctx.save(); p.dot(A, L, 'c2', 6); p.dot(A, L, 'panel', 3.5); p.ctx.restore(); } });
      M.live([e, a], out, () => {
        const src = M.prep(e.value); parse(src); F = M.fn(src); A = bound(a.value);
        const ks = [1, 2, 3, 4, 5, 6, 7], est = arr => { const v = arr.slice(-3); if (v.some(x => !isFinite(x))) return v[2]; return Math.abs(v[2] - v[1]) <= 1e-4 * Math.max(1, Math.abs(v[2])) ? v[2] : (Math.abs(v[2]) > 1e5 && Math.abs(v[2]) > Math.abs(v[1]) * 5 ? Math.sign(v[2]) * Infinity : NaN); };
        const nice = x => !isFinite(x) ? (isNaN(x) ? 'does not settle' : f(x)) : f(+x.toPrecision(7), 7);
        const rows = [];
        let sym = null, symVal = NaN; try { const r = nerdamer('limit(' + src + ', x, ' + (A === Infinity ? 'Infinity' : A === -Infinity ? '-Infinity' : a.value) + ')'); if (!/limit|undefined|NaN|Infinity/i.test(r.toString())) { sym = M.ctex(r.toTeX()); symVal = Number(M.fn(r.text(), ['x'])(0)); } } catch (err) { /* numeric */ }
        // the symbolic value is shown only when it agrees with the numeric trend
        const agrees = v => isFinite(v) && isFinite(symVal) && Math.abs(v - symVal) <= 1e-4 * Math.max(1, Math.abs(v));
        if (isFinite(A)) {
          const left = ks.map(k => F(A - Math.pow(10, -k))), right = ks.map(k => F(A + Math.pow(10, -k))), l = est(left), r = est(right);
          const tbl = '<div class="tablewrap"><table class="t"><tr><th>x (left)</th><th>f(x)</th><th>x (right)</th><th>f(x)</th></tr>' + ks.map((k, i) => '<tr><td>' + f(A - Math.pow(10, -k), 9) + '</td><td>' + f(left[i], 9) + '</td><td>' + f(A + Math.pow(10, -k), 9) + '</td><td>' + f(right[i], 9) + '</td></tr>').join('') + '</table></div>';
          const same = (isFinite(l) && isFinite(r) && Math.abs(l - r) <= 1e-4 * Math.max(1, Math.abs(l))) || (l === r && !isNaN(l));
          L = same ? l : NaN;
          rows.push(['Limit', '<b>' + T('\\displaystyle\\lim_{x\\to ' + M.ntex(A) + '} f(x) ' + (same ? '= ' + (isFinite(l) ? (M.frac(+l.toPrecision(8), 1000) ? M.ntex(+l.toPrecision(8)) : nice(l)) : (l > 0 ? '\\infty' : '-\\infty')) : '\\text{ does not exist}')) + '</b>']);
          rows.push(['From the left', nice(l)], ['From the right', nice(r)]);
          if (sym && same && agrees(l)) rows.push(['Exact value', T(sym)]);
          rows.push(['f(a) itself', isFinite(F(A)) ? f(F(A), 8) + (same && isFinite(l) && Math.abs(F(A) - l) < 1e-6 ? ' (equals the limit, so f is continuous here)' : '') : 'undefined (a hole or asymptote), but the limit only cares about nearby values']);
          rows.push(tbl); p.setView(A - 4, A + 4, (isFinite(L) ? L : 0) - 3, (isFinite(L) ? L : 0) + 3);
        } else {
          const sgn = A > 0 ? 1 : -1, vals = [1, 2, 3, 4, 5, 6, 7, 8].map(k => F(sgn * Math.pow(10, k))), l = est(vals); L = NaN;
          rows.push(['Limit', '<b>' + T('\\displaystyle\\lim_{x\\to ' + btex(A) + '} f(x) ' + (isNaN(l) ? '\\text{ does not exist}' : '= ' + (isFinite(l) ? (M.frac(+l.toPrecision(8), 1000) ? M.ntex(+l.toPrecision(8)) : nice(l)) : (l > 0 ? '\\infty' : '-\\infty')))) + '</b>']);
          if (sym && agrees(l)) rows.push(['Exact value', T(sym)]);
          if (isFinite(l)) rows.push(['Meaning', 'Horizontal asymptote ' + T('y = ' + nice(l))]);
          rows.push('<div class="tablewrap"><table class="t"><tr><th>x</th><th>f(x)</th></tr>' + vals.map((y, i) => '<tr><td>' + (sgn < 0 ? '−' : '') + '10<sup>' + (i + 1) + '</sup></td><td>' + f(y, 9) + '</td></tr>').join('') + '</table></div>');
          p.setView(sgn > 0 ? -2 : -40, sgn > 0 ? 40 : 2, (isFinite(l) ? l : 0) - 4, (isFinite(l) ? l : 0) + 4);
        }
        M.rows(out, rows);
      });
    }
  });

  // ---------- Taylor ----------
  M.calc({
    id: 'taylor', title: 'Taylor series calculator', cat: CALC, desc: 'Taylor and Maclaurin polynomials of any function about any center.',
    render(el) {
      const e = M.field('f(x) =', 'e^x * cos(x)', null, 'grow'), a = M.field('center a', '0', null, 'small'), n = M.slider('degree n', 0, 10, 1, 5), out = M.out();
      el.append(M.controls(e, a, n));
      const p = new M.Plot(el, { height: 300, zoom: true, xmin: -6, xmax: 6, ymin: -5, ymax: 5 });
      el.append(out);
      let F = () => NaN, cs = [], A = 0, cache = { key: '', ds: [] };
      p.fn(x => F(x), 'c1'); p.fn(x => { let v = 0; for (let k = cs.length - 1; k >= 0; k--) v = v * (x - A) + cs[k]; return v; }, 'c2');
      M.live([e, a, n], out, () => {
        const src = M.prep(e.value); parse(src); F = M.fn(src); A = a.num();
        if (cache.key !== src) cache = { key: src, ds: [parse(src)] };
        while (cache.ds.length <= n.value) cache.ds.push(math.derivative(cache.ds[cache.ds.length - 1], 'x'));
        let fact = 1; cs = [];
        for (let k = 0; k <= n.value; k++) { if (k) fact *= k; const v = cache.ds[k].evaluate({ x: A }); if (typeof v !== 'number' || !isFinite(v)) throw new Error('f or one of its derivatives is undefined at x = ' + f(A) + '. Try another center.'); cs.push(Math.abs(v / fact) < 1e-13 ? 0 : v / fact); }
        const xa = A === 0 ? 'x' : '(x ' + (A < 0 ? '+ ' : '- ') + M.ntex(Math.abs(A)) + ')', terms = [];
        cs.forEach((c, k) => { if (!c) return; const m = M.ntex(Math.abs(c), 6); terms.push((c < 0 ? '-' : terms.length ? '+' : '') + (m === '1' && k ? '' : m) + (k === 0 ? '' : k === 1 ? xa : xa + '^{' + k + '}')); });
        p.draw();
        M.rows(out, [['Function', T('f(x) = ' + M.toTex(src))], ['Taylor polynomial', '<b>' + T('P_{' + n.value + '}(x) = ' + (terms.join(' ') || '0')) + '</b>'], ['Coefficients', T('c_k = \\dfrac{f^{(k)}(a)}{k!}') + ': &nbsp; ' + cs.map(c => f(c, 6)).join(', ')],
          ['Graph', 'blue: f, red: the polynomial. They agree near the center and drift apart farther away.']]);
      });
    }
  });

  // ---------- Multivariable ----------
  M.calc({
    id: 'partial', title: 'Partial derivatives and gradient', cat: CALC, desc: 'Gradient, Hessian, Laplacian and the second-derivative test for f(x, y) or f(x, y, z).',
    render(el) {
      const e = M.field('f(x, y, z) =', 'x^3 + y^3 - 3x*y', null, 'grow'), pt = M.field('at point', '1, 1', null, 'small'), out = M.out();
      el.append(M.controls(e, pt), out);
      M.live([e, pt], out, () => {
        const src = M.prep(e.value), sy = symbols(src), vars = ['x', 'y', 'z'].filter(v => sy.includes(v));
        if (!vars.length) throw new Error('Use the variables x, y (and z).');
        const d = (s, v) => math.simplify(math.derivative(s, v)), g = vars.map(v => d(src, v)), H = g.map(gi => vars.map(v => d(gi, v)));
        const P = pt.value.split(',').filter(s => s.trim()).map(M.num), sc = {}; vars.forEach((v, i) => sc[v] = P[i]);
        const ok = P.length >= vars.length, ev = n => ok ? n.evaluate(sc) : NaN;
        const rows = [['Function', T('f = ' + M.toTex(src))]];
        vars.forEach((v, i) => rows.push(['∂f/∂' + v, T('f_' + v + ' = ' + g[i].toTex())]));
        rows.push(['Gradient', T('\\nabla f = \\left\\langle ' + g.map(x => x.toTex()).join(',\\; ') + ' \\right\\rangle')]);
        rows.push(['Hessian (second partials)', T('\\begin{bmatrix}' + H.map(r => r.map(x => x.toTex()).join(' & ')).join('\\\\') + '\\end{bmatrix}')]);
        rows.push(['Laplacian', T('\\nabla^2 f = ' + math.simplify(vars.map((v, i) => '(' + H[i][i].toString() + ')').join('+')).toTex())]);
        if (ok) {
          const gv = g.map(ev), Hv = H.map(r => r.map(ev));
          rows.push(['At (' + P.slice(0, vars.length).join(', ') + ')', T('f = ' + f(parse(src).evaluate(sc)) + ',\\quad \\nabla f = \\langle ' + gv.map(x => f(x)).join(', ') + '\\rangle,\\quad |\\nabla f| = ' + f(Math.hypot(...gv)))]);
          if (vars.length === 2) { const D = Hv[0][0] * Hv[1][1] - Hv[0][1] ** 2, crit = Math.hypot(...gv) < 1e-9; rows.push(['Second-derivative test', T('D = f_{xx}f_{yy} - f_{xy}^2 = ' + f(D)) + (crit ? ' → <b>' + (D > 0 ? (Hv[0][0] > 0 ? 'local minimum' : 'local maximum') : D < 0 ? 'saddle point' : 'test inconclusive') + '</b>' : ' (the gradient is not zero here, so this is not a critical point)')]); }
        } else rows.push(['Point', 'Enter ' + vars.length + ' coordinates separated by commas to evaluate.']);
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'double', title: 'Double integral calculator', cat: CALC, desc: 'Integrate f(x, y) over a rectangle or a region between two curves.',
    render(el) {
      const e = M.field('f(x, y) =', 'x*y', null, 'grow'), a = M.field('x from', '0', null, 'small'), b = M.field('x to', '1', null, 'small'), c = M.field('y from (may use x)', 'x^2'), d = M.field('y to (may use x)', 'sqrt(x)'), out = M.out();
      el.append(M.controls(e), M.controls(a, b, c, d));
      const p = new M.Plot(el, { height: 260, equal: true, xmin: -0.5, xmax: 1.5, ymin: -0.3, ymax: 1.3 });
      el.append(out);
      let lo = () => NaN, hi = () => NaN, A = 0, B = 1;
      p.custom(p => { p.area(hi, A, B, 'c1', .3, lo); p._fn({ f: lo, color: 'c2', domain: [A, B] }); p._fn({ f: hi, color: 'c1', domain: [A, B] }); });
      M.live([e, a, b, c, d], out, () => {
        [e, c, d].forEach(x => parse(x.value)); const F = M.fn(e.value, ['x', 'y']); lo = M.fn(c.value); hi = M.fn(d.value); A = a.num(); B = b.num();
        const inner = x => { const y0 = lo(x), y1 = hi(x); return M.simpson(y => F(x, y), y0, y1, 300); };
        const val = M.simpson(inner, A, B, 300), area = M.simpson(x => hi(x) - lo(x), A, B, 2000);
        const w = Math.abs(B - A) || 1; let ymin = Infinity, ymax = -Infinity; for (let i = 0; i <= 50; i++) { const x = A + (B - A) * i / 50; [lo(x), hi(x)].forEach(y => { if (isFinite(y)) { ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); } }); }
        p.setView(Math.min(A, B) - w * .3, Math.max(A, B) + w * .3, ymin - .3 * (ymax - ymin + 1), ymax + .3 * (ymax - ymin + 1));
        M.rows(out, [['Integral', T('\\displaystyle\\int_{' + M.ntex(A) + '}^{' + M.ntex(B) + '}\\!\\!\\int_{' + M.toTex(c.value) + '}^{' + M.toTex(d.value) + '} ' + M.toTex(e.value) + '\\;dy\\,dx \\approx ') + '<b>' + f(val, 8) + '</b>' + (M.frac(+val.toPrecision(9), 2000) && !Number.isInteger(+val.toPrecision(9)) ? ' ' + T('= ' + M.ntex(+val.toPrecision(9))) : '')],
          ['Area of the region', f(area, 8)], ['Average value of f', f(val / area, 8)], ['Picture', 'The shaded region in the xy-plane is the domain of integration.']]);
      });
    }
  });

  M.calc({
    id: 'newton', title: "Newton's method root finder", cat: CALC, desc: 'Watch Newton iterations home in on a root from your starting guess.',
    render(el) {
      const e = M.field('f(x) =', 'x^3 - 2x - 5', null, 'grow'), x0 = M.field('starting guess x₀', '2', null, 'small'), out = M.out();
      el.append(M.controls(e, x0), out);
      M.live([e, x0], out, () => {
        const src = M.prep(e.value), d = M.diff(src), F = M.fn(src), D = M.fn(d.toString()); let x = x0.num(); const tr = [];
        for (let i = 0; i < 25; i++) { const fx = F(x), dx = D(x); tr.push([i, x, fx]); if (!isFinite(fx) || !isFinite(dx) || dx === 0 || Math.abs(fx) < 1e-14) break; const nx = x - fx / dx; if (Math.abs(nx - x) < 1e-15 * Math.max(1, Math.abs(x))) { tr.push([i + 1, nx, F(nx)]); break; } x = nx; }
        const last = tr[tr.length - 1], ok = Math.abs(last[2]) < 1e-9;
        M.rows(out, [['Iteration', T("x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)},\\qquad f'(x) = " + d.toTex())], ['Result', ok ? '<b>x ≈ ' + f(last[1], 12) + '</b> after ' + (tr.length - 1) + ' steps' : '<span class="err">Did not converge. Try a different starting guess.</span>'],
          '<div class="tablewrap"><table class="t"><tr><th>n</th><th>xₙ</th><th>f(xₙ)</th></tr>' + tr.map(r => '<tr><td>' + r[0] + '</td><td>' + f(r[1], 12) + '</td><td>' + (Math.abs(r[2]) < 1e-4 && r[2] !== 0 ? r[2].toExponential(3) : f(r[2], 8)) + '</td></tr>').join('') + '</table></div>']);
      });
    }
  });

  // ---------- Vectors / matrices ----------
  M.calc({
    id: 'vector', title: 'Vector calculator', cat: LA, desc: 'Dot and cross products, lengths, angles and projections in 2D or 3D.',
    render(el) {
      const u = M.field('u', '2, -1, 3'), v = M.field('v', '1, 4, -2'), out = M.out();
      el.append(M.controls(u, v), out);
      M.live([u, v], out, () => {
        const pv = s => s.replace(/[<>()\[\]⟨⟩]/g, '').split(/[,\s]+/).filter(Boolean).map(M.num), U = pv(u.value), V = pv(v.value);
        if (U.length !== V.length || U.length < 2) throw new Error('Give both vectors the same number of components (2 or more).');
        const vt = w => '\\langle ' + w.map(x => M.ntex(x)).join(', ') + ' \\rangle', dot = U.reduce((s, x, i) => s + x * V[i], 0), nu = Math.hypot(...U), nv = Math.hypot(...V);
        const rows = [['u + v', T(vt(U.map((x, i) => x + V[i])))], ['u − v', T(vt(U.map((x, i) => x - V[i])))], ['u · v', '<b>' + T(M.ntex(dot)) + '</b>' + (Math.abs(dot) < 1e-12 ? ' → orthogonal' : '')], ['|u|, |v|', f(nu, 8) + ', ' + f(nv, 8)],
          ['Angle between', nu && nv ? f(Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))) * 180 / Math.PI, 6) + '° = ' + f(Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))), 6) + ' rad' : 'undefined'],
          nu && ['Unit vector of u', T(vt(U.map(x => +(x / nu).toFixed(6))))], nv && ['Projection of u onto v', T(vt(V.map(x => x * dot / (nv * nv))))], nv && ['Scalar component of u along v', f(dot / nv, 8)]];
        if (U.length <= 3) { const a = U.concat(0).slice(0, 3), b = V.concat(0).slice(0, 3), c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; rows.push(['u × v', '<b>' + T(vt(c)) + '</b>'], ['Parallelogram area |u × v|', f(Math.hypot(...c), 8)]); }
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'matrix', title: 'Matrix calculator', cat: LA, desc: 'Determinant, inverse, RREF, rank, eigenvalues, powers, products and more.',
    render(el) {
      const ta = h('textarea', { rows: 4, 'aria-label': 'Matrix A' }, '2 1 0\n1 3 1\n0 1 4'), tb = h('textarea', { rows: 4, 'aria-label': 'Matrix B' }, '1 0 2\n0 1 0\n3 0 1'), out = M.out();
      el.append(h('div', { class: 'controls' }, h('label', { class: 'ctl' }, h('span', null, 'Matrix A'), ta), h('label', { class: 'ctl' }, h('span', null, 'Matrix B (optional)'), tb)),
        h('p', { class: 'hint' }, 'One row per line; separate entries with spaces or commas. Fractions like 1/3 are fine.'), out);
      M.live([ta, tb], out, () => {
        const A = M.parseMatrix(ta.value), m = A.length, n = A[0].length, mt = M.matTex, rows = [['A', T(mt(A)) + ' &nbsp; ' + m + ' × ' + n]];
        const rr = M.rref(A);
        rows.push(['Transpose', T(mt(math.transpose(A)))], ['RREF', T(mt(rr.R))], ['Rank', rr.piv.length + ', nullity ' + (n - rr.piv.length)]);
        if (m === n) {
          const det = math.det(A);
          rows.push(['Determinant', '<b>' + T(M.ntex(Math.abs(det) < 1e-10 ? 0 : +det.toPrecision(12))) + '</b>'], ['Trace', T(M.ntex(math.trace(A)))]);
          rows.push(['Inverse', Math.abs(det) < 1e-10 ? 'None: the determinant is 0, so A is singular.' : T(mt(math.inv(A)))]);
          try {
            const eg = math.eigs(A), vals = (eg.values.toArray ? eg.values.toArray() : eg.values);
            const ct = z => typeof z === 'number' ? M.ntex(+z.toPrecision(10), 6) : (Math.abs(z.im) < 1e-10 ? M.ntex(+z.re.toPrecision(10), 6) : f(z.re, 5) + (z.im < 0 ? ' - ' : ' + ') + f(Math.abs(z.im), 5) + 'i');
            rows.push(['Eigenvalues', '<b>' + T('\\lambda = ' + vals.map(ct).join(',\\; ')) + '</b>']);
            if (eg.eigenvectors) rows.push(['Eigenvectors', eg.eigenvectors.map(ev => { let vec = ev.vector.toArray ? ev.vector.toArray() : ev.vector; const big = vec.reduce((b, x) => math.abs(x) > math.abs(b) ? x : b, 0); vec = vec.map(x => math.divide(x, big)); return T('\\lambda = ' + ct(ev.value) + ':\\; \\begin{bmatrix}' + vec.map(ct).join('\\\\') + '\\end{bmatrix}'); }).join(' &nbsp; ')]);
          } catch (err) { rows.push(['Eigenvalues', 'Could not be computed for this matrix.']); }
          rows.push(['A²', T(mt(math.multiply(A, A)))]);
          if (n === 2) rows.push(['Characteristic polynomial', T('\\lambda^2 - (' + M.ntex(math.trace(A)) + ')\\lambda + (' + M.ntex(+det.toPrecision(12)) + ')')]);
        } else rows.push(['Square-only results', 'Determinant, inverse and eigenvalues need a square matrix.']);
        if (tb.value.trim()) {
          const B = M.parseMatrix(tb.value);
          rows.push(['B', T(mt(B))]);
          if (B.length === m && B[0].length === n) rows.push(['A + B', T(mt(math.add(A, B)))], ['A − B', T(mt(math.subtract(A, B)))]);
          rows.push(['A · B', n === B.length ? T(mt(math.multiply(A, B))) : 'Not defined: A has ' + n + ' columns but B has ' + B.length + ' rows.']);
          if (B[0].length === m) rows.push(['B · A', T(mt(math.multiply(B, A)))]);
          if (m === n && B.length === m && Math.abs(math.det(A)) > 1e-10) rows.push(['Solve A·X = B', T('X = A^{-1}B = ' + mt(math.multiply(math.inv(A), B)))]);
        }
        M.rows(out, rows);
      });
    }
  });

  // ---------- Statistics ----------
  const parseData = s => { const d = s.split(/[,;\s]+/).filter(Boolean).map(M.num); if (d.length < 1) throw new Error('Enter some numbers separated by commas or spaces.'); return d; };
  const med = s => { const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  M.calc({
    id: 'stats', title: 'Descriptive statistics', cat: ST, desc: 'Mean, median, mode, quartiles, variance, standard deviation and a histogram.',
    render(el) {
      const ta = h('textarea', { rows: 3, 'aria-label': 'Data' }, '12, 15, 11, 18, 22, 15, 19, 24, 15, 13, 17, 30'), out = M.out();
      el.append(h('label', { class: 'ctl grow', style: 'max-width:none' }, h('span', null, 'Data (commas, spaces or new lines)'), ta));
      const p = new M.Plot(el, { height: 240, pan: false, buttons: false });
      el.append(out);
      let bins = [], bw = 1, b0 = 0, st = null;
      p.custom(p => { bins.forEach((c, i) => p.poly([[b0 + i * bw, 0], [b0 + i * bw, c], [b0 + (i + 1) * bw, c], [b0 + (i + 1) * bw, 0]], 'c1', 'c1', .45)); if (st) { p.line(st.mean, 0, st.mean, p.ymax, 'c2', 2); p.line(st.median, 0, st.median, p.ymax, 'c3', 2, [5, 4]); } });
      M.live([ta], out, () => {
        const d = parseData(ta.value), s = d.slice().sort((a, b) => a - b), n = s.length, sum = d.reduce((a, b) => a + b, 0), mean = sum / n;
        const ss = d.reduce((a, b) => a + (b - mean) ** 2, 0), half = Math.floor(n / 2), q1 = n > 1 ? med(s.slice(0, half)) : s[0], q3 = n > 1 ? med(s.slice(n - half)) : s[0];
        const cnt = {}; d.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(k => cnt[k] === mx).map(Number).sort((a, b) => a - b);
        const iqr = q3 - q1, outl = s.filter(x => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr);
        const k = Math.max(1, Math.min(30, Math.ceil(Math.log2(n) + 1))); b0 = s[0]; bw = (s[n - 1] - s[0]) / k || 1; bins = new Array(k).fill(0); d.forEach(x => bins[Math.min(k - 1, Math.floor((x - b0) / bw))]++);
        st = { mean, median: med(s) }; p.setView(b0 - bw * .6, b0 + bw * (k + .6), -Math.max(...bins) * .12, Math.max(...bins) * 1.15);
        M.rows(out, [['Count n', n], ['Sum', f(sum, 8)], ['Mean', '<b>' + f(mean, 8) + '</b> (red line)'], ['Median', '<b>' + f(med(s), 8) + '</b> (green dashed)'], ['Mode', mx === 1 ? 'none (no value repeats)' : modes.join(', ') + ' (appears ' + mx + ' times)'],
          ['Min, max, range', f(s[0]) + ', ' + f(s[n - 1]) + ', ' + f(s[n - 1] - s[0])], ['Quartiles Q1, Q3', f(q1) + ', ' + f(q3) + ' &nbsp; IQR = ' + f(iqr)], ['Five-number summary', [s[0], q1, med(s), q3, s[n - 1]].map(x => f(x)).join(' | ')],
          ['Sample std dev s', n > 1 ? '<b>' + f(Math.sqrt(ss / (n - 1)), 8) + '</b> &nbsp; variance ' + f(ss / (n - 1), 8) : 'needs at least 2 values'], ['Population std dev σ', f(Math.sqrt(ss / n), 8) + ' &nbsp; variance ' + f(ss / n, 8)],
          n > 1 && ['Standard error of the mean', f(Math.sqrt(ss / (n - 1)) / Math.sqrt(n), 8)], ['Outliers (1.5 × IQR rule)', outl.length ? outl.join(', ') : 'none'], ['Sorted', s.map(x => f(x)).join(', ')]]);
      });
    }
  });

  M.calc({
    id: 'regression', title: 'Regression and curve fitting', cat: ST, desc: 'Fit a line, parabola, exponential or power curve to data and measure the correlation.',
    render(el) {
      const ta = h('textarea', { rows: 6, 'aria-label': 'Data points' }, '1, 2.1\n2, 3.9\n3, 6.2\n4, 7.8\n5, 10.1\n6, 12.2'), model = M.select('Model', [['lin', 'Linear  y = mx + b'], ['quad', 'Quadratic  y = ax² + bx + c'], ['exp', 'Exponential  y = a·e^(bx)'], ['pow', 'Power  y = a·x^b']], 'lin'), px = M.field('Predict y at x =', '7', null, 'small'), out = M.out();
      el.append(h('div', { class: 'controls' }, h('label', { class: 'ctl' }, h('span', null, 'Points: one "x, y" pair per line'), ta), model.el, px.el));
      const p = new M.Plot(el, { height: 300, zoom: true });
      el.append(out);
      let pts = [], F = null;
      p.custom(p => { if (F) p._fn({ f: F, color: 'c2' }); pts.forEach(q => p.dot(q[0], q[1], 'c1', 4)); });
      M.live([ta, model, px], out, () => {
        pts = ta.value.split('\n').map(l => l.split(/[,;\s]+/).filter(Boolean)).filter(r => r.length).map(r => { if (r.length !== 2) throw new Error('Each line needs exactly two numbers: x, y.'); return r.map(M.num); });
        const n = pts.length; if (n < 3) throw new Error('Enter at least 3 points.'); F = null;
        const lin = (X, Y) => { const mx = X.reduce((a, b) => a + b) / n, my = Y.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0, syy = 0; X.forEach((x, i) => { sxy += (x - mx) * (Y[i] - my); sxx += (x - mx) ** 2; syy += (Y[i] - my) ** 2; }); return { m: sxy / sxx, b: my - sxy / sxx * mx, r: sxy / Math.sqrt(sxx * syy) }; };
        const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), rows = [], sg = v => (v < 0 ? '- ' : '+ ') + f(Math.abs(v), 6);
        if (model.value === 'lin') { const L = lin(X, Y); F = x => L.m * x + L.b; rows.push(['Best-fit line', '<b>' + T('y = ' + f(L.m, 6) + 'x ' + sg(L.b)) + '</b>'], ['Correlation r', f(L.r, 6) + ' (' + (Math.abs(L.r) > .8 ? 'strong' : Math.abs(L.r) > .5 ? 'moderate' : 'weak') + (L.r > 0 ? ' positive' : ' negative') + ')']); }
        else if (model.value === 'quad') { const S = k => X.reduce((a, x) => a + x ** k, 0), Sy = k => X.reduce((a, x, i) => a + x ** k * Y[i], 0), c = math.lusolve([[S(4), S(3), S(2)], [S(3), S(2), S(1)], [S(2), S(1), n]], [Sy(2), Sy(1), Sy(0)]).map(r => r[0]); F = x => c[0] * x * x + c[1] * x + c[2]; rows.push(['Best-fit parabola', '<b>' + T('y = ' + f(c[0], 6) + 'x^2 ' + sg(c[1]) + 'x ' + sg(c[2])) + '</b>']); }
        else if (model.value === 'exp') { if (Y.some(y => y <= 0)) throw new Error('Exponential fits need every y to be positive.'); const L = lin(X, Y.map(Math.log)), a = Math.exp(L.b); F = x => a * Math.exp(L.m * x); rows.push(['Best-fit exponential', '<b>' + T('y = ' + f(a, 6) + '\\,e^{' + f(L.m, 6) + 'x}') + '</b>'], ['Growth factor per unit x', f(Math.exp(L.m), 6)]); }
        else { if (Y.some(y => y <= 0) || X.some(x => x <= 0)) throw new Error('Power fits need every x and y to be positive.'); const L = lin(X.map(Math.log), Y.map(Math.log)), a = Math.exp(L.b); F = x => a * Math.pow(x, L.m); rows.push(['Best-fit power curve', '<b>' + T('y = ' + f(a, 6) + '\\,x^{' + f(L.m, 6) + '}') + '</b>']); }
        const my = Y.reduce((a, b) => a + b) / n, sse = pts.reduce((a, q) => a + (q[1] - F(q[0])) ** 2, 0), sst = Y.reduce((a, y) => a + (y - my) ** 2, 0);
        rows.push(['R² (fraction of variation explained)', f(1 - sse / sst, 6)], ['Prediction', 'at x = ' + px.value + ': <b>y ≈ ' + f(F(px.num()), 6) + '</b>'], ['Points', n]);
        const xr = Math.max(...X) - Math.min(...X) || 1, yr = Math.max(...Y) - Math.min(...Y) || 1; p.setView(Math.min(...X) - xr * .15, Math.max(...X) + xr * .15, Math.min(...Y) - yr * .2, Math.max(...Y) + yr * .2);
        M.rows(out, rows);
      });
    }
  });

  const bigFact = n => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
  const bigStr = b => { const s = b.toString(); return s.length > 60 ? s.slice(0, 1) + '.' + s.slice(1, 12) + ' × 10^' + (s.length - 1) + ' (' + s.length + ' digits)' : s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  M.calc({
    id: 'counting', title: 'Permutations and combinations', cat: ST, desc: 'Factorials, nPr and nCr, with exact answers for large numbers.',
    render(el) {
      const n = M.field('n (total items)', '10', null, 'small'), r = M.field('r (chosen)', '3', null, 'small'), out = M.out();
      el.append(M.controls(n, r), out);
      M.live([n, r], out, () => {
        const N = n.num(), Rr = r.num(); if (![N, Rr].every(x => Number.isInteger(x) && x >= 0) || N > 3000) throw new Error('Use whole numbers with 0 ≤ n ≤ 3000.');
        const fn = bigFact(N), rows = [['n!', bigStr(fn)]];
        if (Rr <= N) { const fr = bigFact(Rr), fnr = bigFact(N - Rr); rows.push(['Permutations nPr', '<b>' + bigStr(fn / fnr) + '</b> &nbsp; ' + T('\\dfrac{n!}{(n-r)!}') + ' ordered arrangements'], ['Combinations nCr', '<b>' + bigStr(fn / (fr * fnr)) + '</b> &nbsp; ' + T('\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n-r)!}') + ' unordered selections']); }
        else rows.push(['nPr, nCr', '0 (cannot choose more items than there are)']);
        rows.push(['With repetition, ordered', bigStr(BigInt(N) ** BigInt(Rr)) + ' &nbsp; ' + T('n^r')]);
        if (N + Rr >= 1) rows.push(['With repetition, unordered', bigStr(bigFact(N + Rr - 1) / (bigFact(Rr) * bigFact(Math.max(0, N - 1)))) + ' &nbsp; ' + T('\\dbinom{n+r-1}{r}')]);
        M.rows(out, rows);
      });
    }
  });

  const Phi = z => 0.5 * (1 + math.erf(z / Math.SQRT2));
  const bisect = (g, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
  const tpdf = (t, v) => math.gamma((v + 1) / 2) / (Math.sqrt(v * Math.PI) * math.gamma(v / 2)) * Math.pow(1 + t * t / v, -(v + 1) / 2);
  const tcdf = (t, v) => v > 300 ? Phi(t) : 0.5 + Math.sign(t) * M.simpson(x => tpdf(x, v), 0, Math.abs(t), 2000);
  M.calc({
    id: 'distributions', title: 'Probability distributions', cat: ST, desc: 'Normal, binomial, Poisson and exponential probabilities, plus inverse normal.',
    render(el) {
      const defs = {
        Normal: [['mean μ', 0], ['std dev σ', 1], ['lower a', -1], ['upper b', 1.96]], Binomial: [['trials n', 10], ['probability p', 0.3], ['successes k', 4]],
        Poisson: [['rate λ', 3], ['count k', 2]], Exponential: [['rate λ', 0.5], ['time x', 2]]
      };
      const s = M.select('Distribution', Object.keys(defs), 'Normal'), box = h('div', { class: 'controls' }), out = M.out(); let fs = [];
      el.append(M.controls(s), box, out);
      const C = M.choose, calc = () => {
        try {
          const v = fs.map(x => x.num()); let rows;
          if (s.value === 'Normal') { const [mu, sd, a, b] = v; if (!(sd > 0)) throw new Error('σ must be positive.'); const za = (a - mu) / sd, zb = (b - mu) / sd, inv = q => mu + sd * bisect(z => Phi(z) - q, -10, 10);
            rows = [['P(X < a)', f(Phi(za), 6)], ['P(a < X < b)', '<b>' + f(Phi(zb) - Phi(za), 6) + '</b>'], ['P(X > b)', f(1 - Phi(zb), 6)], ['z-scores of a, b', f(za, 4) + ', ' + f(zb, 4)], ['Percentiles (inverse normal)', '5%: ' + f(inv(.05), 4) + ' &nbsp; 25%: ' + f(inv(.25), 4) + ' &nbsp; 50%: ' + f(inv(.5), 4) + ' &nbsp; 75%: ' + f(inv(.75), 4) + ' &nbsp; 95%: ' + f(inv(.95), 4) + ' &nbsp; 97.5%: ' + f(inv(.975), 4)]]; }
          else if (s.value === 'Binomial') { const [n, pr, k] = v; if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0 || k > n || pr < 0 || pr > 1 || n > 1000) throw new Error('Need whole numbers 0 ≤ k ≤ n ≤ 1000 and 0 ≤ p ≤ 1.'); const pm = i => C(n, i) * pr ** i * (1 - pr) ** (n - i); let cum = 0; for (let i = 0; i <= k; i++) cum += pm(i);
            rows = [['P(X = k)', '<b>' + f(pm(k), 6) + '</b> &nbsp; ' + T('\\binom{n}{k}p^k(1-p)^{n-k}')], ['P(X ≤ k)', f(cum, 6)], ['P(X < k)', f(cum - pm(k), 6)], ['P(X ≥ k)', f(1 - cum + pm(k), 6)], ['P(X > k)', f(1 - cum, 6)], ['Mean, std dev', f(n * pr) + ', ' + f(Math.sqrt(n * pr * (1 - pr)))]]; }
          else if (s.value === 'Poisson') { const [lam, k] = v; if (!(lam > 0) || !Number.isInteger(k) || k < 0 || k > 500) throw new Error('Need λ > 0 and a whole number k ≥ 0.'); const pm = i => Math.exp(-lam + i * Math.log(lam) - math.lgamma(i + 1)); let cum = 0; for (let i = 0; i <= k; i++) cum += pm(i);
            rows = [['P(X = k)', '<b>' + f(pm(k), 6) + '</b> &nbsp; ' + T('\\dfrac{\\lambda^k e^{-\\lambda}}{k!}')], ['P(X ≤ k)', f(cum, 6)], ['P(X > k)', f(1 - cum, 6)], ['Mean = variance', f(lam)]]; }
          else { const [lam, x] = v; if (!(lam > 0) || x < 0) throw new Error('Need λ > 0 and x ≥ 0.'); rows = [['P(X < x)', '<b>' + f(1 - Math.exp(-lam * x), 6) + '</b> &nbsp; ' + T('1 - e^{-\\lambda x}')], ['P(X > x)', f(Math.exp(-lam * x), 6)], ['Mean, std dev', f(1 / lam) + ', ' + f(1 / lam)], ['Median', f(Math.LN2 / lam)]]; }
          M.rows(out, rows);
        } catch (e) { M.err(out, e); }
      };
      const build = () => { box.innerHTML = ''; fs = defs[s.value].map(([l, d]) => M.field(l, String(d), calc, 'small')); fs.forEach(x => box.appendChild(x.el)); calc(); };
      s.input.addEventListener('change', build); build();
    }
  });

  M.calc({
    id: 'inference', title: 'Confidence interval and t-test', cat: ST, desc: 'One-sample confidence interval for a mean and a test against a claimed value.',
    render(el) {
      const xb = M.field('sample mean x̄', '52.3', null, 'small'), sd = M.field('sample std dev s', '6.1', null, 'small'), n = M.field('sample size n', '25', null, 'small'), cl = M.field('confidence %', '95', null, 'small'), mu0 = M.field('claimed mean μ₀', '50', null, 'small'), out = M.out();
      el.append(M.controls(xb, sd, n, cl, mu0), out);
      M.live([xb, sd, n, cl, mu0], out, () => {
        const X = xb.num(), S = sd.num(), N = n.num(), CL = cl.num() / 100, M0 = mu0.num(); if (!(N >= 2) || !(S > 0) || !(CL > 0 && CL < 1)) throw new Error('Need n ≥ 2, s > 0 and a confidence level between 0 and 100.');
        const df = N - 1, se = S / Math.sqrt(N), tc = bisect(t => tcdf(t, df) - (1 + CL) / 2, 0, 200), t = (X - M0) / se, pv = 2 * (1 - tcdf(Math.abs(t), df));
        M.rows(out, [['Standard error', T('\\dfrac{s}{\\sqrt n} = ' + f(se, 6))], ['Critical value', T('t^* = ' + f(tc, 4)) + ' with ' + df + ' degrees of freedom'], ['Margin of error', f(tc * se, 6)],
          [f(CL * 100) + '% confidence interval', '<b>(' + f(X - tc * se, 5) + ', ' + f(X + tc * se, 5) + ')</b>'], ['Test statistic', T('t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n} = ' + f(t, 5))], ['Two-sided p-value', '<b>' + f(pv, 6) + '</b>'],
          ['Conclusion', pv < 1 - CL ? 'p < ' + f(1 - CL) + ': reject the claim that μ = ' + f(M0) + '. The data are unlikely if the claim were true.' : 'p ≥ ' + f(1 - CL) + ': not enough evidence to reject μ = ' + f(M0) + '.']]);
      });
    }
  });

  // ---------- Differential equations ----------
  M.calc({
    id: 'ode1', title: 'First-order ODE solver', cat: DE, desc: "Solve y′ = f(x, y) with Euler, Heun or Runge–Kutta, with a slope field and step table.",
    render(el) {
      const e = M.field("y' = f(x, y) =", 'x - y', null, 'grow'), x0 = M.field('x₀', '0', null, 'small'), y0 = M.field('y(x₀)', '1', null, 'small'), x1 = M.field('solve to x =', '3', null, 'small'), hh = M.field('step h', '0.25', null, 'small');
      const meth = M.select('Method', [['euler', 'Euler'], ['heun', 'Improved Euler (Heun)'], ['rk4', 'Runge–Kutta 4']], 'euler'), out = M.out();
      el.append(M.controls(e, meth), M.controls(x0, y0, x1, hh));
      const p = new M.Plot(el, { height: 340, zoom: true });
      el.append(out);
      let F = () => NaN, pts = [], ref = [];
      p.custom(p => { p.slopes(F); p.path(ref, 'c1', 2.5); p.path(pts, 'c2', 2); if (pts.length < 80) pts.forEach(q => p.dot(q[0], q[1], 'c2', 3)); });
      M.live([e, meth, x0, y0, x1, hh], out, () => {
        parse(e.value); F = M.fn(e.value, ['x', 'y']); const X0 = x0.num(), Y0 = y0.num(), X1 = x1.num(), H = Math.abs(hh.num()) * Math.sign(X1 - X0 || 1), N = Math.round((X1 - X0) / H);
        if (!(N >= 1) || N > 20000) throw new Error('Choose a step size that gives between 1 and 20,000 steps.');
        pts = [[X0, Y0]]; let x = X0, y = Y0;
        for (let i = 0; i < N; i++) {
          if (meth.value === 'euler') y += H * F(x, y);
          else if (meth.value === 'heun') { const k1 = F(x, y), k2 = F(x + H, y + H * k1); y += H * (k1 + k2) / 2; }
          else { const k1 = F(x, y), k2 = F(x + H / 2, y + H * k1 / 2), k3 = F(x + H / 2, y + H * k2 / 2), k4 = F(x + H, y + H * k3); y += H * (k1 + 2 * k2 + 2 * k3 + k4) / 6; }
          x = X0 + (i + 1) * H; pts.push([x, y]); if (!isFinite(y)) break;
        }
        ref = M.rk4(F, X0, Y0, x, Math.max(2000, N * 4)); const tv = ref[ref.length - 1][1];
        const ys = ref.map(q => q[1]).concat(pts.map(q => q[1])).filter(isFinite), lo = Math.min(...ys), hi = Math.max(...ys), w = Math.abs(x - X0);
        p.setView(Math.min(X0, x) - w * .15, Math.max(X0, x) + w * .15, lo - (hi - lo) * .25 - .5, hi + (hi - lo) * .25 + .5);
        const show = pts.length <= 41 ? pts.map((q, i) => [i, q]) : pts.map((q, i) => [i, q]).filter(([i]) => i % Math.ceil(pts.length / 40) === 0 || i === pts.length - 1);
        M.rows(out, [['Equation', T("y' = " + M.toTex(e.value) + ',\\quad y(' + f(X0) + ') = ' + f(Y0))], ['Result', '<b>y(' + f(x) + ') ≈ ' + f(y, 8) + '</b> using ' + N + ' steps (red)'], ['Reference value', f(tv, 8) + ' from a fine Runge–Kutta solve (blue)'], ['Error', f(Math.abs(y - tv), 8)],
          '<div class="tablewrap"><table class="t"><tr><th>n</th><th>xₙ</th><th>yₙ</th><th>slope f(xₙ, yₙ)</th></tr>' + show.map(([i, q]) => '<tr><td>' + i + '</td><td>' + f(q[0], 6) + '</td><td>' + f(q[1], 8) + '</td><td>' + f(F(q[0], q[1]), 6) + '</td></tr>').join('') + '</table></div>']);
      });
    }
  });

  M.calc({
    id: 'ode2', title: 'Second-order linear ODE solver', cat: DE, desc: "Solve ay″ + by′ + cy = g(t) with initial conditions: characteristic roots, exact homogeneous solution and a graph.",
    render(el) {
      const a = M.field('a', '1', null, 'small'), b = M.field('b', '2', null, 'small'), c = M.field('c', '5', null, 'small'), g = M.field('forcing g(t)', '0'), y0 = M.field('y(0)', '1', null, 'small'), v0 = M.field("y'(0)", '0', null, 'small'), out = M.out();
      el.append(M.controls(a, b, c, g), M.controls(y0, v0));
      const p = new M.Plot(el, { height: 300, zoom: true, xmin: -0.5, xmax: 10, ymin: -2, ymax: 2 });
      el.append(out);
      let sol = [];
      p.custom(p => p.path(sol, 'c1', 2.5));
      M.live([a, b, c, g, y0, v0], out, () => {
        const A = a.num(), B = b.num(), C = c.num(), Y0 = y0.num(), V0 = v0.num(); if (A === 0) throw new Error('a must not be 0 for a second-order equation.');
        parse(g.value); const G = M.fn(g.value, ['t']), forced = !/^\s*0*\.?0*\s*$/.test(g.value), n = M.ntex, D = B * B - 4 * A * C;
        sol = M.rk4sys((t, Y) => [Y[1], (G(t) - B * Y[1] - C * Y[0]) / A], 0, [Y0, V0], 20, 4000).map(q => [q[0], q[1][0]]);
        const ys = sol.filter(q => q[0] <= 10).map(q => q[1]), lo = Math.min(...ys), hi = Math.max(...ys); p.setView(-0.5, 10, lo - (hi - lo) * .2 - .3, hi + (hi - lo) * .2 + .3);
        const rows = [['Equation', T((n(A) === '1' ? '' : n(A)) + "y'' + " + n(B) + "y' + " + n(C) + 'y = ' + M.toTex(g.value.replace(/\bt\b/g, 't'))).replace(/\+ -/g, '- ')], ['Characteristic equation', T(n(A) + 'r^2 + ' + n(B) + 'r + ' + n(C) + ' = 0').replace(/\+ -/g, '- ')]];
        let gen, part;
        if (D > 1e-12) { const r1 = (-B + Math.sqrt(D)) / (2 * A), r2 = (-B - Math.sqrt(D)) / (2 * A), c2 = (V0 - r1 * Y0) / (r2 - r1), c1 = Y0 - c2; rows.push(['Roots', T('r = ' + n(r1) + ',\\; ' + n(r2)) + ' (real and distinct)']); gen = 'c_1e^{' + n(r1) + 't} + c_2e^{' + n(r2) + 't}'; part = n(c1) + 'e^{' + n(r1) + 't} + ' + n(c2) + 'e^{' + n(r2) + 't}'; }
        else if (D < -1e-12) { const al = -B / (2 * A), be = Math.sqrt(-D) / (2 * Math.abs(A)), c2 = (V0 - al * Y0) / be; rows.push(['Roots', T('r = ' + n(al) + ' \\pm ' + n(be) + 'i') + ' (complex)']); const ex = al === 0 ? '' : 'e^{' + n(al) + 't}'; gen = ex + '\\left(c_1\\cos ' + n(be) + 't + c_2\\sin ' + n(be) + 't\\right)'; part = ex + '\\left(' + n(Y0) + '\\cos ' + n(be) + 't + ' + n(c2) + '\\sin ' + n(be) + 't\\right)'; }
        else { const r = -B / (2 * A); rows.push(['Roots', T('r = ' + n(r)) + ' (repeated)']); gen = '(c_1 + c_2t)e^{' + n(r) + 't}'; part = '(' + n(Y0) + ' + ' + n(V0 - r * Y0) + 't)e^{' + n(r) + 't}'; }
        rows.push([forced ? 'Homogeneous solution yₕ' : 'General solution', T('y' + (forced ? '_h' : '') + ' = ' + gen)]);
        if (!forced) rows.push(['With your initial conditions', '<b>' + T('y = ' + part).replace(/\+ -/g, '- ') + '</b>']);
        else rows.push(['Forced response', 'The full solution is ' + T('y = y_h + y_p') + '. The graph shows the numerical solution with your initial conditions; find ' + T('y_p') + ' by undetermined coefficients or variation of parameters.']);
        if (A > 0 && B >= 0 && C > 0) rows.push(['As a spring–mass system', B === 0 ? 'undamped' : D < 0 ? 'underdamped' : D === 0 ? 'critically damped' : 'overdamped']);
        rows.push(['Values', 'y(1) = ' + f(sol[200][1], 6) + ', &nbsp; y(5) = ' + f(sol[1000][1], 6) + ', &nbsp; y(10) = ' + f(sol[2000][1], 6)]);
        M.rows(out, rows);
      });
    }
  });

  // Inverse Laplace transform of a proper rational function by partial fractions (handles repeated and complex poles).
  M.ilt = function (src) {
    const rp = M.ratPoly(src);
    const strip = a => { a = a.slice(); while (a.length > 1 && Math.abs(a[0]) < 1e-12) a.shift(); return a; };
    const P = strip(rp.P), Q = strip(rp.Q);
    if (Q.length < 2) throw new Error('F(s) needs s in the denominator.');
    if (P.length >= Q.length) throw new Error('The numerator must have lower degree than the denominator (otherwise the inverse contains impulses).');
    const C = math.complex, add = math.add, mul = math.multiply, div = math.divide, sub = math.subtract;
    const rat = x => { for (let d = 1; d <= 64; d++) { const n = Math.round(x * d); if (Math.abs(x - n / d) < 2e-6) return n / d; } return x; };
    const poles = [];
    M.polyRoots(Q.slice()).map(r => C(r.re, r.im)).forEach(r => {
      const p = poles.find(q => math.abs(sub(q.all[0], r)) < 2e-3 * Math.max(1, math.abs(r)));
      if (p) p.all.push(r); else poles.push({ all: [r] });
    });
    poles.forEach(p => { p.m = p.all.length; const c = div(p.all.reduce((a, b) => add(a, b)), p.m); p.r = C(rat(c.re), rat(c.im)); });
    const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
    const terms = [];
    poles.forEach(p => {
      if (p.r.im < -1e-7) return; // covered by its conjugate
      const m = p.m;
      let a = P.map(c => C(c, 0)); const num = [];
      for (let k = 0; k < m; k++) { if (!a.length) { num.push(C(0, 0)); continue; } let rem = C(0, 0); const q = []; a.forEach(c => { rem = add(mul(rem, p.r), c); q.push(rem); }); num.push(q.pop()); a = q; }
      let den = [C(Q[0], 0)];
      poles.forEach(q => {
        if (q === p) return; const d0 = sub(p.r, q.r);
        for (let k = 0; k < q.m; k++) { const nd = Array.from({ length: Math.min(m, den.length + 1) }, () => C(0, 0)); den.forEach((c, i) => { if (i < nd.length) nd[i] = add(nd[i], mul(c, d0)); if (i + 1 < nd.length) nd[i + 1] = add(nd[i + 1], c); }); den = nd; }
      });
      while (den.length < m) den.push(C(0, 0));
      const g = [];
      for (let k = 0; k < m; k++) { let s = num[k]; for (let j = 0; j < k; j++) s = sub(s, mul(g[j], den[k - j])); g.push(div(s, den[0])); }
      for (let j = 1; j <= m; j++) {
        const c = C(g[m - j]), fj = fact(j - 1), al = p.r.re, be = p.r.im;
        if (Math.abs(be) < 1e-7) terms.push({ k: rat(c.re / fj), p: j - 1, a: al });
        else { terms.push({ k: rat(2 * c.re / fj), p: j - 1, a: al, b: be, trig: 'cos' }); terms.push({ k: rat(-2 * c.im / fj), p: j - 1, a: al, b: be, trig: 'sin' }); }
      }
    });
    const keep = terms.filter(t => Math.abs(t.k) > 1e-8), n = M.ntex;
    const texTerm = t => {
      const parts = [];
      if (t.p) parts.push(t.p === 1 ? 't' : 't^{' + t.p + '}');
      if (Math.abs(t.a) > 1e-9) parts.push('e^{' + (t.a === 1 ? '' : t.a === -1 ? '-' : n(t.a)) + 't}');
      if (t.trig) parts.push('\\' + t.trig + '\\left(' + (t.b === 1 ? '' : n(t.b)) + 't\\right)');
      const mag = n(Math.abs(t.k));
      return (mag === '1' && parts.length ? '' : mag) + parts.join('\\,');
    };
    const tex = keep.map((t, i) => (t.k < 0 ? '-' : i ? '+' : '') + ' ' + texTerm(t)).join(' ').trim() || '0';
    const expr = keep.map(t => '(' + t.k + ')' + (t.p ? '*t^' + t.p : '') + (Math.abs(t.a) > 1e-9 ? '*exp((' + t.a + ')*t)' : '') + (t.trig ? '*' + t.trig + '((' + t.b + ')*t)' : '')).join(' + ') || '0';
    return { tex, expr, maxRe: Math.max(...poles.map(p => p.r.re)), poles };
  };
  // numeric Laplace transform at one value of s
  const lapNum = (F, s) => { const g = u => { const t = u / (1 - u); return Math.exp(-s * t) * F(t) / ((1 - u) * (1 - u)); }; let sum = 0; const N = 12000; for (let i = 0; i < N; i++) { const v = g((i + .5) / N); if (isFinite(v)) sum += v; } return sum / N; };

  M.calc({
    id: 'laplace', title: 'Laplace transform calculator', cat: DE, desc: 'Forward and inverse Laplace transforms, checked numerically, with a graph and reference table.',
    render(el) {
      const ft = M.field('f(t) =', 't^2 * e^(-3t)', null, 'grow'), Fs = M.field('F(s) =', '(s + 1)/(s^2 + 4)', null, 'grow'), out = M.out();
      el.append(M.controls(ft), M.controls(Fs));
      const p = new M.Plot(el, { height: 260, xmin: -0.5, xmax: 10, ymin: -2, ymax: 2, zoom: true });
      el.append(out);
      let inv = null;
      p.custom(p => { if (inv) p._fn({ f: inv, color: 'c1', domain: [0, 1e9] }); });
      const close = (a, b) => Math.abs(a - b) <= 2e-3 * Math.max(1, Math.abs(a), Math.abs(b));
      M.live([ft, Fs], out, () => {
        const rows = []; inv = null;
        if (ft.value.trim()) {
          const src = M.prep(ft.value); parse(src); const fun = M.fn(src, ['t']);
          let shown = false;
          try {
            const r = nerdamer('laplace(' + src + ', t, s)'), text = r.text('fractions'), G = M.fn(text, ['s']);
            // accept only if it matches the defining integral at a few values of s
            if (!/laplace|integrate/.test(text) && [6, 8, 11].every(s => close(G(s), lapNum(fun, s)))) {
              let tex = M.ctex(r.toTeX());
              try { const q = M.ratPoly(text), sg = q.Q[0] < 0 ? -1 : 1, Pn = q.P.map(c => c * sg), Qn = q.Q.map(c => c * sg); const fac = Qn.length > 2 ? M.casChecked('factor(' + Qn.map((c, i) => '(' + c + ')*s^' + (Qn.length - 1 - i)).join('+') + ')', Qn.map((c, i) => '(' + c + ')*s^' + (Qn.length - 1 - i)).join('+'), ['s']) : null; tex = '\\dfrac{' + M.polyTex(Pn, 's') + '}{' + (fac ? fac.tex : M.polyTex(Qn, 's')) + '}'; } catch (e) { /* keep nerdamer's form */ }
              rows.push(['Laplace transform', '<b>' + T('\\mathcal{L}\\{' + M.toTex(src) + '\\} = ' + tex) + '</b>']); shown = true;
            }
          } catch (e) { /* fall through */ }
          if (!shown) { const v = [2, 5, 10].map(s => 'F(' + s + ') ≈ ' + f(lapNum(fun, s), 6)); rows.push(['Laplace transform', 'No verified closed form found. Numeric values from the defining integral: ' + v.join(', &nbsp; ') + '. Try splitting f(t) into table entries.']); }
        }
        if (Fs.value.trim()) {
          const src = M.prep(Fs.value); parse(src);
          const r = M.ilt(src), g = M.fn(r.expr, ['t']), F = M.fn(src, ['s']), s0 = Math.max(0, r.maxRe) + 2;
          if (![s0, s0 + 1.5, s0 + 4].every(s => close(F(s), lapNum(g, s)))) throw new Error('Could not invert this F(s) reliably. Try splitting it into simpler fractions.');
          inv = g;
          rows.push(['Inverse transform', '<b>' + T('\\mathcal{L}^{-1}\\left\\{' + M.toTex(src) + '\\right\\} = ' + r.tex) + '</b>']);
          rows.push(['Poles of F(s)', r.poles.map(q => T(M.ntex(q.r.re) === '0' && Math.abs(q.r.im) > 1e-7 ? M.ntex(q.r.im) + 'i' : M.ntex(q.r.re) + (Math.abs(q.r.im) > 1e-7 ? (q.r.im > 0 ? '+' : '-') + M.ntex(Math.abs(q.r.im)) + 'i' : '')) + (q.m > 1 ? ' (×' + q.m + ')' : '')).join(', ') + '. ' + (r.maxRe < -1e-9 ? 'All in the left half-plane, so f(t) decays to 0.' : r.maxRe > 1e-9 ? 'One lies in the right half-plane, so f(t) grows without bound.' : 'On the imaginary axis: f(t) neither decays nor blows up exponentially.')]);
          rows.push(['Graph', 'The inverse transform f(t) for t ≥ 0.']);
          let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 200; i++) { const y = g(i / 20); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
          if (hi - lo < 1e6) p.setView(-0.5, 10, lo - (hi - lo) * .15 - .2, hi + (hi - lo) * .15 + .2); else p.setView(-0.2, 3, -5, 50);
        } else p.draw();
        rows.push('<div class="tablewrap"><table class="t"><tr><th>f(t)</th><th>F(s)</th></tr>' + [['1', '\\dfrac1s'], ['t^n', '\\dfrac{n!}{s^{n+1}}'], ['e^{at}', '\\dfrac{1}{s-a}'], ['\\sin bt', '\\dfrac{b}{s^2+b^2}'], ['\\cos bt', '\\dfrac{s}{s^2+b^2}'], ['e^{at}f(t)', 'F(s-a)'], ["f'(t)", 'sF(s) - f(0)'], ["f''(t)", "s^2F(s) - sf(0) - f'(0)"], ['u(t-c)f(t-c)', 'e^{-cs}F(s)'], ['\\delta(t-c)', 'e^{-cs}']].map(r => '<tr><td>' + T(r[0]) + '</td><td>' + T(r[1]) + '</td></tr>').join('') + '</table></div>');
        M.rows(out, rows);
      });
    }
  });

  // ---------- Interactive explorers reused from the lessons ----------
  const wrap = (id, title, cat, desc, w) => M.calc({ id, title, cat, desc, render(el) { const d = h('div'); el.append(d); W[w](d); d.classList.add('bare'); } });
  wrap('pemdas', 'Order of operations, step by step', BASIC, 'Type any arithmetic expression and see each step in PEMDAS order.', 'pemdas');
  wrap('polarplot', 'Polar grapher', ALG, 'Plot r = f(θ): roses, cardioids, spirals and your own curves.', 'polar');
  wrap('paramplot', 'Parametric grapher', ALG, 'Plot curves given by x(t) and y(t).', 'parametric');
  wrap('unitcircle', 'Unit circle', GEO, 'Drag around the circle to read sine, cosine and tangent.', 'unitcircle');
  wrap('riemann', 'Riemann sum calculator', CALC, 'Left, right, midpoint and trapezoid sums with a picture.', 'riemann');
  wrap('surface', 'Gradient and level-curve explorer', CALC, 'Color map of f(x, y) with gradient arrows.', 'gradient');
  wrap('transform2', '2×2 matrix transformation visualizer', LA, 'See what a matrix does to the plane, with determinant and eigenvectors.', 'lintransform');
  wrap('normalplot', 'Normal curve area', ST, 'Shade and measure the area under any normal curve.', 'normal');
  wrap('slopefield', 'Slope field plotter', DE, 'Draw the direction field of y′ = f(x, y) and click to add solution curves.', 'slopefield');
  wrap('phase', 'Phase plane plotter', DE, 'Trajectories and classification for the linear system x′ = Ax.', 'phaseplane');
  wrap('spring', 'Spring–mass–damper simulator', DE, 'See how mass, damping and stiffness shape the motion.', 'spring');
})();
