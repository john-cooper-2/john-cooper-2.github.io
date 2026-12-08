// study/views-cabling.js
// The 'diagram' Learn view for the cabling and wireless topics: an interactive drawing with a
// detail card beside it. learn.diagram picks the drawing:
//
//   'fiber'     light travelling through multimode and single-mode fiber
//   'decoder'   breaks an Ethernet standard name (10GBASE-LR) into speed, BASE and media
//   'pinout'    the 8 wires of T568A and T568B, straight-through and crossover cables
//   'timeline'  the 802.11 standards in order, with bands and top speeds
//   'channels'  2.4 GHz channel overlap, and 5 GHz channel widths
//   (views-numbers.js adds 'bits', 'units' and 'transfer' through StudyViews.addDiagram)
//
// learn.steps: [{ caption, title, facts: { label: value }, state: { ...what the drawing shows } }]
// learn.overview: { title, facts } for the detail card before the first step.
// Each drawing also has its own controls, so visitors can explore between steps.
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgText(parent, x, y, textValue, cls, anchor) {
    const t = svgEl('text', { x, y, class: cls || '', 'text-anchor': anchor || 'middle' }, parent);
    t.textContent = textValue;
    return t;
  }

  // A row of toggle buttons; returns a function that marks which one is pressed.
  function toggles(parent, label, options, onPick) {
    const group = el('div', 'diag-toggles');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    group.appendChild(el('span', 'diag-toggles-label', label));
    const buttons = options.map((o) => {
      const b = el('button', 'chip', o.label);
      b.type = 'button';
      b.addEventListener('click', () => onPick(o.value));
      group.appendChild(b);
      return { b, value: o.value };
    });
    parent.appendChild(group);
    return (value) => buttons.forEach(({ b, value: v }) => b.setAttribute('aria-pressed', String(Array.isArray(value) ? value.includes(v) : v === value)));
  }

  // ---------- Fiber: how light travels ----------
  function fiber(box) {
    const svg = svgEl('svg', { viewBox: '0 0 680 330', class: 'diag-svg fiber-svg', role: 'img' });
    box.appendChild(svg);
    const desc = 'Two fiber cables. Multimode has a wide core, and light from an LED or VCSEL bounces along it in many paths. Single-mode has a very thin core, and laser light travels in one straight path.';
    svg.setAttribute('aria-label', desc);

    // One cable: cladding, core, light source and the light paths inside.
    function cable(y, core, name, source, rays, id) {
      const g = svgEl('g', { class: `fiber-cable fiber-${id}` }, svg);
      svgText(g, 20, y - 52, name, 'diag-label', 'start');
      svgEl('rect', { x: 120, y: y - 35, width: 520, height: 70, rx: 10, class: 'fiber-cladding' }, g);
      svgEl('rect', { x: 120, y: y - core / 2, width: 520, height: core, class: 'fiber-core' }, g);
      const src = svgEl('g', { class: 'fiber-source' }, g);
      svgEl('rect', { x: 20, y: y - 22, width: 90, height: 44, rx: 8 }, src);
      svgText(src, 65, y + 5, source, 'diag-small');
      for (const d of rays) svgEl('path', { d, class: 'fiber-ray' }, g);
      return g;
    }

    // Multimode: three paths (modes) bouncing at different angles between the core's edges.
    const mmY = 100;
    const zig = (period) => {
      let d = `M120 ${mmY}`;
      let up = true;
      for (let x = 120 + period / 2; x <= 640; x += period) {
        d += ` L${Math.min(x, 640)} ${mmY + (up ? -17 : 17)}`;
        up = !up;
      }
      return d;
    };
    const mm = cable(mmY, 40, 'Multimode (MMF): 50 or 62.5 µm core', 'LED / VCSEL', [zig(70), zig(130), `M120 ${mmY} L640 ${mmY}`], 'mmf');
    const sm = cable(250, 6, 'Single-mode (SMF): about 9 µm core', 'Laser', ['M120 250 L640 250'], 'smf');

    // Notes that appear for some steps.
    const notes = svgEl('g', { class: 'fiber-notes' }, svg);
    function mark(which) {
      notes.replaceChildren();
      if (which === 'core') {
        svgText(notes, 660, mmY + 5, '↕ wide', 'diag-note', 'end');
        svgText(notes, 660, 255, '↕ thin', 'diag-note', 'end');
      }
      if (which === 'distance') {
        svgText(notes, 380, mmY + 52, 'Hundreds of meters', 'diag-note');
        svgText(notes, 380, 302, 'Kilometers', 'diag-note');
      }
      if (which === 'emi') {
        svgText(notes, 380, 318, 'Light, not electricity: EMI can\'t disturb it', 'diag-note');
      }
    }

    return {
      set(state) {
        const show = state.show || 'both';
        mm.classList.toggle('is-dim', show === 'smf');
        sm.classList.toggle('is-dim', show === 'mmf');
        svg.classList.toggle('mark-source', state.mark === 'source');
        mark(state.mark);
      },
    };
  }

  // ---------- Ethernet standard name decoder ----------
  // What each media suffix means. Where a code has more to say (LX can also run on multimode),
  // the full-name notes in KNOWN below cover it.
  const MEDIA = {
    T: 'Twisted-pair copper (UTP or STP) with RJ45 connectors',
    TX: 'Twisted-pair copper, using two of the four pairs',
    FX: 'Fiber: multimode, using 1310 nm light',
    SX: 'Short wavelength (850 nm) light on multimode fiber',
    LX: 'Long wavelength (1310 nm) light, usually on single-mode fiber',
    SR: 'Short reach: 850 nm light on multimode fiber',
    LR: 'Long reach: 1310 nm light on single-mode fiber',
    ER: 'Extended reach: 1550 nm light on single-mode fiber',
    CR: 'Copper twinax: a direct-attach cable (DAC)',
    '5': 'Thick coaxial cable (500 m segments)',
    '2': 'Thin coaxial cable (about 185 m segments)',
  };
  const KNOWN = {
    '10BASE-T': { dist: '100 m', cable: 'Cat 3 or better' },
    '100BASE-TX': { dist: '100 m', cable: 'Cat 5 or better' },
    '100BASE-FX': { dist: 'about 2 km', cable: 'Multimode fiber' },
    '1000BASE-T': { dist: '100 m', cable: 'Cat 5e or better (all four pairs)' },
    '1000BASE-SX': { dist: 'up to about 550 m', cable: 'Multimode fiber' },
    '1000BASE-LX': { dist: 'about 5 km on single-mode (550 m on multimode)', cable: 'Single-mode fiber, usually' },
    '10GBASE-T': { dist: '100 m on Cat 6a (about 55 m on Cat 6)', cable: 'Cat 6a' },
    '10GBASE-SR': { dist: '300 m on OM3, 400 m on OM4', cable: 'Multimode fiber' },
    '10GBASE-LR': { dist: '10 km', cable: 'Single-mode fiber' },
    '10GBASE-ER': { dist: '40 km', cable: 'Single-mode fiber' },
    '40GBASE-SR4': { dist: '100 m on OM3, 150 m on OM4', cable: 'Multimode fiber, 4 lanes (MPO connector)' },
    '100GBASE-SR4': { dist: '70 m on OM3, 100 m on OM4', cable: 'Multimode fiber, 4 lanes (MPO connector)' },
    '100GBASE-LR4': { dist: '10 km', cable: 'Single-mode fiber, 4 wavelengths' },
    '10BASE5': { dist: '500 m', cable: 'Thick coax (legacy)' },
    '10BASE2': { dist: 'about 185 m', cable: 'Thin coax (legacy)' },
  };

  // Splits "10GBASE-LR" into its parts. Returns null if it doesn't look like a standard name.
  function decode(name) {
    const m = String(name).trim().toUpperCase().replace(/\s+/g, '').match(/^(\d+)(G?)BASE-?([A-Z0-9]+)$/);
    if (!m) return null;
    const [, num, g, suffix] = m;
    const mbps = g ? Number(num) * 1000 : Number(num);
    const speed = mbps >= 1000 ? `${mbps / 1000} Gbps` : `${mbps} Mbps`;
    const lanes = suffix.match(/^([A-Z]+)(\d)$/);
    const code = lanes ? lanes[1] : suffix;
    const full = `${num}${g}BASE${/^\d$/.test(suffix) ? '' : '-'}${suffix}`;
    return {
      full, num: `${num}${g}`, suffix, speed,
      media: MEDIA[code] || MEDIA[suffix] || null,
      lanes: lanes ? Number(lanes[2]) : null,
      known: KNOWN[full] || null,
    };
  }

  function decoder(box, learn) {
    const form = el('form', 'decoder-form');
    const label = el('label', null, 'Standard');
    const input = el('input');
    input.id = 'decoder-input';
    label.htmlFor = 'decoder-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    const go = el('button', 'btn btn-primary', 'Decode');
    go.type = 'submit';
    form.append(label, input, go);
    const chips = el('div', 'diag-chips');
    const presets = learn.presets || ['1000BASE-T', '10GBASE-T', '1000BASE-SX', '1000BASE-LX', '10GBASE-SR', '10GBASE-LR'];
    const chipButtons = presets.map((p) => {
      const b = el('button', 'chip', p);
      b.type = 'button';
      b.addEventListener('click', () => set({ std: p }));
      chips.appendChild(b);
      return b;
    });
    const parts = el('div', 'decoder-parts');
    parts.setAttribute('aria-live', 'polite');
    box.append(form, chips, parts);
    form.addEventListener('submit', (e) => { e.preventDefault(); set({ std: input.value }); });

    function part(big, title, textValue, cls) {
      const p = el('div', `decoder-part ${cls}`);
      p.append(el('span', 'decoder-big', big), el('strong', null, title), el('span', null, textValue));
      return p;
    }

    function set(state) {
      const d = decode(state.std || '');
      input.value = state.std || '';
      chipButtons.forEach((b) => b.setAttribute('aria-pressed', String(d && b.textContent === d.full)));
      parts.replaceChildren();
      if (!d) {
        parts.appendChild(el('p', 'lpm-error', `"${state.std}" doesn't look like an Ethernet standard name. They're written like 1000BASE-T: a speed, BASE, then the media.`));
        return;
      }
      const row = el('div', 'decoder-row');
      row.append(
        part(d.num, 'Speed', d.speed, 'is-speed'),
        part('BASE', 'Baseband', 'The cable carries one signal at a time, the Ethernet signal itself.', 'is-base'),
        part(/^\d$/.test(d.suffix) ? d.suffix : `-${d.suffix}`, 'Media', d.media ? d.media + (d.lanes ? `, over ${d.lanes} lanes` : '') : 'Not one of the common codes in this lesson.', 'is-media'),
      );
      parts.appendChild(row);
      if (d.known) {
        const dl = el('dl', 'facts decoder-facts');
        dl.append(el('dt', null, 'Cable'), el('dd', null, d.known.cable), el('dt', null, 'Distance'), el('dd', null, d.known.dist));
        parts.appendChild(dl);
      }
    }
    return { set };
  }

  // ---------- T568A / T568B pinout ----------
  const WIRES = {
    A: ['white/green', 'green', 'white/orange', 'blue', 'white/blue', 'orange', 'white/brown', 'brown'],
    B: ['white/orange', 'orange', 'white/green', 'blue', 'white/blue', 'green', 'white/brown', 'brown'],
  };
  const HEX = { green: '#22c55e', orange: '#f97316', blue: '#3b82f6', brown: '#b45309' };
  const nice = (c) => c.charAt(0).toUpperCase() + c.slice(1);

  function pinout(box) {
    let state = { a: 'B', b: 'B' };
    const controls = el('div', 'pin-controls');
    const pickA = toggles(controls, 'End 1', [{ label: 'T568A', value: 'A' }, { label: 'T568B', value: 'B' }], (v) => set({ ...state, a: v }));
    const pickB = toggles(controls, 'End 2', [{ label: 'T568A', value: 'A' }, { label: 'T568B', value: 'B' }], (v) => set({ ...state, b: v }));
    const svg = svgEl('svg', { viewBox: '0 0 640 330', class: 'diag-svg pin-svg', 'aria-hidden': 'true' });
    const verdict = el('p', 'pin-verdict');
    verdict.setAttribute('aria-live', 'polite');
    // The same information as the drawing, as a table, for screen readers and for reading closely.
    const table = el('table', 'pin-table');
    box.append(controls, svg, verdict, table);

    const y = (pin) => 40 + pin * 34; // vertical position of pin 0..7

    // A wire: a solid colour, or white with coloured stripes for the white/x wires.
    function wire(d, color) {
      const striped = color.startsWith('white/');
      const base = striped ? '#f4f4f5' : HEX[color];
      svgEl('path', { d, class: 'pin-wire', stroke: base }, svg);
      if (striped) svgEl('path', { d, class: 'pin-wire pin-stripe', stroke: HEX[color.split('/')[1]] }, svg);
    }

    function set(next) {
      state = { a: next.a || 'B', b: next.b || 'B' };
      pickA(state.a);
      pickB(state.b);
      svg.replaceChildren();
      const left = WIRES[state.a];
      const right = WIRES[state.b];
      // The two plugs.
      for (const [x, name, std] of [[70, 'End 1', state.a], [570, 'End 2', state.b]]) {
        svgEl('rect', { x: x - 50, y: 18, width: 100, height: 290, rx: 10, class: 'pin-plug' }, svg);
        svgText(svg, x, 12, `${name} · T568${std}`, 'diag-small');
      }
      for (let pin = 0; pin < 8; pin++) {
        svgText(svg, 38, y(pin) + 5, String(pin + 1), 'diag-small');
        svgText(svg, 602, y(pin) + 5, String(pin + 1), 'diag-small');
        // Each physical wire runs from its pin on End 1 to the pin with the same colour on End 2.
        const to = right.indexOf(left[pin]);
        const crossed = to !== pin;
        wire(`M120 ${y(pin)} C ${crossed ? 260 : 320} ${y(pin)}, ${crossed ? 380 : 320} ${y(to)}, 520 ${y(to)}`, left[pin]);
        svgText(svg, 140, y(pin) - 6, nice(left[pin]), 'diag-tiny', 'start');
      }
      const straight = state.a === state.b;
      verdict.replaceChildren(el('strong', null, straight ? 'Straight-through cable. ' : 'Crossover cable. '),
        document.createTextNode(straight
          ? 'The same standard on both ends: every pin connects to the same pin. Used to connect different kinds of device, like a PC to a switch.'
          : 'T568A on one end and T568B on the other: pins 1 and 2 swap with 3 and 6, so one side\'s transmit pair reaches the other\'s receive pair. Traditionally used between like devices (switch to switch, PC to PC).'));
      table.innerHTML = '<caption>Pin by pin</caption><thead><tr><th scope="col">Pin</th><th scope="col">End 1</th><th scope="col">Goes to</th></tr></thead>'; // fixed markup
      const body = el('tbody');
      for (let pin = 0; pin < 8; pin++) {
        const tr = el('tr');
        const to = right.indexOf(left[pin]);
        if (to !== pin) tr.classList.add('is-crossed');
        const sw = el('span', 'pin-swatch');
        sw.style.background = left[pin].startsWith('white/') ? `repeating-linear-gradient(90deg, #f4f4f5 0 4px, ${HEX[left[pin].split('/')[1]]} 4px 8px)` : HEX[left[pin]];
        const name = el('td');
        name.append(sw, document.createTextNode(nice(left[pin])));
        tr.append(el('th', null, String(pin + 1)), name, el('td', null, `Pin ${to + 1} on End 2`));
        body.appendChild(tr);
      }
      table.appendChild(body);
    }
    return { set };
  }

  // ---------- 802.11 timeline ----------
  const BAND_CLASS = { '2.4': 'band-24', '5': 'band-5', '6': 'band-6' };

  function timeline(box, learn) {
    const list = el('ol', 'wifi-timeline');
    list.setAttribute('aria-label', '802.11 standards, oldest first');
    const items = learn.timeline;
    // Speed bars use a log scale: from 11 Mbps to 46 Gbps is a 4,000× jump.
    const maxLog = Math.log10(Math.max(...items.map((i) => i.mbps)));
    const minLog = Math.log10(Math.min(...items.map((i) => i.mbps))) - 0.4;
    let pick = () => {};
    const buttons = items.map((it, i) => {
      const li = el('li');
      const b = el('button', 'wifi-item');
      b.type = 'button';
      b.append(el('span', 'wifi-year', String(it.year)), el('span', 'wifi-std', it.std), el('span', 'wifi-name', it.name || '—'));
      const bands = el('span', 'wifi-bands');
      for (const band of it.bands) bands.appendChild(el('span', `wifi-band ${BAND_CLASS[band]}`, `${band} GHz`));
      const bar = el('span', 'wifi-bar');
      const fill = el('span');
      fill.style.width = `${Math.max(6, ((Math.log10(it.mbps) - minLog) / (maxLog - minLog)) * 100)}%`;
      bar.appendChild(fill);
      b.append(bands, bar, el('span', 'wifi-speed', it.speed));
      b.setAttribute('aria-label', `${it.std}${it.name ? ', ' + it.name : ''}, ${it.year}, ${it.bands.join(' and ')} gigahertz, up to ${it.speed}`);
      b.addEventListener('click', () => pick(i));
      li.appendChild(b);
      list.appendChild(li);
      return b;
    });
    box.append(list, el('p', 'muted diag-caption', 'Bar length: top theoretical speed, on a log scale. Years are roughly when each arrived; sources differ by a year or so.'));
    return {
      set(state) { buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(state.sel === i))); },
      onPick(fn) { pick = fn; },
    };
  }

  // ---------- Channels: 2.4 GHz overlap and 5 GHz widths ----------
  function channels(box) {
    let state = { mode: '24', sel: [1, 6, 11], width: 20 };
    const top = el('div', 'chan-top');
    const pickMode = toggles(top, 'Show', [{ label: '2.4 GHz overlap', value: '24' }, { label: '5 GHz channel width', value: 'width' }], (v) => set({ ...state, mode: v }));
    const panel24 = el('div');
    const pickCh = toggles(panel24, 'Channels in use', Array.from({ length: 11 }, (_, i) => ({ label: String(i + 1), value: i + 1 })), (v) => {
      const sel = state.sel.includes(v) ? state.sel.filter((c) => c !== v) : state.sel.concat(v).sort((a, b) => a - b);
      set({ ...state, sel });
    });
    const svg = svgEl('svg', { viewBox: '0 0 660 230', class: 'diag-svg chan-svg', 'aria-hidden': 'true' });
    panel24.appendChild(svg);
    const panelW = el('div');
    const pickW = toggles(panelW, 'Width', [20, 40, 80, 160].map((w) => ({ label: `${w} MHz`, value: w })), (v) => set({ ...state, width: v }));
    const blocks = el('div', 'chan-blocks');
    panelW.appendChild(blocks);
    const verdict = el('p', 'pin-verdict');
    verdict.setAttribute('aria-live', 'polite');
    box.append(top, panel24, panelW, verdict);

    // 2.4 GHz channel n is centred on 2407 + 5n MHz and is about 22 MHz wide (20 MHz for OFDM).
    const fx = (mhz) => 30 + ((mhz - 2398) / (2478 - 2398)) * 600;

    function draw24() {
      svg.replaceChildren();
      svgEl('line', { x1: 30, y1: 190, x2: 630, y2: 190, class: 'chan-axis' }, svg);
      const overlaps = [];
      for (const a of state.sel) for (const b of state.sel) if (a < b && b - a < 5) overlaps.push([a, b]);
      for (let ch = 1; ch <= 11; ch++) {
        const c = 2407 + 5 * ch;
        const on = state.sel.includes(ch);
        const clash = overlaps.some((p) => p.includes(ch));
        const x1 = fx(c - 11);
        const x2 = fx(c + 11);
        // A channel's shape: a hump from its lowest to its highest frequency.
        svgEl('path', {
          d: `M${x1} 190 C ${x1} ${on ? 70 : 130}, ${x2} ${on ? 70 : 130}, ${x2} 190`,
          class: `chan-hump${on ? ' is-on' : ''}${clash ? ' is-clash' : ''}`,
        }, svg);
        svgText(svg, fx(c), 210, String(ch), on ? 'diag-small chan-on' : 'diag-tiny');
      }
      svgText(svg, 30, 226, '2.401 GHz', 'diag-tiny', 'start');
      svgText(svg, 630, 226, '2.473 GHz', 'diag-tiny', 'end');
      const ok = !overlaps.length;
      verdict.replaceChildren(el('strong', null, ok ? `No overlap${state.sel.length ? '' : ' (no channels chosen)'}. ` : 'Overlap! '),
        document.createTextNode(ok
          ? `Channels ${state.sel.join(', ') || 'none'} are at least 5 apart (25 MHz), so their signals don't cover each other. In the 2.4 GHz band only three can do that at once: 1, 6 and 11.`
          : `${overlaps.map(([a, b]) => `${a} and ${b}`).join('; ')} are less than 5 channels apart, so their signals overlap and interfere.`));
    }

    function drawWidth() {
      // 5 GHz channels 36 to 64: eight 20 MHz channels, bonded into wider ones.
      blocks.replaceChildren();
      const chans = [36, 40, 44, 48, 52, 56, 60, 64];
      const per = state.width / 20;
      for (let i = 0; i < chans.length; i += per) {
        const group = chans.slice(i, i + per);
        const b = el('div', 'chan-block', group.length > 1 ? `${group[0]}–${group[group.length - 1]}` : String(group[0]));
        b.style.flexGrow = String(group.length);
        blocks.appendChild(b);
      }
      const count = chans.length / per;
      verdict.replaceChildren(el('strong', null, `${state.width} MHz: ${count} channel${count === 1 ? '' : 's'} here. `),
        document.createTextNode(state.width === 20
          ? 'Narrow channels: lower top speed each, but the most channels to keep neighbouring access points apart.'
          : `Each one joins ${per} neighbouring 20 MHz channels for more speed, leaving fewer separate channels for neighbouring access points.`));
    }

    function set(next) {
      state = { ...state, ...next };
      pickMode(state.mode);
      pickCh(state.sel);
      pickW(state.width);
      panel24.hidden = state.mode !== '24';
      panelW.hidden = state.mode !== 'width';
      if (state.mode === '24') draw24(); else drawWidth();
    }
    return { set };
  }

  const DIAGRAMS = { fiber, decoder, pinout, timeline, channels };

  // ---------- The view: drawing + detail card + steps ----------
  function diagram(stage, learn, ctx) {
    const wrap = el('div', 'diag');
    const figure = el('div', 'diag-figure');
    const detail = el('div', 'osi-detail diag-detail');
    detail.setAttribute('aria-live', 'polite');
    wrap.append(figure, detail);
    stage.appendChild(wrap);
    const drawing = DIAGRAMS[learn.diagram](figure, learn);
    let current = -1;

    // The timeline's items double as steps: choosing one goes to its step.
    if (drawing.onPick) drawing.onPick((i) => ctx.setStep(i === current ? -1 : i));

    function drawDetail(i) {
      const info = i < 0 ? learn.overview : learn.steps[i];
      detail.replaceChildren(el('h3', null, info.title));
      if (info.facts) {
        const dl = el('dl', 'facts');
        for (const [k, v] of Object.entries(info.facts)) dl.append(el('dt', null, k), el('dd', null, v));
        detail.appendChild(dl);
      }
      if (info.text) detail.appendChild(el('p', 'muted', info.text));
    }
    const stopKeeping = StudyViews.keepTallest(detail, drawDetail, learn.steps.length, () => current);

    return {
      count: learn.steps.length,
      go(i) {
        current = i;
        drawing.set(i < 0 ? (learn.start || {}) : learn.steps[i].state || {});
        drawDetail(i);
        return { caption: i < 0 ? learn.intro : learn.steps[i].caption, done: Promise.resolve() };
      },
      destroy() { stopKeeping(); wrap.remove(); },
    };
  }

  // Other files add drawings with StudyViews.addDiagram(name, fn): fn(box, learn) returns { set(state) }.
  const addDiagram = (name, fn) => { DIAGRAMS[name] = fn; };
  Object.assign(window.StudyViews, { diagram, addDiagram });
  window.StudyCabling = { decode, WIRES };
})();
