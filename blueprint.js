// blueprint.js: Blueprint mode, on every page of the site. Turned on with the grid button in the pill
// at the bottom left (theme.js builds the pill; this adds the button, which shows in light and dark mode).
// It strips the page down to line art on blueprint paper and labels the site's own features: each gets
// a numbered tag, and clicking a tag opens a spec card (what it is, how it works, why it's built that
// way, and where the code lives). The spec sheet at the bottom lists every feature on the page.
// Its styles are in blueprint.css. Load it in the <head>, after theme.js, with a plain <script src>,
// so a visitor who left Blueprint mode on doesn't see a flash of the normal page.
// The choice is remembered in the browser like the other theme choices, so it follows the visitor
// from page to page. ?blueprint=on or off in the address also works.
(function blueprint() {
  // ---------- The features ----------
  // One entry per feature: the element it labels (a CSS selector), the spec card's text, and the
  // pages it's on: index, portfolio, study, roadmap, recruiter or buildlog (any build log); no pages
  // means every page. If the selector finds nothing, the feature is simply left out, so renaming
  // something can't break the overlay. place: where the tag sits around the element:
  // 'tl' top left (default), 'tr' top right, 'bl' bottom left or 'br' bottom right. A tag that
  // would leave the window flips to the other side.
  const ALL_FEATURES = [
    // ----- Every page -----
    {
      sel: '.brand[data-callout]', name: 'Hint bubbles', place: 'bl',
      what: 'Small speech bubbles that point at things: "Change the theme", "Click to return home", and the email address on hover.',
      how: 'callout.js reads data-callout attributes (text, side, delay, how long it stays, and an optional event that triggers it), measures the target and places the bubble with its tail. Only one bubble shows at a time, and a bubble on a pinned element stays pinned with it.',
      why: 'A nudge instead of a tour. Hints show once, leave on their own, and any page adds one with an attribute instead of new code.',
      file: 'callout.js · callout.css',
    },
    {
      sel: 'nav:not(.section-wheel):not(.controls)', name: 'Menu bar', place: 'bl', pages: ['index', 'portfolio', 'study', 'roadmap', 'buildlog'],
      what: 'The top bar that stays put while the page scrolls, with the current page marked.',
      how: 'position: sticky with a see-through background and a blur behind it. On small phones the links tighten up so the bar stays on one line, and on the home page the links the section wheel already covers hide on desktop.',
      why: 'Every part of the site is one click away from anywhere, without a hamburger menu.',
      file: 'Each page\'s Nav styles · theme.css',
    },
    {
      sel: '.theme-control', name: 'Theme control', place: 'tr',
      what: 'Light or dark mode and four accent colours. Even the browser tab\'s icon is redrawn in the chosen colours.',
      how: 'Choices are saved in the browser and applied in the <head> before the page draws, so there\'s no flash of the wrong theme. The colours fold away to the current one, and on phones the whole control moves into the pull-out tab.',
      why: 'Visitors pick how they read the site, and every page remembers it.',
      file: 'theme.js · theme.css',
    },
    {
      sel: '.light-style', name: 'Blueprint & light style', place: 'tl',
      what: 'The Blueprint button, and in light mode: Charcoal, a copy of the printed resume, or Colours, the resume plus the chosen accent.',
      how: 'A pull-out tab: only the Blueprint button and the arrow show until it is hovered, tabbed into or tapped. In dark mode it holds just the Blueprint button. Blueprint mode itself swaps the theme\'s colours for blueprint paper and reads this list of features to draw the tags.',
      why: 'Light mode can match the resume exactly, and Blueprint mode shows how the site is put together.',
      file: 'theme.js · theme.css · blueprint.js · blueprint.css',
    },

    // ----- Home page -----
    {
      sel: '#portfolio-link', name: 'New entry tag', place: 'bl', pages: ['index'],
      what: 'The newest addition to the site gets a NEW tag, and a badge pointing at it slides in shortly after the page loads.',
      how: 'Anything can be marked with data-new (a date) and data-new-label. The script finds the newest date and tags only that item. The badge shows after 1.5 s and fades after 10 s; after 30 days both retire on their own. data-new-open moves the tag onto a card in the portfolio.',
      why: 'Returning visitors see what changed, and flagging something new is one attribute, not an edit in three places.',
      file: 'index.html · script section 3',
    },
    {
      sel: '.hero h1', name: 'Name to logo', place: 'tl', pages: ['index'],
      what: 'As the page scrolls, the big name shrinks and rises into the logo in the menu bar. Scrolling back up reverses it.',
      how: 'The name and the logo are measured once at rest. On each animation frame the name moves 1 px per pixel scrolled and scales down, then cross-fades into the logo over the last fifth of the trip. With reduced motion turned on, it simply swaps.',
      why: 'It ties the intro to the logo, so the name never disappears while you read.',
      file: 'index.html · script section 6',
    },
    {
      sel: '.hero .btn.primary', name: 'PDF preview window', place: 'bl', pages: ['index'],
      what: 'PDF links (the resume, the certificates) open in a window on the page instead of a new tab.',
      how: 'One click handler catches every link to a .pdf and loads it into a <dialog> with an iframe, titled from data-title or its card. Ctrl, Shift and middle clicks still open a tab. Phones that can\'t draw a PDF get Download and Open in new tab buttons, and closing the window unloads the file.',
      why: 'Visitors keep their place on the page. With JavaScript off, the links still work as plain links.',
      file: 'index.html · script section 4',
    },
    {
      sel: '.recruiter-btn', name: 'Recruiter view', place: 'tr', pages: ['index'],
      what: 'Turns the site into a slide deck of the points a recruiter looks for. The shine, glow and sparkles are pure CSS and stop when reduced motion is on.',
      how: 'recruiter.html fetches this page, the portfolio, its build logs and the roadmap each time it opens and builds the slides from them. A slide whose source is missing is skipped.',
      why: 'One source of truth: the deck can never fall behind the site.',
      file: 'recruiter.html',
    },
    {
      sel: '.terminal', name: 'Traceroute terminal', place: 'tl', pages: ['index'],
      what: 'My classes shown as the hops of a traceroute, typed out once when the page loads.',
      how: 'The full list is already in the HTML. The script types the command a character at a time, then prints each class with a pause by status (pending hops "time out" slower). The box is locked at its final height so the page doesn\'t jump.',
      why: 'Degree progress told in networking terms. Without JavaScript, or with reduced motion, the finished list just shows.',
      file: 'index.html · script section 1',
    },
    {
      sel: '.stats', name: 'Reveal on scroll', place: 'tl', pages: ['index'],
      what: 'Each section fades and rises in the first time it reaches the screen.',
      how: 'One IntersectionObserver watches every .reveal element. Once 12% of it is on screen it gets .visible, and the observer stops watching it.',
      why: 'No scroll listeners running all the time, and each section animates once only.',
      file: 'index.html · script section 2',
    },
    {
      sel: '.section-wheel', name: 'Section wheel', place: 'tl', pages: ['index'],
      what: 'A wheel beside the content that turns to follow the section you\'re reading. The two sections above and below are faded and can be clicked.',
      how: 'A section is in focus once its top passes a reading line 35% down the window, and the wheel turns smoothly over the last 120 px before the next one. It is built only on wide screens with a mouse and removed if the window shrinks.',
      why: 'You always know where you are on a long page, without a table of contents in the way.',
      file: 'index.html · script section 7',
    },
    {
      sel: '#email-btn', name: 'Scraper-safe email', place: 'tl', pages: ['index'],
      what: 'Email me copies my address with one click. Hovering shows it in a bubble.',
      how: 'The address never appears in the HTML: the script puts it together from parts when the page loads. Copying uses the clipboard API, with a hidden text box as the fallback, and the button reads Copied! for a moment.',
      why: 'People get a one-click copy, while bots that harvest addresses from the page source find nothing.',
      file: 'index.html · script section 8',
    },
    {
      sel: '#portfolio-continue', name: 'Portfolio view', place: 'tl', pages: ['index'],
      what: 'The portfolio opens in place, without loading a new page. This link waits hidden until you reach the end of the page.',
      how: 'portfolio.html is fetched once and its content swapped in. The address becomes #portfolio, so Back, refresh and shared links all work.',
      why: 'Projects live in one file but open instantly from here.',
      file: 'index.html · script sections 2b and 5',
    },

    // ----- Portfolio -----
    {
      sel: '.lab-intro', name: 'Facts card', place: 'tl', pages: ['portfolio'],
      what: 'A short card of what I enjoy, how I learn, my priorities and what\'s coming next.',
      how: 'A plain definition list laid out as a two-column grid: labels on the left, answers on the right. On phones it drops to one column.',
      why: 'Readable at a glance, and the Recruiter view reuses it for its "How I work" slide.',
      file: 'portfolio.html',
    },
    {
      sel: '.era', name: 'Eras', place: 'tl', pages: ['portfolio'],
      what: 'The projects grouped by period, each with its years, a note, and a quote or checklist where one fits.',
      how: 'Static HTML with no script at all. The same markup is loaded into the home page\'s Portfolio view and read by the Recruiter view, so it\'s written once.',
      why: 'One place to edit, three places it shows up.',
      file: 'portfolio.html',
    },
    {
      sel: '.project', name: 'Project cards', place: 'tl', pages: ['portfolio'],
      what: 'Each project with its date, a description and its links: Live demo, Code and Build log.',
      how: 'Every card has an id, so the home page\'s New entry tag and a build log\'s ← Portfolio link can point straight at it. Any card with a Build log link gets its own slide in the Recruiter view.',
      why: 'Adding a project is one card; everything that lists projects picks it up.',
      file: 'portfolio.html',
    },

    // ----- Build logs -----
    {
      sel: '.toc', name: 'Contents', place: 'tl', pages: ['buildlog'],
      what: 'The list of the log\'s sections, with the one you\'re reading highlighted.',
      how: 'While scrolling, the script finds the last section whose top has passed a line 30% down the window and marks its link.',
      why: 'Long write-ups stay easy to move around in.',
      file: 'The log\'s index.html · script',
    },
    {
      sel: '.diagram', name: 'Diagrams', place: 'tl', pages: ['buildlog'],
      what: 'How the pieces connect, drawn for this log.',
      how: 'Inline SVG with no image files, so it\'s sharp at any size and follows the theme\'s colours. Each one carries a text description for screen readers.',
      why: 'One picture of the setup saves a page of explanation.',
      file: 'The log\'s index.html',
    },
    {
      sel: '.roadblock', name: 'Roadblocks', place: 'tl', pages: ['buildlog'],
      what: 'Each problem I hit, written the same way: the roadblock, its cause and the fix.',
      how: 'One styled block, used the same way in every log, so they read alike and stand out from the steps.',
      why: 'The fixes are the useful part of a build log, so they\'re easy to find.',
      file: 'The log\'s index.html',
    },
    {
      sel: '.cmd', name: 'Command breakdowns', place: 'tl', pages: ['buildlog'],
      what: 'Commands shown with a key underneath explaining each part.',
      how: 'A code block followed by a definition list: each flag or argument, then what it does.',
      why: 'Anyone following along learns what a command does, not just what to type.',
      file: 'The log\'s index.html',
    },
    {
      sel: '.author-note', name: 'Why I chose this', place: 'tl', pages: ['buildlog'],
      what: 'Notes on the decisions behind the build: why this tool, why this setup.',
      how: 'An aside with a label, set off from the steps. The Recruiter view puts them on the log\'s slide.',
      why: 'It shows the reasoning, not just the steps.',
      file: 'The log\'s index.html',
    },
    {
      sel: '#quest-log', name: 'Skills unlocked', place: 'tl', pages: ['buildlog'],
      what: 'The skills the build trained, as achievement cards. The first time they scroll into view, the XP bar fills and the cards unlock one by one.',
      how: 'skills.js holds one list of every log and the skills it trained, so a skill\'s level is how many logs so far used it: Lv 1 the first time, then Level up. The unlock plays once, and not at all with reduced motion.',
      why: 'Skills grow from log to log, and one shared list keeps every log\'s levels right.',
      file: 'projects/skills.js · projects/skills.css',
    },

    // ----- Study -----
    {
      sel: '.topics', name: 'Topic list', place: 'tl', pages: ['study'],
      what: 'Every topic, by exam and section, with search and filters, and the practice exam at the top.',
      how: 'Built from study/topics.js. Each topic\'s content is its own file, loaded the first time it\'s opened. The filters and your Got it and Improve marks are saved in this browser.',
      why: 'The page stays fast however many topics it holds, and marks are private to the visitor.',
      file: 'study/app.js · study/topics.js',
    },
    {
      sel: '.modes', name: 'Learn / Practice', place: 'tl', pages: ['study'],
      what: 'Learn explains a topic visually; Practice tests it.',
      how: 'Learn draws a scene with the view for that topic, such as a network diagram, a routing table or flash cards. Practice swaps in quizzes and a matching game, and remembers what you missed.',
      why: 'Read it, then prove it, without leaving the topic.',
      file: 'study/views*.js · study/practice.js · study/match.js',
    },
    {
      sel: '.toolbar', name: 'Canvas tools', place: 'bl', pages: ['study'],
      what: 'Zoom, reset, lock, key terms and step through.',
      how: 'The lock has three settings: off, this topic, or every topic (saved in the browser). Key terms opens a drawer of definitions for the topic.',
      why: 'Diagrams can be explored freely, or held still while clicking around them.',
      file: 'study/app.js',
    },
    {
      sel: '#viewport', name: 'Pan and zoom canvas', place: 'br', pages: ['study'],
      what: 'The drawing area. Drag or use the arrow keys to pan; plus and minus zoom; 0 resets.',
      how: 'Scenes are drawn by study/scene.js into a stage that\'s moved and scaled as one piece. Clicking a device opens its details.',
      why: 'Big network drawings fit any screen without shrinking the text to nothing.',
      file: 'study/scene.js · study/app.js',
    },
    {
      sel: '#stepbar', name: 'Step-through', place: 'tl', pages: ['study'],
      what: 'Previous, Play and Next walk through a topic one step at a time, with a caption for each.',
      how: 'Each step changes what the scene highlights and updates the caption, which screen readers announce.',
      why: 'A process makes more sense played in order, one step at a time, than shown all at once.',
      file: 'study/app.js',
    },
    {
      sel: '#focus-toggle', name: 'Focus mode', place: 'tr', pages: ['study'],
      what: 'The window fills the screen, so the diagram is bigger and the caption stays in view. F toggles it.',
      how: 'The window switches to a full-screen layout and fits the drawing to it, and a short hint shows how to zoom and pan. While it\'s on, the mouse wheel zooms without Ctrl.',
      why: 'Room to study a diagram without the rest of the page in the way.',
      file: 'study/app.js · study/study.css',
    },

    // ----- Roadmap -----
    {
      sel: '#filters', name: 'Track filters', place: 'tl', pages: ['roadmap'],
      what: 'Show or hide each track: Education, Certifications, Homelab and Personal Progression.',
      how: 'Toggling a track redraws the map with only the tracks shown, and reopens the details card if its item is still on the map.',
      why: 'Follow one path without the others in the way.',
      file: 'roadmap.html · script',
    },
    {
      sel: '#diagram', name: 'Branch map', place: 'tl', pages: ['roadmap'],
      what: 'Each track as a line running from what\'s done, through "I am here", into what\'s next. A plan that builds on another branches off below it.',
      how: 'Drawn from data/roadmap.json, the only file to edit. Branches are packed into rows so they never cross. Phones are too narrow for the map, so they get a line board instead: a section per track and status.',
      why: 'Progress and plans in one picture, kept current by editing data rather than drawings.',
      file: 'roadmap.html · data/roadmap.json',
    },
    {
      sel: '.stop', name: 'Stops', place: 'tr', pages: ['roadmap'],
      what: 'Each item on the map. Hover for a quick card, click for the full details: how it was done and what went wrong.',
      how: 'Every stop is a button for the keyboard too. Opening one lights up what it\'s connected to, and on phones the details open as a sheet.',
      why: 'The map stays clean, with the detail one click away.',
      file: 'roadmap.html · script',
    },

    // ----- Recruiter view -----
    {
      sel: '#deck', name: 'Live slide deck', place: 'tl', pages: ['recruiter'],
      what: 'The site\'s main points as 16:9 slides.',
      how: 'Each time it opens, it fetches the home page, the portfolio, every build log and the roadmap, and builds the slides from them. Each slide is built on its own, so one that fails is skipped instead of breaking the deck. It scales with the window, and on phones each slide scrolls.',
      why: 'It can never fall out of date: change the site and the deck follows.',
      file: 'recruiter.html',
    },
    {
      sel: '.controls', name: 'Slide controls', place: 'tl', pages: ['recruiter'],
      what: 'Arrows, a dot per slide, and the keyboard and swipe.',
      how: 'The arrow keys, Page Up and Down, A and D, Home and End all work, and phones can swipe. Every slide has its own address (recruiter.html#3), so a link opens on that slide.',
      why: 'It works the way people expect a presentation to.',
      file: 'recruiter.html',
    },
    {
      sel: '#print-btn', name: 'Save as PDF', place: 'br', pages: ['recruiter'],
      what: 'Saves the deck as a PDF, one slide per page.',
      how: 'Opens the browser\'s print dialog. A print stylesheet sets a 13.333 × 7.5 in page, the size of a 16:9 slide, and hides the controls.',
      why: 'Recruiters can keep it or pass it on.',
      file: 'recruiter.html',
    },
  ];
  // Which page this is, and so which features to label.
  const PAGE = /\/projects\/home-lab-[^/]+\//.test(location.pathname) ? 'buildlog'
    : ((location.pathname.match(/([a-z-]+)\.html$/) || [])[1] || 'index');
  const FEATURES = ALL_FEATURES.filter((f) => !f.pages || f.pages.includes(PAGE));

  const root = document.documentElement;
  const KEY = 'theme-blueprint';
  const load = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ } };
  const fromUrl = new URLSearchParams(location.search).get('blueprint');
  const startOn = fromUrl === 'on' || (fromUrl !== 'off' && load() === 'on');
  if (startOn) root.dataset.blueprint = 'on';  // before the page draws: no flash
  root.dataset.bpPage = PAGE;                  // lets blueprint.css make room on pages that fill the window

  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9M14 13h3M14 17h3"/></svg>';
  const pad = (n) => String(n).padStart(2, '0');
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  let parts = null;     // what's on screen while Blueprint mode is on
  let openIndex = -1;   // the feature whose spec card is open
  let queued = false;

  // True if the element (or anything it sits inside) is pinned to the window. Its tag then goes on
  // the pinned layer, above the menu bar; everything else goes under the bar, so it scrolls out cleanly.
  function isPinned(node) {
    for (; node && node !== document.body; node = node.parentElement) {
      const p = getComputedStyle(node).position;
      if (p === 'fixed' || p === 'sticky') return true;
    }
    return false;
  }

  function build() {
    const page = el('div', 'bp-layer');
    const pinned = el('div', 'bp-layer bp-pinned');
    page.setAttribute('aria-hidden', 'true');   // the outlines are decoration; the tags are reachable below
    const items = FEATURES.map((f, i) => {
      const box = el('div', 'bp-box');
      const leader = el('div', 'bp-leader');
      const tag = el('button', 'bp-tag');
      tag.type = 'button';
      tag.append(el('b', null, pad(i + 1)), el('span', null, f.name));
      tag.setAttribute('aria-label', `Feature ${i + 1}: ${f.name}. Open its spec card`);
      tag.addEventListener('click', (e) => { e.stopPropagation(); toggleCard(i); });
      return { f, box, leader, tag, target: null };
    });

    // The title block, like the corner of a drawing, with the spec sheet (a list of every feature).
    const sheet = el('div', 'bp-sheet');
    sheet.setAttribute('role', 'region');
    sheet.setAttribute('aria-label', 'Blueprint mode');
    const title = el('div', 'bp-title');
    title.append(el('b', null, 'BLUEPRINT'), el('span', null, 'Click a numbered tag to see how it\'s built'));
    const listBtn = el('button', 'bp-btn', 'Spec sheet');
    listBtn.type = 'button';
    listBtn.setAttribute('aria-expanded', 'false');
    const exitBtn = el('button', 'bp-btn', 'Exit');
    exitBtn.type = 'button';
    exitBtn.addEventListener('click', () => setOn(false));
    const list = el('ol', 'bp-list');
    list.hidden = true;
    items.forEach((it, i) => {
      const li = el('li');
      const b = el('button');
      b.type = 'button';
      b.append(el('b', null, pad(i + 1)), el('span', null, it.f.name), el('small', null, it.f.file));
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        list.hidden = true;
        listBtn.setAttribute('aria-expanded', 'false');
        const t = document.querySelector(it.f.sel);
        if (t && !isPinned(t)) t.scrollIntoView({ block: 'center', behavior: 'smooth' });
        openCard(i);
      });
      li.appendChild(b);
      it.listItem = li;
      list.appendChild(li);
    });
    listBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      list.hidden = !list.hidden;
      listBtn.setAttribute('aria-expanded', String(!list.hidden));
      if (!list.hidden) closeCard();
      schedule();
    });
    sheet.append(list, title, listBtn, exitBtn);

    const card = el('div', 'bp-card');
    card.setAttribute('role', 'dialog');
    card.hidden = true;
    card.addEventListener('click', (e) => e.stopPropagation());

    document.body.append(page, pinned, card, sheet);
    parts = { page, pinned, items, sheet, list, listBtn, card };
    update();
  }

  function teardown() {
    if (!parts) return;
    for (const node of [parts.page, parts.pinned, parts.card, parts.sheet]) node.remove();
    parts = null;
    openIndex = -1;
  }

  // Where each outline and tag goes. Runs once per frame while scrolling or resizing.
  function update() {
    queued = false;
    if (!parts) return;
    const W = window.innerWidth, H = window.innerHeight;
    const phone = W <= 600;
    const taken = [];   // tags already placed this frame, so the next one can step around them
    const navBottom = document.querySelector('nav:not(.section-wheel):not(.controls), .topbar')?.getBoundingClientRect().bottom || 0;
    let shown = 0;      // features found on the page so far: they're numbered 01, 02... in list order
    for (const [i, it] of parts.items.entries()) {
      const t = document.querySelector(it.f.sel);
      it.target = t;
      // A feature not on this page (yet: the roadmap and section wheel draw theirs later) is left out of the list.
      it.listItem.hidden = !t;
      if (t) {
        it.number = pad(++shown);
        if (it.tag.firstChild.textContent !== it.number) {
          it.tag.firstChild.textContent = it.number;
          it.listItem.querySelector('b').textContent = it.number;
          it.tag.setAttribute('aria-label', `Feature ${shown}: ${it.f.name}. Open its spec card`);
        }
      }
      const r = t ? t.getBoundingClientRect() : null;
      const rendered = !!r && r.width > 0 && r.height > 0;
      it.listItem.classList.toggle('off', !rendered);
      const onScreen = rendered && r.bottom > 0 && r.top < H && r.right > 4 && r.left < W;
      for (const n of [it.box, it.leader, it.tag]) n.hidden = !onScreen;
      if (!onScreen) { if (i === openIndex) placeCard(null); continue; }

      const layer = isPinned(t) ? parts.pinned : parts.page;
      if (it.box.parentElement !== layer) layer.append(it.box, it.leader);
      if (it.tag.parentElement !== parts.pinned) parts.pinned.appendChild(it.tag);  // tags stay clickable
      it.tag.classList.toggle('under-bar', layer === parts.page);

      const G = 4, L = phone ? 8 : 12;               // gap around the element, leader length
      const box = { x: r.left - G, y: r.top - G, w: r.width + 2 * G, h: r.height + 2 * G };
      Object.assign(it.box.style, { left: box.x + 'px', top: box.y + 'px', width: box.w + 'px', height: box.h + 'px' });

      const tw = it.tag.offsetWidth, th = it.tag.offsetHeight;
      const place = it.f.place || 'tl';
      let below = place[0] === 'b';
      const right = place[1] === 'r';
      const above = box.y - L - th, under = box.y + box.h + L;
      const minY = (layer === parts.page ? navBottom : 0) + 2;   // the menu bar covers anything above it
      // No room above: flip below, or for a big element whose top is in view, tuck the tag inside its top corner.
      let inside = false;
      if (!below && above < minY) {
        if (box.y + 4 >= minY && box.h > H / 2) inside = true; else below = true;
      } else if (below && under + th > H - 2 && above >= minY) below = false;
      let x = inside ? (right ? box.x + box.w - tw - 6 : box.x + 6) : right ? box.x + box.w - tw : box.x;
      x = Math.min(Math.max(x, 4), W - tw - 4);
      const y = inside ? box.y + 6 : below ? under : above;
      // Two tags in the same spot: slide this one along past the other (away from the edge it's pinned to).
      const hits = (a) => taken.find((b) => a < b.x + b.w + 6 && a + tw + 6 > b.x && y < b.y + b.h + 2 && y + th + 2 > b.y);
      for (let n = 0, hit; n < taken.length && (hit = hits(x)); n++) x = right ? hit.x - tw - 6 : hit.x + hit.w + 6;
      x = Math.min(Math.max(x, 4), W - tw - 4);
      taken.push({ x, y, w: tw, h: th });
      Object.assign(it.tag.style, { left: x + 'px', top: y + 'px' });
      const lx = right ? x + tw - 12 : x + 12;
      it.leader.hidden = inside;
      Object.assign(it.leader.style, {
        left: lx + 'px', top: (below ? box.y + box.h : y + th) + 'px', height: L + 'px',
      });
      // A tag under the menu bar hides once the bar covers it, like the page beneath it.
      it.tag.hidden = layer === parts.page && y < navBottom;
      if (i === openIndex) placeCard(it.tag.hidden ? null : it.tag);
    }
  }
  const schedule = () => { if (parts && !queued) { queued = true; requestAnimationFrame(update); } };

  // ---------- Spec card ----------
  function openCard(i) {
    const { card, items } = parts;
    const f = items[i].f;
    card.replaceChildren();
    const head = el('div', 'bp-card-head');
    head.append(el('b', null, items[i].number || pad(i + 1)), el('h3', null, f.name));
    const close = el('button', 'bp-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close spec card');
    close.addEventListener('click', closeCard);
    head.appendChild(close);
    const dl = el('dl');
    for (const [k, v] of [['What', f.what], ['How', f.how], ['Why', f.why], ['File', f.file]]) dl.append(el('dt', null, k), el('dd', null, v));
    card.append(head, dl);
    card.setAttribute('aria-label', 'Spec card: ' + f.name);
    card.hidden = false;
    items.forEach((it, n) => it.tag.setAttribute('aria-expanded', String(n === i)));
    openIndex = i;
    update();
    close.focus({ preventScroll: true });
  }
  function closeCard() {
    if (!parts || openIndex < 0) return;
    const tag = parts.items[openIndex].tag;
    parts.card.hidden = true;
    tag.setAttribute('aria-expanded', 'false');
    openIndex = -1;
    if (parts.card.contains(document.activeElement)) tag.focus({ preventScroll: true });
  }
  function toggleCard(i) { if (openIndex === i) closeCard(); else openCard(i); }

  // On wide screens the card sits beside its tag; on phones it's a sheet at the bottom of the window.
  function placeCard(tag) {
    const card = parts.card;
    if (window.innerWidth <= 600) { card.classList.add('sheet'); card.style.left = card.style.top = ''; return; }
    card.classList.remove('sheet');
    if (!tag) return;   // its tag scrolled away: leave the card where it was
    const t = tag.getBoundingClientRect();
    const cw = card.offsetWidth, ch = card.offsetHeight, W = window.innerWidth, H = window.innerHeight;
    let y = t.bottom + 8;
    if (y + ch > H - 8) y = Math.max(8, t.top - ch - 8);
    const x = Math.min(Math.max(t.left, 8), W - cw - 8);
    card.style.left = x + 'px';
    card.style.top = y + 'px';
  }

  function setOn(on) {
    if (on) root.dataset.blueprint = 'on';
    else delete root.dataset.blueprint;
    save(on ? 'on' : 'off');
    if (on && !parts) build();
    if (!on) teardown();
    if (toggle) toggle.setAttribute('aria-pressed', String(on));
  }

  let toggle = null;
  document.addEventListener('DOMContentLoaded', () => {
    // The button joins the pill at the bottom left (built by theme.js, whose listener runs first),
    // just before its arrow, so it still shows while the pill is tucked away.
    const pill = document.querySelector('.light-style');
    if (pill) {
      toggle = el('button', 'bp-toggle');
      toggle.type = 'button';
      toggle.innerHTML = ICON;
      toggle.title = 'Blueprint mode: see how this site is built';
      toggle.setAttribute('aria-label', toggle.title);
      toggle.setAttribute('aria-pressed', String(root.dataset.blueprint === 'on'));
      toggle.dataset.calloutHover = 'See how this site is built';
      toggle.dataset.calloutSide = 'right';
      toggle.addEventListener('click', (e) => { e.stopPropagation(); setOn(root.dataset.blueprint !== 'on'); });
      pill.insertBefore(toggle, pill.querySelector('.handle'));
      pill.classList.add('has-blueprint');
    }
    if (root.dataset.blueprint === 'on') build();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Things that move on their own (the name, the badge, the terminal growing, the portfolio swap).
    new ResizeObserver(schedule).observe(document.body);
    setInterval(() => { if (parts) schedule(); }, 400);
    document.addEventListener('click', () => {
      if (!parts) return;
      closeCard();
      parts.list.hidden = true;
      parts.listBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !parts) return;
      if (openIndex >= 0) closeCard();
      else if (!parts.list.hidden) { parts.list.hidden = true; parts.listBtn.setAttribute('aria-expanded', 'false'); }
    });
  });
})();
