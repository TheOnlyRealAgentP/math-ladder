MATH.course({
  id: 'precalculus', title: 'Precalculus', level: 'Precalculus', prefix: 'precalc',
  blurb: 'Conic sections, vectors, polar and parametric curves, matrices, and a first look at limits.',
  lessons: [
    {
      id: 'conics', title: 'Conic sections', practice: ['precalc.circle'],
      html: String.raw`
<p>Slice a double cone with a plane and you get one of four curves: a circle, an ellipse, a parabola or a hyperbola. Each also has a definition in terms of distances.</p>
<div data-widget="conic"></div>
<div class="tablewrap"><table class="t"><tr><th>Conic</th><th>Standard equation (center at origin)</th><th>Definition</th></tr>
<tr><td>Circle</td><td>\(x^2 + y^2 = r^2\)</td><td>points at distance \(r\) from the center</td></tr>
<tr><td>Ellipse</td><td>\(\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1\)</td><td>sum of distances to two foci is constant</td></tr>
<tr><td>Hyperbola</td><td>\(\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1\)</td><td>difference of distances to two foci is constant</td></tr>
<tr><td>Parabola</td><td>\(x^2 = 4py\)</td><td>equal distance to a focus and a line (directrix)</td></tr></table></div>
<p>To move the center to \((h, k)\), replace \(x\) with \(x - h\) and \(y\) with \(y - k\).</p>
<div class="box"><b>Foci</b> For an ellipse, \(c^2 = a^2 - b^2\) (with \(a &gt; b\)). For a hyperbola, \(c^2 = a^2 + b^2\), and the asymptotes are \(y = \pm\frac{b}{a}x\).</div>
<h2>Completing the square</h2>
<p>A conic often arrives expanded. Complete the square in \(x\) and \(y\) to read off its center and size.</p>
<div class="box ex"><b>Example</b> \(x^2 + y^2 - 6x + 4y - 12 = 0\)
\[(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4 \Rightarrow (x - 3)^2 + (y + 2)^2 = 25\]
A circle with center \((3, -2)\) and radius 5.</div>
<p>Planets move on ellipses with the sun at one focus. Satellite dishes are parabolas because every ray arriving parallel to the axis reflects through the focus.</p>`
    },
    {
      id: 'vectors', title: 'Vectors', practice: ['precalc.vecmag', 'precalc.dot'],
      html: String.raw`
<p>A <b>vector</b> has both size and direction: a velocity, a force, a displacement. Write it by components, \(\mathbf{v} = \langle v_1, v_2 \rangle\), meaning "go \(v_1\) across and \(v_2\) up".</p>
<div data-widget="vectors2d"></div>
<div class="box"><b>Basics</b>
<ul><li><b>Magnitude</b> (length): \(|\mathbf{v}| = \sqrt{v_1^2 + v_2^2}\)</li>
<li><b>Add</b> component by component: \(\langle 1, 2\rangle + \langle 3, -1\rangle = \langle 4, 1\rangle\). Geometrically, place them tip to tail.</li>
<li><b>Scalar multiple</b>: \(3\langle 1, 2\rangle = \langle 3, 6\rangle\) stretches the vector; a negative scalar reverses it.</li>
<li><b>Unit vector</b> in the direction of \(\mathbf{v}\): \(\dfrac{\mathbf{v}}{|\mathbf{v}|}\)</li></ul></div>
<p>A vector with magnitude \(r\) at angle \(\theta\) has components \(\langle r\cos\theta, r\sin\theta\rangle\).</p>
<h2>The dot product</h2>
<div class="box">\[\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 = |\mathbf{u}||\mathbf{v}|\cos\theta\]</div>
<p>The dot product is a number, not a vector. It measures how much two vectors point the same way. If \(\mathbf{u}\cdot\mathbf{v} = 0\), the vectors are perpendicular.</p>
<div class="box ex"><b>Example</b> Find the angle between \(\langle 3, 4\rangle\) and \(\langle 4, 3\rangle\).
\[\cos\theta = \frac{12 + 12}{5 \cdot 5} = 0.96 \Rightarrow \theta \approx 16.3^\circ\]</div>
<div class="box ex"><b>Application</b> A plane flies 200 mph due east in a 50 mph wind from the south. Its ground velocity is \(\langle 200, 50\rangle\), with speed \(\sqrt{200^2 + 50^2} \approx 206\) mph.</div>
<div data-calc="vector"></div>`
    },
    {
      id: 'polar-parametric', title: 'Polar coordinates and parametric equations', practice: ['precalc.polar'],
      html: String.raw`
<h2>Polar coordinates</h2>
<p>Instead of "across and up", polar coordinates locate a point by its distance \(r\) from the origin and its angle \(\theta\) from the positive x-axis.</p>
<div class="box">\[x = r\cos\theta \quad y = r\sin\theta \qquad\qquad r^2 = x^2 + y^2 \quad \tan\theta = \frac{y}{x}\]</div>
<div class="box ex"><b>Example</b> The polar point \((4, 60^\circ)\) is \((4\cos 60^\circ, 4\sin 60^\circ) = (2, 2\sqrt3)\) in rectangular form.</div>
<p>Curves that are messy in \(x\) and \(y\) can be simple in polar form. \(r = 3\) is a circle. \(r = 1 + \cos\theta\) is a heart-shaped cardioid. \(r = \cos(n\theta)\) is a rose.</p>
<div data-widget="polar"></div>
<h2>Parametric equations</h2>
<p>A parametric curve gives \(x\) and \(y\) separately as functions of a third variable \(t\), often time. This describes motion: not just the path, but where the point is at each moment and which way it travels.</p>
<div data-widget="parametric"></div>
<div class="box ex"><b>Eliminating the parameter</b> \(x = 2t\), \(y = t^2 - 1\). Solve the first for \(t = \frac{x}{2}\) and substitute: \(y = \frac{x^2}{4} - 1\), a parabola.</div>
<div class="box ex"><b>Projectile motion</b> Launched at speed \(v_0\) and angle \(\alpha\):
\[x = (v_0\cos\alpha)\,t \qquad y = (v_0\sin\alpha)\,t - \tfrac12 g t^2\]</div>
<p>A circle of radius \(r\) is \(x = r\cos t\), \(y = r\sin t\). An ellipse is \(x = a\cos t\), \(y = b\sin t\).</p>`
    },
    {
      id: 'matrices', title: 'Matrices and determinants', practice: ['precalc.matmul', 'linalg.det2'],
      html: String.raw`
<p>A <b>matrix</b> is a rectangular array of numbers. An \(m \times n\) matrix has \(m\) rows and \(n\) columns.</p>
<div class="box"><b>Operations</b>
<ul><li><b>Add or subtract</b> matrices of the same size entry by entry.</li>
<li><b>Scalar multiply</b>: multiply every entry by the number.</li>
<li><b>Matrix multiply</b>: the entry in row \(i\), column \(j\) of \(AB\) is the dot product of row \(i\) of \(A\) with column \(j\) of \(B\). The number of columns of \(A\) must equal the number of rows of \(B\).</li></ul></div>
<div class="box ex"><b>Example</b>
\[\begin{bmatrix}1 &amp; 2\\3 &amp; 4\end{bmatrix}\begin{bmatrix}5 &amp; 6\\7 &amp; 8\end{bmatrix} = \begin{bmatrix}1\cdot5 + 2\cdot7 &amp; 1\cdot6 + 2\cdot8\\3\cdot5 + 4\cdot7 &amp; 3\cdot6 + 4\cdot8\end{bmatrix} = \begin{bmatrix}19 &amp; 22\\43 &amp; 50\end{bmatrix}\]</div>
<div class="box warn"><b>Order matters</b> In general \(AB \ne BA\).</div>
<h2>Determinant and inverse of a 2 × 2</h2>
<div class="box">\[\det\begin{bmatrix}a &amp; b\\c &amp; d\end{bmatrix} = ad - bc \qquad \begin{bmatrix}a &amp; b\\c &amp; d\end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix}d &amp; -b\\-c &amp; a\end{bmatrix}\]</div>
<p>A matrix has an inverse only when its determinant is not zero. The identity matrix \(I\) (ones on the diagonal, zeros elsewhere) acts like the number 1: \(AI = IA = A\) and \(AA^{-1} = I\).</p>
<h2>Solving systems</h2>
<p>A linear system can be written \(A\mathbf{x} = \mathbf{b}\). If \(A\) is invertible, \(\mathbf{x} = A^{-1}\mathbf{b}\). <b>Cramer's rule</b> gives each unknown as a ratio of determinants.</p>
<div data-calc="matrix"></div>`
    },
    {
      id: 'limits-preview', title: 'A first look at limits', practice: ['precalc.limit', 'precalc.binom'],
      html: String.raw`
<p>Calculus is built on one idea: the <b>limit</b>. The limit of \(f(x)\) as \(x\) approaches \(a\) is the value \(f(x)\) gets close to as \(x\) gets close to \(a\), whether or not \(f(a)\) itself exists.</p>
\[\lim_{x \to a} f(x) = L\]
<div class="box ex"><b>Example</b> \(f(x) = \dfrac{x^2 - 4}{x - 2}\) is undefined at \(x = 2\) (it gives \(\frac00\)). But for every other \(x\),
\[\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2\]
so as \(x\) approaches 2, \(f(x)\) approaches 4. The graph is a line with a hole at \((2, 4)\).</div>
<p>Try it: the table shows values closing in from both sides.</p>
<div data-calc="limit"></div>
<h2>Limits at infinity</h2>
<p>What happens far to the right? For a rational function, compare the degrees of top and bottom, exactly like finding a horizontal asymptote.</p>
<div class="box ex">\(\displaystyle\lim_{x\to\infty} \frac{3x^2 + 1}{2x^2 - 5x} = \frac32\) because the highest powers dominate.</div>
<h2>Average rate of change</h2>
<p>The slope of the line through two points on a graph is the <b>average rate of change</b>:</p>
\[\frac{f(b) - f(a)}{b - a}\]
<p>Calculus asks what happens to this slope as the two points merge into one. That limit is the derivative, and it is where the next course begins.</p>
<h2>The binomial theorem</h2>
<p>Expanding \((x + h)^n\) shows up constantly in these limits:</p>
\[(x + h)^n = x^n + nx^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n\]`
    }
  ]
});
