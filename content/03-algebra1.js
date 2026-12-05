MATH.course({
  id: 'algebra1', title: 'Algebra I', level: 'Algebra', prefix: 'alg1',
  blurb: 'Linear equations and inequalities, graphing lines, systems, polynomials, factoring and quadratics.',
  lessons: [
    {
      id: 'linear-equations', title: 'Solving linear equations', practice: ['alg1.linear'],
      html: String.raw`
<p>A <b>linear equation</b> has the variable only to the first power, such as \(3x + 5 = 2x - 7\). The goal is to get \(x\) alone on one side.</p>
<div class="box"><b>Steps</b>
<ol><li>Clear parentheses with the distributive property. Clear fractions by multiplying both sides by the common denominator.</li>
<li>Combine like terms on each side.</li>
<li>Move variable terms to one side and constants to the other.</li>
<li>Divide by the coefficient of \(x\).</li>
<li>Check in the original equation.</li></ol></div>
<div class="box ex"><b>Example</b> \(4(x - 2) = 2x + 10\)
\[4x - 8 = 2x + 10 \;\Rightarrow\; 2x - 8 = 10 \;\Rightarrow\; 2x = 18 \;\Rightarrow\; x = 9\]
Check: \(4(9 - 2) = 28\) and \(2(9) + 10 = 28\) ✓</div>
<div class="box ex"><b>With fractions</b> \(\dfrac{x}{3} + \dfrac{x}{2} = 5\). Multiply everything by 6: \(2x + 3x = 30\), so \(x = 6\).</div>
<h2>Special outcomes</h2>
<ul><li>If the variable cancels and you get a true statement like \(4 = 4\), every number is a solution.</li>
<li>If you get a false statement like \(0 = 3\), there is no solution.</li></ul>
<h2>Solving a formula for a letter</h2>
<p>The same moves rearrange formulas. Solve \(A = \tfrac12 bh\) for \(h\): multiply by 2, divide by \(b\), giving \(h = \dfrac{2A}{b}\).</p>
<div data-calc="solve"></div>`
    },
    {
      id: 'inequalities', title: 'Inequalities', practice: ['alg1.ineq'],
      html: String.raw`
<p>An <b>inequality</b> compares two expressions with \(&lt;\), \(&gt;\), \(\le\) or \(\ge\). Its solution is usually a whole range of numbers, not just one.</p>
<p>Solve an inequality the same way as an equation, with one extra rule:</p>
<div class="box warn"><b>Flip rule</b> When you multiply or divide both sides by a <b>negative</b> number, reverse the inequality sign.</div>
<p>Why? \(2 &lt; 5\) is true, but multiplying both sides by −1 gives \(-2\) and \(-5\), and \(-2 &gt; -5\).</p>
<div class="box ex"><b>Example</b> \(-3x + 4 \le 19\)
\[-3x \le 15 \;\Rightarrow\; x \ge -5\]
The sign flipped because we divided by −3.</div>
<h2>Graphing and interval notation</h2>
<p>On a number line, use an open circle for \(&lt;\) or \(&gt;\) (endpoint not included) and a filled circle for \(\le\) or \(\ge\). In interval notation, parentheses exclude an endpoint and brackets include it:</p>
<div class="tablewrap"><table class="t"><tr><th>Inequality</th><th>Interval</th></tr>
<tr><td>\(x &gt; 2\)</td><td>\((2, \infty)\)</td></tr><tr><td>\(x \le -1\)</td><td>\((-\infty, -1]\)</td></tr><tr><td>\(-3 \le x &lt; 4\)</td><td>\([-3, 4)\)</td></tr></table></div>
<h2>Compound and absolute value inequalities</h2>
<p>\(|x| &lt; a\) means \(-a &lt; x &lt; a\) (within \(a\) of zero). \(|x| &gt; a\) means \(x &lt; -a\) or \(x &gt; a\) (farther than \(a\) from zero).</p>
<div class="box ex"><b>Example</b> \(|2x - 1| &lt; 7\) becomes \(-7 &lt; 2x - 1 &lt; 7\), so \(-6 &lt; 2x &lt; 8\) and \(-3 &lt; x &lt; 4\).</div>`
    },
    {
      id: 'graphing-lines', title: 'Graphing lines', practice: ['alg1.slope', 'alg1.intercept'],
      html: String.raw`
<p>Every point in the coordinate plane has an address \((x, y)\). The graph of a linear equation is a straight line.</p>
<h2>Slope</h2>
<p><b>Slope</b> measures steepness: how much \(y\) changes for each 1 unit of \(x\).</p>
\[m = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}\]
<p>Positive slope rises to the right, negative slope falls, zero slope is horizontal, and a vertical line has undefined slope.</p>
<div data-widget="line"></div>
<h2>Forms of a line</h2>
<div class="box"><ul>
<li><b>Slope-intercept:</b> \(y = mx + b\), slope \(m\), crosses the y-axis at \(b\).</li>
<li><b>Point-slope:</b> \(y - y_1 = m(x - x_1)\), handy when you know a point and the slope.</li>
<li><b>Standard:</b> \(Ax + By = C\).</li></ul></div>
<div class="box ex"><b>Example</b> Find the line through \((1, 2)\) and \((3, 8)\).<br>
Slope: \(m = \frac{8 - 2}{3 - 1} = 3\).<br>
Point-slope: \(y - 2 = 3(x - 1)\), which simplifies to \(y = 3x - 1\).</div>
<div class="box"><b>Parallel and perpendicular</b> Parallel lines have equal slopes. Perpendicular lines have slopes that multiply to −1, so one is the negative reciprocal of the other: \(2\) and \(-\tfrac12\).</div>
<div data-calc="points"></div>`
    },
    {
      id: 'systems', title: 'Systems of equations', practice: ['alg1.system'],
      html: String.raw`
<p>A <b>system</b> is two or more equations that must be true together. For two lines, the solution is the point where they cross.</p>
<div data-widget="system2"></div>
<p>Two lines can meet once (one solution), never (parallel, no solution), or be the same line (infinitely many solutions).</p>
<h2>Substitution</h2>
<p>Solve one equation for a variable and plug it into the other.</p>
<div class="box ex"><b>Example</b> \(y = 2x - 1\) and \(3x + y = 9\).<br>
Substitute: \(3x + (2x - 1) = 9\), so \(5x = 10\) and \(x = 2\). Then \(y = 2(2) - 1 = 3\). Solution: \((2, 3)\).</div>
<h2>Elimination</h2>
<p>Add or subtract the equations so one variable cancels. Multiply an equation by a constant first if needed.</p>
<div class="box ex"><b>Example</b>
\[\begin{aligned} 2x + 3y &amp;= 12 \\ 4x - 3y &amp;= 6 \end{aligned}\]
Add them: \(6x = 18\), so \(x = 3\). Back-substitute: \(2(3) + 3y = 12\) gives \(y = 2\). Solution: \((3, 2)\).</div>
<div data-calc="system"></div>`
    },
    {
      id: 'exponents-polynomials', title: 'Exponent rules and polynomials', practice: ['alg1.exprules', 'alg1.expand'],
      html: String.raw`
<h2>Exponent rules</h2>
<div class="box"><ul>
<li>Product: \(x^a \cdot x^b = x^{a+b}\)</li>
<li>Quotient: \(\dfrac{x^a}{x^b} = x^{a-b}\)</li>
<li>Power of a power: \((x^a)^b = x^{ab}\)</li>
<li>Power of a product: \((xy)^a = x^a y^a\)</li>
<li>Zero and negative: \(x^0 = 1\), \(x^{-a} = \dfrac{1}{x^a}\)</li></ul></div>
<div class="box ex"><b>Example</b> \(\dfrac{(2x^3)^2 \cdot x^4}{x^5} = \dfrac{4x^6 \cdot x^4}{x^5} = 4x^{5}\)</div>
<h2>Polynomials</h2>
<p>A <b>polynomial</b> is a sum of terms like \(3x^2\), each a number times a whole-number power of \(x\). Its <b>degree</b> is the highest power. One term is a monomial, two a binomial, three a trinomial.</p>
<p><b>Add or subtract</b> by combining like terms: \((3x^2 + 2x - 5) - (x^2 - 4x + 1) = 2x^2 + 6x - 6\).</p>
<p><b>Multiply</b> by distributing every term of one across every term of the other. For two binomials this is FOIL: First, Outer, Inner, Last.</p>
<div class="box ex"><b>Example</b> \((2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15\)</div>
<div class="box"><b>Patterns to memorize</b>
<ul><li>\((a + b)^2 = a^2 + 2ab + b^2\)</li>
<li>\((a - b)^2 = a^2 - 2ab + b^2\)</li>
<li>\((a + b)(a - b) = a^2 - b^2\)</li></ul></div>
<div data-calc="algebra"></div>`
    },
    {
      id: 'factoring', title: 'Factoring', practice: ['alg1.factor'],
      html: String.raw`
<p><b>Factoring</b> is multiplication in reverse: rewrite a polynomial as a product. It is the main tool for solving polynomial equations and simplifying fractions.</p>
<div class="box"><b>Checklist</b>
<ol><li><b>Greatest common factor first.</b> \(6x^3 + 9x^2 = 3x^2(2x + 3)\)</li>
<li><b>Two terms?</b> Look for a difference of squares: \(a^2 - b^2 = (a + b)(a - b)\)</li>
<li><b>Three terms?</b> Factor the trinomial (below).</li>
<li><b>Four terms?</b> Try grouping.</li></ol></div>
<h2>Trinomials \(x^2 + bx + c\)</h2>
<p>Find two numbers that <b>multiply to \(c\)</b> and <b>add to \(b\)</b>.</p>
<div class="box ex"><b>Example</b> \(x^2 + 7x + 12\). The pair 3 and 4 multiplies to 12 and adds to 7: \((x + 3)(x + 4)\).<br>
<b>Example</b> \(x^2 - 2x - 15\). The pair −5 and 3 multiplies to −15 and adds to −2: \((x - 5)(x + 3)\).</div>
<h2>Trinomials \(ax^2 + bx + c\)</h2>
<p>Find two numbers that multiply to \(ac\) and add to \(b\), split the middle term, then group.</p>
<div class="box ex"><b>Example</b> \(2x^2 + 7x + 3\). Here \(ac = 6\); the pair 6 and 1 adds to 7.
\[2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)\]</div>
<p>Always check a factoring by multiplying it back out.</p>
<div class="box"><b>Sum and difference of cubes</b> \(a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)\)</div>`
    },
    {
      id: 'quadratics', title: 'Quadratic equations', practice: ['alg1.quad', 'alg1.disc'],
      html: String.raw`
<p>A <b>quadratic equation</b> has the form \(ax^2 + bx + c = 0\) with \(a \ne 0\). Its graph \(y = ax^2 + bx + c\) is a <b>parabola</b>, and the solutions are where the parabola crosses the x-axis.</p>
<div data-widget="quadratic"></div>
<h2>Three ways to solve</h2>
<p><b>1. Factoring.</b> If a product is zero, one of the factors is zero.</p>
<div class="box ex">\(x^2 - 5x + 6 = 0 \Rightarrow (x - 2)(x - 3) = 0 \Rightarrow x = 2 \text{ or } x = 3\)</div>
<p><b>2. Completing the square.</b> Rewrite as \((x + p)^2 = q\) and take square roots.</p>
<div class="box ex">\(x^2 + 6x - 7 = 0 \Rightarrow x^2 + 6x + 9 = 16 \Rightarrow (x + 3)^2 = 16 \Rightarrow x = -3 \pm 4\), so \(x = 1\) or \(x = -7\).</div>
<p><b>3. The quadratic formula.</b> It always works:</p>
<div class="box">\[x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\]</div>
<p>The <b>discriminant</b> \(b^2 - 4ac\) tells you what to expect: positive means two real solutions, zero means one repeated solution, negative means no real solutions (the two solutions are complex).</p>
<h2>The vertex</h2>
<p>The parabola turns at its vertex, where \(x = -\dfrac{b}{2a}\). It opens up when \(a &gt; 0\) (the vertex is a minimum) and down when \(a &lt; 0\) (a maximum). Vertex form is \(y = a(x - h)^2 + k\) with vertex \((h, k)\).</p>
<div data-calc="quadratic"></div>`
    }
  ]
});
