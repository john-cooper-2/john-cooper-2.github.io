# Study: IT and networking reference

The Study page (`study.html`) is a reference for CompTIA A+, Network+ and Security+ (V8, SY0-801), Cisco CCNA and Linux. Each topic has a **Learn** mode, which explains it visually, and a **Practice** mode, which tests it. There's also a 90-question **practice exam**. It's a hub to look things up and practise, not a course: it saves no scores or completion. The only marks are the visitor's own **Got it** ticks. Plain HTML, CSS and JavaScript, with no build step.

## How the files fit together

| File | What it does |
| --- | --- |
| `study.html` | The page: menu bar, sidebar (practice exam link, filters, topic list), app window (canvas, toolbar, step controls), lesson notes and the exam panel. Loads the scripts below in order. |
| `study/study.css` | All the styles. Colours match the main site's dark theme. |
| `study/topics.js` | `STUDY_SECTIONS`, `STUDY_EXAMS`, `STUDY_FORMATS` and `STUDY_TOPICS` (what the sidebar and filters list), and `StudyData.add`, which data files call to register themselves. |
| `study/scene.js` | The network scene engine. Draws devices, links, zones and labels as SVG from data, and animates packets, glows and status colours. |
| `study/views.js` | The Learn-mode views: `layers` (OSI stack), `compare` (TCP/IP vs. OSI) and `scene` (a network scene with steps). |
| `study/views-routing.js` | Learn views for routing: `output` (annotated command output beside a scene) and `lpm` (longest prefix match in binary). |
| `study/views-cabling.js` | The `diagram` Learn view for cabling and wireless: fiber, Ethernet name decoder, T568A/B pinout, 802.11 timeline, channel overlap. |
| `study/views-numbers.js` | More `diagram` drawings for the number topics: `bits`, `units` and `transfer` (bits and bytes, data units, bandwidth and latency). |
| `study/special-ip.js` | The special IP ranges (loopback, private, CGNAT, link-local, 0.0.0.0 and the rest) and the CIDR maths that classifies an IPv4 or IPv6 address against them. Runs in the browser and in Node. |
| `study/special-ip.test.js` | Tests for `special-ip.js`. Run with `node study/special-ip.test.js`. |
| `study/views-special-ip.js` | The `special-ip` drawing for the `diagram` view: an address classifier, two packets on different paths (loopback vs. the LAN), and a service's bind address. |
| `study/views-cards.js` | The `cards` Learn view: concept cards in coloured groups, with a detail panel. Used by the Security+, Linux and Protocols topics. Also the `glossary` view: definitions as plain text under group headings. |
| `projects/subnet-visualizer/subnet.js` | IP maths shared with the Subnet Visualizer project (address ↔ number, masks, binary). |
| `study/routing.js` | The routing engine (`StudyRouting`): routing tables, longest prefix match, AD, packet forwarding and pings, real-looking `show ip route` / `route print` / `ip route` output, and command shells for Cisco IOS, Windows and Linux. |
| `study/blocks.js` | Lesson blocks, bigger pieces inside a lesson note: the to-scale range bar, the sortable table, labelled command `syntax`, `code` output and connector `icons`. |
| `study/terminal.js` | The reusable terminal (`StudyTerminal`): an output log and a command line with history. What the commands do is up to whoever creates it. |
| `study/match.js` | The reusable matching game (`StudyMatch`), and `StudyMemory`, which remembers missed items so they come up more often. |
| `study/practice.js` | Practice mode. Most topics use tabs: matching, flashcards, speed sort, quiz, order, firewall rules, terminal challenges, channel planning and generated number drills. |
| `study/exam.js` | The practice exam (`StudyExam`), at `study.html#exam`. |
| `study/app.js` | Runs the page: sidebar and filters, Got it ticks, modes, toolbar, zoom and pan, the lock, focus mode, key terms drawer, step controls, device popups and switching to the exam. |
| `study/data/<id>.js` | One file per topic: all of its text, scene, steps, questions and flashcards. A file can hold more than one topic: `protocols.js` registers both Protocols topics, and `protocol-definitions` points at it with `file: 'protocols'` in `topics.js`. |

A topic's data file is only loaded the first time the topic is opened, so `study.html` never needs a new `<script>` tag for a new topic.

## Sections, exams and filters

Topics are grouped into sections (`STUDY_SECTIONS`): networking first, then Protocols, then Security+, then Linux. The Protocols section has **Protocol Definitions** (every definition as plain text, plus flashcards) and **Common Protocols & Ports** (a card per protocol, with matching, a TCP or UDP? sort, a quiz and flashcards), both built from the one list in `protocols.js`. Each topic lists the exams it's on, as ids from `STUDY_EXAMS` (`aplus`, `netplus`, `secplus`, `ccna`, `linux`). **A concept is written once**, in one topic, and tagged with every exam it applies to. For example, `firewall` is on A+, Network+, CCNA and Security+. That's how the filters and the exam avoid repeating it.

The sidebar filters by search text, exam, section and format (animated walkthrough, interactive drawing, concept cards, has a terminal lab, has number drills). It can also hide topics marked Got it. The window title shows the open topic's exams as chips.

