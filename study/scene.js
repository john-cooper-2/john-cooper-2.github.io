// study/scene.js
// The network scene engine: draws a network diagram as SVG from plain data, then highlights
// and animates parts of it. Every topic that shows a network uses this; a topic only supplies data.
//
// A scene definition looks like this (see study/data/firewall.js for a full one):
//   {
//     title: 'Firewall between a local network and the internet',  // read by screen readers
//     size: [1000, 600],                     // drawing units; the SVG scales to fit its box
//     zones:   [{ id, x, y, r, color: 'blue', label }],              // soft glowing circles behind devices
//     devices: [{ id, type: 'pc', x, y, name, ip, mac, role, label: true }],
//     links:   [{ from, to, id, style: 'solid' | 'flow', active: true }],
//     labels:  [{ id, type: 'text' | 'tag' | 'code', text, x, y } or { ..., near: 'deviceId', dx, dy }],
//     focus:   ['fw', ...],                  // what glows when nothing else is chosen
//   }
// Device types: pc, server, switch, router, firewall, cloud, ap, phone, camera.
// Colours: blue, red, green, amber, violet, grey, or any CSS colour.
// A link's id defaults to "from-to", e.g. "pc1-sw".
//
// StudyScene.create(container, definition, options) draws it and returns controls:
//   setFocus(ids)        make these glow and pulse; everything else dims (empty list: nothing dims)
//   showLabels(ids)      show labels marked hidden: true (all other hidden labels stay hidden)
//   setStatus(id, kind)  colour a device or link: 'ok' (green), 'bad' (red), 'right', 'wrong', or null
//   clearStatus()        remove all of those colours
//   packet({ path, color, label, drop }) move a packet dot along the devices in path; returns a Promise
//   stop()               end any animation and remove packets
//   destroy()            remove the scene
// Options: onDeviceClick(device, element), onLinkClick(link, element),
//          devicesClickable (default true), linksClickable (default false).
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  const COLORS = {
    blue: '#60a5fa',
    red: '#f87171',
    green: '#4ade80',
    amber: '#f5b544',
    violet: '#a78bfa',
    grey: '#a1a1aa',
  };

  const HALF = 32; // half the width of a device tile, in drawing units

  // Device icons: simple line drawings on a 24 x 24 grid, drawn with the tile's text colour.
  const ICONS = {
    pc: [
      ['rect', { x: 3, y: 4, width: 18, height: 12, rx: 2 }],
      ['path', { d: 'M8 20h8M12 16v4' }],
    ],
    server: [
      ['rect', { x: 4, y: 3, width: 16, height: 7, rx: 1.5 }],
      ['rect', { x: 4, y: 14, width: 16, height: 7, rx: 1.5 }],
      ['path', { d: 'M7.5 6.5h.01M7.5 17.5h.01M11 6.5h5M11 17.5h5' }],
    ],
    // Two arrows pointing opposite ways: frames come in one port and go out another.
    switch: [
      ['path', { d: 'M4 8.5h15M15.5 5l3.5 3.5-3.5 3.5M20 15.5H5M8.5 12L5 15.5 8.5 19' }],
    ],
    // Four arrows pointing out: a router sends packets off in different directions.
    router: [
      ['path', { d: 'M12 10V3M9.5 5.5L12 3l2.5 2.5M12 14v7M9.5 18.5L12 21l2.5-2.5M10 12H3M5.5 9.5L3 12l2.5 2.5M14 12h7M18.5 9.5L21 12l-2.5 2.5' }],
    ],
    firewall: [
      ['path', { d: 'M12 2.5c.6 3.2 5 5.3 5 10.2a5 5 0 0 1-10 0c0-2.6 1.3-4.2 2.6-5.2.2 2 1 3.1 2.2 3.4-.5-3-.3-5.8.2-8.4z' }],
    ],
    cloud: [
      ['path', { d: 'M7 18.5h10.5a4 4 0 0 0 .3-8A6 6 0 0 0 6.2 9.6 4.5 4.5 0 0 0 7 18.5z' }],
    ],
    ap: [
      ['circle', { cx: 12, cy: 15.5, r: 1.6, fill: 'currentColor' }],
      ['path', { d: 'M8.5 12a5 5 0 0 1 7 0M5.6 9.1a9 9 0 0 1 12.8 0M12 17.1V21M8.5 21h7' }],
    ],
    // A desk phone: handset on top of a keypad.
    phone: [
      ['path', { d: 'M4 7c0-2 2-3 8-3s8 1 8 3v1.5h-4V7H8v1.5H4z' }],
      ['rect', { x: 5, y: 11, width: 14, height: 10, rx: 2 }],
      ['path', { d: 'M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 17.5h.01M12 17.5h.01M15 17.5h.01' }],
    ],
    // A security camera on a wall mount.
    camera: [
      ['rect', { x: 3, y: 6, width: 14, height: 8, rx: 2 }],
      ['path', { d: 'M17 8.5l4-2v7l-4-2M8 14v3H5v4' }],
      ['circle', { cx: 7, cy: 10, r: 1.4 }],
    ],
  };

  // Turns on reduced motion if the visitor asked their system for it.
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Makes an SVG element with attributes, and adds it to parent if given.
  function make(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs || {})) el.setAttribute(key, value);
    if (parent) parent.appendChild(el);
    return el;
  }

  const colorOf = (name, fallback) => COLORS[name] || name || fallback;

  let sceneCount = 0; // keeps gradient ids unique when more than one scene is on the page

  function create(container, def, opts) {
    opts = Object.assign({ devicesClickable: true, linksClickable: false }, opts);
    const [width, height] = def.size || [1000, 600];
    const uid = 'scene' + (++sceneCount);

    const svg = make('svg', {
      class: 'scene',
      viewBox: `0 0 ${width} ${height}`,
      preserveAspectRatio: 'xMidYMid meet',
      role: 'group',
      'aria-label': def.title || 'Network diagram',
    });
    container.appendChild(svg); // added now so labels can measure their text below

    const defs = make('defs', {}, svg);
    // Drawn in this order, so links sit behind devices and packets sit on top.
    const layer = {
      zones: make('g', { class: 'zones' }, svg),
      links: make('g', { class: 'links' }, svg),
      devices: make('g', { class: 'devices' }, svg),
      labels: make('g', { class: 'labels' }, svg),
      packets: make('g', { class: 'packets', 'aria-hidden': 'true' }, svg),
    };

    const elements = new Map(); // id -> the <g> drawn for it, for focus and status
    const devices = new Map((def.devices || []).map((d) => [d.id, d]));
    const links = [];

    // ---------- Zones: soft glowing circles that stand for networks ----------
    for (const zone of def.zones || []) {
      const color = colorOf(zone.color, COLORS.blue);
      const gradId = `${uid}-${zone.id}`;
      const grad = make('radialGradient', { id: gradId }, defs);
      make('stop', { offset: '0%', 'stop-color': color, 'stop-opacity': 0.22 }, grad);
      make('stop', { offset: '65%', 'stop-color': color, 'stop-opacity': 0.1 }, grad);
      make('stop', { offset: '100%', 'stop-color': color, 'stop-opacity': 0 }, grad);

      const g = make('g', { class: 'zone', 'data-id': zone.id }, layer.zones);
      g.style.setProperty('--zone-color', color); // the label's colour (study.css darkens it in light mode)
      make('circle', { cx: zone.x, cy: zone.y, r: zone.r, fill: `url(#${gradId})` }, g);
      make('circle', { class: 'zone-ring', cx: zone.x, cy: zone.y, r: zone.r * 0.92, stroke: color }, g);
      if (zone.label) {
        const text = make('text', { class: 'zone-label', x: zone.x, y: zone.y - zone.r * 0.92 + 26, fill: color }, g);
        text.textContent = zone.label;
      }
      elements.set(zone.id, g);
    }

    // ---------- Links: lines between devices ----------
    for (const link of def.links || []) {
      const a = devices.get(link.from);
      const b = devices.get(link.to);
      if (!a || !b) { console.warn('Scene link needs two known devices:', link); continue; }
      const id = link.id || `${link.from}-${link.to}`;
      const g = make('g', { class: 'link' + (link.style === 'flow' ? ' is-flow' : ''), 'data-id': id }, layer.links);
      if (link.color) g.style.setProperty('--link-color', colorOf(link.color));
      make('line', { class: 'link-line', x1: a.x, y1: a.y, x2: b.x, y2: b.y }, g);

      // Green dots just outside each device: this connection is up.
      if (link.active) {
        const length = Math.hypot(b.x - a.x, b.y - a.y);
        const k = (HALF + 10) / length;
        make('circle', { class: 'link-dot', cx: a.x + (b.x - a.x) * k, cy: a.y + (b.y - a.y) * k, r: 4 }, g);
        make('circle', { class: 'link-dot', cx: b.x - (b.x - a.x) * k, cy: b.y - (b.y - a.y) * k, r: 4 }, g);
      }

      // A wide invisible line on top, so a link is easy to click in practice questions.
      if (opts.linksClickable) {
        const hit = make('line', {
          class: 'link-hit', x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          tabindex: 0, role: 'button', 'aria-label': `Link between ${a.name} and ${b.name}`,
        }, g);
        const choose = () => opts.onLinkClick && opts.onLinkClick(Object.assign({ id }, link), g);
        hit.addEventListener('click', choose);
        hit.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
        });
      }

      links.push({ id, from: link.from, to: link.to, g });
      elements.set(id, g);
    }

    // ---------- Devices: rounded tiles with an icon and a name ----------
    for (const device of devices.values()) {
      const g = make('g', {
        class: `device device-${device.type}`,
        'data-id': device.id,
        transform: `translate(${device.x} ${device.y})`,
      }, layer.devices);
      if (device.color) g.style.setProperty('--device-color', colorOf(device.color));

      make('rect', { class: 'device-tile', x: -HALF, y: -HALF, width: HALF * 2, height: HALF * 2, rx: 14 }, g);
      const icon = make('g', {
        class: 'device-icon', transform: 'translate(-18 -18) scale(1.5)',
        fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      }, g);
      for (const [tag, attrs] of ICONS[device.type] || ICONS.pc) make(tag, attrs, icon);

      if (device.label !== false) {
        const name = make('text', { class: 'device-name', x: 0, y: HALF + 22 }, g);
        name.textContent = device.name;
      }

      if (opts.devicesClickable) {
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', [device.name, device.ip, device.role].filter(Boolean).join('. '));
        const choose = () => opts.onDeviceClick && opts.onDeviceClick(device, g);
        g.addEventListener('click', choose);
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
        });
      } else {
        g.setAttribute('aria-hidden', 'true');
      }
      elements.set(device.id, g);
    }

    // ---------- Labels: plain text, highlighted tags, and code ----------
    for (const label of def.labels || []) {
      let x = label.x || 0;
      let y = label.y || 0;
      if (label.near && devices.has(label.near)) {
        const d = devices.get(label.near);
        x = d.x + (label.dx || 0);
        y = d.y + (label.dy || 0);
      }
      const type = label.type || 'text';
      const g = make('g', { class: `label label-${type}`, 'data-id': label.id || '' }, layer.labels);
      if (label.color) g.style.setProperty('--label-color', colorOf(label.color));
      const text = make('text', { x, y }, g);
      text.textContent = label.text;

      // Tags and code get a box behind the text, sized to fit it.
      if (type !== 'text') {
        let box = { width: 0, height: 0 };
        try { box = text.getBBox(); } catch (e) { /* not drawn yet */ }
        const w = (box.width || label.text.length * (type === 'code' ? 8.4 : 7.6)) + 24;
        const h = 30;
        const rect = make('rect', { x: x - w / 2, y: y - h / 2 - 5, width: w, height: h, rx: type === 'code' ? 6 : 15 });
        g.insertBefore(rect, text);
      }
      if (label.hidden) g.classList.add('is-hidden');
      if (label.id) elements.set(label.id, g);
    }

    // ---------- Controls ----------
    let animation = 0; // bumped to cancel a running packet
    let frame = 0;

    function setFocus(ids) {
      const focus = new Set(ids || []);
      svg.classList.toggle('has-focus', focus.size > 0);
      for (const [id, el] of elements) {
        el.classList.toggle('is-focus', focus.has(id));
      }
    }

    function showLabels(ids) {
      const show = new Set(ids || []);
      for (const label of def.labels || []) {
        if (label.hidden && label.id) elements.get(label.id).classList.toggle('is-hidden', !show.has(label.id));
      }
    }

    const STATUS = ['is-ok', 'is-bad', 'is-right', 'is-wrong'];
    function setStatus(id, kind) {
      const el = elements.get(id);
      if (!el) return;
      el.classList.remove(...STATUS);
      if (kind) el.classList.add('is-' + kind);
    }
    function clearStatus() {
      for (const el of elements.values()) el.classList.remove(...STATUS, 'is-travel');
    }

    function findLink(a, b) {
      return links.find((l) => (l.from === a && l.to === b) || (l.from === b && l.to === a));
    }

    // Moves a packet dot from device to device along path. Resolves when it arrives.
    // With reduced motion it appears at the end straight away.
    function packet(p) {
      stop();
      const token = animation;
      const points = (p.path || []).map((id) => devices.get(id)).filter(Boolean);
      if (!points.length) return Promise.resolve();
      const color = colorOf(p.color, COLORS.blue);

      const g = make('g', { class: 'packet' + (p.drop ? ' is-drop' : '') }, layer.packets);
      g.style.setProperty('--packet-color', color);
      make('circle', { class: 'packet-glow', r: 16 }, g);
      make('circle', { class: 'packet-dot', r: 8 }, g);
      if (p.label) {
        const text = make('text', { class: 'packet-label', y: -18 }, g);
        text.textContent = p.label;
      }
      const place = (x, y) => g.setAttribute('transform', `translate(${x} ${y})`);
      const last = points[points.length - 1];
      // On arrival the packet moves to the device's top-right corner, so it doesn't cover the icon.
      const arrive = () => {
        place(last.x + HALF, last.y - HALF);
        if (p.drop) g.classList.add('is-dropped');
      };
      if (points.length === 1 || reduceMotion()) {
        // Show the links it crossed, since there's no movement to show it.
        for (let i = 0; i < points.length - 1; i++) {
          const l = findLink(points[i].id, points[i + 1].id);
          if (l) l.g.classList.add('is-travel');
        }
        arrive();
        return Promise.resolve();
      }

      const speed = p.speed || 320; // drawing units per second
      return new Promise((resolve) => {
        let hop = 0;
        let start = null;
        place(points[0].x, points[0].y);
        const step = (now) => {
          if (token !== animation) return resolve(); // stopped
          const a = points[hop];
          const b = points[hop + 1];
          const l = findLink(a.id, b.id);
          if (l) l.g.classList.add('is-travel');
          if (start === null) start = now;
          const duration = (Math.hypot(b.x - a.x, b.y - a.y) / speed) * 1000;
          const t = Math.min(1, (now - start) / duration);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease in and out
          place(a.x + (b.x - a.x) * eased, a.y + (b.y - a.y) * eased);
          if (t >= 1) {
            if (l) l.g.classList.remove('is-travel');
            hop++;
            start = null;
            if (hop >= points.length - 1) { arrive(); return resolve(); }
          }
          frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      });
    }

    function stop() {
      animation++;
      cancelAnimationFrame(frame);
      layer.packets.replaceChildren();
      for (const l of links) l.g.classList.remove('is-travel');
    }

    function destroy() {
      stop();
      svg.remove();
    }

    setFocus(def.focus);
    return { svg, setFocus, showLabels, setStatus, clearStatus, packet, stop, destroy };
  }

  window.StudyScene = { create, COLORS };
})();
