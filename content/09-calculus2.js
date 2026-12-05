MATH.course({
  id: 'calculus2', title: 'Calculus II', level: 'Calculus', prefix: 'calc2',
  blurb: 'Integration techniques, areas and volumes, improper integrals, infinite series and Taylor series.',
  lessons: [
    {
      id: 'substitution-parts', title: 'Substitution and integration by parts', practice: ['calc2.usub', 'calc2.parts'],
      html: String.raw`
<h2>u-substitution</h2>
<p>Substitution reverses the chain rule. Choose \(u\) to be an inside function whose derivative also appears.</p>
<div class="box">\[\int f(g(x))\,g'(x)\,dx = \int f(u)\,du \qquad (u = g(x),\; du = g'(x)\,dx)\]</div>
<div class="box ex"><b>Example</b> \(\displaystyle\int x\sqrt{x^2 + 1}\,dx\). Let \(u = x^2 + 1\), so \(du = 2x\,dx\) and \(x\,dx = \tfrac12 du\):
\[\tfrac12\int u^{1/2}\,du = \tfrac13 u^{3/2} + C = \tfrac13(x^2 + 1)^{3/2} + C\]</div>
<p>For a definite integral, change the limits to \(u\)-values and never go back to \(x\): \(\int_0^1 2x(x^2 + 1)^3\,dx = \int_1^2 u^3\,du = \frac{15}{4}\).</p>
<h2>Integration by parts</h2>
<p>Parts reverses the product rule. Use it for products like \(x e^x\), \(x\sin x\), or \(\ln x\).</p>
<div class="box">\[\int u\,dv = uv - \int v\,du\]</div>
<p>Choose \(u\) to be the factor that gets simpler when differentiated. A common priority order is <b>LIATE</b>: Logs, Inverse trig, Algebraic, Trig, Exponential.</p>
<div class="box ex"><b>Example</b> \(\displaystyle\int x e^x\,dx\). Take \(u = x\), \(dv = e^x dx\), so \(du = dx\), \(v = e^x\):
\[x e^x - \int e^x\,dx = x e^x - e^x + C\]</div>
<div class="box ex"><b>Example</b> \(\displaystyle\int \ln x\,dx\). Take \(u = \ln x\), \(dv = dx\):
\[x\ln x - \int x\cdot\frac1x\,dx = x\ln x - x + C\]</div>
<p>Sometimes you apply parts twice (\(\int x^2 e^x\,dx\)), or the original integral reappears and you solve for it (\(\int e^x\sin x\,dx\)).</p>
<div data-calc="integral"></div>`
    },
    {
      id: 'trig-partial', title: 'Trig integrals, trig substitution and partial fractions',
      html: String.raw`
<h2>Powers of sine and cosine</h2>
<ul><li><b>An odd power:</b> peel off one factor, convert the rest with \(\sin^2 x + \cos^2 x = 1\), and substitute.</li>
<li><b>Both even:</b> use \(\sin^2 x = \frac{1 - \cos 2x}{2}\) and \(\cos^2 x = \frac{1 + \cos 2x}{2}\).</li></ul>
<div class="box ex"><b>Example</b> \(\displaystyle\int\sin^3 x\,dx = \int(1 - \cos^2 x)\sin x\,dx\). With \(u = \cos x\): \(-\int(1 - u^2)\,du = -\cos x + \tfrac13\cos^3 x + C\).</div>
<h2>Trigonometric substitution</h2>
<p>Square roots of quadratics disappear with the right trig substitution:</p>
<div class="tablewrap"><table class="t"><tr><th>Expression</th><th>Substitute</th><th>Identity used</th></tr>
<tr><td>\(\sqrt{a^2 - x^2}\)</td><td>\(x = a\sin\theta\)</td><td>\(1 - \sin^2\theta = \cos^2\theta\)</td></tr>
<tr><td>\(\sqrt{a^2 + x^2}\)</td><td>\(x = a\tan\theta\)</td><td>\(1 + \tan^2\theta = \sec^2\theta\)</td></tr>
<tr><td>\(\sqrt{x^2 - a^2}\)</td><td>\(x = a\sec\theta\)</td><td>\(\sec^2\theta - 1 = \tan^2\theta\)</td></tr></table></div>
<div class="box ex"><b>Example</b> \(\displaystyle\int\frac{dx}{\sqrt{9 - x^2}}\). Let \(x = 3\sin\theta\), \(dx = 3\cos\theta\,d\theta\): the integral becomes \(\int d\theta = \theta + C = \arcsin\frac{x}{3} + C\).</div>
<h2>Partial fractions</h2>
<p>A rational function whose denominator factors can be split into simple pieces that integrate to logarithms.</p>
<div class="box ex"><b>Example</b> \(\displaystyle\int\frac{5x - 1}{(x - 1)(x + 2)}\,dx\). Write
\[\frac{5x - 1}{(x-1)(x+2)} = \frac{A}{x - 1} + \frac{B}{x + 2}\]
Clear denominators: \(5x - 1 = A(x + 2) + B(x - 1)\). Setting \(x = 1\) gives \(A = \frac43\); setting \(x = -2\) gives \(B = \frac{11}{3}\). The integral is \(\frac43\ln|x - 1| + \frac{11}{3}\ln|x + 2| + C\).</div>
<p>If the top degree is not smaller than the bottom, divide first. A repeated factor \((x - a)^2\) needs both \(\frac{A}{x-a}\) and \(\frac{B}{(x-a)^2}\). An irreducible quadratic needs a numerator \(Ax + B\).</p>
<p>The algebra calculator will split fractions for you so you can check your work.</p>
<div data-calc="algebra"></div>`
    },
    {
      id: 'applications', title: 'Area, volume and arc length', practice: ['calc2.area'],
      html: String.raw`
<p>Every formula here comes from the same idea: slice, approximate each slice, add, take the limit.</p>
<div class="box"><b>Area between curves</b>
\[A = \int_a^b \big[\text{top} - \text{bottom}\big]\,dx\]</div>
<div class="box ex"><b>Example</b> Between \(y = x\) and \(y = x^2\): they meet at 0 and 1, so \(A = \int_0^1 (x - x^2)\,dx = \frac12 - \frac13 = \frac16\).</div>
<h2>Volumes of revolution</h2>
<div class="box"><ul>
<li><b>Disks</b> (slices perpendicular to the axis): \(V = \pi\displaystyle\int_a^b R(x)^2\,dx\)</li>
<li><b>Washers</b> (a hole in the middle): \(V = \pi\displaystyle\int_a^b \big[R(x)^2 - r(x)^2\big]\,dx\)</li>
<li><b>Shells</b> (slices parallel to the axis): \(V = 2\pi\displaystyle\int_a^b (\text{radius})(\text{height})\,dx\)</li></ul></div>
<div class="box ex"><b>Disk example</b> Revolve \(y = \sqrt x\), \(0 \le x \le 4\), about the x-axis: \(V = \pi\int_0^4 x\,dx = 8\pi\).</div>
<div class="box ex"><b>Shell example</b> Revolve the region under \(y = x^2\), \(0 \le x \le 2\), about the y-axis: \(V = 2\pi\int_0^2 x\cdot x^2\,dx = 8\pi\).</div>
<h2>Arc length and surface area</h2>
<div class="box">\[L = \int_a^b\sqrt{1 + [f'(x)]^2}\,dx \qquad\qquad S = 2\pi\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\,dx\]</div>
<h2>Physical applications</h2>
<ul><li><b>Work</b> by a variable force: \(W = \int_a^b F(x)\,dx\). For a spring, \(F = kx\).</li>
<li><b>Average value:</b> \(\frac{1}{b-a}\int_a^b f(x)\,dx\)</li>
<li><b>Center of mass</b> of a thin plate: \(\bar x = \frac{1}{A}\int x f(x)\,dx\)</li></ul>
<p>Most of these integrals have no neat antiderivative. The calculator evaluates them numerically; type the full integrand, such as <code>sqrt(1 + (2x)^2)</code> for the length of \(y = x^2\).</p>
<div data-calc="integral"></div>`
    },
    {
      id: 'improper', title: 'Improper integrals', practice: ['calc2.improper'],
      html: String.raw`
<p>An integral is <b>improper</b> if the interval is infinite or the integrand blows up inside it. Define it as a limit of ordinary integrals:</p>
\[\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx\]
<p>If the limit is a finite number the integral <b>converges</b>; otherwise it <b>diverges</b>.</p>
<div class="box ex"><b>Converges</b>
\[\int_1^\infty\frac{1}{x^2}\,dx = \lim_{b\to\infty}\left[-\frac1x\right]_1^b = \lim_{b\to\infty}\left(1 - \frac1b\right) = 1\]
An infinitely long region with a finite area.</div>
<div class="box ex"><b>Diverges</b>
\[\int_1^\infty\frac{1}{x}\,dx = \lim_{b\to\infty}\ln b = \infty\]</div>
<div class="box"><b>The p-test</b> \(\displaystyle\int_1^\infty\frac{1}{x^p}\,dx\) converges when \(p &gt; 1\) (to \(\frac{1}{p-1}\)) and diverges when \(p \le 1\).</div>
<h2>Unbounded integrands</h2>
<p>If \(f\) blows up at an endpoint, approach it with a limit: \(\displaystyle\int_0^1\frac{1}{\sqrt x}\,dx = \lim_{a\to0^+}\Big[2\sqrt x\Big]_a^1 = 2\). If the trouble spot is in the middle, split the integral there.</p>
<div class="box warn"><b>Trap</b> \(\displaystyle\int_{-1}^{1}\frac{1}{x^2}\,dx\) is not \(\left[-\frac1x\right]_{-1}^{1} = -2\). The integrand is unbounded at 0 and the integral diverges.</div>
<h2>Comparison</h2>
<p>If \(0 \le f \le g\) and \(\int g\) converges, so does \(\int f\). If \(\int f\) diverges, so does \(\int g\). This settles convergence without finding an antiderivative: \(\int_1^\infty e^{-x^2}dx\) converges because \(e^{-x^2} \le e^{-x}\) there.</p>
<p>Type <code>inf</code> as a limit in the calculator.</p>
<div data-calc="integral"></div>`
    },
    {
      id: 'series', title: 'Infinite series and convergence tests', practice: ['calc2.geo', 'calc2.conv'],
      html: String.raw`
<p>A <b>series</b> \(\sum_{n=1}^\infty a_n\) adds infinitely many terms. Its <b>partial sums</b> are \(S_N = a_1 + \cdots + a_N\). The series <b>converges</b> to \(S\) if \(S_N \to S\); otherwise it <b>diverges</b>.</p>
<div data-widget="series"></div>
<div class="box"><b>Geometric series</b> \(\displaystyle\sum_{n=0}^\infty ar^n = \frac{a}{1 - r}\) if \(|r| &lt; 1\); it diverges if \(|r| \ge 1\).</div>
<div class="box warn"><b>Divergence test</b> If \(a_n\) does not approach 0, the series diverges. The converse is false: the harmonic series \(\sum\frac1n\) diverges even though its terms go to 0.</div>
<div class="tablewrap"><table class="t"><tr><th>Test</th><th>Use when</th><th>Conclusion</th></tr>
<tr><td>p-series</td><td>\(\sum\frac{1}{n^p}\)</td><td>converges if \(p &gt; 1\), diverges if \(p \le 1\)</td></tr>
<tr><td>Integral</td><td>\(a_n = f(n)\), \(f\) positive and decreasing</td><td>series and \(\int_1^\infty f\) behave alike</td></tr>
<tr><td>Comparison</td><td>terms resemble a known series</td><td>smaller than convergent converges; larger than divergent diverges</td></tr>
<tr><td>Limit comparison</td><td>\(\lim\frac{a_n}{b_n} = c\), \(0 &lt; c &lt; \infty\)</td><td>both converge or both diverge</td></tr>
<tr><td>Alternating</td><td>signs alternate, \(|a_n|\) decreases to 0</td><td>converges</td></tr>
<tr><td>Ratio</td><td>factorials, exponentials</td><td>\(L = \lim\left|\frac{a_{n+1}}{a_n}\right|\): \(L &lt; 1\) converges, \(L &gt; 1\) diverges, \(L = 1\) no information</td></tr>
<tr><td>Root</td><td>\(n\)th powers</td><td>same as ratio, with \(L = \lim\sqrt[n]{|a_n|}\)</td></tr></table></div>
<div class="box ex"><b>Ratio test</b> \(\displaystyle\sum\frac{2^n}{n!}\): \(\left|\frac{a_{n+1}}{a_n}\right| = \frac{2}{n+1} \to 0 &lt; 1\), so it converges.</div>
<p>A series <b>converges absolutely</b> if \(\sum|a_n|\) converges. If it converges but not absolutely, like \(\sum\frac{(-1)^n}{n}\), it converges <b>conditionally</b>.</p>
<div data-calc="series"></div>`
    },
    {
      id: 'taylor', title: 'Power series and Taylor series', practice: ['calc2.taylor', 'calc2.radius'],
      html: String.raw`
<p>A <b>power series</b> is an infinite polynomial, \(\sum_{n=0}^\infty c_n(x - a)^n\). It converges for \(x\) within some distance \(R\) of the center \(a\). \(R\) is the <b>radius of convergence</b>, usually found with the ratio test.</p>
<h2>Taylor series</h2>
<p>If a function can be written as a power series, the coefficients must be:</p>
<div class="box">\[f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x - a)^n = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots\]
With \(a = 0\) it is called a <b>Maclaurin series</b>.</div>
<p>Cutting the series off at degree \(n\) gives the <b>Taylor polynomial</b> \(P_n\), the best polynomial approximation near \(a\). Watch the approximation improve as the degree rises:</p>
<div data-widget="taylor"></div>
<div class="box"><b>Series worth memorizing</b>
\[e^x = \sum\frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (\text{all } x)\]
\[\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \qquad \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (\text{all } x)\]
\[\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \cdots \qquad \ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (|x| &lt; 1)\]</div>
<p>Build new series from old by substituting, differentiating or integrating term by term: \(e^{-x^2} = 1 - x^2 + \frac{x^4}{2!} - \cdots\).</p>
<div class="box"><b>Error bound</b> \(|f(x) - P_n(x)| \le \dfrac{M}{(n+1)!}|x - a|^{n+1}\), where \(M\) bounds \(|f^{(n+1)}|\) between \(a\) and \(x\).</div>
<div class="box ex"><b>Euler's formula</b> Putting \(ix\) into the series for \(e^x\) and separating real and imaginary parts gives \(e^{ix} = \cos x + i\sin x\).</div>
<div data-calc="taylor"></div>`
    }
  ]
});