## What's saved in the browser

| Key | What it holds |
| --- | --- |
| `study-filters-v1` | The sidebar filters. |
| `study-known-v1` | Topics the visitor ticked **Got it** (in the sidebar or the window bar). Unticking clears it. |
| `study-improve-v1` | Topics the visitor flagged **Improve** (window bar), because the material or the way it's shown needs work. They get a ⚑ in the sidebar and can be filtered to on their own. |
| `study-lock` | `"all"` while the canvas is locked for every topic. |
| `study-exam-v1` | The exam in progress, which questions have been seen, and the last 10 results. |
| `study-missed-v1` | Practice items answered wrongly, so they come up more often. |

If storage is blocked, everything still works; it just isn't remembered. Older versions saved per-topic progress under `study-progress-v1`; app.js now deletes that key.

## Focus mode, zoom and the lock

Focus mode (the Focus button, or F) makes the window fill the screen, with the caption pinned under the canvas. Esc leaves it, and the arrow keys step through Learn. It asks for real fullscreen and falls back to filling the tab. In focus mode the canvas works like a map:

- It opens fitted to the screen.
- The wheel zooms towards the pointer; Shift + wheel pans.
- Dragging pans.
- Double-click zooms in; Shift + double-click zooms out.
- + − 0 zoom and fit from anywhere.

On the page itself only Ctrl + wheel zooms, so scrolling still scrolls. The toolbar shows the zoom level; pressing it returns to 100%. Panning always keeps 60px of the drawing on screen.

