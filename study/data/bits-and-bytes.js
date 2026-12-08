// study/data/bits-and-bytes.js
// Bits and bytes. Learn mode uses the 'diagram' view with the 'bits' drawing (views-numbers.js):
// eight switches that start as one bit and grow into a byte. Practice: quiz, matching (things a
// network sends, and their sizes) and flashcards.
(function () {
  'use strict';

  // Things a network stores or sends, and how big they are. Used by the matching game.
  const SIZES = [
    { id: 'sz-bit', term: '1 bit', answer: '2 values: 0 or 1' },
    { id: 'sz-nibble', term: 'Nibble (4 bits)', answer: '16 values: one hex digit' },
    { id: 'sz-byte', term: 'Byte (8 bits)', answer: '256 values: 0 to 255' },
    { id: 'sz-ipv4', term: 'IPv4 address', answer: '32 bits (4 bytes)' },
    { id: 'sz-mac', term: 'MAC address', answer: '48 bits (6 bytes)' },
    { id: 'sz-ipv6', term: 'IPv6 address', answer: '128 bits (16 bytes)' },
    { id: 'sz-port', term: 'TCP or UDP port number', answer: '16 bits (0 to 65535)' },
    { id: 'sz-ascii', term: 'One ASCII character', answer: '1 byte (7 bits used)' },
    { id: 'sz-octet', term: 'Octet', answer: 'Networking\'s name for exactly 8 bits' },
  ];

  StudyData.add({
    id: 'bits-and-bytes',
    name: 'Bits & Bytes',

    terms: [
      { term: 'Bit', def: 'A binary digit: the smallest unit of data, either 0 or 1. Short for "binary digit".' },
      { term: 'Byte', def: '8 bits. Can hold 256 different values, 0 to 255. Storage and file sizes are counted in bytes.' },
      { term: 'Nibble', def: '4 bits, half a byte. Holds 16 values, so one hex digit is exactly one nibble.' },
      { term: 'Octet', def: 'Exactly 8 bits. Networking uses "octet" for each 8-bit part of an IPv4 address, like the 192 in 192.168.1.10.' },
      { term: 'Binary', def: 'Counting with only two digits, 0 and 1. Computers use it because a circuit is either off or on.' },
      { term: 'Most significant bit (MSB)', def: 'The leftmost bit, worth the most: 128 in a byte.' },
      { term: 'Least significant bit (LSB)', def: 'The rightmost bit, worth 1.' },
      { term: '2ⁿ rule', def: 'n bits can make 2 to the power n different values: 8 bits make 2⁸ = 256.' },
      { term: 'b vs B', def: 'Lowercase b is bits, uppercase B is bytes. Network speeds use bits (Mbps); file sizes use bytes (MB).' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'bits',
      presets: [
        { label: '0', value: 0 }, { label: '1', value: 1 }, { label: '127', value: 127 },
        { label: '128', value: 128 }, { label: '255', value: 255 },
      ],
      intro: 'Every piece of data, from a web page to a phone call, travels as bits. Press Play to build a byte one bit at a time, or click the bits yourself.',
      overview: {
        title: 'One byte, eight switches',
        facts: { 'A bit': '0 or 1', 'A byte': '8 bits', 'Values in a byte': '256 (0 to 255)' },
        text: 'Each switch is one bit. Turn them on and off to see what a byte can hold.',
      },
      start: { value: 0, width: 8 },
      steps: [
        {
          caption: 'A **bit** is a single switch: **0** (off) or **1** (on). On a copper cable it\'s a voltage, on fiber a pulse of light, on Wi-Fi a change in a radio wave. One bit can only say two things: yes or no.',
          title: 'One bit',
          facts: { 'Values': '2', 'Range': '0 or 1' },
          state: { value: 1, width: 1 },
        },
        {
          caption: 'Two bits give **4** combinations: 00, 01, 10 and 11. Each extra bit **doubles** the number of values, because every old combination can now end in a 0 or a 1.',
          title: 'Two bits',
          facts: { 'Values': '4 (2²)', 'Range': '0 to 3' },
          state: { value: 3, width: 2 },
        },
        {
          caption: 'Four bits is a **nibble**: 2⁴ = **16** values, 0 to 15. That\'s exactly one hexadecimal digit (0 to F), which is why hex is so handy for writing bits down.',
          title: 'A nibble: 4 bits',
          facts: { 'Values': '16 (2⁴)', 'Range': '0 to 15', 'Written as': 'One hex digit' },
          state: { value: 15, width: 4 },
        },
        {
          caption: 'Eight bits is a **byte**: 2⁸ = **256** values, 0 to 255. Each bit has a **place value**, doubling from right to left: 1, 2, 4, 8, 16, 32, 64, 128. Add up the ones that are on.',
          title: 'A byte: 8 bits',
          facts: { 'Values': '256 (2⁸)', 'Range': '0 to 255', 'Place values': '128 64 32 16 8 4 2 1' },
          state: { value: 255, width: 8, sum: true },
        },
        {
          caption: 'The **leftmost** bit is the **most significant bit** (MSB), worth 128. The **rightmost** is the **least significant bit** (LSB), worth 1. Turning on only the MSB gives 128; everything except it gives 127.',
          title: 'MSB and LSB',
          facts: { 'MSB': 'Leftmost, worth 128', 'LSB': 'Rightmost, worth 1' },
          state: { value: 128, width: 8, sum: true, highlight: [128, 1] },
        },
        {
          caption: 'In networking a byte is often called an **octet**: exactly 8 bits. An IPv4 address is four octets, so each part (like the **192** in 192.168.1.10) can only be **0 to 255**. Here\'s 192: 128 + 64.',
          title: 'Octets in an IP address',
          facts: { 'IPv4 address': '4 octets = 32 bits', 'Each octet': '0 to 255', 'This octet': '192 = 128 + 64' },
          state: { value: 192, width: 8, sum: true },
        },
      ],
      notes: [
        {
          title: 'Why computers count in bits',
          text: [
            'A computer is built from billions of tiny switches that are either **off or on**. Two states map neatly onto two digits, **0 and 1**, so everything is stored and sent as bits: text, pictures, addresses and the network headers that carry them.',
            'On the wire, a bit becomes something physical: a voltage on [copper](#copper-cabling), a flash of light in [fiber](#fiber-optics), or a change in a radio signal on [Wi-Fi](#wifi-standards).',
          ],
        },
        {
          title: 'The doubling rule',
          text: 'Every extra bit doubles how many values you can make. Memorise the top line; the rest follows.',
          block: {
            type: 'table',
            caption: 'Bits and how many values they can hold',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'bits', label: 'Bits', sortBy: (r) => r.n },
              { key: 'values', label: 'Values', sortBy: (r) => r.n },
              { key: 'where', label: 'Where you meet it' },
            ],
            rows: [
              { id: 'b1', n: 1, bits: '1', values: '2', where: 'A single flag, such as a TCP SYN bit' },
              { id: 'b4', n: 4, bits: '4', values: '16', where: 'One hex digit' },
              { id: 'b8', n: 8, bits: '8', values: '256', where: 'One byte; one octet of an IPv4 address' },
              { id: 'b16', n: 16, bits: '16', values: '65,536', where: 'Port numbers (0 to 65535)' },
              { id: 'b32', n: 32, bits: '32', values: 'about 4.3 billion', where: 'IPv4 addresses' },
              { id: 'b48', n: 48, bits: '48', values: 'about 281 trillion', where: 'MAC addresses' },
              { id: 'b128', n: 128, bits: '128', values: 'about 3.4 × 10³⁸', where: 'IPv6 addresses' },
            ],
          },
        },
        {
          title: 'Bits or bytes? Watch the b',
          list: [
            '**Lowercase b = bits.** Network speeds: 100 Mbps, 1 Gbps.',
            '**Uppercase B = bytes.** File and storage sizes: 500 MB, 2 TB.',
            'To turn a speed in bits into bytes, **divide by 8**: a 100 Mbps link moves at most 12.5 MB per second. More in [Data Units](#data-units).',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'A nibble is a small bite of a byte: half of it, 4 bits.',
            'The place values of a byte, left to right: 128, 64, 32, 16, 8, 4, 2, 1. Say them out loud until they\'re automatic: they come up in every subnetting question.',
            'Highest value with n bits = 2ⁿ − 1, because counting starts at 0. A byte tops out at 255, not 256.',
          ],
        },
      ],
      caveats: [
        'A byte has been 8 bits on practically every computer for decades, but very old machines used other sizes. That\'s why networking standards say **octet** when they need exactly 8 bits.',
        'An ASCII character only needs 7 bits, but it\'s stored in a full byte. Characters outside basic English, such as emoji, take 2 to 4 bytes in UTF-8.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: SIZES,
      deck: 'terms',
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'sizes', label: 'Thing → Size', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'How many bits are in a byte?', choices: ['8', '4', '16', '10'], answer: 0, explain: 'A byte is 8 bits. 4 bits is a nibble.' },
        { q: 'How many different values can one byte hold?', choices: ['256', '255', '128', '512'], answer: 0, explain: '2⁸ = 256 values. They run from 0 to 255, which is why 255 is the highest, but there are 256 of them.' },
        { q: 'What is the largest number one octet of an IPv4 address can hold?', choices: ['255', '256', '128', '999'], answer: 0, explain: 'An octet is 8 bits, so 0 to 255. An address like 192.168.1.300 is invalid.' },
        { q: 'How many bits are in a nibble?', choices: ['4', '2', '8', '16'], answer: 0, explain: 'A nibble is half a byte: 4 bits, which is one hex digit.' },
        { q: 'How many bits long is an IPv4 address?', choices: ['32', '48', '64', '128'], answer: 0, explain: 'Four octets × 8 bits = 32 bits. MAC addresses are 48 bits; IPv6 is 128.' },
        { q: 'A MAC address is 48 bits. How many bytes is that?', choices: ['6', '4', '8', '12'], answer: 0, explain: '48 ÷ 8 = 6 bytes, written as six pairs of hex digits like 00:1A:2B:3C:4D:5E.' },
        { q: 'How many values can 5 bits represent?', choices: ['32', '25', '10', '16'], answer: 0, explain: '2⁵ = 32. Each extra bit doubles the count: 2, 4, 8, 16, 32.' },
        { q: 'What does the lowercase b in "Mbps" stand for?', choices: ['Bits', 'Bytes', 'Binary', 'Blocks'], answer: 0, explain: 'Lowercase b is bits. Network speeds are measured in bits per second; file sizes use uppercase B for bytes.' },
        { q: 'In the byte 1000 0000, which bit is on?', choices: ['The most significant bit, worth 128', 'The least significant bit, worth 1', 'The bit worth 8', 'None: it equals 0'], answer: 0, explain: 'The leftmost bit is the MSB, worth 128. So 1000 0000 is 128.' },
        { q: 'Port numbers are 16 bits. What is the highest port number?', choices: ['65535', '65536', '1023', '49151'], answer: 0, explain: '2¹⁶ = 65,536 values, from 0 to 65535.' },
        { q: 'Why is binary used inside computers and on networks?', choices: ['Circuits and signals have two easy-to-tell-apart states, off and on', 'It uses less electricity than decimal on the wire', 'It was required by the OSI model', 'It makes data encrypted'], answer: 0, explain: 'Two states (voltage or none, light or none) are simple and reliable to detect, so data is stored and sent as bits.' },
        { q: 'How many bits does it take to count from 0 to 15?', choices: ['4', '3', '5', '15'], answer: 0, explain: '4 bits make 16 values, 0 to 15. 3 bits only reach 7.' },
      ],
    },
  });
})();
