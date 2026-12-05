MATH.course({
  id: 'arithmetic', title: 'Arithmetic', level: 'Foundations', prefix: 'arith',
  blurb: 'Whole numbers, the four operations, order of operations, fractions, decimals and percents.',
  lessons: [
    {
      id: 'place-value', title: 'Place value and rounding', practice: ['arith.round'],
      html: String.raw`
<p>Our number system uses ten digits, 0 through 9. What a digit is worth depends on where it sits. Each place is worth ten times the place to its right.</p>
<div class="tablewrap"><table class="t">
<tr><th>Thousands</th><th>Hundreds</th><th>Tens</th><th>Ones</th><th>.</th><th>Tenths</th><th>Hundredths</th></tr>
<tr><td>4</td><td>7</td><td>2</td><td>9</td><td>.</td><td>3</td><td>5</td></tr>
</table></div>
<p>So \(4729.35 = 4000 + 700 + 20 + 9 + \tfrac{3}{10} + \tfrac{5}{100}\). The 7 is worth 700 because it is in the hundreds place.</p>
<h2>Rounding</h2>
<p>Rounding swaps a number for a nearby one that is easier to work with.</p>
<div class="box"><b>How to round</b>
<ol><li>Find the digit in the place you are rounding to.</li>
<li>Look at the digit just to its right.</li>
<li>If that digit is 5 or more, round up. If it is 4 or less, keep the digit as it is.</li>
<li>Replace everything to the right with zeros.</li></ol></div>
<div class="box ex"><b>Example</b> Round 4,729 to the nearest hundred. The hundreds digit is 7. The digit to its right is 2, which is less than 5, so the 7 stays: <b>4,700</b>.<br>
Round 4,729 to the nearest ten. The tens digit is 2 and the next digit is 9, so round up: <b>4,730</b>.</div>
<h2>Comparing numbers</h2>
<p>To compare two numbers, line up the places and read from the left. The first place where the digits differ decides it: \(3{,}482 &lt; 3{,}519\) because in the hundreds place 4 is less than 5.</p>`
    },
    {
      id: 'add-subtract', title: 'Addition and subtraction', practice: ['arith.add', 'arith.sub'],
      html: String.raw`
<p><b>Addition</b> combines amounts. <b>Subtraction</b> finds the difference between amounts, or what is left after taking some away. They undo each other: since \(8 + 5 = 13\), we know \(13 - 5 = 8\).</p>
<div data-widget="numberline"></div>
<h2>Adding in columns</h2>
<p>Stack the numbers so the places line up, then add each column from right to left. When a column adds to 10 or more, write the ones digit and <b>carry</b> the 1 to the next column.</p>
<div class="box ex"><b>Example</b> \(478 + 256\)<br>
Ones: \(8 + 6 = 14\). Write 4, carry 1.<br>
Tens: \(7 + 5 + 1 = 13\). Write 3, carry 1.<br>
Hundreds: \(4 + 2 + 1 = 7\).<br>
Answer: <b>734</b>.</div>
<h2>Subtracting in columns</h2>
<p>Work right to left again. If the top digit is too small, <b>borrow</b> 10 from the next place to the left.</p>
<div class="box ex"><b>Example</b> \(532 - 187\)<br>
Ones: 2 is less than 7, so borrow: \(12 - 7 = 5\). The tens digit drops from 3 to 2.<br>
Tens: 2 is less than 8, so borrow: \(12 - 8 = 4\). The hundreds digit drops from 5 to 4.<br>
Hundreds: \(4 - 1 = 3\).<br>
Answer: <b>345</b>. Check by adding: \(345 + 187 = 532\).</div>
<div class="box"><b>Properties worth knowing</b>
<ul><li>Order does not matter for addition: \(a + b = b + a\).</li>
<li>Grouping does not matter for addition: \((a + b) + c = a + (b + c)\).</li>
<li>Neither is true for subtraction: \(5 - 3 \ne 3 - 5\).</li></ul></div>`
    },
    {
      id: 'multiply-divide', title: 'Multiplication and division', practice: ['arith.mul', 'arith.div'],
      html: String.raw`
<p><b>Multiplication</b> is repeated addition: \(4 \times 7\) means four groups of seven, \(7 + 7 + 7 + 7 = 28\). You can picture it as the number of squares in a 4-by-7 rectangle.</p>
<div data-widget="multgrid"></div>
<h2>Multiplying bigger numbers</h2>
<p>Break one number into its place-value parts, multiply each part, then add. This is the <b>distributive property</b>: \(a(b + c) = ab + ac\).</p>
<div class="box ex"><b>Example</b> \(6 \times 47 = 6 \times 40 + 6 \times 7 = 240 + 42 = 282\)</div>
<h2>Division</h2>
<p><b>Division</b> splits an amount into equal groups, and it undoes multiplication. \(28 \div 4 = 7\) because \(4 \times 7 = 28\). The parts have names:</p>
\[\text{dividend} \div \text{divisor} = \text{quotient}\]
<p>When the division does not come out even, there is a <b>remainder</b>: \(30 \div 4 = 7\) remainder 2, because \(4 \times 7 = 28\) and 2 are left over.</p>
<div class="box"><b>Facts to remember</b>
<ul><li>\(a \times 1 = a\) and \(a \times 0 = 0\).</li>
<li>\(a \times b = b \times a\), but \(a \div b\) is not \(b \div a\).</li>
<li>You can never divide by zero. \(5 \div 0\) asks "what times 0 gives 5?" and nothing does.</li></ul></div>`
    },
    {
      id: 'order-of-operations', title: 'Order of operations', practice: ['arith.pemdas'],
      html: String.raw`
<p>Does \(2 + 3 \times 4\) equal 20 or 14? Everyone needs to get the same answer, so there is an agreed order:</p>
<div class="box"><b>PEMDAS</b>
<ol><li><b>P</b>arentheses: work inside grouping symbols first.</li>
<li><b>E</b>xponents: powers and roots.</li>
<li><b>M</b>ultiplication and <b>D</b>ivision: left to right, whichever comes first.</li>
<li><b>A</b>ddition and <b>S</b>ubtraction: left to right, whichever comes first.</li></ol></div>
<p>So \(2 + 3 \times 4 = 2 + 12 = 14\). Multiplication goes before addition.</p>
<div class="box warn"><b>Common mistake</b> Multiplication does not always come before division. They are tied, and you work them left to right. \(24 \div 4 \times 2 = 6 \times 2 = 12\), not \(24 \div 8 = 3\).</div>
<p>Type any expression below to watch it get simplified one step at a time.</p>
<div data-widget="pemdas"></div>
<div class="box ex"><b>Example</b> \(5 + (8 - 2)^2 \div 4\)<br>
Parentheses: \(5 + 6^2 \div 4\)<br>
Exponent: \(5 + 36 \div 4\)<br>
Division: \(5 + 9\)<br>
Addition: <b>14</b></div>`
    },
    {
      id: 'fractions', title: 'Fractions', practice: ['arith.fracadd', 'arith.fracmul'],
      html: String.raw`
<p>A fraction \(\frac{a}{b}\) means \(a\) parts out of \(b\) equal parts. The top is the <b>numerator</b> and the bottom is the <b>denominator</b>. A fraction is also a division: \(\frac{3}{4} = 3 \div 4\).</p>
<div data-widget="fractionbars"></div>
<h2>Equivalent fractions and simplifying</h2>
<p>Multiplying or dividing the top and bottom by the same number does not change the value: \(\frac{2}{3} = \frac{4}{6} = \frac{8}{12}\). To <b>simplify</b>, divide both by their greatest common factor: \(\frac{18}{24} = \frac{18 \div 6}{24 \div 6} = \frac{3}{4}\).</p>
<h2>The four operations</h2>
<div class="box"><b>Rules</b>
<ul><li><b>Add or subtract:</b> get a common denominator first, then add or subtract the tops. \(\dfrac{a}{b} + \dfrac{c}{d} = \dfrac{ad + bc}{bd}\)</li>
<li><b>Multiply:</b> tops times tops, bottoms times bottoms. \(\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{ac}{bd}\)</li>
<li><b>Divide:</b> flip the second fraction and multiply. \(\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}\)</li></ul></div>
<div class="box ex"><b>Example</b> \(\dfrac{2}{3} + \dfrac{1}{4}\). The least common denominator is 12:
\[\frac{2}{3} + \frac{1}{4} = \frac{8}{12} + \frac{3}{12} = \frac{11}{12}\]</div>
<h2>Mixed numbers</h2>
<p>A mixed number like \(2\tfrac{1}{3}\) means \(2 + \tfrac13\). To turn it into an improper fraction, multiply the whole number by the denominator and add the numerator: \(2\tfrac13 = \frac{2 \cdot 3 + 1}{3} = \frac{7}{3}\).</p>
<div data-calc="fraction"></div>`
    },
    {
      id: 'decimals-percents', title: 'Decimals and percents', practice: ['arith.percent', 'arith.fracdec'],
      html: String.raw`
<p>Decimals, fractions and percents are three ways to write the same thing. <b>Percent</b> means "per hundred", so \(35\% = \frac{35}{100} = 0.35\).</p>
<div class="tablewrap"><table class="t">
<tr><th>Fraction</th><th>Decimal</th><th>Percent</th></tr>
<tr><td>\(\frac12\)</td><td>0.5</td><td>50%</td></tr>
<tr><td>\(\frac14\)</td><td>0.25</td><td>25%</td></tr>
<tr><td>\(\frac34\)</td><td>0.75</td><td>75%</td></tr>
<tr><td>\(\frac15\)</td><td>0.2</td><td>20%</td></tr>
<tr><td>\(\frac18\)</td><td>0.125</td><td>12.5%</td></tr>
<tr><td>\(\frac13\)</td><td>0.333…</td><td>33.3…%</td></tr>
</table></div>
<div class="box"><b>Converting</b>
<ul><li>Fraction to decimal: divide the top by the bottom.</li>
<li>Decimal to percent: multiply by 100 (move the point two places right).</li>
<li>Percent to decimal: divide by 100 (move the point two places left).</li></ul></div>
<h2>Decimal arithmetic</h2>
<p>To add or subtract decimals, line up the decimal points. To multiply, ignore the points, multiply as whole numbers, then give the answer as many decimal places as the two factors have together: \(0.3 \times 0.12 = 0.036\) (three places).</p>
<h2>Percent problems</h2>
<p>Almost every percent problem is one equation: \(\text{part} = \text{percent} \times \text{whole}\).</p>
<div class="box ex"><b>Example</b> What is 15% of 80? \(0.15 \times 80 = 12\).<br>
<b>Example</b> 12 is what percent of 80? \(12 \div 80 = 0.15 = 15\%\).<br>
<b>Example</b> A $40 shirt is 25% off. The discount is \(0.25 \times 40 = 10\), so the price is $30.</div>
<div data-calc="percent"></div>`
    },
    {
      id: 'factors-primes', title: 'Factors, multiples and primes', practice: ['arith.gcd', 'arith.lcm'],
      html: String.raw`
<p>A <b>factor</b> of a number divides it evenly. The factors of 12 are 1, 2, 3, 4, 6 and 12. A <b>multiple</b> of a number is what you get by multiplying it by a whole number: the multiples of 4 are 4, 8, 12, 16, and so on.</p>
<p>A <b>prime</b> number has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, … A number with more factors is <b>composite</b>. The number 1 is neither.</p>
<h2>Prime factorization</h2>
<p>Every whole number greater than 1 can be written as a product of primes in exactly one way. Keep dividing by the smallest prime that works:</p>
<div class="box ex"><b>Example</b> \(84 = 2 \times 42 = 2 \times 2 \times 21 = 2 \times 2 \times 3 \times 7 = 2^2 \cdot 3 \cdot 7\)</div>
<h2>GCF and LCM</h2>
<div class="box"><ul>
<li>The <b>greatest common factor</b> (GCF, also called GCD) of two numbers is the largest number that divides both. Use it to simplify fractions.</li>
<li>The <b>least common multiple</b> (LCM) is the smallest number both divide into. Use it to find common denominators.</li>
<li>They are linked: \(\text{GCF}(a,b) \times \text{LCM}(a,b) = a \times b\).</li></ul></div>
<div class="box ex"><b>Example</b> For 12 and 18: \(12 = 2^2 \cdot 3\) and \(18 = 2 \cdot 3^2\).<br>
GCF: take the smaller power of each shared prime, \(2 \cdot 3 = 6\).<br>
LCM: take the larger power of every prime, \(2^2 \cdot 3^2 = 36\).</div>
<div class="box"><b>Divisibility shortcuts</b> A number is divisible by 2 if it ends in an even digit; by 3 if its digits add to a multiple of 3; by 5 if it ends in 0 or 5; by 9 if its digits add to a multiple of 9; by 10 if it ends in 0.</div>
<div data-calc="factors"></div>`
    }
  ]
});
