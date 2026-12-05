MATH.course({
  id: 'linear-algebra', title: 'Linear Algebra', level: 'Advanced', prefix: 'linalg',
  blurb: 'Systems and row reduction, matrix algebra, determinants, vector spaces, and eigenvalues.',
  lessons: [
    {
      id: 'row-reduction', title: 'Linear systems and row reduction', practice: ['linalg.solve'],
      html: String.raw`
<p>Linear algebra starts with systems of linear equations. Strip away the variable names and you get an <b>augmented matrix</b>:</p>
\[\begin{aligned}x + 2y &amp;= 5\\3x + 4y &amp;= 11\end{aligned}\qquad\longrightarrow\qquad\left[\begin{array}{rr|r}1 &amp; 2 &amp; 5\\3 &amp; 4 &amp; 11\end{array}\right]\]
<div class="box"><b>Elementary row operations</b> (none of them change the solutions)
<ol><li>Swap two rows.</li><li>Multiply a row by a nonzero number.</li><li>Add a multiple of one row to another.</li></ol></div>
<p><b>Gaussian elimination</b> uses these to create zeros below each leading entry (<b>pivot</b>), reaching <b>row echelon form</b>. Continuing until each pivot is 1 with zeros above and below gives <b>reduced row echelon form</b> (RREF), where the solution can be read off.</p>
<div class="box ex"><b>Example</b>
\[\left[\begin{array}{rr|r}1 &amp; 2 &amp; 5\\3 &amp; 4 &amp; 11\end{array}\right]\xrightarrow{R_2 - 3R_1}\left[\begin{array}{rr|r}1 &amp; 2 &amp; 5\\0 &amp; -2 &amp; -4\end{array}\right]\xrightarrow{R_2 \div -2}\left[\begin{array}{rr|r}1 &amp; 2 &amp; 5\\0 &amp; 1 &amp; 2\end{array}\right]\xrightarrow{R_1 - 2R_2}\left[\begin{array}{rr|r}1 &amp; 0 &amp; 1\\0 &amp; 1 &amp; 2\end{array}\right]\]
So \(x = 1\), \(y = 2\).</div>
<div class="box"><b>Three possible outcomes</b>
<ul><li>A pivot in every variable column: <b>exactly one solution</b>.</li>
<li>A row \([0\; 0\; \cdots\; 0 \mid c]\) with \(c \ne 0\): <b>no solution</b> (inconsistent).</li>
<li>Consistent with a column lacking a pivot: a <b>free variable</b>, so <b>infinitely many solutions</b>.</li></ul></div>
<p>The solver shows every row operation it uses.</p>
<div data-calc="system"></div>`
    },
    {
      id: 'vectors-combinations', title: 'Vectors, span and independence', practice: ['linalg.lincomb', 'linalg.indep'],
      html: String.raw`
<p>A vector in \(\mathbb{R}^n\) is a list of \(n\) numbers. The two basic operations are adding vectors and scaling them. Combining both gives a <b>linear combination</b>:</p>
\[c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k\]
<div data-widget="vectors2d"></div>
<div class="box"><b>Span</b> The span of a set of vectors is everything you can reach with linear combinations of them. One nonzero vector spans a line. Two vectors that are not parallel span a plane.</div>
<div class="box"><b>Linear independence</b> Vectors are <b>independent</b> if none of them is a linear combination of the others. Equivalently, the only solution of
\[c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}\]
is all \(c_i = 0\). Otherwise they are <b>dependent</b>: at least one is redundant.</div>
<div class="box ex"><b>Example</b> \(\langle 1, 2\rangle\) and \(\langle 2, 4\rangle\) are dependent (the second is twice the first), and together they span only a line. \(\langle 1, 2\rangle\) and \(\langle 0, 1\rangle\) are independent and span all of \(\mathbb{R}^2\).</div>
<p><b>How to test:</b> put the vectors as columns of a matrix and row reduce. They are independent exactly when every column has a pivot. For \(n\) vectors in \(\mathbb{R}^n\), that is the same as a nonzero determinant.</p>
<h2>The matrix equation</h2>
<p>The product \(A\mathbf{x}\) is the linear combination of the <b>columns</b> of \(A\) with weights from \(\mathbf{x}\):</p>
\[\begin{bmatrix}1 &amp; 2\\3 &amp; 4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = x\begin{bmatrix}1\\3\end{bmatrix} + y\begin{bmatrix}2\\4\end{bmatrix}\]
<p>So solving \(A\mathbf{x} = \mathbf{b}\) asks: is \(\mathbf{b}\) in the span of the columns of \(A\), and with what weights?</p>`
    },
    {
      id: 'matrix-algebra', title: 'Matrix algebra and linear transformations', practice: ['linalg.matvec', 'precalc.matmul', 'linalg.inverse'],
      html: String.raw`
<p>A matrix is more than a table of numbers. An \(m \times n\) matrix \(A\) defines a function \(T(\mathbf{x}) = A\mathbf{x}\) that sends vectors in \(\mathbb{R}^n\) to vectors in \(\mathbb{R}^m\). Such a function is a <b>linear transformation</b>: it respects addition and scaling,</p>
\[T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}) \qquad T(c\mathbf{u}) = cT(\mathbf{u})\]
<p>The columns of \(A\) are where the standard basis vectors land. Move the sliders and watch the whole grid follow:</p>
<div data-widget="lintransform"></div>
<div class="tablewrap"><table class="t"><tr><th>Transformation of the plane</th><th>Matrix</th></tr>
<tr><td>Rotate by \(\theta\)</td><td>\(\begin{bmatrix}\cos\theta &amp; -\sin\theta\\\sin\theta &amp; \cos\theta\end{bmatrix}\)</td></tr>
<tr><td>Scale by \(a\) and \(b\)</td><td>\(\begin{bmatrix}a &amp; 0\\0 &amp; b\end{bmatrix}\)</td></tr>
<tr><td>Reflect over the x-axis</td><td>\(\begin{bmatrix}1 &amp; 0\\0 &amp; -1\end{bmatrix}\)</td></tr>
<tr><td>Horizontal shear</td><td>\(\begin{bmatrix}1 &amp; k\\0 &amp; 1\end{bmatrix}\)</td></tr></table></div>
<h2>Matrix multiplication is composition</h2>
<p>\(AB\) is the transformation "do \(B\), then \(A\)". That is why the rule is rows-times-columns, and why \(AB \ne BA\) in general: rotating then shearing differs from shearing then rotating.</p>
<div class="box"><b>Rules</b> \((AB)C = A(BC)\), \(A(B + C) = AB + AC\), \((AB)^T = B^TA^T\), \((AB)^{-1} = B^{-1}A^{-1}\)</div>
<h2>Inverses</h2>
<p>\(A^{-1}\) undoes \(A\): \(AA^{-1} = A^{-1}A = I\). To compute it, row reduce \([A \mid I]\) to \([I \mid A^{-1}]\). If \(A\) is invertible, \(A\mathbf{x} = \mathbf{b}\) has the unique solution \(\mathbf{x} = A^{-1}\mathbf{b}\).</p>
<div data-calc="matrix"></div>`
    },
    {
      id: 'determinants', title: 'Determinants', practice: ['linalg.det2', 'linalg.det3'],
      html: String.raw`
<p>The <b>determinant</b> of a square matrix is a single number that tells you how the transformation scales area (or volume). A negative sign means orientation is flipped. A determinant of zero means space gets squashed flat, so the matrix cannot be inverted.</p>
<div class="box"><b>2 × 2</b> \(\quad\det\begin{bmatrix}a &amp; b\\c &amp; d\end{bmatrix} = ad - bc\)</div>
<div class="box"><b>3 × 3</b> (cofactor expansion along the first row)
\[\begin{vmatrix}a &amp; b &amp; c\\d &amp; e &amp; f\\g &amp; h &amp; i\end{vmatrix} = a\begin{vmatrix}e &amp; f\\h &amp; i\end{vmatrix} - b\begin{vmatrix}d &amp; f\\g &amp; i\end{vmatrix} + c\begin{vmatrix}d &amp; e\\g &amp; h\end{vmatrix}\]</div>
<div class="box ex"><b>Example</b>
\[\begin{vmatrix}2 &amp; 0 &amp; 1\\1 &amp; 3 &amp; 2\\0 &amp; 1 &amp; 4\end{vmatrix} = 2(12 - 2) - 0(4 - 0) + 1(1 - 0) = 21\]</div>
<p>You can expand along any row or column, with signs in a checkerboard pattern. Pick the one with the most zeros.</p>
<div class="box"><b>Properties</b>
<ul><li>Swapping two rows changes the sign.</li>
<li>Multiplying a row by \(k\) multiplies the determinant by \(k\).</li>
<li>Adding a multiple of one row to another changes nothing.</li>
<li>For a triangular matrix, the determinant is the product of the diagonal.</li>
<li>\(\det(AB) = \det A\cdot\det B\), \(\det(A^T) = \det A\), \(\det(A^{-1}) = \dfrac{1}{\det A}\)</li></ul></div>
<p>For big matrices, row reduce to triangular form while tracking swaps and scalings. That is far faster than cofactors.</p>
<div class="box"><b>The invertible matrix theorem</b> For an \(n \times n\) matrix \(A\), these all say the same thing: \(A\) is invertible; \(\det A \ne 0\); the columns are independent; the columns span \(\mathbb{R}^n\); \(A\mathbf{x} = \mathbf{b}\) has exactly one solution for every \(\mathbf{b}\); the RREF of \(A\) is \(I\); 0 is not an eigenvalue.</div>
<div data-calc="matrix"></div>`
    },
    {
      id: 'vector-spaces', title: 'Subspaces, basis and dimension',
      html: String.raw`
<p>A <b>subspace</b> of \(\mathbb{R}^n\) is a set of vectors that contains \(\mathbf{0}\) and is closed under addition and scalar multiplication. Geometrically: lines and planes through the origin, and their higher-dimensional cousins.</p>
<div class="box"><b>Basis and dimension</b> A <b>basis</b> of a subspace is a set of vectors that is independent and spans it. Every basis of a given subspace has the same number of vectors; that number is its <b>dimension</b>.</div>
<p>The standard basis of \(\mathbb{R}^3\) is \(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\), but any three independent vectors work. A basis gives every vector a unique set of coordinates.</p>
<h2>Four subspaces of a matrix</h2>
<p>For an \(m \times n\) matrix \(A\):</p>
<div class="box"><ul>
<li><b>Column space</b> \(\text{Col}\,A\): the span of the columns, which is every \(\mathbf{b}\) for which \(A\mathbf{x} = \mathbf{b}\) can be solved. A basis: the pivot columns of the original \(A\).</li>
<li><b>Null space</b> \(\text{Nul}\,A\): every solution of \(A\mathbf{x} = \mathbf{0}\). A basis: one vector for each free variable.</li>
<li><b>Row space</b>: the span of the rows. A basis: the nonzero rows of the RREF.</li>
<li><b>Left null space</b> \(\text{Nul}\,A^T\): every solution of \(A^T\mathbf{y} = \mathbf{0}\). Its dimension is \(m - \text{rank}\,A\).</li></ul></div>
<div class="box"><b>Rank–nullity theorem</b>
\[\text{rank}\,A + \dim\text{Nul}\,A = n \quad(\text{number of columns})\]
The <b>rank</b> is the number of pivots, the dimension of both the column space and the row space.</div>
<div class="box ex"><b>Example</b> \(A = \begin{bmatrix}1 &amp; 2 &amp; 3\\2 &amp; 4 &amp; 6\end{bmatrix}\) reduces to \(\begin{bmatrix}1 &amp; 2 &amp; 3\\0 &amp; 0 &amp; 0\end{bmatrix}\). One pivot, so rank 1. Two free variables, so the null space is a plane in \(\mathbb{R}^3\) with basis \(\langle -2, 1, 0\rangle\) and \(\langle -3, 0, 1\rangle\). Check: \(1 + 2 = 3\) columns.</div>
<h2>Orthogonality</h2>
<p>Vectors are <b>orthogonal</b> if their dot product is zero. An <b>orthonormal</b> basis consists of mutually orthogonal unit vectors, which makes coordinates easy: each is a dot product. The <b>Gram–Schmidt process</b> turns any basis into an orthonormal one by subtracting off projections. The <b>least-squares</b> solution of an unsolvable \(A\mathbf{x} = \mathbf{b}\) comes from the normal equations \(A^TA\hat{\mathbf{x}} = A^T\mathbf{b}\), which is how regression lines are fitted.</p>
<div data-calc="matrix"></div>`
    },
    {
      id: 'eigenvalues', title: 'Eigenvalues and eigenvectors', practice: ['linalg.eig'],
      html: String.raw`
<p>Most vectors change direction when multiplied by a matrix. An <b>eigenvector</b> is a nonzero vector that stays on its own line: \(A\) only stretches it, shrinks it or flips it.</p>
<div class="box">\[A\mathbf{v} = \lambda\mathbf{v}\]
The stretch factor \(\lambda\) is the <b>eigenvalue</b>.</div>
<p>In the picture, dashed lines mark eigenvector directions. Points on those lines stay on them.</p>
<div data-widget="lintransform"></div>
<h2>Finding them</h2>
<p>\(A\mathbf{v} = \lambda\mathbf{v}\) rearranges to \((A - \lambda I)\mathbf{v} = \mathbf{0}\). For a nonzero solution to exist, \(A - \lambda I\) must be singular:</p>
<div class="box"><b>Characteristic equation</b> \(\det(A - \lambda I) = 0\)<br>
For a 2 × 2 matrix this is \(\lambda^2 - (\text{trace})\lambda + (\det) = 0\).</div>
<div class="box ex"><b>Example</b> \(A = \begin{bmatrix}4 &amp; 1\\2 &amp; 3\end{bmatrix}\)<br>
\(\lambda^2 - 7\lambda + 10 = 0\), so \(\lambda = 5\) or \(\lambda = 2\).<br>
For \(\lambda = 5\): \((A - 5I)\mathbf{v} = \begin{bmatrix}-1 &amp; 1\\2 &amp; -2\end{bmatrix}\mathbf{v} = \mathbf{0}\) gives \(\mathbf{v} = \langle 1, 1\rangle\).<br>
For \(\lambda = 2\): \(\begin{bmatrix}2 &amp; 1\\2 &amp; 1\end{bmatrix}\mathbf{v} = \mathbf{0}\) gives \(\mathbf{v} = \langle 1, -2\rangle\).</div>
<p>Quick checks: the eigenvalues add up to the trace and multiply to the determinant.</p>
<h2>Diagonalization</h2>
<p>If \(A\) has \(n\) independent eigenvectors, put them in the columns of \(P\) and the eigenvalues on the diagonal of \(D\). Then</p>
<div class="box">\[A = PDP^{-1} \qquad\text{and so}\qquad A^k = PD^kP^{-1}\]</div>
<p>Powers of a diagonal matrix are trivial, so this makes \(A^{100}\) easy. It is also how systems of differential equations \(\mathbf{x}' = A\mathbf{x}\) are solved: each eigenvector gives a solution \(e^{\lambda t}\mathbf{v}\).</p>
<div class="box"><b>Good to know</b> Real symmetric matrices always have real eigenvalues, and eigenvectors for different eigenvalues are orthogonal. A rotation of the plane (by anything other than 0° or 180°) has complex eigenvalues, because it leaves no real direction fixed.</div>
<div data-calc="matrix"></div>`
    }
  ]
});
