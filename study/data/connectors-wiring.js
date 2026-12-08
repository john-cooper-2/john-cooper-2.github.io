// study/data/connectors-wiring.js
// Topic 3.4: connectors, T568A/B wiring, straight-through and crossover cables, and cabling tools.
// Learn mode uses the 'diagram' view with the 'pinout' drawing (views-cabling.js): pick T568A or T568B
// for each end and see whether the cable comes out straight-through or crossover.
(function () {
  'use strict';

  // Connectors, for the drawings and the matching game.
  const CONNECTORS = [
    { id: 'c-rj45', icon: 'rj45', name: 'RJ45 (8P8C)', media: 'Twisted pair: Ethernet', text: '8 pins. Every Ethernet cable from Cat 5e to Cat 6a.' },
    { id: 'c-rj11', icon: 'rj11', name: 'RJ11 (6P2C)', media: 'Twisted pair: telephone and DSL', text: 'Smaller than RJ45, usually 2 of its 6 positions wired. Phone lines.' },
    { id: 'c-ftype', icon: 'ftype', name: 'F-type', media: 'Coax: cable TV and cable modems', text: 'Screws on. Used with RG-6.' },
    { id: 'c-bnc', icon: 'bnc', name: 'BNC', media: 'Coax: CCTV and legacy 10BASE2', text: 'Push and twist to lock (bayonet). Often on RG-59.' },
    { id: 'c-lc', icon: 'lc', name: 'LC', media: 'Fiber: small form factor, used in SFPs', text: 'Small, push-pull latch like RJ45. Usually clipped in pairs (duplex).' },
    { id: 'c-sc', icon: 'sc', name: 'SC', media: 'Fiber: square push-pull', text: 'Square, snaps in and pulls out. Larger than LC; common on older gear and in provider networks.' },
    { id: 'c-st', icon: 'st', name: 'ST', media: 'Fiber: round bayonet, legacy', text: 'Round with a twist-lock: "stick and twist". Mostly older multimode installs.' },
    { id: 'c-mpo', icon: 'mpo', name: 'MPO / MTP', media: 'Fiber: 12 or 24 strands in one connector', text: 'For 40G and 100G (SR4) links and high-density trunks.' },
  ];

  // Tools, for the second matching mode.
  const TOOLS = [
    { id: 't-crimp', name: 'Crimper', use: 'Attaches RJ45 (or RJ11) plugs to the end of a cable' },
    { id: 't-punch', name: 'Punchdown tool', use: 'Seats wires into a patch panel, keystone jack or 110 block' },
    { id: 't-tester', name: 'Cable tester', use: 'Checks continuity and wiring: opens, shorts, split or crossed pairs' },
    { id: 't-certifier', name: 'Cable certifier', use: 'Proves a run meets a category\'s performance (Cat 6, 6a…)' },
    { id: 't-toner', name: 'Tone generator and probe', use: 'Finds which cable in a bundle or wall is which' },
    { id: 't-tdr', name: 'TDR', use: 'Finds the distance to a break or fault in copper cable' },
    { id: 't-otdr', name: 'OTDR', use: 'Finds breaks, bends and bad splices in fiber' },
    { id: 't-loop', name: 'Loopback plug', use: 'Sends a port\'s output back to its input, to test the port' },
    { id: 't-splicer', name: 'Fusion splicer', use: 'Joins two fiber strands permanently by melting them together' },
    { id: 't-meter', name: 'Optical power (light) meter', use: 'Measures how much light arrives, to check fiber loss' },
  ];

  // T568B in pin order, with a swatch for each wire: stripes for the white/colour wires.
  const COLORS = { orange: '#f97316', green: '#22c55e', blue: '#3b82f6', brown: '#b45309' };
  const stripe = (c) => `repeating-linear-gradient(135deg, #f4f4f5 0 4px, ${COLORS[c]} 4px 8px)`;
  const T568B = ['White/orange', 'Orange', 'White/green', 'Blue', 'White/blue', 'Green', 'White/brown', 'Brown'];
  const SWATCHES = Object.fromEntries(T568B.map((w) => [w, w.startsWith('White/') ? stripe(w.slice(6).toLowerCase()) : COLORS[w.toLowerCase()]]));

  StudyData.add({
    id: 'connectors-wiring',
    name: 'Connectors & Wiring Standards',

    terms: [
      { term: 'T568B', def: 'Wiring order: white/orange, orange, white/green, blue, white/blue, green, white/brown, brown. The most common in business.' },
      { term: 'T568A', def: 'Wiring order: white/green, green, white/orange, blue, white/blue, orange, white/brown, brown. Swaps the orange and green pairs.' },
      { term: 'Straight-through cable', def: 'The same standard on both ends (A–A or B–B). Connects different kinds of device: PC to switch, switch to router.' },
      { term: 'Crossover cable', def: 'T568A on one end and T568B on the other. Connected like devices (switch–switch, PC–PC) before Auto-MDIX.' },
      { term: 'Auto-MDIX', def: 'A port feature that detects the cable and swaps transmit and receive itself, so either cable works.' },
      { term: 'Rollover (console) cable', def: 'Pins fully reversed (1→8). Connects a computer to a router or switch console port.' },
      { term: 'RJ45', def: '8-position, 8-contact (8P8C) connector for twisted-pair Ethernet.' },
      { term: 'RJ11', def: 'Smaller 6-position connector for telephone lines and DSL.' },
      { term: 'F-type', def: 'Screw-on coax connector for cable TV and cable modems.' },
      { term: 'BNC', def: 'Bayonet twist-lock coax connector: CCTV and old 10BASE2.' },
      { term: 'LC', def: 'Small fiber connector with a push-pull latch, used in SFP modules.' },
      { term: 'SC', def: 'Square push-pull fiber connector.' },
      { term: 'ST', def: 'Round bayonet fiber connector: "stick and twist".' },
      { term: 'MPO', def: 'Multi-fiber push-on connector with 12 or 24 strands, for 40/100G.' },
      { term: 'UPC / APC', def: 'Fiber end polishes: UPC (blue) is flat; APC (green) is angled at 8° for less reflection. Never mix them.' },
      { term: 'Punchdown block', def: 'Where cables are terminated: 110 blocks for data, 66 blocks for older phone wiring.' },
      { term: 'Keystone jack', def: 'A snap-in RJ45 socket for wall plates and patch panels, terminated with a punchdown tool.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'pinout',
      intro: 'The 8 wires of a twisted-pair cable, end to end. Pick T568A or T568B for each end, or press Next for a guided tour.',
      start: { a: 'B', b: 'B' },
      overview: {
        title: 'Two wiring standards',
        facts: { 'T568A': 'Green pair on pins 1–2', 'T568B': 'Orange pair on pins 1–2', 'Same both ends': 'Straight-through', 'Different ends': 'Crossover' },
      },
      steps: [
        {
          caption: '**T568B** on both ends: a **straight-through** cable. Pin 1 connects to pin 1, pin 2 to pin 2, and so on. This is the cable in almost every office.',
          title: 'Straight-through (B–B)', state: { a: 'B', b: 'B' },
          facts: { 'Pins 1–2': 'Orange pair', 'Pins 3–6': 'Green pair', 'Use': 'PC to switch, switch to router' },
        },
        {
          caption: '**T568A** on both ends is also straight-through. A or B doesn\'t matter for the signal, as long as **both ends match**. Pick one standard for a whole building.',
          title: 'Straight-through (A–A)', state: { a: 'A', b: 'A' },
          facts: { 'Pins 1–2': 'Green pair', 'Pins 3–6': 'Orange pair', 'Note': 'Some government and residential specs prefer A' },
        },
        {
          caption: 'The only difference between A and B: the **orange and green pairs swap places**. Blue (4–5) and brown (7–8) stay the same.',
          title: 'A vs. B', state: { a: 'A', b: 'B' },
          facts: { 'Swapped': 'Pins 1↔3 and 2↔6', 'Unchanged': 'Pins 4, 5, 7, 8', 'Mnemonic': 'B is for Business: orange first' },
        },
        {
          caption: 'So **A on one end and B on the other** makes a **crossover** cable: one device\'s transmit pins (1–2) land on the other\'s receive pins (3–6). It joined **like devices**: switch to switch, PC to PC.',
          title: 'Crossover (A–B)', state: { a: 'A', b: 'B' },
          facts: { 'Joins': 'Switch–switch, PC–PC, router–router', 'Today': 'Rarely needed: Auto-MDIX', 'Gigabit': 'A full crossover also swaps blue and brown' },
        },
        {
          caption: 'Modern ports have **Auto-MDIX**: they detect the cable and swap transmit and receive themselves, so a straight-through cable works everywhere. Gigabit uses **all four pairs** in both directions.',
          title: 'Auto-MDIX', state: { a: 'B', b: 'B' },
          facts: { 'Does': 'Swaps TX/RX automatically', 'Result': 'Straight-through works for everything', 'Required by': '1000BASE-T and faster (in practice)' },
        },
      ],
      notes: [
        {
          title: 'Connectors',
          block: { type: 'icons', items: CONNECTORS },
        },
        {
          title: 'Making and terminating cables',
          list: [
            'Untwist as little as possible (about 13 mm, half an inch) at the connector: untwisted wire brings crosstalk back.',
            'Patch cables are **stranded** (flexible) with **crimped** RJ45 plugs. Wall runs are **solid** core, **punched down** into keystone jacks and patch panels (110 blocks).',
            'A **rollover** (console) cable reverses all eight pins and connects a laptop to a router or switch console port. Many devices now use USB console ports instead.',
          ],
        },
        {
          title: 'Fiber connector tips',
          list: [
            '**LC** is the usual connector on SFP modules; **SC** and **ST** are larger and older.',
            '**UPC** polish (blue connector) vs. **APC** (green, angled 8°): mating them damages the end faces and loses signal.',
            'Clean and inspect fiber ends before connecting: dirt is the most common cause of fiber faults.',
          ],
        },
        {
          title: 'Tools',
          block: {
            type: 'table', caption: 'Cabling tools', noun: 'tools', search: false,
            columns: [{ key: 'name', label: 'Tool' }, { key: 'use', label: 'What it\'s for' }],
            rows: TOOLS,
          },
        },
      ],
      caveats: [
        'The drawings show each connector\'s shape, not an exact likeness.',
        'RJ45 is the common name; the plug is strictly an 8P8C modular connector. RJ11 is usually 6P2C (or 6P4C for two lines).',
        'A "Gigabit crossover" also swaps the blue and brown pairs; with Auto-MDIX it\'s never needed.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'pinout', label: 'T568B pinout', type: 'order', source: 'order', intro: 'Drag the wires into T568B order, pin 1 at the top. Or use the arrow buttons.' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CONNECTORS,
      deck: 'terms',
      complete: { quiz: 80 },
      order: {
        prompt: 'Put the wires in T568B order, from pin 1 to pin 8',
        items: T568B,
        swatches: SWATCHES,
        explain: 'T568B: white/orange, orange, white/green, blue, white/blue, green, white/brown, brown. Orange pair on 1–2, green on 3 and 6, blue in the middle, brown last.',
      },
      match: {
        roundSize: [6, 8],
        modes: [
          { id: 'connector-media', label: 'Connector → Media', term: (row) => row.name, answer: (row) => row.media, say: (pair) => `${pair.row.name}: ${pair.row.media}` },
          { id: 'tool-use', label: 'Tool → Use', items: TOOLS, term: (row) => row.name, answer: (row) => row.use, say: (pair) => `${pair.row.name}: ${pair.row.use}` },
        ],
      },
      quiz: [
        {
          q: 'A cable has T568A on one end and T568B on the other. What kind of cable is it?',
          choices: ['Crossover', 'Straight-through', 'Rollover', 'Loopback'], answer: 0,
          explain: 'Different standards on each end swap the orange and green pairs, crossing transmit over to receive.',
        },
        {
          q: 'What colour wire goes on pin 1 in T568B?',
          choices: ['White/orange', 'White/green', 'Orange', 'Blue'], answer: 0,
          explain: 'T568B starts white/orange, orange. T568A starts white/green, green.',
        },
        {
          q: 'Which pairs swap between T568A and T568B?',
          choices: ['Orange and green', 'Blue and brown', 'Orange and blue', 'All four pairs'], answer: 0,
          explain: 'Only the orange and green pairs change places; blue and brown stay on 4–5 and 7–8.',
        },
        {
          q: 'Why do modern switches work with either a straight-through or a crossover cable?',
          choices: ['Auto-MDIX', 'PoE', 'Spanning tree', 'Full duplex'], answer: 0,
          explain: 'Auto-MDIX detects the wiring and swaps transmit and receive in the port itself.',
        },
        {
          q: 'Which fiber connector is small, has a push-pull latch, and is the usual connector on SFP modules?',
          choices: ['LC', 'ST', 'SC', 'BNC'], answer: 0,
          explain: 'LC is the small-form-factor connector on most SFPs. ST twists to lock; SC is larger and square; BNC is coax.',
        },
        {
          q: 'A technician needs to find which of 50 unlabelled cables in a ceiling leads to office 12. Which tool helps most?',
          choices: ['Tone generator and probe', 'Crimper', 'OTDR', 'Loopback plug'], answer: 0,
          explain: 'Put the tone generator on the cable at the office, then run the probe over the bundle until it beeps.',
        },
        {
          q: 'Which tool terminates wires into a patch panel or keystone jack?',
          choices: ['Punchdown tool', 'Crimper', 'Cable stripper', 'Fusion splicer'], answer: 0,
          explain: 'A punchdown tool pushes each wire into the IDC slot and trims it. Crimpers are for plugs.',
        },
        {
          q: 'Which tool finds the distance to a break in a fiber cable?',
          choices: ['OTDR', 'TDR', 'Tone generator', 'Multimeter'], answer: 0,
          explain: 'An optical time-domain reflectometer sends light pulses and times the reflections. A TDR does the same for copper.',
        },
        {
          q: 'Which connector is used with coax for cable TV and cable modems?',
          choices: ['F-type', 'BNC', 'RJ11', 'MPO'], answer: 0,
          explain: 'F-type screws on to RG-6 coax.',
        },
        {
          q: 'Which cable connects a laptop to a Cisco router\'s console port (the traditional RJ45 type)?',
          choices: ['Rollover cable', 'Crossover cable', 'Straight-through cable', 'Coax'], answer: 0,
          explain: 'A rollover cable reverses all eight pins (1 to 8, 2 to 7…). It\'s also called a console cable.',
        },
      ],
    },
  });
})();
