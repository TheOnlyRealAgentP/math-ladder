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

  // 3Blue1Brown, "Essence of linear algebra": key -> [YouTube id, title]
  const B = {
    'vectors': ['fNk_zzaMoSs', 'Vectors | Chapter 1, Essence of linear algebra'],
    'span': ['k7RM-ot2NWY', 'Linear combinations, span, and basis vectors | Chapter 2'],
    'linear-transformations': ['kYB8IZa5AuE', 'Linear transformations and matrices | Chapter 3'],
    'matrix-multiplication': ['XkY2DOUCWMU', 'Matrix multiplication as composition | Chapter 4'],
    '3d-transformations': ['rHLEWRxRGiM', 'Three-dimensional linear transformations | Chapter 5'],
    'determinant': ['Ip3X9LOh2dk', 'The determinant | Chapter 6'],
    'inverse-matrices': ['uQhTuRlWMxw', 'Inverse matrices, column space and null space | Chapter 7'],
    'nonsquare-matrices': ['v8VSDg_WQlA', 'Nonsquare matrices as transformations between dimensions | Chapter 8'],
    'dot-products': ['LyGKycYT2v0', 'Dot products and duality | Chapter 9'],
    'cramers-rule': ['jBsC34PxzoM', 'Cramer’s rule, explained geometrically | Chapter 12'],
    'change-of-basis': ['P2LTAUO1TdA', 'Change of basis | Chapter 13'],
    'eigenvalues': ['PFDu9oVAE-g', 'Eigenvectors and eigenvalues | Chapter 14'],
    'quick-eigen': ['e50Bj7jn9IQ', 'A quick trick for computing eigenvalues | Chapter 15'],
    'abstract-vector-spaces': ['TgKwz5Ikpc8', 'Abstract vector spaces | Chapter 16']
  };
  const blue = {
    'row-reduction': ['inverse-matrices', 'cramers-rule'],
    'vectors-combinations': ['vectors', 'span'],
    'matrix-algebra': ['linear-transformations', 'matrix-multiplication', '3d-transformations', 'nonsquare-matrices'],
    'determinants': ['determinant', 'cramers-rule'],
    'vector-spaces': ['inverse-matrices', 'dot-products', 'change-of-basis', 'abstract-vector-spaces'],
    'eigenvalues': ['eigenvalues', 'quick-eigen', 'change-of-basis']
  };

  // The Organic Chemistry Tutor: specific videos per lesson, [YouTube id, title].
  // Lessons with no entry get only the channel-search link (he has no video on that topic).
  const oct = {
    'arithmetic/place-value': [['LGRoPAPMZhA', 'Rounding Numbers and Rounding Decimals - The Easy Way!']],
    'arithmetic/add-subtract': [['BZ4FjSXjzgg', 'Math - Addition | Basic Introduction'], ['r3qKojj4g4g', 'Subtraction - Math | Basic Introduction']],
    'differential-equations/laplace': [['QKkdYW77xNI', 'Partial Fraction Decomposition (the algebra step used when inverting a transform)']],
    'arithmetic/multiply-divide': [['e7WGZHTZm0I', 'Mathematics - Basic Multiplication & Long Division'], ['GiiuZ8sfw00', 'Long Division Made Easy - Examples With Large Numbers']],
    'arithmetic/order-of-operations': [['saTBf8AO4Ok', 'Order of Operations - Made Easy!']],
    'arithmetic/fractions': [['GvLIEiqxS6s', 'Fractions Basic Introduction - Adding, Subtracting, Multiplying & Dividing Fractions']],
    'arithmetic/decimals-percents': [['Vb5c7ay0ziU', 'Fractions, Mixed Numbers, Decimals, & Percents - Review'], ['WYWPuG-8U5Q', 'Percentages Made Easy!']],
    'arithmetic/factors-primes': [['gMDfjRivZys', 'How To Find the Greatest Common Factor Using Prime Factorization'], ['BSLem5-aDpI', 'How To Find The LCM of 3 Numbers - Plenty of Examples!']],
    'prealgebra/integers': [['jVvvUiExjes', 'Adding and Subtracting Integers Using a Simple Method'], ['qVgvuLyc7YI', 'How To Subtract Negative Numbers']],
    'prealgebra/exponents-roots': [['ZtTO8uUGy2Y', 'Introduction to Exponents'], ['IWzPle0KDPo', 'Square Roots and Cube Roots']],
    'prealgebra/ratios-proportions': [['s0RBRkehzwo', 'Unit Rates, Ratios & Proportions - Word Problems'], ['JOZSFwuyqok', 'Ratio and Proportion Word Problems - Math']],
    'prealgebra/variables-expressions': [['-VCUcRtQjx8', 'How To Evaluate Algebraic Expressions'], ['BSCSNAF_aQg', 'Combining Like Terms Using The Distributive Property - Algebra']],
    'prealgebra/simple-equations': [['kWOTmyoaWJg', 'Algebra Basics - Solving Basic Equations - Quick Review!'], ['Z-ZkmpQBIFo', 'Algebra - How To Solve Equations Quickly!']],
    'prealgebra/scientific-notation': [['_BtzXojuM1o', 'Scientific Notation - Basic Introduction']],
    'algebra1/linear-equations': [['GYNK6NDNEFk', 'How To Solve Linear Equations With Fractions'], ['RpcS-OdSut8', 'GED Math - Solving Linear Equations with Variables on Both Sides']],
    'algebra1/inequalities': [['tm49BYGw_Sg', 'Solving Inequalities: Interval Notation, Number Line, Absolute Value, Fractions & Variables'], ['ZJvOGkykJ44', 'Absolute Value Inequalities - How To Solve It']],
    'algebra1/graphing-lines': [['y8rNfztyoyU', 'How To Graph Linear Equations In Slope Intercept Form and Standard Form'], ['qXX47hS2KLw', 'Slope Intercept Form Y=mx+b | Algebra']],
    'algebra1/systems': [['oKqtgz2eo-Y', 'Solving Systems of Equations By Elimination & Substitution With 2 Variables'], ['Pd4hwS8qHms', 'Solving Systems of Equations By Graphing']],
    'algebra1/exponents-polynomials': [['kAOuvdxv7Wg', 'Exponent Rules - Formulas and Equations'], ['nyk3UGwCAms', 'Foil Method Algebra, Binomials, Trinomials, Polynomials']],
    'algebra1/factoring': [['9MUDAr1PnlE', 'Factoring Trinomials & Polynomials, Basic Introduction - Algebra'], ['-4jANGlJRSY', 'Factoring Trinomials The Easy Fast Way']],
    'algebra1/quadratics': [['WOb25i8FBBw', 'How To Solve Quadratic Equations By Completing The Square'], ['ApzMwQ2yfUE', 'How To Prove The Quadratic Formula By Completing The Square']],
    'geometry/angles-lines': [['e4o7X6LyX-I', 'Parallel and Perpendicular Lines, Transversals, Alternate Interior Angles'], ['oE98p-0Vw0U', 'Corresponding Angles and Same Side Interior Angles - Geometry']],
    'geometry/triangles': [['d8EA5TxGzcY', 'Pythagorean Theorem'], ['YiFwvAFk-xs', 'Similar Triangles']],
    'geometry/area-perimeter': [['gtMKsFXjLHw', 'Area and Perimeter'], ['_e7j6rE7_Pg', 'Area and Perimeter of Irregular Shapes - Tons of Examples!']],
    'geometry/circles': [['D4nGkWOPb6M', 'Circles - Area, Circumference, Radius & Diameter Explained!'], ['Fzaof9cX-PM', 'Circles In Geometry, Basic Introduction - Circumference, Area, Arc Length, Inscribed Angles']],
    'geometry/volume': [['aEpkAtf2L54', 'Volume of a Cylinder and Surface Area of a Cylinder'], ['EbiwNnyDUoM', 'Volume and Surface Area of a Sphere'], ['JN3LhO0YXw8', 'Volume and Surface Area of a Cone & Lateral Area Formula']],
    'geometry/coordinate-geometry': [['YDvUy5VYm9E', 'Distance Formula'], ['pzDfd8NXRXk', 'Midpoint Formula']],
    'algebra2/functions': [['Tmdrjs9xufc', 'Transformations of Functions | Precalculus'], ['GEgFmxxOJno', 'Composite Functions and Inverse Functions | Precalculus']],
    'algebra2/complex-numbers': [['vRJqPo_zcnQ', 'Imaginary Numbers - Basic Introduction'], ['OQz1ydBcQSA', 'Complex Numbers - Basic Operations']],
    'algebra2/polynomials': [['Iaq7z7reznM', 'Finding All Zeros of a Polynomial Function Using The Rational Zero Theorem'], ['FxHWoUOq2iQ', 'Synthetic Division of Polynomials']],
    'algebra2/rational-functions': [['XE-Z2-F3oWw', 'Graphing Rational Functions With Vertical, Horizontal & Slant Asymptotes, Holes'], ['kvhpu1TkSjI', 'Horizontal Asymptotes and Slant Asymptotes of Rational Functions']],
    'algebra2/exponentials-logs': [['9tutJ5xrRwg', 'Solving Exponential Equations'], ['fnhFneOz6n8', 'Solving Logarithmic Equations']],
    'algebra2/sequences-series': [['XZJdyPkCxuE', 'Arithmetic Sequences and Arithmetic Series - Basic Introduction'], ['zRKZ0-kOUZM', 'Geometric Series and Geometric Sequences - Basic Introduction']],
    'trigonometry/angles-radians': [['JmLN3QxshlE', 'Radians and Degrees'], ['RkMhGwp8pv4', 'Coterminal Angles In Radians & Degrees - Basic Introduction']],
    'trigonometry/right-triangles': [['PUB0TaZ7bhA', 'Trigonometry For Beginners!'], ['i3bjEOA5_zc', 'Trigonometry - How To Solve Right Triangles']],
    'trigonometry/unit-circle': [['57VrEiEPD1I', 'The Unit Circle, Basic Introduction, Trigonometry'], ['gdJq1QunN-o', 'How To Remember The Unit Circle Fast!']],
    'trigonometry/graphs': [['Vw-RwPBWS8g', 'Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period'], ['bm8oYKKlCXI', 'How To Graph Trigonometric Functions | Trigonometry']],
    'trigonometry/identities': [['m1OitPmkydY', 'Trig Identities'], ['VMAMARmmDac', 'Solving Trigonometric Equations Using Identities, Multiple Angles, By Factoring']],
    'trigonometry/laws': [['8qezAG2r0sk', 'Law of Sines - Basic Introduction'], ['9CGY0s-uCUE', 'Law of Cosines, Finding Angles & Sides, SSS & SAS Triangles']],
    'precalculus/conics': [['Q8BbZxkZSSA', 'Conic Sections - Circles, Semicircles, Ellipses, Hyperbolas, and Parabolas'], ['PLrgwD9TleU', 'Conic Sections - How To Graph & Write In Standard Form']],
    'precalculus/vectors': [['iXdMpXMuEGI', 'Vectors - Precalculus'], ['VzX8KJKFhlM', 'Dot Product of Two Vectors']],
    'precalculus/polar-parametric': [['aSdaT62ndYE', 'Polar Coordinates Basic Introduction, Conversion to Rectangular, How to Plot Points'], ['97pe-QlSGqA', 'Parametric Equations Introduction, Eliminating The Parameter t, Graphing Plane Curves']],
    'precalculus/matrices': [['2spTnAiQg4M', 'How To Multiply Matrices - Quick & Easy!'], ['3ROzG6n4yMc', 'Determinant of 3x3 Matrices, 2x2 Matrix'], ['aiBgjz5xbyg', 'Inverse of a 2x2 Matrix']],
    'precalculus/limits-preview': [['zLozwNf5r-8', 'Introduction to Limits'], ['7Q2HwTHcxA0', 'How To Evaluate Limits From a Graph']],
    'calculus1/limits': [['YNstP0ESndU', 'Calculus 1 - Introduction to Limits'], ['9brk313DjV8', 'Limits and Continuity']],
    'calculus1/derivative-definition': [['-aTLjoDT1GQ', 'Definition of the Derivative'], ['2IYyHMQUcyo', 'How to Find the Derivative of a Function Using Limits']],
    'calculus1/derivative-rules': [['9Yz-RCdS2Tg', 'The Power Rule For Derivatives'], ['17X5g9QArTc', 'Product Rule For Derivatives'], ['8jVDEcQ0wXk', 'Quotient Rule For Derivatives']],
    'calculus1/chain-rule': [['HaHsqDjWMLU', 'Chain Rule For Finding Derivatives'], ['xbviQHhU1rA', 'Implicit Differentiation'], ['I9mVUo-bhM8', 'Introduction to Related Rates']],
    'calculus1/applications': [['G5wlKltW7pM', 'First Derivative Test'], ['lx8RcYcYVuU', 'Optimization Problems - Calculus'], ['Gh48aOvWcxw', 'L’Hopital’s rule']],
    'calculus1/integrals': [['YTKQswb60Pw', 'Riemann Sums - Left Endpoints and Right Endpoints'], ['Gc3QvUB0PkI', 'Definite Integral']],
    'calculus1/ftc': [['aeB5BWY0RlE', 'Fundamental Theorem of Calculus Part 1'], ['ns8N1UuXl4w', 'Fundamental Theorem of Calculus Part 2']],
    'calculus2/substitution-parts': [['sdYdnpYn-1o', 'How To Integrate Using U-Substitution'], ['sWSLLO3DS1I', 'Integration By Parts']],
    'calculus2/trig-partial': [['3pXALn2ovIE', 'Trigonometric Integrals'], ['ocgjfF2AboA', 'Trigonometric Substitution'], ['6rXByMcuAyI', 'Integration By Partial Fractions']],
    'calculus2/applications': [['kgg5Rspf1Js', 'Area Between Two Curves'], ['SAHSVg7Jw_A', 'Disk & Washer Method - Calculus'], ['D5sT1br9soI', 'Shell Method - Volume of Revolution']],
    'calculus2/improper': [['ND9cEdfCFr0', 'Improper Integrals - Convergence and Divergence - Calculus 2']],
    'calculus2/series': [['zg9N2gAf6a4', 'Convergence and Divergence - Introduction to Series'], ['0YeON4p0ogw', 'Calculus 2 - Geometric Series, P-Series, Ratio Test, Root Test, Alternating Series, Integral Test']],
    'calculus2/taylor': [['LDBnS4c7YbA', 'Taylor Series and Maclaurin Series - Calculus 2'], ['EGni2-m5yxM', 'Power Series - Finding The Radius & Interval of Convergence']],
    'calculus3/vectors-3d': [['pWbOisq1MJU', 'Cross Product of Two Vectors Explained!'], ['rL9UXzZYYo4', 'How To Find The Equation of a Plane Given Three Points']],
    'calculus3/partial-derivatives': [['JAf_aSIJryg', 'Partial Derivatives - Multivariable Calculus'], ['XipB_uEexF0', 'Chain Rule With Partial Derivatives - Multivariable Calculus']],
    'calculus3/gradient': [['CnVes9TdnPo', 'How To Find The Directional Derivative and The Gradient Vector']],
    'calculus3/optimization': [['UID893EosM8', 'Local Extrema, Critical Points, & Saddle Points of Multivariable Functions'], ['5-CUqogfPLY', 'Lagrange Multipliers']],
    'calculus3/multiple-integrals': [['BJ_0FURo9RE', 'Double Integrals'], ['7iy83x8bv6o', 'Triple Integrals - Calculus 3']],
    'linear-algebra/row-reduction': [['eDb6iugi6Uk', 'Gaussian Elimination & Row Echelon Form'], ['eYSASx8_nyg', 'Gauss Jordan Elimination & Reduced Row Echelon Form']],
    'linear-algebra/matrix-algebra': [['2spTnAiQg4M', 'How To Multiply Matrices - Quick & Easy!'], ['aiBgjz5xbyg', 'Inverse of a 2x2 Matrix']],
    'linear-algebra/determinants': [['eYjSu_xXUUQ', 'How To Find The Determinant of a 3x3 Matrix'], ['Ot87qLTODdQ', 'Cramer’s Rule - 3x3 Linear System']],
    'statistics/descriptive': [['A1mQ9kD-i9I', 'Mean, Median, Mode, and Range - How To Find It!'], ['IaTFpp-uzp0', 'How To Calculate The Standard Deviation']],
    'statistics/probability': [['94AmzeR9n2w', 'Multiplication & Addition Rule - Probability - Mutually Exclusive & Independent Events'], ['OByl4RJxnKA', 'Bayes’ Theorem of Probability With Tree Diagrams & Venn Diagrams']],
    'statistics/counting': [['XJnIdRXUi7A', 'Permutations and Combinations Tutorial'], ['3lmEqp8VhAU', 'The Fundamental Counting Principle']],
    'statistics/distributions': [['3PWKQiLK41M', 'Finding The Probability of a Binomial Distribution Plus Mean & Standard Deviation'], ['CjF_yQ2N638', 'Standard Normal Distribution Tables, Z Scores, Probability & Empirical Rule']],
    'statistics/inference': [['DT-fPG0Hff8', 'How To Find The Z Score, Confidence Interval, and Margin of Error for a Population Mean'], ['wiYJWyfdGg4', 'Hypothesis Testing - Null and Alternative Hypotheses'], ['8Aw45HN5lnA', 'P-Value Method For Hypothesis Testing']],
    'statistics/regression': [['P8hT5nDai6A', 'Linear Regression Using Least Squares Method - Line of Best Fit Equation'], ['11c9cs6WpJU', 'Correlation Coefficient']],
    'differential-equations/introduction': [['Wr9VOum9Co0', 'Slope Fields | Calculus']],
    'differential-equations/separable': [['C7nuJcJriWM', 'Separable First Order Differential Equations - Basic Introduction'], ['M9rcYTuFG4w', 'Exponential Growth and Decay Calculus, Relative Growth Rate, Differential Equations'], ['ejEXSjdMpck', 'Newton’s Law of Cooling Calculus, Example Problems']],
    'differential-equations/first-order-linear': [['gd1FYn86P0c', 'First Order Linear Differential Equations']],
    'differential-equations/second-order': [['uI2xt8nTOlQ', 'Second Order Linear Differential Equations']],
    'differential-equations/nonhomogeneous': [['P3fc6v191mA', 'Method of Undetermined Coefficients - Nonhomogeneous 2nd Order Differential Equations'], ['Ik3YW1JGr_A', 'Variation of Parameters - Nonhomogeneous Second Order Differential Equations']],
    'differential-equations/numerical': [['ukNbG7muKho', 'Euler’s Method Differential Equations, Examples, Numerical Methods']]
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
  // One preview card: thumbnail, who made it, and the title. A click plays the video in the page
  // (see M.videos); the href is kept so "open in new tab" still goes to YouTube.
  const card = (id, title, who) => h('a', { class: 'vcard', href: YT + 'watch?v=' + id, target: '_blank', rel: 'noopener', title: title, 'data-id': id, 'data-who': who },
    h('span', { class: 'vthumb' }, h('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: '', loading: 'lazy', width: '320', height: '180' }), h('span', { class: 'vplay', 'aria-hidden': 'true' }, '▶')),
    h('span', { class: 'vwho' }, who), h('span', { class: 'vtitle' }, title));

  // Returns the "Video lessons" block shown at the top of a lesson.
  M.videos = function (c, l) {
    const key = c.id + '/' + l.id, cards = [], more = [];
    if (leonard[key]) {
      leonard[key].forEach(id => cards.push(card(id, PL[id], 'Professor Leonard')));
      const pl = leonardList[c.id];
      more.push(ext(YT + 'playlist?list=' + pl[0], 'Professor Leonard: ' + pl[1]));
    }
    if (c.id === 'linear-algebra' && blue[l.id]) {
      blue[l.id].forEach(s => cards.push(card(B[s][0], B[s][1], '3Blue1Brown')));
      more.push(ext(YT + 'playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', '3Blue1Brown: Essence of linear algebra'));
    }
    // phase-plane behavior is decided by eigenvalues, so the systems lesson borrows that chapter
    if (key === 'differential-equations/systems') cards.push(card(B.eigenvalues[0], B.eigenvalues[1], '3Blue1Brown'));
    (oct[key] || []).forEach(v => cards.push(card(v[0], v[1], 'The Organic Chemistry Tutor')));
    const q = octQuery[key] || l.title;
    more.push(ext(YT + '@TheOrganicChemistryTutor/search?query=' + encodeURIComponent(q), 'The Organic Chemistry Tutor: search “' + q + '”'));
    // In-page player: built when a card is clicked, removed when closed or when the page changes.
    const player = h('div', { class: 'vplayer' }); player.hidden = true;
    const stop = () => { player.hidden = true; player.innerHTML = ''; cards.forEach(c => c.classList.remove('playing')); };
    const play = c => {
      const id = c.dataset.id, title = c.getAttribute('title');
      cards.forEach(x => x.classList.toggle('playing', x === c));
      player.innerHTML = '';
      player.append(
        h('div', { class: 'vframe' }, h('iframe', {
          src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1', title: title,
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin', loading: 'lazy' })),
        h('div', { class: 'vbar' },
          h('span', { class: 'vnow' }, h('b', null, c.dataset.who), ' · ' + title),
          ext(YT + 'watch?v=' + id, 'YouTube ↗'),
          M.btn('Close', stop, 'ghost sm')));
      player.hidden = false;
      player.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    cards.forEach(c => c.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; // let "open in new tab" through
      e.preventDefault(); play(c);
    }));
    const kids = [h('div', { class: 'vhead' }, h('b', null, 'Video lessons'), h('span', { class: 'hint' }, cards.length > 2 ? 'Tap a video to play it here. Swipe sideways for more.' : 'Tap a video to play it here.')), player];
    if (cards.length) kids.push(h('div', { class: 'vrow' }, cards));
    kids.push(h('p', { class: 'vmore' }, 'More: ', more.map((a, i) => [i ? ' · ' : '', a])));
    return h('div', { class: 'videos' }, kids);
  };
})();
