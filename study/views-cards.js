// study/views-cards.js
// The 'cards' Learn view, for topics that are a set of related ideas rather than traffic on a
// network: security concepts, attacks, Linux commands. Each idea is a card in a grid, grouped under
// headings; choosing one (or stepping with Play) opens its detail beside the grid.
//
// learn.groups: [{ id, label }]                      optional headings, in order
// learn.cards:  [{ id, title, group, summary, facts: { Label: 'value' }, text: '...' or ['...'],
//                  code: { cmd: 'ls -l', out: '...' }, warn: '...' }]
//   summary  one line: shown on the card and as the step caption
//   facts    short labelled values (Port, Layer, Example…)
//   text     paragraphs, with the same `code`, **bold** and [links](#topic) as captions
//   code     a command and its output, shown terminal-style
//   warn     a pitfall, shown in a red box like the OSI view's "What breaks here"
// Each card is one step, in the order listed.
//
// The 'glossary' view is the same idea as plain reading: every definition as text, under its group's
// heading, with nothing to click. Each group is one step; stepping highlights it.
// learn.groups:  [{ id, label }]
// learn.entries: [{ id, group, name, full, tag, def }]
//   full  what the name stands for (left out when it's the same as the name)
//   tag   a short note beside the name, such as its port
//   def   the definition, with the same `code`, **bold** and [links](#topic) as captions
// learn.noun: what an entry is, for the step caption ("5 protocols"); default 'term'.
(function () {
  'use strict';

  const { keepTallest } = window.StudyViews;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function cards(stage, learn, ctx) {
    const rich = ctx.rich || ((t) => document.createTextNode(t));
    const list = learn.cards;
    const wrap = el('div', 'cards');
    const grid = el('div', 'cards-grid');
    const detail = el('div', 'cards-detail');
    detail.setAttribute('aria-live', 'polite');
    let selected = -1;

    // Cards under their group headings; cards with no group come first.
    const groups = [{ id: null, label: null }].concat(learn.groups || []);
    const buttons = new Array(list.length);
    groups.forEach((group, gi) => {
      const members = list.map((c, i) => [c, i]).filter(([c]) => (c.group || null) === group.id);
      if (!members.length) return;
      const section = el('section', 'cards-group');
      section.style.setProperty('--hue', String((gi * 47 + 190) % 360));
      if (group.label) section.appendChild(el('h3', 'cards-group-name', group.label));
      const row = el('div', 'cards-row');
      for (const [c, i] of members) {
        const b = el('button', 'card-btn');
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.append(el('span', 'card-title', c.title), el('span', 'card-summary', c.summary || ''));
        b.addEventListener('click', () => ctx.setStep(selected === i ? -1 : i));
        row.appendChild(b);
        buttons[i] = b;
      }
      section.appendChild(row);
      grid.appendChild(section);
    });

    function drawDetail(i) {
      detail.replaceChildren();
      if (i < 0) {
        detail.append(
          el('h3', null, learn.pick || 'Pick a card'),
          el('p', 'muted', `${list.length} ideas. Choose one, or press Play to go through them in order.`),
        );
        return;
      }
      const c = list[i];
      detail.appendChild(el('h3', null, c.title));
      if (c.summary) detail.appendChild(el('p', 'cards-lead')).appendChild(rich(c.summary));
      if (c.facts) {
        const dl = el('dl', 'facts');
        for (const [k, v] of Object.entries(c.facts)) {
          const dd = el('dd');
          dd.appendChild(rich(String(v)));
          dl.append(el('dt', null, k), dd);
        }
        detail.appendChild(dl);
      }
      for (const p of [].concat(c.text || [])) detail.appendChild(el('p', 'cards-text')).appendChild(rich(p));
      if (c.code) {
        const pre = el('pre', 'term-out cards-code');
        pre.textContent = (c.code.cmd ? `$ ${c.code.cmd}\n` : '') + (c.code.out || '');
        detail.appendChild(pre);
      }
      if (c.warn) {
        const w = el('div', 'breaks');
        w.append(el('strong', null, 'Watch out'), el('p'));
        w.lastChild.appendChild(rich(c.warn));
        detail.appendChild(w);
      }
    }

    wrap.append(grid, detail);
    stage.appendChild(wrap);
    drawDetail(-1);
    const stopKeeping = keepTallest(detail, drawDetail, list.length, () => selected);

    return {
      count: list.length,
      go(i) {
        selected = i;
        buttons.forEach((b, j) => {
          b.setAttribute('aria-pressed', String(i === j));
          b.classList.toggle('is-dim', i >= 0 && i !== j);
        });
        drawDetail(i);
        const c = list[i];
        return { caption: i < 0 ? learn.intro : `**${c.title}**: ${c.summary || ''}`, done: Promise.resolve() };
      },
      destroy() { stopKeeping(); wrap.remove(); },
    };
  }

  function glossary(stage, learn, ctx) {
    const rich = ctx.rich || ((t) => document.createTextNode(t));
    const wrap = el('div', 'glossary');
    const sections = [];
    (learn.groups || []).forEach((group, gi) => {
      const members = learn.entries.filter((e) => e.group === group.id);
      if (!members.length) return;
      const section = el('section', 'glossary-group');
      // The same colour each group has in the cards view (which counts an unnamed group first).
      section.style.setProperty('--hue', String(((gi + 1) * 47 + 190) % 360));
      section.appendChild(el('h3', 'glossary-name', group.label));
      const dl = el('dl', 'glossary-list');
      for (const e of members) {
        const dt = el('dt');
        dt.appendChild(el('strong', null, e.name));
        if (e.full && e.full !== e.name) dt.append(' ', el('span', 'glossary-full', e.full));
        if (e.tag) dt.append(' ', el('span', 'glossary-tag', e.tag));
        const dd = el('dd');
        dd.appendChild(rich(e.def));
        dl.append(dt, dd);
      }
      section.appendChild(dl);
      wrap.appendChild(section);
      sections.push({ section, label: group.label, size: members.length });
    });
    stage.appendChild(wrap);

    return {
      count: sections.length,
      go(i) {
        sections.forEach((s, j) => {
          s.section.classList.toggle('is-on', i === j);
          s.section.classList.toggle('is-dim', i >= 0 && i !== j);
        });
        const s = sections[i];
        return { caption: i < 0 ? learn.intro : `**${s.label}**: ${s.size} ${learn.noun || 'term'}${s.size === 1 ? '' : 's'}.`, done: Promise.resolve() };
      },
      destroy() { wrap.remove(); },
    };
  }

  window.StudyViews.cards = cards;
  window.StudyViews.glossary = glossary;
})();
