/* More random problem generators, plus the list of extra problem types per lesson. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, R = M.rint, nz = M.nz, pick = M.pick, G = M.gen;
  const T = s => '\\(' + s + '\\)';
  const sg = n => (n < 0 ? '- ' + (-n) : '+ ' + n);
  const pa = n => (n < 0 ? '(' + n + ')' : '' + n);
  const co = n => (n === 1 ? '' : n === -1 ? '-' : '' + n);
  const sgc = n => (n < 0 ? '- ' : '+ ') + (Math.abs(n) === 1 ? '' : Math.abs(n));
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
  const tn = n => n.toLocaleString('en-US').replace(/,/g, '{,}');
  const fr = (n, d) => '\\dfrac{' + n + '}{' + d + '}';
  const ft = (n, d) => M.fracTex(n, d);
  const vec = (...a) => '\\langle ' + a.join(', ') + ' \\rangle';
  const mat = rows => '\\begin{bmatrix}' + rows.map(r => r.join(' & ')).join(' \\\\ ') + '\\end{bmatrix}';
  const pt = (...a) => T('(' + a.join(', ') + ')');
  const fac = v => (v ? '(x ' + sg(-v) + ')' : 'x'); // the factor (x - v)
  const cx = (x, y) => (x === 0 ? co(y) + 'i' : y === 0 ? '' + x : x + ' ' + sgc(y) + 'i');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]];
  const piT = (n, d) => { const g = M.gcd(n, d); n /= g; d /= g; return (d === 1 ? co(n) + '\\pi' : '\\dfrac{' + (n === 1 ? '' : n) + '\\pi}{' + d + '}'); };
  const exactPi = 'Give an exact answer using pi, or round to 2 decimal places.';

  // =================== ARITHMETIC ===================
  G('arith.placeval', 'Place value', () => {
    const ds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), i = R(0, 4), n = +ds.join('');
    return { q: 'In the number ' + n.toLocaleString('en-US') + ', what is the value of the digit ' + ds[i] + '?', a: ds[i] * Math.pow(10, 4 - i), hint: 'Enter the number without commas.', sol: 'The ' + ds[i] + ' is in the ' + ['ten-thousands', 'thousands', 'hundreds', 'tens', 'ones'][i] + ' place.' };
  });
  G('arith.compare', 'Comparing numbers', () => {
    const a = R(1000, 99999), b = Math.random() < .6 ? Math.max(1, a + nz(-300, 300)) : R(1000, 99999);
    return { type: 'mc', q: 'Which symbol makes the statement true? ' + T(tn(a) + ' \\;\\square\\; ' + tn(b)), a: a < b ? T('\\lt') : a > b ? T('\\gt') : T('='), choices: [T('\\lt'), T('\\gt'), T('=')], sol: 'Line up the places and compare digits from the left.' };
  });
  G('arith.rounddec', 'Rounding decimals', () => {
    const k = R(1000, 99999), [w, m, d] = pick([['tenth', 100, 1], ['hundredth', 10, 2], ['whole number', 1000, 0]]), a = Math.round(k / m) * m / 1000;
    return { q: 'Round ' + (k / 1000).toFixed(3) + ' to the nearest ' + w + '.', a, show: a.toFixed(d), sol: 'Look at the digit just to the right of the place you are rounding to.' };
  });
  G('arith.addsub3', 'Addition and subtraction word problems', () => {
    const a = R(120, 900), b = R(20, 400), c = R(10, a);
    return pick([{ q: 'A store had ' + a + ' cans of soup. It received a shipment of ' + b + ' more and then sold ' + c + '. How many cans does it have now?', a: a + b - c, sol: T(a + ' + ' + b + ' - ' + c) },
      { q: 'A trip is ' + (a + b) + ' miles long. After driving ' + b + ' miles, how many miles are left?', a, sol: T((a + b) + ' - ' + b) },
      { q: T(a + ' + ' + b + ' + ' + c + ' = \\,?'), a: a + b + c }]);
  });
  G('arith.decadd', 'Adding and subtracting decimals', () => {
    const a = R(1001, 9999), b = R(11, 999) * 10, sub = Math.random() < .5;
    return { q: T((a / 100).toFixed(2) + (sub ? ' - ' : ' + ') + (b / 100).toFixed(1) + ' = \\,?'), a: (sub ? a - b : a + b) / 100, show: ((sub ? a - b : a + b) / 100).toFixed(2), sol: 'Line up the decimal points first.' };
  });
  G('arith.mul2', 'Two-digit multiplication', () => {
    const a = R(11, 99), b = R(11, 99);
    return { q: T(a + ' \\times ' + b + ' = \\,?'), a: a * b, sol: b % 10 === 0 ? '' : 'Partial products: ' + T(a + '\\times' + (b - b % 10) + ' + ' + a + '\\times' + (b % 10) + ' = ' + a * (b - b % 10) + ' + ' + a * (b % 10)) };
  });
  G('arith.divrem', 'Division with remainders', () => {
    const b = R(3, 12), k = R(5, 60), r = R(1, b - 1);
    return { q: 'Divide ' + T((b * k + r) + ' \\div ' + b) + '. Enter the quotient, then the remainder.', a: [k, r], show: k + ' R ' + r, sol: 'Check: ' + T(b + '\\times' + k + ' + ' + r + ' = ' + (b * k + r)) };
  });
  G('arith.pemdas2', 'Order of operations with grouping', () => {
    const a = R(2, 6), b = R(2, 5), c = R(2, 5), d = R(1, 9), k = R(2, 6), m = Math.ceil((b * c + 1) / k) + R(0, 3), e = k * m - b * c;
    return pick([
      { q: T(a + ' \\times (' + b + ' + ' + c + ')^2 - ' + d), a: a * (b + c) * (b + c) - d, sol: 'Parentheses, then the exponent, then multiply, then subtract.' },
      { q: T('(' + e + ' + ' + b + ' \\times ' + c + ') \\div ' + k), a: m, sol: 'Inside the parentheses, multiply before adding: ' + T(e + ' + ' + b * c + ' = ' + k * m) },
      { q: T((a * b + c + d) + ' - [' + (a * b) + ' - (' + (c + d) + ' - ' + d + ')]'), a: 2 * c + d, sol: 'Work from the innermost grouping outward.' },
      { q: T(k + ' \\times [' + a + ' + (' + (b + c) + ' - ' + c + ')^2]'), a: k * (a + b * b), sol: 'Innermost parentheses, then the exponent, then add, then multiply.' }
    ]);
  });
  G('arith.mixed', 'Mixed numbers and improper fractions', () => {
    const w = R(1, 6), d = R(2, 9), n = R(1, d - 1);
    return Math.random() < .5 ? { q: 'Write ' + T(w + '\\tfrac{' + n + '}{' + d + '}') + ' as an improper fraction.', a: (w * d + n) / d, show: T(ft(w * d + n, d)), hint: 'Enter a fraction like 17/5.', sol: T(w + '\\times' + d + ' + ' + n + ' = ' + (w * d + n)) + ' goes over ' + d + '.' }
      : { q: 'Write ' + T(fr(w * d + n, d)) + ' as a mixed number with denominator ' + d + '. Enter the whole number, then the numerator.', a: [w, n], show: T(w + '\\tfrac{' + n + '}{' + d + '}'), sol: T((w * d + n) + ' \\div ' + d + ' = ' + w) + ' remainder ' + n + '.' };
  });
  G('arith.fraccmp', 'Comparing fractions', () => {
    let a, b, c, d; do { b = R(2, 9); d = R(2, 9); a = R(1, b - 1); c = R(1, d - 1); } while (a * d === b * c);
    const A = T(fr(a, b)), B = T(fr(c, d));
    return { type: 'mc', q: 'Which fraction is larger?', a: a * d > b * c ? A : B, choices: [A, B], sol: 'Cross-multiply: ' + T(a + '\\times' + d + ' = ' + a * d) + ' and ' + T(c + '\\times' + b + ' = ' + b * c) + '.' };
  });
  G('arith.decmul', 'Multiplying and dividing decimals', () => {
    const A = R(11, 99), B = R(2, 9);
    return Math.random() < .5 ? { q: T((A / 10).toFixed(1) + ' \\times ' + (B / 10).toFixed(1) + ' = \\,?'), a: A * B / 100, show: String(A * B / 100), sol: T(A + '\\times' + B + ' = ' + A * B) + ', then place the decimal point two places from the right.' }
      : { q: T(String(A * B / 100) + ' \\div ' + (B / 10).toFixed(1) + ' = \\,?'), a: A / 10, show: String(A / 10), sol: 'Move both decimal points one place: ' + T(String(A * B / 10) + ' \\div ' + B) };
  });
  G('arith.pctconv', 'Percent conversions', () => {
    const p = R(1, 99), [n, d] = pick([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [7, 20], [3, 25]]);
    return pick([{ q: 'Write ' + (p / 100).toFixed(2) + ' as a percent. Enter just the number.', a: p, sol: 'Multiply by 100.' },
      { q: 'Write ' + p + '% as a decimal.', a: p / 100, show: (p / 100).toFixed(2), sol: 'Divide by 100.' },
      { q: 'Write ' + T(fr(n, d)) + ' as a percent. Enter just the number.', a: 100 * n / d, show: String(100 * n / d) + '%', sol: T(n + ' \\div ' + d + ' = ' + n / d) + ', then multiply by 100.' }]);
  });
  G('arith.discount', 'Discounts and sales tax', () => {
    const P = R(2, 24) * 5, p = pick([10, 20, 25, 30, 40, 50]), t = pick([5, 6, 8, 10]);
    return pick([{ q: 'A jacket costs $' + P + '. It is on sale for ' + p + '% off. What is the sale price in dollars?', a: P * (100 - p) / 100, sol: 'You pay ' + (100 - p) + '% of the price: ' + T((100 - p) / 100 + '\\times' + P) },
      { q: 'A meal costs $' + P + ' before a ' + t + '% sales tax. What is the total in dollars?', a: r2(P * (100 + t) / 100), tol: 0.006, sol: T((100 + t) / 100 + '\\times' + P) }]);
  });
  G('arith.primefac', 'Prime factorization', () => {
    let ps, n; do { ps = Array.from({ length: R(2, 4) }, () => pick([2, 2, 2, 3, 3, 5, 7, 11])); n = ps.reduce((a, b) => a * b, 1); } while (n > 400);
    ps.sort((a, b) => a - b);
    return { type: 'set', q: 'Write the prime factorization of ' + n + '. Enter the prime factors separated by commas, repeating a prime that appears more than once.', a: ps, show: T(ps.join(' \\times ')), hint: 'For 12 you would enter 2, 2, 3.', sol: 'Divide by the smallest prime that goes in, and repeat.' };
  });
  G('arith.isprime', 'Prime or composite', () => {
    const prime = Math.random() < .5, n = prime ? pick([37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113]) : pick([39, 49, 51, 57, 63, 69, 77, 87, 91, 93, 111, 117, 119, 121, 133]);
    let f = 2; while (n % f) f++;
    return { type: 'mc', q: 'Is ' + n + ' prime or composite?', a: prime ? 'Prime' : 'Composite', choices: ['Prime', 'Composite'], sol: prime ? 'No prime up to ' + T('\\sqrt{' + n + '}') + ' divides it.' : T(n + ' = ' + f + '\\times' + n / f) };
  });

  // =================== PRE-ALGEBRA ===================
  G('prealg.intmix', 'Integer division and mixed operations', () => {
    const a = nz(-12, 12), b = nz(-9, 9), c = nz(-9, 9);
    return pick([{ q: T(pa(a * b) + ' \\div ' + pa(b) + ' = \\,?'), a, sol: 'Same signs give a positive quotient, different signs a negative one.' },
      { q: T(a + ' - ' + pa(b) + ' \\times ' + pa(c) + ' = \\,?'), a: a - b * c, sol: 'Multiply first: ' + T(pa(b) + '\\times' + pa(c) + ' = ' + b * c) },
      { q: T(pa(a) + '^2 - ' + pa(b) + ' = \\,?'), a: a * a - b, sol: T(pa(a) + '^2 = ' + a * a) }]);
  });
  G('prealg.abs', 'Absolute value', () => {
    const a = nz(-15, 15), b = nz(-15, 15);
    return pick([{ q: 'Evaluate ' + T('|' + a + '| - |' + b + '|'), a: Math.abs(a) - Math.abs(b) }, { q: 'Evaluate ' + T('|' + a + ' - ' + pa(b) + '|'), a: Math.abs(a - b), sol: 'Subtract first: ' + T('|' + (a - b) + '|') },
      { q: 'Evaluate ' + T('-|' + a + '|'), a: -Math.abs(a), sol: 'The absolute value is ' + Math.abs(a) + '; then the outside negative applies.' }]);
  });
  G('prealg.negexp', 'Zero and negative exponents', () => {
    const b = pick([2, 3, 4, 5, 10]), n = R(1, 3), p = R(2, 7), q = R(2, 7);
    return pick([{ q: 'Evaluate ' + T(b + '^{-' + n + '}') + '.', a: 1 / Math.pow(b, n), show: T(fr(1, Math.pow(b, n))), hint: 'Enter a fraction like 1/8.', sol: 'A negative exponent means a reciprocal: ' + T(fr(1, b + '^{' + n + '}')) },
      { q: 'Evaluate ' + T('(' + (-b * p) + ')^{0}') + '.', a: 1, sol: 'Any nonzero number to the power 0 is 1.' },
      { q: 'Evaluate ' + T('\\left(' + fr(p, q) + '\\right)^{-1}') + '.', a: q / p, show: T(ft(q, p)), hint: 'Enter a fraction like 3/2.', sol: 'The power ' + T('-1') + ' flips the fraction.' }]);
  });
  G('prealg.rootest', 'Estimating square roots', () => {
    let n; do { n = R(2, 150); } while (Number.isInteger(Math.sqrt(n))); const f = Math.floor(Math.sqrt(n));
    return { q: 'Between which two consecutive whole numbers does ' + T('\\sqrt{' + n + '}') + ' lie? Enter the smaller, then the larger.', a: [f, f + 1], sol: T(f + '^2 = ' + f * f + ' \\lt ' + n + ' \\lt ' + (f + 1) * (f + 1) + ' = ' + (f + 1) + '^2') };
  });
  G('prealg.scale', 'Scale and recipes', () => {
    const a = R(2, 6), b = R(2, 6), k = R(2, 7), s = pick([5, 10, 20, 25, 50]), d = R(2, 12);
    return pick([{ q: 'A recipe uses ' + a + ' cups of flour for ' + b + ' servings. How many cups are needed for ' + b * k + ' servings?', a: a * k, sol: 'The recipe is scaled by ' + k + '.' },
      { q: 'On a map, 1 cm stands for ' + s + ' km. Two towns are ' + d + ' cm apart on the map. How many km apart are they?', a: s * d, sol: T(d + '\\times' + s) },
      { q: 'A class has boys and girls in the ratio ' + a + ' : ' + b + '. There are ' + a * k + ' boys. How many girls are there?', a: b * k, sol: 'Each part of the ratio stands for ' + k + ' students.' }]);
  });
  G('prealg.tip', 'Tips and markups', () => {
    const B = R(2, 15) * 10, p = pick([10, 15, 20, 25]);
    return pick([{ q: 'A restaurant bill is $' + B + '. How much is a ' + p + '% tip, in dollars?', a: B * p / 100, sol: T(p / 100 + '\\times' + B) },
      { q: 'A store buys a lamp for $' + B + ' and marks it up ' + p + '%. What is the selling price in dollars?', a: B * (100 + p) / 100, sol: T((100 + p) / 100 + '\\times' + B) }]);
  });
  G('prealg.liketerms', 'Combining like terms', () => {
    let a, c; do { a = nz(-9, 9); c = nz(-9, 9); } while (a + c === 0); const b = nz(-9, 9), d = nz(-9, 9);
    return { q: 'Simplify: ' + T(poly([a, b]) + ' ' + sgc(c) + 'x ' + sg(d)), a: polyE([a + c, b + d]), show: T(poly([a + c, b + d])), must: /^[^x]*x[^x]*$/, mustMsg: 'Combine the like terms into a single x term.', sol: 'Add the \\(x\\) terms, then the constants.' };
  });
  G('prealg.distribute', 'The distributive property', () => {
    const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = nz(-6, 6), c = nz(-9, 9);
    return { q: 'Expand: ' + T(a + '(' + poly([b, c]) + ')'), a: polyE([a * b, a * c]), show: T(poly([a * b, a * c])), must: /^[^()]*$/, mustMsg: 'Multiply out the parentheses.', sol: 'Multiply each term inside by ' + a + '.' };
  });
  G('prealg.eqfrac', 'Equations with fractions', () => {
    const m = R(2, 9), k = nz(-9, 9), b = nz(-9, 9);
    return { q: 'Solve: ' + T(fr('x', m) + ' ' + sg(b) + ' = ' + (k + b)), a: m * k, sol: T(fr('x', m) + ' = ' + k) + ', then multiply by ' + m + '.' };
  });
  G('prealg.eqword', 'Equations from words', () => {
    const n = R(2, 12), p = R(4, 15), f = R(2, 9), k = R(2, 6);
    return pick([{ q: 'Tickets cost $' + p + ' each, plus a $' + f + ' fee for the whole order. An order costs $' + (p * n + f) + '. How many tickets were bought?', a: n, sol: T(p + 'x + ' + f + ' = ' + (p * n + f)) },
      { q: k + ' times a number, minus ' + f + ', equals ' + (k * n - f) + '. What is the number?', a: n, sol: T(k + 'x - ' + f + ' = ' + (k * n - f)) },
      { q: 'The sum of a number and ' + k + ' times that number is ' + (k + 1) * n + '. What is the number?', a: n, sol: T('x + ' + k + 'x = ' + (k + 1) + 'x = ' + (k + 1) * n) }]);
  });
  G('prealg.scimul', 'Multiplying in scientific notation', () => {
    const a = R(2, 9), b = R(2, 9), e = R(-5, 8), f = R(-5, 8), big = a * b >= 10;
    return { q: 'Multiply and write the result as ' + T('c \\times 10^{n}') + ' in scientific notation: ' + T('(' + a + ' \\times 10^{' + e + '})(' + b + ' \\times 10^{' + f + '})') + '. Enter ' + T('c') + ', then ' + T('n') + '.', a: [big ? a * b / 10 : a * b, e + f + (big ? 1 : 0)], show: T((big ? a * b / 10 : a * b) + ' \\times 10^{' + (e + f + (big ? 1 : 0)) + '}'), sol: 'Multiply the front numbers and add the exponents: ' + T(a * b + ' \\times 10^{' + (e + f) + '}') + (big ? ', then move the decimal point one place.' : '.') };
  });

  // =================== ALGEBRA I ===================
  G('alg1.lineardist', 'Equations with parentheses', () => {
    const x = nz(-9, 9), a = pick([-5, -4, -3, -2, 2, 3, 4, 5]), b = nz(-8, 8); let c; do { c = R(-6, 6); } while (c === a); const d = a * (x + b) - c * x;
    return { q: 'Solve: ' + T(a + '(x ' + sg(b) + ') = ' + poly([c, d])), a: x, sol: 'Distribute: ' + T(poly([a, a * b]) + ' = ' + poly([c, d])) };
  });
  G('alg1.linfrac', 'Clearing fractions', () => {
    const a = R(2, 6); let b; do { b = R(2, 6); } while (b === a); const k = nz(-3, 3);
    return { q: 'Solve: ' + T(fr('x', a) + ' + ' + fr('x', b) + ' = ' + k * (a + b)), a: a * b * k, sol: 'Multiply every term by ' + a * b + ': ' + T(b + 'x + ' + a + 'x = ' + k * (a + b) * a * b) };
  });
  G('alg1.compound', 'Compound inequalities', () => {
    const m = R(2, 5), lo = R(-8, 4), hi = lo + R(2, 8), b = nz(-9, 9);
    return { q: 'Solve: ' + T((m * lo + b) + ' \\lt ' + poly([m, b]) + ' \\lt ' + (m * hi + b)) + '. The answer has the form ' + T('a \\lt x \\lt b') + '. Enter ' + T('a') + ', then ' + T('b') + '.', a: [lo, hi], show: T(lo + ' \\lt x \\lt ' + hi), sol: 'Subtract ' + pa(b) + ' from all three parts, then divide by ' + m + '.' };
  });
  G('alg1.abseq', 'Absolute value equations', () => {
    const a = nz(-9, 9), b = R(1, 9);
    return { type: 'set', q: 'Find both solutions: ' + T('|x ' + sg(-a) + '| = ' + b), a: [a - b, a + b], sol: 'Split into ' + T('x ' + sg(-a) + ' = ' + b) + ' and ' + T('x ' + sg(-a) + ' = -' + b) + '.' };
  });
  G('alg1.lineeq', 'Line through two points', () => {
    const m = nz(-4, 4), x1 = R(-5, 5), y1 = R(-6, 6), x2 = x1 + nz(-4, 4), b = y1 - m * x1;
    return { q: 'Write the equation of the line through ' + pt(x1, y1) + ' and ' + pt(x2, y1 + m * (x2 - x1)) + ' as ' + T('y = mx + b') + '. Enter the right side.', a: polyE([m, b]), show: T('y = ' + poly([m, b])), hint: 'Enter only the right side, e.g. 2x - 3.', sol: 'Slope ' + T('m = ' + m) + ', then use one point to find ' + T('b = ' + b) + '.' };
  });
  G('alg1.perp', 'Parallel and perpendicular lines', () => {
    let p, q; do { p = nz(-5, 5); q = R(1, 4); } while (M.gcd(p, q) !== 1); const par = Math.random() < .35;
    return { q: 'A line has slope ' + T(ft(p, q)) + '. What is the slope of a line ' + (par ? 'parallel' : 'perpendicular') + ' to it?', a: par ? p / q : -q / p, show: T(par ? ft(p, q) : ft(-q, p)), sol: par ? 'Parallel lines have equal slopes.' : 'Perpendicular slopes are negative reciprocals.' };
  });
  G('alg1.syssub', 'Systems by substitution', () => {
    const x = R(-5, 5), y = R(-6, 6), m = nz(-4, 4); let a, c; do { a = nz(-4, 4); c = nz(-4, 4); } while (a + c * m === 0);
    return { q: 'Solve by substitution. Enter ' + T('x, y') + '.' + T('\\begin{cases} y = ' + poly([m, y - m * x]) + ' \\\\ ' + co(a) + 'x ' + sgc(c) + 'y = ' + (a * x + c * y) + '\\end{cases}'), a: [x, y], sol: 'Replace \\(y\\) in the second equation with ' + T(poly([m, y - m * x])) + ', then solve for \\(x\\).' };
  });
  G('alg1.sysword', 'Systems from word problems', () => {
    const A = R(8, 15), Cc = R(3, A - 2), n = R(20, 60), ad = R(5, n - 5);
    return { q: 'Adult tickets cost $' + A + ' and child tickets cost $' + Cc + '. A total of ' + n + ' tickets were sold for $' + (A * ad + Cc * (n - ad)) + '. How many adult tickets were sold?', a: ad, sol: 'Solve ' + T('a + c = ' + n) + ' and ' + T(A + 'a + ' + Cc + 'c = ' + (A * ad + Cc * (n - ad))) + '.' };
  });
  G('alg1.polyadd', 'Adding and subtracting polynomials', () => {
    const p = [nz(-6, 6), R(-8, 8), R(-9, 9)], q = [nz(-6, 6), R(-8, 8), R(-9, 9)], sub = Math.random() < .6, r = p.map((v, i) => v + (sub ? -1 : 1) * q[i]);
    return { q: 'Simplify: ' + T('(' + poly(p) + ') ' + (sub ? '-' : '+') + ' (' + poly(q) + ')'), a: polyE(r), show: T(poly(r)), must: /^[^()]*$/, mustMsg: 'Combine like terms so that no parentheses remain.', sol: sub ? 'Change the sign of every term in the second polynomial, then combine like terms.' : 'Combine like terms.' };
  });
  G('alg1.square', 'Squaring a binomial', () => {
    const a = R(1, 4), b = nz(-7, 7);
    return { q: 'Expand: ' + T('(' + poly([a, b]) + ')^2'), a: polyE([a * a, 2 * a * b, b * b]), show: T(poly([a * a, 2 * a * b, b * b])), must: /^[^()]*$/, mustMsg: 'Multiply it out.', sol: T('(A + B)^2 = A^2 + 2AB + B^2') + '. Do not forget the middle term.' };
  });
  const twoFactors = /\)\s*\*?\s*\(|\)\s*\^/;
  G('alg1.diffsq', 'Difference of squares', () => {
    let a, b; do { a = R(1, 4); b = R(1, 9); } while (M.gcd(a, b) !== 1);
    return { q: 'Factor: ' + T(poly([a * a, 0, -b * b])), a: '(' + a + '*x-' + b + ')*(' + a + '*x+' + b + ')', show: T('(' + poly([a, -b]) + ')(' + poly([a, b]) + ')'), must: twoFactors, mustMsg: 'Write it as a product of two factors.', hint: 'Enter factored form, e.g. (2x-3)(2x+3).', sol: T('A^2 - B^2 = (A - B)(A + B)') };
  });
  G('alg1.factora', 'Factoring with a leading coefficient', () => {
    let p, q; do { p = R(2, 4); q = nz(-7, 7); } while (M.gcd(p, q) !== 1); const s = nz(-6, 6);
    return { q: 'Factor: ' + T(poly([p, p * s + q, q * s])), a: '(' + p + '*x+(' + q + '))*(x+(' + s + '))', show: T('(' + poly([p, q]) + ')(' + poly([1, s]) + ')'), must: twoFactors, mustMsg: 'Write it as a product of two factors.', hint: 'Enter factored form, e.g. (2x+1)(x-5).', sol: 'Find two numbers that multiply to ' + p * q * s + ' and add to ' + (p * s + q) + ', then factor by grouping.' };
  });
  G('alg1.vertex', 'Vertex of a parabola', () => {
    const a = pick([-2, -1, 1, 2, 3]), hh = nz(-5, 5), k = R(-8, 8);
    return { q: 'Find the vertex of ' + T('y = ' + poly([a, -2 * a * hh, a * hh * hh + k])) + '. Enter ' + T('x, y') + '.', a: [hh, k], sol: T('x = -\\dfrac{b}{2a} = ' + hh) + ', then substitute to get ' + T('y = ' + k) + '.' };
  });
  G('alg1.quadform', 'The quadratic formula', () => {
    let a, b, c, D; do { a = pick([1, 1, 2, 3]); b = R(-9, 9); c = R(-9, 9); D = b * b - 4 * a * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
    return { type: 'set', tol: 0.006, q: 'Solve with the quadratic formula: ' + T(poly([a, b, c]) + ' = 0') + '. Enter both solutions, rounded to 2 decimal places.', a: [r2((-b - Math.sqrt(D)) / (2 * a)), r2((-b + Math.sqrt(D)) / (2 * a))], sol: T('x = \\dfrac{' + (-b) + ' \\pm \\sqrt{' + D + '}}{' + 2 * a + '}') };
  });

  // =================== GEOMETRY ===================
  G('geom.transversal', 'Parallel lines and transversals', () => {
    const a = R(35, 145), [name, same] = pick([['corresponding', 1], ['alternate interior', 1], ['vertical', 1], ['same-side interior', 0], ['linear pair', 0]]);
    return { q: 'Two parallel lines are cut by a transversal. One angle measures ' + a + '°. What is the measure of ' + (name === 'linear pair' ? 'the angle that forms a linear pair with it' : 'its ' + name + ' angle') + ' (in degrees)?', a: same ? a : 180 - a, sol: same ? name.charAt(0).toUpperCase() + name.slice(1) + ' angles are equal.' : 'These two angles add to 180°.' };
  });
  G('geom.anglealg', 'Angles with algebra', () => {
    const x = R(5, 20), a = R(1, 5), c = R(1, 5), b = R(1, 20), d = 180 - (a + c) * x - b;
    return { q: 'Two supplementary angles measure ' + T('(' + poly([a, b]) + ')^\\circ') + ' and ' + T('(' + poly([c, d]) + ')^\\circ') + '. Find ' + T('x') + '.', a: x, sol: 'They add to 180: ' + T(poly([a + c, b + d]) + ' = 180') };
  });
  G('geom.isos', 'Isosceles triangles', () => {
    const v = 2 * R(10, 70);
    return Math.random() < .5 ? { q: 'An isosceles triangle has a vertex angle of ' + v + '°. Find each base angle (in degrees).', a: (180 - v) / 2, sol: T('(180 - ' + v + ') \\div 2') }
      : { q: 'Each base angle of an isosceles triangle measures ' + (180 - v) / 2 + '°. Find the vertex angle (in degrees).', a: v, sol: T('180 - 2 \\times ' + (180 - v) / 2) };
  });
  G('geom.special', 'Special right triangles', () => {
    const a = R(2, 12);
    return pick([{ q: 'A 45-45-90 triangle has legs of length ' + a + '. Find the hypotenuse.' + round2, a: a * Math.SQRT2, tol: 0.006, show: T(a + '\\sqrt2 \\approx ' + r2(a * Math.SQRT2)), sol: 'Hypotenuse = leg ' + T('\\times \\sqrt2') },
      { q: 'A 30-60-90 triangle has a short leg of length ' + a + '. Find the hypotenuse.', a: 2 * a, sol: 'The hypotenuse is twice the short leg.' },
      { q: 'A 30-60-90 triangle has a short leg of length ' + a + '. Find the long leg.' + round2, a: a * Math.sqrt(3), tol: 0.006, show: T(a + '\\sqrt3 \\approx ' + r2(a * Math.sqrt(3))), sol: 'Long leg = short leg ' + T('\\times \\sqrt3') }]);
  });
  G('geom.perim', 'Perimeter', () => {
    const l = R(5, 20), w = R(2, 15), s = R(2, 12), n = R(5, 8);
    return pick([{ q: 'Find the perimeter of a rectangle ' + l + ' by ' + w + '.', a: 2 * (l + w), sol: T('P = 2(l + w)') },
      { q: 'A rectangle has perimeter ' + 2 * (l + w) + ' and length ' + l + '. Find its width.', a: w, sol: T(2 * (l + w) + ' = 2(' + l + ' + w)') },
      { q: 'A square has area ' + s * s + '. Find its perimeter.', a: 4 * s, sol: 'Each side is ' + T('\\sqrt{' + s * s + '} = ' + s) + '.' },
      { q: 'A regular polygon with ' + n + ' sides has perimeter ' + n * s + '. How long is each side?', a: s }]);
  });
  G('geom.composite', 'Composite and other areas', () => {
    const W = R(8, 15), H = R(6, 12), w = R(2, W - 3), hh = R(2, H - 3), b = R(3, 14), ht = R(2, 10);
    return pick([{ q: 'An L-shaped room is a ' + W + ' by ' + H + ' rectangle with a ' + w + ' by ' + hh + ' rectangle cut out of one corner. Find its area.', a: W * H - w * hh, sol: T(W + '\\times' + H + ' - ' + w + '\\times' + hh) },
      { q: 'Find the area of a parallelogram with base ' + b + ' and height ' + ht + '.', a: b * ht, sol: T('A = bh') },
      { q: 'A rectangle ' + W + ' by ' + H + ' has a triangle with base ' + W + ' and height ' + hh * 2 + ' attached to one side. Find the total area.', a: W * H + W * hh, sol: T(W + '\\times' + H + ' + \\tfrac12 \\times ' + W + ' \\times ' + hh * 2) }]);
  });
  G('geom.arc', 'Arc length and sector area', () => {
    const r = R(2, 12), th = pick([30, 45, 60, 90, 120, 135, 150, 240]);
    return Math.random() < .5 ? { q: 'A circle has radius ' + r + '. Find the length of an arc with a central angle of ' + th + '°.' + round2, a: th / 360 * 2 * Math.PI * r, tol: 0.006, sol: T(fr(th, 360) + ' \\times 2\\pi(' + r + ')') }
      : { q: 'A circle has radius ' + r + '. Find the area of a sector with a central angle of ' + th + '°.' + round2, a: th / 360 * Math.PI * r * r, tol: 0.006, sol: T(fr(th, 360) + ' \\times \\pi(' + r + ')^2') };
  });
  G('geom.circrev', 'Working backward from a circle', () => {
    const r = R(2, 15);
    return pick([{ q: 'A circle has area ' + T(r * r + '\\pi') + '. Find its radius.', a: r, sol: T('\\pi r^2 = ' + r * r + '\\pi \\Rightarrow r^2 = ' + r * r) },
      { q: 'A circle has circumference ' + T(2 * r + '\\pi') + '. Find its area.' + round2, a: Math.PI * r * r, tol: 0.006, sol: 'The radius is ' + r + ', so ' + T('A = ' + r * r + '\\pi') },
      { q: 'A circle has diameter ' + 2 * r + '. Find its area.' + round2, a: Math.PI * r * r, tol: 0.006, sol: 'The radius is ' + r + ', so ' + T('A = ' + r * r + '\\pi') }]);
  });
  G('geom.surface', 'Surface area', () => {
    const a = R(2, 9), b = R(2, 9), c = R(2, 9);
    return pick([{ q: 'Find the surface area of a box ' + a + ' × ' + b + ' × ' + c + '.', a: 2 * (a * b + b * c + a * c), sol: T('2(lw + lh + wh)') },
      { q: 'Find the surface area of a cube with side ' + a + '.', a: 6 * a * a, sol: T('6s^2') },
      { q: 'Find the total surface area of a cylinder with radius ' + a + ' and height ' + b + '.' + round2, a: 2 * Math.PI * a * (a + b), tol: 0.006, sol: T('2\\pi r^2 + 2\\pi r h') },
      { q: 'Find the surface area of a sphere with radius ' + a + '.' + round2, a: 4 * Math.PI * a * a, tol: 0.006, sol: T('4\\pi r^2') }]);
  });
  G('geom.prism', 'Prisms and pyramids', () => {
    const b = R(2, 10), hh = 2 * R(1, 6), L = R(3, 12), s = 3 * R(1, 4), ht = R(2, 10);
    return pick([{ q: 'A triangular prism has a triangular base with base ' + b + ' and height ' + hh + ', and a length of ' + L + '. Find its volume.', a: b * hh / 2 * L, sol: 'Base area times length: ' + T('\\tfrac12(' + b + ')(' + hh + ') \\times ' + L) },
      { q: 'A square pyramid has a base side of ' + s + ' and a height of ' + ht + '. Find its volume.', a: s * s * ht / 3, sol: T('V = \\tfrac13 s^2 h') }]);
  });
  G('geom.endpoint', 'Finding an endpoint', () => {
    const mx = R(-6, 6), my = R(-6, 6), x1 = R(-9, 9), y1 = R(-9, 9);
    return { q: 'The midpoint of a segment is ' + pt(mx, my) + ' and one endpoint is ' + pt(x1, y1) + '. Find the other endpoint. Enter ' + T('x, y') + '.', a: [2 * mx - x1, 2 * my - y1], sol: 'The midpoint is the average, so ' + T('x = 2(' + mx + ') - ' + pa(x1)) + ' and ' + T('y = 2(' + my + ') - ' + pa(y1)) + '.' };
  });
  G('geom.triarea', 'Area on the coordinate plane', () => {
    const x1 = R(-6, 4), y1 = R(-6, 4), b = R(2, 9), hh = R(2, 9), x3 = R(-6, 6);
    return { q: 'Find the area of the triangle with vertices ' + pt(x1, y1) + ', ' + pt(x1 + b, y1) + ' and ' + pt(x3, y1 + hh) + '.', a: b * hh / 2, sol: 'The base is horizontal with length ' + b + ', and the height is ' + hh + '.' };
  });

  // =================== ALGEBRA II ===================
  G('alg2.transform', 'Transformations', () => {
    const hh = nz(-6, 6), k = nz(-6, 6), d = (x, y) => (x ? 'right ' : 'left ') + Math.abs(hh) + ', ' + (y ? 'up ' : 'down ') + Math.abs(k);
    return { type: 'mc', q: 'The graph of ' + T('g(x) = f(x ' + sg(-hh) + ') ' + sg(k)) + ' is the graph of ' + T('f') + ' shifted how?', a: d(hh > 0, k > 0), choices: [d(1, 1), d(1, 0), d(0, 1), d(0, 0)], sol: T('f(x - h)') + ' moves the graph right by \\(h\\); adding \\(k\\) outside moves it up by \\(k\\).' };
  });
  G('alg2.domain', 'Domain', () => {
    const a = R(1, 4), c = nz(-6, 6);
    return Math.random() < .5 ? { q: 'The domain of ' + T('f(x) = \\sqrt{' + poly([a, -a * c]) + '}') + ' is ' + T('x \\ge c') + '. Find ' + T('c') + '.', a: c, sol: 'The inside must be at least 0: ' + T(poly([a, -a * c]) + ' \\ge 0') }
      : { q: 'Which value of ' + T('x') + ' is not in the domain of ' + T('f(x) = ' + fr(a, poly([1, -c]))) + '?', a: c, sol: 'The denominator cannot be 0.' };
  });
  G('alg2.cdiv', 'Dividing complex numbers', () => {
    const p = nz(-4, 4), q = nz(-4, 4), c = nz(-4, 4), d = nz(-4, 4);
    return { type: 'complex', q: 'Divide: ' + T(fr(cx(p * c - q * d, p * d + q * c), cx(c, d))), a: { re: p, im: q }, show: T(cx(p, q)), sol: 'Multiply the top and bottom by the conjugate ' + T(cx(c, -d)) + '.' };
  });
  G('alg2.ipow', 'Powers of i', () => {
    const n = R(5, 60), v = ['1', 'i', '-1', '-i'];
    return { type: 'mc', q: 'Simplify ' + T('i^{' + n + '}') + '.', a: T(v[n % 4]), choices: v.map(T), sol: 'Divide the exponent by 4. The remainder is ' + n % 4 + ', so ' + T('i^{' + n + '} = i^{' + n % 4 + '}') + '.' };
  });
  G('alg2.cmod', 'Modulus of a complex number', () => {
    const [a, b, c] = pick(triples), s = pick([1, -1]), t = pick([1, -1]);
    return { q: 'Find ' + T('|' + cx(s * a, t * b) + '|') + '.', a: c, sol: T('\\sqrt{' + a + '^2 + ' + b + '^2}') };
  });
  G('alg2.zeros', 'Zeros of a polynomial', () => {
    const [r, s, t] = shuffle([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3);
    return { type: 'set', q: 'Find all three zeros of ' + T('f(x) = ' + poly([1, -(r + s + t), r * s + r * t + s * t, -r * s * t])) + '.', a: [r, s, t], sol: 'Test the factors of the constant term, then factor: ' + T('f(x) = ' + [r, s, t].sort((u, v) => u - v).map(fac).join('')) };
  });
  G('alg2.endbeh', 'End behavior', () => {
    const n = R(2, 5), a = nz(-4, 4), cs = [a].concat(Array.from({ length: n }, () => R(-5, 5))), ch = ['Up on both ends', 'Down on both ends', 'Down on the left, up on the right', 'Up on the left, down on the right'];
    return { type: 'mc', q: 'Describe the end behavior of ' + T('f(x) = ' + poly(cs)) + '.', a: n % 2 === 0 ? (a > 0 ? ch[0] : ch[1]) : (a > 0 ? ch[2] : ch[3]), choices: ch, sol: 'Only the leading term ' + T(poly([a].concat(Array(n).fill(0)))) + ' matters: degree ' + (n % 2 ? 'odd' : 'even') + ', leading coefficient ' + (a > 0 ? 'positive' : 'negative') + '.' };
  });
  G('alg2.radeq', 'Radical equations', () => {
    const b = R(2, 9), a = nz(-9, 9), two = (b * b - a) % 2 === 0 && Math.random() < .5;
    return { q: 'Solve: ' + T('\\sqrt{' + poly([two ? 2 : 1, a]) + '} = ' + b), a: (b * b - a) / (two ? 2 : 1), sol: 'Square both sides: ' + T(poly([two ? 2 : 1, a]) + ' = ' + b * b) + '. Check the answer in the original equation.' };
  });
  G('alg2.rateq', 'Rational equations', () => {
    const b = nz(-8, 8), c = nz(-4, 4); let x; do { x = R(-8, 8); } while (x + b === 0);
    return { q: 'Solve: ' + T(fr(c * (x + b), 'x ' + sg(b)) + ' = ' + c), a: x, sol: 'Multiply both sides by ' + T('x ' + sg(b)) + ': ' + T(c * (x + b) + ' = ' + c + '(x ' + sg(b) + ')') };
  });
  G('alg2.logprop', 'Properties of logarithms', () => {
    const b = pick([2, 3, 5, 10]), m = R(2, 9), n = R(2, 9), k = R(2, 3);
    return pick([{ q: T('\\log_{' + b + '} ' + m + ' + \\log_{' + b + '} ' + n + ' = \\log_{' + b + '} N') + '. Find ' + T('N') + '.', a: m * n, sol: 'A sum of logs is the log of a product.' },
      { q: T('\\log_{' + b + '} ' + m * n + ' - \\log_{' + b + '} ' + n + ' = \\log_{' + b + '} N') + '. Find ' + T('N') + '.', a: m, sol: 'A difference of logs is the log of a quotient.' },
      { q: T(k + '\\log_{' + b + '} ' + m + ' = \\log_{' + b + '} N') + '. Find ' + T('N') + '.', a: Math.pow(m, k), sol: 'A multiplier in front becomes an exponent.' }]);
  });
  G('alg2.compound', 'Compound interest', () => {
    const P = R(1, 20) * 500, r = pick([2, 3, 4, 5, 6]), t = R(2, 10), [w, m] = pick([['annually', 1], ['quarterly', 4], ['monthly', 12]]), A = P * Math.pow(1 + r / 100 / m, m * t);
    return { q: '$' + P.toLocaleString('en-US') + ' is invested at ' + r + '% annual interest, compounded ' + w + ', for ' + t + ' years. Find the final amount in dollars.' + round2, a: A, tol: 0.006, show: '$' + A.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), hint: 'Enter the number without the dollar sign or commas.', sol: T('A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt} = ' + P + '\\left(1 + \\dfrac{' + r / 100 + '}{' + m + '}\\right)^{' + m * t + '}') };
  });
  G('alg2.lnsolve', 'Solving with natural logs', () => {
    const k = R(2, 5), c = R(2, 40);
    return { q: 'Solve: ' + T('e^{' + k + 'x} = ' + c) + '.' + round2, a: Math.log(c) / k, tol: 0.006, show: T('\\dfrac{\\ln ' + c + '}{' + k + '} \\approx ' + r2(Math.log(c) / k)), sol: 'Take the natural log of both sides: ' + T(k + 'x = \\ln ' + c) };
  });
  G('alg2.arithsum', 'Arithmetic series', () => {
    const a = R(-10, 10), d = nz(-5, 5), n = R(8, 25);
    return { q: 'Find the sum of the first ' + n + ' terms of the arithmetic sequence ' + [0, 1, 2].map(i => a + i * d).join(', ') + ', …', a: n * (2 * a + (n - 1) * d) / 2, sol: T('S_n = \\dfrac{n}{2}(a_1 + a_n)') + ' with ' + T('a_{' + n + '} = ' + (a + (n - 1) * d)) };
  });
  G('alg2.geoterm', 'Geometric sequences', () => {
    const a = nz(-4, 5), r = pick([2, 3, -2, -3]), n = R(5, 8);
    return { q: 'A geometric sequence starts ' + [0, 1, 2].map(i => a * Math.pow(r, i)).join(', ') + ', … Find term number ' + n + '.', a: a * Math.pow(r, n - 1), sol: T('a_n = a_1 r^{n-1} = ' + pa(a) + '(' + r + ')^{' + (n - 1) + '}') };
  });
  G('alg2.infgeo', 'Infinite geometric series', () => {
    const a = R(1, 12), [n, d] = pick([[1, 2], [1, 3], [2, 3], [-1, 2], [1, 4], [3, 4], [-1, 3]]);
    return { q: 'Find the sum of the infinite geometric series ' + T(a + ' ' + (n < 0 ? '-' : '+') + ' ' + ft(a * Math.abs(n), d) + ' + ' + ft(a * n * n, d * d) + ' ' + (n < 0 ? '-' : '+') + ' \\cdots'), a: a * d / (d - n), show: T(ft(a * d, d - n)), sol: T('S = \\dfrac{a}{1 - r}') + ' with ' + T('r = ' + ft(n, d)) };
  });

  // =================== TRIGONOMETRY ===================
  G('trig.arclen', 'Arc length and sector area in radians', () => {
    const r = R(2, 15), th = pick([0.5, 1.5, 2, 2.5, 3]);
    return Math.random() < .5 ? { q: 'A circle has radius ' + r + '. Find the length of the arc cut off by a central angle of ' + th + ' radians.', a: r * th, sol: T('s = r\\theta') }
      : { q: 'A circle has radius ' + r + '. Find the area of a sector with a central angle of ' + th + ' radians.', a: r * r * th / 2, sol: T('A = \\tfrac12 r^2\\theta') };
  });
  G('trig.coterminal', 'Coterminal angles', () => {
    let th; do { th = Math.random() < .5 ? R(370, 1200) : R(-700, -10); } while (th % 360 === 0);
    return { q: 'Find the angle between 0° and 360° that is coterminal with ' + th + '°.', a: ((th % 360) + 360) % 360, sol: 'Add or subtract 360° until the angle lands between 0° and 360°.' };
  });
  G('trig.ratio', 'Trig ratios from a triangle', () => {
    const [a, b, c] = pick(triples), f = pick(['sin', 'cos', 'tan']), [n, d] = f === 'sin' ? [a, c] : f === 'cos' ? [b, c] : [a, b];
    return { q: 'In a right triangle, the side opposite angle ' + T('\\theta') + ' is ' + a + ', the adjacent side is ' + b + ', and the hypotenuse is ' + c + '. Find ' + T('\\' + f + '\\theta') + '.', a: n / d, show: T(ft(n, d)), hint: 'Enter a fraction like 3/5.', sol: 'SOH-CAH-TOA: ' + (f === 'sin' ? 'opposite over hypotenuse' : f === 'cos' ? 'adjacent over hypotenuse' : 'opposite over adjacent') + '.' };
  });
  G('trig.elev', 'Angles of elevation', () => {
    const d = R(10, 80), al = R(20, 70);
    return { q: 'From a point ' + d + ' m from the base of a tower, the angle of elevation to the top is ' + al + '°. How tall is the tower, in meters?' + round2, a: d * Math.tan(al * Math.PI / 180), tol: 0.006, sol: T('h = ' + d + '\\tan ' + al + '^\\circ') };
  });
  G('trig.refangle', 'Reference angles', () => {
    let th; do { th = R(95, 355); } while (th % 90 === 0);
    return { q: 'Find the reference angle for ' + th + '°.', a: th < 180 ? 180 - th : th < 270 ? th - 180 : 360 - th, sol: 'It is the acute angle between the terminal side and the x-axis. ' + th + '° is in quadrant ' + (th < 180 ? 'II' : th < 270 ? 'III' : 'IV') + '.' };
  });
  G('trig.quadrant', 'Signs by quadrant', () => {
    const s = pick([1, -1]), c = pick([1, -1]), useTan = Math.random() < .4, w = v => (v > 0 ? '\\gt 0' : '\\lt 0'), ch = ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'];
    return { type: 'mc', q: 'If ' + T('\\sin\\theta ' + w(s)) + ' and ' + (useTan ? T('\\tan\\theta ' + w(s * c)) : T('\\cos\\theta ' + w(c))) + ', which quadrant is ' + T('\\theta') + ' in?', a: s > 0 ? (c > 0 ? ch[0] : ch[1]) : (c > 0 ? ch[3] : ch[2]), choices: ch, sol: 'Sine is positive in I and II, cosine in I and IV, tangent in I and III.' };
  });
  G('trig.amp', 'Amplitude, midline and range', () => {
    const A = nz(-5, 5), B = R(1, 6), D = nz(-6, 6), f = pick(['sin', 'cos']), eq = T('y = ' + co(A) + '\\' + f + '(' + co(B) + 'x) ' + sg(D));
    return pick([{ q: 'Find the amplitude of ' + eq + '.', a: Math.abs(A), sol: 'The amplitude is ' + T('|A|') + '.' },
      { q: 'Find the maximum value of ' + eq + '.', a: Math.abs(A) + D, sol: 'Midline plus amplitude: ' + T(D + ' + ' + Math.abs(A)) },
      { q: 'Find the minimum value of ' + eq + '.', a: D - Math.abs(A), sol: 'Midline minus amplitude: ' + T(D + ' - ' + Math.abs(A)) },
      { q: 'The midline of ' + eq + ' is ' + T('y = \\,?'), a: D, sol: 'The vertical shift sets the midline.' }]);
  });
  G('trig.double', 'Double-angle identities', () => {
    const [a, b, c] = pick(triples), s = Math.random() < .5;
    return { q: 'Angle ' + T('\\theta') + ' is in quadrant I with ' + T('\\sin\\theta = ' + fr(a, c)) + '. Find ' + T(s ? '\\sin 2\\theta' : '\\cos 2\\theta') + '.', a: s ? 2 * a * b / (c * c) : (b * b - a * a) / (c * c), show: T(s ? ft(2 * a * b, c * c) : ft(b * b - a * a, c * c)), hint: 'Enter a fraction like 24/25.', sol: 'First ' + T('\\cos\\theta = ' + fr(b, c)) + '. Then ' + T(s ? '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta' : '\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta') + '.' };
  });
  G('trig.solve', 'Solving trig equations', () => {
    const [eq, ans] = pick([['2\\sin x = 1', [30, 150]], ['2\\sin x = -1', [210, 330]], ['2\\cos x = 1', [60, 300]], ['2\\cos x = -1', [120, 240]], ['\\tan x = 1', [45, 225]], ['\\tan x = -1', [135, 315]],
      ['2\\sin x = \\sqrt3', [60, 120]], ['2\\cos x = \\sqrt2', [45, 315]], ['2\\cos x = -\\sqrt3', [150, 210]], ['\\tan x = \\sqrt3', [60, 240]]]);
    return { type: 'set', q: 'Solve ' + T(eq) + ' for ' + T('0^\\circ \\le x \\lt 360^\\circ') + '. Enter both solutions in degrees.', a: ans, show: ans.join('°, ') + '°', sol: 'Find the reference angle, then pick the quadrants with the right sign.' };
  });
  G('trig.area', 'Area of a triangle from two sides and an angle', () => {
    const a = R(4, 20), b = R(4, 20), Cg = R(20, 150);
    return { q: 'Two sides of a triangle are ' + a + ' and ' + b + ', and the angle between them is ' + Cg + '°. Find the area.' + round2, a: a * b * Math.sin(Cg * Math.PI / 180) / 2, tol: 0.006, sol: T('\\text{Area} = \\tfrac12 ab\\sin C') };
  });
  G('trig.lawcosang', 'Finding an angle from three sides', () => {
    const a = R(4, 15), b = R(4, 15), c = R(Math.abs(a - b) + 2, a + b - 2);
    return { q: 'A triangle has sides ' + T('a = ' + a + ',\\; b = ' + b + ',\\; c = ' + c) + '. Find angle ' + T('C') + ' in degrees.' + round2, a: Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI, tol: 0.006, sol: T('\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab} = ' + fr(a * a + b * b - c * c, 2 * a * b)) };
  });

  // =================== PRECALCULUS ===================
  G('precalc.ellipse', 'Ellipses', () => {
    const [a, b, c] = pick([[5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6], [10, 6, 8], [17, 15, 8]]), flip = Math.random() < .5;
    const eq = T(fr('x^2', (flip ? b : a) * (flip ? b : a)) + ' + ' + fr('y^2', (flip ? a : b) * (flip ? a : b)) + ' = 1');
    return pick([{ q: 'For the ellipse ' + eq + ', how far is each focus from the center?', a: c, sol: T('c^2 = a^2 - b^2 = ' + a * a + ' - ' + b * b + ' = ' + c * c) },
      { q: 'For the ellipse ' + eq + ', find the length of the major axis.', a: 2 * a, sol: 'The larger denominator is ' + T('a^2 = ' + a * a) + ', and the major axis is ' + T('2a') + '.' }]);
  });
  G('precalc.parabola', 'Focus and directrix', () => {
    const p = nz(-6, 6), dir = Math.random() < .5;
    return { q: 'The parabola ' + T('x^2 = ' + 4 * p + 'y') + ' has ' + (dir ? 'directrix ' + T('y = \\,?') : 'its focus at ' + T('(0, p)') + '. Find ' + T('p') + '.'), a: dir ? -p : p, sol: 'Match ' + T('x^2 = 4py') + ': ' + T('4p = ' + 4 * p) + ', so ' + T('p = ' + p) + '. The focus is ' + T('(0, p)') + ' and the directrix is ' + T('y = -p') + '.' };
  });
  G('precalc.vecadd', 'Vector arithmetic', () => {
    const u = [R(-6, 6), R(-6, 6)], v = [R(-6, 6), R(-6, 6)], a = R(2, 4), b = pick([-3, -2, -1, 2, 3]);
    return { q: 'Let ' + T('\\mathbf u = ' + vec(...u)) + ' and ' + T('\\mathbf v = ' + vec(...v)) + '. Find ' + T(a + '\\mathbf u ' + sgc(b) + '\\mathbf v') + '. Enter the two components.', a: [a * u[0] + b * v[0], a * u[1] + b * v[1]], show: T(vec(a * u[0] + b * v[0], a * u[1] + b * v[1])), sol: 'Work one component at a time.' };
  });
  G('precalc.angle', 'Angle between vectors', () => {
    const u = [nz(-6, 6), R(-6, 6)], v = [R(-6, 6), nz(-6, 6)], cs = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v));
    return { q: 'Find the angle between ' + T(vec(...u)) + ' and ' + T(vec(...v)) + ' in degrees.' + round2, a: Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI, tol: 0.006, sol: T('\\cos\\theta = \\dfrac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf u||\\mathbf v|}') + ' with ' + T('\\mathbf u\\cdot\\mathbf v = ' + (u[0] * v[0] + u[1] * v[1])) };
  });
  G('precalc.topolar', 'Rectangular to polar', () => {
    const [a, b, c] = pick(triples), s = pick([1, -1]), t = pick([1, -1]), k = R(1, 9);
    const [x, y, th] = pick([[k, k, 45], [-k, k, 135], [0, k, 90], [-k, -k, 225], [k, -k, 315], [-k, 0, 180], [0, -k, 270]]);
    return Math.random() < .5 ? { q: 'Convert ' + pt(s * a, t * b) + ' to polar coordinates. What is ' + T('r') + '?', a: c, sol: T('r = \\sqrt{x^2 + y^2}') }
      : { q: 'The point ' + pt(x, y) + ' has polar angle ' + T('\\theta') + ' with ' + T('0^\\circ \\le \\theta \\lt 360^\\circ') + '. Find ' + T('\\theta') + ' in degrees.', a: th, sol: 'Sketch the point and read the angle from the positive x-axis.' };
  });
  G('precalc.param', 'Parametric equations', () => {
    const a = nz(-4, 4), b = R(-6, 6), c = nz(-4, 4), d = R(-6, 6), t = nz(-3, 4);
    return Math.random() < .5 ? { q: 'A curve is given by ' + T('x = ' + poly([a, b], 't') + ',\\; y = ' + poly([c, 0, d], 't')) + '. Find the point at ' + T('t = ' + t) + '. Enter ' + T('x, y') + '.', a: [a * t + b, c * t * t + d] }
      : { q: 'The line ' + T('x = ' + poly([a, b], 't') + ',\\; y = ' + poly([c, d], 't')) + ' has what slope?', a: c / a, show: T(ft(c, a)), sol: 'Slope is ' + T('\\dfrac{\\Delta y}{\\Delta x} = ' + fr(c, a)) };
  });
  G('precalc.matadd', 'Matrix addition and scalar multiples', () => {
    const A = [R(-5, 5), R(-5, 5), R(-5, 5), R(-5, 5)], B = [R(-5, 5), R(-5, 5), R(-5, 5), R(-5, 5)], k = R(2, 4), s = pick([1, -1]), r = A.map((v, i) => k * v + s * B[i]);
    return { q: 'Let ' + T('A = ' + mat([[A[0], A[1]], [A[2], A[3]]])) + ' and ' + T('B = ' + mat([[B[0], B[1]], [B[2], B[3]]])) + '. Find ' + T(k + 'A ' + (s > 0 ? '+' : '-') + ' B') + '. Enter the four entries row by row.', a: r, show: T(mat([[r[0], r[1]], [r[2], r[3]]])), sol: 'Multiply every entry of \\(A\\) by ' + k + ', then combine matching entries.' };
  });
  G('precalc.liminf', 'Limits at infinity', () => {
    const a = nz(-6, 6), c = nz(-6, 6), b = R(-9, 9), d = R(-9, 9), same = Math.random() < .65;
    return { q: 'Find ' + T('\\displaystyle\\lim_{x\\to\\infty} ' + fr(poly(same ? [a, b, d] : [a, b]), poly([c, d, b]))), a: same ? a / c : 0, show: T(same ? ft(a, c) : '0'), sol: same ? 'Same degree on top and bottom: the ratio of the leading coefficients.' : 'The bottom has the higher degree, so the fraction shrinks to 0.' };
  });
  G('precalc.avgrate', 'Average rate of change', () => {
    const cs = [nz(-3, 3), R(-5, 5), R(-6, 6)], p = R(-4, 3), q = p + R(1, 4);
    return { q: 'Find the average rate of change of ' + T('f(x) = ' + poly(cs)) + ' from ' + T('x = ' + p) + ' to ' + T('x = ' + q) + '.', a: (polyV(cs, q) - polyV(cs, p)) / (q - p), sol: T('\\dfrac{f(' + q + ') - f(' + p + ')}{' + q + ' - ' + pa(p) + '} = ' + fr(polyV(cs, q) + ' - ' + pa(polyV(cs, p)), q - p)) };
  });

  // =================== CALCULUS I ===================
  G('calc1.liminf', 'Limits at infinity', () => {
    const a = nz(-6, 6), c = R(1, 5), b = R(-9, 9), d = R(1, 9), neg = Math.random() < .5;
    return pick([{ q: 'Find ' + T('\\displaystyle\\lim_{x\\to' + (neg ? '-' : '') + '\\infty} ' + fr(poly([a, b]), '\\sqrt{' + poly([c * c, 0, d]) + '}')), a: (neg ? -1 : 1) * a / c, show: T(ft((neg ? -1 : 1) * a, c)), sol: 'For large ' + T('|x|') + ', ' + T('\\sqrt{' + co(c * c) + 'x^2} = ' + co(c) + '|x|') + (neg ? ', and ' + T('|x| = -x') + ' when \\(x\\) is negative.' : '.') },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to\\infty} ' + fr(poly([a, 0, b, d]), poly([c, d, 0, b]))), a: a / c, show: T(ft(a, c)), sol: 'Divide top and bottom by ' + T('x^3') + '.' },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to\\infty} ' + fr(poly([a, b]), poly([c, 0, d]))), a: 0, sol: 'The denominator has the higher degree.' }]);
  });
  G('calc1.onesided', 'One-sided limits', () => {
    const c = R(-3, 3), m1 = nz(-3, 3), b1 = R(-5, 5), m2 = nz(-3, 3), b2 = R(-5, 5), left = Math.random() < .5;
    return { q: 'Let ' + T('f(x) = \\begin{cases} ' + poly([m1, b1]) + ', & x \\lt ' + c + ' \\\\ ' + poly([m2, 0, b2]) + ', & x \\ge ' + c + ' \\end{cases}') + ' Find ' + T('\\displaystyle\\lim_{x\\to ' + c + '^{' + (left ? '-' : '+') + '}} f(x)') + '.', a: left ? m1 * c + b1 : m2 * c * c + b2, sol: 'Approaching from the ' + (left ? 'left uses the top' : 'right uses the bottom') + ' formula.' };
  });
  G('calc1.cont', 'Making a function continuous', () => {
    const c = nz(-3, 3), a = nz(-4, 4), d = R(-6, 6);
    return { q: 'Find ' + T('k') + ' so that ' + T('f(x) = \\begin{cases} ' + co(a) + 'x + k, & x \\lt ' + c + ' \\\\ ' + poly([1, 0, d]) + ', & x \\ge ' + c + ' \\end{cases}') + ' is continuous.', a: c * c + d - a * c, sol: 'The two pieces must agree at ' + T('x = ' + c) + ': ' + T(a * c + ' + k = ' + (c * c + d)) };
  });
  G('calc1.avgvel', 'Average velocity', () => {
    const a = R(1, 5), b = R(0, 9), t1 = R(0, 3), t2 = t1 + R(1, 4);
    return { q: 'A particle is at ' + T('s(t) = ' + poly([a, b, 0], 't')) + ' meters at time ' + T('t') + ' seconds. Find its average velocity from ' + T('t = ' + t1) + ' to ' + T('t = ' + t2) + '.', a: a * (t1 + t2) + b, sol: T('\\dfrac{s(' + t2 + ') - s(' + t1 + ')}{' + t2 + ' - ' + t1 + '}') };
  });
  G('calc1.slopeat', 'Derivative at a point', () => {
    const cs = [nz(-3, 3), R(-4, 4), R(-6, 6), R(-9, 9)], x = R(-3, 3);
    return { q: 'If ' + T('f(x) = ' + poly(cs)) + ', find ' + T("f'(" + x + ')') + '.', a: 3 * cs[0] * x * x + 2 * cs[1] * x + cs[2], sol: T("f'(x) = " + poly([3 * cs[0], 2 * cs[1], cs[2]])) };
  });
  G('calc1.trigexp', 'Derivatives of trig, exponential and log functions', () => {
    const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), n = R(3, 5), lnT = (a < 0 ? '-' : '') + '\\dfrac{' + Math.abs(a) + '}{x} ';
    return pick([{ q: 'Differentiate: ' + T('f(x) = ' + co(a) + '\\sin x ' + sgc(b) + '\\cos x ' + sgc(c) + 'e^{x}'), a: a + '*cos(x)-(' + b + ')*sin(x)+(' + c + ')*exp(x)', show: T(co(a) + '\\cos x ' + sgc(-b) + '\\sin x ' + sgc(c) + 'e^{x}'), sol: T("(\\sin x)' = \\cos x,\\; (\\cos x)' = -\\sin x,\\; (e^x)' = e^x") },
      { q: 'Differentiate: ' + T('f(x) = ' + co(a) + '\\ln x ' + sgc(b) + 'x^{' + n + '}'), a: a + '/x+(' + b * n + ')*x^' + (n - 1), show: T(lnT + sg(b * n) + 'x^{' + (n - 1) + '}'), sol: T("(\\ln x)' = \\dfrac1x") + ' and the power rule.' }]);
  });
  G('calc1.second', 'Second derivatives', () => {
    const cs = [nz(-3, 3), R(-4, 4), R(-6, 6), R(-9, 9), R(-9, 9)];
    return { q: 'Find ' + T("f''(x)") + ' for ' + T('f(x) = ' + poly(cs)) + '.', a: polyE([12 * cs[0], 6 * cs[1], 2 * cs[2]]), show: T(poly([12 * cs[0], 6 * cs[1], 2 * cs[2]])), sol: T("f'(x) = " + poly([4 * cs[0], 3 * cs[1], 2 * cs[2], cs[3]])) + ', then differentiate again.' };
  });
  G('calc1.implicit', 'Implicit differentiation', () => {
    const [a, b, c] = pick(triples), s = pick([1, -1]), t = pick([1, -1]), x = nz(-6, 6), y = nz(-6, 6);
    return Math.random() < .6 ? { q: 'Find ' + T('\\dfrac{dy}{dx}') + ' at the point ' + pt(s * a, t * b) + ' on the circle ' + T('x^2 + y^2 = ' + c * c) + '.', a: -(s * a) / (t * b), show: T(ft(-s * a, t * b)), sol: T("2x + 2y\\,y' = 0 \\Rightarrow y' = -\\dfrac{x}{y}") }
      : { q: 'Find ' + T('\\dfrac{dy}{dx}') + ' at the point ' + pt(x, y) + ' on the curve ' + T('xy = ' + x * y) + '.', a: -y / x, show: T(ft(-y, x)), sol: T("y + x\\,y' = 0 \\Rightarrow y' = -\\dfrac{y}{x}") };
  });
  G('calc1.related', 'Related rates', () => {
    const r = R(2, 10), k = R(1, 5), m = R(1, 4), v = 4 * R(1, 3);
    return pick([{ q: 'The radius of a circle grows at ' + k + ' cm/s. How fast is the area growing, in cm²/s, when the radius is ' + r + ' cm?' + round2, a: 2 * Math.PI * r * k, tol: 0.006, show: T(2 * r * k + '\\pi \\approx ' + r2(2 * Math.PI * r * k)), sol: T('\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt}') },
      { q: 'The radius of a sphere grows at ' + k + ' cm/s. How fast is the volume growing, in cm³/s, when the radius is ' + r + ' cm?' + round2, a: 4 * Math.PI * r * r * k, tol: 0.006, show: T(4 * r * r * k + '\\pi \\approx ' + r2(4 * Math.PI * r * r * k)), sol: T('\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt}') },
      { q: 'A ' + 5 * m + ' m ladder leans against a wall. Its foot slides away from the wall at ' + v + ' m/s. How fast is the top sliding down, in m/s, when the foot is ' + 3 * m + ' m from the wall?', a: 3 * v / 4, sol: 'From ' + T('x^2 + y^2 = ' + 25 * m * m) + ': ' + T("x x' + y y' = 0") + ' with ' + T('x = ' + 3 * m + ',\\; y = ' + 4 * m) + '.' }]);
  });
  G('calc1.chain2', 'Chain rule at a point', () => {
    const a = R(1, 3), n = R(3, 4), u = nz(-3, 3), x = R(-2, 2), b = u - a * x;
    return { q: 'If ' + T('f(x) = (' + poly([a, b]) + ')^{' + n + '}') + ', find ' + T("f'(" + x + ')') + '.', a: n * a * Math.pow(u, n - 1), sol: T("f'(x) = " + n * a + '(' + poly([a, b]) + ')^{' + (n - 1) + '}') };
  });
  G('calc1.lhopital', "L'Hôpital's rule", () => {
    const a = nz(-6, 6), b = nz(-6, 6);
    return pick([{ q: 'Find ' + T('\\displaystyle\\lim_{x\\to 0} \\dfrac{\\sin(' + co(a) + 'x)}{' + co(b) + 'x}'), a: a / b, show: T(ft(a, b)), sol: 'It has the form ' + T('\\tfrac00') + '. Differentiate top and bottom: ' + T('\\dfrac{' + co(a) + '\\cos(' + co(a) + 'x)}{' + b + '}') },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to 0} \\dfrac{e^{' + co(a) + 'x} - 1}{' + co(b) + 'x}'), a: a / b, show: T(ft(a, b)), sol: 'It has the form ' + T('\\tfrac00') + '. Differentiate top and bottom: ' + T('\\dfrac{' + co(a) + 'e^{' + co(a) + 'x}}{' + b + '}') },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to 0} \\dfrac{1 - \\cos(' + co(a) + 'x)}{x^2}'), a: a * a / 2, show: T(ft(a * a, 2)), sol: "Apply L'Hôpital's rule twice." }]);
  });
  G('calc1.absext', 'Absolute extrema on an interval', () => {
    const a = R(1, 2), c = R(-5, 5), p = R(-4, -1), q = R(1, 4), f = x => x * x * x - 3 * a * a * x + c, max = Math.random() < .5;
    const xs = [p, q, -a, a].filter(x => x >= p && x <= q), vals = xs.map(f);
    return { q: 'Find the absolute ' + (max ? 'maximum' : 'minimum') + ' value of ' + T('f(x) = ' + poly([1, 0, -3 * a * a, c])) + ' on ' + T('[' + p + ', ' + q + ']') + '.', a: max ? Math.max(...vals) : Math.min(...vals), sol: 'Critical points: ' + T("f'(x) = 3x^2 - " + 3 * a * a + ' = 0') + ' at ' + T('x = \\pm ' + a) + '. Compare \\(f\\) there (if inside the interval) and at the endpoints.' };
  });
  G('calc1.linapprox', 'Linear approximation', () => {
    const n = R(2, 9), d = pick([-1, 1, 2]);
    return { q: 'Use the linearization of ' + T('\\sqrt{x}') + ' at ' + T('x = ' + n * n) + ' to estimate ' + T('\\sqrt{' + (n * n + d) + '}') + '. Round to 3 decimal places.', a: n + d / (2 * n), tol: 0.0006, show: T(n + ' ' + (d < 0 ? '-' : '+') + ' ' + fr(Math.abs(d), 2 * n) + ' \\approx ' + (n + d / (2 * n)).toFixed(3)), sol: T('L(x) = ' + n + ' + \\dfrac{1}{' + 2 * n + '}(x - ' + n * n + ')') };
  });
  G('calc1.riemann', 'Riemann sums', () => {
    const a = R(1, 3), b = R(0, 5), s = R(0, 2), left = Math.random() < .5, xs = [0, 1, 2, 3].map(i => s + i + (left ? 0 : 1));
    return { q: 'Estimate ' + T('\\displaystyle\\int_{' + s + '}^{' + (s + 4) + '} (' + poly([a, 0, b]) + ')\\,dx') + ' with 4 ' + (left ? 'left' : 'right') + '-endpoint rectangles.', a: xs.reduce((t, x) => t + a * x * x + b, 0), sol: T('\\Delta x = 1') + '. Add ' + T('f(x)') + ' at ' + T('x = ' + xs.join(', ')) + '.' };
  });
  G('calc1.antitrig', 'Antiderivatives of trig, exponential and root functions', () => {
    const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), k = 3 * R(1, 3);
    return pick([{ type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int (' + co(a) + '\\cos x ' + sgc(b) + '\\sin x ' + sgc(c) + 'e^{x})\\,dx'), a: a + '*sin(x)-(' + b + ')*cos(x)+(' + c + ')*exp(x)', show: T(co(a) + '\\sin x ' + sgc(-b) + '\\cos x ' + sgc(c) + 'e^{x} + C') },
      { type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int \\left(\\dfrac{' + a + '}{x} + ' + k + '\\sqrt{x}\\right)dx') + ' for ' + T('x \\gt 0') + '.', a: a + '*log(x)+' + 2 * k / 3 + '*x^1.5', show: T(co(a) + '\\ln x + ' + 2 * k / 3 + 'x^{3/2} + C'), hint: 'Use ln(x) and x^(3/2). The + C is optional.', sol: T('\\int \\dfrac1x\\,dx = \\ln x') + ' and ' + T('\\int x^{1/2}dx = \\tfrac23 x^{3/2}') }]);
  });
  G('calc1.ftc1', 'FTC part 1', () => {
    const c = R(1, 9), a = R(0, 5);
    return pick([{ q: 'Find ' + T('\\dfrac{d}{dx}\\displaystyle\\int_{' + a + '}^{x} (t^2 + ' + c + ')\\,dt'), a: 'x^2+' + c, show: T('x^2 + ' + c), sol: 'Replace \\(t\\) with \\(x\\) in the integrand.' },
      { q: 'Find ' + T('\\dfrac{d}{dx}\\displaystyle\\int_{' + a + '}^{x} \\sqrt{t^2 + ' + c + '}\\,dt'), a: 'sqrt(x^2+' + c + ')', show: T('\\sqrt{x^2 + ' + c + '}'), sol: 'Replace \\(t\\) with \\(x\\) in the integrand.' },
      { q: 'Find ' + T('\\dfrac{d}{dx}\\displaystyle\\int_{0}^{x^2} \\cos(' + co(c) + 't)\\,dt'), a: '2*x*cos(' + c + '*x^2)', show: T('2x\\cos(' + co(c) + 'x^2)'), sol: 'Substitute the upper limit, then multiply by its derivative ' + T('2x') + ' (chain rule).' }]);
  });
  G('calc1.avgval', 'Average value of a function', () => {
    const a = R(1, 4), b = R(-5, 5), L = pick([3, 6]);
    return { q: 'Find the average value of ' + T('f(x) = ' + poly([a, 0, b])) + ' on ' + T('[0, ' + L + ']') + '.', a: a * L * L / 3 + b, sol: T('\\dfrac{1}{' + L + '}\\displaystyle\\int_0^{' + L + '} f(x)\\,dx') };
  });
  G('calc1.defint2', 'Definite integrals of common functions', () => {
    const a = R(1, 6), k = R(2, 9);
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi} ' + co(a) + '\\sin x\\,dx'), a: 2 * a, sol: T('\\left[-' + co(a) + '\\cos x\\right]_0^{\\pi}') },
      { q: 'Evaluate ' + T('\\displaystyle\\int_1^{e} \\dfrac{' + a + '}{x}\\,dx'), a, sol: T('\\left[' + co(a) + '\\ln x\\right]_1^{e}') },
      { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\ln ' + k + '} e^{x}\\,dx'), a: k - 1, sol: T('e^{\\ln ' + k + '} - e^0') },
      { q: 'Evaluate ' + T('\\displaystyle\\int_1^{4} ' + 3 * a + '\\sqrt{x}\\,dx'), a: 14 * a, sol: T('\\left[' + 2 * a + 'x^{3/2}\\right]_1^4 = ' + 2 * a + '(8 - 1)') }]);
  });

  // =================== CALCULUS II ===================
  G('calc2.usubdef', 'Substitution in definite integrals', () => {
    const c = R(0, 2), n = R(2, 3);
    return { q: 'Evaluate ' + T('\\displaystyle\\int_0^1 2x\\,(x^2 ' + (c ? '+ ' + c : '') + ')^{' + n + '}\\,dx'), a: (Math.pow(1 + c, n + 1) - Math.pow(c, n + 1)) / (n + 1), show: T(ft(Math.pow(1 + c, n + 1) - Math.pow(c, n + 1), n + 1)), sol: 'Let ' + T('u = x^2' + (c ? ' + ' + c : '')) + '. The limits become ' + T('u = ' + c) + ' to ' + T('u = ' + (1 + c)) + '.' };
  });
  G('calc2.partsln', 'Integration by parts with logarithms', () => {
    const n = R(0, 3), m = n + 1;
    return { type: 'antideriv', q: 'Find ' + T('\\displaystyle\\int ' + (n === 0 ? '' : n === 1 ? 'x' : 'x^{' + n + '}') + '\\ln x\\,dx') + '.', a: 'x^' + m + '*log(x)/' + m + '-x^' + m + '/' + m * m, show: T((m === 1 ? 'x\\ln x - x' : '\\dfrac{x^{' + m + '}\\ln x}{' + m + '} - \\dfrac{x^{' + m + '}}{' + m * m + '}') + ' + C'), hint: 'Use ln(x). The + C is optional.', sol: 'Take ' + T('u = \\ln x') + ' and ' + T('dv = ' + (n === 0 ? '' : n === 1 ? 'x\\,' : 'x^{' + n + '}') + 'dx') + '.' };
  });
  G('calc2.pfrac', 'Partial fractions', () => {
    const A = nz(-5, 5), B = nz(-5, 5), r = R(-4, 4); let s; do { s = R(-4, 4); } while (s === r);
    return { q: 'Find ' + T('A') + ' and ' + T('B') + ': ' + T(fr(poly([A + B, -(A * s + B * r)]), fac(r) + fac(s)) + ' = ' + fr('A', fac(r).replace(/[()]/g, '')) + ' + ' + fr('B', fac(s).replace(/[()]/g, ''))) + ' Enter ' + T('A, B') + '.', a: [A, B], sol: 'Multiply through by the denominator, then substitute ' + T('x = ' + r) + ' and ' + T('x = ' + s) + '.' };
  });
  G('calc2.trigint', 'Trigonometric integrals', () => {
    const n = R(1, 5), a = R(1, 6);
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi/2} \\sin^{' + n + '}x\\,\\cos x\\,dx').replace('^{1}', ''), a: 1 / (n + 1), show: T(fr(1, n + 1)), sol: 'Let ' + T('u = \\sin x') + '.' },
      { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi} ' + 2 * a + '\\sin^2 x\\,dx') + '. ' + exactPi, a: a * Math.PI, tol: 0.006, show: T(co(a) + '\\pi'), sol: 'Use ' + T('\\sin^2 x = \\tfrac12(1 - \\cos 2x)') + '.' },
      { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\pi/4} ' + co(a) + '\\sec^2 x\\,dx'), a, sol: T('\\int \\sec^2 x\\,dx = \\tan x') }]);
  });
  G('calc2.trigsub', 'Choosing a trig substitution', () => {
    const a = R(2, 7), ch = [T('x = ' + a + '\\sin\\theta'), T('x = ' + a + '\\tan\\theta'), T('x = ' + a + '\\sec\\theta')], k = R(0, 2);
    return { type: 'mc', q: 'Which substitution fits an integral containing ' + T('\\sqrt{' + ['' + a * a + ' - x^2', 'x^2 + ' + a * a, 'x^2 - ' + a * a][k] + '}') + '?', a: ch[k], choices: ch, sol: T('a^2 - x^2') + ' pairs with sine, ' + T('a^2 + x^2') + ' with tangent, and ' + T('x^2 - a^2') + ' with secant.' };
  });
  G('calc2.disk', 'Volumes by disks', () => {
    const a = R(1, 4), k = R(1, 3);
    return pick([{ q: 'The region under ' + T('y = \\sqrt{x}') + ' from ' + T('x = 0') + ' to ' + T('x = ' + 2 * a) + ' is revolved about the x-axis. Find the volume. ' + exactPi, a: Math.PI * 2 * a * a, tol: 0.006, show: T(2 * a * a + '\\pi'), sol: T('V = \\pi\\displaystyle\\int_0^{' + 2 * a + '} x\\,dx') },
      { q: 'The region under ' + T('y = ' + co(k) + 'x') + ' from ' + T('x = 0') + ' to ' + T('x = 3') + ' is revolved about the x-axis. Find the volume. ' + exactPi, a: Math.PI * k * k * 9, tol: 0.006, show: T(9 * k * k + '\\pi'), sol: T('V = \\pi\\displaystyle\\int_0^{3} ' + co(k * k) + 'x^2\\,dx') }]);
  });
  G('calc2.arclen', 'Arc length', () => {
    const a = pick([3, 8, 15]), m = R(1, 4), [p, q, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
    return Math.random() < .5 ? { q: 'Find the length of ' + T('y = \\tfrac23 x^{3/2}') + ' from ' + T('x = 0') + ' to ' + T('x = ' + a) + '.', a: 2 / 3 * (Math.pow(1 + a, 1.5) - 1), show: T(ft(2 * (Math.pow(1 + a, 1.5) - 1), 3)), sol: T("y' = \\sqrt{x}") + ', so ' + T('L = \\displaystyle\\int_0^{' + a + '} \\sqrt{1 + x}\\,dx') }
      : { q: 'Find the length of the line ' + T('y = ' + fr(p, q) + 'x') + ' from ' + T('x = 0') + ' to ' + T('x = ' + q * m) + '.', a: c * m, sol: T('L = \\displaystyle\\int_0^{' + q * m + '} \\sqrt{1 + \\left(' + fr(p, q) + '\\right)^2}\\,dx = ' + fr(c, q) + ' \\cdot ' + q * m) };
  });
  G('calc2.ptest', 'The p-test for improper integrals', () => {
    const [pt2, p] = pick([['\\sqrt{x}', .5], ['x', 1], ['x^{3/2}', 1.5], ['x^2', 2], ['x^3', 3], ['x^{0.9}', .9], ['x^{1.1}', 1.1]]), inf = Math.random() < .6;
    return { type: 'mc', q: 'Does ' + T('\\displaystyle\\int_{' + (inf ? 1 : 0) + '}^{' + (inf ? '\\infty' : 1) + '} \\dfrac{1}{' + pt2 + '}\\,dx') + ' converge or diverge?', a: (inf ? p > 1 : p < 1) ? 'Converges' : 'Diverges', choices: ['Converges', 'Diverges'], sol: 'Here ' + T('p = ' + p) + '. ' + (inf ? 'On ' + T('[1, \\infty)') + ' the integral converges only when ' + T('p \\gt 1') + '.' : 'On ' + T('(0, 1]') + ' the integral converges only when ' + T('p \\lt 1') + '.') };
  });
  G('calc2.impexp', 'Evaluating improper integrals', () => {
    const a = R(1, 9), b = R(2, 6), p = R(2, 4);
    return Math.random() < .5 ? { q: 'Evaluate ' + T('\\displaystyle\\int_0^{\\infty} ' + co(a) + 'e^{-' + b + 'x}\\,dx'), a: a / b, show: T(ft(a, b)), sol: T('\\displaystyle\\lim_{t\\to\\infty}\\left[-' + fr(a, b) + 'e^{-' + b + 'x}\\right]_0^t') }
      : { q: 'Evaluate ' + T('\\displaystyle\\int_1^{\\infty} \\dfrac{' + a + '}{x^{' + p + '}}\\,dx'), a: a / (p - 1), show: T(ft(a, p - 1)), sol: T('\\displaystyle\\int_1^\\infty x^{-p}dx = \\dfrac{1}{p-1}') + ' for ' + T('p \\gt 1') + '.' };
  });
  G('calc2.ratio', 'The ratio test', () => {
    const k = R(1, 4), c = R(2, 7), b = R(1, 9);
    return pick([{ q: 'For ' + T('\\displaystyle\\sum \\dfrac{n^{' + k + '}}{' + c + '^{n}}').replace('^{1}', '') + ', find ' + T('L = \\displaystyle\\lim_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|') + '.', a: 1 / c, show: T(fr(1, c)), sol: 'The powers of \\(n\\) cancel in the limit, leaving ' + T(fr(1, c)) + '. Since ' + T('L \\lt 1') + ', the series converges.' },
      { q: 'For ' + T('\\displaystyle\\sum \\dfrac{' + c + '^{n}}{n!}') + ', find ' + T('L = \\displaystyle\\lim_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|') + '.', a: 0, sol: T('\\dfrac{a_{n+1}}{a_n} = \\dfrac{' + c + '}{n+1} \\to 0') + ', so the series converges.' },
      { q: 'For ' + T('\\displaystyle\\sum \\dfrac{n \\cdot ' + b + '^{n}}{' + c + '^{n}}') + ', find ' + T('L = \\displaystyle\\lim_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|') + '.', a: b / c, show: T(ft(b, c)), sol: T('\\dfrac{a_{n+1}}{a_n} = \\dfrac{n+1}{n}\\cdot' + fr(b, c)) }]);
  });
  G('calc2.telescope', 'Telescoping series', () => {
    const k = R(1, 6), a = R(1, 6);
    return { q: 'Find the sum: ' + T('\\displaystyle\\sum_{n=' + k + '}^{\\infty} \\dfrac{' + a + '}{n(n+1)}'), a: a / k, show: T(ft(a, k)), sol: T('\\dfrac{1}{n(n+1)} = \\dfrac1n - \\dfrac{1}{n+1}') + ', so everything cancels except the first term ' + T(fr(a, k)) + '.' };
  });
  G('calc2.pseries', 'p-series', () => {
    const [d, p] = pick([['n', 1], ['n^2', 2], ['\\sqrt{n}', .5], ['n\\sqrt{n}', 1.5], ['n^3', 3], ['\\sqrt[3]{n}', 1 / 3], ['n^{1.01}', 1.01], ['n^{0.99}', .99]]), a = R(1, 9);
    return { type: 'mc', q: 'Does ' + T('\\displaystyle\\sum_{n=1}^{\\infty} \\dfrac{' + a + '}{' + d + '}') + ' converge or diverge?', a: p > 1 ? 'Converges' : 'Diverges', choices: ['Converges', 'Diverges'], sol: 'It is a p-series with ' + T('p = ' + M.ntex(p, 2)) + '. A p-series converges only when ' + T('p \\gt 1') + '.' };
  });
  G('calc2.maclaurin', 'Maclaurin polynomials', () => {
    const a = R(2, 4);
    return pick([{ q: 'Write the degree-2 Maclaurin polynomial of ' + T('e^{' + a + 'x}') + '.', a: '1+' + a + '*x+' + a * a + '*x^2/2', show: T('1 + ' + a + 'x + ' + ft(a * a, 2) + 'x^2'), sol: 'Substitute ' + T(a + 'x') + ' into ' + T('1 + u + \\tfrac{u^2}{2}') + '.' },
      { q: 'Write the degree-3 Maclaurin polynomial of ' + T('\\sin(' + a + 'x)') + '.', a: a + '*x-' + a * a * a + '*x^3/6', show: T(a + 'x - ' + ft(a * a * a, 6) + 'x^3'), sol: 'Substitute ' + T(a + 'x') + ' into ' + T('u - \\tfrac{u^3}{6}') + '.' },
      { q: 'Write the degree-2 Maclaurin polynomial of ' + T('\\cos(' + a + 'x)') + '.', a: '1-' + a * a + '*x^2/2', show: T('1 - ' + ft(a * a, 2) + 'x^2'), sol: 'Substitute ' + T(a + 'x') + ' into ' + T('1 - \\tfrac{u^2}{2}') + '.' },
      { q: 'Write the degree-2 Maclaurin polynomial of ' + T('\\dfrac{1}{1 - ' + a + 'x}') + '.', a: '1+' + a + '*x+' + a * a + '*x^2', show: T('1 + ' + a + 'x + ' + a * a + 'x^2'), sol: 'Geometric series with ratio ' + T(a + 'x') + '.' }]);
  });
  G('calc2.taylorapprox', 'Approximating with Taylor polynomials', () => {
    const x = pick([0.1, 0.2, 0.3, 0.5]);
    return pick([{ q: 'Use ' + T('e^x \\approx 1 + x + \\tfrac{x^2}{2}') + ' to approximate ' + T('e^{' + x + '}') + '.', a: 1 + x + x * x / 2, tol: 0.0006, show: (1 + x + x * x / 2).toFixed(3), sol: T('1 + ' + x + ' + \\tfrac{' + r2(x * x) + '}{2}') },
      { q: 'Use ' + T('\\cos x \\approx 1 - \\tfrac{x^2}{2}') + ' to approximate ' + T('\\cos(' + x + ')') + '.', a: 1 - x * x / 2, tol: 0.0006, show: (1 - x * x / 2).toFixed(3), sol: T('1 - \\tfrac{' + r2(x * x) + '}{2}') }]);
  });

  // =================== CALCULUS III ===================
  G('calc3.plane', 'Equation of a plane', () => {
    const n = [nz(-5, 5), R(-5, 5), nz(-5, 5)], p = [R(-4, 4), R(-4, 4), R(-4, 4)], lhs = (co(n[0]) + 'x ' + (n[1] ? sgc(n[1]) + 'y ' : '') + sgc(n[2]) + 'z');
    return { q: 'A plane has normal vector ' + T(vec(...n)) + ' and passes through ' + pt(...p) + '. Its equation is ' + T(lhs + ' = d') + '. Find ' + T('d') + '.', a: n[0] * p[0] + n[1] * p[1] + n[2] * p[2], sol: 'Substitute the point into the left side.' };
  });
  G('calc3.dist3', 'Distance in space', () => {
    const [a, b, c, d] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [2, 6, 9, 11], [4, 4, 7, 9], [1, 4, 8, 9], [3, 4, 12, 13], [2, 4, 4, 6]]), p = [R(-4, 4), R(-4, 4), R(-4, 4)], s = [pick([1, -1]), pick([1, -1]), pick([1, -1])];
    return { q: 'Find the distance between ' + pt(...p) + ' and ' + pt(p[0] + s[0] * a, p[1] + s[1] * b, p[2] + s[2] * c) + '.', a: d, sol: T('\\sqrt{' + a + '^2 + ' + b + '^2 + ' + c + '^2} = \\sqrt{' + d * d + '}') };
  });
  G('calc3.mixed', 'Mixed partial derivatives', () => {
    const a = nz(-5, 5), m = R(2, 4), n = R(2, 4), b = R(1, 6);
    return { vars: ['x', 'y'], q: 'Find ' + T('f_{xy}') + ' for ' + T('f(x, y) = ' + co(a) + 'x^{' + m + '}y^{' + n + '} + ' + co(b) + 'x^2 - y^3') + '.', a: a * m * n + '*x^' + (m - 1) + '*y^' + (n - 1), show: T(a * m * n + 'x^{' + (m - 1) + '}y^{' + (n - 1) + '}').replace(/\^\{1\}/g, ''), hint: 'Enter an expression in x and y, e.g. 12x^2*y.', sol: T('f_x = ' + a * m + 'x^{' + (m - 1) + '}y^{' + n + '} + ' + 2 * b + 'x').replace(/\^\{1\}/g, '') + ', then differentiate with respect to \\(y\\).' };
  });
  G('calc3.tangentplane', 'Tangent planes', () => {
    const a = nz(-3, 3), b = nz(-3, 3), x = nz(-3, 3), y = nz(-3, 3);
    return { q: 'The tangent plane to ' + T('z = ' + co(a) + 'x^2 ' + sgc(b) + 'y^2') + ' at ' + T('(x, y) = (' + x + ', ' + y + ')') + ' is ' + T('z = z_0 + A(x ' + sg(-x) + ') + B(y ' + sg(-y) + ')') + '. Enter ' + T('A, B') + '.', a: [2 * a * x, 2 * b * y], sol: T('A = f_x = ' + 2 * a + 'x') + ' and ' + T('B = f_y = ' + 2 * b + 'y') + ' at the point.' };
  });
  G('calc3.maxrate', 'Maximum rate of change', () => {
    const [p, q, c] = pick(triples), a = R(1, 4), s = pick([1, -1]);
    return { q: 'Find the maximum rate of change of ' + T('f(x, y) = ' + co(a) + 'xy') + ' at the point ' + pt(s * p, q) + '.', a: a * c, sol: T('\\nabla f = ' + vec(co(a) + 'y', co(a) + 'x') + ' = ' + vec(a * q, a * s * p)) + '. The maximum rate is ' + T('|\\nabla f|') + '.' };
  });
  G('calc3.chain', 'Multivariable chain rule', () => {
    const a = nz(-4, 4), b = R(-5, 5), t = R(-2, 3);
    return { q: 'Let ' + T('z = xy') + ' with ' + T('x = ' + co(a) + 't') + ' and ' + T('y = ' + poly([1, 0, b], 't')) + '. Find ' + T('\\dfrac{dz}{dt}') + ' at ' + T('t = ' + t) + '.', a: a * (3 * t * t + b), sol: T('\\dfrac{dz}{dt} = y\\,\\dfrac{dx}{dt} + x\\,\\dfrac{dy}{dt} = ' + a + '(' + poly([1, 0, b], 't') + ') + ' + pa(a) + 't(2t)') };
  });
  G('calc3.critpt', 'Finding critical points', () => {
    const p = R(1, 3), q = R(1, 3), hh = nz(-5, 5), k = nz(-5, 5), c = R(-9, 9);
    return { q: 'Find the critical point of ' + T('f(x, y) = ' + poly([p, -2 * p * hh, 0]) + ' ' + sgc(q) + 'y^2 ' + sgc(-2 * q * k) + 'y' + (c ? ' ' + sg(c) : '')) + '. Enter ' + T('x, y') + '.', a: [hh, k], sol: 'Set ' + T('f_x = ' + poly([2 * p, -2 * p * hh]) + ' = 0') + ' and ' + T('f_y = ' + poly([2 * q, -2 * q * k], 'y') + ' = 0') + '.' };
  });
  G('calc3.lagrange', 'Constrained optimization', () => {
    const s = 2 * R(2, 10), [a, b, c] = pick(triples), r = R(1, 5);
    return Math.random() < .5 ? { q: 'Find the maximum value of ' + T('f(x, y) = xy') + ' subject to ' + T('x + y = ' + s) + '.', a: s * s / 4, sol: 'Lagrange gives ' + T('y = \\lambda,\\; x = \\lambda') + ', so ' + T('x = y = ' + s / 2) + '.' }
      : { q: 'Find the maximum value of ' + T('f(x, y) = ' + a + 'x + ' + b + 'y') + ' on the circle ' + T('x^2 + y^2 = ' + r * r) + '.', a: r * c, sol: 'At the maximum, ' + T('(x, y)') + ' points along ' + T('\\nabla f = ' + vec(a, b)) + ', so the value is ' + T('r\\,|\\nabla f| = ' + r + '\\cdot' + c) + '.' };
  });
  G('calc3.polarint', 'Double integrals in polar coordinates', () => {
    const a = R(1, 4);
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\iint_D (x^2 + y^2)\\,dA') + ' where ' + T('D') + ' is the disk ' + T('x^2 + y^2 \\le ' + a * a) + '. ' + exactPi, a: Math.PI * Math.pow(a, 4) / 2, tol: 0.006, show: T(piT(Math.pow(a, 4), 2)), sol: T('\\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{' + a + '} r^2 \\cdot r\\,dr\\,d\\theta') },
      { q: 'Evaluate ' + T('\\displaystyle\\iint_D \\sqrt{x^2 + y^2}\\,dA') + ' where ' + T('D') + ' is the disk ' + T('x^2 + y^2 \\le ' + a * a) + '. ' + exactPi, a: 2 * Math.PI * a * a * a / 3, tol: 0.006, show: T(piT(2 * a * a * a, 3)), sol: T('\\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{' + a + '} r \\cdot r\\,dr\\,d\\theta') }]);
  });
  G('calc3.triple', 'Triple integrals over a box', () => {
    const a = R(1, 4), b = R(1, 4), c = 2 * R(1, 2), k = R(2, 6);
    return Math.random() < .5 ? { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{' + b + '}\\!\\!\\int_0^{' + c + '} xyz\\,dz\\,dy\\,dx') + '.', a: a * a * b * b * c * c / 8, sol: 'The integral splits into a product: ' + T(fr(a * a, 2) + '\\cdot' + fr(b * b, 2) + '\\cdot' + fr(c * c, 2)) }
      : { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{' + b + '}\\!\\!\\int_0^{' + c + '} ' + k + 'z\\,dz\\,dy\\,dx') + '.', a: k * a * b * c * c / 2, sol: T(a + '\\cdot' + b + '\\cdot' + k + '\\cdot' + fr(c * c, 2)) };
  });
  G('calc3.curl', 'Curl in the plane', () => {
    const a = nz(-4, 4), b = nz(-4, 4), x = nz(-3, 3), y = nz(-3, 3);
    return { q: 'For ' + T('\\mathbf F = ' + vec(co(a) + 'xy', co(b) + 'x^2 + y')) + ', find the scalar curl ' + T('\\dfrac{\\partial Q}{\\partial x} - \\dfrac{\\partial P}{\\partial y}') + ' at ' + pt(x, y) + '.', a: 2 * b * x - a * x, sol: T('Q_x = ' + 2 * b + 'x,\\; P_y = ' + co(a) + 'x') };
  });
  G('calc3.lineint', 'Fundamental theorem for line integrals', () => {
    const a = nz(-3, 3), b = nz(-3, 3), A = [R(-2, 2), R(-2, 2)], B = [R(-2, 3), R(-2, 3)], f = p => a * p[0] * p[0] * p[1] + b * p[1] * p[1];
    return { q: 'Let ' + T('\\mathbf F = \\nabla f') + ' with ' + T('f(x, y) = ' + co(a) + 'x^2y ' + sgc(b) + 'y^2') + '. Find ' + T('\\displaystyle\\int_C \\mathbf F\\cdot d\\mathbf r') + ' along any path from ' + pt(...A) + ' to ' + pt(...B) + '.', a: f(B) - f(A), sol: 'The integral depends only on the endpoints: ' + T('f' + '(' + B.join(', ') + ') - f(' + A.join(', ') + ') = ' + f(B) + ' - ' + pa(f(A))) };
  });
  G('calc3.green', "Green's theorem", () => {
    const a = R(1, 5), b = R(1, 5), w = R(1, 5), hh = R(1, 5);
    return { q: 'Use Green\'s theorem to evaluate ' + T('\\displaystyle\\oint_C (-' + co(a) + 'y\\,dx + ' + co(b) + 'x\\,dy)') + ', where ' + T('C') + ' is the boundary of the rectangle ' + T('[0, ' + w + '] \\times [0, ' + hh + ']') + ', traversed counterclockwise.', a: (a + b) * w * hh, sol: T('Q_x - P_y = ' + b + ' + ' + a + ' = ' + (a + b)) + ', times the area ' + w * hh + '.' };
  });

  // =================== LINEAR ALGEBRA ===================
  G('linalg.numsol', 'How many solutions?', () => {
    const k = nz(-5, 5), a = R(-6, 6), b = R(-6, 6), ch = ['Exactly one solution', 'No solution', 'Infinitely many solutions'], t = R(0, 2);
    const rows = [[[1, 0, a], [0, 1, b]], [[1, k, a], [0, 0, 1]], [[1, k, a], [0, 0, 0]]][t];
    return { type: 'mc', q: 'The augmented matrix of a system reduces to ' + T('\\left[\\begin{array}{cc|c}' + rows.map(r => r.join(' & ')).join(' \\\\ ') + '\\end{array}\\right]') + '. How many solutions does the system have?', a: ch[t], choices: ch, sol: ['Every variable has a pivot and no row is inconsistent.', 'The last row says ' + T('0 = 1') + ', which is impossible.', 'The system is consistent and has a free variable.'][t] };
  });
  G('linalg.backsub', 'Back-substitution', () => {
    const x = R(-4, 4), y = R(-4, 4), z = nz(-4, 4), a = nz(-3, 3), b = nz(-3, 3), c = nz(-3, 3);
    return { q: 'Solve by back-substitution. Enter ' + T('x, y, z') + '.' + T('\\begin{cases} x ' + sgc(a) + 'y ' + sgc(b) + 'z = ' + (x + a * y + b * z) + ' \\\\ y ' + sgc(c) + 'z = ' + (y + c * z) + ' \\\\ z = ' + z + '\\end{cases}'), a: [x, y, z], sol: 'Start at the bottom: \\(z\\) is known, so find \\(y\\), then \\(x\\).' };
  });
  G('linalg.orth', 'Orthogonal vectors', () => {
    const d = nz(-4, 4), m = nz(-3, 3), c = nz(-5, 5);
    return { q: 'Find ' + T('k') + ' so that ' + T(vec(d * m, 'k')) + ' and ' + T(vec(c, d)) + ' are orthogonal.', a: -m * c, sol: 'The dot product must be 0: ' + T(d * m * c + ' ' + sgc(d) + 'k = 0') };
  });
  G('linalg.dep', 'Dependent vectors', () => {
    const a = nz(-4, 4), b = nz(-5, 5), m = pick([-3, -2, 2, 3]);
    return { q: 'For which value of ' + T('k') + ' are ' + T(vec(a, b)) + ' and ' + T(vec(a * m, 'k')) + ' linearly dependent?', a: b * m, sol: 'The second vector must be a multiple of the first. The multiple is ' + m + '.' };
  });
  G('linalg.sq', 'Matrix powers', () => {
    const a = R(-3, 3), b = R(-3, 3), c = R(-3, 3), d = R(-3, 3), r = [a * a + b * c, a * b + b * d, c * a + d * c, c * b + d * d];
    return { q: 'Let ' + T('A = ' + mat([[a, b], [c, d]])) + '. Find ' + T('A^2') + '. Enter the four entries row by row.', a: r, show: T(mat([[r[0], r[1]], [r[2], r[3]]])), sol: T('A^2 = AA') + ': each entry is a row of \\(A\\) dotted with a column of \\(A\\).' };
  });
  G('linalg.transform', 'Linear transformations of the plane', () => {
    const a = nz(-6, 6), b = nz(-6, 6), k = R(2, 4);
    const [d, r, mx] = pick([['rotates the plane 90° counterclockwise', [-b, a], [[0, -1], [1, 0]]], ['reflects the plane across the x-axis', [a, -b], [[1, 0], [0, -1]]], ['reflects the plane across the line \\(y = x\\)', [b, a], [[0, 1], [1, 0]]], ['scales the plane by a factor of ' + k, [k * a, k * b], [[k, 0], [0, k]]], ['rotates the plane 180°', [-a, -b], [[-1, 0], [0, -1]]]]);
    return { q: 'The transformation ' + T('T') + ' ' + d + '. Find ' + T('T(' + vec(a, b) + ')') + '. Enter the two components.', a: r, show: T(vec(...r)), sol: 'The matrix of \\(T\\) is ' + T(mat(mx)) + '.' };
  });
  G('linalg.detprop', 'Properties of determinants', () => {
    const d = nz(-5, 5), e = nz(-4, 4), k = R(2, 3);
    return pick([{ q: T('A') + ' is a 3×3 matrix with ' + T('\\det A = ' + d) + '. Find ' + T('\\det(' + k + 'A)') + '.', a: k * k * k * d, sol: 'Each of the 3 rows picks up a factor of ' + k + ': ' + T(k + '^3 \\cdot ' + pa(d)) },
      { q: T('\\det A = ' + d) + ' and ' + T('\\det B = ' + e) + '. Find ' + T('\\det(AB)') + '.', a: d * e, sol: T('\\det(AB) = \\det A \\cdot \\det B') },
      { q: T('\\det A = ' + d) + '. Find ' + T('\\det(A^{-1})') + '.', a: 1 / d, show: T(ft(1, d)), sol: T('\\det(A^{-1}) = \\dfrac{1}{\\det A}') },
      { q: T('\\det A = ' + d) + '. Find ' + T('\\det(A^2)') + '.', a: d * d, sol: T('\\det(A^2) = (\\det A)^2') }]);
  });
  G('linalg.areadet', 'Determinants as area', () => {
    let a, b, c, d; do { a = R(-6, 6); b = R(-6, 6); c = R(-6, 6); d = R(-6, 6); } while (a * d - b * c === 0);
    return { q: 'Find the area of the parallelogram spanned by ' + T(vec(a, b)) + ' and ' + T(vec(c, d)) + '.', a: Math.abs(a * d - b * c), sol: 'The area is ' + T('|\\det| = |' + pa(a) + '\\cdot' + pa(d) + ' - ' + pa(b) + '\\cdot' + pa(c) + '|') };
  });
  const rank = rows => {
    const A = rows.map(r => r.slice()); let rk = 0;
    for (let col = 0; col < A[0].length && rk < A.length; col++) {
      let piv = rk; for (let i = rk; i < A.length; i++) if (Math.abs(A[i][col]) > Math.abs(A[piv][col])) piv = i;
      if (Math.abs(A[piv][col]) < 1e-9) continue;
      [A[rk], A[piv]] = [A[piv], A[rk]];
      for (let i = rk + 1; i < A.length; i++) { const f = A[i][col] / A[rk][col]; for (let j = col; j < A[0].length; j++) A[i][j] -= f * A[rk][j]; }
      rk++;
    }
    return rk;
  };
  G('linalg.rank', 'Rank', () => {
    const r1 = [nz(-3, 3), R(-3, 3), R(-3, 3)], r2v = [R(-3, 3), nz(-3, 3), R(-3, 3)], t = R(0, 2), p = nz(-2, 2), q = nz(-2, 2);
    const rows = t === 0 ? [r1, r1.map(v => p * v), r1.map(v => -q * v)] : t === 1 ? [r1, r2v, r1.map((v, i) => p * v + q * r2v[i])] : [r1, r2v, [R(-3, 3), R(-3, 3), nz(-3, 3)]], rk = rank(rows);
    return { q: 'Find the rank of ' + T('A = ' + mat(rows)) + '.', a: rk, sol: 'Row reduce and count the pivots. ' + (rk === 1 ? 'Every row is a multiple of the first.' : rk === 2 ? 'One row is a combination of the other two, so there are 2 pivots.' : 'The rows are independent, so there are 3 pivots.') };
  });
  G('linalg.nullity', 'Rank and nullity', () => {
    const m = R(3, 6), n = R(3, 8), r = R(1, Math.min(m, n));
    return pick([{ q: 'A ' + m + '×' + n + ' matrix has rank ' + r + '. What is the dimension of its null space?', a: n - r, sol: 'Rank + nullity = number of columns: ' + T(r + ' + \\text{nullity} = ' + n) },
      { q: 'A ' + m + '×' + n + ' matrix has a null space of dimension ' + (n - r) + '. What is its rank?', a: r, sol: 'Rank + nullity = number of columns: ' + T('\\text{rank} + ' + (n - r) + ' = ' + n) },
      { q: 'A ' + m + '×' + n + ' matrix has rank ' + r + '. What is the dimension of its column space?', a: r, sol: 'The dimension of the column space is the rank.' }]);
  });
  G('linalg.eigprop', 'Trace, determinant and eigenvalues', () => {
    const l = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], d = Math.random() < .5;
    return { q: 'A 3×3 matrix has eigenvalues ' + T(l.join(',\\; ')) + '. Find its ' + (d ? 'determinant' : 'trace') + '.', a: d ? l[0] * l[1] * l[2] : l[0] + l[1] + l[2], sol: d ? 'The determinant is the product of the eigenvalues.' : 'The trace is the sum of the eigenvalues.' };
  });
  G('linalg.eigvec', 'Eigenvectors', () => {
    const l1 = R(-4, 4), b = nz(-3, 3), m = nz(-3, 3), l2 = l1 + b * m;
    return { q: 'The matrix ' + T('A = ' + mat([[l1, b], [0, l2]])) + ' has eigenvalue ' + T('\\lambda = ' + l2) + '. An eigenvector for it has the form ' + T(vec(1, 'y')) + '. Find ' + T('y') + '.', a: m, sol: 'Solve ' + T('(A - ' + pa(l2) + 'I)\\mathbf v = \\mathbf 0') + ': the first row gives ' + T((l1 - l2) + ' ' + sgc(b) + 'y = 0') + '.' };
  });

  // =================== STATISTICS ===================
  G('stats.rangemode', 'Range and mode', () => {
    const pool = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]).slice(0, 5), mo = pool[0], data = shuffle([mo, mo, mo].concat(pool.slice(1))), rg = Math.random() < .5;
    return { q: 'Find the ' + (rg ? 'range' : 'mode') + ' of the data: ' + data.join(', ') + '.', a: rg ? Math.max(...data) - Math.min(...data) : mo, sol: rg ? 'Largest minus smallest: ' + T(Math.max(...data) + ' - ' + Math.min(...data)) : 'The mode is the value that appears most often.' };
  });
  G('stats.wmean', 'Weighted mean', () => {
    const hw = R(60, 100), mid = R(50, 100), fin = R(50, 100), [a, b, c] = pick([[20, 30, 50], [10, 40, 50], [25, 25, 50], [30, 30, 40]]);
    return { q: 'A course grade is ' + a + '% homework, ' + b + '% midterm and ' + c + '% final. A student scores ' + hw + ' on homework, ' + mid + ' on the midterm and ' + fin + ' on the final. Find the course grade.', a: (a * hw + b * mid + c * fin) / 100, tol: 0.01, sol: T(a / 100 + '(' + hw + ') + ' + b / 100 + '(' + mid + ') + ' + c / 100 + '(' + fin + ')') };
  });
  G('stats.cond', 'Conditional probability from a table', () => {
    const a = R(5, 40), b = R(5, 40), c = R(5, 40), d = R(5, 40), k = R(0, 2);
    const tbl = '<div class="tablewrap"><table class="t"><tr><th></th><th>Has a cat</th><th>No cat</th></tr><tr><th>Has a dog</th><td>' + a + '</td><td>' + b + '</td></tr><tr><th>No dog</th><td>' + c + '</td><td>' + d + '</td></tr></table></div>';
    const [what, n, den] = [['has a dog, given that they have a cat', a, a + c], ['has a cat, given that they have a dog', a, a + b], ['has no cat, given that they have no dog', d, c + d]][k];
    return { q: 'A survey of ' + (a + b + c + d) + ' people gave this table.' + tbl + 'Find the probability that a person ' + what + '. Enter a fraction or a decimal rounded to 3 places.', a: n / den, tol: 0.0006, show: T(ft(n, den) + ' \\approx ' + (n / den).toFixed(3)), sol: 'Restrict to the given group (' + den + ' people), then count: ' + T(fr(n, den)) };
  });
  G('stats.rules', 'Addition and multiplication rules', () => {
    const a = R(2, 8), b = R(2, 8), both = R(1, Math.min(a, b) - 1) || 1;
    return pick([{ q: 'Events ' + T('A') + ' and ' + T('B') + ' are independent with ' + T('P(A) = ' + a / 10) + ' and ' + T('P(B) = ' + b / 10) + '. Find ' + T('P(A \\text{ and } B)') + '.', a: a * b / 100, show: String(a * b / 100), sol: 'Independent events: multiply.' },
      { q: T('P(A) = ' + a / 10 + ',\\; P(B) = ' + b / 10) + ' and ' + T('P(A \\text{ and } B) = ' + both / 10) + '. Find ' + T('P(A \\text{ or } B)') + '.', a: (a + b - both) / 10, show: String((a + b - both) / 10), sol: T('P(A) + P(B) - P(A \\text{ and } B)') },
      { q: 'The probability of rain tomorrow is ' + a / 10 + '. What is the probability of no rain?', a: (10 - a) / 10, show: String((10 - a) / 10), sol: 'Complement rule: ' + T('1 - ' + a / 10) }].filter((p, i) => i !== 1 || a + b - both <= 10));
  });
  G('stats.perm', 'Permutations', () => {
    const n = R(5, 12), k = R(2, 3);
    return { q: 'In how many ways can ' + (k === 2 ? 'a president and a vice president' : 'first, second and third place') + ' be chosen from ' + n + ' people?', a: k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), sol: 'Order matters: ' + T('{}_{' + n + '}P_{' + k + '} = ' + (k === 2 ? n + '\\cdot' + (n - 1) : n + '\\cdot' + (n - 1) + '\\cdot' + (n - 2))) };
  });
  G('stats.arrange', 'Arrangements with repeated letters', () => {
    const w = pick(['LEVEL', 'BANANA', 'LETTER', 'COFFEE', 'BALLOON', 'PEPPER', 'STATS', 'ALGEBRA', 'CIRCLE', 'RADAR', 'MISSISSIPPI', 'TOOTH']), cnt = {};
    w.split('').forEach(ch => { cnt[ch] = (cnt[ch] || 0) + 1; });
    const reps = Object.values(cnt).filter(v => v > 1);
    return { q: 'How many different arrangements are there of the letters in ' + w + '?', a: reps.reduce((t, v) => t / fact(v), fact(w.length)), sol: T(fr(w.length + '!', reps.map(v => v + '!').join('\\,'))) + ': divide by the factorial of each repeat count.' };
  });
  G('stats.committee', 'Combinations', () => {
    const w = R(4, 8), m = R(3, 7), n = R(6, 12), k = R(2, 4);
    return Math.random() < .5 ? { q: 'How many committees of ' + k + ' can be chosen from ' + n + ' people?', a: C(n, k), sol: 'Order does not matter: ' + T('\\dbinom{' + n + '}{' + k + '}') }
      : { q: 'A committee of 2 women and 1 man is chosen from ' + w + ' women and ' + m + ' men. How many committees are possible?', a: C(w, 2) * m, sol: T('\\dbinom{' + w + '}{2}\\dbinom{' + m + '}{1} = ' + C(w, 2) + '\\cdot' + m) };
  });
  G('stats.binmean', 'Mean and standard deviation of a binomial', () => {
    const n = pick([10, 20, 25, 40, 50, 100]), p = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]), sd = Math.random() < .5;
    return { q: 'A binomial distribution has ' + T('n = ' + n) + ' and ' + T('p = ' + p) + '. Find its ' + (sd ? 'standard deviation.' + round2 : 'mean.'), a: sd ? Math.sqrt(n * p * (1 - p)) : n * p, tol: sd ? 0.006 : 1e-6, sol: sd ? T('\\sigma = \\sqrt{np(1-p)}') : T('\\mu = np') };
  });
  G('stats.empirical', 'The 68-95-99.7 rule', () => {
    const mu = R(5, 20) * 10, s = R(2, 15);
    return pick([{ q: 'A normal distribution has mean ' + mu + ' and standard deviation ' + s + '. About what percent of values lie between ' + (mu - s) + ' and ' + (mu + s) + '?', a: 68, sol: 'Within 1 standard deviation: about 68%.' },
      { q: 'A normal distribution has mean ' + mu + ' and standard deviation ' + s + '. About what percent of values lie between ' + (mu - 2 * s) + ' and ' + (mu + 2 * s) + '?', a: 95, sol: 'Within 2 standard deviations: about 95%.' },
      { q: 'A normal distribution has mean ' + mu + ' and standard deviation ' + s + '. About what percent of values lie above ' + (mu + s) + '?', a: 16, sol: 'About 68% lie within 1 standard deviation, leaving 32% in the two tails, so 16% in each.' },
      { q: 'A normal distribution has mean ' + mu + ' and standard deviation ' + s + '. About what percent of values lie below ' + (mu - 2 * s) + '?', a: 2.5, sol: 'About 95% lie within 2 standard deviations, leaving 5% in the two tails, so 2.5% in each.' }]);
  });
  G('stats.xfromz', 'From z-scores back to data', () => {
    const mu = R(40, 120), s = R(2, 15), z = pick([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
    return { q: 'Scores have mean ' + mu + ' and standard deviation ' + s + '. What score has a z-score of ' + z + '?', a: mu + z * s, sol: T('x = \\mu + z\\sigma = ' + mu + ' + (' + z + ')(' + s + ')') };
  });
  G('stats.ci', 'Confidence intervals', () => {
    const xb = R(40, 120), s = R(4, 20), rn = pick([5, 6, 8, 10]), me = 1.96 * s / rn;
    return { q: 'A sample of ' + rn * rn + ' has mean ' + xb + '. The population standard deviation is ' + s + '. Find the 95% confidence interval for the mean (use ' + T('z^* = 1.96') + '). Enter the lower limit, then the upper limit, rounded to 2 decimal places.', a: [r2(xb - me), r2(xb + me)], tol: 0.011, show: T('(' + (xb - me).toFixed(2) + ',\\; ' + (xb + me).toFixed(2) + ')'), sol: T('\\bar x \\pm z^*\\dfrac{\\sigma}{\\sqrt n} = ' + xb + ' \\pm 1.96\\cdot' + fr(s, rn)) };
  });
  G('stats.zstat', 'Test statistics', () => {
    const mu = R(40, 120), s = R(4, 20), rn = pick([4, 5, 6, 8, 10]), xb = mu + nz(-6, 6);
    return { q: 'To test ' + T('H_0: \\mu = ' + mu) + ', a sample of ' + rn * rn + ' gives ' + T('\\bar x = ' + xb) + '. The population standard deviation is ' + s + '. Find the z test statistic.' + round2, a: (xb - mu) / (s / rn), tol: 0.006, sol: T('z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt n} = \\dfrac{' + (xb - mu) + '}{' + s + '/' + rn + '}') };
  });
  G('stats.pdecide', 'Decisions from p-values', () => {
    const al = pick([0.01, 0.05, 0.10]); let p; do { p = R(1, 200) / 1000; } while (Math.abs(p - al) < 1e-9);
    return { type: 'mc', q: 'A hypothesis test gives a p-value of ' + p.toFixed(3) + '. At significance level ' + T('\\alpha = ' + al.toFixed(2)) + ', what is the decision?', a: p < al ? 'Reject the null hypothesis' : 'Fail to reject the null hypothesis', choices: ['Reject the null hypothesis', 'Fail to reject the null hypothesis'], sol: 'Reject ' + T('H_0') + ' only when the p-value is less than ' + T('\\alpha') + '.' };
  });
  G('stats.predict', 'Predictions and residuals', () => {
    const a = R(-20, 40), b10 = nz(-30, 30), x = R(2, 20), pred = a + b10 * x / 10, res = nz(-5, 5), eq = T('\\hat y = ' + a + ' ' + (b10 < 0 ? '-' : '+') + ' ' + co(Math.abs(b10) / 10) + 'x');
    return Math.random() < .5 ? { q: 'A regression line is ' + eq + '. Predict ' + T('y') + ' when ' + T('x = ' + x) + '.', a: pred, sol: 'Substitute ' + T('x = ' + x) + '.' }
      : { q: 'A regression line is ' + eq + '. A data point is ' + pt(x, r2(pred + res)) + '. Find its residual.', a: res, tol: 1e-6, sol: 'Residual = observed − predicted = ' + T(r2(pred + res) + ' - ' + pa(r2(pred))) };
  });
  G('stats.r2', 'Coefficient of determination', () => {
    const r = pick([-9, -8, -7, -6, -5, -4, 3, 4, 5, 6, 7, 8, 9]);
    return { q: 'The correlation between two variables is ' + T('r = ' + r / 10) + '. What percent of the variation in ' + T('y') + ' is explained by the regression line? Enter just the number.', a: r * r, sol: T('r^2 = ' + r * r / 100) + ', which is ' + r * r + '%.' };
  });
  G('stats.slope', 'Slope of the regression line', () => {
    const r = pick([-9, -8, -6, -5, -4, 4, 5, 6, 8, 9]), sx = pick([2, 4, 5]), sy = R(2, 12);
    return { q: 'For a data set, ' + T('r = ' + r / 10 + ',\\; s_x = ' + sx + ',\\; s_y = ' + sy) + '. Find the slope of the least-squares regression line. Round to 3 decimal places.', a: r * sy / (10 * sx), tol: 0.0006, sol: T('b = r\\,\\dfrac{s_y}{s_x} = ' + r / 10 + '\\cdot' + fr(sy, sx)) };
  });

  // =================== DIFFERENTIAL EQUATIONS ===================
  G('de.verify', 'Checking a solution', () => {
    const k = R(2, 6);
    return Math.random() < .5 ? { type: 'mc', q: 'Which function is a solution of ' + T("y' = " + k + 'y') + '?', a: T('y = e^{' + k + 'x}'), choices: [T('y = e^{' + k + 'x}'), T('y = e^{-' + k + 'x}'), T('y = ' + k + 'x'), T('y = x^{' + k + '}')], sol: 'Differentiate each choice and compare with ' + k + ' times the function.' }
      : { type: 'mc', q: 'Which function is a solution of ' + T("y'' = -" + k * k + 'y') + '?', a: T('y = \\sin(' + k + 'x)'), choices: [T('y = \\sin(' + k + 'x)'), T('y = e^{' + k + 'x}'), T('y = \\sin(' + k * k + 'x)'), T('y = ' + k + 'x^2')], sol: 'Differentiating ' + T('\\sin(' + k + 'x)') + ' twice gives ' + T('-' + k * k + '\\sin(' + k + 'x)') + '.' };
  });
  G('de.ivpc', 'Finding the constant', () => {
    const a = nz(-4, 4), x = nz(-3, 3), y = R(-9, 9), k = R(2, 5), y0 = nz(-9, 9);
    return Math.random() < .5 ? { q: 'The general solution of ' + T("y' = " + 2 * a + 'x') + ' is ' + T('y = ' + co(a) + 'x^2 + C') + '. Find ' + T('C') + ' if ' + T('y(' + x + ') = ' + y) + '.', a: y - a * x * x, sol: T(y + ' = ' + a + '(' + x + ')^2 + C') }
      : { q: 'The general solution of ' + T("y' = " + k + 'y') + ' is ' + T('y = Ce^{' + k + 'x}') + '. Find ' + T('C') + ' if ' + T('y(0) = ' + y0) + '.', a: y0, sol: T('y(0) = Ce^0 = C') };
  });
  G('de.halflife', 'Half-life', () => {
    const hl = R(2, 30), m = R(2, 4), A = R(1, 10) * 16, k = pick([0.02, 0.05, 0.1, 0.2, 0.25]);
    return Math.random() < .5 ? { q: 'A substance has a half-life of ' + hl + ' years. How many grams of a ' + A + ' g sample remain after ' + hl * m + ' years?', a: A / Math.pow(2, m), sol: 'That is ' + m + ' half-lives: ' + T(A + ' \\cdot \\left(\\tfrac12\\right)^{' + m + '}') }
      : { q: 'A quantity decays according to ' + T("y' = -" + k + 'y') + ' (time in years). Find its half-life.' + round2, a: Math.LN2 / k, tol: 0.006, sol: T('t_{1/2} = \\dfrac{\\ln 2}{k}') };
  });
  G('de.newton', "Newton's law of cooling", () => {
    const Ts = R(15, 25), T0 = R(60, 95), t = pick([5, 10, 15, 20]);
    return { q: 'A cup of coffee at ' + T0 + '°C sits in a ' + Ts + '°C room. Its temperature follows ' + T('T(t) = ' + Ts + ' + ' + (T0 - Ts) + 'e^{-0.1t}') + ' with ' + T('t') + ' in minutes. Find the temperature after ' + t + ' minutes.' + round2, a: Ts + (T0 - Ts) * Math.exp(-0.1 * t), tol: 0.006, sol: T(Ts + ' + ' + (T0 - Ts) + 'e^{-' + r2(0.1 * t) + '}') };
  });
  G('de.sep2', 'Separable initial value problems', () => {
    const [a, b, c] = pick(triples), n = R(2, 6), x = R(1, n - 1);
    return Math.random() < .5 ? { q: 'Solve ' + T("y' = \\dfrac{x}{y}") + ' with ' + T('y(0) = ' + b) + ', then find ' + T('y(' + a + ')') + '.', a: c, sol: 'Separate: ' + T('y\\,dy = x\\,dx') + ', so ' + T('y^2 = x^2 + ' + b * b) + '.' }
      : { q: 'Solve ' + T("y' = y^2") + ' with ' + T('y(0) = ' + fr(1, n)) + ', then find ' + T('y(' + x + ')') + '.', a: 1 / (n - x), show: T(ft(1, n - x)), sol: 'Separate: ' + T('-\\dfrac1y = x + C') + ', so ' + T('y = \\dfrac{1}{' + n + ' - x}') + '.' };
  });
  G('de.steady', 'Long-run behavior', () => {
    const a = R(1, 6), k = nz(-9, 9), V = R(2, 20) * 10, c = R(1, 9), r = R(2, 8);
    return Math.random() < .5 ? { q: 'Every solution of ' + T("y' + " + co(a) + 'y = ' + a * k) + ' approaches what value as ' + T('t \\to \\infty') + '?', a: k, sol: 'In the long run ' + T("y' \\to 0") + ', so ' + T(co(a) + 'y = ' + a * k) + '.' }
      : { q: 'A ' + V + ' L tank is kept full. Brine with ' + c + ' g of salt per liter flows in at ' + r + ' L/min, and the mixed solution flows out at the same rate. How many grams of salt does the tank hold in the long run?', a: c * V, sol: 'Eventually the tank matches the inflow concentration: ' + T(c + ' \\times ' + V) };
  });
  G('de.ifx', 'Integrating factors with variable coefficients', () => {
    const n = R(2, 5), a = R(1, 4);
    return Math.random() < .5 ? { q: 'Find an integrating factor for ' + T("y' + \\dfrac{" + n + '}{x}y = x') + ' on ' + T('x \\gt 0') + '.', a: 'x^' + n, show: T('x^{' + n + '}'), hint: 'Give the simplest one, with no constant in front.', sol: T('\\mu = e^{\\int ' + n + '/x\\,dx} = e^{' + n + '\\ln x} = x^{' + n + '}') }
      : { q: 'Find an integrating factor for ' + T("y' + " + 2 * a + 'xy = x') + '.', a: 'exp(' + a + '*x^2)', show: T('e^{' + co(a) + 'x^2}'), hint: 'Give the simplest one, e.g. e^(3x^2).', sol: T('\\mu = e^{\\int ' + 2 * a + 'x\\,dx} = e^{' + co(a) + 'x^2}') };
  });
  const ode2 = (p, q) => "y''" + (p ? ' ' + sgc(p) + "y'" : '') + (q ? ' ' + sgc(q) + 'y' : '');
  G('de.ivp2', 'Second-order initial value problems', () => {
    const r = nz(-4, 4); let s; do { s = nz(-4, 4); } while (s === r); const c1 = nz(-4, 4), c2 = nz(-4, 4);
    return { q: 'The solution of ' + T(ode2(-(r + s), r * s) + ' = 0') + ' has the form ' + T('y = c_1e^{' + co(r) + 'x} + c_2e^{' + co(s) + 'x}') + '. Find ' + T('c_1, c_2') + ' if ' + T('y(0) = ' + (c1 + c2)) + ' and ' + T("y'(0) = " + (r * c1 + s * c2)) + '.', a: [c1, c2], sol: 'Solve ' + T('c_1 + c_2 = ' + (c1 + c2)) + ' and ' + T(co(r) + 'c_1 ' + sgc(s) + 'c_2 = ' + (r * c1 + s * c2)) + '.' };
  });
  G('de.period', 'Simple harmonic motion', () => {
    const w = R(2, 9), per = Math.random() < .5;
    return { q: 'Solutions of ' + T("y'' + " + w * w + 'y = 0') + ' oscillate. Find the ' + (per ? 'period. ' + exactPi : 'angular frequency ' + T('\\omega') + '.'), a: per ? 2 * Math.PI / w : w, tol: per ? 0.006 : 1e-6, show: per ? T(piT(2, w)) : undefined, sol: T('y = c_1\\cos(' + w + 't) + c_2\\sin(' + w + 't)') + (per ? ', so the period is ' + T('2\\pi/\\omega') + '.' : '.') };
  });
  G('de.guess', 'Form of the particular solution', () => {
    const k = R(2, 5), ch = [T('y_p = Ae^{' + k + 'x}'), T('y_p = Ax + B'), T('y_p = A\\cos(' + k + 'x) + B\\sin(' + k + 'x)'), T('y_p = Ax^2 + Bx + C')], i = R(0, 3);
    const g = [R(2, 9) + 'e^{' + k + 'x}', poly([nz(-6, 6), R(1, 9)]), R(2, 9) + '\\sin(' + k + 'x)', poly([nz(-4, 4), 0, R(1, 9)])][i];
    return { type: 'mc', q: 'Which trial solution fits ' + T("y'' + 4y' + 5y = " + g) + ' with the method of undetermined coefficients?', a: ch[i], choices: ch, sol: 'The trial solution copies the shape of the right side, and nothing here overlaps the homogeneous solution.' };
  });
  G('de.ypconst', 'Undetermined coefficients', () => {
    let p, q, k, D; do { p = R(-5, 5); q = R(-6, 6); k = nz(-3, 3); D = k * k + p * k + q; } while (D === 0 || Math.abs(D) > 30); const A = nz(-4, 4);
    return { q: 'A particular solution of ' + T(ode2(p, q) + ' = ' + A * D + 'e^{' + co(k) + 'x}') + ' has the form ' + T('y_p = Ae^{' + co(k) + 'x}') + '. Find ' + T('A') + '.', a: A, sol: 'Substituting gives ' + T('(' + k * k + ' ' + sg(p * k) + ' ' + sg(q) + ')A = ' + A * D) + ', so ' + T(D + 'A = ' + A * D) + '.' };
  });
  G('de.resfreq', 'Resonance', () => {
    const w = R(2, 9);
    return { q: 'For which forcing frequency ' + T('\\omega \\gt 0') + ' does ' + T("y'' + " + w * w + 'y = \\cos(\\omega t)') + ' show resonance?', a: w, sol: 'Resonance happens when the forcing frequency equals the natural frequency ' + T('\\sqrt{' + w * w + '}') + '.' };
  });
  G('de.lapinv', 'Inverse Laplace transforms', () => {
    const a = R(2, 7), ch = [T('e^{' + a + 't}'), T('\\cos(' + a + 't)'), T('\\sin(' + a + 't)'), T('t')], i = R(0, 3);
    return { type: 'mc', q: 'Find the inverse Laplace transform of ' + T('F(s) = ' + [fr(1, 's - ' + a), fr('s', 's^2 + ' + a * a), fr(a, 's^2 + ' + a * a), fr(1, 's^2')][i]) + '.', a: ch[i], choices: ch, sol: 'Match the entry in the transform table.' };
  });
  G('de.lapeval', 'Laplace transforms of polynomials', () => {
    const a = nz(-5, 5), n = R(1, 3), b = nz(-6, 6);
    return { vars: ['s'], q: 'Find ' + T('\\mathcal{L}\\{' + co(a) + 't^{' + n + '} ' + sg(b) + '\\}').replace('^{1}', '') + ' as a function of ' + T('s') + '.', a: '(' + a * fact(n) + ')/s^' + (n + 1) + '+(' + b + ')/s', show: T(ft(a * fact(n), 1) === '1' ? '\\dfrac{1}{s^{' + (n + 1) + '}} ' + (b < 0 ? '-' : '+') + ' \\dfrac{' + Math.abs(b) + '}{s}' : '\\dfrac{' + a * fact(n) + '}{s^{' + (n + 1) + '}} ' + (b < 0 ? '-' : '+') + ' \\dfrac{' + Math.abs(b) + '}{s}'), hint: 'Enter an expression in s, e.g. 6/s^3 + 2/s.', sol: T('\\mathcal{L}\\{t^n\\} = \\dfrac{n!}{s^{n+1}}') + ' and ' + T('\\mathcal{L}\\{1\\} = \\dfrac1s') + '.' };
  });
  G('de.syseq', 'Classifying equilibria', () => {
    const a = R(1, 5), b = R(1, 5), ch = ['Stable node', 'Unstable node', 'Saddle', 'Stable spiral', 'Unstable spiral', 'Center'], i = R(0, 5);
    const ev = ['-' + a + ',\\; -' + (a + b), a + ',\\; ' + (a + b), '-' + a + ',\\; ' + b, '-' + a + ' \\pm ' + co(b) + 'i', a + ' \\pm ' + co(b) + 'i', '\\pm ' + co(b) + 'i'][i];
    return { type: 'mc', q: 'A linear system ' + T("\\mathbf x' = A\\mathbf x") + ' has eigenvalues ' + T('\\lambda = ' + ev) + '. What kind of equilibrium is the origin?', a: ch[i], choices: ch, sol: 'Real parts decide stability (negative is stable). Imaginary parts cause rotation. Real eigenvalues with opposite signs give a saddle.' };
  });
  G('de.sysnull', 'Equilibrium of a linear system', () => {
    let a, b, c, d; do { a = nz(-4, 4); b = nz(-4, 4); c = nz(-4, 4); d = nz(-4, 4); } while (a * d - b * c === 0); const x = R(-4, 4), y = R(-4, 4), e = -(a * x + b * y), f = -(c * x + d * y);
    return { q: 'Find the equilibrium point of ' + T("x' = " + co(a) + 'x ' + sgc(b) + 'y' + (e ? ' ' + sg(e) : '') + ",\\quad y' = " + co(c) + 'x ' + sgc(d) + 'y' + (f ? ' ' + sg(f) : '')) + '. Enter ' + T('x, y') + '.', a: [x, y], sol: 'Set both derivatives to 0 and solve the linear system.' };
  });
  G('de.euler2', "Two steps of Euler's method", () => {
    const a = pick([1, 2]), b = pick([-1, 1]), y0 = R(0, 3), hh = pick([0.1, 0.5]), f = (x, y) => a * x + b * y, y1 = y0 + hh * f(0, y0), y2 = y1 + hh * f(hh, y1);
    return { q: 'Use Euler\'s method with step ' + T('h = ' + hh) + ' to approximate ' + T('y(' + 2 * hh + ')') + ' for ' + T("y' = " + co(a) + 'x ' + sgc(b) + 'y,\\; y(0) = ' + y0) + '.', a: y2, tol: 1e-4, show: String(Math.round(y2 * 1e4) / 1e4), sol: 'Step 1: ' + T('y_1 = ' + y0 + ' + ' + hh + '(' + f(0, y0) + ') = ' + Math.round(y1 * 1e4) / 1e4) + '. Step 2 uses the slope at ' + T('(' + hh + ', ' + Math.round(y1 * 1e4) / 1e4 + ')') + '.' };
  });
  G('de.heun', 'Improved Euler (Heun) step', () => {
    const y0 = R(1, 4), hh = pick([0.1, 0.2, 0.5]), b = pick([-1, 1]), f = (x, y) => x + b * y, k1 = f(0, y0), k2 = f(hh, y0 + hh * k1), y1 = y0 + hh * (k1 + k2) / 2;
    return { q: 'Take one improved Euler (Heun) step with ' + T('h = ' + hh) + ' for ' + T("y' = x " + sgc(b) + 'y,\\; y(0) = ' + y0) + '. What is ' + T('y_1') + '?', a: y1, tol: 1e-4, show: String(Math.round(y1 * 1e4) / 1e4), sol: 'Slope at the start: ' + T('k_1 = ' + k1) + '. Slope at the predicted end: ' + T('k_2 = ' + Math.round(k2 * 1e4) / 1e4) + '. Then ' + T('y_1 = y_0 + \\tfrac{h}{2}(k_1 + k_2)') + '.' };
  });

  // =================== MORE CALCULUS (exercise types common in standard calculus texts) ===================
  G('calc1.limrat', 'Limits by algebra', () => {
    const a = R(1, 6);
    return pick([{ q: 'Find ' + T('\\displaystyle\\lim_{h\\to 0} \\dfrac{\\sqrt{' + a * a + ' + h} - ' + a + '}{h}'), a: 1 / (2 * a), show: T(fr(1, 2 * a)), sol: 'Multiply top and bottom by the conjugate ' + T('\\sqrt{' + a * a + ' + h} + ' + a) + '.' },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to ' + a + '} \\dfrac{x^2 - ' + a * a + '}{x - ' + a + '}'), a: 2 * a, sol: 'Factor the top: ' + T('(x - ' + a + ')(x + ' + a + ')') + ', then cancel.' },
      { q: 'Find ' + T('\\displaystyle\\lim_{x\\to ' + a + '} \\dfrac{x^3 - ' + a * a * a + '}{x - ' + a + '}'), a: 3 * a * a, sol: 'Factor the top: ' + T('(x - ' + a + ')(x^2 + ' + co(a) + 'x + ' + a * a + ')') + ', then cancel.' }]);
  });
  G('calc1.logdiff', 'Derivatives of logarithmic and inverse trig functions', () => {
    const a = R(2, 6), c = R(1, 9);
    return pick([{ q: 'Differentiate: ' + T('f(x) = \\tan^{-1}(' + a + 'x)'), a: a + '/(1+' + a * a + '*x^2)', show: T(fr(a, '1 + ' + a * a + 'x^2')), hint: 'Enter an expression such as 3/(1+9x^2).', sol: T("(\\tan^{-1}u)' = \\dfrac{u'}{1 + u^2}") },
      { q: 'Differentiate: ' + T('f(x) = \\ln(x^2 + ' + c + ')'), a: '2*x/(x^2+' + c + ')', show: T(fr('2x', 'x^2 + ' + c)), sol: T("(\\ln u)' = \\dfrac{u'}{u}") },
      { q: 'Use logarithmic differentiation: ' + T('f(x) = x^{x}') + ' for ' + T('x \\gt 0') + '.', a: 'x^x*(log(x)+1)', show: T('x^{x}(\\ln x + 1)'), hint: 'Use ln(x), e.g. x^x*(ln(x)+1).', sol: T('\\ln y = x\\ln x') + ', so ' + T("\\dfrac{y'}{y} = \\ln x + 1") + '.' }]);
  });
  G('calc1.mvt', 'The Mean Value Theorem', () => {
    const b = R(-5, 5), p = R(-4, 2), q = p + 2 * R(1, 3), L = R(1, 6);
    return Math.random() < .6 ? { q: 'Find the number ' + T('c') + ' that satisfies the Mean Value Theorem for ' + T('f(x) = ' + poly([1, b, 0])) + ' on ' + T('[' + p + ', ' + q + ']') + '.', a: (p + q) / 2, sol: 'Average slope: ' + T(p + q + b) + '. Solve ' + T("f'(c) = 2c " + (b ? sg(b) : '') + ' = ' + (p + q + b)) + '.' }
      : { q: 'Find the number ' + T('c') + ' that satisfies the Mean Value Theorem for ' + T('f(x) = x^3') + ' on ' + T('[0, ' + L + ']') + '.' + round2, a: L / Math.sqrt(3), tol: 0.006, show: T(fr(L, '\\sqrt3') + ' \\approx ' + r2(L / Math.sqrt(3))), sol: 'Average slope: ' + T(L * L) + '. Solve ' + T('3c^2 = ' + L * L) + ' with \\(c\\) in the interval.' };
  });
  G('calc1.inflection', 'Concavity and inflection points', () => {
    const a = pick([-2, -1, 1, 2]), hh = nz(-4, 4), c = R(-6, 6), d = R(-9, 9);
    return { q: 'Find the x-coordinate of the inflection point of ' + T('f(x) = ' + poly([a, -3 * a * hh, c, d])) + '.', a: hh, sol: T("f''(x) = " + poly([6 * a, -6 * a * hh]) + ' = 0') + ', and the concavity changes there.' };
  });
  G('calc1.newton', "Newton's method", () => {
    let N; do { N = R(3, 60); } while (Number.isInteger(Math.sqrt(N))); const x1 = Math.round(Math.sqrt(N)), x2 = x1 - (x1 * x1 - N) / (2 * x1);
    return { q: 'Use Newton\'s method on ' + T('f(x) = x^2 - ' + N) + ' with ' + T('x_1 = ' + x1) + '. Find ' + T('x_2') + '. Round to 4 decimal places.', a: x2, tol: 0.00006, show: x2.toFixed(4), sol: T("x_2 = x_1 - \\dfrac{f(x_1)}{f'(x_1)} = " + x1 + ' - ' + fr(x1 * x1 - N, 2 * x1)) };
  });
  G('calc1.netchange', 'Net change: displacement and distance', () => {
    const k = R(1, 4), m = R(1, 4), Tt = 2 * k + m, dist = Math.random() < .5;
    return { q: 'A particle moves along a line with velocity ' + T('v(t) = 2t - ' + 2 * k) + ' m/s. Find the ' + (dist ? 'total distance traveled' : 'displacement') + ' from ' + T('t = 0') + ' to ' + T('t = ' + Tt) + '.', a: dist ? k * k + (Tt - k) * (Tt - k) : Tt * Tt - 2 * k * Tt, sol: dist ? 'The velocity changes sign at ' + T('t = ' + k) + '. Add the distances on each side: ' + T(k * k + ' + ' + (Tt - k) * (Tt - k)) : T('\\displaystyle\\int_0^{' + Tt + '} v(t)\\,dt = \\left[t^2 - ' + 2 * k + 't\\right]_0^{' + Tt + '}') };
  });
  G('calc2.between', 'Areas between curves', () => {
    const k = R(1, 6), a = R(1, 4);
    return Math.random() < .5 ? { q: 'Find the area of the region enclosed by ' + T('y = x^2') + ' and ' + T('y = ' + co(k) + 'x') + '.', a: k * k * k / 6, show: T(ft(k * k * k, 6)), sol: 'The curves meet at ' + T('x = 0') + ' and ' + T('x = ' + k) + ': ' + T('\\displaystyle\\int_0^{' + k + '} (' + co(k) + 'x - x^2)\\,dx') }
      : { q: 'Find the area of the region enclosed by ' + T('y = ' + a * a + ' - x^2') + ' and the x-axis.', a: 4 * a * a * a / 3, show: T(ft(4 * a * a * a, 3)), sol: T('\\displaystyle\\int_{-' + a + '}^{' + a + '} (' + a * a + ' - x^2)\\,dx') };
  });
  G('calc2.shell', 'Volumes by cylindrical shells', () => {
    const k = R(1, 4), a = R(1, 3);
    return Math.random() < .5 ? { q: 'The region bounded by ' + T('y = ' + co(k) + 'x') + ', the x-axis and ' + T('x = ' + a) + ' is revolved about the y-axis. Find the volume. ' + exactPi, a: 2 * Math.PI * k * a * a * a / 3, tol: 0.006, show: T(piT(2 * k * a * a * a, 3)), sol: T('V = \\displaystyle\\int_0^{' + a + '} 2\\pi x(' + co(k) + 'x)\\,dx') }
      : { q: 'The region bounded by ' + T('y = x^2') + ', the x-axis and ' + T('x = ' + a) + ' is revolved about the y-axis. Find the volume. ' + exactPi, a: Math.PI * Math.pow(a, 4) / 2, tol: 0.006, show: T(piT(Math.pow(a, 4), 2)), sol: T('V = \\displaystyle\\int_0^{' + a + '} 2\\pi x \\cdot x^2\\,dx') };
  });
  G('calc2.work', 'Work', () => {
    const k = R(2, 10) * 10, d = pick([0.1, 0.2, 0.5]), D = pick([0.2, 0.3, 0.4, 0.5, 1]);
    return { q: 'A force of ' + r2(k * d) + ' N holds a spring stretched ' + d + ' m beyond its natural length. How much work, in joules, is done stretching it from its natural length to ' + D + ' m beyond?', a: k * D * D / 2, tol: 1e-6, show: String(Math.round(k * D * D / 2 * 1e4) / 1e4), sol: "Hooke's law gives " + T('k = ' + k) + ' N/m. Then ' + T('W = \\displaystyle\\int_0^{' + D + '} ' + k + 'x\\,dx') };
  });
  G('calc2.trap', 'The Trapezoidal Rule', () => {
    const a = R(1, 3), b = R(0, 5), half = Math.random() < .5, dx = half ? 0.5 : 1, f = x => a * x * x + b, xs = [0, 1, 2, 3, 4].map(i => i * dx);
    return { q: 'Use the Trapezoidal Rule with ' + T('n = 4') + ' to approximate ' + T('\\displaystyle\\int_0^{' + 4 * dx + '} (' + poly([a, 0, b]) + ')\\,dx') + '.', a: dx / 2 * (f(xs[0]) + 2 * f(xs[1]) + 2 * f(xs[2]) + 2 * f(xs[3]) + f(xs[4])), tol: 1e-6, sol: T('T_4 = \\dfrac{\\Delta x}{2}\\left[f(x_0) + 2f(x_1) + 2f(x_2) + 2f(x_3) + f(x_4)\\right]') + ' with ' + T('\\Delta x = ' + dx) + '.' };
  });
  G('calc2.seqlim', 'Limits of sequences', () => {
    const a = nz(-6, 6), c = R(1, 6), b = R(-9, 9), d = R(1, 9), k = R(1, 3);
    return pick([{ q: 'Find the limit of the sequence ' + T('a_n = ' + fr(poly([a, 0, b], 'n'), poly([c, d, 0], 'n'))) + '.', a: a / c, show: T(ft(a, c)), sol: 'Divide top and bottom by ' + T('n^2') + '.' },
      { q: 'Find the limit of the sequence ' + T('a_n = ' + fr(poly([a, b], 'n'), poly([c, 0, d], 'n'))) + '.', a: 0, sol: 'The denominator grows faster.' },
      { q: 'Find the limit of the sequence ' + T('a_n = \\left(1 + \\dfrac{' + k + '}{n}\\right)^{n}') + '.' + round2, a: Math.exp(k), tol: 0.006, show: T('e^{' + k + '} \\approx ' + r2(Math.exp(k))).replace('^{1}', ''), sol: T('\\left(1 + \\tfrac{k}{n}\\right)^n \\to e^k') }]);
  });
  G('calc2.alt', 'Absolute and conditional convergence', () => {
    const ch = ['Absolutely convergent', 'Conditionally convergent', 'Divergent'];
    const [t, i, why] = pick([['\\dfrac{(-1)^n}{n^2}', 0, 'The absolute values form a p-series with ' + T('p = 2')], ['\\dfrac{(-1)^n}{n}', 1, 'It converges by the alternating series test, but the harmonic series diverges'], ['\\dfrac{(-1)^n}{\\sqrt{n}}', 1, 'It converges by the alternating series test, but ' + T('\\sum 1/\\sqrt n') + ' diverges'],
      ['\\dfrac{(-1)^n n}{n + 1}', 2, 'The terms do not approach 0'], ['\\dfrac{(-1)^n}{n^3}', 0, 'The absolute values form a p-series with ' + T('p = 3')], ['\\dfrac{(-1)^n}{2^n}', 0, 'The absolute values form a geometric series with ' + T('r = \\tfrac12')], ['(-1)^n \\dfrac{n^2}{n^2 + 1}', 2, 'The terms do not approach 0']]);
    return { type: 'mc', q: 'Classify ' + T('\\displaystyle\\sum_{n=1}^{\\infty} ' + t) + '.', a: ch[i], choices: ch, sol: why + '.' };
  });
  G('calc2.interval', 'Interval of convergence', () => {
    const c = nz(-6, 6), r = R(2, 6);
    return { q: 'The series ' + T('\\displaystyle\\sum_{n=0}^{\\infty} \\dfrac{(x ' + sg(-c) + ')^n}{' + r + '^n}') + ' converges for ' + T('a \\lt x \\lt b') + '. Enter ' + T('a') + ', then ' + T('b') + '.', a: [c - r, c + r], show: T((c - r) + ' \\lt x \\lt ' + (c + r)), sol: 'It is geometric, so it converges when ' + T('|x ' + sg(-c) + '| \\lt ' + r) + '.' };
  });
  G('calc2.paramslope', 'Tangents to parametric curves', () => {
    const a = R(-5, 5), b = R(1, 9), t = nz(-3, 3);
    return { q: 'For the curve ' + T('x = ' + poly([1, 0, a], 't') + ',\\; y = ' + poly([1, 0, -b, 0], 't')) + ', find ' + T('\\dfrac{dy}{dx}') + ' at ' + T('t = ' + t) + '.', a: (3 * t * t - b) / (2 * t), show: T(ft(3 * t * t - b, 2 * t)), sol: T('\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = \\dfrac{3t^2 - ' + b + '}{2t}') };
  });
  G('calc2.polararea', 'Areas in polar coordinates', () => {
    const a = R(1, 5);
    return pick([{ q: 'Find the area enclosed by ' + T('r = ' + 2 * a + '\\cos\\theta') + '. ' + exactPi, a: Math.PI * a * a, tol: 0.006, show: T(piT(a * a, 1)), sol: 'This is a circle of radius ' + a + '. Or use ' + T('A = \\displaystyle\\int_{-\\pi/2}^{\\pi/2} \\tfrac12 r^2\\,d\\theta') + '.' },
      { q: 'Find the area enclosed by the cardioid ' + T('r = ' + co(a) + '(1 + \\cos\\theta)') + '. ' + exactPi, a: 1.5 * Math.PI * a * a, tol: 0.006, show: T(piT(3 * a * a, 2)), sol: T('A = \\displaystyle\\int_0^{2\\pi} \\tfrac12 r^2\\,d\\theta') + ' and ' + T('\\int_0^{2\\pi}(1 + \\cos\\theta)^2 d\\theta = 3\\pi') + '.' },
      { q: 'Find the area of one loop of the rose ' + T('r = ' + co(a) + '\\cos 2\\theta') + '. ' + exactPi, a: Math.PI * a * a / 8, tol: 0.006, show: T(piT(a * a, 8)), sol: T('A = \\displaystyle\\int_{-\\pi/4}^{\\pi/4} \\tfrac12 r^2\\,d\\theta') }]);
  });
  const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [4, 4, 7, 9], [2, 6, 3, 7], [1, 4, 8, 9], [2, 1, 2, 3]];
  G('calc3.proj', 'Scalar projections', () => {
    const [p, q, r, n] = pick(quads), b = [R(-5, 5), R(-5, 5), R(-5, 5)], d = p * b[0] + q * b[1] + r * b[2];
    return { q: 'Find the scalar projection of ' + T('\\mathbf b = ' + vec(...b)) + ' onto ' + T('\\mathbf a = ' + vec(p, q, r)) + '.', a: d / n, show: T(ft(d, n)), sol: T('\\text{comp}_{\\mathbf a}\\mathbf b = \\dfrac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf a|} = ' + fr(d, n)) };
  });
  G('calc3.linepar', 'Lines in space', () => {
    const v = [nz(-4, 4), nz(-4, 4), nz(-3, 3)], t0 = nz(-3, 3), P = [R(-5, 5), R(-5, 5), -v[2] * t0];
    return { q: 'Where does the line ' + T('x = ' + poly([v[0], P[0]], 't') + ',\\; y = ' + poly([v[1], P[1]], 't') + ',\\; z = ' + poly([v[2], P[2]], 't')) + ' cross the xy-plane? Enter ' + T('x, y') + '.', a: [P[0] + v[0] * t0, P[1] + v[1] * t0], sol: 'Set ' + T('z = 0') + ' to get ' + T('t = ' + t0) + ', then substitute.' };
  });
  G('calc3.vecfn', 'Derivatives of vector functions', () => {
    const a = nz(-5, 5), t = nz(-3, 3);
    return { q: 'Let ' + T('\\mathbf r(t) = ' + vec('t^2', co(a) + 't', 't^3')) + '. Find ' + T("\\mathbf r'(" + t + ')') + '. Enter the three components.', a: [2 * t, a, 3 * t * t], show: T(vec(2 * t, a, 3 * t * t)), sol: T("\\mathbf r'(t) = " + vec('2t', a, '3t^2')) };
  });
  G('calc3.helix', 'Arc length of a space curve', () => {
    const [a, b, c] = pick(triples);
    return { q: 'Find the length of the helix ' + T('\\mathbf r(t) = ' + vec(a + '\\cos t', a + '\\sin t', b + 't')) + ' for ' + T('0 \\le t \\le 2\\pi') + '. ' + exactPi, a: 2 * Math.PI * c, tol: 0.006, show: T(2 * c + '\\pi'), sol: T("|\\mathbf r'(t)| = \\sqrt{" + a * a + ' + ' + b * b + '} = ' + c) + ', so ' + T('L = ' + c + '\\cdot 2\\pi') + '.' };
  });
  G('calc3.speed', 'Velocity and speed', () => {
    const [a, b, c] = pick(triples), d = R(-5, 5), t = R(1, 4);
    return { q: 'A particle has position ' + T('\\mathbf r(t) = ' + vec(a + 't^2', b + 't^2', d)) + '. Find its speed at ' + T('t = ' + t) + '.', a: 2 * c * t, sol: T("\\mathbf v(t) = " + vec(2 * a + 't', 2 * b + 't', 0)) + ', and speed is ' + T('|\\mathbf v|') + '.' };
  });
  G('calc3.dbltri', 'Double integrals over general regions', () => {
    const a = R(1, 4), k = R(1, 6);
    return Math.random() < .5 ? { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{x} ' + co(k) + 'y\\,dy\\,dx') + '.', a: k * a * a * a / 6, show: T(ft(k * a * a * a, 6)), sol: 'Inner integral: ' + T(fr(k, 2) + 'x^2') + '. Then integrate in \\(x\\).' }
      : { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{x} ' + co(k) + 'xy\\,dy\\,dx') + '.', a: k * Math.pow(a, 4) / 8, show: T(ft(k * Math.pow(a, 4), 8)), sol: 'Inner integral: ' + T(fr(k, 2) + 'x^3') + '. Then integrate in \\(x\\).' };
  });
  G('calc3.spherical', 'Triple integrals in spherical coordinates', () => {
    const a = R(1, 3);
    return Math.random() < .5 ? { q: 'Evaluate ' + T('\\displaystyle\\iiint_B (x^2 + y^2 + z^2)\\,dV') + ' where ' + T('B') + ' is the ball of radius ' + a + ' centered at the origin. ' + exactPi, a: 4 * Math.PI * Math.pow(a, 5) / 5, tol: 0.006, show: T(piT(4 * Math.pow(a, 5), 5)), sol: T('\\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{\\pi}\\!\\!\\int_0^{' + a + '} \\rho^2\\cdot\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta') }
      : { q: 'Use spherical coordinates to find the volume of the region ' + T('\\rho \\le ' + a + ',\\; 0 \\le \\phi \\le \\pi/2') + '. ' + exactPi, a: 2 * Math.PI * a * a * a / 3, tol: 0.006, show: T(piT(2 * a * a * a, 3)), sol: 'It is the top half of a ball: ' + T('\\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{\\pi/2}\\!\\!\\int_0^{' + a + '} \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta') };
  });
  G('calc3.lineint2', 'Line integrals with respect to arc length', () => {
    const [p, q, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 6, 10]]), m = R(1, 3), useY = Math.random() < .5;
    return { q: 'Evaluate ' + T('\\displaystyle\\int_C ' + (useY ? 'y' : 'x') + '\\,ds') + ' where ' + T('C') + ' is the line segment from ' + pt(0, 0) + ' to ' + pt(p * m, q * m) + '.', a: (useY ? q : p) * c * m * m / 2, sol: 'Parametrize: ' + T('x = ' + p * m + 't,\\; y = ' + q * m + 't,\\; 0 \\le t \\le 1') + ', so ' + T('ds = ' + c * m + '\\,dt') + '.' };
  });
  G('calc3.flux', 'The Divergence Theorem', () => {
    const a = nz(-4, 4), b = nz(-4, 4), c = R(1, 5), w = R(1, 4), hh = R(1, 4), d = R(1, 4), Rr = R(1, 3), F = T('\\mathbf F = ' + vec(co(a) + 'x', co(b) + 'y', co(c) + 'z'));
    return Math.random() < .5 ? { q: 'Find the outward flux of ' + F + ' through the surface of the box ' + T('[0, ' + w + '] \\times [0, ' + hh + '] \\times [0, ' + d + ']') + '.', a: (a + b + c) * w * hh * d, sol: T('\\text{div}\\,\\mathbf F = ' + (a + b + c)) + ', times the volume ' + w * hh * d + '.' }
      : { q: 'Find the outward flux of ' + F + ' through the sphere of radius ' + Rr + ' centered at the origin. ' + exactPi, a: (a + b + c) * 4 * Math.PI * Rr * Rr * Rr / 3, tol: 0.006, show: T(a + b + c === 0 ? '0' : (a + b + c < 0 ? '-' : '') + piT(Math.abs(a + b + c) * 4 * Rr * Rr * Rr, 3)), sol: T('\\text{div}\\,\\mathbf F = ' + (a + b + c)) + ', times the volume ' + T('\\tfrac43\\pi(' + Rr + ')^3') + '.' };
  });

  // Extra problem types for each lesson, added to the list in the lesson's own content file.
  M.morePractice = {
    'arithmetic/place-value': ['arith.placeval', 'arith.compare', 'arith.rounddec'],
    'arithmetic/add-subtract': ['arith.addsub3', 'arith.decadd'],
    'arithmetic/multiply-divide': ['arith.mul2', 'arith.divrem'],
    'arithmetic/order-of-operations': ['arith.pemdas2'],
    'arithmetic/fractions': ['arith.mixed', 'arith.fraccmp'],
    'arithmetic/decimals-percents': ['arith.decmul', 'arith.pctconv', 'arith.discount'],
    'arithmetic/factors-primes': ['arith.primefac', 'arith.isprime'],
    'prealgebra/integers': ['prealg.intmix', 'prealg.abs'],
    'prealgebra/exponents-roots': ['prealg.negexp', 'prealg.rootest'],
    'prealgebra/ratios-proportions': ['prealg.scale', 'prealg.tip'],
    'prealgebra/variables-expressions': ['prealg.liketerms', 'prealg.distribute'],
    'prealgebra/simple-equations': ['prealg.eqfrac', 'prealg.eqword'],
    'prealgebra/scientific-notation': ['prealg.scimul'],
    'algebra1/linear-equations': ['alg1.lineardist', 'alg1.linfrac'],
    'algebra1/inequalities': ['alg1.compound', 'alg1.abseq'],
    'algebra1/graphing-lines': ['alg1.lineeq', 'alg1.perp'],
    'algebra1/systems': ['alg1.syssub', 'alg1.sysword'],
    'algebra1/exponents-polynomials': ['alg1.polyadd', 'alg1.square'],
    'algebra1/factoring': ['alg1.diffsq', 'alg1.factora'],
    'algebra1/quadratics': ['alg1.vertex', 'alg1.quadform'],
    'geometry/angles-lines': ['geom.transversal', 'geom.anglealg'],
    'geometry/triangles': ['geom.isos', 'geom.special'],
    'geometry/area-perimeter': ['geom.perim', 'geom.composite'],
    'geometry/circles': ['geom.arc', 'geom.circrev'],
    'geometry/volume': ['geom.surface', 'geom.prism'],
    'geometry/coordinate-geometry': ['geom.endpoint', 'geom.triarea'],
    'algebra2/functions': ['alg2.transform', 'alg2.domain'],
    'algebra2/complex-numbers': ['alg2.cdiv', 'alg2.ipow', 'alg2.cmod'],
    'algebra2/polynomials': ['alg2.zeros', 'alg2.endbeh'],
    'algebra2/rational-functions': ['alg2.radeq', 'alg2.rateq'],
    'algebra2/exponentials-logs': ['alg2.logprop', 'alg2.compound', 'alg2.lnsolve'],
    'algebra2/sequences-series': ['alg2.arithsum', 'alg2.geoterm', 'alg2.infgeo'],
    'trigonometry/angles-radians': ['trig.arclen', 'trig.coterminal'],
    'trigonometry/right-triangles': ['trig.ratio', 'trig.elev'],
    'trigonometry/unit-circle': ['trig.refangle', 'trig.quadrant'],
    'trigonometry/graphs': ['trig.amp'],
    'trigonometry/identities': ['trig.double', 'trig.solve'],
    'trigonometry/laws': ['trig.area', 'trig.lawcosang'],
    'precalculus/conics': ['precalc.ellipse', 'precalc.parabola'],
    'precalculus/vectors': ['precalc.vecadd', 'precalc.angle'],
    'precalculus/polar-parametric': ['precalc.topolar', 'precalc.param', 'calc2.paramslope'],
    'precalculus/matrices': ['precalc.matadd', 'linalg.inverse'],
    'precalculus/limits-preview': ['precalc.liminf', 'precalc.avgrate'],
    'calculus1/limits': ['calc1.limrat', 'calc1.liminf', 'calc1.onesided', 'calc1.cont'],
    'calculus1/derivative-definition': ['calc1.avgvel', 'calc1.slopeat'],
    'calculus1/derivative-rules': ['calc1.trigexp', 'calc1.second'],
    'calculus1/chain-rule': ['calc1.chain2', 'calc1.implicit', 'calc1.logdiff', 'calc1.related'],
    'calculus1/applications': ['calc1.absext', 'calc1.mvt', 'calc1.inflection', 'calc1.lhopital', 'calc1.linapprox', 'calc1.newton'],
    'calculus1/integrals': ['calc1.riemann', 'calc1.antitrig', 'calc2.trap'],
    'calculus1/ftc': ['calc1.ftc1', 'calc1.defint2', 'calc1.netchange', 'calc1.avgval'],
    'calculus2/substitution-parts': ['calc2.usubdef', 'calc2.partsln'],
    'calculus2/trig-partial': ['calc2.pfrac', 'calc2.trigint', 'calc2.trigsub'],
    'calculus2/applications': ['calc2.between', 'calc2.disk', 'calc2.shell', 'calc2.work', 'calc2.arclen', 'calc2.polararea'],
    'calculus2/improper': ['calc2.ptest', 'calc2.impexp'],
    'calculus2/series': ['calc2.seqlim', 'calc2.telescope', 'calc2.pseries', 'calc2.alt', 'calc2.ratio'],
    'calculus2/taylor': ['calc2.interval', 'calc2.maclaurin', 'calc2.taylorapprox'],
    'calculus3/vectors-3d': ['calc3.dist3', 'calc3.proj', 'calc3.plane', 'calc3.linepar', 'calc3.vecfn', 'calc3.helix', 'calc3.speed'],
    'calculus3/partial-derivatives': ['calc3.mixed', 'calc3.tangentplane'],
    'calculus3/gradient': ['calc3.maxrate', 'calc3.chain'],
    'calculus3/optimization': ['calc3.critpt', 'calc3.lagrange'],
    'calculus3/multiple-integrals': ['calc3.dbltri', 'calc3.polarint', 'calc3.triple', 'calc3.spherical'],
    'calculus3/vector-calculus': ['calc3.lineint2', 'calc3.lineint', 'calc3.green', 'calc3.curl', 'calc3.flux'],
    'linear-algebra/row-reduction': ['linalg.numsol', 'linalg.backsub'],
    'linear-algebra/vectors-combinations': ['linalg.orth', 'linalg.dep'],
    'linear-algebra/matrix-algebra': ['linalg.sq', 'linalg.transform'],
    'linear-algebra/determinants': ['linalg.detprop', 'linalg.areadet'],
    'linear-algebra/vector-spaces': ['linalg.rank', 'linalg.nullity', 'linalg.indep'],
    'linear-algebra/eigenvalues': ['linalg.eigprop', 'linalg.eigvec'],
    'statistics/descriptive': ['stats.rangemode', 'stats.wmean'],
    'statistics/probability': ['stats.cond', 'stats.rules'],
    'statistics/counting': ['stats.perm', 'stats.arrange', 'stats.committee'],
    'statistics/distributions': ['stats.binmean', 'stats.empirical', 'stats.xfromz'],
    'statistics/inference': ['stats.ci', 'stats.zstat', 'stats.pdecide'],
    'statistics/regression': ['stats.predict', 'stats.r2', 'stats.slope'],
    'differential-equations/introduction': ['de.verify', 'de.ivpc'],
    'differential-equations/separable': ['de.halflife', 'de.newton', 'de.sep2'],
    'differential-equations/first-order-linear': ['de.steady', 'de.ifx'],
    'differential-equations/second-order': ['de.ivp2', 'de.period'],
    'differential-equations/nonhomogeneous': ['de.guess', 'de.ypconst', 'de.resfreq'],
    'differential-equations/laplace': ['de.lapinv', 'de.lapeval'],
    'differential-equations/systems': ['de.syseq', 'de.sysnull'],
    'differential-equations/numerical': ['de.euler2', 'de.heun']
  };
  // Every problem type for a lesson: the ones named in its content file, then the extras above.
  M.lessonGens = (c, l) => [...new Set((l.practice || []).concat(M.morePractice[c.id + '/' + l.id] || []))].filter(id => M.gens[id]);
})();
