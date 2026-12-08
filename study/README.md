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
| `study/practice.js` | Practice mode: quiz, drag-to-order, matching, scene challenges, flashcards and the score. |
| `study/app.js` | Runs the page: sidebar, saved progress, modes, toolbar, zoom and pan, key terms drawer, step controls and device popups. |
| `study/data/<id>.js` | One file per topic: all of its text, scene, steps, questions and flashcards. |

A topic's data file is only loaded the first time the topic is opened, so `study.html` never needs a new `<script>` tag for a new topic.

Progress is saved in the browser (localStorage, key `study-progress-v1`). If storage is blocked, everything still works; progress just isn't remembered.

## Adding a topic

1. **Pick the id.** It's the topic's entry in `study/topics.js`, e.g. `arp`. Each entry has a `unit` (a number from `STUDY_UNITS`); its number in the sidebar, like 4.4, comes from its order within that unit. A brand-new topic needs an entry there first. The data file must be named after it (`study/data/arp.js`), and the page link will be `study.html#arp`.
2. **Copy the closest data file.** For a topic with a network diagram, copy `study/data/firewall.js` to `study/data/arp.js`.
3. **Change the id and name** in the `StudyData.add({ id: 'arp', name: 'ARP', ... })` call. The id must match the file name.
4. **Write the content:**
   - `terms`: the key terms drawer.
   - `learn.scene`: devices, links, zones and labels (the comment at the top of `scene.js` lists every option).
   - `learn.steps`: one object per step: `caption`, what to `focus` (ids of devices, links and labels; a link's id is `from-to`), an optional `packet` (`path` of device ids, `label`, `color`, `drop`), `status` colours, hidden `labels` to show, and optional `pdu` headers.
   - `learn.notes` and `learn.caveats`: the cards under the window. Use `caveats` for simplifications and places where sources disagree.
   - `practice`: `quiz`, `order`, `match`, `scene.challenges` and `flashcards` (the comment at the top of `practice.js` shows each format).
5. **Turn it on:** in `study/topics.js`, add `ready: true` to the topic's entry.
6. **Test it:** open `study.html#arp`, step through Learn with Previous/Next, then finish Practice and check the topic shows as completed in the sidebar.

In lesson text, `` `backticks` `` show as code and `**double asterisks**` as bold.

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
