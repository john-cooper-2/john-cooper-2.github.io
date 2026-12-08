// study/exam.js
// The practice exam (study.html#exam). It draws 90 questions from the quiz questions of every topic
// tagged with the chosen exam (or every topic, for "All topics"), preferring questions the visitor
// hasn't been given before, so repeated exams vary.
//
// Two modes:
//   Study  each answer is marked straight away, with the explanation and a link to the topic.
//   Test   no feedback until the exam ends; answers can be changed and questions flagged.
//
// Everything is saved in localStorage after every change, so the exam survives leaving to read a
// topic, closing the tab and reloading. It can be ended early, and unanswered questions can be
// swapped for others ("reroll").
//
// StudyExam.create(root, ctx) → { show(), hide() }
//   ctx.topics      STUDY_TOPICS          ctx.exams  STUDY_EXAMS
//   ctx.loadTopic(topic) → Promise of the topic's data
//   ctx.goTopic(id) opens a topic (the exam stays saved)
//   ctx.onChange()  called whenever the saved state changes, so the sidebar can update
// StudyExam.status() → null, or { subject, mode, answered, total, finished }
(function () {
  'use strict';

  const KEY = 'study-exam-v1';
  const LENGTH = 90;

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
  const shuffle = (list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const clock = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h ? `${h}:${String(m).padStart(2, '0')}` : String(m)) + ':' + String(sec).padStart(2, '0');
  };

  // ---------- Saved state ----------
  // { active: exam or null, seen: { subject: [question ids] }, history: [{ subject, mode, right, answered, total, at }] }
  // An exam: { subject, mode, questions: [{ id, perm: [choice order] }], answers: { id: choice index },
  //            flags: [ids], current, startedAt, elapsed (ms before this visit), finishedAt }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') return { active: s.active || null, seen: s.seen || {}, history: s.history || [] };
    } catch (e) { /* missing or corrupt: start fresh */ }
    return { active: null, seen: {}, history: [] };
  }
  function store(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  function status() {
    const a = load().active;
    if (!a) return null;
    return { subject: a.subject, mode: a.mode, answered: Object.keys(a.answers).length, total: a.questions.length, finished: !!a.finishedAt };
  }

  // ---------- The question pool ----------
  // Every static quiz list in a topic's practice data counts (quiz, whereQuiz, concepts…).
  // Generated drills (functions) aren't included: their questions change every time.
  const isQuiz = (v) => Array.isArray(v) && v.length && v[0] && typeof v[0].q === 'string' && Array.isArray(v[0].choices);

  function create(root, ctx) {
    let state = load();
    const pool = new Map();     // id → { id, topic, q }
    let poolReady = null;       // Promise while loading every topic
    let tick = 0;               // timer interval
    let shownAt = 0;            // when the exam was last put on screen (for the elapsed time)
    let confirmEnd = false;     // showing "End the exam?"
    let reviewFilter = 'wrong'; // results review filter
    let onKey = null;

    const save = () => { store(state); if (ctx.onChange) ctx.onChange(); };
    const subjectName = (id) => (id === 'all' ? 'All topics' : (ctx.exams.find((e) => e.id === id) || {}).short || id);
    const topicsFor = (subject) => ctx.topics.filter((t) => !t.soon && (subject === 'all' || (t.exams || []).includes(subject)));
    const idsFor = (subject) => {
      const ids = new Set(topicsFor(subject).map((t) => t.id));
      return [...pool.values()].filter((p) => ids.has(p.topic.id)).map((p) => p.id);
    };

    function loadPool() {
      if (!poolReady) {
        const ready = ctx.topics.filter((t) => !t.soon);
        poolReady = Promise.all(ready.map((t) => ctx.loadTopic(t).then((data) => {
          for (const [list, v] of Object.entries((data && data.practice) || {})) {
            if (!isQuiz(v)) continue;
            v.forEach((q, i) => { const id = `${t.id}/${list}/${i}`; pool.set(id, { id, topic: t, q }); });
          }
        }).catch(() => { /* a topic that fails to load just adds no questions */ })));
      }
      return poolReady;
    }

    // Picks n questions for a subject, unseen ones first, never any in `exclude`.
    function draw(subject, n, exclude) {
      const all = idsFor(subject).filter((id) => !exclude.has(id));
      const seen = new Set(state.seen[subject] || []);
      const fresh = shuffle(all.filter((id) => !seen.has(id)));
      let picked = fresh.slice(0, n);
      if (picked.length < n) {
        // Everything has been seen at least once: start the cycle again with the oldest.
        const older = (state.seen[subject] || []).filter((id) => all.includes(id) && !picked.includes(id));
        picked = picked.concat(older.slice(0, n - picked.length));
        state.seen[subject] = (state.seen[subject] || []).filter((id) => !picked.includes(id));
      }
      state.seen[subject] = (state.seen[subject] || []).concat(picked);
      return picked.map((id) => ({ id, perm: shuffle(pool.get(id).q.choices.map((c, i) => i)) }));
    }

    // Drops questions whose topic data changed so they no longer exist.
    function tidy(exam) {
      exam.questions = exam.questions.filter((x) => pool.has(x.id) && x.perm.length === pool.get(x.id).q.choices.length);
      for (const id of Object.keys(exam.answers)) if (!pool.has(id)) delete exam.answers[id];
      exam.current = Math.min(exam.current || 0, Math.max(0, exam.questions.length - 1));
    }

    function startExam(subject, mode) {
      const questions = draw(subject, LENGTH, new Set());
      state.active = { subject, mode, questions, answers: {}, flags: [], current: 0, startedAt: Date.now(), elapsed: 0, finishedAt: null };
      shownAt = Date.now();
      save();
      draw$();
    }

    const elapsed = (exam) => exam.elapsed + (exam.finishedAt || !shownAt ? 0 : Date.now() - shownAt);
    function bankTime() {
      const a = state.active;
      if (a && !a.finishedAt && shownAt) { a.elapsed += Date.now() - shownAt; shownAt = Date.now(); }
    }

    function finish() {
      const a = state.active;
      bankTime();
      a.finishedAt = Date.now();
      const right = a.questions.filter((x) => a.answers[x.id] === pool.get(x.id).q.answer).length;
      state.history.unshift({ subject: a.subject, mode: a.mode, right, answered: Object.keys(a.answers).length, total: a.questions.length, at: a.finishedAt });
      state.history = state.history.slice(0, 10);
      confirmEnd = false;
      reviewFilter = 'wrong';
      save();
      draw$();
    }

    // ---------- Screens ----------
    function draw$() {
      clearInterval(tick);
      onKey = null; // only the question screen has shortcuts
      root.replaceChildren();
      const a = state.active;
      if (!a) return home();
      tidy(a);
      if (a.finishedAt) return results(a);
      if (!a.questions.length) { state.active = null; save(); return home(); }
      return question(a);
    }

    function header(title, sub) {
      const head = el('header', 'exam-head');
      const h = el('h2', null, title);
      h.tabIndex = -1;
      head.appendChild(h);
      if (sub) head.appendChild(el('p', 'muted', sub));
      root.appendChild(head);
      return h;
    }

    function home() {
      const h = header('Practice exam', `${LENGTH} questions, drawn from a bank of every topic tagged for the exam you choose. Questions you haven't had before come first, so each attempt is different.`);
      const form = el('div', 'exam-setup');

      const subjects = [{ id: 'all', short: 'All topics', name: 'Every topic in the guide' }].concat(ctx.exams);
      const subjectSet = el('fieldset', 'exam-choice');
      subjectSet.appendChild(el('legend', null, 'Exam'));
      const pick = { subject: 'all', mode: 'study' };
      for (const s of subjects) {
        const total = idsFor(s.id).length;
        const seen = (state.seen[s.id] || []).filter((id) => pool.has(id)).length;
        const label = el('label', 'exam-option');
        const input = el('input');
        input.type = 'radio'; input.name = 'exam-subject'; input.value = s.id; input.checked = s.id === pick.subject;
        input.addEventListener('change', () => { pick.subject = s.id; });
        const text = el('span', 'exam-option-text');
        text.append(el('strong', null, s.short), el('span', null, `${total} questions · ${Math.min(seen, total)} seen`));
        label.append(input, text);
        subjectSet.appendChild(label);
      }

      const modeSet = el('fieldset', 'exam-choice');
      modeSet.appendChild(el('legend', null, 'Mode'));
      for (const m of [
        { id: 'study', name: 'Study mode', about: 'See whether you were right, with the explanation and a link to the topic, after each answer.' },
        { id: 'test', name: 'Test mode', about: 'No feedback until you finish. Change answers and flag questions as you go.' },
      ]) {
        const label = el('label', 'exam-option');
        const input = el('input');
        input.type = 'radio'; input.name = 'exam-mode'; input.value = m.id; input.checked = m.id === pick.mode;
        input.addEventListener('change', () => { pick.mode = m.id; });
        const text = el('span', 'exam-option-text');
        text.append(el('strong', null, m.name), el('span', null, m.about));
        label.append(input, text);
        modeSet.appendChild(label);
      }

      const go = button(`Start ${LENGTH}-question exam`, 'btn btn-primary');
      go.addEventListener('click', () => startExam(pick.subject, pick.mode));
      const reset = button('Forget which questions I\'ve seen', 'btn');
      reset.addEventListener('click', () => {
        state.seen = {};
        save();
        draw$();
        root.querySelector('.exam-note').textContent = 'Done: every question counts as new again.';
      });
      const actions = el('div', 'exam-actions');
      actions.append(go, reset);
      form.append(subjectSet, modeSet, actions, el('p', 'muted exam-note', 'Your exam is saved in this browser as you go: you can open a topic, close the tab or reload, and carry on where you left off.'));
      root.appendChild(form);

      if (state.history.length) {
        const past = el('section', 'exam-history');
        past.appendChild(el('h3', null, 'Recent attempts'));
        const ul = el('ul');
        for (const r of state.history.slice(0, 5)) {
          const pct = r.total ? Math.round((r.right / r.total) * 100) : 0;
          ul.appendChild(el('li', null, `${subjectName(r.subject)}, ${r.mode} mode: ${r.right} of ${r.total} (${pct}%)${r.answered < r.total ? `, ended with ${r.total - r.answered} unanswered` : ''} · ${new Date(r.at).toLocaleDateString()}`));
        }
        past.appendChild(ul);
        root.appendChild(past);
      }
      h.focus({ preventScroll: true });
    }

    function question(a) {
      if (!shownAt) shownAt = Date.now();
      const x = a.questions[a.current];
      const item = pool.get(x.id);
      const q = item.q;
      const chosen = a.answers[x.id];
      const answered = chosen != null;
      const study = a.mode === 'study';
      const reveal = study && answered;
      const count = Object.keys(a.answers).length;

      // Top bar: progress, time, and the exam-wide actions.
      const bar = el('div', 'exam-bar');
      const title = el('h2', null, `${subjectName(a.subject)} · ${study ? 'Study' : 'Test'} mode`);
      const time = el('span', 'exam-time', clock(elapsed(a)));
      time.setAttribute('aria-label', 'Time taken');
      const progress = el('span', 'exam-progress', `${count} of ${a.questions.length} answered`);
      bar.append(title, progress, time);
      const progressBar = el('div', 'practice-bar');
      progressBar.appendChild(el('span')).style.width = `${(count / a.questions.length) * 100}%`;
      root.append(bar, progressBar);
      tick = setInterval(() => { time.textContent = clock(elapsed(a)); }, 1000);

      // The question.
      const card = el('article', 'practice-card exam-card');
      const head = el('div', 'exam-q-head');
      head.append(el('span', 'exam-q-num', `Question ${a.current + 1} of ${a.questions.length}`));
      if (reveal || !study) {
        // In test mode the topic is shown too: it names the subject area, not the answer.
        head.append(el('span', 'exam-q-topic', item.topic.name));
      }
      const flagged = a.flags.includes(x.id);
      const flag = button(flagged ? '⚑ Flagged' : '⚐ Flag', 'btn exam-flag');
      flag.setAttribute('aria-pressed', String(flagged));
      flag.addEventListener('click', () => {
        a.flags = flagged ? a.flags.filter((id) => id !== x.id) : a.flags.concat(x.id);
        save(); draw$();
      });
      head.append(flag);
      const h = el('h3', null, q.q);
      h.tabIndex = -1;
      card.append(head, h);
      if (q.code) card.appendChild(el('pre', 'term-out quiz-code', q.code));

      const choices = el('div', 'choices');
      choices.setAttribute('role', 'group');
      choices.setAttribute('aria-label', 'Answers');
      x.perm.forEach((orig, i) => {
        const b = button(`${String.fromCharCode(65 + i)}. ${q.choices[orig]}`, 'choice');
        b.dataset.key = String(i + 1);
        if (chosen === orig) b.classList.add('is-chosen');
        b.setAttribute('aria-pressed', String(chosen === orig));
        if (reveal) {
          b.setAttribute('aria-disabled', 'true');
          if (orig === q.answer) b.classList.add('is-right');
          else if (orig === chosen) b.classList.add('is-wrong');
        }
        b.addEventListener('click', () => {
          if (reveal) return;
          a.answers[x.id] = orig;
          save();
          draw$();
          const next = root.querySelector(study ? '.exam-feedback' : '.exam-next');
          if (next) next.focus({ preventScroll: true });
        });
        choices.appendChild(b);
      });
      card.appendChild(choices);

      if (reveal) {
        const right = chosen === q.answer;
        const fb = el('div', 'feedback exam-feedback ' + (right ? 'is-right' : 'is-wrong'));
        fb.tabIndex = -1;
        fb.setAttribute('role', 'status');
        fb.appendChild(el('strong', null, right ? 'Correct.' : 'Not quite.'));
        if (!right) fb.appendChild(el('p', null, `The answer is: ${q.choices[q.answer]}`));
        if (q.explain) fb.appendChild(el('p', null, q.explain));
        fb.appendChild(topicLink(item.topic));
        card.appendChild(fb);
      }

      // Previous / next, and swapping this question.
      const nav = el('div', 'exam-nav');
      const prev = button('← Previous', 'btn');
      prev.disabled = a.current === 0;
      prev.addEventListener('click', () => go(a.current - 1));
      const next = button(a.current === a.questions.length - 1 ? 'Finish' : 'Next →', 'btn btn-primary exam-next');
      next.addEventListener('click', () => (a.current === a.questions.length - 1 ? askEnd() : go(a.current + 1)));
      nav.append(prev, next);
      if (!answered) {
        const swap = button('Swap this question', 'btn exam-swap');
        swap.title = 'Replace it with a question you haven\'t had';
        swap.addEventListener('click', () => {
          const have = new Set(a.questions.map((y) => y.id));
          const [fresh] = draw(a.subject, 1, have);
          if (!fresh) { swap.textContent = 'No other questions left'; swap.disabled = true; return; }
          a.questions[a.current] = fresh;
          a.flags = a.flags.filter((id) => id !== x.id);
          save(); draw$();
        });
        nav.appendChild(swap);
      }
      card.appendChild(nav);
      root.appendChild(card);

      // The question map: every question as a numbered square.
      const map = el('nav', 'exam-map');
      map.setAttribute('aria-label', 'Questions');
      a.questions.forEach((y, i) => {
        const b = button(String(i + 1), 'exam-dot');
        const ans = a.answers[y.id];
        const states = [];
        if (ans != null) {
          if (study) { const ok = ans === pool.get(y.id).q.answer; b.classList.add(ok ? 'is-right' : 'is-wrong'); states.push(ok ? 'right' : 'wrong'); }
          else { b.classList.add('is-done'); states.push('answered'); }
        } else states.push('not answered');
        if (a.flags.includes(y.id)) { b.classList.add('is-flagged'); states.push('flagged'); }
        if (i === a.current) b.setAttribute('aria-current', 'true');
        b.setAttribute('aria-label', `Question ${i + 1}, ${states.join(', ')}`);
        b.addEventListener('click', () => go(i));
        map.appendChild(b);
      });
      root.appendChild(map);

      // Exam-wide actions.
      const tools = el('div', 'exam-tools');
      const unanswered = a.questions.filter((y) => a.answers[y.id] == null).length;
      const reroll = button(`Reroll ${unanswered} unanswered`, 'btn');
      reroll.disabled = !unanswered;
      reroll.title = 'Replace every unanswered question with ones you haven\'t had';
      reroll.addEventListener('click', () => {
        const keep = new Set(a.questions.filter((y) => a.answers[y.id] != null).map((y) => y.id));
        const fresh = draw(a.subject, unanswered, new Set(a.questions.map((y) => y.id)));
        let k = 0;
        a.questions = a.questions.map((y) => (keep.has(y.id) || k >= fresh.length ? y : fresh[k++]));
        a.flags = a.flags.filter((id) => keep.has(id));
        save(); draw$();
        const note = root.querySelector('.exam-tools-note');
        if (note) note.textContent = k ? `Replaced ${k} question${k === 1 ? '' : 's'}.` : 'No unused questions left to swap in.';
      });
      const end = button('End exam', 'btn exam-end');
      end.addEventListener('click', askEnd);
      tools.append(reroll, end, el('span', 'muted exam-tools-note'));
      root.appendChild(tools);

      if (confirmEnd) {
        const box = el('div', 'exam-confirm');
        box.setAttribute('role', 'alertdialog');
        box.setAttribute('aria-label', 'End the exam?');
        const msg = unanswered
          ? `End now? ${unanswered} unanswered question${unanswered === 1 ? '' : 's'} will be marked as not answered.`
          : 'Finish and see your results?';
        const yes = button('End and see results', 'btn btn-primary');
        yes.addEventListener('click', finish);
        const no = button('Keep going', 'btn');
        no.addEventListener('click', () => { confirmEnd = false; draw$(); });
        box.append(el('p', null, msg), yes, no);
        tools.after(box);
        yes.focus({ preventScroll: true });
      } else {
        h.focus({ preventScroll: true });
      }

      // Keys: 1–9 or A–I answer, arrows move, F flags.
      onKey = (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea')) return;
        const k = e.key.toLowerCase();
        let i = -1;
        if (/^[1-9]$/.test(k)) i = Number(k) - 1;
        else if (/^[a-i]$/.test(k) && k !== 'f') i = k.charCodeAt(0) - 97;
        if (i >= 0 && i < x.perm.length) { e.preventDefault(); choices.children[i].click(); return; }
        if (k === 'f') { e.preventDefault(); flag.click(); }
        else if (e.key === 'ArrowRight' && a.current < a.questions.length - 1) { e.preventDefault(); go(a.current + 1); }
        else if (e.key === 'ArrowLeft' && a.current > 0) { e.preventDefault(); go(a.current - 1); }
      };
    }

    function go(i) {
      state.active.current = i;
      confirmEnd = false;
      save();
      draw$();
    }
    function askEnd() { confirmEnd = true; draw$(); }

    function topicLink(topic) {
      const p = el('p', 'exam-topic-link');
      const link = el('a', null, `Go to ${topic.name} →`);
      link.href = '#' + topic.id;
      link.addEventListener('click', (e) => { e.preventDefault(); bankTime(); save(); ctx.goTopic(topic.id); });
      p.appendChild(link);
      return p;
    }

    function results(a) {
      const items = a.questions.map((x, i) => {
        const item = pool.get(x.id);
        const ans = a.answers[x.id];
        return { i, x, item, ans, right: ans === item.q.answer, answered: ans != null, flagged: a.flags.includes(x.id) };
      });
      const right = items.filter((r) => r.right).length;
      const answered = items.filter((r) => r.answered).length;
      const pct = Math.round((right / items.length) * 100);
      const h = header(`You scored ${right} of ${items.length} (${pct}%)`,
        `${subjectName(a.subject)}, ${a.mode} mode. ${answered} answered${answered < items.length ? `, ${items.length - answered} left unanswered` : ''}; ${answered ? Math.round((right / answered) * 100) : 0}% of the ones you answered were right. Time: ${clock(a.elapsed)}.`);

      // Per-topic breakdown, weakest first.
      const byTopic = new Map();
      for (const r of items) {
        const t = byTopic.get(r.item.topic.id) || { topic: r.item.topic, right: 0, total: 0 };
        t.total++; if (r.right) t.right++;
        byTopic.set(r.item.topic.id, t);
      }
      const rows = [...byTopic.values()].sort((p, q) => p.right / p.total - q.right / q.total || q.total - p.total);
      const breakdown = el('section', 'exam-breakdown');
      breakdown.appendChild(el('h3', null, 'By topic, weakest first'));
      const list = el('ul');
      for (const t of rows) {
        const li = el('li');
        const link = el('a', null, t.topic.name);
        link.href = '#' + t.topic.id;
        link.addEventListener('click', (e) => { e.preventDefault(); ctx.goTopic(t.topic.id); });
        const meter = el('span', 'exam-meter');
        meter.appendChild(el('span')).style.width = `${(t.right / t.total) * 100}%`;
        li.append(link, meter, el('span', 'exam-meter-text', `${t.right}/${t.total}`));
        list.appendChild(li);
      }
      breakdown.appendChild(list);

      const actions = el('div', 'exam-actions');
      const again = button('New exam', 'btn btn-primary');
      again.addEventListener('click', () => { state.active = null; save(); draw$(); });
      actions.appendChild(again);
      root.append(actions, breakdown);

      // Review, filtered.
      const review = el('section', 'exam-review');
      review.appendChild(el('h3', null, 'Review'));
      const filters = el('div', 'exam-filters');
      filters.setAttribute('role', 'group');
      filters.setAttribute('aria-label', 'Show');
      const FILTERS = [
        { id: 'wrong', label: 'Wrong', test: (r) => r.answered && !r.right },
        { id: 'unanswered', label: 'Unanswered', test: (r) => !r.answered },
        { id: 'flagged', label: 'Flagged', test: (r) => r.flagged },
        { id: 'right', label: 'Right', test: (r) => r.right },
        { id: 'all', label: 'All', test: () => true },
      ];
      const listBox = el('ol', 'exam-review-list');
      const drawReview = () => {
        const f = FILTERS.find((x) => x.id === reviewFilter);
        filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === reviewFilter)));
        listBox.replaceChildren();
        const shown = items.filter(f.test);
        if (!shown.length) listBox.appendChild(el('li', 'muted', 'Nothing here.'));
        for (const r of shown) {
          const q = r.item.q;
          const li = el('li', 'exam-review-item ' + (r.right ? 'is-right' : r.answered ? 'is-wrong' : 'is-skipped'));
          li.value = r.i + 1;
          li.append(el('p', 'exam-review-q', q.q));
          if (q.code) li.append(el('pre', 'term-out quiz-code', q.code));
          if (r.answered && !r.right) li.append(el('p', 'exam-review-yours', `Your answer: ${q.choices[r.ans]}`));
          if (!r.answered) li.append(el('p', 'exam-review-yours', 'Not answered.'));
          li.append(el('p', 'exam-review-answer', `Answer: ${q.choices[q.answer]}`));
          if (q.explain) li.append(el('p', 'muted', q.explain));
          li.append(topicLink(r.item.topic));
          listBox.appendChild(li);
        }
      };
      for (const f of FILTERS) {
        const n = items.filter(f.test).length;
        const b = button(`${f.label} (${n})`, 'chip');
        b.dataset.id = f.id;
        b.addEventListener('click', () => { reviewFilter = f.id; drawReview(); });
        filters.appendChild(b);
      }
      review.append(filters, listBox);
      root.appendChild(review);
      drawReview();
      h.focus({ preventScroll: true });
    }

    // ---------- Showing and hiding ----------
    const keyHandler = (e) => { if (onKey) onKey(e); };
    root.addEventListener('keydown', keyHandler);

    return {
      show() {
        state = load(); // another tab may have changed it
        shownAt = state.active && !state.active.finishedAt ? Date.now() : 0;
        root.replaceChildren(el('p', 'muted exam-loading', 'Loading the question bank…'));
        loadPool().then(() => { draw$(); if (ctx.onChange) ctx.onChange(); });
      },
      hide() {
        bankTime();
        if (state.active) store(state);
        shownAt = 0;
        clearInterval(tick);
        onKey = null;
      },
    };
  }

  window.StudyExam = { create, status };
})();
