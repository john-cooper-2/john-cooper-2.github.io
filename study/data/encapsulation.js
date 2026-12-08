// study/data/encapsulation.js
// Topic 3: encapsulation and PDUs. Learn mode uses the 'scene' view (views.js): a web request
// goes down the PC's layers, crosses a switch and a router, and goes up the server's layers.
(function () {
  'use strict';

  // The MAC addresses used in this lesson. The IP addresses are private ranges, as on a typical small network.
  const MAC = {
    pc: 'aa:aa:aa:aa:aa:01',
    r1in: 'bb:bb:bb:bb:bb:01',   // router interface G0/0, facing the PC
    r1out: 'bb:bb:bb:bb:bb:02',  // router interface G0/1, facing the server
    srv: 'cc:cc:cc:cc:cc:01',
  };

  // The headers, as they look at different points. Used by the steps below.
  const DATA = { kind: 'data', name: 'Data', lines: ['web page request'] };
  const TCP = { kind: 'tcp', name: 'TCP header', lines: ['src port 51514', 'dst port 443'] };
  const IP = { kind: 'ip', name: 'IP header', lines: ['src 192.168.1.10', 'dst 10.0.0.20', 'TTL 64'] };
  const IP_AFTER = { kind: 'ip', name: 'IP header', lines: ['src 192.168.1.10', 'dst 10.0.0.20', { text: 'TTL 63', changed: true }] };
  const ETH_PC = { kind: 'eth', name: 'Ethernet header', lines: [`dst ${MAC.r1in} (router)`, `src ${MAC.pc} (PC)`] };
  const FCS = { kind: 'fcs', name: 'Ethernet trailer', lines: ['FCS (error check)'] };
  const ETH_R1 = {
    kind: 'eth', name: 'Ethernet header', changed: true,
    lines: [{ text: `dst ${MAC.srv} (server)`, changed: true }, { text: `src ${MAC.r1out} (router)`, changed: true }],
  };
  const FCS_R1 = { kind: 'fcs', name: 'Ethernet trailer', changed: true, lines: [{ text: 'new FCS', changed: true }] };

  const FRAME = [ETH_PC, IP, TCP, DATA, FCS];
  const FRAME_R1 = [ETH_R1, IP_AFTER, TCP, DATA, FCS_R1];

  const SCENE = {
    title: 'A PC sends a web request through a switch and a router to a server on another network',
    size: [1000, 380],
    zones: [
      { id: 'lan', x: 240, y: 190, r: 210, color: 'blue', label: 'Network 192.168.1.0/24' },
      { id: 'remote', x: 870, y: 190, r: 150, color: 'violet', label: 'Network 10.0.0.0/24' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 190, name: 'PC', ip: '192.168.1.10', mac: MAC.pc, role: 'Sends the web request. Its default gateway is the router, 192.168.1.1.' },
      { id: 'sw', type: 'switch', x: 360, y: 190, name: 'Switch', role: 'Forwards frames inside 192.168.1.0/24 by MAC address. It needs no IP address to do that.' },
      { id: 'r1', type: 'router', x: 610, y: 190, name: 'Router', ip: '192.168.1.1 (G0/0) and 10.0.0.1 (G0/1)', mac: `${MAC.r1in} (G0/0) and ${MAC.r1out} (G0/1)`, role: 'Connects the two networks and forwards packets between them by IP address.' },
      { id: 'srv', type: 'server', x: 870, y: 190, name: 'Web Server', label: false, ip: '10.0.0.20', mac: MAC.srv, role: 'Listens for HTTPS on TCP port 443.' },
    ],
    links: [
      { from: 'pc', to: 'sw', active: true },
      { from: 'sw', to: 'r1', active: true },
      { from: 'r1', to: 'srv', active: true },
    ],
    labels: [
      { id: 'srv-tag', type: 'tag', near: 'srv', dy: 62, text: 'Web Server – Port 443 (TCP)' },
      { id: 'ttl', type: 'code', near: 'r1', dy: -78, text: 'TTL 64 → 63', hidden: true },
      { id: 'arp', type: 'code', near: 'pc', dy: -78, text: 'ARP: who has 192.168.1.1?', hidden: true },
    ],
    focus: [],
  };

  StudyData.add({
    id: 'encapsulation',
    name: 'Encapsulation & PDUs',

    terms: [
      { term: 'Encapsulation', def: 'Each layer adds its own header (and Layer 2 a trailer) around the data from the layer above, before sending.' },
      { term: 'De-encapsulation', def: 'The receiver removes each header in turn as the data goes up its layers.' },
      { term: 'PDU', def: 'Protocol data unit: data (Layers 5–7), segment (4), packet (3), frame (2), bits (1).' },
      { term: 'Header', def: 'Control information a layer puts in front of the data: addresses, port numbers and so on.' },
      { term: 'Trailer', def: 'Information added after the data. In Ethernet it\'s the FCS, used to check the frame for errors.' },
      { term: 'FCS', def: 'Frame check sequence: a checksum in the Ethernet trailer. The receiver recalculates it; if it doesn\'t match, the frame is dropped.' },
      { term: 'TTL', def: 'Time to live: a counter in the IP header. Each router lowers it by 1 and drops the packet at 0, so packets can\'t loop forever.' },
      { term: 'Default gateway', def: 'The router a device sends traffic to when the destination is on a different network.' },
      { term: 'ARP', def: 'Address Resolution Protocol: finds the MAC address that goes with an IP address on the local network.' },
      { term: 'Ephemeral port', def: 'A temporary high-numbered source port the client picks for a connection, e.g. 51514.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Follow one web request from the PC to the server. Watch each layer add its header on the way down, the router swap the MAC addresses, and the server remove the headers on the way up.',
      steps: [
        {
          caption: 'The browser on the PC creates the **data**: a request for a web page. At Layers 5–7 the PDU is simply called data.',
          focus: ['pc'],
          pdu: { title: 'At the PC · Application', parts: [DATA] },
        },
        {
          caption: 'Layer 4 adds a **TCP header**: a random high source port (51514) and destination port 443, for HTTPS. Data plus a TCP header is a **segment**.',
          focus: ['pc'],
          pdu: { title: 'At the PC · Transport: segment', parts: [TCP, DATA] },
        },
        {
          caption: 'Layer 3 adds an **IP header**: from 192.168.1.10 to 10.0.0.20. Now it\'s a **packet**. These IP addresses stay the same all the way to the server.',
          focus: ['pc'],
          pdu: { title: 'At the PC · Network: packet', parts: [IP, TCP, DATA] },
        },
        {
          caption: 'Layer 2 adds an **Ethernet header and trailer**. The server is on another network, so the destination MAC is the **router\'s** (the default gateway), found with ARP, not the server\'s. Now it\'s a **frame**.',
          focus: ['pc', 'r1', 'arp'],
          labels: ['arp'],
          pdu: { title: 'At the PC · Data Link: frame', parts: FRAME },
        },
        {
          caption: 'Layer 1 sends the frame as **bits**: electrical signals on the cable to the switch.',
          focus: ['pc', 'sw', 'pc-sw'],
          packet: { path: ['pc', 'sw'], label: 'frame' },
          pdu: { title: 'On the wire · Physical: bits', parts: FRAME },
        },
        {
          caption: 'The switch reads the destination MAC, finds the router\'s port in its MAC address table, and forwards the frame there. A switch **doesn\'t change** the frame.',
          focus: ['sw', 'r1', 'sw-r1'],
          packet: { path: ['sw', 'r1'], label: 'frame' },
          pdu: { title: 'Through the switch · unchanged', parts: FRAME },
        },
        {
          caption: 'The router checks the FCS, sees its own MAC as the destination, and **removes the Ethernet header and trailer**. It reads the destination IP, 10.0.0.20, and finds the route out of interface G0/1.',
          focus: ['r1'],
          pdu: { title: 'At the router · frame removed', parts: [IP, TCP, DATA] },
        },
        {
          caption: 'The router builds a **new frame**: source MAC is its own G0/1, destination MAC is the server\'s. **The IP addresses don\'t change.** It also lowers the TTL by 1.',
          focus: ['r1', 'ttl'],
          labels: ['ttl'],
          pdu: { title: 'At the router · new frame', parts: FRAME_R1 },
        },
        {
          caption: 'The new frame travels to the server as bits.',
          focus: ['r1', 'srv', 'r1-srv'],
          packet: { path: ['r1', 'srv'], label: 'frame' },
          pdu: { title: 'On the wire · Physical: bits', parts: FRAME_R1 },
        },
        {
          caption: 'The server sees its own MAC as the destination, checks the FCS, and **removes the Ethernet header and trailer**. The packet goes up to Layer 3.',
          focus: ['srv', 'srv-tag'],
          pdu: { title: 'At the server · Data Link removed', parts: [IP_AFTER, TCP, DATA] },
        },
        {
          caption: 'The destination IP, 10.0.0.20, is the server\'s own, so Layer 3 **removes the IP header** and passes the segment to TCP.',
          focus: ['srv', 'srv-tag'],
          pdu: { title: 'At the server · Network removed', parts: [TCP, DATA] },
        },
        {
          caption: 'TCP reads destination port 443, **removes its header**, and hands the data to the web server program. De-encapsulation is complete.',
          focus: ['srv', 'srv-tag'],
          pdu: { title: 'At the server · Transport removed', parts: [DATA] },
        },
      ],
      notes: [
        {
          title: 'PDU names, top to bottom',
          list: [
            '**Data**: Layers 5–7',
            '**Segment**: Layer 4 (TCP); a UDP one is called a **datagram**',
            '**Packet**: Layer 3',
            '**Frame**: Layer 2',
            '**Bits**: Layer 1',
          ],
        },
        {
          title: 'What changes at each hop',
          list: [
            '**MAC addresses change** at every router: they only get a frame to the next device.',
            '**IP addresses stay the same** from end to end: they name the real source and destination.',
            'Each router **lowers the TTL by 1** (and so recalculates the IP header checksum and the FCS).',
            'A **switch changes nothing**: it only forwards the frame.',
          ],
        },
      ],
      caveats: [
        'This lesson assumes **no NAT**. Most home and office routers also do NAT, which replaces the source IP address (and often the source port) as traffic leaves for the internet.',
        'A real HTTPS connection first does a TCP three-way handshake (SYN, SYN-ACK, ACK) and a TLS handshake, and the data is encrypted. Those steps are left out to keep the focus on the headers.',
        'The MAC addresses (aa:aa…, bb:bb…) are made up to be easy to tell apart. Real ones look like 00:1A:2B:3C:4D:5E.',
      ],
    },

    practice: {
      quiz: [
        {
          q: 'What is the correct encapsulation order as data goes down the layers to be sent?',
          choices: [
            'Data → segment → packet → frame → bits',
            'Data → packet → segment → frame → bits',
            'Bits → frame → packet → segment → data',
            'Data → frame → packet → segment → bits',
          ],
          answer: 0,
          explain: 'Transport makes a segment, Network a packet, Data Link a frame, and Physical sends it as bits.',
        },
        {
          q: 'A PC sends a packet to a server on a different network. What destination MAC address does the PC put in the frame?',
          choices: ['The server\'s MAC address', 'The default gateway\'s MAC address', 'The broadcast address FF:FF:FF:FF:FF:FF', 'The switch\'s MAC address'],
          answer: 1,
          explain: 'MAC addresses only reach the local network. For another network, the frame goes to the default gateway (the router), whose MAC the PC learns with ARP.',
        },
        {
          q: 'A packet passes through a router (no NAT). Which addresses change?',
          choices: ['Source and destination IP addresses', 'Source and destination MAC addresses', 'Only the destination IP address', 'Nothing changes'],
          answer: 1,
          explain: 'The router builds a new frame with new source and destination MAC addresses. The IP addresses stay the same end to end.',
        },
        {
          q: 'What does the Ethernet trailer contain?',
          choices: ['The destination port', 'The TTL', 'The frame check sequence (FCS)', 'The source IP address'],
          answer: 2,
          explain: 'The FCS is a checksum. The receiver recalculates it and drops the frame if it doesn\'t match, which catches damage on the way.',
        },
        {
          q: 'What does a switch do to the addresses in a frame it forwards?',
          choices: ['Replaces the source MAC with its own', 'Replaces both MAC addresses', 'Lowers the TTL', 'Leaves them unchanged'],
          answer: 3,
          explain: 'A switch forwards frames as they are. Only routers rewrite the MAC addresses (and lower the TTL).',
        },
        {
          q: 'Which header holds the destination port number?',
          choices: ['Ethernet header', 'IP header', 'TCP or UDP header', 'Ethernet trailer'],
          answer: 2,
          explain: 'Port numbers are Layer 4 information, so they are in the TCP or UDP header.',
        },
        {
          q: 'What happens to the TTL each time a packet passes through a router?',
          choices: ['It goes up by 1', 'It goes down by 1', 'It resets to 64', 'It stays the same'],
          answer: 1,
          explain: 'Each router lowers the TTL by 1 and drops the packet if it reaches 0. That stops packets looping forever.',
        },
      ],
      order: {
        prompt: 'Put the encapsulation steps in order, as the PC sends the request.',
        items: [
          'The application creates the data',
          'A TCP header is added: now it\'s a segment',
          'An IP header is added: now it\'s a packet',
          'An Ethernet header and trailer are added: now it\'s a frame',
          'The frame is sent as bits on the cable',
        ],
        explain: 'Top to bottom: Application, Transport, Network, Data Link, Physical.',
      },
      match: {
        prompt: 'Match each part of the frame to what it holds.',
        options: ['Port numbers', 'IP addresses and TTL', 'MAC addresses', 'Error check (FCS)'],
        pairs: [
          { item: 'TCP header', answer: 'Port numbers' },
          { item: 'IP header', answer: 'IP addresses and TTL' },
          { item: 'Ethernet header', answer: 'MAC addresses' },
          { item: 'Ethernet trailer', answer: 'Error check (FCS)' },
        ],
        explain: 'Each layer\'s header carries that layer\'s addressing: ports (4), IP addresses (3), MAC addresses (2).',
      },
      scene: {
        challenges: [
          {
            prompt: 'The PC\'s frame has just arrived at the switch. Click the link it crosses next.',
            answer: { link: 'sw-r1' },
            explain: 'The frame is addressed to the router\'s MAC, so the switch sends it out the port toward the router.',
          },
          {
            prompt: 'Click the device that replaces the frame\'s source and destination MAC addresses.',
            answer: { device: 'r1' },
            explain: 'The router removes the old frame and builds a new one for the next network. The switch leaves frames unchanged.',
          },
          {
            prompt: 'Click the device whose MAC address is the destination in the frame the PC sends.',
            answer: { device: 'r1' },
            explain: 'The server is on another network, so the PC addresses the frame to its default gateway, the router.',
          },
        ],
      },
      flashcards: [
        { front: 'Encapsulation', back: 'Adding headers (and a Layer 2 trailer) as data goes down the layers.' },
        { front: 'De-encapsulation', back: 'Removing the headers as data goes up the layers on the receiver.' },
        { front: 'Segment', back: 'Layer 4 PDU: data plus a TCP header. (With UDP: a datagram.)' },
        { front: 'Packet', back: 'Layer 3 PDU: a segment plus an IP header.' },
        { front: 'Frame', back: 'Layer 2 PDU: a packet plus an Ethernet header and trailer.' },
        { front: 'What changes at a router?', back: 'The MAC addresses (new frame) and the TTL. IP addresses stay the same unless NAT is used.' },
        { front: 'FCS', back: 'Frame check sequence: the error-checking value in the Ethernet trailer.' },
      ],
    },
  });
})();
