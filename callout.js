// ==========================================================================
// Callout bubbles ("coach marks")
// Small speech bubbles with a pointer tail that sit next to an element.
// There are two kinds, both set up with HTML attributes:
//
// 1. Timed hint: shows once per page load, then goes away on its own.
//      data-callout="Change the theme"   the text (keep it to 1–4 words)
//      data-callout-side="left"          top, right, bottom or left (default right)
//      data-callout-side-mobile="bottom" optional: the side to use on screens up to 600px wide
//      data-callout-duration="6000"      optional: ms it stays up (default 6000)
//      data-callout-delay="750"          optional, with data-callout-on: ms to wait after
//                                        the event (default 1500)
//      data-callout-on="portfolioshown"  optional: show it every time this event
//                                        happens on the page, instead of on load
//    It appears 1.5s after the page loads (or after its event), and leaves early
//    if you click the target, press Escape or move to another part of the site.
//    Moving to another part of the site before it appears cancels it, and it never
//    shows for a target that isn't on the page at that moment.
//    It comes back on the next page load (or the next time its event happens).
//
// 2. Hover bubble: shows only while the mouse is over the element (or it has
//    keyboard focus), and hides as soon as you move away.
//      data-callout-hover="Warning!"
//      data-callout-side="top"
//    A line break in the text (\n when set from a script) starts a new line in the bubble.
//    Other scripts can add or remove the attribute at any time (the theme
//    switch does this, so the warning only shows in dark mode).
//
// Only one bubble is ever on screen: a hover bubble replaces a timed one.
//
// The target gets a "calloutshow" event when its bubble appears and "callouthide"
// when it goes (both bubble up), for scripts that need to react.
// ==========================================================================
(function callouts() {
  const DELAY = 1500;           // ms after page load before a timed hint appears
  const DURATION = 6000;        // ms a timed hint stays up, unless data-callout-duration says otherwise
  const GAP = 10;               // px between the target and the bubble (room for the 6px tail)
  const EDGE = 8;               // px the bubble keeps away from the window edges
  const SIDES = ['top', 'right', 'bottom', 'left'];

  let active = null;            // the bubble on screen right now: { el, target, side, fixed, kind, timer }
  let queued = false;           // a reposition is already waiting for the next frame
  let resizeObserver = null;
  let count = 0;                // gives each bubble a unique id

  // Which side a target's bubble goes on. On phones (up to 600px wide) a
  // data-callout-side-mobile attribute, if there is one, takes over.
  const phone = window.matchMedia('(max-width: 600px)');
  function sideOf(el) {
    const mobile = el.dataset.calloutSideMobile;
    if (phone.matches && SIDES.includes(mobile)) return mobile;
    return SIDES.includes(el.dataset.calloutSide) ? el.dataset.calloutSide : 'right';
  }

  // True if the element, or anything it sits inside, is pinned to the window:
  // position: fixed, or position: sticky (like the top bar, which stays at the top).
  // Its bubble is then pinned too, and drawn above the bar instead of under it.
  function isFixed(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      const p = getComputedStyle(el).position;
      if (p === 'fixed' || p === 'sticky') return true;
    }
    return false;
  }

  // ---------- Positioning ----------
  // Where would the bubble go on a given side? Returns its top-left corner, or
  // null if it wouldn't fit inside the window there.
  //   t = the target's box, from getBoundingClientRect() (relative to the window)
  //   w, h = the bubble's own width and height
  function placeOn(side, t, w, h, fixed) {
    const vw = document.documentElement.clientWidth;   // window width without the scrollbar
    let x, y;                                           // window coordinates first

    if (side === 'right') {
      x = t.right + GAP;                    // just past the target's right edge
      y = t.top + t.height / 2 - h / 2;     // centres lined up vertically
    } else if (side === 'left') {
      x = t.left - GAP - w;                 // bubble's right edge just before the target's left edge
      y = t.top + t.height / 2 - h / 2;
    } else if (side === 'top') {
      x = t.left + t.width / 2 - w / 2;     // centres lined up horizontally
      y = t.top - GAP - h;                  // bubble's bottom edge just above the target
    } else {                                // bottom
      x = t.left + t.width / 2 - w / 2;
      y = t.bottom + GAP;
    }

    // Left/right bubbles can't slide sideways without covering the target, so
    // if they'd poke out of the window that side simply doesn't fit.
    if ((side === 'right' || side === 'left') && (x < EDGE || x + w > vw - EDGE)) return null;

    // Top/bottom bubbles CAN slide sideways to stay on screen (the tail then
    // moves along the edge to keep pointing at the target's centre).
    if (side === 'top' || side === 'bottom') {
      const min = EDGE, max = vw - EDGE - w;
      if (max < min) return null;                       // wider than the window itself
      x = Math.min(Math.max(x, min), max);
    }

    // A normal bubble is position: absolute on the page, so convert window
    // coordinates to page coordinates by adding how far the page is scrolled.
    // Then it scrolls along with its target by itself.
    // A bubble for a target pinned to the window (position: fixed) is fixed too,
    // and window coordinates are exactly what it needs.
    const sx = fixed ? 0 : window.scrollX, sy = fixed ? 0 : window.scrollY;
    return { x: x + sx, y: y + sy, side };
  }

  function position() {
    if (!active) return;
    const { el, target, fixed } = active;
    const side = sideOf(target);               // checked every time: the window may have been resized
    const t = target.getBoundingClientRect();

    // Target not on the page right now (e.g. the portfolio view is showing): hide.
    if (t.width === 0 && t.height === 0) { el.style.display = 'none'; return; }
    el.style.display = '';

    const w = el.offsetWidth, h = el.offsetHeight;

    // Try the side asked for first, then the opposite side, then the other two.
    const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
    let spot = null;
    for (const s of [side, opposite[side], ...SIDES]) { spot = placeOn(s, t, w, h, fixed); if (spot) break; }

    // No room anywhere (a very narrow screen): stay hidden rather than cover things.
    if (!spot) { el.style.display = 'none'; return; }

    el.dataset.side = spot.side;
    el.style.left = spot.x + 'px';
    el.style.top = spot.y + 'px';

    // Point the tail at the target's centre, measured from the bubble's own corner.
    const sx = fixed ? 0 : window.scrollX, sy = fixed ? 0 : window.scrollY;
    const cx = t.left + t.width / 2 + sx - spot.x;
    const cy = t.top + t.height / 2 + sy - spot.y;
    el.style.setProperty('--tail-x', Math.min(Math.max(cx, 12), w - 12) + 'px');
    el.style.setProperty('--tail-y', Math.min(Math.max(cy, 10), h - 10) + 'px');
  }

  // Reposition at most once per frame, however many events fire.
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; position(); });
  }

  // ---------- Showing and hiding ----------
  function show(target, text, kind) {
    hide();                                    // only one bubble at a time

    const el = document.createElement('div');
    el.className = 'callout';
    el.id = 'callout-' + (++count);
    el.setAttribute('role', 'note');
    el.textContent = text;                     // textContent: the text is never treated as code

    // Take the colours from where the target sits, not the page as a whole, so a bubble in a
    // differently coloured area (like a dark top bar on a light page) stands out there too.
    const local = getComputedStyle(target);
    const fill = local.getPropertyValue('--accent').trim(), ink = local.getPropertyValue('--bg').trim();
    if (fill) el.style.setProperty('--callout-bg', fill);
    if (ink) el.style.setProperty('--callout-text', ink);

    const fixed = isFixed(target);
    if (fixed) el.classList.add('is-pinned');   // position: fixed, above the top bar (callout.css)
    document.body.appendChild(el);
    active = { el, target, fixed, kind, timer: null };

    // Screen readers hear the hint as a description of the target.
    // Nothing moves keyboard focus: the bubble never steals or traps it.
    target.setAttribute('aria-describedby', el.id);
    position();

    // Let other scripts know (e.g. to slide out a hidden panel so the target can be seen).
    target.dispatchEvent(new CustomEvent('calloutshow', { bubbles: true }));

    // Fade/slide in on the next frame, so the browser sees the hidden state first.
    requestAnimationFrame(() => el.classList.add('is-visible'));

    // Stay attached when the window resizes, the page scrolls, or the target or
    // page changes size.
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    window.addEventListener('transitionend', schedule);  // e.g. a tab that slid out under the mouse
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(target);
      resizeObserver.observe(document.body);
    }
  }

  function hide() {
    if (!active) return;
    const { el, target, timer } = active;
    clearTimeout(timer);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('hashchange', schedule);
    window.removeEventListener('transitionend', schedule);
    if (resizeObserver) { resizeObserver.disconnect(); resizeObserver = null; }
    if (target.getAttribute('aria-describedby') === el.id) target.removeAttribute('aria-describedby');
    target.dispatchEvent(new CustomEvent('callouthide', { bubbles: true }));

    // Fade out, then remove it from the page.
    el.classList.remove('is-visible');
    setTimeout(() => el.remove(), 400);
    active = null;
  }

  // ---------- 1. Timed hints ----------
  // Is the target drawn on the page right now? (Not inside a hidden view, like the main page
  // while the portfolio is showing.)
  const onPage = (target) => target.getClientRects().length > 0;

  // Shows one timed hint; calls next() when it has gone (if given).
  // A hint whose target isn't on the page any more is skipped, so a hint that was waiting
  // to appear never shows up in the wrong place after a quick switch between views.
  function showTimed(target, next) {
    if (!onPage(target)) { if (next) next(); return; }
    show(target, target.dataset.callout, 'timed');
    const me = active;
    const done = () => {
      clearTimeout(me.timer);
      target.removeEventListener('click', done);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', done);
      if (active === me) hide();
      if (next) next();
    };
    const onKey = (e) => { if (e.key === 'Escape') done(); };
    me.timer = setTimeout(done, Number(target.dataset.calloutDuration) || DURATION);
    target.addEventListener('click', done);      // clicking the target means the hint did its job
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', done); // moved to another part of the site: no longer relevant
  }

  // Page-load hints are shown one after another, starting 1.5s after load.
  // They never push aside a bubble that's already up (e.g. the logo hint that
  // appears when the portfolio opens): they wait until the screen is clear.
  function runQueue(queue) {
    if (!queue.length) return;
    if (active) { setTimeout(() => runQueue(queue), 1000); return; }
    const target = queue.shift();
    showTimed(target, () => { if (queue.length) setTimeout(() => runQueue(queue), DELAY); });
  }

  // ---------- 2. Hover bubbles ----------
  // Watches the whole page, so it also works for elements added later and for
  // attributes another script adds or removes.
  const hoverTarget = (node) => (node instanceof Element ? node.closest('[data-callout-hover]') : null);

  function enter(e) {
    const target = hoverTarget(e.target);
    if (target && !(active && active.target === target && active.kind === 'hover')) {
      show(target, target.dataset.calloutHover, 'hover');
    }
  }
  function leave(e) {
    if (!active || active.kind !== 'hover') return;
    // Still inside the same target (e.g. moved onto its icon)? Keep it.
    if (e.relatedTarget instanceof Node && active.target.contains(e.relatedTarget)) return;
    if (hoverTarget(e.target) === active.target) hide();
  }
  document.addEventListener('mouseover', enter);
  document.addEventListener('mouseout', leave);
  document.addEventListener('focusin', enter);
  document.addEventListener('focusout', leave);

  // If the attribute is removed while its bubble is showing (e.g. the click just
  // switched to light mode), hide the bubble straight away.
  new MutationObserver(() => {
    if (active && active.kind === 'hover' && !active.target.hasAttribute('data-callout-hover')) hide();
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['data-callout-hover'] });

  // ---------- Start ----------
  const hasText = (t) => t.dataset.callout;

  // Hints with data-callout-on wait for their event, every time it happens. They're
  // hooked up right away (not at page load), so an event that fires early, like the
  // portfolio opening straight from a #portfolio link, isn't missed.
  // The 1.5s wait starts after the event, and a quick second event restarts it.
  // Moving to another part of the site during the wait cancels it: the hint belonged to the
  // view that was just left (e.g. "Click to return home" after already going back home).
  for (const target of [...document.querySelectorAll('[data-callout][data-callout-on]')].filter(hasText)) {
    let wait = null;
    document.addEventListener(target.dataset.calloutOn, () => {
      clearTimeout(wait);
      wait = setTimeout(() => showTimed(target), Number(target.dataset.calloutDelay) || DELAY);
    });
    window.addEventListener('hashchange', () => clearTimeout(wait));
  }

  // Page-load hints are looked for once the page has fully loaded, so ones added
  // by other scripts (like the theme control) are found too.
  function start() {
    const queue = [...document.querySelectorAll('[data-callout]:not([data-callout-on])')].filter(hasText);
    if (queue.length) setTimeout(() => runQueue(queue), DELAY);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
