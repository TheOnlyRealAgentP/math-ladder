MATH.course({
  id: 'calculus3', title: 'Calculus III', level: 'Calculus', prefix: 'calc3',
  blurb: 'Vectors in space, partial derivatives, gradients, multiple integrals and vector calculus.',
  lessons: [
    {
      id: 'vectors-3d', title: 'Vectors and the geometry of space', practice: ['calc3.cross'],
      html: String.raw`
<p>Points in space need three coordinates \((x, y, z)\). Vectors gain a third component, \(\mathbf{v} = \langle v_1, v_2, v_3\rangle\), with length \(|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}\). The standard unit vectors are \(\mathbf{i}, \mathbf{j}, \mathbf{k}\).</p>
<div class="box"><b>Dot product</b> (a number)
\[\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\mathbf{u}||\mathbf{v}|\cos\theta\]
Zero exactly when the vectors are perpendicular. The projection of \(\mathbf{u}\) onto \(\mathbf{v}\) is \(\dfrac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{v}|^2}\mathbf{v}\).</div>
<div class="box"><b>Cross product</b> (a vector, 3D only)
\[\mathbf{u}\times\mathbf{v} = \begin{vmatrix}\mathbf{i} &amp; \mathbf{j} &amp; \mathbf{k}\\u_1 &amp; u_2 &amp; u_3\\v_1 &amp; v_2 &amp; v_3\end{vmatrix} = \langle u_2v_3 - u_3v_2,\; u_3v_1 - u_1v_3,\; u_1v_2 - u_2v_1\rangle\]
It is perpendicular to both \(\mathbf{u}\) and \(\mathbf{v}\) (right-hand rule), and its length \(|\mathbf{u}||\mathbf{v}|\sin\theta\) is the area of the parallelogram they span.</div>
<div data-calc="vector"></div>
<h2>Lines and planes</h2>
<div class="box"><ul>
<li><b>Line</b> through point \(\mathbf{r}_0\) with direction \(\mathbf{v}\): \(\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}\)</li>
<li><b>Plane</b> through \((x_0, y_0, z_0)\) with normal vector \(\langle a, b, c\rangle\): \(a(x - x_0) + b(y - y_0) + c(z - z_0) = 0\)</li></ul></div>
<div class="box ex"><b>Example</b> Find the plane through \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\). Two vectors in the plane are \(\vec{PQ} = \langle -1, 2, 0\rangle\) and \(\vec{PR} = \langle -1, 0, 3\rangle\). Their cross product \(\langle 6, 3, 2\rangle\) is a normal, so the plane is \(6(x - 1) + 3y + 2z = 0\), or \(6x + 3y + 2z = 6\).</div>
<h2>Vector-valued functions</h2>
<p>A curve in space is \(\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle\). Differentiate component by component: \(\mathbf{r}'(t)\) is the velocity (tangent to the curve), \(|\mathbf{r}'(t)|\) the speed, and \(\mathbf{r}''(t)\) the acceleration. Arc length is \(\int_a^b|\mathbf{r}'(t)|\,dt\).</p>`
    },
    {
      id: 'partial-derivatives', title: 'Functions of several variables and partial derivatives', practice: ['calc3.partial'],
      html: String.raw`
<p>A function \(z = f(x, y)\) takes two inputs and its graph is a <b>surface</b>. A flat way to picture it is a contour map: <b>level curves</b> \(f(x, y) = c\) join points of equal height, like the lines on a topographic map.</p>
<div data-widget="gradient"></div>
<h2>Partial derivatives</h2>
<p>A <b>partial derivative</b> measures the rate of change in one variable while the others are held constant.</p>
<div class="box">\[f_x = \frac{\partial f}{\partial x} = \lim_{h\to0}\frac{f(x + h, y) - f(x, y)}{h} \qquad f_y = \frac{\partial f}{\partial y} = \lim_{h\to0}\frac{f(x, y + h) - f(x, y)}{h}\]</div>
<p>In practice: to find \(f_x\), treat \(y\) as a constant and differentiate as usual.</p>
<div class="box ex"><b>Example</b> \(f(x, y) = x^3y^2 + \sin(xy)\)
\[f_x = 3x^2y^2 + y\cos(xy) \qquad f_y = 2x^3y + x\cos(xy)\]</div>
<p>Second partials are \(f_{xx}\), \(f_{yy}\) and the mixed partials \(f_{xy}\), \(f_{yx}\). For well-behaved functions the mixed partials are equal (Clairaut's theorem).</p>
<h2>Tangent planes and the chain rule</h2>
<div class="box"><b>Tangent plane</b> at \((a, b)\):
\[z = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)\]
This is also the linear approximation of \(f\) near \((a, b)\).</div>
<div class="box"><b>Chain rule</b> If \(x\) and \(y\) depend on \(t\):
\[\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}\]</div>
<div data-calc="partial"></div>`
    },
    {
      id: 'gradient', title: 'Gradients and directional derivatives', practice: ['calc3.grad', 'calc3.dirder'],
      html: String.raw`
<p>The <b>gradient</b> collects the partial derivatives into a vector:</p>
<div class="box">\[\nabla f = \left\langle\frac{\partial f}{\partial x},\; \frac{\partial f}{\partial y}\right\rangle\]</div>
<p>Partial derivatives give the slope in the \(x\) and \(y\) directions. The <b>directional derivative</b> gives the slope in any direction, specified by a <b>unit</b> vector \(\mathbf{u}\):</p>
<div class="box">\[D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}\]</div>
<div class="box"><b>What the gradient tells you</b>
<ul><li>It points in the direction of <b>steepest ascent</b>.</li>
<li>Its length \(|\nabla f|\) is the slope in that direction.</li>
<li>It is perpendicular to the level curve through the point.</li>
<li>\(-\nabla f\) is the direction of steepest descent, which is how water flows downhill and how gradient-descent algorithms find minimums.</li></ul></div>
<p>Click around the map below. The black arrow is the gradient at your point; notice it always crosses the color bands at right angles.</p>
<div data-widget="gradient"></div>
<div class="box ex"><b>Example</b> \(f(x, y) = x^2y\) at \((1, 2)\), in the direction of \(\langle 3, 4\rangle\).<br>
\(\nabla f = \langle 2xy, x^2\rangle = \langle 4, 1\rangle\). Unit vector: \(\mathbf{u} = \langle\frac35, \frac45\rangle\).
\[D_{\mathbf{u}}f = 4\cdot\tfrac35 + 1\cdot\tfrac45 = \tfrac{16}{5}\]
The largest possible slope here is \(|\nabla f| = \sqrt{17}\).</div>
<p>In three variables, \(\nabla F\) is normal to the level surface \(F(x, y, z) = c\), which gives a quick way to find tangent planes.</p>`
    },
    {
      id: 'optimization', title: 'Optimization and Lagrange multipliers', practice: ['calc3.crit'],
      html: String.raw`
<p>At a peak or valley of a smooth surface, the tangent plane is flat. So local extrema occur at <b>critical points</b>, where \(\nabla f = \mathbf{0}\), meaning \(f_x = 0\) and \(f_y = 0\) together.</p>
<div class="box"><b>Second derivative test</b> At a critical point compute
\[D = f_{xx}f_{yy} - (f_{xy})^2\]
<ul><li>\(D &gt; 0\) and \(f_{xx} &gt; 0\): local minimum</li>
<li>\(D &gt; 0\) and \(f_{xx} &lt; 0\): local maximum</li>
<li>\(D &lt; 0\): saddle point (up in one direction, down in another)</li>
<li>\(D = 0\): the test says nothing</li></ul></div>
<div class="box ex"><b>Example</b> \(f(x, y) = x^3 + y^3 - 3xy\).<br>
\(f_x = 3x^2 - 3y = 0\) and \(f_y = 3y^2 - 3x = 0\) give \(y = x^2\) and \(x = y^2\), so the critical points are \((0, 0)\) and \((1, 1)\).<br>
\(D = (6x)(6y) - 9\). At \((0,0)\): \(D = -9\), a saddle. At \((1,1)\): \(D = 27 &gt; 0\) with \(f_{xx} = 6 &gt; 0\), a local minimum.</div>
<div data-calc="partial"></div>
<h2>Lagrange multipliers</h2>
<p>To optimize \(f(x, y)\) subject to a <b>constraint</b> \(g(x, y) = c\), look for points where the level curve of \(f\) just touches the constraint curve. There the two gradients are parallel:</p>
<div class="box">\[\nabla f = \lambda\nabla g \qquad\text{together with}\qquad g(x, y) = c\]</div>
<div class="box ex"><b>Example</b> Maximize \(f = xy\) subject to \(x + y = 10\).<br>
\(\langle y, x\rangle = \lambda\langle 1, 1\rangle\) gives \(y = \lambda = x\). With the constraint, \(x = y = 5\), and the maximum is 25.</div>
<p>On a closed, bounded region, the absolute extrema occur at interior critical points or on the boundary; check both.</p>`
    },
    {
      id: 'multiple-integrals', title: 'Double and triple integrals', practice: ['calc3.dblint'],
      html: String.raw`
<p>A single integral adds up thin strips to get area. A <b>double integral</b> adds up thin columns to get the volume under a surface \(z = f(x, y)\) over a region \(R\).</p>
<div class="box"><b>Iterated integrals</b> (Fubini's theorem) Over a rectangle \([a, b] \times [c, d]\):
\[\iint_R f\,dA = \int_a^b\!\!\int_c^d f(x, y)\,dy\,dx\]
Do the inside integral first, treating the other variable as a constant.</div>
<div class="box ex"><b>Example</b>
\[\int_0^2\!\!\int_0^1 (x + 2y)\,dy\,dx = \int_0^2\Big[xy + y^2\Big]_0^1 dx = \int_0^2 (x + 1)\,dx = 4\]</div>
<h2>General regions</h2>
<p>If the region lies between curves \(y = g_1(x)\) and \(y = g_2(x)\), those become the inner limits:</p>
\[\int_a^b\!\!\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\,dx\]
<p>Sometimes switching the order of integration turns an impossible integral into an easy one. Sketch the region first.</p>
<div data-calc="double"></div>
<h2>Polar coordinates</h2>
<p>For circular regions, switch to polar. The area element picks up a factor of \(r\):</p>
<div class="box">\[\iint_R f\,dA = \iint f(r\cos\theta, r\sin\theta)\;r\,dr\,d\theta\]</div>
<div class="box ex"><b>Example</b> The volume under \(z = e^{-(x^2 + y^2)}\) over the whole plane is \(\int_0^{2\pi}\!\int_0^\infty e^{-r^2}r\,dr\,d\theta = \pi\). This is how one proves \(\int_{-\infty}^\infty e^{-x^2}dx = \sqrt\pi\).</div>
<h2>Triple integrals</h2>
<p>\(\iiint_E f\,dV\) integrates over a solid. With \(f = 1\) it gives volume; with \(f\) = density it gives mass. Useful coordinate systems:</p>
<ul><li><b>Cylindrical:</b> \(dV = r\,dz\,dr\,d\theta\)</li>
<li><b>Spherical:</b> \(dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta\)</li></ul>`
    },
    {
      id: 'vector-calculus', title: 'Vector fields and the big theorems', practice: ['calc3.div'],
      html: String.raw`
<p>A <b>vector field</b> attaches a vector to every point: wind velocity, gravity, the flow of a river. In the plane, \(\mathbf{F}(x, y) = \langle P(x, y), Q(x, y)\rangle\).</p>
<h2>Line integrals</h2>
<p>The work done by a force field along a curve \(C\) given by \(\mathbf{r}(t)\), \(a \le t \le b\):</p>
<div class="box">\[\int_C\mathbf{F}\cdot d\mathbf{r} = \int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\]</div>
<p>A field is <b>conservative</b> if \(\mathbf{F} = \nabla f\) for some potential function \(f\). Then the line integral depends only on the endpoints:</p>
<div class="box"><b>Fundamental theorem for line integrals</b> \(\displaystyle\int_C\nabla f\cdot d\mathbf{r} = f(\text{end}) - f(\text{start})\)</div>
<h2>Divergence and curl</h2>
<div class="box">For \(\mathbf{F} = \langle P, Q, R\rangle\):
\[\text{div}\,\mathbf{F} = \nabla\cdot\mathbf{F} = P_x + Q_y + R_z \qquad \text{curl}\,\mathbf{F} = \nabla\times\mathbf{F} = \langle R_y - Q_z,\; P_z - R_x,\; Q_x - P_y\rangle\]</div>
<p><b>Divergence</b> measures how much the field spreads out from a point (a source or a sink). <b>Curl</b> measures how much it swirls. A field is conservative (on a simple region) exactly when its curl is zero.</p>
<h2>The three big theorems</h2>
<p>Each one says: adding up a derivative over a region equals adding up the original thing over the boundary. They are the Fundamental Theorem of Calculus in higher dimensions.</p>
<div class="box"><b>Green's theorem</b> (plane region \(D\) with boundary curve \(C\))
\[\oint_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA\]</div>
<div class="box"><b>Stokes' theorem</b> (surface \(S\) with boundary curve \(C\))
\[\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}\]</div>
<div class="box"><b>Divergence theorem</b> (solid \(E\) with boundary surface \(S\))
\[\iint_S\mathbf{F}\cdot d\mathbf{S} = \iiint_E\nabla\cdot\mathbf{F}\,dV\]</div>
<div class="box ex"><b>Example</b> Use Green's theorem to find \(\oint_C -y\,dx + x\,dy\) around the unit circle. Here \(Q_x - P_y = 1 - (-1) = 2\), so the integral is \(2 \times \text{area} = 2\pi\).</div>`
    }
  ]
});
