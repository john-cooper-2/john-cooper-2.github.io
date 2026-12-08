// study/data/mac-address.js
// MAC addresses. Learn mode is a 'scene': a small office LAN where each device's network card has
// a MAC address. The steps split an address into its maker (OUI) and device parts, send a unicast
// and a broadcast frame, and show that MAC addresses stop at the router. Practice: a sort of
// addresses into unicast, multicast and broadcast, a quiz, matching and flashcards.
(function () {
  'use strict';

  const MAC = {
    pc: '00:1A:2B:3C:4D:5E',
    printer: 'A4:5D:36:11:22:33',
    laptop: '3C:22:FB:9A:10:7D',
    router: '00:0C:29:AB:CD:01',
  };

  const SCENE = {
    title: 'An office LAN: a PC, a printer and a laptop on a switch, with a router to the internet',
    size: [1040, 520],
    zones: [{ id: 'lan', x: 400, y: 270, r: 300, color: 'blue', label: 'One local network (one broadcast domain)' }],
    devices: [
      { id: 'pc', type: 'pc', x: 160, y: 160, name: 'PC', mac: MAC.pc, ip: '192.168.1.10', role: 'Its network card (NIC) has the MAC address 00:1A:2B:3C:4D:5E.' },
      { id: 'printer', type: 'server', x: 160, y: 390, name: 'Printer', mac: MAC.printer, ip: '192.168.1.20', role: 'A network printer. Its NIC has its own MAC address.' },
      { id: 'sw', type: 'switch', x: 400, y: 270, name: 'Switch', role: 'Forwards frames by MAC address. See the Switch topic.' },
      { id: 'laptop', type: 'pc', x: 640, y: 160, name: 'Laptop', mac: MAC.laptop, ip: '192.168.1.30', role: 'Another device on the same LAN.' },
      { id: 'router', type: 'router', x: 640, y: 390, name: 'Router', mac: MAC.router, ip: '192.168.1.1', role: 'The edge of the LAN. MAC addresses are only used up to here.' },
      { id: 'net', type: 'cloud', x: 900, y: 390, name: 'Internet', role: 'Other networks. They never see the PC\'s MAC address.' },
    ],
    links: [
      { from: 'pc', to: 'sw' },
      { from: 'printer', to: 'sw' },
      { from: 'laptop', to: 'sw' },
      { from: 'router', to: 'sw' },
      { from: 'router', to: 'net' },
    ],
    labels: [
      { id: 'mac-pc', type: 'code', near: 'pc', dy: -70, text: MAC.pc },
      { id: 'oui', type: 'tag', near: 'pc', dx: -60, dy: -112, text: 'OUI: 00:1A:2B (maker)', color: 'violet', hidden: true },
      { id: 'nic', type: 'tag', near: 'pc', dx: 120, dy: -112, text: 'NIC part: 3C:4D:5E', color: 'green', hidden: true },
      { id: 'mac-printer', type: 'code', near: 'printer', dy: 70, text: MAC.printer, hidden: true },
      { id: 'mac-laptop', type: 'code', near: 'laptop', dy: -70, text: MAC.laptop, hidden: true },
      { id: 'mac-router', type: 'code', near: 'router', dy: 70, text: MAC.router, hidden: true },
      { id: 'bcast', type: 'code', x: 400, y: 70, text: 'dst FF:FF:FF:FF:FF:FF (everyone)', color: 'amber', hidden: true },
      { id: 'stop', type: 'tag', near: 'net', dy: -80, text: 'MAC addresses stop at the router', color: 'red', hidden: true },
    ],
    focus: ['pc', 'mac-pc'],
  };

  const ETH = (dst, src, note) => ({ kind: 'eth', name: 'Ethernet header', lines: [`dst ${dst}${note ? ` (${note})` : ''}`, `src ${src} (PC)`] });

  // Addresses to classify. A MAC is multicast when the lowest bit of its first byte is 1 (an odd first byte).
  const ADDRS = [
    { id: 'a1', mac: '00:1A:2B:3C:4D:5E', kind: 'Unicast', why: 'First byte 00 is even, so the group bit is 0: one device.' },
    { id: 'a2', mac: 'A4:5D:36:11:22:33', kind: 'Unicast', why: 'First byte A4 (1010 0100) ends in 0: unicast.' },
    { id: 'a3', mac: '3C:22:FB:9A:10:7D', kind: 'Unicast', why: 'First byte 3C ends in binary 0: unicast.' },
    { id: 'a4', mac: 'F8:FF:C2:11:22:33', kind: 'Unicast', why: 'Lots of Fs, but the first byte F8 (1111 1000) is even: unicast. Only all Fs is broadcast.' },
    { id: 'a5', mac: 'B8:27:EB:45:67:89', kind: 'Unicast', why: 'First byte B8 is even: one device (this OUI belongs to the Raspberry Pi Foundation).' },
    { id: 'a6', mac: '01:00:5E:00:00:FB', kind: 'Multicast', why: '01:00:5E is the start of IPv4 multicast MACs. First byte 01 is odd: a group.' },
    { id: 'a7', mac: '33:33:00:00:00:01', kind: 'Multicast', why: '33:33 starts every IPv6 multicast MAC. 33 is odd: a group.' },
    { id: 'a8', mac: '01:80:C2:00:00:00', kind: 'Multicast', why: '01:80:C2:00:00:00 is the group address switches use for Spanning Tree. 01 is odd.' },
    { id: 'a9', mac: '33:33:FF:3C:4D:5E', kind: 'Multicast', why: 'An IPv6 multicast MAC (33:33), used when looking up a neighbour\'s address.' },
    { id: 'a10', mac: 'FF:FF:FF:FF:FF:FF', kind: 'Broadcast', why: 'All 48 bits are 1: the broadcast address. Every device on the LAN reads it.' },
  ];

  const PAIRS = [
    { id: 'm-mac', term: 'MAC address', answer: '48-bit hardware address of a network interface' },
    { id: 'm-oui', term: 'OUI', answer: 'First 24 bits: identifies the manufacturer' },
    { id: 'm-nic', term: 'NIC-specific part', answer: 'Last 24 bits: chosen by the manufacturer for each card' },
    { id: 'm-bcast', term: 'FF:FF:FF:FF:FF:FF', answer: 'Broadcast: every device on the LAN' },
    { id: 'm-win', term: '00-1A-2B-3C-4D-5E', answer: 'Windows format (hyphens)' },
    { id: 'm-cisco', term: '001a.2b3c.4d5e', answer: 'Cisco format (dots, groups of four)' },
    { id: 'm-l2', term: 'OSI layer', answer: 'Layer 2, Data Link' },
    { id: 'm-random', term: 'MAC randomization', answer: 'Phones use a made-up MAC per Wi-Fi network for privacy' },
    { id: 'm-filter', term: 'MAC filtering', answer: 'Allowing only listed MACs: weak, because MACs can be spoofed' },
  ];

  StudyData.add({
    id: 'mac-address',
    name: 'MAC Address',

    terms: [
      { term: 'MAC address', def: 'Media Access Control address: a 48-bit hardware address for a network interface, used to deliver frames on the local network.' },
      { term: 'NIC', def: 'Network interface card (or adapter): the hardware that connects a device to a network. Each one has a MAC address.' },
      { term: 'OUI', def: 'Organizationally Unique Identifier: the first 24 bits (3 bytes) of a MAC address, assigned to the manufacturer by the IEEE.' },
      { term: 'Burned-in address (BIA)', def: 'The MAC address stored in the NIC at the factory. Software can override it.' },
      { term: 'Unicast MAC', def: 'An address for one interface. The lowest bit of the first byte is 0.' },
      { term: 'Broadcast MAC', def: 'FF:FF:FF:FF:FF:FF. Every device on the local network accepts the frame.' },
      { term: 'Multicast MAC', def: 'An address for a group of interfaces. The lowest bit of the first byte is 1, as in 01:00:5E:… for IPv4 multicast.' },
      { term: 'Frame', def: 'The Layer 2 PDU. Its Ethernet header carries the destination and source MAC addresses.' },
      { term: 'MAC spoofing', def: 'Changing the MAC address a device sends, to pretend to be another device or get around a filter.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Every network interface has a MAC address: its name on the local network. Press Play to take one apart and watch frames use it.',
      steps: [
        {
          caption: 'The PC\'s network card has a **MAC address**: `00:1A:2B:3C:4D:5E`. It\'s **48 bits**, written as **12 hex digits** in six pairs. It\'s set at the factory and identifies this interface on the local network.',
          focus: ['pc', 'mac-pc'],
          labels: [],
        },
        {
          caption: 'The first half, **00:1A:2B**, is the **OUI**: the IEEE gives it to the manufacturer. The second half, **3C:4D:5E**, is picked by the manufacturer so every card it makes is different.',
          focus: ['pc', 'mac-pc', 'oui', 'nic'],
          labels: ['oui', 'nic'],
        },
        {
          caption: 'The PC prints. Its **frame** carries a destination MAC (the printer\'s) and a source MAC (its own). The switch reads the destination and sends the frame only to the printer: **unicast**.',
          focus: ['pc', 'sw', 'printer', 'pc-sw', 'printer-sw', 'mac-pc', 'mac-printer'],
          labels: ['mac-printer'],
          packet: { path: ['pc', 'sw', 'printer'], label: 'to A4:5D…' },
          status: { printer: 'ok' },
          pdu: { title: 'The frame from the PC', parts: [ETH(MAC.printer, MAC.pc, 'printer'), { kind: 'data', name: 'Data', lines: ['print job'] }] },
        },
        {
          caption: 'A frame to **FF:FF:FF:FF:FF:FF** is a **broadcast**: every device on the LAN reads it. Devices broadcast when they don\'t know who to ask yet, as in [ARP](#arp) and [DHCP](#dhcp).',
          focus: ['pc', 'sw', 'printer', 'laptop', 'router', 'pc-sw', 'printer-sw', 'laptop-sw', 'router-sw', 'bcast'],
          labels: ['bcast'],
          packet: { path: ['pc', 'sw'], label: 'broadcast', color: 'amber' },
          status: { printer: 'ok', laptop: 'ok', router: 'ok' },
          pdu: { title: 'A broadcast frame', parts: [ETH('FF:FF:FF:FF:FF:FF', MAC.pc, 'everyone'), { kind: 'data', name: 'Data', lines: ['who has 192.168.1.30?'] }] },
        },
        {
          caption: 'To reach the internet, the PC addresses the frame to the **router\'s MAC**. The router strips that frame off and builds a **new one** for the next link. MAC addresses only matter **on the local network**; IP addresses go end to end.',
          focus: ['pc', 'sw', 'router', 'net', 'pc-sw', 'router-sw', 'router-net', 'mac-router', 'stop'],
          labels: ['mac-router', 'stop'],
          packet: { path: ['pc', 'sw', 'router', 'net'], label: 'to router' },
          pdu: { title: 'The frame leaving the PC', parts: [ETH(MAC.router, MAC.pc, 'router'), { kind: 'ip', name: 'IP header', lines: ['src 192.168.1.10', 'dst 93.184.216.34'] }, { kind: 'data', name: 'Data', lines: ['web request'] }] },
        },
        {
          caption: 'A MAC address isn\'t a secret or a password. Software can change it (**spoofing**), and phones use a **random MAC** for each Wi-Fi network for privacy. That\'s why **MAC filtering** is weak security.',
          focus: ['laptop', 'mac-laptop'],
          labels: ['mac-laptop'],
        },
      ],
      notes: [
        {
          title: 'MAC address vs IP address',
          block: {
            type: 'table',
            caption: 'The two addresses every device has',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'what', label: '' },
              { key: 'mac', label: 'MAC address' },
              { key: 'ip', label: 'IP address' },
            ],
            rows: [
              { id: 'r1', what: 'Layer', mac: '2, Data Link', ip: '3, Network' },
              { id: 'r2', what: 'Size', mac: '48 bits (12 hex digits)', ip: '32 bits (IPv4) or 128 bits (IPv6)' },
              { id: 'r3', what: 'Set by', mac: 'The manufacturer (burned in)', ip: 'An admin, or DHCP' },
              { id: 'r4', what: 'Reach', mac: 'The local network only', ip: 'End to end, across routers' },
              { id: 'r5', what: 'Example', mac: '00:1A:2B:3C:4D:5E', ip: '192.168.1.10' },
            ],
          },
        },
        {
          title: 'How it\'s written',
          list: [
            '`00:1A:2B:3C:4D:5E`: colons, used by Linux and macOS.',
            '`00-1A-2B-3C-4D-5E`: hyphens, used by Windows (`ipconfig /all` shows it as "Physical Address").',
            '`001a.2b3c.4d5e`: three groups of four, used by Cisco.',
            'All three are the same address; case doesn\'t matter.',
          ],
        },
        {
          title: 'Unicast, multicast or broadcast?',
          list: [
            '**Broadcast**: all Fs, FF:FF:FF:FF:FF:FF. Every device on the LAN.',
            '**Multicast**: the first byte is **odd** (its lowest bit is 1). IPv4 multicast MACs start 01:00:5E; IPv6 ones start 33:33.',
            '**Unicast**: the first byte is **even**. One interface.',
          ],
        },
        {
          title: 'Finding a MAC address',
          list: [
            'Windows: `ipconfig /all` or `getmac`.',
            'Linux: `ip link` (look for "link/ether").',
            'macOS: `ifconfig en0` (look for "ether").',
            'Another device on the LAN: `arp -a` shows the MACs your computer has learned. See [ARP](#arp).',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'MAC is the name on the door; IP is the street address. The postman (router) needs the street address; inside the building, the name on the door is enough.',
            'Odd first byte = a group (multicast). Even = one device.',
          ],
        },
      ],
      caveats: [
        'Strictly, the first byte also has a second flag: the "locally administered" bit (the second-lowest bit). Random MACs on phones set it, which is why they often start with something like x2, x6, xA or xE.',
        'Wi-Fi uses MAC addresses too, and so do most other LAN technologies. Some newer devices use 64-bit EUI-64 identifiers in places, such as building IPv6 addresses.',
        'The PC\'s OUI here (00:1A:2B) is just an example value.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'What kind?', type: 'sort', intro: 'Unicast, multicast or broadcast? Look at the first byte. 9 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ADDRS,
      deck: 'terms',
      sort: {
        rounds: 9,
        mix: 'even',
        options: ['Unicast', 'Multicast', 'Broadcast'],
        question: 'Unicast, multicast or broadcast?',
        noun: 'addresses',
        name: (r) => r.mac,
        answer: (r) => r.kind,
        explain: (r) => r.why,
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'mac-terms', label: 'Term → Meaning', items: PAIRS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'How long is a MAC address?', choices: ['48 bits', '32 bits', '64 bits', '128 bits'], answer: 0, explain: '48 bits, written as 12 hex digits. IPv4 addresses are 32 bits; IPv6 is 128.' },
        { q: 'What does the first half of a MAC address identify?', choices: ['The manufacturer (the OUI)', 'The network the device is on', 'The device\'s IP address', 'The switch port'], answer: 0, explain: 'The first 24 bits are the OUI, assigned to the manufacturer by the IEEE.' },
        { q: 'At which OSI layer are MAC addresses used?', choices: ['Layer 2, Data Link', 'Layer 3, Network', 'Layer 1, Physical', 'Layer 4, Transport'], answer: 0, explain: 'MAC addresses are in the Ethernet header of a frame: Layer 2.' },
        { q: 'Which is the Ethernet broadcast address?', choices: ['FF:FF:FF:FF:FF:FF', '00:00:00:00:00:00', '255.255.255.255', '01:00:5E:00:00:01'], answer: 0, explain: 'All 48 bits set to 1. 255.255.255.255 is the IPv4 broadcast; 01:00:5E… is multicast.' },
        { q: 'A PC sends a packet to a web server on the internet. Whose MAC address is the destination of the frame that leaves the PC?', choices: ['The default gateway (router)', 'The web server', 'The switch', 'The DNS server'], answer: 0, explain: 'MAC addresses only work on the local network, so the frame goes to the router. The IP header still holds the web server\'s address.' },
        { q: 'Which command shows a Windows PC\'s MAC address?', choices: ['ipconfig /all', 'ping', 'tracert', 'nslookup'], answer: 0, explain: 'ipconfig /all lists each adapter\'s "Physical Address". getmac also works.' },
        { q: 'An admin sets up MAC filtering on a Wi-Fi network. Why isn\'t that strong security?', choices: ['MAC addresses can be seen on the air and spoofed', 'MAC addresses change every hour', 'Routers can\'t read MAC addresses', 'It only works for wired devices'], answer: 0, explain: 'MACs are sent unencrypted in every frame, and software can copy an allowed one.' },
        { q: 'Which of these is the same address as 00:1A:2B:3C:4D:5E?', choices: ['001a.2b3c.4d5e', '00:1A:2B:3C:4D', '0.26.43.60.77.94', '1A2B:3C4D:5E00'], answer: 0, explain: 'Cisco writes MACs in three groups of four hex digits. Same 12 digits, same address.' },
        { q: 'A user\'s phone shows a different MAC address on each Wi-Fi network. Why?', choices: ['MAC randomization, for privacy', 'The network card is failing', 'DHCP changes the MAC', 'The phone has several NICs'], answer: 0, explain: 'Modern phones use a random MAC per network so they can\'t be tracked from network to network.' },
        { q: 'Is 01:00:5E:00:00:FB a unicast, multicast or broadcast address?', choices: ['Multicast', 'Unicast', 'Broadcast', 'It isn\'t valid'], answer: 0, explain: 'The first byte, 01, is odd, so it\'s a group address. 01:00:5E is the IPv4 multicast range.' },
        { q: 'Which device reads MAC addresses to decide where to send a frame on a LAN?', choices: ['A switch', 'A hub', 'A modem', 'A repeater'], answer: 0, explain: 'A switch learns which MAC is on which port and forwards frames there. A hub just repeats everything.' },
      ],
    },
  });
})();
