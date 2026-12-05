MATH.course({
  id: 'statistics', title: 'Probability & Statistics', level: 'Advanced', prefix: 'stats',
  blurb: 'Describing data, probability rules, counting, distributions, inference and regression.',
  lessons: [
    {
      id: 'descriptive', title: 'Describing data', practice: ['stats.mean', 'stats.median', 'stats.sd'],
      html: String.raw`
<p>Statistics begins by summarizing a pile of numbers with a few that capture its center and spread.</p>
<div class="box"><b>Measures of center</b>
<ul><li><b>Mean</b> \(\bar x = \dfrac{\sum x_i}{n}\): the balance point. Sensitive to extreme values.</li>
<li><b>Median</b>: the middle value when sorted (average the two middle values if \(n\) is even). Resistant to outliers.</li>
<li><b>Mode</b>: the most frequent value.</li></ul></div>
<div class="box ex"><b>Example</b> Salaries of 30, 32, 35, 38 and 200 (thousand). The mean is 67, pulled up by one value. The median, 35, describes a typical salary better.</div>
<div class="box"><b>Measures of spread</b>
<ul><li><b>Range</b>: max − min.</li>
<li><b>Interquartile range</b>: \(\text{IQR} = Q_3 - Q_1\), the width of the middle half.</li>
<li><b>Variance</b> and <b>standard deviation</b>: roughly, the typical distance from the mean.</li></ul>
\[s = \sqrt{\frac{\sum(x_i - \bar x)^2}{n - 1}} \;\;(\text{sample}) \qquad\qquad \sigma = \sqrt{\frac{\sum(x_i - \mu)^2}{N}} \;\;(\text{population})\]</div>
<p>The sample formula divides by \(n - 1\) because a sample tends to underestimate the spread of the population it came from.</p>
<p>Paste your own data here. Try adding one huge value and watch which statistics move.</p>
<div data-calc="stats"></div>
<h2>Shape</h2>
<p>A histogram shows the shape of a distribution: symmetric, skewed right (long tail of large values, mean above median), or skewed left. The <b>five-number summary</b> (min, \(Q_1\), median, \(Q_3\), max) is drawn as a box plot. A common rule flags points more than \(1.5 \times \text{IQR}\) beyond the quartiles as <b>outliers</b>.</p>`
    },
    {
      id: 'probability', title: 'Probability rules', practice: ['stats.prob', 'stats.ev'],
      html: String.raw`
<p>The <b>probability</b> of an event is a number from 0 (impossible) to 1 (certain). When all outcomes are equally likely,</p>
\[P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}\]
<div class="box"><b>Rules</b>
<ul><li><b>Complement:</b> \(P(\text{not } A) = 1 - P(A)\)</li>
<li><b>Addition:</b> \(P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)\)</li>
<li><b>Conditional:</b> \(P(A \mid B) = \dfrac{P(A \text{ and } B)}{P(B)}\), the probability of \(A\) given that \(B\) happened</li>
<li><b>Multiplication:</b> \(P(A \text{ and } B) = P(A)\,P(B \mid A)\)</li>
<li><b>Independent</b> events do not affect each other, so \(P(A \text{ and } B) = P(A)\,P(B)\)</li></ul></div>
<div class="box ex"><b>Example</b> Draw two cards without replacement. \(P(\text{both aces}) = \frac{4}{52}\cdot\frac{3}{51} = \frac{1}{221}\).</div>
<div class="box ex"><b>"At least one"</b> Roll a die 4 times. \(P(\text{at least one six}) = 1 - \left(\frac56\right)^4 \approx 0.518\). Using the complement is usually easiest.</div>
<h2>The law of large numbers</h2>
<p>Probability describes the long run. Any single flip is unpredictable, but the proportion of heads settles toward the true probability as flips accumulate.</p>
<div data-widget="coinflip"></div>
<h2>Bayes' theorem</h2>
<div class="box">\[P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}\]</div>
<div class="box ex"><b>Example</b> A disease affects 1% of people. A test catches 95% of cases and gives false positives 5% of the time. If you test positive, the chance you are sick is
\[\frac{0.95 \times 0.01}{0.95 \times 0.01 + 0.05 \times 0.99} \approx 0.16\]
Only 16%, because the healthy group is so much larger.</div>
<h2>Expected value</h2>
<p>The long-run average of a random quantity: \(E(X) = \sum x\,P(x)\). A $1 bet that pays $35 with probability \(\frac{1}{38}\) has expected value \(35\cdot\frac{1}{38} - 1\cdot\frac{37}{38} \approx -\$0.053\).</p>`
    },
    {
      id: 'counting', title: 'Counting: permutations and combinations', practice: ['stats.count'],
      html: String.raw`
<p>Many probabilities come down to counting outcomes without listing them.</p>
<div class="box"><b>Multiplication principle</b> If one choice can be made in \(m\) ways and a second in \(n\) ways, there are \(m \times n\) ways to make both.</div>
<p>3 shirts and 4 pants make 12 outfits. A 4-digit PIN has \(10^4 = 10{,}000\) possibilities.</p>
<p><b>Factorial:</b> \(n! = n(n-1)(n-2)\cdots 1\) counts the ways to arrange \(n\) different objects in a row. \(5! = 120\), and \(0! = 1\).</p>
<div class="box"><b>Permutations</b> (order matters): arrange \(r\) of \(n\) objects
\[{}_nP_r = \frac{n!}{(n - r)!}\]</div>
<div class="box"><b>Combinations</b> (order does not matter): choose \(r\) of \(n\) objects
\[{}_nC_r = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}\]</div>
<p>The question to ask is: <b>does order matter?</b> Awarding gold, silver and bronze is a permutation. Picking a three-person committee is a combination.</p>
<div class="box ex"><b>Example</b> From 10 runners, medals can be awarded in \(10 \cdot 9 \cdot 8 = 720\) ways. A committee of 3 can be chosen in \(\frac{720}{3!} = 120\) ways, since each committee was counted 6 times.</div>
<div class="box ex"><b>Probability example</b> A lottery picks 6 numbers from 49. The chance of matching all six is \(\dfrac{1}{\binom{49}{6}} = \dfrac{1}{13{,}983{,}816}\).</div>
<div data-calc="counting"></div>
<p><b>Arrangements with repeats:</b> the letters of MISSISSIPPI can be arranged in \(\frac{11!}{4!\,4!\,2!} = 34{,}650\) ways, dividing out the swaps among identical letters.</p>`
    },
    {
      id: 'distributions', title: 'Binomial and normal distributions', practice: ['stats.binom', 'stats.z'],
      html: String.raw`
<p>A <b>random variable</b> assigns a number to each outcome of a random process. Its <b>distribution</b> says how likely each value is.</p>
<h2>The binomial distribution</h2>
<p>Count the successes in \(n\) independent trials, each with success probability \(p\):</p>
<div class="box">\[P(X = k) = \binom{n}{k}p^k(1 - p)^{n-k} \qquad \mu = np \qquad \sigma = \sqrt{np(1-p)}\]</div>
<div data-widget="binomial"></div>
<div class="box ex"><b>Example</b> A 70% free-throw shooter takes 5 shots. \(P(\text{exactly 4}) = \binom54(0.7)^4(0.3) = 0.360\).</div>
<h2>The normal distribution</h2>
<p>The bell curve describes heights, measurement errors, test scores and much more. It is set by its mean \(\mu\) (center) and standard deviation \(\sigma\) (width). Probability is <b>area under the curve</b>.</p>
<div data-widget="normal"></div>
<div class="box"><b>68–95–99.7 rule</b> About 68% of values lie within \(1\sigma\) of the mean, 95% within \(2\sigma\), and 99.7% within \(3\sigma\).</div>
<p>A <b>z-score</b> converts any value to "standard deviations from the mean", so every normal problem can use one standard curve:</p>
<div class="box">\[z = \frac{x - \mu}{\sigma}\]</div>
<div class="box ex"><b>Example</b> Scores have \(\mu = 500\), \(\sigma = 100\). A score of 650 has \(z = 1.5\), and \(P(Z &lt; 1.5) \approx 0.933\): the 93rd percentile.</div>
<h2>The central limit theorem</h2>
<p>Take samples of size \(n\) from almost any population. The sample means are approximately normal, centered at \(\mu\), with standard deviation \(\dfrac{\sigma}{\sqrt n}\) (the <b>standard error</b>). This is why the normal curve appears everywhere, and it is the foundation of inference.</p>
<div data-calc="distributions"></div>`
    },
    {
      id: 'inference', title: 'Confidence intervals and hypothesis tests', practice: ['stats.moe'],
      html: String.raw`
<p><b>Inference</b> uses a sample to draw conclusions about a whole population, and says how sure we can be.</p>
<h2>Confidence intervals</h2>
<p>A sample mean \(\bar x\) is our best guess for the population mean \(\mu\), but it varies from sample to sample. A <b>confidence interval</b> gives a range of plausible values:</p>
<div class="box">\[\bar x \pm t^*\frac{s}{\sqrt n}\]
The second part is the <b>margin of error</b>. The multiplier \(t^*\) comes from the t distribution with \(n - 1\) degrees of freedom. When \(n\) is large (or \(\sigma\) is known) it is close to the normal value \(z^* = 1.96\) for 95% confidence.</div>
<div class="box ex"><b>Example</b> 100 light bulbs last \(\bar x = 1200\) hours on average with \(s = 80\). A 95% interval is \(1200 \pm 1.96\cdot\frac{80}{10} = (1184.3,\; 1215.7)\).</div>
<p>"95% confident" means: if we repeated the sampling many times, about 95% of the intervals built this way would contain the true mean. To halve the margin of error you need four times the sample size.</p>
<h2>Hypothesis tests</h2>
<div class="box"><ol>
<li>State the <b>null hypothesis</b> \(H_0\) (no effect, the status quo) and the <b>alternative</b> \(H_a\).</li>
<li>Compute a <b>test statistic</b>: how many standard errors the sample result is from what \(H_0\) predicts. \(t = \dfrac{\bar x - \mu_0}{s/\sqrt n}\)</li>
<li>Find the <b>p-value</b>: the probability of a result at least this extreme if \(H_0\) were true.</li>
<li>If the p-value is below the significance level \(\alpha\) (often 0.05), reject \(H_0\).</li></ol></div>
<div class="box ex"><b>Example</b> A machine should fill bottles to 500 mL. A sample of 36 has \(\bar x = 497\), \(s = 6\). \(t = \frac{497 - 500}{6/6} = -3\). The two-sided p-value is about 0.005, so there is strong evidence the machine is off.</div>
<div class="box warn"><b>Read p-values carefully</b> A small p-value does not measure the size or importance of an effect, and a large one does not prove \(H_0\). A <b>Type I error</b> rejects a true \(H_0\); a <b>Type II error</b> fails to reject a false one.</div>
<div data-calc="inference"></div>`
    },
    {
      id: 'regression', title: 'Correlation and regression',
      html: String.raw`
<p>A <b>scatter plot</b> shows how two quantitative variables move together. The <b>correlation coefficient</b> \(r\) measures the strength and direction of a <b>linear</b> relationship.</p>
<div class="box"><ul>
<li>\(r\) is always between −1 and 1.</li>
<li>\(r &gt; 0\): as \(x\) increases, \(y\) tends to increase. \(r &lt; 0\): \(y\) tends to decrease.</li>
<li>\(|r|\) near 1 is a tight linear pattern; near 0 means little linear relationship.</li></ul></div>
<h2>The least-squares line</h2>
<p>The <b>regression line</b> \(\hat y = mx + b\) minimizes the sum of squared vertical distances (<b>residuals</b>) between the points and the line.</p>
<div class="box">\[m = r\,\frac{s_y}{s_x} \qquad\qquad b = \bar y - m\bar x\]</div>
<p>The line always passes through \((\bar x, \bar y)\). The slope says how much \(y\) is predicted to change per unit of \(x\). \(R^2\) is the fraction of the variation in \(y\) that the model explains.</p>
<p>Enter your own data below, and try the other models when a line does not fit.</p>
<div data-calc="regression"></div>
<div class="box warn"><b>Cautions</b>
<ul><li><b>Correlation is not causation.</b> Ice cream sales and drownings rise together because summer drives both.</li>
<li><b>Do not extrapolate</b> far beyond the data. The pattern may not continue.</li>
<li><b>Plot first.</b> A single outlier or a curved pattern can make \(r\) misleading.</li></ul></div>
<h2>Residuals</h2>
<p>A residual is \(y - \hat y\), observed minus predicted. Plot residuals against \(x\): a random scatter means the line is a reasonable model, while a curve means you need a different one, such as an exponential or power fit.</p>
<h2>Linearizing</h2>
<p>Exponential data \(y = ae^{bx}\) becomes linear when you plot \(\ln y\) against \(x\). Power-law data \(y = ax^b\) becomes linear when you plot \(\ln y\) against \(\ln x\). The curve-fitting models in the calculator work this way.</p>`
    }
  ]
});
