// study/data/arp.js
// ARP. Learn mode is a 'scene': a PC knows another device's IP address but needs its MAC address
// to build a frame. The steps show the ARP request broadcast, the unicast reply, the ARP cache,
// ARPing for the default gateway, and ARP spoofing. Practice: put the steps in order, a quiz,
// matching and flashcards.
(function () {
  'use strict';

  const MAC = { a: '00:1A:2B:3C:4D:5E', b: 'A4:5D:36:11:22:33', c: 'B8:27:EB:45:67:89', rt: '00:0C:29:AB:CD:01' };

  const SCENE = {
    title: 'PC A, PC B and PC C on a switch, with a router to the internet',
    size: [1040, 540],
    devices: [
      { id: 'a', type: 'pc', x: 140, y: 270, name: 'PC A', ip: '192.168.1.10', mac: MAC.a, role: 'Wants to send to 192.168.1.30. It knows the IP address, but not the MAC address.' },
      { id: 'sw', type: 'switch', x: 420, y: 270, name: 'Switch', role: 'Floods the ARP request (a broadcast), and forwards the reply.' },
      { id: 'b', type: 'pc', x: 700, y: 110, name: 'PC B', ip: '192.168.1.30', mac: MAC.b, role: 'Has 192.168.1.30, so it answers the ARP request.' },
      { id: 'c', type: 'pc', x: 700, y: 270, name: 'PC C', ip: '192.168.1.40', mac: MAC.c, role: 'Receives the broadcast, sees it isn\'t its IP, and ignores it.' },
      { id: 'rt', type: 'router', x: 700, y: 430, name: 'Router', ip: '192.168.1.1', mac: MAC.rt, role: 'The default gateway. PCs ARP for its MAC when sending off the network.' },
      { id: 'net', type: 'cloud', x: 920, y: 430, name: 'Internet' },
    ],
    links: [
      { from: 'a', to: 'sw' },
      { from: 'sw', to: 'b' },
      { from: 'sw', to: 'c' },
      { from: 'sw', to: 'rt' },
      { from: 'rt', to: 'net' },
    ],
    labels: [
      { id: 'want', type: 'code', near: 'a', dy: -70, text: 'send to 192.168.1.30 → MAC ?', color: 'amber' },
      { id: 'cache0', type: 'code', near: 'a', dy: 76, text: 'ARP cache: (empty)', color: 'grey', hidden: true },
      { id: 'cache1', type: 'code', near: 'a', dy: 76, text: 'ARP cache: 192.168.1.30 → A4:5D:36:11:22:33', color: 'green', hidden: true },
      { id: 'cache2', type: 'code', near: 'a', dy: 106, text: '192.168.1.1 → 00:0C:29:AB:CD:01', color: 'green', hidden: true },
      { id: 'who', type: 'tag', x: 420, y: 80, text: 'Who has 192.168.1.30? Tell 192.168.1.10', color: 'amber', hidden: true },
      { id: 'is', type: 'tag', x: 420, y: 80, text: '192.168.1.30 is at A4:5D:36:11:22:33', color: 'green', hidden: true },
      { id: 'whogw', type: 'tag', x: 420, y: 80, text: 'Who has 192.168.1.1? (the gateway)', color: 'amber', hidden: true },
      { id: 'spoof', type: 'tag', near: 'c', dx: 40, dy: -64, text: 'Fake: "192.168.1.1 is at B8:27:EB…"', color: 'red', hidden: true },
    ],
    focus: ['a', 'want'],
  };

  const ARP = (lines) => ({ kind: 'data', name: 'ARP', lines });

  const PAIRS = [
    { id: 'p-req', term: 'ARP request', answer: 'Broadcast: "Who has this IP address?"' },
    { id: 'p-rep', term: 'ARP reply', answer: 'Unicast: "That IP is at this MAC address"' },
    { id: 'p-cache', term: 'ARP cache', answer: 'The table of IP-to-MAC answers already learned' },
    { id: 'p-cmd', term: 'arp -a', answer: 'Shows the ARP cache' },
    { id: 'p-grat', term: 'Gratuitous ARP', answer: 'A device announces its own IP and MAC, unasked' },
    { id: 'p-spoof', term: 'ARP spoofing', answer: 'Fake replies that redirect traffic through an attacker' },
    { id: 'p-dai', term: 'Dynamic ARP Inspection', answer: 'Switch feature that drops fake ARP replies' },
    { id: 'p-ndp', term: 'Neighbor Discovery (NDP)', answer: 'What IPv6 uses instead of ARP' },
    { id: 'p-layer', term: 'Works between', answer: 'Layer 3 (IP) and Layer 2 (MAC)' },
  ];

  StudyData.add({
    id: 'arp',
    name: 'ARP',

    terms: [
      { term: 'ARP', def: 'Address Resolution Protocol: finds the MAC address that goes with an IPv4 address on the local network.' },
      { term: 'ARP request', def: 'A broadcast asking "Who has 192.168.1.30? Tell 192.168.1.10." Every device on the LAN receives it.' },
      { term: 'ARP reply', def: 'A unicast answer from the device that owns the address: "192.168.1.30 is at A4:5D:36:11:22:33."' },
      { term: 'ARP cache', def: 'The table where a device keeps the answers it has learned, so it doesn\'t have to ask again for a while.' },
      { term: 'Gratuitous ARP', def: 'An ARP message a device sends about itself, unasked: to announce a new MAC, or to check nobody else has its IP.' },
      { term: 'ARP spoofing (poisoning)', def: 'An attacker sends fake ARP replies so that traffic meant for another device (often the gateway) goes to the attacker.' },
      { term: 'Dynamic ARP Inspection (DAI)', def: 'A switch feature that checks ARP messages against known IP-to-MAC bindings and drops fakes.' },
      { term: 'Neighbor Discovery Protocol', def: 'IPv6\'s replacement for ARP. It uses ICMPv6 messages sent to multicast instead of broadcasts.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'IP addresses get packets to the right network, but on the wire every frame needs a MAC address. Press Play to watch ARP find one.',
      steps: [
        {
          caption: 'PC A wants to send to **192.168.1.30**. It\'s on the same subnet, so A can deliver it directly, but a **frame** needs the destination\'s **MAC address**, and A only knows the IP. A checks its **ARP cache**: empty.',
          focus: ['a', 'want', 'cache0'],
          labels: ['cache0'],
        },
        {
          caption: '**ARP request**: A broadcasts "**Who has 192.168.1.30? Tell 192.168.1.10.**" The switch floods it to every port. Everyone receives it; C sees it isn\'t its address and ignores it.',
          focus: ['a', 'sw', 'b', 'c', 'rt', 'a-sw', 'sw-b', 'sw-c', 'sw-rt', 'who'],
          labels: ['cache0', 'who'],
          packet: { path: ['a', 'sw'], label: 'ARP request', color: 'amber' },
          status: { b: 'ok', c: 'bad', rt: 'bad' },
          pdu: { title: 'ARP request (a broadcast)', parts: [{ kind: 'eth', name: 'Ethernet', lines: ['dst FF:FF:FF:FF:FF:FF', `src ${MAC.a}`] }, ARP(['who has 192.168.1.30?', 'tell 192.168.1.10', `sender MAC ${MAC.a}`])] },
        },
        {
          caption: '**ARP reply**: only **PC B** owns 192.168.1.30, so only B answers, **directly to A** (unicast): "**192.168.1.30 is at A4:5D:36:11:22:33.**" B also notes A\'s MAC from the request.',
          focus: ['b', 'sw', 'a', 'sw-b', 'a-sw', 'is'],
          labels: ['is'],
          packet: { path: ['b', 'sw', 'a'], label: 'ARP reply', color: 'green' },
          pdu: { title: 'ARP reply (unicast)', parts: [{ kind: 'eth', name: 'Ethernet', lines: [`dst ${MAC.a}`, `src ${MAC.b}`] }, ARP(['192.168.1.30', `is at ${MAC.b}`])] },
        },
        {
          caption: 'A stores the answer in its **ARP cache** and sends the real frame to B. Next time it won\'t need to ask, until the entry times out (a few minutes on most systems). `arp -a` shows the cache.',
          focus: ['a', 'sw', 'b', 'a-sw', 'sw-b', 'cache1'],
          labels: ['cache1'],
          packet: { path: ['a', 'sw', 'b'], label: 'data' },
          status: { b: 'ok' },
        },
        {
          caption: 'Now A sends to a website on **another network**. ARP only works on the local network, so A doesn\'t ARP for the web server: it ARPs for its **default gateway**, 192.168.1.1, and sends the frame to the **router\'s MAC**.',
          focus: ['a', 'sw', 'rt', 'net', 'a-sw', 'sw-rt', 'rt-net', 'whogw', 'cache1', 'cache2'],
          labels: ['whogw', 'cache1', 'cache2'],
          packet: { path: ['a', 'sw', 'rt', 'net'], label: 'to the web' },
          status: { rt: 'ok' },
        },
        {
          caption: 'ARP has **no authentication**: devices believe any reply. In **ARP spoofing**, PC C sends fake replies saying "**192.168.1.1 is at my MAC**". A\'s traffic for the internet then goes through C: a **man-in-the-middle**. Switches stop it with **Dynamic ARP Inspection**.',
          focus: ['c', 'sw', 'a', 'sw-c', 'a-sw', 'spoof'],
          labels: ['spoof'],
          packet: { path: ['c', 'sw', 'a'], label: 'fake reply', color: 'red' },
          status: { c: 'bad', a: 'bad' },
        },
      ],
      notes: [
        {
          title: 'ARP in one line',
          text: 'ARP answers one question: "I know the **IP address**; what\'s the **MAC address**?" It links [IP addresses](#ip-address) (Layer 3) to [MAC addresses](#mac-address) (Layer 2), and only on the **local network**.',
        },
        {
          title: 'Local or remote?',
          list: [
            '**Destination on my subnet:** ARP for the destination itself.',
            '**Destination on another subnet:** ARP for the **default gateway**. The IP header still says the final destination; only the frame goes to the router.',
            'Every router does the same on its next link, so ARP happens again at each hop.',
          ],
        },
        {
          title: 'The ARP cache',
          block: {
            type: 'code',
            title: 'Windows: arp -a',
            text: 'Interface: 192.168.1.10 --- 0x6\n  Internet Address      Physical Address      Type\n  192.168.1.1           00-0c-29-ab-cd-01     dynamic\n  192.168.1.30          a4-5d-36-11-22-33     dynamic\n  192.168.1.255         ff-ff-ff-ff-ff-ff     static\n\nClear it:  arp -d *          Linux:  ip neigh',
          },
        },
        {
          title: 'Troubleshooting with ARP',
          list: [
            'Can\'t reach a local device? Check `arp -a` after pinging it. **No entry** (or "incomplete") means it never answered: it\'s off, unplugged, or not on this subnet.',
            '**Two IPs showing the same MAC**, or the gateway\'s MAC changing, can mean ARP spoofing.',
            'After replacing a device (new MAC, same IP), others may hold the old entry for a few minutes. Clearing the cache fixes it.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Request = broadcast (asking everyone), reply = unicast (answering one).',
            'ARP: "Address? Reply, Please!" It turns an IP into a MAC.',
          ],
        },
      ],
      caveats: [
        'How long entries stay in the cache varies: Windows keeps unused entries for well under a minute to a few minutes, Cisco routers for 4 hours by default.',
        'ARP is for IPv4 only. IPv6 does the same job with Neighbor Discovery, using ICMPv6 Neighbor Solicitation and Advertisement messages.',
      ],
    },

    practice: {
      tabs: [
        { id: 'order', label: 'In order', type: 'order', intro: 'PC A needs to send to a local IP for the first time. Put the steps in order.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PAIRS,
      deck: 'terms',
      order: {
        prompt: 'Put the steps in order, from first to last',
        items: [
          'A checks its ARP cache: no entry for 192.168.1.30',
          'A broadcasts an ARP request: "Who has 192.168.1.30?"',
          'Every device on the LAN receives it; only B recognises its IP',
          'B sends a unicast ARP reply with its MAC address',
          'A saves the IP-to-MAC entry in its ARP cache',
          'A sends the frame to B\'s MAC address',
        ],
        explain: 'Check the cache, broadcast the request, the owner replies directly, cache the answer, then send.',
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'arp-terms', label: 'Term → Meaning', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'What does ARP find?', choices: ['The MAC address for a known IPv4 address', 'The IP address for a domain name', 'The IP address for a known MAC address', 'The best route to a network'], answer: 0, explain: 'ARP resolves an IPv4 address to a MAC address on the local network. DNS turns names into IPs.' },
        { q: 'How is an ARP request sent?', choices: ['As a broadcast to every device on the LAN', 'As a unicast to the router', 'As a multicast to DNS servers', 'Over TCP port 80'], answer: 0, explain: 'The sender doesn\'t know the MAC yet, so it broadcasts to FF:FF:FF:FF:FF:FF.' },
        { q: 'How is an ARP reply sent?', choices: ['Unicast, straight back to the device that asked', 'As a broadcast', 'Through the default gateway', 'To the DHCP server'], answer: 0, explain: 'The request includes the sender\'s MAC, so the reply can go directly back.' },
        { q: 'A PC sends a packet to 8.8.8.8. Whose MAC address does it ARP for?', choices: ['The default gateway\'s', '8.8.8.8\'s', 'The DNS server\'s', 'Nobody\'s: ARP isn\'t needed'], answer: 0, explain: 'ARP only works locally. Off-subnet traffic goes to the gateway, so the PC needs the router\'s MAC.' },
        { q: 'Which command shows the ARP cache on Windows?', choices: ['arp -a', 'ipconfig /all', 'netstat -an', 'route print'], answer: 0, explain: 'arp -a lists the IP-to-MAC entries. On Linux, ip neigh does the same.' },
        { q: 'An attacker sends replies claiming the gateway\'s IP is at the attacker\'s MAC. What is this attack called?', choices: ['ARP spoofing (poisoning)', 'MAC flooding', 'DNS poisoning', 'DHCP starvation'], answer: 0, explain: 'Victims then send their off-network traffic to the attacker: an on-path (man-in-the-middle) attack.' },
        { q: 'Which switch feature defends against ARP spoofing?', choices: ['Dynamic ARP Inspection', 'Port mirroring', 'Spanning Tree', 'Jumbo frames'], answer: 0, explain: 'DAI checks ARP messages against DHCP snooping bindings and drops ones that don\'t match.' },
        { q: 'At which layers does ARP work?', choices: ['It links Layer 3 (IP) addresses to Layer 2 (MAC) addresses', 'Only Layer 4', 'Layer 7', 'Layer 1'], answer: 0, explain: 'ARP sits between the Network and Data Link layers: it maps IP to MAC.' },
        { q: 'What does IPv6 use instead of ARP?', choices: ['Neighbor Discovery Protocol (ICMPv6)', 'DHCPv6', 'Reverse ARP', 'DNS AAAA records'], answer: 0, explain: 'IPv6 uses Neighbor Solicitation and Advertisement messages, part of NDP.' },
        { q: 'A device was replaced with a new one using the same IP address. Some PCs can\'t reach it for a few minutes. Why?', choices: ['Their ARP caches still hold the old device\'s MAC address', 'The DNS record is wrong', 'The switch blocks new devices', 'Its IP conflicts with itself'], answer: 0, explain: 'Old ARP entries point at the old MAC until they time out or the cache is cleared (arp -d).' },
      ],
    },
  });
})();
