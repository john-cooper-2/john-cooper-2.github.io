// study/data/wifi-standards.js
// Topic 3.6: the 802.11 standards. Learn mode uses the 'diagram' view with the 'timeline' drawing
// (views-cabling.js). Each timeline item has a matching step (same order), so clicking an item
// jumps to its step.
(function () {
  'use strict';

  // Speeds are the standard's theoretical maximum; real throughput is far lower.
  const WIFI = [
    { id: 'w-b', std: '802.11b', name: '', year: 1999, bands: ['2.4'], mbps: 11, speed: '11 Mbps', tech: 'DSSS', width: '22 MHz' },
    { id: 'w-a', std: '802.11a', name: '', year: 1999, bands: ['5'], mbps: 54, speed: '54 Mbps', tech: 'OFDM', width: '20 MHz' },
    { id: 'w-g', std: '802.11g', name: '', year: 2003, bands: ['2.4'], mbps: 54, speed: '54 Mbps', tech: 'OFDM, backward compatible with b', width: '20 MHz' },
    { id: 'w-n', std: '802.11n', name: 'Wi-Fi 4', year: 2009, bands: ['2.4', '5'], mbps: 600, speed: '600 Mbps', tech: 'MIMO, up to 4 streams, channel bonding', width: '20, 40 MHz' },
    { id: 'w-ac', std: '802.11ac', name: 'Wi-Fi 5', year: 2013, bands: ['5'], mbps: 6933, speed: '6.9 Gbps', tech: 'Wider channels, 256-QAM, MU-MIMO (downlink, wave 2)', width: 'Up to 160 MHz' },
    { id: 'w-ax', std: '802.11ax', name: 'Wi-Fi 6', year: 2019, bands: ['2.4', '5'], mbps: 9608, speed: '9.6 Gbps', tech: 'OFDMA, uplink and downlink MU-MIMO, 1024-QAM, BSS colouring', width: 'Up to 160 MHz' },
    { id: 'w-6e', std: '802.11ax', name: 'Wi-Fi 6E', year: 2020, bands: ['2.4', '5', '6'], mbps: 9608, speed: '9.6 Gbps', tech: 'Wi-Fi 6 plus the new 6 GHz band', width: 'Up to 160 MHz' },
    { id: 'w-be', std: '802.11be', name: 'Wi-Fi 7', year: 2024, bands: ['2.4', '5', '6'], mbps: 46000, speed: '46 Gbps', tech: '320 MHz channels, 4096-QAM, multi-link operation (MLO)', width: 'Up to 320 MHz' },
  ];

  const bandText = (row) => row.bands.map((b) => `${b}`).join(' + ') + ' GHz';

  StudyData.add({
    id: 'wifi-standards',
    name: '802.11 Wi-Fi Standards',

    terms: [
      { term: '802.11b', def: '2.4 GHz, 11 Mbps (1999).' },
      { term: '802.11a', def: '5 GHz, 54 Mbps (1999).' },
      { term: '802.11g', def: '2.4 GHz, 54 Mbps (2003). Works with b devices.' },
      { term: '802.11n (Wi-Fi 4)', def: '2.4 and 5 GHz, up to 600 Mbps. Introduced MIMO and 40 MHz channels.' },
      { term: '802.11ac (Wi-Fi 5)', def: '5 GHz only, up to about 6.9 Gbps. Wider channels and downlink MU-MIMO.' },
      { term: '802.11ax (Wi-Fi 6)', def: '2.4 and 5 GHz, up to 9.6 Gbps. OFDMA for busy places.' },
      { term: 'Wi-Fi 6E', def: 'Wi-Fi 6 extended into the 6 GHz band.' },
      { term: '802.11be (Wi-Fi 7)', def: '2.4, 5 and 6 GHz, up to about 46 Gbps. 320 MHz channels and multi-link operation.' },
      { term: 'MIMO', def: 'Multiple input, multiple output: several antennas send several streams at once.' },
      { term: 'OFDMA', def: 'Splits a channel into small resource units so an AP can serve several clients in one transmission (Wi-Fi 6).' },
      { term: 'Backward compatibility', def: 'Newer standards still talk to older devices on the same band, but slow devices take more airtime.' },
      { term: 'Theoretical speed', def: 'The maximum under perfect conditions with every antenna and the widest channel. Real throughput is often half or less.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'timeline',
      intro: 'Every 802.11 standard, oldest first. Choose one, or press Next to go through them in order.',
      timeline: WIFI,
      start: { sel: -1 },
      overview: {
        title: 'Three bands, eight generations',
        facts: { '2.4 GHz': 'b, g, n, ax, be', '5 GHz': 'a, n, ac, ax, be', '6 GHz': 'Wi-Fi 6E and Wi-Fi 7' },
      },
      steps: WIFI.map((w, i) => ({
        title: `${w.std}${w.name ? ` (${w.name})` : ''}`,
        state: { sel: i },
        facts: { 'Year': `${w.year}`, 'Band': bandText(w), 'Top speed': w.speed, 'Channel width': w.width, 'Key technology': w.tech },
        caption: [
          '**802.11b**: the first Wi-Fi most people used. **2.4 GHz**, **11 Mbps**. Long range, but crowded with microwaves, Bluetooth and cordless phones.',
          '**802.11a** came out the same year on **5 GHz** at **54 Mbps**: faster and less crowded, but shorter range and pricier, so b won at home.',
          '**802.11g** brought **54 Mbps** to **2.4 GHz**, and still worked with b devices.',
          '**802.11n (Wi-Fi 4)** works on **both bands** and introduced **MIMO**: several antennas, several streams. Up to **600 Mbps**.',
          '**802.11ac (Wi-Fi 5)** is **5 GHz only**. Wider channels (80 and 160 MHz) and **MU-MIMO** to several clients at once: up to about **6.9 Gbps**.',
          '**802.11ax (Wi-Fi 6)** is built for busy places: **OFDMA** shares each transmission between clients. **2.4 and 5 GHz**, up to **9.6 Gbps**.',
          '**Wi-Fi 6E** is still 802.11ax, extended into the new **6 GHz** band: lots of clean spectrum, but shorter range.',
          '**802.11be (Wi-Fi 7)**: **320 MHz** channels and **multi-link operation**, using several bands at once. Up to about **46 Gbps**.',
        ][i],
      })),
      notes: [
        {
          title: 'The standards',
          block: {
            type: 'table', caption: '802.11 standards', noun: 'standards', search: false,
            columns: [
              { key: 'std', label: 'Standard' }, { key: 'name', label: 'Wi-Fi name' }, { key: 'year', label: 'Year' },
              { key: 'band', label: 'Bands' }, { key: 'speed', label: 'Top speed', sortBy: (row) => row.mbps }, { key: 'tech', label: 'What it added' },
            ],
            rows: WIFI.map((w) => Object.assign({}, w, { name: w.name || '—', band: bandText(w) })),
          },
        },
        {
          title: 'Remember',
          list: [
            '**5 GHz only**: 802.11a and 802.11ac. **2.4 GHz only**: 802.11b and g. **Both**: n and ax. **6 GHz**: 6E and Wi-Fi 7.',
            '**54 Mbps**: a and g. **11 Mbps**: b.',
            'Generation names: n = Wi-Fi 4, ac = Wi-Fi 5, ax = Wi-Fi 6 (and 6E), be = Wi-Fi 7.',
            'Speeds are theoretical maximums with every stream and the widest channel. A phone with two antennas gets a fraction.',
          ],
        },
      ],
      caveats: [
        'Years differ between sources by about a year: some give the year the standard was ratified, others when devices first shipped. 802.11ax was ratified in early 2021, though Wi-Fi 6 devices shipped in 2019.',
        '802.11ac speed: 6.9 Gbps assumes 8 streams at 160 MHz; 3.5 Gbps (4 streams) is also widely quoted.',
        '6 GHz availability depends on the country.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WIFI,
      deck: 'terms',
      complete: { quiz: 80 },
      match: {
        roundSize: [6, 8],
        modes: [
          {
            id: 'std-band', label: 'Standard → Band and speed',
            term: (row) => `${row.std}${row.name === 'Wi-Fi 6E' ? ' (6E)' : ''}`, answer: (row) => `${bandText(row)} · ${row.speed}`,
            say: (pair) => `${pair.term}: ${pair.answer}`,
          },
          {
            id: 'name-std', label: 'Wi-Fi name → Standard', items: WIFI.filter((w) => w.name),
            term: (row) => row.name, answer: (row) => row.std + (row.name === 'Wi-Fi 6E' ? ' in 6 GHz' : ''),
            say: (pair) => `${pair.term} is ${pair.answer}`,
          },
        ],
      },
      quiz: [
        {
          q: 'Which 802.11 standards work only in the 5 GHz band?',
          choices: ['802.11a and 802.11ac', '802.11b and 802.11g', '802.11n and 802.11ax', '802.11g and 802.11ac'], answer: 0,
          explain: 'a and ac are 5 GHz only. b and g are 2.4 GHz only; n and ax use both.',
        },
        {
          q: 'Which standard is Wi-Fi 6?',
          choices: ['802.11ax', '802.11ac', '802.11n', '802.11be'], answer: 0,
          explain: 'Wi-Fi 4 is n, Wi-Fi 5 is ac, Wi-Fi 6 is ax, Wi-Fi 7 is be.',
        },
        {
          q: 'What is the maximum speed of 802.11g?',
          choices: ['54 Mbps', '11 Mbps', '600 Mbps', '100 Mbps'], answer: 0,
          explain: '802.11g (and 802.11a) top out at 54 Mbps. 802.11b is 11 Mbps.',
        },
        {
          q: 'Which standard first introduced MIMO?',
          choices: ['802.11n', '802.11g', '802.11ac', '802.11a'], answer: 0,
          explain: '802.11n (Wi-Fi 4) introduced MIMO and 40 MHz channels.',
        },
        {
          q: 'What does Wi-Fi 6E add to Wi-Fi 6?',
          choices: ['The 6 GHz band', 'MU-MIMO', 'WPA3', 'The 2.4 GHz band'], answer: 0,
          explain: '6E is 802.11ax extended into 6 GHz. The E stands for extended.',
        },
        {
          q: 'A warehouse has hundreds of handheld scanners on one network. Which Wi-Fi 6 feature helps most with so many clients?',
          choices: ['OFDMA', 'DSSS', '22 MHz channels', 'WEP'], answer: 0,
          explain: 'OFDMA splits each transmission into resource units for several clients, cutting waiting time in busy networks.',
        },
        {
          q: 'An office still has 802.11b devices. Which band must the access points keep running for them?',
          choices: ['2.4 GHz', '5 GHz', '6 GHz', '60 GHz'], answer: 0,
          explain: '802.11b only ever worked at 2.4 GHz.',
        },
        {
          q: 'Which standard introduced 320 MHz channels and multi-link operation?',
          choices: ['802.11be (Wi-Fi 7)', '802.11ax (Wi-Fi 6)', '802.11ac (Wi-Fi 5)', '802.11n (Wi-Fi 4)'], answer: 0,
          explain: 'Wi-Fi 7 doubles the widest channel to 320 MHz (in 6 GHz) and can use several bands at once (MLO).',
        },
        {
          q: 'Which standard works in both 2.4 GHz and 5 GHz and tops out at 600 Mbps?',
          choices: ['802.11n', '802.11ac', '802.11g', '802.11a'], answer: 0,
          explain: '802.11n: dual band, up to 600 Mbps with four streams at 40 MHz.',
        },
      ],
    },
  });
})();
