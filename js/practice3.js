/* Problem types for the calculus textbook sections that had none. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, R = M.rint, nz = M.nz, pick = M.pick, G = M.gen;
  const T = s => '\\(' + s + '\\)';
  const sg = n => (n < 0 ? '- ' + (-n) : '+ ' + n);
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
  const r2 = x => Math.round(x * 100) / 100;
  const round2 = ' Round to 2 decimal places.';
  const fr = (n, d) => '\\dfrac{' + n + '}{' + d + '}';
  const ft = (n, d) => M.fracTex(n, d);
  const vec = (...a) => '\\langle ' + a.join(', ') + ' \\rangle';
  const pt = (...a) => T('(' + a.join(', ') + ')');
  const piT = (n, d) => { const g = M.gcd(n, d); n /= g; d /= g; return (d === 1 ? co(n) + '\\pi' : '\\dfrac{' + (n === 1 ? '' : n) + '\\pi}{' + d + '}'); };
  const exactPi = 'Give an exact answer using pi, or round to 2 decimal places.';
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
  const fx = v => (v ? '(x ' + sg(-v) + ')' : 'x');
  const lim0 = '\\displaystyle\\lim_{(x,y)\\to(0,0)} ';

  // =================== CALCULUS I ===================
  G('calc1.epsdelta', 'The precise definition of a limit', () => {
    let a, b, c; do { a = R(2, 6); b = R(-9, 9); c = nz(-3, 3); } while (a * c + b === 0); const e = pick([1, 5, 10, 50]), eps = e / 100;
    return { q: 'Let ' + T('f(x) = ' + poly([a, b])) + '. Find the largest ' + T('\\delta') + ' such that ' + T('|f(x) ' + sg(-(a * c + b)) + '| \\lt ' + eps) + ' whenever ' + T('0 \\lt |x ' + sg(-c) + '| \\lt \\delta') + '.', a: eps / a, tol: 1e-7, show: T(ft(e, 100 * a)), hint: 'Enter a fraction or a decimal.', sol: T('|f(x) ' + sg(-(a * c + b)) + '| = ' + a + '|x ' + sg(-c) + '|') + ', so ' + T('\\delta = \\varepsilon / ' + a) + '.' };
  });
  G('calc1.motion', 'Motion along a line', () => {
    const p = R(1, 3), q = p + 2 * R(1, 2), c = R(0, 6), s = T('s(t) = ' + poly([1, -1.5 * (p + q), 3 * p * q, 0], 't')), v = T("v(t) = s'(t) = " + poly([3, -3 * (p + q), 3 * p * q], 't'));
    return pick([{ type: 'set', q: 'A particle moves along a line with position ' + s + ' meters after ' + T('t') + ' seconds. At what times is the particle at rest?', a: [p, q], hint: 'Enter both times, separated by a comma.', sol: v + T(' = 3(t - ' + p + ')(t - ' + q + ')') },
      { q: 'A particle moves along a line with position ' + s + ' meters after ' + T('t') + ' seconds. Find its velocity at ' + T('t = ' + c) + '.', a: 3 * (c - p) * (c - q), sol: v },
      { q: 'A particle moves along a line with position ' + s + ' meters after ' + T('t') + ' seconds. Find its acceleration at ' + T('t = ' + c) + '.', a: 6 * c - 3 * (p + q), sol: T("a(t) = s''(t) = " + poly([6, -3 * (p + q)], 't')) }]);
  });
  G('calc1.hyper', 'Hyperbolic functions', () => {
    const a = R(2, 6), b = R(2, 5), k = R(2, 5);
    return pick([{ q: 'Let ' + T('f(x) = ' + a + '\\sinh(' + b + 'x)') + '. Find ' + T("f'(0)") + '.', a: a * b, sol: T("f'(x) = " + a * b + '\\cosh(' + b + 'x)') + ' and ' + T('\\cosh 0 = 1') + '.' },
      { q: 'Let ' + T('f(x) = \\cosh(' + a + 'x)') + '. Find ' + T("f''(0)") + '.', a: a * a, sol: T("f''(x) = " + a * a + '\\cosh(' + a + 'x)') },
      { q: 'Find the exact value of ' + T('\\cosh(\\ln ' + k + ')') + '.', a: (k * k + 1) / (2 * k), show: T(ft(k * k + 1, 2 * k)), hint: 'Enter a fraction.', sol: T('\\cosh x = \\dfrac{e^x + e^{-x}}{2} = \\dfrac{' + k + ' + 1/' + k + '}{2}') },
      { q: 'Find the exact value of ' + T('\\sinh(\\ln ' + k + ')') + '.', a: (k * k - 1) / (2 * k), show: T(ft(k * k - 1, 2 * k)), hint: 'Enter a fraction.', sol: T('\\sinh x = \\dfrac{e^x - e^{-x}}{2} = \\dfrac{' + k + ' - 1/' + k + '}{2}') },
      { q: 'Find the exact value of ' + T('\\tanh(\\ln ' + k + ')') + '.', a: (k * k - 1) / (k * k + 1), show: T(ft(k * k - 1, k * k + 1)), hint: 'Enter a fraction.', sol: T('\\tanh x = \\dfrac{e^x - e^{-x}}{e^x + e^{-x}}') + '. Multiply top and bottom by ' + T('e^x = ' + k) + '.' }]);
  });
  G('calc1.incdec', 'Intervals of increase and decrease', () => {
    const s = pick([1, -1]), p = R(-4, 2), q = p + R(1, 5), d = R(-9, 9);
    return { q: 'On what interval is ' + T('f(x) = ' + poly([2 * s, -3 * s * (p + q), 6 * s * p * q, d])) + ' ' + (s > 0 ? 'decreasing' : 'increasing') + '? Enter the two endpoints, smaller first.', a: [p, q], show: T('(' + p + ', ' + q + ')'), sol: T("f'(x) = " + 6 * s + fx(p) + fx(q)) + ', which is ' + (s > 0 ? 'negative' : 'positive') + ' between the two critical numbers.' };
  });
  G('calc1.slant', 'Slant asymptotes', () => {
    let a, b, c, d; do { a = R(1, 3); d = nz(-4, 4); b = R(-6, 6); c = R(-9, 9); } while (a * d * d + b * d + c === 0);
    return { q: 'The graph of ' + T('y = ' + fr(poly([a, b, c]), 'x ' + sg(-d))) + ' has a slant asymptote ' + T('y = mx + k') + '. Enter ' + T('m') + ', then ' + T('k') + '.', a: [a, b + a * d], show: T('y = ' + poly([a, b + a * d])), sol: 'Divide: the quotient is ' + T(poly([a, b + a * d])) + ' and the remainder over ' + T('x ' + sg(-d)) + ' goes to 0.' };
  });
  G('calc1.defprop', 'Properties of the definite integral', () => {
    const A = R(4, 15), B = R(-5, 9), m = R(2, 4), n = R(2, 4), r = R(1, 5), s = R(1, 5);
    return pick([{ q: 'If ' + T('\\displaystyle\\int_0^5 f(x)\\,dx = ' + A) + ' and ' + T('\\displaystyle\\int_0^2 f(x)\\,dx = ' + B) + ', find ' + T('\\displaystyle\\int_2^5 f(x)\\,dx') + '.', a: A - B, sol: T('\\displaystyle\\int_0^5 = \\int_0^2 + \\int_2^5') },
      { q: 'If ' + T('\\displaystyle\\int_1^4 f(x)\\,dx = ' + A) + ' and ' + T('\\displaystyle\\int_1^4 g(x)\\,dx = ' + B) + ', find ' + T('\\displaystyle\\int_1^4 [' + m + 'f(x) - ' + n + 'g(x)]\\,dx') + '.', a: m * A - n * B, sol: T(m + '(' + A + ') - ' + n + '(' + B + ')') },
      { q: 'If ' + T('\\displaystyle\\int_2^7 f(x)\\,dx = ' + A) + ', find ' + T('\\displaystyle\\int_7^2 f(x)\\,dx') + '.', a: -A, sol: 'Switching the limits changes the sign.' },
      { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + r + '} \\sqrt{' + r * r + ' - x^2}\\,dx') + ' by interpreting it as an area. ' + exactPi, a: Math.PI * r * r / 4, tol: 0.006, show: T(piT(r * r, 4)), sol: 'The region is a quarter of a disk of radius ' + r + '.' },
      { q: 'Evaluate ' + T('\\displaystyle\\int_{-' + r + '}^{' + s + '} |x|\\,dx') + ' by interpreting it as an area.', a: (r * r + s * s) / 2, sol: 'Two triangles: ' + T(ft(r * r, 2) + ' + ' + ft(s * s, 2)) }]);
  });

  // =================== CALCULUS II ===================
  G('calc2.washer', 'Volumes by washers', () => {
    const k = R(1, 3), reg = 'The region enclosed by ' + T('y = ' + co(k) + 'x') + ' and ' + T('y = x^2');
    return Math.random() < .5 ? { q: reg + ' is revolved about the x-axis. Find the volume. ' + exactPi, a: 2 * Math.PI * Math.pow(k, 5) / 15, tol: 0.006, show: T(piT(2 * Math.pow(k, 5), 15)), sol: T('V = \\displaystyle\\int_0^{' + k + '} \\pi\\left[(' + co(k) + 'x)^2 - (x^2)^2\\right]dx') }
      : { q: reg + ' is revolved about the y-axis. Find the volume. ' + exactPi, a: Math.PI * Math.pow(k, 4) / 6, tol: 0.006, show: T(piT(Math.pow(k, 4), 6)), sol: 'Shells: ' + T('V = \\displaystyle\\int_0^{' + k + '} 2\\pi x(' + co(k) + 'x - x^2)\\,dx') + '. Washers in \\(y\\) give the same value.' };
  });
  G('calc2.strategy', 'Strategy for integration', () => {
    const a = R(2, 6), ch = ['Substitution', 'Integration by parts', 'Partial fractions', 'Trigonometric substitution'];
    const [f, i, why] = pick([['x e^{x^2}', 0, 'Let \\(u = x^2\\); its derivative is a multiple of the other factor'], ['x e^{' + a + 'x}', 1, 'A polynomial times an exponential'], ['\\dfrac{1}{x^2 - ' + a * a + '}', 2, 'The denominator factors as \\((x - ' + a + ')(x + ' + a + ')\\)'],
      ['\\sqrt{' + a * a + ' - x^2}', 3, 'Let \\(x = ' + a + '\\sin\\theta\\)'], ['x\\cos(' + a + 'x)', 1, 'A polynomial times a trig function'], ['\\ln x', 1, 'Take \\(u = \\ln x\\) and \\(dv = dx\\)'], ['\\dfrac{x}{x^2 + ' + a * a + '}', 0, 'Let \\(u = x^2 + ' + a * a + '\\)'],
      ['\\dfrac{1}{(x - 1)(x + ' + a + ')}', 2, 'A rational function with distinct linear factors'], ['\\dfrac{1}{(x^2 + ' + a * a + ')^{3/2}}', 3, 'Let \\(x = ' + a + '\\tan\\theta\\)'], ['\\sin^3 x\\cos x', 0, 'Let \\(u = \\sin x\\)'], ['x^2 e^{x}', 1, 'A polynomial times an exponential; use parts twice'], ['\\dfrac{\\ln x}{x}', 0, 'Let \\(u = \\ln x\\)']]);
    return { type: 'mc', q: 'Which technique is the best first step for ' + T('\\displaystyle\\int ' + f + '\\,dx') + '?', a: ch[i], choices: ch, sol: why + '.' };
  });
  G('calc2.simpson', "Simpson's Rule", () => {
    const c = R(1, 6), dx = pick([0.5, 1]), f = x => c / x, x = [0, 1, 2, 3, 4].map(i => 1 + i * dx), S = dx / 3 * (f(x[0]) + 4 * f(x[1]) + 2 * f(x[2]) + 4 * f(x[3]) + f(x[4]));
    return { q: "Use Simpson's Rule with " + T('n = 4') + ' to approximate ' + T('\\displaystyle\\int_1^{' + (1 + 4 * dx) + '} \\dfrac{' + c + '}{x}\\,dx') + '. Round to 4 decimal places.', a: S, tol: 0.00006, show: S.toFixed(4), sol: T('S_4 = \\dfrac{\\Delta x}{3}\\left[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + f(x_4)\\right]') + ' with ' + T('\\Delta x = ' + dx) + '.' };
  });
  G('calc2.surface', 'Area of a surface of revolution', () => {
    const [p, q, c] = pick(triples), m = R(1, 2), r = R(2, 6), a = R(0, r - 1), b = R(a + 1, r);
    return Math.random() < .5 ? { q: 'The line ' + T('y = ' + fr(p, q) + 'x') + ' for ' + T('0 \\le x \\le ' + q * m) + ' is revolved about the x-axis. Find the area of the surface. ' + exactPi, a: Math.PI * p * c * m * m, tol: 0.006, show: T(p * c * m * m + '\\pi'), sol: T('S = \\displaystyle\\int_0^{' + q * m + '} 2\\pi y\\sqrt{1 + (y\')^2}\\,dx') + ' with ' + T('\\sqrt{1 + (y\')^2} = ' + fr(c, q)) + '.' }
      : { q: 'The curve ' + T('y = \\sqrt{' + r * r + ' - x^2}') + ' for ' + T(a + ' \\le x \\le ' + b) + ' is revolved about the x-axis. Find the area of the surface. ' + exactPi, a: 2 * Math.PI * r * (b - a), tol: 0.006, show: T(2 * r * (b - a) + '\\pi'), sol: 'Here ' + T('y\\sqrt{1 + (y\')^2} = ' + r) + ', so ' + T('S = \\displaystyle\\int_{' + a + '}^{' + b + '} 2\\pi(' + r + ')\\,dx') + '.' };
  });
  G('calc2.centroid', 'Centroids and hydrostatic force', () => {
    const a = R(1, 4), w = R(2, 8), hh = R(1, 5);
    return Math.random() < .5 ? { q: 'Find the centroid of the region bounded by ' + T('y = x^2') + ', the x-axis and ' + T('x = ' + a) + '. Enter ' + T('\\bar x') + ', then ' + T('\\bar y') + '.', a: [3 * a / 4, 3 * a * a / 10], show: T('\\left(' + ft(3 * a, 4) + ', ' + ft(3 * a * a, 10) + '\\right)'), sol: 'The area is ' + T(ft(a * a * a, 3)) + '. Then ' + T('\\bar x = \\dfrac1A\\displaystyle\\int_0^{' + a + '} x\\cdot x^2\\,dx') + ' and ' + T('\\bar y = \\dfrac1A\\displaystyle\\int_0^{' + a + '} \\tfrac12 (x^2)^2\\,dx') + '.' }
      : { q: 'A vertical rectangular plate ' + w + ' m wide and ' + hh + ' m tall is submerged in water with its top edge at the surface. Find the hydrostatic force on one side, in newtons. Use ' + T('\\rho g = 9800\\ \\text{N/m}^3') + '.', a: 4900 * w * hh * hh, sol: T('F = \\displaystyle\\int_0^{' + hh + '} 9800\\,y\\,(' + w + ')\\,dy') };
  });
  G('calc2.surplus', 'Consumer surplus', () => {
    const A = R(15, 40) * 10, B = pick([0.1, 0.2, 0.5, 1]), X = R(2, 10) * 10;
    return { q: 'The demand function for a product is ' + T('p = ' + A + ' - ' + co(B) + 'x') + ' dollars. Find the consumer surplus when the sales level is ' + X + '.', a: B * X * X / 2, tol: 1e-6, sol: 'The price at that level is ' + T('P = ' + r2(A - B * X)) + '. Then ' + T('\\displaystyle\\int_0^{' + X + '} [p(x) - P]\\,dx') + '.' };
  });
  G('calc2.prob', 'Probability density functions', () => {
    const a = R(2, 5), b = R(1, a - 1), mu = pick([2, 4, 5, 10]), t = R(1, 12), dens = T('f(x) = ' + ft(2, a * a) + 'x') + ' for ' + T('0 \\le x \\le ' + a) + ' and 0 elsewhere';
    return pick([{ q: 'Find the constant ' + T('c') + ' that makes ' + T('f(x) = cx^2') + ' for ' + T('0 \\le x \\le ' + a) + ' (and 0 elsewhere) a probability density function.', a: 3 / (a * a * a), tol: 1e-7, show: T(ft(3, a * a * a)), hint: 'Enter a fraction.', sol: 'The total area must be 1: ' + T('c\\cdot' + ft(a * a * a, 3) + ' = 1') },
      { q: 'A random variable has density ' + dens + '. Find ' + T('P(X \\le ' + b + ')') + '.', a: b * b / (a * a), tol: 1e-7, show: T(ft(b * b, a * a)), hint: 'Enter a fraction.', sol: T('\\displaystyle\\int_0^{' + b + '} f(x)\\,dx') },
      { q: 'A random variable has density ' + dens + '. Find its mean.', a: 2 * a / 3, tol: 1e-7, show: T(ft(2 * a, 3)), hint: 'Enter a fraction.', sol: T('\\mu = \\displaystyle\\int_0^{' + a + '} x f(x)\\,dx') },
      { q: 'The waiting time at a counter is exponentially distributed with mean ' + mu + ' minutes. Find the probability of waiting more than ' + t + ' minutes. Round to 3 decimal places.', a: Math.exp(-t / mu), tol: 0.0006, show: Math.exp(-t / mu).toFixed(3), sol: T('P(T \\gt t) = \\displaystyle\\int_t^{\\infty} \\tfrac1\\mu e^{-x/\\mu}\\,dx = e^{-t/\\mu}') }]);
  });
  G('calc2.predprey', 'Predator-prey equilibrium', () => {
    const Rs = pick([100, 200, 500, 1000]), Ws = pick([20, 40, 50, 80]), b = pick([0.001, 0.002, 0.0005]), d = pick([0.00002, 0.00005, 0.0001]), f = x => String(parseFloat(x.toPrecision(6)));
    return { q: 'Rabbits ' + T('R') + ' and wolves ' + T('W') + ' satisfy ' + T('\\dfrac{dR}{dt} = ' + f(b * Ws) + 'R - ' + f(b) + 'RW') + ' and ' + T('\\dfrac{dW}{dt} = -' + f(d * Rs) + 'W + ' + f(d) + 'RW') + '. Find the equilibrium with both populations nonzero. Enter ' + T('R') + ', then ' + T('W') + '.', a: [Rs, Ws], tol: 1e-3, sol: 'Set both derivatives to 0: ' + T('W = ' + f(b * Ws) + '/' + f(b)) + ' and ' + T('R = ' + f(d * Rs) + '/' + f(d)) + '.' };
  });
  G('calc2.paramlen', 'Arc length of parametric curves', () => {
    const [p, q, c] = pick(triples), a = R(1, 5), Tt = R(1, 3), L3 = 2 * (Math.pow(1 + Tt * Tt, 1.5) - 1), L2 = Math.SQRT2 * (Math.exp(Tt) - 1);
    return pick([{ q: 'Find the length of the curve ' + T('x = ' + poly([p, a], 't') + ',\\; y = ' + poly([q, -a], 't')) + ' for ' + T('0 \\le t \\le ' + Tt) + '.', a: c * Tt, sol: T('\\sqrt{(dx/dt)^2 + (dy/dt)^2} = \\sqrt{' + p * p + ' + ' + q * q + '} = ' + c) },
      { q: 'Find the length of the curve ' + T('x = e^t\\cos t,\\; y = e^t\\sin t') + ' for ' + T('0 \\le t \\le ' + Tt) + '.' + round2, a: L2, tol: 0.006, show: T('\\sqrt2\\,(e^{' + Tt + '} - 1) \\approx ' + r2(L2)).replace('^{1}', ''), sol: T('(dx/dt)^2 + (dy/dt)^2 = 2e^{2t}') },
      { q: 'Find the length of the curve ' + T('x = 3t^2,\\; y = 2t^3') + ' for ' + T('0 \\le t \\le ' + Tt) + '.' + round2, a: L3, tol: 0.006, show: T('2\\left(' + (1 + Tt * Tt) + '^{3/2} - 1\\right) \\approx ' + r2(L3)), sol: T('\\sqrt{36t^2 + 36t^4} = 6t\\sqrt{1 + t^2}') },
      { q: 'Find the total length of the astroid ' + T('x = ' + co(a) + '\\cos^3 t,\\; y = ' + co(a) + '\\sin^3 t') + ' for ' + T('0 \\le t \\le 2\\pi') + '.', a: 6 * a, sol: 'One quarter has length ' + T('\\displaystyle\\int_0^{\\pi/2} ' + 3 * a + '\\sin t\\cos t\\,dt = ' + ft(3 * a, 2)) + '.' }]);
  });
  G('calc2.conicpolar', 'Conic sections in polar coordinates', () => {
    const kind = R(0, 2), b = R(2, 4), c = kind === 0 ? R(1, b - 1) : kind === 1 ? b : b + R(1, 3), n = R(2, 12), ch = ['Ellipse', 'Parabola', 'Hyperbola'];
    return { type: 'mc', q: 'Identify the conic ' + T('r = ' + fr(n, b + ' ' + pick(['+', '-']) + ' ' + co(c) + pick(['\\cos\\theta', '\\sin\\theta']))) + '.', a: ch[kind], choices: ch, sol: 'Divide top and bottom by ' + b + '. The eccentricity is ' + T('e = ' + ft(c, b)) + ', and ' + ['\\(e \\lt 1\\)', '\\(e = 1\\)', '\\(e \\gt 1\\)'][kind] + '.' };
  });
  G('calc2.testseries', 'Strategy for testing series', () => {
    const a = R(2, 6), b = a + R(1, 4), ch = ['Converges', 'Diverges'], S = t => T('\\displaystyle\\sum_{n=1}^{\\infty} ' + t);
    const [t, i, why] = pick([[fr('n^2', 'n^3 + ' + a), 1, 'Limit comparison with the harmonic series'], [fr('n + ' + a, 'n^3 + ' + b), 0, 'Limit comparison with ' + T('\\sum 1/n^2')], [fr(a + '^n', 'n!'), 0, 'Ratio test: the ratio goes to 0'], [fr('n!', a + '^n'), 1, 'Ratio test: the ratio goes to infinity'],
      [fr(a + 'n + 1', b + 'n + 2'), 1, 'Test for divergence: the terms approach ' + T(ft(a, b))], [fr('(-1)^n', 'n + ' + a), 0, 'Alternating series test'], ['\\left(' + fr(a, b) + '\\right)^{n}', 0, 'Geometric with ' + T('|r| \\lt 1')], ['\\left(' + fr(b, a) + '\\right)^{n}', 1, 'Geometric with ' + T('|r| \\gt 1')],
      [fr(1, 'n\\sqrt{n}'), 0, 'p-series with ' + T('p = \\tfrac32')], [fr(1, '\\sqrt{n + ' + a + '}'), 1, 'Limit comparison with the p-series ' + T('p = \\tfrac12')], [fr('n', 'e^{n}'), 0, 'Ratio test: the ratio goes to ' + T('1/e')], [fr(1, '(n + 1)\\ln(n + 1)'), 1, 'Integral test'], [fr('n^{' + a + '}', a + '^{n}'), 0, 'Ratio test: the ratio goes to ' + T(ft(1, a))]]);
    return { type: 'mc', q: 'Does ' + S(t) + ' converge or diverge?', a: ch[i], choices: ch, sol: why + '.' };
  });
  G('calc2.powerrep', 'Functions as power series', () => {
    const a = R(2, 4), n = R(2, 4), m = R(3, 9), k = R(2, 7), o = pick([3, 5, 7, 9]);
    return pick([{ q: 'Find the coefficient of ' + T('x^{' + n + '}') + ' in the power series for ' + T(fr(1, '1 + ' + a + 'x')) + ' centered at 0.', a: Math.pow(-a, n), sol: T(fr(1, '1 - u') + ' = \\sum u^n') + ' with ' + T('u = -' + a + 'x') + '.' },
      { q: 'Find the coefficient of ' + T('x^{' + m + '}') + ' in the power series for ' + T(fr(1, '(1 - x)^2')) + ' centered at 0.', a: m + 1, sol: 'Differentiate ' + T(fr(1, '1 - x') + ' = \\sum x^n') + ' to get ' + T('\\sum (n + 1)x^n') + '.' },
      { q: 'Find the coefficient of ' + T('x^{' + k + '}') + ' in the power series for ' + T('\\ln(1 + x)') + ' centered at 0.', a: (k % 2 ? 1 : -1) / k, tol: 1e-7, show: T(ft(k % 2 ? 1 : -1, k)), hint: 'Enter a fraction.', sol: 'Integrate ' + T(fr(1, '1 + x') + ' = \\sum (-1)^n x^n') + ' to get ' + T('\\sum (-1)^{n-1}\\dfrac{x^n}{n}') + '.' },
      { q: 'Find the coefficient of ' + T('x^{' + o + '}') + ' in the power series for ' + T('\\tan^{-1} x') + ' centered at 0.', a: ((o - 1) / 2 % 2 ? -1 : 1) / o, tol: 1e-7, show: T(ft((o - 1) / 2 % 2 ? -1 : 1, o)), hint: 'Enter a fraction.', sol: 'Integrate ' + T(fr(1, '1 + x^2') + ' = \\sum (-1)^n x^{2n}') + ' to get ' + T('\\sum (-1)^n\\dfrac{x^{2n+1}}{2n+1}') + '.' },
      { q: 'Find the radius of convergence of the power series for ' + T(fr(1, a + ' - x')) + ' centered at 0.', a: a, sol: T(fr(1, a + ' - x') + ' = ' + fr(1, a) + '\\cdot' + fr(1, '1 - x/' + a)) + ', which converges when ' + T('|x| \\lt ' + a) + '.' }]);
  });

  // =================== CALCULUS III ===================
  G('calc3.quadric', 'Quadric surfaces', () => {
    const a = R(2, 5), b = R(2, 5), c = R(2, 5);
    const all = [['\\dfrac{x^2}{' + a * a + '} + \\dfrac{y^2}{' + b * b + '} + \\dfrac{z^2}{' + c * c + '} = 1', 'Ellipsoid'], ['z = ' + a + 'x^2 + ' + b + 'y^2', 'Elliptic paraboloid'], ['z = ' + a + 'x^2 - ' + b + 'y^2', 'Hyperbolic paraboloid'],
      ['x^2 + y^2 - z^2 = ' + c, 'Hyperboloid of one sheet'], ['-x^2 - y^2 + z^2 = ' + c, 'Hyperboloid of two sheets'], ['z^2 = ' + a + 'x^2 + ' + b + 'y^2', 'Cone'], ['x^2 + y^2 = ' + c * c, 'Cylinder']];
    const i = R(0, 6), others = shuffle(all.filter((_, j) => j !== i)).slice(0, 4).map(x => x[1]);
    return { type: 'mc', q: 'Identify the surface ' + T(all[i][0]) + '.', a: all[i][1], choices: [all[i][1]].concat(others), sol: 'Look at the traces in planes parallel to the coordinate planes.' };
  });
  G('calc3.veclim', 'Limits of vector functions', () => {
    const a = R(2, 5), b = R(2, 7), c = nz(-6, 6);
    return { q: 'Find ' + T('\\displaystyle\\lim_{t\\to 0} ' + vec('e^{' + a + 't}', fr('\\sin ' + b + 't', 't'), poly([1, 0, c], 't'))) + '. Enter the three components.', a: [1, b, c], show: T(vec(1, b, c)), sol: 'Take the limit of each component. ' + T('\\dfrac{\\sin ' + b + 't}{t} \\to ' + b) + '.' };
  });
  G('calc3.vecint', 'Integrals of vector functions', () => {
    const a = nz(-4, 4), b = nz(-3, 3), c = nz(-6, 6), Tt = R(1, 3);
    return { q: 'Evaluate ' + T('\\displaystyle\\int_0^{' + Tt + '} ' + vec(co(2 * a) + 't', co(3 * b) + 't^2', c) + '\\,dt') + '. Enter the three components.', a: [a * Tt * Tt, b * Tt * Tt * Tt, c * Tt], show: T(vec(a * Tt * Tt, b * Tt * Tt * Tt, c * Tt)), sol: 'Integrate each component: ' + T(vec(co(a) + 't^2', co(b) + 't^3', co(c) + 't')) + ' from 0 to ' + Tt + '.' };
  });
  G('calc3.curv', 'Curvature', () => {
    const a = R(1, 4), b = R(1, 4), r = R(2, 9), k = R(1, 5);
    return pick([{ q: 'Find the curvature of the helix ' + T('\\mathbf r(t) = ' + vec(co(a) + '\\cos t', co(a) + '\\sin t', co(b) + 't')) + '.', a: a / (a * a + b * b), tol: 1e-7, show: T(ft(a, a * a + b * b)), hint: 'Enter a fraction.', sol: T("\\kappa = \\dfrac{|\\mathbf r' \\times \\mathbf r''|}{|\\mathbf r'|^3} = \\dfrac{a}{a^2 + b^2}") },
      { q: 'Find the curvature of the circle ' + T('x^2 + y^2 = ' + r * r) + '.', a: 1 / r, tol: 1e-7, show: T(ft(1, r)), hint: 'Enter a fraction.', sol: 'A circle of radius ' + T('a') + ' has curvature ' + T('1/a') + '.' },
      { q: 'Find the curvature of the parabola ' + T('y = ' + co(k) + 'x^2') + ' at its vertex.', a: 2 * k, sol: T("\\kappa = \\dfrac{|y''|}{(1 + (y')^2)^{3/2}}") + ' with ' + T("y'(0) = 0") + ' and ' + T("y'' = " + 2 * k) + '.' }]);
  });
  G('calc3.accel', 'Acceleration and projectiles', () => {
    const a = nz(-3, 3), b = nz(-4, 4), v = [R(-5, 5), R(-5, 5), R(-5, 5)], Tt = R(1, 3), v0 = pick([14, 28, 42, 49, 98]);
    return pick([{ q: 'A particle has acceleration ' + T('\\mathbf a(t) = ' + vec(co(6 * a) + 't', 2 * b, 0)) + ' and initial velocity ' + T('\\mathbf v(0) = ' + vec(...v)) + '. Find ' + T('\\mathbf v(' + Tt + ')') + '. Enter the three components.', a: [3 * a * Tt * Tt + v[0], 2 * b * Tt + v[1], v[2]], show: T(vec(3 * a * Tt * Tt + v[0], 2 * b * Tt + v[1], v[2])), sol: T('\\mathbf v(t) = \\mathbf v(0) + \\displaystyle\\int_0^t \\mathbf a(u)\\,du') },
      { q: 'A projectile is fired from the ground at ' + T('45^\\circ') + ' with speed ' + v0 + ' m/s. Find its range in meters. Use ' + T('g = 9.8\\ \\text{m/s}^2') + '.', a: v0 * v0 / 9.8, tol: 0.006, show: String(r2(v0 * v0 / 9.8)), sol: T('\\text{range} = \\dfrac{v_0^2\\sin 2\\alpha}{g}') },
      { q: 'A projectile is fired from the ground at ' + T('30^\\circ') + ' with speed ' + v0 + ' m/s. Find its maximum height in meters. Use ' + T('g = 9.8\\ \\text{m/s}^2') + '.', a: v0 * v0 / 78.4, tol: 0.006, show: String(r2(v0 * v0 / 78.4)), sol: T('h = \\dfrac{(v_0\\sin\\alpha)^2}{2g}') }]);
  });
  G('calc3.level', 'Level curves', () => {
    const a = R(2, 5), b = nz(-5, 5), r = R(2, 6), ch = ['Circles', 'Ellipses that are not circles', 'Lines', 'Parabolas', 'Hyperbolas'];
    const [f, i, why] = pick([['x^2 + y^2', 0, T('x^2 + y^2 = k')], [co(a) + 'x ' + sgc(b) + 'y', 2, 'Each level curve is a line with the same slope'], ['y - ' + a + 'x^2', 3, T('y = ' + a + 'x^2 + k')], ['x^2 - y^2', 4, T('x^2 - y^2 = k')],
      [a * a + 'x^2 + y^2', 1, T(a * a + 'x^2 + y^2 = k')], ['xy', 4, T('y = k/x')], ['\\sqrt{' + r * r + ' - x^2 - y^2}', 0, T('x^2 + y^2 = ' + r * r + ' - k^2')], ['e^{x ' + sgc(b) + 'y}', 2, T('x ' + sgc(b) + 'y = \\ln k')]]);
    return { type: 'mc', q: 'What shape are the level curves ' + T('f(x, y) = k') + ' of ' + T('f(x, y) = ' + f) + ' (for values of ' + T('k \\ne 0') + ' that give a curve)?', a: ch[i], choices: ch, sol: why + '.' };
  });
  G('calc3.lim2', 'Limits of functions of two variables', () => {
    const a = R(2, 6), p = nz(-3, 3), q = nz(-3, 3), ch = [T('0'), T('1'), T('2'), 'Does not exist'];
    if (Math.random() < .3) return { q: 'Find ' + T('\\displaystyle\\lim_{(x,y)\\to(' + p + ',' + q + ')} (x^2y + ' + a + 'x)') + '.', a: p * p * q + a * p, sol: 'The function is a polynomial, so it is continuous. Substitute.' };
    const [f, i, why] = pick([[fr(co(a) + 'xy', 'x^2 + y^2'), 3, 'Along \\(y = 0\\) the limit is 0, but along \\(y = x\\) it is ' + T(ft(a, 2))], [fr('x^2 - y^2', 'x^2 + y^2'), 3, 'Along \\(y = 0\\) the limit is 1, but along \\(x = 0\\) it is \\(-1\\)'], [fr(co(a) + 'x^2y', 'x^2 + y^2'), 0, 'Squeeze: ' + T('\\left|\\dfrac{x^2y}{x^2 + y^2}\\right| \\le |y|')],
      [fr('\\sin(x^2 + y^2)', 'x^2 + y^2'), 1, 'With ' + T('u = x^2 + y^2') + ', this is ' + T('\\sin u / u')], [fr('xy^2', 'x^2 + y^4'), 3, 'Along \\(y = 0\\) the limit is 0, but along \\(x = y^2\\) it is ' + T('\\tfrac12')], [fr('x^4 - y^4', 'x^2 + y^2'), 0, 'It simplifies to ' + T('x^2 - y^2')],
      [fr('x^2 + y^2', '\\sqrt{x^2 + y^2 + 1} - 1'), 2, 'Multiply by the conjugate to get ' + T('\\sqrt{x^2 + y^2 + 1} + 1')]]);
    return { type: 'mc', q: 'Find ' + T(lim0 + f) + '.', a: ch[i], choices: ch, sol: why + '.' };
  });
  G('calc3.mass', 'Mass and center of mass', () => {
    const a = R(1, 4), b = R(1, 4), k = R(1, 6), rect = 'A lamina occupies the rectangle ' + T('0 \\le x \\le ' + a + ',\\; 0 \\le y \\le ' + b);
    return pick([{ q: rect + ' and has density ' + T('\\rho(x, y) = ' + co(k) + 'xy') + '. Find its mass.', a: k * a * a * b * b / 4, tol: 1e-7, show: T(ft(k * a * a * b * b, 4)), sol: T('m = \\displaystyle\\int_0^{' + a + '}\\!\\!\\int_0^{' + b + '} ' + co(k) + 'xy\\,dy\\,dx') },
      { q: rect + ' and has density ' + T('\\rho(x, y) = x') + '. Find the x-coordinate of its center of mass.', a: 2 * a / 3, tol: 1e-7, show: T(ft(2 * a, 3)), hint: 'Enter a fraction.', sol: T('\\bar x = \\dfrac{\\iint x\\rho\\,dA}{\\iint \\rho\\,dA} = \\dfrac{' + a + '^3/3}{' + a + '^2/2}') },
      { q: 'A lamina occupies the disk ' + T('x^2 + y^2 \\le ' + a * a) + ' and has density ' + T('\\rho(x, y) = ' + co(k) + '\\sqrt{x^2 + y^2}') + '. Find its mass. ' + exactPi, a: 2 * Math.PI * k * a * a * a / 3, tol: 0.006, show: T(piT(2 * k * a * a * a, 3)), sol: T('m = \\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{' + a + '} ' + co(k) + 'r\\cdot r\\,dr\\,d\\theta') }]);
  });
  const planes = [[2, 2, 3], [4, 8, 9], [8, 4, 9], [12, 12, 17], [2, -2, 3], [-4, 8, 9]];
  G('calc3.surfarea', 'Surface area', () => {
    const [A, B, n] = pick(planes), c = R(2, 9), w = R(1, 5), hh = R(1, 5);
    return { q: 'Find the area of the part of the plane ' + T('z = ' + c + ' ' + sgc(A) + 'x ' + sgc(B) + 'y') + ' that lies above the rectangle ' + T('0 \\le x \\le ' + w + ',\\; 0 \\le y \\le ' + hh) + '.', a: n * w * hh, sol: T('\\sqrt{1 + z_x^2 + z_y^2} = \\sqrt{1 + ' + A * A + ' + ' + B * B + '} = ' + n) + ', times the area of the rectangle.' };
  });
  G('calc3.cyl', 'Triple integrals in cylindrical coordinates', () => {
    const a = R(1, 3), hh = R(1, 6), E = ' where ' + T('E') + ' is the solid cylinder ' + T('x^2 + y^2 \\le ' + a * a + ',\\; 0 \\le z \\le ' + hh) + '. ' + exactPi, I = f => T('\\displaystyle\\int_0^{2\\pi}\\!\\!\\int_0^{' + a + '}\\!\\!\\int_0^{' + hh + '} ' + f + '\\,r\\,dz\\,dr\\,d\\theta');
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\iiint_E (x^2 + y^2)\\,dV') + E, a: Math.PI * hh * Math.pow(a, 4) / 2, tol: 0.006, show: T(piT(hh * Math.pow(a, 4), 2)), sol: I('r^2') },
      { q: 'Evaluate ' + T('\\displaystyle\\iiint_E z\\,dV') + E, a: Math.PI * a * a * hh * hh / 2, tol: 0.006, show: T(piT(a * a * hh * hh, 2)), sol: I('z') },
      { q: 'Evaluate ' + T('\\displaystyle\\iiint_E \\sqrt{x^2 + y^2}\\,dV') + E, a: 2 * Math.PI * hh * a * a * a / 3, tol: 0.006, show: T(piT(2 * hh * a * a * a, 3)), sol: I('r') }]);
  });
  G('calc3.jacobian', 'Jacobians', () => {
    let a, b, c, d; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); } while (a * d === b * c); const p = R(1, 4), q = R(1, 4);
    return Math.random() < .6 ? { q: 'Find the Jacobian ' + T('\\dfrac{\\partial(x, y)}{\\partial(u, v)}') + ' of the transformation ' + T('x = ' + co(a) + 'u ' + sgc(b) + 'v,\\; y = ' + co(c) + 'u ' + sgc(d) + 'v') + '.', a: a * d - b * c, sol: T('\\begin{vmatrix} ' + a + ' & ' + b + ' \\\\ ' + c + ' & ' + d + ' \\end{vmatrix} = ' + (a * d - b * c)) }
      : { q: 'Find the Jacobian ' + T('\\dfrac{\\partial(x, y)}{\\partial(u, v)}') + ' of ' + T('x = u^2 - v^2,\\; y = 2uv') + ' at ' + T('(u, v) = (' + p + ', ' + q + ')') + '.', a: 4 * (p * p + q * q), sol: T('\\begin{vmatrix} 2u & -2v \\\\ 2v & 2u \\end{vmatrix} = 4u^2 + 4v^2') };
  });
  G('calc3.conserv', 'Conservative vector fields', () => {
    const a = nz(-5, 5), b = nz(-5, 5), c = Math.random() < .5 ? a : a + nz(-3, 3), e = pick([2, 2, 1, 3, 4]), ch = ['Conservative', 'Not conservative'];
    const [F, ok, py, qx] = pick([[vec('2xy ' + sg(a), 'x^2 ' + sgc(b) + 'y'), true, '2x', '2x'], [vec(co(a) + 'y', co(c) + 'x'), a === c, a, c], [vec('y^2', '2xy ' + sg(b)), true, '2y', '2y'], [vec('xy', 'xy'), false, 'x', 'y'], [vec(co(a) + 'x + y^2', co(e) + 'xy'), e === 2, '2y', co(e) + 'y']]);
    return { type: 'mc', q: 'Is ' + T('\\mathbf F(x, y) = ' + F) + ' conservative on the plane?', a: ch[ok ? 0 : 1], choices: ch, sol: T('\\dfrac{\\partial P}{\\partial y} = ' + py) + ' and ' + T('\\dfrac{\\partial Q}{\\partial x} = ' + qx) + '. The field is conservative exactly when these are equal.' };
  });
  G('calc3.paramsurf', 'Areas of parametric surfaces', () => {
    const a = R(2, 6), c = R(0, a - 1), [A, B, n] = pick(planes), w = R(1, 5), hh = R(1, 5);
    return Math.random() < .6 ? { q: 'Find the area of the part of the sphere ' + T('x^2 + y^2 + z^2 = ' + a * a) + ' that lies above the plane ' + T('z = ' + c) + '. ' + exactPi, a: 2 * Math.PI * a * (a - c), tol: 0.006, show: T(piT(2 * a * (a - c), 1)), sol: 'In spherical coordinates ' + T('|\\mathbf r_\\phi \\times \\mathbf r_\\theta| = ' + a * a + '\\sin\\phi') + ', which gives ' + T('2\\pi a(a - c)') + ' for a cap.' }
      : { q: 'Find the area of the surface ' + T('\\mathbf r(u, v) = ' + vec('u', 'v', co(A) + 'u ' + sgc(B) + 'v')) + ' for ' + T('0 \\le u \\le ' + w + ',\\; 0 \\le v \\le ' + hh) + '.', a: n * w * hh, sol: T('|\\mathbf r_u \\times \\mathbf r_v| = |' + vec(-A, -B, 1) + '| = ' + n) + ', times the area of the parameter rectangle.' };
  });
  G('calc3.surfint', 'Surface integrals', () => {
    const a = R(1, 4), F = [R(-5, 5), R(-5, 5), nz(-6, 6)], w = R(1, 5), hh = R(1, 5), k = R(1, 6), hemi = ' where ' + T('S') + ' is the hemisphere ' + T('x^2 + y^2 + z^2 = ' + a * a + ',\\; z \\ge 0');
    return pick([{ q: 'Evaluate ' + T('\\displaystyle\\iint_S z\\,dS') + hemi + '. ' + exactPi, a: Math.PI * a * a * a, tol: 0.006, show: T(piT(a * a * a, 1)), sol: T('z = ' + co(a) + '\\cos\\phi') + ' and ' + T('dS = ' + a * a + '\\sin\\phi\\,d\\phi\\,d\\theta') + '.' },
      { q: 'Evaluate ' + T('\\displaystyle\\iint_S (x^2 + y^2 + z^2)\\,dS') + ' where ' + T('S') + ' is the sphere of radius ' + a + ' centered at the origin. ' + exactPi, a: 4 * Math.PI * Math.pow(a, 4), tol: 0.006, show: T(piT(4 * Math.pow(a, 4), 1)), sol: 'The integrand equals ' + a * a + ' on the sphere, and the surface area is ' + T(4 * a * a + '\\pi') + '.' },
      { q: 'Find the upward flux of ' + T('\\mathbf F = ' + vec(...F)) + ' through the rectangle ' + T('0 \\le x \\le ' + w + ',\\; 0 \\le y \\le ' + hh) + ' in the plane ' + T('z = ' + k) + '.', a: F[2] * w * hh, sol: 'The unit normal is ' + T('\\mathbf k') + ', so ' + T('\\mathbf F\\cdot\\mathbf n = ' + F[2]) + ', times the area.' },
      { q: 'Find the upward flux of ' + T('\\mathbf F = ' + vec(0, 0, 'z')) + ' through ' + T('S') + ',' + hemi + '. ' + exactPi, a: 2 * Math.PI * a * a * a / 3, tol: 0.006, show: T(piT(2 * a * a * a, 3)), sol: T('\\mathbf F\\cdot\\mathbf n = z^2/' + a) + '. Integrate over the hemisphere.' }]);
  });
  G('calc3.stokes', "Stokes' theorem", () => {
    const a = R(1, 5), b = R(1, 5), c = nz(-4, 4), r = R(1, 4), k = R(1, 5), s = R(1, 4);
    return Math.random() < .5 ? { q: "Use Stokes' theorem to evaluate " + T('\\displaystyle\\oint_C \\mathbf F\\cdot d\\mathbf r') + ' for ' + T('\\mathbf F = ' + vec('-' + co(a) + 'y', co(b) + 'x', co(c) + 'z')) + ', where ' + T('C') + ' is the circle ' + T('x^2 + y^2 = ' + r * r + ',\\; z = ' + k) + ', counterclockwise seen from above. ' + exactPi, a: (a + b) * Math.PI * r * r, tol: 0.006, show: T(piT((a + b) * r * r, 1)), sol: T('\\text{curl}\\,\\mathbf F = ' + vec(0, 0, a + b)) + ', times the area of the disk.' }
      : { q: "Use Stokes' theorem to evaluate " + T('\\displaystyle\\oint_C \\mathbf F\\cdot d\\mathbf r') + ' for ' + T('\\mathbf F = ' + vec('z', 'x', 'y')) + ', where ' + T('C') + ' is the triangle with vertices ' + pt(s, 0, 0) + ', ' + pt(0, s, 0) + ' and ' + pt(0, 0, s) + ', counterclockwise seen from above.', a: 3 * s * s / 2, tol: 1e-7, show: T(ft(3 * s * s, 2)), sol: T('\\text{curl}\\,\\mathbf F = ' + vec(1, 1, 1)) + '. On the plane ' + T('x + y + z = ' + s) + ', ' + T('\\iint \\text{curl}\\,\\mathbf F\\cdot d\\mathbf S = 3\\cdot\\text{area of the shadow} = 3\\cdot' + ft(s * s, 2)) + '.' };
  });

  // These also show up as practice on the lesson that teaches them.
  const add = {
    'calculus1/limits': ['calc1.epsdelta'], 'calculus1/derivative-rules': ['calc1.motion', 'calc1.hyper'], 'calculus1/applications': ['calc1.incdec', 'calc1.slant'], 'calculus1/integrals': ['calc1.defprop', 'calc2.simpson'],
    'calculus2/applications': ['calc2.washer', 'calc2.surface', 'calc2.centroid', 'calc2.surplus', 'calc2.prob', 'calc2.paramlen'], 'calculus2/trig-partial': ['calc2.strategy'], 'calculus2/series': ['calc2.testseries'], 'calculus2/taylor': ['calc2.powerrep'],
    'calculus3/vectors-3d': ['calc3.quadric', 'calc3.veclim', 'calc3.vecint', 'calc3.curv', 'calc3.accel'], 'calculus3/partial-derivatives': ['calc3.level', 'calc3.lim2'], 'calculus3/multiple-integrals': ['calc3.mass', 'calc3.surfarea', 'calc3.cyl', 'calc3.jacobian'],
    'calculus3/vector-calculus': ['calc3.conserv', 'calc3.paramsurf', 'calc3.surfint', 'calc3.stokes'], 'precalculus/conics': ['calc2.conicpolar'], 'differential-equations/systems': ['calc2.predprey']
  };
  Object.keys(add).forEach(k => { M.morePractice[k] = (M.morePractice[k] || []).concat(add[k]); });
})();
