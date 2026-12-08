// study/app.js
// Runs the Study page: the topic sidebar, saved progress, Learn/Practice modes, the canvas toolbar
// (zoom, reset, key terms, step-through), panning and zooming, the step controls under the canvas,
// and the popup that shows a device's details.
//
// The pieces it uses:
//   topics.js    STUDY_TOPICS (the sidebar list) and StudyData.add (how data files register)
//   scene.js     StudyScene, which draws network scenes
//   views.js     StudyViews, the Learn-mode views
//   match.js     StudyMatch (the matching game) and StudyMemory (remembers missed items)
//   routing.js   StudyRouting, the routing engine behind the routing topics
//   terminal.js  StudyTerminal, the command-line simulator
//   views-routing.js, views-cabling.js   more Learn views (output, lpm, diagram)
//   blocks.js    StudyBlocks, bigger pieces inside lesson notes (range bars, sortable tables)
//   practice.js  StudyPractice, Practice mode
//   data/*.js    one file per topic, loaded the first time the topic is opened
(function () {
  'use strict';

  const TOPICS = window.STUDY_TOPICS;
  const UNITS = window.STUDY_UNITS;
  const STORAGE_KEY = 'study-progress-v1';
  const $ = (id) => document.getElementById(id);

  const els = {
    list: $('topic-list'),
    count: $('topic-count'),
    topicsToggle: $('topics-toggle'),
    topicsPanel: $('topics-panel'),
    topicsCurrent: $('topics-current'),
    reset: $('reset-progress'),
    title: $('window-topic'),
    canvas: $('canvas'),
    viewport: $('viewport'),
    stage: $('stage'),
    practice: $('practice'),
    modes: document.querySelectorAll('[data-mode]'),
    zoomIn: $('tool-zoom-in'),
    zoomOut: $('tool-zoom-out'),
    zoomReset: $('tool-reset'),
    termsBtn: $('tool-terms'),
    stepBtn: $('tool-step'),
    drawer: $('drawer'),
    drawerList: $('drawer-list'),
    drawerClose: $('drawer-close'),
    popup: $('popup'),
    stepbar: $('stepbar'),
    prev: $('step-prev'),
    play: $('step-play'),
    next: $('step-next'),
    stepCount: $('step-count'),
    caption: $('step-caption'),
    extra: $('step-extra'),
    lesson: $('lesson'),
    window: document.querySelector('.window'),
    focusBtn: $('focus-toggle'),
    focusHint: $('focus-hint'),
    zoomLevel: $('tool-zoom-level'),
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  // Turns `code`, **bold** and [links](#topic-id) in lesson text into elements, without using innerHTML.
  // A link to a topic that isn't ready yet shows as plain text marked "(coming soon)".
  // A literal asterisk is written \* (in a JS string, '\\*'), so bold can contain one: **S\***.
  const unescape = (s) => s.replace(/\\\*/g, '*');
  function rich(text) {
    const frag = document.createDocumentFragment();
    text.split(/(`[^`]+`|\*\*(?:\\\*|[^*])+?\*\*|\[[^\]]+\]\(#[\w-]+\))/).forEach((part) => {
      if (part.startsWith('`')) frag.appendChild(el('code', null, part.slice(1, -1)));
      else if (part.startsWith('**')) frag.appendChild(el('strong', null, unescape(part.slice(2, -2))));
      else if (part.startsWith('[')) {
        const [, label, id] = part.match(/^\[([^\]]+)\]\(#([\w-]+)\)$/);
        const target = TOPICS.find((t) => t.id === id);
        if (target && target.ready) {
          const a = el('a', null, label);
          a.href = '#' + id; // the hashchange listener opens the topic
          frag.appendChild(a);
        } else {
          frag.appendChild(el('span', 'soon-link', `${label} (coming soon)`));
        }
      } else if (part) frag.appendChild(document.createTextNode(unescape(part)));
    });
    return frag;
  }

  // ---------- 1. Saved progress ----------
  // Stored in the browser as { topicId: { status: 'started' | 'done', score, total, practice } }.
  // practice is only used by topics with tabbed practice: { quizBest: percent, modes: [match modes finished] }.
  // Wrapped in try/catch: if storage is blocked (private mode, strict settings) the page
  // still works, it just won't remember progress.
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { progress = {}; }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) { /* storage blocked */ }
  }
  const statusOf = (id) => (progress[id] && progress[id].status) || 'new';
  function setProgress(id, status, extra) {
    if (statusOf(id) === 'done' && status === 'started') return; // never step back from completed
    progress[id] = Object.assign({}, progress[id], { status }, extra);
    saveProgress();
    drawSidebar();
  }

  // ---------- 2. Sidebar ----------
  let current = null; // the topic entry being shown
  let data = null;    // its loaded data

  // The circle on the right of each topic: empty, half-filled or filled with a tick.
  function ring(status) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('class', 'ring ring-' + status);
    svg.setAttribute('aria-hidden', 'true');
    const parts = {
      new: '<circle cx="10" cy="10" r="7.5"/>',
      started: '<circle cx="10" cy="10" r="7.5"/><path class="ring-fill" d="M10 2.5a7.5 7.5 0 0 1 0 15z"/>',
      done: '<circle class="ring-fill" cx="10" cy="10" r="7.5"/><path class="ring-tick" d="M6.5 10.2l2.4 2.4 4.6-4.8"/>',
    };
    svg.innerHTML = parts[status]; // fixed markup from this file, no visitor text
    return svg;
  }
  const STATUS_TEXT = { new: 'not started', started: 'in progress', done: 'completed' };

  // A topic's number inside its unit, e.g. "3.4" for the fourth topic of Unit 3.
  const numberOf = (topic) => `${topic.unit}.${TOPICS.filter((t) => t.unit === topic.unit).indexOf(topic) + 1}`;

  // Which units are open. The unit holding the chosen topic is opened when the topic is opened;
  // the visitor can open and close any unit after that.
  const openUnits = new Set();

  // The sidebar: one collapsible section per unit, each listing its topics.
  function drawSidebar() {
    els.list.replaceChildren();
    for (const unit of UNITS) {
      const topics = TOPICS.filter((t) => t.unit === unit.n);
      if (!topics.length) continue;
      const done = topics.filter((t) => statusOf(t.id) === 'done').length;
      const open = openUnits.has(unit.n);
      const listId = `unit-${unit.n}-topics`;

      // The unit header: a button that opens and closes the unit, with its progress.
      const section = el('li', 'unit');
      const heading = el('h3', 'unit-heading');
      const toggle = el('button', 'unit-toggle');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-controls', listId);
      // Units with deep-dive topics get a badge after their progress.
      const progressLine = el('span', 'unit-progress', `${done}/${topics.length} complete`);
      if (topics.some((t) => t.deep)) progressLine.appendChild(el('span', 'deep-badge', 'Deep Dive'));
      toggle.append(
        el('span', 'unit-name', `Unit ${unit.n}: ${unit.name}`),
        progressLine,
        chevron(),
      );
      heading.appendChild(toggle);

      const list = el('ol', 'unit-topics');
      list.id = listId;
      list.hidden = !open;
      toggle.addEventListener('click', () => {
        const nowOpen = toggle.getAttribute('aria-expanded') !== 'true';
        if (nowOpen) openUnits.add(unit.n); else openUnits.delete(unit.n);
        toggle.setAttribute('aria-expanded', String(nowOpen));
        list.hidden = !nowOpen;
      });

      for (const topic of topics) {
        const li = el('li');
        const num = el('span', 'topic-num', numberOf(topic));
        const name = el('span', 'topic-name', topic.name);
        let item;
        if (topic.ready) {
          item = el('button', 'topic');
          item.type = 'button';
          const status = statusOf(topic.id);
          item.append(num, name, el('span', 'sr-only', `${topic.deep ? ', deep dive' : ''}, ${STATUS_TEXT[status]}`), ring(status));
          if (current && current.id === topic.id) item.setAttribute('aria-current', 'true');
          item.addEventListener('click', () => { openTopic(topic.id); closeTopicsMenu(); });
        } else {
          item = el('div', 'topic is-soon');
          item.setAttribute('aria-disabled', 'true');
          item.append(num, name, el('span', 'topic-tag', 'Coming soon'));
        }
        li.appendChild(item);
        list.appendChild(li);
      }
      section.append(heading, list);
      els.list.appendChild(section);
    }
    const ready = TOPICS.filter((t) => t.ready);
    const done = ready.filter((t) => statusOf(t.id) === 'done').length;
    els.count.textContent = `${done} of ${ready.length} completed`;
  }

  // The small arrow on a unit header; it turns when the unit opens.
  function chevron() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'unit-chevron');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path d="M9 6l6 6-6 6"/>'; // fixed markup, no visitor text
    return svg;
  }

  // On narrow screens the sidebar is a menu above the canvas that opens and closes.
  function closeTopicsMenu() {
    els.topicsToggle.setAttribute('aria-expanded', 'false');
    els.topicsPanel.classList.remove('is-open');
  }
  els.topicsToggle.addEventListener('click', () => {
    const open = els.topicsToggle.getAttribute('aria-expanded') !== 'true';
    els.topicsToggle.setAttribute('aria-expanded', String(open));
    els.topicsPanel.classList.toggle('is-open', open);
  });

  els.reset.addEventListener('click', () => {
    if (!window.confirm('Reset your progress on every topic?')) return;
    progress = {};
    saveProgress();
    window.StudyMemory.clearAll(); // also forget which items were missed
    if (current) setProgress(current.id, 'started');
    drawSidebar();
    if (data && mode === 'practice') setMode('practice'); // redraw the goals checklist from scratch
  });

  // ---------- 3. Loading and opening topics ----------
  // A topic's data file is loaded the first time it's opened, by adding a <script> tag.
  function loadTopic(topic) {
    if (window.STUDY_DATA[topic.id]) return Promise.resolve(window.STUDY_DATA[topic.id]);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `study/data/${topic.id}.js`;
      script.onload = () => (window.STUDY_DATA[topic.id]
        ? resolve(window.STUDY_DATA[topic.id])
        : reject(new Error(`${script.src} loaded but didn't call StudyData.add with id "${topic.id}"`)));
      script.onerror = () => reject(new Error(`Couldn't load ${script.src}`));
      document.head.appendChild(script);
    });
  }

  let mode = 'learn';

  async function openTopic(id) {
    const topic = TOPICS.find((t) => t.id === id && t.ready) || TOPICS.find((t) => t.ready);
    current = topic;
    openUnits.add(topic.unit); // make sure the chosen topic's unit is open
    drawSidebar();
    // Scroll the topic list so the chosen topic is in view (it may be far down, like Firewall).
    const chosen = els.list.querySelector('[aria-current="true"]');
    if (chosen) {
      const li = chosen.parentElement;
      const list = els.list;
      if (li.offsetTop < list.scrollTop || li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = li.offsetTop - list.clientHeight / 2;
      }
    }
    els.title.textContent = topic.name;
    if (topic.deep) els.title.appendChild(el('span', 'deep-badge', 'Deep Dive'));
    els.topicsCurrent.textContent = `${numberOf(topic)} ${topic.name}`;
    document.title = `${topic.name} · Study · John Cooper II`;
    if (location.hash !== '#' + topic.id) history.replaceState(null, '', '#' + topic.id);
    closeDrawer();
    hidePopup();
    try {
      const loaded = await loadTopic(topic);
      if (current !== topic) return; // another topic was chosen while this one loaded
      data = loaded;
    } catch (err) {
      clearView();
      els.stage.replaceChildren(el('p', 'load-error', `Sorry, this topic didn't load. ${err.message}`));
      return;
    }
    setProgress(topic.id, 'started');
    drawTerms();
    drawLesson();
    setMode(mode);
  }

  // ---------- 4. Learn and Practice modes ----------
  let view = null; // the current Learn view (see views.js)
  let step = -1;   // the step it's on, -1 for the overview

  let practiceRun = null; // tabbed practice on screen, if any

  function clearView() {
    stopPlay();
    if (view) { view.destroy(); view = null; }
    if (practiceRun) { practiceRun.destroy(); practiceRun = null; }
    els.stage.replaceChildren();
    setExtra(null);
  }

  function setMode(next) {
    mode = next;
    els.modes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    clearView();
    hidePopup();
    resetZoom();
    if (!data) return;
    const learning = mode === 'learn';
    els.viewport.hidden = !learning;
    els.stepbar.hidden = !learning;
    els.lesson.hidden = !learning;
    els.practice.hidden = learning;
    // Zoom and step-through only work on the Learn canvas.
    [els.zoomIn, els.zoomOut, els.zoomReset, els.stepBtn].forEach((b) => { b.disabled = !learning; });

    if (learning) {
      const kind = data.learn.view;
      els.viewport.dataset.view = kind;
      view = window.StudyViews[kind](els.stage, data.learn, viewContext);
      goStep(-1);
      // In focus mode a new drawing opens fitted to the screen.
      if (focused) requestAnimationFrame(() => { if (focused && mode === 'learn') fitView(); });
      return;
    }
    if (focused) hideHint();
    if (data.practice.tabs) {
      // Tabbed practice: the topic is complete once every goal in practice.complete is met.
      const topic = current;
      practiceRun = window.StudyPractice.tabs(els.practice, data, {
        state: progress[topic.id] && progress[topic.id].practice,
        onProgress: (state) => setProgress(topic.id, goalsMet(data.practice.complete, state) ? 'done' : 'started', { practice: state }),
        onLearn: () => setMode('learn'),
      });
    } else {
      els.practice.replaceChildren();
      window.StudyPractice.start(els.practice, data, {
        onFinish: (score, total) => setProgress(current.id, 'done', { score, total }),
        onLearn: () => setMode('learn'),
      });
    }
  }
  els.modes.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  // For tabbed practice: true when the best quiz score reaches the goal, every listed matching
  // mode has had a finished round, and (if the topic has them) every terminal challenge is solved.
  function goalsMet(goals, state) {
    if (!goals) return true;
    const quizOk = (state.quizBest || 0) >= goals.quiz;
    const modesOk = (goals.matchModes || []).every((m) => (state.modes || []).includes(m));
    const terminalOk = !goals.terminal || data.practice.terminal.challenges.every((c) => (state.terminal || []).includes(c.id));
    return quizOk && modesOk && terminalOk;
  }

  // What the Learn views can ask the app to do.
  const viewContext = {
    setStep: (i) => { stopPlay(); goStep(i); },
    showDevice,
    setExtra,
  };

  // ---------- 5. Steps: Previous / Play / Next ----------
  let playing = false;
  let playToken = 0; // bumped to stop a running Play

  function goStep(i) {
    hidePopup();
    step = i;
    const result = view.go(i);
    els.caption.replaceChildren(rich(result.caption || ''));
    els.stepCount.textContent = i < 0 ? 'Overview' : `Step ${i + 1} of ${view.count}`;
    els.prev.disabled = i < 0;
    els.next.disabled = i >= view.count - 1;
    return result.done;
  }

  function setExtra(node) {
    els.extra.replaceChildren();
    if (node) els.extra.appendChild(node);
    els.extra.hidden = !node;
  }

  // Long captions stay up longer while playing.
  const readingTime = (text) => Math.min(7000, Math.max(2600, 1400 + text.length * 32));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function play() {
    const token = ++playToken;
    playing = true;
    drawPlay();
    if (step >= view.count - 1) goStep(-1); // at the end: start again from the overview
    while (token === playToken && step < view.count - 1) {
      await goStep(step + 1);
      if (token !== playToken) return;
      await wait(readingTime(els.caption.textContent));
    }
    if (token === playToken) { playing = false; drawPlay(); }
  }

  function stopPlay() {
    playToken++;
    playing = false;
    drawPlay();
  }

  function drawPlay() {
    els.play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    els.play.querySelector('.play-text').textContent = playing ? 'Pause' : 'Play';
    els.play.classList.toggle('is-playing', playing);
  }

  els.prev.addEventListener('click', () => { stopPlay(); goStep(step - 1); });
  els.next.addEventListener('click', () => { stopPlay(); goStep(step + 1); });
  els.play.addEventListener('click', () => (playing ? stopPlay() : play()));
  // The toolbar's step-through button: one step forward each press, back to the start after the last.
  els.stepBtn.addEventListener('click', () => {
    if (!view) return;
    stopPlay();
    goStep(step >= view.count - 1 ? -1 : step + 1);
  });

  // ---------- 6. Zoom and pan ----------
  // The stage (what's drawn) is moved and scaled with a CSS transform inside the viewport.
  const zoom = { scale: 1, x: 0, y: 0 };
  const MIN = 0.4;
  const MAX = 4;
  const KEEP = 60; // pixels of the drawing that always stay on screen, so it can't be lost by panning
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  let focused = false; // focus mode (section 6b); the wheel zooms without Ctrl while it's on

  function applyZoom() {
    // Keep part of the drawing inside the viewport. Skipped while the viewport is hidden (size 0).
    const vw = els.viewport.clientWidth;
    const vh = els.viewport.clientHeight;
    const sw = els.stage.offsetWidth * zoom.scale;
    const sh = els.stage.offsetHeight * zoom.scale;
    if (vw && vh && sw && sh) {
      zoom.x = clamp(zoom.x, Math.min(0, KEEP - sw), Math.max(0, vw - KEEP));
      zoom.y = clamp(zoom.y, Math.min(0, KEEP - sh), Math.max(0, vh - KEEP));
    }
    const { scale, x, y } = zoom;
    const moved = scale !== 1 || x !== 0 || y !== 0;
    els.stage.style.transform = moved ? `translate(${x}px, ${y}px) scale(${scale})` : '';
    els.viewport.classList.toggle('is-zoomed', moved);
    els.zoomIn.disabled = mode !== 'learn' || scale >= MAX;
    els.zoomOut.disabled = mode !== 'learn' || scale <= MIN;
    const percent = `${Math.round(scale * 100)}%`;
    els.zoomLevel.textContent = percent;
    els.zoomLevel.disabled = mode !== 'learn';
    els.zoomLevel.setAttribute('aria-label', `Zoom ${percent}. Reset to actual size`);
  }

  // Zooms by factor, keeping the point (px, py) inside the viewport in the same place.
  function zoomAt(factor, px, py) {
    const scale = clamp(zoom.scale * factor, MIN, MAX);
    zoom.x = px - (px - zoom.x) * (scale / zoom.scale);
    zoom.y = py - (py - zoom.y) * (scale / zoom.scale);
    zoom.scale = scale;
    applyZoom();
  }
  const zoomCenter = (factor) => zoomAt(factor, els.viewport.clientWidth / 2, els.viewport.clientHeight / 2);
  function resetZoom() { zoom.scale = 1; zoom.x = 0; zoom.y = 0; applyZoom(); }

  // Scales the drawing down (never up) until all of it fits, and centres it. Used in focus mode,
  // where the viewport is a fixed size and a tall view would otherwise run off the bottom.
  function fitView() {
    const vw = els.viewport.clientWidth;
    const vh = els.viewport.clientHeight;
    const sw = els.stage.offsetWidth;
    const sh = els.stage.offsetHeight;
    if (!vw || !vh || !sw || !sh) { resetZoom(); return; }
    const scale = clamp(Math.min(1, vw / sw, vh / sh), MIN, 1);
    zoom.scale = scale;
    zoom.x = Math.max(0, (vw - sw * scale) / 2);
    zoom.y = Math.max(0, (vh - sh * scale) / 2);
    applyZoom();
  }
  // The reset button: fit the screen in focus mode, actual size otherwise.
  const resetView = () => (focused ? fitView() : resetZoom());

  els.zoomIn.addEventListener('click', () => zoomCenter(1.25));
  els.zoomOut.addEventListener('click', () => zoomCenter(1 / 1.25));
  els.zoomReset.addEventListener('click', resetView);
  els.zoomLevel.addEventListener('click', resetZoom);

  // Dragging pans; two fingers pinch to zoom. A drag only starts after the pointer moves a few
  // pixels, so ordinary clicks on devices and buttons still work.
  const pointers = new Map();
  let pan = null;
  let pinch = null;
  let dragged = false;

  els.viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('select, input, textarea')) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      pan = { x: e.clientX, y: e.clientY, startX: zoom.x, startY: zoom.y, id: e.pointerId };
      dragged = false;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const rect = els.viewport.getBoundingClientRect();
      pinch = {
        distance: Math.hypot(b.x - a.x, b.y - a.y),
        scale: zoom.scale, x: zoom.x, y: zoom.y,
        cx: (a.x + b.x) / 2 - rect.left, cy: (a.y + b.y) / 2 - rect.top,
      };
      pan = null;
    }
  });

  els.viewport.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const scale = clamp(pinch.scale * (Math.hypot(b.x - a.x, b.y - a.y) / pinch.distance), MIN, MAX);
      zoom.x = pinch.cx - (pinch.cx - pinch.x) * (scale / pinch.scale);
      zoom.y = pinch.cy - (pinch.cy - pinch.y) * (scale / pinch.scale);
      zoom.scale = scale;
      dragged = true;
      applyZoom();
    } else if (pan) {
      const dx = e.clientX - pan.x;
      const dy = e.clientY - pan.y;
      if (!dragged && Math.hypot(dx, dy) > 5) {
        dragged = true;
        els.viewport.setPointerCapture(e.pointerId);
        els.viewport.classList.add('is-panning');
        hidePopup();
      }
      if (dragged) { zoom.x = pan.startX + dx; zoom.y = pan.startY + dy; applyZoom(); }
    }
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) { pan = null; els.viewport.classList.remove('is-panning'); }
  }
  els.viewport.addEventListener('pointerup', endPointer);
  els.viewport.addEventListener('pointercancel', endPointer);
  // After a drag, swallow the click that follows so it doesn't press whatever is under the pointer.
  els.viewport.addEventListener('click', (e) => {
    if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
  }, true);

  // The wheel. On the page, only Ctrl + wheel zooms (and trackpad pinch, which browsers report the
  // same way), so plain scrolling still scrolls the page. In focus mode the canvas is the whole
  // screen, so the plain wheel zooms too, towards the pointer; Shift + wheel, or a sideways trackpad
  // swipe, pans instead. Zooming follows the wheel's distance, so a trackpad zooms smoothly and a
  // mouse wheel moves about 20% a notch.
  els.viewport.addEventListener('wheel', (e) => {
    if (mode !== 'learn' || (!e.ctrlKey && !focused)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? els.viewport.clientHeight : 1; // lines, pages
    const dx = e.deltaX * unit;
    const dy = e.deltaY * unit;
    if (!e.ctrlKey && (e.shiftKey || Math.abs(dx) > Math.abs(dy))) {
      zoom.x -= e.shiftKey && !dx ? dy : dx;
      if (!e.shiftKey) zoom.y -= dy;
      applyZoom();
      return;
    }
    // A trackpad pinch sends small steps; give those more weight than a wheel's big ones.
    const rate = e.ctrlKey && Math.abs(dy) < 50 ? 0.01 : 0.002;
    const rect = els.viewport.getBoundingClientRect();
    zoomAt(Math.exp(-clamp(dy, -120, 120) * rate), e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });

  // In focus mode, double-click zooms in on that spot; Shift + double-click zooms out.
  // Controls inside the drawing keep their own double-click.
  els.viewport.addEventListener('dblclick', (e) => {
    if (!focused || mode !== 'learn' || e.target.closest('button, a, input, select, textarea')) return;
    e.preventDefault();
    const rect = els.viewport.getBoundingClientRect();
    zoomAt(e.shiftKey ? 1 / 1.6 : 1.6, e.clientX - rect.left, e.clientY - rect.top);
  });

  // Keyboard: with the canvas focused, arrow keys pan, + and - zoom, 0 resets.
  // (In focus mode, + - and 0 work from anywhere: see section 6b.)
  els.viewport.addEventListener('keydown', (e) => {
    if (e.target !== els.viewport) return;
    const moves = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    if (moves[e.key]) { zoom.x += moves[e.key][0]; zoom.y += moves[e.key][1]; applyZoom(); }
    else if (e.key === '+' || e.key === '=') zoomCenter(1.25);
    else if (e.key === '-') zoomCenter(1 / 1.25);
    else if (e.key === '0') resetView();
    else return;
    e.preventDefault();
  });

  // ---------- 6b. Focus mode ----------
  // The window fills the screen: the canvas takes the space left over and the step caption stays
  // in view under it, so nothing needs scrolling to read. It also asks for real fullscreen to hide
  // the browser's own bars; where that's refused (iPhone Safari), the CSS alone fills the tab.
  // F toggles it; Esc leaves it; in Learn, the left and right arrow keys step and + - 0 zoom.
  // The canvas then works like a map: wheel to zoom, drag to pan (section 6). It opens fitted to
  // the screen, and a hint lists the controls for a few seconds.
  let usedFullscreen = false;
  let hintTimer = 0;

  function showHint() {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    els.focusHint.textContent = touch
      ? 'Pinch to zoom · Drag to move · Tap Exit focus to leave'
      : 'Scroll to zoom · Drag to move · Double-click to zoom in · ← → step · F or Esc to exit';
    els.focusHint.hidden = false;
    els.focusHint.classList.remove('is-fading');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      els.focusHint.classList.add('is-fading');
      hintTimer = setTimeout(() => { els.focusHint.hidden = true; }, 600);
    }, 4000);
  }
  function hideHint() { clearTimeout(hintTimer); els.focusHint.hidden = true; }

  function setFocus(on) {
    if (on === focused) return;
    focused = on;
    els.window.classList.toggle('is-focus', on);
    document.body.classList.toggle('focus-open', on);
    els.focusBtn.setAttribute('aria-pressed', String(on));
    els.focusBtn.querySelector('.focus-text').textContent = on ? 'Exit focus' : 'Focus';
    els.focusBtn.title = on ? 'Exit focus mode (F or Esc)' : 'Focus mode (F)';
    if (on && els.window.requestFullscreen) {
      els.window.requestFullscreen().then(() => { usedFullscreen = true; }, () => {});
    } else if (!on && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (!on) usedFullscreen = false;
    hidePopup();
    resetZoom();
    // Views that size themselves to their content measure again on resize.
    window.dispatchEvent(new Event('resize'));
    if (on) {
      requestAnimationFrame(() => { if (focused && mode === 'learn') fitView(); });
      if (mode === 'learn') showHint();
    } else {
      hideHint();
    }
  }
  els.focusBtn.addEventListener('click', () => setFocus(!focused));

  // Leaving fullscreen through the browser (its own Esc) leaves focus mode too. Entering it
  // resizes the window a moment later, so fit again then.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && usedFullscreen) setFocus(false);
    else if (document.fullscreenElement && focused && mode === 'learn') fitView();
  });

  const isTyping = (t) => t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"]');
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || isTyping(e.target)) return;
    // Practice games use letter keys of their own, so F only works outside them.
    if ((e.key === 'f' || e.key === 'F') && !els.practice.contains(e.target)) {
      setFocus(!focused);
      e.preventDefault();
    } else if (focused && mode === 'learn' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')
      && !els.viewport.contains(e.target)) {
      (e.key === 'ArrowRight' ? els.next : els.prev).click();
      e.preventDefault();
    } else if (focused && mode === 'learn' && ['+', '=', '-', '0'].includes(e.key)) {
      if (e.key === '-') zoomCenter(1 / 1.25);
      else if (e.key === '0') resetView();
      else zoomCenter(1.25);
      e.preventDefault();
    }
  });

  // ---------- 7. Key terms drawer ----------
  function drawTerms() {
    els.drawerList.replaceChildren();
    for (const t of data.terms || []) {
      els.drawerList.append(el('dt', null, t.term), el('dd', null, t.def));
    }
  }
  function openDrawer() {
    els.drawer.hidden = false;
    els.termsBtn.setAttribute('aria-expanded', 'true');
    els.drawerClose.focus();
  }
  function closeDrawer(returnFocus) {
    if (els.drawer.hidden) return;
    els.drawer.hidden = true;
    els.termsBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) els.termsBtn.focus();
  }
  els.termsBtn.addEventListener('click', () => (els.drawer.hidden ? openDrawer() : closeDrawer(true)));
  els.drawerClose.addEventListener('click', () => closeDrawer(true));

  // ---------- 8. Device popup ----------
  let popupFor = null; // the device element the popup belongs to, to return focus to it

  function showDevice(device, element) {
    els.popup.replaceChildren();
    const close = el('button', 'popup-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close device details');
    close.addEventListener('click', () => hidePopup(true));
    const dl = el('dl');
    const add = (term, value) => { if (value) dl.append(el('dt', null, term), el('dd', null, value)); };
    add('IP address', device.ip);
    add('MAC address', device.mac);
    add('Role', device.role);
    els.popup.append(close, el('h3', null, device.name), dl);
    els.popup.hidden = false;
    popupFor = element;

    // Place it beside the device, kept inside the canvas.
    const canvas = els.canvas.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    const pw = els.popup.offsetWidth;
    const ph = els.popup.offsetHeight;
    let left = box.right - canvas.left + 10;
    if (left + pw > canvas.width - 8) left = box.left - canvas.left - pw - 10;
    let top = box.top - canvas.top + box.height / 2 - ph / 2;
    els.popup.style.left = `${clamp(left, 8, Math.max(8, canvas.width - pw - 8))}px`;
    els.popup.style.top = `${clamp(top, 8, Math.max(8, canvas.height - ph - 8))}px`;
  }

  function hidePopup(returnFocus) {
    if (els.popup.hidden) return;
    els.popup.hidden = true;
    if (returnFocus && popupFor) popupFor.focus();
    popupFor = null;
  }

  // Escape closes the popup, then the drawer, then focus mode; clicking elsewhere closes the popup.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.popup.hidden) hidePopup(true);
    else if (!els.drawer.hidden) closeDrawer(true);
    else if (focused) setFocus(false);
  });
  document.addEventListener('click', (e) => {
    if (!els.popup.hidden && !els.popup.contains(e.target) && !(popupFor && popupFor.contains(e.target))) hidePopup();
  });

  // ---------- 9. Lesson notes under the canvas ----------
  // learn.notes: [{ title, text: 'paragraph' or ['paragraph', ...], list: ['item', ...],
  //                 block: { type: ... } (see blocks.js), wide: true, kind: 'tips' }]
  //   wide  the note spans the full width (notes with a block always do)
  //   kind  'tips' styles it as memory aids, so it isn't mistaken for facts
  // learn.caveats: ['...'], shown as "Good to know" notes: simplifications and places where sources differ.
  function drawLesson() {
    els.lesson.replaceChildren();
    const learn = data.learn;
    for (const note of learn.notes || []) {
      const section = el('section', 'note' + (note.block || note.wide ? ' note-wide' : '') + (note.kind ? ` note-${note.kind}` : ''));
      section.appendChild(el('h3', null, note.title));
      for (const p of [].concat(note.text || [])) section.appendChild(el('p')).appendChild(rich(p));
      if (note.list) {
        const ul = el('ul');
        for (const item of note.list) ul.appendChild(el('li')).appendChild(rich(item));
        section.appendChild(ul);
      }
      if (note.block) section.appendChild(window.StudyBlocks.render(note.block));
      els.lesson.appendChild(section);
    }
    if (learn.caveats && learn.caveats.length) {
      const section = el('section', 'note note-caveat');
      section.appendChild(el('h3', null, 'Good to know'));
      const ul = el('ul');
      for (const item of learn.caveats) ul.appendChild(el('li')).appendChild(rich(item));
      section.appendChild(ul);
      els.lesson.appendChild(section);
    }
  }

  // ---------- 10. Start ----------
  // Opens the topic named in the address (study.html#firewall), or the first one.
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (!current || id !== current.id) openTopic(id);
  });
  drawSidebar();
  openTopic(location.hash.slice(1));
})();
