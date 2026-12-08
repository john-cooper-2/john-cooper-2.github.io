// study/data/poe.js
// Topic 3.5: Power over Ethernet. Learn mode is a 'scene': one PoE switch powering a phone, an access
// point and a camera, with its power budget being used up, and an injector for a non-PoE switch.
(function () {
  'use strict';

  const SCENE = {
    title: 'A PoE switch powering a phone, an access point and two cameras, and an injector on an older switch',
    size: [1040, 540],
    zones: [{ id: 'pse', x: 400, y: 270, r: 110, color: 'amber', label: 'PSE · budget 370 W' }],
    devices: [
      { id: 'sw', type: 'switch', x: 400, y: 270, name: 'PoE+ switch', role: 'Power sourcing equipment (PSE): 24 ports, 370 W PoE budget.' },
      { id: 'phone', type: 'phone', x: 140, y: 110, name: 'IP phone', role: 'Class 2: allocated up to 7 W.' },
      { id: 'ap', type: 'ap', x: 700, y: 110, name: 'Wi-Fi 6 AP', role: '802.3at (PoE+): up to 30 W at the switch.' },
      { id: 'cam', type: 'camera', x: 140, y: 430, name: 'Camera', role: '802.3af: up to 15.4 W at the switch.' },
      { id: 'ptz', type: 'camera', x: 700, y: 430, name: 'PTZ camera with heater', role: '802.3bt: up to 60 W, more than this switch can give a port.' },
      { id: 'old', type: 'switch', x: 930, y: 270, name: 'Old switch (no PoE)' },
    ],
    links: [
      { from: 'sw', to: 'phone', active: true }, { from: 'sw', to: 'ap', active: true }, { from: 'sw', to: 'cam', active: true },
      { from: 'old', to: 'ptz', style: 'flow' }, { from: 'sw', to: 'old' },
    ],
    labels: [
      { id: 'w-phone', type: 'tag', near: 'phone', dy: -62, text: '≈ 7 W', color: 'amber', hidden: true },
      { id: 'w-ap', type: 'tag', near: 'ap', dy: -62, text: '30 W · PoE+', color: 'amber', hidden: true },
      { id: 'w-cam', type: 'tag', near: 'cam', dy: 62, text: '15.4 W · PoE', color: 'amber', hidden: true },
      { id: 'inj', type: 'tag', x: 830, y: 380, text: 'PoE++ injector · 60 W', color: 'red', hidden: true },
      { id: 'budget', type: 'code', near: 'sw', dy: 125, text: '370 W − 7 − 30 − 15.4 = 317.6 W left', hidden: true },
      { id: 'pairs', type: 'code', x: 270, y: 40, text: 'power + data on the same twisted pairs, up to 100 m', hidden: true },
    ],
    focus: ['sw'],
  };

  // PoE standards. Power at the switch port (PSE) and what's guaranteed at the device (PD).
  const STANDARDS = [
    { id: 'af', std: '802.3af', name: 'PoE (Type 1)', pse: '15.4 W', pd: '12.95 W', pairs: '2', devices: 'IP phones, basic cameras' },
    { id: 'at', std: '802.3at', name: 'PoE+ (Type 2)', pse: '30 W', pd: '25.5 W', pairs: '2', devices: 'Wi-Fi access points, PTZ cameras' },
    { id: 'bt3', std: '802.3bt Type 3', name: 'PoE++ / 4PPoE', pse: '60 W', pd: '51 W', pairs: '4', devices: 'Multi-radio APs, video phones' },
    { id: 'bt4', std: '802.3bt Type 4', name: 'PoE++ / 4PPoE', pse: '90 W', pd: '71.3 W', pairs: '4', devices: 'Laptops, displays, LED lighting' },
  ];

  // Matching rows: standards and the vocabulary around them.
  const PAIRS = [
    { id: 'm-af', term: '802.3af (PoE)', answer: '15.4 W per port' },
    { id: 'm-at', term: '802.3at (PoE+)', answer: '30 W per port' },
    { id: 'm-bt3', term: '802.3bt Type 3', answer: '60 W per port' },
    { id: 'm-bt4', term: '802.3bt Type 4', answer: '90 W per port' },
    { id: 'm-pse', term: 'PSE', answer: 'Supplies the power: a switch or injector' },
    { id: 'm-pd', term: 'PD', answer: 'Receives the power: phone, camera, AP' },
    { id: 'm-inj', term: 'PoE injector', answer: 'Adds power to one cable from a non-PoE switch' },
    { id: 'm-budget', term: 'PoE budget', answer: 'Total power a switch can supply to all ports at once' },
  ];

  StudyData.add({
    id: 'poe',
    name: 'Power over Ethernet (PoE)',

    terms: [
      { term: 'PoE', def: 'Power over Ethernet: DC power sent over the same twisted-pair cable as the data.' },
      { term: '802.3af', def: 'The original PoE: 15.4 W per port at the switch, 12.95 W at the device.' },
      { term: '802.3at (PoE+)', def: '30 W per port at the switch, 25.5 W at the device.' },
      { term: '802.3bt (PoE++)', def: 'Uses all four pairs. Type 3: 60 W (51 W at the device). Type 4: 90 W (71.3 W at the device).' },
      { term: 'PSE', def: 'Power sourcing equipment: the PoE switch (endspan) or an injector (midspan).' },
      { term: 'PD', def: 'Powered device: phones, access points, cameras, badge readers.' },
      { term: 'PoE budget', def: 'The total PoE power a switch can supply across all its ports.' },
      { term: 'PoE injector', def: 'A midspan device that adds power to one cable, for a switch without PoE.' },
      { term: 'PoE class', def: 'A number the device reports (0 to 8) so the switch knows how much power to reserve.' },
      { term: 'Detection', def: 'Before sending power, the PSE checks for a PD\'s signature resistance, so non-PoE devices are safe.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'One switch powers three devices over their network cables. Press Play to see the standards, and the switch\'s power budget being used up.',
      steps: [
        {
          caption: 'A **PoE switch** sends power and data down the same twisted-pair cable, so a phone, AP or camera needs no power socket. The switch is the **PSE**; each device is a **PD**.',
          focus: ['sw', 'phone', 'ap', 'cam', 'sw-phone', 'sw-ap', 'sw-cam', 'pairs'], labels: ['pairs'],
        },
        {
          caption: 'Before powering a port, the switch **detects** a PoE device. A laptop plugged into the same port just gets data, no power.',
          focus: ['sw', 'sw-phone', 'phone'], labels: ['w-phone'],
        },
        {
          caption: 'The original **802.3af** gives up to **15.4 W** per port (12.95 W reaches the device, the rest is lost in the cable). Enough for phones and basic cameras.',
          focus: ['sw', 'cam', 'sw-cam', 'w-cam'], labels: ['w-phone', 'w-cam'],
        },
        {
          caption: '**802.3at (PoE+)** doubles that to **30 W** (25.5 W at the device), which most Wi-Fi access points need.',
          focus: ['sw', 'ap', 'sw-ap', 'w-ap'], labels: ['w-phone', 'w-cam', 'w-ap'],
        },
        {
          caption: 'Every powered port comes out of the switch\'s **PoE budget**: 370 W here. Plan for the total: 24 APs at 30 W would need 720 W, so some would get no power.',
          focus: ['sw', 'budget', 'w-phone', 'w-ap', 'w-cam'], labels: ['w-phone', 'w-cam', 'w-ap', 'budget'],
        },
        {
          caption: 'A PTZ camera with a heater needs about 40 W: that\'s **802.3bt (PoE++)**, using **all four pairs**: 60 W (Type 3) or 90 W (Type 4). It hangs off an old switch, so a **PoE injector** adds the power.',
          focus: ['old', 'ptz', 'old-ptz', 'inj'], labels: ['inj'],
        },
      ],
      notes: [
        {
          title: 'PoE standards',
          block: {
            type: 'table', caption: 'PoE standards: power at the switch port and at the device', noun: 'standards', search: false,
            columns: [
              { key: 'std', label: 'Standard' }, { key: 'name', label: 'Name' }, { key: 'pse', label: 'At the switch (PSE)' },
              { key: 'pd', label: 'At the device (PD)' }, { key: 'pairs', label: 'Pairs used' }, { key: 'devices', label: 'Typical devices' },
            ],
            rows: STANDARDS,
          },
        },
        {
          title: 'Planning PoE',
          list: [
            'Add up what every device needs and compare it with the switch\'s **PoE budget**, not just the per-port maximum.',
            'Switches allocate power by **class**, or by what devices actually ask for using LLDP. Leave headroom.',
            'PoE works up to the usual **100 m** limit. Higher power heats the cable more: use good copper (not CCA) and watch bundle sizes.',
            'No PoE switch? Use a **PoE injector** (midspan) per device, and a **PoE splitter** at a device that can\'t take PoE itself.',
          ],
        },
      ],
      caveats: [
        'Power figures: 15.4 / 30 / 60 / 90 W are what the switch sends; 12.95 / 25.5 / 51 / 71.3 W are what the device is guaranteed after cable loss. Exam questions usually quote the first set.',
        'Some older sources give 802.3bt Type 4 as 100 W; the standard\'s PSE maximum is 90 W.',
        'Cisco\'s proprietary UPOE (60 W) and UPOE+ (90 W) came before 802.3bt.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz', intro: 'Includes power budget questions: a pencil helps.' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PAIRS,
      deck: 'terms',
      complete: { quiz: 80 },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'poe-watts', label: 'Term → Power or role', term: (row) => row.term, answer: (row) => row.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        {
          q: 'What is the maximum power per port at the switch for 802.3at (PoE+)?',
          choices: ['30 W', '15.4 W', '60 W', '90 W'], answer: 0,
          explain: 'PoE+ is 30 W per port. 802.3af is 15.4 W; 802.3bt is 60 W (Type 3) or 90 W (Type 4).',
        },
        {
          q: 'What is the maximum power per port for the original 802.3af PoE?',
          choices: ['15.4 W', '12.95 W', '30 W', '25.5 W'], answer: 0,
          explain: '15.4 W at the switch. 12.95 W is what\'s guaranteed at the device after cable loss.',
        },
        {
          q: 'A switch has a 370 W PoE budget. It powers 10 access points at 30 W each. How many 15.4 W cameras can it still power?',
          choices: ['4', '5', '24', '2'], answer: 0,
          explain: '10 × 30 = 300 W, leaving 70 W. 70 ÷ 15.4 = 4.5, so 4 cameras (a fifth would need 77 W in total).',
        },
        {
          q: 'A switch has a 190 W PoE budget and powers 8 cameras at 15.4 W. How many 30 W access points can it add?',
          choices: ['2', '3', '6', '0'], answer: 0,
          explain: '8 × 15.4 = 123.2 W, leaving 66.8 W. Two APs use 60 W; a third would need 90 W.',
        },
        {
          q: 'A camera with a heater needs 40 W. Which is the lowest PoE standard that can power it?',
          choices: ['802.3bt (PoE++)', '802.3at (PoE+)', '802.3af', 'It can\'t be powered by PoE'], answer: 0,
          explain: 'PoE+ tops out at 30 W. 802.3bt Type 3 gives 60 W.',
        },
        {
          q: 'A device needs 25 W delivered to it. Is 802.3at enough?',
          choices: ['Yes: 802.3at guarantees 25.5 W at the device', 'No: it needs 802.3bt', 'No: 802.3at only gives 15.4 W', 'Only with Cat 8 cable'], answer: 0,
          explain: 'PoE+ sends 30 W and guarantees 25.5 W at the device after cable loss.',
        },
        {
          q: 'How many pairs does 802.3bt use to deliver power?',
          choices: ['All four', 'Two', 'One', 'None: it uses a separate cable'], answer: 0,
          explain: '802.3af and at use two pairs; 802.3bt uses all four, which is how it reaches 60 and 90 W.',
        },
        {
          q: 'A new IP camera must be connected to an old switch without PoE. What\'s the simplest fix?',
          choices: ['A PoE injector', 'A media converter', 'A crossover cable', 'A PoE splitter at the switch'], answer: 0,
          explain: 'An injector sits between the switch and the camera and adds power to that one cable.',
        },
        {
          q: 'In PoE, what is the PD?',
          choices: ['The powered device, like a phone or AP', 'The switch that supplies power', 'The power supply inside the switch', 'The patch panel'], answer: 0,
          explain: 'PD = powered device. The switch or injector is the PSE, power sourcing equipment.',
        },
        {
          q: 'What happens if a laptop (not a PoE device) is plugged into a PoE switch port?',
          choices: ['It gets data only: the switch detects there\'s no PD and sends no power', 'It is damaged by the voltage', 'It charges its battery', 'The port shuts down'], answer: 0,
          explain: 'Standard PoE checks for a PD signature before sending power, so ordinary devices are safe.',
        },
      ],
    },
  });
})();
