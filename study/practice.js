// study/practice.js
// Practice mode: runs a topic's practice activities one at a time, keeps score, and shows the
// result at the end. Everything it asks comes from the topic's data file (data.practice):
//   quiz:       [{ q, choices: [...], answer: index into choices, explain }]
//   order:      { prompt, items: [...in the correct order], explain }
//   match:      { prompt, options: [...], pairs: [{ item, answer }], explain }
//   scene:      { def: a scene definition (leave out to reuse learn.scene),
//                 challenges: [{ prompt, answer: { device: 'id' } or { link: 'id' }, explain }] }
//   flashcards: [{ front, back }]
// Scoring: 1 point per quiz question, 1 for the order (all in the right place), 1 per matched
// pair, 1 per scene challenge. Flashcards aren't scored.
//
// StudyPractice.start(root, data, { onFinish(score, total), onLearn() })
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
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }

    // ---------- Multiple choice ----------
    function quiz(panel, card, answered) {
      const { q } = card;
      panel.appendChild(el('h3', null, q.q));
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
          li.append(el('span', 'order-grip', '⠿'), el('span', 'order-text', item));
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
      const note = percent >= 85 ? 'Exam-ready on this topic. It\'s marked complete in the topic list.'
        : percent >= 60 ? 'Nearly there. It\'s marked complete; a quick look back at Learn mode will help with the ones you missed.'
          : 'It\'s marked complete, but this one is worth another look in Learn mode before trying again.';
      const again = button('Practice again', 'btn btn-primary');
      again.addEventListener('click', () => start(root, data, opts));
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

  window.StudyPractice = { start };
})();
