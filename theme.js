// theme.js: light/dark mode, the accent colour, and the theme control at the bottom right.
// Shared by index.html and study.html. Load it in the <head> with a plain <script src> (not defer),
// so the colours are set before the page draws. Its styles are in theme.css. The hint and hover
// bubbles it sets up ("Change the theme", "Warning!") need callout.js on the page too.
(function theme() {
  // ---------- Resume theme: light/dark mode and accent colour ----------
  // Runs before the page draws, so there's no flash of the wrong colours.
  // MODE and ACCENT are what a first-time visitor sees. Visitors can change both with the
  // theme control; their choice is remembered in their browser.
  // ?mode=light or ?accent=green in the address also work, for testing.
  const onPhone = window.matchMedia('(max-width: 600px)').matches;
  const MODE = onPhone ? 'light' : 'dark';  // 'dark' or 'light': light on phones, dark elsewhere
  const ACCENT = 'blue';    // 'blue', 'amber', 'green' or 'violet'
  const ACCENTS = [
    { id: 'blue', label: 'Blue' },
    { id: 'amber', label: 'Amber' },
    { id: 'green', label: 'Green' },
    { id: 'violet', label: 'Violet' },
  ];
  const ids = ACCENTS.map((a) => a.id);
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const load = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ } };
  const pick = (fromUrl, saved, fallback, allowed) =>
    allowed.includes(fromUrl) ? fromUrl : allowed.includes(saved) ? saved : fallback;

  root.classList.add('theme-resume');
  root.dataset.mode = pick(params.get('mode'), load('theme-mode'), MODE, ['dark', 'light']);
  root.dataset.accent = pick(params.get('accent'), load('theme-accent'), ACCENT, ids);
  // Light mode style: Charcoal ("mono") or Colours ("colour"). Picked with the pill below.
  // Phones start on Colours, so their default light mode shows the blue accent.
  root.dataset.lightAccent = pick(params.get('light'), load('theme-light-style'), onPhone ? 'colour' : 'mono', ['mono', 'colour']);

  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  // Build the control once the page body exists.
  document.addEventListener('DOMContentLoaded', () => {
    const control = document.createElement('div');
    control.className = 'theme-control';
    control.setAttribute('role', 'group');
    control.setAttribute('aria-label', 'Theme');
    // Its "Change the theme" hint bubble (callout.js) is set up by placeControl() below.

    // Light/dark button. It shows what you'd switch to: a sun in dark mode, a moon in light.
    const mode = document.createElement('button');
    mode.type = 'button';
    mode.className = 'mode';
    const showMode = () => {
      const dark = root.dataset.mode === 'dark';
      mode.innerHTML = dark ? SUN : MOON;
      mode.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      mode.setAttribute('aria-label', mode.title);
      // In dark mode, hovering this button (about to switch to light) shows a "Warning!"
      // bubble above it (callout.js). Not in light mode.
      if (dark) {
        mode.dataset.calloutHover = 'Warning!';
        mode.dataset.calloutSide = 'top';
      } else {
        delete mode.dataset.calloutHover;
      }
    };
    mode.addEventListener('click', () => {
      root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
      save('theme-mode', root.dataset.mode);
      showMode();
    });
    showMode();

    const divider = document.createElement('span');
    divider.className = 'divider';

    // Accent swatches. On a phone (no hover) the first tap opens the list, the second picks.
    const swatches = document.createElement('div');
    swatches.className = 'swatches';
    const canHover = window.matchMedia('(hover: hover)');
    for (const a of ACCENTS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = a.label;
      b.setAttribute('aria-label', 'Accent: ' + a.label);
      b.style.setProperty('--swatch', 'var(--c-' + a.id + ')');
      b.setAttribute('aria-pressed', String(root.dataset.accent === a.id));
      b.addEventListener('click', () => {
        if (!canHover.matches && !control.classList.contains('open') && !control.classList.contains('merged')) {
          control.classList.add('open');
          return;
        }
        root.dataset.accent = a.id;
        save('theme-accent', a.id);
        swatches.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        control.classList.remove('open');
        // Picking a colour in light mode while it's on Charcoal switches it to Colours, so the
        // colour actually shows.
        if (root.dataset.mode === 'light' && root.dataset.lightAccent === 'mono') setLightStyle('colour');
      });
      swatches.appendChild(b);
    }
    // Tapping anywhere else folds the list back up.
    document.addEventListener('click', (e) => {
      if (!control.contains(e.target)) control.classList.remove('open');
    });

    control.append(mode, divider, swatches);
    document.body.appendChild(control);

    // Light mode style pill (bottom left, light mode only): "Charcoal" (pure resume) or
    // "Colours" (resume + the chosen accent). It's a pull-out tab: hover slides it out, and on
    // a phone a tap on the handle does, with a tap anywhere else tucking it back.
    // Switches the light mode style (also used by the colour list above) and updates the pill.
    function setLightStyle(id) {
      root.dataset.lightAccent = id;
      save('theme-light-style', id);
      style.querySelectorAll('button[data-style]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.style === id)));
    }
    const style = document.createElement('div');
    style.className = 'light-style';
    style.setAttribute('role', 'group');
    style.setAttribute('aria-label', 'Light mode style');
    style.innerHTML = '<span class="label">Light</span>';
    for (const [id, label] of [['mono', 'Charcoal'], ['colour', 'Colours']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.dataset.style = id;
      b.setAttribute('aria-pressed', String(root.dataset.lightAccent === id));
      if (id === 'mono') {
        // Hover bubble (callout.js) above the Charcoal button.
        b.dataset.calloutHover = "You're boring. Unless you're a potential employer.\nIn which case... I LOVE MONOCHROME THEMES!";
        b.dataset.calloutSide = 'top';
      }
      b.addEventListener('click', () => setLightStyle(id));
      style.appendChild(b);
    }
    const handle = document.createElement('span');
    handle.className = 'handle';
    handle.setAttribute('aria-hidden', 'true');  // the buttons themselves are reachable by keyboard
    handle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    handle.addEventListener('click', () => style.classList.toggle('open'));
    style.appendChild(handle);
    document.addEventListener('click', (e) => {
      if (!style.contains(e.target)) style.classList.remove('open');
    });
    document.body.appendChild(style);

    // Phones (up to 600px, like the CSS): the theme control moves into the tab, with its colours
    // always laid out. The "Change the theme" hint then sits above the light/dark button for
    // 3 seconds, and the tab slides out while it shows so the button can be seen.
    const phone = window.matchMedia('(max-width: 600px)');
    function placeControl() {
      const merge = phone.matches;
      control.classList.toggle('merged', merge);
      if (merge) style.prepend(control);
      else document.body.insertBefore(control, style);
      const [hintOn, hintOff] = merge ? [mode, control] : [control, mode];
      hintOn.dataset.callout = 'Change the theme';
      hintOn.dataset.calloutSide = merge ? 'top' : 'left';
      if (merge) hintOn.dataset.calloutDuration = '3000';
      delete hintOff.dataset.callout;
      delete hintOff.dataset.calloutDuration;
      if (!hintOff.dataset.calloutHover) delete hintOff.dataset.calloutSide;  // the Warning! bubble needs its side
    }
    phone.addEventListener('change', placeControl);
    placeControl();
    // Slide the tab out while the hint is showing, and back once it's gone.
    mode.addEventListener('calloutshow', () => { if (phone.matches && mode.dataset.callout) style.classList.add('peek'); });
    mode.addEventListener('callouthide', () => style.classList.remove('peek'));
  });

  // ---------- Tab icon: the logo's Ⅱ in the theme's colours ----------
  // Drawn as shapes, not text, so it's crisp at 16px whatever fonts the browser has. Its colours are
  // read from the page itself: the Ⅱ is the menu-bar logo's Ⅱ colour, and the square behind it is
  // the menu bar's background. So it follows light/dark, the accent and the light style. Each page's
  // <link rel="icon"> holds the dark blue version, for the moment before this runs.
  function drawIcon() {
    const ii = document.querySelector('nav .brand span');
    if (!ii) return;
    let bg = 'transparent';
    for (let node = ii; node && node.nodeType === 1; node = node.parentElement) {
      const c = getComputedStyle(node).backgroundColor;
      if (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c)) { bg = c; break; }
    }
    if (bg === 'transparent') bg = getComputedStyle(document.body).backgroundColor;
    bg = bg.replace(/^rgba\((\d+),\s*(\d+),\s*(\d+).*$/, 'rgb($1, $2, $3)'); // solid, even if the menu bar is see-through
    const fg = getComputedStyle(ii).color;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='${bg}'/>`
      + `<path fill='${fg}' d='M7 6h18v4H7zM7 22h18v4H7zM10 9h4v14h-4zM18 9h4v14h-4z'/></svg>`;
    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  // Redraw when the theme changes. Colours may ease into place, so draw again once they've settled.
  let settle = 0;
  const redraw = () => { drawIcon(); clearTimeout(settle); settle = setTimeout(drawIcon, 450); };
  new MutationObserver(redraw).observe(root, { attributes: true, attributeFilter: ['data-mode', 'data-accent', 'data-light-accent'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', redraw);
  else redraw();
})();
