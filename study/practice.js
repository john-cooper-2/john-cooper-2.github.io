// study/practice.js
// Practice mode: runs a topic's practice activities one at a time, keeps score, and shows the
// result at the end. Everything it asks comes from the topic's data file (data.practice):
//   quiz:       [{ q, choices: [...], answer: index into choices, explain, code: 'output to read (optional)' }]
//   order:      { prompt, items: [...in the correct order], explain, swatches: { item: 'css colour' } }
//   match:      { prompt, options: [...], pairs: [{ item, answer }], explain }
//   scene:      { def: a scene definition (leave out to reuse learn.scene),
//                 challenges: [{ prompt, answer: { device: 'id' } or { link: 'id' }, explain }] }
//   flashcards: [{ front, back }]
// Scoring: 1 point per quiz question, 1 for the order (all in the right place), 1 per matched
// pair, 1 per scene challenge. Flashcards aren't scored.
//
// StudyPractice.start(root, data, { onFinish(score, total), onLearn(), resultNote(percent), quietStart })
//   resultNote  optional: returns the sentence under the score, instead of the "marked complete" one
//   quietStart  optional: don't move focus to the first question (used inside tabs, so arrow keys
//               on the tab list keep working)
//
// StudyPractice.tabs(root, data, { state, onProgress(state), onLearn() })
//   For topics with several activities shown as tabs (Ports). See "Tabbed practice" further down.
(function () {
  'use strict';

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

  // Returns a shuffled copy (Fisher–Yates).
  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Feedback under an answer: "Correct" or "Not quite", then the explanation, either way.
  function feedback(right, explain, extra) {
    const box = el('div', 'feedback ' + (right ? 'is-right' : 'is-wrong'));
    box.setAttribute('role', 'status');
    box.appendChild(el('strong', null, right ? 'Correct.' : 'Not quite.'));
    if (extra) box.appendChild(el('p', null, extra));
    if (explain) box.appendChild(el('p', null, explain));
    return box;
  }

  function start(root, data, opts) {
    const p = data.practice || {};
    const learnScene = data.learn && data.learn.scene;

    // Build the list of activities, and the most points possible.
    const cards = [];
    (p.quiz || []).forEach((q) => cards.push({ kind: 'quiz', title: 'Quiz', points: 1, q }));
    if (p.order) cards.push({ kind: 'order', title: 'Put in order', points: 1, ...p.order });
    if (p.match) cards.push({ kind: 'match', title: 'Match', points: p.match.pairs.length, ...p.match });
    if (p.scene) {
      for (const c of p.scene.challenges) cards.push({ kind: 'scene', title: 'Scene challenge', points: 1, c, def: p.scene.def || learnScene });
    }
    if (p.flashcards && p.flashcards.length) cards.push({ kind: 'flash', title: 'Flashcards', points: 0, deck: p.flashcards });
    const total = cards.reduce((sum, c) => sum + c.points, 0);

    let index = 0;
    let score = 0;
    let cleanup = null; // removes a scene when leaving its card

    root.replaceChildren();
    const head = el('div', 'practice-head');
    const counter = el('p', 'practice-count');
    const scoreText = el('p', 'practice-score');
    const bar = el('div', 'practice-bar');
    const barFill = el('span');
    bar.appendChild(barFill);
    bar.setAttribute('aria-hidden', 'true');
    head.append(counter, scoreText, bar);
    const body = el('div', 'practice-body');
    root.append(head, body);

    function updateHead() {
      counter.textContent = index < cards.length ? `${index + 1} of ${cards.length} · ${cards[index].title}` : 'Results';
      scoreText.textContent = `Score: ${score} of ${total}`;
      barFill.style.width = `${(Math.min(index, cards.length) / cards.length) * 100}%`;
    }

    // Shows the card at index, with a Next button that unlocks once it's answered.
    function show() {
      if (cleanup) { cleanup(); cleanup = null; }
      body.replaceChildren();
      updateHead();
      if (index >= cards.length) return finish();

      const card = cards[index];
      const panel = el('section', 'practice-card');
      const next = button(index === cards.length - 1 ? 'See results' : 'Next', 'btn btn-primary practice-next');
      next.disabled = true;
      next.addEventListener('click', () => { index++; show(); });
      const answered = (points) => {
        score += points;
        updateHead();
        next.disabled = false;
      };

      const render = { quiz, order, match, scene, flash }[card.kind];
      render(panel, card, answered);
      panel.appendChild(next);
      body.appendChild(panel);
      // Move focus to the new question so keyboard and screen reader users start there.
      const heading = panel.querySelector('h3');
      if (heading) heading.tabIndex = -1;
      if (heading && !quiet) heading.focus({ preventScroll: true });
      quiet = false; // only the first card can start quietly
    }
    let quiet = Boolean(opts.quietStart);

    // ---------- Multiple choice ----------
    function quiz(panel, card, answered) {
      const { q } = card;
      panel.appendChild(el('h3', null, q.q));
      // Some questions come with command output to read, like a routing table.
      if (q.code) {
        const pre = el('pre', 'term-out quiz-code', q.code);
        pre.tabIndex = 0;
        pre.setAttribute('aria-label', 'Output for this question');
        panel.appendChild(pre);
      }
      const choices = el('div', 'choices');
      choices.setAttribute('role', 'group');
      choices.setAttribute('aria-label', 'Answers');
      // Shuffle the choices but remember which one is right.
      const order = shuffle(q.choices.map((text, i) => ({ text, right: i === q.answer })));
      let done = false;
      const buttons = order.map((choice) => {
        const b = button(choice.text, 'choice');
        b.addEventListener('click', () => {
          if (done) return;
          done = true;
          buttons.forEach((other, i) => {
            other.setAttribute('aria-disabled', 'true');
            if (order[i].right) other.classList.add('is-right');
          });
          if (!choice.right) b.classList.add('is-wrong');
          b.setAttribute('aria-pressed', 'true');
          const right = order.find((c) => c.right).text;
          panel.insertBefore(feedback(choice.right, q.explain, choice.right ? null : `The answer is: ${right}`), panel.lastChild);
          answered(choice.right ? 1 : 0);
        });
        choices.appendChild(b);
        return b;
      });
      panel.appendChild(choices);
    }

    // ---------- Drag to order (with Move up / Move down buttons for keyboard and touch) ----------
    function order(panel, card, answered) {
      panel.appendChild(el('h3', null, card.prompt));
      panel.appendChild(el('p', 'muted', 'Drag the items, or use the arrow buttons, then press Check.'));
      let items = shuffle(card.items);
      // Make sure it doesn't start already solved.
      while (items.length > 1 && items.every((item, i) => item === card.items[i])) items = shuffle(card.items);

      const list = el('ol', 'order-list');
      const live = el('p', 'sr-only');
      live.setAttribute('aria-live', 'polite');
      let dragFrom = -1;
      let checked = false;

      function move(from, to) {
        if (to < 0 || to >= items.length || checked) return;
        const [item] = items.splice(from, 1);
        items.splice(to, 0, item);
        draw();
        live.textContent = `${item} moved to position ${to + 1}`;
        // Keep focus on the same button of the moved item, so you can press it again.
        const again = list.children[to] && list.children[to].querySelector(to < from ? '.move-up' : '.move-down');
        if (again && !again.disabled) again.focus(); else if (list.children[to]) list.children[to].querySelector('button').focus();
      }

      function draw() {
        list.replaceChildren();
        items.forEach((item, i) => {
          const li = el('li', 'order-item');
          li.draggable = !checked;
          li.append(el('span', 'order-grip', '⠿'));
          // Optional colour swatch per item, like the wire colours in a pinout.
          if (card.swatches && card.swatches[item]) {
            const sw = el('span', 'order-swatch');
            sw.style.background = card.swatches[item];
            sw.setAttribute('aria-hidden', 'true');
            li.appendChild(sw);
          }
          li.appendChild(el('span', 'order-text', item));
          const up = button('↑', 'icon-btn move-up');
          up.setAttribute('aria-label', `Move "${item}" up`);
          up.disabled = checked || i === 0;
          up.addEventListener('click', () => move(i, i - 1));
          const down = button('↓', 'icon-btn move-down');
          down.setAttribute('aria-label', `Move "${item}" down`);
          down.disabled = checked || i === items.length - 1;
          down.addEventListener('click', () => move(i, i + 1));
          li.append(up, down);
          if (checked) li.classList.add(item === card.items[i] ? 'is-right' : 'is-wrong');

          // Mouse dragging (HTML drag and drop).
          li.addEventListener('dragstart', (e) => { dragFrom = i; li.classList.add('is-dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', item); });
          li.addEventListener('dragend', () => li.classList.remove('is-dragging'));
          li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('is-over'); });
          li.addEventListener('dragleave', () => li.classList.remove('is-over'));
          li.addEventListener('drop', (e) => { e.preventDefault(); if (dragFrom >= 0) move(dragFrom, i); dragFrom = -1; });
          list.appendChild(li);
        });
      }

      const check = button('Check', 'btn');
      check.addEventListener('click', () => {
        if (checked) return;
        checked = true;
        check.disabled = true;
        draw();
        const right = items.every((item, i) => item === card.items[i]);
        const answer = right ? null : 'The right order: ' + card.items.map((item, i) => `${i + 1}. ${item}`).join('  ');
        panel.insertBefore(feedback(right, card.explain, answer), panel.lastChild);
        answered(right ? 1 : 0);
      });

      draw();
      panel.append(list, live, check);
    }

    // ---------- Matching: pick the right option for each item ----------
    function match(panel, card, answered) {
      panel.appendChild(el('h3', null, card.prompt));
      const table = el('div', 'match-list');
      const rows = shuffle(card.pairs).map((pair, i) => {
        const row = el('div', 'match-row');
        const id = `match-${index}-${i}`;
        const label = el('label', 'match-item', pair.item);
        label.htmlFor = id;
        const select = el('select');
        select.id = id;
        select.appendChild(el('option', null, 'Choose…')).value = '';
        for (const option of card.options) select.appendChild(el('option', null, option)).value = option;
        const result = el('span', 'match-result');
        row.append(label, select, result);
        table.appendChild(row);
        return { pair, row, select, result };
      });

      const check = button('Check', 'btn');
      check.addEventListener('click', () => {
        let right = 0;
        for (const r of rows) {
          r.select.disabled = true;
          const ok = r.select.value === r.pair.answer;
          if (ok) right++;
          r.row.classList.add(ok ? 'is-right' : 'is-wrong');
          r.result.textContent = ok ? '✓' : `✗ ${r.pair.answer}`;
          r.result.setAttribute('aria-label', ok ? 'correct' : `incorrect, the answer is ${r.pair.answer}`);
        }
        check.disabled = true;
        const box = feedback(right === rows.length, card.explain, `${right} of ${rows.length} matched correctly.`);
        panel.insertBefore(box, panel.lastChild);
        answered(right);
      });
      panel.append(table, check);
    }

    // ---------- Scene challenge: click a device or link in the network scene ----------
    function scene(panel, card, answered) {
      const { c } = card;
      const wantLink = Boolean(c.answer.link);
      panel.appendChild(el('h3', null, c.prompt));
      panel.appendChild(el('p', 'muted', wantLink ? 'Click a link (a line between devices), or Tab to it and press Enter.' : 'Click a device, or Tab to it and press Enter.'));
      const holder = el('div', 'practice-scene');
      panel.appendChild(holder);
      let done = false;

      const choose = (id) => {
        if (done) return;
        done = true;
        const target = c.answer.link || c.answer.device;
        const right = id === target;
        s.setStatus(target, 'right');
        if (!right) s.setStatus(id, 'wrong');
        s.setFocus([target]);
        panel.insertBefore(feedback(right, c.explain), panel.lastChild);
        answered(right ? 1 : 0);
      };

      const s = StudyScene.create(holder, card.def, {
        devicesClickable: !wantLink,
        linksClickable: wantLink,
        onDeviceClick: (d) => choose(d.id),
        onLinkClick: (l) => choose(l.id),
      });
      s.setFocus([]);
      cleanup = () => s.destroy();
    }

    // ---------- Flashcards: term on the front, definition on the back ----------
    function flash(panel, card, answered) {
      panel.appendChild(el('h3', null, 'Flashcards'));
      panel.appendChild(el('p', 'muted', 'Press the card to flip it. These aren\'t scored.'));
      let at = 0;
      let flipped = false;
      const front = el('button', 'flashcard');
      front.type = 'button';
      const side = el('span', 'flashcard-side');
      const text = el('span', 'flashcard-text');
      front.append(side, text);
      const nav = el('div', 'flash-nav');
      const prev = button('← Previous', 'btn');
      const count = el('span', 'muted');
      const nextCard = button('Next card →', 'btn');
      nav.append(prev, count, nextCard);

      function draw() {
        const fc = card.deck[at];
        side.textContent = flipped ? 'Definition' : 'Term';
        text.textContent = flipped ? fc.back : fc.front;
        front.setAttribute('aria-label', `${flipped ? 'Definition' : 'Term'}: ${text.textContent}. Press to flip.`);
        front.classList.toggle('is-flipped', flipped);
        count.textContent = `${at + 1} of ${card.deck.length}`;
        prev.disabled = at === 0;
        nextCard.disabled = at === card.deck.length - 1;
        if (at === card.deck.length - 1) answered(0); // seen them all: unlock the results button
      }
      front.addEventListener('click', () => { flipped = !flipped; draw(); });
      prev.addEventListener('click', () => { at--; flipped = false; draw(); });
      nextCard.addEventListener('click', () => { at++; flipped = false; draw(); });
      draw();
      panel.append(front, nav);
    }

    // ---------- Results ----------
    function finish() {
      const percent = total ? Math.round((score / total) * 100) : 100;
      const panel = el('section', 'practice-card practice-results');
      const heading = el('h3', null, `You scored ${score} of ${total} (${percent}%)`);
      const note = opts.resultNote ? opts.resultNote(percent) : percent >= 85 ? 'Exam-ready on this topic. It\'s marked complete in the topic list.'
        : percent >= 60 ? 'Nearly there. It\'s marked complete; a quick look back at Learn mode will help with the ones you missed.'
          : 'It\'s marked complete, but this one is worth another look in Learn mode before trying again.';
      const again = button('Practice again', 'btn btn-primary');
      again.addEventListener('click', () => start(root, data, Object.assign({}, opts, { quietStart: false })));
      const learn = button('Back to Learn', 'btn');
      learn.addEventListener('click', () => opts.onLearn && opts.onLearn());
      const actions = el('div', 'practice-actions');
      actions.append(again, learn);
      panel.append(heading, el('p', null, note), actions);
      body.appendChild(panel);
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      if (opts.onFinish) opts.onFinish(score, total);
    }

    show();
  }

  // =====================================================================================
  // Tabbed practice
  // A topic uses tabs instead of the one-card-at-a-time runner when its data has practice.tabs:
  //   tabs:     [{ id, label, type, source, intro }]
  //             type: 'match' | 'deck' | 'sort' | 'quiz' | 'rules' | 'order' | 'terminal' | 'channels'
  //             source: which list a quiz or order tab uses (default 'quiz' / 'order'). Only the
  //             'quiz' list counts toward the quiz goal.
  //   items:    the rows the match, deck and sort activities draw from, each with an id and tags
  //   filter:   { label, options: [{ label, tag }] }   a dropdown that narrows items to one tag
  //   complete: { quiz: 80, matchModes: ['mode-id', ...], terminal: true }  the goals for finishing
  //             the topic; matchModes and terminal are optional
  // and one section per activity type it uses (see each below).
  // opts.state is what was saved last time ({ quizBest, modes, terminal }); opts.onProgress(state)
  // is called whenever it changes, and app.js decides from it whether the topic is complete.
  // =====================================================================================
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  function tabs(root, data, opts) {
    const p = data.practice;
    const saved = opts.state || {};
    const state = { quizBest: saved.quizBest || 0, modes: (saved.modes || []).slice(), terminal: (saved.terminal || []).slice() };
    let filter = p.filter ? p.filter.options[0] : null;
    let active = 0;
    let cleanup = null; // stops the activity on screen (timers, scenes) when leaving its tab

    // The items the current filter lets through, e.g. only the A+ ports.
    const items = () => p.items.filter((row) => !filter || !filter.tag || (row.tags || []).includes(filter.tag));

    root.replaceChildren();

    // ---------- Goals checklist ----------
    const goals = el('section', 'practice-goals');
    goals.setAttribute('aria-label', 'Goals for completing this topic');

    function goal(met, text, detail) {
      const li = el('li', met ? 'is-met' : null);
      const mark = el('span', 'goal-mark', met ? '✓' : '○');
      mark.setAttribute('aria-hidden', 'true');
      const body = el('span', 'goal-text', text);
      if (detail) body.appendChild(el('span', 'goal-detail', detail));
      li.append(mark, el('span', 'sr-only', met ? 'Done: ' : 'Not done yet: '), body);
      return li;
    }

    function drawGoals() {
      const c = p.complete;
      goals.hidden = !c;
      if (!c) return;
      goals.replaceChildren(el('h3', null, 'To complete this topic'));
      const ul = el('ul');
      ul.appendChild(goal(state.quizBest >= c.quiz, `Score ${c.quiz}% or more on the quiz`,
        state.quizBest ? `Best so far: ${state.quizBest}%` : 'Not tried yet'));
      if (c.matchModes) {
        const done = c.matchModes.filter((m) => state.modes.includes(m));
        const li = goal(done.length === c.matchModes.length, 'Finish one matching round in each mode', `${done.length} of ${c.matchModes.length}`);
        const chips = el('span', 'goal-modes');
        for (const id of c.matchModes) {
          const mode = p.match.modes.find((m) => m.id === id);
          const on = state.modes.includes(id);
          chips.appendChild(el('span', 'goal-chip' + (on ? ' is-met' : ''), (on ? '✓ ' : '') + mode.label));
        }
        li.appendChild(chips);
        ul.appendChild(li);
      }
      if (c.terminal) {
        const all = p.terminal.challenges.map((ch) => ch.id);
        const done = all.filter((id) => state.terminal.includes(id));
        ul.appendChild(goal(done.length === all.length, 'Fix every network in the terminal challenges', `${done.length} of ${all.length}`));
      }
      goals.appendChild(ul);
    }

    // Saves a change: redraws the checklist and tells app.js.
    function report() {
      drawGoals();
      if (opts.onProgress) opts.onProgress({ quizBest: state.quizBest, modes: state.modes.slice(), terminal: state.terminal.slice() });
    }

    // ---------- Tab bar: the tabs, then the filter ----------
    // Tabs follow the usual keyboard pattern: Tab reaches the chosen tab, arrow keys move between tabs.
    const bar = el('div', 'tab-bar');
    const list = el('div', 'tab-list');
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Practice activities');
    const tabButtons = p.tabs.map((t, i) => {
      const b = el('button', 'tab', t.label);
      b.type = 'button';
      b.id = `ptab-${t.id}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'ptab-panel');
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        const moves = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: p.tabs.length - 1 };
        if (!(e.key in moves)) return;
        e.preventDefault();
        const to = (moves[e.key] + p.tabs.length) % p.tabs.length;
        select(to);
        tabButtons[to].focus();
      });
      list.appendChild(b);
      return b;
    });
    bar.appendChild(list);

    if (p.filter) {
      const label = el('label', 'tab-filter');
      label.appendChild(el('span', null, p.filter.label));
      const filterSelect = el('select');
      p.filter.options.forEach((o, i) => { filterSelect.appendChild(el('option', null, o.label)).value = String(i); });
      // A new filter restarts the open activity with the new set of items.
      filterSelect.addEventListener('change', () => { filter = p.filter.options[Number(filterSelect.value)]; select(active); });
      label.appendChild(filterSelect);
      bar.appendChild(label);
    }

    const panel = el('div', 'tab-panel');
    panel.id = 'ptab-panel';
    panel.setAttribute('role', 'tabpanel');
    root.append(goals, bar, panel);

    const ACTIVITIES = {
      match: matchTab, deck: deckTab, sort: sortTab, quiz: quizTab, rules: rulesTab,
      order: orderTab, terminal: terminalTab, channels: channelsTab,
    };

    function select(i) {
      if (cleanup) { cleanup(); cleanup = null; }
      active = i;
      tabButtons.forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tabButtons[i].id);
      panel.replaceChildren();
      const tab = p.tabs[i];
      if (tab.intro) panel.appendChild(el('p', 'muted tab-intro', tab.intro));
      cleanup = ACTIVITIES[tab.type](panel, tab) || null;
    }

    // ---------- Matching game (match.js) ----------
    // practice.match: { roundSize: [6, 8], modes: [{ id, label, term(row), answer(row), say(pair), items }] }
    // Each mode turns the filtered items into term/answer pairs. A pair's id is its row's id, so a
    // missed port is remembered across every mode and the flashcards. A mode with its own items
    // (like transceivers, when the topic's items are Ethernet standards) uses those instead.
    function matchTab(holder) {
      const modes = p.match.modes.map((m) => ({
        id: m.id,
        label: m.label,
        say: m.say,
        pairs: () => (m.items || items()).map((row) => ({ id: row.id, term: m.term(row), answer: m.answer(row), row })),
      }));
      const game = StudyMatch.create(holder, {
        topic: data.id,
        modes,
        roundSize: p.match.roundSize,
        onRoundComplete: (result) => {
          if (!state.modes.includes(result.mode)) { state.modes.push(result.mode); report(); }
        },
      });
      return () => game.destroy();
    }

    // ---------- Flashcards with "Got it" and "Review again" ----------
    // practice.deck: { faces: [{ id, label, front(row) }], back(row) => [{ label, text }] }
    // The visitor picks which face is on the front. "Review again" puts the card back a few cards
    // later and marks it missed (shared with the matching game); "Got it" takes it out of the deck.
    // practice.deck: 'terms' builds the deck from the topic's key terms (term on one side,
    // definition on the other), so every term gets a flashcard without writing them twice.
    function deckTab(holder) {
      const d = p.deck === 'terms' ? termsDeck() : p.deck;
      const rowsFor = () => (d.rows ? d.rows : items());
      const memory = StudyMemory.forTopic(data.id);
      let face = d.faces[0];
      let queue = [];
      let flipped = false;
      let got = 0;
      let again = 0;

      const top = el('div', 'deck-top');
      const faceLabel = el('label', 'deck-face');
      faceLabel.appendChild(el('span', null, 'Front of card'));
      const faceSelect = el('select');
      d.faces.forEach((f, i) => { faceSelect.appendChild(el('option', null, f.label)).value = String(i); });
      faceSelect.addEventListener('change', () => { face = d.faces[Number(faceSelect.value)]; restart(); });
      faceLabel.appendChild(faceSelect);
      const count = el('p', 'deck-count');
      count.setAttribute('aria-live', 'polite');
      top.append(faceLabel, count);

      const card = el('button', 'flashcard deck-card');
      card.type = 'button';
      const side = el('span', 'flashcard-side');
      const text = el('span', 'flashcard-text');
      card.append(side, text);
      card.addEventListener('click', () => { flipped = !flipped; draw(); });

      const actions = el('div', 'deck-actions');
      const reviewBtn = button('Review again', 'btn');
      const gotBtn = button('Got it', 'btn btn-primary');
      actions.append(reviewBtn, gotBtn);
      const done = el('div', 'deck-done');
      holder.append(top, card, actions, done);

      // Cards being relearned come first, then the rest, each group shuffled.
      function restart() {
        const rows = rowsFor();
        queue = shuffle(rows.filter((r) => memory.isMissed(r.id))).concat(shuffle(rows.filter((r) => !memory.isMissed(r.id))));
        got = 0;
        again = 0;
        flipped = false;
        draw();
      }

      function draw() {
        const row = queue[0];
        card.hidden = actions.hidden = !row;
        done.hidden = Boolean(row);
        count.textContent = `${queue.length} card${queue.length === 1 ? '' : 's'} left · ${got} got · ${again} to review again`;
        if (!row) {
          done.replaceChildren(el('h3', null, 'Deck finished'), el('p', null, `You went through all ${got} cards.${again ? ` ${again} needed another look; they'll come up first next time and more often in the matching game until you get them 3 times in a row.` : ''}`));
          const restartBtn = button('Start over', 'btn btn-primary');
          restartBtn.addEventListener('click', () => { restart(); card.focus(); });
          done.appendChild(restartBtn);
          return;
        }
        card.classList.toggle('is-flipped', flipped);
        side.textContent = flipped ? 'Answer' : face.label;
        text.replaceChildren();
        if (!flipped) {
          text.textContent = face.front(row);
        } else {
          for (const line of d.back(row).filter((l) => l.face !== face.id)) {
            const span = el('span', 'flash-line');
            span.append(el('span', 'flash-label', line.label + ': '), document.createTextNode(line.text));
            text.appendChild(span);
          }
        }
        card.setAttribute('aria-label', `${side.textContent}: ${text.textContent}. ${flipped ? 'Press to see the front.' : 'Press to flip.'}`);
        if (memory.isMissed(row.id)) count.textContent += ' · this one was missed before';
      }

      gotBtn.addEventListener('click', () => {
        const row = queue.shift();
        memory.hit(row.id);
        got++;
        flipped = false;
        draw();
        (queue.length ? card : done.querySelector('button')).focus();
      });
      reviewBtn.addEventListener('click', () => {
        const row = queue.shift();
        memory.miss(row.id);
        again++;
        queue.splice(Math.min(3, queue.length), 0, row); // back in, three cards later
        flipped = false;
        draw();
        card.focus();
      });

      restart();
    }

    // The key terms as a deck. Ids start with "term:" so they never clash with item ids.
    function termsDeck() {
      return {
        rows: (data.terms || []).map((t) => ({ id: `term:${t.term}`, term: t.term, def: t.def })),
        faces: [
          { id: 'term', label: 'Term', front: (row) => row.term },
          { id: 'def', label: 'Definition', front: (row) => row.def },
        ],
        back: (row) => [
          { label: 'Term', text: row.term, face: 'term' },
          { label: 'Definition', text: row.def, face: 'def' },
        ],
      };
    }

    // ---------- Speed sort: TCP, UDP or both? ----------
    // practice.sort: { rounds: 10, options: ['TCP', 'UDP', 'Both'], name(row), hint(row), answer(row), explain(row) }
    //   question: what the answer buttons are asking, for screen readers (default 'Which transport does it use?')
    //   Options should start with different letters: the first letter is the keyboard shortcut.
    //   noun: what the rows are, for the results line (default 'protocols')
    //   mix: 'even' takes turns between the answers, so each comes up about equally often.
    // Without mix, most rounds are options[0] (most protocols use TCP) with 3 to 5 others mixed in.
    // Keyboard: the answer buttons, or the first letter of each answer (T, U, B).
    function sortTab(holder) {
      const s = p.sort;
      let rounds = [];
      let at = 0;
      let score = 0;
      let started = 0;
      let answered = false;
      const box = el('div', 'sort');
      holder.appendChild(box);

      function restart() {
        const rows = items();
        if (s.mix === 'even') {
          const groups = s.options.map((o) => shuffle(rows.filter((r) => s.answer(r) === o)));
          const picked = [];
          for (let i = 0; picked.length < Math.min(s.rounds, rows.length); i++) {
            const g = groups[i % groups.length];
            if (g.length) picked.push(g.pop());
          }
          rounds = shuffle(picked);
        } else {
          const other = shuffle(rows.filter((r) => s.answer(r) !== s.options[0]));
          const main = shuffle(rows.filter((r) => s.answer(r) === s.options[0]));
          const mix = other.slice(0, Math.min(other.length, 3 + Math.floor(Math.random() * 3)));
          rounds = shuffle(mix.concat(main).slice(0, s.rounds));
        }
        at = 0;
        score = 0;
        started = Date.now();
        show();
      }

      function show() {
        box.replaceChildren();
        answered = false;
        if (at >= rounds.length) return results();
        const row = rounds[at];
        const head = el('div', 'sort-head');
        head.append(el('span', null, `Round ${at + 1} of ${rounds.length}`), el('span', 'sort-score', `Score ${score}`));
        const prompt = el('h3', 'sort-prompt');
        prompt.append(el('span', 'sort-name', s.name(row)), el('span', 'sort-hint', s.hint(row)));
        prompt.tabIndex = -1;
        const choices = el('div', 'sort-choices');
        choices.setAttribute('role', 'group');
        choices.setAttribute('aria-label', s.question || 'Which transport does it use?');
        const buttons = s.options.map((option) => {
          const b = button(option, 'choice sort-choice');
          b.setAttribute('aria-keyshortcuts', option[0]);
          b.addEventListener('click', () => choose(option, buttons));
          choices.appendChild(b);
          return b;
        });
        box.append(head, prompt, choices, el('p', 'muted sort-keys', `Keys: ${s.options.map((o) => o[0]).join(', ')}`));
        prompt.focus({ preventScroll: true });
      }

      function choose(option, buttons) {
        if (answered) return;
        answered = true;
        const row = rounds[at];
        const right = s.answer(row);
        buttons.forEach((b, i) => {
          b.setAttribute('aria-disabled', 'true');
          if (s.options[i] === right) b.classList.add('is-right');
          else if (s.options[i] === option) b.classList.add('is-wrong');
        });
        const ok = option === right;
        if (ok) score++;
        box.querySelector('.sort-score').textContent = `Score ${score}`;
        const next = button(at === rounds.length - 1 ? 'See results' : 'Next', 'btn btn-primary practice-next');
        next.addEventListener('click', () => { at++; show(); });
        box.append(feedback(ok, s.explain(row), ok ? null : `It's ${right}.`), next);
        next.focus({ preventScroll: true });
      }

      function results() {
        const seconds = Math.round((Date.now() - started) / 1000);
        const heading = el('h3', null, `You sorted ${score} of ${rounds.length} correctly`);
        heading.tabIndex = -1;
        const again = button('Play again', 'btn btn-primary');
        again.addEventListener('click', restart);
        box.append(heading, el('p', null, `Time: ${clock(seconds)}. Each game picks a new mix of ${s.noun || 'protocols'}.`), again);
        heading.focus({ preventScroll: true });
      }

      // Letter keys answer while the sort is on screen and nothing else (like the filter) is being typed in.
      const onKey = (e) => {
        if (answered || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea')) return;
        const i = s.options.findIndex((o) => o[0].toLowerCase() === e.key.toLowerCase());
        const buttons = box.querySelectorAll('.sort-choice');
        if (i >= 0 && buttons[i]) { e.preventDefault(); buttons[i].click(); }
      };
      holder.addEventListener('keydown', onKey);
      restart();
      return () => holder.removeEventListener('keydown', onKey);
    }

    // ---------- Exam-style quiz (the same runner as other topics) ----------
    // practice.quiz: [{ q, choices, answer, explain }], asked in a new order each time.
    // A tab with source: 'whereQuiz' asks practice.whereQuiz instead; only practice.quiz counts toward the goal.
    function quizTab(holder, tab) {
      const source = (tab && tab.source) || 'quiz';
      const counts = source === 'quiz';
      const goalPct = p.complete ? p.complete.quiz : 0;
      const run = () => start(holder, { practice: { quiz: shuffle(p[source]) } }, {
        quietStart: true,
        onLearn: opts.onLearn,
        onFinish: (score, total) => {
          const percent = Math.round((score / total) * 100);
          if (counts && percent > state.quizBest) { state.quizBest = percent; report(); }
        },
        resultNote: (percent) => (!counts ? 'Extra practice: this one doesn\'t count toward completing the topic.'
          : percent >= goalPct
            ? `That meets the ${goalPct}% quiz goal for this topic.`
            : `The goal is ${goalPct}%. Read the explanations for the ones you missed, then try again; the questions come in a new order.`),
      });
      run();
    }

    // ---------- Put in order (reuses the one-card runner) ----------
    // practice.order (or the tab's source): { prompt, items, explain, swatches }
    function orderTab(holder, tab) {
      start(holder, { practice: { order: p[(tab && tab.source) || 'order'] } }, {
        quietStart: true,
        onLearn: opts.onLearn,
        resultNote: (percent) => (percent === 100 ? 'All in the right order.' : 'Not quite: check the right order above, then try again.'),
      });
    }

    // ---------- Firewall rules challenge ----------
    // practice.rules: {
    //   scene: a scene with a client, a firewall and a server; ids named by client, firewall, server
    //   options: [{ port: '443', name: 'HTTPS', why: 'what it is, for explaining an extra port' }]
    //   scenarios: [{ goal, allow: ['443', '22'], tests: ['80', '23'] }]
    // }
    // The visitor turns on the ports to allow and presses Test. A packet for each port in the goal,
    // each test port and each extra port they chose then crosses the firewall: allowed ones reach the
    // server, the rest are dropped.
    function rulesTab(holder) {
      const r = p.rules;
      let at = 0;
      let score = 0;
      let scene = null;
      let alive = true; // false once the visitor leaves the tab, so a running test stops talking
      const box = el('div', 'rules');
      holder.appendChild(box);
      const optionFor = (port) => r.options.find((o) => o.port === port) || { port, name: '', why: '' };
      const nameOf = (port) => `port ${port}${optionFor(port).name ? ` (${optionFor(port).name})` : ''}`;

      function drawScene(holderEl, chosen) {
        if (scene) scene.destroy();
        // A copy of the scene with the current rules written over the firewall.
        const def = Object.assign({}, r.scene, {
          labels: (r.scene.labels || []).concat({
            id: 'rules-text', type: 'code', near: r.firewall, dy: -78,
            text: chosen.length ? `allow ${chosen.join(', ')} · deny the rest` : 'deny everything',
          }),
        });
        scene = StudyScene.create(holderEl, def, { devicesClickable: false });
        scene.setFocus([]);
      }

      function show() {
        box.replaceChildren();
        if (at >= r.scenarios.length) return results();
        const sc = r.scenarios[at];
        const chosen = new Set();
        const head = el('div', 'sort-head');
        head.append(el('span', null, `Scenario ${at + 1} of ${r.scenarios.length}`), el('span', 'sort-score', `Score ${score}`));
        const goalText = el('h3', null, `Goal: ${sc.goal}`);
        goalText.tabIndex = -1;
        const help = el('p', 'muted', 'Turn on the ports the firewall should allow, then press Test rules. Anything you don\'t allow is denied.');
        const grid = el('div', 'rule-grid');
        grid.setAttribute('role', 'group');
        grid.setAttribute('aria-label', 'Ports to allow');
        const ruleButtons = r.options.map((o) => {
          const b = el('button', 'rule-btn');
          b.type = 'button';
          b.setAttribute('aria-pressed', 'false');
          b.append(el('span', 'rule-port', o.port), el('span', 'rule-name', o.name));
          b.setAttribute('aria-label', `Allow port ${o.port}, ${o.name}`);
          b.addEventListener('click', () => {
            if (b.getAttribute('aria-disabled') === 'true') return;
            const on = !chosen.has(o.port);
            if (on) chosen.add(o.port); else chosen.delete(o.port);
            b.setAttribute('aria-pressed', String(on));
            drawScene(sceneBox, sorted());
          });
          grid.appendChild(b);
          return b;
        });
        const sorted = () => [...chosen].sort((a, b) => Number(a) - Number(b));
        const testBtn = button('Test rules', 'btn btn-primary');
        const sceneBox = el('div', 'practice-scene rules-scene');
        const log = el('ul', 'rules-log');
        log.setAttribute('aria-live', 'polite');
        log.setAttribute('aria-label', 'Test results');
        box.append(head, goalText, help, grid, testBtn, sceneBox, log);
        drawScene(sceneBox, []);
        goalText.focus({ preventScroll: true });

        testBtn.addEventListener('click', async () => {
          testBtn.disabled = true;
          ruleButtons.forEach((b) => b.setAttribute('aria-disabled', 'true'));
          const allowed = sorted();
          drawScene(sceneBox, allowed);
          // Ports to try: the goal's, the scenario's tests, then any extra ones the visitor allowed.
          const tries = [...new Set(sc.allow.concat(sc.tests, allowed))];
          for (const port of tries) {
            const pass = chosen.has(port);
            const needed = sc.allow.includes(port);
            scene.setStatus(r.firewall, null);
            await scene.packet({
              path: pass ? [r.client, r.firewall, r.server] : [r.client, r.firewall],
              label: `Port ${port}`,
              color: pass ? 'green' : 'red',
              drop: !pass,
            });
            if (!alive) return;
            scene.setStatus(r.firewall, pass ? 'ok' : 'bad');
            const ok = pass === needed;
            const li = el('li', ok ? 'is-right' : 'is-wrong');
            li.append(el('span', 'rules-mark', ok ? '✓' : '✗'),
              el('span', null, `${nameOf(port)}: ${pass ? 'allowed' : 'dropped'}${needed ? (pass ? ', and the goal needs it.' : ', but the goal needs it.') : (pass ? ', but the goal didn\'t ask for it.' : ', as it should be.')}`));
            log.appendChild(li);
            await wait(reduceMotion() ? 400 : 650);
            if (!alive) return;
          }

          // The verdict, with an explanation of every missing or extra port.
          const missing = sc.allow.filter((port) => !chosen.has(port));
          const extra = allowed.filter((port) => !sc.allow.includes(port));
          const right = !missing.length && !extra.length;
          if (right) score++;
          head.querySelector('.sort-score').textContent = `Score ${score}`;
          const lines = [];
          for (const port of missing) lines.push(`Missing ${nameOf(port)}: ${optionFor(port).why}`);
          for (const port of extra) lines.push(`Extra ${nameOf(port)} was opened: ${optionFor(port).why} Every open port is another way in, so only open what the goal needs.`);
          const fb = feedback(right, right ? `Exactly the ports the goal needs: ${sc.allow.map(nameOf).join(' and ')}.` : null);
          for (const line of lines) fb.appendChild(el('p', null, line));
          const next = button(at === r.scenarios.length - 1 ? 'See results' : 'Next scenario', 'btn btn-primary practice-next');
          next.addEventListener('click', () => { at++; show(); });
          box.append(fb, next);
          next.focus({ preventScroll: true });
        });
      }

      function results() {
        if (scene) { scene.destroy(); scene = null; }
        const heading = el('h3', null, `You set up ${score} of ${r.scenarios.length} firewalls exactly right`);
        heading.tabIndex = -1;
        const again = button('Play again', 'btn btn-primary');
        again.addEventListener('click', () => { at = 0; score = 0; show(); });
        box.append(heading, el('p', null, 'The safest rule set allows exactly what\'s needed and nothing more.'), again);
        heading.focus({ preventScroll: true });
      }

      show();
      return () => { alive = false; if (scene) scene.destroy(); };
    }

    // ---------- Terminal challenges: fix the network by typing commands ----------
    // practice.terminal: { challenges: [{
    //   id, title, goal,
    //   network: { devices: { id: device } }   (see routing.js), copied fresh for every attempt
    //   device: 'r1', start: 'priv' | 'config' the device whose terminal the visitor gets
    //   scene: a scene whose device ids match the network's
    //   tests: [{ from: 'pc1', to: '10.2.0.10', label: 'PC1 → Server' }]  pings that must all work
    //   target: '10.2.0.0/24'                   the network the fix is about, for smarter hints
    //   hints: ['...'], answer: 'ip route ...'  shown when asked for
    //   verify: (net, StudyRouting) => [{ ok, text }]  optional extra checks, like "the AD is above 110"
    //   explain: shown when it's fixed
    // }] }
    // After every change to a route the network is tested again; once every test passes, the
    // packets are animated getting through and the challenge is marked done.
    function terminalTab(holder) {
      const R = window.StudyRouting;
      const list = p.terminal.challenges;
      let at = Math.max(0, list.findIndex((c) => !state.terminal.includes(c.id)));
      let scene = null;
      let term = null;
      let alive = true;
      let token = 0; // bumped to stop an animation that's no longer wanted
      const box = el('div', 'termch');
      holder.appendChild(box);

      function show() {
        if (scene) scene.destroy();
        if (term) term.destroy();
        token++;
        box.replaceChildren();
        const ch = list[at];
        const net = JSON.parse(JSON.stringify(ch.network)); // a fresh copy: mistakes don't carry over
        const dev = net.devices[ch.device];
        let hintAt = 0;
        let solved = false;

        // Challenge picker: jump to any challenge; finished ones are ticked.
        const nav = el('div', 'termch-nav');
        nav.setAttribute('role', 'group');
        nav.setAttribute('aria-label', 'Challenges');
        list.forEach((c, i) => {
          const done = state.terminal.includes(c.id);
          const b = el('button', 'chip', `${done ? '✓ ' : ''}${i + 1}. ${c.title}`);
          b.type = 'button';
          b.setAttribute('aria-pressed', String(i === at));
          b.addEventListener('click', () => { at = i; show(); });
          nav.appendChild(b);
        });
        const heading = el('h3', null, ch.title);
        heading.tabIndex = -1;
        const goalText = el('p', 'termch-goal');
        goalText.append(el('strong', null, 'Goal: '), document.createTextNode(ch.goal));
        const sceneBox = el('div', 'practice-scene termch-scene');
        const results = el('ul', 'rules-log termch-tests');
        results.setAttribute('aria-label', 'Network tests');
        const termBox = el('div');
        const actions = el('div', 'practice-actions');
        const testBtn = button('Test the network', 'btn');
        const hintBtn = button('Hint', 'btn');
        const answerBtn = button('Show the answer', 'btn');
        actions.append(testBtn, hintBtn, answerBtn);
        const feedbackBox = el('div');
        box.append(nav, heading, goalText, sceneBox, results, termBox, actions, feedbackBox);
        scene = StudyScene.create(sceneBox, ch.scene, { devicesClickable: false });
        scene.setFocus([]);

        // Runs every test ping, plus the challenge's own checks (verify), and shows the results.
        // Returns true if they all pass.
        function runTests(animate) {
          const outcomes = ch.tests.map((t) => ({ t, r: R.ping(net, t.from, t.to) }));
          results.replaceChildren();
          for (const { t, r } of outcomes) {
            const li = el('li', r.ok ? 'is-right' : 'is-wrong');
            li.append(el('span', 'rules-mark', r.ok ? '✓' : '✗'), el('span', null, `${t.label}: ${r.ok ? 'reply received' : r.reason}`));
            results.appendChild(li);
          }
          // verify(net, R) returns [{ ok, text }]: checks a ping can't make, like a route's AD.
          const checks = ch.verify ? ch.verify(net, R) : [];
          for (const c of checks) {
            const li = el('li', c.ok ? 'is-right' : 'is-wrong');
            li.append(el('span', 'rules-mark', c.ok ? '✓' : '✗'), el('span', null, c.text));
            results.appendChild(li);
          }
          if (animate) play(outcomes[0]);
          return outcomes.every((o) => o.r.ok) && checks.every((c) => c.ok);
        }

        // Animates the first test: there and back if it works, up to where it's dropped if not.
        async function play({ r }) {
          const mine = ++token;
          scene.clearStatus();
          const there = r.there;
          await scene.packet({ path: there.path, label: 'ping', color: there.ok ? 'green' : 'red', drop: !there.ok });
          if (mine !== token || !alive) return;
          if (!there.ok) { scene.setStatus(there.at, 'bad'); return; }
          if (r.back) {
            await scene.packet({ path: r.back.path, label: 'reply', color: r.back.ok ? 'green' : 'red', drop: !r.back.ok });
            if (mine !== token || !alive) return;
            scene.setStatus(r.back.ok ? ch.tests[0].from : r.back.at, r.back.ok ? 'ok' : 'bad');
          }
        }

        // A specific hint about the route just added, when the tests still fail.
        function routeHint(added) {
          if (!ch.target || !added) return null;
          const [tNet, tPre] = ch.target.split('/');
          const tp = Number(tPre);
          const net = R.ipToInt(added.net);
          const dest = R.ipToInt(ch.tests[0].to);
          if (added.prefix === 0) return null;
          if (!R.contains(R.netOf(net, added.prefix), added.prefix, dest)) {
            if (added.net === tNet && added.prefix > tp) {
              return `the mask doesn't match a /${tp}: ${R.intToIp(R.maskOf(added.prefix))} is a /${added.prefix}, which leaves out ${ch.tests[0].to}. A /${tp} is ${R.intToIp(R.maskOf(tp))}.`;
            }
            return `your route covers ${added.net}/${added.prefix}, but the destination ${ch.tests[0].to} isn't inside it. The network to reach is ${ch.target}.`;
          }
          return null;
        }

        const shell = R.shell(dev, net, {
          start: ch.start,
          onChange: (change) => {
            if (solved) return;
            const okNow = runTests(true);
            if (okNow) return win(change.added);
            const h = routeHint(change.added);
            if (h) setTimeout(() => term.print({ text: `Hint: ${h}`, kind: 'hint' }), 0);
          },
        });
        term = StudyTerminal.create(termBox, {
          label: `${dev.name} terminal`,
          prompt: shell.prompt,
          handle: shell.handle,
          welcome: [`Connected to ${dev.name}. Type ? for the commands this simulator knows.`],
        });

        function win(added) {
          solved = true;
          if (!state.terminal.includes(ch.id)) { state.terminal.push(ch.id); report(); }
          const extra = [];
          if (added && ch.target) {
            const tp = Number(ch.target.split('/')[1]);
            if (added.prefix < tp) extra.push(`It works, though your route (${added.net}/${added.prefix}) covers more than ${ch.target}. On the exam, match the network exactly.`);
          }
          const fb = feedback(true, ch.explain || null);
          for (const line of extra) fb.appendChild(el('p', null, line));
          feedbackBox.replaceChildren(fb);
          // After the command's own output, which the terminal prints once the command returns.
          setTimeout(() => term.print({ text: '✓ Network fixed: every test gets a reply.', kind: 'ok' }), 0);
          if (at < list.length - 1) {
            const next = button('Next challenge', 'btn btn-primary practice-next');
            next.addEventListener('click', () => { at++; show(); });
            feedbackBox.appendChild(next);
          }
        }

        testBtn.addEventListener('click', () => { if (runTests(true) && !solved) win(null); });
        hintBtn.addEventListener('click', () => {
          const hints = ch.hints || [];
          term.print({ text: `Hint ${Math.min(hintAt + 1, hints.length)} of ${hints.length}: ${hints[Math.min(hintAt, hints.length - 1)]}`, kind: 'hint' });
          hintAt++;
          term.focus();
        });
        answerBtn.addEventListener('click', () => {
          term.print({ text: `One answer: ${ch.answer}`, kind: 'hint' });
          term.focus();
        });

        runTests(true); // show what's broken before anything is typed
        heading.focus({ preventScroll: true });
      }

      show();
      return () => { alive = false; token++; if (scene) scene.destroy(); if (term) term.destroy(); };
    }

    // ---------- Channel planning on a floor plan ----------
    // practice.channels: { scenarios: [{ goal, plan: { size: [w, h], rooms: [[x, y, w, h], ...] },
    //   aps: [{ id, name, x, y }], neighbors: [['ap1', 'ap2'], ...] }] }
    // Neighbouring access points hear each other, so their channels must be at least 5 apart.
    function channelsTab(holder) {
      const c = p.channels;
      let at = 0;
      let score = 0;
      const box = el('div', 'chplan');
      holder.appendChild(box);
      const COLORS = ['#60a5fa', '#4ade80', '#f5b544', '#a78bfa', '#f472b6', '#2dd4bf', '#fb923c', '#facc15', '#c084fc', '#38bdf8', '#a3e635'];
      const clash = (a, b) => Math.abs(a - b) < 5;

      function show() {
        box.replaceChildren();
        if (at >= c.scenarios.length) return results();
        const sc = c.scenarios[at];
        const pick = Object.fromEntries(sc.aps.map((ap) => [ap.id, null]));
        const head = el('div', 'sort-head');
        head.append(el('span', null, `Floor ${at + 1} of ${c.scenarios.length}`), el('span', 'sort-score', `Score ${score}`));
        const h = el('h3', null, sc.goal);
        h.tabIndex = -1;

        const [w, hgt] = sc.plan.size;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${hgt}`);
        svg.setAttribute('class', 'chplan-svg');
        svg.setAttribute('aria-hidden', 'true');

        // One channel picker per access point.
        const pickers = el('div', 'chplan-pickers');
        const selects = sc.aps.map((ap) => {
          const label = el('label', 'chplan-pick');
          label.appendChild(el('span', null, ap.name));
          const s = el('select');
          s.appendChild(el('option', null, 'Channel…')).value = '';
          for (let ch = 1; ch <= 11; ch++) s.appendChild(el('option', null, `Channel ${ch}`)).value = String(ch);
          s.addEventListener('change', () => { pick[ap.id] = s.value ? Number(s.value) : null; draw(); });
          label.appendChild(s);
          pickers.appendChild(label);
          return s;
        });

        const check = button('Check plan', 'btn btn-primary');
        const out = el('div');
        box.append(head, h, el('p', 'muted', 'Choose a 2.4 GHz channel for each access point. Lines join access points close enough to hear each other.'), svg, pickers, check, out);
        h.focus({ preventScroll: true });

        // The floor plan: rooms, then each AP with its coverage, then lines between neighbours.
        function draw(checked) {
          svg.replaceChildren();
          const make = (tag, attrs) => {
            const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
            for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
            svg.appendChild(n);
            return n;
          };
          for (const [x, y, rw, rh] of sc.plan.rooms) make('rect', { x, y, width: rw, height: rh, class: 'chplan-room' });
          for (const ap of sc.aps) {
            const ch = pick[ap.id];
            make('circle', { cx: ap.x, cy: ap.y, r: sc.range || 150, class: 'chplan-cover', fill: ch ? COLORS[ch - 1] : '#71717a' });
          }
          for (const [a, b] of sc.neighbors) {
            const A = sc.aps.find((x) => x.id === a);
            const B = sc.aps.find((x) => x.id === b);
            const bad = checked && pick[a] && pick[b] && clash(pick[a], pick[b]);
            make('line', { x1: A.x, y1: A.y, x2: B.x, y2: B.y, class: `chplan-link${bad ? ' is-bad' : ''}` });
          }
          for (const ap of sc.aps) {
            make('circle', { cx: ap.x, cy: ap.y, r: 22, class: 'chplan-ap' });
            const t = make('text', { x: ap.x, y: ap.y + 5, class: 'chplan-label' });
            t.textContent = pick[ap.id] ? String(pick[ap.id]) : '?';
            const n = make('text', { x: ap.x, y: ap.y + 42, class: 'chplan-name' });
            n.textContent = ap.name;
          }
        }

        check.addEventListener('click', () => {
          if (sc.aps.some((ap) => !pick[ap.id])) {
            out.replaceChildren(feedback(false, null, 'Pick a channel for every access point first.'));
            return;
          }
          draw(true);
          const bad = sc.neighbors.filter(([a, b]) => clash(pick[a], pick[b]));
          const right = !bad.length;
          if (right) score++;
          check.disabled = true;
          selects.forEach((s) => { s.disabled = true; });
          const name = (id) => sc.aps.find((x) => x.id === id).name;
          const fb = feedback(right, right ? sc.explain : null,
            right ? 'No neighbouring access points share or overlap a channel.'
              : bad.map(([a, b]) => `${name(a)} (channel ${pick[a]}) and ${name(b)} (channel ${pick[b]}) are neighbours less than 5 channels apart, so they interfere.`).join(' '));
          if (!right) fb.appendChild(el('p', null, sc.explain));
          const next = button(at === c.scenarios.length - 1 ? 'See results' : 'Next floor', 'btn btn-primary practice-next');
          next.addEventListener('click', () => { at++; show(); });
          out.replaceChildren(fb, next);
          next.focus({ preventScroll: true });
        });
        draw();
      }

      function results() {
        const heading = el('h3', null, `You planned ${score} of ${c.scenarios.length} floors without interference`);
        heading.tabIndex = -1;
        const again = button('Play again', 'btn btn-primary');
        again.addEventListener('click', () => { at = 0; score = 0; show(); });
        box.append(heading, el('p', null, 'In 2.4 GHz, stick to channels 1, 6 and 11, and give neighbouring access points different ones.'), again);
        heading.focus({ preventScroll: true });
      }

      show();
    }

    drawGoals();
    select(0);
    // app.js calls this when leaving Practice mode or the topic, to stop timers and animations.
    return { destroy() { if (cleanup) cleanup(); cleanup = null; root.replaceChildren(); } };
  }

  window.StudyPractice = { start, tabs };
})();