The **lock** button in the toolbar stops the drawing moving while the visitor clicks around it. It has three settings: **Unlocked**, **Lock this topic** (ends when another topic opens) and **Lock every topic** (saved, so it's still on after a reload). While locked:

- Drag, pinch, wheel, double-click, keyboard zoom and the zoom buttons do nothing.
- On touch screens the page scrolls instead.
- Clicks on devices still work, and Reset view still works.

## The practice exam

`study.html#exam` replaces the window with the exam. The visitor picks:

- **A subject:** all topics, or one exam.
- **A mode:**
  - **Study mode** shows right or wrong, the explanation and a link to the topic after each answer.
  - **Test mode** shows nothing until the end. Answers can be changed, and questions can be flagged.

How it works:

- **The bank.** Every static quiz list in every data file: any array in `practice` whose items have `q`, `choices` and `answer`. Generated drills aren't included.
- **Question ids.** Each question's id is `topic/list/index`. Questions answered as part of an exam are remembered as seen, so unseen ones come first and each attempt differs. Answer order is shuffled per question.
- **During the exam:**
  - **Swap** replaces one unanswered question; **Reroll** replaces all of them.
  - **End exam** finishes early.
  - The question map jumps to any question.
  - Keys: 1–9 or A–I answer, ← → move, F flags.
- **Saving.** Everything is saved as the visitor goes. Opening a topic, reloading or closing the tab keeps the exam, and the window bar shows **Back to exam**.
- **Results** break the score down by topic, weakest first, with a review filtered by wrong, unanswered, flagged or right.

Every exam needs at least 270 questions in its bank, so 90 at a time gives variety. Adding a quiz question to any topic tagged for an exam adds it to that exam's bank. Reordering or deleting quiz questions changes their ids, so seen questions may come up again; that's harmless.

## Adding a topic

1. **Add its entry** in `study/topics.js`: `{ id: 'arp', name: 'ARP', section: 'addressing', exams: [N, C], format: 'walk' }`. Add `lab: true` if Practice has terminal challenges and `drill: true` if it has generated number drills. Add `soon: true` until the data file exists; the sidebar shows it as "Coming soon".
2. **Copy the closest data file** to `study/data/<id>.js`:
   - a network diagram: `firewall.js`
   - concept cards: `malware.js`
   - tabbed practice: `ports.js`
3. **Change the id and name** in the `StudyData.add({ id: 'arp', name: 'ARP', ... })` call. The id must match the file name.
4. **Write the content:**
   - `terms`: the key terms drawer.
   - `learn.view`: which view draws it. For `'scene'`:
     - `learn.scene`: devices, links, zones and labels (the comment at the top of `scene.js` lists every option). Link styles are `'solid'` and `'flow'`.
     - `learn.steps`: one object per step. Each has a `caption` and what to `focus` (ids of devices, links and labels; a link's id is `from-to`). Optional: a `packet` (`path` of device ids, `label`, `color`, `drop`), `status` colours, hidden `labels` to show, and `pdu` headers.
   - `learn.notes` and `learn.caveats`: the cards under the window. Use `caveats` for simplifications and places where sources disagree.
   - `practice`: see the comment at the top of `practice.js`. Quiz lists feed the practice exam too.
5. **Remove `soon`** from its entry in `topics.js`.
6. **Test it:** open `study.html#arp`, step through Learn with Previous/Next, and try every Practice tab.

In lesson text:

- `` `backticks` `` show as code, and `**double asterisks**` as bold.
- To put a literal asterisk inside bold, write `\\*` in the JS string: `'**S\\***'` shows **S\***.
- `[TCP](#tcp)` links to another topic. If that topic isn't ready yet, it shows as "TCP (coming soon)" instead.
- `[Pi-hole + Unbound](projects/home-lab-pihole-unbound/)` links to one of the site's own project pages. Only paths of the form `projects/<folder>/` are turned into links.

A note can also hold a lesson block (`block: { type: 'ranges' | 'table' | 'syntax' | 'code' | 'icons', ... }`, see the top of `blocks.js`), take the full width (`wide: true`), or be styled as memory tips (`kind: 'tips'`).

### Concept cards

The `cards` view suits topics that are a set of related ideas rather than a process:

```js
learn: {
  view: 'cards',
  intro: 'Shown before a card is picked.',
  pick: 'Pick a card',
  groups: [{ id: 'spread', label: 'How it spreads' }],
  cards: [{
    id: 'worm', group: 'spread', title: 'Worm', summary: 'Spreads itself across the network.',
    facts: { Needs: 'No user action' },     // optional: a small table
    text: ['More detail.'],                  // optional paragraphs
    code: { cmd: 'ps aux', out: '...' },     // optional terminal sample
    warn: 'A common exam trap.',             // optional
  }],
},
```

Previous/Next and Play walk through the cards in order, and each card's summary becomes the caption.

### Plain-text definitions

The `glossary` view shows a list of definitions as plain text, grouped, with nothing to click. Each group is one step:

```js
learn: {
  view: 'glossary',
  noun: 'protocol',                          // for the caption: "5 protocols"
  groups: [{ id: 'core', label: 'Core network plumbing' }],
  entries: [{ id: 'ip', group: 'core', name: 'IP', full: 'Internet Protocol', tag: 'Layer 3', def: 'Addresses every packet...' }],
},
```

### Practice tabs

`practice.tabs` lists the tabs: `{ id, label, type }`, where `type` is `match`, `deck`, `sort`, `quiz`, `order`, `rules`, `terminal` or `channels`.

- **Data.** A tab reads `practice[type]` by default. Give it `source: 'name'` to read another list, so a topic can have two quizzes, sorts or matches. A quiz's source can be a function that returns a fresh question (a drill).
- **sort.** `practice.sort = { options: [...], items: [{ text, answer, why }], hint }`. Use at most 9 options. The shortcut keys are the options' first letters, or 1–9 if two first letters clash.
- **deck.** `practice.deck: 'terms'` builds the flashcards from `terms`. Or give `{ rows, faces: [{ id, label, front(row) }], back(row) }`. The visitor moves with Previous/Next, the arrow keys or a swipe, and flips with a click or Space. **Got it** (G) and **Review again** (R) mark the card and move on; going back shows the mark and lets it be changed. A row of dots shows where they are and how each card is marked. At the end they can go through just the cards marked Review again.

### The routing topics

Routing topics describe devices as plain data: interfaces, routes and a gateway (see the top of `routing.js`). Everything else is worked out from that:

- the routing table output in Learn mode
- the answers to "Where does this packet go?" (`StudyRouting.question(device, ip)`)
- whether a terminal challenge is fixed

Change a route in the data, and the output, quiz and animation all follow.

Cabling and wireless topics use the `diagram` view. Set `learn.diagram` to `'fiber'`, `'decoder'`, `'pinout'`, `'timeline'` or `'channels'`. The number topics add `'bits'`, `'units'` and `'transfer'`, and Special IP Addresses adds `'special-ip'`. Give each step a `state` for the drawing, plus `title` and `facts` for the card beside it.

### Adding a terminal challenge

In a tabbed topic, add a tab `{ id: 'terminal', label: 'Fix the network', type: 'terminal' }` and list challenges under `practice.terminal.challenges`:

```js
{
  id: 'sr-next-hop',                         // stable: remembers it was fixed during this visit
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

The device's `platform` (`'cisco'`, `'windows'` or `'linux'`) picks the shell. Any equivalent command works, such as abbreviations like `conf t` and `s0/0/0`, `do show` in config mode, or `route add -net` on Linux. Success is decided by testing the network, not by matching the typed text. Check a new challenge by trying the expected wrong answers too.

### Reusing the terminal

`StudyTerminal` knows nothing about networks: it shows a log and a prompt, and passes each line to a handler.

```js
const term = StudyTerminal.create(document.getElementById('somewhere'), {
  label: 'Demo terminal',                    // read by screen readers
  prompt: () => 'demo$',                     // called after every command, so it can change
  handle: (line) => [{ text: 'You typed ' + line, kind: 'out' }],  // kinds: out, err, hint, ok
  welcome: ['Type anything.'],
});
term.print({ text: 'Printed from outside', kind: 'hint' });
// also: term.focus(), term.setDisabled(true), term.destroy()
```

Up and Down recall earlier commands; `clear` (or `cls`) empties the log. For a router, PC or Linux shell, pass the `prompt` and `handle` from `StudyRouting.shell(device, network, { onChange })`.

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
