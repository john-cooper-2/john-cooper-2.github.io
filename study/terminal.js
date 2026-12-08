// study/terminal.js
// A reusable command-line simulator. It only draws the terminal and passes each typed line on:
// what the commands mean is up to whoever creates it, so the same terminal can serve routing now
// and VLANs or ACLs later.
//
//   const term = StudyTerminal.create(container, {
//     label: 'R1 terminal',                  // what screen readers call it
//     prompt: () => 'R1#',                   // called before every line, so it can change with the mode
//     handle: (line) => [{ text, kind }],    // runs a command; kind is 'out', 'err', 'hint' or 'ok'
//     welcome: ['Type ? for help.'],         // optional lines shown at the start
//   });
//   term.print([{ text: 'Network fixed!', kind: 'ok' }]);  term.focus();  term.destroy();
//
// Built in: Up and Down recall earlier commands, "clear" (or "cls") empties the screen, and a Run
// button does the same as Enter for touch screens.
(function () {
  'use strict';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  let count = 0; // keeps ids unique when there's more than one terminal

  function create(container, opts) {
    const id = `term-${++count}`;
    const root = el('div', 'terminal');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', opts.label || 'Terminal');

    // The screen. role="log" makes screen readers announce new output as it's added.
    const log = el('div', 'term-log');
    log.setAttribute('role', 'log');
    log.setAttribute('aria-live', 'polite');
    log.tabIndex = 0; // so keyboard users can scroll back through long output

    // The input line: the prompt, then the text box, then a Run button.
    const form = el('form', 'term-line');
    const promptEl = el('label', 'term-prompt');
    promptEl.htmlFor = id;
    const input = el('input', 'term-input');
    input.id = id;
    input.type = 'text';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('autocorrect', 'off');
    const run = el('button', 'term-run', 'Run');
    run.type = 'submit';
    form.append(promptEl, input, run);
    root.append(log, form);
    container.appendChild(root);

    const history = [];
    let back = 0; // how far back in history Up has gone

    function drawPrompt() {
      promptEl.textContent = opts.prompt();
      input.setAttribute('aria-label', `Command, at prompt ${opts.prompt()}`);
    }

    // Adds lines to the screen and keeps the newest in view.
    function print(lines) {
      for (const l of [].concat(lines || [])) {
        const row = el('div', `term-row term-${l.kind || 'out'}`, l.text);
        log.appendChild(row);
      }
      log.scrollTop = log.scrollHeight;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const line = input.value;
      input.value = '';
      back = 0;
      print({ text: `${opts.prompt()} ${line}`, kind: 'cmd' });
      if (line.trim()) history.push(line);
      if (/^\s*(clear|cls)\s*$/i.test(line)) { log.replaceChildren(); drawPrompt(); return; }
      const result = await opts.handle(line);
      print(result);
      drawPrompt();
      input.focus();
    });

    // Up and Down step through earlier commands, like a real shell.
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      back = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? 1 : -1)));
      input.value = back ? history[history.length - back] : '';
    });

    // Clicking anywhere on the screen puts the cursor in the input, unless text is being selected.
    log.addEventListener('click', () => { if (!String(window.getSelection())) input.focus(); });

    drawPrompt();
    print((opts.welcome || []).map((t) => (typeof t === 'string' ? { text: t, kind: 'out' } : t)));

    return {
      print,
      focus: () => input.focus({ preventScroll: true }),
      refreshPrompt: drawPrompt,
      setDisabled(off) { input.disabled = off; run.disabled = off; },
      destroy: () => root.remove(),
    };
  }

  window.StudyTerminal = { create };
})();
