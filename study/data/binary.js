// study/data/binary.js
// Binary. Learn mode uses the 'diagram' view with the 'bits' drawing (views-numbers.js) to convert
// between decimal and binary with place values. Practice has a conversion drill that makes new
// questions every time, the subnet-mask values to memorise, a quiz and flashcards.
(function () {
  'use strict';

  const bin8 = (n) => n.toString(2).padStart(8, '0');
  const spaced = (n) => `${bin8(n).slice(0, 4)} ${bin8(n).slice(4)}`;
  const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

  // Wrong answers that look right: the same number with one bit flipped, or a neighbour.
  function nearNumbers(n, count) {
    const out = new Set();
    for (let tries = 0; out.size < count && tries < 50; tries++) {
      const flip = n ^ (1 << rand(0, 7));
      const pick = Math.random() < 0.7 ? flip : Math.max(0, Math.min(255, n + rand(-3, 3)));
      if (pick !== n) out.add(pick);
    }
    return [...out];
  }

  // A fresh set of conversion questions each time the drill starts.
  function drill() {
    const qs = [];
    for (let i = 0; i < 6; i++) {
      const n = rand(1, 255);
      qs.push({
        q: `What is ${n} in binary?`,
        choices: [spaced(n), ...nearNumbers(n, 3).map(spaced)],
        answer: 0,
        explain: `${n} = ${[128, 64, 32, 16, 8, 4, 2, 1].filter((v) => n & v).join(' + ')}. Put a 1 under each of those place values: ${spaced(n)}.`,
      });
    }
    for (let i = 0; i < 6; i++) {
      const n = rand(1, 255);
      qs.push({
        q: `What is ${spaced(n)} in decimal?`,
        choices: [String(n), ...nearNumbers(n, 3).map(String)],
        answer: 0,
        explain: `Add the place values where there's a 1: ${[128, 64, 32, 16, 8, 4, 2, 1].filter((v) => n & v).join(' + ')} = ${n}.`,
      });
    }
    return qs;
  }

  // The values a subnet-mask octet can take: 1s from the left, then 0s.
  const MASKS = [128, 192, 224, 240, 248, 252, 254, 255].map((n, i) => ({
    id: `mask-${n}`, term: spaced(n), answer: String(n), ones: i + 1,
  }));

  StudyData.add({
    id: 'binary',
    name: 'Binary',

    terms: [
      { term: 'Binary (base 2)', def: 'A number system with two digits, 0 and 1. Each place is worth twice the place to its right.' },
      { term: 'Decimal (base 10)', def: 'The everyday number system, with digits 0 to 9. Each place is worth ten times the place to its right.' },
      { term: 'Place value', def: 'What a digit is worth because of where it sits. In a byte: 128, 64, 32, 16, 8, 4, 2, 1.' },
      { term: 'Decimal to binary', def: 'Go through the place values from 128 down. If the value fits into what\'s left, write 1 and subtract it; otherwise write 0.' },
      { term: 'Binary to decimal', def: 'Add up the place values of every bit that is 1.' },
      { term: 'Subnet mask octet', def: 'Always 1s from the left then 0s, so only nine values are possible: 0, 128, 192, 224, 240, 248, 252, 254 and 255.' },
      { term: 'Dotted decimal', def: 'How IPv4 addresses are written: each 8-bit octet as a decimal number, with dots between, like 192.168.1.10.' },
      { term: 'Prefix length (/24)', def: 'How many 1 bits a subnet mask has, counted from the left. /24 = 255.255.255.0.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'bits',
      presets: [
        { label: '10', value: 10 }, { label: '172', value: 172 }, { label: '192', value: 192 },
        { label: '200', value: 200 }, { label: '224', value: 224 }, { label: '255', value: 255 },
      ],
      intro: 'Binary uses place values that double. Press Play to convert numbers both ways, or type any number from 0 to 255 and watch the bits.',
      overview: {
        title: 'Place values',
        facts: { 'Byte': '128 64 32 16 8 4 2 1', 'Each place': 'Twice the one to its right' },
        text: 'Decimal places are 1, 10, 100. Binary places are 1, 2, 4, 8 and so on.',
      },
      start: { value: 0, sum: true },
      steps: [
        {
          caption: 'In decimal, **352** means 3 hundreds, 5 tens and 2 ones: each place is worth **10×** the one to its right. Binary works the same way, but each place is worth **2×**: 1, 2, 4, 8, 16, 32, 64, 128.',
          title: 'Same idea as decimal',
          facts: { 'Decimal places': '1000 100 10 1', 'Binary places': '128 64 32 16 8 4 2 1' },
          state: { value: 0, sum: true, highlight: [128, 64, 32, 16, 8, 4, 2, 1] },
        },
        {
          caption: '**Binary to decimal: add the 1s.** 0000 1010 has 1s under **8** and **2**, so it\'s 8 + 2 = **10**.',
          title: 'Binary → decimal',
          facts: { 'Binary': '0000 1010', 'Add': '8 + 2', 'Decimal': '10' },
          state: { value: 10, sum: true, highlight: [8, 2] },
        },
        {
          caption: '**Decimal to binary: subtract from the left.** 172: 128 fits (44 left), 64 doesn\'t, **32** fits (12 left), 16 doesn\'t, **8** fits (4 left), **4** fits (0 left). Result: **1010 1100**.',
          title: 'Decimal → binary: 172',
          facts: { 'Start': '172', '− 128': '44', '− 32': '12', '− 8': '4', '− 4': '0', 'Binary': '1010 1100' },
          state: { value: 172, sum: true, highlight: [128, 32, 8, 4] },
        },
        {
          caption: 'A **subnet mask** is 1s from the left, then 0s. Three 1s is 128 + 64 + 32 = **224**. So a mask octet can only be 0, 128, 192, 224, 240, 248, 252, 254 or 255: worth memorising.',
          title: 'Subnet mask octets',
          facts: { '1110 0000': '224', '1111 1100': '252', '1111 1111': '255' },
          state: { value: 224, sum: true },
        },
        {
          caption: '**255.255.255.0** in binary is 24 ones then 8 zeros. Counting the 1s gives the **prefix length**: /24. The 1s mark the **network** part of an address; the 0s mark the part for hosts.',
          title: '/24 = 255.255.255.0',
          facts: { 'Mask': '255.255.255.0', 'Binary': '11111111.11111111.11111111.00000000', 'Prefix': '/24' },
          state: { value: 255, sum: true },
        },
        {
          caption: 'Quick checks: an **odd** number always ends in 1 (the 1 bit is on). Any value of **128 or more** starts with 1. And 255 is all 1s, so 254 is all 1s except the last bit.',
          title: 'Shortcuts',
          facts: { 'Odd number': 'Last bit is 1', '≥ 128': 'First bit is 1', '255': '1111 1111' },
          state: { value: 254, sum: true, highlight: [1, 128] },
        },
      ],
      notes: [
        {
          title: 'Converting by hand',
          list: [
            '**Binary → decimal:** write 128 64 32 16 8 4 2 1 over the bits, then add the values that have a 1 under them.',
            '**Decimal → binary:** start at 128. If it fits into your number, write 1 and subtract it; if not, write 0. Move to the next place and repeat until you reach 1.',
            'Check your answer by converting it back.',
          ],
        },
        {
          title: 'The subnet mask values',
          text: 'A mask octet is always some 1s followed by 0s, so there are only nine values. Knowing them by heart makes [subnetting](#ip-address) much faster.',
          block: {
            type: 'table',
            caption: 'Every possible subnet mask octet',
            noun: 'values',
            search: false,
            columns: [
              { key: 'ones', label: '1 bits', sortBy: (r) => r.ones },
              { key: 'bin', label: 'Binary' },
              { key: 'dec', label: 'Decimal', sortBy: (r) => r.ones },
            ],
            rows: [{ id: 'm0', ones: 0, bin: '0000 0000', dec: '0' }].concat(MASKS.map((m) => ({ id: m.id, ones: m.ones, bin: m.term, dec: m.answer }))),
          },
        },
        {
          title: 'Where binary shows up in networking',
          list: [
            '**Subnet masks and prefix lengths:** /26 means 26 network bits; the mask is 255.255.255.192. See [Longest Prefix Match](#longest-prefix).',
            '**Which addresses are on the same network:** a device compares the network bits of two addresses.',
            '**Flags in headers:** TCP\'s SYN, ACK and FIN are single bits that are on or off. See [TCP](#tcp).',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Mask values climb by halving what\'s added: +128, +64, +32, +16, +8, +4, +2, +1 → 128, 192, 224, 240, 248, 252, 254, 255.',
            'Every 1 bit you add to a mask halves the number of hosts the network can hold.',
          ],
        },
      ],
      caveats: [
        'The drawing shows one byte. Bigger binary numbers work the same way: the place values just keep doubling (256, 512, 1024 and so on).',
      ],
    },

    practice: {
      tabs: [
        { id: 'drill', label: 'Conversion drill', type: 'quiz', source: 'drill', intro: '12 conversions, new numbers every time. Use the 128 64 32 16 8 4 2 1 method.' },
        { id: 'masks', label: 'Mask values', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: MASKS,
      deck: 'terms',
      drill,
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'mask-values', label: 'Binary → Decimal', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term} is ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'What is 1100 0000 in decimal?', choices: ['192', '128', '224', '96'], answer: 0, explain: '128 + 64 = 192.' },
        { q: 'What is 255 in binary?', choices: ['1111 1111', '1000 0000', '1111 1110', '0111 1111'], answer: 0, explain: 'Every bit on: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.' },
        { q: 'What is 10 in binary?', choices: ['0000 1010', '0000 1100', '0001 0000', '0000 0101'], answer: 0, explain: '8 + 2 = 10, so the bits worth 8 and 2 are on.' },
        { q: 'Which of these can NOT be an octet of a subnet mask?', choices: ['200', '252', '224', '128'], answer: 0, explain: '200 is 1100 1000: the 1s aren\'t all on the left. Mask octets can only be 0, 128, 192, 224, 240, 248, 252, 254 or 255.' },
        { q: 'A subnet mask is /26. What is its last octet?', choices: ['192', '224', '128', '252'], answer: 0, explain: '/24 fills three octets with 1s; 2 more 1s in the last octet = 128 + 64 = 192. So /26 = 255.255.255.192.' },
        { q: 'What is the subnet mask 255.255.255.240 as a prefix length?', choices: ['/28', '/24', '/26', '/30'], answer: 0, explain: '240 is 1111 0000, four 1s. 24 + 4 = 28.' },
        { q: 'What is 0111 1111 in decimal?', choices: ['127', '128', '255', '63'], answer: 0, explain: 'Everything except the 128 bit: 255 − 128 = 127.' },
        { q: 'Without converting fully: is 1010 1011 odd or even?', choices: ['Odd: the last bit (worth 1) is on', 'Even: it has an even number of 1s', 'Odd: the first bit is on', 'It can\'t be told without converting'], answer: 0, explain: 'Only the 1 bit is odd, so a number is odd exactly when its last bit is 1. (1010 1011 = 171.)' },
        { q: 'Each place in a binary number is worth how much compared with the place to its right?', choices: ['Twice as much', 'Ten times as much', 'Eight times as much', 'The same'], answer: 0, explain: 'Base 2: each place doubles. In decimal, each place is ten times the one on its right.' },
        { q: 'What is 172 in binary?', choices: ['1010 1100', '1011 0100', '1010 1010', '1100 1010'], answer: 0, explain: '172 = 128 + 32 + 8 + 4, so 1010 1100.' },
        { q: 'How many 1 bits are in 255.255.255.0?', choices: ['24', '8', '32', '16'], answer: 0, explain: 'Three octets of 255, each with eight 1s: 24. That\'s why it\'s written /24.' },
      ],
    },
  });
})();
