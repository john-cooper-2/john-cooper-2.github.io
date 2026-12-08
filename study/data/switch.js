// study/data/switch.js
// Switches. Learn mode is a 'scene': four PCs on one switch, with the switch's MAC address table
// drawn under it. The steps show learning, flooding, forwarding, broadcasts, and how a switch
// differs from a hub. Practice: a sort of behaviours by device (hub, switch or router), a quiz,
// matching and flashcards.
(function () {
  'use strict';

  const MAC = { a: 'aaaa.aaaa.000a', b: 'bbbb.bbbb.000b', c: 'cccc.cccc.000c', d: 'dddd.dddd.000d' };

  const SCENE = {
    title: 'Four PCs connected to one switch, with the switch\'s MAC address table below it',
    size: [1040, 560],
    devices: [
      { id: 'a', type: 'pc', x: 150, y: 120, name: 'PC A', mac: MAC.a, ip: '192.168.1.10', role: 'Plugged into switch port Fa0/1.' },
      { id: 'b', type: 'pc', x: 150, y: 400, name: 'PC B', mac: MAC.b, ip: '192.168.1.11', role: 'Plugged into port Fa0/2.' },
      { id: 'sw', type: 'switch', x: 460, y: 260, name: 'Switch', role: 'Learns which MAC address is on which port, and forwards each frame only where it needs to go.' },
      { id: 'c', type: 'pc', x: 770, y: 120, name: 'PC C', mac: MAC.c, ip: '192.168.1.12', role: 'Plugged into port Fa0/3.' },
      { id: 'd', type: 'pc', x: 770, y: 400, name: 'PC D', mac: MAC.d, ip: '192.168.1.13', role: 'Plugged into port Fa0/4.' },
    ],
    links: [
      { from: 'a', to: 'sw' },
      { from: 'b', to: 'sw' },
      { from: 'c', to: 'sw' },
      { from: 'd', to: 'sw' },
    ],
    labels: [
      { id: 'p1', type: 'tag', near: 'sw', dx: -120, dy: -88, text: 'Fa0/1' },
      { id: 'p2', type: 'tag', near: 'sw', dx: -120, dy: 88, text: 'Fa0/2' },
      { id: 'p3', type: 'tag', near: 'sw', dx: 120, dy: -88, text: 'Fa0/3' },
      { id: 'p4', type: 'tag', near: 'sw', dx: 120, dy: 88, text: 'Fa0/4' },
      { id: 'mt-head', type: 'text', x: 460, y: 432, text: 'MAC address table' },
      { id: 'mt-empty', type: 'code', x: 460, y: 470, text: '(empty)', color: 'grey', hidden: true },
      { id: 'mt-a', type: 'code', x: 460, y: 470, text: `Fa0/1   ${MAC.a}`, color: 'green', hidden: true },
      { id: 'mt-c', type: 'code', x: 460, y: 508, text: `Fa0/3   ${MAC.c}`, color: 'green', hidden: true },
      { id: 'flood', type: 'tag', x: 460, y: 60, text: 'Unknown destination: flood every other port', color: 'amber', hidden: true },
      { id: 'fwd', type: 'tag', x: 460, y: 60, text: 'Known destination: one port only', color: 'green', hidden: true },
      { id: 'bc', type: 'tag', x: 460, y: 60, text: 'Broadcast: always flooded', color: 'amber', hidden: true },
    ],
    focus: ['sw', 'mt-head'],
  };

  const FRAME = (dst, src, note) => ({ title: 'The frame', parts: [
    { kind: 'eth', name: 'Ethernet header', lines: [`dst ${dst}${note ? ` (${note})` : ''}`, `src ${src}`] },
    { kind: 'data', name: 'Data', lines: ['…'] },
  ] });

  // What does what? For the sort.
  const BEHAVIOURS = [
    { id: 'h1', text: 'Repeats every signal out of every port', answer: 'Hub' },
    { id: 'h2', text: 'All its ports share one collision domain', answer: 'Hub' },
    { id: 'h3', text: 'Works at Layer 1 and doesn\'t read addresses at all', answer: 'Hub' },
    { id: 'h4', text: 'Only runs at half duplex', answer: 'Hub' },
    { id: 's1', text: 'Learns which MAC address is on each port', answer: 'Switch' },
    { id: 's2', text: 'Floods a frame when it doesn\'t know the destination MAC', answer: 'Switch' },
    { id: 's3', text: 'Gives each port its own collision domain', answer: 'Switch' },
    { id: 's4', text: 'Can split one LAN into several VLANs', answer: 'Switch' },
    { id: 'r1', text: 'Forwards packets between different IP networks', answer: 'Router' },
    { id: 'r2', text: 'Stops broadcasts: each interface is its own broadcast domain', answer: 'Router' },
    { id: 'r3', text: 'Chooses a path using a routing table', answer: 'Router' },
    { id: 'r4', text: 'Is a PC\'s default gateway', answer: 'Router' },
  ];

  const PAIRS = [
    { id: 'k-learn', term: 'Learning', answer: 'Recording a frame\'s source MAC against the port it came in on' },
    { id: 'k-flood', term: 'Flooding', answer: 'Sending a frame out of every port except the one it came in on' },
    { id: 'k-fwd', term: 'Forwarding', answer: 'Sending a frame out of the one port its destination is on' },
    { id: 'k-filter', term: 'Filtering', answer: 'Dropping a frame whose destination is on the port it came in on' },
    { id: 'k-cam', term: 'CAM table', answer: 'Another name for the MAC address table' },
    { id: 'k-aging', term: 'Aging time', answer: 'How long an unused entry stays: 300 seconds by default on Cisco' },
    { id: 'k-coll', term: 'Collision domain', answer: 'One per switch port' },
    { id: 'k-bcast', term: 'Broadcast domain', answer: 'The whole switch, or one VLAN' },
    { id: 'k-vlan', term: 'VLAN', answer: 'A separate broadcast domain inside one switch' },
  ];

  StudyData.add({
    id: 'switch',
    name: 'Switch',

    terms: [
      { term: 'Switch', def: 'A Layer 2 device that connects devices on a LAN and forwards each frame only to the port where its destination MAC address is.' },
      { term: 'MAC address table', def: 'The switch\'s list of which MAC address was seen on which port. Also called the CAM table.' },
      { term: 'Learning', def: 'The switch reads the source MAC of every frame and records the port it came in on.' },
      { term: 'Flooding', def: 'Sending a frame out of every port except the one it arrived on. Done for broadcasts and for unknown destinations.' },
      { term: 'Forwarding', def: 'Sending a frame out of only the port its destination MAC is on.' },
      { term: 'Hub', def: 'An old Layer 1 device that repeats every signal out of every port. All ports share one collision domain.' },
      { term: 'Collision domain', def: 'The part of a network where two devices sending at once would collide. Each switch port is its own.' },
      { term: 'Broadcast domain', def: 'All the devices that receive each other\'s broadcasts. A switch (or one VLAN) is one; routers separate them.' },
      { term: 'Full duplex', def: 'Sending and receiving at the same time. Switch ports usually run full duplex, so there are no collisions.' },
      { term: 'VLAN', def: 'Virtual LAN: a group of switch ports that acts as its own separate network and broadcast domain.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'A switch starts knowing nothing and learns as frames pass through. Press Play to watch its MAC address table fill in.',
      steps: [
        {
          caption: 'The switch has just been turned on. Its **MAC address table** is **empty**: it doesn\'t know which PC is on which port yet.',
          focus: ['sw', 'mt-head', 'mt-empty', 'p1', 'p2', 'p3', 'p4'],
          labels: ['mt-empty'],
        },
        {
          caption: 'PC A sends a frame to PC C. The switch **learns**: the source is `aaaa.aaaa.000a`, and it came in on **Fa0/1**, so it writes that down.',
          focus: ['a', 'sw', 'a-sw', 'mt-head', 'mt-a', 'p1'],
          labels: ['mt-a'],
          packet: { path: ['a', 'sw'], label: 'to C' },
          pdu: FRAME(MAC.c, MAC.a, 'PC C'),
        },
        {
          caption: 'But the switch doesn\'t know where **PC C** is yet. So it **floods** the frame out of **every port except Fa0/1**. B and D see it and ignore it, because it isn\'t addressed to them; C accepts it.',
          focus: ['sw', 'b', 'c', 'd', 'b-sw', 'c-sw', 'd-sw', 'mt-head', 'mt-a', 'flood'],
          labels: ['mt-a', 'flood'],
          packet: { path: ['sw', 'c'], label: 'flooded', color: 'amber' },
          status: { b: 'bad', d: 'bad', c: 'ok' },
          pdu: FRAME(MAC.c, MAC.a, 'PC C'),
        },
        {
          caption: 'PC C replies. The switch **learns** C is on **Fa0/3**. It already knows A is on Fa0/1, so it **forwards** the reply out of **that port only**. B and D never see it.',
          focus: ['c', 'sw', 'a', 'c-sw', 'a-sw', 'mt-head', 'mt-a', 'mt-c', 'fwd'],
          labels: ['mt-a', 'mt-c', 'fwd'],
          packet: { path: ['c', 'sw', 'a'], label: 'reply', color: 'green' },
          status: { a: 'ok' },
          pdu: FRAME(MAC.a, MAC.c, 'PC A'),
        },
        {
          caption: 'From now on, A ↔ C traffic goes **only** between Fa0/1 and Fa0/3. Entries that aren\'t used **age out** after a while (300 seconds by default on Cisco), so moved devices get learned again.',
          focus: ['a', 'sw', 'c', 'a-sw', 'c-sw', 'mt-head', 'mt-a', 'mt-c', 'fwd'],
          labels: ['mt-a', 'mt-c', 'fwd'],
          packet: { path: ['a', 'sw', 'c'], label: 'to C' },
          status: { c: 'ok' },
        },
        {
          caption: 'A **broadcast** (to FF:FF:FF:FF:FF:FF) is **always flooded**, whatever the table says: every PC on the switch receives it. The switch is **one broadcast domain**; only a router or VLANs split it.',
          focus: ['b', 'sw', 'a', 'c', 'd', 'a-sw', 'b-sw', 'c-sw', 'd-sw', 'bc'],
          labels: ['mt-a', 'mt-c', 'bc'],
          packet: { path: ['b', 'sw'], label: 'broadcast', color: 'amber' },
          status: { a: 'ok', c: 'ok', d: 'ok' },
          pdu: FRAME('ffff.ffff.ffff', MAC.b, 'everyone'),
        },
      ],
      notes: [
        {
          title: 'What a switch does with each frame',
          list: [
            '**Learn** the source MAC and the port it arrived on.',
            '**Look up** the destination MAC in the table.',
            '**Forward** out of one port if it\'s known; **flood** out of all other ports if it\'s unknown or a broadcast.',
            '**Filter** (drop) it if the destination is on the same port it came in on.',
          ],
        },
        {
          title: 'Hub, switch and router',
          block: {
            type: 'table',
            caption: 'Three devices that connect things',
            noun: 'devices',
            search: false,
            columns: [
              { key: 'dev', label: 'Device' },
              { key: 'layer', label: 'OSI layer' },
              { key: 'uses', label: 'Decides by' },
              { key: 'coll', label: 'Collision domains' },
              { key: 'bc', label: 'Broadcast domains' },
            ],
            rows: [
              { id: 'hub', dev: 'Hub', layer: '1, Physical', uses: 'Nothing: repeats to all ports', coll: 'One for the whole hub', bc: 'One' },
              { id: 'sw', dev: 'Switch', layer: '2, Data Link', uses: 'MAC address', coll: 'One per port', bc: 'One (or one per VLAN)' },
              { id: 'rt', dev: 'Router', layer: '3, Network', uses: 'IP address', coll: 'One per interface', bc: 'One per interface' },
            ],
          },
        },
        {
          title: 'Seeing the table',
          block: {
            type: 'code',
            title: 'Cisco: show mac address-table',
            text: '          Mac Address Table\n-------------------------------------------\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n   1    aaaa.aaaa.000a    DYNAMIC     Fa0/1\n   1    cccc.cccc.000c    DYNAMIC     Fa0/3\nTotal Mac Addresses for this criterion: 2',
          },
        },
        {
          title: 'Managed and unmanaged switches',
          list: [
            '**Unmanaged**: plug and play, no settings. Home and small office.',
            '**Managed**: can be configured: VLANs, port security, Spanning Tree, monitoring, and often [PoE](#poe).',
            '**Layer 3 switch**: a managed switch that can also route between VLANs.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Switches learn from the source, forward by the destination.',
            'Don\'t know? Flood it. Know? Send it. Broadcast? Flood it anyway.',
          ],
        },
      ],
      caveats: [
        'Port names like Fa0/1 are Cisco\'s (FastEthernet 0/1); newer switches have Gi (Gigabit) ports. Other vendors name ports differently.',
        'The scene leaves out Spanning Tree Protocol, which switches use to stop loops when there are redundant links between them.',
        'Switches can also send multicast to just the interested ports (IGMP snooping); without it, multicast is flooded like a broadcast.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'Hub, switch or router?', type: 'sort', intro: 'Which device does each thing? 9 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: BEHAVIOURS,
      deck: 'terms',
      sort: {
        rounds: 9,
        mix: 'even',
        options: ['Hub', 'Switch', 'Router'],
        question: 'Hub, switch or router?',
        noun: 'behaviours',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          Hub: 'Hubs are Layer 1: they repeat signals to every port without reading anything.',
          Switch: 'Switches are Layer 2: they learn and forward by MAC address within one LAN.',
          Router: 'Routers are Layer 3: they forward by IP address between networks.',
        })[r.answer],
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'switch-terms', label: 'Term → Meaning', items: PAIRS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'A switch receives a frame for a MAC address that isn\'t in its table. What does it do?', choices: ['Floods it out of every port except the one it came in on', 'Drops it', 'Sends it to the router', 'Sends an ARP request'], answer: 0, explain: 'Unknown unicast frames are flooded. When the destination replies, the switch learns its port.' },
        { q: 'Which part of a frame does a switch use to fill its MAC address table?', choices: ['The source MAC address', 'The destination MAC address', 'The source IP address', 'The FCS'], answer: 0, explain: 'It learns from the source: "this MAC lives on the port this frame came in on".' },
        { q: 'At which OSI layer does a standard switch work?', choices: ['Layer 2', 'Layer 1', 'Layer 3', 'Layer 4'], answer: 0, explain: 'Switches forward frames by MAC address: Layer 2. (Layer 3 switches can also route.)' },
        { q: 'A 24-port switch has no VLANs configured. How many collision domains and broadcast domains does it have?', choices: ['24 collision domains, 1 broadcast domain', '1 collision domain, 24 broadcast domains', '24 of each', '1 of each'], answer: 0, explain: 'Every switch port is its own collision domain, but broadcasts reach every port, so it\'s one broadcast domain.' },
        { q: 'Which device repeats every frame out of every port and shares one collision domain?', choices: ['Hub', 'Switch', 'Router', 'Bridge'], answer: 0, explain: 'A hub is a Layer 1 repeater. Switches replaced hubs because they don\'t send everything everywhere.' },
        { q: 'What does a switch do with a broadcast frame?', choices: ['Floods it out of every port except the one it came in on', 'Forwards it to the router only', 'Drops it', 'Sends it back to the sender'], answer: 0, explain: 'Broadcasts go to everyone in the broadcast domain, so the switch floods them.' },
        { q: 'Which command shows the MAC address table on a Cisco switch?', choices: ['show mac address-table', 'show ip route', 'show arp', 'show vlan'], answer: 0, explain: 'show mac address-table lists each learned MAC with its VLAN and port.' },
        { q: 'A PC was moved from port 3 to port 7. Why does it still work a few moments later?', choices: ['The switch learns its MAC on port 7 from the next frame it sends', 'The admin must clear the table first', 'DHCP updates the switch', 'The router tells the switch'], answer: 0, explain: 'Learning happens on every frame. The old entry is replaced, or ages out.' },
        { q: 'Which would split one switch into separate broadcast domains?', choices: ['VLANs', 'Full duplex', 'A faster uplink', 'Port mirroring'], answer: 0, explain: 'Each VLAN is its own broadcast domain. A router (or Layer 3 switch) is needed to move traffic between them.' },
        { q: 'Why don\'t collisions happen on modern switched networks?', choices: ['Each port is its own collision domain and runs full duplex', 'Switches use encryption', 'Frames are smaller', 'Switches use CSMA/CA'], answer: 0, explain: 'With one device per port sending and receiving on separate pairs at once, there\'s nothing to collide with.' },
      ],
    },
  });
})();
