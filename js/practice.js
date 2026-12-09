/* Practice engine and random problem generators. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, R = M.rint, nz = M.nz, pick = M.pick, G = M.gen;
  const T = s => '\\(' + s + '\\)';
  const sg = n => (n < 0 ? '- ' + (-n) : '+ ' + n);
  const pa = n => (n < 0 ? '(' + n + ')' : '' + n);
  const co = n => (n === 1 ? '' : n === -1 ? '-' : '' + n); // leading coefficient
  const sgc = n => (n < 0 ? '- ' : '+ ') + (Math.abs(n) === 1 ? '' : Math.abs(n)); // signed coefficient
  // TeX for a polynomial given coefficients from highest degree down
  const poly = (cs, v) => {
    v = v || 'x'; let s = ''; const n = cs.length - 1;
    cs.forEach((c, i) => {
      if (!c) return; const p = n - i, mag = Math.abs(c);
      const body = (mag === 1 && p > 0 ? '' : mag) + (p === 0 ? '' : p === 1 ? v : v + '^{' + p + '}');
      s += (c < 0 ? (s ? ' - ' : '-') : (s ? ' + ' : '')) + body;
    });
    return s || '0';
  };
  const polyE = (cs, v) => cs.map((c, i) => '(' + c + ')*' + (v || 'x') + '^' + (cs.length - 1 - i)).join('+');
  const polyV = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
  const r2 = x => Math.round(x * 100) / 100;
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, k) => Math.round(fact(n) / (fact(k) * fact(n - k)));
  const round2 = ' Round to 2 decimal places.';

  // ---------- answer checking ----------
  const close = (u, a, tol) => Math.abs(u - a) <= (tol != null ? tol : 1e-6 * Math.max(1, Math.abs(a)));
  // Split a typed list at its top-level commas. Brackets around the whole list, or around groups of values
  // such as (1, 2), (3, 4), are dropped; brackets inside a value, such as sqrt(2), are kept.
  const OPEN = '([', CLOSE = ')]', PAIR = { '(': ')', '[': ']', '<': '>', '⟨': '⟩' };
  const splitTop = s => {
    s = s.trim();
    if (s.length > 1 && PAIR[s[0]] === s[s.length - 1]) {
      let d = 0, whole = true;
      for (let i = 0; i < s.length - 1 && whole; i++) { if (OPEN.includes(s[i])) d++; else if (CLOSE.includes(s[i])) d--; if (d === 0 && OPEN.includes(s[0])) whole = false; }
      if (whole) s = s.slice(1, -1);
    }
    const out = []; let d = 0, cur = '';
    for (const ch of s) { if (OPEN.includes(ch)) d++; else if (CLOSE.includes(ch)) d--; if ((ch === ',' || ch === ';') && d <= 0) { out.push(cur); cur = ''; } else cur += ch; }
    out.push(cur);
    return [].concat(...out.filter(t => t.trim() !== '').map(t => (/^\s*[(\[<⟨].*[,;]/.test(t) ? splitTop(t) : [t])));
  };
  const listParts = s => splitTop(s).map(t => t.replace(/^\s*[a-zA-Z]\s*=/, '')).filter(t => t.trim() !== '');
  const parseList = s => listParts(s).map(M.num);

  // ---------- preview of a typed answer ----------
  // Shows the answer box's contents as typeset math on every keystroke, so a slip such as 1/2x or a missing
  // bracket is visible before the answer is checked.
  const texOf = s => {
    let tail = '';
    const c = s.match(/\+\s*[cC]\s*$/); if (c) { s = s.slice(0, c.index); tail = ' + C'; }
    return math.parse(M.prep(s)).toTex({ parenthesis: 'auto', implicit: 'hide' }).replace(/\\log\\left\(/g, '\\ln\\left(').replace(/\\exp\\left\((.*?)\\right\)/g, 'e^{$1}') + tail;
  };
  M.preview = function (inp, kind) {
    const el = h('div', { class: 'mprev noprint', 'aria-live': 'polite' });
    const upd = () => {
      const v = inp.value;
      el.hidden = !v.trim(); if (el.hidden) return;
      const isList = kind === 'list' || kind === 'set';
      if (!isList && kind !== 'complex' && /(^|[^<>!=])=(?!=)/.test(v)) { el.className = 'mprev noprint wait'; el.textContent = 'Type only the answer, without the “y =” or “f\'(x) =” in front.'; return; }
      try {
        const tex = isList ? listParts(v).map(texOf).join(',\\;\\;') : texOf(v);
        el.className = 'mprev noprint'; el.innerHTML = '<span>Reads as</span> ' + M.texHTML(tex);
      } catch (e) { el.className = 'mprev noprint wait'; el.textContent = 'Not complete yet: check for a missing number or bracket.'; }
    };
    inp.addEventListener('input', upd); upd();
    return el;
  };
  function exprEq(user, ref, p, upToConst) {
    const vars = p.vars || ['x'], range = p.range || [0.4, 2.2];
    const fu = M.fn(user, vars), fr = M.fn(ref, vars);
    math.parse(M.prep(user));
    let good = 0, diff = null;
    for (let i = 0; i < 12; i++) {
      const pt = vars.map(() => range[0] + Math.random() * (range[1] - range[0]));
      const a = fr(...pt), u = fu(...pt);
      if (!isFinite(a)) continue;
      if (!isFinite(u)) return false;
      if (upToConst) { if (diff == null) diff = u - a; if (!close(u - a, diff, 1e-6 * Math.max(1, Math.abs(a)))) return false; }
      else if (!close(u, a, 1e-6 * Math.max(1, Math.abs(a)))) return false;
      good++;
    }
    return good >= 3;
  }
  function check(p, input) {
    const type = p.type || (Array.isArray(p.a) ? 'list' : typeof p.a === 'number' ? 'num' : 'expr');
    if (type === 'num') return close(M.num(input), p.a, p.tol);
    if (type === 'list' || type === 'set') {
      let u = parseList(input), a = p.a.slice();
      if (u.length !== a.length) throw new Error('Enter ' + a.length + ' values separated by commas.');
      if (type === 'set') { u.sort((x, y) => x - y); a.sort((x, y) => x - y); }
      return a.every((v, i) => close(u[i], v, p.tol));
    }
    if (type === 'expr') { if (p.must && !p.must.test(input)) throw new Error(p.mustMsg || 'Check the form of your answer.'); return exprEq(input, p.a, p); }
    if (type === 'antideriv') return exprEq(input.replace(/\+\s*[cC]\s*$/, ''), p.a, p, true);
    if (type === 'complex') { const u = math.complex(math.evaluate(M.prep(input))), a = math.complex(p.a); return Math.hypot(u.re - a.re, u.im - a.im) < 1e-6; }
    return String(input).trim().toLowerCase() === String(p.a).toLowerCase();
  }
  function answerHTML(p) {
    if (p.show) return p.show;
    const type = p.type || (Array.isArray(p.a) ? 'list' : typeof p.a === 'number' ? 'num' : 'expr');
    if (type === 'num') return T(M.ntex(p.a, 4));
    if (type === 'list' || type === 'set') return T(p.a.map(v => M.ntex(v, 4)).join(',\\;'));
    if (type === 'expr') return T(M.toTex(p.a));
    if (type === 'antideriv') return T(M.toTex(p.a) + ' + C');
    return p.a;
  }
  const hints = {
    num: 'Enter a number. Fractions (3/4) and expressions (sqrt(2), pi/3, 2^5) work.', list: 'Enter the values in order, separated by commas.',
    set: 'Enter all values separated by commas, in any order.', expr: 'Enter an expression, e.g. 3x^2 + 2x, sin(2x), e^(3x), sqrt(x), ln(x).',
    antideriv: 'Enter an antiderivative. The + C is optional.', complex: 'Enter as a + bi, e.g. 3 - 2i.'
  };

  // Render a quiz that draws problems from the given generator ids.
  M.quiz = function (el, ids, title) {
    ids = ids.filter(id => M.gens[id]);
    if (!ids.length) { el.textContent = ''; return; }
    el.className = 'quiz'; el.innerHTML = '';
    let p, lastId, right = 0, total = 0, streak = 0, firstTry = true, solved = false;
    const score = h('span', { class: 'score' }), q = h('div', { class: 'q' }), ans = h('div'), fb = h('div');
    el.append(h('div', { class: 'qhead' }, h('span', null, title || 'Practice'), score), q, ans, fb);
    const upd = () => { score.textContent = total ? right + ' / ' + total + ' correct' + (streak > 1 ? ' · streak ' + streak : '') : 'Unlimited problems'; };
    const finish = ok => {
      if (!solved) { total++; if (ok && firstTry) { right++; streak++; M.store.set('solved', M.store.get('solved', 0) + 1); } else streak = 0; solved = true; upd(); }
    };
    const showSol = ok => {
      fb.className = 'fb ' + (ok ? 'ok' : 'sol');
      fb.innerHTML = (ok ? '<b>Correct!</b> ' : '<b>Answer:</b> ') + (ok && !p.sol ? '' : answerHTML(p)) + (ok || !M.formulas ? (p.sol ? '<div>' + p.sol + '</div>' : '') : M.formulas.explain(p));
      M.typeset(fb); nextBtn.focus();
    };
    const nextBtn = M.btn('Next problem →', () => next());
    const submit = val => {
      if (solved) return;
      let ok;
      try { ok = check(p, val); } catch (e) { fb.className = 'fb no'; fb.textContent = e.message || 'Could not read that answer.'; return; }
      if (ok) { finish(true); showSol(true); }
      else { firstTry = false; fb.className = 'fb no'; fb.textContent = 'Not quite. Try again, or show the solution.'; }
    };
    function next() {
      let id; do { id = pick(ids); } while (ids.length > 1 && id === lastId);
      lastId = id; p = M.gens[id].fn(); p.gid = id; firstTry = true; solved = false;
      q.innerHTML = p.q; M.typeset(q); fb.className = ''; fb.innerHTML = ''; ans.innerHTML = '';
      const give = M.btn('Show solution', () => { firstTry = false; finish(false); showSol(false); }, 'ghost');
      if (p.type === 'mc') {
        const opts = p.choices.slice().sort(() => Math.random() - 0.5);
        const row = h('div', { class: 'choices' }, opts.map(c => h('button', { type: 'button', html: c, onclick: () => {
          if (solved) return;
          if (c === p.a) { finish(true); showSol(true); } else { firstTry = false; fb.className = 'fb no'; fb.textContent = 'Not quite. Try another choice.'; }
        } })));
        M.typeset(row); ans.append(row, h('div', { class: 'ansrow', style: 'margin-top:.6rem' }, give, nextBtn));
      } else {
        const type = p.type || (Array.isArray(p.a) ? 'list' : typeof p.a === 'number' ? 'num' : 'expr');
        const inp = h('input', { type: 'text', placeholder: 'Your answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Your answer' });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { solved ? next() : submit(inp.value); } });
        ans.append(h('div', { class: 'ansrow' }, inp, M.btn('Check', () => submit(inp.value)), give, nextBtn), M.preview(inp, type), h('div', { class: 'hint' }, p.hint || hints[type] || ''));
      }
      upd();
    }
    next();
  };
  M.checkAnswer = check;
  M.answerHTML = answerHTML;

  // =================== ARITHMETIC ===================
  G('arith.add', 'Addition', () => { const a = R(12, 999), b = R(12, 999); return { q: T(a + ' + ' + b + ' = \\,?'), a: a + b }; });
  G('arith.sub', 'Subtraction', () => { const a = R(100, 999), b = R(12, a); return { q: T(a + ' - ' + b + ' = \\,?'), a: a - b }; });
  G('arith.mul', 'Multiplication', () => { const a = R(2, 12), b = R(3, 99); return { q: T(a + ' \\times ' + b + ' = \\,?'), a: a * b, sol: b < 10 || b % 10 === 0 ? '' : 'Split it up: ' + T(a + '\\times' + (b - b % 10) + ' + ' + a + '\\times' + (b % 10) + ' = ' + a * (b - b % 10) + ' + ' + a * (b % 10)) }; });
  G('arith.div', 'Division', () => { const b = R(2, 12), k = R(3, 40); return { q: T(b * k + ' \\div ' + b + ' = \\,?'), a: k, sol: 'Check: ' + T(b + '\\times' + k + '=' + b * k) }; });
  G('arith.pemdas', 'Order of operations', () => {
    const a = R(2, 9), b = R(2, 9), c = R(2, 6), d = R(2, 5), k = R(2, 6);
    return pick([
      { q: T(a + ' + ' + b + ' \\times ' + c), a: a + b * c, sol: 'Multiply first: ' + T(b + '\\times' + c + '=' + b * c) + ', then add.' },
      { q: T('(' + a + ' + ' + b + ') \\times ' + c + ' - ' + d), a: (a + b) * c - d, sol: 'Parentheses, then multiply, then subtract.' },
      { q: T(a + ' \\times ' + b + ' - ' + d * k + ' \\div ' + d), a: a * b - k, sol: 'Multiply and divide left to right: ' + T(a * b + ' - ' + k) },
      { q: T(a + ' + ' + c + '^2 \\times ' + d), a: a + c * c * d, sol: 'Exponent first: ' + T(c + '^2=' + c * c) + ', then multiply, then add.' },
      { q: T('(' + (a + b) + ' - ' + b + ')^2 + ' + d * k + ' \\div ' + d), a: a * a + k, sol: T(a + '^2 + ' + k) }
    ]);
  });
  G('arith.fracadd', 'Adding fractions', () => {
    const b = R(2, 9), d = R(2, 9), a = R(1, b - 1 || 1), c = R(1, d - 1 || 1), sub = Math.random() < .4 && a / b > c / d, L = M.lcm(b, d);
    const n = a * (L / b) + (sub ? -1 : 1) * c * (L / d);
    return { q: T('\\dfrac{' + a + '}{' + b + '} ' + (sub ? '-' : '+') + ' \\dfrac{' + c + '}{' + d + '} = \\,?'), a: n / L, show: T(M.fracTex(n, L)), hint: 'Enter a fraction like 7/12.',
      sol: 'Common denominator ' + L + ': ' + T('\\frac{' + a * (L / b) + '}{' + L + '} ' + (sub ? '-' : '+') + ' \\frac{' + c * (L / d) + '}{' + L + '} = \\frac{' + n + '}{' + L + '}') };
  });
  G('arith.fracmul', 'Multiplying and dividing fractions', () => {
    const a = R(1, 9), b = R(2, 9), c = R(1, 9), d = R(2, 9), div = Math.random() < .5;
    return div ? { q: T('\\dfrac{' + a + '}{' + b + '} \\div \\dfrac{' + c + '}{' + d + '} = \\,?'), a: a * d / (b * c), show: T(M.fracTex(a * d, b * c)), hint: 'Enter a fraction like 7/12.', sol: 'Flip the second fraction and multiply: ' + T('\\frac{' + a + '}{' + b + '}\\times\\frac{' + d + '}{' + c + '}') }
      : { q: T('\\dfrac{' + a + '}{' + b + '} \\times \\dfrac{' + c + '}{' + d + '} = \\,?'), a: a * c / (b * d), show: T(M.fracTex(a * c, b * d)), hint: 'Enter a fraction like 7/12.', sol: 'Multiply tops and bottoms: ' + T('\\frac{' + a * c + '}{' + b * d + '}') + ', then simplify.' };
  });
  G('arith.percent', 'Percents', () => {
    const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), n = R(1, 30) * 20;
    return pick([{ q: 'What is ' + p + '% of ' + n + '?', a: p * n / 100, sol: T(p / 100 + '\\times' + n) },
      { q: p * n / 100 + ' is what percent of ' + n + '?', a: p, sol: T('\\frac{' + p * n / 100 + '}{' + n + '}\\times 100') }]);
  });
  G('arith.fracdec', 'Fractions to decimals', () => { const d = pick([2, 4, 5, 8, 10, 20, 25]), n = R(1, d - 1); return { q: 'Write ' + T('\\dfrac{' + n + '}{' + d + '}') + ' as a decimal.', a: n / d, show: String(n / d), sol: 'Divide: ' + T(n + '\\div' + d) }; });
  G('arith.gcd', 'Greatest common factor', () => { const g = R(2, 12), a = g * R(2, 9), b = g * R(2, 9); return { q: 'Find the greatest common factor of ' + a + ' and ' + b + '.', a: M.gcd(a, b) }; });
  G('arith.lcm', 'Least common multiple', () => { const a = R(2, 15), b = R(2, 15); return { q: 'Find the least common multiple of ' + a + ' and ' + b + '.', a: M.lcm(a, b) }; });
  G('arith.round', 'Rounding', () => { const n = R(1000, 99999), [w, m] = pick([['ten', 10], ['hundred', 100], ['thousand', 1000]]); return { q: 'Round ' + n.toLocaleString('en-US') + ' to the nearest ' + w + '.', a: Math.round(n / m) * m, hint: 'Enter the number without commas.' }; });

  // =================== PRE-ALGEBRA ===================
  G('prealg.int', 'Integer operations', () => {
    const a = nz(-12, 12), b = nz(-12, 12), op = pick(['+', '-', '\\times']);
    return { q: T(pa(a) + ' ' + op + ' ' + pa(b) + ' = \\,?'), a: op === '+' ? a + b : op === '-' ? a - b : a * b, sol: op === '-' ? 'Subtracting is adding the opposite: ' + T(a + ' + ' + pa(-b)) : op === '+' ? '' : 'Same signs give a positive product, different signs a negative one.' };
  });
  G('prealg.exp', 'Exponents', () => { const a = nz(-5, 6), n = R(2, 4); return { q: 'Evaluate ' + T(pa(a) + '^{' + n + '}'), a: Math.pow(a, n), sol: 'Use ' + pa(a) + ' as a factor ' + n + ' times.' }; });
  G('prealg.root', 'Square and cube roots', () => { const cube = Math.random() < .3, a = cube ? R(2, 6) : R(2, 15); return { q: 'Evaluate ' + T(cube ? '\\sqrt[3]{' + a ** 3 + '}' : '\\sqrt{' + a * a + '}'), a }; });
  G('prealg.prop', 'Proportions', () => { const a = R(2, 9), b = R(2, 9), k = R(2, 8); return { q: 'Solve for ' + T('x') + ': ' + T('\\dfrac{' + a + '}{' + b + '} = \\dfrac{x}{' + b * k + '}'), a: a * k, sol: 'Cross-multiply: ' + T(b + 'x = ' + a + '\\cdot' + b * k) }; });
  G('prealg.eval', 'Evaluating expressions', () => { const cs = [nz(-4, 4), nz(-6, 6), R(-9, 9)], x = nz(-4, 4); return { q: 'Evaluate ' + T(poly(cs)) + ' when ' + T('x = ' + x) + '.', a: polyV(cs, x), sol: T(cs[0] + '(' + x + ')^2 ' + sg(cs[1]) + '(' + x + ')' + (cs[2] ? ' ' + sg(cs[2]) : '')) }; });
  G('prealg.onestep', 'One-step equations', () => {
    const x = nz(-12, 12), a = nz(-9, 9), m = Math.abs(a) === 1 ? 2 * a : a;
    return pick([{ q: 'Solve: ' + T('x ' + sg(a) + ' = ' + (x + a)), a: x }, { q: 'Solve: ' + T(m + 'x = ' + m * x), a: x, sol: 'Divide both sides by ' + m + '.' }, { q: 'Solve: ' + T('\\dfrac{x}{' + m + '} = ' + x), a: x * m, sol: 'Multiply both sides by ' + m + '.' }]);
  });
  G('prealg.twostep', 'Two-step equations', () => { const x = nz(-9, 9), a0 = nz(-8, 8), a = Math.abs(a0) === 1 ? 2 * a0 : a0, b = nz(-12, 12); return { q: 'Solve: ' + T(poly([a, b]) + ' = ' + (a * x + b)), a: x, sol: T(co(a) + 'x = ' + a * x) + ', then divide by ' + a + '.' }; });
  G('prealg.sci', 'Scientific notation', () => {
    const m = R(11, 99) / 10, e = nz(-6, 8);
    return pick([{ q: 'Write ' + T(m + ' \\times 10^{' + e + '}') + ' as an ordinary number.', a: m * Math.pow(10, e), tol: Math.abs(m * Math.pow(10, e)) * 1e-9, show: (m * Math.pow(10, e)).toLocaleString('en-US', { maximumFractionDigits: 10 }) },
      { q: T((m * Math.pow(10, e)).toLocaleString('en-US', { maximumFractionDigits: 10, useGrouping: false }) + ' = ' + m + ' \\times 10^{n}') + '. What is ' + T('n') + '?', a: e }]);
  });
  G('prealg.pctchange', 'Percent change', () => { const a = R(2, 20) * 10, p = pick([-50, -25, -20, -10, 10, 20, 25, 50, 100]); return { q: 'A value changes from ' + a + ' to ' + (a + a * p / 100) + '. What is the percent change? (Use a negative number for a decrease.)', a: p, sol: T('\\dfrac{\\text{new}-\\text{old}}{\\text{old}}\\times 100') }; });
  G('prealg.ratio', 'Unit rates', () => { const r = R(2, 15), n = R(2, 9), m = R(2, 12); return { q: 'A car uses ' + n + ' gallons to go ' + r * n * 2 + ' miles. At the same rate, how many miles on ' + m + ' gallons?', a: r * 2 * m, sol: 'Unit rate: ' + r * 2 + ' miles per gallon.' }; });

  // =================== ALGEBRA I ===================
  G('alg1.linear', 'Linear equations', () => {
    const x = nz(-9, 9), a = nz(-8, 8); let c; do { c = nz(-8, 8); } while (c === a); const b = R(-12, 12), d = a * x + b - c * x;
    return { q: 'Solve: ' + T(poly([a, b]) + ' = ' + poly([c, d])), a: x, sol: 'Collect \\(x\\) terms: ' + T(co(a - c) + 'x = ' + (d - b)) };
  });
  G('alg1.ineq', 'Inequalities', () => {
    const a = nz(-6, 6), k = nz(-8, 8), b = R(-10, 10), lt = Math.random() < .5, flip = a < 0;
    const ans = 'x ' + ((lt !== flip) ? '<' : '>') + ' ' + k;
    return { type: 'mc', q: 'Solve: ' + T(poly([a, b]) + (lt ? ' < ' : ' > ') + (a * k + b)), a: T(ans), choices: [T('x < ' + k), T('x > ' + k), T('x < ' + (-k)), T('x > ' + (-k))], sol: flip ? 'Dividing by a negative number flips the inequality sign.' : 'Subtract, then divide by a positive number (the sign stays).' };
  });
  G('alg1.slope', 'Slope', () => { const x1 = R(-6, 6), y1 = R(-6, 6), x2 = x1 + nz(-6, 6), y2 = R(-6, 6); return { q: 'Find the slope of the line through ' + T('(' + x1 + ',' + y1 + ')') + ' and ' + T('(' + x2 + ',' + y2 + ')') + '.', a: (y2 - y1) / (x2 - x1), sol: T('m = \\dfrac{' + y2 + ' - ' + pa(y1) + '}{' + x2 + ' - ' + pa(x1) + '}') }; });
  G('alg1.intercept', 'Equation of a line', () => { const m = nz(-5, 5), x = nz(-5, 5), y = R(-8, 8); return { q: 'A line has slope ' + T(m) + ' and passes through ' + T('(' + x + ',' + y + ')') + '. What is its y-intercept ' + T('b') + '?', a: y - m * x, sol: T('y = mx + b \\Rightarrow ' + y + ' = ' + m + '(' + x + ') + b') }; });
  G('alg1.system', 'Systems of equations', () => {
    const x = R(-6, 6), y = R(-6, 6); let a, b, c, d; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); } while (a * d - b * c === 0);
    return { q: 'Solve the system. Enter ' + T('x, y') + '.' + T('\\begin{cases}' + poly([a, 0]) + ' ' + sg(b).replace(/ 1$/, ' ') + 'y = ' + (a * x + b * y) + '\\\\' + poly([c, 0]) + ' ' + sg(d).replace(/ 1$/, ' ') + 'y = ' + (c * x + d * y) + '\\end{cases}'), a: [x, y], sol: 'Use elimination or substitution, then check both equations.' };
  });
  G('alg1.exprules', 'Exponent rules', () => {
    const a = R(2, 9), b = R(2, 9), c = R(1, 6);
    return pick([{ q: T('x^{' + a + '} \\cdot x^{' + b + '} = x^{n}') + '. Find ' + T('n') + '.', a: a + b, sol: 'Same base, multiply: add exponents.' }, { q: T('\\dfrac{x^{' + (a + c) + '}}{x^{' + c + '}} = x^{n}') + '. Find ' + T('n') + '.', a, sol: 'Same base, divide: subtract exponents.' },
      { q: T('(x^{' + a + '})^{' + b + '} = x^{n}') + '. Find ' + T('n') + '.', a: a * b, sol: 'Power of a power: multiply exponents.' }, { q: T('x^{-' + a + '} \\cdot x^{' + b + '} = x^{n}') + '. Find ' + T('n') + '.', a: b - a }]);
  });
  G('alg1.expand', 'Multiplying binomials', () => { const a = nz(-4, 4), b = nz(-7, 7), c = nz(-4, 4), d = nz(-7, 7); return { q: 'Expand: ' + T('(' + poly([a, b]) + ')(' + poly([c, d]) + ')'), a: polyE([a * c, a * d + b * c, b * d]), show: T(poly([a * c, a * d + b * c, b * d])), must: /^[^()]*$|\^/, sol: 'FOIL: first, outer, inner, last.' }; });
  G('alg1.factor', 'Factoring trinomials', () => {
    const r = nz(-8, 8), s = nz(-8, 8);
    return { q: 'Factor: ' + T(poly([1, r + s, r * s])), a: '(x+(' + r + '))*(x+(' + s + '))', show: T('(x ' + sg(r) + ')(x ' + sg(s) + ')'), must: /\(.*\)/, mustMsg: 'Write it as a product, like (x+2)(x-5).', hint: 'Enter factored form, e.g. (x+2)(x-5).', sol: 'Find two numbers that multiply to ' + r * s + ' and add to ' + (r + s) + '.' };
  });
  G('alg1.quad', 'Solving quadratics', () => {
    const r = R(-8, 8); let s; do { s = R(-8, 8); } while (s === r); const a = pick([1, 1, 1, 2, -1, 3]);
    return { type: 'set', q: 'Find both solutions: ' + T(poly([a, -a * (r + s), a * r * s]) + ' = 0'), a: [r, s], sol: 'Factor' + (a !== 1 ? ' out ' + a + ', then factor' : '') + ': ' + T(co(a) + [r, s].map(v => v ? '(x ' + sg(-v) + ')' : 'x').sort().reverse().join('') + ' = 0') + ', or use the quadratic formula.' };
  });
  G('alg1.disc', 'The discriminant', () => {
    const a = nz(-4, 4), b = R(-8, 8), c = R(-6, 6), D = b * b - 4 * a * c;
    return { type: 'mc', q: 'How many real solutions does ' + T(poly([a, b, c]) + ' = 0') + ' have?', a: D > 0 ? 'Two' : D === 0 ? 'One' : 'None', choices: ['Two', 'One', 'None'], sol: T('b^2 - 4ac = ' + D) };
  });

  // =================== GEOMETRY ===================
  G('geom.angles', 'Angle pairs', () => { const a = R(5, 85), s = Math.random() < .5; return { q: 'An angle measures ' + (s ? a + 60 : a) + '°. What is its ' + (s ? 'supplement' : 'complement') + ' (in degrees)?', a: s ? 180 - (a + 60) : 90 - a, sol: s ? 'Supplementary angles add to 180°.' : 'Complementary angles add to 90°.' }; });
  G('geom.triangle', 'Triangle angle sum', () => { const a = R(20, 100), b = R(20, 150 - a); return { q: 'Two angles of a triangle are ' + a + '° and ' + b + '°. Find the third angle.', a: 180 - a - b, sol: 'The angles of a triangle add to 180°.' }; });
  G('geom.pythag', 'Pythagorean theorem', () => {
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 4);
    return Math.random() < .5 ? { q: 'A right triangle has legs ' + a * k + ' and ' + b * k + '. Find the hypotenuse.', a: c * k, sol: T('c = \\sqrt{' + (a * k) ** 2 + ' + ' + (b * k) ** 2 + '}') }
      : { q: 'A right triangle has hypotenuse ' + c * k + ' and one leg ' + a * k + '. Find the other leg.', a: b * k, sol: T('b = \\sqrt{' + (c * k) ** 2 + ' - ' + (a * k) ** 2 + '}') };
  });
  G('geom.area', 'Area', () => {
    const a = R(2, 15), b = R(2, 15), c = R(2, 15);
    return pick([{ q: 'Find the area of a rectangle ' + a + ' by ' + b + '.', a: a * b }, { q: 'Find the area of a triangle with base ' + a + ' and height ' + b + '.', a: a * b / 2, sol: T('A = \\tfrac12 bh') },
      { q: 'Find the area of a trapezoid with parallel sides ' + a + ' and ' + b + ' and height ' + c + '.', a: (a + b) * c / 2, sol: T('A = \\tfrac12 (b_1 + b_2)h') },
      { q: 'Find the area of a circle with radius ' + a + '.' + round2, a: Math.PI * a * a, tol: 0.006, sol: T('A = \\pi r^2 = ' + a * a + '\\pi') }]);
  });
  G('geom.circle', 'Circles', () => { const r = R(2, 20), d = Math.random() < .5; return { q: 'Find the circumference of a circle with ' + (d ? 'diameter ' + 2 * r : 'radius ' + r) + '.' + round2, a: 2 * Math.PI * r, tol: 0.006, sol: T('C = 2\\pi r = ' + 2 * r + '\\pi') }; });
  G('geom.volume', 'Volume', () => {
    const a = R(2, 9), b = R(2, 9), c = R(2, 9);
    return pick([{ q: 'Find the volume of a box ' + a + ' × ' + b + ' × ' + c + '.', a: a * b * c }, { q: 'Find the volume of a cylinder with radius ' + a + ' and height ' + b + '.' + round2, a: Math.PI * a * a * b, tol: 0.006, sol: T('V = \\pi r^2 h') },
      { q: 'Find the volume of a sphere with radius ' + a + '.' + round2, a: 4 / 3 * Math.PI * a ** 3, tol: 0.006, sol: T('V = \\tfrac43\\pi r^3') }, { q: 'Find the volume of a cone with radius ' + a + ' and height ' + b + '.' + round2, a: Math.PI * a * a * b / 3, tol: 0.006, sol: T('V = \\tfrac13\\pi r^2 h') }]);
  });
  G('geom.distance', 'Distance and midpoint', () => {
    const x1 = R(-8, 8), y1 = R(-8, 8), [a, b] = pick([[3, 4], [6, 8], [5, 12], [8, 15], [4, 3], [12, 5]]), x2 = x1 + a * pick([1, -1]), y2 = y1 + b * pick([1, -1]);
    return Math.random() < .5 ? { q: 'Find the distance between ' + T('(' + x1 + ',' + y1 + ')') + ' and ' + T('(' + x2 + ',' + y2 + ')') + '.', a: Math.hypot(a, b), sol: T('d = \\sqrt{(' + (x2 - x1) + ')^2 + (' + (y2 - y1) + ')^2}') }
      : { q: 'Find the midpoint of the segment from ' + T('(' + x1 + ',' + y1 + ')') + ' to ' + T('(' + x2 + ',' + y2 + ')') + '. Enter ' + T('x, y') + '.', a: [(x1 + x2) / 2, (y1 + y2) / 2], sol: 'Average the x-coordinates and the y-coordinates.' };
  });
  G('geom.polygon', 'Polygon angles', () => { const n = R(4, 12); return pick([{ q: 'What is the sum of the interior angles of a polygon with ' + n + ' sides (in degrees)?', a: (n - 2) * 180, sol: T('(n-2)\\cdot 180^\\circ') }, { q: 'What is each interior angle of a regular polygon with ' + n + ' sides (in degrees)?', a: (n - 2) * 180 / n, tol: 0.01, sol: T('\\dfrac{(n-2)\\cdot 180^\\circ}{n}') }]); });
  G('geom.similar', 'Similar figures', () => { const a = R(2, 9), b = R(2, 9), k = R(2, 6); return { q: 'Two triangles are similar. Sides ' + a + ' and ' + b + ' in the small one match sides ' + a * k + ' and ' + T('x') + ' in the large one. Find ' + T('x') + '.', a: b * k, sol: 'Scale factor: ' + T(a * k + '\\div' + a + ' = ' + k) }; });

  // =================== ALGEBRA II ===================
  G('alg2.feval', 'Function notation', () => { const cs = [nz(-3, 3), R(-5, 5), R(-6, 6)], x = nz(-4, 4); return { q: 'If ' + T('f(x) = ' + poly(cs)) + ', find ' + T('f(' + x + ')') + '.', a: polyV(cs, x) }; });
  G('alg2.complex', 'Complex numbers', () => {
    const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5), z = (x, y) => '(' + x + ' ' + sgc(y) + 'i)';
    return { type: 'complex', q: 'Multiply: ' + T(z(a, b) + z(c, d)), a: { re: a * c - b * d, im: a * d + b * c }, show: T((a * c - b * d) + (a * d + b * c ? ' ' + sgc(a * d + b * c) + 'i' : '')), sol: 'FOIL and use ' + T('i^2 = -1') + '.' };
  });
  G('alg2.log', 'Logarithms', () => {
    const b = pick([2, 3, 4, 5, 10]), k = R(1, b > 4 ? 3 : 5);
    return pick([{ q: 'Evaluate ' + T('\\log_{' + b + '} ' + Math.pow(b, k)), a: k, sol: T(b + '^{' + k + '} = ' + Math.pow(b, k)) }, { q: 'Evaluate ' + T('\\log_{' + b + '} \\dfrac{1}{' + Math.pow(b, k) + '}'), a: -k, sol: T(b + '^{-' + k + '} = \\frac{1}{' + Math.pow(b, k) + '}') },
      { q: 'Solve: ' + T('\\log_{' + b + '} x = ' + k), a: Math.pow(b, k), sol: 'Rewrite as an exponential: ' + T('x = ' + b + '^{' + k + '}') }]);
  });
  G('alg2.expeq', 'Exponential equations', () => { const b = pick([2, 3, 5]), c = nz(-4, 4), k = pick([1, 2, 3]); let x; do { x = R(-3, 5); } while (Math.abs(k * x + c) > (b === 2 ? 10 : b === 3 ? 6 : 4)); return { q: 'Solve: ' + T(b + '^{' + poly([k, c]) + '} = ' + (k * x + c < 0 ? '\\dfrac{1}{' + Math.pow(b, -(k * x + c)) + '}' : Math.pow(b, k * x + c))), a: x, sol: 'Write the right side as a power of ' + b + ', then set the exponents equal.' }; });
  G('alg2.arith', 'Arithmetic sequences', () => { const a = R(-10, 10), d = nz(-6, 6), n = R(8, 30); return { q: 'An arithmetic sequence starts ' + [0, 1, 2, 3].map(i => a + i * d).join(', ') + ', … Find term number ' + n + '.', a: a + (n - 1) * d, sol: T('a_n = a_1 + (n-1)d = ' + a + ' + ' + (n - 1) + '(' + d + ')') }; });
  G('alg2.geosum', 'Geometric series', () => { const a = R(1, 5), r = pick([2, 3, -2]), n = R(4, 7); return { q: 'Find the sum of the first ' + n + ' terms: ' + [0, 1, 2].map(i => pa(a * r ** i)).join(' + ') + ' + …', a: a * (1 - r ** n) / (1 - r), sol: T('S_n = a\\dfrac{1-r^n}{1-r}') + ' with ' + T('a=' + a + ', r=' + r) }; });
  G('alg2.remainder', 'Remainder theorem', () => { const cs = [1, R(-4, 4), R(-5, 5), R(-6, 6)], c = nz(-3, 3); return { q: 'Find the remainder when ' + T(poly(cs)) + ' is divided by ' + T('x ' + sg(-c)) + '.', a: polyV(cs, c), sol: 'Remainder theorem: the remainder is ' + T('f(' + c + ')') + '.' }; });
  G('alg2.inverse', 'Inverse functions', () => { const a = nz(-5, 5), b = R(-9, 9), x = R(-6, 6); return { q: 'If ' + T('f(x) = ' + poly([a, b])) + ', find ' + T('f^{-1}(' + (a * x + b) + ')') + '.', a: x, sol: 'Solve ' + T(poly([a, b]) + ' = ' + (a * x + b)) + '.' }; });
  G('alg2.rational', 'Rational functions', () => {
    const a = nz(-5, 5), b = nz(-6, 6), c = nz(-4, 4), d = nz(-6, 6);
    return pick([{ q: 'Find the horizontal asymptote ' + T('y = \\,?') + ' of ' + T('f(x) = \\dfrac{' + poly([a, b]) + '}{' + poly([c, d]) + '}'), a: a / c, sol: 'Same degree top and bottom: ratio of leading coefficients.' },
      { q: 'Find the vertical asymptote ' + T('x = \\,?') + ' of ' + T('f(x) = \\dfrac{' + poly([a, b]) + '}{' + poly([1, d]) + '}'), a: -d, sol: 'Set the denominator equal to zero.' }].filter((p, i) => i === 0 || a * (-d) + b !== 0));
  });
  G('alg2.compose', 'Composition', () => { const a = nz(-3, 3), b = R(-5, 5), c = R(-4, 4), x = R(-3, 3); return { q: 'Let ' + T('f(x) = ' + poly([a, b])) + ' and ' + T('g(x) = ' + poly([1, 0, c])) + '. Find ' + T('f(g(' + x + '))') + '.', a: a * (x * x + c) + b, sol: 'Inside first: ' + T('g(' + x + ') = ' + (x * x + c)) }; });

  // =================== TRIGONOMETRY ===================
  G('trig.rad', 'Degrees and radians', () => {
    const d = pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360]), f = M.frac(d / 180, 12);
    const rt = (f.n === 1 ? '' : f.n) + '\\pi' + (f.d === 1 ? '' : '/' + f.d);
    return Math.random() < .5 ? { q: 'Convert ' + d + '° to radians.', a: d * Math.PI / 180, show: T(rt), hint: 'Use pi, e.g. 3pi/4.', sol: 'Multiply by ' + T('\\pi/180') }
      : { q: 'Convert ' + T(rt) + ' radians to degrees.', a: d, sol: 'Multiply by ' + T('180/\\pi') };
  });
  G('trig.exact', 'Exact trig values', () => {
    const d = pick([0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]), fn = pick(['sin', 'cos', 'tan']);
    if (fn === 'tan' && d % 180 === 90) return M.gens['trig.exact'].fn();
    const ex = M.exactTrig(d), v = Math[fn](d * Math.PI / 180);
    const show = fn === 'cos' ? ex[0] : fn === 'sin' ? ex[1] : M.fmt(v, 4) === '0' ? '0' : ({ '0.5774': '\\frac{\\sqrt3}{3}', '1.7321': '\\sqrt3', '1': '1' }[M.fmt(Math.abs(v), 4)] || M.fmt(Math.abs(v), 4));
    return { q: 'Find the exact value of ' + T('\\' + fn + ' ' + d + '^\\circ'), a: Math.abs(v) < 1e-12 ? 0 : v, tol: 1e-3, show: T((fn === 'tan' && v < -1e-9 ? '-' : '') + show), hint: 'Enter exact values like sqrt(3)/2 or -1/2.', sol: 'Use the reference angle and the sign for that quadrant.' };
  });
  G('trig.side', 'Right triangle sides', () => {
    const ang = R(20, 70), hyp = R(5, 30), r = ang * Math.PI / 180;
    return pick([{ q: 'A right triangle has hypotenuse ' + hyp + ' and an angle of ' + ang + '°. Find the side opposite that angle.' + round2, a: hyp * Math.sin(r), tol: 0.006, sol: T('\\text{opp} = ' + hyp + '\\sin ' + ang + '^\\circ') },
      { q: 'A right triangle has an angle of ' + ang + '° with adjacent side ' + hyp + '. Find the opposite side.' + round2, a: hyp * Math.tan(r), tol: 0.006, sol: T('\\text{opp} = ' + hyp + '\\tan ' + ang + '^\\circ') }]);
  });
  G('trig.angle', 'Finding angles', () => { const o = R(2, 12), a = R(2, 12); return { q: 'In a right triangle the side opposite angle ' + T('\\theta') + ' is ' + o + ' and the adjacent side is ' + a + '. Find ' + T('\\theta') + ' in degrees, to 1 decimal place.', a: Math.atan2(o, a) * 180 / Math.PI, tol: 0.06, sol: T('\\theta = \\tan^{-1}(' + o + '/' + a + ')') }; });
  G('trig.lawcos', 'Law of cosines', () => { const a = R(4, 15), b = R(4, 15), Cg = pick([40, 50, 60, 75, 100, 120, 135]); return { q: 'A triangle has sides ' + a + ' and ' + b + ' with an included angle of ' + Cg + '°. Find the third side.' + round2, a: Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(Cg * Math.PI / 180)), tol: 0.006, sol: T('c^2 = a^2 + b^2 - 2ab\\cos C') }; });
  G('trig.lawsin', 'Law of sines', () => { const A = R(25, 80), B = R(25, 150 - A), a = R(5, 20); return { q: 'In a triangle, ' + T('A = ' + A + '^\\circ') + ', ' + T('B = ' + B + '^\\circ') + ' and side ' + T('a = ' + a) + '. Find side ' + T('b') + '.' + round2, a: a * Math.sin(B * Math.PI / 180) / Math.sin(A * Math.PI / 180), tol: 0.006, sol: T('\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}') }; });
  G('trig.period', 'Period and amplitude', () => { const A = nz(-6, 6), B = R(2, 8); return pick([{ q: 'What is the period of ' + T('y = ' + co(A) + '\\sin(' + B + 'x)') + '?', a: 2 * Math.PI / B, show: T('\\frac{2\\pi}{' + B + '}'), hint: 'Use pi, e.g. 2pi/3.' }, { q: 'What is the amplitude of ' + T('y = ' + co(A) + '\\cos(' + B + 'x)') + '?', a: Math.abs(A) }]); });
  G('trig.pyth', 'Pythagorean identity', () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), q2 = Math.random() < .5; return { q: 'If ' + T('\\sin\\theta = \\dfrac{' + a + '}{' + c + '}') + ' and ' + T('\\theta') + ' is in quadrant ' + (q2 ? 'II' : 'I') + ', find ' + T('\\cos\\theta') + '.', a: (q2 ? -1 : 1) * b / c, sol: T('\\cos^2\\theta = 1 - \\sin^2\\theta') + (q2 ? ', and cosine is negative in quadrant II.' : '') }; });
  G('trig.inverse', 'Inverse trig', () => { const [t, d] = pick([['\\sin^{-1}(1/2)', 30], ['\\cos^{-1}(1/2)', 60], ['\\tan^{-1}(1)', 45], ['\\sin^{-1}(-1)', -90], ['\\cos^{-1}(-1)', 180], ['\\cos^{-1}(0)', 90], ['\\tan^{-1}(\\sqrt3)', 60], ['\\sin^{-1}(\\sqrt2/2)', 45], ['\\cos^{-1}(-1/2)', 120], ['\\tan^{-1}(-1)', -45]]); return { q: 'Find ' + T(t) + ' in degrees.', a: d, sol: 'Ranges: arcsin and arctan give −90° to 90°, arccos gives 0° to 180°.' }; });

  // =================== PRECALCULUS ===================
  G('precalc.vecmag', 'Vector magnitude', () => { const [a, b] = pick([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [2, 3]]), s = pick([1, -1]); return { q: 'Find the magnitude of ' + T('\\langle ' + s * a + ', ' + b + ' \\rangle') + '.' + (Number.isInteger(Math.hypot(a, b)) ? '' : round2), a: Math.hypot(a, b), tol: 0.006 }; });
  G('precalc.dot', 'Dot product', () => { const v = [0, 0, 0, 0].map(() => R(-7, 7)); return { q: 'Compute ' + T('\\langle ' + v[0] + ', ' + v[1] + ' \\rangle \\cdot \\langle ' + v[2] + ', ' + v[3] + ' \\rangle'), a: v[0] * v[2] + v[1] * v[3] }; });
  G('precalc.polar', 'Polar to rectangular', () => { const r = R(2, 8), d = pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300]); return { q: 'Convert the polar point ' + T('(r, \\theta) = (' + r + ', ' + d + '^\\circ)') + ' to rectangular. Enter ' + T('x, y') + ' to 2 decimals.', a: [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)], tol: 0.006, sol: T('x = r\\cos\\theta,\\; y = r\\sin\\theta') }; });
  G('precalc.limit', 'Limits', () => {
    const a = nz(-6, 6), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5);
    return pick([{ q: 'Find ' + T('\\displaystyle\\lim_{x\\to ' + a + '} \\dfrac{x^2 - ' + a * a + '}{x ' + sg(-a) + '}'), a: 2 * a, sol: 'Factor the top as ' + T('(x ' + sg(-a) + ')(x ' + sg(a) + ')') + ' and cancel.' },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to\\infty} \\dfrac{' + poly([b, 0, d]) + '}{' + poly([c, a, 0]) + '}'), a: b / c, sol: 'Equal degrees: the limit is the ratio of leading coefficients.' }]);
  });
  G('precalc.binom', 'Binomial theorem', () => { const n = R(4, 8), k = R(1, n - 1); return pick([{ q: 'Evaluate ' + T('\\dbinom{' + n + '}{' + k + '}'), a: C(n, k), sol: T('\\dfrac{' + n + '!}{' + k + '!\\,' + (n - k) + '!}') }, { q: 'Find the coefficient of ' + T('x^{' + k + '}') + ' in ' + T('(x + 2)^{' + n + '}'), a: C(n, k) * 2 ** (n - k), sol: T('\\binom{' + n + '}{' + k + '} 2^{' + (n - k) + '}') }]); });
  G('precalc.circle', 'Circles', () => { const hh = nz(-6, 6), k = nz(-6, 6), r = R(2, 9); return { q: 'Find the radius of the circle ' + T('x^2 + y^2 ' + sg(-2 * hh) + 'x ' + sg(-2 * k) + 'y' + (hh * hh + k * k - r * r ? ' ' + sg(hh * hh + k * k - r * r) : '') + ' = 0'), a: r, sol: 'Complete the square: ' + T('(x ' + sg(-hh) + ')^2 + (y ' + sg(-k) + ')^2 = ' + r * r) }; });
  G('precalc.matmul', 'Matrix multiplication', () => {
    const A = [0, 0, 0, 0].map(() => R(-5, 5)), B = [0, 0, 0, 0].map(() => R(-5, 5));
    const P = [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]], mt = m => '\\begin{bmatrix}' + m[0] + '&' + m[1] + '\\\\' + m[2] + '&' + m[3] + '\\end{bmatrix}';
    return { q: 'Multiply. Enter the four entries row by row.' + T(mt(A) + mt(B)), a: P, show: T(mt(P)), sol: 'Each entry is a row of the first matrix dotted with a column of the second.' };
  });

  // =================== CALCULUS I ===================
  const dq = (f, title) => ({ q: 'Differentiate: ' + T('f(x) = ' + M.toTex(f)), a: M.diff(f).toString(), hint: "Enter f'(x), e.g. 6x^2 - cos(x).", sol: title });
  G('calc1.limit', 'Limits', () => {
    const r = nz(-5, 5), s = nz(-6, 6), k = R(2, 7);
    return pick([{ q: 'Find ' + T('\\displaystyle\\lim_{x\\to ' + r + '} \\dfrac{' + poly([1, -(r + s), r * s]) + '}{x ' + sg(-r) + '}'), a: r - s, sol: 'Factor: ' + T('\\dfrac{(x ' + sg(-r) + ')(x ' + sg(-s) + ')}{x ' + sg(-r) + '} = x ' + sg(-s)) },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to 0} \\dfrac{\\sin(' + k + 'x)}{x}'), a: k, sol: 'Use ' + T('\\lim_{u\\to0}\\frac{\\sin u}{u} = 1') + ' with ' + T('u = ' + k + 'x') + '.' },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to ' + r + '} (' + poly([1, s, k]) + ')'), a: r * r + s * r + k, sol: 'Polynomials are continuous, so substitute.' }]);
  });
  G('calc1.power', 'Power rule', () => { const cs = [nz(-5, 5), R(-6, 6), R(-6, 6), R(-9, 9)]; return { q: 'Differentiate: ' + T('f(x) = ' + poly(cs)), a: polyE([3 * cs[0], 2 * cs[1], cs[2]]), show: T(poly([3 * cs[0], 2 * cs[1], cs[2]])), hint: "Enter f'(x), e.g. 6x^2 - 4x + 1.", sol: 'Power rule on each term: ' + T('\\frac{d}{dx}x^n = nx^{n-1}') }; });
  G('calc1.product', 'Product and quotient rules', () => { const n = R(2, 5), a = R(1, 5); return dq(pick(['x^' + n + ' * sin(x)', 'x^' + n + ' * e^x', 'x * cos(x)', 'x^' + n + ' * log(x)', 'sin(x) / x', 'x / (x + ' + a + ')', 'e^x / x^' + n, 'sin(x) * cos(x)']), "Product rule: \\((uv)' = u'v + uv'\\). Quotient rule: \\((u/v)' = (u'v - uv')/v^2\\)."); });
  G('calc1.chain', 'Chain rule', () => { const a = R(2, 6), b = R(1, 9), n = R(2, 5); return dq(pick(['sin(' + a + '*x)', '(' + a + '*x + ' + b + ')^' + n, 'e^(' + a + '*x)', 'log(x^2 + ' + b + ')', 'sqrt(' + a + '*x + ' + b + ')', 'cos(x)^' + n, 'e^(-x^2)', 'sin(x^' + n + ')']), "Chain rule: derivative of the outside (inside left alone) times derivative of the inside."); });
  G('calc1.tangent', 'Tangent lines', () => { const cs = [nz(-3, 3), R(-5, 5), R(-5, 5)], x = R(-3, 3); return { q: 'Find the slope of the tangent line to ' + T('y = ' + poly(cs)) + ' at ' + T('x = ' + x) + '.', a: 2 * cs[0] * x + cs[1], sol: T("y' = " + poly([2 * cs[0], cs[1]])) + ', then plug in.' }; });
  G('calc1.critical', 'Critical points', () => {
    const a = R(1, 4), hh = R(-5, 5), k = R(-5, 5);
    return pick([{ q: 'Where does ' + T('f(x) = ' + poly([a, -2 * a * hh, a * hh * hh + k])) + ' have its minimum? Enter ' + T('x') + '.', a: hh, sol: "Set \\(f'(x) = " + poly([2 * a, -2 * a * hh]) + ' = 0\\).' },
      { type: 'set', q: 'Find the critical points of ' + T('f(x) = x^3 - ' + 3 * a * a + 'x') + '.', a: [-a, a], sol: "\\(f'(x) = 3x^2 - " + 3 * a * a + ' = 0\\)' }]);
  });
  G('calc1.defint', 'Definite integrals', () => {
    const cs = [pick([0, 3, 6]), R(-3, 3) * 2, R(-5, 5)], a = R(-2, 1), b = a + R(1, 3), F = x => cs[0] * x ** 3 / 3 + cs[1] * x * x / 2 + cs[2] * x;
    return { q: 'Evaluate ' + T('\\displaystyle\\int_{' + a + '}^{' + b + '} (' + poly(cs) + ')\\,dx'), a: F(b) - F(a), sol: 'Antiderivative: ' + T('F(x) = ' + poly([cs[0] / 3, cs[1] / 2, cs[2], 0])) + ', then ' + T('F(' + b + ') - F(' + a + ')') };
  });
  G('calc1.antider', 'Antiderivatives', () => {
    const a = nz(-6, 6), n = R(2, 5), b = R(1, 6);
    const [f, F] = pick([[a * (n + 1) + '*x^' + n + ' + ' + b, a + '*x^' + (n + 1) + ' + ' + b + '*x'], [a + '*cos(x)', a + '*sin(x)'], [a + '*sin(x)', -a + '*cos(x)'], [a + '*e^x + ' + 2 * b + '*x', a + '*e^x + ' + b + '*x^2'], [a + '/x', a + '*log(x)'], [b + '*sqrt(x)', b * 2 + '/3*x^(3/2)']]);
    return { type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int \\left(' + M.toTex(f) + '\\right) dx'), a: F, sol: 'Check by differentiating your answer.' };
  });
  G('calc1.optim', 'Optimization', () => { const P = R(4, 30) * 4; return pick([{ q: 'A rectangle has perimeter ' + P + '. What is the largest possible area?', a: P * P / 16, sol: 'Area ' + T('A = x(' + P / 2 + ' - x)') + ' is largest when ' + T('x = ' + P / 4) + ' (a square).' }, { q: 'Two positive numbers add to ' + P + '. What is the largest possible product?', a: P * P / 4, sol: T('P = x(' + P + ' - x)') + ' peaks at ' + T('x = ' + P / 2) + '.' }]); });

  // =================== CALCULUS II ===================
  G('calc2.usub', 'u-substitution', () => {
    const n = R(2, 4), a = R(2, 5);
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_0^1 2x(x^2+1)^{' + n + '}\\,dx'), a: (2 ** (n + 1) - 1) / (n + 1), sol: 'Let ' + T('u = x^2+1') + ': ' + T('\\int_1^2 u^{' + n + '}\\,du') },
      { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi/' + (2 * a) + '} \\cos(' + a + 'x)\\,dx'), a: 1 / a, sol: 'Let ' + T('u = ' + a + 'x') + ': ' + T('\\frac{1}{' + a + '}\\sin(' + a + 'x)') },
      { type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int x\\,e^{x^2}\\,dx'), a: 'e^(x^2)/2', sol: 'Let ' + T('u = x^2,\\; du = 2x\\,dx') + '.' }]);
  });
  G('calc2.parts', 'Integration by parts', () => {
    const a = R(1, 6);
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_0^1 ' + (a > 1 ? a : '') + 'x e^x\\,dx'), a, sol: T('u = x,\\; dv = e^x dx') + ' gives ' + T('xe^x - e^x') + '.' }, { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi} ' + (a > 1 ? a : '') + 'x \\sin x\\,dx') + '.', a: a * Math.PI, show: T((a > 1 ? a : '') + '\\pi'), hint: 'Use pi in your answer.', sol: T('u = x,\\; dv = \\sin x\\,dx') + ' gives ' + T('-x\\cos x + \\sin x') + '.' },
      { type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int \\ln x\\,dx'), a: 'x*log(x) - x', sol: T('u = \\ln x,\\; dv = dx') }]);
  });
  G('calc2.improper', 'Improper integrals', () => { const p = R(2, 6), a = R(2, 6); return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_1^{\\infty} \\dfrac{1}{x^{' + p + '}}\\,dx'), a: 1 / (p - 1), sol: T('\\lim_{b\\to\\infty}\\left[\\dfrac{x^{' + (1 - p) + '}}{' + (1 - p) + '}\\right]_1^b') }, { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\infty} e^{-' + a + 'x}\\,dx'), a: 1 / a, sol: T('\\left[-\\tfrac{1}{' + a + '}e^{-' + a + 'x}\\right]_0^\\infty') }]); });
  G('calc2.geo', 'Geometric series', () => { const a = R(1, 9), d = R(2, 6), n = nz(-(d - 1), d - 1); return { q: 'Find the sum: ' + T('\\displaystyle\\sum_{n=0}^{\\infty} ' + a + '\\left(' + M.fracTex(n, d) + '\\right)^n'), a: a / (1 - n / d), sol: T('\\dfrac{a}{1-r}') + ' with ' + T('a = ' + a + ',\\; r = ' + M.fracTex(n, d)) }; });
  G('calc2.conv', 'Convergence tests', () => {
    const [s, c, why] = pick([['\\sum \\frac{1}{n}', 0, 'Harmonic series (p = 1) diverges.'], ['\\sum \\frac{1}{n^2}', 1, 'p-series with p = 2 > 1.'], ['\\sum \\frac{1}{\\sqrt n}', 0, 'p-series with p = 1/2 ≤ 1.'], ['\\sum \\left(\\frac{2}{3}\\right)^n', 1, 'Geometric with |r| < 1.'], ['\\sum \\left(\\frac{3}{2}\\right)^n', 0, 'Geometric with |r| ≥ 1.'],
      ['\\sum \\frac{(-1)^n}{n}', 1, 'Alternating series test: terms decrease to 0.'], ['\\sum \\frac{n}{n+1}', 0, 'Divergence test: terms approach 1, not 0.'], ['\\sum \\frac{1}{n!}', 1, 'Ratio test: ratio → 0 < 1.'], ['\\sum \\frac{n^2}{2^n}', 1, 'Ratio test: ratio → 1/2 < 1.'], ['\\sum \\frac{1}{n^{1.01}}', 1, 'p-series with p > 1.'], ['\\sum \\frac{n!}{10^n}', 0, 'Ratio test: ratio → ∞.']]);
    return { type: 'mc', q: 'Does the series converge or diverge? ' + T('\\displaystyle ' + s.replace('\\sum', '\\sum_{n=1}^{\\infty}')), a: c ? 'Converges' : 'Diverges', choices: ['Converges', 'Diverges'], sol: why };
  });
  G('calc2.taylor', 'Taylor coefficients', () => { const a = R(2, 4), n = R(2, 4); return pick([{ q: 'Find the coefficient of ' + T('x^{' + n + '}') + ' in the Maclaurin series of ' + T('e^{' + a + 'x}') + '.', a: a ** n / fact(n), sol: T('\\dfrac{' + a + '^{' + n + '}}{' + n + '!}') }, { q: 'Find the coefficient of ' + T('x^{' + (2 * n - 1) + '}') + ' in the Maclaurin series of ' + T('\\sin x') + '.', a: (n % 2 ? 1 : -1) / fact(2 * n - 1), sol: T('\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots') }]); });
  G('calc2.area', 'Area and volume', () => { const a = R(1, 6); return pick([{ q: 'Find the area between ' + T('y = ' + (a > 1 ? a : '') + 'x') + ' and ' + T('y = x^2') + '.', a: a ** 3 / 6, sol: T('\\int_0^{' + a + '} (' + (a > 1 ? a : '') + 'x - x^2)\\,dx') }, { q: 'The region under ' + T('y = \\sqrt{x}') + ' from 0 to ' + a + ' is revolved about the x-axis. Find the volume.', a: Math.PI * a * a / 2, show: T('\\frac{' + a * a + '\\pi}{2}'), hint: 'Use pi in your answer.', sol: 'Disks: ' + T('\\pi\\int_0^{' + a + '} x\\,dx') }]); });
  G('calc2.radius', 'Radius of convergence', () => { const a = R(2, 9); return { q: 'Find the radius of convergence of ' + T('\\displaystyle\\sum_{n=0}^{\\infty} \\dfrac{x^n}{' + a + '^n}'), a, sol: 'Geometric in ' + T('x/' + a) + ': converges when ' + T('|x| < ' + a) + '.' }; });

  // =================== CALCULUS III ===================
  G('calc3.partial', 'Partial derivatives', () => { const a = nz(-4, 4), b = nz(-4, 4), x = nz(-3, 3), y = nz(-3, 3), wrt = pick(['x', 'y']); return { q: 'Let ' + T('f(x,y) = ' + co(a) + 'x^2y ' + sgc(b) + 'y^3') + '. Find ' + T('f_' + wrt + '(' + x + ',' + y + ')') + '.', a: wrt === 'x' ? 2 * a * x * y : a * x * x + 3 * b * y * y, sol: wrt === 'x' ? T('f_x = ' + 2 * a + 'xy') + ' (treat \\(y\\) as a constant)' : T('f_y = ' + co(a) + 'x^2 ' + sg(3 * b) + 'y^2') + ' (treat \\(x\\) as a constant)' }; });
  G('calc3.grad', 'Gradient', () => { const a = nz(-4, 4), b = nz(-4, 4), x = nz(-3, 3), y = nz(-3, 3); return { q: 'Find ' + T('\\nabla f(' + x + ',' + y + ')') + ' for ' + T('f(x,y) = ' + co(a) + 'x^2 ' + sgc(b) + 'xy') + '. Enter both components.', a: [2 * a * x + b * y, b * x], sol: T('\\nabla f = \\langle ' + 2 * a + 'x ' + sgc(b) + 'y,\\; ' + co(b) + 'x\\rangle') }; });
  G('calc3.cross', 'Dot and cross products', () => {
    const u = [0, 0, 0].map(() => R(-4, 4)), v = [0, 0, 0].map(() => R(-4, 4)), vt = w => '\\langle ' + w.join(', ') + ' \\rangle';
    return Math.random() < .5 ? { q: 'Compute ' + T(vt(u) + ' \\times ' + vt(v)) + '. Enter three components.', a: [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], sol: T('\\langle u_2v_3-u_3v_2,\\; u_3v_1-u_1v_3,\\; u_1v_2-u_2v_1\\rangle') } : { q: 'Compute ' + T(vt(u) + ' \\cdot ' + vt(v)), a: u[0] * v[0] + u[1] * v[1] + u[2] * v[2] };
  });
  G('calc3.dblint', 'Double integrals', () => { const a = R(1, 4), b = R(1, 4); return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{' + b + '} (x + y)\\,dy\\,dx'), a: a * b * (a + b) / 2, sol: 'Inner: ' + T('\\left[xy + \\tfrac{y^2}{2}\\right]_0^{' + b + '}') + ', then integrate in \\(x\\).' }, { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{' + b + '} xy\\,dy\\,dx'), a: a * a * b * b / 4, sol: 'The integrand separates: ' + T('\\left(\\int_0^{' + a + '} x\\,dx\\right)\\left(\\int_0^{' + b + '} y\\,dy\\right)') }]); });
  G('calc3.dirder', 'Directional derivatives', () => { const x = nz(-4, 4), y = nz(-4, 4), [p, q] = pick([[3, 4], [4, 3], [-3, 4], [5, 12]]), n = Math.hypot(p, q); return { q: 'Find the directional derivative of ' + T('f(x,y) = x^2 + y^2') + ' at ' + T('(' + x + ',' + y + ')') + ' in the direction of ' + T('\\langle ' + p + ', ' + q + '\\rangle') + '.', a: (2 * x * p + 2 * y * q) / n, sol: 'Unit vector ' + T('\\mathbf{u} = \\frac{1}{' + n + '}\\langle ' + p + ',' + q + '\\rangle') + ', then ' + T('\\nabla f\\cdot\\mathbf{u}') + ' with ' + T('\\nabla f = \\langle ' + 2 * x + ',' + 2 * y + '\\rangle') }; });
  G('calc3.div', 'Divergence', () => { const a = nz(-3, 3), b = nz(-3, 3), c = nz(-3, 3), x = nz(-3, 3), y = nz(-3, 3); return { q: 'Find the divergence of ' + T('\\mathbf{F} = \\langle ' + co(a) + 'x^2,\\; ' + co(b) + 'xy,\\; ' + co(c) + 'z \\rangle') + ' at ' + T('(' + x + ',' + y + ',1)') + '.', a: 2 * a * x + b * x + c, sol: T('\\nabla\\cdot\\mathbf{F} = ' + 2 * a + 'x ' + sgc(b) + 'x ' + sg(c)) }; });
  G('calc3.crit', 'Classifying critical points', () => {
    const a = nz(-4, 4), b = nz(-4, 4);
    return { type: 'mc', q: T('f(x,y) = ' + co(a) + 'x^2 ' + sgc(b) + 'y^2') + ' has a critical point at the origin. What kind?', a: a * b < 0 ? 'Saddle point' : a > 0 ? 'Local minimum' : 'Local maximum', choices: ['Local minimum', 'Local maximum', 'Saddle point'], sol: T('D = f_{xx}f_{yy} - f_{xy}^2 = ' + 4 * a * b) + (a * b < 0 ? ' < 0: saddle.' : ' > 0 and ' + T('f_{xx} = ' + 2 * a) + (a > 0 ? ' > 0: minimum.' : ' < 0: maximum.')) };
  });

  // =================== LINEAR ALGEBRA ===================
  const m2 = m => '\\begin{bmatrix}' + m[0] + '&' + m[1] + '\\\\' + m[2] + '&' + m[3] + '\\end{bmatrix}';
  G('linalg.det2', '2×2 determinants', () => { const m = [0, 0, 0, 0].map(() => R(-7, 7)); return { q: 'Find the determinant of ' + T(m2(m)), a: m[0] * m[3] - m[1] * m[2], sol: T('ad - bc = (' + m[0] + ')(' + m[3] + ') - (' + m[1] + ')(' + m[2] + ')') }; });
  G('linalg.det3', '3×3 determinants', () => {
    const m = Array.from({ length: 9 }, () => R(-3, 3));
    return { q: 'Find the determinant of ' + T('\\begin{bmatrix}' + m[0] + '&' + m[1] + '&' + m[2] + '\\\\' + m[3] + '&' + m[4] + '&' + m[5] + '\\\\' + m[6] + '&' + m[7] + '&' + m[8] + '\\end{bmatrix}'), a: m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]), sol: 'Expand along the first row (cofactor expansion).' };
  });
  G('linalg.matvec', 'Matrix times vector', () => { const m = [0, 0, 0, 0].map(() => R(-5, 5)), v = [R(-5, 5), R(-5, 5)]; return { q: 'Compute ' + T(m2(m) + '\\begin{bmatrix}' + v[0] + '\\\\' + v[1] + '\\end{bmatrix}') + '. Enter both entries.', a: [m[0] * v[0] + m[1] * v[1], m[2] * v[0] + m[3] * v[1]], sol: v[0] + ' times column 1 plus ' + v[1] + ' times column 2.' }; });
  G('linalg.lincomb', 'Linear combinations', () => { const u = [R(-5, 5), R(-5, 5)], v = [R(-5, 5), R(-5, 5)], a = nz(-4, 4), b = nz(-4, 4); return { q: 'Let ' + T('\\mathbf{u} = \\langle ' + u + '\\rangle,\\; \\mathbf{v} = \\langle ' + v + '\\rangle') + '. Compute ' + T(co(a) + '\\mathbf{u} ' + sgc(b) + '\\mathbf{v}') + '.', a: [a * u[0] + b * v[0], a * u[1] + b * v[1]] }; });
  G('linalg.inverse', 'Matrix inverses', () => {
    let m; do { m = [0, 0, 0, 0].map(() => R(-4, 4)); } while (Math.abs(m[0] * m[3] - m[1] * m[2]) !== 1); const D = m[0] * m[3] - m[1] * m[2];
    return { q: 'Find the inverse of ' + T(m2(m)) + '. Enter the four entries row by row.', a: [m[3] / D, -m[1] / D, -m[2] / D, m[0] / D], show: T(m2([m[3] / D, -m[1] / D, -m[2] / D, m[0] / D])), sol: T('\\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}') + ' with ' + T('ad - bc = ' + D) };
  });
  G('linalg.eig', 'Eigenvalues', () => {
    const a = R(-5, 5), b = nz(-4, 4), d = R(-5, 5);
    return pick([{ type: 'set', q: 'Find the eigenvalues of ' + T(m2([a, b, b, a])), a: [a + b, a - b], sol: T('(' + a + '-\\lambda)^2 - ' + b * b + ' = 0') }, a !== d && { type: 'set', q: 'Find the eigenvalues of ' + T(m2([a, b, 0, d])), a: [a, d], sol: 'For a triangular matrix the eigenvalues are the diagonal entries.' }].filter(Boolean));
  });
  G('linalg.solve', 'Solving Ax = b', () => {
    const x = R(-4, 4), y = R(-4, 4); let m; do { m = [0, 0, 0, 0].map(() => nz(-4, 4)); } while (m[0] * m[3] - m[1] * m[2] === 0);
    return { q: 'Solve ' + T(m2(m) + '\\begin{bmatrix}x\\\\y\\end{bmatrix} = \\begin{bmatrix}' + (m[0] * x + m[1] * y) + '\\\\' + (m[2] * x + m[3] * y) + '\\end{bmatrix}') + '. Enter ' + T('x, y') + '.', a: [x, y], sol: 'Row reduce the augmented matrix, or multiply by the inverse.' };
  });
  G('linalg.indep', 'Linear independence', () => {
    const u = [nz(-4, 4), nz(-4, 4)], k = nz(-3, 3), dep = Math.random() < .5, v = dep ? [u[0] * k, u[1] * k] : [u[0] * k + nz(-2, 2), u[1] * k];
    const d = u[0] * v[1] - u[1] * v[0];
    return { type: 'mc', q: 'Are ' + T('\\langle ' + u + '\\rangle') + ' and ' + T('\\langle ' + v + '\\rangle') + ' linearly independent?', a: d ? 'Independent' : 'Dependent', choices: ['Independent', 'Dependent'], sol: d ? 'Neither is a multiple of the other (determinant ' + d + ' ≠ 0).' : 'The second is ' + k + ' times the first.' };
  });

  // =================== STATISTICS ===================
  const data = n => Array.from({ length: n }, () => R(1, 20));
  G('stats.mean', 'Mean', () => { let d; do { d = data(R(4, 6)); } while ((d.reduce((a, b) => a + b) * 10) % d.length); return { q: 'Find the mean of: ' + d.join(', '), a: d.reduce((a, b) => a + b) / d.length, sol: 'Sum ' + d.reduce((a, b) => a + b) + ' divided by ' + d.length + '.' }; });
  G('stats.median', 'Median', () => { const d = data(R(5, 8)), s = d.slice().sort((a, b) => a - b), n = s.length; return { q: 'Find the median of: ' + d.join(', '), a: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, sol: 'Sorted: ' + s.join(', ') }; });
  G('stats.sd', 'Standard deviation', () => { const d = data(4), mu = d.reduce((a, b) => a + b) / 4, v = d.reduce((a, b) => a + (b - mu) ** 2, 0) / 4; return { q: 'Find the population standard deviation of: ' + d.join(', ') + '.' + round2, a: Math.sqrt(v), tol: 0.006, sol: 'Mean ' + mu + '; average squared deviation ' + M.fmt(v, 4) + '; take the square root.' }; });
  G('stats.prob', 'Basic probability', () => {
    const r = R(2, 8), b = R(2, 8), g = R(1, 6), s = R(2, 12), ways = 6 - Math.abs(7 - s);
    return pick([{ q: 'A bag holds ' + r + ' red, ' + b + ' blue and ' + g + ' green marbles. One is drawn at random. What is the probability it is red?', a: r / (r + b + g), show: T(M.fracTex(r, r + b + g)), hint: 'Enter a fraction or decimal.' },
      { q: 'Two fair dice are rolled. What is the probability the sum is ' + s + '?', a: ways / 36, show: T(M.fracTex(ways, 36)), hint: 'Enter a fraction or decimal.', sol: ways + ' of the 36 equally likely outcomes.' },
      { q: 'A bag holds ' + r + ' red and ' + b + ' blue marbles. Two are drawn without replacement. What is the probability both are red?', a: r * (r - 1) / ((r + b) * (r + b - 1)), show: T(M.fracTex(r * (r - 1), (r + b) * (r + b - 1))), hint: 'Enter a fraction or decimal.', sol: T('\\frac{' + r + '}{' + (r + b) + '}\\cdot\\frac{' + (r - 1) + '}{' + (r + b - 1) + '}') }]);
  });
  G('stats.count', 'Counting', () => { const n = R(5, 10), k = R(2, 4); return pick([{ q: 'How many ways can you choose ' + k + ' people from ' + n + ' for a committee (order does not matter)?', a: C(n, k), sol: T('\\binom{' + n + '}{' + k + '} = \\dfrac{' + n + '!}{' + k + '!\\,' + (n - k) + '!}') }, { q: 'How many ways can ' + k + ' of ' + n + ' runners finish 1st through ' + k + (k === 2 ? 'nd' : k === 3 ? 'rd' : 'th') + ' (order matters)?', a: fact(n) / fact(n - k), sol: T('\\dfrac{' + n + '!}{' + (n - k) + '!}') }]); });
  G('stats.binom', 'Binomial probability', () => { const n = R(3, 6), k = R(0, n), p = pick([0.5, 0.2, 0.25, 0.4]); return { q: 'A trial succeeds with probability ' + p + '. In ' + n + ' independent trials, what is the probability of exactly ' + k + ' successes? Round to 4 decimals.', a: C(n, k) * p ** k * (1 - p) ** (n - k), tol: 6e-5, sol: T('\\binom{' + n + '}{' + k + '}(' + p + ')^{' + k + '}(' + M.fmt(1 - p) + ')^{' + (n - k) + '}') }; });
  G('stats.z', 'z-scores', () => { const mu = R(50, 100), sd = R(2, 15), z = pick([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]); return { q: 'Scores have mean ' + mu + ' and standard deviation ' + sd + '. What is the z-score of ' + (mu + z * sd) + '?', a: z, sol: T('z = \\dfrac{x - \\mu}{\\sigma}') }; });
  G('stats.ev', 'Expected value', () => { const w = R(2, 10) * 5, c = R(1, 5), n = pick([4, 5, 10, 20]); return { q: 'A game costs $' + c + ' to play. You win $' + w + ' with probability ' + T('1/' + n) + ', otherwise nothing. What is your expected net gain per play, in dollars?', a: w / n - c, sol: T('E = ' + w + '\\cdot\\frac{1}{' + n + '} - ' + c) }; });
  G('stats.moe', 'Margin of error', () => { const s = R(4, 20), n = pick([25, 36, 64, 100, 144, 400]); return { q: 'A sample of ' + n + ' has standard deviation ' + s + '. What is the margin of error for a 95% confidence interval for the mean (use ' + T('z^* = 1.96') + ')?' + round2, a: 1.96 * s / Math.sqrt(n), tol: 0.006, sol: T('z^*\\dfrac{\\sigma}{\\sqrt n} = 1.96\\cdot\\dfrac{' + s + '}{' + Math.sqrt(n) + '}') }; });

  // =================== DIFFERENTIAL EQUATIONS ===================
  G('de.order', 'Order and linearity', () => {
    const [e, o, lin] = pick([["y'' + 3y' - 4y = \\sin x", 2, 1], ["y' = xy^2", 1, 0], ["y''' - y = e^x", 3, 1], ["(y')^2 + y = x", 1, 0], ["x^2y'' + xy' + y = 0", 2, 1], ["y'' + \\sin y = 0", 2, 0], ["y' + x^3y = \\cos x", 1, 1], ["y^{(4)} + y'' = 0", 4, 1]]);
    return Math.random() < .5 ? { q: 'What is the order of ' + T(e) + '?', a: o, sol: 'The order is the highest derivative that appears.' } : { type: 'mc', q: 'Is ' + T(e) + ' linear or nonlinear?', a: lin ? 'Linear' : 'Nonlinear', choices: ['Linear', 'Nonlinear'], sol: 'Linear means \\(y\\) and its derivatives appear only to the first power, not multiplied together or inside other functions.' };
  });
  G('de.growth', 'Growth and decay', () => {
    const k = pick([-0.5, -0.2, -0.1, 0.1, 0.2, 0.3, 0.5]), A = R(2, 20) * 5, t = R(2, 10);
    return pick([{ q: 'Solve ' + T("y' = " + k + 'y,\\; y(0) = ' + A) + '. Find ' + T('y(' + t + ')') + '.' + round2, a: A * Math.exp(k * t), tol: 0.006, sol: T('y = ' + A + 'e^{' + k + 't}') },
      { q: 'A quantity decays by ' + T("y' = -" + Math.abs(k) + 'y') + '. Find its half-life.' + round2, a: Math.LN2 / Math.abs(k), tol: 0.006, sol: T('t_{1/2} = \\dfrac{\\ln 2}{k}') }]);
  });
  G('de.sep', 'Separable equations', () => {
    const a = R(1, 5), c = R(1, 4);
    return pick([{ q: 'Solve ' + T("y' = " + 2 * a + 'xy,\\; y(0) = ' + c) + '. Enter ' + T('y(x)') + '.', a: c + '*e^(' + a + '*x^2)', sol: 'Separate: ' + T('\\dfrac{dy}{y} = ' + 2 * a + 'x\\,dx \\Rightarrow \\ln|y| = ' + co(a) + 'x^2 + C') },
      { q: 'Solve ' + T("y' = \\dfrac{x}{y},\\; y(0) = " + c) + ' for ' + T('y > 0') + '. Enter ' + T('y(x)') + '.', a: 'sqrt(x^2 + ' + c * c + ')', sol: 'Separate: ' + T('y\\,dy = x\\,dx \\Rightarrow y^2 = x^2 + C') },
      { q: 'Solve ' + T("y' = " + co(a) + 'y^2,\\; y(0) = 1') + '. Enter ' + T('y(x)') + '.', a: '1/(1 - ' + a + '*x)', range: [0.01, 0.9 / a], sol: 'Separate: ' + T('y^{-2}dy = ' + co(a) + '\\,dx \\Rightarrow -\\dfrac1y = ' + co(a) + 'x + C') }]);
  });
  G('de.intfactor', 'Integrating factors', () => {
    const a = R(2, 6);
    return pick([{ q: 'Find the integrating factor ' + T('\\mu(x)') + ' for ' + T("y' + " + a + 'y = e^{x}') + '.', a: 'e^(' + a + '*x)', sol: T('\\mu = e^{\\int ' + a + '\\,dx}') },
      { q: 'Find the integrating factor ' + T('\\mu(x)') + ' for ' + T("y' + \\dfrac{" + a + '}{x}y = x') + ' (for ' + T('x>0') + ').', a: 'x^' + a, sol: T('\\mu = e^{\\int ' + a + '/x\\,dx} = e^{' + a + '\\ln x}') },
      { q: 'Find the integrating factor ' + T('\\mu(x)') + ' for ' + T("y' + " + 2 * a + 'xy = x') + '.', a: 'e^(' + a + '*x^2)', sol: T('\\mu = e^{\\int ' + 2 * a + 'x\\,dx}') }]);
  });
  G('de.linear1', 'First-order linear', () => { const a = R(2, 5), b = R(1, 9) * a; return { q: 'Solve ' + T("y' + " + a + 'y = ' + b + ',\\; y(0) = 0') + '. Enter ' + T('y(x)') + '.', a: (b / a) + '*(1 - e^(-' + a + '*x))', sol: 'Multiply by ' + T('e^{' + a + 'x}') + ': ' + T('(e^{' + a + 'x}y)\' = ' + b + 'e^{' + a + 'x}') + ', integrate, apply the initial condition.' }; });
  G('de.char', 'Characteristic equation', () => {
    const r = nz(-6, 6); let s; do { s = nz(-6, 6); } while (s === r);
    return { type: 'set', q: 'Find the roots of the characteristic equation for ' + T("y'' " + sg(-(r + s)) + "y' " + sg(r * s) + 'y = 0').replace(/([+-]) 0y'? /g, '').replace(/ 1y/g, ' y') + '.', a: [r, s], sol: T(poly([1, -(r + s), r * s], 'r') + ' = 0') + ', so ' + T('y = c_1e^{' + co(r) + 'x} + c_2e^{' + co(s) + 'x}') };
  });
  G('de.form', 'Form of the solution', () => {
    const a = R(2, 4), b = R(2, 4);
    const [e, ans] = pick([["y'' - " + (a + a + b) + "y' + " + a * (a + b) + 'y = 0', 0], ["y'' + " + 2 * a + "y' + " + a * a + 'y = 0', 1], ["y'' + " + 2 * a + "y' + " + (a * a + b * b) + 'y = 0', 2], ["y'' + " + b * b + 'y = 0', 3]]);
    const ch = [T('c_1e^{r_1x} + c_2e^{r_2x}'), T('(c_1 + c_2x)e^{rx}'), T('e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)'), T('c_1\\cos\\beta x + c_2\\sin\\beta x')];
    return { type: 'mc', q: 'Which form does the general solution of ' + T(e) + ' take?', a: ch[ans], choices: ch, sol: ['Two distinct real roots.', 'One repeated real root.', 'Complex roots \\(\\alpha \\pm \\beta i\\).', 'Pure imaginary roots \\(\\pm\\beta i\\).'][ans] };
  });
  G('de.damping', 'Damping', () => {
    const m = R(1, 3), k = R(1, 9), c = pick([0, 1, 2, 4, 6, 8, 12]), D = c * c - 4 * m * k;
    return { type: 'mc', q: 'Classify the motion of ' + T(m + "x'' + " + c + "x' + " + k + 'x = 0').replace(/\b1x/g, 'x').replace("+ 0x' ", ''), a: c === 0 ? 'Undamped' : D < 0 ? 'Underdamped' : D === 0 ? 'Critically damped' : 'Overdamped', choices: ['Undamped', 'Underdamped', 'Critically damped', 'Overdamped'], sol: T('c^2 - 4mk = ' + D) };
  });
  G('de.euler', "Euler's method", () => { const hh = pick([0.1, 0.2, 0.5]), y0 = R(1, 4), a = R(1, 3); const y1 = y0 + hh * (0 + a * y0), y2 = y1 + hh * (hh + a * y1); return { q: "Use Euler's method with step " + T('h = ' + hh) + ' on ' + T("y' = x + " + (a > 1 ? a : '') + 'y,\\; y(0) = ' + y0) + ' to estimate ' + T('y(' + 2 * hh + ')') + '.', a: y2, tol: 1e-4, sol: T('y_1 = ' + y0 + ' + ' + hh + '(0 + ' + a * y0 + ') = ' + M.fmt(y1) + ',\\quad y_2 = ' + M.fmt(y1) + ' + ' + hh + '(' + hh + ' + ' + M.fmt(a * y1) + ') = ' + M.fmt(y2)) }; });
  G('de.laplace', 'Laplace transforms', () => {
    const a = R(1, 3), n = R(1, 4);
    const [f, F] = pick([['t^{' + n + '}', fact(n) + '/s^' + (n + 1)], ['e^{' + a + 't}', '1/(s - ' + a + ')'], ['\\sin(' + a + 't)', a + '/(s^2 + ' + a * a + ')'], ['\\cos(' + a + 't)', 's/(s^2 + ' + a * a + ')'], ['e^{-' + a + 't}', '1/(s + ' + a + ')'], [String(a + 1), (a + 1) + '/s']]);
    return { q: 'Find the Laplace transform ' + T('\\mathcal{L}\\{' + f + '\\}') + ' as a function of ' + T('s') + '.', a: F, vars: ['s'], range: [4, 7], hint: 'Enter a function of s, e.g. 2/(s^2 + 4).', sol: 'Use the transform table.' };
  });
  G('de.equil', 'Equilibrium solutions', () => { const a = R(-5, 5); let b; do { b = R(-5, 5); } while (b === a); return { type: 'set', q: 'Find the equilibrium solutions of ' + T("y' = " + [a, b].map(v => v ? '(y ' + sg(-v) + ')' : 'y').join('')) + '.', a: [a, b], sol: "Equilibria are the constant solutions, where \\(y' = 0\\)." }; });
})();
