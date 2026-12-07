/* Calculators, part 1: basic, algebra, geometry and trigonometry. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, f = (x, d) => M.fmt(x, d == null ? 6 : d), T = s => '\\(' + s + '\\)';
  const BASIC = 'Arithmetic & everyday', ALG = 'Algebra', GEO = 'Geometry & trigonometry';

  // ---------- Scientific ----------
  M.calc({
    id: 'scientific', title: 'Scientific calculator', cat: BASIC, desc: 'Expressions, trig, logs, powers, factorials and constants.',
    render(el) {
      let ans = 0, deg = false; const hist = [];
      const inp = h('input', { type: 'text', class: 'mono big', placeholder: 'e.g. 2^10 + sqrt(144) / sin(pi/6)', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Expression' });
      const out = M.out(), hbox = h('div', { class: 'history' });
      const mode = M.btn('RAD', () => { deg = !deg; mode.textContent = deg ? 'DEG' : 'RAD'; preview(); }, 'ghost sm');
      const scope = () => {
        const s = { ans, Ans: ans };
        if (deg) { const k = Math.PI / 180; ['sin', 'cos', 'tan'].forEach(n => s[n] = x => Math[n](x * k)); ['asin', 'acos', 'atan'].forEach(n => s[n] = x => Math[n](x) / k); }
        return s;
      };
      // In this calculator log( means base 10 and ln( means natural log, like a handheld.
      const prepKeep = () => math.evaluate(M.prep(inp.value.replace(/\blog\s*\(/g, 'log10(')), scope());
      const fmtR = r => typeof r === 'function' ? 'function' : math.format(r, { precision: 12 });
      const preview = () => {
        if (!inp.value.trim()) { out.innerHTML = '<span class="hint">Type an expression or use the keys. Press Enter or = to keep the result as <b>ans</b>.</span>'; return; }
        try { out.innerHTML = '<span class="big">= ' + M.esc(fmtR(prepKeep())) + '</span>'; } catch (e) { out.innerHTML = '<span class="hint">…</span>'; }
      };
      const commit = () => {
        try {
          const r = prepKeep(); if (typeof r === 'number' || (r && r.isComplex)) ans = r;
          hist.unshift([inp.value, fmtR(r)]); hbox.innerHTML = '';
          hist.slice(0, 30).forEach(([e, v]) => hbox.appendChild(h('div', { onclick: () => { inp.value = e; preview(); inp.focus(); } }, e + ' = ' + v)));
          out.innerHTML = '<span class="big">= ' + M.esc(fmtR(r)) + '</span>';
        } catch (e) { M.err(out, e); }
      };
      const ins = t => { const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e2 = inp.selectionEnd == null ? s : inp.selectionEnd; inp.value = inp.value.slice(0, s) + t + inp.value.slice(e2); const p = s + t.length; inp.focus(); inp.setSelectionRange(p, p); preview(); };
      const keys = ['sin(', 'cos(', 'tan(', '(', ')', '⌫', 'asin(', 'acos(', 'atan(', '^', 'sqrt(', 'C', 'ln(', 'log(', '7', '8', '9', '/', 'pi', 'e', '4', '5', '6', '*',
        'x²|^2', '1/x|^(-1)', '1', '2', '3', '-', '!', 'abs(', '0', '.', 'ans', '+', 'nCr|combinations(', 'nPr|permutations(', 'mod| mod ', 'EE|e', ',', '='];
      const pad = h('div', { class: 'keypad' }, keys.map(k => {
        const [lab, val] = k.split('|'), v = val == null ? lab : val;
        const cls = /^[0-9.]$/.test(lab) ? '' : lab === '=' ? 'eq' : 'op';
        return h('button', { type: 'button', class: cls, onclick: () => lab === '=' ? commit() : lab === 'C' ? (inp.value = '', preview(), inp.focus()) : lab === '⌫' ? (inp.value = inp.value.slice(0, -1), preview(), inp.focus()) : ins(v) }, lab.replace('(', ''));
      }));
      inp.addEventListener('input', preview);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });
      el.append(h('div', { class: 'controls' }, h('label', { class: 'ctl grow' }, inp), mode), out, pad, hbox,
        h('p', { class: 'hint' }, 'log is base 10, ln is natural log. Also available: exp, cbrt, nthRoot(x, n), floor, ceil, round, gcd, lcm, sinh, cosh, tanh, i for complex numbers.'));
      preview();
    }
  });

  // ---------- Fractions ----------
  const parseFrac = s => {
    s = String(s).trim(); const m = s.match(/^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) return math.fraction((m[1] ? -1 : 1) * (+m[2] * +m[4] + +m[3]), +m[4]);
    return math.fraction(math.evaluate(M.prep(s).replace(/(\d+(?:\.\d+)?)/g, 'fraction("$1")')));
  };
  const fracOut = fr => {
    const n = Number(fr.s) * Number(fr.n), d = Number(fr.d), w = Math.trunc(n / d), r = Math.abs(n % d);
    return [['Fraction', T(M.fracTex(n, d))], d !== 1 && Math.abs(n) > d && ['Mixed number', T((w === 0 && n < 0 ? '-' : '') + (w || '') + '\\tfrac{' + r + '}{' + d + '}')], ['Decimal', f(n / d, 10)], ['Percent', f(100 * n / d, 6) + '%']];
  };
  M.calc({
    id: 'fraction', title: 'Fraction calculator', cat: BASIC, desc: 'Add, subtract, multiply, divide and simplify fractions and mixed numbers.',
    render(el) {
      const a = M.field('First', '2 1/3'), op = M.select('Operation', [['+', '+'], ['-', '−'], ['*', '×'], ['/', '÷']], '+'), b = M.field('Second', '5/6'), out = M.out();
      el.append(M.controls(a, op, b), out, h('p', { class: 'hint' }, 'Enter fractions like 3/4, mixed numbers like 2 1/3, decimals like 0.125, or whole numbers.'));
      M.live([a, op, b], out, () => {
        const A = parseFrac(a.value), B = parseFrac(b.value), o = op.value;
        const R = o === '+' ? math.add(A, B) : o === '-' ? math.subtract(A, B) : o === '*' ? math.multiply(A, B) : math.divide(A, B);
        const an = Number(A.s) * Number(A.n), ad = Number(A.d), bn = Number(B.s) * Number(B.n), bd = Number(B.d), L = M.lcm(ad, bd), ft = (n, d) => '\\frac{' + n + '}{' + d + '}';
        let steps;
        if (o === '+' || o === '-') steps = ft(an, ad) + o + ft(bn, bd) + ' = ' + ft(an * (L / ad), L) + o + ft(bn * (L / bd), L) + ' = ' + ft(an * (L / ad) + (o === '+' ? 1 : -1) * bn * (L / bd), L);
        else if (o === '*') steps = ft(an, ad) + '\\times' + ft(bn, bd) + ' = ' + ft(an * bn, ad * bd);
        else steps = ft(an, ad) + '\\div' + ft(bn, bd) + ' = ' + ft(an, ad) + '\\times' + ft(bd, bn) + ' = ' + ft(an * bd, ad * bn);
        M.rows(out, [['Work', T(steps)]].concat(fracOut(R)));
      });
    }
  });

  M.calc({
    id: 'percent', title: 'Percent calculator', cat: BASIC, desc: 'Percent of a number, percent change, and reverse percentages.',
    render(el) {
      const x = M.field('X', '15'), y = M.field('Y', '80'), out = M.out();
      el.append(M.controls(x, y), out);
      M.live([x, y], out, () => {
        const X = x.num(), Y = y.num();
        M.rows(out, [['X% of Y', f(X * Y / 100)], ['X is what % of Y', f(100 * X / Y) + '%'], ['Change from X to Y', (Y >= X ? '+' : '') + f(100 * (Y - X) / X) + '%'],
          ['Y increased by X%', f(Y * (1 + X / 100))], ['Y decreased by X%', f(Y * (1 - X / 100))], ['Y is X% of what', f(100 * Y / X)], ['X as a fraction of Y', (M.frac(X / Y) ? T(M.ntex(X / Y)) : f(X / Y))]]);
      });
    }
  });

  const factorize = n => { const out = []; for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); } if (n > 1) out.push([n, 1]); return out; };
  M.calc({
    id: 'factors', title: 'Factors, primes, GCD and LCM', cat: BASIC, desc: 'Prime factorization, divisors, greatest common factor and least common multiple.',
    render(el) {
      const a = M.field('Whole numbers (one or more, separated by commas)', '84, 126', null, 'grow'), out = M.out();
      el.append(M.controls(a), out);
      M.live([a], out, () => {
        const ns = a.value.split(/[,\s]+/).filter(Boolean).map(s => { const v = M.num(s); if (!Number.isInteger(v) || v < 1 || v > 1e13) throw new Error('Use whole numbers from 1 to 10,000,000,000,000.'); return v; });
        if (!ns.length) throw new Error('Enter a whole number.');
        const rows = [];
        ns.forEach(n => {
          const fz = factorize(n), prime = fz.length === 1 && fz[0][1] === 1;
          rows.push([String(n), n === 1 ? '1 is neither prime nor composite' : prime ? '<b>prime</b>' : T(fz.map(([p, e]) => p + (e > 1 ? '^{' + e + '}' : '')).join(' \\cdot '))]);
          if (n <= 1e9) { const d = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { d.push(i); if (i * i !== n) d.push(n / i); } d.sort((p, q) => p - q); rows.push(['Divisors (' + d.length + ')', d.length > 200 ? d.slice(0, 200).join(', ') + ', …' : d.join(', ')]); }
        });
        if (ns.length > 1) { rows.push(['GCD (GCF)', '<b>' + ns.reduce(M.gcd) + '</b>']); rows.push(['LCM', '<b>' + ns.reduce(M.lcm) + '</b>']); }
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'base', title: 'Number base converter', cat: BASIC, desc: 'Convert between binary, octal, decimal, hexadecimal and any base from 2 to 36.',
    render(el) {
      const v = M.field('Number', '255'), from = M.field('From base', '10', null, 'small'), to = M.field('Custom base', '7', null, 'small'), out = M.out();
      el.append(M.controls(v, from, to), out);
      M.live([v, from, to], out, () => {
        const b = from.num(), tb = to.num(), s = v.value.trim().toLowerCase(), neg = s.startsWith('-'), body = neg ? s.slice(1) : s;
        if (![b, tb].every(x => Number.isInteger(x) && x >= 2 && x <= 36)) throw new Error('Bases must be whole numbers from 2 to 36.');
        if (!body || [...body].some(ch => { const d = parseInt(ch, 36); return isNaN(d) || d >= b; })) throw new Error('"' + v.value + '" is not a valid base-' + b + ' whole number.');
        let n = 0n; for (const ch of body) n = n * BigInt(b) + BigInt(parseInt(ch, 36));
        const show = base => (neg ? '-' : '') + n.toString(base).toUpperCase();
        M.rows(out, [['Decimal (10)', show(10)], ['Binary (2)', show(2)], ['Octal (8)', show(8)], ['Hexadecimal (16)', show(16)], ['Base ' + tb, show(tb)]]);
      });
    }
  });

  const UNITS = {
    Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, 'μm': 1e-6, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, 'nautical mi': 1852 },
    Mass: { kg: 1, g: 0.001, mg: 1e-6, 'metric ton': 1000, lb: 0.45359237, oz: 0.028349523125, 'US ton': 907.18474, slug: 14.59390294 },
    Area: { 'm²': 1, 'km²': 1e6, 'cm²': 1e-4, hectare: 1e4, 'in²': 0.00064516, 'ft²': 0.09290304, 'yd²': 0.83612736, acre: 4046.8564224, 'mi²': 2589988.110336 },
    Volume: { L: 1, mL: 0.001, 'm³': 1000, 'cm³': 0.001, 'US gal': 3.785411784, 'US qt': 0.946352946, 'US pt': 0.473176473, 'US cup': 0.2365882365, 'US fl oz': 0.0295735295625, tbsp: 0.01478676478125, tsp: 0.00492892159375, 'ft³': 28.316846592, 'in³': 0.016387064 },
    Speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, 'ft/s': 0.3048, knot: 0.514444444 },
    Time: { s: 1, ms: 0.001, min: 60, h: 3600, day: 86400, week: 604800, 'year (365 d)': 31536000 },
    Angle: { degree: Math.PI / 180, radian: 1, gradian: Math.PI / 200, revolution: 2 * Math.PI, arcminute: Math.PI / 10800 },
    Energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.05585262, 'ft·lb': 1.3558179483 },
    Pressure: { Pa: 1, kPa: 1000, bar: 1e5, atm: 101325, psi: 6894.757293168, mmHg: 133.322387415 },
    Flow: { 'm³/s': 1, 'L/s': 0.001, 'ft³/s (cfs)': 0.028316846592, 'US gal/min': 6.30901964e-5, 'acre·ft/day': 0.014276410185 },
    Temperature: { '°C': 0, '°F': 0, K: 0 }
  };
  M.calc({
    id: 'units', title: 'Unit converter', cat: BASIC, desc: 'Length, mass, area, volume, speed, time, angle, energy, pressure, flow and temperature.',
    render(el) {
      const cat = M.select('Quantity', Object.keys(UNITS), 'Length'), v = M.field('Value', '1'), from = M.select('From', [], ''), out = M.out();
      el.append(M.controls(cat, v, from), out);
      const fill = () => { from.input.innerHTML = ''; Object.keys(UNITS[cat.value]).forEach(u => from.input.appendChild(h('option', { value: u }, u))); };
      cat.input.addEventListener('change', fill); fill();
      const toK = { '°C': x => x + 273.15, '°F': x => (x - 32) * 5 / 9 + 273.15, K: x => x }, fromK = { '°C': k => k - 273.15, '°F': k => (k - 273.15) * 9 / 5 + 32, K: k => k };
      M.live([cat, v, from], out, () => {
        const x = v.num(), tbl = UNITS[cat.value], u0 = tbl[from.value] == null ? Object.keys(tbl)[0] : from.value;
        M.rows(out, Object.keys(tbl).filter(u => u !== u0).map(u => [u, '<b>' + f(cat.value === 'Temperature' ? fromK[u](toK[u0](x)) : x * tbl[u0] / tbl[u], 8) + '</b>']));
      });
    }
  });

  M.calc({
    id: 'interest', title: 'Interest and loan calculator', cat: BASIC, desc: 'Compound interest with deposits, or the payment on a loan.',
    render(el) {
      const mode = M.select('Mode', [['save', 'Savings / compound interest'], ['loan', 'Loan payment']], 'save');
      const P = M.field('Starting amount / loan ($)', '5000'), r = M.field('Annual rate (%)', '6'), t = M.field('Years', '10'), n = M.field('Compounds per year', '12'), d = M.field('Deposit per period ($)', '100'), out = M.out();
      el.append(M.controls(mode, P, r), M.controls(t, n, d));
      const p = new M.Plot(el, { xmin: 0, xmax: 10, ymin: 0, ymax: 10000, height: 260, pan: false, buttons: false });
      el.append(out);
      let pts = [];
      p.custom(p => p.path(pts, 'c1', 2.5));
      M.live([mode, P, r, t, n, d], out, () => {
        const P0 = P.num(), R = r.num() / 100, Y = t.num(), N = n.num(), i = R / N, k = Math.round(N * Y);
        if (!(N > 0 && Y > 0)) throw new Error('Years and compounding periods must be positive.');
        d.el.style.visibility = mode.value === 'loan' ? 'hidden' : '';
        pts = [];
        if (mode.value === 'save') {
          const D = d.num(); let bal = P0; pts.push([0, bal]);
          for (let j = 1; j <= k; j++) { bal = bal * (1 + i) + D; pts.push([j / N, bal]); }
          p.setView(-Y * 0.03, Y * 1.03, -bal * 0.05, Math.max(bal, P0) * 1.1 || 1);
          M.rows(out, [['Future value', '<b>$' + f(bal, 2) + '</b>'], ['Total deposited', '$' + f(P0 + D * k, 2)], ['Interest earned', '$' + f(bal - P0 - D * k, 2)], ['Formula', T('A = P\\left(1+\\tfrac{r}{n}\\right)^{nt} + d\\,\\dfrac{(1+\\frac{r}{n})^{nt}-1}{r/n}')],
            ['Continuous compounding', '$' + f(P0 * Math.exp(R * Y), 2) + ' &nbsp; ' + T('A = Pe^{rt}') + ' (no deposits)']]);
        } else {
          const pay = i === 0 ? P0 / k : P0 * i / (1 - Math.pow(1 + i, -k)); let bal = P0; pts.push([0, bal]);
          for (let j = 1; j <= k; j++) { bal = bal * (1 + i) - pay; pts.push([j / N, Math.max(0, bal)]); }
          p.setView(-Y * 0.03, Y * 1.03, -P0 * 0.05, P0 * 1.1 || 1);
          M.rows(out, [['Payment per period', '<b>$' + f(pay, 2) + '</b>'], ['Number of payments', k], ['Total paid', '$' + f(pay * k, 2)], ['Total interest', '$' + f(pay * k - P0, 2)], ['Formula', T('M = P\\,\\dfrac{i}{1-(1+i)^{-N}},\\quad i = r/n')]]);
        }
      });
    }
  });

  // ---------- Graphing ----------
  M.calc({
    id: 'graph', title: 'Graphing calculator', cat: ALG, desc: 'Curves, equations, inequalities, sliders, tables, data fits, parametric and polar graphs. Drag to move, scroll or pinch to zoom.',
    render(el) {
      const saved = M.store.get('graph', ['x^2 - 3', 'sin(2x)', '']);
      const list = h('div'), out = M.out(), rowsEl = [];
      let fns = [], hover = null;
      const p = new M.Plot(el, { zoom: true, height: 460, equal: true, onHover: x => { hover = x; p.draw(); trace(); }, onView: () => analyze() });
      const addRow = val => {
        const i = rowsEl.length; if (i >= 6) return;
        const inp = h('input', { type: 'text', value: val || '', placeholder: 'f(x), e.g. x^3 - 2x', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Function ' + (i + 1) });
        const msg = h('span', { class: 'err', style: 'font-size:.8rem' });
        const row = h('div', { class: 'fnrow' }, h('span', { class: 'sw', style: 'background:var(--c' + (i + 1) + ')' }), h('span', { class: 'mono' }, 'y ='), inp, msg);
        inp.addEventListener('input', update); rowsEl.push({ inp, msg }); list.appendChild(row);
      };
      const tr = h('div', { class: 'hint' });
      el.prepend(list, M.controls(M.btn('+ Add function', () => { addRow(''); }, 'ghost sm'), tr));
      el.append(out, h('p', { class: 'hint' }, 'Functions: sin cos tan asin acos atan sinh cosh tanh exp ln log10 sqrt cbrt abs floor ceil sign, constants pi and e. Write multiplication as 2x or 2*x; use ^ for powers.'));
      p.custom(p => {
        fns.forEach((F, i) => { if (F) p._fn({ f: F, color: 'c' + (i + 1) }); });
        if (hover != null) fns.forEach((F, i) => { if (F) { const y = F(hover); if (isFinite(y)) p.dot(hover, y, 'c' + (i + 1), 4.5); } });
      });
      const trace = () => { tr.textContent = hover == null ? '' : 'x = ' + f(hover, 4) + '   ' + fns.map((F, i) => F ? 'y' + (i + 1) + ' = ' + f(F(hover), 4) : null).filter(Boolean).join('   '); };
      function analyze() {
        const rows = [];
        fns.forEach((F, i) => {
          if (!F) return;
          const z = M.roots(F, p.xmin, p.xmax, 1500).slice(0, 12);
          const ex = M.roots(x => (F(x + 1e-5) - F(x - 1e-5)) / 2e-5, p.xmin, p.xmax, 1500).filter(x => isFinite(F(x))).slice(0, 12);
          rows.push(['y' + (i + 1) + ' zeros', z.length ? z.map(x => f(x, 5)).join(', ') : 'none in view']);
          rows.push(['y' + (i + 1) + ' turning points', ex.length ? ex.map(x => '(' + f(x, 4) + ', ' + f(F(x), 4) + ')').join(', ') : 'none in view']);
          rows.push(['y' + (i + 1) + ' y-intercept', isFinite(F(0)) ? f(F(0), 5) : 'none']);
        });
        const act = fns.map((F, i) => F && i).filter(i => i !== null && i !== false && fns[i]);
        for (let a = 0; a < act.length; a++) for (let b = a + 1; b < act.length; b++) {
          const A = fns[act[a]], B = fns[act[b]], xs = M.roots(x => A(x) - B(x), p.xmin, p.xmax, 1500).slice(0, 12);
          rows.push(['y' + (act[a] + 1) + ' ∩ y' + (act[b] + 1), xs.length ? xs.map(x => '(' + f(x, 4) + ', ' + f(A(x), 4) + ')').join(', ') : 'no intersection in view']);
        }
        M.rows(out, rows.length ? rows : ['Enter a function above.']);
      }
      function update() {
        fns = rowsEl.map(r => {
          r.msg.textContent = ''; if (!r.inp.value.trim()) return null;
          try { math.parse(M.prep(r.inp.value)); const F = M.fn(r.inp.value.replace(/^\s*y\s*=/, '')); return F; } catch (e) { r.msg.textContent = 'syntax?'; return null; }
        });
        M.store.set('graph', rowsEl.map(r => r.inp.value)); p.draw(); analyze();
      }
      saved.forEach(addRow); update();
    }
  });

  // ---------- Equation solver ----------
  M.calc({
    id: 'solve', title: 'Equation solver', cat: ALG, desc: 'Solve any equation in x, exactly when possible and numerically otherwise.',
    render(el) {
      const eq = M.field('Equation in x', 'x^3 - 6x^2 + 11x = 6', null, 'grow'), lo = M.field('Search from', '-50', null, 'small'), hi = M.field('to', '50', null, 'small'), out = M.out();
      el.append(M.controls(eq, lo, hi));
      const p = new M.Plot(el, { height: 300, zoom: true });
      el.append(out);
      let F = () => NaN, zs = [];
      p.fn(x => F(x), 'c1'); p.custom(p => zs.forEach(z => p.dot(z, 0, 'c2', 5)));
      M.live([eq, lo, hi], out, () => {
        const parts = M.prep(eq.value).split('='); if (parts.length > 2) throw new Error('Use a single = sign.');
        const expr = parts.length === 2 ? '(' + parts[0] + ') - (' + parts[1] + ')' : parts[0];
        math.parse(expr); F = M.fn(expr); zs = M.roots(F, lo.num(), hi.num(), 40000).slice(0, 40);
        const rows = [['Rewritten', T(M.toTex(expr) + ' = 0')]];
        try {
          const sol = nerdamer.solve(parts.length === 2 ? parts[0] + '=' + parts[1] : expr, 'x'), list = [];
          const all = []; sol.each ? sol.each(s => all.push(nerdamer(s))) : all.push(sol);
          // keep a symbolic solution only if it really satisfies the equation
          const node = math.parse(expr);
          // quadratics with integer coefficients: exact radical form from the quadratic formula
          try {
            const q = M.ratPoly(expr), g2 = (u, w) => { u = Math.abs(u); w = Math.abs(w); while (w) [u, w] = [w, u % w]; return u; };
            if (q.Q.length === 1 && q.P.length === 3 && q.P.every(Number.isInteger)) {
              let [qa, qb, qc] = q.P; const D = qb * qb - 4 * qa * qc; let k = 1, m = Math.abs(D);
              for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
              if (D !== 0 && m !== 1 || D < 0) {
                let den = 2 * qa, nb = -qb; const g = g2(g2(nb, k), den) * (den < 0 ? -1 : 1); nb /= g; k /= g; den /= g;
                const rad = (k === 1 ? '' : k) + (D < 0 ? (m === 1 ? 'i' : '\\sqrt{' + m + '}\\,i') : '\\sqrt{' + m + '}'), top = (nb ? nb + ' \\pm ' : '\\pm ') + rad;
                list.push(den === 1 ? top : '\\dfrac{' + top + '}{' + den + '}'); all.length = 0;
              }
            }
          } catch (e) { /* not a quadratic */ }
          all.forEach(s => { try { if (/\d{7,}/.test(s.text('fractions'))) return; const z = math.evaluate(s.text('decimals', 16)), v = node.evaluate({ x: z }); if (math.abs(v) <= 1e-6 * Math.max(1, math.abs(z))) list.push(M.ctex(s.toTeX())); } catch (e) { /* drop */ } });
          if (list.length) rows.push(['Exact solutions', T('x = ' + [...new Set(list)].join(',\\quad '))]);
        } catch (e) { /* numeric only */ }
        rows.push(['Real solutions (numeric)', zs.length ? '<b>' + zs.map(z => f(z, 8)).join(', ') + '</b>' : 'none found in the search range']);
        rows.push(['Graph', 'Solutions are where the curve ' + T('y = \\text{left} - \\text{right}') + ' crosses the x-axis (red dots).']);
        if (zs.length) { const a = Math.min(...zs), b = Math.max(...zs), w = Math.max(2, (b - a) * 0.3); p.setView(a - w, b + w, -7, 7); } else p.draw();
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'quadratic', title: 'Quadratic formula solver', cat: ALG, desc: 'Roots, discriminant, vertex and worked steps for ax² + bx + c = 0.',
    render(el) {
      const a = M.field('a', '1', null, 'small'), b = M.field('b', '-3', null, 'small'), c = M.field('c', '-10', null, 'small'), out = M.out();
      el.append(M.controls(a, b, c));
      const p = new M.Plot(el, { height: 300 });
      el.append(out);
      let A = 1, B = 0, C = 0;
      p.fn(x => A * x * x + B * x + C, 'c1');
      p.custom(p => { const D = B * B - 4 * A * C; p.dot(-B / (2 * A), C - B * B / (4 * A), 'c2'); if (D >= 0) [-1, 1].forEach(s => p.dot((-B + s * Math.sqrt(D)) / (2 * A), 0, 'c3')); });
      M.live([a, b, c], out, () => {
        A = a.num(); B = b.num(); C = c.num(); if (A === 0) throw new Error('a must not be 0 (otherwise the equation is linear).');
        const D = B * B - 4 * A * C, vx = -B / (2 * A), vy = C - B * B / (4 * A), n = M.ntex;
        const roots = D >= 0 ? [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)] : null;
        const w = Math.max(3, Math.sqrt(Math.abs(D)) / Math.abs(A)), hh = Math.max(4, Math.abs(vy) * 1.6);
        p.setView(vx - w, vx + w, Math.min(-2, vy - hh * (A > 0 ? .3 : 1)), Math.max(2, vy + hh * (A > 0 ? 1 : .3)));
        M.rows(out, [['Equation', T(n(A) + 'x^2 + ' + n(B) + 'x + ' + n(C) + ' = 0').replace(/\+ -/g, '- ')],
          ['Formula', T('x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{' + n(-B) + ' \\pm \\sqrt{' + n(D) + '}}{' + n(2 * A) + '}')],
          ['Discriminant', T(n(D)) + (D > 0 ? ': two real roots' : D === 0 ? ': one repeated root' : ': two complex roots')],
          ['Roots', '<b>' + (roots ? T('x = ' + n(roots[0], 8) + (D > 0 ? ',\\quad x = ' + n(roots[1], 8) : '')) : T('x = ' + n(vx) + ' \\pm ' + n(Math.sqrt(-D) / Math.abs(2 * A)) + '\\,i')) + '</b>'],
          ['Vertex', T('(' + n(vx) + ',\\; ' + n(vy) + ')') + ', axis of symmetry ' + T('x = ' + n(vx))],
          roots && ['Factored form', T(n(A) === '1' ? '' : n(A)) + T('(x - ' + n(roots[0]) + ')(x - ' + n(roots[1]) + ')').replace(/- -/g, '+ ')],
          ['Sum, product of roots', T('-b/a = ' + n(-B / A) + ',\\quad c/a = ' + n(C / A))]]);
      });
    }
  });

  // Durand–Kerner: all complex roots of a polynomial (coefficients highest degree first)
  M.polyRoots = function (cs) {
    while (cs.length && cs[0] === 0) cs = cs.slice(1);
    const n = cs.length - 1; if (n < 1) return [];
    const a = cs.map(c => c / cs[0]); let z = Array.from({ length: n }, (_, k) => math.pow(math.complex(0.4, 0.9), k));
    const P = x => a.reduce((s, c) => math.add(math.multiply(s, x), c), math.complex(0, 0));
    for (let it = 0; it < 500; it++) {
      let delta = 0;
      z = z.map((zi, i) => { let den = math.complex(1, 0); z.forEach((zj, j) => { if (j !== i) den = math.multiply(den, math.subtract(zi, zj)); }); const d = math.divide(P(zi), den); delta = Math.max(delta, math.abs(d)); return math.subtract(zi, d); });
      if (delta < 1e-14) break;
    }
    return z.map(r => ({ re: Math.abs(r.re) < 1e-9 ? 0 : r.re, im: Math.abs(r.im) < 1e-9 ? 0 : r.im })).sort((p, q) => p.re - q.re || p.im - q.im);
  };
  M.calc({
    id: 'polyroots', title: 'Polynomial root finder', cat: ALG, desc: 'All real and complex roots of a polynomial of any degree.',
    render(el) {
      const c = M.field('Polynomial in x (or coefficients, highest power first: 1, -6, 11, -6)', 'x^4 - 5x^2 + 4', null, 'grow'), out = M.out();
      el.append(M.controls(c), out);
      M.live([c], out, () => {
        let cs;
        if (/[a-z]/i.test(c.value)) { const r = M.ratPoly(c.value); if (r.Q.length > 1) throw new Error('Enter a polynomial (no variable in a denominator).'); cs = r.P.map(v => v / r.Q[0]); }
        else cs = c.value.split(/[,\s]+/).filter(Boolean).map(M.num);
        if (cs.some(isNaN)) throw new Error('Coefficients must be numbers.');
        while (cs.length && cs[0] === 0) cs.shift();
        if (cs.length < 2) throw new Error('Enter a polynomial of degree 1 or more.');
        const n = cs.length - 1, tex = cs.map((v, i) => { if (!v) return ''; const pw = n - i, m = Math.abs(v); return (v < 0 ? '-' : '+') + (m === 1 && pw ? '' : M.ntex(m)) + (pw ? 'x' + (pw > 1 ? '^{' + pw + '}' : '') : ''); }).join(' ').replace(/^\+/, '');
        const rs = M.polyRoots(cs.slice());
        M.rows(out, [['Polynomial', T(tex)], ['Degree', n + ' → ' + n + ' roots counting multiplicity'],
          ['Real roots', rs.filter(r => !r.im).map(r => M.frac(r.re, 200) ? T(M.ntex(r.re)) : f(r.re, 8)).join(', ') || 'none'],
          ['Complex roots', rs.filter(r => r.im).map(r => f(r.re, 6) + (r.im < 0 ? ' − ' : ' + ') + f(Math.abs(r.im), 6) + 'i').join(', ') || 'none']]);
      });
    }
  });

  // ---------- matrices (shared helpers) ----------
  M.parseMatrix = function (s) {
    const rows = String(s).trim().split(/\n|;/).map(r => r.replace(/\|/g, ' ').trim()).filter(Boolean).map(r => r.split(/[,\s]+/).filter(Boolean).map(M.num));
    if (!rows.length) throw new Error('Enter a matrix: one row per line, entries separated by spaces.');
    if (rows.some(r => r.length !== rows[0].length)) throw new Error('Every row needs the same number of entries.');
    return rows;
  };
  M.matTex = (A, bar) => '\\left[\\begin{array}{' + A[0].map((_, j) => (bar != null && j === bar ? '|' : '') + 'r').join('') + '}' + A.map(r => r.map(v => typeof v === 'number' ? M.ntex(Math.abs(v) < 1e-10 ? 0 : v) : (v.isComplex ? M.fmt(v.re, 4) + (v.im < 0 ? '-' : '+') + M.fmt(Math.abs(v.im), 4) + 'i' : String(v))).join('&')).join('\\\\') + '\\end{array}\\right]';
  M.rref = function (A) {
    A = A.map(r => r.slice()); const m = A.length, n = A[0].length, piv = [], steps = []; let r = 0;
    for (let c = 0; c < n && r < m; c++) {
      let best = r; for (let i = r + 1; i < m; i++) if (Math.abs(A[i][c]) > Math.abs(A[best][c])) best = i;
      if (Math.abs(A[best][c]) < 1e-10) continue;
      if (best !== r) { [A[r], A[best]] = [A[best], A[r]]; steps.push('Swap R' + (r + 1) + ' and R' + (best + 1)); }
      const d = A[r][c]; if (Math.abs(d - 1) > 1e-12) { A[r] = A[r].map(v => v / d); steps.push('R' + (r + 1) + ' ÷ ' + M.fmt(d, 4)); }
      for (let i = 0; i < m; i++) if (i !== r && Math.abs(A[i][c]) > 1e-12) { const k = A[i][c]; A[i] = A[i].map((v, j) => v - k * A[r][j]); steps.push('R' + (i + 1) + ' − (' + M.fmt(k, 4) + ')·R' + (r + 1)); }
      piv.push(c); r++;
    }
    return { R: A, piv, steps };
  };
  M.calc({
    id: 'system', title: 'Linear system solver', cat: ALG, desc: 'Solve any system of linear equations by Gauss–Jordan elimination, with row operations shown.',
    render(el) {
      const ta = h('textarea', { rows: 4, 'aria-label': 'Augmented matrix' }, '2 1 -1 | 8\n-3 -1 2 | -11\n-2 1 2 | -3'), out = M.out();
      el.append(h('label', { class: 'ctl grow', style: 'max-width:420px' }, h('span', null, 'Augmented matrix: one equation per line, coefficients then the right-hand side'), ta), out,
        h('p', { class: 'hint' }, 'Example: 2x + y − z = 8 is typed as "2 1 -1 | 8". The bar is optional.'));
      M.live([ta], out, () => {
        const A = M.parseMatrix(ta.value), n = A[0].length - 1; if (n < 1) throw new Error('Each row needs at least one coefficient and a right-hand side.');
        const { R, piv, steps } = M.rref(A), names = n <= 3 ? ['x', 'y', 'z'] : Array.from({ length: n }, (_, i) => 'x_{' + (i + 1) + '}');
        const rows = [['System', T(M.matTex(A, n))], ['Reduced form (RREF)', T(M.matTex(R, n))]];
        if (piv.includes(n)) rows.push(['Solution', '<b>No solution</b>: a row reads 0 = 1, so the equations contradict each other.']);
        else if (piv.length < n) {
          const free = names.filter((_, j) => !piv.includes(j));
          rows.push(['Solution', '<b>Infinitely many solutions.</b> Free variable' + (free.length > 1 ? 's' : '') + ': ' + T(free.join(', '))]);
          piv.forEach((c, i) => { let s = M.ntex(R[i][n]); for (let j = 0; j < n; j++) if (j !== c && Math.abs(R[i][j]) > 1e-10) s += (R[i][j] > 0 ? ' - ' : ' + ') + (Math.abs(Math.abs(R[i][j]) - 1) < 1e-10 ? '' : M.ntex(Math.abs(R[i][j]))) + names[j]; rows.push(['', T(names[c] + ' = ' + s)]); });
        } else rows.push(['Solution', '<b>' + T(piv.map((c, i) => names[c] + ' = ' + M.ntex(R[i][n])).join(',\\quad ')) + '</b>']);
        rows.push(['Row operations', '<ol>' + steps.map(s => '<li>' + s + '</li>').join('') + '</ol>']);
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'algebra', title: 'Algebra: simplify, expand, factor', cat: ALG, desc: 'Symbolic algebra on any expression, plus evaluation at a point.',
    render(el) {
      const e = M.field('Expression', '(x^2 - 9)/(x + 3) + (x + 1)^2', null, 'grow'), at = M.field('Evaluate at x =', '2', null, 'small'), out = M.out();
      el.append(M.controls(e, at), out);
      M.live([e, at], out, () => {
        const s = M.prep(e.value); math.parse(s);
        const vars = [...new Set(math.parse(s).filter(n => n.isSymbolNode && !math[n.name] && !['e', 'pi', 'i'].includes(n.name)).map(n => n.name))];
        const vs = vars.length ? vars : ['x'];
        // every symbolic result is checked numerically against the input before it is shown
        const row = (label, r) => [label, r ? T(r.tex) : '<span class="hint">not available for this expression</span>'];
        let simp = M.casChecked('simplify(' + s + ')', s, vs);
        if (!simp) { try { const m = math.simplify(s), txt = m.toString(); if (M.same(txt, s, vs)) simp = { tex: m.toTex(), text: txt }; } catch (err) { /* none */ } }
        const base = simp ? simp.text : s;
        const rows = [['Input', T(M.toTex(s))], row('Simplified', simp),
          row('Expanded', M.casChecked('expand(' + base + ')', s, vs) || M.casChecked('expand(' + s + ')', s, vs)),
          row('Factored', M.casChecked('factor(' + base + ')', s, vs) || M.casChecked('factor(' + s + ')', s, vs))];
        if (vars.length === 1) { const pf = M.casChecked('partfrac(' + s + ', ' + vars[0] + ')', s, vs); if (pf) rows.push(row('Partial fractions', pf)); }
        if (vars.every(v => v === 'x')) rows.push(['Value at x = ' + at.value, '<b>' + f(M.fn(s)(at.num()), 10) + '</b>']);
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'complex', title: 'Complex number calculator', cat: ALG, desc: 'Arithmetic, modulus, argument, polar form, powers and roots of complex numbers.',
    render(el) {
      const z = M.field('z', '3 + 4i'), w = M.field('w', '1 - 2i'), n = M.field('n (power / root)', '3', null, 'small'), out = M.out();
      el.append(M.controls(z, w, n), out);
      const ct = c => { c = math.complex(c); const re = Math.abs(c.re) < 1e-12 ? 0 : c.re, im = Math.abs(c.im) < 1e-12 ? 0 : c.im; return !im ? M.ntex(re) : (re ? M.ntex(re) + (im < 0 ? ' - ' : ' + ') : (im < 0 ? '-' : '')) + (Math.abs(Math.abs(im) - 1) < 1e-12 ? '' : M.ntex(Math.abs(im))) + 'i'; };
      M.live([z, w, n], out, () => {
        const Z = math.complex(math.evaluate(M.prep(z.value))), Wc = math.complex(math.evaluate(M.prep(w.value))), N = n.num(), r = math.abs(Z), th = math.arg(Z);
        const roots = Number.isInteger(N) && N >= 2 && N <= 12 ? Array.from({ length: N }, (_, k) => math.complex({ r: Math.pow(r, 1 / N), phi: (th + 2 * Math.PI * k) / N })) : null;
        M.rows(out, [['z + w', T(ct(math.add(Z, Wc)))], ['z − w', T(ct(math.subtract(Z, Wc)))], ['z · w', T(ct(math.multiply(Z, Wc)))], ['z / w', T(ct(math.divide(Z, Wc)))],
          ['|z|', T(M.ntex(r))], ['arg z', f(th, 6) + ' rad = ' + f(th * 180 / Math.PI, 4) + '°'], ['Conjugate of z', T(ct(math.conj(Z)))],
          ['Polar form', T(f(r, 5) + '\\left(\\cos ' + f(th, 5) + ' + i\\sin ' + f(th, 5) + '\\right) = ' + f(r, 5) + 'e^{' + f(th, 5) + 'i}')],
          ['zⁿ', T(ct(math.pow(Z, N)))], ['1/z', T(ct(math.divide(1, Z)))], ['√z (principal)', T(ct(math.sqrt(Z)))],
          roots && ['All ' + N + ' nth roots of z', roots.map(c => T(f(c.re, 5) + (c.im < 0 ? ' - ' : ' + ') + f(Math.abs(c.im), 5) + 'i')).join(', &nbsp; ')]]);
      });
    }
  });

  M.calc({
    id: 'series', title: 'Sequence and series calculator', cat: ALG, desc: 'List terms and add up any sequence; includes arithmetic and geometric formulas.',
    render(el) {
      const a = M.field('Term a(n) =', '1/n^2', null, 'grow'), lo = M.field('n from', '1', null, 'small'), hi = M.field('to (number or inf)', '100', null, 'small'), out = M.out();
      el.append(M.controls(a, lo, hi), out);
      M.live([a, lo, hi], out, () => {
        math.parse(M.prep(a.value)); const F = M.fn(a.value, ['n']), L = lo.num(), inf = /inf|∞/i.test(hi.value), H = inf ? L + 2000000 : hi.num();
        if (!Number.isInteger(L) || !Number.isInteger(H) || H < L) throw new Error('Use whole-number limits with from ≤ to.');
        if (H - L > 5e6) throw new Error('That is too many terms; use at most 5,000,000.');
        let s = 0, comp = 0; const terms = [];
        for (let n = L; n <= H; n++) { const t = F(n); if (!isFinite(t)) throw new Error('Term is undefined at n = ' + n + '.'); if (terms.length < 8) terms.push(t); const y = t - comp, tt = s + y; comp = (tt - s) - y; s = tt; }
        const rows = [['Sum', T('\\displaystyle\\sum_{n=' + L + '}^{' + (inf ? '\\infty' : H) + '} ' + M.toTex(a.value) + (inf ? ' \\approx ' : ' = ')) + '<b>' + f(s, 10) + '</b>'], ['First terms', terms.map(t => f(t, 6)).join(', ') + (H - L + 1 > 8 ? ', …' : '')]];
        if (inf) { const last = Math.abs(F(H)); rows.push(['Note', last > 1e-7 ? 'Estimated from 2,000,000 terms. The terms are still ' + f(last, 3) + ' in size, so this series converges slowly or <b>diverges</b>.' : 'Estimated from 2,000,000 terms; the terms have become negligible.']); }
        if (terms.length >= 3) {
          const d = terms[1] - terms[0], r = terms[1] / terms[0];
          if (terms.every((t, i) => i === 0 || Math.abs(t - terms[i - 1] - d) < 1e-9 * Math.max(1, Math.abs(t)))) rows.push(['Pattern', 'Arithmetic, common difference ' + T('d = ' + M.ntex(d)) + '. &nbsp; ' + T('S_n = \\tfrac{n}{2}(a_1 + a_n)')]);
          else if (terms[0] && terms.every((t, i) => i === 0 || Math.abs(t / terms[i - 1] - r) < 1e-9)) rows.push(['Pattern', 'Geometric, common ratio ' + T('r = ' + M.ntex(r)) + '. &nbsp; ' + T('S_n = a_1\\dfrac{1-r^n}{1-r}') + (Math.abs(r) < 1 ? ', infinite sum ' + T('\\dfrac{a_1}{1-r} = ' + M.ntex(terms[0] / (1 - r))) : '')]);
        }
        M.rows(out, rows);
      });
    }
  });

  M.calc({
    id: 'log', title: 'Logarithm and exponent calculator', cat: ALG, desc: 'Logs in any base, change of base, and solving bˣ = y.',
    render(el) {
      const b = M.field('Base b', '2'), x = M.field('Number x', '64'), out = M.out();
      el.append(M.controls(b, x), out);
      M.live([b, x], out, () => {
        const B = b.num(), X = x.num(); if (!(B > 0) || B === 1) throw new Error('The base must be positive and not 1.'); if (!(X > 0)) throw new Error('Logarithms need a positive number x.');
        const v = Math.log(X) / Math.log(B), bt = M.ntex(B), xt = M.ntex(X);
        M.rows(out, [['log base b of x', T('\\log_{' + bt + '} ' + xt + ' = ') + '<b>' + f(v, 10) + '</b>'], ['Meaning', T(bt + '^{' + f(v, 6) + '} = ' + xt)], ['Change of base', T('\\dfrac{\\ln ' + xt + '}{\\ln ' + bt + '} = \\dfrac{' + f(Math.log(X)) + '}{' + f(Math.log(B)) + '}')],
          ['ln x', f(Math.log(X), 10)], ['log₁₀ x', f(Math.log10(X), 10)], ['log₂ x', f(Math.log2(X), 10)], ['bˣ', f(Math.pow(B, X), 10)]]);
      });
    }
  });

  // ---------- Geometry / trig ----------
  M.solveTriangle = function (s, g) { // sides a,b,c and opposite angles A,B,C (radians); unknowns are NaN
    s = s.slice(); g = g.slice();
    const ks = [0, 1, 2].filter(i => s[i] > 0), ka = [0, 1, 2].filter(i => g[i] > 0), sin = Math.sin, cos = Math.cos, PI = Math.PI;
    if (ks.length + ka.length < 3 || !ks.length) throw new Error('Enter three values, including at least one side.');
    const fromSSS = t => { [0, 1, 2].forEach(i => { const j = (i + 1) % 3, k = (i + 2) % 3; t.g[i] = Math.acos((t.s[j] ** 2 + t.s[k] ** 2 - t.s[i] ** 2) / (2 * t.s[j] * t.s[k])); }); return t; };
    if (ks.length === 3) { const m = Math.max(...s); if (2 * m >= s[0] + s[1] + s[2]) throw new Error('Those sides cannot form a triangle (the longest must be shorter than the other two together).'); return [fromSSS({ s, g })]; }
    if (ka.length >= 2) {
      if (ka.length === 2) { const k = [0, 1, 2].find(i => !ka.includes(i)); g[k] = PI - g[ka[0]] - g[ka[1]]; }
      if (g.some(x => !(x > 0)) || Math.abs(g[0] + g[1] + g[2] - PI) > 1e-9) throw new Error('The angles of a triangle must be positive and add to 180°.');
      const i = ks[0], r = s[i] / sin(g[i]); return [{ s: g.map(x => r * sin(x)), g }];
    }
    const u = [0, 1, 2].find(i => !(s[i] > 0)), ai = ka[0];
    if (ai === u) { const [j, k] = ks; s[u] = Math.sqrt(s[j] ** 2 + s[k] ** 2 - 2 * s[j] * s[k] * cos(g[u])); return [fromSSS({ s, g })]; }
    const o = ks.find(i => i !== ai), sinO = s[o] * sin(g[ai]) / s[ai];
    if (sinO > 1 + 1e-12) throw new Error('No triangle fits those measurements.');
    const base = Math.asin(Math.min(1, sinO)), sols = [];
    [base, PI - base].forEach((GO, idx) => {
      if (idx === 1 && Math.abs(GO - base) < 1e-9) return;
      const GU = PI - g[ai] - GO; if (GU <= 1e-9) return;
      const t = { s: s.slice(), g: g.slice() }; t.g[o] = GO; t.g[u] = GU; t.s[u] = s[ai] * sin(GU) / sin(g[ai]); sols.push(t);
    });
    if (!sols.length) throw new Error('No triangle fits those measurements.');
    return sols;
  };
  M.calc({
    id: 'triangle', title: 'Triangle solver', cat: GEO, desc: 'Enter any three parts (SSS, SAS, ASA, AAS, SSA) to find every side, angle and the area.',
    render(el) {
      const fs = ['Side a', 'Side b', 'Side c', 'Angle A (°)', 'Angle B (°)', 'Angle C (°)'].map((l, i) => M.field(l, ['7', '10', '', '', '', '40'][i], null, 'small')), out = M.out();
      el.append(M.controls(fs[0], fs[1], fs[2]), M.controls(fs[3], fs[4], fs[5]), h('p', { class: 'hint' }, 'Leave unknown parts blank. Each angle is opposite the side with the same letter.'));
      const p = new M.Plot(el, { equal: true, height: 300, grid: false, pan: false, buttons: false, readout: false });
      el.append(out);
      let sols = [];
      p.custom(p => {
        const t = sols[0]; if (!t) return; const [a, b, c] = t.s, A = t.g[0], Cx = b * Math.cos(A), Cy = b * Math.sin(A);
        p.poly([[0, 0], [c, 0], [Cx, Cy]], 'c1', 'c1', .2);
        p.text('A', 0, 0, 'text', 'right', -6, 12); p.text('B', c, 0, 'text', 'left', 6, 12); p.text('C', Cx, Cy, 'text', 'center', 0, -8);
        p.text('c = ' + f(c, 3), c / 2, 0, 'c2', 'center', 0, 16); p.text('b = ' + f(b, 3), Cx / 2, Cy / 2, 'c2', 'right', -8, 0); p.text('a = ' + f(a, 3), (c + Cx) / 2, Cy / 2, 'c2', 'left', 8, 0);
      });
      M.live(fs, out, () => {
        const v = fs.map(x => x.value.trim() === '' ? NaN : x.num()), D = Math.PI / 180;
        sols = []; p.draw();
        sols = M.solveTriangle(v.slice(0, 3), v.slice(3).map(x => x * D));
        const t0 = sols[0], Cx = t0.s[1] * Math.cos(t0.g[0]), Cy = t0.s[1] * Math.sin(t0.g[0]), x0 = Math.min(0, Cx), x1 = Math.max(t0.s[2], Cx), pad = (x1 - x0) * 0.15 + Cy * 0.1;
        p.setView(x0 - pad, x1 + pad, -Cy * 0.25, Cy * 1.25);
        const rows = [];
        sols.forEach((t, i) => {
          const [a, b, c] = t.s, per = a + b + c, area = 0.5 * a * b * Math.sin(t.g[2]);
          if (sols.length > 1) rows.push('<b>Solution ' + (i + 1) + ' of 2</b> (the SSA case is ambiguous' + (i ? '' : '; the drawing shows this one') + ')');
          rows.push(['Sides', 'a = <b>' + f(a, 5) + '</b>, b = <b>' + f(b, 5) + '</b>, c = <b>' + f(c, 5) + '</b>']);
          rows.push(['Angles', 'A = <b>' + f(t.g[0] / D, 4) + '°</b>, B = <b>' + f(t.g[1] / D, 4) + '°</b>, C = <b>' + f(t.g[2] / D, 4) + '°</b>']);
          rows.push(['Area, perimeter', f(area, 5) + ', ' + f(per, 5)]);
          rows.push(['Type', (t.g.some(x => Math.abs(x - Math.PI / 2) < 1e-9) ? 'right' : t.g.some(x => x > Math.PI / 2) ? 'obtuse' : 'acute') + ', ' + (Math.abs(a - b) < 1e-9 && Math.abs(b - c) < 1e-9 ? 'equilateral' : (Math.abs(a - b) < 1e-9 || Math.abs(b - c) < 1e-9 || Math.abs(a - c) < 1e-9) ? 'isosceles' : 'scalene')]);
          rows.push(['Heights; inradius; circumradius', [a, b, c].map(x => f(2 * area / x, 4)).join(', ') + '; ' + f(2 * area / per, 4) + '; ' + f(a / (2 * Math.sin(t.g[0])), 4)]);
        });
        M.rows(out, rows);
      });
    }
  });

  const PI = Math.PI, SHAPES = {
    'Rectangle': [['width', 'height'], (w, hh) => [['Area', w * hh, 'wh'], ['Perimeter', 2 * (w + hh), '2(w+h)'], ['Diagonal', Math.hypot(w, hh), '\\sqrt{w^2+h^2}']]],
    'Triangle (base, height)': [['base', 'height'], (b, hh) => [['Area', b * hh / 2, '\\tfrac12 bh']]],
    'Triangle (three sides)': [['a', 'b', 'c'], (a, b, c) => { const s = (a + b + c) / 2; return [['Area (Heron)', Math.sqrt(s * (s - a) * (s - b) * (s - c)), '\\sqrt{s(s-a)(s-b)(s-c)}'], ['Perimeter', a + b + c, 'a+b+c']]; }],
    'Circle': [['radius'], r => [['Area', PI * r * r, '\\pi r^2'], ['Circumference', 2 * PI * r, '2\\pi r'], ['Diameter', 2 * r, '2r']]],
    'Sector of a circle': [['radius', 'angle (degrees)'], (r, a) => [['Area', PI * r * r * a / 360, '\\tfrac{\\theta}{360}\\pi r^2'], ['Arc length', 2 * PI * r * a / 360, '\\tfrac{\\theta}{360}2\\pi r']]],
    'Trapezoid': [['base 1', 'base 2', 'height'], (a, b, hh) => [['Area', (a + b) * hh / 2, '\\tfrac12(b_1+b_2)h']]],
    'Parallelogram': [['base', 'height'], (b, hh) => [['Area', b * hh, 'bh']]],
    'Ellipse': [['semi-axis a', 'semi-axis b'], (a, b) => [['Area', PI * a * b, '\\pi ab'], ['Perimeter (Ramanujan)', PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b))), '\\approx\\pi[3(a+b)-\\sqrt{(3a+b)(a+3b)}]']]],
    'Regular polygon': [['number of sides', 'side length'], (n, s) => [['Area', n * s * s / (4 * Math.tan(PI / n)), '\\dfrac{ns^2}{4\\tan(\\pi/n)}'], ['Perimeter', n * s, 'ns'], ['Interior angle (°)', (n - 2) * 180 / n, '\\dfrac{(n-2)180}{n}'], ['Apothem', s / (2 * Math.tan(PI / n)), '\\dfrac{s}{2\\tan(\\pi/n)}']]],
    'Box (rectangular prism)': [['length', 'width', 'height'], (l, w, hh) => [['Volume', l * w * hh, 'lwh'], ['Surface area', 2 * (l * w + l * hh + w * hh), '2(lw+lh+wh)'], ['Space diagonal', Math.hypot(l, w, hh), '\\sqrt{l^2+w^2+h^2}']]],
    'Cylinder': [['radius', 'height'], (r, hh) => [['Volume', PI * r * r * hh, '\\pi r^2h'], ['Surface area', 2 * PI * r * (r + hh), '2\\pi r(r+h)']]],
    'Sphere': [['radius'], r => [['Volume', 4 / 3 * PI * r ** 3, '\\tfrac43\\pi r^3'], ['Surface area', 4 * PI * r * r, '4\\pi r^2']]],
    'Cone': [['radius', 'height'], (r, hh) => [['Volume', PI * r * r * hh / 3, '\\tfrac13\\pi r^2h'], ['Slant height', Math.hypot(r, hh), '\\sqrt{r^2+h^2}'], ['Surface area', PI * r * (r + Math.hypot(r, hh)), '\\pi r(r+\\ell)']]],
    'Pyramid (rectangular base)': [['base length', 'base width', 'height'], (l, w, hh) => [['Volume', l * w * hh / 3, '\\tfrac13 lwh']]]
  };
  M.calc({
    id: 'shapes', title: 'Area, perimeter and volume', cat: GEO, desc: 'Formulas and answers for 14 two- and three-dimensional shapes.',
    render(el) {
      const s = M.select('Shape', Object.keys(SHAPES), 'Circle'), box = h('div', { class: 'controls' }), out = M.out(); let fs = [];
      el.append(M.controls(s), box, out);
      const calc = () => { try { const vals = fs.map(x => x.num()); if (vals.some(v => !(v > 0))) throw new Error('Measurements must be positive.'); M.rows(out, SHAPES[s.value][1](...vals).map(([l, v, t]) => [l, '<b>' + (isNaN(v) ? 'not a valid shape' : f(v, 6)) + '</b> &nbsp; ' + T(t)])); } catch (e) { M.err(out, e); } };
      const build = () => { box.innerHTML = ''; fs = SHAPES[s.value][0].map((l, i) => M.field(l, String([3, 4, 5][i]), calc, 'small')); fs.forEach(x => box.appendChild(x.el)); calc(); };
      s.input.addEventListener('change', build); build();
    }
  });

  M.calc({
    id: 'trig', title: 'Trigonometry calculator', cat: GEO, desc: 'All six trig functions of any angle, with exact values, reference angle and quadrant.',
    render(el) {
      const a = M.field('Angle', '150'), u = M.select('Unit', [['d', 'degrees'], ['r', 'radians']], 'd'), out = M.out();
      el.append(M.controls(a, u), out, h('p', { class: 'hint' }, 'Radians can use pi, for example 5pi/6.'));
      M.live([a, u], out, () => {
        const v = a.num(), deg = u.value === 'd' ? v : v * 180 / PI, r = deg * PI / 180, d360 = ((deg % 360) + 360) % 360, ex = Math.abs(d360 - Math.round(d360)) < 1e-9 ? M.exactTrig(Math.round(d360)) : null;
        const s = Math.sin(r), c = Math.cos(r), z = x => Math.abs(x) < 1e-12, val = (x, bad) => bad ? 'undefined' : f(z(x) ? 0 : x, 10);
        const ref = d360 <= 90 ? d360 : d360 <= 180 ? 180 - d360 : d360 <= 270 ? d360 - 180 : 360 - d360, fr = M.frac(deg / 180, 360);
        M.rows(out, [['Angle', f(deg, 6) + '° = ' + (fr ? T((fr.n === 1 ? '' : fr.n === -1 ? '-' : fr.n) + '\\pi' + (fr.d === 1 ? '' : '/' + fr.d)).replace('0\\pi', '0') + ' = ' : '') + f(r, 8) + ' rad'],
          ['sin', (ex ? T(ex[1]) + ' = ' : '') + '<b>' + val(s) + '</b>'], ['cos', (ex ? T(ex[0]) + ' = ' : '') + '<b>' + val(c) + '</b>'], ['tan', '<b>' + val(s / c, z(c)) + '</b>'],
          ['csc', val(1 / s, z(s))], ['sec', val(1 / c, z(c))], ['cot', val(c / s, z(s))],
          ['Quadrant', d360 % 90 === 0 ? 'on an axis' : ['I', 'II', 'III', 'IV'][Math.floor(d360 / 90)]], ['Reference angle', f(ref, 6) + '°'], ['Coterminal angles', f(d360 - 360, 6) + '°, ' + f(d360, 6) + '°, ' + f(d360 + 360, 6) + '°']]);
      });
    }
  });

  M.calc({
    id: 'points', title: 'Distance, midpoint and line through two points', cat: GEO, desc: 'Distance, midpoint, slope, and the equation of the line and its perpendicular bisector.',
    render(el) {
      const fs = [['x₁', '-2'], ['y₁', '1'], ['x₂', '4'], ['y₂', '5']].map(([l, v]) => M.field(l, v, null, 'small')), out = M.out();
      el.append(M.controls(...fs));
      const p = new M.Plot(el, { equal: true, height: 300 });
      el.append(out);
      let P = [0, 0, 1, 1];
      p.custom(p => { const [a, b, c, d] = P; if (a !== c) p._fn({ f: x => b + (d - b) / (c - a) * (x - a), color: 'muted', width: 1, dash: [4, 4] }); p.line(a, b, c, d, 'c1', 2.5); p.dot(a, b, 'c1'); p.dot(c, d, 'c1'); p.dot((a + c) / 2, (b + d) / 2, 'c2'); });
      M.live(fs, out, () => {
        P = fs.map(x => x.num()); const [a, b, c, d] = P, n = M.ntex, m = (d - b) / (c - a), dist = Math.hypot(c - a, d - b);
        const pad = Math.max(2, dist * 0.4); p.setView(Math.min(a, c) - pad, Math.max(a, c) + pad, Math.min(b, d) - pad, Math.max(b, d) + pad);
        M.rows(out, [['Distance', T('\\sqrt{(' + n(c - a) + ')^2 + (' + n(d - b) + ')^2} = \\sqrt{' + n((c - a) ** 2 + (d - b) ** 2) + '} = ') + '<b>' + f(dist, 8) + '</b>'],
          ['Midpoint', T('\\left(' + n((a + c) / 2) + ',\\; ' + n((b + d) / 2) + '\\right)')], ['Slope', a === c ? 'undefined (vertical line)' : T('m = \\dfrac{' + n(d - b) + '}{' + n(c - a) + '} = ' + n(m))],
          ['Line', a === c ? T('x = ' + n(a)) : T('y = ' + n(m) + 'x + ' + n(b - m * a)).replace(/\+ -/g, '- ')],
          ['Perpendicular slope', a === c ? '0' : m === 0 ? 'undefined (vertical)' : T(n(-1 / m))], ['Angle with x-axis', f(Math.atan2(d - b, c - a) * 180 / PI, 4) + '°']]);
      });
    }
  });
})();
