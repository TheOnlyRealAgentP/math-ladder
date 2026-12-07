/* Math Ladder app shell: routing, pages, search, progress. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, $ = s => document.querySelector(s);
  const main = $('#main'), side = $('#sidebar');
  const REPO = 'https://github.com/TheOnlyRealAgentP/math-ladder';

  // ---------- progress ----------
  const done = () => M.store.get('done', {});
  const isDone = (c, l) => !!done()[c + '/' + l];
  const setDone = (c, l, v) => { const d = done(); if (v) d[c + '/' + l] = 1; else delete d[c + '/' + l]; M.store.set('done', d); };
  const progress = c => c.lessons.filter(l => isDone(c.id, l.id)).length;

  // ---------- theme ----------
  const applyTheme = t => { document.documentElement.setAttribute('data-theme', t); M.redrawPlots && M.redrawPlots(); };
  applyTheme(M.store.get('theme', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#themeBtn').addEventListener('click', () => { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; M.store.set('theme', t); applyTheme(t); });
  // Phone layout: the sidebar is a drawer with a backdrop, and the search box opens from an icon.
  const backdrop = $('#backdrop'), topbar = $('.topbar');
  const drawer = open => { side.classList.toggle('open', open); backdrop.hidden = !open; };
  $('#menuBtn').addEventListener('click', () => drawer(!side.classList.contains('open')));
  backdrop.addEventListener('click', () => drawer(false));
  $('#searchBtn').addEventListener('click', () => { const on = topbar.classList.toggle('searching'); if (on) $('#search').focus(); });

  // ---------- hydrate interactive blocks inside lesson HTML ----------
  function hydrate(root) {
    M.typeset(root);
    root.querySelectorAll('[data-widget]').forEach(el => {
      const w = M.widgets[el.dataset.widget];
      try { w ? w(el) : (el.textContent = ''); } catch (e) { el.textContent = 'This interactive failed to load: ' + e.message; }
    });
    root.querySelectorAll('[data-calc]').forEach(el => {
      const c = M.calcs.find(x => x.id === el.dataset.calc); if (!c) return;
      el.classList.add('widget');
      el.append(h('div', { class: 'wtitle' }, c.title, h('a', { href: c.id === 'graph' ? '#/graph' : '#/calc/' + c.id, style: 'font-weight:400;font-size:.85rem;margin-left:auto' }, 'open full page →')));
      const body = h('div'); el.append(body);
      try { c.render(body); } catch (e) { body.textContent = 'This calculator failed to load: ' + e.message; }
    });
    root.querySelectorAll('[data-practice]').forEach(el => M.quiz(el, el.dataset.practice.split(',').map(s => s.trim()), el.dataset.title));
  }

  const foot = () => h('footer', { class: 'foot', html: 'Math Ladder is free and open source under the <a href="' + REPO + '/blob/main/LICENSE">MIT License</a>. <a href="' + REPO + '">Source on GitHub</a>. Math rendering by KaTeX; computation by math.js and nerdamer. Your progress is saved only in this browser.' });
  const page = (cls, ...kids) => { main.innerHTML = ''; const p = h('div', { class: 'page ' + (cls || '') }, kids, foot()); main.appendChild(p); return p; };

  // ---------- pages ----------
  function home() {
    document.title = 'Math Ladder — arithmetic to differential equations';
    const total = M.courses.reduce((s, c) => s + c.lessons.length, 0), fin = M.courses.reduce((s, c) => s + progress(c), 0);
    const next = (() => { for (const c of M.courses) for (const l of c.lessons) if (!isDone(c.id, l.id)) return [c, l]; return null; })();
    const featured = ['scientific', 'graph', 'solve', 'derivative', 'integral', 'matrix', 'stats', 'ode1'].map(id => M.calcs.find(c => c.id === id)).filter(Boolean);
    page('wide',
      h('div', { class: 'hero' },
        h('h1', null, 'Climb from 2 + 2 to differential equations.'),
        h('p', { class: 'lead' }, M.courses.length + ' courses, ' + total + ' lessons, ' + M.genList.length + ' kinds of unlimited practice problems, printable worksheets, tests on theory and problems, and ' + M.calcs.length + ' calculators. Every lesson has something to drag, type or solve.'),
        h('p', null,
          next ? h('a', { href: '#/lesson/' + next[0].id + '/' + next[1].id }, M.btn(fin ? 'Continue: ' + next[1].title + ' →' : 'Start with lesson 1 →', null)) : h('span', { class: 'pill' }, 'Every lesson complete. Nicely done.'),
          ' ', h('a', { href: '#/calculators' }, M.btn('Browse calculators', null, 'ghost')),
          fin ? h('span', { class: 'hint', style: 'margin-left:.8rem' }, fin + ' of ' + total + ' lessons complete') : null)),
      h('h2', null, 'The learning path'),
      h('div', { class: 'grid' }, M.courses.map((c, i) => h('a', { class: 'card', href: '#/course/' + c.id },
        h('div', { class: 'step' }, 'Step ' + (i + 1) + ' · ' + c.level), h('h3', null, c.title), h('p', null, c.blurb),
        h('div', { class: 'bar' }, h('i', { style: 'width:' + (100 * progress(c) / c.lessons.length) + '%' }))))),
      h('h2', null, 'Popular calculators'),
      h('div', { class: 'grid' }, featured.map(c => h('a', { class: 'card', href: '#/calc/' + c.id }, h('h3', null, c.title), h('p', null, c.desc)))),
      h('p', null, h('a', { href: '#/calculators' }, 'See all ' + M.calcs.length + ' calculators →')));
  }

  function coursePage(id) {
    const c = M.courses.find(x => x.id === id); if (!c) return notFound();
    document.title = c.title + ' — Math Ladder';
    const i = M.courses.indexOf(c);
    page('coursepage',
      h('div', { class: 'crumbs' }, h('a', { href: '#/' }, 'Learn'), ' / ' + c.title),
      h('h1', null, c.title), h('p', { class: 'lead' }, c.blurb),
      h('p', null, h('span', { class: 'pill' }, progress(c) + ' of ' + c.lessons.length + ' lessons complete')),
      h('ol', { class: 'lessonlist' }, c.lessons.map((l, k) => h('li', { class: isDone(c.id, l.id) ? 'done' : '' }, h('a', { href: '#/lesson/' + c.id + '/' + l.id }, h('span', { class: 'n' }, isDone(c.id, l.id) ? '✓' : k + 1), h('span', null, l.title))))),
      h('h2', null, 'Worksheets and tests'),
      M.sheets.examFor(c) ? [M.sheets.examBlock(M.sheets.examFor(c)).slice(1), h('p', { class: 'hint' }, 'Tests follow Stewart, Calculus: Early Transcendentals, and mix theory questions with problems. 60 questions each unless you pick another length. On screen or printed. Each lesson also has its own quiz and worksheet.')]
        : h('p', null, h('b', null, 'Chapter test: '), M.sheets.forms('#/test/' + c.id), h('span', { class: 'hint' }, ' · theory and problems, on screen or printed. Each lesson also has its own quiz and worksheet.')),
      M.sheets.chaptersFor(c).length && !M.sheets.examFor(c) ? h('p', null, h('b', null, 'Tests by textbook chapter (Stewart): '), M.sheets.chaptersFor(c).map((ch, k) => [k ? ' · ' : '', h('a', { href: '#/test/stewart/' + ch.n }, 'Ch. ' + ch.n + ' ' + ch.title)]), ' · ', h('a', { href: '#/worksheets/stewart' }, 'pacing guide')) : null,
      h('h2', null, 'Mixed practice'),
      (() => { const q = h('div'); setTimeout(() => M.quiz(q, M.genList.filter(g => g.startsWith(c.prefix + '.')), c.title + ' review')); return q; })(),
      h('div', { class: 'lessonnav' },
        i > 0 ? h('a', { class: 'btnlink', href: '#/course/' + M.courses[i - 1].id }, '← ' + M.courses[i - 1].title) : h('span'),
        i < M.courses.length - 1 ? h('a', { class: 'btnlink', href: '#/course/' + M.courses[i + 1].id }, M.courses[i + 1].title + ' →') : h('span')));
  }

  function lessonPage(cid, lid) {
    const c = M.courses.find(x => x.id === cid), l = c && c.lessons.find(x => x.id === lid); if (!l) return notFound();
    document.title = l.title + ' — ' + c.title + ' — Math Ladder';
    const flat = []; M.courses.forEach(cc => cc.lessons.forEach(ll => flat.push([cc, ll])));
    const idx = flat.findIndex(([cc, ll]) => cc === c && ll === l), prev = flat[idx - 1], nxt = flat[idx + 1];
    const body = h('div', { class: 'lesson', html: l.html }), gens = M.lessonGens(c, l), book = M.sheets.forLesson(c, l);
    const mark = M.btn('', () => { setDone(cid, lid, !isDone(cid, lid)); label(); sidebar(); }, 'ghost');
    const label = () => { mark.textContent = isDone(cid, lid) ? '✓ Completed (click to undo)' : 'Mark lesson complete'; };
    label();
    // On ultrawide screens the practice column sits beside the lesson text (see .lcols in the stylesheet).
    page('lessonpage' + (gens.length ? '' : ' norail'),
      h('div', { class: 'crumbs' }, h('a', { href: '#/' }, 'Learn'), ' / ', h('a', { href: '#/course/' + c.id }, c.title), ' / Lesson ' + (c.lessons.indexOf(l) + 1) + ' of ' + c.lessons.length),
      h('h1', null, l.title),
      h('div', { class: 'lcols' }, h('div', { class: 'lmain' }, M.videos(c, l), body), h('aside', { class: 'lrail' },
      gens.length ? h('h2', null, 'Practice') : null,
      gens.length ? h('div', { 'data-practice': gens.join(','), 'data-title': 'Practice: ' + l.title }) : null,
      gens.length ? h('p', { class: 'sheetlinks' }, h('a', { class: 'btnlink', href: '#/test/lesson/' + cid + '/' + lid }, 'Quiz on this lesson'), ' ', h('a', { class: 'btnlink', href: '#/worksheet/' + cid + '/' + lid }, 'Worksheet'), ' ', h('a', { class: 'btnlink', href: '#/test/' + cid }, c.title + (M.sheets.examFor(c) ? ' final exam practice' : ' chapter test')), h('span', { class: 'hint' }, ' The quiz and the test ask about the theory as well as the problems.')) : null,
      book.length ? h('p', { class: 'hint' }, 'Textbook pacing (Stewart, Calculus: Early Transcendentals): ', book.map((s, k) => [k ? ' · ' : '', h('a', { href: '#/worksheet/stewart/' + s[0] }, '§' + s[0] + ' ' + s[1])])) : null)),
      h('div', { class: 'lessonnav' },
        prev ? h('a', { class: 'btnlink', href: '#/lesson/' + prev[0].id + '/' + prev[1].id }, '← ' + prev[1].title) : h('span'),
        mark,
        nxt ? h('a', { class: 'btnlink', href: '#/lesson/' + nxt[0].id + '/' + nxt[1].id, onclick: () => setDone(cid, lid, true) }, 'Next: ' + nxt[1].title + ' →') : h('span')));
    hydrate(main);
  }

  function calcIndex() {
    document.title = 'Calculators — Math Ladder';
    const cats = [...new Set(M.calcs.map(c => c.cat))];
    const filter = h('input', { type: 'search', placeholder: 'Filter calculators…', 'aria-label': 'Filter calculators', style: 'max-width:340px' });
    const wrap = h('div');
    const draw = () => {
      const q = filter.value.trim().toLowerCase(); wrap.innerHTML = '';
      cats.forEach(cat => {
        const list = M.calcs.filter(c => c.cat === cat && (!q || (c.title + ' ' + c.desc + ' ' + c.cat).toLowerCase().includes(q)));
        if (list.length) wrap.append(h('h2', null, cat), h('div', { class: 'grid' }, list.map(c => h('a', { class: 'card', href: '#/calc/' + c.id }, h('h3', null, c.title), h('p', null, c.desc)))));
      });
      if (!wrap.children.length) wrap.append(h('p', { class: 'lead' }, 'No calculator matches that search.'));
    };
    filter.addEventListener('input', draw);
    page('wide', h('h1', null, 'Calculators'), h('p', { class: 'lead' }, M.calcs.length + ' calculators, from fractions to Laplace transforms. Results update as you type.'), filter, wrap);
    draw();
  }

  function calcPage(id) {
    const c = M.calcs.find(x => x.id === id); if (!c) return notFound();
    document.title = c.title + ' — Math Ladder';
    const body = h('div', { class: 'widget' });
    const same = M.calcs.filter(x => x.cat === c.cat && x !== c);
    page('calcpage', h('div', { class: 'crumbs' }, h('a', { href: '#/calculators' }, 'Calculators'), ' / ' + c.cat), h('h1', null, c.title), h('p', { class: 'lead' }, c.desc), body,
      h('h3', null, 'More in ' + c.cat), h('p', null, same.map((x, i) => [i ? ' · ' : '', h('a', { href: '#/calc/' + x.id }, x.title)])));
    try { c.render(body); } catch (e) { body.textContent = 'This calculator failed to load: ' + e.message; }
  }

  function practicePage(cid) {
    document.title = 'Practice — Math Ladder';
    const c = M.courses.find(x => x.id === cid), q = h('div');
    const chips = h('p', null, [h('a', { href: '#/practice', class: 'pill', style: c ? 'background:var(--panel2);color:var(--text)' : '' }, 'Everything')].concat(
      M.courses.map(x => [' ', h('a', { href: '#/practice/' + x.id, class: 'pill', style: x === c ? '' : 'background:var(--panel2);color:var(--text)' }, x.title)])));
    const ids = c ? M.genList.filter(g => g.startsWith(c.prefix + '.')) : M.genList;
    page('practicepage', h('h1', null, 'Practice'), h('p', { class: 'lead' }, 'Unlimited, randomly generated problems with instant checking. Pick a course or mix everything. You have solved ' + M.store.get('solved', 0) + ' problems on the first try so far.'), chips, q,
      h('h3', null, 'Skills in this set'), h('p', { class: 'hint' }, ids.map(i => M.gens[i].title).join(' · ')));
    M.quiz(q, ids, c ? c.title : 'Mixed practice');
  }

  function notFound() { page('', h('h1', null, 'Page not found'), h('p', null, h('a', { href: '#/' }, 'Back to the start'))); }

  // ---------- sidebar + search ----------
  const sheetRoute = /^(worksheets?|test|paper)$/;
  function sidebar() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const cur = parts[0] === 'course' ? parts[1] : parts[0] === 'lesson' ? parts[1] : null;
    side.innerHTML = '';
    side.append(h('h4', null, 'Courses'));
    M.courses.forEach((c, i) => {
      side.append(h('a', { href: '#/course/' + c.id, class: cur === c.id && parts[0] === 'course' ? 'active' : '' }, h('span', { class: 'num' }, i + 1), c.title, progress(c) === c.lessons.length ? h('span', { class: 'tick' }, '✓') : null));
      if (cur === c.id) side.append(h('div', { class: 'sub' }, c.lessons.map(l => h('a', { href: '#/lesson/' + c.id + '/' + l.id, class: parts[0] === 'lesson' && parts[2] === l.id ? 'active' : '' }, l.title, isDone(c.id, l.id) ? h('span', { class: 'tick' }, '✓') : null))));
    });
    side.append(h('h4', null, 'Tools'),
      h('a', { href: '#/calculators', class: parts[0] === 'calculators' || parts[0] === 'calc' ? 'active' : '' }, 'All calculators'),
      h('a', { href: '#/practice', class: parts[0] === 'practice' ? 'active' : '' }, 'Practice problems'),
      h('a', { href: '#/worksheets', class: sheetRoute.test(parts[0]) ? 'active' : '' }, 'Worksheets and tests'),
      h('a', { href: '#/graph', class: parts[0] === 'graph' ? 'active' : '' }, 'Graphing calculator'), h('a', { href: '#/calc/scientific' }, 'Scientific calculator'));
    document.querySelectorAll('.toplinks a').forEach(a => {
      const isG = parts[0] === 'graph' || (parts[0] === 'calc' && parts[1] === 'graph'), n = a.dataset.nav, on = n === 'graph' ? isG : isG ? false : n === 'calculators' ? /^calc/.test(parts[0]) : n === 'practice' ? parts[0] === 'practice' : n === 'worksheets' ? sheetRoute.test(parts[0]) : !/^(calc|practice|worksheet|test|paper|graph)/.test(parts[0]);
      a.classList.toggle('active', on);
    });
  }

  const search = $('#search'), results = $('#searchResults');
  let index = null;
  const buildIndex = () => {
    index = [];
    M.courses.forEach(c => { index.push({ t: c.title, s: 'course', href: '#/course/' + c.id, k: (c.title + ' ' + c.blurb).toLowerCase() }); c.lessons.forEach(l => index.push({ t: l.title, s: c.title, href: '#/lesson/' + c.id + '/' + l.id, k: (l.title + ' ' + c.title + ' ' + l.html.replace(/<[^>]+>|\\[()[\]]/g, ' ')).toLowerCase() })); });
    M.calcs.forEach(c => index.push({ t: c.title, s: 'calculator', href: c.id === 'graph' ? '#/graph' : '#/calc/' + c.id, k: (c.title + ' ' + c.desc + ' calculator').toLowerCase(), calc: 1 }));
  };
  search.addEventListener('input', () => {
    if (!index) buildIndex();
    const q = search.value.trim().toLowerCase(); results.innerHTML = '';
    if (q.length < 2) { results.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = index.filter(e => words.every(w => e.k.includes(w))).sort((a, b) => (b.t.toLowerCase().includes(q) - a.t.toLowerCase().includes(q)) || (b.calc || 0) - (a.calc || 0)).slice(0, 12);
    hits.forEach(e => results.append(h('a', { href: e.href }, e.t, h('small', null, e.s))));
    if (!hits.length) results.append(h('a', { href: '#/calculators' }, 'No matches. Browse all calculators →'));
    results.hidden = false;
  });
  search.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = results.querySelector('a'); if (a) { location.hash = a.getAttribute('href'); } } if (e.key === 'Escape') { results.hidden = true; search.blur(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.searchwrap')) results.hidden = true; });
  // "/" jumps to the search box from anywhere, as on the toolbox sites
  document.addEventListener('keydown', e => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); topbar.classList.add('searching'); search.focus(); } });

  // ---------- router ----------
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    results.hidden = true; search.value = ''; drawer(false); topbar.classList.remove('searching');
    // the graphing calculator takes the whole window; the course list becomes a drawer behind the menu button
    document.body.classList.toggle('graphing', parts[0] === 'graph' || (parts[0] === 'calc' && parts[1] === 'graph'));
    try {
      if (!parts[0]) home();
      else if (parts[0] === 'course') coursePage(parts[1]);
      else if (parts[0] === 'lesson') lessonPage(parts[1], parts[2]);
      else if (parts[0] === 'calculators') calcIndex();
      else if (parts[0] === 'graph' || (parts[0] === 'calc' && parts[1] === 'graph')) { document.title = 'Graphing calculator — Math Ladder'; main.innerHTML = ''; main.appendChild(M.graph.page(parts[0] === 'graph' ? parts.slice(1) : [])); }
      else if (parts[0] === 'calc') calcPage(parts[1]);
      else if (parts[0] === 'practice') practicePage(parts[1]);
      else if (parts[0] === 'worksheets') page('wide', M.sheets.index(parts[1]));
      else if (parts[0] === 'test') { const s = M.exam.page(parts.slice(1)); s ? page('exampage', s) : notFound(); }
      else if (parts[0] === 'worksheet' || parts[0] === 'paper') { const s = M.sheets.page(parts[0] === 'paper' ? 'test' : 'worksheet', parts.slice(1)); s ? page('sheetpage', s) : notFound(); }
      else notFound();
    } catch (e) { console.error(e); page('', h('h1', null, 'Something went wrong'), h('p', { class: 'err' }, e.message)); }
    sidebar(); window.scrollTo(0, 0); M.redrawPlots();
  }
  window.addEventListener('hashchange', route);
  M.route = route;
  route();
})();
