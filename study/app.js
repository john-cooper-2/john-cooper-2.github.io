// study/app.js
// Runs the Study page: the topic sidebar, Learn/Practice modes, the canvas toolbar
// (zoom, reset, key terms, step-through), panning and zooming, the step controls under the canvas,
// and the popup that shows a device's details.
//
// The pieces it uses:
//   topics.js    STUDY_SECTIONS and STUDY_TOPICS (the sidebar list) and StudyData.add (how data files register)
//   scene.js     StudyScene, which draws network scenes
//   views.js     StudyViews, the Learn-mode views (views-cards.js adds 'cards')
//   match.js     StudyMatch (the matching game) and StudyMemory (remembers missed items)
//   routing.js   StudyRouting, the routing engine behind the routing topics
//   terminal.js  StudyTerminal, the command-line simulator
//   views-routing.js, views-cabling.js, views-numbers.js   more Learn views (output, lpm, diagram)
//   blocks.js    StudyBlocks, bigger pieces inside lesson notes (range bars, sortable tables)
//   practice.js  StudyPractice, Practice mode
//   exam.js      StudyExam, the 90-question practice exam (study.html#exam)
//   data/*.js    one file per topic, loaded the first time the topic is opened
//
// It also keeps three small things in this browser's storage: the sidebar filters, the topics the
// visitor has marked "Got it", and whether the canvas is locked for every topic.
(function () {
  'use strict';

  const TOPICS = window.STUDY_TOPICS;
  const SECTIONS = window.STUDY_SECTIONS;
  const $ = (id) => document.getElementById(id);
  const isReady = (topic) => !topic.soon;

  // Earlier versions saved per-topic progress here. The guide no longer tracks progress, so clear it.
  try { localStorage.removeItem('study-progress-v1'); } catch (e) { /* storage blocked */ }

  const els = {
    list: $('topic-list'),
    count: $('topic-count'),
    topicsToggle: $('topics-toggle'),
    topicsPanel: $('topics-panel'),
    topicsCurrent: $('topics-current'),
    title: $('window-topic'),
    canvas: $('canvas'),
    viewport: $('viewport'),
    stage: $('stage'),
    practice: $('practice'),
    modes: document.querySelectorAll('.modes [data-mode]'), // not <html data-mode>, which is the theme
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
    lockBtn: $('tool-lock'),
    lockMenu: $('lock-menu'),
    lockBadge: $('lock-badge'),
    windowExams: $('window-exams'),
    gotIt: $('got-it'),
    improve: $('improve'),
    examPanel: $('exam-panel'),
    objectivePanel: $('objective-panel'),
    examEntry: $('exam-entry'),
    examEntryStatus: $('exam-entry-status'),
    examReturn: $('exam-return'),
    filterQ: $('filter-q'),
    filterExam: $('filter-exam'),
    filterSection: $('filter-section'),
    filterFormat: $('filter-format'),
    filterHideKnown: $('filter-hide-known'),
    filterOnlyImprove: $('filter-only-improve'),
    filterCount: $('filter-count'),
    filterClear: $('filter-clear'),
  };

  // Reads and writes JSON in localStorage, quietly doing nothing where storage is blocked.
  const saved = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked or full */ }
    },
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  // Turns `code`, **bold** and [links](#topic-id) in lesson text into elements, without using innerHTML.
  // A link to a topic that isn't ready yet shows as plain text marked "(coming soon)".
  // [label](projects/page/) links to one of the site's own project pages, opened in the same tab.
  // A literal asterisk is written \* (in a JS string, '\\*'), so bold can contain one: **S\***.
  const unescape = (s) => s.replace(/\\\*/g, '*');
  function rich(text) {
    const frag = document.createDocumentFragment();
    text.split(/(`[^`]+`|\*\*(?:\\\*|[^*])+?\*\*|\[[^\]]+\]\((?:#[\w-]+|projects\/[\w-]+\/)\))/).forEach((part) => {
      if (part.startsWith('`')) frag.appendChild(el('code', null, part.slice(1, -1)));
      else if (part.startsWith('**')) frag.appendChild(el('strong', null, unescape(part.slice(2, -2))));
      else if (part.startsWith('[') && part.includes('](projects/')) {
        const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        const a = el('a', null, label);
        a.href = href;
        frag.appendChild(a);
      } else if (/^\[[^\]]+\]\(#[\w-]+\)$/.test(part)) {
        // Only a whole [label](#topic) link; other text that starts with [, like a JSON array, stays text.
        const [, label, id] = part.match(/^\[([^\]]+)\]\(#([\w-]+)\)$/);
        const target = TOPICS.find((t) => t.id === id);
        if (target && isReady(target)) {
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

  // ---------- 1. Sidebar ----------
  // The guide is a reference, not a course: no scores or completion marks. The only marks are the
  // visitor's own "Got it" ticks, which they set and clear themselves.
  let current = null; // the topic entry being shown
  let data = null;    // its loaded data
  let examShowing = false; // the practice exam is on screen in place of the window (section 11)
  let objectiveShowing = null; // { track, n }: an objective page is on screen in place of the window (section 10b)

  // Which sections are open. The section holding the chosen topic is opened when the topic is
  // opened; the visitor can open and close any section after that.
  const openSections = new Set();

  // "Got it": topics the visitor has marked as understood.
  const KNOWN_KEY = 'study-known-v1';
  const known = new Set(saved.get(KNOWN_KEY, []));
  function setKnown(id, on) {
    if (on) known.add(id); else known.delete(id);
    saved.set(KNOWN_KEY, [...known]);
    drawSidebar();
    drawGotIt();
  }
  function drawGotIt() {
    els.gotIt.checked = !!current && known.has(current.id);
    els.gotIt.disabled = !current;
  }
  els.gotIt.addEventListener('change', () => { if (current) setKnown(current.id, els.gotIt.checked); });

  // "Improve": topics the visitor has flagged because the material or the way it's shown needs work.
  const IMPROVE_KEY = 'study-improve-v1';
  const flagged = new Set(saved.get(IMPROVE_KEY, []));
  function setFlagged(id, on) {
    if (on) flagged.add(id); else flagged.delete(id);
    saved.set(IMPROVE_KEY, [...flagged]);
    drawSidebar();
    drawImprove();
  }
  function drawImprove() {
    els.improve.checked = !!current && flagged.has(current.id);
    els.improve.disabled = !current;
  }
  els.improve.addEventListener('change', () => { if (current) setFlagged(current.id, els.improve.checked); });

  // Filters: search, exam, section, format, and hiding topics marked "Got it". Saved between visits.
  const FILTER_KEY = 'study-filters-v1';
  const NO_FILTER = { q: '', exam: '', section: '', format: '', hideKnown: false, onlyImprove: false };
  const filters = Object.assign({}, NO_FILTER, saved.get(FILTER_KEY, {}));
  const EXAMS = window.STUDY_EXAMS || [];
  const FORMATS = window.STUDY_FORMATS || [];
  // The exam filter lists the tracks (tracks.js), grouped by vendor, then the other exams topics are
  // tagged with (Linux). Picking a track shows the sidebar as that track's domains and objectives.
  const TRACKS = window.STUDY_TRACKS || [];
  const trackOf = (id) => TRACKS.find((t) => t.id === id) || null;
  const objOf = (topic, track) => (topic.obj || {})[track.id] || [];
  // Filters saved before the tracks existed named the exam alone; they open its current version.
  const LEGACY_EXAM = { aplus: 'aplus-1201', netplus: 'netplus-009', secplus: 'secplus-801', ccna: 'ccna-v2' };
  if (LEGACY_EXAM[filters.exam]) filters.exam = LEGACY_EXAM[filters.exam];
  // In a track, the section filter doesn't apply: domains take the sections' place.
  const filtering = () => !!(filters.q.trim() || (filters.exam && !trackOf(filters.exam)) || (filters.section && !trackOf(filters.exam))
    || filters.format || filters.hideKnown || filters.onlyImprove);

  function matches(topic) {
    const track = trackOf(filters.exam);
    if (track) { if (!objOf(topic, track).length) return false; }
    else if (filters.exam && !(topic.exams || []).includes(filters.exam)) return false;
    if (filters.section && !track && topic.section !== filters.section) return false;
    if (filters.format === 'lab' ? !topic.lab : filters.format === 'drill' ? !topic.drill
      : filters.format && topic.format !== filters.format) return false;
    if (filters.hideKnown && known.has(topic.id)) return false;
    if (filters.onlyImprove && !flagged.has(topic.id)) return false;
    const q = filters.q.trim().toLowerCase();
    if (q) {
      const sec = SECTIONS.find((s) => s.id === topic.section);
      const examNames = (topic.exams || []).map((id) => (EXAMS.find((x) => x.id === id) || {}).short || '');
      const hay = [topic.name, topic.id, sec ? sec.name : ''].concat(examNames).join(' ').toLowerCase();
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  }

  function fillSelect(select, any, options) {
    select.replaceChildren(el('option', null, any));
    select.firstChild.value = '';
    for (const o of options) {
      const opt = el('option', null, o.name);
      opt.value = o.id;
      select.appendChild(opt);
    }
  }
  // The exam list: All topics, the tracks under each vendor, then the other exams.
  els.filterExam.replaceChildren(el('option', null, 'All topics'));
  els.filterExam.firstChild.value = '';
  const vendorGroups = new Map();
  for (const t of TRACKS) {
    const vendor = t.vendor || 'CompTIA';
    if (!vendorGroups.has(vendor)) {
      const g = el('optgroup');
      g.label = `${vendor}, by objective`;
      vendorGroups.set(vendor, g);
    }
    const o = el('option', null, t.kind === 'course' ? `${t.name} (${t.version})` : `${t.name} ${t.version} (${t.code})`);
    o.value = t.id;
    vendorGroups.get(vendor).appendChild(o);
  }
  const others = el('optgroup');
  others.label = 'Other';
  for (const x of EXAMS.filter((x) => !TRACKS.some((t) => t.exam === x.id))) {
    const o = el('option', null, x.short);
    o.value = x.id;
    others.appendChild(o);
  }
  els.filterExam.append(...vendorGroups.values(), others);
  fillSelect(els.filterSection, 'All sections', SECTIONS);
  fillSelect(els.filterFormat, 'Any format', FORMATS);

  function showFilters() {
    els.filterQ.value = filters.q;
    els.filterExam.value = filters.exam;
    els.filterSection.value = filters.section;
    els.filterSection.disabled = !!trackOf(filters.exam);
    els.filterFormat.value = filters.format;
    els.filterHideKnown.checked = filters.hideKnown;
    els.filterOnlyImprove.checked = filters.onlyImprove;
  }
  function changeFilters() {
    filters.q = els.filterQ.value;
    filters.exam = els.filterExam.value;
    filters.section = els.filterSection.value;
    filters.format = els.filterFormat.value;
    filters.hideKnown = els.filterHideKnown.checked;
    filters.onlyImprove = els.filterOnlyImprove.checked;
    els.filterSection.disabled = !!trackOf(filters.exam);
    saved.set(FILTER_KEY, filters);
    drawSidebar();
  }
  els.filterQ.addEventListener('input', changeFilters);
  [els.filterExam, els.filterSection, els.filterFormat, els.filterHideKnown, els.filterOnlyImprove]
    .forEach((c) => c.addEventListener('change', changeFilters));
  els.filterClear.addEventListener('click', () => {
    Object.assign(filters, NO_FILTER);
    saved.set(FILTER_KEY, filters);
    showFilters();
    drawSidebar();
    els.filterQ.focus();
  });
  showFilters();

  // The sidebar: one collapsible group per section, each listing its topics. While a filter is on,
  // only matching topics show, sections with none are left out, and the rest show open.
  function drawSidebar() {
    els.list.replaceChildren();
    const active = filtering();
    const track = trackOf(filters.exam);
    const shown = track ? drawTrackSidebar(track, active) : drawSectionSidebar(active);
    const total = TOPICS.filter(isReady).length;
    els.count.textContent = track ? `${track.domains.reduce((n, d) => n + d.objectives.length, 0)} ${track.kind === 'course' ? 'areas' : 'objectives'}` : `${total} topics`;
    els.filterCount.textContent = !active ? '' : shown ? `Showing ${shown} of ${total} topics` : 'No topics match these filters';
    els.filterClear.hidden = !active && !filters.exam;
    drawExamEntry();
  }

  // A collapsible group in the sidebar (a section, or a track's domain), with its header button.
  function sidebarGroup(key, title, countText, open) {
    const group = el('li', 'section');
    const heading = el('h3', 'section-heading');
    const toggle = el('button', 'section-toggle');
    toggle.type = 'button';
    const listId = `group-${key.replace(/[^\w-]/g, '-')}`;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-controls', listId);
    toggle.append(el('span', 'section-name', title), el('span', 'section-count', countText), chevron());
    heading.appendChild(toggle);
    const list = el('ul', 'section-topics');
    list.id = listId;
    list.hidden = !open;
    toggle.addEventListener('click', () => {
      const nowOpen = toggle.getAttribute('aria-expanded') !== 'true';
      if (nowOpen) openSections.add(key); else openSections.delete(key);
      toggle.setAttribute('aria-expanded', String(nowOpen));
      list.hidden = !nowOpen;
    });
    group.append(heading, list);
    els.list.appendChild(group);
    return list;
  }

  // A track: one group per domain (with its weight), listing its objectives, each with the topics
  // tagged to it. An objective shows while filtering if its title matches the search or a topic under
  // it matches the filters. Returns how many topics are listed (a shared topic counts once).
  function drawTrackSidebar(track, active) {
    const q = filters.q.trim().toLowerCase();
    const listed = new Set();
    // First row: the track's practice page (by domain, and the mock exam).
    const practiceRow = el('li', 'track-practice');
    const pa = el('a', 'objective track-practice-link');
    pa.href = `#${track.id}/practice`;
    pa.append(el('span', 'objective-title', 'Practice'),
      el('span', 'track-practice-sub', track.kind === 'course' ? 'Questions by area' : 'By domain, or a weighted mock exam'));
    if (objectiveShowing && objectiveShowing.track === track.id && /^(practice|mock)/.test(objectiveShowing.n)) pa.setAttribute('aria-current', 'page');
    pa.addEventListener('click', closeTopicsMenu);
    practiceRow.appendChild(pa);
    els.list.appendChild(practiceRow);
    for (const domain of track.domains) {
      const rows = [];
      for (const [n, title] of domain.objectives) {
        const topics = TOPICS.filter((t) => objOf(t, track).includes(n) && matches(t));
        const titleHit = q && q.split(/\s+/).every((w) => `${n} ${title}`.toLowerCase().includes(w));
        if (active && !topics.length && !titleHit) continue;
        rows.push({ n, title, topics });
      }
      if (!rows.length) continue;
      const key = `${track.id}/${domain.n}`;
      const here = objectiveShowing && objectiveShowing.track === track.id
        && domain.objectives.some(([n]) => n === objectiveShowing.n);
      if (here) openSections.add(key);
      const name = track.kind === 'course' ? `${domain.n}. ${domain.name}` : `${domain.n} ${domain.name}`;
      const count = domain.weight ? `${domain.weight}% · ${domain.objectives.length} objectives` : 'Topic area';
      const list = sidebarGroup(key, name, count, active || openSections.has(key));
      for (const row of rows) {
        const li = el('li', 'objective-row');
        const a = el('a', 'objective');
        a.href = `#${track.id}/${row.n}`;
        if (track.kind !== 'course') a.appendChild(el('span', 'objective-num', row.n));
        a.appendChild(el('span', 'objective-title', track.kind === 'course' ? 'Overview and practice' : row.title));
        if (objectiveShowing && objectiveShowing.track === track.id && objectiveShowing.n === row.n) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', closeTopicsMenu);
        li.appendChild(a);
        if (row.topics.length) {
          const sub = el('ul', 'objective-topics');
          for (const t of row.topics) { sub.appendChild(topicRow(t)); listed.add(t.id); }
          li.appendChild(sub);
        }
        list.appendChild(li);
      }
    }
    return listed.size;
  }

  // All topics: one group per section.
  function drawSectionSidebar(active) {
    let shown = 0;
    for (const sec of SECTIONS) {
      const topics = TOPICS.filter((t) => t.section === sec.id && matches(t));
      if (!topics.length) continue;
      shown += topics.length;
      const all = TOPICS.filter((t) => t.section === sec.id).length;
      const count = active && topics.length < all ? `${topics.length} of ${all} topics` : `${all} topic${all === 1 ? '' : 's'}`;
      const list = sidebarGroup(sec.id, sec.name, count, active || openSections.has(sec.id));
      for (const topic of topics) list.appendChild(topicRow(topic));
    }
    return shown;
  }

  // One topic in the sidebar: its button (or "Coming soon"), and the visitor's "Got it" tick.
  function topicRow(topic) {
    const li = el('li', 'topic-row' + (known.has(topic.id) ? ' is-known' : ''));
    const name = el('span', 'topic-name', topic.name);
    let item;
    if (isReady(topic)) {
      item = el('button', 'topic');
      item.type = 'button';
      item.appendChild(name);
      if (flagged.has(topic.id)) {
        const flag = el('span', 'topic-flag', '⚑');
        flag.title = 'Flagged "Improve"';
        flag.setAttribute('aria-label', 'flagged to improve');
        item.appendChild(flag);
      }
      if (current && current.id === topic.id && !examShowing && !objectiveShowing) item.setAttribute('aria-current', 'true');
      item.addEventListener('click', () => { openTopic(topic.id); closeTopicsMenu(); });
    } else {
      item = el('div', 'topic is-soon');
      item.setAttribute('aria-disabled', 'true');
      item.append(name, el('span', 'topic-tag', 'Coming soon'));
    }
    li.appendChild(item);
    if (isReady(topic)) {
      // The visitor's own "Got it" tick, beside the topic (not inside its button).
      const box = el('input', 'topic-known');
      box.type = 'checkbox';
      box.checked = known.has(topic.id);
      box.title = box.checked ? 'Marked "Got it". Untick to clear.' : 'Mark "Got it"';
      box.setAttribute('aria-label', `Got it: ${topic.name}`);
      box.addEventListener('change', () => setKnown(topic.id, box.checked));
      li.appendChild(box);
    }
    return li;
  }

  // The small arrow on a section header; it turns when the section opens.
  function chevron() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'section-chevron');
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

  // ---------- 2. Loading and opening topics ----------
  // A topic's data file is loaded the first time it's opened, by adding a <script> tag. A topic with
  // a file shares another topic's data file, which registers both.
  function loadTopic(topic) {
    if (window.STUDY_DATA[topic.id]) return Promise.resolve(window.STUDY_DATA[topic.id]);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `study/data/${topic.file || topic.id}.js`;
      script.onload = () => (window.STUDY_DATA[topic.id]
        ? resolve(window.STUDY_DATA[topic.id])
        : reject(new Error(`${script.src} loaded but didn't call StudyData.add with id "${topic.id}"`)));
      script.onerror = () => reject(new Error(`Couldn't load ${script.src}`));
      document.head.appendChild(script);
    });
  }

  // A track's write-ups and questions (study/data/track-<id>.js), loaded the same way.
  function loadTrackFile(id) {
    if (window.STUDY_TRACK_DATA[id]) return Promise.resolve(window.STUDY_TRACK_DATA[id]);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `study/data/track-${id}.js`;
      script.onload = () => (window.STUDY_TRACK_DATA[id]
        ? resolve(window.STUDY_TRACK_DATA[id])
        : reject(new Error(`${script.src} loaded but didn't call StudyData.addTrack with id "${id}"`)));
      script.onerror = () => reject(new Error(`Couldn't load ${script.src}`));
      document.head.appendChild(script);
    });
  }

  // Loads a track's data and fills in any objective that borrows from another track's objective
  // (see "from" in objectives.js), so callers always get complete notes and questions. Borrowed
  // notes and questions come first, then the objective's own. Caveats are never borrowed, because
  // they're usually about one exam version.
  async function loadTrack(id) {
    const data = await loadTrackFile(id);
    if (data.resolved) return data;
    const entries = Object.values(data.objectives || {});
    const needed = new Set(entries.flatMap((e) => (e.from || []).map((f) => f.track)));
    needed.delete(id);
    await Promise.all([...needed].map(loadTrackFile));
    for (const entry of entries) {
      if (!entry.from) continue;
      const notes = [], questions = [];
      for (const f of entry.from) {
        const src = ((window.STUDY_TRACK_DATA[f.track] || {}).objectives || {})[f.n];
        if (!src) continue;
        const pick = (list, want, key) => (want === false ? [] : want && want !== true
          ? list.filter((x) => want.includes(x[key])) : list);
        notes.push(...pick(src.notes || [], f.notes, 'title'));
        questions.push(...pick(src.questions || [], f.questions, 'id'));
      }
      entry.notes = notes.concat(entry.notes || []);
      entry.questions = questions.concat(entry.questions || []);
    }
    data.resolved = true;
    return data;
  }

  let mode = 'learn';

  async function openTopic(id) {
    const topic = TOPICS.find((t) => t.id === id && isReady(t)) || TOPICS.find(isReady);
    hideExam();
    hideObjective();
    if (!current || current.id !== topic.id) setLock(lockAll ? 'all' : 'off'); // a topic lock ends with the topic
    current = topic;
    openSections.add(topic.section); // make sure the chosen topic's section is open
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
    els.topicsCurrent.textContent = topic.name;
    drawGotIt();
    drawImprove();
    // The exams the topic is on, as small chips beside the title.
    els.windowExams.replaceChildren(...(topic.exams || []).map((x) => {
      const exam = EXAMS.find((e) => e.id === x);
      const chip = el('span', 'exam-chip', exam ? exam.short : x);
      if (exam) chip.title = exam.name;
      return chip;
    }));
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
    drawTerms();
    drawLesson();
    setMode(mode);
  }

  // ---------- 3. Learn and Practice modes ----------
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
      // Tabbed practice. Which terminal challenges were solved is kept for this visit only, so
      // switching tabs or modes doesn't lose the ticks; nothing is saved.
      const topic = current;
      practiceRun = window.StudyPractice.tabs(els.practice, data, {
        state: solved[topic.id],
        onProgress: (state) => { solved[topic.id] = state; },
        onLearn: () => setMode('learn'),
      });
    } else {
      els.practice.replaceChildren();
      window.StudyPractice.start(els.practice, data, { onLearn: () => setMode('learn') });
    }
  }
  els.modes.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  const solved = {}; // topic id -> { terminal: [solved challenge ids] }, for this visit only

  // What the Learn views can ask the app to do.
  const viewContext = {
    setStep: (i) => { stopPlay(); goStep(i); },
    showDevice,
    setExtra,
    rich,
  };

  // ---------- 4. Steps: Previous / Play / Next ----------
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

  // While playing, a bar under the caption (and a line along the bottom of the Pause button) fills up
  // over the time the step stays on screen, so it's clear Play is running and when the next step comes.
  const countdown = document.createElement('div');
  countdown.className = 'play-countdown';
  countdown.hidden = true;
  countdown.setAttribute('aria-hidden', 'true');   // screen readers already hear each new caption
  countdown.appendChild(document.createElement('span'));
  els.caption.after(countdown);
  function startCountdown(ms) {
    countdown.hidden = false;
    for (const node of [countdown, els.play]) {
      node.style.setProperty('--play-ms', ms + 'ms');
      node.classList.remove('is-counting');
      void node.offsetWidth;   // restart the fill from empty
      node.classList.add('is-counting');
    }
  }
  function endCountdown() {
    countdown.hidden = true;
    countdown.classList.remove('is-counting');
    els.play.classList.remove('is-counting');
  }

  async function play() {
    const token = ++playToken;
    playing = true;
    drawPlay();
    if (step >= view.count - 1) goStep(-1); // at the end: start again from the overview
    while (token === playToken && step < view.count - 1) {
      await goStep(step + 1);
      if (token !== playToken) return;
      if (step >= view.count - 1) break;   // the last step: nothing to count down to
      const ms = readingTime(els.caption.textContent);
      startCountdown(ms);
      await wait(ms);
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
    if (!playing) endCountdown();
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

  // ---------- 5. Zoom and pan ----------
  // The stage (what's drawn) is moved and scaled with a CSS transform inside the viewport.
  const zoom = { scale: 1, x: 0, y: 0 };
  const MIN = 0.4;
  const MAX = 4;
  const KEEP = 60; // pixels of the drawing that always stay on screen, so it can't be lost by panning
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  let focused = false; // focus mode (section 6); the wheel zooms without Ctrl while it's on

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
    els.zoomIn.disabled = mode !== 'learn' || scale >= MAX || locked();
    els.zoomOut.disabled = mode !== 'learn' || scale <= MIN || locked();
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
  const zoomCenter = (factor) => { if (!locked()) zoomAt(factor, els.viewport.clientWidth / 2, els.viewport.clientHeight / 2); };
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

  // The lock keeps the drawing where it is, so clicking around it can't drag or zoom it by accident.
  // Clicks on devices, links and buttons still work. Three settings:
  //   off    drag, pinch, wheel and keys move the drawing as usual
  //   topic  locked until another topic is opened
  //   all    locked on every topic, and saved so it's still on after a reload
  // Reset view still works while locked, as a deliberate way back to the start.
  const LOCK_KEY = 'study-lock';
  let lockAll = saved.get(LOCK_KEY, '') === 'all';
  let lockMode = lockAll ? 'all' : 'off';
  const locked = () => lockMode !== 'off';
  const LOCK_LABELS = { off: 'Lock the view: off', topic: 'View locked for this topic', all: 'View locked for every topic' };

  function setLock(next) {
    lockMode = next;
    lockAll = next === 'all';
    saved.set(LOCK_KEY, lockAll ? 'all' : '');
    els.lockMenu.querySelectorAll('input').forEach((r) => { r.checked = r.value === next; });
    els.lockBtn.setAttribute('aria-label', LOCK_LABELS[next]);
    els.lockBtn.title = LOCK_LABELS[next];
    els.lockBtn.dataset.lock = next;
    els.lockBadge.textContent = next === 'all' ? 'All' : '';
    els.viewport.classList.toggle('is-locked', locked());
    // Drop any drag or pinch under way.
    pointers.clear();
    pan = null;
    pinch = null;
    els.viewport.classList.remove('is-panning');
    applyZoom();
  }

  function openLockMenu(open) {
    els.lockMenu.hidden = !open;
    els.lockBtn.setAttribute('aria-expanded', String(open));
    if (open) (els.lockMenu.querySelector('input:checked') || els.lockMenu.querySelector('input')).focus();
  }
  els.lockBtn.addEventListener('click', () => openLockMenu(els.lockMenu.hidden));
  els.lockMenu.addEventListener('change', (e) => { setLock(e.target.value); });
  // Enter or a click on a choice closes the menu; arrow keys move between choices without closing it.
  els.lockMenu.addEventListener('click', (e) => {
    if (e.target.matches('input')) { openLockMenu(false); els.lockBtn.focus(); }
  });
  els.lockMenu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); openLockMenu(false); els.lockBtn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!els.lockMenu.hidden && !e.target.closest('.lock-wrap')) openLockMenu(false);
  });

  // Dragging pans; two fingers pinch to zoom. A drag only starts after the pointer moves a few
  // pixels, so ordinary clicks on devices and buttons still work.
  const pointers = new Map();
  let pan = null;
  let pinch = null;
  let dragged = false;

  els.viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (locked() || e.target.closest('select, input, textarea')) return;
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
    if (mode !== 'learn' || locked() || (!e.ctrlKey && !focused)) return;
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
    if (!focused || mode !== 'learn' || locked() || e.target.closest('button, a, input, select, textarea')) return;
    e.preventDefault();
    const rect = els.viewport.getBoundingClientRect();
    zoomAt(e.shiftKey ? 1 / 1.6 : 1.6, e.clientX - rect.left, e.clientY - rect.top);
  });

  // Keyboard: with the canvas focused, arrow keys pan, + and - zoom, 0 resets.
  // (In focus mode, + - and 0 work from anywhere: see section 6.)
  els.viewport.addEventListener('keydown', (e) => {
    if (e.target !== els.viewport) return;
    if (locked() && e.key !== '0') return; // locked: only reset still works
    const moves = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    if (moves[e.key]) { zoom.x += moves[e.key][0]; zoom.y += moves[e.key][1]; applyZoom(); }
    else if (e.key === '+' || e.key === '=') zoomCenter(1.25);
    else if (e.key === '-') zoomCenter(1 / 1.25);
    else if (e.key === '0') resetView();
    else return;
    e.preventDefault();
  });

  // ---------- 6. Focus mode ----------
  // The window fills the screen: the canvas takes the space left over and the step caption stays
  // in view under it, so nothing needs scrolling to read. It also asks for real fullscreen to hide
  // the browser's own bars; where that's refused (iPhone Safari), the CSS alone fills the tab.
  // F toggles it; Esc leaves it; in Learn, the left and right arrow keys step and + - 0 zoom.
  // The canvas then works like a map: wheel to zoom, drag to pan (section 5). It opens fitted to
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
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || isTyping(e.target) || examShowing) return;
    // Practice games use letter keys of their own, so F only works outside them.
    if ((e.key === 'f' || e.key === 'F') && !els.practice.contains(e.target)) {
      setFocus(!focused);
      e.preventDefault();
    } else if (focused && mode === 'learn' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')
      && !els.viewport.contains(e.target)) {
      (e.key === 'ArrowRight' ? els.next : els.prev).click();
      e.preventDefault();
    } else if (focused && mode === 'learn' && ['+', '=', '-', '0'].includes(e.key) && (e.key === '0' || !locked())) {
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
    if (!els.lockMenu.hidden) { openLockMenu(false); els.lockBtn.focus(); }
    else if (!els.popup.hidden) hidePopup(true);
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
    renderNotes(els.lesson, data.learn.notes || [], data.learn.caveats || []);
  }
  // Fills a container with notes and "Good to know" caveats. Also used by objective pages.
  function renderNotes(container, notes, caveats) {
    container.replaceChildren();
    for (const note of notes) {
      const section = el('section', 'note' + (note.block || note.wide ? ' note-wide' : '') + (note.kind ? ` note-${note.kind}` : ''));
      section.appendChild(el('h3', null, note.title));
      for (const p of [].concat(note.text || [])) section.appendChild(el('p')).appendChild(rich(p));
      if (note.list) {
        const ul = el('ul');
        for (const item of note.list) ul.appendChild(el('li')).appendChild(rich(item));
        section.appendChild(ul);
      }
      if (note.block) section.appendChild(window.StudyBlocks.render(note.block));
      container.appendChild(section);
    }
    if (caveats.length) {
      const section = el('section', 'note note-caveat');
      section.appendChild(el('h3', null, 'Good to know'));
      const ul = el('ul');
      for (const item of caveats) ul.appendChild(el('li')).appendChild(rich(item));
      section.appendChild(ul);
      container.appendChild(section);
    }
  }

  // ---------- 10. Practice exam ----------
  // study.html#exam shows the exam (exam.js) in place of the window. The exam saves itself, so the
  // visitor can open a topic to check something and come back with "Back to exam".
  const exam = window.StudyExam ? window.StudyExam.create(els.examPanel, {
    topics: TOPICS,
    exams: EXAMS,
    loadTopic,
    goTopic: (id) => { location.hash = id; },
    onChange: drawExamEntry,
  }) : null;

  // The sidebar entry, with how far an exam in progress has got.
  function drawExamEntry() {
    const s = window.StudyExam ? window.StudyExam.status() : null;
    const running = !!(s && !s.finished);
    els.examEntryStatus.textContent = running
      ? `In progress · ${s.answered} of ${s.total} answered`
      : '90 questions, by exam or from every topic';
    els.examEntry.classList.toggle('is-running', running);
    if (examShowing) els.examEntry.setAttribute('aria-current', 'page');
    else els.examEntry.removeAttribute('aria-current');
    els.examReturn.hidden = !running || examShowing;
  }

  function showExam() {
    if (!exam) return;
    hideObjective();
    if (!examShowing) {
      examShowing = true;
      setFocus(false);
      stopPlay();
      hidePopup();
      closeDrawer();
      els.window.hidden = true;
      els.examPanel.hidden = false;
    }
    els.topicsCurrent.textContent = 'Practice exam';
    document.title = 'Practice exam · Study · John Cooper II';
    closeTopicsMenu();
    drawSidebar();
    exam.show();
    els.examPanel.scrollIntoView({ block: 'start' });
  }

  function hideExam() {
    if (!examShowing) return;
    examShowing = false;
    exam.hide();
    els.examPanel.hidden = true;
    els.window.hidden = false;
    if (current) {
      els.topicsCurrent.textContent = current.name;
      document.title = `${current.name} · Study · John Cooper II`;
    }
    drawSidebar();
    // Views that measure themselves were laid out while hidden.
    window.dispatchEvent(new Event('resize'));
  }

  // ---------- 10b. Objective pages ----------
  // study.html#secplus-801/1.1 shows one exam objective (objectives.js) in place of the window.
  // Opening one also picks its track in the exam filter, so the sidebar shows where it sits.
  const objectives = window.StudyObjectives ? window.StudyObjectives.create(els.objectivePanel, {
    tracks: TRACKS,
    topics: TOPICS.filter(isReady),
    loadTrack,
    rich,
    renderNotes,
    goTopic: (id) => { location.hash = id; },
  }) : null;

  function showObjective(trackId, n) {
    const track = trackOf(trackId);
    if (!objectives || !track || !window.StudyObjectives.isPage(track, n)) return false;
    hideExam();
    if (!objectiveShowing) {
      setFocus(false);
      stopPlay();
      hidePopup();
      closeDrawer();
      els.window.hidden = true;
      els.objectivePanel.hidden = false;
    }
    objectiveShowing = { track: trackId, n };
    if (filters.exam !== trackId) {
      filters.exam = trackId;
      saved.set(FILTER_KEY, filters);
      showFilters();
    }
    const page = n === 'practice' ? 'practice' : n === 'mock' ? 'mock exam' : n.startsWith('practice/') ? `domain ${n.slice(9)} practice` : null;
    const title = page ? `${track.name} ${track.version} ${page}`
      : track.kind === 'course' ? `${track.name}: area ${n}` : `${track.name} ${track.version} ${n}`;
    els.topicsCurrent.textContent = title;
    document.title = `${title} · Study · John Cooper II`;
    closeTopicsMenu();
    drawSidebar();
    objectives.show(trackId, n);
    els.objectivePanel.scrollIntoView({ block: 'start' });
    return true;
  }

  function hideObjective() {
    if (!objectiveShowing) return;
    objectiveShowing = null;
    objectives.hide();
    els.objectivePanel.hidden = true;
    els.window.hidden = false;
    if (current) {
      els.topicsCurrent.textContent = current.name;
      document.title = `${current.name} · Study · John Cooper II`;
    }
    drawSidebar();
    window.dispatchEvent(new Event('resize'));
  }

  // ---------- 11. Start ----------
  // Opens the topic named in the address (study.html#firewall), the exam (study.html#exam), an
  // objective (study.html#secplus-801/1.1), a track's practice page (study.html#secplus-801/practice,
  // .../practice/2, .../mock), or the first topic.
  function route() {
    const id = location.hash.slice(1);
    if (id === 'exam' && exam) { showExam(); return; }
    const obj = id.match(/^([\w-]+)\/(\d+(?:\.\d+)?|practice(?:\/\d+)?|mock)$/);
    // A course (Cloud Essentials) has no exam to simulate, so its mock address opens its practice page.
    if (obj && obj[2] === 'mock' && (trackOf(obj[1]) || {}).kind === 'course') {
      location.replace(`#${obj[1]}/practice`);
      return;
    }
    if (obj && showObjective(obj[1], obj[2])) return;
    if (objectiveShowing && current && id === current.id) { hideObjective(); return; }
    if (!current || id !== current.id) openTopic(id);
    else hideExam(); // back from the exam to the topic that was already open
  }
  window.addEventListener('hashchange', route);
  setLock(lockMode);
  drawGotIt();
  drawImprove();
  drawSidebar();
  route();
})();
