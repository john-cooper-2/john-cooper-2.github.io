# Study: networking study guide

The Study page (`study.html`) teaches networking topics for CompTIA A+, Network+ and Cisco CCNA. Each topic has a **Learn** mode, which explains it visually, and a **Practice** mode, which tests it. Plain HTML, CSS and JavaScript, with no build step.

## How the files fit together

| File | What it does |
| --- | --- |
| `study.html` | The page: menu bar, topic sidebar, app window (canvas, toolbar, step controls) and lesson notes. Loads the scripts below in order. |
| `study/study.css` | All the styles. Colours match the main site's dark theme. |
| `study/topics.js` | The sidebar's units and topic list, in order, and `StudyData.add`, which data files call to register themselves. |
| `study/scene.js` | The network scene engine. Draws devices, links, zones and labels as SVG from data, and animates packets, glows and status colours. |
| `study/views.js` | The Learn-mode views: `layers` (OSI stack), `compare` (TCP/IP vs. OSI) and `scene` (a network scene with steps). |
| `projects/subnet-visualizer/subnet.js` | IP maths shared with the Subnet Visualizer project (address ↔ number, masks, binary). |
| `study/routing.js` | The routing engine (`StudyRouting`): routing tables, longest prefix match, AD, packet forwarding and pings, real-looking `show ip route` / `route print` / `ip route` output, and command shells for Cisco IOS, Windows and Linux. |
| `study/views-routing.js` | Learn views for routing: `output` (annotated command output beside a scene) and `lpm` (longest prefix match in binary). |
| `study/views-cabling.js` | The `diagram` Learn view for cabling and wireless: fiber, Ethernet name decoder, T568A/B pinout, 802.11 timeline, channel overlap. |
| `study/blocks.js` | Lesson blocks: bigger pieces inside a lesson note: the to-scale range bar, the sortable table, labelled command `syntax`, `code` output and connector `icons`. |
| `study/terminal.js` | The reusable terminal (`StudyTerminal`): an output log and a command line with history. What the commands do is up to whoever creates it. |
| `study/match.js` | The reusable matching game (`StudyMatch`), and `StudyMemory`, which remembers missed items so they come up more often. |
| `study/practice.js` | Practice mode: quiz, drag-to-order, matching, scene challenges, flashcards and the score. Topics can also use tabs instead (see Ports): matching, flashcards, speed sort, quiz, order, firewall rules, terminal challenges and channel planning. |
| `study/app.js` | Runs the page: sidebar, saved progress, modes, toolbar, zoom and pan, focus mode, key terms drawer, step controls and device popups. Focus mode (the Focus button, or F) makes the window fill the screen, with the caption pinned under the canvas; Esc leaves it, and the arrow keys step through Learn. It asks for real fullscreen and falls back to filling the tab. In focus mode the canvas works like a map: it opens fitted to the screen, the wheel zooms towards the pointer (Shift + wheel pans), dragging pans, double-click zooms in (Shift + double-click out), and + − 0 zoom and fit from anywhere. On the page itself only Ctrl + wheel zooms, so scrolling still scrolls. The toolbar shows the zoom level; pressing it returns to 100%. Panning always keeps 60px of the drawing on screen. |
| `study/data/<id>.js` | One file per topic: all of its text, scene, steps, questions and flashcards. |

A topic's data file is only loaded the first time the topic is opened, so `study.html` never needs a new `<script>` tag for a new topic.

Progress is saved in the browser (localStorage, key `study-progress-v1`), and missed practice items under `study-missed-v1`. If storage is blocked, everything still works; progress just isn't remembered. **Reset progress** clears both.

## Adding a topic

