/* Interactive lesson widgets, part 2: calculus, linear algebra, statistics, differential equations. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, W = M.widgets, f3 = x => M.fmt(x, 3), f5 = x => M.fmt(x, 5);
  const check = s => math.parse(M.prep(s));

  W.secant = function (el) {
    M.frame(el, 'Explore: from secant line to tangent line');
    const f = M.field('f(x) =', 'x^2/2', null, 'grow'), a = M.slider('point a', -4, 4, 0.1, 1), hh = M.slider('h', 0.01, 3, 0.01, 2), out = M.out();
    el.append(M.controls(f, a, hh));
    const p = new M.Plot(el, { xmin: -5, xmax: 5, ymin: -2, ymax: 6 });
    el.append(out);
    let F = () => NaN;
    p.fn(x => F(x), 'c1');
    p.custom(p => {
      const A = a.value, H = hh.value, m = (F(A + H) - F(A)) / H, d = (F(A + 1e-5) - F(A - 1e-5)) / 2e-5;
      p._fn({ f: x => F(A) + d * (x - A), color: 'c3', dash: [6, 4], width: 1.5 });
      p._fn({ f: x => F(A) + m * (x - A), color: 'c2', width: 2 });
      p.dot(A, F(A), 'c1', 6); p.dot(A + H, F(A + H), 'c2', 6);
    });
    M.live([f, a, hh], out, () => {
      check(f.value); F = M.fn(f.value); p.draw();
      const A = a.value, H = hh.value, m = (F(A + H) - F(A)) / H, d = (F(A + 1e-5) - F(A - 1e-5)) / 2e-5;
      M.rows(out, [['Secant slope', '\\(\\dfrac{f(a+h)-f(a)}{h} = ' + f5(m) + '\\)'], ['Tangent slope f′(a)', f5(d) + ' (dashed green)'],
        ['Gap', f5(Math.abs(m - d)) + '. Drag \\(h\\) toward 0 and watch the red line settle onto the tangent.']]);
    });
  };

  W.riemann = function (el) {
    M.frame(el, 'Explore: Riemann sums');
    const f = M.field('f(x) =', 'x^2/4 + 1', null, 'grow'), a = M.field('a', '0', null, 'small'), b = M.field('b', '4', null, 'small');
    const n = M.slider('rectangles n', 1, 100, 1, 6), m = M.select('Method', [['l', 'Left'], ['r', 'Right'], ['m', 'Midpoint'], ['t', 'Trapezoid']], 'l'), out = M.out();
    el.append(M.controls(f, a, b), M.controls(n, m));
    const p = new M.Plot(el, { xmin: -1, xmax: 5, ymin: -1, ymax: 6 });
    el.append(out);
    let F = () => NaN, A = 0, B = 1;
    const sample = (x0, x1) => m.value === 'l' ? [F(x0), F(x0)] : m.value === 'r' ? [F(x1), F(x1)] : m.value === 'm' ? [F((x0 + x1) / 2), F((x0 + x1) / 2)] : [F(x0), F(x1)];
    p.custom(p => {
      const N = n.value, dx = (B - A) / N;
      for (let i = 0; i < N; i++) { const x0 = A + i * dx, x1 = x0 + dx, [y0, y1] = sample(x0, x1); p.poly([[x0, 0], [x0, y0], [x1, y1], [x1, 0]], (y0 + y1) >= 0 ? 'c1' : 'c2', 'c1', .25); }
    });
    p.fn(x => F(x), 'c1');
    M.live([f, a, b, n, m], out, () => {
      check(f.value); F = M.fn(f.value); A = a.num(); B = b.num(); p.draw();
      const N = n.value, dx = (B - A) / N; let s = 0;
      for (let i = 0; i < N; i++) { const [y0, y1] = sample(A + i * dx, A + (i + 1) * dx); s += (y0 + y1) / 2 * dx; }
      const ex = M.simpson(F, A, B, 4000);
      M.rows(out, [['Width Δx', f5(dx)], ['Sum with n = ' + N, '<b>' + f5(s) + '</b>'], ['Exact integral', f5(ex)], ['Error', f5(Math.abs(s - ex)) + '. Raise \\(n\\) and the error shrinks toward 0.']]);
    });
  };

  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  W.taylor = function (el) {
    M.frame(el, 'Explore: Taylor polynomials at x = 0');
    const fs = {
      'sin(x)': [Math.sin, n => n % 2 ? (n % 4 === 1 ? 1 : -1) / fact(n) : 0], 'cos(x)': [Math.cos, n => n % 2 ? 0 : (n % 4 === 0 ? 1 : -1) / fact(n)],
      'e^x': [Math.exp, n => 1 / fact(n)], 'ln(1+x)': [x => Math.log(1 + x), n => n ? (n % 2 ? 1 : -1) / n : 0],
      '1/(1-x)': [x => 1 / (1 - x), () => 1], 'arctan(x)': [Math.atan, n => n % 2 ? (n % 4 === 1 ? 1 : -1) / n : 0]
    };
    const s = M.select('f(x)', Object.keys(fs), 'sin(x)'), n = M.slider('degree n', 0, 15, 1, 3), out = M.out();
    el.append(M.controls(s, n));
    const p = new M.Plot(el, { xmin: -8, xmax: 8, ymin: -4, ymax: 4 });
    el.append(out);
    const P = x => { let v = 0; const c = fs[s.value][1]; for (let k = n.value; k >= 0; k--) v = v * x + c(k); return v; };
    p.fn(x => fs[s.value][0](x), 'c1'); p.fn(P, 'c2');
    M.live([s, n], out, () => {
      p.draw(); const c = fs[s.value][1], terms = [];
      for (let k = 0; k <= n.value; k++) {
        const ck = c(k); if (!ck) continue;
        const mag = M.ntex(Math.abs(ck)), xp = k === 0 ? '' : k === 1 ? 'x' : 'x^{' + k + '}';
        terms.push((ck < 0 ? '-' : terms.length ? '+' : '') + (mag === '1' && k ? '' : mag) + xp);
      }
      M.rows(out, [['Blue', '\\(f(x) = ' + M.toTex(s.value) + '\\)'], ['Red', '\\(P_{' + n.value + '}(x) = ' + (terms.join(' ') || '0') + '\\)'],
        ['Notice', /ln|1\/|arctan/.test(s.value) ? 'The match only works for \\(|x| < 1\\): that is the radius of convergence.' : 'More terms extend the match farther from 0. This series converges for every \\(x\\).']]);
    });
  };

  W.series = function (el) {
    M.frame(el, 'Explore: partial sums of a series');
    const S = {
      'Σ 1/n (harmonic)': [n => 1 / n, null, 'Diverges, though very slowly.'], 'Σ 1/n²': [n => 1 / (n * n), Math.PI * Math.PI / 6, 'Converges to π²/6.'],
      'Σ 1/2ⁿ': [n => Math.pow(.5, n), 1, 'Geometric with r = 1/2, converges to 1.'], 'Σ (−1)ⁿ⁺¹/n': [n => (n % 2 ? 1 : -1) / n, Math.LN2, 'Alternating harmonic, converges to ln 2.'],
      'Σ 1/n!': [n => 1 / fact(n), Math.E - 1, 'Converges to e − 1 extremely fast.'], 'Σ 1/√n': [n => 1 / Math.sqrt(n), null, 'p-series with p = 1/2 ≤ 1: diverges.']
    };
    const s = M.select('Series (n starts at 1)', Object.keys(S), 'Σ 1/n²'), N = M.slider('terms N', 1, 200, 1, 20), out = M.out();
    el.append(M.controls(s, N));
    const p = new M.Plot(el, { xmin: -2, xmax: 42, ymin: -0.3, ymax: 2.5, height: 300 });
    el.append(out);
    let pts = [];
    p.custom(p => { const L = S[s.value][1]; if (L != null) p.line(p.xmin, L, p.xmax, L, 'c3', 1.5, [6, 4]); pts.forEach(q => p.dot(q[0], q[1], 'c1', 3)); });
    M.live([s, N], out, () => {
      const a = S[s.value][0]; pts = []; let t = 0;
      for (let i = 1; i <= N.value; i++) { t += a(i); pts.push([i, t]); }
      const ys = pts.map(q => q[1]), lo = Math.min(0, ...ys), hi = Math.max(...ys, S[s.value][1] || 0);
      p.setView(-N.value * 0.05 - 1, N.value * 1.05 + 1, lo - (hi - lo) * 0.1 - 0.05, hi + (hi - lo) * 0.15 + 0.05);
      M.rows(out, [['Partial sum S_N', '<b>' + M.fmt(t, 8) + '</b>'], ['Limit', S[s.value][1] == null ? 'none' : M.fmt(S[s.value][1], 8) + ' (dashed line)'], ['Verdict', S[s.value][2]]]);
    });
  };

  W.gradient = function (el) {
    M.frame(el, 'Explore: a surface z = f(x, y), its level colors and gradient (click a point)');
    const f = M.field('f(x, y) =', 'x^2 - y^2 + x*y/2', null, 'grow'), out = M.out();
    const s = M.select('Preset', [['x^2 - y^2 + x*y/2', 'Saddle'], ['x^2 + y^2', 'Bowl'], ['sin(x)*cos(y)', 'Egg carton'], ['x*exp(-(x^2+y^2)/4)', 'Hill and valley'], ['4 - x^2/2 - y^2', 'Dome']], 'x^2 - y^2 + x*y/2', v => { f.value = v; run(); });
    el.append(M.controls(f, s));
    let F = () => NaN, pt = [1, 1];
    const g = (x, y) => [(F(x + 1e-4, y) - F(x - 1e-4, y)) / 2e-4, (F(x, y + 1e-4) - F(x, y - 1e-4)) / 2e-4];
    const p = new M.Plot(el, { xmin: -4, xmax: 4, ymin: -3, ymax: 3, equal: true, height: 380, pan: false, buttons: false, onClick: (x, y) => { pt = [x, y]; run(); } });
    el.append(out);
    p.custom(p => {
      const ctx = p.ctx, nx = 64, ny = Math.round(64 * p.H / p.W), cw = p.W / nx, ch = p.H / ny, v = [];
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const z = F(p.wx((i + .5) * cw), p.wy((j + .5) * ch)); v.push(z); if (isFinite(z)) { lo = Math.min(lo, z); hi = Math.max(hi, z); } }
      ctx.globalAlpha = .8;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const z = v[i * ny + j]; if (!isFinite(z)) continue;
        const t = hi > lo ? (z - lo) / (hi - lo) : .5, band = Math.floor(t * 12) / 12;
        ctx.fillStyle = 'hsl(' + (250 - 250 * band) + ',70%,' + (38 + 22 * band) + '%)'; ctx.fillRect(i * cw, j * ch, cw + 1, ch + 1);
      }
      ctx.globalAlpha = 1;
      for (let x = Math.ceil(p.xmin); x <= p.xmax; x++) for (let y = Math.ceil(p.ymin); y <= p.ymax; y++) {
        const [gx, gy] = g(x, y), L = Math.hypot(gx, gy); if (!isFinite(L) || L < 1e-9) continue;
        const k = 0.42 * Math.min(1, L / 2) / L; p.arrow(x, y, x + gx * k, y + gy * k, '#ffffff', 1.4);
      }
      const [gx, gy] = g(pt[0], pt[1]); p.arrow(pt[0], pt[1], pt[0] + gx / 2, pt[1] + gy / 2, '#000000', 3); p.dot(pt[0], pt[1], '#ffffff', 5);
    });
    const run = M.live([f], out, () => {
      check(f.value); F = M.fn(f.value, ['x', 'y']); p.draw();
      const [gx, gy] = g(pt[0], pt[1]);
      let fx = '', fy = '';
      try { fx = M.diff(f.value, 'x').toTex(); fy = M.diff(f.value, 'y').toTex(); } catch (e) { /* numeric only */ }
      M.rows(out, [['Point', '(' + f3(pt[0]) + ', ' + f3(pt[1]) + '), &nbsp; f = ' + f3(F(pt[0], pt[1]))],
        fx && ['Partials', '\\(f_x = ' + fx + ',\\quad f_y = ' + fy + '\\)'],
        ['Gradient ∇f', '\\(\\langle ' + f3(gx) + ', ' + f3(gy) + '\\rangle\\), length ' + f3(Math.hypot(gx, gy))],
        ['Meaning', 'Warm colors are high, cool colors low. Arrows point uphill, perpendicular to the color bands (level curves).']]);
    });
  };

  W.lintransform = function (el) {
    M.frame(el, 'Explore: a 2×2 matrix as a transformation');
    const s = [['a', 2], ['b', 1], ['c', 1], ['d', 2]].map(([l, v]) => M.slider(l, -3, 3, 0.1, v)), out = M.out();
    el.append(M.controls(...s));
    const p = new M.Plot(el, { xmin: -6, xmax: 6, ymin: -4, ymax: 4, equal: true, height: 380 });
    el.append(out);
    const eig = (a, b, c, d) => { const tr = a + d, det = a * d - b * c, D = tr * tr - 4 * det; return { tr, det, D, l: D >= 0 ? [(tr + Math.sqrt(D)) / 2, (tr - Math.sqrt(D)) / 2] : null }; };
    p.custom(p => {
      const [a, b, c, d] = s.map(x => x.value), T = (x, y) => [a * x + b * y, c * x + d * y];
      for (let i = -6; i <= 6; i++) { p.line(...T(i, -6), ...T(i, 6), 'c5', 1); p.line(...T(-6, i), ...T(6, i), 'c5', 1); }
      p.poly([[0, 0], T(1, 0), T(1, 1), T(0, 1)], 'c4', 'c4', .35);
      const e = eig(a, b, c, d);
      if (e.l) e.l.forEach(l => { let v = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : (Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1]); const L = Math.hypot(...v) || 1; p.line(-9 * v[0] / L, -9 * v[1] / L, 9 * v[0] / L, 9 * v[1] / L, 'c6', 1.5, [6, 4]); });
      p.arrow(0, 0, ...T(1, 0), 'c2', 3); p.arrow(0, 0, ...T(0, 1), 'c3', 3);
    });
    M.live(s, out, () => {
      p.draw(); const [a, b, c, d] = s.map(x => x.value), e = eig(a, b, c, d);
      M.rows(out, [['Matrix', '\\(A = \\begin{bmatrix}' + f3(a) + '&' + f3(b) + '\\\\' + f3(c) + '&' + f3(d) + '\\end{bmatrix}\\) &nbsp; columns are where \\(\\mathbf{i}\\) (red) and \\(\\mathbf{j}\\) (green) land'],
        ['Determinant', f3(e.det) + ' = area of the shaded image of the unit square' + (e.det < 0 ? ' (negative: orientation flipped)' : Math.abs(e.det) < 1e-9 ? ' (plane collapsed to a line: not invertible)' : '')],
        ['Eigenvalues', e.l ? '\\(\\lambda = ' + f3(e.l[0]) + ',\\; ' + f3(e.l[1]) + '\\). Dashed lines are eigenvector directions: vectors there only stretch.' : '\\(\\lambda = ' + f3(e.tr / 2) + ' \\pm ' + f3(Math.sqrt(-e.D) / 2) + 'i\\). Complex: the map rotates, so no real direction is preserved.']]);
    });
  };

  const Phi = z => 0.5 * (1 + math.erf(z / Math.SQRT2));
  M.normcdf = Phi;
  W.normal = function (el) {
    M.frame(el, 'Explore: the normal distribution');
    const mu = M.slider('mean μ', -5, 5, 0.1, 0), sd = M.slider('std dev σ', 0.2, 4, 0.1, 1), a = M.slider('from a', -10, 10, 0.1, -1), b = M.slider('to b', -10, 10, 0.1, 1), out = M.out();
    el.append(M.controls(mu, sd, a, b));
    const p = new M.Plot(el, { xmin: -10, xmax: 10, ymin: -0.05, ymax: 0.5, height: 300 });
    el.append(out);
    const pdf = x => Math.exp(-0.5 * ((x - mu.value) / sd.value) ** 2) / (sd.value * Math.sqrt(2 * Math.PI));
    p.custom(p => { const lo = Math.min(a.value, b.value), hi = Math.max(a.value, b.value); if (hi > lo) p.area(pdf, lo, hi, 'c1', .35); });
    p.fn(pdf, 'c1');
    M.live([mu, sd, a, b], out, () => {
      p.draw(); const lo = Math.min(a.value, b.value), hi = Math.max(a.value, b.value), z1 = (lo - mu.value) / sd.value, z2 = (hi - mu.value) / sd.value;
      M.rows(out, [['P(' + f3(lo) + ' < X < ' + f3(hi) + ')', '<b>' + M.fmt(Phi(z2) - Phi(z1), 4) + '</b> (shaded area)'], ['z-scores', '\\(z = \\frac{x-\\mu}{\\sigma}\\): ' + f3(z1) + ' and ' + f3(z2)],
        ['68–95–99.7 rule', 'About 68% of values fall within 1σ of the mean, 95% within 2σ, 99.7% within 3σ.']]);
    });
  };

  const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  M.choose = choose;
  W.binomial = function (el) {
    M.frame(el, 'Explore: the binomial distribution');
    const n = M.slider('trials n', 1, 40, 1, 10), pr = M.slider('success prob p', 0, 1, 0.01, 0.5), k = M.slider('k', 0, 40, 1, 5), out = M.out();
    el.append(M.controls(n, pr, k));
    const p = new M.Plot(el, { xmin: -1, xmax: 11, ymin: -0.02, ymax: 0.4, height: 300, pan: false, buttons: false });
    el.append(out);
    const pmf = i => choose(n.value, i) * Math.pow(pr.value, i) * Math.pow(1 - pr.value, n.value - i);
    p.custom(p => { for (let i = 0; i <= n.value; i++) { const y = pmf(i); p.poly([[i - .4, 0], [i - .4, y], [i + .4, y], [i + .4, 0]], i === k.value ? 'c2' : 'c1', null, i === k.value ? .9 : .55); } });
    M.live([n, pr, k], out, () => {
      if (k.value > n.value) k.value = n.value;
      let mx = 0, cum = 0; for (let i = 0; i <= n.value; i++) { mx = Math.max(mx, pmf(i)); if (i <= k.value) cum += pmf(i); }
      p.setView(-1, n.value + 1, -mx * 0.06, mx * 1.15);
      M.rows(out, [['P(X = ' + k.value + ')', '\\(\\binom{' + n.value + '}{' + k.value + '}p^{' + k.value + '}(1-p)^{' + (n.value - k.value) + '} = \\)<b>' + M.fmt(pmf(k.value), 5) + '</b>'], ['P(X ≤ ' + k.value + ')', M.fmt(cum, 5)],
        ['Mean, std dev', '\\(np = ' + f3(n.value * pr.value) + ',\\quad \\sqrt{np(1-p)} = ' + f3(Math.sqrt(n.value * pr.value * (1 - pr.value))) + '\\)']]);
    });
  };

  W.coinflip = function (el) {
    M.frame(el, 'Explore: the law of large numbers');
    const pr = M.slider('P(heads)', 0.05, 0.95, 0.05, 0.5), out = M.out();
    let heads = 0, total = 0, pts = [];
    const flip = k => { for (let i = 0; i < k; i++) { total++; if (Math.random() < pr.value) heads++; if (total < 400 || total % Math.ceil(total / 400) === 0) pts.push([total, heads / total]); } show(); };
    el.append(M.controls(pr, M.btn('Flip 1', () => flip(1), 'ghost'), M.btn('Flip 10', () => flip(10), 'ghost'), M.btn('Flip 100', () => flip(100)), M.btn('Flip 1000', () => flip(1000)), M.btn('Reset', () => { heads = total = 0; pts = []; show(); }, 'ghost')));
    const p = new M.Plot(el, { xmin: 0, xmax: 50, ymin: -0.05, ymax: 1.05, height: 280, pan: false, buttons: false });
    el.append(out);
    p.custom(p => { p.line(p.xmin, pr.value, p.xmax, pr.value, 'c3', 1.5, [6, 4]); p.path(pts, 'c1', 1.8); });
    const show = () => {
      p.setView(-Math.max(50, total) * 0.03, Math.max(50, total) * 1.03, -0.08, 1.08);
      M.rows(out, [['Flips', total], ['Heads', heads + (total ? ' (' + M.fmt(100 * heads / total, 2) + '%)' : '')], ['Idea', 'Short runs bounce around, but the running proportion closes in on the true probability (dashed) as the number of trials grows.']]);
    };
    pr.input.addEventListener('input', () => { heads = total = 0; pts = []; show(); });
    show();
  };

  W.slopefield = function (el) {
    M.frame(el, "Explore: slope fields. Click anywhere to launch a solution curve");
    const presets = [['x - y', "y' = x − y"], ['y*(1 - y/3)', "Logistic  y' = y(1 − y/3)"], ['-x/y', "Circles  y' = −x/y"], ['sin(x)*y', "y' = y sin x"], ['y', "Growth  y' = y"], ['x^2 - y^2', "y' = x² − y²"], ['cos(x) - y/2', "y' = cos x − y/2"]];
    const f = M.field("y' = f(x, y) =", 'x - y', null, 'grow'), out = M.out();
    let F = () => NaN, curves = [[0, 1]];
    const s = M.select('Preset', presets, 'x - y', v => { f.value = v; curves = [[0, 1]]; run(); });
    el.append(M.controls(f, s, M.btn('Clear curves', () => { curves = []; run(); }, 'ghost')));
    const p = new M.Plot(el, { xmin: -6, xmax: 6, ymin: -4, ymax: 4, height: 380, onClick: (x, y) => { curves.push([x, y]); run(); } });
    el.append(out);
    p.custom(p => {
      p.slopes(F);
      curves.forEach((c, i) => {
        const col = 'c' + (i % 6 + 1);
        p.path(M.rk4(F, c[0], c[1], p.xmax + 1, 600), col, 2.2); p.path(M.rk4(F, c[0], c[1], p.xmin - 1, 600), col, 2.2); p.dot(c[0], c[1], col, 4.5);
      });
    });
    const run = M.live([f], out, () => {
      check(f.value); F = M.fn(f.value, ['x', 'y']); p.draw();
      M.rows(out, [['Equation', "\\(y' = " + M.toTex(f.value) + '\\)'], ['Reading it', 'Each dash shows the slope a solution must have at that point. A solution curve follows the dashes like a leaf in a current. Different starting points (initial conditions) give different curves.']]);
    });
  };

  W.euler = function (el) {
    M.frame(el, "Explore: Euler's method vs. the true solution");
    const odes = { "y' = y": (x, y) => y, "y' = x - y": (x, y) => x - y, "y' = -2*x*y": (x, y) => -2 * x * y, "y' = y*(2 - y)": (x, y) => y * (2 - y), "y' = cos(x) + y/4": (x, y) => Math.cos(x) + y / 4 };
    const s = M.select('Equation', Object.keys(odes), "y' = x - y"), hh = M.slider('step size h', 0.05, 1, 0.05, 0.5), y0 = M.slider('y(0)', -2, 3, 0.25, 1), out = M.out();
    el.append(M.controls(s, hh, y0));
    const p = new M.Plot(el, { xmin: -0.5, xmax: 4.5, ymin: -2, ymax: 6, height: 320 });
    el.append(out);
    let eu = [];
    p.custom(p => { p.path(M.rk4(odes[s.value], 0, y0.value, 4, 800), 'c1', 2.5); p.path(eu, 'c2', 2); eu.forEach(q => p.dot(q[0], q[1], 'c2', 3)); });
    M.live([s, hh, y0], out, () => {
      const F = odes[s.value]; eu = [[0, y0.value]]; let x = 0, y = y0.value;
      const N = Math.round(4 / hh.value);
      for (let i = 0; i < N; i++) { y += hh.value * F(x, y); x += hh.value; eu.push([x, y]); }
      p.draw(); const tr = M.rk4(F, 0, y0.value, x, 2000), exact = tr[tr.length - 1][1];
      M.rows(out, [['Rule', '\\(y_{n+1} = y_n + h\\,f(x_n, y_n)\\): walk along the tangent line for a step of width \\(h\\), then re-aim.'],
        ['Euler at x = ' + f3(x), f5(y) + ' in ' + N + ' steps (red)'], ['True value', f5(exact) + ' (blue)'], ['Error', f5(Math.abs(y - exact)) + '. Halving \\(h\\) roughly halves the error: Euler is a first-order method.']]);
    });
  };

  W.spring = function (el) {
    M.frame(el, 'Explore: a mass on a spring, m·x″ + c·x′ + k·x = 0');
    const m = M.slider('mass m', 0.2, 5, 0.1, 1), c = M.slider('damping c', 0, 8, 0.1, 0.6), k = M.slider('spring k', 0.2, 10, 0.1, 4), x0 = M.slider('x(0)', -3, 3, 0.25, 2), v0 = M.slider('x′(0)', -5, 5, 0.25, 0), out = M.out();
    el.append(M.controls(m, c, k), M.controls(x0, v0));
    const p = new M.Plot(el, { xmin: -0.5, xmax: 20, ymin: -3.5, ymax: 3.5, height: 300 });
    el.append(out);
    p.custom(p => {
      const sol = M.rk4sys((t, Y) => [Y[1], -(c.value * Y[1] + k.value * Y[0]) / m.value], 0, [x0.value, v0.value], Math.max(20, p.xmax), 2500);
      p.path(sol.map(q => [q[0], q[1][0]]), 'c1', 2.4);
    });
    M.live([m, c, k, x0, v0], out, () => {
      p.draw(); const D = c.value * c.value - 4 * m.value * k.value, re = -c.value / (2 * m.value);
      const kind = c.value === 0 ? 'Undamped: oscillates forever' : D < 0 ? 'Underdamped: oscillates while decaying' : Math.abs(D) < 1e-9 ? 'Critically damped: fastest return with no oscillation' : 'Overdamped: slow return, no oscillation';
      M.rows(out, [['Characteristic eq.', '\\(' + f3(m.value) + 'r^2 + ' + f3(c.value) + 'r + ' + f3(k.value) + ' = 0\\)'],
        ['Roots', D < 0 ? '\\(r = ' + f3(re) + ' \\pm ' + f3(Math.sqrt(-D) / (2 * m.value)) + 'i\\)' : '\\(r = ' + f3(re + Math.sqrt(D) / (2 * m.value)) + ',\\; ' + f3(re - Math.sqrt(D) / (2 * m.value)) + '\\)'],
        ['Discriminant c² − 4mk', f3(D)], ['Behavior', '<b>' + kind + '</b>'],
        D < 0 && ['Period', f3(2 * Math.PI / (Math.sqrt(-D) / (2 * m.value))) + ' time units']]);
    });
  };

  W.phaseplane = function (el) {
    M.frame(el, "Explore: phase plane for x′ = Ax. Click to launch a trajectory");
    const s = [['a', 0], ['b', 1], ['c', -2], ['d', -0.5]].map(([l, v]) => M.slider(l, -3, 3, 0.1, v)), out = M.out();
    let starts = [[2, 2], [-2, 1]];
    el.append(M.controls(...s, M.btn('Clear', () => { starts = []; run(); }, 'ghost')));
    const p = new M.Plot(el, { xmin: -5, xmax: 5, ymin: -3.5, ymax: 3.5, equal: true, height: 380, onClick: (x, y) => { starts.push([x, y]); run(); } });
    el.append(out);
    p.custom(p => {
      const [a, b, c, d] = s.map(x => x.value), F = (t, Y) => [a * Y[0] + b * Y[1], c * Y[0] + d * Y[1]];
      const st = (p.xmax - p.xmin) / 20;
      for (let x = Math.ceil(p.xmin / st) * st; x <= p.xmax; x += st) for (let y = Math.ceil(p.ymin / st) * st; y <= p.ymax; y += st) {
        const v = F(0, [x, y]), L = Math.hypot(v[0], v[1]); if (L < 1e-9) continue;
        p.arrow(x - v[0] / L * st * .3, y - v[1] / L * st * .3, x + v[0] / L * st * .3, y + v[1] / L * st * .3, 'muted', 1);
      }
      starts.forEach((q, i) => {
        const col = 'c' + (i % 6 + 1);
        p.path(M.rk4sys(F, 0, q, 12, 1500).map(r => r[1]), col, 2.3); p.path(M.rk4sys(F, 0, q, -12, 1500).map(r => r[1]), col, 1.2, [4, 4]); p.dot(q[0], q[1], col, 4.5);
      });
    });
    const run = M.live(s, out, () => {
      p.draw(); const [a, b, c, d] = s.map(x => x.value), tr = a + d, det = a * d - b * c, D = tr * tr - 4 * det;
      let kind;
      if (Math.abs(det) < 1e-9) kind = 'Degenerate (a zero eigenvalue): a whole line of equilibria';
      else if (det < 0) kind = 'Saddle (unstable): eigenvalues have opposite signs';
      else if (D >= 0) kind = (tr < 0 ? 'Stable node (sink)' : 'Unstable node (source)') + ': two real eigenvalues of the same sign';
      else kind = Math.abs(tr) < 1e-9 ? 'Center: closed orbits, pure imaginary eigenvalues' : (tr < 0 ? 'Stable spiral (spiral sink)' : 'Unstable spiral (spiral source)') + ': complex eigenvalues';
      M.rows(out, [['System', "\\(x' = " + f3(a) + 'x + ' + f3(b) + "y,\\quad y' = " + f3(c) + 'x + ' + f3(d) + 'y\\)'], ['Trace, determinant', f3(tr) + ', ' + f3(det)],
        ['Eigenvalues', D >= 0 ? '\\(' + f3((tr + Math.sqrt(D)) / 2) + ',\\; ' + f3((tr - Math.sqrt(D)) / 2) + '\\)' : '\\(' + f3(tr / 2) + ' \\pm ' + f3(Math.sqrt(-D) / 2) + 'i\\)'], ['Equilibrium at origin', '<b>' + kind + '</b>'],
        ['Legend', 'Solid curves run forward in time, dashed run backward.']]);
    });
  };
})();
