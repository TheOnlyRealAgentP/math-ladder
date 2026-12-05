MATH.course({
  id: 'algebra2', title: 'Algebra II', level: 'Algebra', prefix: 'alg2',
  blurb: 'Functions and transformations, complex numbers, polynomials, rational functions, exponentials, logarithms and sequences.',
  lessons: [
    {
      id: 'functions', title: 'Functions and transformations', practice: ['alg2.feval', 'alg2.compose', 'alg2.inverse'],
      html: String.raw`
<p>A <b>function</b> is a rule that gives exactly one output for each input. We write \(f(x)\), read "f of x". The set of allowed inputs is the <b>domain</b>; the set of outputs is the <b>range</b>. On a graph, a function passes the <b>vertical line test</b>: no vertical line hits it twice.</p>
<div class="box ex"><b>Example</b> If \(f(x) = x^2 - 3x\), then \(f(4) = 16 - 12 = 4\) and \(f(a + 1) = (a+1)^2 - 3(a+1) = a^2 - a - 2\).</div>
<h2>Domain</h2>
<p>Start with all real numbers and remove trouble: values that make a denominator zero, or put a negative under an even root, or a non-positive number inside a logarithm. The domain of \(\frac{1}{x - 2}\) is all \(x \ne 2\); the domain of \(\sqrt{x + 3}\) is \(x \ge -3\).</p>
<h2>Transformations</h2>
<p>Starting from a parent graph \(y = f(x)\), the graph of \(y = a\,f(b(x - h)) + k\) is shifted, stretched and flipped:</p>
<div data-widget="transform"></div>
<div class="box"><ul>
<li>\(k\) shifts up or down; \(h\) shifts right (for positive \(h\)) or left.</li>
<li>\(|a| &gt; 1\) stretches vertically; a negative \(a\) flips over the x-axis.</li>
<li>\(|b| &gt; 1\) squeezes horizontally; a negative \(b\) flips over the y-axis.</li></ul></div>
<h2>Composition and inverses</h2>
<p><b>Composition</b> feeds one function into another: \((f \circ g)(x) = f(g(x))\). Work from the inside out.</p>
<p>An <b>inverse function</b> \(f^{-1}\) undoes \(f\). To find it, write \(y = f(x)\), swap \(x\) and \(y\), and solve for \(y\). Only one-to-one functions (those passing the horizontal line test) have inverses.</p>
<div class="box ex"><b>Example</b> \(f(x) = 2x + 6\). Swap: \(x = 2y + 6\). Solve: \(y = \frac{x - 6}{2}\), so \(f^{-1}(x) = \frac{x-6}{2}\).</div>`
    },
    {
      id: 'complex-numbers', title: 'Complex numbers', practice: ['alg2.complex'],
      html: String.raw`
<p>No real number squares to −1, so we define a new one: the <b>imaginary unit</b> \(i\), with \(i^2 = -1\). Then \(\sqrt{-9} = 3i\).</p>
<p>A <b>complex number</b> has the form \(a + bi\), with real part \(a\) and imaginary part \(b\). Every real number is a complex number with \(b = 0\).</p>
<div class="box"><b>Arithmetic</b>
<ul><li>Add and subtract like terms: \((3 + 2i) + (1 - 5i) = 4 - 3i\)</li>
<li>Multiply with FOIL and replace \(i^2\) with −1: \((3 + 2i)(1 - 5i) = 3 - 15i + 2i - 10i^2 = 13 - 13i\)</li>
<li>Divide by multiplying top and bottom by the <b>conjugate</b> of the denominator. The conjugate of \(a + bi\) is \(a - bi\), and \((a + bi)(a - bi) = a^2 + b^2\).</li></ul></div>
<div class="box ex"><b>Example</b> \(\dfrac{2 + i}{1 - i} = \dfrac{(2 + i)(1 + i)}{(1 - i)(1 + i)} = \dfrac{1 + 3i}{2} = \tfrac12 + \tfrac32 i\)</div>
<p>Powers of \(i\) cycle every four: \(i, -1, -i, 1, i, \ldots\)</p>
<h2>The complex plane</h2>
<p>Plot \(a + bi\) as the point \((a, b)\). The <b>modulus</b> \(|a + bi| = \sqrt{a^2 + b^2}\) is its distance from the origin. Adding complex numbers adds them like arrows. Multiplying multiplies their lengths and adds their angles.</p>
<div data-widget="complexplane"></div>
<p>Quadratics with a negative discriminant have two complex solutions that are conjugates of each other: \(x^2 + 4x + 13 = 0\) gives \(x = -2 \pm 3i\).</p>
<div data-calc="complex"></div>`
    },
    {
      id: 'polynomials', title: 'Polynomial functions', practice: ['alg2.remainder'],
      html: String.raw`
<p>A polynomial of degree \(n\) looks like \(f(x) = a_nx^n + \cdots + a_1x + a_0\). Its graph is smooth and unbroken, with at most \(n - 1\) turning points.</p>
<div class="box"><b>End behavior</b> depends only on the leading term \(a_nx^n\):
<ul><li>Even degree: both ends go the same way (up if \(a_n &gt; 0\), down if \(a_n &lt; 0\)).</li>
<li>Odd degree: the ends go opposite ways (down-left and up-right if \(a_n &gt; 0\)).</li></ul></div>
<h2>Zeros and factors</h2>
<p>The <b>factor theorem</b>: \(c\) is a zero of \(f\) exactly when \((x - c)\) is a factor. The <b>remainder theorem</b>: dividing \(f(x)\) by \((x - c)\) leaves remainder \(f(c)\).</p>
<p>A zero's <b>multiplicity</b> is how many times its factor appears. At a zero of odd multiplicity the graph crosses the axis; at even multiplicity it touches and turns back.</p>
<div class="box"><b>Rational root theorem</b> If a polynomial with integer coefficients has a rational zero \(\frac{p}{q}\), then \(p\) divides the constant term and \(q\) divides the leading coefficient.</div>
<div class="box ex"><b>Example</b> Solve \(x^3 - 6x^2 + 11x - 6 = 0\). Candidates are \(\pm1, \pm2, \pm3, \pm6\). Testing: \(f(1) = 0\), so \((x - 1)\) is a factor. Dividing gives \(x^2 - 5x + 6 = (x - 2)(x - 3)\). Zeros: 1, 2, 3.</div>
<div class="box"><b>Fundamental theorem of algebra</b> A degree-\(n\) polynomial has exactly \(n\) complex zeros, counting multiplicity. Non-real zeros of real polynomials come in conjugate pairs.</div>
<div data-calc="polyroots"></div>
<div data-calc="graph"></div>`
    },
    {
      id: 'rational-functions', title: 'Rational and radical functions', practice: ['alg2.rational'],
      html: String.raw`
<p>A <b>rational function</b> is a ratio of polynomials, \(f(x) = \dfrac{p(x)}{q(x)}\). It is undefined wherever \(q(x) = 0\).</p>
<div class="box"><b>Reading the graph from the formula</b> (after cancelling common factors)
<ul><li><b>Vertical asymptotes</b> at the zeros of the denominator.</li>
<li><b>Holes</b> where a factor cancelled from top and bottom.</li>
<li><b>x-intercepts</b> at the zeros of the numerator.</li>
<li><b>Horizontal asymptote</b>: compare degrees. Bottom larger: \(y = 0\). Equal: \(y =\) ratio of leading coefficients. Top larger: none (a slant asymptote if larger by exactly 1).</li></ul></div>
<div class="box ex"><b>Example</b> \(f(x) = \dfrac{2x^2 - 8}{x^2 - x - 6} = \dfrac{2(x-2)(x+2)}{(x-3)(x+2)}\). There is a hole at \(x = -2\), a vertical asymptote at \(x = 3\), an x-intercept at \(x = 2\), and a horizontal asymptote \(y = 2\).</div>
<h2>Rational equations</h2>
<p>Multiply both sides by the common denominator, solve, then <b>check</b>: any answer that makes a denominator zero is extraneous and must be thrown out.</p>
<div class="box ex"><b>Example</b> \(\dfrac{3}{x} + \dfrac{1}{2} = \dfrac{5}{x}\). Multiply by \(2x\): \(6 + x = 10\), so \(x = 4\).</div>
<h2>Radical equations</h2>
<p>Isolate the radical, raise both sides to the matching power, and check for extraneous solutions.</p>
<div class="box ex"><b>Example</b> \(\sqrt{x + 3} = x - 3\). Square: \(x + 3 = x^2 - 6x + 9\), so \(x^2 - 7x + 6 = 0\) and \(x = 1\) or \(6\). Checking, \(x = 1\) gives \(2 = -2\) (false), so only \(x = 6\) works.</div>
<p>Rational exponents follow \(x^{m/n} = \sqrt[n]{x^m}\): \(8^{2/3} = (\sqrt[3]{8})^2 = 4\).</p>`
    },
    {
      id: 'exponentials-logs', title: 'Exponential and logarithmic functions', practice: ['alg2.log', 'alg2.expeq'],
      html: String.raw`
<p>An <b>exponential function</b> \(f(x) = a \cdot b^x\) multiplies by the same factor \(b\) for every unit step in \(x\). If \(b &gt; 1\) it grows; if \(0 &lt; b &lt; 1\) it decays. The number \(e \approx 2.71828\) is the natural base for continuous growth.</p>
<p>A <b>logarithm</b> answers the question "what exponent?":</p>
<div class="box">\[\log_b x = y \quad\text{means}\quad b^y = x\]</div>
<p>So \(\log_2 8 = 3\) because \(2^3 = 8\). The common log is base 10 (\(\log\)); the natural log is base \(e\) (\(\ln\)).</p>
<div data-widget="explog"></div>
<div class="box"><b>Log rules</b>
<ul><li>Product: \(\log_b(MN) = \log_b M + \log_b N\)</li>
<li>Quotient: \(\log_b\!\left(\frac{M}{N}\right) = \log_b M - \log_b N\)</li>
<li>Power: \(\log_b(M^p) = p\log_b M\)</li>
<li>Change of base: \(\log_b x = \dfrac{\ln x}{\ln b}\)</li>
<li>Inverses: \(\log_b(b^x) = x\) and \(b^{\log_b x} = x\)</li></ul></div>
<h2>Solving equations</h2>
<div class="box ex"><b>Same base</b> \(3^{2x - 1} = 27 = 3^3\), so \(2x - 1 = 3\) and \(x = 2\).<br>
<b>Take logs</b> \(5^x = 12 \Rightarrow x = \dfrac{\ln 12}{\ln 5} \approx 1.544\)<br>
<b>Log equation</b> \(\log_2(x - 1) = 4 \Rightarrow x - 1 = 2^4 \Rightarrow x = 17\)</div>
<h2>Growth and decay</h2>
<p>Compound interest: \(A = P\left(1 + \frac{r}{n}\right)^{nt}\). Continuous growth or decay: \(A = Pe^{rt}\). For continuous growth the doubling time is \(\frac{\ln 2}{r}\).</p>
<div data-calc="log"></div>`
    },
    {
      id: 'sequences-series', title: 'Sequences and series', practice: ['alg2.arith', 'alg2.geosum'],
      html: String.raw`
<p>A <b>sequence</b> is an ordered list of numbers. A <b>series</b> is the sum of a sequence. Sigma notation writes sums compactly: \(\sum_{k=1}^{4} k^2 = 1 + 4 + 9 + 16 = 30\).</p>
<h2>Arithmetic sequences</h2>
<p>Each term adds a fixed <b>common difference</b> \(d\): 3, 7, 11, 15, …</p>
<div class="box">\[a_n = a_1 + (n - 1)d \qquad\qquad S_n = \frac{n}{2}(a_1 + a_n)\]</div>
<div class="box ex"><b>Example</b> Sum \(1 + 2 + \cdots + 100\). Here \(n = 100\), so \(S = \frac{100}{2}(1 + 100) = 5050\).</div>
<h2>Geometric sequences</h2>
<p>Each term multiplies by a fixed <b>common ratio</b> \(r\): 2, 6, 18, 54, …</p>
<div class="box">\[a_n = a_1 r^{n-1} \qquad\qquad S_n = a_1\frac{1 - r^n}{1 - r} \quad (r \ne 1)\]</div>
<p>If \(|r| &lt; 1\), the terms shrink fast enough that the infinite sum is finite:</p>
<div class="box">\[S_\infty = \frac{a_1}{1 - r}\]</div>
<div class="box ex"><b>Example</b> \(\tfrac12 + \tfrac14 + \tfrac18 + \cdots = \dfrac{1/2}{1 - 1/2} = 1\)</div>
<div data-calc="series"></div>
<h2>Counting and the binomial theorem</h2>
<p>The number of ways to choose \(k\) items from \(n\) is \(\binom{n}{k} = \frac{n!}{k!(n-k)!}\). These numbers are the coefficients when you expand a binomial:</p>
\[(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k\]
<p>They form Pascal's triangle, where each entry is the sum of the two above it.</p>`
    }
  ]
});
