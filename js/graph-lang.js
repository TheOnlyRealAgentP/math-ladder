/* Math Ladder graphing language: lexer, parser, compiler to JavaScript, TeX printer and numeric runtime. MIT License. */
(function () {
  'use strict';
  const M = window.MATH;
  const isL = Array.isArray;
  class Pt { constructor(x, y) { this.x = x; this.y = y; } }
  class Poly { constructor(pts) { this.pts = pts; } }

  // ---------- scalar functions ----------
  const R = { deg: false };
  const rad = v => (R.deg ? v * Math.PI / 180 : v), ang = v => (R.deg ? v * 180 / Math.PI : v);
  const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const gamma = z => {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1; let x = LG[0]; for (let i = 1; i < 9; i++) x += LG[i] / (z + i);
    const t = z + 7.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };
  const fact = v => {
    if (v < 0 && v === Math.floor(v)) return NaN;
    if (v === Math.floor(v) && v <= 170) { let p = 1; for (let i = 2; i <= v; i++) p *= i; return p; }
    return gamma(v + 1);
  };
  // Real powers: (-8)^(1/3) is -2, as a student expects, when the exponent is a fraction with an odd denominator.
  const pow = (a, b) => {
    if (a >= 0 || b === Math.floor(b) || a !== a) return Math.pow(a, b);
    const f = M.frac(b, 99);
    return f && f.d % 2 === 1 ? (f.n % 2 ? -1 : 1) * Math.pow(-a, b) : NaN;
  };
  const F = {
    sin: v => Math.sin(rad(v)), cos: v => Math.cos(rad(v)), tan: v => Math.tan(rad(v)),
    csc: v => 1 / Math.sin(rad(v)), sec: v => 1 / Math.cos(rad(v)), cot: v => Math.cos(rad(v)) / Math.sin(rad(v)),
    arcsin: v => ang(Math.asin(v)), arccos: v => ang(Math.acos(v)), arctan: (v, x) => ang(x === undefined ? Math.atan(v) : Math.atan2(v, x)),
    arccsc: v => ang(Math.asin(1 / v)), arcsec: v => ang(Math.acos(1 / v)), arccot: v => ang(Math.PI / 2 - Math.atan(v)),
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, csch: v => 1 / Math.sinh(v), sech: v => 1 / Math.cosh(v), coth: v => 1 / Math.tanh(v),
    arcsinh: Math.asinh, arccosh: Math.acosh, arctanh: Math.atanh,
    ln: Math.log, log: Math.log10, logb: (v, b) => Math.log(v) / Math.log(b), exp: Math.exp,
    sqrt: Math.sqrt, cbrt: Math.cbrt, root: (v, n) => pow(v, 1 / n), abs: Math.abs, sign: Math.sign,
    floor: Math.floor, ceil: Math.ceil, round: (v, d) => { const k = Math.pow(10, d || 0); return Math.round(v * k) / k; },
    mod: (a, b) => a - b * Math.floor(a / b), gcd: (a, b) => M.gcd(a, b), lcm: (a, b) => M.lcm(a, b),
    nCr: (n, r) => (r < 0 || r > n ? 0 : Math.round(fact(n) / (fact(r) * fact(n - r)))), nPr: (n, r) => (r < 0 || r > n ? 0 : Math.round(fact(n) / fact(n - r))),
    fact
  };
  // name -> [fewest arguments, most arguments]
  const SC = { arctan: [1, 2], logb: [2, 2], root: [2, 2], round: [1, 2], mod: [2, 2], gcd: [2, 2], lcm: [2, 2], nCr: [2, 2], nPr: [2, 2] };
  Object.keys(F).forEach(k => { if (!SC[k]) SC[k] = [1, 1]; });
  const INV = { sin: 'arcsin', cos: 'arccos', tan: 'arctan', csc: 'arccsc', sec: 'arcsec', cot: 'arccot', sinh: 'arcsinh', cosh: 'arccosh', tanh: 'arctanh' };

  // ---------- list and point functions (they receive their evaluated arguments in one array) ----------
  const flat = a => { const o = []; const go = v => { if (isL(v)) v.forEach(go); else o.push(v); }; go(a); return o; };
  const nums = a => flat(a).filter(v => typeof v === 'number' && v === v);
  const mean = a => { const v = nums(a); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : NaN; };
  const vari = (a, pop) => { const v = nums(a), m = mean(v); return v.length > (pop ? 0 : 1) ? v.reduce((s, x) => s + (x - m) * (x - m), 0) / (v.length - (pop ? 0 : 1)) : NaN; };
  const quant = (a, q) => { const v = nums(a).sort((x, y) => x - y); if (!v.length) return NaN; const p = (v.length - 1) * q, i = Math.floor(p); return v[i] + (p - i) * ((v[i + 1] === undefined ? v[i] : v[i + 1]) - v[i]); };
  const A = {
    total: a => nums(a).reduce((s, x) => s + x, 0), length: a => (isL(a[0]) ? a[0].length : a.length), count: a => nums(a).length,
    mean, median: a => quant(a, 0.5), min: a => Math.min.apply(null, nums(a)), max: a => Math.max.apply(null, nums(a)),
    stdev: a => Math.sqrt(vari(a)), stdevp: a => Math.sqrt(vari(a, true)), var: a => vari(a),
    quantile: a => quant(a[0], a[1]),
    corr: a => { const x = a[0], y = a[1]; if (!isL(x) || !isL(y)) return NaN; const n = Math.min(x.length, y.length), mx = mean(x.slice(0, n)), my = mean(y.slice(0, n)); let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) * (x[i] - mx); syy += (y[i] - my) * (y[i] - my); } return sxy / Math.sqrt(sxx * syy); },
    sort: a => nums(a).sort((x, y) => x - y), unique: a => [...new Set(flat(a))], join: a => flat(a),
    distance: a => (a[0] instanceof Pt && a[1] instanceof Pt ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : NaN),
    midpoint: a => (a[0] instanceof Pt && a[1] instanceof Pt ? new Pt((a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2) : NaN),
    polygon: a => new Poly(flat(a).filter(p => p instanceof Pt))
  };
  // name -> [fewest arguments, most arguments, result is a plain number]
  const AG = { total: [1, 99, 1], length: [1, 99, 1], count: [1, 99, 1], mean: [1, 99, 1], median: [1, 99, 1], min: [1, 99, 1], max: [1, 99, 1], stdev: [1, 99, 1], stdevp: [1, 99, 1], var: [1, 99, 1], quantile: [2, 2, 1], corr: [2, 2, 1], sort: [1, 99, 0], unique: [1, 99, 0], join: [1, 99, 0], distance: [2, 2, 1], midpoint: [2, 2, 0], polygon: [1, 99, 0] };

  // ---------- runtime for lists, points, calculus ----------
  const bc1 = (f, a) => (isL(a) ? a.map(u => bc1(f, u)) : f(a));
  const bc2 = (f, a, b) => {
    if (isL(a)) { if (isL(b)) { const n = Math.min(a.length, b.length), o = new Array(n); for (let i = 0; i < n; i++) o[i] = bc2(f, a[i], b[i]); return o; } return a.map(u => bc2(f, u, b)); }
    return isL(b) ? b.map(u => bc2(f, a, u)) : f(a, b);
  };
  const bcN = (f, args) => {
    let n = -1; for (const a of args) if (isL(a)) n = n < 0 ? a.length : Math.min(n, a.length);
    if (n < 0) return f.apply(null, args);
    const o = new Array(n); for (let i = 0; i < n; i++) o[i] = bcN(f, args.map(a => (isL(a) ? a[i] : a))); return o;
  };
  const P = v => v instanceof Pt;
  const sAdd = (a, b) => (P(a) ? (P(b) ? new Pt(a.x + b.x, a.y + b.y) : NaN) : P(b) ? NaN : a + b);
  const sSub = (a, b) => (P(a) ? (P(b) ? new Pt(a.x - b.x, a.y - b.y) : NaN) : P(b) ? NaN : a - b);
  const sMul = (a, b) => (P(a) ? (P(b) ? NaN : new Pt(a.x * b, a.y * b)) : P(b) ? new Pt(a * b.x, a * b.y) : a * b);
  const sDiv = (a, b) => (P(a) ? (P(b) ? NaN : new Pt(a.x / b, a.y / b)) : P(b) ? NaN : a / b);
  const CMP = { '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b, '=': (a, b) => a === b };
  const simp = (f, a, fa, b, fb, m, fm, whole, eps, depth) => {
    const lm = (a + m) / 2, rm = (m + b) / 2, flm = f(lm), frm = f(rm);
    const left = (m - a) / 6 * (fa + 4 * flm + fm), right = (b - m) / 6 * (fm + 4 * frm + fb), d = left + right - whole;
    if (depth <= 0 || Math.abs(d) <= 15 * eps) return left + right + d / 15;
    return simp(f, a, fa, m, fm, lm, flm, left, eps / 2, depth - 1) + simp(f, m, fm, b, fb, rm, frm, right, eps / 2, depth - 1);
  };
  // tanh-sinh rule: copes with integrands that blow up at an endpoint, like 1/sqrt(x) at 0
  const tanhSinh = (f, a, b) => {
    const c = (a + b) / 2, d = (b - a) / 2, hh = 1 / 16; let s = 0;
    for (let k = -64; k <= 64; k++) {
      const t = k * hh, u = Math.PI / 2 * Math.sinh(t), ch = Math.cosh(u), x = c + d * Math.tanh(u);
      if (x <= a || x >= b) continue;
      const v = f(x) * Math.cosh(t) / (ch * ch); if (isFinite(v)) s += v;
    }
    return s * d * hh * Math.PI / 2;
  };
  const quad = (f, a, b) => {
    // the two end panels use tanh-sinh; the inside uses adaptive Simpson, which follows kinks and jumps
    const n = 8, w = (b - a) / n; let s = tanhSinh(f, a, a + w) + tanhSinh(f, b - w, b);
    for (let i = 1; i < n - 1; i++) {
      const lo = a + w * i, hi = lo + w, m = (lo + hi) / 2, flo = f(lo), fhi = f(hi), fm = f(m);
      s += simp(f, lo, flo, hi, fhi, m, fm, (hi - lo) / 6 * (flo + 4 * fm + fhi), 1e-10, 13);
    }
    return s;
  };
  Object.assign(R, {
    pow, bcN,
    neg: a => bc1(v => (P(v) ? new Pt(-v.x, -v.y) : -v), a),
    add: (a, b) => bc2(sAdd, a, b), sub: (a, b) => bc2(sSub, a, b), mul: (a, b) => bc2(sMul, a, b), div: (a, b) => bc2(sDiv, a, b),
    pw: (a, b) => bc2((u, v) => (P(u) || P(v) ? NaN : pow(u, v)), a, b),
    cmp: (op, a, b) => bc2(CMP[op], a, b),
    P: (a, b) => bc2((u, v) => new Pt(u, v), a, b),
    range: (items, end) => {
      const a = items[0], step = items.length > 1 ? items[1] - items[0] : (end >= a ? 1 : -1);
      if (!step || !isFinite(step) || !isFinite(a) || !isFinite(end)) return [];
      const n = Math.min(20000, Math.floor((end - a) / step + 1e-9) + 1), o = [];
      for (let i = 0; i < n; i++) o.push(+(a + i * step).toPrecision(14));
      return o;
    },
    comp: (src, f) => (isL(src) ? src.map(v => f(v)) : []),
    flat: (a, d) => { for (; d > 0; d--) a = [].concat.apply([], a); return a; },
    idx: (a, i) => {
      if (!isL(a)) return NaN;
      if (isL(i)) return i.length && typeof i[0] === 'boolean' ? a.filter((_, k) => i[k]) : i.map(k => (a[Math.round(k) - 1] === undefined ? NaN : a[Math.round(k) - 1]));
      const v = a[Math.round(i) - 1]; return v === undefined ? NaN : v;
    },
    mem: (a, k) => bc1(p => (P(p) ? p[k] : NaN), a),
    D: (f, x) => {
      if (isL(x)) return x.map(u => R.D(f, u));
      const h = 1e-4 * Math.max(1, Math.abs(x)), d1 = (f(x + h) - f(x - h)) / (2 * h), d2 = (f(x + h / 2) - f(x - h / 2)) / h;
      return (4 * d2 - d1) / 3;
    },
    D2: (f, x) => { if (isL(x)) return x.map(u => R.D2(f, u)); const h = 1e-3 * Math.max(1, Math.abs(x)); return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); },
    sum: (lo, hi, f) => { lo = Math.round(lo); hi = Math.round(hi); if (!(hi - lo < 2e5)) return NaN; let s = 0; for (let n = lo; n <= hi; n++) { const v = f(n); s = typeof v === 'number' && typeof s === 'number' ? s + v : R.add(s, v); } return s; },
    prod: (lo, hi, f) => { lo = Math.round(lo); hi = Math.round(hi); if (!(hi - lo < 2e5)) return NaN; let s = 1; for (let n = lo; n <= hi; n++) { const v = f(n); s = typeof v === 'number' && typeof s === 'number' ? s * v : R.mul(s, v); } return s; },
    int: (a, b, f) => {
      if (isL(a) || isL(b)) return bc2((u, v) => R.int(u, v, f), a, b);
      if (a !== a || b !== b) return NaN;
      if (a === b) return 0;
      if (a > b) return -R.int(b, a, f);
      if (isFinite(a) && isFinite(b)) return quad(f, a, b);
      // an infinite limit: substitute x = t / (1 - t^2), which maps (-1, 1) onto the whole line
      const inv = x => (x === 0 ? 0 : (-1 + Math.sqrt(1 + 4 * x * x)) / (2 * x));
      const g = t => { const q = 1 - t * t, v = f(t / q) * (1 + t * t) / (q * q); return isFinite(v) ? v : 0; };
      return quad(g, isFinite(a) ? inv(a) : -1, isFinite(b) ? inv(b) : 1);
    }
  });

  // ---------- lexer ----------
  const WORDS = Object.keys(F).filter(k => k !== 'logb' && k !== 'fact').concat(Object.keys(A), ['pi', 'tau', 'theta', 'infinity', 'infty', 'for', 'sum', 'prod', 'int', 'integral', 'deriv', 'sgn', 'nthroot']).sort((a, b) => b.length - a.length);
  const ALIAS = { sgn: 'sign', nthroot: 'root', infty: 'infinity', integral: 'int' };
  const norm = s => String(s).replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/[×·⋅]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-')
    .replace(/π/g, ' pi ').replace(/θ/g, ' theta ').replace(/τ/g, ' tau ').replace(/√/g, 'sqrt').replace(/∞/g, ' infinity ').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/\*\*/g, '^').replace(/…/g, '...').replace(/∫/g, 'int').replace(/[Σ∑]/g, 'sum').replace(/∏/g, 'prod').replace(/[“”]/g, '"');
  const OPS3 = ['...'], OPS2 = ['<=', '>='], OPS1 = '+-*/^()[]{},:=<>!\'|~.';
  function lex(src) {
    const s = norm(src), T = []; let i = 0;
    const dig = c => c >= '0' && c <= '9';
    while (i < s.length) {
      const c = s[i];
      if (c === ' ' || c === '\t' || c === '\n' || c === ' ') { i++; continue; }
      if (dig(c) || (c === '.' && dig(s[i + 1] || '') && s.substr(i, 3) !== '...')) {
        let j = i; while (dig(s[j] || '')) j++;
        if (s[j] === '.' && s[j + 1] !== '.' && (dig(s[j + 1] || '') || j > i)) { j++; while (dig(s[j] || '')) j++; }
        if (s[j] === 'E') { let k = j + 1; if (s[k] === '-' || s[k] === '+') k++; if (dig(s[k] || '')) { while (dig(s[k] || '')) k++; j = k; } }
        T.push({ t: 'num', v: parseFloat(s.slice(i, j)), p: i }); i = j; continue;
      }
      if (/[A-Za-z]/.test(c)) {
        const p = i; let w = null;
        for (const k of WORDS) if (s.startsWith(k, i)) { w = k; break; }
        let name = w || c; i += name.length; name = ALIAS[name] || name;
        if (!w || w === 'log') {
          let sub = null;
          if (s[i] === '_') {
            if (s[i + 1] === '{') { const e = s.indexOf('}', i); if (e < 0) throw new Error('Missing "}" after the subscript'); sub = s.slice(i + 2, e); i = e + 1; }
            else { const m = /^(\d+|[A-Za-z][A-Za-z0-9]*)/.exec(s.slice(i + 1)); if (!m) throw new Error('A subscript is missing after "_"'); sub = m[0]; i += 1 + sub.length; }
            if (!/^[A-Za-z0-9]+$/.test(sub)) throw new Error('Subscripts can only use letters and digits');
          } else if (!w && c !== 'e' && dig(s[i] || '')) { let j = i; while (dig(s[j] || '')) j++; sub = s.slice(i, j); i = j; }
          if (sub != null) name += '_' + sub;
        }
        T.push({ t: 'id', v: name, p }); continue;
      }
      const o3 = s.substr(i, 3), o2 = s.substr(i, 2);
      if (OPS3.includes(o3)) { T.push({ t: 'op', v: o3, p: i }); i += 3; continue; }
      if (OPS2.includes(o2)) { T.push({ t: 'op', v: o2, p: i }); i += 2; continue; }
      if (OPS1.includes(c)) { T.push({ t: 'op', v: c, p: i }); i++; continue; }
      throw new Error('The character "' + c + '" cannot be used here');
    }
    T.push({ t: 'end', v: 'the end', p: s.length });
    return T;
  }

  // ---------- parser ----------
  const REL = ['<', '>', '<=', '>=', '='];
  const bin = (op, a, b) => ({ t: 'bin', op, a, b });
  const call = (n, args) => ({ t: 'call', n, args });
  function parse(src, fns) {
    const T = lex(src); let k = 0, absD = 0;
    fns = fns || {};
    const isOp = v => T[k].t === 'op' && T[k].v === v;
    const eat = v => (isOp(v) ? (k++, true) : false);
    const need = v => { if (!eat(v)) throw new Error(T[k].t === 'end' ? 'Missing "' + v + '"' : 'Expected "' + v + '" before "' + T[k].v + '"'); };
    const isFn = t => t.t === 'id' && (SC[t.v] || AG[t.v] || fns[t.v] != null || /^(sum|prod|int|deriv)$/.test(t.v) || t.v.startsWith('log_'));
    const startsPrimary = () => { const t = T[k]; return t.t === 'num' || (t.t === 'id' && t.v !== 'for') || (t.t === 'op' && (t.v === '(' || t.v === '{' || (t.v === '|' && !absD))); };
    const inner = f => { const sav = absD; absD = 0; const r = f(); absD = sav; return r; };
    function compare(top) {
      const terms = [add()], ops = [];
      while (T[k].t === 'op' && (REL.includes(T[k].v) || (top && T[k].v === '~'))) { ops.push(T[k++].v); terms.push(add()); }
      return ops.length ? { t: 'cmp', terms, ops } : terms[0];
    }
    function add() { let a = mul(); for (;;) { if (eat('+')) a = bin('+', a, mul()); else if (eat('-')) a = bin('-', a, mul()); else return a; } }
    function mul() {
      let a = unary();
      for (;;) {
        if (eat('*')) a = bin('*', a, unary()); else if (eat('/')) a = bin('/', a, unary());
        else if (startsPrimary()) a = bin('*', a, power()); else return a;
      }
    }
    function unary() { if (eat('-')) return { t: 'neg', a: unary() }; if (eat('+')) return unary(); return power(); }
    function power() {
      const a = postfix();
      if (eat('^')) return bin('^', a, eat('-') ? { t: 'neg', a: power() } : (eat('+'), power()));
      return a;
    }
    function postfix() {
      let a = primary();
      for (;;) {
        if (eat('!')) a = call('fact', [a]);
        else if (isOp('[')) { k++; const L = inner(listLit); a = a.t === 'num' ? bin('*', a, L) : { t: 'idx', a, i: L.t === 'list' && L.items.length === 1 ? L.items[0] : L }; }
        else if (isOp('.') && T[k + 1].t === 'id' && (T[k + 1].v === 'x' || T[k + 1].v === 'y')) { a = { t: 'mem', a, k: T[k + 1].v }; k += 2; }
        else return a;
      }
    }
    function listLit() {
      if (eat(']')) return { t: 'list', items: [] };
      const items = [compare()];
      if (T[k].t === 'id' && T[k].v === 'for') {
        k++; const gens = [];
        do { const v = T[k]; if (v.t !== 'id') throw new Error('After "for", name a variable, like [n^2 for n = [1...5]]'); k++; need('='); gens.push([v.v, add()]); } while (eat(','));
        need(']'); return { t: 'comp', body: items[0], gens };
      }
      for (;;) {
        if (eat(',')) { if (!isOp('...')) items.push(compare()); }
        else if (eat('...')) { eat(','); const end = add(); need(']'); return { t: 'range', items, end }; }
        else { need(']'); return { t: 'list', items }; }
      }
    }
    function piece() {
      const br = []; let els = null;
      for (;;) {
        const c = compare();
        if (eat(':')) br.push([c, add()]); else if (c.t === 'cmp') br.push([c, null]); else { els = c; break; }
        if (!eat(',')) break;
      }
      need('}'); return { t: 'pw', br, els };
    }
    function args(name, lo, hi) {
      const a = []; if (!isOp(')')) do a.push(add()); while (eat(','));
      need(')');
      if (a.length < lo || a.length > hi) throw new Error(name + ' needs ' + (lo === hi ? lo : 'between ' + lo + ' and ' + hi) + ' value' + (lo === hi && lo === 1 ? '' : 's') + ' in its parentheses');
      return a;
    }
    function bare(name) {
      if (!startsPrimary() || isOp('{')) throw new Error('"' + name + '" needs something after it, like ' + name + '(x)');
      let a = power();
      while (startsPrimary() && !isFn(T[k]) && !isOp('{')) a = bin('*', a, power());
      return a;
    }
    function primary() {
      const t = T[k];
      if (t.t === 'num') { k++; return { t: 'num', v: t.v }; }
      if (t.t === 'end') throw new Error(k ? 'Something is missing at the end' : 'Nothing to graph yet');
      if (t.t === 'op') {
        if (t.v === '(') { k++; return inner(() => { const a = add(); if (eat(',')) { const b = add(); need(')'); return { t: 'pt', a, b }; } need(')'); return a; }); }
        if (t.v === '[') { k++; return inner(listLit); }
        if (t.v === '{') { k++; return inner(piece); }
        if (t.v === '|') { k++; absD++; const a = add(); absD--; need('|'); return call('abs', [a]); }
        throw new Error(t.v === ')' ? 'There is an extra ")"' : 'Something is missing before "' + t.v + '"');
      }
      k++; const n = t.v;
      if (n === 'pi' || n === 'tau' || n === 'infinity') return { t: 'const', n };
      if (n === 'for') throw new Error('"for" only works inside a list, like [n^2 for n = [1...5]]');
      if (n === 'd' && fns.d == null && isOp('/') && T[k + 1].t === 'id' && T[k + 1].v === 'd' && T[k + 2].t === 'id') { const v = T[k + 2].v; k += 3; return { t: 'deriv', v, body: mul() }; }
      if (n === 'sum' || n === 'prod' || n === 'int' || n === 'deriv') {
        const eg = n === 'deriv' ? 'deriv(x^2, x)' : n === 'int' ? 'int(x^2, x, 0, 1)' : n + '(n^2, n, 1, 10)';
        if (!eat('(')) throw new Error('Write it like ' + eg);
        return inner(() => {
          const body = add(); if (!eat(',') || T[k].t !== 'id') throw new Error('Write it like ' + eg);
          const v = T[k++].v;
          if (n === 'deriv') { need(')'); return { t: 'deriv', v, body }; }
          if (!eat(',')) throw new Error('Write it like ' + eg);
          const lo = add(); if (!eat(',')) throw new Error('Write it like ' + eg);
          const hi = add(); need(')');
          return { t: 'big', k: n, v, lo, hi, body };
        });
      }
      if (n.startsWith('log_')) {
        const sub = n.slice(4), base = /^\d+$/.test(sub) ? { t: 'num', v: +sub } : { t: 'var', n: sub };
        return call('logb', [eat('(') ? inner(() => args('log', 1, 1))[0] : bare('log'), base]);
      }
      if (SC[n] || AG[n]) {
        const sp = SC[n] || AG[n]; let name = n, pw = null;
        if (SC[n] && isOp('^')) { k++; pw = eat('-') ? { t: 'neg', a: primary() } : primary(); if (pw.t === 'neg' && pw.a.t === 'num' && pw.a.v === 1 && INV[n]) { name = INV[n]; pw = null; } }
        const a = eat('(') ? inner(() => args(n, sp[0], sp[1])) : [bare(n)];
        const node = call(name, a);
        return pw ? bin('^', node, pw) : node;
      }
      if (fns[n] != null) {
        let primes = 0; while (eat("'")) primes++;
        if (!eat('(')) throw new Error('"' + n + '" is a function, so write ' + n + (primes ? "'" : '') + '(x)');
        const a = inner(() => args(n, fns[n], fns[n]));
        return primes ? { t: 'prime', n, order: primes, args: a } : { t: 'ucall', n, args: a };
      }
      return { t: 'var', n };
    }
    const node = compare(true);
    if (T[k].t !== 'end') throw new Error(T[k].v === ')' ? 'There is an extra ")"' : T[k].v === "'" ? "The ' mark only works on a function you defined, like f'(x)" : 'Did not expect "' + T[k].v + '" here');
    return node;
  }

  // ---------- free variables ----------
  // Returns { vars: Set of names used but not bound inside the expression, fns: Set of user functions called }.
  function free(node, boundNames) {
    const vars = new Set(), fns = new Set();
    const go = (n, b) => {
      if (!n) return;
      switch (n.t) {
        case 'var': if (!b.has(n.n) && n.n !== 'e') vars.add(n.n); break;
        case 'neg': go(n.a, b); break;
        case 'bin': go(n.a, b); go(n.b, b); break;
        case 'call': case 'list': (n.args || n.items).forEach(a => go(a, b)); break;
        case 'ucall': case 'prime': fns.add(n.n); n.args.forEach(a => go(a, b)); break;
        case 'cmp': n.terms.forEach(a => go(a, b)); break;
        case 'pw': n.br.forEach(r => { go(r[0], b); go(r[1], b); }); go(n.els, b); break;
        case 'pt': go(n.a, b); go(n.b, b); break;
        case 'range': n.items.forEach(a => go(a, b)); go(n.end, b); break;
        case 'comp': { let bb = b; n.gens.forEach(g => { go(g[1], bb); bb = new Set(bb); bb.add(g[0]); }); go(n.body, bb); break; }
        case 'idx': go(n.a, b); go(n.i, b); break;
        case 'mem': go(n.a, b); break;
        case 'deriv': if (!b.has(n.v)) vars.add(n.v); go(n.body, b); break;
        case 'big': { go(n.lo, b); go(n.hi, b); const bb = new Set(b); bb.add(n.v); go(n.body, bb); break; }
      }
    };
    go(node, new Set(boundNames || []));
    return { vars, fns };
  }

  // ---------- compiler ----------
  // ctx: { G: { v: values of global names, f: user functions }, vars: name -> 'n' (number) or 'x' (anything), fns: name -> { arity, ty } }
  const q = JSON.stringify;
  const OPN = { '+': 'add', '-': 'sub', '*': 'mul', '/': 'div', '^': 'pw' };
  function gen(n, env, ctx) {
    const g = m => gen(m, env, ctx);
    const scope = (v, ty) => { const e = Object.create(env); e[v] = { js: '$' + v, ty: ty || 'n' }; return e; };
    switch (n.t) {
      case 'num': return [String(n.v), 'n'];
      case 'const': return [{ pi: 'Math.PI', tau: '(2*Math.PI)', infinity: 'Infinity' }[n.n], 'n'];
      case 'var':
        if (env[n.n]) return [env[n.n].js, env[n.n].ty];
        if (n.n in ctx.vars) return ['G.v[' + q(n.n) + ']', ctx.vars[n.n]];
        if (n.n === 'e') return ['Math.E', 'n'];
        throw new Error('"' + pretty(n.n) + '" is not defined');
      case 'neg': { const [a, ta] = g(n.a); return ta !== 'x' ? ['(-' + a + ')', 'n'] : ['R.neg(' + a + ')', 'x']; }
      case 'bin': {
        const [a, ta] = g(n.a), [b, tb] = g(n.b);
        if (ta !== 'x' && tb !== 'x') return [n.op === '^' ? 'R.pow(' + a + ',' + b + ')' : '(' + a + n.op + b + ')', 'n'];
        return ['R.' + OPN[n.op] + '(' + a + ',' + b + ')', 'x'];
      }
      case 'call': {
        const as = n.args.map(g), code = as.map(a => a[0]).join(',');
        if (SC[n.n]) return as.every(a => a[1] !== 'x') ? ['F.' + n.n + '(' + code + ')', 'n'] : ['R.bcN(F.' + n.n + ',[' + code + '])', 'x'];
        return ['A.' + n.n + '([' + code + '])', AG[n.n][2] ? 'n' : 'x'];
      }
      case 'cmp': {
        if (n.ops.includes('~')) throw new Error('"~" can only be used once, to fit data');
        const ts = n.terms.map(g);
        if (ts.every(t => t[1] !== 'x')) return ['(' + n.ops.map((op, i) => ts[i][0] + (op === '=' ? '===' : op) + ts[i + 1][0]).join('&&') + ')', 'b'];
        if (n.ops.length > 1) throw new Error('Compare lists two at a time');
        return ['R.cmp(' + q(n.ops[0]) + ',' + ts[0][0] + ',' + ts[1][0] + ')', 'x'];
      }
      case 'pw': {
        let code = 'NaN', ty = 'n';
        if (n.els) { const e = g(n.els); code = e[0]; if (e[1] === 'x') ty = 'x'; }
        for (let i = n.br.length - 1; i >= 0; i--) {
          const c = g(n.br[i][0]); if (c[1] === 'x') throw new Error('A condition in { } cannot be a list');
          const v = n.br[i][1] ? g(n.br[i][1]) : ['1', 'n']; if (v[1] === 'x') ty = 'x';
          code = '(' + c[0] + '?' + v[0] + ':' + code + ')';
        }
        return [code, ty];
      }
      case 'pt': return ['R.P(' + g(n.a)[0] + ',' + g(n.b)[0] + ')', 'x'];
      case 'list': return ['[' + n.items.map(i => g(i)[0]).join(',') + ']', 'x'];
      case 'range': return ['R.range([' + n.items.map(i => g(i)[0]).join(',') + '],' + g(n.end)[0] + ')', 'x'];
      case 'comp': {
        let e = env; const srcs = [];
        n.gens.forEach(gn => { srcs.push(gen(gn[1], e, ctx)[0]); e = Object.create(e); e[gn[0]] = { js: '$' + gn[0], ty: 'x' }; });
        let code = gen(n.body, e, ctx)[0];
        for (let i = srcs.length - 1; i >= 0; i--) code = 'R.comp(' + srcs[i] + ',function($' + n.gens[i][0] + '){return ' + code + '})';
        return [srcs.length > 1 ? 'R.flat(' + code + ',' + (srcs.length - 1) + ')' : code, 'x'];
      }
      case 'idx': return ['R.idx(' + g(n.a)[0] + ',' + g(n.i)[0] + ')', 'x'];
      case 'mem': return ['R.mem(' + g(n.a)[0] + ',' + q(n.k) + ')', 'x'];
      case 'deriv': {
        const at = g({ t: 'var', n: n.v }), body = gen(n.body, scope(n.v), ctx);
        return ['R.D(function($' + n.v + '){return ' + body[0] + '},' + at[0] + ')', at[1] === 'x' ? 'x' : 'n'];
      }
      case 'prime': {
        const f = ctx.fns[n.n]; if (!f) throw new Error('"' + pretty(n.n) + '" has an error');
        if (f.arity !== 1) throw new Error("The ' mark works on functions of one variable");
        if (n.order > 2) throw new Error("Only f' and f'' are supported; nest d/dx for higher derivatives");
        const a = g(n.args[0]);
        return ['R.D' + (n.order === 2 ? '2' : '') + '(G.f[' + q(n.n) + '],' + a[0] + ')', a[1] === 'x' ? 'x' : 'n'];
      }
      case 'big': {
        const lo = g(n.lo), hi = g(n.hi), body = gen(n.body, scope(n.v), ctx);
        return ['R.' + n.k + '(' + lo[0] + ',' + hi[0] + ',function($' + n.v + '){return ' + body[0] + '})', body[1] === 'x' || lo[1] === 'x' || hi[1] === 'x' ? 'x' : 'n'];
      }
      case 'ucall': {
        const f = ctx.fns[n.n]; if (!f) throw new Error('"' + pretty(n.n) + '" has an error');
        const as = n.args.map(g), code = as.map(a => a[0]).join(',');
        return as.every(a => a[1] !== 'x') ? ['G.f[' + q(n.n) + '](' + code + ')', f.ty] : ['R.bcN(G.f[' + q(n.n) + '],[' + code + '])', 'x'];
      }
    }
    throw new Error('This cannot be computed');
  }
  function compile(node, params, ctx) {
    const env = Object.create(null); params.forEach(p => { env[p] = { js: '$' + p, ty: 'n' }; });
    const out = gen(node, env, ctx);
    const fn = new Function('R', 'F', 'A', 'G', 'return function(' + params.map(p => '$' + p).join(',') + '){return ' + out[0] + ';}')(R, F, A, ctx.G);
    return { fn, ty: out[1] === 'x' ? 'x' : 'n' };
  }

  // ---------- TeX ----------
  const pretty = n => n.replace('_', '');
  const texName = n => { const i = n.indexOf('_'), b = i < 0 ? n : n.slice(0, i), s = i < 0 ? '' : n.slice(i + 1); return (b === 'theta' ? '\\theta' : b) + (s ? '_{' + (/^[A-Za-z]{2,}/.test(s) ? '\\mathrm{' + s + '}' : s) + '}' : ''); };
  const TEXFN = new Set(['sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'sinh', 'cosh', 'tanh', 'coth', 'arcsin', 'arccos', 'arctan', 'ln', 'log', 'exp', 'min', 'max', 'gcd']);
  const prec = n => (n.t === 'bin' ? (n.op === '+' || n.op === '-' ? 1 : n.op === '^' ? 3 : n.op === '/' ? 3.5 : 2) : n.t === 'neg' ? 1.5 : n.t === 'cmp' ? 0 : n.t === 'big' || n.t === 'deriv' ? 1.8 : 4);
  function tex(n) {
    const par = (m, p) => (prec(m) < p ? '\\left(' + tex(m) + '\\right)' : tex(m));
    const lst = a => a.map(tex).join(',');
    switch (n.t) {
      case 'num': { const s = String(n.v), m = /^(.*)e\+?(-?\d+)$/.exec(s); return m ? m[1] + '\\cdot 10^{' + m[2] + '}' : s; }
      case 'const': return { pi: '\\pi', tau: '\\tau', infinity: '\\infty' }[n.n];
      case 'var': return texName(n.n);
      case 'neg': return '-' + par(n.a, 2);
      case 'bin': {
        if (n.op === '+') return par(n.a, 1) + '+' + par(n.b, 1.6);
        if (n.op === '-') return par(n.a, 1) + '-' + par(n.b, 1.6);
        if (n.op === '/') return '\\frac{' + tex(n.a) + '}{' + tex(n.b) + '}';
        if (n.op === '^') return (n.a.t === 'bin' || n.a.t === 'neg' || n.a.t === 'big' || n.a.t === 'deriv' || (n.a.t === 'num' && n.a.v < 0) ? '\\left(' + tex(n.a) + '\\right)' : tex(n.a)) + '^{' + tex(n.b) + '}';
        const a = par(n.a, 1.5), b = par(n.b, 2);
        return a + (/^[\d.]/.test(b) ? '\\cdot ' : n.b.t === 'pw' ? '\\,' : '') + b;
      }
      case 'call': {
        const a = n.args;
        if (n.n === 'sqrt') return '\\sqrt{' + tex(a[0]) + '}';
        if (n.n === 'cbrt') return '\\sqrt[3]{' + tex(a[0]) + '}';
        if (n.n === 'root') return '\\sqrt[' + tex(a[1]) + ']{' + tex(a[0]) + '}';
        if (n.n === 'abs') return '\\left|' + tex(a[0]) + '\\right|';
        if (n.n === 'fact') return par(a[0], 4) + '!';
        if (n.n === 'logb') return '\\log_{' + tex(a[1]) + '}\\left(' + tex(a[0]) + '\\right)';
        return (TEXFN.has(n.n) ? '\\' + n.n : '\\operatorname{' + n.n + '}') + '\\left(' + lst(a) + '\\right)';
      }
      case 'ucall': return texName(n.n) + '\\left(' + lst(n.args) + '\\right)';
      case 'prime': return texName(n.n) + "'".repeat(n.order) + '\\left(' + lst(n.args) + '\\right)';
      case 'cmp': return n.terms.map((t, i) => (i ? { '<=': '\\le ', '>=': '\\ge ', '~': '\\sim ' }[n.ops[i - 1]] || n.ops[i - 1] : '') + tex(t)).join('');
      case 'pw': return '\\left\\{' + n.br.map(b => tex(b[0]) + (b[1] ? ':\\,' + tex(b[1]) : '')).concat(n.els ? [tex(n.els)] : []).join(',\\;') + '\\right\\}';
      case 'pt': return '\\left(' + tex(n.a) + ',\\,' + tex(n.b) + '\\right)';
      case 'list': return '\\left[' + lst(n.items) + '\\right]';
      case 'range': return '\\left[' + lst(n.items) + ',\\ldots,' + tex(n.end) + '\\right]';
      case 'comp': return '\\left[' + tex(n.body) + '\\ \\mathrm{for}\\ ' + n.gens.map(g => texName(g[0]) + '=' + tex(g[1])).join(',\\,') + '\\right]';
      case 'idx': return par(n.a, 4) + '\\left[' + tex(n.i) + '\\right]';
      case 'mem': return par(n.a, 4) + '.' + n.k;
      case 'deriv': return '\\frac{d}{d' + texName(n.v) + '}' + par(n.body, 4);
      case 'big': return n.k === 'int' ? '\\int_{' + tex(n.lo) + '}^{' + tex(n.hi) + '}' + par(n.body, 2) + '\\,d' + texName(n.v)
        : (n.k === 'sum' ? '\\sum' : '\\prod') + '_{' + texName(n.v) + '=' + tex(n.lo) + '}^{' + tex(n.hi) + '}' + par(n.body, 2);
    }
    return '';
  }

  // ---------- least squares (Levenberg-Marquardt) for "~" regressions ----------
  function solve(Amat, b) {
    const n = b.length, a = Amat.map((r, i) => r.concat(b[i]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
      if (Math.abs(a[p][c]) < 1e-300) return null;
      [a[c], a[p]] = [a[p], a[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = a[r][c] / a[c][c]; for (let j = c; j <= n; j++) a[r][j] -= f * a[c][j]; }
    }
    return a.map((r, i) => r[n] / r[i]);
  }
  // res(params) -> array of residuals. Returns { p, sse } for the best of a few starting points.
  function fit(res, k) {
    const sse = r => { let s = 0; for (const v of r) { if (!(v === v) || !isFinite(v)) return Infinity; s += v * v; } return s; };
    if (!k) return { p: [], sse: sse(res([])) };
    let best = null;
    for (const start of [1, 0.1, -1, 5]) {
      let p = new Array(k).fill(start), r = res(p), s = sse(r), lam = 1e-3;
      for (let it = 0; it < 120 && isFinite(s); it++) {
        const J = []; // J[j][i] = d r_i / d p_j
        for (let j = 0; j < k; j++) { const hh = 1e-6 * Math.max(1, Math.abs(p[j])), pp = p.slice(); pp[j] += hh; const r2 = res(pp); J.push(r2.map((v, i) => (v - r[i]) / hh)); }
        const JtJ = J.map(a => J.map(b => a.reduce((t, v, i) => t + v * b[i], 0))), g = J.map(a => a.reduce((t, v, i) => t + v * r[i], 0));
        let moved = false;
        for (let tries = 0; tries < 12; tries++) {
          const dp = solve(JtJ.map((row, i) => row.map((v, j) => (i === j ? v * (1 + lam) + 1e-12 : v))), g.map(v => -v));
          if (!dp) { lam *= 10; continue; }
          const pn = p.map((v, i) => v + dp[i]), rn = res(pn), sn = sse(rn);
          if (sn < s) { const gain = s - sn; p = pn; r = rn; s = sn; lam = Math.max(lam / 5, 1e-12); moved = gain > 1e-14 * (1 + s); break; }
          lam *= 6;
        }
        if (!moved) break;
      }
      if (isFinite(s) && (!best || s < best.sse - 1e-12 * (1 + best.sse))) best = { p, sse: s };
    }
    return best || { p: new Array(k).fill(NaN), sse: NaN };
  }

  M.GL = { Pt, Poly, R, F, A, SC, AG, lex, norm, parse, free, compile, tex, texName, pretty, fit, isL };
})();
