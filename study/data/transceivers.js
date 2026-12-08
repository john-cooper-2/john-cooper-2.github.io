// study/data/transceivers.js
// Topic 3.3: transceivers and Ethernet standards. Learn mode uses the 'diagram' view with the
// 'decoder' drawing (views-cabling.js): type a standard like 10GBASE-LR and see each part explained.
(function () {
  'use strict';

  // Ethernet standards: the matching game and the table use these.
  const STANDARDS = [
    { id: 's-100tx', std: '100BASE-TX', speed: '100 Mbps', media: 'Copper, Cat 5 or better', dist: '100 m' },
    { id: 's-100fx', std: '100BASE-FX', speed: '100 Mbps', media: 'Multimode fiber, 1310 nm', dist: '2 km' },
    { id: 's-1000t', std: '1000BASE-T', speed: '1 Gbps', media: 'Copper, Cat 5e or better', dist: '100 m' },
    { id: 's-1000sx', std: '1000BASE-SX', speed: '1 Gbps', media: 'Multimode fiber, 850 nm', dist: '220–550 m' },
    { id: 's-1000lx', std: '1000BASE-LX', speed: '1 Gbps', media: 'Single-mode fiber, 1310 nm', dist: '5 km' },
    { id: 's-10gt', std: '10GBASE-T', speed: '10 Gbps', media: 'Copper, Cat 6a (Cat 6 to 55 m)', dist: '100 m' },
    { id: 's-10gsr', std: '10GBASE-SR', speed: '10 Gbps', media: 'Multimode fiber, 850 nm', dist: '300 m (OM3), 400 m (OM4)' },
    { id: 's-10glr', std: '10GBASE-LR', speed: '10 Gbps', media: 'Single-mode fiber, 1310 nm', dist: '10 km' },
    { id: 's-10ger', std: '10GBASE-ER', speed: '10 Gbps', media: 'Single-mode fiber, 1550 nm', dist: '40 km' },
    { id: 's-40gsr4', std: '40GBASE-SR4', speed: '40 Gbps', media: 'Multimode fiber, 4 lanes (MPO)', dist: '100 m (OM3), 150 m (OM4)' },
  ];

  // Module types, for the second matching mode and the form-factor table.
  const MODULES = [
    { id: 't-gbic', name: 'GBIC', speed: 'Older, larger 1 Gbps module', note: 'Legacy: replaced by SFP' },
    { id: 't-sfp', name: 'SFP', speed: '1 Gbps', note: 'Small form-factor pluggable (also called mini-GBIC)' },
    { id: 't-sfpp', name: 'SFP+', speed: '10 Gbps', note: 'Same size as SFP' },
    { id: 't-sfp28', name: 'SFP28', speed: '25 Gbps', note: 'Same size as SFP' },
    { id: 't-qsfpp', name: 'QSFP+', speed: '40 Gbps (4 × 10)', note: 'Quad: four lanes in one wider module' },
    { id: 't-qsfp28', name: 'QSFP28', speed: '100 Gbps (4 × 25)', note: 'Quad, four 25 Gbps lanes' },
    { id: 't-media', name: 'Media converter', speed: 'Joins copper to fiber', note: 'A small box, not a module: RJ45 on one side, fiber on the other' },
    { id: 't-bidi', name: 'BiDi transceiver', speed: 'Sends and receives on one fiber strand', note: 'Uses two wavelengths, one each way; installed in matching pairs' },
  ];

  StudyData.add({
    id: 'transceivers',
    name: 'Transceivers & Ethernet Standards',

    terms: [
      { term: 'Transceiver', def: 'A module that sends and receives: it turns electrical signals into light (or copper signals) and back.' },
      { term: 'SFP', def: 'Small form-factor pluggable: hot-swappable transceiver, 1 Gbps.' },
      { term: 'SFP+', def: 'Enhanced SFP: 10 Gbps, same size as SFP.' },
      { term: 'SFP28', def: '25 Gbps in the SFP size.' },
      { term: 'QSFP+', def: 'Quad SFP+: four 10 Gbps lanes, 40 Gbps.' },
      { term: 'QSFP28', def: 'Four 25 Gbps lanes: 100 Gbps.' },
      { term: 'GBIC', def: 'Gigabit interface converter: the older, larger module SFP replaced.' },
      { term: 'Media converter', def: 'A device that connects two kinds of media, usually copper to fiber.' },
      { term: 'BiDi', def: 'Bidirectional transceiver: send and receive on one strand, using different wavelengths.' },
      { term: 'DAC', def: 'Direct-attach cable: twinax copper with transceivers fixed on both ends, for short runs.' },
      { term: 'BASE', def: 'In a standard name: baseband signalling (one signal on the medium).' },
      { term: '-T', def: 'Twisted-pair copper.' },
      { term: '-SR / -SX', def: 'Short reach / short wavelength (850 nm) on multimode fiber.' },
      { term: '-LR / -LX', def: 'Long reach / long wavelength (1310 nm), usually single-mode fiber.' },
      { term: '-ER', def: 'Extended reach: 1550 nm on single-mode fiber, about 40 km.' },
      { term: 'Lanes (SR4, LR4)', def: 'A trailing number is the number of lanes: SR4 uses four fiber pairs, LR4 four wavelengths.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'decoder',
      intro: 'Ethernet standard names follow a pattern: speed, BASE, then the media. Type any name, or press Next to decode the common ones.',
      start: { std: '10GBASE-LR' },
      presets: ['1000BASE-T', '10GBASE-T', '1000BASE-SX', '1000BASE-LX', '10GBASE-SR', '10GBASE-LR', '10GBASE-ER', '40GBASE-SR4', '100GBASE-LR4'],
      overview: {
        title: 'Reading a standard name',
        facts: { 'Speed': '10, 100, 1000 (Mbps) or 10G, 40G, 100G', 'BASE': 'Baseband signalling', 'Suffix': 'The media: T copper, S/SR short fiber, L/LR long fiber' },
      },
      steps: [
        {
          caption: '**1000BASE-T**: 1000 Mbps (1 Gbps), baseband, over **T**wisted pair. All four pairs carry data. Cat 5e or better, 100 m.',
          title: '1000BASE-T', state: { std: '1000BASE-T' },
          facts: { 'Speed': '1 Gbps', 'Cable': 'Cat 5e or better', 'Distance': '100 m', 'Connector': 'RJ45' },
        },
        {
          caption: '**10GBASE-T**: 10 Gbps over twisted pair. Needs **Cat 6a** for 100 m; Cat 6 only manages about 55 m.',
          title: '10GBASE-T', state: { std: '10GBASE-T' },
          facts: { 'Speed': '10 Gbps', 'Cable': 'Cat 6a (Cat 6 to 55 m)', 'Distance': '100 m', 'Connector': 'RJ45' },
        },
        {
          caption: '**1000BASE-SX**: 1 Gbps over **multimode** fiber with **short-wavelength** (850 nm) light. The S stands for short.',
          title: '1000BASE-SX', state: { std: '1000BASE-SX' },
          facts: { 'Speed': '1 Gbps', 'Fiber': 'Multimode', 'Wavelength': '850 nm', 'Distance': '220–550 m' },
        },
        {
          caption: '**1000BASE-LX**: **long-wavelength** (1310 nm) light, usually over **single-mode** fiber for about 5 km.',
          title: '1000BASE-LX', state: { std: '1000BASE-LX' },
          facts: { 'Speed': '1 Gbps', 'Fiber': 'Single-mode (multimode to 550 m)', 'Wavelength': '1310 nm', 'Distance': 'About 5 km' },
        },
        {
          caption: '10 Gigabit fiber uses **R** for reach. **10GBASE-SR** is short reach: 850 nm on multimode, 300 m on OM3, 400 m on OM4.',
          title: '10GBASE-SR', state: { std: '10GBASE-SR' },
          facts: { 'Speed': '10 Gbps', 'Fiber': 'Multimode', 'Wavelength': '850 nm', 'Distance': '300 m (OM3), 400 m (OM4)' },
        },
        {
          caption: '**10GBASE-LR**: long reach, 1310 nm on single-mode, **10 km**.',
          title: '10GBASE-LR', state: { std: '10GBASE-LR' },
          facts: { 'Speed': '10 Gbps', 'Fiber': 'Single-mode', 'Wavelength': '1310 nm', 'Distance': '10 km' },
        },
        {
          caption: '**10GBASE-ER**: extended reach, 1550 nm on single-mode, **40 km**.',
          title: '10GBASE-ER', state: { std: '10GBASE-ER' },
          facts: { 'Speed': '10 Gbps', 'Fiber': 'Single-mode', 'Wavelength': '1550 nm', 'Distance': '40 km' },
        },
        {
          caption: 'A number after the suffix is the number of **lanes**. **40GBASE-SR4** sends 4 × 10 Gbps over four fiber pairs in one **MPO** connector, in a QSFP+ module.',
          title: '40GBASE-SR4', state: { std: '40GBASE-SR4' },
          facts: { 'Speed': '40 Gbps (4 × 10)', 'Fiber': 'Multimode, 8 strands used', 'Connector': 'MPO', 'Module': 'QSFP+' },
        },
      ],
      notes: [
        {
          title: 'Transceiver form factors',
          block: {
            type: 'table', caption: 'Pluggable transceivers', noun: 'modules', search: false,
            columns: [{ key: 'name', label: 'Module' }, { key: 'speed', label: 'Speed' }, { key: 'note', label: 'Notes' }],
            rows: MODULES.filter((m) => m.id !== 't-media' && m.id !== 't-bidi'),
          },
        },
        {
          title: 'Ethernet standards',
          block: {
            type: 'table', caption: 'Common Ethernet standards', noun: 'standards', searchHint: 'Search, e.g. single-mode',
            columns: [{ key: 'std', label: 'Standard' }, { key: 'speed', label: 'Speed' }, { key: 'media', label: 'Media' }, { key: 'dist', label: 'Max distance' }],
            rows: STANDARDS,
          },
        },
        {
          title: 'Choosing a transceiver',
          list: [
            'Match the **port** (SFP, SFP+, QSFP+…) and the **speed**: an SFP+ port usually accepts a 1 Gbps SFP, but not the other way round.',
            'Match the **fiber**: SR/SX optics for multimode, LR/LX/ER for single-mode. The wavelength must be the same at both ends.',
            'Short runs in a rack: a **DAC** (twinax) or an AOC (active optical cable) is cheaper than two optics and a patch cable.',
            'A **media converter** joins a copper device to a fiber run when the device has no SFP slot.',
            'Some switches only accept their maker\'s modules (vendor lock).',
          ],
        },
      ],
      caveats: [
        'QSFP originally meant 4 × 1 Gbps; in practice "QSFP" is often used loosely for QSFP+ (40 Gbps).',
        '1000BASE-LX is 5 km in the IEEE standard; many vendors sell "LX/LH" optics rated for 10 km.',
        'Newer 400G modules (QSFP-DD, OSFP) are left out; they\'re beyond Network+.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Scenarios', type: 'quiz', intro: 'Pick the right cable or transceiver for each situation.' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: STANDARDS,
      deck: 'terms',
      complete: { quiz: 80 },
      match: {
        roundSize: [6, 8],
        modes: [
          {
            id: 'std-media', label: 'Standard → Media',
            term: (row) => row.std, answer: (row) => `${row.media}, ${row.dist}`,
            say: (pair) => `${pair.row.std}: ${pair.row.media}, ${pair.row.dist}`,
          },
          {
            id: 'module-speed', label: 'Module → Speed or job', items: MODULES,
            term: (row) => row.name, answer: (row) => row.speed,
            say: (pair) => `${pair.row.name}: ${pair.row.speed}`,
          },
        ],
      },
      quiz: [
        {
          q: 'Two switches in different buildings are 6 km apart and need a 10 Gbps link. Which transceivers should be used?',
          choices: ['10GBASE-LR SFP+ on single-mode fiber', '10GBASE-SR SFP+ on multimode fiber', '10GBASE-T over Cat 6a', '1000BASE-SX SFP'], answer: 0,
          explain: 'LR reaches 10 km on single-mode. SR stops at a few hundred meters; 10GBASE-T at 100 m.',
        },
        {
          q: 'A switch has SFP+ ports. A server 2 meters away in the same rack needs 10 Gbps as cheaply as possible. What should connect them?',
          choices: ['An SFP+ direct-attach cable (DAC)', 'Two 10GBASE-LR optics and single-mode fiber', 'A media converter', 'A QSFP28 module'], answer: 0,
          explain: 'A twinax DAC has the SFP+ ends built in: no separate optics, lowest cost for a few meters.',
        },
        {
          q: 'What does the "SR" in 10GBASE-SR mean?',
          choices: ['Short reach: 850 nm on multimode fiber', 'Single-mode, regular', 'Shielded RJ45', 'Standard range: copper'], answer: 0,
          explain: 'SR is short reach. LR is long reach and ER extended reach, both on single-mode.',
        },
        {
          q: 'Which module carries 40 Gbps as four 10 Gbps lanes?',
          choices: ['QSFP+', 'SFP+', 'SFP28', 'GBIC'], answer: 0,
          explain: 'Q is for quad: QSFP+ bundles four 10 Gbps lanes. QSFP28 bundles four 25 Gbps lanes for 100 Gbps.',
        },
        {
          q: 'An old camera has only an RJ45 port, but the cable run to it is 400 m of multimode fiber. What\'s needed?',
          choices: ['A media converter', 'A BiDi transceiver', 'A crossover cable', 'A DAC'], answer: 0,
          explain: 'A media converter turns the copper signal into light (and back) for devices with no SFP slot.',
        },
        {
          q: 'Only one fiber strand is free between two buildings. What lets you run a link over it?',
          choices: ['BiDi transceivers', 'SR optics', 'A QSFP+ module', 'A DAC'], answer: 0,
          explain: 'BiDi optics send and receive on different wavelengths over a single strand. They\'re used in matching pairs.',
        },
        {
          q: 'What speed is an SFP28 module?',
          choices: ['25 Gbps', '28 Gbps', '10 Gbps', '100 Gbps'], answer: 0,
          explain: 'SFP28 runs 25 Gbps (the lane signals at about 28 Gbps including overhead, hence the name).',
        },
        {
          q: 'Which standard runs 1 Gbps over multimode fiber with 850 nm light?',
          choices: ['1000BASE-SX', '1000BASE-LX', '1000BASE-T', '10GBASE-ER'], answer: 0,
          explain: 'SX is short wavelength (850 nm) on multimode. LX is long wavelength (1310 nm).',
        },
        {
          q: 'A link between two 10GBASE-SR optics won\'t come up. One end was replaced with a 10GBASE-LR optic. Why?',
          choices: ['The optics don\'t match: SR is 850 nm multimode, LR is 1310 nm single-mode', 'LR is slower than SR', 'SR needs a crossover cable', 'LR needs Cat 6a'], answer: 0,
          explain: 'Both ends must use the same standard: wavelength and fiber type must match.',
        },
        {
          q: 'Which media and distance fit 10GBASE-ER?',
          choices: ['Single-mode fiber, about 40 km', 'Multimode fiber, 300 m', 'Cat 6a, 100 m', 'Single-mode fiber, 10 km'], answer: 0,
          explain: 'ER is extended reach at 1550 nm: 40 km. 10 km is LR.',
        },
      ],
    },
  });
})();
