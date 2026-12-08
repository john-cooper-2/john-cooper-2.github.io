// study/data/osi-model.js
// Topic 1: the OSI model. Learn mode uses the 'layers' view (views.js).
(function () {
  'use strict';

  // A small network for the practice scene challenges.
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

  const LAYERS = [
    'Layer 7 Application', 'Layer 6 Presentation', 'Layer 5 Session', 'Layer 4 Transport',
    'Layer 3 Network', 'Layer 2 Data Link', 'Layer 1 Physical',
  ];

  StudyData.add({
    id: 'osi-model',
    name: 'OSI Model',

    terms: [
      { term: 'OSI model', def: 'Open Systems Interconnection model: a 7-layer reference model that splits network communication into layers, each with one job.' },
      { term: 'Layer', def: 'One level of the model. Each layer provides a service to the layer above it and uses the layer below it.' },
      { term: 'PDU', def: 'Protocol data unit: what a chunk of data is called at a layer. Data (Layers 5–7), segment (4), packet (3), frame (2), bits (1).' },
      { term: 'Encapsulation', def: 'Adding a layer\'s header (and at Layer 2, a trailer) as data moves down the layers to be sent.' },
      { term: 'De-encapsulation', def: 'Removing each layer\'s header as data moves up the layers on the device that receives it.' },
      { term: 'MAC address', def: 'A 48-bit hardware address used at Layer 2 to deliver frames on the local network, e.g. 00:1A:2B:3C:4D:5E.' },
      { term: 'IP address', def: 'A logical address used at Layer 3 to deliver packets across networks, e.g. 192.168.1.10.' },
      { term: 'Port number', def: 'A 16-bit number (0–65535) used at Layer 4 to say which application or service the data is for, e.g. 443 for HTTPS.' },
      { term: 'Bottom-up troubleshooting', def: 'Checking Layer 1 first (cables, link lights), then working up the layers until you find the problem.' },
    ],

    learn: {
      view: 'layers',
      intro: 'The OSI model splits networking into 7 layers, each with one job. Pick a layer, or press Play to go from Layer 7 down to Layer 1.',
      layers: [
        {
          n: 7, name: 'Application',
          job: 'Provides network services to applications, such as web browsing, email and name lookups.',
          pdu: 'Data',
          addressing: 'None at this layer. Apps use names like URLs and hostnames, which DNS turns into IP addresses.',
          protocols: ['HTTP', 'HTTPS', 'DNS', 'DHCP', 'SMTP', 'FTP', 'SSH', 'SNMP'],
          devices: ['End devices (PCs, servers)', 'Proxies', 'Next-generation firewalls', 'Layer 7 load balancers'],
          breaks: 'You can ping 8.8.8.8 but websites won\'t load by name: DNS, a Layer 7 service, isn\'t answering.',
        },
        {
          n: 6, name: 'Presentation',
          job: 'Puts data in a form both sides understand: translating, encrypting and compressing it.',
          pdu: 'Data',
          addressing: 'None',
          protocols: ['Encryption such as TLS/SSL', 'Character encoding (ASCII, UTF-8)', 'File formats (JPEG, GIF, MPEG)'],
          devices: ['End devices'],
          breaks: 'Text arrives as garbled symbols because the two sides use different character encodings, or a secure connection fails during encryption.',
        },
        {
          n: 5, name: 'Session',
          job: 'Opens, manages and closes conversations (sessions) between applications.',
          pdu: 'Data',
          addressing: 'None',
          protocols: ['NetBIOS', 'RPC (remote procedure call)'],
          devices: ['End devices'],
          breaks: 'A remote session keeps timing out or dropping, so you have to log in again.',
        },
        {
          n: 4, name: 'Transport',
          job: 'Delivers data between applications on two hosts using port numbers, either reliably (TCP) or quickly without guarantees (UDP).',
          pdu: 'Segment (TCP) or datagram (UDP)',
          addressing: 'Port numbers, e.g. 443 for HTTPS, 53 for DNS',
          protocols: ['TCP', 'UDP'],
          devices: ['End devices', 'Firewalls that filter by port', 'Layer 4 load balancers'],
          breaks: 'A firewall blocks TCP port 443: the server answers pings, but the website won\'t load.',
        },
        {
          n: 3, name: 'Network',
          job: 'Moves packets between different networks, choosing a path based on IP addresses.',
          pdu: 'Packet',
          addressing: 'IP addresses (IPv4 and IPv6)',
          protocols: ['IPv4', 'IPv6', 'ICMP', 'IPsec', 'OSPF'],
          devices: ['Routers', 'Layer 3 (multilayer) switches', 'Firewalls that filter by IP address'],
          breaks: 'A PC has the wrong default gateway or subnet mask: it reaches devices on its own network but nothing beyond it.',
        },
        {
          n: 2, name: 'Data Link',
          job: 'Moves frames between devices on the same local network using MAC addresses, and detects frames damaged on the way.',
          pdu: 'Frame',
          addressing: 'MAC addresses',
          protocols: ['Ethernet (802.3)', 'Wi-Fi (802.11)', 'ARP', 'PPP', 'VLAN tagging (802.1Q)', 'STP'],
          devices: ['Switches', 'Bridges', 'Wireless access points', 'Network interface cards (NICs)'],
          breaks: 'The PC\'s switch port is in the wrong VLAN: the link light is on, but it can\'t reach anything on its intended network.',
        },
        {
          n: 1, name: 'Physical',
          job: 'Sends raw bits as electrical, light or radio signals over cables or through the air.',
          pdu: 'Bits',
          addressing: 'None: just signals',
          protocols: ['Cabling standards (e.g. 1000BASE-T)', 'RJ45 and fiber connectors', 'Radio frequencies used by Wi-Fi'],
          devices: ['Hubs', 'Repeaters', 'Cables and connectors', 'Media converters', 'Modems'],
          breaks: 'A cable is unplugged, damaged, or longer than Ethernet\'s 100-meter limit for copper: there\'s no link light.',
        },
      ],
      mnemonics: [
        {
          id: 'up', label: '1 → 7', phrase: 'Please Do Not Throw Sausage Pizza Away',
          words: { 1: 'Please', 2: 'Do', 3: 'Not', 4: 'Throw', 5: 'Sausage', 6: 'Pizza', 7: 'Away' },
        },
        {
          id: 'down', label: '7 → 1', phrase: 'All People Seem To Need Data Processing',
          words: { 7: 'All', 6: 'People', 5: 'Seem', 4: 'To', 3: 'Need', 2: 'Data', 1: 'Processing' },
        },
      ],
      notes: [
        {
          title: 'Why have layers?',
          text: [
            'Each layer does one job and only talks to the layers above and below it. That means one layer can change without the others noticing: a browser works the same whether the PC is on Wi-Fi or a cable.',
            'It also gives troubleshooting an order. Start at Layer 1 (is it plugged in?) and work up.',
          ],
        },
        {
          title: 'Know for the exam',
          list: [
            'Layer numbers, names and PDUs: **data, segment, packet, frame, bits**.',
            'Addressing: **ports** at Layer 4, **IP addresses** at Layer 3, **MAC addresses** at Layer 2.',
            'Devices: a **hub** works at Layer 1, a **switch** at Layer 2, a **router** at Layer 3.',
            'A **multilayer switch** works at Layers 2 and 3.',
          ],
        },
      ],
      caveats: [
        'Real protocols don\'t always fit one layer. **TLS/SSL** is usually taught at Layer 6 for exams, but it is also described as sitting between the Transport and Application layers. **ARP** is placed at Layer 2 here (as CompTIA does), but it connects Layer 3 addresses to Layer 2 addresses. Use the layer your exam\'s objectives use.',
        'The TCP/IP model merges Layers 5–7 into one Application layer, so protocols like HTTP and SMB handle all three layers\' jobs themselves.',
      ],
    },

    practice: {
      quiz: [
        {
          q: 'At which OSI layer does a router decide where to forward a packet?',
          choices: ['Layer 2, Data Link', 'Layer 3, Network', 'Layer 4, Transport', 'Layer 7, Application'],
          answer: 1,
          explain: 'Routers read the destination IP address, which is Layer 3 (Network) information, and pick the next hop from their routing table.',
        },
        {
          q: 'What is the PDU called at the Data Link layer?',
          choices: ['Segment', 'Packet', 'Frame', 'Bits'],
          answer: 2,
          explain: 'Layer 2 wraps the packet in a header and trailer to make a frame. Segment is Layer 4, packet is Layer 3, bits is Layer 1.',
        },
        {
          q: 'A user can ping a web server by its IP address but can\'t reach it by name. Which layer is the problem most likely at?',
          choices: ['Layer 1, Physical', 'Layer 2, Data Link', 'Layer 3, Network', 'Layer 7, Application'],
          answer: 3,
          explain: 'A working ping by IP shows Layers 1–3 are fine. Turning names into IP addresses is DNS\'s job, and DNS is an Application-layer (Layer 7) service.',
        },
        {
          q: 'Which device works mainly at Layer 2?',
          choices: ['Hub', 'Switch', 'Router', 'Repeater'],
          answer: 1,
          explain: 'A switch forwards frames using MAC addresses (Layer 2). Hubs and repeaters only repeat signals (Layer 1); routers work at Layer 3.',
        },
        {
          q: 'Which layer handles encryption and data formats such as character encoding?',
          choices: ['Presentation', 'Session', 'Transport', 'Data Link'],
          answer: 0,
          explain: 'The Presentation layer (Layer 6) translates, encrypts and compresses data so the receiving application can read it.',
        },
        {
          q: 'A technician sees no link light on a PC\'s network card. Working bottom-up, which layer is the problem at?',
          choices: ['Physical', 'Data Link', 'Network', 'Transport'],
          answer: 0,
          explain: 'No link light means no signal on the cable: a Layer 1 (Physical) problem, such as a bad or unplugged cable.',
        },
        {
          q: 'Which layer uses port numbers to deliver data to the right application?',
          choices: ['Network', 'Transport', 'Session', 'Application'],
          answer: 1,
          explain: 'TCP and UDP, the Transport-layer (Layer 4) protocols, use port numbers to tell services apart, such as 80 for HTTP and 443 for HTTPS.',
        },
      ],
      order: {
        prompt: 'Put the OSI layers in order, from Layer 7 at the top to Layer 1 at the bottom.',
        items: ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data Link', 'Physical'],
        explain: 'From the top: All People Seem To Need Data Processing. From the bottom: Please Do Not Throw Sausage Pizza Away.',
      },
      match: {
        prompt: 'Match each item to the OSI layer it belongs to.',
        options: LAYERS,
        pairs: [
          { item: 'Router', answer: 'Layer 3 Network' },
          { item: 'Switch', answer: 'Layer 2 Data Link' },
          { item: 'Hub', answer: 'Layer 1 Physical' },
          { item: 'Port numbers', answer: 'Layer 4 Transport' },
          { item: 'MAC addresses', answer: 'Layer 2 Data Link' },
          { item: 'DNS', answer: 'Layer 7 Application' },
          { item: 'Segment', answer: 'Layer 4 Transport' },
          { item: 'Character encoding (ASCII)', answer: 'Layer 6 Presentation' },
        ],
        explain: 'More than one item can belong to the same layer: a switch and MAC addresses are both Layer 2.',
      },
      scene: {
        def: SCENE,
        challenges: [
          {
            prompt: 'Click the device that forwards packets between networks using IP addresses (Layer 3).',
            answer: { device: 'r1' },
            explain: 'The router connects the local network to the server\'s network and forwards packets by destination IP address: Layer 3.',
          },
          {
            prompt: 'Click the device that forwards frames inside the local network using MAC addresses (Layer 2).',
            answer: { device: 'sw' },
            explain: 'The switch learns which MAC address is on which port and forwards frames only where they need to go: Layer 2.',
          },
        ],
      },
      flashcards: [
        { front: 'Layer 7', back: 'Application: network services for apps (HTTP, DNS, SMTP). PDU: data.' },
        { front: 'Layer 6', back: 'Presentation: formatting, encryption and compression. PDU: data.' },
        { front: 'Layer 5', back: 'Session: opens, manages and closes sessions. PDU: data.' },
        { front: 'Layer 4', back: 'Transport: TCP and UDP, port numbers. PDU: segment (TCP) or datagram (UDP).' },
        { front: 'Layer 3', back: 'Network: IP addresses and routing. Routers. PDU: packet.' },
        { front: 'Layer 2', back: 'Data Link: MAC addresses and frames. Switches. PDU: frame.' },
        { front: 'Layer 1', back: 'Physical: signals on cables and radio. Hubs, cables. PDU: bits.' },
        { front: 'PDUs from top to bottom', back: 'Data → segment → packet → frame → bits.' },
      ],
    },
  });
})();
