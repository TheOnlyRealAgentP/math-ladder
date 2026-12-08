/* Tests on screen: one question at a time, a question grid, flags, an optional timer, a calculator,
   a results page with review, and drills of what you missed. Builds on worksheets.js. MIT License. */
(function () {
  'use strict';
  const M = window.MATH, h = M.h, S = M.sheets;
  const letter = i => String.fromCharCode(65 + i);
  const clock = ms => { const s = Math.max(0, Math.round(ms / 1000)), p = n => String(n).padStart(2, '0'); return (s >= 3600 ? Math.floor(s / 3600) + ':' + p(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + p(s % 60); };
  const newSeed = () => 1000 + Math.floor(Math.random() * 899000);
  const kbd = k => h('kbd', null, k);

  // ---------- floating calculator ----------
  // One panel for the whole site, opened from a test or a worksheet. It holds the scientific calculator.
  let dock = null;
  const calcDock = M.calcDock = {
    toggle(on) {
      if (!dock) {
        const body = h('div', { class: 'dockbody' }), c = M.calcs.find(x => x.id === 'scientific');
        dock = h('aside', { class: 'calcdock noprint', 'aria-label': 'Calculator' },
          h('div', { class: 'dockhead' }, h('b', null, 'Calculator'),
            h('a', { href: '#/graph', target: '_blank', rel: 'noopener' }, 'Graphing ↗'), h('a', { href: '#/calculators', target: '_blank', rel: 'noopener' }, 'All ↗'),
            h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'Close calculator', onclick: () => calcDock.toggle(false) }, '×')),
          body);
        dock.hidden = true; document.body.append(dock);
        try { c.render(body); } catch (e) { body.textContent = 'The calculator failed to load: ' + e.message; }
      }
      dock.hidden = on == null ? !dock.hidden : !on;
      if (!dock.hidden) { const i = dock.querySelector('input'); if (i && window.innerWidth > 900) i.focus(); }
    },
    button: () => M.btn('Calculator', () => calcDock.toggle(), 'ghost')
  };

  // ---------- one attempt ----------
  let stop = () => {};
  window.addEventListener('hashchange', () => { stop(); if (dock && !/^#\/(test|paper|worksheet)\//.test(location.hash)) dock.hidden = true; });

  const limits = [[0, 'No time limit'], [30, '30 minutes'], [60, '60 minutes'], [90, '90 minutes'], [120, '2 hours'], [180, '3 hours']];
  const answered = v => v != null && String(v).trim() !== '';
  const grade = (p, v) => { if (!answered(v)) return null; if (p.type === 'mc') return p.order[v] === p.a; try { return !!M.checkAnswer(p, v); } catch (e) { return false; } };
  const statKey = p => (p.theory ? p.id : 'g:' + p.gid);

  function page(parts) {
    stop();
    const t = S.testSpec(parts), spec = t.spec, seed = t.seed;
    if (!spec) return null;
    document.title = spec.title + ' — Math Ladder';
    const root = h('div', { class: 'exam' });
    const saved = M.store.get('exam', null), mine = saved && saved.route === spec.route && saved.seed === seed;
    const crumbs = () => h('div', { class: 'crumbs' }, h('a', { href: '#/worksheets' }, 'Worksheets and tests'), spec.back ? [' / ', h('a', { href: spec.back[0] }, spec.back[1])] : null);
    const show = (...kids) => { root.innerHTML = ''; root.append(crumbs(), ...kids.filter(Boolean)); M.typeset(root); window.scrollTo(0, 0); };
    // A started test keeps what it was built from (its fixed question list, or how often each theory question
    // had been seen), so it rebuilds the same way after a reload even though the statistics have moved on.
    const itemsOf = a => (a.fixed ? S.fixedItems(a.fixed, seed) : S.items(spec, a.n, seed, { mix: a.mix, fresh: a.seen }));
    const seenNow = () => { const st = M.store.get('qstat', {}), out = {}; Object.keys(st).forEach(k => { if (k[0] !== 'g' && st[k][0]) out[k] = st[k][0]; }); return out; };

    // ----- start page -----
    function intro() {
      const pick = (key, def, opts, label) => {
        let v = M.store.get(key, def); if (!opts.some(o => o[0] === v)) v = def;
        const sel = h('select', { 'aria-label': label }, opts.map(([val, text]) => { const o = h('option', { value: val }, text); o.selected = val === v; return o; }));
        sel.addEventListener('change', () => M.store.set(key, typeof def === 'number' ? +sel.value : sel.value));
        return h('label', { class: 'exopt' }, h('span', null, label), sel);
      };
      const fixed = !!spec.fixed, list = fixed ? spec.fixed() : null, count = fixed ? S.fixedItems(list, seed).length : 0;
      const start = () => {
        const a = { route: spec.route, seed, n: fixed ? 0 : M.store.get(spec.nKey || 'testN', spec.nDef || 20), mix: spec.mix || M.store.get('mix', 'both'), limit: M.store.get('limit', 0), instant: M.store.get('instant', 'end') === 'now', start: Date.now(), i: 0, flags: [], checked: [], fixed: list, seen: !fixed && seed > 26 ? seenNow() : null };
        a.ans = itemsOf(a).map(() => null);
        M.store.set('exam', a); run(a);
      };
      const other = saved && !saved.done && !mine ? h('p', { class: 'exnote' }, 'You have another test in progress. ', h('a', { href: saved.route + '/' + saved.seed }, 'Go back to it'), ', or start this one and it will be replaced.') : null;
      if (fixed && !count) return show(h('h1', null, spec.title), h('div', { class: 'excard' }, h('p', null, 'Nothing to review yet. Questions you miss on a test are collected here.'), h('p', null, h('a', { class: 'btnlink', href: '#/worksheets' }, 'Pick a test'))));
      show(
        h('div', { class: 'shsup' }, spec.sup), h('h1', null, spec.title),
        h('p', { class: 'lead' }, fixed ? count + ' questions. Theory questions come back as they were; problems come back with new numbers.' : S.formName(seed) + (spec.note ? ' · ' + spec.note : '')),
        other,
        h('div', { class: 'excard' },
          h('div', { class: 'exopts' },
            fixed ? null : pick(spec.nKey || 'testN', spec.nDef || 20, (spec.nOpts || [10, 20, 30]).map(v => [v, v + ' questions']), 'Length'),
            fixed || spec.mix ? null : pick('mix', 'both', S.mixes, 'Questions'),
            pick('limit', 0, limits, 'Timer'),
            pick('instant', 'end', [['end', 'Grade at the end'], ['now', 'Check each answer as I go']], 'Feedback')),
          h('p', null, M.btn('Start', start), ' ', h('a', { class: 'btnlink', href: spec.route.replace('#/test/', '#/paper/') + '/' + seed }, 'Printable version')),
          h('p', { class: 'hint' }, 'One question at a time. Keys: ', kbd('←'), ' ', kbd('→'), ' move, ', kbd('A'), '–', kbd('E'), ' choose, ', kbd('F'), ' flag, ', kbd('C'), ' calculator. Your place is saved if you leave.')),
        fixed ? null : h('p', { class: 'exforms' }, h('b', null, 'Other versions: '), seed > 1 && seed <= 26 ? [h('a', { href: spec.route + '/' + (seed - 1) }, S.formName(seed - 1)), ' · '] : null, seed < 26 ? [h('a', { href: spec.route + '/' + (seed + 1) }, S.formName(seed + 1)), ' · '] : null,
          h('a', { href: spec.route + '/' + newSeed() }, 'a new random version'), h('span', { class: 'hint' }, ' Random versions put the theory questions you have seen least first.')),
        (() => { const last = M.store.get('scores', {})[spec.route]; return last ? h('p', { class: 'hint' }, 'Last score on this test: ' + last[0] + ' of ' + last[1] + ' (' + Math.round(100 * last[0] / last[1]) + '%).') : null; })());
    }

    // ----- taking the test -----
    function run(a) {
      const items = itemsOf(a), N = items.length;
      if (!N || a.ans.length !== N) { M.store.set('exam', null); return intro(); }
      const save = () => M.store.set('exam', a);
      const partOf = k => spec.groups[items[k].g] && spec.groups[items[k].g].part;
      const end = a.limit ? a.start + a.limit * 60000 : 0;
      const card = h('div', { class: 'excard exq' }), grid = h('div', { class: 'exgrid' }), time = h('div', { class: 'extime', role: 'timer' }), prog = h('div', { class: 'bar' }, h('i')), count = h('div', { class: 'excount' });
      const cells = [];
      let lastPart = null;
      items.forEach((it, k) => {
        const part = partOf(k);
        if (part && part !== lastPart) { lastPart = part; grid.append(h('div', { class: 'exgpart' }, part)); }
        const b = h('button', { type: 'button', onclick: () => go(k) }, k + 1); cells.push(b); grid.append(b);
      });
      const paint = () => {
        const done = a.ans.filter(answered).length;
        cells.forEach((b, k) => { b.className = (answered(a.ans[k]) ? 'done ' : '') + (k === a.i ? 'cur ' : '') + (a.flags[k] ? 'flag ' : '') + (a.checked[k] ? (grade(items[k].p, a.ans[k]) ? 'ok' : 'no') : ''); b.setAttribute('aria-label', 'Question ' + (k + 1) + (a.flags[k] ? ', flagged' : '') + (answered(a.ans[k]) ? ', answered' : '')); });
        prog.firstChild.style.width = 100 * done / N + '%';
        count.textContent = done + ' of ' + N + ' answered' + (a.flags.filter(Boolean).length ? ' · ' + a.flags.filter(Boolean).length + ' flagged' : '');
      };
      const tick = () => {
        const now = Date.now();
        if (end) { time.textContent = clock(end - now) + ' left'; time.classList.toggle('low', end - now < 300000); if (now >= end) finish(a, items); }
        else time.textContent = clock(now - a.start);
      };
      const go = k => { a.i = Math.max(0, Math.min(N - 1, k)); save(); draw(); };
      let submitBtn, armed = false;
      const submit = () => {
        const blank = N - a.ans.filter(answered).length;
        if (blank && !armed) { armed = true; submitBtn.textContent = 'Submit with ' + blank + ' unanswered?'; submitBtn.classList.add('warn'); return; }
        finish(a, items);
      };
      function draw() {
        const k = a.i, p = items[k].p, locked = !!a.checked[k], part = partOf(k);
        armed = false; if (submitBtn) { submitBtn.textContent = 'Submit test'; submitBtn.classList.remove('warn'); }
        card.innerHTML = '';
        const fb = h('div', { class: 'exfb' });
        const feedback = () => {
          const ok = grade(p, a.ans[k]);
          fb.className = 'exfb ' + (ok ? 'ok' : 'no');
          fb.innerHTML = (ok ? '<b>Correct.</b> ' : '<b>Not quite.</b> Answer: ' + S.keyHTML(p) + ' ') + (p.sol ? '<div>' + p.sol + '</div>' : '');
          M.typeset(fb);
        };
        let body;
        if (p.type === 'mc') {
          body = h('div', { class: 'exopts2' }, p.order.map((c, j) => {
            const b = h('button', { type: 'button', class: 'exchoice' + (a.ans[k] === j ? ' on' : ''), disabled: locked ? '' : null, onclick: () => { a.ans[k] = a.ans[k] === j ? null : j; save(); draw(); } }, h('span', { class: 'exlet' }, letter(j)), h('span', { html: c }));
            return b;
          }));
        } else {
          const kind = S.typeOf(p), inp = h('input', { type: 'text', class: 'exinput', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Your answer', 'aria-label': 'Your answer', value: a.ans[k] || '' });
          if (locked) inp.disabled = true;
          inp.addEventListener('input', () => { a.ans[k] = inp.value; save(); paint(); });
          body = h('div', null, inp, h('div', { class: 'hint' }, p.hint || (kind === 'set' ? 'Separate the values with commas.' : kind === 'list' ? 'Enter the values in order, separated by commas.' : kind === 'num' ? 'A number, fraction or decimal.' : 'Type an expression, such as 3x^2 + 1.')));
          setTimeout(() => { if (!locked && window.innerWidth > 900 && document.activeElement !== inp && !(dock && !dock.hidden && dock.contains(document.activeElement))) inp.focus(); });
        }
        const check = a.instant && !locked ? M.btn('Check', () => { if (!answered(a.ans[k])) return; a.checked[k] = true; save(); draw(); }, 'ghost') : null;
        card.append(
          h('div', { class: 'exqhead' }, h('span', { class: 'exnum' }, 'Question ' + (k + 1) + ' of ' + N), part ? h('span', { class: 'pill' }, part) : null, h('span', { class: 'pill soft' }, p.theory ? 'Theory' : 'Problem'),
            h('button', { type: 'button', class: 'exflag' + (a.flags[k] ? ' on' : ''), 'aria-pressed': a.flags[k] ? 'true' : 'false', onclick: () => { a.flags[k] = !a.flags[k]; save(); draw(); } }, a.flags[k] ? '⚑ Flagged' : '⚐ Flag')),
          h('div', { class: 'exprompt', html: p.q }), body, fb,
          h('div', { class: 'exnav' }, M.btn('← Previous', () => go(k - 1), 'ghost' + (k === 0 ? ' off' : '')), check, k < N - 1 ? M.btn('Next →', () => go(k + 1)) : M.btn('Review and submit', submit)));
        if (locked) feedback();
        M.typeset(card); paint();
      }
      submitBtn = M.btn('Submit test', submit, 'ghost');
      const key = e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName), inDock = dock && dock.contains(e.target);
        if (inDock) return;
        if (typing) { if (e.key === 'Enter' && e.target.classList.contains('exinput')) { e.preventDefault(); if (a.instant && !a.checked[a.i] && answered(a.ans[a.i])) { a.checked[a.i] = true; save(); draw(); } else if (a.i < N - 1) go(a.i + 1); } return; }
        const p = items[a.i].p, c = e.key.toLowerCase();
        if (e.key === 'ArrowRight') go(a.i + 1);
        else if (e.key === 'ArrowLeft') go(a.i - 1);
        else if (c === 'f') { a.flags[a.i] = !a.flags[a.i]; save(); draw(); }
        else if (c === 'c') calcDock.toggle();
        else if (p.type === 'mc' && !a.checked[a.i]) { const j = /^[1-9]$/.test(c) ? +c - 1 : c.length === 1 ? c.charCodeAt(0) - 97 : -1; if (j >= 0 && j < p.order.length) { a.ans[a.i] = j; save(); draw(); } }
      };
      document.addEventListener('keydown', key);
      const timer = setInterval(tick, 1000);
      stop = () => { clearInterval(timer); document.removeEventListener('keydown', key); stop = () => {}; };
      show(
        h('div', { class: 'exhead' }, h('div', null, h('div', { class: 'shsup' }, spec.sup), h('h1', null, spec.title)), time),
        h('div', { class: 'exbody' }, card,
          h('div', { class: 'exside' },
            h('div', { class: 'excard' }, count, prog, grid, h('p', { class: 'hint exlegend' }, 'Filled = answered · underlined = flagged · outlined = current')),
            h('div', { class: 'exsidebtns' }, calcDock.button(), submitBtn, M.btn('Quit', () => { stop(); M.store.set('exam', null); intro(); }, 'ghost')))));
      draw(); tick();
    }

    // ----- grading -----
    function finish(a, items) {
      stop();
      const oks = items.map((it, k) => grade(it.p, a.ans[k]));
      if (!a.done) {
        // Seen and missed counts feed the missed-question review and put least-seen theory questions first.
        const st = M.store.get('qstat', {});
        items.forEach((it, k) => { const id = statKey(it.p), s = st[id] || [0, 0]; s[0]++; s[1] = oks[k] ? Math.max(0, s[1] - 1) : s[1] + 1; st[id] = s; });
        M.store.set('qstat', st);
        a.done = true; a.took = Date.now() - a.start; M.store.set('exam', a);
        const sc = M.store.get('scores', {}); sc[spec.route] = [oks.filter(Boolean).length, items.length]; M.store.set('scores', sc);
      }
      results(a, items, oks);
    }
    function results(a, items, oks) {
      const N = items.length, right = oks.filter(Boolean).length, pct = Math.round(100 * right / N), blank = oks.filter(o => o === null).length;
      // by chapter where the test has chapters, by section or lesson otherwise
      const useParts = spec.groups.some(g => g.part), label = k => { const g = spec.groups[items[k].g]; return (useParts ? g.part : g.title) || ''; };
      const rows = []; items.forEach((it, k) => { const name = label(k); let r = rows.find(x => x.name === name); if (!r) rows.push(r = { name, right: 0, n: 0 }); r.n++; if (oks[k]) r.right++; });
      const th = items.filter(it => it.p.theory).length, thRight = items.filter((it, k) => it.p.theory && oks[k]).length;
      const missed = items.filter((it, k) => !oks[k]).map(it => it.p);
      const redo = () => { M.store.set('drill', { theory: missed.filter(p => p.theory).map(p => p.id), gens: [...new Set(missed.filter(p => !p.theory).map(p => p.gid))] }); M.store.set('exam', null); location.hash = '#/test/drill/' + newSeed(); };
      const review = h('div', { class: 'exreview' });
      let lastPart = null;
      items.forEach((it, k) => {
        const p = it.p, g = spec.groups[it.g], ok = oks[k];
        if (g.part && g.part !== lastPart) { lastPart = g.part; review.append(h('h3', { class: 'shobjhead' }, g.part)); }
        const yours = !answered(a.ans[k]) ? '<i>No answer</i>' : p.type === 'mc' ? '<b>' + letter(a.ans[k]) + '.</b> ' + p.order[a.ans[k]] : M.esc(String(a.ans[k]));
        review.append(h('div', { class: 'exrev ' + (ok ? 'ok' : ok === null ? 'skip' : 'no') },
          h('div', { class: 'exqhead' }, h('span', { class: 'exnum' }, (ok ? '✓ ' : '✗ ') + (k + 1)), g.title && g.title !== 'Review' ? h('span', { class: 'pill soft' }, g.title) : null, h('span', { class: 'pill soft' }, p.theory ? 'Theory' : 'Problem')),
          h('div', { class: 'exprompt', html: p.q }),
          h('div', { class: 'exyours', html: '<span>Your answer:</span> ' + yours }),
          ok ? null : h('div', { class: 'exright', html: '<span>Answer:</span> ' + S.keyHTML(p) }),
          p.sol ? h('div', { class: 'exwhy', html: p.sol }) : null));
      });
      const only = M.btn('Show only missed', () => { const on = review.classList.toggle('onlymissed'); only.textContent = on ? 'Show all' : 'Show only missed'; }, 'ghost');
      show(
        h('div', { class: 'shsup' }, spec.sup), h('h1', null, spec.title + ': results'),
        h('div', { class: 'excard exscore' },
          h('div', { class: 'exbig' }, pct + '%'),
          h('div', null, h('b', null, right + ' of ' + N + ' correct'), blank ? ' · ' + blank + ' not answered' : '', h('div', { class: 'hint' }, 'Time: ' + clock(a.took || 0) + (th && th < N ? ' · Theory ' + thRight + ' of ' + th + ' · Problems ' + (right - thRight) + ' of ' + (N - th) : '')))),
        rows.length > 1 ? h('div', { class: 'excard' }, h('b', null, useParts ? 'By chapter' : 'By topic'),
          h('div', { class: 'exparts' }, rows.map(r => h('div', { class: 'expart' }, h('span', null, r.name), h('span', { class: 'bar' }, h('i', { style: 'width:' + 100 * r.right / r.n + '%' })), h('span', { class: 'exfrac' }, r.right + ' / ' + r.n))))) : null,
        h('p', { class: 'exactions' }, missed.length ? M.btn('Redo the ' + missed.length + ' I missed', redo) : h('span', { class: 'pill' }, 'Nothing missed.'), ' ', only, ' ',
          spec.fixed ? null : M.btn('New random version', () => { M.store.set('exam', null); location.hash = spec.route + '/' + newSeed(); }, 'ghost'), ' ',
          M.btn('Take it again', () => { M.store.set('exam', null); intro(); }, 'ghost')),
        h('h2', null, 'Review'), review);
    }

    setTimeout(() => {
      if (mine && saved.done) { const items = itemsOf(saved); if (items.length === saved.ans.length) return results(saved, items, items.map((it, k) => grade(it.p, saved.ans[k]))); }
      if (mine && !saved.done) return run(saved);
      intro();
    });
    return root;
  }

  M.exam = { page };
})();
