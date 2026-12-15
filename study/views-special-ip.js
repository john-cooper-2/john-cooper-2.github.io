// study/views-special-ip.js
// The 'special-ip' drawing for the 'diagram' Learn view (views-cabling.js), used by the Special
// IP Addresses topic. It has three panels, picked with the buttons along the top or by a step:
//
//   classify  type an IPv4 or IPv6 address and see every special range it falls in, what the range
//             means, where a packet to it goes and how it's used in a homelab (special-ip.js does the maths)
//   path      two packets leave the same app: one to 127.0.0.1 turns around inside the OS; one to a
//             LAN host leaves through the network card and crosses a switch. The cable can be unplugged.
//   bind      a service listening on 127.0.0.1 or 0.0.0.0, and who can connect to it; plus the same
//             choice in Docker's -p option
//
// state: { panel: 'classify' | 'path' | 'bind', address: '127.0.0.1', unplugged: false,
//          play: true to start the packets, bind: '127.0.0.1' | '0.0.0.0' }
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  function svgText(parent, x, y, text, cls, anchor) {
    const t = svgEl('text', { x, y, class: cls || '', 'text-anchor': anchor || 'middle' }, parent);
    t.textContent = text;
    return t;
  }
  function btn(text, className) {
    const b = el('button', className || 'chip', text);
    b.type = 'button';
    return b;
  }

  // A row of buttons where one is pressed. Returns a function that marks which.
  function toggles(parent, label, options, onPick) {
    const group = el('div', 'diag-toggles');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    group.appendChild(el('span', 'diag-toggles-label', label));
    const buttons = options.map((o) => {
      const b = btn(o.label);
      b.addEventListener('click', () => onPick(o.value));
      group.appendChild(b);
      return { b, value: o.value };
    });
    parent.appendChild(group);
    return (value) => buttons.forEach(({ b, value: v }) => b.setAttribute('aria-pressed', String(v === value)));
  }

  // ---------- 1. Classify an address ----------
  // onChange(address) tells the drawing what the visitor picked, so it's kept when switching panels.
  function classifyPanel(onChange) {
    const S = window.StudySpecialIp;
    const panel = el('div', 'sip-panel');

    const form = el('form', 'decoder-form');
    const label = el('label', null, 'IP address');
    const input = el('input');
    input.id = 'sip-input';
    label.htmlFor = 'sip-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('aria-describedby', 'sip-help sip-error');
    const go = btn('Classify', 'btn btn-primary');
    go.type = 'submit';
    form.append(label, input, go);

    const help = el('p', 'diag-caption muted', 'IPv4 or IPv6. Or try one of these:');
    help.id = 'sip-help';
    const chips = el('div', 'diag-chips');
    for (const ip of ['127.0.0.1', '127.0.1.1', '172.17.0.2', '100.64.0.7', '169.254.10.20', '0.0.0.0', '224.0.0.251', '255.255.255.255', '192.0.2.20', '::1', 'fe80::1', '2001:db8::20']) {
      const b = btn(ip);
      b.addEventListener('click', () => { show(ip); onChange(ip); });
      chips.appendChild(b);
    }
    const error = el('p', 'lpm-error');
    error.id = 'sip-error';
    error.setAttribute('aria-live', 'polite');
    const result = el('div', 'sip-result');
    result.setAttribute('aria-live', 'polite');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      show(input.value);
      onChange(input.value);
    });

    // One range the address is in. The first (most specific) gets every fact; others a shorter card.
    function card(match, full) {
      const c = match.category;
      const box = el('article', `sip-card sip-${c.color}`);
      const head = el('div', 'sip-card-head');
      head.append(el('span', 'sip-tag', c.tag), el('h4', null, c.name));
      const dl = el('dl', 'facts');
      const fact = (k, v) => dl.append(el('dt', null, k), el('dd', null, v));
      if (match.range) {
        const b = S.rangeBounds(match.range);
        fact('Range', match.range.prefix === (match.range.family === 4 ? 32 : 128)
          ? `${match.rangeText} (this one address)`
          : `${match.rangeText} (${b.first} to ${b.last})`);
      } else {
        fact('Range', match.rangeText);
      }
      fact('Defined by', c.rfc);
      fact('What it is', c.meaning);
      if (full) {
        fact('Where it goes', c.goes);
        fact('In a homelab', c.homelab);
      }
      box.append(head, dl);
      return box;
    }

    // quiet: an empty box at the overview shows no error.
    function show(text, quiet) {
      input.value = text;
      const r = S.classify(text);
      result.replaceChildren();
      if (!r.ok) {
        error.textContent = quiet ? '' : r.error;
        input.setAttribute('aria-invalid', String(!quiet));
        return;
      }
      error.textContent = '';
      input.removeAttribute('aria-invalid');
      const n = r.matches.length;
      const intro = el('p', 'sip-summary');
      intro.append(el('code', null, r.address.text), document.createTextNode(n > 1
        ? ` is in ${n} ranges that overlap. The more specific one is listed first; the second still applies.`
        : ` (IPv${r.address.family})`));
      result.appendChild(intro);
      r.matches.forEach((m, i) => result.appendChild(card(m, i === 0)));
    }

    panel.append(form, help, chips, error, result);
    return { panel, show };
  }

  // ---------- 2. The two packets ----------
  // Drawing units. The machine on top holds the app, a local service, the OS network stack and its
  // two interfaces; the switch and the LAN host sit below it, outside. There are two layouts with the
  // same pieces: wide, beside the detail card, and narrow for phones, so the text doesn't shrink to
  // an unreadable size when the drawing fits a small screen.
  // Each route is its packet's corner points. The two share the stack, a little apart so both show.
  // Each route ends just outside its box, so the packet's label never covers the box's name.
  const LAYOUTS = {
    wide: {
      viewBox: '0 0 560 430',
      host: { x: 20, y: 20, width: 520, height: 300 },
      hostLabel: [34, 44],
      boxes: {
        app: { x: 40, y: 60, w: 200, h: 46, name: 'App', sub: 'sends both packets' },
        svc: { x: 300, y: 60, w: 220, h: 46, name: 'Service', sub: 'listening on 127.0.0.1' },
        stack: { x: 40, y: 150, w: 480, h: 46, name: 'OS network stack (TCP/IP)', sub: '' },
        lo: { x: 40, y: 240, w: 200, h: 46, name: 'lo', sub: 'loopback, virtual' },
        eth: { x: 320, y: 240, w: 200, h: 46, name: 'eth0', sub: 'network card' },
        sw: { x: 390, y: 360, w: 100, h: 46, name: 'Switch', sub: '' },
        lan: { x: 40, y: 360, w: 200, h: 46, name: 'LAN host', sub: '192.0.2.20' },
      },
      cables: ['M440 286 V360', 'M390 383 H240'],
      cutLabel: [462, 345],
      cutX: 'M431 330l18 18M449 330l-18 18',
      loNote: [140, 306, 'middle'],
      drop: [420, 345],
      routes: {
        loop: [[80, 106], [80, 263], [200, 263], [200, 166], [410, 166], [410, 118]],
        lan: [[160, 106], [160, 180], [440, 180], [440, 383], [252, 383]],
        lanCut: [[160, 106], [160, 180], [440, 180], [440, 286]],
      },
    },
    narrow: {
      viewBox: '0 0 340 420',
      host: { x: 10, y: 16, width: 320, height: 296 },
      hostLabel: [22, 40],
      boxes: {
        app: { x: 24, y: 54, w: 140, h: 46, name: 'App', sub: 'sends both packets' },
        svc: { x: 180, y: 54, w: 136, h: 46, name: 'Service', sub: 'on 127.0.0.1' },
        stack: { x: 24, y: 140, w: 292, h: 46, name: 'OS network stack (TCP/IP)', sub: '' },
        lo: { x: 24, y: 226, w: 130, h: 46, name: 'lo', sub: 'loopback, virtual' },
        eth: { x: 186, y: 226, w: 130, h: 46, name: 'eth0', sub: 'network card' },
        sw: { x: 196, y: 350, w: 110, h: 46, name: 'Switch', sub: '' },
        lan: { x: 24, y: 350, w: 130, h: 46, name: 'LAN host', sub: '192.0.2.20' },
      },
      cables: ['M251 272 V350', 'M196 373 H154'],
      cutLabel: [268, 336],
      cutX: 'M242 322l18 18M260 322l-18 18',
      loNote: [24, 294, 'start'],
      drop: [234, 336],
      routes: {
        loop: [[60, 100], [60, 249], [130, 249], [130, 163], [230, 163], [230, 112]],
        lan: [[120, 100], [120, 175], [251, 175], [251, 373], [166, 373]],
        lanCut: [[120, 100], [120, 175], [251, 175], [251, 284]],
      },
    },
  };
  const phone = window.matchMedia('(max-width: 600px)');

  function pathPanel() {
    const panel = el('div', 'sip-panel');
    const controls = el('div', 'sip-controls');
    const play = btn('Play', 'btn btn-primary');
    const unplugLabel = el('label', 'filter-check');
    const unplug = el('input');
    unplug.type = 'checkbox';
    unplugLabel.append(unplug, document.createTextNode(' Unplug the network cable'));
    controls.append(play, unplugLabel);

    const svg = svgEl('svg', { class: 'diag-svg sip-path', role: 'img' });
    const title = svgEl('title', {}, svg);
    const line = (pts) => 'M' + pts.map((p) => p.join(' ')).join(' L');

    // The pieces that change while the packets move, redrawn when the layout changes.
    let L, routeLoop, routeLan, boxEls, loNote, pLoop, pLan, dropMark;

    // A packet: a dot with its destination written beside it, so colour isn't the only clue.
    // dy puts the label below the dot.
    function packet(cls, text, dy) {
      const g = svgEl('g', { class: `sip-packet ${cls}` }, svg);
      svgEl('circle', { r: 9 }, g);
      const t = svgText(g, 0, dy, text, 'sip-packet-label');
      t.setAttribute('paint-order', 'stroke');
      return g;
    }

    function draw() {
      L = phone.matches ? LAYOUTS.narrow : LAYOUTS.wide;
      while (svg.lastChild !== title) svg.lastChild.remove();
      svg.setAttribute('viewBox', L.viewBox);
      svg.classList.toggle('is-narrow', L === LAYOUTS.narrow);

      // The host's outline.
      svgEl('rect', Object.assign({ rx: 14, class: 'sip-host' }, L.host), svg);
      svgText(svg, L.hostLabel[0], L.hostLabel[1], 'This machine · 192.0.2.10', 'diag-label', 'start');

      // Cables: network card to switch (the one that can be unplugged), switch to LAN host.
      svgEl('path', { d: L.cables[0], class: 'sip-cable sip-cable-nic' }, svg);
      svgEl('path', { d: L.cables[1], class: 'sip-cable' }, svg);
      const cut = svgEl('g', { class: 'sip-cut' }, svg);
      svgText(cut, L.cutLabel[0], L.cutLabel[1], 'unplugged', 'diag-note', 'start');
      svgEl('path', { d: L.cutX, class: 'sip-cut-x' }, cut);

      // Each packet's route line, drawn under the boxes, faint, then lit as the packet travels it.
      routeLoop = svgEl('path', { d: line(L.routes.loop), class: 'sip-route sip-route-loop' }, svg);
      routeLan = svgEl('path', { d: line(L.routes.lan), class: 'sip-route sip-route-lan' }, svg);

      boxEls = {};
      for (const [id, b] of Object.entries(L.boxes)) {
        const g = svgEl('g', { class: `sip-box sip-box-${id}` }, svg);
        svgEl('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 8 }, g);
        svgText(g, b.x + b.w / 2, b.y + (b.sub ? 20 : 28), b.name, 'diag-small sip-box-name');
        if (b.sub) svgText(g, b.x + b.w / 2, b.y + 37, b.sub, 'diag-tiny');
        boxEls[id] = g;
      }
      // Under lo: the point of the whole drawing.
      loNote = svgText(svg, L.loNote[0], L.loNote[1], '', 'diag-note', L.loNote[2]);

      pLoop = packet('sip-packet-loop', 'to 127.0.0.1', 26);
      pLan = packet('sip-packet-lan', 'to 192.0.2.20', 28);
      dropMark = svgText(svg, L.drop[0], L.drop[1], '', 'diag-note sip-drop', 'end');
    }

    const status = el('p', 'diag-caption sip-status');
    status.setAttribute('aria-live', 'polite');
    panel.append(controls, svg, status);

    let frame = 0;
    let unplugged = false;
    let played = false; // after the first run, the button says Replay

    // Where a packet is after travelling dist along pts. Returns the point and whether it arrived.
    function along(pts, dist) {
      let left = dist;
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i];
        const [bx, by] = pts[i + 1];
        const len = Math.hypot(bx - ax, by - ay);
        if (left <= len) return { x: ax + ((bx - ax) * left) / len, y: ay + ((by - ay) * left) / len, done: false };
        left -= len;
      }
      const [x, y] = pts[pts.length - 1];
      return { x, y, done: true };
    }
    const place = (g, p) => g.setAttribute('transform', `translate(${p.x} ${p.y})`);

    function describe() {
      const desc = unplugged
        ? 'With the cable unplugged, the packet to 127.0.0.1 still goes from the app down to the OS network stack, through lo and back up to the service. The packet to 192.0.2.20 reaches eth0 and stops: there is no link.'
        : 'The packet to 127.0.0.1 goes from the app down to the OS network stack, through the virtual lo interface and back up to a service on the same machine. It never reaches eth0. The packet to 192.0.2.20 goes down through the stack, out of eth0, across the switch to the LAN host.';
      title.textContent = desc;
    }

    function finish() {
      routeLoop.classList.add('is-lit');
      routeLan.classList.add('is-lit');
      boxEls.svc.classList.add('is-hit');
      boxEls.lan.classList.toggle('is-hit', !unplugged);
      dropMark.textContent = unplugged ? '✕ no link: dropped' : '';
      status.textContent = unplugged
        ? '127.0.0.1 arrived: loopback needs no cable. 192.0.2.20 stopped at eth0: no link, so it was dropped.'
        : 'Both arrived. 127.0.0.1 turned around at lo and never reached eth0. 192.0.2.20 left through eth0, crossed the switch and reached the LAN host.';
      play.textContent = 'Replay';
    }

    function reset() {
      cancelAnimationFrame(frame);
      routeLoop.classList.remove('is-lit');
      routeLan.classList.remove('is-lit');
      boxEls.svc.classList.remove('is-hit');
      boxEls.lan.classList.remove('is-hit');
      dropMark.textContent = '';
      place(pLoop, { x: L.routes.loop[0][0], y: L.routes.loop[0][1] });
      place(pLan, { x: L.routes.lan[0][0], y: L.routes.lan[0][1] });
    }

    function run() {
      played = true;
      reset();
      const lan = unplugged ? L.routes.lanCut : L.routes.lan;
      if (reduceMotion()) return showEnd();
      status.textContent = 'Sending…';
      const speed = 230; // drawing units per second
      let start = null;
      const step = (now) => {
        if (!svg.isConnected) return; // the topic was closed
        if (start === null) start = now;
        const dist = ((now - start) / 1000) * speed;
        const a = along(L.routes.loop, dist);
        const b = along(lan, dist);
        place(pLoop, a);
        place(pLan, b);
        if (a.done) { routeLoop.classList.add('is-lit'); boxEls.svc.classList.add('is-hit'); }
        if (a.done && b.done) return finish();
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    function setUnplugged(on) {
      unplugged = on;
      unplug.checked = on;
      svg.classList.toggle('is-unplugged', on);
      routeLan.setAttribute('d', line(on ? L.routes.lanCut : L.routes.lan));
      loNote.textContent = on ? 'still works: lo needs no cable' : 'eth0 never sees this packet';
      describe();
    }

    play.addEventListener('click', run);
    unplug.addEventListener('change', () => { setUnplugged(unplug.checked); run(); });

    // Shows the end of the run with no movement: each packet where it ends up, its route lit.
    function showEnd() {
      reset();
      place(pLoop, along(L.routes.loop, Infinity));
      place(pLan, along(unplugged ? L.routes.lanCut : L.routes.lan, Infinity));
      finish();
    }

    // Turning a phone, or resizing the window, past 600px swaps the layout. A run in progress
    // skips to its end, since its packets were drawn in the other layout.
    phone.addEventListener('change', function relayout() {
      if (!svg.isConnected) { phone.removeEventListener('change', relayout); return; } // the topic was closed
      cancelAnimationFrame(frame);
      draw();
      setUnplugged(unplugged);
      if (played) showEnd(); else reset();
    });

    draw();
    setUnplugged(false);
    reset();
    status.textContent = 'Press Play to send both packets at once.';

    return {
      panel,
      // A step with play: true sends the packets; otherwise the drawing waits for Play.
      set(state, active) {
        if (!!state.unplugged !== unplugged) { setUnplugged(!!state.unplugged); if (played) reset(); }
        if (!active) cancelAnimationFrame(frame);
        else if (state.play) run();
      },
    };
  }

  // ---------- 3. Bind address: who can connect ----------
  const ICONS = {
    self: 'M3 4h18v12H3zM8 20h8M12 16v4',
    lan: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5',
    vpn: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v2',
  };
  const WHO = [
    { id: 'self', name: 'This machine', how: { '127.0.0.1': [true, 'Connects through lo.'], '0.0.0.0': [true, 'Connects through lo or its own LAN address.'] } },
    { id: 'lan', name: 'Local network', how: { '127.0.0.1': [false, 'Refused: 127.0.0.1 isn\'t on the network card.'], '0.0.0.0': [true, 'Connects to the LAN address, e.g. 192.0.2.10:8080.'] } },
    { id: 'vpn', name: 'VPN peers', how: { '127.0.0.1': [false, 'Refused: not on the VPN interface either.'], '0.0.0.0': [true, 'Connects through the VPN interface, which counts as one of "all interfaces".'] } },
  ];

  function bindPanel(onBind) {
    const panel = el('div', 'sip-panel');
    const mark = toggles(panel, 'Listen on', [{ label: '127.0.0.1', value: '127.0.0.1' }, { label: '0.0.0.0', value: '0.0.0.0' }], onBind);

    const listen = el('p', 'sip-listen');
    const who = el('ul', 'sip-who');
    who.setAttribute('aria-label', 'Who can connect');
    const items = WHO.map((w) => {
      const li = el('li', 'sip-who-item');
      const icon = svgEl('svg', { viewBox: '0 0 24 24', class: 'sip-who-icon', 'aria-hidden': 'true' });
      svgEl('path', { d: ICONS[w.id] }, icon);
      const verdict = el('strong', 'sip-verdict');
      const why = el('span', 'sip-why');
      li.append(icon, el('span', 'sip-who-name', w.name), verdict, why);
      who.appendChild(li);
      return { w, li, verdict, why };
    });

    // The same choice in Docker. Each line is a button that shows its effect above.
    const docker = el('div', 'sip-docker');
    docker.appendChild(el('h4', null, 'The same choice in Docker'));
    const rows = [
      { bind: '0.0.0.0', cmd: 'docker run -p 8080:80 nginx', text: 'Listens on 0.0.0.0:8080: reachable from the network.' },
      { bind: '127.0.0.1', cmd: 'docker run -p 127.0.0.1:8080:80 nginx', text: 'Listens on 127.0.0.1:8080: reachable only from the host itself.' },
    ].map((r) => {
      const b = btn('', 'sip-docker-row');
      b.append(el('code', null, r.cmd), el('span', null, r.text));
      b.addEventListener('click', () => onBind(r.bind));
      docker.appendChild(b);
      return { b, bind: r.bind };
    });
    docker.appendChild(el('p', 'diag-caption muted', 'Publishing everything on 0.0.0.0 is a common way services get exposed by accident. Behind a reverse proxy, usually only the proxy\'s ports (80 and 443) should be reachable from the network; the apps behind it can publish on 127.0.0.1, or not publish at all and share a Docker network with the proxy.'));

    panel.append(listen, who, docker);

    function set(bind) {
      mark(bind);
      listen.replaceChildren(document.createTextNode('A web app listens on '), el('code', null, `${bind}:8080`), document.createTextNode(bind === '0.0.0.0' ? ': every interface on this machine.' : ': the loopback interface only.'));
      for (const { w, li, verdict, why } of items) {
        const [ok, text] = w.how[bind];
        li.classList.toggle('is-on', ok);
        li.classList.toggle('is-off', !ok);
        verdict.textContent = ok ? '✓ Can connect' : '✕ Can\'t connect';
        why.textContent = text;
      }
      for (const { b, bind: v } of rows) b.setAttribute('aria-pressed', String(v === bind));
    }
    return { panel, set };
  }

  // ---------- The drawing ----------
  function specialIp(box) {
    const DEFAULTS = { panel: 'classify', address: '', unplugged: false, play: false, bind: '127.0.0.1' };
    let state = DEFAULTS;
    const PANELS = [
      { label: 'Classify an address', value: 'classify' },
      { label: 'Packet path', value: 'path' },
      { label: 'Bind address', value: 'bind' },
    ];
    // The visitor's own clicks change only what they touched; a step (set, below) sets everything.
    const markPanel = toggles(box, 'Show', PANELS, (panel) => apply({ panel, play: false }));
    const classify = classifyPanel((address) => { state = Object.assign({}, state, { address }); });
    const path = pathPanel();
    const bind = bindPanel((b) => apply({ bind: b }));
    box.append(classify.panel, path.panel, bind.panel);

    function apply(next, fromStep) {
      const panelChanged = next.panel !== undefined && next.panel !== state.panel;
      state = Object.assign({}, state, next);
      markPanel(state.panel);
      classify.panel.hidden = state.panel !== 'classify';
      path.panel.hidden = state.panel !== 'path';
      bind.panel.hidden = state.panel !== 'bind';
      if (fromStep || panelChanged) classify.show(state.address, !state.address);
      path.set(state, state.panel === 'path');
      bind.set(state.bind);
    }
    return { set: (s) => apply(Object.assign({}, DEFAULTS, s), true) };
  }

  StudyViews.addDiagram('special-ip', specialIp);
})();
