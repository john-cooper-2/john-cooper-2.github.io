// study/objectives.js
// The objective page (StudyObjectives): one CompTIA objective in place of the window, at
// study.html#<track>/<objective>, for example study.html#secplus-801/1.1. It shows where the
// objective sits (track, domain and its weight), the topics that cover it, its explanation, and then
// its practice questions with the answer key after them, the way CompTIA's sample pages are laid out.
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
//   In stems and explanations, **double asterisks** make bold (used for FIRST, BEST and so on) and
//   `backticks` make code, as in lesson text.
//
// StudyObjectives.create(panel, { tracks, topics, loadTrack, rich, renderNotes, goTopic })
//   returns { show(trackId, n), hide() }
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
    function practice(questions) {
      const section = el('section', 'obj-practice');
      const h3 = el('h3', null, `Practice questions (${questions.length})`);
      section.appendChild(h3);
      const list = el('ol', 'oq-list');
      const forms = questions.map((q, i) => questionForm(q, i + 1, rich));
      forms.forEach((f) => list.appendChild(f.node));
      section.appendChild(list);

      const actions = el('div', 'obj-actions');
      const check = button('Check answers', 'btn btn-primary');
      const reset = button('Start over');
      reset.hidden = true;
      actions.append(check, reset);
      section.appendChild(actions);

      const key = el('section', 'obj-key');
      key.hidden = true;
      section.appendChild(key);

      check.addEventListener('click', () => {
        const results = forms.map((f) => f.check());
        const right = results.filter(Boolean).length;
        key.replaceChildren();
        const kh = el('h3', null, `Answer key · ${right} of ${questions.length} right`);
        kh.tabIndex = -1;
        key.appendChild(kh);
        const ol = el('ol', 'oq-key-list');
        questions.forEach((q, i) => ol.appendChild(keyEntry(q, results[i], rich)));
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

    return { show, hide() { token++; } };
  }

  window.StudyObjectives = { create, locate, trackLabel };
})();
