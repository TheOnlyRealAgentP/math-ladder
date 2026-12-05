/* Interactive lesson widgets, part 1: arithmetic through precalculus. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, W = M.widgets, f3 = x => M.fmt(x, 3);
  const flat = { grid: false, pan: false, buttons: false, readout: false };

  W.numberline = function (el) {
    M.frame(el, 'Explore: adding on a number line');
    const a = M.slider('a', -10, 10, 1, 4), b = M.slider('b', -10, 10, 1, -7), out = M.out();
    el.append(M.controls(a, b));
    const p = new M.Plot(el, Object.assign({ xmin: -21, xmax: 21, ymin: -1, ymax: 2, height: 170 }, flat));
    el.append(out);
    p.custom(p => {
      p.line(-20.5, 0, 20.5, 0, 'axis', 1.5);
      for (let i = -20; i <= 20; i++) { p.line(i, -0.1, i, 0.1, 'axis', 1); if (i % 5 === 0) p.text(String(i), i, -0.25, 'muted', 'center', 0, 12); }
      if (a.value) p.arrow(0, 0.6, a.value, 0.6, 'c1', 3);
      if (b.value) p.arrow(a.value, 1.2, a.value + b.value, 1.2, 'c2', 3);
      p.dot(a.value + b.value, 0, 'c3', 6);
    });
    M.live([a, b], out, () => {
      p.draw();
      const s = b.value < 0 ? '(' + b.value + ')' : b.value;
      M.rows(out, ['\\(' + a.value + ' + ' + s + ' = ' + (a.value + b.value) + '\\) &nbsp; Start at 0, move ' + Math.abs(a.value) + (a.value < 0 ? ' left' : ' right') + ', then ' + Math.abs(b.value) + (b.value < 0 ? ' left' : ' right') + '. Adding a negative moves left, which is the same as subtracting.']);
    });
  };

  W.multgrid = function (el) {
    M.frame(el, 'Explore: multiplication as area');
    const a = M.slider('rows', 1, 12, 1, 4), b = M.slider('columns', 1, 12, 1, 7), out = M.out();
    el.append(M.controls(a, b));
    const p = new M.Plot(el, Object.assign({ xmin: -0.5, xmax: 12.5, ymin: -0.5, ymax: 12.5, height: 300, equal: true }, flat));
    el.append(out);
    p.custom(p => {
      for (let i = 0; i < a.value; i++) for (let j = 0; j < b.value; j++)
        p.poly([[j + .06, 12 - i - .06], [j + .94, 12 - i - .06], [j + .94, 11 - i + .06], [j + .06, 11 - i + .06]], 'c1', null, .55);
    });
    M.live([a, b], out, () => { p.draw(); M.rows(out, ['\\(' + a.value + ' \\times ' + b.value + ' = ' + a.value * b.value + '\\) &nbsp; ' + a.value + ' rows of ' + b.value + ' squares. Swap the sliders and the count stays the same: \\(a\\times b = b\\times a\\).']); });
  };

  W.fractionbars = function (el) {
    M.frame(el, 'Explore: comparing fractions');
    const n1 = M.slider('numerator 1', 0, 12, 1, 2), d1 = M.slider('denominator 1', 1, 12, 1, 3);
    const n2 = M.slider('numerator 2', 0, 12, 1, 3), d2 = M.slider('denominator 2', 1, 12, 1, 4), out = M.out();
    el.append(M.controls(n1, d1), M.controls(n2, d2));
    const p = new M.Plot(el, Object.assign({ xmin: -0.03, xmax: 1.03, ymin: 0, ymax: 1, height: 170 }, flat));
    el.append(out);
    const bar = (p, n, d, y, col) => {
      for (let i = 0; i < d; i++) p.poly([[i / d, y], [(i + 1) / d, y], [(i + 1) / d, y + .32], [i / d, y + .32]], i < n ? col : 'panel', 'axis', .6);
    };
    p.custom(p => { bar(p, Math.min(n1.value, d1.value), d1.value, .58, 'c1'); bar(p, Math.min(n2.value, d2.value), d2.value, .1, 'c2'); });
    M.live([n1, d1, n2, d2], out, () => {
      if (n1.value > d1.value) n1.value = d1.value;
      if (n2.value > d2.value) n2.value = d2.value;
      p.draw();
      const A = n1.value / d1.value, B = n2.value / d2.value, L = M.lcm(d1.value, d2.value);
      const sum = n1.value * (L / d1.value) + n2.value * (L / d2.value);
      M.rows(out, [
        ['Compare', '\\(\\frac{' + n1.value + '}{' + d1.value + '}' + (Math.abs(A - B) < 1e-12 ? '=' : A < B ? '<' : '>') + '\\frac{' + n2.value + '}{' + d2.value + '}\\) &nbsp; (' + f3(A) + ' vs ' + f3(B) + ')'],
        ['Common denominator', '\\(' + L + '\\): &nbsp; \\(\\frac{' + n1.value * (L / d1.value) + '}{' + L + '}\\) and \\(\\frac{' + n2.value * (L / d2.value) + '}{' + L + '}\\)'],
        ['Sum', '\\(\\frac{' + sum + '}{' + L + '} = ' + M.fracTex(sum, L) + '\\)']
      ]);
    });
  };

  // Order of operations, one step at a time.
  const isConst = n => n.isConstantNode || (n.isOperatorNode && n.fn === 'unaryMinus' && n.args[0].isConstantNode);
  const names = { add: 'Add', subtract: 'Subtract', multiply: 'Multiply', divide: 'Divide', pow: 'Exponent', unaryMinus: 'Negate' };
  function reduceOnce(node) {
    if (isConst(node) || node.isSymbolNode) return null;
    if (node.isParenthesisNode) {
      if (isConst(node.content)) return { node: node.content, silent: true };
      const r = reduceOnce(node.content);
      return r && { node: isConst(r.node) ? r.node : new math.ParenthesisNode(r.node), note: r.note ? r.note + ' (inside parentheses)' : r.note, silent: r.silent };
    }
    if (node.isOperatorNode || node.isFunctionNode) {
      for (let i = 0; i < node.args.length; i++) {
        const r = reduceOnce(node.args[i]);
        if (r) { const args = node.args.slice(); args[i] = r.node; const nn = node.clone(); nn.args = args; return { node: nn, note: r.note, silent: r.silent }; }
      }
      const v = node.evaluate();
      if (typeof v !== 'number') throw new Error('Use numbers only, for example 3 + 4 * (2 - 5)^2');
      const val = +v.toPrecision(12);
      const label = node.isFunctionNode ? 'Evaluate ' + node.fn.name : (names[node.fn] || 'Evaluate');
      return { node: new math.ConstantNode(val), note: label + ': \\(' + node.toTex() + ' = ' + val + '\\)' };
    }
    throw new Error('Use numbers only, for example 3 + 4 * (2 - 5)^2');
  }
  W.pemdas = function (el) {
    M.frame(el, 'Explore: order of operations, step by step');
    const f = M.field('Expression', '3 + 4 * (2 - 5)^2 / 6', null, 'grow'), out = M.out();
    el.append(M.controls(f), out);
    M.live([f], out, () => {
      let node = math.parse(M.prep(f.value)); const lines = ['\\(' + node.toTex() + '\\)'];
      for (let i = 0; i < 60; i++) {
        const r = reduceOnce(node); if (!r) break; node = r.node;
        if (!r.silent) lines.push('\\(= ' + node.toTex() + '\\) <span class="hint">&nbsp; ' + r.note + '</span>');
      }
      out.innerHTML = lines.map(l => '<div>' + l + '</div>').join(''); M.typeset(out);
    });
  };

  W.balance = function (el) {
    M.frame(el, 'Explore: solving a two-step equation');
    const a = M.slider('a', -9, 9, 1, 3), b = M.slider('b', -12, 12, 1, 5), c = M.slider('c', -20, 20, 1, 17), out = M.out();
    el.append(M.controls(a, b, c), out);
    M.live([a, b, c], out, () => {
      const A = a.value, B = b.value, C = c.value;
      if (A === 0) { M.rows(out, ['With \\(a = 0\\) there is no \\(x\\) left to solve for.']); return; }
      const bt = B < 0 ? '- ' + (-B) : '+ ' + B, at = A === 1 ? '' : A === -1 ? '-' : A;
      M.rows(out, [
        ['Equation', '\\(' + at + 'x ' + bt + ' = ' + C + '\\)'],
        [(B < 0 ? 'Add ' + (-B) : 'Subtract ' + B) + ' on both sides', '\\(' + at + 'x = ' + (C - B) + '\\)'],
        ['Divide both sides by ' + A, '\\(x = ' + M.fracTex(C - B, A) + '\\)'],
        ['Check', '\\(' + A + '\\left(' + M.fracTex(C - B, A) + '\\right) ' + bt + ' = ' + C + '\\) ✓']
      ]);
    });
  };

  W.line = function (el) {
    M.frame(el, 'Explore: slope and y-intercept');
    const m = M.slider('slope m', -5, 5, 0.25, 1.5), b = M.slider('intercept b', -8, 8, 0.5, -2), out = M.out();
    el.append(M.controls(m, b));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    p.fn(x => m.value * x + b.value, 'c1');
    p.custom(p => {
      p.line(0, b.value, 1, b.value, 'c3', 2, [5, 4]); p.line(1, b.value, 1, b.value + m.value, 'c2', 2, [5, 4]);
      p.dot(0, b.value, 'c4'); p.text('(0, ' + f3(b.value) + ')', 0, b.value, 'c4');
      p.text('run 1', 0.5, b.value, 'c3', 'center', 0, 14); p.text('rise ' + f3(m.value), 1, b.value + m.value / 2, 'c2');
    });
    M.live([m, b], out, () => {
      p.draw();
      M.rows(out, [['Equation', '\\(y = ' + f3(m.value) + 'x ' + (b.value < 0 ? '-' : '+') + ' ' + f3(Math.abs(b.value)) + '\\)'],
        ['x-intercept', m.value ? '\\(x = ' + f3(-b.value / m.value) + '\\)' : 'none (horizontal line)'],
        ['Direction', m.value > 0 ? 'rises left to right' : m.value < 0 ? 'falls left to right' : 'horizontal']]);
    });
  };

  W.system2 = function (el) {
    M.frame(el, 'Explore: a system of two lines');
    const f = [['a₁', 1], ['b₁', 1], ['c₁', 5], ['a₂', 2], ['b₂', -1], ['c₂', 1]].map(([l, v]) => M.slider(l, -6, 6, 0.5, v));
    const out = M.out();
    el.append(M.controls(f[0], f[1], f[2]), M.controls(f[3], f[4], f[5]));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    const ln = (p, a, b, c, col) => { if (Math.abs(b) > 1e-9) p._fn({ f: x => (c - a * x) / b, color: col }); else if (Math.abs(a) > 1e-9) p.line(c / a, p.ymin, c / a, p.ymax, col, 2.2); };
    p.custom(p => {
      const v = f.map(s => s.value); ln(p, v[0], v[1], v[2], 'c1'); ln(p, v[3], v[4], v[5], 'c2');
      const D = v[0] * v[4] - v[1] * v[3];
      if (Math.abs(D) > 1e-9) { const x = (v[2] * v[4] - v[1] * v[5]) / D, y = (v[0] * v[5] - v[2] * v[3]) / D; p.dot(x, y, 'c3', 6); p.text('(' + f3(x) + ', ' + f3(y) + ')', x, y, 'c3'); }
    });
    M.live(f, out, () => {
      p.draw(); const v = f.map(s => s.value), D = v[0] * v[4] - v[1] * v[3];
      const eq = (a, b, c) => '\\(' + f3(a) + 'x ' + (b < 0 ? '-' : '+') + ' ' + f3(Math.abs(b)) + 'y = ' + f3(c) + '\\)';
      const rows = [['Line 1', eq(v[0], v[1], v[2])], ['Line 2', eq(v[3], v[4], v[5])]];
      if (Math.abs(D) > 1e-9) rows.push(['Solution', '\\(x = ' + f3((v[2] * v[4] - v[1] * v[5]) / D) + ',\\; y = ' + f3((v[0] * v[5] - v[2] * v[3]) / D) + '\\) (one intersection)']);
      else rows.push(['Solution', Math.abs(v[0] * v[5] - v[2] * v[3]) < 1e-9 && Math.abs(v[1] * v[5] - v[2] * v[4]) < 1e-9 ? 'Same line: infinitely many solutions' : 'Parallel lines: no solution']);
      M.rows(out, rows);
    });
  };

  W.quadratic = function (el) {
    M.frame(el, 'Explore: the parabola y = ax² + bx + c');
    const a = M.slider('a', -4, 4, 0.25, 1), b = M.slider('b', -8, 8, 0.5, -2), c = M.slider('c', -8, 8, 0.5, -3), out = M.out();
    el.append(M.controls(a, b, c));
    const p = new M.Plot(el, { ymin: -8, ymax: 8 });
    el.append(out);
    p.fn(x => a.value * x * x + b.value * x + c.value, 'c1');
    p.custom(p => {
      const A = a.value, B = b.value, C = c.value; if (!A) return;
      const vx = -B / (2 * A), vy = C - B * B / (4 * A), D = B * B - 4 * A * C;
      p.line(vx, p.ymin, vx, p.ymax, 'muted', 1, [4, 4]); p.dot(vx, vy, 'c2'); p.text('vertex', vx, vy, 'c2');
      if (D >= 0) [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)].forEach(r => p.dot(r, 0, 'c3'));
    });
    M.live([a, b, c], out, () => {
      p.draw(); const A = a.value, B = b.value, C = c.value;
      if (!A) { M.rows(out, ['With \\(a = 0\\) this is a line, not a parabola.']); return; }
      const D = B * B - 4 * A * C, vx = -B / (2 * A), vy = C - B * B / (4 * A);
      M.rows(out, [['Discriminant', '\\(b^2-4ac = ' + f3(D) + '\\) → ' + (D > 0 ? 'two real roots' : D === 0 ? 'one repeated root' : 'no real roots (two complex)')],
        ['Roots', D >= 0 ? '\\(x = ' + f3((-B - Math.sqrt(D)) / (2 * A)) + ',\\; ' + f3((-B + Math.sqrt(D)) / (2 * A)) + '\\)' : '\\(x = ' + f3(vx) + ' \\pm ' + f3(Math.sqrt(-D) / Math.abs(2 * A)) + 'i\\)'],
        ['Vertex', '\\((' + f3(vx) + ',\\; ' + f3(vy) + ')\\), opens ' + (A > 0 ? 'up' : 'down')],
        ['Vertex form', '\\(y = ' + f3(A) + '(x ' + (vx < 0 ? '+' : '-') + ' ' + f3(Math.abs(vx)) + ')^2 ' + (vy < 0 ? '-' : '+') + ' ' + f3(Math.abs(vy)) + '\\)']]);
    });
  };

  W.transform = function (el) {
    M.frame(el, 'Explore: transformations y = a·f(b(x − h)) + k');
    const bases = { 'x^2': x => x * x, '|x|': Math.abs, 'sqrt(x)': Math.sqrt, 'x^3': x => x * x * x, 'sin(x)': Math.sin, '1/x': x => 1 / x, '2^x': x => Math.pow(2, x) };
    const s = M.select('f(x)', Object.keys(bases), 'x^2');
    const a = M.slider('a', -3, 3, 0.25, 1), b = M.slider('b', -3, 3, 0.25, 1), hh = M.slider('h', -6, 6, 0.5, 0), k = M.slider('k', -6, 6, 0.5, 0), out = M.out();
    el.append(M.controls(s, a, b), M.controls(hh, k));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    p.fn(x => bases[s.value](x), 'muted', { dash: [5, 5], width: 1.5 });
    p.fn(x => a.value * bases[s.value](b.value * (x - hh.value)) + k.value, 'c1');
    M.live([s, a, b, hh, k], out, () => {
      p.draw();
      const notes = [];
      if (Math.abs(a.value) !== 1) notes.push('vertical ' + (Math.abs(a.value) > 1 ? 'stretch' : 'shrink') + ' by ' + f3(Math.abs(a.value)));
      if (a.value < 0) notes.push('reflect over the x-axis');
      if (Math.abs(b.value) !== 1 && b.value) notes.push('horizontal ' + (Math.abs(b.value) > 1 ? 'shrink' : 'stretch') + ' by ' + f3(1 / Math.abs(b.value)));
      if (b.value < 0) notes.push('reflect over the y-axis');
      if (hh.value) notes.push('shift ' + (hh.value > 0 ? 'right ' : 'left ') + f3(Math.abs(hh.value)));
      if (k.value) notes.push('shift ' + (k.value > 0 ? 'up ' : 'down ') + f3(Math.abs(k.value)));
      M.rows(out, [['Dashed', 'parent function \\(f(x)\\)'], ['Changes', notes.join('; ') || 'none yet. Move a slider.']]);
    });
  };

  W.pythag = function (el) {
    M.frame(el, 'Explore: the Pythagorean theorem');
    const a = M.slider('leg a', 1, 12, 0.5, 3), b = M.slider('leg b', 1, 12, 0.5, 4), out = M.out();
    el.append(M.controls(a, b));
    const p = new M.Plot(el, Object.assign({ xmin: -2, xmax: 14, ymin: -2, ymax: 13, equal: true, height: 320 }, flat));
    el.append(out);
    p.custom(p => {
      const A = a.value, B = b.value;
      p.poly([[0, 0], [B, 0], [0, A]], 'c1', 'c1', .25);
      p.poly([[0, 0], [.5, 0], [.5, .5], [0, .5]], null, 'axis');
      p.text('a = ' + f3(A), 0, A / 2, 'c2', 'right', -8, 4); p.text('b = ' + f3(B), B / 2, 0, 'c3', 'center', 0, 16);
      p.text('c = ' + f3(Math.hypot(A, B)), B / 2, A / 2, 'c1', 'left', 8, -4);
    });
    M.live([a, b], out, () => {
      p.draw(); const A = a.value, B = b.value, c = Math.hypot(A, B);
      M.rows(out, ['\\(a^2 + b^2 = ' + f3(A * A) + ' + ' + f3(B * B) + ' = ' + f3(A * A + B * B) + ' = c^2\\), so \\(c = \\sqrt{' + f3(A * A + B * B) + '} ' + (Number.isInteger(c) ? '=' : '\\approx') + ' ' + f3(c) + '\\)',
        ['Area', '\\(\\tfrac12 ab = ' + f3(A * B / 2) + '\\)'], ['Angles', f3(Math.atan2(A, B) * 180 / Math.PI) + '°, ' + f3(Math.atan2(B, A) * 180 / Math.PI) + '°, 90°']]);
    });
  };

  const exact = { 0: ['1', '0'], 30: ['\\frac{\\sqrt3}{2}', '\\frac12'], 45: ['\\frac{\\sqrt2}{2}', '\\frac{\\sqrt2}{2}'], 60: ['\\frac12', '\\frac{\\sqrt3}{2}'], 90: ['0', '1'] };
  M.exactTrig = function (deg) { // exact cos, sin for multiples of 30 and 45
    deg = ((deg % 360) + 360) % 360;
    const ref = deg <= 90 ? deg : deg <= 180 ? 180 - deg : deg <= 270 ? deg - 180 : 360 - deg;
    if (!exact[ref]) return null;
    const sc = deg > 90 && deg < 270 ? '-' : '', ss = deg > 180 ? '-' : '';
    const [c, s] = exact[ref];
    return [c === '0' ? '0' : sc + c, s === '0' ? '0' : ss + s];
  };
  W.unitcircle = function (el) {
    M.frame(el, 'Explore: the unit circle (drag the point)');
    const t = M.slider('θ (degrees)', 0, 360, 1, 45), out = M.out();
    el.append(M.controls(t));
    let upd;
    const p = new M.Plot(el, {
      xmin: -1.7, xmax: 1.7, ymin: -1.3, ymax: 1.3, equal: true, height: 360, buttons: false, readout: false,
      onDrag: (x, y) => {
        let d = Math.round(Math.atan2(y, x) * 180 / Math.PI); if (d < 0) d += 360;
        for (const s of [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360]) if (Math.abs(d - s) <= 2) d = s;
        t.value = d; upd();
      }
    });
    el.append(out);
    p.custom(p => {
      const r = t.value * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      p.circle(0, 0, 1, 'axis', 1.5);
      p._param({ x: u => 0.22 * Math.cos(u), y: u => 0.22 * Math.sin(u), t0: 0, t1: r, color: 'c4', n: 60, width: 2 });
      p.line(0, 0, c, s, 'c1', 2.5); p.line(0, 0, c, 0, 'c2', 4); p.line(c, 0, c, s, 'c3', 4);
      p.dot(c, s, 'c1', 7); p.text('(' + f3(c) + ', ' + f3(s) + ')', c, s, 'text', c < 0 ? 'right' : 'left', c < 0 ? -10 : 10, s < 0 ? 18 : -10);
      p.text('cos θ', c / 2, 0, 'c2', 'center', 0, s >= 0 ? 16 : -8); p.text('sin θ', c, s / 2, 'c3', c < 0 ? 'right' : 'left', c < 0 ? -8 : 8, 4);
    });
    upd = M.live([t], out, () => {
      p.draw(); const d = t.value, r = d * Math.PI / 180, ex = M.exactTrig(d), fr = M.frac(d / 180, 12);
      const rad = fr ? (fr.n === 0 ? '0' : (fr.n === 1 ? '' : fr.n) + '\\pi' + (fr.d === 1 ? '' : '/' + fr.d)) : f3(r);
      M.rows(out, [['Angle', '\\(' + d + '^\\circ = ' + rad + '\\) rad'],
        ['cos θ (x)', '\\(' + (ex ? ex[0] + ' \\approx ' : '') + f3(Math.cos(r)) + '\\)'],
        ['sin θ (y)', '\\(' + (ex ? ex[1] + ' \\approx ' : '') + f3(Math.sin(r)) + '\\)'],
        ['tan θ', Math.abs(Math.cos(r)) < 1e-9 ? 'undefined' : '\\(' + f3(Math.tan(r)) + '\\)']]);
    });
  };

  W.sinewave = function (el) {
    M.frame(el, 'Explore: y = A·sin(B(x − C)) + D');
    const s = M.select('Function', ['sin', 'cos'], 'sin');
    const A = M.slider('A', -4, 4, 0.25, 1), B = M.slider('B', 0.25, 4, 0.25, 1), C = M.slider('C', -3.14, 3.14, 0.01, 0), D = M.slider('D', -3, 3, 0.25, 0), out = M.out();
    el.append(M.controls(s, A, B), M.controls(C, D));
    const p = new M.Plot(el, { xmin: -7, xmax: 7, ymin: -5, ymax: 5 });
    el.append(out);
    p.fn(x => Math[s.value](x), 'muted', { dash: [5, 5], width: 1.5 });
    p.fn(x => A.value * Math[s.value](B.value * (x - C.value)) + D.value, 'c1');
    p.custom(p => p.line(p.xmin, D.value, p.xmax, D.value, 'c4', 1, [3, 4]));
    M.live([s, A, B, C, D], out, () => {
      p.draw();
      M.rows(out, [['Amplitude', '\\(|A| = ' + f3(Math.abs(A.value)) + '\\)'], ['Period', '\\(\\dfrac{2\\pi}{B} = ' + f3(2 * Math.PI / B.value) + '\\)'],
        ['Phase shift', f3(Math.abs(C.value)) + (C.value > 0 ? ' right' : C.value < 0 ? ' left' : '')], ['Midline', '\\(y = ' + f3(D.value) + '\\)'],
        ['Range', '\\([' + f3(D.value - Math.abs(A.value)) + ',\\; ' + f3(D.value + Math.abs(A.value)) + ']\\)']]);
    });
  };

  W.explog = function (el) {
    M.frame(el, 'Explore: exponentials and logarithms are inverses');
    const b = M.slider('base b', 0.2, 5, 0.1, 2), out = M.out();
    el.append(M.controls(b));
    const p = new M.Plot(el, { xmin: -6, xmax: 6, ymin: -4.5, ymax: 4.5, equal: true });
    el.append(out);
    p.fn(x => x, 'muted', { dash: [4, 5], width: 1 });
    p.fn(x => Math.pow(b.value, x), 'c1');
    p.fn(x => x > 0 ? Math.log(x) / Math.log(b.value) : NaN, 'c2');
    p.custom(p => { p.dot(0, 1, 'c1'); p.dot(1, 0, 'c2'); p.dot(1, b.value, 'c1'); p.dot(b.value, 1, 'c2'); });
    M.live([b], out, () => {
      p.draw(); const v = f3(b.value);
      M.rows(out, b.value === 1 ? ['Base 1 gives the constant function \\(1^x = 1\\), which has no inverse.'] :
        [['Blue', '\\(y = ' + v + '^x\\), ' + (b.value > 1 ? 'growth' : 'decay') + ', passes through \\((0,1)\\) and \\((1,' + v + ')\\)'],
          ['Red', '\\(y = \\log_{' + v + '} x\\), passes through \\((1,0)\\) and \\((' + v + ',1)\\)'],
          ['Why', 'Each graph is the mirror image of the other across the dashed line \\(y = x\\).']]);
    });
  };

  W.complexplane = function (el) {
    M.frame(el, 'Explore: complex numbers in the plane');
    const a = M.slider('Re z', -4, 4, 0.5, 2), b = M.slider('Im z', -4, 4, 0.5, 1), c = M.slider('Re w', -4, 4, 0.5, 1), d = M.slider('Im w', -4, 4, 0.5, 2), out = M.out();
    el.append(M.controls(a, b, c, d));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    const cx = (re, im) => '(' + f3(re) + (im < 0 ? ' - ' : ' + ') + f3(Math.abs(im)) + 'i)';
    p.custom(p => {
      const z = [a.value, b.value], w = [c.value, d.value], s = [z[0] + w[0], z[1] + w[1]], m = [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
      p.arrow(0, 0, z[0], z[1], 'c1'); p.text('z', z[0], z[1], 'c1'); p.arrow(0, 0, w[0], w[1], 'c2'); p.text('w', w[0], w[1], 'c2');
      p.line(z[0], z[1], s[0], s[1], 'muted', 1, [4, 4]); p.line(w[0], w[1], s[0], s[1], 'muted', 1, [4, 4]);
      p.arrow(0, 0, s[0], s[1], 'c3'); p.text('z + w', s[0], s[1], 'c3'); p.arrow(0, 0, m[0], m[1], 'c4'); p.text('zw', m[0], m[1], 'c4');
    });
    M.live([a, b, c, d], out, () => {
      p.draw(); const z = [a.value, b.value], w = [c.value, d.value];
      const deg = v => f3(Math.atan2(v[1], v[0]) * 180 / Math.PI) + '°';
      M.rows(out, [['z + w', '\\(' + cx(z[0] + w[0], z[1] + w[1]) + '\\) (add like vectors)'],
        ['z · w', '\\(' + cx(z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]) + '\\)'],
        ['|z|, arg z', f3(Math.hypot(...z)) + ', ' + deg(z)], ['|w|, arg w', f3(Math.hypot(...w)) + ', ' + deg(w)],
        ['|zw|, arg zw', f3(Math.hypot(...z) * Math.hypot(...w)) + ', ' + f3(((Math.atan2(z[1], z[0]) + Math.atan2(w[1], w[0])) * 180 / Math.PI)) + '° (lengths multiply, angles add)']]);
    });
  };

  W.polar = function (el) {
    M.frame(el, 'Explore: polar curves r = f(θ)');
    const presets = [['2*cos(3*theta)', 'Rose'], ['1 + cos(theta)', 'Cardioid'], ['theta/3', 'Spiral'], ['2', 'Circle'], ['1 + 2*sin(theta)', 'Limaçon'], ['sqrt(abs(4*cos(2*theta)))', 'Lemniscate'], ['exp(sin(theta)) - 2*cos(4*theta)', 'Butterfly']];
    const f = M.field('r(θ) =', presets[0][0], null, 'grow'), s = M.select('Preset', presets, presets[0][0], v => { f.value = v; run(); });
    const t = M.slider('θ max (× π)', 0, 12, 0.05, 2), out = M.out();
    el.append(M.controls(f, s, t));
    const p = new M.Plot(el, { xmin: -4, xmax: 4, ymin: -3, ymax: 3, equal: true, height: 380 });
    el.append(out);
    let r = () => NaN;
    p.add({ type: 'param', x: u => r(u) * Math.cos(u), y: u => r(u) * Math.sin(u), t0: 0, get t1() { return t.value * Math.PI; }, n: 2400, color: 'c1' });
    p.custom(p => { const u = t.value * Math.PI, R = r(u); if (isFinite(R)) { p.line(0, 0, R * Math.cos(u), R * Math.sin(u), 'c2', 1.5); p.dot(R * Math.cos(u), R * Math.sin(u), 'c2'); } });
    const run = M.live([f, t], out, () => {
      r = M.fn(f.value.replace(/θ/g, 'theta'), ['theta']); math.parse(M.prep(f.value.replace(/θ/g, 'theta')));
      p.draw(); const u = t.value * Math.PI, R = r(u);
      M.rows(out, [['At θ = ' + f3(t.value) + 'π', 'r = ' + f3(R) + ' → (x, y) = (' + f3(R * Math.cos(u)) + ', ' + f3(R * Math.sin(u)) + ')'], ['Convert', '\\(x = r\\cos\\theta,\\quad y = r\\sin\\theta\\)']]);
    });
  };

  W.parametric = function (el) {
    M.frame(el, 'Explore: parametric curves');
    const presets = [['cos(t)|sin(t)', 'Circle'], ['3*cos(t)|2*sin(t)', 'Ellipse'], ['t - sin(t)|1 - cos(t)', 'Cycloid'], ['sin(3*t)|sin(2*t)', 'Lissajous'], ['t|t^2 - 2', 'Parabola'], ['t*cos(t)/3|t*sin(t)/3', 'Spiral']];
    const fx = M.field('x(t) =', 'sin(3*t)'), fy = M.field('y(t) =', 'sin(2*t)');
    const s = M.select('Preset', presets, presets[3][0], v => { [fx.value, fy.value] = v.split('|'); run(); });
    const t = M.slider('t', 0, 12.6, 0.02, 4), out = M.out();
    el.append(M.controls(fx, fy, s), M.controls(t));
    const p = new M.Plot(el, { xmin: -4, xmax: 4, ymin: -3, ymax: 3, equal: true });
    el.append(out);
    let X = () => NaN, Y = () => NaN;
    p.add({ type: 'param', x: u => X(u), y: u => Y(u), t0: 0, t1: 12.6, n: 1500, color: 'muted', width: 1.2 });
    p.add({ type: 'param', x: u => X(u), y: u => Y(u), t0: 0, get t1() { return t.value; }, n: 1500, color: 'c1' });
    p.custom(p => p.dot(X(t.value), Y(t.value), 'c2', 6));
    const run = M.live([fx, fy, t], out, () => {
      math.parse(M.prep(fx.value)); math.parse(M.prep(fy.value));
      X = M.fn(fx.value, ['t']); Y = M.fn(fy.value, ['t']); p.draw();
      M.rows(out, [['At t = ' + f3(t.value), '(x, y) = (' + f3(X(t.value)) + ', ' + f3(Y(t.value)) + ')'], ['Idea', 'A third variable \\(t\\) (often time) controls both coordinates, so the curve has a direction of travel.']]);
    });
  };

  W.conic = function (el) {
    M.frame(el, 'Explore: conic sections');
    const s = M.select('Type', [['e', 'Ellipse  x²/a² + y²/b² = 1'], ['h', 'Hyperbola  x²/a² − y²/b² = 1'], ['p', 'Parabola  x² = 4ay']], 'e');
    const a = M.slider('a', 0.5, 6, 0.25, 4), b = M.slider('b', 0.5, 6, 0.25, 2.5), out = M.out();
    el.append(M.controls(s, a, b));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    p.custom(p => {
      const A = a.value, B = b.value;
      if (s.value === 'e') {
        p._param({ x: t => A * Math.cos(t), y: t => B * Math.sin(t), t0: 0, t1: 6.2832, color: 'c1' });
        const c = Math.sqrt(Math.abs(A * A - B * B)); A >= B ? (p.dot(c, 0, 'c2'), p.dot(-c, 0, 'c2')) : (p.dot(0, c, 'c2'), p.dot(0, -c, 'c2'));
      } else if (s.value === 'h') {
        [1, -1].forEach(sg => p._param({ x: t => sg * A * Math.cosh(t), y: t => B * Math.sinh(t), t0: -4, t1: 4, color: 'c1' }));
        p._fn({ f: x => B / A * x, color: 'muted', dash: [4, 4], width: 1 }); p._fn({ f: x => -B / A * x, color: 'muted', dash: [4, 4], width: 1 });
        const c = Math.hypot(A, B); p.dot(c, 0, 'c2'); p.dot(-c, 0, 'c2');
      } else { p._fn({ f: x => x * x / (4 * A), color: 'c1' }); p.dot(0, A, 'c2'); p.line(p.xmin, -A, p.xmax, -A, 'c3', 1.5, [5, 4]); }
    });
    M.live([s, a, b], out, () => {
      p.draw(); const A = a.value, B = b.value;
      b.el.style.visibility = s.value === 'p' ? 'hidden' : '';
      if (s.value === 'e') M.rows(out, [['Foci', '\\(c = \\sqrt{|a^2-b^2|} = ' + f3(Math.sqrt(Math.abs(A * A - B * B))) + '\\) from the center, on the longer axis'], ['Eccentricity', f3(Math.sqrt(Math.abs(A * A - B * B)) / Math.max(A, B)) + ' (0 is a circle)'], ['Area', '\\(\\pi ab = ' + f3(Math.PI * A * B) + '\\)']]);
      else if (s.value === 'h') M.rows(out, [['Foci', '\\((\\pm c, 0)\\) with \\(c = \\sqrt{a^2+b^2} = ' + f3(Math.hypot(A, B)) + '\\)'], ['Asymptotes', '\\(y = \\pm \\frac{b}{a}x = \\pm ' + f3(B / A) + 'x\\) (dashed)'], ['Vertices', '\\((\\pm ' + f3(A) + ', 0)\\)']]);
      else M.rows(out, [['Focus', '\\((0, ' + f3(A) + ')\\)'], ['Directrix', '\\(y = -' + f3(A) + '\\) (dashed)'], ['Definition', 'Every point is the same distance from the focus as from the directrix.']]);
    });
  };

  W.vectors2d = function (el) {
    M.frame(el, 'Explore: adding vectors and the dot product');
    const s = [['u₁', 3], ['u₂', 1], ['v₁', 1], ['v₂', 3]].map(([l, v]) => M.slider(l, -6, 6, 0.5, v)), out = M.out();
    el.append(M.controls(...s));
    const p = new M.Plot(el, { equal: true });
    el.append(out);
    p.custom(p => {
      const [a, b, c, d] = s.map(x => x.value);
      p.line(a, b, a + c, b + d, 'muted', 1, [4, 4]); p.line(c, d, a + c, b + d, 'muted', 1, [4, 4]);
      p.arrow(0, 0, a, b, 'c1'); p.text('u', a, b, 'c1'); p.arrow(0, 0, c, d, 'c2'); p.text('v', c, d, 'c2');
      p.arrow(0, 0, a + c, b + d, 'c3'); p.text('u + v', a + c, b + d, 'c3');
    });
    M.live(s, out, () => {
      p.draw(); const [a, b, c, d] = s.map(x => x.value), dot = a * c + b * d, nu = Math.hypot(a, b), nv = Math.hypot(c, d);
      M.rows(out, [['u + v', '\\(\\langle ' + f3(a + c) + ', ' + f3(b + d) + '\\rangle\\)'], ['|u|, |v|', f3(nu) + ', ' + f3(nv)],
        ['u · v', '\\(' + f3(a) + '\\cdot' + f3(c) + ' + ' + f3(b) + '\\cdot' + f3(d) + ' = ' + f3(dot) + '\\)' + (Math.abs(dot) < 1e-9 && nu && nv ? ' → perpendicular' : '')],
        ['Angle between', nu && nv ? f3(Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))) * 180 / Math.PI) + '°' : 'undefined for a zero vector'],
        ['2D cross (area)', f3(a * d - b * c)]]);
    });
  };
})();
