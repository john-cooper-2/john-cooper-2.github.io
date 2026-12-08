// study/data/icmp.js
// ICMP. Learn mode is a 'scene': a PC, three routers in a row and a server. The steps show ICMP as
// the network's error channel: echo, traceroute built on TTL exceeded, destination unreachable,
// fragmentation needed, redirects, and ICMP-based attacks and filtering.
// Practice: message types matched to meanings, a sort of who sends what, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A PC, three routers and a server',
    size: [1080, 460],
    devices: [
      { id: 'pc', type: 'pc', x: 90, y: 260, name: 'PC', ip: '10.0.0.5' },
      { id: 'r1', type: 'router', x: 300, y: 260, name: 'R1', ip: '10.0.0.1' },
      { id: 'r2', type: 'router', x: 510, y: 260, name: 'R2', ip: '172.16.0.2' },
      { id: 'r3', type: 'router', x: 720, y: 260, name: 'R3', ip: '172.16.1.3' },
      { id: 'srv', type: 'server', x: 960, y: 260, name: 'Server', ip: '198.51.100.7' },
      { id: 'fw', type: 'firewall', x: 720, y: 410, name: 'Edge filter', role: 'Decides which ICMP types to allow in and out.' },
    ],
    links: [
      { from: 'pc', to: 'r1' }, { from: 'r1', to: 'r2' }, { from: 'r2', to: 'r3' }, { from: 'r3', to: 'srv' }, { from: 'r3', to: 'fw', style: 'flow' },
    ],
    labels: [
      { id: 'what', type: 'code', x: 530, y: 80, text: 'ICMP: IP protocol 1, no ports', color: 'blue', hidden: true },
      { id: 'h1', type: 'tag', near: 'r1', dx: 0, dy: -75, text: '1  10.0.0.1  1 ms', color: 'amber', hidden: true },
      { id: 'h2', type: 'tag', near: 'r2', dx: 0, dy: -75, text: '2  172.16.0.2  8 ms', color: 'amber', hidden: true },
      { id: 'h3', type: 'tag', near: 'r3', dx: 0, dy: -75, text: '3  172.16.1.3  15 ms', color: 'amber', hidden: true },
      { id: 'h4', type: 'tag', near: 'srv', dx: 0, dy: -75, text: '4  198.51.100.7  16 ms', color: 'green', hidden: true },
      { id: 'unr', type: 'code', x: 530, y: 80, text: 'Type 3: Destination unreachable (code 1: host)', color: 'red', hidden: true },
      { id: 'frag', type: 'code', x: 530, y: 80, text: 'Type 3 code 4: Fragmentation needed, MTU 1400', color: 'amber', hidden: true },
      { id: 'atk', type: 'tag', near: 'fw', dx: 0, dy: 50, text: 'Allow types 0, 3, 11; rate-limit echo', color: 'blue', hidden: true },
    ],
    focus: ['pc', 'srv'],
  };

  const ROW = ['pc', 'r1', 'r2', 'r3', 'srv', 'pc-r1', 'r1-r2', 'r2-r3', 'r3-srv'];
  const icmp = (title, ip, lines) => ({ title, parts: [{ kind: 'ip', name: 'IP', lines: ip }, { kind: 'data', name: 'ICMP', lines }] });

  const TYPES = [
    { id: 't0', term: 'Type 0', answer: 'Echo reply' },
    { id: 't3', term: 'Type 3', answer: 'Destination unreachable' },
    { id: 't5', term: 'Type 5', answer: 'Redirect: use a better gateway' },
    { id: 't8', term: 'Type 8', answer: 'Echo request' },
    { id: 't11', term: 'Type 11', answer: 'Time exceeded (TTL hit 0)' },
    { id: 'c0', term: 'Type 3 code 0', answer: 'Network unreachable' },
    { id: 'c1', term: 'Type 3 code 1', answer: 'Host unreachable' },
    { id: 'c3', term: 'Type 3 code 3', answer: 'Port unreachable' },
    { id: 'c4', term: 'Type 3 code 4', answer: 'Fragmentation needed but DF set' },
    { id: 'c13', term: 'Type 3 code 13', answer: 'Administratively prohibited (filtered)' },
  ];

  const WHO = [
    { id: 'w1', text: 'Echo request', answer: 'Source host' },
    { id: 'w2', text: 'The first probe of a traceroute', answer: 'Source host' },
    { id: 'w3', text: 'A ping with the don\'t-fragment bit set', answer: 'Source host' },
    { id: 'w4', text: 'Time exceeded when TTL reaches 0', answer: 'Router on the path' },
    { id: 'w5', text: 'Network unreachable: no route', answer: 'Router on the path' },
    { id: 'w6', text: 'Fragmentation needed', answer: 'Router on the path' },
    { id: 'w7', text: 'Redirect to a better gateway', answer: 'Router on the path' },
    { id: 'w8', text: 'Echo reply', answer: 'Destination host' },
    { id: 'w9', text: 'Port unreachable for a closed UDP port', answer: 'Destination host' },
  ];

  StudyData.add({
    id: 'icmp',
    name: 'ICMP',

    terms: [
      { term: 'ICMP', def: 'Internet Control Message Protocol: IP\'s messaging and error-reporting protocol. IP protocol 1. No ports.' },
      { term: 'ICMPv6', def: 'ICMP for IPv6. It also carries Neighbor Discovery (replacing ARP) and router advertisements, so it can\'t be blocked wholesale.' },
      { term: 'Type and code', def: 'Every ICMP message has a type (what kind) and a code (detail), such as type 3 code 1, host unreachable.' },
      { term: 'Time exceeded', def: 'Type 11: a router dropped a packet because its TTL reached 0. Traceroute relies on it.' },
      { term: 'Destination unreachable', def: 'Type 3: a packet couldn\'t be delivered, with codes for network, host, port, fragmentation needed and prohibited.' },
      { term: 'traceroute / tracert', def: 'Maps the routers on a path by sending probes with TTL 1, 2, 3… and listening for time exceeded replies.' },
      { term: 'Path MTU discovery', def: 'Finding the largest packet a path can carry by sending with don\'t-fragment set and watching for "fragmentation needed".' },
      { term: 'ICMP redirect', def: 'Type 5: a router telling a host to use a different gateway. Often disabled because attackers can abuse it.' },
      { term: 'Smurf attack', def: 'A DDoS that sends pings to a broadcast address with the victim\'s spoofed source, so every host replies to the victim.' },
      { term: 'Ping flood', def: 'Overwhelming a target with echo requests. Mitigated by rate-limiting ICMP.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'IP delivers packets but says nothing when it fails. ICMP is how routers and hosts report back. Press Play to see its main messages.',
      steps: [
        {
          caption: 'ICMP rides directly inside [IP](#ip-address) as **protocol 1**. It has **no ports**, unlike [TCP](#tcp) and [UDP](#udp). Each message has a **type** and a **code**. [Ping](#ping) uses type 8 (echo request) and type 0 (echo reply).',
          focus: [...ROW, 'what'],
          labels: ['what'],
          packet: { path: ['pc', 'r1', 'r2', 'r3', 'srv', 'r3', 'r2', 'r1', 'pc'], label: 'Echo', color: 'green' },
          pdu: icmp('Echo request', ['10.0.0.5 → 198.51.100.7', 'Protocol 1'], ['Type 8 code 0', 'Identifier, sequence', 'Data']),
        },
        {
          caption: '**Traceroute** sends a probe with **TTL 1**. R1 decrements it to 0, drops it, and sends back **type 11, time exceeded**, revealing itself. TTL 2 reveals R2, and so on.',
          focus: ['pc', 'r1', 'pc-r1', 'h1'],
          labels: ['h1'],
          packet: { path: ['pc', 'r1', 'pc'], label: 'TTL 1', color: 'amber' },
          pdu: icmp('From R1', ['10.0.0.1 → 10.0.0.5'], ['Type 11 code 0', 'Time to live exceeded in transit', '(includes the dropped packet\'s header)']),
        },
        {
          caption: 'TTL 2 and 3 reveal **R2** and **R3**. The destination itself answers the last probe, with an echo reply (Windows **tracert**) or port unreachable (Linux **traceroute**, which uses UDP). Each hop shows its delay, so you can see **where** a path gets slow or stops.',
          focus: [...ROW, 'h1', 'h2', 'h3', 'h4'],
          labels: ['h1', 'h2', 'h3', 'h4'],
          packet: { path: ['pc', 'r1', 'r2', 'r3', 'srv', 'r3', 'r2', 'r1', 'pc'], label: 'TTL 4', color: 'green' },
          status: { srv: 'ok' },
        },
        {
          caption: 'If R3 can\'t deliver (no route, or the host doesn\'t answer [ARP](#arp)), it sends back **type 3, destination unreachable**, with a code saying why: network, host, **port** (nothing listening on a UDP port), or **administratively prohibited** (a filter).',
          focus: ['pc', 'r1', 'r2', 'r3', 'pc-r1', 'r1-r2', 'r2-r3', 'unr'],
          labels: ['unr'],
          packet: { path: ['r3', 'r2', 'r1', 'pc'], label: 'Unreachable', color: 'red' },
          status: { srv: 'bad' },
        },
        {
          caption: 'Suppose the R2–R3 link carries smaller packets. A large packet marked **don\'t fragment** gets type 3 code 4, **fragmentation needed**, with the MTU. Hosts use that for **path MTU discovery**. Blocking all ICMP breaks this, and some sites then hang mysteriously.',
          focus: ['pc', 'r1', 'r2', 'pc-r1', 'r1-r2', 'frag'],
          labels: ['frag'],
          packet: { path: ['pc', 'r1', 'r2', 'r1', 'pc'], label: 'Too big', color: 'amber' },
        },
        {
          caption: 'Attackers abuse ICMP: **ping sweeps** to find live hosts, **ping floods**, **Smurf** attacks via broadcast, and redirects or tunnels. So edges **filter** it: allow the useful types (0, 3, 11), rate-limit echo, and block redirects. Never block **ICMPv6** wholesale: IPv6 needs it.',
          focus: ['r3', 'fw', 'r3-fw', 'atk'],
          labels: ['atk'],
          status: { fw: 'ok' },
        },
      ],
      notes: [
        {
          title: 'Types to know',
          block: {
            type: 'table',
            caption: 'Common ICMP types',
            noun: 'types',
            search: false,
            columns: [
              { key: 't', label: 'Type' },
              { key: 'name', label: 'Name' },
              { key: 'use', label: 'Seen in' },
            ],
            rows: [
              { id: '0', t: '0', name: 'Echo reply', use: 'ping' },
              { id: '3', t: '3', name: 'Destination unreachable', use: 'Failed delivery, PMTUD' },
              { id: '5', t: '5', name: 'Redirect', use: 'Better gateway (often disabled)' },
              { id: '8', t: '8', name: 'Echo request', use: 'ping' },
              { id: '11', t: '11', name: 'Time exceeded', use: 'traceroute, routing loops' },
            ],
          },
        },
        {
          title: 'traceroute on each OS',
          block: { type: 'code', title: 'Windows tracert and Linux traceroute', text: 'C:\\> tracert 198.51.100.7          (ICMP echo probes)\n$ traceroute 198.51.100.7          (UDP probes to high ports)\n$ traceroute -I 198.51.100.7       (ICMP probes)\n$ traceroute -T -p 443 example.com  (TCP SYN probes, slip past filters)\n\n  1  10.0.0.1     1.0 ms\n  2  172.16.0.2   8.1 ms\n  3  * * *        (this router doesn\'t send time exceeded)\n  4  198.51.100.7 16.4 ms' },
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: ['Ping: 8 asks, 0 answers.', 'Eleven = TTL "expired" (both sound like "e…").'],
        },
      ],
      caveats: [
        'A row of * * * in traceroute usually means a router won\'t send time exceeded, not that the path is broken there.',
        'ICMP messages carry the first part of the packet that caused them, so the sender can tell which connection failed.',
      ],
    },

    practice: {
      tabs: [
        { id: 'types', label: 'Types and codes', type: 'match' },
        { id: 'who', label: 'Who sends it?', type: 'sort', intro: 'Which device sends each ICMP message? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WHO,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Source host', 'Router on the path', 'Destination host'],
        question: 'Who sends this message?',
        noun: 'messages',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          'Source host': 'The host starting the test sends the probe.',
          'Router on the path': 'Routers report problems they hit forwarding the packet.',
          'Destination host': 'The target answers, or reports nothing listening.',
        })[r.answer],
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'icmp-types', label: 'Type → Meaning', items: TYPES, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'Which IP protocol number is ICMP?', choices: ['1', '6', '17', '50'], answer: 0, explain: 'ICMP is 1, TCP 6, UDP 17, ESP 50.' },
        { q: 'Which ICMP message does traceroute rely on to identify each router?', choices: ['Time exceeded (type 11)', 'Echo reply (type 0)', 'Redirect (type 5)', 'Source quench'], answer: 0, explain: 'Each router that drops a TTL-expired probe reveals itself with type 11.' },
        { q: 'Which port does ICMP use?', choices: ['None: ICMP has no ports', '7', '53', '161'], answer: 0, explain: 'ICMP sits directly on IP, identified by type and code instead.' },
        { q: 'Blocking all ICMP at the firewall causes some websites to hang after connecting. Why?', choices: ['Path MTU discovery breaks without "fragmentation needed" messages', 'DNS uses ICMP', 'TCP handshakes need ICMP', 'TLS needs ICMP'], answer: 0, explain: 'Large packets get silently dropped, a "PMTUD black hole".' },
        { q: 'Which attack sends pings to a broadcast address with a spoofed source?', choices: ['Smurf', 'Ping of death', 'SYN flood', 'ARP poisoning'], answer: 0, explain: 'Every host replies to the spoofed victim, amplifying the attack.' },
        { q: 'A traceroute shows "* * *" at hop 5 but hop 6 and the destination reply. What does it mean?', choices: ['Hop 5 doesn\'t send time exceeded messages', 'The path is broken at hop 5', 'Hop 5 is the destination', 'DNS failed at hop 5'], answer: 0, explain: 'Traffic clearly passes hop 5; it just doesn\'t answer probes.' },
        { q: 'Why can\'t you block all ICMPv6?', choices: ['IPv6 uses it for neighbor discovery and router advertisements', 'IPv6 has no TTL', 'ICMPv6 carries DNS', 'It is required for DHCP'], answer: 0, explain: 'ICMPv6 replaces ARP and carries essential IPv6 functions.' },
        { q: 'Which ICMP type tells a host to use a different gateway?', choices: ['Type 5, redirect', 'Type 3', 'Type 11', 'Type 0'], answer: 0, explain: 'Redirects can be abused to reroute traffic, so they\'re often disabled.' },
        { q: 'Windows tracert and Linux traceroute differ by default in what way?', choices: ['tracert sends ICMP echo; traceroute sends UDP', 'tracert uses TCP', 'traceroute uses ARP', 'They are identical'], answer: 0, explain: 'Linux can use ICMP with -I or TCP with -T.' },
        { q: 'A UDP packet reaches a host with nothing listening on that port. What does the host send?', choices: ['ICMP port unreachable (type 3 code 3)', 'TCP RST', 'Time exceeded', 'Nothing ever'], answer: 0, explain: 'For TCP the host sends a RST; for UDP, ICMP port unreachable.' },
        { q: 'An attacker pings every address in a subnet to find live hosts. What is this?', choices: ['A ping sweep', 'A ping flood', 'A Smurf attack', 'Traceroute'], answer: 0, explain: 'It\'s reconnaissance; blocking inbound echo hides hosts from it.' },
      ],
    },
  });
})();
