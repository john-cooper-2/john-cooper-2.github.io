// study/data/tcp-ip-model.js
// Topic 2: the TCP/IP model, side by side with OSI. Learn mode uses the 'compare' view (views.js).
(function () {
  'use strict';

  const SCENE = {
    title: 'A PC, a switch, a router and a server in a line',
    size: [900, 340],
    zones: [
      { id: 'lan', x: 210, y: 170, r: 190, color: 'blue', label: 'Local network' },
      { id: 'remote', x: 760, y: 170, r: 150, color: 'violet', label: 'Server network' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 170, name: 'PC', ip: '192.168.1.10', role: 'Client' },
      { id: 'sw', type: 'switch', x: 310, y: 170, name: 'Switch', role: 'Forwards frames by MAC address' },
      { id: 'r1', type: 'router', x: 510, y: 170, name: 'Router', ip: '192.168.1.1', role: 'Forwards packets by IP address' },
      { id: 'srv', type: 'server', x: 760, y: 170, name: 'Server', ip: '10.0.0.20', role: 'Web server' },
    ],
    links: [
      { from: 'pc', to: 'sw', active: true },
      { from: 'sw', to: 'r1', active: true },
      { from: 'r1', to: 'srv', active: true },
    ],
  };

  StudyData.add({
    id: 'tcp-ip-model',
    name: 'TCP/IP Model',

    terms: [
      { term: 'TCP/IP model', def: 'The 4-layer model the internet is actually built on: Application, Transport, Internet and Network Access.' },
      { term: 'Application layer', def: 'Covers OSI Layers 5–7: the protocols apps use (HTTP, DNS, SMTP), plus formatting, encryption and sessions.' },
      { term: 'Transport layer', def: 'Same as OSI Layer 4: TCP and UDP, which deliver data to the right application using ports.' },
      { term: 'Internet layer', def: 'Same as OSI Layer 3: IP addressing and routing packets between networks. Also called the Network layer.' },
      { term: 'Network Access layer', def: 'Covers OSI Layers 1–2: framing, MAC addresses and the physical signals. Also called the Link or Network Interface layer.' },
      { term: 'Reference model', def: 'A model used to describe and teach how networking works, like OSI. It isn\'t a set of protocols you run.' },
    ],

    learn: {
      view: 'compare',
      intro: 'TCP/IP has 4 layers where OSI has 7. Point at a TCP/IP layer to light up the OSI layers it covers, or press Play.',
      osi: [
        { n: 7, name: 'Application' },
        { n: 6, name: 'Presentation' },
        { n: 5, name: 'Session' },
        { n: 4, name: 'Transport' },
        { n: 3, name: 'Network' },
        { n: 2, name: 'Data Link' },
        { n: 1, name: 'Physical' },
      ],
      layers: [
        {
          name: 'Application', covers: [7, 6, 5],
          job: 'Everything the application needs: the protocol it speaks, plus formatting, encryption and managing the session.',
          pdu: 'Data',
          protocols: ['HTTP', 'HTTPS', 'DNS', 'DHCP', 'SMTP', 'SSH', 'FTP'],
        },
        {
          name: 'Transport', covers: [4],
          job: 'Delivers data between applications using ports. TCP is reliable and connection-based; UDP is faster and connectionless.',
          pdu: 'Segment (TCP) or datagram (UDP)',
          protocols: ['TCP', 'UDP'],
        },
        {
          name: 'Internet', aka: 'Network', covers: [3],
          job: 'Gives each packet source and destination IP addresses and routes it between networks.',
          pdu: 'Packet',
          protocols: ['IPv4', 'IPv6', 'ICMP', 'IPsec'],
        },
        {
          name: 'Network Access', aka: 'Link, Network Interface', covers: [2, 1],
          job: 'Gets frames onto the local network: MAC addresses, framing, and the signals on the cable or radio.',
          pdu: 'Frame, then bits',
          protocols: ['Ethernet', 'Wi-Fi (802.11)', 'PPP'],
        },
      ],
      notes: [
        {
          title: 'Why two models?',
          text: [
            'OSI is a **reference model**: it splits networking into small jobs so it\'s easier to learn and troubleshoot. TCP/IP is the **protocol suite** the internet actually runs on, so its layers follow real protocols.',
            'Exams use both. Troubleshooting questions usually speak OSI ("a Layer 2 problem"); protocol questions often speak TCP/IP.',
          ],
        },
        {
          title: 'The mapping to remember',
          list: [
            '**Application** = OSI 5, 6 and 7',
            '**Transport** = OSI 4',
            '**Internet** = OSI 3',
            '**Network Access** = OSI 1 and 2',
          ],
        },
      ],
      caveats: [
        'Some books, and some Cisco material, use a **5-layer** TCP/IP model that splits Network Access into Data Link and Physical. The original standard (RFC 1122) uses 4 layers. Check which version your exam\'s objectives use.',
        'Layer names vary too: the Internet layer is also called the Network layer, and Network Access is also called Link or Network Interface.',
      ],
    },

    practice: {
      quiz: [
        {
          q: 'Which TCP/IP layer corresponds to OSI Layers 5, 6 and 7?',
          choices: ['Application', 'Transport', 'Internet', 'Network Access'],
          answer: 0,
          explain: 'TCP/IP folds Session, Presentation and Application into a single Application layer.',
        },
        {
          q: 'In the TCP/IP model, which layer handles IP addressing and routing?',
          choices: ['Application', 'Transport', 'Internet', 'Network Access'],
          answer: 2,
          explain: 'The Internet layer matches OSI Layer 3. IP lives here, and routers work at this layer.',
        },
        {
          q: 'Which OSI layers does the TCP/IP Network Access layer cover?',
          choices: ['Layers 1 and 2', 'Layers 2 and 3', 'Layer 3 only', 'Layers 5, 6 and 7'],
          answer: 0,
          explain: 'Network Access (also called Link) covers Data Link (Layer 2) and Physical (Layer 1): framing, MAC addresses and signals.',
        },
        {
          q: 'TCP and UDP belong to which TCP/IP layer?',
          choices: ['Application', 'Transport', 'Internet', 'Network Access'],
          answer: 1,
          explain: 'They are the Transport layer protocols, the same as OSI Layer 4.',
        },
        {
          q: 'Which protocol belongs to the TCP/IP Internet layer?',
          choices: ['HTTP', 'UDP', 'ICMP', 'Ethernet'],
          answer: 2,
          explain: 'ICMP (used by ping) works alongside IP at the Internet layer. HTTP is Application, UDP is Transport, Ethernet is Network Access.',
        },
        {
          q: 'How many layers does the original TCP/IP model have?',
          choices: ['4', '5', '7', '3'],
          answer: 0,
          explain: 'Four: Application, Transport, Internet and Network Access. Some books teach a 5-layer version that splits Network Access in two.',
        },
      ],
      order: {
        prompt: 'Put the TCP/IP layers in order, from the top down.',
        items: ['Application', 'Transport', 'Internet', 'Network Access'],
        explain: 'Data starts at the Application layer and goes down to Network Access to be sent.',
      },
      match: {
        prompt: 'Match each protocol to its TCP/IP layer.',
        options: ['Application', 'Transport', 'Internet', 'Network Access'],
        pairs: [
          { item: 'HTTP', answer: 'Application' },
          { item: 'DNS', answer: 'Application' },
          { item: 'TCP', answer: 'Transport' },
          { item: 'UDP', answer: 'Transport' },
          { item: 'IP', answer: 'Internet' },
          { item: 'ICMP', answer: 'Internet' },
          { item: 'Ethernet', answer: 'Network Access' },
          { item: 'Wi-Fi (802.11)', answer: 'Network Access' },
        ],
        explain: 'Two protocols belong to each layer here.',
      },
      scene: {
        def: SCENE,
        challenges: [
          {
            prompt: 'Click the device that works at the Internet layer, choosing a path between networks.',
            answer: { device: 'r1' },
            explain: 'Routers forward packets by IP address, which is the Internet layer (OSI Layer 3).',
          },
          {
            prompt: 'A packet from the PC has reached the switch, on its way to the server. Click the link it crosses next.',
            answer: { link: 'sw-r1' },
            explain: 'The server is on another network, so the frame goes from the switch to the router, the default gateway, which sends it on to the server.',
          },
        ],
      },
      flashcards: [
        { front: 'Application layer (TCP/IP)', back: 'Covers OSI 5–7. HTTP, DNS, SMTP, SSH.' },
        { front: 'Transport layer (TCP/IP)', back: 'Same as OSI 4. TCP and UDP, port numbers.' },
        { front: 'Internet layer', back: 'Same as OSI 3. IP addressing and routing; ICMP.' },
        { front: 'Network Access layer', back: 'Covers OSI 1–2. Ethernet, Wi-Fi, MAC addresses, signals. Also called Link.' },
        { front: 'OSI vs. TCP/IP', back: 'OSI is a 7-layer reference model for learning and troubleshooting; TCP/IP is the 4-layer suite the internet runs on.' },
      ],
    },
  });
})();
