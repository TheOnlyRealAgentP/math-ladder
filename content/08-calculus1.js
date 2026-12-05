MATH.course({
  id: 'calculus1', title: 'Calculus I', level: 'Calculus', prefix: 'calc1',
  blurb: 'Limits, derivatives and their applications, then integrals and the Fundamental Theorem of Calculus.',
  lessons: [
    {
      id: 'limits', title: 'Limits and continuity', practice: ['calc1.limit'],
      html: String.raw`
<p>\(\displaystyle\lim_{x\to a} f(x) = L\) means \(f(x)\) can be made as close to \(L\) as you like by taking \(x\) close enough to \(a\), without ever needing \(x = a\).</p>
<div class="box"><b>How to evaluate a limit</b>
<ol><li><b>Substitute.</b> If you get a number, you are done.</li>
<li>If you get \(\frac00\), <b>simplify</b>: factor and cancel, multiply by a conjugate, or combine fractions. Then substitute again.</li>
<li>If you get \(\frac{\text{nonzero}}{0}\), the function blows up: check the sign on each side for \(\pm\infty\).</li></ol></div>
<div class="box ex"><b>Conjugate example</b>
\[\lim_{x\to 0}\frac{\sqrt{x+4} - 2}{x} = \lim_{x\to 0}\frac{(x + 4) - 4}{x(\sqrt{x+4} + 2)} = \lim_{x\to 0}\frac{1}{\sqrt{x+4} + 2} = \frac14\]</div>
<p>Two limits to memorize: \(\displaystyle\lim_{x\to 0}\frac{\sin x}{x} = 1\) and \(\displaystyle\lim_{x\to 0}\frac{1 - \cos x}{x} = 0\).</p>
<div data-calc="limit"></div>
<h2>One-sided limits</h2>
<p>\(\lim_{x\to a^-}\) approaches from the left and \(\lim_{x\to a^+}\) from the right. The two-sided limit exists only when both agree.</p>
<h2>Continuity</h2>
<p>\(f\) is <b>continuous</b> at \(a\) if \(\lim_{x\to a} f(x) = f(a)\): the limit exists, the function is defined there, and they match. You can draw a continuous graph without lifting your pencil. Polynomials, \(\sin\), \(\cos\), \(e^x\) and their combinations are continuous wherever they are defined.</p>
<div class="box"><b>Intermediate Value Theorem</b> If \(f\) is continuous on \([a, b]\), it takes every value between \(f(a)\) and \(f(b)\). In particular, if \(f(a)\) and \(f(b)\) have opposite signs, there is a root between them.</div>`
    },
    {
      id: 'derivative-definition', title: 'The derivative', practice: ['calc1.tangent'],
      html: String.raw`
<p>The slope of a curve changes from point to point. To find the slope at one point, take a second point nearby, draw the <b>secant line</b> through both, and slide the second point toward the first. The secant lines approach the <b>tangent line</b>, and their slopes approach the <b>derivative</b>.</p>
<div data-widget="secant"></div>
<div class="box"><b>Definition</b>
\[f'(x) = \lim_{h\to 0}\frac{f(x + h) - f(x)}{h}\]</div>
<p>Other notations for the same thing: \(\dfrac{dy}{dx}\), \(\dfrac{d}{dx}f(x)\), \(y'\).</p>
<div class="box ex"><b>Example</b> Differentiate \(f(x) = x^2\) from the definition.
\[\frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \;\longrightarrow\; 2x \text{ as } h\to 0\]
So \(f'(x) = 2x\). At \(x = 3\) the slope of the parabola is 6.</div>
<h2>What the derivative means</h2>
<ul><li><b>Geometrically:</b> the slope of the tangent line.</li>
<li><b>Physically:</b> the instantaneous rate of change. If \(s(t)\) is position, \(s'(t)\) is velocity and \(s''(t)\) is acceleration.</li></ul>
<p>The tangent line at \(x = a\) is \(y = f(a) + f'(a)(x - a)\). Near \(a\), this line is a good approximation to the function (<b>linear approximation</b>).</p>
<div class="box warn"><b>Where derivatives fail</b> A function is not differentiable at a corner (like \(|x|\) at 0), a cusp, a vertical tangent, or a discontinuity. Differentiable implies continuous, but not the other way round.</div>`
    },
    {
      id: 'derivative-rules', title: 'Differentiation rules', practice: ['calc1.power', 'calc1.product'],
      html: String.raw`
<p>Nobody uses the limit definition every time. These rules cover almost every function you will meet.</p>
<div class="box"><b>Basic rules</b>
<ul><li>Constant: \(\dfrac{d}{dx}c = 0\)</li>
<li>Power: \(\dfrac{d}{dx}x^n = nx^{n-1}\) for any real \(n\)</li>
<li>Constant multiple: \((cf)' = cf'\)</li>
<li>Sum and difference: \((f \pm g)' = f' \pm g'\)</li></ul></div>
<div class="box"><b>Product and quotient</b>
\[(fg)' = f'g + fg' \qquad\qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}\]</div>
<div class="tablewrap"><table class="t"><tr><th>\(f(x)\)</th><th>\(f'(x)\)</th><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr>
<tr><td>\(\sin x\)</td><td>\(\cos x\)</td><td>\(e^x\)</td><td>\(e^x\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(-\sin x\)</td><td>\(a^x\)</td><td>\(a^x\ln a\)</td></tr>
<tr><td>\(\tan x\)</td><td>\(\sec^2 x\)</td><td>\(\ln x\)</td><td>\(\dfrac1x\)</td></tr>
<tr><td>\(\sec x\)</td><td>\(\sec x\tan x\)</td><td>\(\arcsin x\)</td><td>\(\dfrac{1}{\sqrt{1 - x^2}}\)</td></tr>
<tr><td>\(\sqrt{x}\)</td><td>\(\dfrac{1}{2\sqrt x}\)</td><td>\(\arctan x\)</td><td>\(\dfrac{1}{1 + x^2}\)</td></tr></table></div>
<div class="box ex"><b>Power rule</b> \(\dfrac{d}{dx}\left(4x^3 - \dfrac{2}{x} + \sqrt{x}\right) = \dfrac{d}{dx}\left(4x^3 - 2x^{-1} + x^{1/2}\right) = 12x^2 + \dfrac{2}{x^2} + \dfrac{1}{2\sqrt x}\)</div>
<div class="box ex"><b>Product rule</b> \(\dfrac{d}{dx}\left(x^2\sin x\right) = 2x\sin x + x^2\cos x\)</div>
<div class="box ex"><b>Quotient rule</b> \(\dfrac{d}{dx}\left(\dfrac{x}{x^2 + 1}\right) = \dfrac{(1)(x^2 + 1) - x(2x)}{(x^2+1)^2} = \dfrac{1 - x^2}{(x^2 + 1)^2}\)</div>
<div data-calc="derivative"></div>`
    },
    {
      id: 'chain-rule', title: 'The chain rule and implicit differentiation', practice: ['calc1.chain'],
      html: String.raw`
<p>The <b>chain rule</b> differentiates a function inside another function.</p>
<div class="box">\[\frac{d}{dx}f(g(x)) = f'(g(x))\cdot g'(x) \qquad\text{or}\qquad \frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\]
In words: derivative of the outside (leave the inside alone), times derivative of the inside.</div>
<div class="box ex"><b>Examples</b>
<ul><li>\(\dfrac{d}{dx}(3x + 1)^5 = 5(3x + 1)^4 \cdot 3 = 15(3x+1)^4\)</li>
<li>\(\dfrac{d}{dx}\sin(x^2) = \cos(x^2)\cdot 2x\)</li>
<li>\(\dfrac{d}{dx}e^{-4x} = -4e^{-4x}\)</li>
<li>\(\dfrac{d}{dx}\ln(x^2 + 1) = \dfrac{2x}{x^2 + 1}\)</li>
<li>Two layers: \(\dfrac{d}{dx}\cos^3(2x) = 3\cos^2(2x)\cdot(-\sin 2x)\cdot 2\)</li></ul></div>
<h2>Implicit differentiation</h2>
<p>When \(y\) is tangled up with \(x\), as in \(x^2 + y^2 = 25\), differentiate both sides with respect to \(x\), treating \(y\) as a function of \(x\). Every time you differentiate a \(y\) term, the chain rule adds a factor of \(\frac{dy}{dx}\). Then solve for \(\frac{dy}{dx}\).</p>
<div class="box ex"><b>Example</b> \(x^2 + y^2 = 25\)
\[2x + 2y\frac{dy}{dx} = 0 \Rightarrow \frac{dy}{dx} = -\frac{x}{y}\]
At the point \((3, 4)\) the slope is \(-\frac34\).</div>
<h2>Related rates</h2>
<p>If two quantities are linked by an equation, differentiating with respect to time links their rates of change.</p>
<div class="box ex"><b>Example</b> A balloon's radius grows at 2 cm/s. How fast is its volume growing when \(r = 5\)?
\[V = \tfrac43\pi r^3 \Rightarrow \frac{dV}{dt} = 4\pi r^2\frac{dr}{dt} = 4\pi(25)(2) = 200\pi \text{ cm}^3/\text{s}\]</div>
<div data-calc="derivative"></div>`
    },
    {
      id: 'applications', title: 'Applications of derivatives', practice: ['calc1.critical', 'calc1.optim'],
      html: String.raw`
<h2>Increasing, decreasing and extrema</h2>
<p>Where \(f' &gt; 0\) the function rises; where \(f' &lt; 0\) it falls. Peaks and valleys can only happen at <b>critical points</b>, where \(f'(x) = 0\) or \(f'\) is undefined.</p>
<div class="box"><b>First derivative test</b> At a critical point, if \(f'\) changes from + to −, it is a local maximum; from − to +, a local minimum; no sign change, neither.</div>
<div class="box"><b>Second derivative test</b> If \(f'(c) = 0\): \(f''(c) &gt; 0\) means a local minimum (concave up), \(f''(c) &lt; 0\) a local maximum (concave down).</div>
<p>The second derivative describes <b>concavity</b>. A point where concavity changes is an <b>inflection point</b>.</p>
<div class="box ex"><b>Example</b> \(f(x) = x^3 - 3x\). \(f'(x) = 3x^2 - 3 = 0\) at \(x = \pm1\). \(f''(x) = 6x\): \(f''(-1) &lt; 0\) so \(x = -1\) is a local max; \(f''(1) &gt; 0\) so \(x = 1\) is a local min. Inflection at \(x = 0\).</div>
<p>On a closed interval, the absolute max and min occur at critical points or endpoints: evaluate \(f\) at all of them and compare.</p>
<div data-calc="graph"></div>
<h2>Optimization</h2>
<div class="box"><ol><li>Draw a picture and name the variables.</li><li>Write the quantity to maximize or minimize.</li><li>Use the constraint to get it in one variable.</li><li>Set the derivative to zero and solve.</li><li>Confirm it is the max or min you want.</li></ol></div>
<div class="box ex"><b>Example</b> Fence a rectangle against a river with 100 m of fencing (three sides). With width \(x\), the area is \(A = x(100 - 2x)\). \(A' = 100 - 4x = 0\) gives \(x = 25\): the pen is 25 by 50 with area 1250 m².</div>
<h2>L'Hôpital's rule</h2>
<p>If a limit gives \(\frac00\) or \(\frac\infty\infty\), then \(\displaystyle\lim\frac{f}{g} = \lim\frac{f'}{g'}\), provided the second limit exists.</p>
<div class="box ex">\(\displaystyle\lim_{x\to0}\frac{e^x - 1}{x} = \lim_{x\to0}\frac{e^x}{1} = 1\)</div>
<h2>Newton's method</h2>
<p>To solve \(f(x) = 0\), follow the tangent line to the axis and repeat: \(x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}\).</p>
<div data-calc="newton"></div>`
    },
    {
      id: 'integrals', title: 'Antiderivatives and the definite integral', practice: ['calc1.antider'],
      html: String.raw`
<h2>Antiderivatives</h2>
<p>An <b>antiderivative</b> of \(f\) is a function \(F\) with \(F' = f\). Since constants vanish when differentiated, there is a whole family, written with \(+ C\):</p>
\[\int f(x)\,dx = F(x) + C\]
<div class="tablewrap"><table class="t"><tr><th>\(f(x)\)</th><th>\(\int f(x)\,dx\)</th><th>\(f(x)\)</th><th>\(\int f(x)\,dx\)</th></tr>
<tr><td>\(x^n\) (\(n \ne -1\))</td><td>\(\dfrac{x^{n+1}}{n+1} + C\)</td><td>\(\dfrac1x\)</td><td>\(\ln|x| + C\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(\sin x + C\)</td><td>\(e^x\)</td><td>\(e^x + C\)</td></tr>
<tr><td>\(\sin x\)</td><td>\(-\cos x + C\)</td><td>\(\sec^2 x\)</td><td>\(\tan x + C\)</td></tr>
<tr><td>\(\dfrac{1}{1+x^2}\)</td><td>\(\arctan x + C\)</td><td>\(a^x\)</td><td>\(\dfrac{a^x}{\ln a} + C\)</td></tr></table></div>
<h2>Area under a curve</h2>
<p>How do you find the area under a curve? Slice it into thin rectangles, add them up, and let the rectangles get thinner. This is a <b>Riemann sum</b>, and its limit is the <b>definite integral</b>.</p>
<div data-widget="riemann"></div>
<div class="box">\[\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x \qquad \Delta x = \frac{b - a}{n}\]</div>
<p>The integral counts area below the x-axis as negative, so it gives <b>net</b> area.</p>
<div class="box"><b>Properties</b>
<ul><li>\(\int_a^b [f + g] = \int_a^b f + \int_a^b g\) and \(\int_a^b cf = c\int_a^b f\)</li>
<li>\(\int_a^b f = -\int_b^a f\) and \(\int_a^a f = 0\)</li>
<li>\(\int_a^b f + \int_b^c f = \int_a^c f\)</li></ul></div>`
    },
    {
      id: 'ftc', title: 'The Fundamental Theorem of Calculus', practice: ['calc1.defint'],
      html: String.raw`
<p>Derivatives (slopes) and integrals (areas) look unrelated. The Fundamental Theorem says they are inverse operations, and it turns area problems into antiderivative problems.</p>
<div class="box"><b>Part 1</b> If \(f\) is continuous, the area function \(\displaystyle A(x) = \int_a^x f(t)\,dt\) is an antiderivative of \(f\):
\[\frac{d}{dx}\int_a^x f(t)\,dt = f(x)\]</div>
<div class="box"><b>Part 2</b> If \(F\) is any antiderivative of \(f\), then
\[\int_a^b f(x)\,dx = F(b) - F(a)\]</div>
<div class="box ex"><b>Example</b>
\[\int_1^3 (3x^2 + 2x)\,dx = \Big[x^3 + x^2\Big]_1^3 = (27 + 9) - (1 + 1) = 34\]</div>
<div class="box ex"><b>Example</b> \(\displaystyle\int_0^{\pi}\sin x\,dx = \Big[-\cos x\Big]_0^{\pi} = 1 - (-1) = 2\). One arch of the sine curve has area exactly 2.</div>
<div data-calc="integral"></div>
<h2>Net change</h2>
<p>The integral of a rate of change is the total change:</p>
\[\int_a^b F'(x)\,dx = F(b) - F(a)\]
<p>Integrate velocity to get displacement. Integrate a flow rate to get volume. Integrate marginal cost to get the change in cost.</p>
<div class="box ex"><b>Example</b> A car's velocity is \(v(t) = 3t^2\) m/s. From \(t = 0\) to \(t = 4\) it travels \(\int_0^4 3t^2\,dt = 64\) m.</div>
<h2>Average value</h2>
<p>The average height of \(f\) on \([a, b]\) is \(\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx\).</p>
<h2>Substitution, briefly</h2>
<p>The chain rule in reverse: if you see a function and its derivative together, let \(u\) be the inside function. \(\int 2x\cos(x^2)\,dx\) with \(u = x^2\), \(du = 2x\,dx\) becomes \(\int\cos u\,du = \sin(x^2) + C\). The next course builds on this.</p>`
    }
  ]
});
