MATH.course({
  id: 'trigonometry', title: 'Trigonometry', level: 'Trigonometry', prefix: 'trig',
  blurb: 'Radians, right-triangle trig, the unit circle, graphs, identities and the laws of sines and cosines.',
  lessons: [
    {
      id: 'angles-radians', title: 'Angles and radian measure', practice: ['trig.rad'],
      html: String.raw`
<p>Degrees split a full turn into 360 parts. <b>Radians</b> measure an angle by the arc it cuts off on a circle of radius 1. A full turn is the whole circumference, \(2\pi\) radians.</p>
<div class="box">\[180^\circ = \pi \text{ radians} \qquad \text{degrees} \times \frac{\pi}{180} = \text{radians} \qquad \text{radians} \times \frac{180}{\pi} = \text{degrees}\]</div>
<div class="tablewrap"><table class="t"><tr><th>Degrees</th><td>30°</td><td>45°</td><td>60°</td><td>90°</td><td>180°</td><td>270°</td><td>360°</td></tr>
<tr><th>Radians</th><td>\(\frac{\pi}{6}\)</td><td>\(\frac{\pi}{4}\)</td><td>\(\frac{\pi}{3}\)</td><td>\(\frac{\pi}{2}\)</td><td>\(\pi\)</td><td>\(\frac{3\pi}{2}\)</td><td>\(2\pi\)</td></tr></table></div>
<p>One radian is about 57.3°. Radians are the natural unit in calculus and physics because they make formulas simple.</p>
<div class="box"><b>With \(\theta\) in radians</b>
\[\text{arc length } s = r\theta \qquad\qquad \text{sector area } A = \tfrac12 r^2\theta\]</div>
<div class="box ex"><b>Example</b> On a circle of radius 6, an angle of \(\frac{2\pi}{3}\) cuts off an arc of length \(6 \cdot \frac{2\pi}{3} = 4\pi\).</div>
<h2>Angles in standard position</h2>
<p>Place the vertex at the origin with one side along the positive x-axis. Counterclockwise is positive, clockwise negative. Angles that differ by a full turn (360° or \(2\pi\)) end in the same place and are called <b>coterminal</b>: 30°, 390° and −330° are coterminal.</p>`
    },
    {
      id: 'right-triangles', title: 'Right triangle trigonometry', practice: ['trig.side', 'trig.angle'],
      html: String.raw`
<p>In a right triangle, pick one of the acute angles \(\theta\). The sides are the <b>hypotenuse</b> (across from the right angle), the side <b>opposite</b> \(\theta\), and the side <b>adjacent</b> to \(\theta\). Because all right triangles with the same \(\theta\) are similar, the ratios of their sides depend only on \(\theta\).</p>
<div class="box"><b>SOH-CAH-TOA</b>
\[\sin\theta = \frac{\text{opp}}{\text{hyp}} \qquad \cos\theta = \frac{\text{adj}}{\text{hyp}} \qquad \tan\theta = \frac{\text{opp}}{\text{adj}}\]
The reciprocals are \(\csc\theta = \frac{1}{\sin\theta}\), \(\sec\theta = \frac{1}{\cos\theta}\), \(\cot\theta = \frac{1}{\tan\theta}\).</div>
<div class="tablewrap"><table class="t"><tr><th>\(\theta\)</th><th>\(\sin\theta\)</th><th>\(\cos\theta\)</th><th>\(\tan\theta\)</th></tr>
<tr><td>30°</td><td>\(\frac12\)</td><td>\(\frac{\sqrt3}{2}\)</td><td>\(\frac{\sqrt3}{3}\)</td></tr>
<tr><td>45°</td><td>\(\frac{\sqrt2}{2}\)</td><td>\(\frac{\sqrt2}{2}\)</td><td>1</td></tr>
<tr><td>60°</td><td>\(\frac{\sqrt3}{2}\)</td><td>\(\frac12\)</td><td>\(\sqrt3\)</td></tr></table></div>
<h2>Finding a side</h2>
<div class="box ex"><b>Example</b> A ramp rises at 20° and is 15 m long. How high does it climb?
\[\sin 20^\circ = \frac{h}{15} \Rightarrow h = 15\sin 20^\circ \approx 5.13 \text{ m}\]</div>
<h2>Finding an angle</h2>
<p>Use an inverse function when you know the ratio and need the angle.</p>
<div class="box ex"><b>Example</b> A 10-ft pole casts a 7-ft shadow. The sun's angle of elevation satisfies \(\tan\theta = \frac{10}{7}\), so \(\theta = \tan^{-1}\!\left(\frac{10}{7}\right) \approx 55.0^\circ\).</div>
<div class="box warn"><b>Calculator mode</b> Check whether your calculator is in degrees or radians before you trust a trig answer.</div>
<div data-calc="triangle"></div>`
    },
    {
      id: 'unit-circle', title: 'The unit circle', practice: ['trig.exact', 'trig.pyth'],
      html: String.raw`
<p>Right triangles only handle angles between 0° and 90°. The <b>unit circle</b> (radius 1, centered at the origin) extends sine and cosine to every angle: rotate by \(\theta\) from the positive x-axis, and the point you land on is</p>
<div class="box">\[(x, y) = (\cos\theta, \sin\theta) \qquad\text{and}\qquad \tan\theta = \frac{y}{x}\]</div>
<p>Drag the point or use the slider.</p>
<div data-widget="unitcircle"></div>
<h2>Signs by quadrant</h2>
<p>Cosine is the x-coordinate and sine is the y-coordinate, so their signs follow the quadrant. A memory aid, starting in quadrant I and going counterclockwise: <b>A</b>ll <b>S</b>tudents <b>T</b>ake <b>C</b>alculus (All positive, then only Sine, then only Tangent, then only Cosine).</p>
<h2>Reference angles</h2>
<p>The <b>reference angle</b> is the acute angle between the terminal side and the x-axis. A trig function of any angle equals the same function of its reference angle, up to sign.</p>
<div class="box ex"><b>Example</b> \(\cos 150^\circ\): the reference angle is 30°, and cosine is negative in quadrant II, so \(\cos 150^\circ = -\frac{\sqrt3}{2}\).</div>
<h2>The Pythagorean identity</h2>
<p>Every point on the unit circle satisfies \(x^2 + y^2 = 1\), which gives the most important identity in trigonometry:</p>
<div class="box">\[\sin^2\theta + \cos^2\theta = 1\]</div>
<div class="box ex"><b>Example</b> If \(\sin\theta = \frac35\) and \(\theta\) is in quadrant II, then \(\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}\), and since cosine is negative there, \(\cos\theta = -\frac45\).</div>
<div data-calc="trig"></div>`
    },
    {
      id: 'graphs', title: 'Graphs of trig functions', practice: ['trig.period'],
      html: String.raw`
<p>Plotting \(\sin x\) against \(x\) unrolls the unit circle into a wave. Sine and cosine are <b>periodic</b>: they repeat every \(2\pi\). Cosine is the sine wave shifted left by \(\frac{\pi}{2}\).</p>
<div data-widget="sinewave"></div>
<div class="box"><b>For \(y = A\sin(B(x - C)) + D\)</b>
<ul><li><b>Amplitude</b> \(|A|\): the height from the midline to a peak.</li>
<li><b>Period</b> \(\dfrac{2\pi}{|B|}\): the length of one full cycle.</li>
<li><b>Phase shift</b> \(C\): moves the wave right (positive) or left.</li>
<li><b>Midline</b> \(y = D\): the vertical shift.</li></ul></div>
<div class="box ex"><b>Example</b> \(y = 3\sin(2x) - 1\) has amplitude 3, period \(\pi\), midline \(y = -1\), and ranges from −4 to 2.</div>
<h2>Tangent and the reciprocal functions</h2>
<p>\(\tan x = \frac{\sin x}{\cos x}\) has period \(\pi\) and vertical asymptotes wherever \(\cos x = 0\), at \(x = \frac{\pi}{2} + n\pi\). Secant and cosecant have asymptotes where cosine and sine are zero. Plot them here:</p>
<div data-calc="graph"></div>
<h2>Modeling</h2>
<p>Anything that cycles can be modeled with a sinusoid: tides, daylight hours, sound, alternating current. Find the midline (average of the max and min), the amplitude (half the difference), and the period, then choose sine or cosine to match the starting point.</p>
<div class="box ex"><b>Example</b> A tide swings between 2 ft and 10 ft every 12 hours, starting at high tide. Midline 6, amplitude 4, \(B = \frac{2\pi}{12}\): \(h(t) = 4\cos\!\left(\frac{\pi}{6}t\right) + 6\).</div>`
    },
    {
      id: 'identities', title: 'Trig identities and equations', practice: ['trig.pyth', 'trig.inverse'],
      html: String.raw`
<p>An <b>identity</b> is an equation true for every value of the variable. Identities let you rewrite expressions into easier forms.</p>
<div class="box"><b>Pythagorean</b>
\[\sin^2\theta + \cos^2\theta = 1 \qquad 1 + \tan^2\theta = \sec^2\theta \qquad 1 + \cot^2\theta = \csc^2\theta\]</div>
<div class="box"><b>Even and odd</b> \(\cos(-\theta) = \cos\theta\), \(\sin(-\theta) = -\sin\theta\), \(\tan(-\theta) = -\tan\theta\)</div>
<div class="box"><b>Sum and difference</b>
\[\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B\]
\[\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B\]</div>
<div class="box"><b>Double angle</b>
\[\sin 2\theta = 2\sin\theta\cos\theta \qquad \cos 2\theta = \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1\]</div>
<div class="box"><b>Power reducing</b> \(\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}\), \(\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}\)</div>
<div class="box ex"><b>Example</b> Find \(\sin 75^\circ\) exactly.
\[\sin(45^\circ + 30^\circ) = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12 = \frac{\sqrt6 + \sqrt2}{4}\]</div>
<h2>Inverse trig functions</h2>
<p>\(\sin^{-1}x\) (also written \(\arcsin x\)) is the angle whose sine is \(x\). Because many angles share a sine, each inverse returns one principal value: arcsin and arctan give angles from −90° to 90°, arccos from 0° to 180°.</p>
<h2>Solving trig equations</h2>
<p>Isolate the trig function, find the reference angle, list every solution in one period, then add the period for the general solution.</p>
<div class="box ex"><b>Example</b> \(2\sin x - 1 = 0\) on \([0, 2\pi)\). \(\sin x = \frac12\) in quadrants I and II: \(x = \frac{\pi}{6}, \frac{5\pi}{6}\). All solutions: add \(2\pi n\).</div>
<div data-calc="solve"></div>`
    },
    {
      id: 'laws', title: 'Law of sines and law of cosines', practice: ['trig.lawcos', 'trig.lawsin'],
      html: String.raw`
<p>These two laws solve triangles that have no right angle. Label the angles \(A, B, C\) and the sides opposite them \(a, b, c\).</p>
<div class="box"><b>Law of sines</b>
\[\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}\]
Use it when you know an angle and its opposite side, plus one more part (AAS, ASA, SSA).</div>
<div class="box"><b>Law of cosines</b>
\[c^2 = a^2 + b^2 - 2ab\cos C\]
Use it for two sides and the angle between them (SAS) or all three sides (SSS). When \(C = 90^\circ\) it becomes the Pythagorean theorem.</div>
<div class="box ex"><b>SAS example</b> \(a = 7\), \(b = 10\), \(C = 40^\circ\):
\[c^2 = 49 + 100 - 140\cos 40^\circ \approx 41.75 \Rightarrow c \approx 6.46\]</div>
<div class="box ex"><b>AAS example</b> \(A = 30^\circ\), \(B = 45^\circ\), \(a = 8\): \(b = \dfrac{8\sin 45^\circ}{\sin 30^\circ} = 8\sqrt2 \approx 11.31\)</div>
<div class="box warn"><b>The ambiguous case (SSA)</b> Two sides and an angle that is not between them can fit zero, one or two different triangles. The solver below reports both when there are two.</div>
<div data-calc="triangle"></div>
<h2>Area</h2>
<p>With two sides and the included angle: \(\text{Area} = \tfrac12 ab\sin C\). With three sides, Heron's formula: \(\text{Area} = \sqrt{s(s-a)(s-b)(s-c)}\) where \(s = \frac{a+b+c}{2}\).</p>`
    }
  ]
});
