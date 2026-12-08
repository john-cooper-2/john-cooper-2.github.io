// study/data/router-gateway.js
// Topic 5.1: routers and the default gateway. Learn mode uses the 'scene' view: two networks joined
// by a router, with a PC deciding whether each destination is local or needs the gateway.
(function () {
  'use strict';

  const SCENE = {
    title: 'Two networks joined by a router: PC 1, PC 2 and a switch on 192.168.1.0/24, and a server on 192.168.2.0/24',
    size: [1040, 560],
    zones: [
      { id: 'lanA', x: 215, y: 285, r: 215, color: 'blue', label: 'LAN A · 192.168.1.0/24' },
      { id: 'lanB', x: 800, y: 285, r: 195, color: 'green', label: 'LAN B · 192.168.2.0/24' },
    ],
    devices: [
      { id: 'pc1', type: 'pc', x: 105, y: 190, name: 'PC 1', ip: '192.168.1.10/24', mac: 'aa:aa:aa:00:00:10', role: 'Default gateway: 192.168.1.1' },
      { id: 'pc2', type: 'pc', x: 105, y: 390, name: 'PC 2', ip: '192.168.1.11/24', role: 'Default gateway: 192.168.1.1' },
      { id: 'sw1', type: 'switch', x: 270, y: 290, name: 'Switch' },
      { id: 'r1', type: 'router', x: 505, y: 290, name: 'R1', ip: 'G0/0 192.168.1.1 · G0/1 192.168.2.1', mac: 'G0/0: bb:bb:bb:00:00:01', role: 'Connects LAN A and LAN B. It is the default gateway for both.' },
      { id: 'sw2', type: 'switch', x: 720, y: 290, name: 'Switch' },
      { id: 'srv', type: 'server', x: 900, y: 290, name: 'Server', ip: '192.168.2.10/24', role: 'Default gateway: 192.168.2.1' },
    ],
    links: [
      { from: 'pc1', to: 'sw1' }, { from: 'pc2', to: 'sw1' }, { from: 'sw1', to: 'r1', active: true },
      { from: 'r1', to: 'sw2', active: true }, { from: 'sw2', to: 'srv' },
    ],
    labels: [
      { id: 'g0', type: 'tag', near: 'r1', dx: -88, dy: -62, text: 'G0/0 .1' },
      { id: 'g1', type: 'tag', near: 'r1', dx: 88, dy: -62, text: 'G0/1 .1', color: 'green' },
      { id: 'gw', type: 'code', near: 'pc1', dx: 40, dy: -78, text: 'gateway 192.168.1.1', hidden: true },
      { id: 'local', type: 'code', x: 330, y: 495, text: '192.168.1.11 is on 192.168.1.0/24 → local', hidden: true },
      { id: 'remote', type: 'code', x: 330, y: 495, text: '192.168.2.10 is not on 192.168.1.0/24 → gateway', color: 'amber', hidden: true },
      { id: 'table', type: 'code', near: 'r1', dy: 120, text: 'C 192.168.2.0/24 → G0/1', hidden: true },
      { id: 'badgw', type: 'code', near: 'pc1', dx: 40, dy: -78, text: 'gateway 192.168.1.254 (nothing there)', color: 'red', hidden: true },
    ],
    focus: ['r1', 'g0', 'g1'],
  };

  // The headers a frame carries, for the boxes under the caption.
  const frame = (title, dstMac, srcMac, srcIp, dstIp) => ({
    title,
    parts: [
      { kind: 'eth', name: 'Ethernet', lines: [`dst ${dstMac}`, `src ${srcMac}`], changed: true },
      { kind: 'ip', name: 'IP', lines: [`src ${srcIp}`, `dst ${dstIp}`] },
      { kind: 'data', name: 'Data', lines: ['request'] },
    ],
  });

  StudyData.add({
    id: 'router-gateway',
    name: 'Router & Default Gateway',

    terms: [
      { term: 'Router', def: 'A Layer 3 device that connects networks and forwards packets between them using its routing table.' },
      { term: 'Default gateway', def: 'The router address a host sends traffic to when the destination is on a different network.' },
      { term: 'Routing table', def: 'The router\'s list of known networks and where to send packets for each.' },
      { term: 'Interface', def: 'A router port. Each interface connects to a different network and has an address on it.' },
      { term: 'Local destination', def: 'An address on the host\'s own network: the host delivers to it directly.' },
      { term: 'Remote destination', def: 'An address on another network: the host sends it to the default gateway.' },
      { term: 'Subnet mask', def: 'Says which part of an address is the network. The host uses it to decide local or remote.' },
      { term: 'Layer 3', def: 'The network layer: IP addresses and routing.' },
      { term: 'Next hop', def: 'The next router a packet is sent to on its way to the destination.' },
      { term: 'ARP', def: 'Finds the MAC address for an IP address on the local network, including the gateway\'s.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'R1 joins two networks. Press Play to watch PC 1 decide where to send each packet: straight to a neighbour, or to its default gateway.',
      steps: [
        {
          caption: 'PC 1 wants to reach **PC 2 (192.168.1.11)**. It compares the address with its own network using its mask: 192.168.1.11 is on **192.168.1.0/24**, so it\'s local.',
          focus: ['pc1', 'pc2', 'local'],
          labels: ['local'],
        },
        {
          caption: 'Local, so PC 1 sends the frame **straight to PC 2** through the switch. No router involved.',
          focus: ['pc1', 'sw1', 'pc2', 'pc1-sw1', 'pc2-sw1'],
          labels: ['local'],
          packet: { path: ['pc1', 'sw1', 'pc2'], label: 'to PC 2', color: 'green' },
          status: { pc2: 'ok' },
        },
        {
          caption: 'Now PC 1 wants the **Server (192.168.2.10)**. That\'s not on 192.168.1.0/24: it\'s remote, so PC 1 sends it to its **default gateway, 192.168.1.1**.',
          focus: ['pc1', 'gw', 'remote', 'r1', 'g0'],
          labels: ['gw', 'remote'],
        },
        {
          caption: 'The frame goes to the **router\'s MAC address**, but the IP packet inside is still addressed to the **server**. The gateway is a stop on the way, not the destination.',
          focus: ['pc1', 'sw1', 'r1', 'pc1-sw1', 'sw1-r1', 'g0'],
          labels: ['gw'],
          packet: { path: ['pc1', 'sw1', 'r1'], label: '→ 192.168.2.10' },
          pdu: frame('PC 1 → R1: Ethernet to the router, IP to the server', 'R1 G0/0 MAC', 'PC 1 MAC', '192.168.1.10', '192.168.2.10'),
        },
        {
          caption: 'R1 looks up 192.168.2.10 in its **routing table**: 192.168.2.0/24 is directly connected on **G0/1**, so it forwards the packet out that interface to the server.',
          focus: ['r1', 'sw2', 'srv', 'r1-sw2', 'sw2-srv', 'table', 'g1'],
          labels: ['table'],
          packet: { path: ['r1', 'sw2', 'srv'], label: '→ 192.168.2.10', color: 'green' },
          status: { srv: 'ok' },
          pdu: frame('R1 → Server: new Ethernet header, same IP addresses', 'Server MAC', 'R1 G0/1 MAC', '192.168.1.10', '192.168.2.10'),
        },
        {
          caption: 'The reply works the same way backwards: the server\'s gateway is **192.168.2.1** (R1\'s other interface), and R1 delivers it to PC 1.',
          focus: ['srv', 'sw2', 'r1', 'sw1', 'pc1', 'sw2-srv', 'r1-sw2', 'sw1-r1', 'pc1-sw1'],
          packet: { path: ['srv', 'sw2', 'r1', 'sw1', 'pc1'], label: 'reply', color: 'green' },
          status: { pc1: 'ok' },
        },
        {
          caption: 'A classic fault: PC 1\'s gateway is set to **192.168.1.254**, where there\'s no router. PC 1 can still reach PC 2 (local), but **nothing on other networks**.',
          focus: ['pc1', 'sw1', 'badgw', 'pc1-sw1'],
          labels: ['badgw'],
          packet: { path: ['pc1', 'sw1'], label: '→ .254?', drop: true },
          status: { pc1: 'bad' },
        },
      ],
      notes: [
        {
          title: 'What a router does',
          text: [
            'A **router** connects separate networks and moves packets between them. Each of its **interfaces** sits on a different network and has an address there: R1 is 192.168.1.1 on LAN A and 192.168.2.1 on LAN B.',
            'For every packet it reads the **destination IP address**, looks it up in its **routing table**, and sends it out the interface (and to the next router, if any) that leads there. Routers work at **Layer 3**.',
          ],
        },
        {
          title: 'The default gateway',
          text: [
            'A host only knows its own network. For everything else it relies on one router: its **default gateway**.',
            'The gateway must be on the **same network** as the host: you can\'t send a frame to a router you can\'t reach directly.',
          ],
        },
        {
          title: 'Local or remote? How a host decides',
          list: [
            'Apply the subnet mask to its own address and to the destination.',
            'Same network → **local**: find the destination\'s MAC with ARP and send directly.',
            'Different network → **remote**: find the **gateway\'s** MAC with ARP and send the frame there, still addressed (in IP) to the real destination.',
          ],
        },
        {
          title: 'Troubleshooting the gateway',
          list: [
            'Can reach local devices but **nothing outside**: check the default gateway (missing, wrong, or on another subnet).',
            'Windows: `ipconfig` shows the gateway; `route print` shows it as the 0.0.0.0 route. Linux: `ip route` shows `default via …`.',
            'Ping the gateway first. If that works, the problem is further along.',
          ],
        },
      ],
      caveats: [
        'ARP is skipped in the animation: before the first frame, PC 1 asks for the gateway\'s MAC address (or PC 2\'s), and remembers it.',
        'Two switches are drawn for clarity. A Layer 3 switch can also do the router\'s job for internal networks.',
        'The router\'s MAC address changes the Ethernet header at every hop, while the source and destination IP addresses stay the same (unless NAT changes them, which isn\'t covered here).',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck', intro: 'One card for every key term.' },
      ],
      deck: 'terms',
      complete: { quiz: 80 },
      quiz: [
        {
          q: 'PC 1 is 192.168.1.10/24. Which destination does it send straight to, without using its default gateway?',
          choices: ['192.168.1.200', '192.168.2.10', '10.0.0.1', '8.8.8.8'],
          answer: 0,
          explain: '192.168.1.200 is on 192.168.1.0/24, the same network, so it\'s local. The others are remote and go to the gateway.',
        },
        {
          q: 'A user can print to a printer on their own subnet but can\'t reach any website or server on other networks. What is most likely wrong?',
          choices: ['The DNS server', 'The default gateway setting', 'The network cable', 'The switch'],
          answer: 1,
          explain: 'Local traffic works, so the cable and switch are fine. Nothing outside the subnet works: classic missing or wrong default gateway.',
        },
        {
          q: 'A PC is 10.1.5.20 with mask 255.255.255.0. Which of these could be its default gateway?',
          choices: ['10.1.6.1', '10.1.5.1', '10.2.5.1', '192.168.1.1'],
          answer: 1,
          explain: 'The gateway must be on the PC\'s own network, 10.1.5.0/24. Only 10.1.5.1 is.',
        },
        {
          q: 'PC 1 sends a packet to a server on another network through its gateway. What is the destination MAC address of the frame PC 1 sends?',
          choices: ['The server\'s MAC address', 'The router\'s (gateway\'s) MAC address', 'The broadcast address', 'The switch\'s MAC address'],
          answer: 1,
          explain: 'The frame only travels to the next device, the gateway, so it carries the router\'s MAC. The IP packet inside is still addressed to the server.',
        },
        {
          q: 'As a packet passes through a router, which addresses normally stay the same?',
          choices: ['Source and destination MAC addresses', 'Source and destination IP addresses', 'Both', 'Neither'],
          answer: 1,
          explain: 'Each hop gets a new Ethernet header (new MACs), but the IP source and destination stay the same, unless NAT is in use.',
        },
        {
          q: 'At which OSI layer does a router make its forwarding decisions?',
          choices: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 7'],
          answer: 2,
          explain: 'Routers forward by IP address: Layer 3, the network layer.',
        },
        {
          q: 'A router has interfaces on 192.168.1.0/24 and 192.168.2.0/24. Which statement is true?',
          choices: ['Each interface needs an address on its own network', 'Both interfaces share one IP address', 'Only one interface needs an IP address', 'Interfaces don\'t need IP addresses'],
          answer: 0,
          explain: 'Each router interface is on a different network and has an address there, which hosts on that network use as their gateway.',
        },
        {
          q: 'On a Windows PC, which command shows the default gateway?',
          choices: ['ipconfig', 'netstat -a', 'nslookup', 'arp -d'],
          answer: 0,
          explain: 'ipconfig lists the IP address, mask and default gateway. route print shows it too, as the 0.0.0.0 route.',
        },
      ],
    },
  });
})();
