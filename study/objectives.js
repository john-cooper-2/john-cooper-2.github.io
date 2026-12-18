// study/objectives.js
// The objective page (StudyObjectives): one exam objective in place of the window, at
// study.html#<track>/<objective>, for example study.html#secplus-801/1.1. It shows where the
// objective sits (track, domain and its weight), the topics that cover it, its explanation, and then
// its practice questions with the answer key after them, the way the vendors' sample pages are laid out.
//
// The explanation and questions come from the track's data file, study/data/track-<id>.js, which
// registers itself with StudyData.addTrack({ id, objectives: { '1.1': { notes, caveats, questions } } }).
//   notes, caveats   the same shape as a topic's learn.notes and learn.caveats (see app.js section 9)
//   questions        [{ id, type, stem, ... }], tagged to this one objective by where they sit:
//     type 'single'  options: ['...', ...] (A–D, sometimes E), answer: 'B'
//     type 'multi'   the same, answer: ['A', 'D'] (the stem says how many to choose)
//     type 'pbq'     a performance-based item, with kind:
//       'match'  items: ['...'], choices: ['...'], answer: ['choice for item 1', ...]  (a choice can repeat)
//       'order'  items: ['...'] listed in the correct order; they're shown shuffled
//     explanation    why the right answer is right
//     whyWrong       { A: '...', C: '...' }: one line per wrong option (single and multi only)
//   from             optional: borrow another track's write-up for the same material, as a list of
//                    { track, n, notes, questions }. notes and questions are true (all, the
//                    default), false (none), or a list of note titles / question ids to take.
//                    app.js's loadTrack merges them in before this page sees the entry.
//   In stems and explanations, **double asterisks** make bold (used for FIRST, BEST and so on) and
//   `backticks` make code, as in lesson text.
//
// Each track also has practice pages, drawn the same way:
//   #<track>/practice      the choices: by objective, by domain, or the mock exam
//   #<track>/practice/<d>  every question in domain d (2 for 2.0), shuffled
//   #<track>/mock          a mock exam: questions drawn in proportion to the domain weights, PBQs
//                          first, with a countdown. Nothing is saved; reloading starts a new one.
//
// StudyObjectives.create(panel, { tracks, topics, loadTrack, rich, renderNotes, goTopic })
//   returns { show(trackId, n), hide() }, where n is an objective number or one of the pages above
// StudyObjectives.isPage(track, n) says whether show() can draw n for that track.
(function () {
  'use strict';

  const LETTERS = 'ABCDEFGH';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function button(text, className) {
    const b = el('button', className || 'btn', text);
    b.type = 'button';
    return b;
  }
  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Finds a track's domain and objective from its number ('1.1', or '3' in Cloud Essentials).
  function locate(track, n) {
    for (const domain of track.domains) {
      const i = domain.objectives.findIndex(([num]) => num === n);
      if (i >= 0) return { domain, title: domain.objectives[i][1] };
    }
    return null;
  }
  // The practice pages, and whether a track has the one asked for.
  const PAGE = /^(?:practice(?:\/(\d+))?|mock)$/;
  const domainNum = (d) => d.n.split('.')[0];
  function isPage(track, n) {
    const m = PAGE.exec(n);
    if (!m) return !!locate(track, n);
    return !m[1] || track.domains.some((d) => domainNum(d) === m[1]);
  }
  const MOCK = { questions: 90, minutes: 90 };
  // A track can set its own length and time (tracks.js mock), as the CCNA's 120 minutes.
  const mockOf = (track) => Object.assign({}, MOCK, track.mock);
  const vendorOf = (track) => track.vendor || 'CompTIA';

  // Every objective of a track in order, for Previous / Next.
  const allObjectives = (track) => track.domains.flatMap((d) => d.objectives.map(([n]) => n));

  // The track's name as a line: "Security+ SY0-801 (V8)" or "Cloud Essentials (V3 course)".
  const trackLabel = (t) => (t.kind === 'course' ? `${t.name} (${t.version} course)` : `${t.name} ${t.code} (${t.version})`);

  // ---------- One question ----------
  // Builds the question's form, and returns { node, check() } where check() marks it and returns
  // whether it was answered correctly.
  function questionForm(q, number, rich) {
    const item = el('li', 'oq');
    item.id = `q-${q.id}`;
    const stem = el('p', 'oq-stem');
    stem.appendChild(rich(q.stem));
    item.appendChild(stem);
    const name = `oq-${q.id}`;

    if (q.type === 'single' || q.type === 'multi') {
      const list = el('ol', 'oq-options');
      list.type = 'A';
      q.options.forEach((text, i) => {
        const li = el('li', 'oq-option');
        const label = el('label');
        const input = el('input');
        input.type = q.type === 'single' ? 'radio' : 'checkbox';
        input.name = name;
        input.value = LETTERS[i];
        label.append(input, el('span', 'oq-letter', LETTERS[i] + '.'), el('span', 'oq-text'));
        label.lastChild.appendChild(rich(text));
        li.appendChild(label);
        list.appendChild(li);
      });
      item.appendChild(list);
      return {
        node: item,
        check() {
          const want = [].concat(q.answer);
          const picked = [...list.querySelectorAll('input:checked')].map((i) => i.value);
          list.querySelectorAll('.oq-option').forEach((li, i) => {
            const letter = LETTERS[i];
            li.classList.toggle('is-answer', want.includes(letter));
            li.classList.toggle('is-wrong-pick', picked.includes(letter) && !want.includes(letter));
          });
          return picked.length === want.length && want.every((x) => picked.includes(x));
        },
        reset() {
          list.querySelectorAll('input').forEach((i) => { i.checked = false; });
          list.querySelectorAll('.oq-option').forEach((li) => li.classList.remove('is-answer', 'is-wrong-pick'));
        },
      };
    }

    if (q.kind === 'match') {
      // Drag-to-match, done with a dropdown per item so it works by keyboard and on phones.
      const table = el('div', 'oq-match');
      const selects = q.items.map((text, i) => {
        const row = el('label', 'oq-match-row');
        const term = el('span', 'oq-match-item');
        term.appendChild(rich(text));
        const select = el('select');
        select.appendChild(el('option', null, 'Choose…')).value = '';
        for (const c of q.choices) select.appendChild(el('option', null, c)).value = c;
        row.append(term, select);
        table.appendChild(row);
        return select;
      });
      item.appendChild(table);
      return {
        node: item,
        check() {
          let all = true;
          selects.forEach((s, i) => {
            const ok = s.value === q.answer[i];
            s.parentElement.classList.toggle('is-right', ok);
            s.parentElement.classList.toggle('is-wrong', !ok);
            if (!ok) all = false;
          });
          return all;
        },
        reset() { selects.forEach((s) => { s.value = ''; s.parentElement.classList.remove('is-right', 'is-wrong'); }); },
      };
    }

    if (q.kind === 'order') {
      // Put the steps in order: each row has Up and Down buttons.
      const list = el('ol', 'oq-order');
      const fill = (items) => {
        list.replaceChildren();
        items.forEach((text) => {
          const li = el('li', 'oq-order-row');
          li.dataset.text = text;
          const label = el('span', 'oq-order-text');
          label.appendChild(rich(text));
          const up = button('↑', 'btn oq-move');
          const down = button('↓', 'btn oq-move');
          up.setAttribute('aria-label', 'Move up');
          down.setAttribute('aria-label', 'Move down');
          up.addEventListener('click', () => { if (li.previousElementSibling) { list.insertBefore(li, li.previousElementSibling); up.focus(); } });
          down.addEventListener('click', () => { if (li.nextElementSibling) { list.insertBefore(li.nextElementSibling, li); down.focus(); } });
          li.append(label, up, down);
          list.appendChild(li);
        });
      };
      let start = shuffle(q.items);
      while (q.items.length > 1 && start.every((t, i) => t === q.items[i])) start = shuffle(q.items);
      fill(start);
      item.appendChild(list);
      return {
        node: item,
        check() {
          const rows = [...list.children];
          rows.forEach((li, i) => {
            const ok = li.dataset.text === q.items[i];
            li.classList.toggle('is-right', ok);
            li.classList.toggle('is-wrong', !ok);
          });
          return rows.every((li, i) => li.dataset.text === q.items[i]);
        },
        reset() { fill(shuffle(q.items)); },
      };
    }

    item.appendChild(el('p', 'muted', 'This question type isn\'t supported yet.'));
    return { node: item, check: () => false, reset() {} };
  }

  // The answer key entry for a question: the answer, why it's right, and why each other option isn't.
  function keyEntry(q, right, rich) {
    const li = el('li', 'oq-key ' + (right ? 'is-right' : 'is-wrong'));
    const head = el('p', 'oq-key-answer');
    head.appendChild(el('strong', null, right ? 'Correct. ' : 'Not quite. '));
    if (q.type === 'pbq' && q.kind === 'match') {
      head.appendChild(document.createTextNode('Answer: '));
      q.items.forEach((item, i) => {
        if (i) head.appendChild(document.createTextNode('; '));
        head.appendChild(rich(`${item} → ${q.answer[i]}`));
      });
    } else if (q.type === 'pbq' && q.kind === 'order') {
      head.appendChild(document.createTextNode('Answer: '));
      head.appendChild(rich(q.items.map((t, i) => `${i + 1}. ${t}`).join('  ')));
    } else {
      head.appendChild(document.createTextNode('Answer: ' + [].concat(q.answer).join(', ')));
    }
    li.appendChild(head);
    if (q.explanation) li.appendChild(el('p')).appendChild(rich(q.explanation));
    if (q.whyWrong) {
      const ul = el('ul', 'oq-why-wrong');
      for (const [letter, why] of Object.entries(q.whyWrong)) {
        const row = el('li');
        row.appendChild(el('strong', null, letter + '. '));
        row.appendChild(rich(why));
        ul.appendChild(row);
      }
      li.appendChild(ul);
    }
    return li;
  }

  // ---------- The page ----------
  function create(panel, opts) {
    const { tracks, topics, loadTrack, rich, renderNotes, goTopic } = opts;
    let token = 0;

    async function show(trackId, n) {
      const track = tracks.find((t) => t.id === trackId);
      const spot = track && locate(track, n);
      const mine = ++token;
      panel.replaceChildren();
      if (!spot) {
        panel.appendChild(el('p', 'muted', 'That objective isn\'t on this page.'));
        return;
      }
      const { domain, title } = spot;

      // Where it sits: track, then domain and weight.
      const head = el('header', 'obj-head');
      const crumb = el('p', 'obj-crumb');
      crumb.appendChild(el('span', null, trackLabel(track)));
      crumb.appendChild(el('span', 'obj-crumb-sep', '›'));
      const domainText = track.kind === 'course' ? `Topic area ${domain.n}` : `${domain.n} ${domain.name}`;
      crumb.appendChild(el('span', null, domainText));
      if (domain.weight) crumb.appendChild(el('span', 'obj-weight', `${domain.weight}% of the exam`));
      const h2 = el('h2');
      h2.tabIndex = -1;
      h2.append(el('span', 'obj-num', track.kind === 'course' ? '' : n), document.createTextNode(title));
      head.append(crumb, h2);
      if (track.note) head.appendChild(el('p', 'obj-note muted', track.note));
      panel.appendChild(head);

      // The site's shared topics tagged to this objective.
      const covering = topics.filter((t) => ((t.obj || {})[track.id] || []).includes(n));
      if (covering.length) {
        const box = el('nav', 'obj-topics');
        box.setAttribute('aria-label', 'Topics that cover this objective');
        box.appendChild(el('span', 'obj-topics-label', 'Covered in'));
        for (const t of covering) {
          const a = el('a', 'obj-topic', t.name);
          a.href = '#' + t.id;
          a.addEventListener('click', (e) => { e.preventDefault(); goTopic(t.id); });
          box.appendChild(a);
        }
        panel.appendChild(box);
      }

      const body = el('div', 'obj-body');
      body.appendChild(el('p', 'muted', 'Loading…'));
      panel.appendChild(body);
      panel.appendChild(pager(track, n));

      let entry = null;
      try {
        const data = await loadTrack(track.id);
        entry = (data.objectives || {})[n] || null;
      } catch (err) { /* no data file yet: shown as not written below */ }
      if (mine !== token) return;   // another objective was opened while this one loaded
      body.replaceChildren();

      if (entry && ((entry.notes && entry.notes.length) || (entry.caveats && entry.caveats.length))) {
        const notes = el('div', 'lesson obj-lesson');
        renderNotes(notes, entry.notes || [], entry.caveats || []);
        body.appendChild(notes);
      } else {
        const what = track.kind === 'course' ? 'topic area' : 'objective';
        body.appendChild(el('p', 'obj-pending', covering.length
          ? `The write-up for this ${what} is still being added. The topics above cover parts of it.`
          : `The write-up for this ${what} is still being added.`));
      }
      const questions = (entry && entry.questions) || [];
      if (questions.length) body.appendChild(practice(questions));
      h2.focus({ preventScroll: true });
    }

    // Practice questions, numbered, then Check answers shows the answer key after them.
    // opts.title     the heading (default "Practice questions (n)")
    // opts.tags      an objective number per question, shown in the answer key
    // opts.minutes   a countdown; when it runs out the answers are checked
    // opts.checkText the button's label
    let timer = 0;
    function practice(questions, opts = {}) {
      const section = el('section', 'obj-practice');
      const h3 = el('h3', null, opts.title || `Practice questions (${questions.length})`);
      section.appendChild(h3);
      let clock = null;
      if (opts.minutes) {
        clock = el('p', 'obj-timer');
        clock.setAttribute('role', 'timer');
        section.appendChild(clock);
      }
      const list = el('ol', 'oq-list');
      const forms = questions.map((q, i) => questionForm(q, i + 1, rich));
      forms.forEach((f) => list.appendChild(f.node));
      section.appendChild(list);

      const actions = el('div', 'obj-actions');
      const check = button(opts.checkText || 'Check answers', 'btn btn-primary');
      const reset = button('Start over');
      reset.hidden = true;
      actions.append(check, reset);
      section.appendChild(actions);

      const key = el('section', 'obj-key');
      key.hidden = true;
      section.appendChild(key);

      const endsAt = opts.minutes ? Date.now() + opts.minutes * 60000 : 0;
      const tickClock = () => {
        const left = Math.max(0, endsAt - Date.now());
        const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
        clock.textContent = `Time left ${m}:${String(sec).padStart(2, '0')}`;
        clock.classList.toggle('is-low', left < 10 * 60000);
        if (!left) { clearInterval(timer); check.click(); }
      };
      if (clock) { clearInterval(timer); tickClock(); timer = setInterval(tickClock, 1000); }

      check.addEventListener('click', () => {
        if (clock) {
          clearInterval(timer);
          const used = Math.round((Date.now() - (endsAt - opts.minutes * 60000)) / 60000);
          clock.textContent = `Finished in ${Math.min(used, opts.minutes)} of ${opts.minutes} minutes`;
          clock.classList.remove('is-low');
          check.disabled = true;
        }
        const results = forms.map((f) => f.check());
        const right = results.filter(Boolean).length;
        key.replaceChildren();
        const kh = el('h3', null, `Answer key · ${right} of ${questions.length} right`);
        kh.tabIndex = -1;
        key.appendChild(kh);
        const ol = el('ol', 'oq-key-list');
        questions.forEach((q, i) => {
          const entry = keyEntry(q, results[i], rich);
          if (opts.tags) entry.querySelector('.oq-key-answer').prepend(el('span', 'oq-key-obj', `Objective ${opts.tags[i]}`));
          ol.appendChild(entry);
        });
        key.appendChild(ol);
        key.hidden = false;
        reset.hidden = false;
        kh.focus({ preventScroll: true });
        key.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      reset.addEventListener('click', () => {
        forms.forEach((f) => f.reset());
        key.hidden = true;
        reset.hidden = true;
        h3.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      return section;
    }

    // Previous / Next objective in the track.
    function pager(track, n) {
      const list = allObjectives(track);
      const i = list.indexOf(n);
      const nav = el('nav', 'obj-pager');
      nav.setAttribute('aria-label', 'Objectives');
      const link = (to, text) => {
        const a = el('a', 'btn', text);
        a.href = `#${track.id}/${to}`;
        return a;
      };
      if (i > 0) nav.appendChild(link(list[i - 1], `← ${track.kind === 'course' ? 'Area' : ''} ${list[i - 1]}`.replace('  ', ' ')));
      if (i < list.length - 1) nav.appendChild(link(list[i + 1], `${track.kind === 'course' ? 'Area ' : ''}${list[i + 1]} →`));
      return nav;
    }

    // ---------- Practice pages ----------
    // Every question in a track, each with the objective it sits under. A question shared by two
    // objectives (V7 borrows from V8) is only counted once.
    function trackQuestions(track, data, domains) {
      const seen = new Set();
      const out = [];
      for (const d of domains || track.domains) {
        for (const [n] of d.objectives) {
          for (const q of ((data.objectives || {})[n] || {}).questions || []) {
            if (seen.has(q.id)) continue;
            seen.add(q.id);
            out.push({ q, n, domain: d });
          }
        }
      }
      return out;
    }

    // How many mock exam questions each domain gets: its weight's share of the total, rounded so
    // they add up exactly (largest remainders get the leftover places), but never more than exist.
    function mockPlan(track, pool, total) {
      const per = track.domains.map((d) => {
        const have = pool.filter((x) => x.domain === d).length;
        const exact = (total * (d.weight || 0)) / 100;
        return { d, have, want: Math.floor(exact), rest: exact % 1 };
      });
      let left = total - per.reduce((n, x) => n + x.want, 0);
      for (const x of per.slice().sort((a, b) => b.rest - a.rest)) { if (left <= 0) break; x.want++; left--; }
      for (const x of per) x.want = Math.min(x.want, x.have);
      return per;
    }

    function pageHead(track, crumbText, title) {
      const head = el('header', 'obj-head');
      const crumb = el('p', 'obj-crumb');
      const home = el('a', null, trackLabel(track));
      home.href = `#${track.id}/practice`;
      crumb.appendChild(home);
      if (crumbText) { crumb.appendChild(el('span', 'obj-crumb-sep', '›')); crumb.appendChild(el('span', null, crumbText)); }
      const h2 = el('h2', null, title);
      h2.tabIndex = -1;
      head.append(crumb, h2);
      panel.appendChild(head);
      return h2;
    }

    async function showPage(track, n) {
      const mine = ++token;
      clearInterval(timer);
      panel.replaceChildren();
      const loading = el('p', 'muted', 'Loading…');
      panel.appendChild(loading);
      let data = { objectives: {} };
      try { data = await loadTrack(track.id); } catch (err) { /* nothing written yet */ }
      if (mine !== token) return;
      panel.replaceChildren();
      const dn = (PAGE.exec(n) || [])[1];
      const course = track.kind === 'course';

      if (n === 'practice') {
        const h2 = pageHead(track, null, 'Practice');
        const pool = trackQuestions(track, data);
        if (!pool.length) {
          panel.appendChild(el('p', 'obj-pending', 'The practice questions for this track are still being written.'));
          h2.focus({ preventScroll: true });
          return;
        }

        const byObj = el('section', 'obj-mode');
        byObj.appendChild(el('h3', null, course ? 'By topic area' : 'By objective'));
        const first = allObjectives(track)[0];
        const p1 = el('p');
        p1.append(`Each ${course ? 'area' : 'objective'} page ends with its own questions and answer key. Start at `);
        const a1 = el('a', null, course ? 'area 1' : first);
        a1.href = `#${track.id}/${first}`;
        p1.append(a1, ' and use Next to work through them in order.');
        byObj.appendChild(p1);

        const byDomain = el('section', 'obj-mode');
        byDomain.appendChild(el('h3', null, course ? 'By area, mixed' : 'By domain'));
        byDomain.appendChild(el('p', 'muted', 'Every question in one domain, shuffled, so you have to recognise which objective each one is testing.'));
        const ul = el('ul', 'obj-domain-list');
        for (const d of track.domains) {
          const count = pool.filter((x) => x.domain === d).length;
          if (!count) continue;
          const li = el('li');
          const a = el('a', 'obj-domain');
          a.href = `#${track.id}/practice/${domainNum(d)}`;
          a.append(el('span', 'objective-num', d.n), el('span', 'obj-domain-name', d.name));
          a.appendChild(el('span', 'obj-domain-count', `${d.weight ? d.weight + '% · ' : ''}${count} questions`));
          li.appendChild(a);
          ul.appendChild(li);
        }
        byDomain.appendChild(ul);
        panel.append(byObj, byDomain);
        if (track.samples) {
          const official = el('section', 'obj-mode');
          official.appendChild(el('h3', null, `${vendorOf(track)}'s own samples`));
          const p = el('p');
          const a = el('a', null, `${track.name} ${track.code} practice questions on ${new URL(track.samples).hostname.replace(/^www\./, '')}`);
          a.href = track.samples;
          a.target = '_blank';
          a.rel = 'noopener';
          p.append(`Every question here is written for this site. For questions from ${vendorOf(track)} itself, see its official `, a, '.');
          official.appendChild(p);
          panel.appendChild(official);
        }

        if (!course) {
          const mock = el('section', 'obj-mode');
          mock.appendChild(el('h3', null, 'Mock exam'));
          const m = mockOf(track);
          const plan = mockPlan(track, pool, m.questions);
          const total = plan.reduce((x, p) => x + p.want, 0);
          const shares = plan.map((p) => `${p.want} from ${p.d.n}`).join(', ');
          mock.appendChild(el('p', null, vendorOf(track) === 'Cisco'
            ? `${total} questions in ${m.minutes} minutes, the length of the real exam, drawn from each domain in proportion to its weight: ${shares}. Cisco doesn't publish how many questions the exam has, so ${m.questions} is a round middle figure. Drag-and-drop style questions come first here; on the real exam they're mixed in, and you can't go back to an earlier question, which you can here. Your score is a plain percentage; Cisco reports a scaled score instead, so the two don't line up exactly.`
            : `${total} questions in ${m.minutes} minutes, drawn from each domain in proportion to its weight on the real exam: ${shares}. Performance-based questions come first, as they usually do on the real exam. Your score is a plain percentage; CompTIA reports a scaled score instead, so the two don't line up exactly.`));
          if (total < m.questions) mock.appendChild(el('p', 'muted', `There aren't enough questions yet for a full ${m.questions}, so this uses every one available for the smaller domains.`));
          const go = el('a', 'btn btn-primary', 'Start the mock exam');
          go.href = `#${track.id}/mock`;
          mock.appendChild(go);
          panel.appendChild(mock);
        }
        h2.focus({ preventScroll: true });
        return;
      }

      if (dn) {
        const d = track.domains.find((x) => domainNum(x) === dn);
        const set = shuffle(trackQuestions(track, data, [d]));
        const h2 = pageHead(track, 'Practice', course ? `${d.n}. ${d.name}` : `${d.n} ${d.name}`);
        if (d.weight) panel.querySelector('.obj-crumb').appendChild(el('span', 'obj-weight', `${d.weight}% of the exam`));
        if (!set.length) panel.appendChild(el('p', 'obj-pending', 'The questions for this domain are still being written.'));
        else panel.appendChild(practice(set.map((x) => x.q), { title: `${set.length} questions, shuffled`, tags: set.map((x) => x.n) }));
        h2.focus({ preventScroll: true });
        return;
      }

      // The mock exam.
      const pool = trackQuestions(track, data);
      const m = mockOf(track);
      const plan = mockPlan(track, pool, m.questions);
      let set = [];
      for (const p of plan) set = set.concat(shuffle(pool.filter((x) => x.domain === p.d)).slice(0, p.want));
      set = shuffle(set);
      set = set.filter((x) => x.q.type === 'pbq').concat(set.filter((x) => x.q.type !== 'pbq'));
      const h2 = pageHead(track, 'Practice', 'Mock exam');
      if (!set.length) {
        panel.appendChild(el('p', 'obj-pending', 'The practice questions for this track are still being written.'));
      } else {
        panel.appendChild(el('p', 'muted obj-mock-note', 'Answer what you can, then press End exam to see your score and the answer key. Leaving this page or reloading starts a new exam.'));
        panel.appendChild(practice(set.map((x) => x.q), {
          title: `${set.length} questions`,
          tags: set.map((x) => x.n),
          minutes: m.minutes,
          checkText: 'End exam',
        }));
      }
      h2.focus({ preventScroll: true });
    }

    function showAny(trackId, n) {
      const track = tracks.find((t) => t.id === trackId);
      if (track && PAGE.test(n)) return showPage(track, n);
      clearInterval(timer);
      return show(trackId, n);
    }

    return { show: showAny, hide() { token++; clearInterval(timer); } };
  }

  window.StudyObjectives = { create, locate, isPage, trackLabel };
})();