1. **Pick the id.** It's the topic's entry in `study/topics.js`, e.g. `arp`. Each entry has a `unit` (a number from `STUDY_UNITS`); its number in the sidebar, like 4.4, comes from its order within that unit. A brand-new topic needs an entry there first. The data file must be named after it (`study/data/arp.js`), and the page link will be `study.html#arp`.
2. **Copy the closest data file.** For a topic with a network diagram, copy `study/data/firewall.js` to `study/data/arp.js`.
3. **Change the id and name** in the `StudyData.add({ id: 'arp', name: 'ARP', ... })` call. The id must match the file name.
4. **Write the content:**
   - `terms`: the key terms drawer.
   - `learn.scene`: devices, links, zones and labels (the comment at the top of `scene.js` lists every option).
   - `learn.steps`: one object per step: `caption`, what to `focus` (ids of devices, links and labels; a link's id is `from-to`), an optional `packet` (`path` of device ids, `label`, `color`, `drop`), `status` colours, hidden `labels` to show, and optional `pdu` headers.
   - `learn.notes` and `learn.caveats`: the cards under the window. Use `caveats` for simplifications and places where sources disagree.
   - `practice`: `quiz`, `order`, `match`, `scene.challenges` and `flashcards` (the comment at the top of `practice.js` shows each format). For practice in tabs (matching game, flashcard deck, TCP/UDP sort, quiz, firewall challenge), copy `study/data/ports.js` instead.
5. **Turn it on:** in `study/topics.js`, add `ready: true` to the topic's entry. Add `deep: true` for an in-depth topic: it and its unit get a **Deep Dive** badge.
6. **Test it:** open `study.html#arp`, step through Learn with Previous/Next, then finish Practice and check the topic shows as completed in the sidebar.

In lesson text, `` `backticks` `` show as code and `**double asterisks**` as bold. Write a literal asterisk inside bold as `\\*` in the JS string (`'**S\\***'` shows **S\***). `[TCP](#tcp)` links to another topic; if that topic isn't ready yet, it shows as "TCP (coming soon)" instead.

A note can also hold a lesson block (`block: { type: 'ranges' | 'table' | 'syntax' | 'code' | 'icons', ... }`, see the top of `blocks.js`), take the full width (`wide: true`), or be styled as memory tips (`kind: 'tips'`).

## The deep-dive topics

Units 3 (cabling and wireless) and 5 (routing) are in more depth than the rest, and are marked **Deep Dive**:

- **Routing** topics describe devices as plain data (interfaces, routes, gateway; see the top of `routing.js`). Everything else is worked out from that: the routing table output in Learn mode, the "Where does this packet go?" answers (`StudyRouting.question(device, ip)`), and whether a terminal challenge is fixed. Change a route in the data and the output, quiz and animation all follow.
- **Cabling and wireless** topics use the `diagram` view: set `learn.diagram` to `'fiber'`, `'decoder'`, `'pinout'`, `'timeline'` or `'channels'`, and give each step a `state` for the drawing plus `title` and `facts` for the card beside it.
- Their practice uses tabs: `complete: { quiz: 80, terminal: true }` means the quiz must reach 80% and every terminal challenge must be fixed.

### Adding a terminal challenge

In a tabbed topic, add a tab `{ id: 'terminal', label: 'Fix the network', type: 'terminal' }` and list challenges under `practice.terminal.challenges`:

```js
{
  id: 'sr-next-hop',                         // stable: saved in progress when fixed
  title: 'Cisco: route with a next hop',
  goal: 'PC1 can\'t reach the server. Add a static route on R1.',
  network: { devices: { pc: {...}, r1: {...}, r2: {...}, srv: {...} } },  // copied fresh each attempt
  device: 'r1', start: 'priv',               // whose terminal; Cisco can start in 'user', 'priv' or 'config'
  scene: { ... },                            // its device ids must match the network's
  tests: [{ from: 'pc', to: '192.168.2.10', label: 'PC1 → Server' }],  // pings that must all succeed
  target: '192.168.2.0/24',                  // optional: smarter hints about a wrong mask or network
  verify: (net, R) => [{ ok: true, text: 'An extra check' }],          // optional: things a ping can't prove
  hints: ['...', '...'], answer: 'ip route 192.168.2.0 255.255.255.0 10.0.12.2',
  explain: 'Shown once it works.',
}
```

The device's `platform` (`'cisco'`, `'windows'` or `'linux'`) picks the shell. Any equivalent command works (abbreviations like `conf t` and `s0/0/0`, `do show` in config mode, `route add -net` on Linux), because success is decided by testing the network, not by matching the typed text. Check a new challenge by trying the expected wrong answers too.

### Reusing the terminal

`StudyTerminal` knows nothing about networks: it shows a log and a prompt, and passes each line to a handler.

```js
const term = StudyTerminal.create(document.getElementById('somewhere'), {
  label: 'Demo terminal',                    // read by screen readers
  prompt: () => 'demo

The matching game in `study/match.js` works with any list of pairs. There are two ways to use it.

**In a tabbed practice topic** (like Ports), give `practice.match` a list of modes. Each mode turns a row of `practice.items` into a term and its answer:

```js
practice: {
  tabs: [{ id: 'match', label: 'Matching', type: 'match' }, { id: 'quiz', label: 'Quiz', type: 'quiz' }],
  items: [
    { id: 'l7', name: 'Application', pdu: 'Data' },
    { id: 'l4', name: 'Transport', pdu: 'Segment' },
    // ...
  ],
  match: {
    roundSize: [6, 8], // optional; a random number of pairs per round between these
    modes: [{
      id: 'layer-pdu',
      label: 'Layer → PDU',
      term: (row) => row.name,
      answer: (row) => row.pdu,
      say: (pair) => `${pair.row.name} uses ${pair.row.pdu}`, // the hint after a wrong pick
    }],
  },
  quiz: [/* ... */],
  // optional: the topic is complete when the quiz reaches 80% and every listed mode has a finished round
  complete: { quiz: 80, matchModes: ['layer-pdu'] },
}
```

**Anywhere else**, call it directly with ready-made pairs:

```js
StudyMatch.create(document.getElementById('somewhere'), {
  topic: 'osi-model', // where missed items are remembered
  modes: [{
    id: 'device-layer',
    label: 'Device → Layer',
    pairs: [
      { id: 'switch', term: 'Switch', answer: 'Layer 2' },
      { id: 'router', term: 'Router', answer: 'Layer 3' },
      { id: 'hub', term: 'Hub', answer: 'Layer 1' },
    ],
  }],
  onRoundComplete: (result) => console.log(result), // { mode, pairs, mistakes, seconds, accuracy }
});
```

Things to know:

- Give each pair a stable `id`. Missed items are remembered by it, and they come up more often (in every mode and the flashcards) until they're matched correctly 3 times in a row.
- Two pairs with the same answer text are never put in the same round, so each term always has exactly one right answer.
- With more than one mode, a dropdown appears to switch between them.
- Everything is a real button, so it's playable by keyboard. On screens narrower than 640px the columns stack, and matched items show "✓ matched" instead of the connecting lines.

### A minimal scene topic

```js
(function () {
  'use strict';
  StudyData.add({
    id: 'arp',
    name: 'ARP',
    terms: [{ term: 'ARP', def: 'Finds the MAC address for an IP address on the local network.' }],
    learn: {
      view: 'scene',
      intro: 'How a PC finds its gateway\'s MAC address.',
      scene: {
        title: 'A PC and a router on one network',
        size: [700, 300],
        devices: [
          { id: 'pc', type: 'pc', x: 150, y: 150, name: 'PC', ip: '192.168.1.10' },
          { id: 'r1', type: 'router', x: 550, y: 150, name: 'Router', ip: '192.168.1.1' },
        ],
        links: [{ from: 'pc', to: 'r1', active: true }],
      },
      steps: [
        { caption: 'ARP request: who has 192.168.1.1?', focus: ['pc', 'pc-r1'], packet: { path: ['pc', 'r1'], label: 'ARP' } },
      ],
    },
    practice: {
      quiz: [{ q: 'What does ARP find?', choices: ['A MAC address', 'An IP address'], answer: 0, explain: 'ARP maps an IP address to a MAC address.' }],
    },
  });
})();
```
,                     // called after every command, so it can change
  handle: (line) => [{ text: 'You typed ' + line, kind: 'out' }],  // kinds: out, err, hint, ok
  welcome: ['Type anything.'],
});
term.print({ text: 'Printed from outside', kind: 'hint' });
// also: term.focus(), term.setDisabled(true), term.destroy()
```

Up and Down recall earlier commands; `clear` (or `cls`) empties the log. For a router, PC or Linux shell, pass `StudyRouting.shell(device, network, { onChange })`'s `prompt` and `handle`.

## Reusing the matching game

The matching game in `study/match.js` works with any list of pairs. There are two ways to use it.

**In a tabbed practice topic** (like Ports), give `practice.match` a list of modes. Each mode turns a row of `practice.items` into a term and its answer:

```js
practice: {
  tabs: [{ id: 'match', label: 'Matching', type: 'match' }, { id: 'quiz', label: 'Quiz', type: 'quiz' }],
  items: [
    { id: 'l7', name: 'Application', pdu: 'Data' },
    { id: 'l4', name: 'Transport', pdu: 'Segment' },
    // ...
  ],
  match: {
    roundSize: [6, 8], // optional; a random number of pairs per round between these
    modes: [{
      id: 'layer-pdu',
      label: 'Layer → PDU',
      term: (row) => row.name,
      answer: (row) => row.pdu,
      say: (pair) => `${pair.row.name} uses ${pair.row.pdu}`, // the hint after a wrong pick
    }],
  },
  quiz: [/* ... */],
  // optional: the topic is complete when the quiz reaches 80% and every listed mode has a finished round
  complete: { quiz: 80, matchModes: ['layer-pdu'] },
}
```

**Anywhere else**, call it directly with ready-made pairs:

```js
StudyMatch.create(document.getElementById('somewhere'), {
  topic: 'osi-model', // where missed items are remembered
  modes: [{
    id: 'device-layer',
    label: 'Device → Layer',
    pairs: [
      { id: 'switch', term: 'Switch', answer: 'Layer 2' },
      { id: 'router', term: 'Router', answer: 'Layer 3' },
      { id: 'hub', term: 'Hub', answer: 'Layer 1' },
    ],
  }],
  onRoundComplete: (result) => console.log(result), // { mode, pairs, mistakes, seconds, accuracy }
});
```

Things to know:

- Give each pair a stable `id`. Missed items are remembered by it, and they come up more often (in every mode and the flashcards) until they're matched correctly 3 times in a row.
- Two pairs with the same answer text are never put in the same round, so each term always has exactly one right answer.
- With more than one mode, a dropdown appears to switch between them.
- Everything is a real button, so it's playable by keyboard. On screens narrower than 640px the columns stack, and matched items show "✓ matched" instead of the connecting lines.

### A minimal scene topic

```js
(function () {
  'use strict';
  StudyData.add({
    id: 'arp',
    name: 'ARP',
    terms: [{ term: 'ARP', def: 'Finds the MAC address for an IP address on the local network.' }],
    learn: {
      view: 'scene',
      intro: 'How a PC finds its gateway\'s MAC address.',
      scene: {
        title: 'A PC and a router on one network',
        size: [700, 300],
        devices: [
          { id: 'pc', type: 'pc', x: 150, y: 150, name: 'PC', ip: '192.168.1.10' },
          { id: 'r1', type: 'router', x: 550, y: 150, name: 'Router', ip: '192.168.1.1' },
        ],
        links: [{ from: 'pc', to: 'r1', active: true }],
      },
      steps: [
        { caption: 'ARP request: who has 192.168.1.1?', focus: ['pc', 'pc-r1'], packet: { path: ['pc', 'r1'], label: 'ARP' } },
      ],
    },
    practice: {
      quiz: [{ q: 'What does ARP find?', choices: ['A MAC address', 'An IP address'], answer: 0, explain: 'ARP maps an IP address to a MAC address.' }],
    },
  });
})();
```
