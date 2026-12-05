// Video lessons linked from each lesson page.
// Calculus I-III: Professor Leonard's full-length lectures. Linear Algebra: 3Blue1Brown's "Essence of linear algebra".
// Every lesson also links to a search of The Organic Chemistry Tutor's channel as a second explanation.
(function () {
  const M = window.MATH, h = M.h;
  const YT = 'https://www.youtube.com/', B3 = 'https://www.3blue1brown.com/lessons/';

  // Professor Leonard: video id -> lecture title (from the Calculus 1, 2 and 3 "Full Length Videos" playlists)
  const PL = {
    '54_XRjHhZzI': 'Calculus 1 Lecture 1.1: An Introduction to Limits',
    'VSqOZNULRjQ': 'Calculus 1 Lecture 1.2: Properties of Limits, Techniques of Limit Computation',
    'OEE5-M4aY4k': 'Calculus 1 Lecture 1.4: Continuity of Functions',
    'PqQ5v94_NGM': 'Calculus 1 Lecture 1.5: Slope of a Curve, Velocity, and Rates of Change',
    '962lLfW-8Jo': 'Calculus 1 Lecture 2.1: Introduction to the Derivative of a Function',
    'EY6FHX6asU0': 'Calculus 1 Lecture 2.2: Techniques of Differentiation',
    'AvCQQ3X4Nuc': 'Calculus 1 Lecture 2.3: The Product and Quotient Rules',
    'RJJSiNz5oto': 'Calculus 1 Lecture 2.5: Derivatives of Trigonometric Functions',
    '8dr1dZjfhmc': 'Calculus 1 Lecture 2.6: The Chain Rule',
    'RUS4mKo9tBk': 'Calculus 1 Lecture 2.7: Implicit Differentiation',
    '43Qt6wc44To': 'Calculus 1 Lecture 2.8: Related Rates',
    'Mx39JbbzEAo': 'Calculus 1 Lecture 3.1: Increasing/Decreasing and Concavity of Functions',
    'nQ6tOORDQ3I': 'Calculus 1 Lecture 3.3: The First Derivative Test',
    '29GbRaQxtzY': 'Calculus 1 Lecture 3.4: The Second Derivative Test',
    'SWZcq_biZLw': 'Calculus 1 Lecture 3.7: Optimization; Max/Min Application Problems',
    'b2ZFpE_yrLg': 'Calculus 1 Lecture 4.1: An Introduction to the Indefinite Integral',
    'aiBD9aI69C8': 'Calculus 1 Lecture 4.2: Integration by Substitution',
    'F0uuW-I6icY': 'Calculus 1 Lecture 4.3: Area Under a Curve, Limit Approach, Riemann Sums',
    'K0ORDCt5Ig0': 'Calculus 1 Lecture 4.4: The Evaluation of Definite Integrals',
    'xjtEfS0vY2o': 'Calculus 1 Lecture 4.5: The Fundamental Theorem of Calculus',
    'c7wur9Lixb0': 'Calculus 1 Lecture 5.1: Finding Area Between Two Curves',
    'GJOJl47l2_4': 'Calculus 1 Lecture 5.2: Volume of Solids by Disks and Washers',
    'BDmlottZVd4': 'Calculus 1 Lecture 5.3: Volume of Solids by Cylindrical Shells',
    '5Yuw1jCBq-0': 'Calculus 1 Lecture 5.4: Finding the Length of a Curve',
    'Zd7wd24jeok': 'Calculus 2 Lecture 6.7: Limits of Indeterminate Forms (L’Hôpital’s rule)',
    'EOwjiFpDY_s': 'Calculus 2 Lecture 7.1: Integration by Parts',
    'pLrUBjiEo-w': 'Calculus 2 Lecture 7.2: Techniques for Trigonometric Integrals',
    'q6JwTGpG8b4': 'Calculus 2 Lecture 7.3: Integrals by Trigonometric Substitution',
    'KJGp0pyPoVo': 'Calculus 2 Lecture 7.4: Integration by Partial Fractions',
    'g-M8FHslgdk': 'Calculus 2 Lecture 7.6: Improper Integrals',
    'DGcWMdW-72M': 'Calculus 2 Lecture 9.2: Series, Geometric Series, Harmonic Series, and Divergence Test',
    '8jPpNK4GIVs': 'Calculus 2 Lecture 9.3: The Integral Test and P-Series',
    'ei8WKMAHky0': 'Calculus 2 Lecture 9.4: The Comparison Test and the Limit Comparison Test',
    'BhYPrQHDrjk': 'Calculus 2 Lecture 9.5: The Alternating Series Test',
    'g4iZJOwMkjU': 'Calculus 2 Lecture 9.6: Absolute Convergence, Ratio Test and Root Test',
    'TGD-TP1c7i4': 'Calculus 2 Lecture 9.7: Power Series and Interval of Convergence',
    '3VHol7eosLA': 'Calculus 2 Lecture 9.8: Taylor Series and Maclaurin Series',
    'RbreIk02B3c': 'Calculus 2 Lecture 9.9: Approximation of Functions by Taylor Polynomials',
    'ZAv3bF2GznI': 'Calculus 3 Lecture 11.2: Vectors in 3-D Coordinate System',
    'TKlGMRghcDs': 'Calculus 3 Lecture 11.3: Using the Dot Product',
    'qqfhgStQ-cA': 'Calculus 3 Lecture 11.4: The Cross Product',
    'IB1-lrPQjCw': 'Calculus 3 Lecture 11.5: Lines and Planes in 3-D',
    'v_o-allq8LQ': 'Calculus 3 Lecture 12.2: Derivatives and Integrals of Vector Functions',
    'nIJQPX5kxp4': 'Calculus 3 Lecture 13.1: Intro to Multivariable Functions (Domain, Sketching, Level Curves)',
    'EkZGBdY0vlg': 'Calculus 3 Lecture 13.3: Partial Derivatives',
    'tXryaM-mTpY': 'Calculus 3 Lecture 13.5: The Chain Rule for Multivariable Functions',
    'yLbqHfuWsr8': 'Calculus 3 Lecture 13.7: Tangent Planes and Normal Lines to Surfaces',
    'tDPp5uWSIiU': 'Calculus 3 Lecture 13.6: Directional Derivatives and Gradients',
    'kPL28zgEFk8': 'Calculus 3 Lecture 13.8: Extrema of Functions of 2 Variables (Max and Min)',
    'nUfYR5FBGZc': 'Calculus 3 Lecture 13.9: Constrained Optimization with Lagrange Multipliers',
    'lv_awaaT6gY': 'Calculus 3 Lecture 14.1: Introduction to Double Integrals',
    'HxRG_phgGUw': 'Calculus 3 Lecture 14.2: How to Solve Double/Iterated Integrals',
    'HA41kYxVYnw': 'Calculus 3 Lecture 14.3: Double Integrals over Polar Regions',
    'uTLM_iEcVdA': 'Calculus 3 Lecture 14.6: How to Solve Triple Integrals',
    'R4vnw-yPnZ8': 'Calculus 3 Lecture 14.7: Triple Integrals in Cylindrical or Spherical Coordinates',
    '71Z1RVYZ8HY': 'Calculus 3 Lecture 15.1: Introduction to Vector Fields',
    'TMWevkxtS9s': 'Calculus 3 Lecture 15.2: Divergence and Curl of Vector Fields',
    't6vtOOAnqyU': 'Calculus 3 Lecture 15.3: How to Compute Line Integrals',
    'HhopxDkW4L8': 'Calculus 3 Lecture 15.4: Line Integrals on Conservative Vector Fields',
    'OnyCk62hEL4': 'Calculus 3 Lecture 15.5: Green’s Theorem',
    'sQ0BJ3H-cZ8': 'Calculus 3 Lecture 15.6–15.9: Surface and Flux Integrals, Divergence and Stokes’ Theorems'
  };
  const leonard = {
    'calculus1/limits': ['54_XRjHhZzI', 'VSqOZNULRjQ', 'OEE5-M4aY4k'],
    'calculus1/derivative-definition': ['PqQ5v94_NGM', '962lLfW-8Jo'],
    'calculus1/derivative-rules': ['EY6FHX6asU0', 'AvCQQ3X4Nuc', 'RJJSiNz5oto'],
    'calculus1/chain-rule': ['8dr1dZjfhmc', 'RUS4mKo9tBk', '43Qt6wc44To'],
    'calculus1/applications': ['Mx39JbbzEAo', 'nQ6tOORDQ3I', '29GbRaQxtzY', 'SWZcq_biZLw', 'Zd7wd24jeok'],
    'calculus1/integrals': ['b2ZFpE_yrLg', 'F0uuW-I6icY'],
    'calculus1/ftc': ['K0ORDCt5Ig0', 'xjtEfS0vY2o', 'aiBD9aI69C8'],
    'calculus2/substitution-parts': ['aiBD9aI69C8', 'EOwjiFpDY_s'],
    'calculus2/trig-partial': ['pLrUBjiEo-w', 'q6JwTGpG8b4', 'KJGp0pyPoVo'],
    'calculus2/applications': ['c7wur9Lixb0', 'GJOJl47l2_4', 'BDmlottZVd4', '5Yuw1jCBq-0'],
    'calculus2/improper': ['g-M8FHslgdk'],
    'calculus2/series': ['DGcWMdW-72M', '8jPpNK4GIVs', 'ei8WKMAHky0', 'BhYPrQHDrjk', 'g4iZJOwMkjU'],
    'calculus2/taylor': ['TGD-TP1c7i4', '3VHol7eosLA', 'RbreIk02B3c'],
    'calculus3/vectors-3d': ['ZAv3bF2GznI', 'TKlGMRghcDs', 'qqfhgStQ-cA', 'IB1-lrPQjCw', 'v_o-allq8LQ'],
    'calculus3/partial-derivatives': ['nIJQPX5kxp4', 'EkZGBdY0vlg', 'tXryaM-mTpY', 'yLbqHfuWsr8'],
    'calculus3/gradient': ['tDPp5uWSIiU'],
    'calculus3/optimization': ['kPL28zgEFk8', 'nUfYR5FBGZc'],
    'calculus3/multiple-integrals': ['lv_awaaT6gY', 'HxRG_phgGUw', 'HA41kYxVYnw', 'uTLM_iEcVdA', 'R4vnw-yPnZ8'],
    'calculus3/vector-calculus': ['71Z1RVYZ8HY', 'TMWevkxtS9s', 't6vtOOAnqyU', 'HhopxDkW4L8', 'OnyCk62hEL4', 'sQ0BJ3H-cZ8']
  };
  const leonardList = {
    calculus1: ['PLF797E961509B4EB5', 'Calculus 1 (Full Length Videos)'],
    calculus2: ['PLDesaqWTN6EQ2J4vgsN1HyBeRADEh4Cw-', 'Calculus 2 (Full Length Videos)'],
    calculus3: ['PLDesaqWTN6ESk16YRmzuJ8f6-rnuy0Ry7', 'Calculus 3 (Full Length Videos)']
  };

  // 3Blue1Brown, "Essence of linear algebra": lesson slug on 3blue1brown.com -> title
  const B = {
    'vectors': 'Vectors, what even are they?',
    'span': 'Linear combinations, span, and basis vectors',
    'linear-transformations': 'Linear transformations and matrices',
    'matrix-multiplication': 'Matrix multiplication as composition',
    '3d-transformations': 'Three-dimensional linear transformations',
    'determinant': 'The determinant',
    'inverse-matrices': 'Inverse matrices, column space and null space',
    'nonsquare-matrices': 'Nonsquare matrices as transformations between dimensions',
    'dot-products': 'Dot products and duality',
    'cramers-rule': 'Cramer’s rule, explained geometrically',
    'change-of-basis': 'Change of basis',
    'eigenvalues': 'Eigenvectors and eigenvalues',
    'quick-eigen': 'A quick trick for computing eigenvalues',
    'abstract-vector-spaces': 'Abstract vector spaces'
  };
  const blue = {
    'row-reduction': ['inverse-matrices', 'cramers-rule'],
    'vectors-combinations': ['vectors', 'span'],
    'matrix-algebra': ['linear-transformations', 'matrix-multiplication', '3d-transformations', 'nonsquare-matrices'],
    'determinants': ['determinant', 'cramers-rule'],
    'vector-spaces': ['inverse-matrices', 'dot-products', 'change-of-basis', 'abstract-vector-spaces'],
    'eigenvalues': ['eigenvalues', 'quick-eigen', 'change-of-basis']
  };

  // The Organic Chemistry Tutor: search terms where the lesson title alone is not a good query
  const octQuery = {
    'arithmetic/place-value': 'place value and rounding',
    'arithmetic/multiply-divide': 'multiplication and long division',
    'arithmetic/factors-primes': 'prime factorization GCF LCM',
    'prealgebra/integers': 'adding and subtracting negative numbers integers',
    'prealgebra/variables-expressions': 'evaluating algebraic expressions combining like terms',
    'prealgebra/simple-equations': 'one step and two step equations',
    'algebra1/exponents-polynomials': 'exponent rules multiplying polynomials FOIL',
    'algebra1/factoring': 'factoring trinomials',
    'algebra1/quadratics': 'quadratic formula completing the square',
    'geometry/angles-lines': 'angles parallel lines transversal',
    'geometry/triangles': 'Pythagorean theorem similar triangles',
    'geometry/coordinate-geometry': 'distance formula midpoint formula',
    'algebra2/functions': 'transformations of functions composite inverse functions',
    'algebra2/polynomials': 'polynomial functions rational zero theorem synthetic division',
    'algebra2/rational-functions': 'graphing rational functions asymptotes',
    'algebra2/exponentials-logs': 'logarithms exponential equations',
    'algebra2/sequences-series': 'arithmetic and geometric sequences series',
    'trigonometry/graphs': 'graphing sine and cosine amplitude period phase shift',
    'trigonometry/identities': 'trig identities solving trigonometric equations',
    'trigonometry/laws': 'law of sines law of cosines',
    'precalculus/polar-parametric': 'polar coordinates parametric equations',
    'precalculus/matrices': 'matrix multiplication determinant inverse matrix',
    'precalculus/limits-preview': 'introduction to limits',
    'calculus1/derivative-definition': 'definition of the derivative limit process',
    'calculus1/derivative-rules': 'power rule product rule quotient rule derivatives',
    'calculus1/chain-rule': 'chain rule implicit differentiation related rates',
    'calculus1/applications': 'optimization first derivative test L’Hopital’s rule',
    'calculus1/integrals': 'antiderivatives Riemann sums definite integral',
    'calculus1/ftc': 'fundamental theorem of calculus',
    'calculus2/substitution-parts': 'u-substitution integration by parts',
    'calculus2/trig-partial': 'trigonometric substitution partial fraction decomposition integration',
    'calculus2/applications': 'area between curves disk washer shell method arc length',
    'calculus2/series': 'series convergence tests ratio test integral test',
    'calculus2/taylor': 'power series Taylor series Maclaurin series',
    'calculus3/vectors-3d': 'cross product equation of a plane 3D vectors',
    'calculus3/partial-derivatives': 'partial derivatives multivariable calculus',
    'calculus3/gradient': 'gradient vector directional derivative',
    'calculus3/optimization': 'Lagrange multipliers local extrema saddle points',
    'calculus3/multiple-integrals': 'double integrals triple integrals',
    'calculus3/vector-calculus': 'line integrals Green’s theorem divergence curl',
    'linear-algebra/row-reduction': 'Gaussian elimination row echelon form',
    'linear-algebra/vectors-combinations': 'linear combination of vectors linear independence',
    'linear-algebra/matrix-algebra': 'matrix multiplication inverse matrix',
    'linear-algebra/determinants': 'determinant of 3x3 matrix',
    'linear-algebra/vector-spaces': 'basis rank null space of a matrix',
    'statistics/descriptive': 'mean median mode standard deviation',
    'statistics/probability': 'probability rules conditional probability Bayes theorem',
    'statistics/counting': 'permutations and combinations',
    'statistics/distributions': 'binomial distribution normal distribution z-scores',
    'statistics/inference': 'confidence intervals hypothesis testing',
    'statistics/regression': 'linear regression correlation coefficient',
    'differential-equations/introduction': 'slope fields differential equations introduction',
    'differential-equations/separable': 'separable differential equations exponential growth and decay',
    'differential-equations/first-order-linear': 'first order linear differential equations integrating factor',
    'differential-equations/second-order': 'second order linear differential equations constant coefficients',
    'differential-equations/nonhomogeneous': 'undetermined coefficients variation of parameters',
    'differential-equations/laplace': 'Laplace transform differential equations',
    'differential-equations/systems': 'systems of differential equations eigenvalues',
    'differential-equations/numerical': 'Euler’s method differential equations'
  };

  const ext = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
  const list = items => h('ul', null, items.map(a => h('li', null, a)));

  // Returns the "Video lessons" block for a lesson.
  M.videos = function (c, l) {
    const key = c.id + '/' + l.id, kids = [];
    if (leonard[key]) {
      const pl = leonardList[c.id];
      kids.push(h('p', null, h('b', null, 'Professor Leonard'), ' covers this lesson in full classroom lectures:'),
        list(leonard[key].map(id => ext(YT + 'watch?v=' + id, PL[id]))),
        h('p', { class: 'hint' }, 'Whole course: ', ext(YT + 'playlist?list=' + pl[0], 'Professor Leonard, ' + pl[1])));
    }
    if (c.id === 'linear-algebra' && blue[l.id]) {
      kids.push(h('p', null, h('b', null, '3Blue1Brown'), ' shows the geometry behind this lesson in the series ', h('i', null, 'Essence of linear algebra'), ':'),
        list(blue[l.id].map(s => ext(B3 + s, B[s]))),
        h('p', { class: 'hint' }, 'Whole series: ', ext(YT + 'playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', '3Blue1Brown, Essence of linear algebra')));
    }
    const q = octQuery[key] || l.title;
    kids.push(h('p', null, h('b', null, kids.length ? 'Another explanation' : 'The Organic Chemistry Tutor'),
      kids.length ? ' with more worked examples: ' : ' has worked examples on this topic: ',
      ext(YT + '@TheOrganicChemistryTutor/search?query=' + encodeURIComponent(q), (kids.length ? 'The Organic Chemistry Tutor: ' : 'videos on ') + q)));
    return h('div', { class: 'videos' }, h('h2', null, 'Video lessons'), h('div', { class: 'box' }, kids));
  };
})();
