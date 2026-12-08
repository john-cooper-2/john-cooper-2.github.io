// study/views-numbers.js
// Three drawings for the 'diagram' Learn view (views-cabling.js), used by the Bits, Bytes & Speed
// topics. Each takes (box, learn) and returns { set(state) }; steps pass the state.
//
//   'bits'      a row of bit switches with their place values, and the value in decimal, binary
//               and hex. Visitors click bits or type a number.
//               state: { value, width: how many bits are in use (1–8, default 8),
//                        nibbles: true to split into two hex digits, sum: true to show the addition,
//                        highlight: [place values to mark] }
//   'units'     the data units from bit to terabyte, in decimal (1000) or binary (1024), with a
//               converter.  state: { amount, unit: 'MB', base: 1000 | 1024, highlight: 'MB', speed: Mbps }
//   'transfer'  a pipe: its width is the bandwidth, the flow inside is the throughput, its length is
//               the latency. Works out how long a download takes.
//               state: { bandwidth: Mbps, efficiency: percent, latency: ms, size: MB, highlight }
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
  const fmt = (n, digits = 2) => Number(n.toFixed(digits)).toLocaleString('en-US', { maximumFractionDigits: digits });

  // Reads "200", "0xC8", "C8h", "0b11001000" or "11001000b" as a number. Returns null if it can't.
  function parseNumber(text) {
    const t = String(text).trim().toLowerCase().replace(/[\s_]/g, '');
    if (/^0x[0-9a-f]+$/.test(t)) return parseInt(t.slice(2), 16);
    if (/^[0-9a-f]+h$/.test(t)) return parseInt(t.slice(0, -1), 16);
    if (/^0b[01]+$/.test(t)) return parseInt(t.slice(2), 2);
    if (/^[01]+b$/.test(t)) return parseInt(t.slice(0, -1), 2);
    if (/^\d+$/.test(t)) return Number(t);
    return null;
  }

  // ---------- Bits: switches with place values ----------
  function bits(box, learn) {
    let value = 0;
    let width = 8;
    let opts = {};

    // Type a number
    const form = el('form', 'decoder-form');
    const label = el('label', null, 'Number');
    const input = el('input');
    input.id = 'bits-input';
    label.htmlFor = 'bits-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('aria-describedby', 'bits-help');
    const go = el('button', 'btn btn-primary', 'Show');
    go.type = 'submit';
    form.append(label, input, go);
    const help = el('p', 'diag-caption muted', 'Type 0 to 255 in decimal, hex (0xC8) or binary (0b11001000), or click the bits.');
    help.id = 'bits-help';
    const error = el('p', 'lpm-error');
    error.hidden = true;

    const chips = el('div', 'diag-chips');
    const presets = learn.presets || [];
    presets.forEach((p) => {
      const b = el('button', 'chip', p.label);
      b.type = 'button';
      b.addEventListener('click', () => set(Object.assign({}, opts, { value: p.value, width: 8 })));
      chips.appendChild(b);
    });

    // The switches
    const row = el('div', 'bits-row');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Bits, most significant first. Press a bit to switch it.');
    const cells = [];
    for (let i = 7; i >= 0; i--) {
      const place = 2 ** i;
      const cell = el('div', 'bit-cell');
      const placeText = el('span', 'bit-place', String(place));
      const btn = el('button', 'bit-btn');
      btn.type = 'button';
      btn.addEventListener('click', () => { value ^= place; draw(); });
      const power = el('span', 'bit-power', `2${toSup(i)}`);
      cell.append(placeText, btn, power);
      row.appendChild(cell);
      cells.push({ i, place, cell, btn });
    }
    // Hex digits under each half (nibble)
    const nibbleRow = el('div', 'bits-nibbles');
    const nibbleHigh = el('div', 'bit-nibble');
    const nibbleLow = el('div', 'bit-nibble');
    nibbleRow.append(nibbleHigh, nibbleLow);

    const readout = el('dl', 'facts bits-readout');
    readout.setAttribute('aria-live', 'polite');
    const sum = el('p', 'bits-sum');

    box.append(form, help, error, chips, row, nibbleRow, sum, readout);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const n = parseNumber(input.value);
      if (n == null || n > 255) {
        error.textContent = `"${input.value}" isn't a number from 0 to 255. Try 200, 0xC8 or 0b11001000.`;
        error.hidden = false;
        return;
      }
      error.hidden = true;
      value = n;
      width = 8;
      draw();
    });

    function toSup(n) { return String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''); }

    function draw() {
      value &= (2 ** width) - 1;
      const highlight = opts.highlight || [];
      for (const c of cells) {
        const used = c.i < width;
        const on = used && (value & c.place) !== 0;
        c.cell.classList.toggle('is-unused', !used);
        c.cell.classList.toggle('is-marked', highlight.includes(c.place));
        c.btn.textContent = on ? '1' : '0';
        c.btn.classList.toggle('is-on', on);
        c.btn.disabled = !used;
        c.btn.setAttribute('aria-pressed', String(on));
        c.btn.setAttribute('aria-label', `Bit worth ${c.place}: ${on ? '1' : '0'}`);
      }
      const bin = value.toString(2).padStart(width, '0');
      const hex = value.toString(16).toUpperCase().padStart(width > 4 ? 2 : 1, '0');
      nibbleRow.hidden = !opts.nibbles || width < 8;
      nibbleHigh.textContent = `${bin.slice(0, 4)} = ${hex[0]}`;
      nibbleLow.textContent = `${bin.slice(4)} = ${hex[1] || ''}`;
      const on = cells.filter((c) => c.i < width && (value & c.place));
      sum.hidden = !opts.sum;
      sum.textContent = on.length ? `${on.map((c) => c.place).join(' + ')} = ${value}` : 'No bits on: 0';
      readout.replaceChildren();
      const add = (k, v) => readout.append(el('dt', null, k), el('dd', null, v));
      add('Decimal', String(value));
      add('Binary', width === 8 ? `${bin.slice(0, 4)} ${bin.slice(4)}` : bin);
      add('Hex', `${hex} (0x${hex})`);
      add('Bits in use', `${width} → ${2 ** width} possible values (0 to ${2 ** width - 1})`);
      input.value = String(value);
    }

    function set(state) {
      opts = state || {};
      width = Math.max(1, Math.min(8, opts.width || 8));
      value = opts.value || 0;
      error.hidden = true;
      draw();
    }
    return { set };
  }

  // ---------- Units: bit to terabyte ----------
  const UNIT_LIST = [
    { id: 'bit', name: 'bit', dec: 'bit', bin: 'bit', power: -1 },
    { id: 'B', name: 'byte', dec: 'B', bin: 'B', power: 0 },
    { id: 'KB', name: 'kilobyte', dec: 'KB', bin: 'KiB', binName: 'kibibyte', power: 1 },
    { id: 'MB', name: 'megabyte', dec: 'MB', bin: 'MiB', binName: 'mebibyte', power: 2 },
    { id: 'GB', name: 'gigabyte', dec: 'GB', bin: 'GiB', binName: 'gibibyte', power: 3 },
    { id: 'TB', name: 'terabyte', dec: 'TB', bin: 'TiB', binName: 'tebibyte', power: 4 },
  ];
  const bytesIn = (u, base) => (u.power < 0 ? 1 / 8 : base ** u.power);

  function units(box) {
    let state = {};
    const baseToggle = el('div', 'diag-toggles');
    baseToggle.setAttribute('role', 'group');
    baseToggle.setAttribute('aria-label', 'Counting');
    baseToggle.appendChild(el('span', 'diag-toggles-label', 'Counting'));
    const baseButtons = [[1000, 'Decimal (1000)'], [1024, 'Binary (1024)']].map(([v, text]) => {
      const b = el('button', 'chip', text);
      b.type = 'button';
      b.addEventListener('click', () => set(Object.assign({}, state, { base: v })));
      baseToggle.appendChild(b);
      return { b, v };
    });

    const form = el('form', 'decoder-form');
    const label = el('label', null, 'Amount');
    const input = el('input');
    input.id = 'units-amount';
    label.htmlFor = 'units-amount';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    const select = el('select', 'units-select');
    select.setAttribute('aria-label', 'Unit');
    const go = el('button', 'btn btn-primary', 'Convert');
    go.type = 'submit';
    form.append(label, input, select, go);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const n = Number(input.value);
      if (!Number.isFinite(n) || n < 0) return;
      set(Object.assign({}, state, { amount: n, unit: select.value, highlight: select.value }));
    });

    const table = el('table', 'units-table');
    const caption = el('caption', null, 'Each unit, and the amount above in it');
    const head = el('thead');
    const hr = el('tr');
    ['Unit', 'Size', 'Your amount'].forEach((h) => { const th = el('th', null, h); th.scope = 'col'; hr.appendChild(th); });
    head.appendChild(hr);
    const body = el('tbody');
    table.append(caption, head, body);
    const speed = el('p', 'units-speed');
    speed.setAttribute('aria-live', 'polite');
    box.append(baseToggle, form, table, speed);

    function set(s) {
      state = Object.assign({ amount: 1, unit: 'GB', base: 1000 }, s);
      const base = state.base;
      baseButtons.forEach(({ b, v }) => b.setAttribute('aria-pressed', String(v === base)));
      select.replaceChildren();
      for (const u of UNIT_LIST) {
        const o = el('option', null, base === 1024 ? u.bin : u.dec);
        o.value = u.id;
        select.appendChild(o);
      }
      select.value = state.unit;
      input.value = String(state.amount);
      const from = UNIT_LIST.find((u) => u.id === state.unit) || UNIT_LIST[4];
      const totalBytes = state.amount * bytesIn(from, base);
      body.replaceChildren();
      for (const u of UNIT_LIST) {
        const tr = el('tr', state.highlight === u.id ? 'is-marked' : null);
        const sym = base === 1024 ? u.bin : u.dec;
        const nm = base === 1024 && u.binName ? u.binName : u.name;
        const th = el('th', null, `${sym} (${nm})`);
        th.scope = 'row';
        let size;
        if (u.power < 0) size = 'one binary digit: 0 or 1';
        else if (u.power === 0) size = '8 bits';
        else {
          const prev = UNIT_LIST.find((x) => x.power === u.power - 1);
          size = `${base.toLocaleString('en-US')} ${base === 1024 ? prev.bin : prev.dec} = ${(base ** u.power).toLocaleString('en-US')} bytes`;
        }
        const amount = totalBytes / bytesIn(u, base);
        tr.append(th, el('td', null, size), el('td', 'units-amount', `${fmt(amount, amount < 1 ? 6 : 2)} ${sym}`));
        body.appendChild(tr);
      }
      if (state.speed) {
        speed.hidden = false;
        speed.textContent = `As a speed: ${fmt(state.speed)} Mbps (megabits per second) ÷ 8 = ${fmt(state.speed / 8)} MB/s (megabytes per second).`;
      } else speed.hidden = true;
    }
    return { set };
  }

  // ---------- Transfer: bandwidth, throughput and latency ----------
  function transfer(box) {
    let state = {};
    const svg = svgEl('svg', { viewBox: '0 0 720 230', class: 'diag-svg transfer-svg', role: 'img' });
    const title = svgEl('title', {}, svg);
    // Sender and receiver
    const sender = svgEl('g', { class: 'transfer-end' }, svg);
    svgEl('rect', { x: 10, y: 70, width: 90, height: 90, rx: 12 }, sender);
    const st = svgEl('text', { x: 55, y: 120, 'text-anchor': 'middle', class: 'diag-small' }, sender); st.textContent = 'Server';
    const receiver = svgEl('g', { class: 'transfer-end' }, svg);
    svgEl('rect', { x: 620, y: 70, width: 90, height: 90, rx: 12 }, receiver);
    const rt = svgEl('text', { x: 665, y: 120, 'text-anchor': 'middle', class: 'diag-small' }, receiver); rt.textContent = 'You';
    // The pipe and the flow inside it
    const pipe = svgEl('rect', { x: 110, rx: 10, width: 500, class: 'transfer-pipe' }, svg);
    const flow = svgEl('rect', { x: 110, rx: 8, width: 500, class: 'transfer-flow' }, svg);
    const dots = svgEl('g', { class: 'transfer-dots' }, svg);
    // Labels
    const bwLabel = svgEl('text', { x: 360, 'text-anchor': 'middle', class: 'diag-label transfer-bw' }, svg);
    const tpLabel = svgEl('text', { x: 360, 'text-anchor': 'middle', class: 'diag-small transfer-tp' }, svg);
    const latLine = svgEl('path', { class: 'transfer-lat-line' }, svg);
    const latLabel = svgEl('text', { x: 360, y: 222, 'text-anchor': 'middle', class: 'diag-small transfer-lat' }, svg);

    // Controls
    const controls = el('div', 'transfer-controls');
    function slider(id, text, min, max, stepSize, unit) {
      const wrap = el('label', 'transfer-slider');
      wrap.htmlFor = id;
      const name = el('span', null, text);
      const input = el('input');
      input.type = 'range'; input.id = id; input.min = min; input.max = max; input.step = stepSize;
      const out = el('output', null, '');
      out.htmlFor = id;
      wrap.append(name, input, out);
      controls.appendChild(wrap);
      return { input, out, unit };
    }
    // Bandwidth moves on a log scale: 1 Mbps to 10 Gbps.
    const bw = slider('tr-bw', 'Bandwidth', 0, 4, 0.01);
    const eff = slider('tr-eff', 'Throughput (% of bandwidth)', 5, 100, 1);
    const lat = slider('tr-lat', 'Latency (one way)', 1, 600, 1);
    const size = slider('tr-size', 'File size', 0, 5, 0.01);
    const result = el('div', 'transfer-result');
    result.setAttribute('aria-live', 'polite');
    box.append(svg, controls, result);

    const bwFromSlider = (v) => Math.round(10 ** Number(v));
    const sizeFromSlider = (v) => Math.round(10 ** Number(v));
    const speedText = (mbps) => (mbps >= 1000 ? `${fmt(mbps / 1000)} Gbps` : `${fmt(mbps)} Mbps`);
    const sizeText = (mb) => (mb >= 1000 ? `${fmt(mb / 1000)} GB` : `${fmt(mb)} MB`);
    const timeText = (s) => (s < 1 ? `${fmt(s * 1000, 0)} ms` : s < 120 ? `${fmt(s, 1)} s` : `${fmt(s / 60, 1)} min`);

    [bw, eff, lat, size].forEach((s) => s.input.addEventListener('input', () => {
      state = Object.assign({}, state, {
        bandwidth: bwFromSlider(bw.input.value), efficiency: Number(eff.input.value),
        latency: Number(lat.input.value), size: sizeFromSlider(size.input.value), highlight: null,
      });
      draw();
    }));

    function draw() {
      const { bandwidth, efficiency, latency } = state;
      const throughput = bandwidth * efficiency / 100;
      // Pipe height grows with log10 of the bandwidth: 1 Mbps thin, 10 Gbps fat.
      const h = 18 + Math.log10(bandwidth) * 22;
      const y = 115 - h / 2;
      pipe.setAttribute('y', y); pipe.setAttribute('height', h);
      const fh = Math.max(4, (h - 6) * efficiency / 100);
      flow.setAttribute('y', 115 - fh / 2); flow.setAttribute('height', fh);
      dots.replaceChildren();
      const count = Math.max(3, Math.round(Math.log10(throughput + 1) * 6));
      for (let i = 0; i < count; i++) svgEl('circle', { cx: 130 + (i * 460) / count, cy: 115 + ((i % 3) - 1) * fh * 0.25, r: 3.5 }, dots);
      bwLabel.setAttribute('y', y - 12);
      bwLabel.textContent = `Bandwidth: ${speedText(bandwidth)} (the pipe's size)`;
      tpLabel.setAttribute('y', y + h + 22);
      tpLabel.textContent = `Throughput: ${speedText(throughput)} actually flowing`;
      latLine.setAttribute('d', `M110 200 V206 H610 V200`);
      latLabel.textContent = `Latency: ${latency} ms for a bit to get from one end to the other`;
      svg.classList.toggle('hl-bandwidth', state.highlight === 'bandwidth');
      svg.classList.toggle('hl-throughput', state.highlight === 'throughput');
      svg.classList.toggle('hl-latency', state.highlight === 'latency');
      title.textContent = `A pipe from a server to you. Bandwidth ${speedText(bandwidth)}, throughput ${speedText(throughput)}, latency ${latency} ms.`;

      bw.input.value = String(Math.log10(bandwidth)); bw.out.textContent = speedText(bandwidth);
      eff.input.value = String(efficiency); eff.out.textContent = `${efficiency}% = ${speedText(throughput)}`;
      lat.input.value = String(latency); lat.out.textContent = `${latency} ms`;
      size.input.value = String(Math.log10(state.size)); size.out.textContent = sizeText(state.size);

      const seconds = latency / 1000 + (state.size * 8) / throughput;
      result.replaceChildren(
        el('strong', null, `Download time ≈ ${timeText(seconds)}`),
        el('span', null, ` = latency ${latency} ms + (${sizeText(state.size)} × 8 bits per byte ÷ ${speedText(throughput)})`),
      );
    }

    function set(s) {
      state = Object.assign({ bandwidth: 100, efficiency: 80, latency: 20, size: 500 }, s);
      draw();
    }
    return { set };
  }

  StudyViews.addDiagram('bits', bits);
  StudyViews.addDiagram('units', units);
  StudyViews.addDiagram('transfer', transfer);
  window.StudyNumbers = { parseNumber };
})();
