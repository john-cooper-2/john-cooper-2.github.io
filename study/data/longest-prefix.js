// study/data/longest-prefix.js
// Topic 5.3: longest prefix match. Learn mode uses the 'lpm' view (views-routing.js): type any address
// and compare it with every route in binary. The "Where does this packet go?" questions are worked out
// by StudyRouting.question() from three routing tables, so every answer follows the real rules.
(function () {
  'use strict';

  const R = window.StudyRouting;

  // R1: nested routes from /8 down to /32, a /12, and a default. The learn view uses this one.
  const R1 = {
    id: 'r1', name: 'R1', kind: 'router', platform: 'cisco',
    interfaces: [
      { name: 'GigabitEthernet0/0', ip: '10.0.0.1', prefix: 29 },
      { name: 'GigabitEthernet0/1', ip: '198.51.100.1', prefix: 30 },
    ],
    routes: [
      { code: 'S', net: '10.0.0.0', prefix: 8, via: '10.0.0.2' },
      { code: 'O', net: '10.1.0.0', prefix: 16, via: '10.0.0.3', metric: 20, age: '00:41:07' },
      { code: 'S', net: '10.1.2.0', prefix: 24, via: '10.0.0.4' },
      { code: 'S', net: '10.1.2.128', prefix: 25, via: '10.0.0.5' },
      { code: 'S', net: '10.1.2.200', prefix: 32, via: '10.0.0.6' },
      { code: 'S', net: '172.16.0.0', prefix: 12, via: '10.0.0.4' },
      { code: 'S', net: '0.0.0.0', prefix: 0, via: '198.51.100.2' },
    ],
  };

  // R2: no default route, so anything unmatched is dropped. A /21 sits inside a /16.
  const R2 = {
    id: 'r2', name: 'R2', kind: 'router', platform: 'cisco',
    interfaces: [
      { name: 'GigabitEthernet0/0', ip: '192.168.1.1', prefix: 24 },
      { name: 'GigabitEthernet0/1', ip: '192.168.100.1', prefix: 30 },
      { name: 'GigabitEthernet0/2', ip: '192.168.200.1', prefix: 30 },
    ],
    routes: [
      { code: 'S', net: '192.168.0.0', prefix: 16, via: '192.168.100.2' },
      { code: 'S', net: '192.168.8.0', prefix: 21, via: '192.168.200.2' },
      { code: 'S', net: '192.168.12.0', prefix: 24, via: '192.168.100.2' },
    ],
  };

  // R3: a /24 split by a /26 and a /27, for questions right on the boundaries.
  const R3 = {
    id: 'r3', name: 'R3', kind: 'router', platform: 'cisco',
    interfaces: [
      { name: 'GigabitEthernet0/0', ip: '10.20.0.1', prefix: 24 },
      { name: 'GigabitEthernet0/1', ip: '10.255.0.1', prefix: 30 },
      { name: 'GigabitEthernet0/2', ip: '10.255.0.5', prefix: 30 },
      { name: 'GigabitEthernet0/3', ip: '10.255.0.9', prefix: 30 },
    ],
    routes: [
      { code: 'S', net: '172.16.5.0', prefix: 24, via: '10.255.0.2' },
      { code: 'S', net: '172.16.5.64', prefix: 26, via: '10.255.0.6' },
      { code: 'S', net: '172.16.5.96', prefix: 27, via: '10.255.0.10' },
      { code: 'S', net: '0.0.0.0', prefix: 0, via: '10.255.0.10' },
    ],
  };

  // Each destination was picked to land on (or just past) a boundary between routes.
  const WHERE = [
    [R1, '10.1.2.50'], [R1, '10.1.2.127'], [R1, '10.1.2.128'], [R1, '10.1.2.200'], [R1, '10.1.2.201'],
    [R1, '10.1.3.1'], [R1, '10.200.1.1'], [R1, '172.20.1.1'], [R1, '172.31.255.255'], [R1, '172.32.0.1'],
    [R1, '172.15.255.255'], [R1, '8.8.8.8'], [R1, '10.0.0.6'],
    [R2, '192.168.1.77'], [R2, '192.168.9.5'], [R2, '192.168.15.255'], [R2, '192.168.16.1'], [R2, '192.168.12.9'],
    [R2, '10.1.1.1'], [R2, '172.16.0.1'], [R2, '192.169.0.1'],
    [R3, '172.16.5.63'], [R3, '172.16.5.64'], [R3, '172.16.5.95'], [R3, '172.16.5.96'], [R3, '172.16.5.127'],
    [R3, '172.16.5.128'], [R3, '172.16.6.1'], [R3, '10.20.0.99'],
  ].map(([dev, ip]) => R.question(dev, ip));

  StudyData.add({
    id: 'longest-prefix',
    name: 'Longest Prefix Match',

    terms: [
      { term: 'Longest prefix match', def: 'When several routes contain a destination, the router uses the one with the longest prefix: the most specific.' },
      { term: 'Prefix length', def: 'The /number: how many bits from the left are the network part.' },
      { term: 'More specific route', def: 'A route with a longer prefix, covering fewer addresses, like a /24 inside a /16.' },
      { term: 'Less specific route', def: 'A route with a shorter prefix, covering more addresses.' },
      { term: 'Host route', def: 'A /32 route: exactly one address. The most specific a route can be.' },
      { term: 'Default route', def: '0.0.0.0/0: matches every address, so it\'s always the last resort.' },
      { term: 'Overlapping routes', def: 'Routes whose ranges overlap, like 10.0.0.0/8 and 10.1.0.0/16. Longest prefix match decides between them.' },
      { term: 'Network bits', def: 'The first prefix-length bits. A route matches when the destination\'s network bits are the same as its own.' },
      { term: 'Tie-break order', def: 'Longest prefix first; for the same network and prefix, the lowest AD, then the lowest metric.' },
    ],

    learn: {
      view: 'lpm',
      intro: 'Type a destination, or pick one, and press Next to compare it with each route in R1\'s table.',
      lpm: {
        device: R1,
        start: '10.1.2.130',
        presets: ['10.1.2.130', '10.1.2.50', '10.1.2.200', '10.1.9.9', '10.200.1.1', '172.20.1.1', '172.32.0.1', '8.8.8.8'],
      },
      notes: [
        {
          title: 'The rule',
          text: [
            'A route **matches** a destination when the destination\'s first prefix-length bits are the same as the route\'s network. Many routes can match the same address.',
            'Of all the matches, the router uses the one with the **longest prefix**. A longer prefix covers fewer addresses, so it\'s the most specific information the router has.',
            'AD and metric don\'t come into it until two routes have the **same network and the same prefix**. A /24 learned by RIP beats a /16 learned by OSPF.',
          ],
        },
        {
          title: 'Doing it in your head',
          list: [
            'Find every route whose range contains the address. For a /24, the first three numbers must match; for /16, the first two; for /8, the first one.',
            'For prefixes that aren\'t multiples of 8, work out the block size: a /25 is blocks of 128, a /26 blocks of 64, a /27 blocks of 32. 172.16.5.96/27 covers .96 to .127.',
            'Pick the longest prefix. If nothing matches and there\'s no default route, the packet is dropped.',
          ],
        },
        {
          title: 'Worked example: 10.1.2.130 on R1',
          list: [
            '10.0.0.0/8: first 8 bits match ✓',
            '10.1.0.0/16: first 16 bits match ✓',
            '10.1.2.0/24: first 24 bits match ✓',
            '10.1.2.128/25: .130 is in .128 to .255 ✓',
            '10.1.2.200/32: only matches exactly 10.1.2.200 ✗',
            '0.0.0.0/0: always matches ✓',
            'Longest match: **/25**, so the packet goes to 10.0.0.5.',
          ],
        },
      ],
      caveats: [
        'The binary view reuses the maths from the Subnet Visualizer project on this site.',
        'Real routers look routes up in special hardware (TCAM) or a tree, not one by one, but the result is the same.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Where does it go?', type: 'quiz', intro: 'Read the routing table and pick where each packet is sent. The tables have overlapping routes on purpose.' },
        { id: 'concepts', label: 'Concepts', type: 'quiz', source: 'concepts', intro: 'Short questions on the rule itself (these don\'t count toward the goal).' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      complete: { quiz: 80 },
      quiz: WHERE,
      concepts: [
        {
          q: 'A router has routes to 10.0.0.0/8, 10.1.0.0/16 and 10.1.1.0/24. Which does it use for 10.1.1.5?',
          choices: ['10.1.1.0/24', '10.1.0.0/16', '10.0.0.0/8', 'All three, load-balanced'], answer: 0,
          explain: 'All three match, and /24 is the longest prefix.',
        },
        {
          q: 'A router has 10.1.0.0/16 learned by OSPF (AD 110) and 10.1.5.0/24 learned by RIP (AD 120). Which is used for 10.1.5.9?',
          choices: ['The RIP /24', 'The OSPF /16', 'Whichever has the lower metric', 'Neither: they conflict'], answer: 0,
          explain: 'Longest prefix match comes first. AD only matters between routes for the same network and prefix.',
        },
        {
          q: 'Which route matches every possible destination?',
          choices: ['0.0.0.0/0', '255.255.255.255/32', '127.0.0.0/8', '10.0.0.0/8'], answer: 0,
          explain: 'A /0 checks no bits at all, so everything matches it. That\'s why it\'s the default route.',
        },
        {
          q: 'Which addresses does 192.168.4.64/26 cover?',
          choices: ['192.168.4.64 to 192.168.4.127', '192.168.4.64 to 192.168.4.255', '192.168.4.0 to 192.168.4.63', '192.168.4.64 to 192.168.4.95'], answer: 0,
          explain: 'A /26 is a block of 64 addresses, so .64 to .127.',
        },
        {
          q: 'Why does a more specific route win?',
          choices: ['It describes a smaller, more exact part of the network', 'It was added more recently', 'It has a lower AD', 'It\'s always a static route'], answer: 0,
          explain: 'A longer prefix means the router knows more precisely where that range lives.',
        },
      ],
    },
  });
})();
