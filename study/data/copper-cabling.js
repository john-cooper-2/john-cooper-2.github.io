// study/data/copper-cabling.js
// Topic 3.1: copper cabling: twisted-pair categories, shielding, jackets, coax and twinax.
// Learn mode is a 'scene' of one small site where each link uses a different kind of copper.
(function () {
  'use strict';

  const SCENE = {
    title: 'A small site: desks, a ceiling access point, a factory camera, a server rack and a cable internet connection, each cabled differently',
    size: [1040, 560],
    zones: [
      { id: 'office', x: 150, y: 240, r: 140, color: 'blue', label: 'Office' },
      { id: 'factory', x: 150, y: 470, r: 100, color: 'amber', label: 'Factory floor' },
      { id: 'rack', x: 560, y: 370, r: 130, color: 'violet', label: 'Server rack' },
    ],
    devices: [
      { id: 'pc1', type: 'pc', x: 110, y: 170, name: 'Desk PC', role: 'Cat 6 UTP to the switch, through the wall to a patch panel.' },
      { id: 'pc2', type: 'pc', x: 110, y: 310, name: 'Desk PC' },
      { id: 'cam', type: 'camera', x: 150, y: 470, name: 'IP camera', role: 'Next to large motors: shielded cable (STP) keeps the interference out.' },
      { id: 'sw', type: 'switch', x: 400, y: 260, name: 'Switch' },
      { id: 'ap', type: 'ap', x: 400, y: 70, name: 'Ceiling AP', role: 'The cable runs through the air space above the ceiling, so it must be plenum-rated.' },
      { id: 'srv', type: 'server', x: 640, y: 420, name: 'Server', role: 'A twinax direct-attach cable (DAC) to the switch: cheap and fast for a few meters.' },
      { id: 'rtr', type: 'router', x: 700, y: 140, name: 'Cable modem', role: 'The provider\'s coax (RG-6) arrives on an F-type connector.' },
      { id: 'isp', type: 'cloud', x: 920, y: 140, name: 'Cable provider' },
    ],
    links: [
      { from: 'pc1', to: 'sw' }, { from: 'pc2', to: 'sw' }, { from: 'cam', to: 'sw' }, { from: 'ap', to: 'sw' },
      { from: 'srv', to: 'sw' }, { from: 'rtr', to: 'sw' }, { from: 'isp', to: 'rtr', style: 'flow' },
    ],
    labels: [
      { id: 'l-cat6', type: 'tag', x: 260, y: 185, text: 'Cat 6 UTP', color: 'blue', hidden: true },
      { id: 'l-plenum', type: 'tag', x: 470, y: 165, text: 'Cat 6 plenum (CMP)', color: 'green', hidden: true },
      { id: 'l-stp', type: 'tag', x: 290, y: 400, text: 'Cat 6a STP', color: 'amber', hidden: true },
      { id: 'l-dac', type: 'tag', x: 560, y: 300, text: 'Twinax DAC', color: 'violet', hidden: true },
      { id: 'l-coax', type: 'tag', x: 810, y: 95, text: 'RG-6 coax · F-type', color: 'red', hidden: true },
      { id: 'l-100', type: 'code', x: 260, y: 40, text: 'max 100 m: 90 m in the wall + 10 m of patch cords', hidden: true },
      { id: 'l-emi', type: 'tag', near: 'cam', dx: 95, dy: 40, text: 'motors → EMI', color: 'red', hidden: true },
    ],
    focus: ['sw'],
  };

  // Category table rows. Speeds are the standard ones over the full 100 m channel unless noted.
  const CATS = [
    { id: 'cat5', cat: 'Cat 5', speed: '100 Mbps', dist: '100 m', mhz: '100 MHz', note: 'Legacy; replaced by 5e' },
    { id: 'cat5e', cat: 'Cat 5e', speed: '1 Gbps (2.5 Gbps with 2.5GBASE-T)', dist: '100 m', mhz: '100 MHz', note: 'Enhanced: less crosstalk than Cat 5' },
    { id: 'cat6', cat: 'Cat 6', speed: '1 Gbps; 10 Gbps up to about 55 m', dist: '100 m (55 m at 10G)', mhz: '250 MHz', note: 'Common in offices' },
    { id: 'cat6a', cat: 'Cat 6a', speed: '10 Gbps', dist: '100 m', mhz: '500 MHz', note: 'Augmented; thicker; best choice for 10G and new PoE runs' },
    { id: 'cat7', cat: 'Cat 7*', speed: '10 Gbps', dist: '100 m', mhz: '600 MHz', note: 'Fully shielded (S/FTP). ISO Class F, not a TIA standard' },
    { id: 'cat8', cat: 'Cat 8', speed: '25 or 40 Gbps', dist: '30 m', mhz: '2,000 MHz', note: 'Data centers: switch to server, shielded' },
  ];

  // Matching game rows: each cable and what it's for.
  const CABLES = [
    { id: 'm-cat5', cable: 'Cat 5', use: '100 Mbps over 100 m (legacy)' },
    { id: 'm-cat5e', cable: 'Cat 5e', use: '1 Gbps over 100 m' },
    { id: 'm-cat6', cable: 'Cat 6', use: '10 Gbps, but only up to about 55 m' },
    { id: 'm-cat6a', cable: 'Cat 6a', use: '10 Gbps over the full 100 m' },
    { id: 'm-cat8', cable: 'Cat 8', use: '25/40 Gbps up to 30 m' },
    { id: 'm-rg6', cable: 'RG-6', use: 'Cable TV and cable internet, F-type connector' },
    { id: 'm-rg59', cable: 'RG-59', use: 'Short video runs like older CCTV, often BNC' },
    { id: 'm-twinax', cable: 'Twinax', use: 'Direct-attach cable between SFP+ ports, a few meters' },
    { id: 'm-plenum', cable: 'Plenum (CMP) jacket', use: 'Air-handling space above ceilings: low smoke when burning' },
    { id: 'm-stp', cable: 'STP', use: 'Near motors and heavy machinery: shielded against EMI' },
  ];

  StudyData.add({
    id: 'copper-cabling',
    name: 'Copper Cabling',

    terms: [
      { term: 'Twisted pair', def: 'Copper cable with 4 pairs of wires twisted together. The twists cancel out interference and crosstalk.' },
      { term: 'UTP', def: 'Unshielded twisted pair: the usual office cable. Cheaper and easier to install.' },
      { term: 'STP', def: 'Shielded twisted pair: foil or braid around the pairs blocks EMI. The shield must be grounded.' },
      { term: 'Cat 5e', def: '1 Gbps over 100 m. 100 MHz.' },
      { term: 'Cat 6', def: '1 Gbps over 100 m, or 10 Gbps up to about 55 m. 250 MHz.' },
      { term: 'Cat 6a', def: '10 Gbps over the full 100 m. 500 MHz.' },
      { term: 'Cat 8', def: '25 or 40 Gbps up to 30 m, for data centers. 2,000 MHz.' },
      { term: '100 meters', def: 'The maximum length of a twisted-pair Ethernet channel (90 m permanent link + 10 m of patch cords).' },
      { term: 'Plenum cable (CMP)', def: 'Fire-resistant jacket that gives off little smoke, required in air-handling spaces like above a drop ceiling.' },
      { term: 'Riser cable (CMR)', def: 'Rated to run vertically between floors.' },
      { term: 'PVC cable (CM)', def: 'Standard jacket: cheaper, but gives off toxic smoke when it burns. Not for plenum spaces.' },
      { term: 'Coaxial cable', def: 'A centre conductor, insulation, a shield and a jacket. Used for cable TV and cable internet.' },
      { term: 'RG-6', def: 'Coax for cable TV, satellite and cable internet. 75 ohms, F-type connector.' },
      { term: 'RG-59', def: 'Thinner 75-ohm coax for short video runs, like CCTV. Often with BNC connectors.' },
      { term: 'Twinax', def: 'Two-conductor shielded copper, used in direct-attach cables (DACs) between SFP+ ports.' },
      { term: 'Crosstalk', def: 'Signal from one pair leaking into another. NEXT is measured at the near end, FEXT at the far end.' },
      { term: 'EMI', def: 'Electromagnetic interference from motors, power cables, fluorescent lights and similar.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'One site, five kinds of copper cable. Press Play to see why each link uses the cable it does.',
      steps: [
        {
          caption: 'Desks connect with **Cat 6 UTP** (unshielded twisted pair): four twisted pairs, RJ45 on each end. Enough for 1 Gbps, and 10 Gbps on shorter runs.',
          focus: ['pc1', 'pc2', 'sw', 'pc1-sw', 'pc2-sw', 'l-cat6'], labels: ['l-cat6'],
        },
        {
          caption: 'Twisted pair has a hard limit: **100 meters** per run, usually 90 m in the wall plus 10 m of patch cords. Longer than that needs a switch in between, or fiber.',
          focus: ['pc1-sw', 'pc2-sw', 'l-100', 'l-cat6'], labels: ['l-cat6', 'l-100'],
        },
        {
          caption: 'The access point\'s cable runs through the **plenum**, the air space above the ceiling. Fire there spreads smoke through the building, so the cable must be **plenum-rated (CMP)**, not ordinary PVC.',
          focus: ['ap', 'sw', 'ap-sw', 'l-plenum'], labels: ['l-cat6', 'l-plenum'],
        },
        {
          caption: 'On the factory floor, big motors create **EMI**. The camera uses **STP**, shielded twisted pair, grounded at the switch end, so interference doesn\'t corrupt the signal.',
          focus: ['cam', 'sw', 'cam-sw', 'l-stp', 'l-emi'], labels: ['l-stp', 'l-emi'],
        },
        {
          caption: 'In the rack, the server connects with **twinax**: a direct-attach cable (DAC) with SFP+ ends built in. Cheaper than fiber and transceivers for a few meters.',
          focus: ['srv', 'sw', 'srv-sw', 'l-dac'], labels: ['l-dac'],
        },
        {
          caption: 'Internet arrives over **RG-6 coax** with an **F-type** connector, like cable TV. Coax has one centre conductor inside a shield.',
          focus: ['isp', 'rtr', 'isp-rtr', 'l-coax'], labels: ['l-coax'],
        },
      ],
      notes: [
        {
          title: 'Twisted-pair categories',
          block: {
            type: 'table', caption: 'Twisted-pair cable categories', noun: 'categories', search: false,
            columns: [
              { key: 'cat', label: 'Category' }, { key: 'speed', label: 'Ethernet speed' }, { key: 'dist', label: 'Max length' },
              { key: 'mhz', label: 'Bandwidth', sortBy: (row) => Number(row.mhz.replace(/\D/g, '')) }, { key: 'note', label: 'Notes' },
            ],
            rows: CATS,
          },
        },
        {
          title: 'Shielded or unshielded?',
          list: [
            '**UTP**: no shield. The twists alone reject most interference. Cheaper, thinner, easy to terminate: most offices.',
            '**STP**: a foil or braided shield (names like F/UTP, U/FTP and S/FTP say where the shields are). Use near **EMI** sources: motors, generators, heavy power cables, fluorescent ballasts.',
            'A shield only works if it\'s **grounded**; a badly grounded shield can make things worse.',
          ],
        },
        {
          title: 'Crosstalk and interference',
          list: [
            '**Crosstalk** is signal leaking between pairs in the same cable. **NEXT** (near-end crosstalk) is measured at the sending end; **FEXT** at the far end.',
            'Tighter twists and better separation in higher categories reduce crosstalk. Untwisting too much at the connector brings it back.',
            '**EMI** comes from outside the cable. Keep data cable away from power cables, or use shielded cable or fiber.',
          ],
        },
        {
          title: 'Jackets: plenum, riser, PVC',
          list: [
            '**Plenum (CMP)**: low-smoke, fire-resistant jacket. Required in air-handling spaces (above drop ceilings, below raised floors).',
            '**Riser (CMR)**: for vertical runs between floors.',
            '**PVC (CM)**: general use; cheaper but gives off toxic smoke when it burns.',
          ],
        },
        {
          title: 'Coax and twinax',
          list: [
            '**RG-6**: thicker 75-ohm coax for cable TV, satellite and cable internet (DOCSIS). **F-type** screw-on connector.',
            '**RG-59**: thinner 75-ohm coax for short runs like analog CCTV, often with **BNC** connectors.',
            '**Twinax**: two inner conductors inside a shield. Used for **DACs**, direct-attach cables with SFP+, SFP28 or QSFP ends, for short runs inside racks.',
          ],
        },
      ],
      caveats: [
        '* Cat 7 is an ISO/IEC standard (Class F) that TIA never adopted. It\'s sold widely but isn\'t in all exam objectives: check yours.',
        'Speeds like "10 Gbps on Cat 6 up to 55 m" depend on the installation and the alien crosstalk around it; 37 to 55 m is often quoted.',
        'Passive twinax DACs usually reach about 5 to 7 m; active ones go further. It varies by speed and maker.',
        'Cat 5e also supports 2.5GBASE-T (and often 5GBASE-T) at 100 m under IEEE 802.3bz.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Cable ↔ use', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CABLES,
      deck: 'terms',
      complete: { quiz: 80 },
      match: {
        roundSize: [6, 8],
        modes: [
          { id: 'cable-use', label: 'Cable → Speed or use', term: (row) => row.cable, answer: (row) => row.use, say: (pair) => `${pair.row.cable}: ${pair.row.use}` },
        ],
      },
      quiz: [
        {
          q: 'What is the maximum length of a twisted-pair Ethernet run, from switch port to device?',
          choices: ['100 meters', '55 meters', '185 meters', '500 meters'], answer: 0,
          explain: '100 m for every category from Cat 5e to 6a (Cat 8 is shorter, 30 m). 185 m and 500 m were old coax Ethernet.',
        },
        {
          q: 'A new office needs 10 Gbps to every desk, with some runs of 90 meters. Which cable should be installed?',
          choices: ['Cat 6a', 'Cat 6', 'Cat 5e', 'RG-6'], answer: 0,
          explain: 'Cat 6a carries 10 Gbps for the full 100 m. Cat 6 manages 10 Gbps only up to about 55 m.',
        },
        {
          q: 'Cable must run through the air-handling space above a drop ceiling. What type of jacket is required?',
          choices: ['Plenum (CMP)', 'PVC (CM)', 'Riser (CMR)', 'Direct burial'], answer: 0,
          explain: 'Plenum-rated cable gives off little smoke if it burns, so it won\'t fill the ventilation system with toxic fumes.',
        },
        {
          q: 'A network in a factory loses packets on cables that run past large motors. What is the best cabling fix?',
          choices: ['Use shielded twisted pair (STP), grounded', 'Use longer cables', 'Use Cat 5 instead of Cat 6', 'Use plenum cable'], answer: 0,
          explain: 'Motors create EMI. A grounded shield (or fiber, which EMI can\'t affect) solves it. Plenum is about fire safety, not interference.',
        },
        {
          q: 'Which cable and connector does a cable internet modem normally use for the provider\'s line?',
          choices: ['RG-6 with an F-type connector', 'RG-59 with a BNC connector', 'Cat 6 with RJ45', 'Twinax with SFP+'], answer: 0,
          explain: 'Cable TV and cable internet use RG-6 coax with screw-on F-type connectors.',
        },
        {
          q: 'What do the twists in twisted-pair cable do?',
          choices: ['Reduce crosstalk and interference', 'Make the cable stronger', 'Increase the voltage', 'Separate transmit from receive'], answer: 0,
          explain: 'Each twist cancels out noise picked up by the pair and reduces crosstalk between pairs.',
        },
        {
          q: 'What is near-end crosstalk (NEXT)?',
          choices: ['Signal from one pair interfering with another, measured at the sending end', 'Interference from a nearby motor', 'Signal loss over long distances', 'A reflection from a bad connector'], answer: 0,
          explain: 'NEXT is crosstalk measured at the same end the signal is sent from. Loss over distance is attenuation.',
        },
        {
          q: 'Two switches in the same rack need a 10 Gbps link of 3 meters, as cheaply as possible. What fits best?',
          choices: ['A twinax direct-attach cable (DAC)', 'Single-mode fiber with LR transceivers', 'RG-59 coax', 'Cat 5e'], answer: 0,
          explain: 'A passive twinax DAC is the cheapest 10G option for a few meters: no separate transceivers to buy.',
        },
        {
          q: 'Which category is designed for 25 or 40 Gbps over short data-center runs of up to 30 meters?',
          choices: ['Cat 8', 'Cat 6a', 'Cat 6', 'Cat 5e'], answer: 0,
          explain: 'Cat 8 (2,000 MHz) supports 25GBASE-T and 40GBASE-T up to 30 m.',
        },
        {
          q: 'Which is the slowest category still commonly used for Gigabit Ethernet?',
          choices: ['Cat 5e', 'Cat 5', 'Cat 3', 'Cat 6a'], answer: 0,
          explain: 'Cat 5e was made for 1000BASE-T. Plain Cat 5 is only rated for 100 Mbps.',
        },
        {
          q: 'An analog CCTV camera uses thin coax with a twist-lock connector. What are they likely to be?',
          choices: ['RG-59 with a BNC connector', 'RG-6 with an F-type connector', 'Twinax with SFP+', 'Cat 6 with RJ45'], answer: 0,
          explain: 'RG-59 and BNC are the classic pair for short analog video runs.',
        },
      ],
    },
  });
})();
