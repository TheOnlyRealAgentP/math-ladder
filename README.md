# Math Ladder

An interactive math site that runs from basic arithmetic to differential equations.

Live site: https://theonlyrealagentp.github.io/math-ladder/

## What's in it

- **13 courses, 82 lessons**: Arithmetic, Pre-Algebra, Algebra I, Geometry, Algebra II, Trigonometry, Precalculus, Calculus I, II and III, Linear Algebra, Probability & Statistics, Differential Equations.
- **Interactive widgets** inside the lessons: number line, fraction bars, balance scale, unit circle, secant-to-tangent, Riemann sums, Taylor polynomials, slope fields, phase planes and more.
- **Graphing calculator** (`#/graph`): curves, implicit equations, shaded inequalities, sliders with animation, draggable points, piecewise rules, parametric and polar curves, lists, tables, regressions with `~`, derivatives, integrals and sums. Typed input is typeset as you go; graphs save in the browser and share by link.
- **48 calculators**: scientific, fractions, graphing, equation solver, matrices, derivatives, integrals, limits, statistics, distributions, ODE solvers, Laplace transforms and others.
- **Video lessons** linked from every lesson: Professor Leonard's lectures for Calculus I–III, 3Blue1Brown's *Essence of linear algebra* for Linear Algebra, and Steve Crow and The Organic Chemistry Tutor as second explanations. Videos play inside the page. The links live in `js/videos.js`.
- **Practice problems** generated at random with instant checking (354 problem types). Progress is saved in your browser.
- **Worksheets and tests** for every lesson and course. Each one works on screen (type answers, get a score) and on paper (name line, answer blanks, optional work space and answer key). Forms A, B, C... always contain the same problems, so a printed key matches.
- **Tests on screen**: one question at a time, with a question grid grouped by chapter, flags, an optional timer, keyboard shortcuts, a pop-up calculator, and your place saved if you leave. Results break the score down by chapter, review every question, and offer a redo of what you missed. Missed questions are also collected across tests for review.
- **Theory questions**: 358 questions on definitions, theorems and when a method applies, mixed into every quiz and test (about one in three), or taken alone. They live in `js/theory.js` and `js/theory-calc.js`.
- **Calculus practice tests**: a practice test for each chapter of Stewart's *Calculus: Early Transcendentals* (9th edition) and a cumulative final exam for Calculus I, II and III. 60 problems by default, with 20 to 100 available. Calculus I also has a written-format final: 11 worked problems with no multiple choice, one from each quiz topic. Tests give every chapter an equal share of the questions at any length. On screen, calculus tests show a formulas and definitions sheet beside the question and an “I’m stuck” button (step-by-step guide, or just the rules needed); both can be turned off. Questions missed, answered slowly or answered with help feed a targeted practice test. The formulas and steps live in `js/formulas.js`. Every problem comes from a problem type tied to a section of the book; the problems are generated here, not copied from the book. Each section also has a short worksheet linked to the lesson that teaches it. The map lives in `js/worksheets.js`.

## Running it locally

There is no build step. Serve the folder with any static server:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Layout

| Path | Contents |
| --- | --- |
| `index.html` | Page shell and script order |
| `css/style.css` | Styles, light and dark themes |
| `js/core.js` | Shared helpers and the course/calculator/problem registry |
| `js/plot.js` | Canvas plotting class |
| `js/widgets.js`, `js/widgets2.js` | Lesson widgets |
| `js/practice.js` | Quiz engine and problem generators |
| `js/practice2.js` | More problem generators and the extra problem types for each lesson |
| `js/practice3.js` | Problem generators for the remaining calculus textbook sections |
| `js/theory.js`, `js/theory-calc.js` | Theory question bank, tagged by lesson or textbook section |
| `js/quiz.js` | Tests on screen, results and review, the pop-up calculator |
| `js/worksheets.js` | Worksheets, tests, print layout, and the textbook pacing map |
| `js/calculators.js`, `js/calculators2.js` | Calculators |
| `js/graph-lang.js` | Graphing calculator language: parser, compiler, numeric runtime |
| `js/graph.js` | Graphing calculator page: expression list, canvas drawing, tables, sliders |
| `js/app.js` | Router, sidebar, search |
| `content/` | One file per course |
| `vendor/` | KaTeX, math.js, nerdamer |

To add a lesson, add an entry to the `lessons` array in the course file under `content/`. To add a calculator, call `MATH.calc({...})` in one of the calculator files.

## Accuracy

Symbolic answers (simplify, factor, antiderivatives, limits, Laplace transforms, exact equation solutions) are checked numerically before they are shown. If a check fails, the calculator falls back to a numeric answer.

## Third-party libraries

- [KaTeX](https://katex.org/) (MIT)
- [math.js](https://mathjs.org/) (Apache-2.0)
- [nerdamer](https://nerdamer.com/) (MIT)

## License

MIT. See [LICENSE](LICENSE).
