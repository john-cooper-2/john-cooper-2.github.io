// study/match.js
// Two reusable pieces for Practice mode:
//
// 1. StudyMemory: remembers which items a visitor got wrong, per topic, in the browser.
//    Missed items come up more often until they're answered correctly 3 times in a row.
//      const memory = StudyMemory.forTopic('ports');
//      memory.miss('smtp');   memory.hit('smtp');   memory.weight('smtp')  // 4 while being relearned, else 1
//
// 2. StudyMatch: the matching game. Terms on the left, answers on the right, both shuffled.
//    Click a term, then its answer (or the other way round). A right pair locks together with a
//    green line; a wrong pair flashes red, explains itself in one line, and both items unlock.
//      StudyMatch.create(container, {
//        topic: 'osi-model',                    // used for the missed-item memory
//        modes: [{
//          id: 'layer-pdu',
//          label: 'Layer → PDU',
//          pairs: [{ id: 'l4', term: 'Transport', answer: 'Segment' }, ...],  // or a function returning them
//          say: (pair) => `${pair.term} uses ${pair.answer}`,                // optional: for wrong-answer hints
//        }],
//        roundSize: [6, 8],                     // random number of pairs per round, between these
//        onRoundComplete: (result) => {},       // { mode, pairs, mistakes, seconds, accuracy }
//      });
//    Returns { destroy() }.
// Pairs with the same answer text are never put in the same round, so every round has one right answer per term.
(function () {
  'use strict';

  // ---------- Missed-item memory ----------
  // Stored as { topicId: { itemId: { streak: correct answers in a row since the last miss } } }.
  // Every storage call is wrapped in try/catch: with storage blocked, the game still works.
  const KEY = 'study-missed-v1';
  const STREAK_TO_CLEAR = 3;

  function readAll() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function writeAll(all) {
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* storage blocked */ }
  }

  function forTopic(topic) {
    return {
      isMissed(id) { return Boolean((readAll()[topic] || {})[id]); },
      // How likely an item is to be picked: 4 while it's being relearned, 1 otherwise.
      weight(id) { return this.isMissed(id) ? 4 : 1; },
      miss(id) {
        const all = readAll();
        all[topic] = all[topic] || {};
        all[topic][id] = { streak: 0 };
        writeAll(all);
      },
      hit(id) {
        const all = readAll();
        const item = all[topic] && all[topic][id];
        if (!item) return;
        item.streak++;
        if (item.streak >= STREAK_TO_CLEAR) delete all[topic][id];
        writeAll(all);
      },
      count() { return Object.keys(readAll()[topic] || {}).length; },
    };
  }

  function clearAll() {
    try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
  }

  window.StudyMemory = { forTopic, clearAll };

  // ---------- Helpers ----------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Picks n items, favouring heavier ones, never two with the same term or the same answer.
  function pickRound(pairs, n, weight) {
    let pool = pairs.slice();
    const chosen = [];
    while (chosen.length < n && pool.length) {
      const total = pool.reduce((sum, p) => sum + weight(p.id), 0);
      let r = Math.random() * total;
      let i = 0;
      while (i < pool.length - 1 && (r -= weight(pool[i].id)) > 0) i++;
      const pick = pool[i];
      chosen.push(pick);
      pool = pool.filter((p) => p !== pick && p.answer !== pick.answer && p.term !== pick.term);
    }
    return chosen;
  }

  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  // ---------- The game ----------
  function create(container, opts) {
    const memory = forTopic(opts.topic || 'general');
    const [minSize, maxSize] = opts.roundSize || [6, 8];
    let mode = opts.modes[0];
    let timer = 0;

    const root = el('div', 'match');
    // Top bar: mode picker, timer, mistakes, new round.
    const bar = el('div', 'match-bar');
    const modeLabel = el('label', 'match-mode');
    modeLabel.append(el('span', null, 'Match'));
    const modeSelect = el('select');
    for (const m of opts.modes) modeSelect.appendChild(el('option', null, m.label)).value = m.id;
    modeSelect.addEventListener('change', () => { mode = opts.modes.find((m) => m.id === modeSelect.value); newRound(); });
    modeLabel.appendChild(modeSelect);
    if (opts.modes.length < 2) modeLabel.hidden = true;
    const timeText = el('span', 'match-stat');
    const mistakeText = el('span', 'match-stat');
    const again = el('button', 'btn', 'New round');
    again.type = 'button';
    again.addEventListener('click', () => newRound());
    bar.append(modeLabel, timeText, mistakeText, again);

    const help = el('p', 'muted match-help', 'Pick a term, then its match. Keyboard: Tab to a term and press Enter, then Tab to its answer and press Enter.');
    const board = el('div', 'match-board');
    const status = el('p', 'match-status');
    status.setAttribute('role', 'status');
    const summary = el('div', 'match-summary');
    summary.hidden = true;
    root.append(bar, help, board, status, summary);
    container.appendChild(root);

    // Redraw the connecting lines whenever the board changes size.
    const resize = new ResizeObserver(() => drawLines());
    resize.observe(board);

    let round = null; // the current round's state

    function newRound() {
      clearInterval(timer);
      const pool = typeof mode.pairs === 'function' ? mode.pairs() : mode.pairs;
      const size = Math.min(pool.length, minSize + Math.floor(Math.random() * (maxSize - minSize + 1)));
      const pairs = pickRound(pool, size, (id) => memory.weight(id));
      round = {
        pairs,
        matched: new Set(),       // ids of matched pairs
        missedThisRound: new Set(), // ids answered wrong at least once this round
        mistakes: 0,
        started: Date.now(),
        selected: null,           // { side: 'term' | 'answer', id }
        buttons: { term: new Map(), answer: new Map() },
      };
      status.textContent = '';
      summary.hidden = true;
      board.hidden = false;
      help.hidden = false;
      drawBoard();
      tick();
      timer = setInterval(tick, 1000);
    }

    function tick() {
      const seconds = Math.round((Date.now() - round.started) / 1000);
      timeText.textContent = `Time ${clock(seconds)}`;
      mistakeText.textContent = `Mistakes ${round.mistakes}`;
    }

    function drawBoard() {
      board.replaceChildren();
      const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      lines.setAttribute('class', 'match-lines');
      lines.setAttribute('aria-hidden', 'true');
      const terms = el('ul', 'match-col');
      terms.setAttribute('aria-label', 'Terms');
      const answers = el('ul', 'match-col');
      answers.setAttribute('aria-label', 'Answers');
      for (const pair of shuffle(round.pairs)) terms.appendChild(item('term', pair));
      for (const pair of shuffle(round.pairs)) answers.appendChild(item('answer', pair));
      board.append(terms, lines, answers);
    }

    // One clickable item. Items are buttons, so Tab and Enter work without extra code.
    function item(side, pair) {
      const li = el('li');
      const b = el('button', 'match-item');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.append(el('span', 'match-text', side === 'term' ? pair.term : pair.answer), el('span', 'match-tag'));
      b.addEventListener('click', () => choose(side, pair.id));
      round.buttons[side].set(pair.id, b);
      li.appendChild(b);
      return li;
    }

    function choose(side, id) {
      if (round.matched.has(id)) return;
      const sel = round.selected;
      if (sel && sel.side === side) {
        // Same column: switch the selection (or clear it if it's the same item).
        round.buttons[side].get(sel.id).setAttribute('aria-pressed', 'false');
        round.selected = sel.id === id ? null : { side, id };
        if (round.selected) round.buttons[side].get(id).setAttribute('aria-pressed', 'true');
        return;
      }
      if (!sel) {
        round.selected = { side, id };
        round.buttons[side].get(id).setAttribute('aria-pressed', 'true');
        return;
      }
      // One from each column: check the pair.
      const termId = side === 'term' ? id : sel.id;
      const answerId = side === 'answer' ? id : sel.id;
      round.buttons.term.get(termId).setAttribute('aria-pressed', 'false');
      round.buttons.answer.get(answerId).setAttribute('aria-pressed', 'false');
      round.selected = null;
      check(termId, answerId);
    }

    function check(termId, answerId) {
      const term = round.pairs.find((p) => p.id === termId);
      const owner = round.pairs.find((p) => p.id === answerId); // the pair the chosen answer really belongs to
      const tb = round.buttons.term.get(termId);
      const ab = round.buttons.answer.get(answerId);

      if (termId === answerId) {
        round.matched.add(termId);
        // A pair only counts toward clearing a missed item if it was right first time this round.
        if (!round.missedThisRound.has(termId)) memory.hit(termId);
        for (const [b, partner] of [[tb, term.answer], [ab, term.term]]) {
          b.classList.add('is-matched');
          b.setAttribute('aria-disabled', 'true');
          b.tabIndex = -1;
          b.querySelector('.match-tag').textContent = `✓ matched: ${partner}`;
          b.setAttribute('aria-label', `${b.querySelector('.match-text').textContent}, matched with ${partner}`);
        }
        status.textContent = `✓ ${term.term} → ${term.answer}`;
        drawLines();
        if (round.matched.size === round.pairs.length) finish();
        else focusNext();
        return;
      }

      // Wrong: count it, remember the miss, flash both red, explain, and unlock.
      round.mistakes++;
      round.missedThisRound.add(termId);
      memory.miss(termId);
      tick();
      const say = mode.say || ((p) => `${p.term} goes with ${p.answer}`);
      status.textContent = `✗ ${say(term)}; ${say(owner)}.`;
      for (const b of [tb, ab]) {
        b.classList.remove('is-wrong');
        void b.offsetWidth; // restart the flash if it's already running
        b.classList.add('is-wrong');
        setTimeout(() => b.classList.remove('is-wrong'), 900);
      }
    }

    // After a match, move focus to the next unmatched term, so keyboard play keeps flowing.
    function focusNext() {
      for (const [id, b] of round.buttons.term) {
        if (!round.matched.has(id)) { b.focus(); return; }
      }
    }

    // Green lines from each matched term to its answer. Hidden by CSS on narrow screens,
    // where the columns stack and the "✓ matched" labels show instead.
    function drawLines() {
      if (!round) return;
      const svg = board.querySelector('.match-lines');
      if (!svg) return;
      const box = board.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      svg.replaceChildren();
      for (const id of round.matched) {
        const a = round.buttons.term.get(id).getBoundingClientRect();
        const b = round.buttons.answer.get(id).getBoundingClientRect();
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', a.right - box.left);
        line.setAttribute('y1', a.top + a.height / 2 - box.top);
        line.setAttribute('x2', b.left - box.left);
        line.setAttribute('y2', b.top + b.height / 2 - box.top);
        svg.appendChild(line);
      }
    }

    function finish() {
      clearInterval(timer);
      const seconds = Math.round((Date.now() - round.started) / 1000);
      const pairs = round.pairs.length;
      const accuracy = Math.round((pairs / (pairs + round.mistakes)) * 100);
      summary.replaceChildren();
      const heading = el('h4', null, 'Round complete');
      const play = el('button', 'btn btn-primary', 'Play again');
      play.type = 'button';
      play.addEventListener('click', () => newRound());
      summary.append(
        heading,
        el('p', null, `${pairs} pairs in ${clock(seconds)}, ${round.mistakes} mistake${round.mistakes === 1 ? '' : 's'}: ${accuracy}% accuracy.`),
        play,
      );
      summary.hidden = false;
      play.focus();
      if (opts.onRoundComplete) opts.onRoundComplete({ mode: mode.id, pairs, mistakes: round.mistakes, seconds, accuracy });
    }

    newRound();
    return {
      destroy() {
        clearInterval(timer);
        resize.disconnect();
        root.remove();
      },
    };
  }

  window.StudyMatch = { create };
})();
