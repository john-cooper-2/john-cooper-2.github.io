// study/views.js
// Learn-mode views. A topic's data names one in learn.view:
//   'layers'   an interactive stack of layers (OSI Model)
//   'compare'  two models side by side (TCP/IP Model vs. OSI)
//   'scene'    a network scene with animated steps (Encapsulation, Firewall, and most future topics)
// More views are added by views-routing.js (output, lpm) and views-cabling.js (diagram).
//
// Every view is a function (stage, learn, ctx) that draws into stage and returns:
//   count     how many steps it has
//   go(i)     show step i (-1 is the overview); returns { caption, done } where done is a Promise
//             that resolves when the step's animation has finished
//   destroy() clean up
// ctx comes from app.js:
//   ctx.setStep(i)         ask the app to go to step i (keeps the Previous/Next bar in sync)
//   ctx.showDevice(d, el)  show the popup for a clicked device
//   ctx.setExtra(node)     put something under the step caption, such as the packet's headers
(function () {
  'use strict';

  // Small helper for making HTML elements. Text is set with textContent, so it is never run as code.
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // A labelled row in a detail card, e.g. "PDU: Packet". Lists become comma-separated text.
  function fact(dl, term, value) {
    if (value == null || (Array.isArray(value) && !value.length)) return;
    dl.append(el('dt', null, term), el('dd', null, Array.isArray(value) ? value.join(', ') : value));
  }

  // Keeps a detail card as tall as its tallest content, so stepping through doesn't make the
  // canvas grow and shrink and move the Previous/Next buttons under the visitor's pointer.
  // draw(i) fills the card for step i (-1 is the overview); current() says which step is showing.
  // It measures every step once, then again whenever the window is resized or the font loads,
  // since both change how much the text wraps. Returns a function that stops listening.
  function keepTallest(card, draw, count, current) {
    let frame = 0;
    function measure() {
      card.style.minHeight = '';
      let tallest = 0;
      for (let i = -1; i < count; i++) {
        draw(i);
        tallest = Math.max(tallest, card.getBoundingClientRect().height); // exact, including fractions of a pixel
      }
      draw(current());
      // Rounded up, so a fraction of a pixel can't nudge the buttons either. 0 means hidden: try again later.
      if (tallest) card.style.minHeight = `${Math.ceil(tallest)}px`;
    }
    const onResize = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    window.addEventListener('resize', onResize);
    if (document.fonts) document.fonts.ready.then(onResize);
    measure();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', onResize); };
  }

  // ---------- OSI-style layer stack ----------
  // learn.layers: [{ n, name, job, pdu, addressing, protocols: [], devices: [], breaks }], top layer first.
  // learn.mnemonics: [{ id, label, phrase, words: { 1: 'Please', ... } }]
  function layers(stage, learn, ctx) {
    const wrap = el('div', 'osi');
    const left = el('div', 'osi-left');
    const list = el('ol', 'osi-stack');
    list.setAttribute('aria-label', 'Layers, top to bottom');
    const detail = el('div', 'osi-detail');
    detail.setAttribute('aria-live', 'polite');

    let mnemonic = null; // which mnemonic is showing, or null for none
    let selected = -1;

    const buttons = learn.layers.map((layer, i) => {
      const li = el('li');
      const button = el('button', 'osi-layer');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      button.style.setProperty('--hue', String(200 + i * 22)); // each layer a slightly different colour
      button.append(
        el('span', 'osi-num', 'L' + layer.n),
        el('span', 'osi-name', layer.name),
        el('span', 'osi-pdu', layer.pdu.split(' ')[0]),
        el('span', 'osi-word'),
      );
      button.addEventListener('click', () => ctx.setStep(selected === i ? -1 : i));
      li.appendChild(button);
      list.appendChild(li);
      return button;
    });

    // Mnemonic toggle: Off, or one of the phrases.
    const mn = el('div', 'osi-mnemonic');
    mn.setAttribute('role', 'group');
    mn.setAttribute('aria-label', 'Mnemonic');
    mn.appendChild(el('span', 'osi-mnemonic-label', 'Mnemonic'));
    const mnButtons = [{ id: null, label: 'Off' }].concat(learn.mnemonics || []).map((m) => {
      const b = el('button', 'chip', m.label);
      b.type = 'button';
      b.addEventListener('click', () => { mnemonic = m.id ? m : null; drawMnemonic(); });
      mn.appendChild(b);
      return { b, m };
    });
    const phrase = el('p', 'osi-phrase');

    function drawMnemonic() {
      mnButtons.forEach(({ b, m }) => b.setAttribute('aria-pressed', String((mnemonic ? mnemonic.id : null) === m.id)));
      learn.layers.forEach((layer, i) => {
        buttons[i].querySelector('.osi-word').textContent = mnemonic ? mnemonic.words[layer.n] : '';
      });
      phrase.textContent = mnemonic ? '“' + mnemonic.phrase + '”' : '';
      phrase.hidden = !mnemonic;
    }

    function drawDetail(i) {
      detail.replaceChildren();
      if (i < 0) {
        detail.append(
          el('h3', null, 'Pick a layer'),
          el('p', 'muted', 'Each layer has one job. Choose a layer on the left, or press Play below to go through them from Layer 7 down to Layer 1.'),
        );
        return;
      }
      const layer = learn.layers[i];
      const dl = el('dl', 'facts');
      fact(dl, 'Job', layer.job);
      fact(dl, 'PDU', layer.pdu);
      fact(dl, 'Addressing', layer.addressing);
      fact(dl, 'Protocols', layer.protocols);
      fact(dl, 'Devices', layer.devices);
      const breaks = el('div', 'breaks');
      breaks.append(el('strong', null, 'What breaks here'), el('p', null, layer.breaks));
      detail.append(el('h3', null, `Layer ${layer.n}: ${layer.name}`), dl, breaks);
    }

    left.append(list, mn, phrase);
    wrap.append(left, detail);
    stage.appendChild(wrap);
    drawMnemonic();
    drawDetail(-1);
    const stopKeeping = keepTallest(detail, drawDetail, learn.layers.length, () => selected);

    return {
      count: learn.layers.length,
      go(i) {
        selected = i;
        buttons.forEach((b, j) => {
          b.setAttribute('aria-pressed', String(i === j));
          b.classList.toggle('is-dim', i >= 0 && i !== j);
        });
        drawDetail(i);
        const layer = learn.layers[i];
        return { caption: i < 0 ? learn.intro : `Layer ${layer.n}, ${layer.name}: ${layer.job}`, done: Promise.resolve() };
      },
      destroy() { stopKeeping(); wrap.remove(); },
    };
  }

  // ---------- Two models side by side ----------
  // learn.osi: [{ n, name }] top first. learn.layers: [{ name, aka, covers: [7, 6, 5], job, pdu, protocols }].
  function compare(stage, learn, ctx) {
    const wrap = el('div', 'compare');
    const grid = el('div', 'compare-grid');
    grid.append(el('p', 'compare-head', 'TCP/IP model'), el('p', 'compare-head', 'OSI model'));

    // OSI cells, one per row.
    const osiCells = new Map();
    learn.osi.forEach((layer, row) => {
      const cell = el('div', 'compare-osi');
      cell.style.gridRow = String(row + 2);
      cell.append(el('span', 'osi-num', 'L' + layer.n), el('span', null, layer.name));
      grid.appendChild(cell);
      osiCells.set(layer.n, cell);
    });

    // TCP/IP layers, each spanning the OSI rows it covers.
    const detail = el('div', 'compare-detail');
    detail.setAttribute('aria-live', 'polite');
    let selected = -1;

    const light = (i) => {
      const covers = i >= 0 ? learn.layers[i].covers : [];
      for (const [n, cell] of osiCells) cell.classList.toggle('is-lit', covers.includes(n));
    };

    const buttons = learn.layers.map((layer, i) => {
      const rows = layer.covers.map((n) => learn.osi.findIndex((o) => o.n === n));
      const b = el('button', 'compare-tcp');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', `${layer.name}: covers OSI layers ${layer.covers.join(', ')}`);
      b.style.gridRow = `${Math.min(...rows) + 2} / ${Math.max(...rows) + 3}`;
      b.style.setProperty('--hue', String(200 + i * 40));
      b.append(el('span', 'compare-name', layer.name));
      if (layer.aka) b.append(el('span', 'compare-aka', 'also: ' + layer.aka));
      // Hovering or focusing lights up the OSI layers it covers; leaving returns to the selected one.
      b.addEventListener('mouseenter', () => light(i));
      b.addEventListener('focus', () => light(i));
      b.addEventListener('mouseleave', () => light(selected));
      b.addEventListener('blur', () => light(selected));
      b.addEventListener('click', () => ctx.setStep(selected === i ? -1 : i));
      grid.appendChild(b);
      return b;
    });

    function drawDetail(i) {
      detail.replaceChildren();
      if (i < 0) {
        detail.append(el('p', 'muted', 'Point at or choose a TCP/IP layer to see which OSI layers it covers.'));
        return;
      }
      const layer = learn.layers[i];
      const dl = el('dl', 'facts');
      fact(dl, 'Job', layer.job);
      fact(dl, 'OSI layers', layer.covers.map((n) => `L${n} ${learn.osi.find((o) => o.n === n).name}`));
      fact(dl, 'PDU', layer.pdu);
      fact(dl, 'Protocols', layer.protocols);
      detail.append(el('h3', null, layer.name), dl);
    }

    wrap.append(grid, detail);
    stage.appendChild(wrap);
    drawDetail(-1);
    const stopKeeping = keepTallest(detail, drawDetail, learn.layers.length, () => selected);

    return {
      count: learn.layers.length,
      go(i) {
        selected = i;
        buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
        light(i);
        drawDetail(i);
        const layer = learn.layers[i];
        return {
          caption: i < 0 ? learn.intro : `${layer.name} (OSI ${layer.covers.join(', ')}): ${layer.job}`,
          done: Promise.resolve(),
        };
      },
      destroy() { stopKeeping(); wrap.remove(); },
    };
  }

  // ---------- Network scene with steps ----------
  // learn.scene: a scene definition (see scene.js).
  // learn.steps: [{ caption, focus: [ids], labels: [ids], packet: {...}, status: { id: 'ok' }, pdu: {...} }]
  // Each step describes the whole picture, so Previous can jump back to it.
  function scene(stage, learn, ctx) {
    const holder = el('div', 'scene-holder');
    stage.appendChild(holder);
    const s = StudyScene.create(holder, learn.scene, { onDeviceClick: ctx.showDevice });
    const overview = learn.scene.focus || [];

    return {
      count: learn.steps.length,
      go(i) {
        s.stop();
        s.clearStatus();
        if (i < 0) {
          s.setFocus(overview);
          s.showLabels([]);
          ctx.setExtra(null);
          return { caption: learn.intro, done: Promise.resolve() };
        }
        const step = learn.steps[i];
        s.setFocus(step.focus || overview);
        s.showLabels(step.labels || []);
        ctx.setExtra(step.pdu ? drawPdu(step.pdu) : null);
        const applyStatus = () => {
          for (const [id, kind] of Object.entries(step.status || {})) s.setStatus(id, kind);
        };
        const done = step.packet ? s.packet(step.packet).then(applyStatus) : Promise.resolve(applyStatus());
        return { caption: step.caption, done };
      },
      destroy() { s.destroy(); holder.remove(); },
    };
  }

  // Draws a packet's headers as a row of boxes, in the order they sit on the wire.
  // pdu: { title, parts: [{ kind: 'eth' | 'ip' | 'tcp' | 'udp' | 'data' | 'fcs', name, lines, changed }] }
  // A line can be a string or { text, changed: true } to highlight a value that just changed.
  function drawPdu(pdu) {
    const box = el('figure', 'pdu');
    const row = el('div', 'pdu-row');
    for (const part of pdu.parts) {
      const cell = el('div', `pdu-part pdu-${part.kind}` + (part.changed ? ' is-changed' : ''));
      cell.appendChild(el('strong', null, part.name));
      for (const line of part.lines || []) {
        const text = typeof line === 'string' ? line : line.text;
        const span = el('span', line.changed ? 'is-changed' : null, text);
        cell.appendChild(span);
      }
      if (part.changed) cell.appendChild(el('span', 'sr-only', '(changed)'));
      row.appendChild(cell);
    }
    box.append(el('figcaption', null, pdu.title), row);
    return box;
  }

  // keepTallest and drawPdu are shared so views in other files (views-routing.js, views-cabling.js) can use them.
  window.StudyViews = { layers, compare, scene, keepTallest, drawPdu };
})();
