// study/views-routing.js
// Two Learn views for the routing topics, added to StudyViews (see views.js for how views work):
//
//   'output'  command output (show ip route, route print, ip route) next to a network scene.
//             Every line can be pointed at or chosen with the arrow keys: its parts are explained,
//             and the route's path lights up in the scene.
//             learn.outputs: [{ id, label, scene, lines: () => StudyRouting.showIpRoute(device),
//                               pathFor: (route) => [scene ids], focus: [ids] }]
//             learn.partInfo: { code: 'what a route code is', net: ..., ad: ..., ... }
//             learn.steps: [{ output: 'id', find: 'text on the line', part: 'ad', caption }]
//
//   'lpm'     longest prefix match, worked through route by route in binary.
//             learn.lpm: { device, start: '10.1.2.50', presets: ['10.1.2.50', ...] }
//             Its steps come from the table itself: one per route, then the result.
(function () {
  'use strict';

  const R = () => window.StudyRouting;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // ---------- Annotated command output + scene ----------
  function output(stage, learn, ctx) {
    const wrap = el('div', 'outv');
    const picker = el('div', 'outv-picker');
    picker.setAttribute('role', 'group');
    picker.setAttribute('aria-label', 'Example output');
    const sceneBox = el('div', 'outv-scene');
    const term = el('div', 'term-out outv-lines');
    term.setAttribute('aria-label', 'Command output. Use the arrow keys to move from line to line.');
    const info = el('div', 'outv-info');
    info.setAttribute('aria-live', 'polite');
    const side = el('div', 'outv-side');
    side.append(sceneBox, info);
    wrap.append(picker, el('div', 'outv-body'));
    wrap.lastChild.append(term, side);
    stage.appendChild(wrap);

    let current = null;   // the output on screen
    let lines = [];       // its lines
    let rows = [];        // the line elements
    let scene = null;
    let chosen = -1;      // the line the current step points at
    const partInfo = learn.partInfo || {};

    const chips = learn.outputs.map((o) => {
      const b = el('button', 'chip', o.label);
      b.type = 'button';
      b.addEventListener('click', () => { show(o); select(-1); });
      picker.appendChild(b);
      return { b, o };
    });

    // A line can be chosen if it's a route, or if any of its parts has an explanation.
    const explained = (l) => Boolean(l.route) || l.parts.some((p) => p.k !== 'text' && partInfo[p.k]);

    function show(o) {
      if (current === o) return;
      current = o;
      chips.forEach(({ b, o: x }) => b.setAttribute('aria-pressed', String(x === o)));
      if (scene) scene.destroy();
      scene = StudyScene.create(sceneBox, o.scene, { onDeviceClick: ctx.showDevice });
      lines = typeof o.lines === 'function' ? o.lines() : o.lines;
      term.replaceChildren();
      rows = lines.map((l, i) => {
        const row = el('div', 'out-line' + (explained(l) ? ' is-explained' : ''));
        for (const p of l.parts) {
          const span = el('span', `p-${p.k}`, p.t);
          if (p.k !== 'text' && partInfo[p.k]) {
            span.addEventListener('mouseenter', () => { select(i, p.k, true); });
          }
          row.appendChild(span);
        }
        if (!l.parts.length || !l.parts.some((p) => p.t)) row.textContent = ' ';
        if (explained(l)) {
          row.tabIndex = -1;
          row.setAttribute('aria-label', lineText(l));
          row.addEventListener('mouseenter', () => select(i, null, true));
          row.addEventListener('focus', () => select(i, null, true));
          row.addEventListener('click', () => select(i, null, true));
        }
        term.appendChild(row);
        return row;
      });
      // One line at a time is in the Tab order (roving tabindex); arrow keys move between them.
      const first = rows.find((r, i) => explained(lines[i]));
      if (first) first.tabIndex = 0;
    }

    const lineText = (l) => l.parts.map((p) => p.t).join('').trim();

    // When the pointer leaves the output, go back to what the current step shows.
    term.addEventListener('mouseleave', () => select(chosen, chosenPart));

    term.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const focusable = rows.filter((r, i) => explained(lines[i]));
      const at = focusable.indexOf(document.activeElement);
      const next = focusable[Math.max(0, Math.min(focusable.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))];
      if (next) {
        focusable.forEach((r) => { r.tabIndex = -1; });
        next.tabIndex = 0;
        next.focus();
      }
    });

    let chosenPart = null;

    // Highlights line i (and one of its parts), explains it, and lights up its path in the scene.
    function select(i, part, preview) {
      rows.forEach((r, j) => r.classList.toggle('is-selected', j === i));
      rows.forEach((r) => r.querySelectorAll('.is-part').forEach((s) => s.classList.remove('is-part')));
      info.replaceChildren();
      if (i < 0 || !lines[i]) {
        scene.setFocus(current.focus || current.scene.focus || []);
        info.append(el('h3', null, current.label), el('p', 'muted', current.hint || 'Point at a line, or Tab to the output and use the arrow keys, to see what each part means.'));
        return;
      }
      const l = lines[i];
      if (part) rows[i].querySelectorAll(`.p-${CSS.escape(part)}`).forEach((s) => s.classList.add('is-part'));
      scene.setFocus(l.route && current.pathFor ? current.pathFor(l.route) : (current.focus || []));
      info.appendChild(el('h3', null, lineText(l) || 'Line'));
      const dl = el('dl', 'facts');
      for (const p of l.parts) {
        if (p.k === 'text' || !partInfo[p.k] || !p.t.trim()) continue;
        const dt = el('dt', null, p.t.trim().length > 28 ? p.t.trim().slice(0, 26) + '…' : p.t.trim());
        const dd = el('dd', null, explainPart(p));
        if (p.k === part) { dt.classList.add('is-part'); dd.classList.add('is-part'); }
        dl.append(dt, dd);
      }
      info.appendChild(dl);
      if (!preview) { chosen = i; chosenPart = part; }
    }

    // The general explanation for a kind of part, plus what this particular value means.
    function explainPart(p) {
      const base = partInfo[p.k];
      const t = p.t.trim();
      if (p.k === 'code') return `${base} ${t} means ${R().SOURCE[t] || 'see the legend'}.`;
      if (p.k === 'ad') {
        const m = t.match(/\[(\d+)\/(\d+)\]/);
        return m ? `${base} Here the AD is ${m[1]} and the metric is ${m[2]}.` : base;
      }
      if (p.k === 'net' && /\/\d+$/.test(t)) {
        const [ip, pre] = t.split('/');
        const net = R().ipToInt(ip);
        const last = (net | (~R().maskOf(Number(pre)) >>> 0)) >>> 0;
        return `${base} It covers ${ip} to ${R().intToIp(last)}.`;
      }
      return base;
    }

    // Finds the line a step points at, by text it contains.
    const findLine = (step) => (step.find ? lines.findIndex((l) => lineText(l).includes(step.find)) : -1);

    show(learn.outputs[0]);
    select(-1);

    return {
      count: learn.steps.length,
      go(i) {
        if (i < 0) {
          show(learn.outputs[0]);
          chosen = -1; chosenPart = null;
          select(-1);
          return { caption: learn.intro, done: Promise.resolve() };
        }
        const step = learn.steps[i];
        show(learn.outputs.find((o) => o.id === step.output) || learn.outputs[0]);
        const idx = findLine(step);
        select(idx, step.part || null);
        if (rows[idx]) rows[idx].scrollIntoView({ block: 'nearest' });
        return { caption: step.caption, done: Promise.resolve() };
      },
      destroy() { if (scene) scene.destroy(); wrap.remove(); },
    };
  }

  // ---------- Longest prefix match, in binary ----------
  function lpm(stage, learn, ctx) {
    const dev = learn.lpm.device;
    const routes = R().installed(dev);
    let dest = learn.lpm.start;
    let step = -1;

    const wrap = el('div', 'lpm');
    // The address to look up: typed in, or picked from the examples.
    const form = el('form', 'lpm-form');
    const label = el('label', null, 'Destination IP');
    const input = el('input');
    input.id = 'lpm-ip';
    label.htmlFor = 'lpm-ip';
    input.value = dest;
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    const go = el('button', 'btn btn-primary', 'Look it up');
    go.type = 'submit';
    const error = el('p', 'lpm-error');
    error.setAttribute('role', 'alert');
    form.append(label, input, go);
    const presets = el('div', 'lpm-presets');
    presets.appendChild(el('span', 'muted', 'Try:'));
    for (const ip of learn.lpm.presets || []) {
      const b = el('button', 'chip', ip);
      b.type = 'button';
      b.addEventListener('click', () => { input.value = ip; setDest(ip); });
      presets.appendChild(b);
    }

    const destRow = el('p', 'lpm-dest');
    const scroller = el('div', 'lpm-scroll');
    const table = el('table', 'lpm-table');
    table.innerHTML = '<caption class="sr-only">Routes compared with the destination</caption><thead><tr><th scope="col">Route</th><th scope="col">Network in binary</th><th scope="col">Result</th></tr></thead>'; // fixed markup
    const tbody = el('tbody');
    table.appendChild(tbody);
    scroller.appendChild(table);
    const result = el('p', 'lpm-result');
    result.setAttribute('aria-live', 'polite');
    wrap.append(el('p', 'lpm-table-name', `${dev.name}'s routing table`), form, error, presets, destRow, scroller, result);
    stage.appendChild(wrap);

    form.addEventListener('submit', (e) => { e.preventDefault(); setDest(input.value.trim()); });

    function setDest(ip) {
      if (!R().isValidIp(ip)) {
        error.textContent = `"${ip}" isn't a valid IPv4 address. It needs four numbers from 0 to 255, like 10.1.2.50.`;
        return;
      }
      error.textContent = '';
      dest = ip;
      ctx.setStep(-1);
    }

    // One bit cell per bit. Inside the prefix, a bit is green if it matches the destination and
    // red where it first differs; bits past the prefix are grey: the route doesn't care about them.
    function bitRow(value, prefix, compareTo) {
      const box = el('span', 'bits');
      const b = R().bits(value);
      const d = compareTo != null ? R().bits(compareTo) : null;
      let differed = false;
      for (let i = 0; i < 32; i++) {
        if (i && i % 8 === 0) box.appendChild(el('span', 'bit-dot', '.'));
        let cls = 'bit';
        if (i >= prefix) cls += ' b-off';
        else if (d) {
          if (b[i] === d[i]) cls += ' b-same';
          else { cls += differed ? ' b-diff' : ' b-diff b-first'; differed = true; }
        } else cls += ' b-net';
        box.appendChild(el('span', cls, b[i]));
      }
      // Screen readers hear the bits as one dotted binary number, not 32 separate cells.
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', `binary ${R().toBinary(typeof value === 'number' ? value : R().ipToInt(value))}`);
      return box;
    }

    // Does the route contain the destination, and if not, at which bit do they first differ?
    function compare(r) {
      const d = R().bits(dest);
      const n = R().bits(r.net);
      for (let i = 0; i < r.prefix; i++) if (d[i] !== n[i]) return { match: false, bit: i, d: d[i], n: n[i] };
      return { match: true };
    }

    // escaped: for captions, where * must be written \* (see rich() in app.js).
    function routeName(r, escaped) {
      const code = r.code === 'S' && r.prefix === 0 ? (escaped ? 'S\\*' : 'S*') : r.code;
      return `${code} ${R().cidr(r)}${r.via != null ? ` [${r.ad}/${r.metric}]` : ''}`;
    }

    function draw() {
      const destInt = R().ipToInt(dest);
      const current = step >= 0 && step < routes.length ? routes[step] : null;
      destRow.replaceChildren(el('span', 'lpm-label', `${dest} =`), bitRow(destInt, current ? current.prefix : 32));
      tbody.replaceChildren();
      const done = step >= routes.length;
      const { winner } = R().lookup(dev, dest);
      // lookup() builds new route objects, so compare by network and prefix, not identity.
      const isWinner = (r) => done && winner && winner.net === r.net && winner.prefix === r.prefix;
      routes.forEach((r, j) => {
        const tr = el('tr');
        const evaluated = done || j <= step;
        const c = compare(r);
        if (evaluated) tr.classList.add(c.match ? 'is-match' : 'is-miss');
        if (j === step) tr.classList.add('is-current');
        if (isWinner(r)) tr.classList.add('is-winner');
        const th = el('th', null, routeName(r));
        th.scope = 'row';
        const tdBits = el('td');
        tdBits.appendChild(bitRow(r.net, r.prefix, evaluated ? destInt : null));
        const tdRes = el('td', 'lpm-res', !evaluated ? '' : isWinner(r) ? '✓ Winner' : c.match ? `✓ Match (/${r.prefix})` : '✗ No match');
        tr.append(th, tdBits, tdRes);
        tbody.appendChild(tr);
      });
      result.textContent = done ? R().question(dev, dest).explain.replace(/\*\*/g, '') : '';
    }

    function caption() {
      if (step < 0) {
        return `Look up **${dest}** in ${dev.name}'s table. Press Next or Play to compare it with each route in turn: a route matches when the destination's first bits (as many as the prefix length) are the same as the network's.`;
      }
      if (step >= routes.length) {
        const { winner, matches } = R().lookup(dev, dest);
        if (!winner) return `**No route matches ${dest}**, and there's no default route, so ${dev.name} drops the packet.`;
        return `**${R().cidr(winner)} wins.** ${matches.length > 1 ? `${matches.length} routes match; the longest prefix (/${winner.prefix}) is the most specific, so it's used.` : 'It\'s the only route that matches.'} ${R().describe(winner)}.`;
      }
      const r = routes[step];
      const c = compare(r);
      if (r.prefix === 0) return `**${routeName(r, true)}** is the default route. A /0 compares no bits at all, so it matches every address, but every longer prefix beats it.`;
      if (c.match) return `**${routeName(r, true)} matches.** The first ${r.prefix} bits of ${dest} are the same as the network's.`;
      return `**${routeName(r, true)} doesn't match.** Bit ${c.bit + 1} is different (${c.d} in the address, ${c.n} in the network), so ${dest} isn't inside ${R().cidr(r)}.`;
    }

    return {
      count: routes.length + 1,
      go(i) {
        step = i;
        draw();
        return { caption: caption(), done: Promise.resolve() };
      },
      destroy() { wrap.remove(); },
    };
  }

  Object.assign(window.StudyViews, { output, lpm });
})();
