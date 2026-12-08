// study/data/hexadecimal.js
// Hexadecimal. Learn mode uses the 'diagram' view with the 'bits' drawing (views-numbers.js),
// split into two nibbles so each half shows its hex digit. Practice: a hex conversion drill with
// new numbers every time, digit matching, a quiz and flashcards.
(function () {
  'use strict';

  const HEX = '0123456789ABCDEF';
  const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const hex2 = (n) => n.toString(16).toUpperCase().padStart(2, '0');
  const nib = (n) => n.toString(2).padStart(4, '0');

  function near(n, count) {
    const out = new Set();
    for (let t = 0; out.size < count && t < 50; t++) {
      const pick = Math.random() < 0.5 ? n ^ (1 << rand(0, 7)) : (n + rand(-20, 20) + 256) % 256;
      if (pick !== n) out.add(pick);
    }
    return [...out];
  }
  // Swapping the two digits is the classic mistake, so it's always one of the wrong answers.
  const swapped = (n) => ((n & 15) << 4) | (n >> 4);

  function drill() {
    const qs = [];
    for (let i = 0; i < 4; i++) {
      const n = rand(16, 255);
      const wrong = [swapped(n), ...near(n, 4)].filter((x, j, a) => x !== n && a.indexOf(x) === j).slice(0, 3);
      qs.push({ q: `What is 0x${hex2(n)} in decimal?`, choices: [String(n), ...wrong.map(String)], answer: 0,
        explain: `${hex2(n)[0]} × 16 + ${hex2(n)[1]} = ${n >> 4} × 16 + ${n & 15} = ${n}.` });
    }
    for (let i = 0; i < 4; i++) {
      const n = rand(16, 255);
      const wrong = [swapped(n), ...near(n, 4)].filter((x, j, a) => x !== n && a.indexOf(x) === j).slice(0, 3);
      qs.push({ q: `What is ${n} in hex?`, choices: [hex2(n), ...wrong.map(hex2)], answer: 0,
        explain: `${n} ÷ 16 = ${n >> 4} remainder ${n & 15}, so the digits are ${HEX[n >> 4]} and ${HEX[n & 15]}: ${hex2(n)}.` });
    }
    for (let i = 0; i < 4; i++) {
      const n = rand(0, 255);
      const wrong = near(n, 3);
      qs.push({ q: `What is ${nib(n >> 4)} ${nib(n & 15)} in hex?`, choices: [hex2(n), ...wrong.map(hex2)], answer: 0,
        explain: `Each group of 4 bits is one hex digit: ${nib(n >> 4)} = ${HEX[n >> 4]}, ${nib(n & 15)} = ${HEX[n & 15]}.` });
    }
    return qs;
  }

  // Hex digit → binary nibble, for the matching game. The letters are where people slip.
  const DIGITS = [...HEX].map((d, i) => ({ id: `hex-${d}`, term: d, answer: `${nib(i)} (${i})` }));

  StudyData.add({
    id: 'hexadecimal',
    name: 'Hexadecimal',

    terms: [
      { term: 'Hexadecimal (base 16)', def: 'A number system with 16 digits: 0–9, then A–F for ten to fifteen.' },
      { term: 'Hex digit', def: 'One of 0123456789ABCDEF. Each stands for exactly 4 bits (a nibble).' },
      { term: '0x prefix', def: 'Marks a number as hex: 0x1A is 26 in decimal. Also written 1Ah or #1A.' },
      { term: 'Nibble', def: '4 bits. One hex digit. Two hex digits make a byte.' },
      { term: 'MAC address', def: '48 bits written as 12 hex digits, in pairs: 00:1A:2B:3C:4D:5E.' },
      { term: 'IPv6 address', def: '128 bits written as 32 hex digits in eight groups of four: 2001:0db8:0000:0000:0000:0000:0000:0001.' },
      { term: 'Hex to decimal', def: 'Multiply the left digit by 16 and add the right digit: 0xC8 = 12 × 16 + 8 = 200.' },
      { term: 'Hex to binary', def: 'Swap each hex digit for its 4 bits: 0xC8 = 1100 1000.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'bits',
      presets: [
        { label: '0x0A', value: 10 }, { label: '0x1F', value: 31 }, { label: '0x7F', value: 127 },
        { label: '0xC8', value: 200 }, { label: '0xFF', value: 255 },
      ],
      intro: 'Hex is a short way to write bits: every 4 bits become one digit. Press Play, or type a value like 0xC8 and watch each half of the byte turn into a hex digit.',
      overview: {
        title: 'One byte, two hex digits',
        facts: { 'Digits': '0–9, A–F', 'One digit': '4 bits', 'One byte': '2 hex digits (00 to FF)' },
      },
      start: { value: 0, nibbles: true },
      steps: [
        {
          caption: 'Hex has **16 digits**. After 9 it carries on with letters: **A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**. Four bits also make exactly 16 values, so one hex digit = **one nibble**.',
          title: 'Sixteen digits',
          facts: { 'A': '10 = 1010', 'B': '11 = 1011', 'C': '12 = 1100', 'D': '13 = 1101', 'E': '14 = 1110', 'F': '15 = 1111' },
          state: { value: 15, nibbles: true },
        },
        {
          caption: 'Split a byte into two halves and write each half as a hex digit. **1100 1000**: 1100 is **C**, 1000 is **8**, so the byte is **0xC8**. No arithmetic needed, just a lookup.',
          title: 'Bits → hex: split into nibbles',
          facts: { 'Binary': '1100 1000', 'High nibble': '1100 = C', 'Low nibble': '1000 = 8', 'Hex': 'C8' },
          state: { value: 200, nibbles: true },
        },
        {
          caption: 'Hex to decimal: the left digit counts **sixteens**, the right digit counts ones. 0xC8 = 12 × 16 + 8 = **200**.',
          title: 'Hex → decimal',
          facts: { 'Hex': 'C8', 'C × 16': '12 × 16 = 192', '+ 8': '200' },
          state: { value: 200, nibbles: true, sum: true },
        },
        {
          caption: 'Decimal to hex: divide by 16. **172** ÷ 16 = 10 remainder 12, so the digits are **A** and **C**: 0xAC. Check it in binary: 1010 1100.',
          title: 'Decimal → hex',
          facts: { '172 ÷ 16': '10 r 12', 'Digits': 'A, C', 'Hex': 'AC' },
          state: { value: 172, nibbles: true },
        },
        {
          caption: '**0xFF** is 1111 1111 = 255, the largest byte. **0x00** is 0. A byte is always two hex digits, so a 48-bit [MAC address](#mac-address) is 12 digits: `00:1A:2B:3C:4D:5E`.',
          title: 'Where you see hex: MAC addresses',
          facts: { 'FF': '255', 'MAC address': '6 bytes = 12 hex digits', 'Broadcast MAC': 'FF:FF:FF:FF:FF:FF' },
          state: { value: 255, nibbles: true },
        },
        {
          caption: '**IPv6** addresses are 128 bits: 32 hex digits in eight groups of four, like `2001:db8::1`. Hex keeps them readable; in binary that address would be 128 ones and zeros.',
          title: 'Where you see hex: IPv6',
          facts: { 'IPv6': '128 bits = 32 hex digits', 'Groups': '8 × 4 digits', 'Example': '2001:db8::1' },
          state: { value: 0x20, nibbles: true },
        },
      ],
      notes: [
        {
          title: 'Why networking uses hex',
          text: [
            'Hex is a compact way to write binary: **one hex digit = 4 bits**, **two = a byte**. Converting is a lookup, not arithmetic, so engineers use it wherever raw bits need writing down.',
            'You\'ll see it in [MAC addresses](#mac-address), IPv6 addresses, packet captures, colour codes on web pages (#FF8800) and memory addresses in error messages.',
          ],
        },
        {
          title: 'The 16 digits',
          block: {
            type: 'table',
            caption: 'Hex digits with their decimal and binary values',
            noun: 'digits',
            search: false,
            columns: [
              { key: 'hex', label: 'Hex' },
              { key: 'dec', label: 'Decimal', sortBy: (r) => r.n },
              { key: 'bin', label: 'Binary' },
            ],
            rows: [...HEX].map((d, i) => ({ id: `row-${d}`, n: i, hex: d, dec: String(i), bin: nib(i) })),
          },
        },
        {
          title: 'How hex is written',
          list: [
            '`0x1A`: the usual prefix in programming and documentation.',
            '`1Ah`: a trailing h, common in older documentation.',
            '`#1A2B3C`: colours in web pages.',
            'Case doesn\'t matter: `0xff` and `0xFF` are the same number. MAC addresses are often written in lowercase.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'A is 10, and the letters count up from there: so F is 15.',
            'Nibbles worth learning: 8 = 1000, A = 1010, C = 1100, F = 1111.',
            'Two digits, two halves: hex never needs carrying between the two digits of a byte.',
          ],
        },
      ],
      caveats: [
        'IPv6 addresses are usually written shortened: leading zeros in a group can be dropped, and one run of all-zero groups can be replaced with `::`. So 2001:0db8:0000:0000:0000:0000:0000:0001 becomes 2001:db8::1.',
      ],
    },

    practice: {
      tabs: [
        { id: 'drill', label: 'Conversion drill', type: 'quiz', source: 'drill', intro: '12 conversions between hex, decimal and binary, with new numbers every time.' },
        { id: 'digits', label: 'Hex digits', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: DIGITS,
      deck: 'terms',
      drill,
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'hex-bin', label: 'Hex digit → Binary', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term} is ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'How many bits does one hex digit represent?', choices: ['4', '8', '2', '16'], answer: 0, explain: '16 values need 4 bits (2⁴ = 16). Two hex digits make a byte.' },
        { q: 'What is the decimal value of hex F?', choices: ['15', '16', '14', '10'], answer: 0, explain: 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.' },
        { q: 'What is 0xFF in decimal?', choices: ['255', '256', '240', '15'], answer: 0, explain: '15 × 16 + 15 = 255. It\'s 1111 1111, a full byte.' },
        { q: 'How many hex digits are in a MAC address?', choices: ['12', '6', '8', '32'], answer: 0, explain: 'A MAC address is 48 bits = 6 bytes = 12 hex digits, usually written as six pairs.' },
        { q: 'Which of these is a valid hex number?', choices: ['3E8', '3G8', '1Z', 'H7'], answer: 0, explain: 'Hex only uses 0–9 and A–F. G, Z and H aren\'t hex digits. (3E8 = 1000.)' },
        { q: 'What is 1010 0011 in hex?', choices: ['A3', '3A', 'A6', '163'], answer: 0, explain: '1010 = A, 0011 = 3. The left nibble gives the left digit.' },
        { q: 'What is the MAC broadcast address?', choices: ['FF:FF:FF:FF:FF:FF', '00:00:00:00:00:00', '255.255.255.255', '01:00:5E:00:00:00'], answer: 0, explain: 'All 48 bits set to 1 is FF:FF:FF:FF:FF:FF. 255.255.255.255 is the IPv4 broadcast, not a MAC address.' },
        { q: 'How many hex digits does a full IPv6 address have?', choices: ['32', '16', '12', '128'], answer: 0, explain: '128 bits ÷ 4 bits per digit = 32 digits, in eight groups of four.' },
        { q: 'What does the 0x in 0x1A mean?', choices: ['The number is written in hex', 'It\'s a negative number', 'It\'s a memory address', 'Multiply by zero'], answer: 0, explain: '0x is a prefix that marks a hex number. 0x1A = 26.' },
        { q: 'What is 0x10 in decimal?', choices: ['16', '10', '2', '160'], answer: 0, explain: '1 × 16 + 0 = 16. The left digit counts sixteens, not tens.' },
        { q: 'Why is hex used to write MAC and IPv6 addresses?', choices: ['Each digit maps to exactly 4 bits, so it\'s a short, exact way to write binary', 'It encrypts the address', 'Network cards can only read hex', 'It\'s required for routing'], answer: 0, explain: 'Hex is just notation: a compact, readable way to write long binary values.' },
      ],
    },
  });
})();
