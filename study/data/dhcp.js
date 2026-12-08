// study/data/dhcp.js
// DHCP. Learn mode is a 'scene': a laptop joins an office network and gets its settings through
// the four DHCP messages (Discover, Offer, Request, Acknowledge), shown with their headers. Then
// lease renewal, and what happens when no server answers. Practice: put DORA in order, a quiz,
// matching and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A laptop joining a network with a switch, a DHCP server and another PC',
    size: [1040, 520],
    devices: [
      { id: 'lap', type: 'pc', x: 140, y: 260, name: 'New laptop', mac: '3C:22:FB:9A:10:7D', role: 'Just plugged in. It has no IP address yet, so it starts with 0.0.0.0.' },
      { id: 'sw', type: 'switch', x: 440, y: 260, name: 'Switch', role: 'Floods the broadcasts to every port.' },
      { id: 'dhcp', type: 'server', x: 780, y: 140, name: 'DHCP server', ip: '192.168.1.2', role: 'Hands out addresses from its pool, 192.168.1.100 to 192.168.1.199, with the mask, gateway and DNS server.' },
      { id: 'pc', type: 'pc', x: 780, y: 390, name: 'Other PC', ip: '192.168.1.101', role: 'Already has an address. It receives the broadcasts but ignores them.' },
    ],
    links: [
      { from: 'lap', to: 'sw' },
      { from: 'sw', to: 'dhcp' },
      { from: 'sw', to: 'pc' },
    ],
    labels: [
      { id: 'noip', type: 'code', near: 'lap', dy: -70, text: 'IP 0.0.0.0', color: 'red' },
      { id: 'hasip', type: 'code', near: 'lap', dy: -70, text: 'IP 192.168.1.105', color: 'green', hidden: true },
      { id: 'apipa', type: 'code', near: 'lap', dy: -70, text: 'IP 169.254.88.3 (APIPA)', color: 'amber', hidden: true },
      { id: 'pool', type: 'tag', near: 'dhcp', dy: -76, text: 'Pool .100 – .199', color: 'violet' },
      { id: 'd', type: 'tag', x: 440, y: 70, text: 'D · Discover', color: 'amber', hidden: true },
      { id: 'o', type: 'tag', x: 440, y: 70, text: 'O · Offer', color: 'green', hidden: true },
      { id: 'r', type: 'tag', x: 440, y: 70, text: 'R · Request', color: 'amber', hidden: true },
      { id: 'a', type: 'tag', x: 440, y: 70, text: 'A · Acknowledge', color: 'green', hidden: true },
      { id: 'lease', type: 'code', near: 'lap', dy: 74, text: 'lease 8 days · renew after 4', hidden: true },
    ],
    focus: ['lap', 'dhcp', 'noip', 'pool'],
  };

  const ETH = (dst, src) => ({ kind: 'eth', name: 'Ethernet', lines: [`dst ${dst}`, `src ${src}`] });
  const IP = (src, dst) => ({ kind: 'ip', name: 'IP', lines: [`src ${src}`, `dst ${dst}`] });
  const UDP = (s, d) => ({ kind: 'udp', name: 'UDP', lines: [`src port ${s}`, `dst port ${d}`] });

  const PAIRS = [
    { id: 'p-d', term: 'Discover', answer: 'Client broadcasts: "Is there a DHCP server?"' },
    { id: 'p-o', term: 'Offer', answer: 'Server: "You can have 192.168.1.105"' },
    { id: 'p-r', term: 'Request', answer: 'Client: "I\'ll take that one, please"' },
    { id: 'p-a', term: 'Acknowledge', answer: 'Server confirms; the lease starts' },
    { id: 'p-67', term: 'UDP 67', answer: 'The DHCP server\'s port' },
    { id: 'p-68', term: 'UDP 68', answer: 'The DHCP client\'s port' },
    { id: 'p-scope', term: 'Scope', answer: 'The range of addresses a server hands out, with its options' },
    { id: 'p-relay', term: 'DHCP relay', answer: 'Forwards DHCP broadcasts to a server on another subnet' },
    { id: 'p-lease', term: 'Lease', answer: 'How long the client may keep the address' },
    { id: 'p-apipa', term: '169.254.x.x', answer: 'No DHCP server answered' },
  ];

  StudyData.add({
    id: 'dhcp',
    name: 'DHCP',

    terms: [
      { term: 'DHCP', def: 'Dynamic Host Configuration Protocol: automatically gives devices an IP address, subnet mask, default gateway, DNS server and more.' },
      { term: 'DORA', def: 'The four messages that get a client an address: Discover, Offer, Request, Acknowledge.' },
      { term: 'Scope (pool)', def: 'The range of addresses a DHCP server can lease on one subnet, plus the options it hands out with them.' },
      { term: 'Lease', def: 'How long a client may use its address. It renews before the lease runs out.' },
      { term: 'Options', def: 'The extra settings DHCP sends: default gateway (router), DNS servers, domain name and others.' },
      { term: 'Reservation', def: 'A rule that always gives the same address to one MAC address.' },
      { term: 'Exclusion', def: 'Addresses inside a scope that the server must not hand out, kept for static use.' },
      { term: 'DHCP relay (IP helper)', def: 'A router feature that forwards DHCP broadcasts to a DHCP server on a different subnet.' },
      { term: 'APIPA', def: '169.254.x.x: an address a Windows client gives itself when no DHCP server answers. It only works on the local link.' },
      { term: 'Rogue DHCP server', def: 'An unauthorized DHCP server, which can hand out wrong settings. Switches block them with DHCP snooping.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'A new laptop needs an IP address, but doesn\'t know who to ask. Press Play to follow the four messages of DHCP: D, O, R, A.',
      steps: [
        {
          caption: 'The laptop has just connected. It has **no IP address** (0.0.0.0) and doesn\'t know where the DHCP server is. So it has to **broadcast**.',
          focus: ['lap', 'noip'],
          labels: [],
        },
        {
          caption: '**Discover**: "Is there a DHCP server out there?" It goes to **every** device: MAC FF:FF:FF:FF:FF:FF, IP 255.255.255.255, from UDP port **68** (client) to port **67** (server).',
          focus: ['lap', 'sw', 'dhcp', 'pc', 'lap-sw', 'sw-dhcp', 'sw-pc', 'noip', 'd'],
          labels: ['d'],
          packet: { path: ['lap', 'sw', 'dhcp'], label: 'Discover', color: 'amber' },
          status: { pc: 'bad', dhcp: 'ok' },
          pdu: { title: 'DHCP Discover (a broadcast)', parts: [ETH('FF:FF:FF:FF:FF:FF', '3C:22:FB:9A:10:7D'), IP('0.0.0.0', '255.255.255.255'), UDP(68, 67), { kind: 'data', name: 'DHCP', lines: ['Discover', 'my MAC 3C:22:FB:9A:10:7D'] }] },
        },
        {
          caption: '**Offer**: the server picks a free address from its pool and offers it: **192.168.1.105**, mask 255.255.255.0, gateway 192.168.1.1, DNS 192.168.1.2, for **8 days**.',
          focus: ['dhcp', 'sw', 'lap', 'sw-dhcp', 'lap-sw', 'o', 'pool'],
          labels: ['o'],
          packet: { path: ['dhcp', 'sw', 'lap'], label: 'Offer', color: 'green' },
          pdu: { title: 'DHCP Offer', parts: [ETH('3C:22:FB:9A:10:7D', 'server'), IP('192.168.1.2', '255.255.255.255'), UDP(67, 68), { kind: 'data', name: 'DHCP', lines: ['Offer 192.168.1.105', 'mask, gateway, DNS', 'lease 8 days'] }] },
        },
        {
          caption: '**Request**: the laptop says "I\'ll take **192.168.1.105**". It **broadcasts** this too, so that any other DHCP server that made an offer knows it wasn\'t chosen.',
          focus: ['lap', 'sw', 'dhcp', 'pc', 'lap-sw', 'sw-dhcp', 'sw-pc', 'r'],
          labels: ['r'],
          packet: { path: ['lap', 'sw', 'dhcp'], label: 'Request', color: 'amber' },
          status: { pc: 'bad' },
          pdu: { title: 'DHCP Request (a broadcast)', parts: [ETH('FF:FF:FF:FF:FF:FF', '3C:22:FB:9A:10:7D'), IP('0.0.0.0', '255.255.255.255'), UDP(68, 67), { kind: 'data', name: 'DHCP', lines: ['Request 192.168.1.105', 'server 192.168.1.2'] }] },
        },
        {
          caption: '**Acknowledge**: the server confirms and records the **lease**. The laptop now configures **192.168.1.105** with the mask, gateway and DNS server, and can start working.',
          focus: ['dhcp', 'sw', 'lap', 'sw-dhcp', 'lap-sw', 'a', 'hasip'],
          labels: ['a', 'hasip'],
          packet: { path: ['dhcp', 'sw', 'lap'], label: 'ACK', color: 'green' },
          status: { lap: 'ok' },
          pdu: { title: 'DHCP Acknowledge', parts: [ETH('3C:22:FB:9A:10:7D', 'server'), IP('192.168.1.2', '255.255.255.255'), UDP(67, 68), { kind: 'data', name: 'DHCP', lines: ['ACK 192.168.1.105', 'lease 8 days'] }] },
        },
        {
          caption: 'Halfway through the lease, the laptop asks the same server to **renew**, directly this time (unicast). If the server is down, it keeps trying, and at 87.5% asks **any** server. If the lease runs out, it must start again from Discover.',
          focus: ['lap', 'sw', 'dhcp', 'lap-sw', 'sw-dhcp', 'hasip', 'lease'],
          labels: ['hasip', 'lease'],
          packet: { path: ['lap', 'sw', 'dhcp'], label: 'renew' },
          status: { dhcp: 'ok' },
        },
        {
          caption: 'If **no server answers** at all, Windows gives itself an **APIPA** address, **169.254.x.x**. It can only talk to other APIPA devices on the same link: no gateway, no internet. Seeing 169.254 means "check DHCP".',
          focus: ['lap', 'apipa'],
          labels: ['apipa'],
          status: { lap: 'bad', dhcp: 'bad' },
        },
      ],
      notes: [
        {
          title: 'What DHCP hands out',
          list: [
            '**IP address** and **subnet mask**.',
            '**Default gateway** (option 3, "router").',
            '**DNS servers** (option 6) and the **domain name** (option 15).',
            '**Lease time** (option 51). Others exist, such as option 66 for phones and PXE boot servers.',
          ],
        },
        {
          title: 'DHCP across subnets: the relay',
          text: [
            'DHCP starts with broadcasts, and **routers don\'t forward broadcasts**. A client on another subnet would never reach the server.',
            'The fix is a **DHCP relay** on the client\'s router: it catches the broadcast and forwards it, as unicast, to the server. On Cisco this is `ip helper-address 192.168.1.2` on the client-facing interface.',
          ],
        },
        {
          title: 'Checking and renewing a lease',
          block: {
            type: 'code',
            title: 'Windows',
            text: 'C:\\> ipconfig /all          (shows the lease, DHCP server and settings)\nC:\\> ipconfig /release      (gives the address back)\nC:\\> ipconfig /renew        (runs DHCP again)\n\nLinux:  sudo dhclient -r eth0 && sudo dhclient eth0\n        (or nmcli connection up "Wired connection 1")',
          },
        },
        {
          title: 'Troubleshooting',
          list: [
            '**169.254.x.x address:** no DHCP server answered. Check the cable or Wi-Fi, the switch port\'s VLAN, the server, and the relay if the server is on another subnet.',
            '**Some devices get addresses, new ones don\'t:** the scope may be full (exhausted). Shorten leases or enlarge the pool.',
            '**Devices get the wrong gateway or a strange address range:** suspect a **rogue DHCP server**, such as a home router plugged into the office network.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'DORA the explorer: Discover, Offer, Request, Acknowledge.',
            'Server 67, client 68: the server comes first.',
          ],
        },
      ],
      caveats: [
        'Whether the Offer and Acknowledge are sent as broadcasts or unicast depends on a flag the client sets; the scene shows the common broadcast form.',
        '8 days is the default lease on a Windows DHCP server; home routers often use 24 hours. Renewal at 50% (T1) and rebinding at 87.5% (T2) are the standard defaults.',
        'IPv6 can configure hosts without DHCP (SLAAC), or with DHCPv6, which uses UDP 546 and 547.',
      ],
    },

    practice: {
      tabs: [
        { id: 'order', label: 'DORA in order', type: 'order', intro: 'Put the four messages in the order they\'re sent.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PAIRS,
      deck: 'terms',
      order: {
        prompt: 'Put the DHCP messages in order, from first to last',
        items: ['Discover (client broadcast)', 'Offer (server)', 'Request (client broadcast)', 'Acknowledge (server)'],
        explain: 'DORA: the client Discovers, the server Offers, the client Requests the offered address, and the server Acknowledges.',
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'dhcp-terms', label: 'Term → Meaning', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'What is the correct order of the DHCP messages?', choices: ['Discover, Offer, Request, Acknowledge', 'Request, Offer, Discover, Acknowledge', 'Discover, Request, Offer, Acknowledge', 'Offer, Discover, Acknowledge, Request'], answer: 0, explain: 'DORA: Discover, Offer, Request, Acknowledge.' },
        { q: 'Which ports does DHCP use?', choices: ['UDP 67 and 68', 'TCP 67 and 68', 'UDP 53', 'TCP 80 and 443'], answer: 0, explain: 'The server listens on UDP 67; the client uses UDP 68.' },
        { q: 'Why does a DHCP client send its Discover as a broadcast?', choices: ['It has no address yet and doesn\'t know where the server is', 'Broadcasts are faster than unicast', 'Routers require it', 'To find its default gateway'], answer: 0, explain: 'Without an address or a known server, broadcasting to everyone on the LAN is the only option.' },
        { q: 'PCs on a new subnet get 169.254.x.x addresses. The DHCP server is on a different subnet and works for everyone else. What is missing?', choices: ['A DHCP relay (ip helper-address) on the new subnet\'s router', 'A DNS server', 'A static route on the PCs', 'A bigger subnet mask'], answer: 0, explain: 'Routers don\'t forward broadcasts. A relay forwards the DHCP messages to the server.' },
        { q: 'Users suddenly get addresses in 10.0.0.x instead of the company\'s 192.168.1.x. What is the likely cause?', choices: ['A rogue DHCP server, such as a home router plugged into the network', 'The DHCP lease expired', 'DNS is down', 'The switch\'s MAC table is full'], answer: 0, explain: 'A second, unauthorized DHCP server answers some clients first. DHCP snooping on switches prevents it.' },
        { q: 'Which command makes a Windows PC request a new DHCP lease?', choices: ['ipconfig /renew', 'ipconfig /flushdns', 'netstat -r', 'ping -t'], answer: 0, explain: 'ipconfig /release gives the address up; ipconfig /renew runs DHCP again.' },
        { q: 'Which setting does a DHCP server normally NOT provide?', choices: ['The client\'s MAC address', 'The default gateway', 'DNS servers', 'The subnet mask'], answer: 0, explain: 'The MAC address belongs to the client\'s hardware. DHCP provides the IP settings.' },
        { q: 'When does a DHCP client first try to renew its lease?', choices: ['At 50% of the lease time', 'When the lease has expired', 'Every time it restarts only', 'At 10% of the lease time'], answer: 0, explain: 'At 50% (T1) it asks its server to renew. At 87.5% (T2) it asks any server.' },
        { q: 'New devices can\'t get addresses, but devices already connected work fine. What is a likely cause?', choices: ['The DHCP scope has run out of addresses', 'The DNS server is down', 'The default gateway is wrong', 'The switch is a hub'], answer: 0, explain: 'An exhausted scope has nothing left to offer new clients. Shorter leases or a larger pool fix it.' },
        { q: 'Which feature makes sure a printer always gets the same address from DHCP?', choices: ['A reservation', 'An exclusion', 'A relay', 'A short lease'], answer: 0, explain: 'A reservation ties an address to the printer\'s MAC address. An exclusion stops an address being handed out at all.' },
        { q: 'Why is the DHCP Request message broadcast, even though the client knows the server\'s address by then?', choices: ['So every server that made an offer knows which one was accepted', 'Because UDP can\'t do unicast', 'To update the switches\' MAC tables', 'To check for duplicate MAC addresses'], answer: 0, explain: 'Other servers can then put their offered addresses back in their pools.' },
      ],
    },
  });
})();
