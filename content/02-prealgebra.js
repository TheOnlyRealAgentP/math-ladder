MATH.course({
  id: 'prealgebra', title: 'Pre-Algebra', level: 'Foundations', prefix: 'prealg',
  blurb: 'Negative numbers, exponents and roots, ratios, variables and your first equations.',
  lessons: [
    {
      id: 'integers', title: 'Negative numbers', practice: ['prealg.int'],
      html: String.raw`
<p>The <b>integers</b> are the whole numbers and their opposites: …, −3, −2, −1, 0, 1, 2, 3, … Negative numbers measure things below zero: debt, temperatures below freezing, depth below sea level.</p>
<p>The <b>absolute value</b> \(|a|\) is a number's distance from zero, so it is never negative: \(|-7| = 7\) and \(|7| = 7\).</p>
<div data-widget="numberline"></div>
<div class="box"><b>Adding and subtracting</b>
<ul><li>Same signs: add the absolute values and keep the sign. \(-3 + (-5) = -8\)</li>
<li>Different signs: subtract the smaller absolute value from the larger and take the sign of the larger. \(-9 + 4 = -5\)</li>
<li>Subtracting is adding the opposite. \(6 - (-2) = 6 + 2 = 8\)</li></ul></div>
<div class="box"><b>Multiplying and dividing</b>
<ul><li>Same signs give a positive answer: \((-4)(-6) = 24\)</li>
<li>Different signs give a negative answer: \((-4)(6) = -24\)</li></ul></div>
<div class="box ex"><b>Example</b> \(-7 - (-3) \times 2 = -7 - (-6) = -7 + 6 = -1\). Order of operations still applies: multiply first.</div>`
    },
    {
      id: 'exponents-roots', title: 'Exponents and roots', practice: ['prealg.exp', 'prealg.root'],
      html: String.raw`
<p>An <b>exponent</b> is shorthand for repeated multiplication: \(2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32\). The 2 is the <b>base</b> and the 5 is the <b>exponent</b> or power.</p>
<div class="box"><b>Special cases</b>
<ul><li>\(a^1 = a\)</li>
<li>\(a^0 = 1\) for any nonzero \(a\)</li>
<li>\(a^{-n} = \dfrac{1}{a^n}\), so \(2^{-3} = \dfrac18\)</li></ul></div>
<div class="box warn"><b>Watch the parentheses</b> \((-3)^2 = 9\) because the negative is squared too, but \(-3^2 = -9\) because only the 3 is squared.</div>
<h2>Roots</h2>
<p>A <b>square root</b> undoes squaring. \(\sqrt{49} = 7\) because \(7^2 = 49\). A <b>cube root</b> undoes cubing: \(\sqrt[3]{64} = 4\) because \(4^3 = 64\).</p>
<p>The numbers 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144 are <b>perfect squares</b>. Other square roots are irrational: \(\sqrt{2} \approx 1.41421\ldots\) never ends or repeats. You can still estimate them: \(\sqrt{50}\) is a little more than 7 because \(7^2 = 49\).</p>
<div class="box ex"><b>Example</b> Simplify \(\sqrt{72}\). Pull out the largest perfect square factor: \(\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}\).</div>
<p>Roots are fractional exponents: \(\sqrt{a} = a^{1/2}\) and \(\sqrt[3]{a} = a^{1/3}\).</p>
<div data-calc="scientific"></div>`
    },
    {
      id: 'ratios-proportions', title: 'Ratios, rates and proportions', practice: ['prealg.prop', 'prealg.ratio', 'prealg.pctchange'],
      html: String.raw`
<p>A <b>ratio</b> compares two quantities: 3 cups of flour to 2 cups of sugar is the ratio \(3 : 2\) or \(\frac32\). A <b>rate</b> is a ratio with different units, like 60 miles per hour. A <b>unit rate</b> has a denominator of 1.</p>
<p>A <b>proportion</b> says two ratios are equal:</p>
\[\frac{a}{b} = \frac{c}{d}\]
<div class="box"><b>Cross-multiplication</b> If \(\dfrac{a}{b} = \dfrac{c}{d}\) then \(ad = bc\). Use it to find a missing value.</div>
<div class="box ex"><b>Example</b> A recipe uses 3 eggs for 8 pancakes. How many eggs for 20 pancakes?
\[\frac{3}{8} = \frac{x}{20} \quad\Rightarrow\quad 8x = 60 \quad\Rightarrow\quad x = 7.5\]</div>
<h2>Percent change</h2>
\[\text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \times 100\%\]
<div class="box ex"><b>Example</b> A price rises from $80 to $92. The change is \(\frac{92 - 80}{80} = 0.15\), a 15% increase.</div>
<h2>Unit conversion</h2>
<p>Multiply by a fraction equal to 1 so that unwanted units cancel:</p>
\[5 \text{ miles} \times \frac{5280 \text{ ft}}{1 \text{ mile}} = 26{,}400 \text{ ft}\]
<div data-calc="units"></div>`
    },
    {
      id: 'variables-expressions', title: 'Variables and expressions', practice: ['prealg.eval'],
      html: String.raw`
<p>A <b>variable</b> is a letter that stands for a number. An <b>expression</b> combines numbers, variables and operations, like \(3x + 5\). It has no equals sign; it is a recipe for a number once you know \(x\).</p>
<p>Writing conventions: \(3x\) means \(3 \times x\), \(xy\) means \(x \times y\), and \(\frac{x}{2}\) means \(x \div 2\).</p>
<h2>Evaluating</h2>
<p>To <b>evaluate</b> an expression, replace each variable with its value and follow the order of operations. Put negative values in parentheses.</p>
<div class="box ex"><b>Example</b> Evaluate \(2x^2 - 3x + 1\) when \(x = -2\):
\[2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 15\]</div>
<h2>Simplifying</h2>
<p><b>Like terms</b> have the same variable part. Combine them by adding their coefficients: \(4x + 7x = 11x\), but \(4x + 7x^2\) cannot be combined.</p>
<div class="box"><b>Distributive property</b> \(a(b + c) = ab + ac\). Multiply everything inside the parentheses by the factor outside.</div>
<div class="box ex"><b>Example</b> Simplify \(3(2x - 4) + 5x\):
\[6x - 12 + 5x = 11x - 12\]</div>
<h2>Words to symbols</h2>
<div class="tablewrap"><table class="t">
<tr><th>Words</th><th>Expression</th></tr>
<tr><td>five more than a number</td><td>\(x + 5\)</td></tr>
<tr><td>three less than twice a number</td><td>\(2x - 3\)</td></tr>
<tr><td>the product of a number and 7</td><td>\(7x\)</td></tr>
<tr><td>a number divided by 4, plus 1</td><td>\(\frac{x}{4} + 1\)</td></tr>
</table></div>`
    },
    {
      id: 'simple-equations', title: 'One- and two-step equations', practice: ['prealg.onestep', 'prealg.twostep'],
      html: String.raw`
<p>An <b>equation</b> says two expressions are equal. To <b>solve</b> it, find the value of the variable that makes it true. Think of a balance scale: whatever you do to one side, do to the other, and it stays balanced.</p>
<div class="box"><b>The plan</b> Undo what was done to \(x\), in reverse order, using inverse operations: addition undoes subtraction, multiplication undoes division.</div>
<div class="box ex"><b>One step</b> \(x - 7 = 12\). Add 7 to both sides: \(x = 19\).<br>
<b>One step</b> \(5x = 35\). Divide both sides by 5: \(x = 7\).</div>
<p>In a two-step equation, undo the addition or subtraction first, then the multiplication or division. Try it with the sliders:</p>
<div data-widget="balance"></div>
<div class="box ex"><b>Example</b> \(\dfrac{x}{4} + 3 = 10\)<br>
Subtract 3: \(\dfrac{x}{4} = 7\)<br>
Multiply by 4: \(x = 28\)<br>
Check: \(\dfrac{28}{4} + 3 = 7 + 3 = 10\) ✓</div>
<p>Always check by substituting your answer into the original equation.</p>`
    },
    {
      id: 'scientific-notation', title: 'Scientific notation', practice: ['prealg.sci'],
      html: String.raw`
<p>Very large and very small numbers are awkward to write. <b>Scientific notation</b> writes a number as</p>
\[a \times 10^n \quad\text{where } 1 \le a &lt; 10 \text{ and } n \text{ is an integer.}\]
<div class="box"><ul>
<li>A positive exponent moves the decimal point right (big numbers): \(3.2 \times 10^5 = 320{,}000\)</li>
<li>A negative exponent moves it left (small numbers): \(4.7 \times 10^{-3} = 0.0047\)</li></ul></div>
<div class="box ex"><b>Example</b> Write 93,000,000 in scientific notation. Move the point 7 places left to get 9.3, so the answer is \(9.3 \times 10^7\).<br>
<b>Example</b> Write 0.00052. Move the point 4 places right to get 5.2, so the answer is \(5.2 \times 10^{-4}\).</div>
<h2>Multiplying and dividing</h2>
<p>Multiply the front numbers and add the exponents. Divide the front numbers and subtract the exponents.</p>
\[(3 \times 10^4)(2 \times 10^5) = 6 \times 10^9 \qquad \frac{8 \times 10^7}{2 \times 10^3} = 4 \times 10^4\]
<p>If the front number ends up outside 1 to 10, adjust: \(25 \times 10^6 = 2.5 \times 10^7\).</p>
<p>Calculators write this with an E: <code>3.2e5</code> means \(3.2 \times 10^5\).</p>`
    }
  ]
});
