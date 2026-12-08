// study/data/fiber-optics.js
// Topic 3.2: fiber optics. Learn mode uses the 'diagram' view with the 'fiber' drawing
// (views-cabling.js): light bouncing through multimode fiber, and travelling straight through single-mode.
(function () {
  'use strict';

  // OM and OS grades. Distances are for 10GBASE-SR (multimode) or typical single-mode optics.
  const GRADES = [
    { id: 'om1', grade: 'OM1', core: '62.5 µm', jacket: 'Orange', g1: '275 m', g10: '33 m', use: 'Legacy multimode' },
    { id: 'om2', grade: 'OM2', core: '50 µm', jacket: 'Orange', g1: '550 m', g10: '82 m', use: 'Legacy multimode' },
    { id: 'om3', grade: 'OM3', core: '50 µm', jacket: 'Aqua', g1: '550 m+', g10: '300 m', use: 'Laser-optimised; 40/100G SR4 to 100 m' },
    { id: 'om4', grade: 'OM4', core: '50 µm', jacket: 'Aqua (sometimes violet)', g1: '550 m+', g10: '400 m', use: '40/100G SR4 to 150 m / 100 m' },
    { id: 'om5', grade: 'OM5', core: '50 µm', jacket: 'Lime green', g1: '550 m+', g10: '400 m', use: 'Wideband: several wavelengths (SWDM)' },
    { id: 'os2', grade: 'OS1 / OS2', core: '9 µm (single-mode)', jacket: 'Yellow', g1: '5 km+ (LX)', g10: '10 km (LR), 40 km (ER)', use: 'Long distance, campus and carrier links' },
  ];

  // Facts for the speed sort: single-mode, multimode, or both?
  const FACTS = [
    { id: 'f-9', name: '9 µm core', hint: 'very thin', answer: 'Single-mode', explain: 'Single-mode fiber has a core of about 9 µm, so light can only take one path.' },
    { id: 'f-50', name: '50 or 62.5 µm core', hint: 'wider', answer: 'Multimode', explain: 'Multimode cores are 50 µm (OM2 to OM5) or 62.5 µm (OM1).' },
    { id: 'f-laser', name: 'Laser light at 1310 or 1550 nm', hint: 'longer wavelengths', answer: 'Single-mode', explain: 'Single-mode uses lasers at 1310 nm or 1550 nm.' },
    { id: 'f-vcsel', name: 'LED or VCSEL light at 850 nm', hint: 'cheaper light sources', answer: 'Multimode', explain: 'Multimode uses cheaper LEDs or VCSELs, usually at 850 nm.' },
    { id: 'f-km', name: 'Tens of kilometers', hint: 'between buildings and cities', answer: 'Single-mode', explain: 'With one path there\'s no modal dispersion, so single-mode reaches 10 km, 40 km and more.' },
    { id: 'f-short', name: 'A few hundred meters at 10 Gbps', hint: 'inside a building', answer: 'Multimode', explain: 'Modal dispersion limits multimode to hundreds of meters: 300 m on OM3, 400 m on OM4 at 10G.' },
    { id: 'f-yellow', name: 'Yellow jacket', hint: 'by convention', answer: 'Single-mode', explain: 'Yellow usually means single-mode.' },
    { id: 'f-aqua', name: 'Aqua or orange jacket', hint: 'by convention', answer: 'Multimode', explain: 'Orange is OM1/OM2, aqua OM3/OM4 (OM4 sometimes violet), lime OM5.' },
    { id: 'f-disp', name: 'Modal dispersion limits its distance', hint: 'light takes many paths', answer: 'Multimode', explain: 'Light taking different paths arrives at slightly different times, which blurs the signal over distance.' },
    { id: 'f-sr', name: '10GBASE-SR', hint: 'short reach', answer: 'Multimode', explain: 'SR is short reach: 850 nm on multimode.' },
    { id: 'f-lr', name: '10GBASE-LR', hint: 'long reach', answer: 'Single-mode', explain: 'LR is long reach: 1310 nm on single-mode, 10 km.' },
    { id: 'f-emi', name: 'Immune to EMI', hint: 'light, not electricity', answer: 'Both', explain: 'All fiber carries light, so electrical interference can\'t affect it.' },
    { id: 'f-lc', name: 'Uses LC connectors', hint: 'small form factor', answer: 'Both', explain: 'LC (and SC) connectors are made for both types.' },
    { id: 'f-tap', name: 'Hard to tap without being noticed', hint: 'security', answer: 'Both', explain: 'Fiber doesn\'t radiate a signal, and tapping it usually causes measurable loss.' },
    { id: 'f-clad', name: '125 µm cladding', hint: 'around the core', answer: 'Both', explain: 'Both types have 125 µm cladding, which is why it\'s written 9/125 or 50/125.' },
  ];

  StudyData.add({
    id: 'fiber-optics',
    name: 'Fiber Optics',

    terms: [
      { term: 'Fiber optic cable', def: 'Glass (or plastic) strands that carry data as pulses of light.' },
      { term: 'Core', def: 'The centre of the fiber, where the light travels.' },
      { term: 'Cladding', def: 'Glass around the core that reflects light back in (total internal reflection). 125 µm across.' },
      { term: 'Single-mode fiber (SMF)', def: 'About 9 µm core: light takes one path. Lasers at 1310/1550 nm. Kilometers. Yellow jacket.' },
      { term: 'Multimode fiber (MMF)', def: '50 or 62.5 µm core: light takes many paths. LEDs/VCSELs at 850 nm. Hundreds of meters. Orange, aqua or lime jacket.' },
      { term: 'Modal dispersion', def: 'In multimode fiber, light on different paths arrives at different times, blurring pulses over distance.' },
      { term: 'OM grades', def: 'Multimode classes OM1 to OM5. Higher grades carry faster signals further.' },
      { term: 'OS1 / OS2', def: 'Single-mode classes. OS2 has lower loss for long outdoor runs.' },
      { term: 'VCSEL', def: 'Vertical-cavity surface-emitting laser: a cheap laser used with multimode fiber at 850 nm.' },
      { term: 'Attenuation', def: 'Signal loss over distance, measured in dB. Fiber loses far less than copper.' },
      { term: 'Fiber advantages', def: 'Long distance, huge bandwidth, immune to EMI, hard to tap, no electrical connection between buildings.' },
      { term: 'Fiber disadvantages', def: 'Costs more, more fragile (bend radius), needs special tools and skill to terminate.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'fiber',
      intro: 'Two fiber cables side by side. Press Next to compare how light travels in each, or use the buttons to explore.',
      start: { show: 'both' },
      overview: {
        title: 'Single-mode vs. multimode',
        facts: { 'Multimode': 'Wide core, many light paths, hundreds of meters', 'Single-mode': 'Thin core, one path, kilometers', 'Both': 'Light, not electricity: no EMI' },
      },
      steps: [
        {
          caption: 'A fiber is a glass **core** inside glass **cladding**. The cladding reflects light back into the core, so it travels along the cable even round gentle bends.',
          title: 'Core and cladding', state: { show: 'both', mark: 'core' },
          facts: { 'Cladding': '125 µm across, on both types', 'Written as': 'core/cladding, like 50/125 or 9/125', 'Signal': 'Pulses of light' },
        },
        {
          caption: '**Multimode** fiber has a wide core, **50 or 62.5 µm**. Light enters at many angles and bounces along **many paths** (modes).',
          title: 'Multimode fiber (MMF)', state: { show: 'mmf', mark: 'core' },
          facts: { 'Core': '50 µm (OM2–OM5) or 62.5 µm (OM1)', 'Jacket': 'Orange, aqua or lime green', 'Paths': 'Many' },
        },
        {
          caption: 'Multimode uses cheap light sources: **LEDs or VCSELs at 850 nm**. That keeps the transceivers inexpensive.',
          title: 'Multimode light sources', state: { show: 'mmf', mark: 'source' },
          facts: { 'Source': 'LED or VCSEL', 'Wavelength': '850 nm (some 1300 nm)', 'Cost': 'Lower' },
        },
        {
          caption: '**Single-mode** fiber has a tiny core, about **9 µm**. Light from a **laser** travels in essentially **one path**.',
          title: 'Single-mode fiber (SMF)', state: { show: 'smf', mark: 'source' },
          facts: { 'Core': 'About 9 µm', 'Source': 'Laser, 1310 or 1550 nm', 'Jacket': 'Yellow' },
        },
        {
          caption: 'Paths of different lengths make multimode pulses spread out (**modal dispersion**), so it reaches **hundreds of meters**. Single-mode has one path, so it reaches **kilometers**.',
          title: 'Distance', state: { show: 'both', mark: 'distance' },
          facts: { 'Multimode at 10G': '300 m (OM3), 400 m (OM4)', 'Single-mode at 10G': '10 km (LR), 40 km (ER)', 'Copper at 10G': '100 m (Cat 6a)' },
        },
        {
          caption: 'Both carry **light**, so **EMI can\'t disturb them**, they don\'t conduct electricity between buildings, and they\'re very hard to tap. The costs: price, fragility and harder termination.',
          title: 'Why fiber?', state: { show: 'both', mark: 'emi' },
          facts: { 'Pros': 'Distance, bandwidth, no EMI, security, electrical isolation', 'Cons': 'Cost, bend radius, skilled termination', 'Typical use': 'Backbones, between buildings, data centers' },
        },
      ],
      notes: [
        {
          title: 'Fiber grades',
          block: {
            type: 'table', caption: 'Fiber grades and typical distances', noun: 'grades', search: false,
            columns: [
              { key: 'grade', label: 'Grade' }, { key: 'core', label: 'Core' }, { key: 'jacket', label: 'Jacket colour' },
              { key: 'g1', label: '1 Gbps' }, { key: 'g10', label: '10 Gbps' }, { key: 'use', label: 'Notes' },
            ],
            rows: GRADES,
          },
        },
        {
          title: 'Choosing fiber',
          list: [
            'Inside a building or data center, up to a few hundred meters: **multimode** (OM3/OM4) is cheaper overall.',
            'Between buildings, across a campus or a city: **single-mode**.',
            'The transceivers at each end must match the fiber type and wavelength: an SR (multimode) optic won\'t work over single-mode, and vice versa.',
            'Fiber usually runs in **pairs**: one strand to send, one to receive. BiDi optics use two wavelengths on one strand.',
          ],
        },
      ],
      caveats: [
        'The distances are the IEEE figures for each standard. Real links depend on the number of connectors and splices, and the transceivers used.',
        'Jacket colours are a convention (TIA-598), not a guarantee: check the print on the cable.',
        'OM1 at 1 Gbps (1000BASE-SX) is 275 m; 220 m is sometimes quoted for the lowest-bandwidth OM1. For OM3 to OM5 at 1 Gbps, IEEE specifies 550 m; vendors often quote about 1 km.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'sort', label: 'Single or multi?', type: 'sort', intro: 'Does each fact describe single-mode, multimode, or both? 10 rounds.' },
        { id: 'match', label: 'OM grades', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: FACTS,
      deck: 'terms',
      complete: { quiz: 80 },
      sort: {
        rounds: 10,
        mix: 'even',
        noun: 'facts',
        question: 'Single-mode, multimode or both?',
        options: ['Single-mode', 'Multimode', 'Both'],
        name: (row) => row.name,
        hint: (row) => row.hint,
        answer: (row) => row.answer,
        explain: (row) => row.explain,
      },
      match: {
        roundSize: [5, 6],
        modes: [
          {
            id: 'grade', label: 'Grade → Details', items: GRADES,
            term: (row) => row.grade,
            answer: (row) => `${row.core}, ${row.jacket.toLowerCase()}, 10G: ${row.g10}`,
            say: (pair) => `${pair.row.grade}: ${pair.row.core} core, ${pair.row.jacket.toLowerCase()} jacket, ${pair.row.g10} at 10 Gbps`,
          },
        ],
      },
      quiz: [
        {
          q: 'Two buildings are 8 km apart. Which cabling should connect them?',
          choices: ['Single-mode fiber', 'OM4 multimode fiber', 'Cat 6a', 'RG-6 coax'], answer: 0,
          explain: 'Only single-mode reaches kilometers. Multimode tops out at hundreds of meters, copper at 100 m.',
        },
        {
          q: 'What is the core diameter of single-mode fiber?',
          choices: ['About 9 µm', '50 µm', '62.5 µm', '125 µm'], answer: 0,
          explain: '9 µm. 50 and 62.5 µm are multimode cores; 125 µm is the cladding on both.',
        },
        {
          q: 'Which light source is used with single-mode fiber?',
          choices: ['A laser at 1310 or 1550 nm', 'An LED at 850 nm', 'A VCSEL at 850 nm', 'An incandescent bulb'], answer: 0,
          explain: 'Single-mode needs a precise laser. LEDs and VCSELs at 850 nm are for multimode.',
        },
        {
          q: 'What limits the distance of multimode fiber?',
          choices: ['Modal dispersion', 'EMI', 'Crosstalk', 'The 100 m Ethernet rule'], answer: 0,
          explain: 'Light takes paths of different lengths and arrives spread out. Fiber isn\'t affected by EMI or crosstalk.',
        },
        {
          q: 'A fiber patch cable has an aqua jacket. What is it most likely to be?',
          choices: ['OM3 or OM4 multimode', 'Single-mode', 'OM1 multimode', 'Cat 6 copper'], answer: 0,
          explain: 'Aqua is OM3/OM4. Yellow is single-mode, orange OM1/OM2.',
        },
        {
          q: 'How far does 10GBASE-SR reach over OM4 fiber?',
          choices: ['400 m', '100 m', '10 km', '33 m'], answer: 0,
          explain: '300 m on OM3 and 400 m on OM4. 33 m is OM1.',
        },
        {
          q: 'Why might fiber be used between two buildings even if they\'re only 80 m apart?',
          choices: ['It doesn\'t conduct electricity, so there are no ground-potential or lightning problems', 'Copper can\'t go further than 50 m', 'Fiber is cheaper than copper', 'Copper needs a plenum jacket outdoors'], answer: 0,
          explain: 'Different buildings can have different ground potentials. Fiber isolates them electrically and isn\'t bothered by EMI.',
        },
        {
          q: 'Which is a disadvantage of fiber compared with copper?',
          choices: ['It costs more and needs special skills to terminate', 'It\'s affected by EMI', 'It can only reach 100 m', 'It\'s easy to tap'], answer: 0,
          explain: 'Fiber and its optics cost more, it has a minimum bend radius, and splicing or terminating takes training and tools.',
        },
        {
          q: 'A 10GBASE-LR transceiver is plugged into multimode fiber. What happens?',
          choices: ['It won\'t work reliably: LR is made for single-mode', 'It works at full distance', 'It works at 1 Gbps', 'It converts the fiber to single-mode'], answer: 0,
          explain: 'The optic must match the fiber. LR is 1310 nm for single-mode; SR is for multimode.',
        },
      ],
    },
  });
})();
