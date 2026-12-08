// study/blocks.js
// Lesson blocks: bigger pieces a lesson note can hold besides text. A note in a topic's data
// adds one with block: { type: '...', ... } and app.js draws it with StudyBlocks.render(block).
//
//   ranges  a bar split into ranges, drawn to scale, with a legend under it
//           { type: 'ranges', max: 65535, unit: 'ports',
//             ranges: [{ from: 0, to: 1023, name: 'Well-known', note: '...', color: 'blue' }] }
//
//   table   a table that can be sorted, searched and filtered by tag
//           { type: 'table', caption: '...', noun: 'ports', searchHint: 'placeholder text',
//             columns: [{ key: 'port', label: 'Port', sortBy: (row) => number or text }],
//             rows: [{ id, port: '20, 21', ..., tags: ['A+', 'Net+'] }],
//             tags: 'tags',                       // which field holds a row's tags (shown as chips)
//             filter: { label: 'Exam', options: [{ label: 'All ports' }, { label: 'A+ ports', tag: 'A+' }] } }
//           search: false hides the search box, for short tables.
//
//   syntax  commands with every part labelled, side by side
//           { type: 'syntax', commands: [{ platform: 'Cisco', parts: [{ t: 'ip route', label: 'the command', c: 0 }, ...], note }] }
//           c (0 to 5) is a part's colour, so the same kind of part matches across platforms;
//           parts without a label are plain keywords.
//
//   code    command output in a terminal-style box   { type: 'code', title, text }
//
//   icons   simple drawings of connectors with a caption each
//           { type: 'icons', items: [{ icon: 'rj45', name: 'RJ45', media: 'Twisted pair', text }] }
(function () {
  'use strict';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const COLORS = { blue: '#60a5fa', green: '#4ade80', amber: '#f5b544', violet: '#a78bfa', red: '#f87171' };
  const number = (n) => n.toLocaleString('en-US');

  // ---------- Ranges bar ----------
  function ranges(block) {
    const box = el('figure', 'block-ranges');
    const total = block.max + 1; // 0 to max counts max + 1 values
    const unit = block.unit || 'values';

    // The bar itself is decoration for sighted visitors: the legend under it says the same in text.
    const bar = el('div', 'ranges-bar');
    bar.setAttribute('aria-hidden', 'true');
    for (const r of block.ranges) {
      const seg = el('span', 'ranges-seg');
      seg.style.flexGrow = String(r.to - r.from + 1); // width in proportion to how many values it holds
      seg.style.setProperty('--seg', COLORS[r.color] || r.color);
      bar.appendChild(seg);
    }
    // The scale under the bar: where each range starts, plus the very end. A start too close to the
    // one before it (like 1,024 right after 0) is left off so the numbers don't overlap; the legend has it.
    const scale = el('div', 'ranges-scale');
    scale.setAttribute('aria-hidden', 'true');
    let lastAt = -100;
    for (const r of block.ranges) {
      const at = (r.from / total) * 100;
      if (at - lastAt < 8 || at > 88) continue;
      lastAt = at;
      const tick = el('span', null, number(r.from));
      tick.style.left = `${at}%`;
      scale.appendChild(tick);
    }
    const end = el('span', 'is-end', number(block.max));
    scale.appendChild(end);

    // The legend: one entry per range, with its size and share of the whole.
    const legend = el('ul', 'ranges-legend');
    for (const r of block.ranges) {
      const count = r.to - r.from + 1;
      const share = (count / total) * 100;
      const li = el('li');
      li.style.setProperty('--seg', COLORS[r.color] || r.color);
      const head = el('p', 'ranges-name');
      head.append(el('span', 'ranges-swatch'), el('strong', null, r.name), el('span', 'ranges-span', `${number(r.from)}–${number(r.to)}`));
      li.append(head, el('p', 'ranges-note', r.note));
      li.appendChild(el('p', 'ranges-size', `${number(count)} ${unit}, ${share < 10 ? share.toFixed(1) : Math.round(share)}% of the range`));
      legend.appendChild(li);
    }
    box.append(bar, scale, legend);
    if (block.caption) box.appendChild(el('figcaption', 'muted', block.caption));
    return box;
  }

  // ---------- Sortable, searchable table ----------
  function table(block) {
    const box = el('div', 'block-table');
    const cols = block.columns.slice();
    if (block.tags) cols.push({ key: block.tags, label: 'Exams', isTags: true });
    const noun = block.noun || 'rows';
    let sortCol = 0;  // index into cols
    let sortDir = 1;  // 1 = ascending, -1 = descending
    let query = '';
    let filter = block.filter ? block.filter.options[0] : null;

    // Controls: a search box and, if the block has one, a filter.
    const controls = el('div', 'table-controls');
    const searchLabel = el('label', 'table-search');
    searchLabel.appendChild(el('span', null, 'Search'));
    const search = el('input');
    search.type = 'search';
    if (block.searchHint) search.placeholder = block.searchHint;
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); draw(); });
    searchLabel.appendChild(search);
    if (block.search !== false) controls.appendChild(searchLabel);
    if (block.filter) {
      const filterLabel = el('label', 'table-filter');
      filterLabel.appendChild(el('span', null, block.filter.label));
      const select = el('select');
      block.filter.options.forEach((o, i) => { select.appendChild(el('option', null, o.label)).value = String(i); });
      select.addEventListener('change', () => { filter = block.filter.options[Number(select.value)]; draw(); });
      filterLabel.appendChild(select);
      controls.appendChild(filterLabel);
    }
    // Says how many rows match, for everyone, and is announced to screen readers when it changes.
    const count = el('p', 'table-count');
    count.setAttribute('role', 'status');
    controls.appendChild(count);

    // The table scrolls sideways on narrow screens instead of squashing its columns.
    const scroller = el('div', 'table-scroll');
    scroller.tabIndex = 0;
    scroller.setAttribute('role', 'region');
    scroller.setAttribute('aria-label', block.caption || 'Table');
    const tableEl = el('table');
    if (block.caption) tableEl.appendChild(el('caption', 'sr-only', block.caption));
    const thead = el('thead');
    const headRow = el('tr');
    // Each sortable header is a button inside the <th>, and the <th> says how it's sorted (aria-sort).
    const heads = cols.map((col, i) => {
      const th = el('th');
      th.scope = 'col';
      if (col.isTags) { th.textContent = col.label; th.className = 'th-plain'; headRow.appendChild(th); return th; }
      const b = el('button', 'sort-btn');
      b.type = 'button';
      b.append(el('span', null, col.label), el('span', 'sort-arrow'));
      b.addEventListener('click', () => {
        sortDir = sortCol === i ? -sortDir : 1; // same column again: flip the order
        sortCol = i;
        draw();
      });
      th.appendChild(b);
      headRow.appendChild(th);
      return th;
    });
    thead.appendChild(headRow);
    const tbody = el('tbody');
    tableEl.append(thead, tbody);
    scroller.appendChild(tableEl);
    box.append(controls, scroller);

    // The text a row is searched by: every column's value joined together.
    const textOf = (row) => cols.map((c) => [].concat(row[c.key]).join(' ')).join(' ').toLowerCase();

    function draw() {
      const col = cols[sortCol];
      const key = col.sortBy || ((row) => String(row[col.key]).toLowerCase());
      const rows = block.rows
        .filter((row) => !filter || !filter.tag || (row[block.tags] || []).includes(filter.tag))
        .filter((row) => !query || textOf(row).includes(query))
        .sort((a, b) => {
          const x = key(a);
          const y = key(b);
          return (x < y ? -1 : x > y ? 1 : 0) * sortDir;
        });

      heads.forEach((th, i) => {
        if (cols[i].isTags) return;
        const on = i === sortCol;
        if (on) th.setAttribute('aria-sort', sortDir === 1 ? 'ascending' : 'descending');
        else th.removeAttribute('aria-sort');
        th.querySelector('.sort-arrow').textContent = on ? (sortDir === 1 ? '▲' : '▼') : '';
      });

      tbody.replaceChildren();
      for (const row of rows) {
        const tr = el('tr');
        cols.forEach((c, i) => {
          // The first column names the row, so it's a row header for screen readers.
          const cell = el(i === 0 ? 'th' : 'td');
          if (i === 0) cell.scope = 'row';
          if (c.isTags) {
            cell.className = 'td-tags';
            for (const tag of row[c.key] || []) cell.appendChild(el('span', 'tag-chip', tag));
          } else {
            cell.textContent = row[c.key];
          }
          tr.appendChild(cell);
        });
        tbody.appendChild(tr);
      }
      if (!rows.length) {
        const tr = el('tr');
        const td = el('td', 'table-empty', `No ${noun} match “${search.value.trim()}”.`);
        td.colSpan = cols.length;
        tr.appendChild(td);
        tbody.appendChild(tr);
      }
      count.textContent = `Showing ${rows.length} of ${block.rows.length} ${noun}`;
    }

    // A short table with nothing to search or filter doesn't need the row count either.
    if (block.search === false && !block.filter) count.hidden = true;
    draw();
    return box;
  }

  // ---------- Command syntax with labelled parts ----------
  // Each part of a command gets its own colour, and the list under it uses the same colours,
  // so "10.2.0.0 → destination network" reads straight across.
  function syntax(block) {
    const box = el('div', 'block-syntax');
    for (const cmd of block.commands) {
      const card = el('figure', 'syntax-card');
      card.appendChild(el('figcaption', null, cmd.platform));
      const code = el('code', 'syntax-line');
      const legend = el('ol', 'syntax-legend');
      cmd.parts.forEach((p, i) => {
        if (i) code.appendChild(document.createTextNode(' '));
        // c picks the colour, so the same kind of part (say, the destination) matches across
        // platforms. Parts without a label are plain keywords.
        const color = p.label ? `syn-${p.c != null ? p.c : i % 6}` : 'syn-plain';
        const span = el('span', `syn ${color}`, p.t);
        code.appendChild(span);
        if (p.label) {
          const li = el('li', color);
          li.append(el('code', null, p.t), document.createTextNode(` ${p.label}`));
          legend.appendChild(li);
        }
      });
      card.append(code, legend);
      if (cmd.note) card.appendChild(el('p', 'syntax-note', cmd.note));
      box.appendChild(card);
    }
    return box;
  }

  // ---------- Terminal-style output ----------
  function code(block) {
    const box = el('figure', 'block-code');
    if (block.title) box.appendChild(el('figcaption', null, block.title));
    const pre = el('pre', 'term-out', block.text);
    pre.tabIndex = 0; // long lines scroll sideways, so it must be reachable by keyboard
    pre.setAttribute('aria-label', block.title || 'Command output');
    box.appendChild(pre);
    return box;
  }

  // ---------- Connector drawings ----------
  // Simple line drawings on a 64 x 64 grid, in the text colour. They show each connector's shape,
  // not an exact likeness.
  const ICONS = {
    // 8 gold contacts and the latch on top.
    rj45: '<rect x="14" y="20" width="36" height="30" rx="3"/><path d="M26 20v-6h12v6"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${18.5 + i * 3.8} 40v8"/>`).join(''),
    // Narrower, with fewer contacts (4 drawn).
    rj11: '<rect x="20" y="22" width="24" height="26" rx="3"/><path d="M28 22v-6h8v6"/>' + [0, 1, 2, 3].map((i) => `<path d="M${26 + i * 4} 40v6"/>`).join(''),
    // A threaded hex nut with the bare centre wire sticking out.
    ftype: '<path d="M22 18h20l8 14-8 14H22l-8-14z"/><circle cx="32" cy="32" r="7"/><circle cx="32" cy="32" r="1.5" fill="currentColor"/>',
    // Round bayonet coupling with two lugs and a centre pin.
    bnc: '<circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="8"/><path d="M14 32h-6M50 32h6"/><circle cx="32" cy="32" r="2" fill="currentColor"/>',
    // Small form factor: two little square ferrule housings with a latch.
    lc: '<rect x="12" y="22" width="18" height="22" rx="2"/><rect x="34" y="22" width="18" height="22" rx="2"/><circle cx="21" cy="33" r="3"/><circle cx="43" cy="33" r="3"/><path d="M18 22l4-8h20l4 8"/>',
    // Square push-pull body with a ferrule in the middle.
    sc: '<rect x="18" y="14" width="28" height="36" rx="3"/><rect x="24" y="22" width="16" height="20" rx="2"/><circle cx="32" cy="32" r="3"/>',
    // Round twist-lock (bayonet) with a long ferrule.
    st: '<circle cx="32" cy="38" r="14"/><path d="M32 24V8M28 8h8"/><path d="M44 32l6-3"/><circle cx="32" cy="38" r="3"/>',
    // A wide ferrule with a row of 12 fibers.
    mpo: '<rect x="8" y="22" width="48" height="20" rx="3"/>' + Array.from({ length: 12 }, (_, i) => `<circle cx="${13.5 + i * 3.4}" cy="32" r="1.2" fill="currentColor"/>`).join(''),
  };

  function icons(block) {
    const list = el('ul', 'block-icons');
    for (const item of block.items) {
      const li = el('li');
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('class', 'icon-drawing');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = ICONS[item.icon] || ''; // fixed markup from this file, not visitor text
      li.append(svg, el('strong', null, item.name), el('span', 'icon-media', item.media));
      if (item.text) li.appendChild(el('p', null, item.text));
      list.appendChild(li);
    }
    return list;
  }

  const TYPES = { ranges, table, syntax, code, icons };

  // Draws a block, or a short message if the type doesn't exist (a typo in a data file).
  function render(block) {
    const make = TYPES[block.type];
    return make ? make(block) : el('p', 'load-error', `Unknown lesson block "${block.type}".`);
  }

  window.StudyBlocks = { render };
})();
