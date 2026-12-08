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
    controls.appendChild(searchLabel);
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

    draw();
    return box;
  }

  const TYPES = { ranges, table };

  // Draws a block, or a short message if the type doesn't exist (a typo in a data file).
  function render(block) {
    const make = TYPES[block.type];
    return make ? make(block) : el('p', 'load-error', `Unknown lesson block "${block.type}".`);
  }

  window.StudyBlocks = { render };
})();
