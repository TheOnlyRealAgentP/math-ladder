MATH.course({
  id: 'geometry', title: 'Geometry', level: 'Geometry', prefix: 'geom',
  blurb: 'Angles, triangles, the Pythagorean theorem, circles, area, volume and coordinate geometry.',
  lessons: [
    {
      id: 'angles-lines', title: 'Angles and lines', practice: ['geom.angles', 'geom.polygon'],
      html: String.raw`
<p>An <b>angle</b> measures the turn between two rays that share an endpoint. A full turn is 360°.</p>
<div class="tablewrap"><table class="t"><tr><th>Type</th><th>Measure</th></tr>
<tr><td>Acute</td><td>less than 90°</td></tr><tr><td>Right</td><td>exactly 90°</td></tr><tr><td>Obtuse</td><td>between 90° and 180°</td></tr><tr><td>Straight</td><td>exactly 180°</td></tr></table></div>
<div class="box"><b>Angle pairs</b>
<ul><li><b>Complementary</b> angles add to 90°.</li>
<li><b>Supplementary</b> angles add to 180°. Two angles forming a straight line are supplementary.</li>
<li><b>Vertical</b> angles, across from each other where two lines cross, are equal.</li></ul></div>
<h2>Parallel lines cut by a transversal</h2>
<p>When a line crosses two parallel lines, it makes eight angles, but only two different measures. <b>Corresponding</b> angles are equal, <b>alternate interior</b> angles are equal, and <b>same-side interior</b> angles are supplementary.</p>
<div class="box ex"><b>Example</b> One angle at a crossing is 65°. Its vertical angle is 65°, and its two neighbors are \(180° - 65° = 115°\). At the other parallel line the same four values repeat.</div>
<h2>Polygons</h2>
<p>The interior angles of a polygon with \(n\) sides add to \((n - 2) \cdot 180°\), because it can be cut into \(n - 2\) triangles. A triangle has 180°, a quadrilateral 360°, a pentagon 540°. In a <b>regular</b> polygon every angle is equal, so each is \(\dfrac{(n-2)\cdot 180°}{n}\). The exterior angles of any convex polygon add to 360°.</p>`
    },
    {
      id: 'triangles', title: 'Triangles and the Pythagorean theorem', practice: ['geom.triangle', 'geom.pythag', 'geom.similar'],
      html: String.raw`
<p>The three angles of any triangle add to <b>180°</b>. Triangles are named by sides (equilateral: three equal, isosceles: two equal, scalene: none equal) and by angles (acute, right, obtuse).</p>
<p>The <b>triangle inequality</b> says any side is shorter than the sum of the other two.</p>
<h2>The Pythagorean theorem</h2>
<p>In a right triangle with legs \(a\) and \(b\) and hypotenuse \(c\) (the side across from the right angle):</p>
<div class="box">\[a^2 + b^2 = c^2\]</div>
<div data-widget="pythag"></div>
<div class="box ex"><b>Example</b> A 13-foot ladder leans against a wall with its base 5 feet out. How high does it reach?
\[5^2 + b^2 = 13^2 \Rightarrow b^2 = 144 \Rightarrow b = 12 \text{ feet}\]</div>
<p>Whole-number solutions are called <b>Pythagorean triples</b>: 3-4-5, 5-12-13, 8-15-17, 7-24-25, and any multiple of these.</p>
<h2>Special right triangles</h2>
<div class="box"><ul>
<li><b>45-45-90:</b> sides in the ratio \(1 : 1 : \sqrt2\)</li>
<li><b>30-60-90:</b> sides in the ratio \(1 : \sqrt3 : 2\) (short leg, long leg, hypotenuse)</li></ul></div>
<h2>Congruent and similar triangles</h2>
<p><b>Congruent</b> triangles have the same size and shape. You can prove congruence with SSS, SAS, ASA or AAS. <b>Similar</b> triangles have the same shape but possibly different size: their angles match and their sides are proportional. Two matching angles (AA) are enough to prove similarity.</p>
<div class="box ex"><b>Example</b> A 6-ft person casts a 4-ft shadow while a tree casts a 30-ft shadow. Similar triangles give \(\frac{h}{30} = \frac{6}{4}\), so the tree is 45 ft tall.</div>
<div data-calc="triangle"></div>`
    },
    {
      id: 'area-perimeter', title: 'Perimeter and area', practice: ['geom.area'],
      html: String.raw`
<p><b>Perimeter</b> is the distance around a figure, measured in units of length. <b>Area</b> is the amount of surface inside, measured in square units.</p>
<div class="tablewrap"><table class="t"><tr><th>Shape</th><th>Area</th><th>Perimeter</th></tr>
<tr><td>Rectangle</td><td>\(A = lw\)</td><td>\(P = 2l + 2w\)</td></tr>
<tr><td>Square</td><td>\(A = s^2\)</td><td>\(P = 4s\)</td></tr>
<tr><td>Triangle</td><td>\(A = \tfrac12 bh\)</td><td>sum of sides</td></tr>
<tr><td>Parallelogram</td><td>\(A = bh\)</td><td>\(2a + 2b\)</td></tr>
<tr><td>Trapezoid</td><td>\(A = \tfrac12(b_1 + b_2)h\)</td><td>sum of sides</td></tr>
<tr><td>Circle</td><td>\(A = \pi r^2\)</td><td>\(C = 2\pi r\)</td></tr></table></div>
<p>The <b>height</b> is always measured at a right angle to the base, not along a slanted side.</p>
<div class="box ex"><b>Why \(\tfrac12 bh\)?</b> Two copies of any triangle fit together into a parallelogram with the same base and height, so the triangle is half of \(bh\).</div>
<h2>Composite figures</h2>
<p>Break a complicated shape into simple ones and add the areas, or subtract a cut-out from a larger shape.</p>
<div class="box ex"><b>Example</b> An L-shaped room is a 10 × 8 rectangle with a 4 × 3 corner removed: \(80 - 12 = 68\) square units.</div>
<div class="box"><b>Scaling</b> If every length is multiplied by \(k\), perimeter is multiplied by \(k\) and area by \(k^2\). Doubling the sides of a square quadruples its area.</div>
<div data-calc="shapes"></div>`
    },
    {
      id: 'circles', title: 'Circles', practice: ['geom.circle'],
      html: String.raw`
<p>A <b>circle</b> is every point at a fixed distance, the <b>radius</b> \(r\), from a center. The <b>diameter</b> is \(d = 2r\). The number \(\pi \approx 3.14159\) is the ratio of any circle's circumference to its diameter.</p>
<div class="box">\[C = 2\pi r = \pi d \qquad\qquad A = \pi r^2\]</div>
<div class="box ex"><b>Example</b> A circle has diameter 10. Its radius is 5, its circumference is \(10\pi \approx 31.42\), and its area is \(25\pi \approx 78.54\).</div>
<h2>Arcs and sectors</h2>
<p>A central angle of \(\theta\) degrees cuts off a fraction \(\frac{\theta}{360}\) of the circle:</p>
\[\text{arc length} = \frac{\theta}{360}\cdot 2\pi r \qquad \text{sector area} = \frac{\theta}{360}\cdot \pi r^2\]
<div class="box ex"><b>Example</b> A slice of a 12-inch-radius pizza with a 45° angle has area \(\frac{45}{360}\pi(12)^2 = 18\pi \approx 56.5\) square inches.</div>
<h2>Parts and facts</h2>
<ul><li>A <b>chord</b> joins two points on the circle. A diameter is the longest chord.</li>
<li>A <b>tangent</b> line touches the circle at one point and is perpendicular to the radius there.</li>
<li>An <b>inscribed angle</b> (vertex on the circle) is half the central angle that cuts off the same arc.</li>
<li>Any angle inscribed in a semicircle is a right angle.</li></ul>
<h2>Equation of a circle</h2>
<p>A circle with center \((h, k)\) and radius \(r\) is \((x - h)^2 + (y - k)^2 = r^2\). This is the Pythagorean theorem applied to every point on the circle.</p>`
    },
    {
      id: 'volume', title: 'Volume and surface area', practice: ['geom.volume'],
      html: String.raw`
<p><b>Volume</b> is the space a solid fills, in cubic units. <b>Surface area</b> is the total area of its outside, in square units.</p>
<div class="tablewrap"><table class="t"><tr><th>Solid</th><th>Volume</th><th>Surface area</th></tr>
<tr><td>Box (rectangular prism)</td><td>\(V = lwh\)</td><td>\(2(lw + lh + wh)\)</td></tr>
<tr><td>Cube</td><td>\(V = s^3\)</td><td>\(6s^2\)</td></tr>
<tr><td>Cylinder</td><td>\(V = \pi r^2 h\)</td><td>\(2\pi r^2 + 2\pi rh\)</td></tr>
<tr><td>Cone</td><td>\(V = \tfrac13 \pi r^2 h\)</td><td>\(\pi r^2 + \pi r\ell\)</td></tr>
<tr><td>Pyramid</td><td>\(V = \tfrac13 Bh\)</td><td>base + triangles</td></tr>
<tr><td>Sphere</td><td>\(V = \tfrac43 \pi r^3\)</td><td>\(4\pi r^2\)</td></tr></table></div>
<div class="box"><b>Two ideas cover most of the table</b>
<ul><li>Prisms and cylinders: volume = (area of base) × height.</li>
<li>Pyramids and cones: one third of the prism or cylinder with the same base and height.</li></ul></div>
<div class="box ex"><b>Example</b> A cylindrical tank has radius 3 m and height 5 m. Its volume is \(\pi(3)^2(5) = 45\pi \approx 141.4\) m³.</div>
<div class="box ex"><b>Example</b> A cone has radius 4 and height 3. The slant height is \(\ell = \sqrt{4^2 + 3^2} = 5\), so the surface area is \(\pi(16) + \pi(4)(5) = 36\pi\).</div>
<p>If every length is scaled by \(k\), surface area scales by \(k^2\) and volume by \(k^3\).</p>
<div data-calc="shapes"></div>`
    },
    {
      id: 'coordinate-geometry', title: 'Coordinate geometry', practice: ['geom.distance'],
      html: String.raw`
<p>Putting shapes on a coordinate grid lets algebra answer geometry questions.</p>
<div class="box"><b>Distance</b> between \((x_1, y_1)\) and \((x_2, y_2)\):
\[d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\]
This is the Pythagorean theorem: the legs are the horizontal and vertical changes.</div>
<div class="box"><b>Midpoint</b> Average the coordinates:
\[M = \left(\frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2}\right)\]</div>
<div class="box ex"><b>Example</b> For \((1, 2)\) and \((7, 10)\): distance \(= \sqrt{6^2 + 8^2} = 10\), midpoint \(= (4, 6)\), slope \(= \frac{8}{6} = \frac43\).</div>
<div data-calc="points"></div>
<h2>Transformations</h2>
<div class="tablewrap"><table class="t"><tr><th>Move</th><th>Rule</th></tr>
<tr><td>Translate by \((a, b)\)</td><td>\((x, y) \to (x + a,\; y + b)\)</td></tr>
<tr><td>Reflect over the x-axis</td><td>\((x, y) \to (x, -y)\)</td></tr>
<tr><td>Reflect over the y-axis</td><td>\((x, y) \to (-x, y)\)</td></tr>
<tr><td>Rotate 90° counterclockwise about the origin</td><td>\((x, y) \to (-y, x)\)</td></tr>
<tr><td>Rotate 180° about the origin</td><td>\((x, y) \to (-x, -y)\)</td></tr>
<tr><td>Dilate by factor \(k\) from the origin</td><td>\((x, y) \to (kx, ky)\)</td></tr></table></div>
<p>Translations, reflections and rotations keep size and shape (the image is congruent). A dilation changes size but keeps shape (the image is similar).</p>`
    }
  ]
});
