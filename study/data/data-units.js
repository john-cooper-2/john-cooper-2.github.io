// study/data/data-units.js
// Data units. Learn mode uses the 'diagram' view with the 'units' drawing (views-numbers.js): the
// ladder from bit to terabyte in decimal (1000) and binary (1024), with a converter. Practice:
// quiz (with conversions), unit matching and flashcards.
(function () {
  'use strict';

  const PAIRS = [
    { id: 'u-byte', term: '1 byte', answer: '8 bits' },
    { id: 'u-kb', term: '1 KB (kilobyte)', answer: '1,000 bytes' },
    { id: 'u-mb', term: '1 MB (megabyte)', answer: '1,000 KB' },
    { id: 'u-gb', term: '1 GB (gigabyte)', answer: '1,000 MB' },
    { id: 'u-tb', term: '1 TB (terabyte)', answer: '1,000 GB' },
    { id: 'u-kib', term: '1 KiB (kibibyte)', answer: '1,024 bytes' },
    { id: 'u-mib', term: '1 MiB (mebibyte)', answer: '1,024 KiB' },
    { id: 'u-gib', term: '1 GiB (gibibyte)', answer: '1,024 MiB' },
    { id: 'u-mbps', term: 'Mbps', answer: 'Megabits per second' },
    { id: 'u-mbs', term: 'MB/s', answer: 'Megabytes per second' },
  ];

  StudyData.add({
    id: 'data-units',
    name: 'Data Units',

    terms: [
      { term: 'Kilobyte (KB)', def: '1,000 bytes in the decimal (SI) system used by drive makers and networking.' },
      { term: 'Kibibyte (KiB)', def: '1,024 bytes (2¹⁰). The binary unit. Windows shows KiB but labels it "KB".' },
      { term: 'Megabyte (MB)', def: '1,000 KB = 1,000,000 bytes.' },
      { term: 'Gigabyte (GB)', def: '1,000 MB = 1,000,000,000 bytes.' },
      { term: 'Terabyte (TB)', def: '1,000 GB = 10¹² bytes.' },
      { term: 'Mbps', def: 'Megabits per second: 1,000,000 bits each second. How network speeds are sold.' },
      { term: 'MB/s', def: 'Megabytes per second. How download windows usually show speed. 1 MB/s = 8 Mbps.' },
      { term: 'Gbps', def: 'Gigabits per second: 1,000 Mbps. Gigabit Ethernet is 1 Gbps.' },
      { term: 'SI prefixes', def: 'kilo, mega, giga, tera: powers of 1,000. Networking speeds always use these.' },
      { term: 'IEC prefixes', def: 'kibi, mebi, gibi, tebi (KiB, MiB, GiB, TiB): powers of 1,024, for when exact binary sizes matter.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'units',
      intro: 'Bits, bytes and their bigger units, side by side. Press Play for the key rules, or type any amount into the converter.',
      overview: {
        title: 'The ladder',
        facts: { 'bit → byte': '× 8', 'Each step up': '× 1,000 (or × 1,024)', 'Speeds': 'bits per second', 'Sizes': 'bytes' },
      },
      start: { amount: 1, unit: 'GB', base: 1000 },
      steps: [
        {
          caption: 'The ladder starts with the **bit**. **8 bits = 1 byte**. After that, each step up is about a thousand times bigger: kilobyte, megabyte, gigabyte, terabyte.',
          title: 'Bit to byte',
          facts: { '1 byte': '8 bits', '1 bit': '1/8 of a byte' },
          state: { amount: 1, unit: 'B', base: 1000, highlight: 'B' },
        },
        {
          caption: 'In the **decimal** (SI) system, kilo means **1,000**, mega a million, giga a billion. So **1 GB = 1,000 MB = 1,000,000,000 bytes**. Drive makers and network speeds use these.',
          title: 'Decimal: powers of 1,000',
          facts: { '1 KB': '1,000 bytes', '1 MB': '1,000 KB', '1 GB': '1,000 MB', '1 TB': '1,000 GB' },
          state: { amount: 1, unit: 'GB', base: 1000, highlight: 'GB' },
        },
        {
          caption: 'Computers address memory in powers of two, so there\'s also a **binary** system: **1 KiB = 1,024 bytes**, 1 MiB = 1,024 KiB, 1 GiB = 1,024 MiB. The "i" names (kibi, mebi, gibi) say "binary".',
          title: 'Binary: powers of 1,024',
          facts: { '1 KiB': '1,024 bytes', '1 MiB': '1,024 KiB', '1 GiB': '1,073,741,824 bytes' },
          state: { amount: 1, unit: 'GB', base: 1024, highlight: 'GB' },
        },
        {
          caption: 'That\'s why a **1 TB** drive shows as about **931 GB** in Windows: the drive has 10¹² bytes, and Windows divides by 1,024 three times (it means GiB but writes "GB"). No space is missing.',
          title: 'The "missing" space',
          facts: { 'Drive label': '1 TB = 1,000,000,000,000 bytes', 'Windows shows': '≈ 931 "GB" (really GiB)' },
          state: { amount: 931.32, unit: 'GB', base: 1024, highlight: 'GB' },
        },
        {
          caption: '**Speeds are in bits**, sizes in bytes. A **100 Mbps** connection moves at most **12.5 MB/s**: divide by 8. Watch the capital: **Mb** is megabits, **MB** is megabytes.',
          title: 'Speed: bits per second',
          facts: { '100 Mbps': '12.5 MB/s', '1 Gbps': '125 MB/s', 'Rule': 'Mbps ÷ 8 = MB/s' },
          state: { amount: 12.5, unit: 'MB', base: 1000, highlight: 'MB', speed: 100 },
        },
        {
          caption: 'Putting it together: a **5 GB** file over a **100 Mbps** link: 5 GB = 5,000 MB = **40,000 megabits**. 40,000 ÷ 100 = **400 seconds**, about 6.7 minutes, if the link ran flat out the whole time.',
          title: 'How long will it take?',
          facts: { 'File': '5 GB = 40,000 Mb', 'Link': '100 Mbps', 'Time': '400 s ≈ 6.7 min' },
          state: { amount: 5, unit: 'GB', base: 1000, highlight: 'GB', speed: 100 },
        },
      ],
      notes: [
        {
          title: 'The two rules that matter most',
          list: [
            '**8 bits in a byte.** Multiply bytes by 8 to get bits; divide bits by 8 to get bytes.',
            '**Speeds in bits, sizes in bytes.** Internet plans, Ethernet and Wi-Fi are sold in Mbps or Gbps; files and drives are measured in MB, GB and TB.',
          ],
        },
        {
          title: 'Decimal or binary?',
          text: [
            'Networking always uses **decimal**: 1 Gbps is exactly 1,000,000,000 bits per second, and 1 Mbps is 1,000,000.',
            'Storage is where the two collide. Drive makers use decimal (1 TB = 10¹² bytes). Windows divides by 1,024 but still writes "GB", so the same drive looks smaller. macOS and many Linux tools use decimal; some Linux tools write GiB to be clear.',
            'RAM is always sold in binary sizes: an "8 GB" memory module holds 8 GiB.',
          ],
        },
        {
          title: 'Transfer time, step by step',
          list: [
            '1. Turn the file size into **bits**: bytes × 8 (5 GB = 40 Gb = 40,000 Mb).',
            '2. Divide by the speed in bits per second (40,000 Mb ÷ 100 Mbps = 400 s).',
            '3. Real transfers are slower: protocol overhead and other traffic mean throughput is below the link speed. See [Bandwidth, Throughput & Latency](#bandwidth-throughput-latency).',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Big B is the Big unit: bytes. Little b is bits.',
            'King Midas Gave Treasure: kilo, mega, giga, tera, from small to large.',
            'To guess MB/s from Mbps, divide by 10 instead of 8 for a quick, slightly pessimistic estimate that allows for overhead.',
          ],
        },
      ],
      caveats: [
        'Exam questions normally use decimal (1,000) for network speeds and usually for storage too, unless they say otherwise. When a question shows KiB, MiB or GiB, use 1,024.',
        'The next units up are petabyte (PB, 1,000 TB) and exabyte (EB, 1,000 PB).',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz', intro: 'Some questions need a quick calculation. Remember: speeds in bits, sizes in bytes.' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PAIRS,
      deck: 'terms',
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'units', label: 'Unit → Size', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term} = ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'An internet plan is 200 Mbps. What is the fastest a download can run in MB/s?', choices: ['25 MB/s', '200 MB/s', '1,600 MB/s', '20 MB/s'], answer: 0, explain: '200 megabits ÷ 8 = 25 megabytes per second.' },
        { q: 'How many megabits are in 1 megabyte?', choices: ['8', '1', '1,024', '1,000'], answer: 0, explain: '1 byte = 8 bits, so 1 MB = 8 Mb.' },
        { q: 'A user\'s new 2 TB drive shows as about 1.81 TB in Windows. Why?', choices: ['Windows divides by 1,024, but the drive maker counted in 1,000s', 'The drive is faulty', 'The file system uses most of the space', 'It needs formatting as NTFS'], answer: 0, explain: '2 × 10¹² bytes ÷ 1,024⁴ ≈ 1.82 TiB, which Windows labels "TB". Nothing is missing.' },
        { q: 'Which is the largest?', choices: ['1 TB', '900 GB', '50,000 MB', '1,000,000 KB'], answer: 0, explain: '1 TB = 1,000 GB. 50,000 MB = 50 GB, and 1,000,000 KB = 1 GB.' },
        { q: 'How long does a 1 GB file take over a 100 Mbps link, at full speed?', choices: ['80 seconds', '10 seconds', '8 seconds', '100 seconds'], answer: 0, explain: '1 GB = 1,000 MB = 8,000 Mb. 8,000 ÷ 100 = 80 seconds.' },
        { q: 'Network link speeds such as "1 Gbps" are measured in:', choices: ['Bits per second, using powers of 1,000', 'Bytes per second, using powers of 1,024', 'Bytes per second, using powers of 1,000', 'Bits per second, using powers of 1,024'], answer: 0, explain: 'Gigabit Ethernet is exactly 1,000,000,000 bits per second.' },
        { q: 'How many bytes are in 1 KiB?', choices: ['1,024', '1,000', '8', '8,192'], answer: 0, explain: 'The "i" means the binary unit: 2¹⁰ = 1,024 bytes.' },
        { q: 'A download window shows 50 MB/s. Roughly what link speed is that?', choices: ['400 Mbps', '50 Mbps', '6.25 Mbps', '5 Gbps'], answer: 0, explain: '50 MB/s × 8 = 400 Mbps.' },
        { q: 'Which abbreviation means megabytes?', choices: ['MB', 'Mb', 'mb', 'Mbps'], answer: 0, explain: 'Capital B is bytes. Mb is megabits; Mbps is megabits per second.' },
        { q: 'How many GB are in 1 TB (decimal)?', choices: ['1,000', '1,024', '100', '8,000'], answer: 0, explain: 'In the decimal system each step is 1,000. (In binary, 1 TiB = 1,024 GiB.)' },
        { q: 'A 500 MB backup must go over a 10 Mbps WAN link. About how long will it take at full speed?', choices: ['400 seconds', '50 seconds', '40 seconds', '5,000 seconds'], answer: 0, explain: '500 MB × 8 = 4,000 Mb. 4,000 ÷ 10 = 400 seconds, nearly 7 minutes.' },
      ],
    },
  });
})();
