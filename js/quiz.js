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
  // Help and timing. A question is slow when it took over a minute and more than twice the median for the test.
  const usedHelp = (a, k) => !!(a.help && a.help[k] && a.help[k].mode);
  const secondTry = (a, k) => !!(a.tries && a.tries[k]);
  const leaned = (a, k) => usedHelp(a, k) || secondTry(a, k);
  const slowOf = a => { const t = a.t || [], ts = t.filter(x => x > 0).sort((x, y) => x - y), cut = Math.max(60000, 2 * (ts.length ? ts[ts.length >> 1] : 0)); return k => (t[k] || 0) > cut; };

  function page(parts) {
    stop();
    const t = S.testSpec(parts), spec = t.spec, seed = t.seed;
    if (!spec) return null;
    document.title = spec.title + ' — Math Ladder';
    const root = h('div', { class: 'exam' });
    let clockIn = () => {};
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
        const a = { route: spec.route, seed, n: fixed ? 0 : M.store.get(spec.nKey || 'testN', spec.nDef || 20), mix: spec.mix || M.store.get('mix', 'both'), limit: M.store.get('limit', 0), instant: M.store.get('instant', 'end') === 'now', start: Date.now(), i: 0, flags: [], checked: [], aids: M.store.get('aids', 'on') === 'on', t: [], help: [], fixed: list, seen: !fixed && seed > 26 ? seenNow() : null };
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
            pick('aids', 'on', [['on', 'Formula sheet and an “I’m stuck” button'], ['off', 'None, like the real exam']], 'Help'),
            pick('instant', 'end', [['end', 'Grade at the end'], ['now', 'Check as I go, with a second try']], 'Feedback')),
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
      // time spent with each question on screen (a single stretch counts for at most 10 minutes)
      let shown = Date.now();
      clockIn = () => { const now = Date.now(); a.t = a.t || []; a.t[a.i] = (a.t[a.i] || 0) + Math.min(now - shown, 600000); shown = now; };
      a.help = a.help || [];
      // the formula sheet: one block for each textbook section the test draws on
      const F = a.aids && M.formulas, secs = items.map(it => (F ? F.help(it.p).sec : null)), fsBody = h('div', { class: 'exfsbody' }), secEls = {};
      let lastCh = null;
      (F ? F.sheetFor(secs.filter(Boolean)) : []).forEach(s => {
        if (s.chapter !== lastCh) { lastCh = s.chapter; fsBody.append(h('div', { class: 'exgpart' }, s.chapter)); }
        fsBody.append(secEls[s.sec] = h('details', null, h('summary', null, '§' + s.sec + ' ' + s.title), h('dl', null, s.items.map(it => [h('dt', null, it[0]), h('dd', { html: it[1] })]))));
      });
      const sheetCard = lastCh ? h('div', { class: 'excard exfs' }, h('b', null, 'Formulas and definitions'), h('div', { class: 'hint' }, 'The part for the current question opens by itself.'), fsBody) : null;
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
      const go = k => { clockIn(); a.i = Math.max(0, Math.min(N - 1, k)); save(); draw(); };
      let submitBtn, armed = false;
      const submit = () => {
        const blank = N - a.ans.filter(answered).length;
        if (blank && !armed) { armed = true; submitBtn.textContent = 'Submit with ' + blank + ' unanswered?'; submitBtn.classList.add('warn'); return; }
        finish(a, items);
      };
      // Checking as you go: a wrong first answer gets one more try before the answer is shown. True/false
      // questions get one try, and checking the same wrong answer twice does not use up the second.
      const doCheck = () => {
        const k = a.i, p = items[k].p;
        if (a.checked[k] || !answered(a.ans[k])) return;
        a.tries = a.tries || [];
        if (a.tries[k] && a.tries[k][0] === a.ans[k]) return;
        if (grade(p, a.ans[k]) || a.tries[k] || (p.type === 'mc' && p.order.length < 3)) a.checked[k] = true; else a.tries[k] = [a.ans[k]];
        save(); draw();
      };
      function draw() {
        const k = a.i, p = items[k].p, locked = !!a.checked[k], part = partOf(k);
        armed = false; if (submitBtn) { submitBtn.textContent = 'Submit test'; submitBtn.classList.remove('warn'); }
        card.innerHTML = '';
        const fb = h('div', { class: 'exfb' });
        const feedback = () => {
          const ok = grade(p, a.ans[k]);
          fb.className = 'exfb ' + (ok ? 'ok' : 'no');
          fb.innerHTML = ok ? '<b>Correct.</b> ' + (p.sol ? '<div>' + p.sol + '</div>' : '') : '<b>Not quite.</b> Answer: ' + S.keyHTML(p) + ' ' + M.formulas.explain(p);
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
          body = h('div', null, inp, M.preview(inp, kind), h('div', { class: 'hint' }, p.hint || (kind === 'set' ? 'Separate the values with commas.' : kind === 'list' ? 'Enter the values in order, separated by commas.' : kind === 'num' ? 'A number, fraction or decimal.' : 'Type an expression, such as 3x^2 + 1.')));
          setTimeout(() => { if (!locked && window.innerWidth > 900 && document.activeElement !== inp && !(dock && !dock.hidden && dock.contains(document.activeElement))) inp.focus(); });
        }
        // Stuck: A walks through the method one step at a time, B only names the rules and formulas.
        const hp = F ? F.help(p) : null, hs = a.help[k] || {}, canGuide = hp && !p.theory && (hp.steps.length || p.sol), canRules = hp && hp.rules.length;
        const setHelp = ch => { a.help[k] = Object.assign({}, a.help[k], ch); save(); draw(); };
        const stuck = canGuide || canRules ? M.btn(hs.open ? 'Hide help' : 'I’m stuck', () => setHelp({ open: !hs.open }), 'ghost') : null;
        const helpBox = h('div', { class: 'exhelp' }); helpBox.hidden = !(stuck && hs.open);
        if (stuck && hs.open) {
          const g = hs.g || 0, ns = hp.steps.length;
          helpBox.append(h('div', { class: 'exhelptabs' },
            canGuide ? M.btn('A · Guide me through it', () => setHelp({ mode: 'g', g: Math.max(g, 1) }), hs.mode === 'g' ? '' : 'ghost') : null,
            canRules ? M.btn('B · Just the rules and formulas', () => setHelp({ mode: 'r' }), hs.mode === 'r' ? '' : 'ghost') : null));
          if (hs.mode === 'r') helpBox.append(h('dl', null, hp.rules.map(r => [h('dt', null, r[0]), h('dd', { html: r[1] })])));
          if (hs.mode === 'g') helpBox.append(
            ns ? h('ol', null, hp.steps.slice(0, g).map(s => h('li', { html: s }))) : null,
            g > ns && p.sol ? h('div', { class: 'exhelpsol', html: '<b>Worked for this problem:</b> ' + p.sol }) : null,
            g < ns ? M.btn('Next step', () => setHelp({ g: g + 1 }), 'ghost') : g === ns && p.sol ? M.btn('Show it worked for this problem', () => setHelp({ g: g + 1 }), 'ghost') : null);
          if (!hs.mode) helpBox.append(h('div', { class: 'hint' }, 'A shows the method one step at a time. B lists what you need and leaves the work to you. Questions you get help on go into your targeted practice.'));
        }
        Object.keys(secEls).forEach(s => { const el = secEls[s], cur = s === secs[k]; if (el._auto && !cur) { el.open = false; el._auto = false; } if (cur && !el.open) { el.open = true; el._auto = true; } el.classList.toggle('cur', cur); if (cur) fsBody.scrollTop = el.offsetTop - fsBody.offsetTop; });
        const check = a.instant && !locked ? M.btn(secondTry(a, k) ? 'Check again' : 'Check', doCheck, 'ghost') : null;
        card.append(
          h('div', { class: 'exqhead' }, h('span', { class: 'exnum' }, 'Question ' + (k + 1) + ' of ' + N), part ? h('span', { class: 'pill' }, part) : null, h('span', { class: 'pill soft' }, p.theory ? 'Theory' : 'Problem'),
            h('button', { type: 'button', class: 'exflag' + (a.flags[k] ? ' on' : ''), 'aria-pressed': a.flags[k] ? 'true' : 'false', onclick: () => { a.flags[k] = !a.flags[k]; save(); draw(); } }, a.flags[k] ? '⚑ Flagged' : '⚐ Flag')),
          h('div', { class: 'exprompt', html: p.q }), body, fb, helpBox,
          h('div', { class: 'exnav' }, M.btn('← Previous', () => go(k - 1), 'ghost' + (k === 0 ? ' off' : '')), stuck, check, k < N - 1 ? M.btn('Next →', () => go(k + 1)) : M.btn('Review and submit', submit)));
        if (locked) feedback();
        else if (secondTry(a, k)) { fb.className = 'exfb no'; fb.innerHTML = '<b>Not quite.</b> You have one more try. Change your answer and check again' + (stuck ? ', or press “I’m stuck” for help first.' : '.'); }
        M.typeset(card); paint();
      }
      submitBtn = M.btn('Submit test', submit, 'ghost');
      const key = e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName), inDock = dock && dock.contains(e.target);
        if (inDock) return;
        if (typing) { if (e.key === 'Enter' && e.target.classList.contains('exinput')) { e.preventDefault(); if (a.instant && !a.checked[a.i] && answered(a.ans[a.i])) doCheck(); else if (a.i < N - 1) go(a.i + 1); } return; }
        const p = items[a.i].p, c = e.key.toLowerCase();
        if (e.key === 'ArrowRight') go(a.i + 1);
        else if (e.key === 'ArrowLeft') go(a.i - 1);
        else if (c === 'f') { a.flags[a.i] = !a.flags[a.i]; save(); draw(); }
        else if (c === 'c') calcDock.toggle();
        else if (p.type === 'mc' && !a.checked[a.i]) { const j = /^[1-9]$/.test(c) ? +c - 1 : c.length === 1 ? c.charCodeAt(0) - 97 : -1; if (j >= 0 && j < p.order.length) { a.ans[a.i] = j; save(); draw(); } }
      };
      document.addEventListener('keydown', key);
      const timer = setInterval(tick, 1000);
      stop = () => { clockIn(); clockIn = () => {}; save(); clearInterval(timer); document.removeEventListener('keydown', key); stop = () => {}; };
      show(
        h('div', { class: 'exhead' }, h('div', null, h('div', { class: 'shsup' }, spec.sup), h('h1', null, spec.title)), time),
        h('div', { class: 'exbody' }, card,
          h('div', { class: 'exside' },
            h('div', { class: 'excard' }, count, prog, grid, h('p', { class: 'hint exlegend' }, 'Filled = answered · underlined = flagged · outlined = current')),
            h('div', { class: 'exsidebtns' }, calcDock.button(), submitBtn, M.btn('Quit', () => { stop(); M.store.set('exam', null); intro(); }, 'ghost')), sheetCard)));
      draw(); tick();
    }

    // ----- grading -----
    function finish(a, items) {
      stop();
      const oks = items.map((it, k) => grade(it.p, a.ans[k]));
      if (!a.done) {
        // Seen and missed counts feed the missed-question review and put least-seen theory questions first.
        const st = M.store.get('qstat', {});
        const slow = slowOf(a);
        items.forEach((it, k) => { const id = statKey(it.p), s = st[id] || [0, 0], weak = slow(k) || leaned(a, k); s[0]++; s[1] = oks[k] ? Math.max(0, s[1] - 1) : s[1] + 1; s[2] = weak ? (s[2] || 0) + 1 : Math.max(0, (s[2] || 0) - 1); st[id] = s; });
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
      const missed = items.filter((it, k) => !oks[k]).map(it => it.p), slow = slowOf(a);
      // what to practice next: missed, slow, or answered with help
      const target = items.filter((it, k) => !oks[k] || slow(k) || leaned(a, k)).map(it => it.p);
      const redo = () => { M.store.set('drill', { theory: target.filter(p => p.theory).map(p => p.id), gens: [...new Set(target.filter(p => !p.theory).map(p => p.gid))] }); M.store.set('exam', null); location.hash = '#/test/drill/' + newSeed(); };
      const review = h('div', { class: 'exreview' });
      let lastPart = null;
      items.forEach((it, k) => {
        const p = it.p, g = spec.groups[it.g], ok = oks[k];
        if (g.part && g.part !== lastPart) { lastPart = g.part; review.append(h('h3', { class: 'shobjhead' }, g.part)); }
        const yours = !answered(a.ans[k]) ? '<i>No answer</i>' : p.type === 'mc' ? '<b>' + letter(a.ans[k]) + '.</b> ' + p.order[a.ans[k]] : M.esc(String(a.ans[k]));
        review.append(h('div', { class: 'exrev ' + (ok ? 'ok' : ok === null ? 'skip' : 'no') },
          h('div', { class: 'exqhead' }, h('span', { class: 'exnum' }, (ok ? '✓ ' : '✗ ') + (k + 1)), g.title && g.title !== 'Review' ? h('span', { class: 'pill soft' }, g.title) : null, h('span', { class: 'pill soft' }, p.theory ? 'Theory' : 'Problem'),
            (a.t || [])[k] ? h('span', { class: 'pill ' + (slow(k) ? 'slow' : 'soft') }, (slow(k) ? 'Slow · ' : '') + clock(a.t[k])) : null, usedHelp(a, k) ? h('span', { class: 'pill slow' }, 'Used help') : null, secondTry(a, k) ? h('span', { class: 'pill slow' }, 'Second try') : null),
          h('div', { class: 'exprompt', html: p.q }),
          h('div', { class: 'exyours', html: '<span>Your answer:</span> ' + yours }),
          ok ? null : h('div', { class: 'exright', html: '<span>Answer:</span> ' + S.keyHTML(p) }),
          ok ? (p.sol ? h('div', { class: 'exwhy', html: p.sol }) : null) : h('div', { class: 'exwhy', html: M.formulas.explain(p) })));
      });
      const only = M.btn('Show only missed', () => { const on = review.classList.toggle('onlymissed'); only.textContent = on ? 'Show all' : 'Show only missed'; }, 'ghost');
      show(
        h('div', { class: 'shsup' }, spec.sup), h('h1', null, spec.title + ': results'),
        h('div', { class: 'excard exscore' },
          h('div', { class: 'exbig' }, pct + '%'),
          h('div', null, h('b', null, right + ' of ' + N + ' correct'), blank ? ' · ' + blank + ' not answered' : '', h('div', { class: 'hint' }, 'Time: ' + clock(a.took || 0) + (th && th < N ? ' · Theory ' + thRight + ' of ' + th + ' · Problems ' + (right - thRight) + ' of ' + (N - th) : '')))),
        rows.length > 1 ? h('div', { class: 'excard' }, h('b', null, useParts ? 'By chapter' : 'By topic'),
          h('div', { class: 'exparts' }, rows.map(r => h('div', { class: 'expart' }, h('span', null, r.name), h('span', { class: 'bar' }, h('i', { style: 'width:' + 100 * r.right / r.n + '%' })), h('span', { class: 'exfrac' }, r.right + ' / ' + r.n))))) : null,
        h('p', { class: 'exactions' }, target.length ? M.btn(target.length === missed.length ? 'Redo the ' + missed.length + ' I missed' : 'Targeted practice: the ' + target.length + ' I missed, was slow on or got help with', redo) : h('span', { class: 'pill' }, 'Nothing missed.'), ' ', only, ' ',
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
