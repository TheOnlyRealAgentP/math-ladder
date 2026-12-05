MATH.course({
  id: 'differential-equations', title: 'Differential Equations', level: 'Advanced', prefix: 'de',
  blurb: 'Slope fields, first-order methods, second-order linear equations, Laplace transforms, systems and numerical methods.',
  lessons: [
    {
      id: 'introduction', title: 'What is a differential equation?', practice: ['de.order', 'de.equil'],
      html: String.raw`
<p>A <b>differential equation</b> (DE) relates an unknown function to its derivatives. Solving it means finding the function. They appear whenever a rate of change depends on the current state: populations, cooling objects, circuits, springs, flowing water.</p>
<div class="box ex"><b>Example</b> \(y' = 2y\) says "the rate of change of \(y\) is twice \(y\) itself." The solutions are \(y = Ce^{2x}\) for any constant \(C\). Check: \(y' = 2Ce^{2x} = 2y\) ✓</div>
<div class="box"><b>Vocabulary</b>
<ul><li><b>Order:</b> the highest derivative that appears.</li>
<li><b>Linear:</b> \(y\) and its derivatives appear only to the first power, not multiplied together or inside other functions. \(y'' + xy = \sin x\) is linear; \(y' = y^2\) is not.</li>
<li><b>General solution:</b> the whole family, with arbitrary constants (one per order).</li>
<li><b>Initial value problem:</b> a DE plus conditions like \(y(0) = 3\) that pick out one solution.</li></ul></div>
<h2>Slope fields</h2>
<p>A first-order equation \(y' = f(x, y)\) gives the slope of the solution through every point. Drawing a short dash with that slope at each grid point makes a <b>slope field</b>: a picture of every solution at once, before solving anything. Click to drop in solution curves.</p>
<div data-widget="slopefield"></div>
<h2>Equilibrium solutions</h2>
<p>An <b>autonomous</b> equation \(y' = f(y)\) has no \(x\) on the right. Constant solutions occur where \(f(y) = 0\). An equilibrium is <b>stable</b> if nearby solutions move toward it and <b>unstable</b> if they move away.</p>
<div class="box ex"><b>Example</b> The logistic equation \(y' = y(1 - y/3)\) has equilibria \(y = 0\) (unstable) and \(y = 3\) (stable). Choose the "Logistic" preset above and click at several heights to see every positive solution level off at 3, the carrying capacity.</div>`
    },
    {
      id: 'separable', title: 'Separable equations and exponential models', practice: ['de.sep', 'de.growth'],
      html: String.raw`
<p>An equation is <b>separable</b> if it can be written as \(\dfrac{dy}{dx} = g(x)\,h(y)\). Get all the \(y\)'s on one side and all the \(x\)'s on the other, then integrate.</p>
<div class="box">\[\frac{dy}{h(y)} = g(x)\,dx \quad\Longrightarrow\quad \int\frac{dy}{h(y)} = \int g(x)\,dx\]</div>
<div class="box ex"><b>Example</b> Solve \(y' = 2xy\), \(y(0) = 3\).
\[\frac{dy}{y} = 2x\,dx \Rightarrow \ln|y| = x^2 + C \Rightarrow y = Ae^{x^2}\]
The initial condition gives \(A = 3\), so \(y = 3e^{x^2}\).</div>
<div class="box ex"><b>Example</b> Solve \(y' = \dfrac{x}{y}\).
\[y\,dy = x\,dx \Rightarrow \tfrac12y^2 = \tfrac12x^2 + C \Rightarrow y^2 - x^2 = C\]
The solutions are hyperbolas, given implicitly.</div>
<h2>Exponential growth and decay</h2>
<p>The most important separable equation says the rate of change is proportional to the amount:</p>
<div class="box">\[\frac{dy}{dt} = ky \quad\Longrightarrow\quad y(t) = y_0e^{kt}\]
Growth if \(k &gt; 0\), decay if \(k &lt; 0\). Doubling time or half-life: \(\dfrac{\ln 2}{|k|}\).</div>
<div class="box ex"><b>Carbon dating</b> Carbon-14 has a half-life of 5730 years, so \(k = -\frac{\ln 2}{5730}\). A sample with 25% of its original carbon-14 is two half-lives old: about 11,460 years.</div>
<div class="box"><b>Newton's law of cooling</b> \(\dfrac{dT}{dt} = -k(T - T_{\text{room}})\) has solution \(T(t) = T_{\text{room}} + (T_0 - T_{\text{room}})e^{-kt}\).</div>
<div class="box"><b>Logistic growth</b> \(\dfrac{dP}{dt} = rP\left(1 - \dfrac{P}{K}\right)\) is separable (use partial fractions) with solution \(P(t) = \dfrac{K}{1 + Ae^{-rt}}\), where \(A = \dfrac{K - P_0}{P_0}\).</div>
<div data-calc="ode1"></div>`
    },
    {
      id: 'first-order-linear', title: 'First-order linear equations', practice: ['de.intfactor', 'de.linear1'],
      html: String.raw`
<p>A <b>first-order linear</b> equation can be written in standard form:</p>
\[y' + p(x)\,y = q(x)\]
<p>The trick is to multiply by a function that turns the left side into the derivative of a product.</p>
<div class="box"><b>Integrating factor method</b>
<ol><li>Put the equation in standard form (coefficient of \(y'\) is 1).</li>
<li>Compute the integrating factor \(\mu(x) = e^{\int p(x)\,dx}\).</li>
<li>Multiply through. The left side becomes \((\mu y)'\).</li>
<li>Integrate both sides and solve for \(y\).</li></ol>
\[y = \frac{1}{\mu(x)}\left(\int\mu(x)\,q(x)\,dx + C\right)\]</div>
<div class="box ex"><b>Example</b> Solve \(y' + 2y = 6\).<br>
\(\mu = e^{\int 2\,dx} = e^{2x}\). Multiply: \((e^{2x}y)' = 6e^{2x}\).<br>
Integrate: \(e^{2x}y = 3e^{2x} + C\), so \(y = 3 + Ce^{-2x}\).<br>
Every solution approaches the steady state \(y = 3\).</div>
<div class="box ex"><b>Example</b> Solve \(xy' + 2y = x^2\) for \(x &gt; 0\).<br>
Standard form: \(y' + \frac{2}{x}y = x\). \(\mu = e^{2\ln x} = x^2\).<br>
\((x^2y)' = x^3 \Rightarrow x^2y = \frac{x^4}{4} + C \Rightarrow y = \frac{x^2}{4} + \frac{C}{x^2}\).</div>
<h2>Mixing problems</h2>
<p>The classic application: rate of change = rate in − rate out.</p>
<div class="box ex"><b>Example</b> A 100 L tank of pure water receives brine with 2 g/L of salt at 5 L/min and drains at the same rate. With \(S\) grams of salt in the tank,
\[\frac{dS}{dt} = (2)(5) - \frac{S}{100}(5) = 10 - 0.05S\]
Solving with \(S(0) = 0\): \(S(t) = 200(1 - e^{-0.05t})\). The salt approaches 200 g, matching the inflow concentration.</div>
<h2>Exact equations, briefly</h2>
<p>\(M(x, y)\,dx + N(x, y)\,dy = 0\) is <b>exact</b> if \(M_y = N_x\). Then there is a function \(F\) with \(F_x = M\) and \(F_y = N\), and the solutions are the level curves \(F(x, y) = C\).</p>
<div data-calc="ode1"></div>`
    },
    {
      id: 'second-order', title: 'Second-order linear equations', practice: ['de.char', 'de.form', 'de.damping'],
      html: String.raw`
<p>The equation \(ay'' + by' + cy = 0\) with constant coefficients models anything that oscillates or relaxes: springs, pendulums, circuits. Guessing \(y = e^{rx}\) and substituting gives the <b>characteristic equation</b>:</p>
<div class="box">\[ar^2 + br + c = 0\]</div>
<p>Its roots decide the form of the general solution.</p>
<div class="tablewrap"><table class="t"><tr><th>Roots</th><th>General solution</th></tr>
<tr><td>Two real, \(r_1 \ne r_2\)</td><td>\(y = c_1e^{r_1x} + c_2e^{r_2x}\)</td></tr>
<tr><td>One repeated, \(r\)</td><td>\(y = (c_1 + c_2x)e^{rx}\)</td></tr>
<tr><td>Complex, \(\alpha \pm \beta i\)</td><td>\(y = e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)\)</td></tr></table></div>
<div class="box ex"><b>Example</b> \(y'' - 5y' + 6y = 0\): \(r^2 - 5r + 6 = 0\) gives \(r = 2, 3\), so \(y = c_1e^{2x} + c_2e^{3x}\).<br>
<b>Example</b> \(y'' + 4y' + 13y = 0\): \(r = -2 \pm 3i\), so \(y = e^{-2x}(c_1\cos 3x + c_2\sin 3x)\).</div>
<p>Two initial conditions, \(y(0)\) and \(y'(0)\), determine \(c_1\) and \(c_2\).</p>
<h2>Springs and damping</h2>
<p>A mass \(m\) on a spring with stiffness \(k\) and damping \(c\) obeys \(mx'' + cx' + kx = 0\). The sign of \(c^2 - 4mk\) decides the motion:</p>
<div data-widget="spring"></div>
<div class="box"><ul>
<li><b>Underdamped</b> (\(c^2 &lt; 4mk\)): oscillates with shrinking amplitude.</li>
<li><b>Critically damped</b> (\(c^2 = 4mk\)): returns to rest as fast as possible with no oscillation. Door closers aim for this.</li>
<li><b>Overdamped</b> (\(c^2 &gt; 4mk\)): returns slowly, no oscillation.</li>
<li><b>Undamped</b> (\(c = 0\)): oscillates forever at the natural frequency \(\omega_0 = \sqrt{k/m}\).</li></ul></div>
<div data-calc="ode2"></div>`
    },
    {
      id: 'nonhomogeneous', title: 'Nonhomogeneous equations and resonance',
      html: String.raw`
<p>When there is a forcing term, \(ay'' + by' + cy = g(x)\), the general solution has two parts:</p>
<div class="box">\[y = y_h + y_p\]
\(y_h\) is the general solution of the homogeneous equation (with \(g = 0\)), and \(y_p\) is any one <b>particular solution</b> of the full equation.</div>
<h2>Undetermined coefficients</h2>
<p>For simple forcing functions, guess a \(y_p\) of the same form with unknown coefficients, substitute, and solve for them.</p>
<div class="tablewrap"><table class="t"><tr><th>\(g(x)\)</th><th>Guess for \(y_p\)</th></tr>
<tr><td>\(ke^{ax}\)</td><td>\(Ae^{ax}\)</td></tr>
<tr><td>polynomial of degree \(n\)</td><td>general polynomial of degree \(n\)</td></tr>
<tr><td>\(k\cos bx\) or \(k\sin bx\)</td><td>\(A\cos bx + B\sin bx\)</td></tr>
<tr><td>products of these</td><td>products of the guesses</td></tr></table></div>
<div class="box warn"><b>The modification rule</b> If your guess is already a solution of the homogeneous equation, multiply it by \(x\) (or \(x^2\) if needed).</div>
<div class="box ex"><b>Example</b> \(y'' - 3y' + 2y = 4e^{3x}\).<br>
Homogeneous: \(r = 1, 2\), so \(y_h = c_1e^x + c_2e^{2x}\).<br>
Guess \(y_p = Ae^{3x}\): \(9A - 9A + 2A = 4\), so \(A = 2\).<br>
\(y = c_1e^x + c_2e^{2x} + 2e^{3x}\).</div>
<h2>Variation of parameters</h2>
<p>A general method that works for any \(g\). With homogeneous solutions \(y_1, y_2\) and Wronskian \(W = y_1y_2' - y_2y_1'\) (and leading coefficient 1):</p>
\[y_p = -y_1\int\frac{y_2\,g}{W}\,dx + y_2\int\frac{y_1\,g}{W}\,dx\]
<h2>Resonance</h2>
<p>Push an undamped oscillator at its own natural frequency and the response grows without bound: \(x'' + \omega_0^2x = \cos\omega_0t\) has the particular solution \(x_p = \dfrac{t}{2\omega_0}\sin\omega_0t\). This is <b>resonance</b>. It is why soldiers break step on bridges and how a child pumps a swing.</p>
<p>Try it: enter <code>cos(2t)</code> as the forcing with \(a = 1\), \(b = 0\), \(c = 4\) and watch the amplitude grow. Then add a little damping \(b\), or change the forcing frequency.</p>
<div data-calc="ode2"></div>`
    },
    {
      id: 'laplace', title: 'The Laplace transform', practice: ['de.laplace'],
      html: String.raw`
<p>The <b>Laplace transform</b> turns a function of time \(t\) into a function of a new variable \(s\):</p>
<div class="box">\[\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty e^{-st}f(t)\,dt\]</div>
<p>Its power is that it turns derivatives into multiplication by \(s\), so a differential equation becomes an algebra problem, with the initial conditions built in.</p>
<div class="box">\[\mathcal{L}\{f'\} = sF(s) - f(0) \qquad\qquad \mathcal{L}\{f''\} = s^2F(s) - sf(0) - f'(0)\]</div>
<div class="tablewrap"><table class="t"><tr><th>\(f(t)\)</th><th>\(F(s)\)</th><th>\(f(t)\)</th><th>\(F(s)\)</th></tr>
<tr><td>\(1\)</td><td>\(\dfrac1s\)</td><td>\(\sin bt\)</td><td>\(\dfrac{b}{s^2 + b^2}\)</td></tr>
<tr><td>\(t^n\)</td><td>\(\dfrac{n!}{s^{n+1}}\)</td><td>\(\cos bt\)</td><td>\(\dfrac{s}{s^2 + b^2}\)</td></tr>
<tr><td>\(e^{at}\)</td><td>\(\dfrac{1}{s - a}\)</td><td>\(e^{at}f(t)\)</td><td>\(F(s - a)\)</td></tr></table></div>
<div class="box"><b>Three steps</b>
<ol><li>Transform both sides of the equation.</li>
<li>Solve algebraically for \(Y(s)\).</li>
<li>Transform back, usually after a partial fraction decomposition.</li></ol></div>
<div class="box ex"><b>Example</b> Solve \(y' + 2y = 0\), \(y(0) = 5\).<br>
Transform: \(sY - 5 + 2Y = 0\), so \(Y = \dfrac{5}{s + 2}\).<br>
Invert: \(y = 5e^{-2t}\).</div>
<div class="box ex"><b>Example</b> Solve \(y'' + y = 1\), \(y(0) = 0\), \(y'(0) = 0\).<br>
\(s^2Y + Y = \dfrac1s \Rightarrow Y = \dfrac{1}{s(s^2 + 1)} = \dfrac1s - \dfrac{s}{s^2 + 1}\), so \(y = 1 - \cos t\).</div>
<p>Laplace transforms handle forcing that switches on and off (step functions) and sudden impulses (delta functions), which are awkward for other methods.</p>
<div data-calc="laplace"></div>`
    },
    {
      id: 'systems', title: 'Systems and the phase plane', practice: ['linalg.eig'],
      html: String.raw`
<p>Many problems involve several quantities that affect each other: predators and prey, two connected tanks, position and velocity. A <b>linear system</b> is written</p>
\[\mathbf{x}' = A\mathbf{x} \qquad\text{for example}\qquad \begin{aligned}x' &amp;= ax + by\\y' &amp;= cx + dy\end{aligned}\]
<p>Any second-order equation can be rewritten as a system by letting the second variable be the derivative: \(x'' + 3x' + 2x = 0\) becomes \(x' = y\), \(y' = -2x - 3y\).</p>
<h2>Solving with eigenvalues</h2>
<p>If \(A\mathbf{v} = \lambda\mathbf{v}\), then \(\mathbf{x}(t) = e^{\lambda t}\mathbf{v}\) is a solution. With two independent eigenvectors:</p>
<div class="box">\[\mathbf{x}(t) = c_1e^{\lambda_1t}\mathbf{v}_1 + c_2e^{\lambda_2t}\mathbf{v}_2\]</div>
<div class="box ex"><b>Example</b> \(A = \begin{bmatrix}1 &amp; 2\\2 &amp; 1\end{bmatrix}\) has \(\lambda = 3\) with \(\mathbf{v} = \langle 1, 1\rangle\) and \(\lambda = -1\) with \(\mathbf{v} = \langle 1, -1\rangle\):
\[\mathbf{x}(t) = c_1e^{3t}\begin{bmatrix}1\\1\end{bmatrix} + c_2e^{-t}\begin{bmatrix}1\\-1\end{bmatrix}\]</div>
<h2>The phase plane</h2>
<p>Plot solutions as curves in the \(xy\)-plane, with time as a parameter. The origin is an equilibrium, and the eigenvalues decide what happens near it. Move the sliders to find each type, and click to launch trajectories.</p>
<div data-widget="phaseplane"></div>
<div class="tablewrap"><table class="t"><tr><th>Eigenvalues</th><th>Picture</th><th>Stability</th></tr>
<tr><td>real, both negative</td><td>node (sink)</td><td>stable</td></tr>
<tr><td>real, both positive</td><td>node (source)</td><td>unstable</td></tr>
<tr><td>real, opposite signs</td><td>saddle</td><td>unstable</td></tr>
<tr><td>complex, negative real part</td><td>spiral in</td><td>stable</td></tr>
<tr><td>complex, positive real part</td><td>spiral out</td><td>unstable</td></tr>
<tr><td>pure imaginary</td><td>center (closed loops)</td><td>neutrally stable</td></tr></table></div>
<p>In short: the system is stable exactly when every eigenvalue has a negative real part. For a 2 × 2 matrix that means trace &lt; 0 and determinant &gt; 0.</p>
<p>Nonlinear systems behave like their linearization near each equilibrium, which is how predator–prey and pendulum models are analyzed.</p>
<div data-calc="matrix"></div>`
    },
    {
      id: 'numerical', title: 'Numerical methods', practice: ['de.euler'],
      html: String.raw`
<p>Most differential equations cannot be solved with a formula. <b>Numerical methods</b> step forward from the initial condition and build an approximate solution point by point. This is how weather forecasts, flood models and spacecraft trajectories are computed.</p>
<h2>Euler's method</h2>
<p>The simplest idea: the DE gives the slope at the current point, so follow the tangent line for a short step \(h\), then recompute the slope.</p>
<div class="box">\[x_{n+1} = x_n + h \qquad\qquad y_{n+1} = y_n + h\,f(x_n, y_n)\]</div>
<div data-widget="euler"></div>
<div class="box ex"><b>Example</b> \(y' = x + y\), \(y(0) = 1\), \(h = 0.1\).<br>
\(y_1 = 1 + 0.1(0 + 1) = 1.1\)<br>
\(y_2 = 1.1 + 0.1(0.1 + 1.1) = 1.22\)<br>
The exact value is \(y(0.2) = 2e^{0.2} - 1.2 \approx 1.2428\).</div>
<p>Euler's method is <b>first order</b>: the error is roughly proportional to \(h\). Halving the step halves the error but doubles the work.</p>
<h2>Better methods</h2>
<div class="box"><b>Improved Euler (Heun)</b> Average the slope at the start and at the predicted end of the step. Second order: error \(\propto h^2\).
\[k_1 = f(x_n, y_n) \quad k_2 = f(x_n + h,\; y_n + hk_1) \quad y_{n+1} = y_n + \tfrac{h}{2}(k_1 + k_2)\]</div>
<div class="box"><b>Runge–Kutta 4 (RK4)</b> A weighted average of four slopes. Fourth order: halving \(h\) cuts the error by about 16. It is the standard workhorse.
\[y_{n+1} = y_n + \tfrac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)\]</div>
<p>Compare the three methods on any equation. Try \(h = 0.5\) with each and look at the error.</p>
<div data-calc="ode1"></div>
<div class="box warn"><b>Stability</b> Too large a step can make a numerical solution oscillate or blow up even when the true solution is tame. Equations where this forces tiny steps are called <b>stiff</b> and need special (implicit) methods.</div>
<p>That is the top of the ladder. From here the road leads to partial differential equations, Fourier series, numerical analysis and the modeling courses that use them.</p>`
    }
  ]
});
