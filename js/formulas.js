/* Formulas and definitions for the calculus tests: a sheet for each textbook section, and for each problem
   type the rules it needs and the steps that solve it. Written for this site. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, m = s => '\\(' + s + '\\)', d = s => '\\(\\displaystyle ' + s + '\\)';

  // key: [name, statement]
  const F = {
    avgrate: ['Average rate of change', 'On \\([a, b]\\): ' + m('\\dfrac{f(b) - f(a)}{b - a}') + '. For position \\(s(t)\\) this is the average velocity.'],
    limdef: ['Limit', d('\\lim_{x\\to a} f(x) = L') + ' means \\(f(x)\\) gets as close to \\(L\\) as we like when \\(x\\) is close to \\(a\\) but not equal to \\(a\\).'],
    onesided: ['One-sided limits', d('\\lim_{x\\to a} f(x) = L') + ' exactly when ' + d('\\lim_{x\\to a^-} f(x) = L = \\lim_{x\\to a^+} f(x)') + '.'],
    limlaws: ['Limit laws', 'If both limits exist: ' + m('\\lim (f \\pm g) = \\lim f \\pm \\lim g') + ', ' + m('\\lim (cf) = c\\lim f') + ', ' + m('\\lim (fg) = \\lim f \\cdot \\lim g') + ', ' + m('\\lim \\dfrac fg = \\dfrac{\\lim f}{\\lim g}') + ' when ' + m('\\lim g \\ne 0') + ', ' + m('\\lim \\sqrt[n]{f} = \\sqrt[n]{\\lim f}') + '.'],
    dirsub: ['Direct substitution', 'For a polynomial, or a rational function with \\(a\\) in its domain, ' + d('\\lim_{x\\to a} f(x) = f(a)') + '.'],
    zerozero: ['The form 0/0', 'Substitution giving \\(\\tfrac00\\) decides nothing. Factor and cancel, or multiply by the conjugate, then substitute again.'],
    diffsq: ['Factoring', m('a^2 - b^2 = (a - b)(a + b)') + ', ' + m('a^3 - b^3 = (a - b)(a^2 + ab + b^2)') + '.'],
    squeeze: ['Squeeze Theorem', 'If \\(f \\le g \\le h\\) near \\(a\\) and ' + m('\\lim f = \\lim h = L') + ', then ' + m('\\lim g = L') + '.'],
    sinx: ['A special limit', d('\\lim_{u\\to 0} \\dfrac{\\sin u}{u} = 1') + ', so ' + d('\\lim_{x\\to 0} \\dfrac{\\sin kx}{x} = k') + '.'],
    epsdelta: ['Precise definition of a limit', d('\\lim_{x\\to a} f(x) = L') + ' means: for every \\(\\varepsilon \\gt 0\\) there is a \\(\\delta \\gt 0\\) such that if \\(0 \\lt |x - a| \\lt \\delta\\) then \\(|f(x) - L| \\lt \\varepsilon\\). For \\(f(x) = mx + b\\), \\(\\delta = \\varepsilon / |m|\\) works.'],
    contdef: ['Continuity at a point', '\\(f\\) is continuous at \\(a\\) when ' + d('\\lim_{x\\to a} f(x) = f(a)') + ': \\(f(a)\\) is defined, the limit exists, and the two agree.'],
    contfam: ['Continuous functions', 'Polynomials, rational functions, roots, trig, exponential and log functions are continuous wherever they are defined.'],
    ivt: ['Intermediate Value Theorem', 'If \\(f\\) is continuous on \\([a, b]\\) and \\(N\\) is between \\(f(a)\\) and \\(f(b)\\), then \\(f(c) = N\\) for some \\(c\\) in \\((a, b)\\). A sign change of \\(f\\) gives a root.'],
    liminf: ['Limits at infinity of rational functions', 'Divide top and bottom by the highest power of \\(x\\) in the denominator. Same degree: the ratio of the leading coefficients. Bottom degree higher: 0. Also ' + d('\\lim_{x\\to\\pm\\infty} \\dfrac{1}{x^r} = 0') + '.'],
    sqrtinf: ['Roots at infinity', m('\\sqrt{x^2} = |x|') + ', which is \\(x\\) as \\(x \\to \\infty\\) and \\(-x\\) as \\(x \\to -\\infty\\).'],
    hasym: ['Horizontal asymptote', '\\(y = L\\) is a horizontal asymptote when ' + d('\\lim_{x\\to\\infty} f(x) = L') + ' or ' + d('\\lim_{x\\to-\\infty} f(x) = L') + '.'],
    derdef: ['Definition of the derivative', d("f'(a) = \\lim_{h\\to 0} \\dfrac{f(a + h) - f(a)}{h}") + '. It is the slope of the tangent line and the instantaneous rate of change.'],
    tanline: ['Tangent line', 'At \\((a, f(a))\\): ' + m("y - f(a) = f'(a)(x - a)") + '.'],
    diffcont: ['Differentiable implies continuous', 'If \\(f\\) is differentiable at \\(a\\) it is continuous at \\(a\\). The converse is false: \\(|x|\\) has a corner at 0.'],
    power: ['Power rule', m('\\dfrac{d}{dx} x^n = nx^{n-1}') + ', and the derivative of a constant is 0.'],
    linear: ['Sum and constant multiple rules', m("(cf)' = cf'") + ', ' + m("(f \\pm g)' = f' \\pm g'") + '.'],
    exp: ['Exponential functions', m('\\dfrac{d}{dx} e^x = e^x') + ', ' + m('\\dfrac{d}{dx} b^x = b^x \\ln b') + '.'],
    product: ['Product rule', m("(fg)' = f'g + fg'") + '.'],
    quotient: ['Quotient rule', m("\\left(\\dfrac{f}{g}\\right)' = \\dfrac{f'g - fg'}{g^2}") + '.'],
    trig: ['Trig derivatives', m("(\\sin x)' = \\cos x") + ', ' + m("(\\cos x)' = -\\sin x") + ', ' + m("(\\tan x)' = \\sec^2 x") + ', ' + m("(\\sec x)' = \\sec x\\tan x") + ', ' + m("(\\csc x)' = -\\csc x\\cot x") + ', ' + m("(\\cot x)' = -\\csc^2 x") + '.'],
    chain: ['Chain rule', m("\\dfrac{d}{dx} f(g(x)) = f'(g(x))\\,g'(x)") + ': the derivative of the outside, with the inside left alone, times the derivative of the inside.'],
    implicit: ['Implicit differentiation', 'Differentiate both sides with respect to \\(x\\), treating \\(y\\) as a function of \\(x\\): ' + m("\\dfrac{d}{dx} y^n = ny^{n-1}y'") + ' and ' + m("\\dfrac{d}{dx}(xy) = y + xy'") + '. Then solve for \\(y\'\\).'],
    ln: ['Logarithms', m("(\\ln x)' = \\dfrac1x") + ', ' + m("(\\ln u)' = \\dfrac{u'}{u}") + ', ' + m("(\\log_b x)' = \\dfrac{1}{x\\ln b}") + '.'],
    invtrig: ['Inverse trig derivatives', m("(\\sin^{-1} x)' = \\dfrac{1}{\\sqrt{1 - x^2}}") + ', ' + m("(\\cos^{-1} x)' = -\\dfrac{1}{\\sqrt{1 - x^2}}") + ', ' + m("(\\tan^{-1} x)' = \\dfrac{1}{1 + x^2}") + '. With an inside \\(u\\), multiply by \\(u\'\\).'],
    logdiff: ['Logarithmic differentiation', 'Take \\(\\ln\\) of both sides, simplify with log laws, differentiate implicitly, then multiply by \\(y\\).'],
    motion: ['Motion on a line', 'Position \\(s(t)\\), velocity ' + m("v = s'") + ', acceleration ' + m("a = v' = s''") + '. At rest when \\(v = 0\\). Speed is \\(|v|\\).'],
    closing: ['Rates along one road', 'Objects moving toward each other close the gap at the sum of their speeds. Moving the same way, the gap changes at the difference.'],
    growth: ['Exponential growth and decay', 'If ' + m('\\dfrac{dy}{dt} = ky') + ' then ' + m('y = y_0e^{kt}') + '. Half-life: ' + m('t_{1/2} = \\dfrac{\\ln 2}{|k|}') + '.'],
    cooling: ["Newton's law of cooling", m('T(t) = T_s + (T_0 - T_s)e^{kt}') + ', where \\(T_s\\) is the temperature of the surroundings.'],
    related: ['Related rates', 'Draw and label. Write an equation relating the quantities. Differentiate both sides with respect to \\(t\\). Only then substitute the given values and solve.'],
    geom: ['Geometry', 'Pythagoras ' + m('x^2 + y^2 = z^2') + '. Circle ' + m('A = \\pi r^2,\\; C = 2\\pi r') + '. Sphere ' + m('V = \\tfrac43\\pi r^3,\\; S = 4\\pi r^2') + '. Cylinder ' + m('V = \\pi r^2h') + '. Cone ' + m('V = \\tfrac13\\pi r^2h') + '.'],
    linapprox: ['Linear approximation', m("f(x) \\approx L(x) = f(a) + f'(a)(x - a)") + ' for \\(x\\) near \\(a\\). Differential: ' + m("dy = f'(x)\\,dx") + '.'],
    hyper: ['Hyperbolic functions', m('\\sinh x = \\dfrac{e^x - e^{-x}}{2}') + ', ' + m('\\cosh x = \\dfrac{e^x + e^{-x}}{2}') + ', ' + m('\\tanh x = \\dfrac{\\sinh x}{\\cosh x}') + '. ' + m("(\\sinh x)' = \\cosh x") + ', ' + m("(\\cosh x)' = \\sinh x") + ', ' + m('\\cosh^2 x - \\sinh^2 x = 1') + '.'],
    critical: ['Critical number', 'A number \\(c\\) in the domain where ' + m("f'(c) = 0") + ' or \\(f\'(c)\\) does not exist. Local extremes happen only at critical numbers.'],
    evt: ['Extreme Value Theorem', 'A function continuous on a closed interval \\([a, b]\\) has an absolute maximum and an absolute minimum there.'],
    closed: ['Closed interval method', 'Find the critical numbers in \\((a, b)\\). Evaluate \\(f\\) at those and at both endpoints. The largest value is the absolute maximum, the smallest the absolute minimum.'],
    rolle: ["Rolle's Theorem", 'If \\(f\\) is continuous on \\([a, b]\\), differentiable on \\((a, b)\\) and \\(f(a) = f(b)\\), then ' + m("f'(c) = 0") + ' for some \\(c\\) in \\((a, b)\\).'],
    mvt: ['Mean Value Theorem', 'If \\(f\\) is continuous on \\([a, b]\\) and differentiable on \\((a, b)\\), then ' + m("f'(c) = \\dfrac{f(b) - f(a)}{b - a}") + ' for some \\(c\\) in \\((a, b)\\).'],
    incdec: ['Increasing and decreasing test', m("f' \\gt 0") + ' on an interval: increasing. ' + m("f' \\lt 0") + ': decreasing.'],
    first: ['First derivative test', 'At a critical number, \\(f\'\\) changing from \\(+\\) to \\(-\\) gives a local maximum; from \\(-\\) to \\(+\\) a local minimum; no change, neither.'],
    concav: ['Concavity test', m("f'' \\gt 0") + ': concave up. ' + m("f'' \\lt 0") + ': concave down. An inflection point is where the concavity changes.'],
    second: ['Second derivative test', 'If ' + m("f'(c) = 0") + ': ' + m("f''(c) \\gt 0") + ' gives a local minimum, ' + m("f''(c) \\lt 0") + ' a local maximum.'],
    lhop: ["l'Hospital's Rule", 'If ' + m('\\lim \\dfrac fg') + ' has the form \\(\\tfrac00\\) or \\(\\tfrac\\infty\\infty\\), then ' + m("\\lim \\dfrac{f}{g} = \\lim \\dfrac{f'}{g'}") + ' when the second limit exists. Differentiate top and bottom separately.'],
    slant: ['Slant asymptote', 'When the top of a rational function has degree one more than the bottom, divide. The quotient \\(y = mx + b\\) is the slant asymptote.'],
    sketch: ['Curve sketching checklist', 'Domain, intercepts, symmetry, asymptotes, intervals of increase and decrease, local extremes, concavity and inflection points.'],
    optim: ['Optimization', 'Name the quantity to optimize and write it as a function of one variable, using the constraint to remove the others. Find its domain, set the derivative to 0, and check that the critical number gives a maximum or minimum.'],
    revenue: ['Revenue', 'Revenue = price × quantity sold: ' + m('R(x) = x\\,p(x)') + '.'],
    newton: ["Newton's method", m("x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}") + '.'],
    antitable: ['Antiderivatives', d('\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\;(n \\ne -1)') + ', ' + d('\\int \\dfrac1x\\,dx = \\ln|x| + C') + ', ' + d('\\int e^x\\,dx = e^x + C') + ', ' + d('\\int \\cos x\\,dx = \\sin x + C') + ', ' + d('\\int \\sin x\\,dx = -\\cos x + C') + ', ' + d('\\int \\sec^2 x\\,dx = \\tan x + C') + ', ' + d('\\int \\dfrac{1}{1 + x^2}\\,dx = \\tan^{-1} x + C') + '.'],
    anttan: ['Antiderivative of tangent', d('\\int \\tan x\\,dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C') + '.'],
    antlin: ['Linearity', d('\\int (af + bg)\\,dx = a\\int f\\,dx + b\\int g\\,dx') + '. Rewrite roots and fractions as powers first: ' + m('\\sqrt{x} = x^{1/2}') + ', ' + m('\\dfrac{1}{x^2} = x^{-2}') + '.'],
    riemann: ['Riemann sum', d('\\int_a^b f(x)\\,dx \\approx \\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x') + ' with ' + m('\\Delta x = \\dfrac{b - a}{n}') + '. Left endpoints ' + m('x_{i-1}') + ', right endpoints ' + m('x_i') + '.'],
    intprop: ['Properties of the integral', d('\\int_a^b f = -\\int_b^a f') + ', ' + d('\\int_a^b f = \\int_a^c f + \\int_c^b f') + ', ' + d('\\int_a^b (cf \\pm g) = c\\int_a^b f \\pm \\int_a^b g') + '. An integral is signed area.'],
    ftc1: ['Fundamental Theorem, part 1', d('\\dfrac{d}{dx} \\int_a^x f(t)\\,dt = f(x)') + '. With an upper limit \\(g(x)\\): ' + m("f(g(x))\\,g'(x)") + '.'],
    ftc2: ['Fundamental Theorem, part 2', d('\\int_a^b f(x)\\,dx = F(b) - F(a)') + ' where ' + m("F' = f") + '.'],
    netchange: ['Net Change Theorem', d("\\int_a^b F'(x)\\,dx = F(b) - F(a)") + '. Displacement is ' + d('\\int_a^b v\\,dt') + '; distance traveled is ' + d('\\int_a^b |v|\\,dt') + '.'],
    usub: ['Substitution rule', d("\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du") + ' with \\(u = g(x)\\). For a definite integral, change the limits to \\(u = g(a)\\) and \\(u = g(b)\\).'],
    avgval: ['Average value', m('f_{\\text{avg}} = \\dfrac{1}{b - a}') + d('\\int_a^b f(x)\\,dx') + '.']
  };

  // What each textbook section's part of the sheet lists.
  const sheet = {
    '2.1': ['avgrate'], '2.2': ['limdef', 'onesided'], '2.3': ['limlaws', 'dirsub', 'zerozero', 'diffsq', 'squeeze', 'sinx'], '2.4': ['epsdelta'], '2.5': ['contdef', 'contfam', 'ivt'], '2.6': ['liminf', 'sqrtinf', 'hasym'], '2.7': ['derdef', 'tanline'], '2.8': ['diffcont'],
    '3.1': ['power', 'linear', 'exp'], '3.2': ['product', 'quotient'], '3.3': ['trig', 'sinx'], '3.4': ['chain'], '3.5': ['implicit'], '3.6': ['ln', 'invtrig', 'logdiff'], '3.7': ['motion', 'closing'], '3.8': ['growth', 'cooling'], '3.9': ['related', 'geom'], '3.10': ['linapprox'], '3.11': ['hyper'],
    '4.1': ['critical', 'evt', 'closed'], '4.2': ['rolle', 'mvt'], '4.3': ['incdec', 'first', 'concav', 'second'], '4.4': ['lhop'], '4.5': ['sketch', 'slant'], '4.7': ['optim', 'revenue'], '4.8': ['newton'], '4.9': ['antitable', 'anttan', 'antlin'],
    '5.1': ['riemann'], '5.2': ['intprop'], '5.3': ['ftc1', 'ftc2'], '5.4': ['netchange'], '5.5': ['usub'], '6.5': ['avgval']
  };

  // For each problem type: the rules it needs, then the steps that solve it.
  const H = {
    'calc1.avgvel': [['avgrate'], ['Find \\(s\\) at the two times.', 'Subtract the positions and divide by the time between them.']],
    'calc1.onesided': [['onesided'], ['Decide which piece of the formula applies on the side you are approaching from.', 'That piece is a polynomial, so substitute the number into it.']],
    'calc1.limit': [['dirsub', 'zerozero', 'diffsq', 'sinx'], ['Try substituting. If you get a number, that is the limit.', 'If you get \\(\\tfrac00\\), factor the top and cancel the common factor.', 'For \\(\\dfrac{\\sin kx}{x}\\), use the special limit: the answer is \\(k\\).', 'Substitute again in what is left.']],
    'calc1.limrat': [['zerozero', 'diffsq'], ['Substituting gives \\(\\tfrac00\\), so the expression has to be rewritten.', 'With a square root, multiply top and bottom by the conjugate. Otherwise factor the top as a difference of squares or cubes.', 'Cancel the common factor.', 'Substitute.']],
    'calc1.limsub': [['dirsub', 'limlaws'], ['The function is continuous at the point, so the limit laws let you substitute.', 'Replace \\(x\\) by the number and work out each term.', 'Add the terms.']],
    'calc1.epsdelta': [['epsdelta'], ['Write \\(|f(x) - L|\\) and factor out the slope: it is \\(|m|\\,|x - a|\\).', 'You need \\(|m|\\,|x - a| \\lt \\varepsilon\\), which is \\(|x - a| \\lt \\varepsilon / |m|\\).', 'So \\(\\delta = \\varepsilon / |m|\\). Put in the numbers.']],
    'calc1.cont': [['contdef'], ['The function can only break where the formula changes.', 'Substitute that \\(x\\) into both pieces.', 'Set the two results equal and solve for \\(k\\).']],
    'calc1.contat': [['contdef', 'zerozero'], ['Find the limit at the point. If substitution gives \\(\\tfrac00\\), factor and cancel first.', 'Find the value of the function at the point.', 'The function is continuous there exactly when the two are equal.']],
    'calc1.ivt': [['ivt', 'contfam'], ['Call the left side \\(f(x)\\). It is a polynomial, so it is continuous everywhere.', 'Evaluate \\(f\\) at integers until the sign changes from one integer to the next.', 'By the Intermediate Value Theorem there is a root between those two integers.']],
    'calc1.liminf': [['liminf', 'sqrtinf'], ['Find the highest power of \\(x\\) in the denominator. Under a square root, \\(x^2\\) counts as \\(|x|\\).', 'Divide the top and the bottom by it.', 'Every term with \\(x\\) left in a denominator goes to 0.', 'Watch the sign when \\(x \\to -\\infty\\): \\(\\sqrt{x^2} = -x\\).']],
    'precalc.liminf': [['liminf'], ['Compare the degree of the top with the degree of the bottom.', 'Same degree: the limit is the ratio of the leading coefficients.', 'Bottom degree higher: the limit is 0.']],
    'calc1.tangent': [['derdef', 'power', 'tanline'], ['Differentiate the function.', 'Substitute the \\(x\\)-value into the derivative. That number is the slope.']],
    'calc1.slopeat': [['power', 'linear'], ['Differentiate term by term with the power rule.', 'Substitute the number into \\(f\'(x)\\).']],
    'calc1.second': [['power', 'linear'], ['Differentiate once to get \\(f\'(x)\\).', 'Differentiate \\(f\'(x)\\) again.']],
    'calc1.power': [['power', 'linear'], ['Take one term at a time.', 'Multiply the coefficient by the exponent and lower the exponent by 1.', 'The constant term has derivative 0.']],
    'calc1.product': [['product', 'quotient', 'trig', 'exp', 'ln'], ['Decide whether it is a product or a quotient and name the two parts \\(f\\) and \\(g\\).', 'Differentiate each part on its own.', 'Put the four pieces into the product rule or the quotient rule.', 'Simplify.']],
    'calc1.prodquot': [['product', 'quotient', 'power'], ['Name the two parts \\(u\\) and \\(v\\) and find \\(u\'\\) and \\(v\'\\).', 'Product: \\(u\'v + uv\'\\). Quotient: \\(\\dfrac{u\'v - uv\'}{v^2}\\).', 'Multiply out the top and collect like terms. Leave \\(v^2\\) unexpanded.']],
    'calc1.trigexp': [['trig', 'exp', 'ln', 'linear'], ['Differentiate one term at a time.', 'Use the table: \\(\\sin \\to \\cos\\), \\(\\cos \\to -\\sin\\), \\(e^x \\to e^x\\), \\(\\ln x \\to \\tfrac1x\\).', 'Keep each coefficient and watch the sign on the cosine term.']],
    'calc1.chain': [['chain', 'trig', 'exp', 'ln', 'power'], ['Name the inside function \\(u\\) and the outside function.', 'Differentiate the outside, leaving \\(u\\) untouched.', 'Multiply by \\(u\'\\).']],
    'calc1.chain2': [['chain', 'power'], ['Outside is a power, inside is a line. \\(f\'(x) = n(\\text{inside})^{n-1} \\cdot (\\text{inside})\'\\).', 'Substitute the \\(x\\)-value.']],
    'calc1.chainq': [['chain', 'trig', 'ln', 'invtrig'], ['Name the inside function \\(u\\) (the polynomial).', 'Differentiate the outside function with \\(u\\) left alone.', 'Multiply by \\(u\'\\), using the power rule.', 'Tidy up: put the polynomial factor in front.']],
    'calc1.implicit': [['implicit'], ['Differentiate both sides with respect to \\(x\\). Each \\(y\\) term picks up a factor \\(y\'\\).', 'Solve for \\(y\'\\).', 'Substitute the coordinates of the point.']],
    'calc1.implicit2': [['implicit', 'product'], ['Differentiate both sides with respect to \\(x\\). Use the product rule on \\(xy\\).', 'Move every term with \\(y\'\\) to one side and factor \\(y\'\\) out.', 'Divide to get \\(y\'\\) in terms of \\(x\\) and \\(y\\).', 'Substitute the point.']],
    'calc1.logdiff': [['ln', 'invtrig', 'logdiff', 'chain'], ['For \\(\\ln u\\) the derivative is \\(u\'/u\\). For \\(\\tan^{-1} u\\) it is \\(u\'/(1 + u^2)\\).', 'For a variable raised to a variable, take \\(\\ln\\) of both sides first.', 'Differentiate, then multiply through by \\(y\\).']],
    'calc1.motion': [['motion', 'power'], ['Velocity is the derivative of position. Acceleration is the derivative of velocity.', 'At rest means \\(v(t) = 0\\): factor and solve.', 'For a value at a time, substitute \\(t\\).']],
    'calc1.ratesci': [['exp', 'chain', 'closing'], ['A rate of change is a derivative. For \\(Ae^{kt}\\) the derivative is \\(Ake^{kt}\\).', 'Substitute the time.', 'For two cars on one road, add the speeds if they approach each other and subtract if they move the same way.']],
    'de.growth': [['growth'], ['Write \\(y = y_0e^{kt}\\).', 'Use the given data to find \\(k\\) (take \\(\\ln\\) of both sides).', 'Substitute the time asked for.']],
    'de.halflife': [['growth'], ['Half-life and \\(k\\) are tied by \\(t_{1/2} = \\ln 2 / |k|\\).', 'Write \\(y = y_0e^{kt}\\), or \\(y = y_0(\\tfrac12)^{t/t_{1/2}}\\).', 'Substitute and solve.']],
    'de.newton': [['cooling'], ['Write \\(T(t) = T_s + (T_0 - T_s)e^{kt}\\).', 'Use the given reading to find \\(k\\).', 'Substitute the time asked for.']],
    'calc1.related': [['related', 'geom', 'chain'], ['Write the formula linking the two quantities (area, volume, or Pythagoras).', 'Differentiate both sides with respect to \\(t\\).', 'Substitute the given rate and the size at that moment.', 'Solve for the unknown rate.']],
    'calc1.ladder': [['related', 'geom'], ['Let \\(x\\) and \\(y\\) be the two legs. The hypotenuse links them: \\(x^2 + y^2 = z^2\\).', 'Differentiate with respect to \\(t\\): \\(2x\\,x\' + 2y\\,y\' = 2z\\,z\'\\). For a ladder \\(z\' = 0\\).', 'Find the missing side at that moment with Pythagoras.', 'Substitute. A length that is shrinking has a negative rate. Solve for the unknown rate.']],
    'calc1.linapprox': [['linapprox'], ['Pick \\(a\\): the nearby number where the function is easy.', 'Find \\(f(a)\\) and \\(f\'(a)\\).', 'Use \\(L(x) = f(a) + f\'(a)(x - a)\\) at the \\(x\\) you want.']],
    'calc1.hyper': [['hyper', 'chain'], ['For a derivative use \\((\\sinh)\' = \\cosh\\), \\((\\cosh)\' = \\sinh\\) and the chain rule; \\(\\cosh 0 = 1\\), \\(\\sinh 0 = 0\\).', 'For an exact value write the function with \\(e^x\\) and \\(e^{-x}\\), and use \\(e^{\\ln k} = k\\).']],
    'calc1.critical': [['critical', 'power'], ['Differentiate.', 'Set \\(f\'(x) = 0\\) and solve.']],
    'calc1.absext': [['closed', 'critical', 'evt'], ['Differentiate and solve \\(f\'(x) = 0\\).', 'Keep only the critical numbers inside the interval.', 'Evaluate \\(f\\) at those and at both endpoints.', 'Pick the largest or smallest value.']],
    'calc1.absext2': [['closed', 'critical', 'evt'], ['Differentiate and factor \\(f\'(x)\\) to find the critical numbers.', 'Evaluate \\(f\\) at each critical number in the interval and at both endpoints.', 'The smallest of those values is the absolute minimum and the largest is the absolute maximum.']],
    'calc1.mvt': [['mvt'], ['A polynomial is continuous and differentiable, so the theorem applies.', 'Compute the average slope \\(\\dfrac{f(b) - f(a)}{b - a}\\).', 'Set \\(f\'(c)\\) equal to it and solve.', 'Keep the solution that lies inside \\((a, b)\\).']],
    'calc1.incdec': [['incdec', 'critical'], ['Differentiate and factor \\(f\'(x)\\).', 'The critical numbers cut the line into intervals.', 'Test the sign of \\(f\'\\) on each interval.']],
    'calc1.inflection': [['concav'], ['Differentiate twice.', 'Solve \\(f\'\'(x) = 0\\).', 'Check that \\(f\'\'\\) changes sign there.']],
    'calc1.inflect2': [['concav', 'power'], ['Differentiate twice and factor \\(h\'\'(x)\\).', 'Solve \\(h\'\'(x) = 0\\).', 'Test the sign of \\(h\'\'\\) between and outside the solutions: negative means concave down.', 'The inflection points are where the sign changes.']],
    'calc1.lhopital': [['lhop', 'trig', 'exp'], ['Substitute to confirm the form \\(\\tfrac00\\).', 'Differentiate the top and the bottom separately (not the quotient rule).', 'Substitute again. If it is still \\(\\tfrac00\\), repeat.']],
    'calc1.slant': [['slant'], ['Divide the numerator by the denominator (long or synthetic division).', 'The quotient \\(mx + k\\) is the asymptote; the remainder term goes to 0.']],
    'calc1.sketch': [['first', 'concav', 'critical'], ['Differentiate and factor \\(f\'(x)\\) to get the critical numbers.', 'Sign of \\(f\'\\): \\(+\\) to \\(-\\) is a local maximum, \\(-\\) to \\(+\\) a local minimum.', 'Solve \\(f\'\'(x) = 0\\) for the inflection point.', 'For the values, substitute the critical numbers into \\(f\\).']],
    'calc1.optim': [['optim'], ['Write the quantity to maximize using two variables.', 'Use the condition given to write it with one variable.', 'Set the derivative to 0 and solve.', 'Substitute back to get the largest value.']],
    'calc1.revenue': [['revenue', 'optim', 'product'], ['Write revenue as price times quantity, in one variable.', 'Multiply out and differentiate.', 'Set \\(R\' = 0\\) and solve.', '\\(R\'\' \\lt 0\\), so it is a maximum. Answer what was asked: the price.']],
    'calc1.newton': [['newton'], ['Find \\(f\'(x)\\).', 'Compute \\(f(x_1)\\) and \\(f\'(x_1)\\).', 'Substitute into \\(x_2 = x_1 - f(x_1)/f\'(x_1)\\).']],
    'calc1.antider': [['antitable', 'antlin'], ['Take one term at a time and keep its coefficient.', 'Powers: raise the exponent by 1 and divide by the new exponent. Others: use the table.', 'Add \\(C\\), and check by differentiating.']],
    'calc1.antitrig': [['antitable', 'antlin'], ['Take one term at a time.', '\\(\\cos \\to \\sin\\), \\(\\sin \\to -\\cos\\), \\(e^x \\to e^x\\), \\(\\tfrac1x \\to \\ln x\\), \\(\\sqrt{x} = x^{1/2} \\to \\tfrac23x^{3/2}\\).', 'Add \\(C\\), and check by differentiating.']],
    'calc1.antider2': [['antitable', 'antlin', 'anttan'], ['Rewrite roots and fractions as powers of \\(x\\).', 'Antidifferentiate term by term with the power rule and the table.', 'For \\(\\tan x\\) use \\(-\\ln|\\cos x|\\).', 'Add \\(C\\), and check by differentiating.']],
    'calc1.riemann': [['riemann'], ['Find \\(\\Delta x = (b - a)/n\\) and mark the subintervals.', 'List the sample points: left endpoints or right endpoints.', 'Add \\(f\\) at those points and multiply by \\(\\Delta x\\).']],
    'calc1.defprop': [['intprop'], ['Decide which property fits: splitting the interval, reversing the limits, or linearity.', 'For an integral read as area, sketch the region and use geometry.']],
    'calc1.ftc1': [['ftc1', 'chain'], ['Replace \\(t\\) in the integrand by the upper limit.', 'If the upper limit is not just \\(x\\), multiply by its derivative.']],
    'calc1.defint': [['ftc2', 'antitable'], ['Find an antiderivative \\(F\\).', 'Compute \\(F(b) - F(a)\\).']],
    'calc1.defint2': [['ftc2', 'antitable'], ['Find an antiderivative from the table.', 'Compute \\(F(b) - F(a)\\), using exact values such as \\(\\cos\\pi = -1\\) and \\(\\ln e = 1\\).']],
    'calc1.netchange': [['netchange', 'ftc2'], ['Displacement: integrate \\(v\\) over the whole interval.', 'Distance: find where \\(v = 0\\), integrate on each side, and add the absolute values.']],
    'calc1.avgval': [['avgval', 'ftc2'], ['Integrate \\(f\\) over the interval.', 'Divide by the length of the interval.']],
    'calc2.usub': [['usub', 'antitable'], ['Choose \\(u\\) as the inside function and find \\(du\\).', 'Rewrite the integral in \\(u\\), including the limits.', 'Integrate and evaluate.']],
    'calc2.usubdef': [['usub', 'antitable'], ['Choose \\(u\\) as the inside function and find \\(du\\).', 'Change the limits to \\(u\\)-values.', 'Integrate and evaluate.']]
  };

  const order = () => [].concat(...M.stewart.chapters.map(ch => ch.sections.map(s => s[0])));
  let secMap = null;
  const secOf = gid => {
    if (!secMap) { secMap = {}; M.stewart.chapters.forEach(ch => ch.sections.forEach(s => s[3].forEach(id => { if (!secMap[id]) secMap[id] = s[0]; }))); }
    return secMap[gid] || null;
  };
  const list = keys => (keys || []).map(k => F[k]).filter(Boolean);
  M.formulas = {
    secOf,
    // [name, statement] pairs for a textbook section
    section: sec => list(sheet[sec]),
    // { sec, title, chapter, items } for the sections given, in book order
    sheetFor(secs) {
      const want = new Set(secs), out = [];
      M.stewart.chapters.forEach(ch => ch.sections.forEach(s => { if (want.has(s[0]) && sheet[s[0]]) out.push({ sec: s[0], title: s[1], chapter: 'Chapter ' + ch.n + ': ' + ch.title, items: list(sheet[s[0]]) }); }));
      return out;
    },
    // the rules and the steps for one question (p is a problem or a theory question)
    help(p) {
      const hp = !p.theory && H[p.gid], sec = p.theory ? (order().includes(p.tag) ? p.tag : null) : secOf(p.gid);
      return { sec, rules: hp ? list(hp[0]) : list(sheet[sec]), steps: hp ? hp[1] : [] };
    },
    // Shown under a wrong answer: the method step by step, then this problem worked.
    explain(p) {
      const steps = p.theory ? [] : M.formulas.help(p).steps;
      if (!steps.length) return p.sol ? '<div>' + p.sol + '</div>' : '';
      return '<div class="exhow"><b>Step by step</b><ol>' + steps.map(s => '<li>' + s + '</li>').join('') + '</ol>' + (p.sol ? '<b>Worked example: this problem</b><div>' + p.sol + '</div>' : '') + '</div>';
    }
  };
})();
