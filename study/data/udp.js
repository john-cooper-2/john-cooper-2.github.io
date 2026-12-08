// study/data/udp.js
// UDP. Learn mode is a 'scene': a laptop making a DNS lookup and a video call. The steps show UDP
// sending with no handshake, what happens when a datagram is lost (the app decides), why live
// audio doesn't resend, the 8-byte header, and broadcasts. Practice: a sort of applications by the
// transport they use, a quiz, matching and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A laptop that talks to a DNS server and makes a video call to a phone across the internet',
    size: [1040, 500],
    devices: [
      { id: 'lap', type: 'pc', x: 140, y: 250, name: 'Laptop', ip: '192.168.1.10', role: 'Sends DNS lookups and video call audio over UDP.' },
      { id: 'net', type: 'cloud', x: 480, y: 250, name: 'Internet', role: 'Best effort: datagrams can be lost or arrive out of order.' },
      { id: 'dns', type: 'server', x: 840, y: 110, name: 'DNS server', ip: '1.1.1.1', role: 'Answers name lookups on UDP port 53.' },
      { id: 'phone', type: 'phone', x: 840, y: 390, name: 'Phone', role: 'The other end of the video call.' },
    ],
    links: [
      { from: 'lap', to: 'net' },
      { from: 'net', to: 'dns' },
      { from: 'net', to: 'phone' },
    ],
    labels: [
      { id: 'noshake', type: 'tag', x: 480, y: 70, text: 'No handshake: the first packet is the question', color: 'violet', hidden: true },
      { id: 'retry', type: 'tag', x: 480, y: 70, text: 'No answer? The DNS client simply asks again', color: 'amber', hidden: true },
      { id: 'skip', type: 'tag', x: 480, y: 70, text: 'Lost audio isn\'t resent: it would arrive too late', color: 'amber', hidden: true },
      { id: 'hdr', type: 'code', x: 480, y: 70, text: 'UDP header: 8 bytes', color: 'green', hidden: true },
      { id: 'frames', type: 'code', near: 'phone', dy: 74, text: 'audio 1 · 2 · _ · 4 · 5', hidden: true },
    ],
    focus: ['lap', 'net'],
  };

  const UDP = (s, d, extra) => ({ kind: 'udp', name: 'UDP header (8 bytes)', lines: [`src port ${s}`, `dst port ${d}`].concat(extra || []) });

  const APPS = [
    { id: 'a1', name: 'Loading a web page (HTTPS)', answer: 'TCP', why: 'A page has to arrive complete, so HTTP/1.1 and HTTP/2 run over TCP (HTTP/3 is the exception, over UDP).' },
    { id: 'a2', name: 'Sending an email (SMTP)', answer: 'TCP', why: 'An email has to arrive whole.' },
    { id: 'a3', name: 'Copying a file to a share (SMB)', answer: 'TCP', why: 'A file with a missing piece is a broken file.' },
    { id: 'a4', name: 'Remote command line (SSH)', answer: 'TCP', why: 'Every keystroke must arrive, in order.' },
    { id: 'a5', name: 'Remote Desktop (RDP)', answer: 'TCP', why: 'The exam answer is TCP 3389 (newer versions can add UDP for the screen).' },
    { id: 'a6', name: 'A VoIP phone call (RTP)', answer: 'UDP', why: 'Late audio is useless, so lost packets are skipped instead of resent.' },
    { id: 'a7', name: 'A DNS lookup', answer: 'UDP', why: 'One small question and answer: no need for a connection. (Zone transfers use TCP.)' },
    { id: 'a8', name: 'Getting an address with DHCP', answer: 'UDP', why: 'The client has no address yet, so it can\'t open a connection: it broadcasts over UDP.' },
    { id: 'a9', name: 'Live video streaming of a sports match', answer: 'UDP', why: 'Live video favours keeping up over perfection. (On-demand streaming sites often use TCP.)' },
    { id: 'a10', name: 'Syncing the clock (NTP)', answer: 'UDP', why: 'Tiny, time-sensitive messages: a resent one would be wrong anyway.' },
    { id: 'a11', name: 'Online multiplayer game updates', answer: 'UDP', why: 'The newest position matters; an old one is better skipped.' },
    { id: 'a12', name: 'Network monitoring with SNMP', answer: 'UDP', why: 'Small polls and traps sent often, on UDP 161 and 162.' },
  ];

  const PAIRS = [
    { id: 'p-dg', term: 'Datagram', answer: 'A UDP header plus data' },
    { id: 'p-cl', term: 'Connectionless', answer: 'Sends without setting anything up first' },
    { id: 'p-be', term: 'Best effort', answer: 'No guarantee of delivery or order' },
    { id: 'p-8', term: '8 bytes', answer: 'The size of the UDP header' },
    { id: 'p-fields', term: 'UDP header fields', answer: 'Source port, destination port, length, checksum' },
    { id: 'p-53', term: 'UDP 53', answer: 'DNS lookups' },
    { id: 'p-6768', term: 'UDP 67/68', answer: 'DHCP' },
    { id: 'p-rtp', term: 'RTP', answer: 'Carries voice and video over UDP' },
    { id: 'p-quic', term: 'QUIC (HTTP/3)', answer: 'Builds reliability and encryption on top of UDP' },
  ];

  StudyData.add({
    id: 'udp',
    name: 'UDP',

    terms: [
      { term: 'UDP', def: 'User Datagram Protocol: a Layer 4 protocol that sends data with no connection, no acknowledgements and no resending. Fast and simple.' },
      { term: 'Datagram', def: 'One UDP message: an 8-byte header plus data.' },
      { term: 'Connectionless', def: 'No handshake and no state: each datagram is sent on its own.' },
      { term: 'Best effort', def: 'Delivery isn\'t guaranteed. Lost or out-of-order datagrams aren\'t fixed by UDP; the application decides what to do.' },
      { term: 'UDP header', def: 'Four fields, 8 bytes in all: source port, destination port, length and checksum.' },
      { term: 'RTP', def: 'Real-time Transport Protocol: carries the audio and video of calls over UDP, with timestamps so they play smoothly.' },
      { term: 'QUIC', def: 'A newer transport that runs over UDP and adds its own reliability and encryption. HTTP/3 uses it.' },
      { term: 'Jitter buffer', def: 'A short delay a call app adds so audio arriving unevenly can still play smoothly.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'UDP sends and forgets: no connection, no acknowledgements. Press Play to see why that\'s exactly right for some jobs.',
      steps: [
        {
          caption: 'The laptop needs an address for a name. With **UDP** there\'s **no handshake**: the very first packet is the **DNS question**, sent to UDP port **53**.',
          focus: ['lap', 'net', 'dns', 'lap-net', 'net-dns', 'noshake'],
          labels: ['noshake'],
          packet: { path: ['lap', 'net', 'dns'], label: 'query' },
          pdu: { title: 'A DNS query over UDP', parts: [{ kind: 'ip', name: 'IP', lines: ['192.168.1.10 → 1.1.1.1'] }, UDP(53211, 53), { kind: 'data', name: 'DNS', lines: ['A record for example.com?'] }] },
        },
        {
          caption: 'The answer comes straight back: **two packets** in total. TCP would have needed a handshake first, then the question, then acknowledgements. For small question-and-answer jobs, UDP is **faster and lighter**.',
          focus: ['dns', 'net', 'lap', 'lap-net', 'net-dns'],
          labels: [],
          packet: { path: ['dns', 'net', 'lap'], label: 'answer', color: 'green' },
          status: { lap: 'ok' },
          pdu: { title: 'The answer', parts: [{ kind: 'ip', name: 'IP', lines: ['1.1.1.1 → 192.168.1.10'] }, UDP(53, 53211), { kind: 'data', name: 'DNS', lines: ['example.com is 93.184.216.34'] }] },
        },
        {
          caption: 'If a query is **lost**, UDP doesn\'t notice or care. The **application** handles it: the DNS client waits a moment and **asks again**. With UDP, reliability is the app\'s job, if it wants it.',
          focus: ['lap', 'net', 'lap-net', 'retry'],
          labels: ['retry'],
          packet: { path: ['lap', 'net'], label: 'query', color: 'red', drop: true },
          status: { net: 'bad' },
        },
        {
          caption: 'On a **video call**, audio and video stream over UDP (inside **RTP**). When a packet is lost, it\'s **skipped**: resending it would bring old audio, too late to play. A tiny glitch beats a frozen call.',
          focus: ['lap', 'net', 'phone', 'lap-net', 'net-phone', 'skip', 'frames'],
          labels: ['skip', 'frames'],
          packet: { path: ['lap', 'net', 'phone'], label: 'audio' },
          status: { phone: 'ok' },
          pdu: { title: 'A voice packet', parts: [{ kind: 'ip', name: 'IP', lines: ['192.168.1.10 → phone'] }, UDP(50000, 50002), { kind: 'data', name: 'RTP + audio', lines: ['20 ms of voice', 'timestamp, sequence no.'] }] },
        },
        {
          caption: 'The UDP header is just **8 bytes**: source port, destination port, length and checksum. No sequence numbers, no acknowledgements, no window. TCP\'s is **20 bytes or more**.',
          focus: ['lap', 'hdr'],
          labels: ['hdr'],
          pdu: { title: 'Every field in a UDP header', parts: [UDP('(2 bytes)', '(2 bytes)', ['length (2 bytes)', 'checksum (2 bytes)'])] },
        },
      ],
      notes: [
        {
          title: 'When UDP is the right choice',
          list: [
            '**Real-time audio and video**: VoIP, video calls, live streams. Late data is useless, so don\'t wait for it.',
            '**Small question-and-answer jobs**: DNS lookups, NTP, SNMP. A connection would cost more than the message.',
            '**Broadcast and multicast**: DHCP Discover, routing protocol updates. TCP can only talk to one host at a time.',
            '**Apps that do their own reliability**: TFTP numbers and acknowledges its own blocks; QUIC (HTTP/3) rebuilds all of TCP\'s features on UDP.',
          ],
        },
        {
          title: 'TCP vs UDP',
          block: {
            type: 'table',
            caption: 'The two transport protocols side by side',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'what', label: '' },
              { key: 'tcp', label: 'TCP' },
              { key: 'udp', label: 'UDP' },
            ],
            rows: [
              { id: 'r1', what: 'Connection', tcp: 'Three-way handshake first', udp: 'None' },
              { id: 'r2', what: 'Reliability', tcp: 'Acknowledges and resends', udp: 'None: best effort' },
              { id: 'r3', what: 'Order', tcp: 'Sequence numbers put data in order', udp: 'Not guaranteed' },
              { id: 'r4', what: 'Flow control', tcp: 'Window size', udp: 'None' },
              { id: 'r5', what: 'Header', tcp: '20 bytes or more', udp: '8 bytes' },
              { id: 'r6', what: 'PDU name', tcp: 'Segment', udp: 'Datagram' },
              { id: 'r7', what: 'Typical uses', tcp: 'Web, email, file transfer, SSH', udp: 'DNS, DHCP, VoIP, streaming, NTP' },
            ],
          },
        },
        {
          title: 'Firewalls and UDP',
          text: 'With no connection, a firewall can\'t watch a handshake to know a UDP reply belongs to a request. Stateful firewalls track UDP "conversations" by addresses and ports, and forget them after a short idle timeout. See [Firewall](#firewall) and [Ports](#ports).',
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'UDP: "Unreliable Datagram Protocol" is a handy wrong expansion: it really stands for User Datagram Protocol.',
            'If it\'s live, it\'s probably UDP. If it\'s a file, it\'s TCP.',
          ],
        },
      ],
      caveats: [
        'The UDP checksum is optional in IPv4 (it can be all zeros) but required in IPv6.',
        'Many streaming services (YouTube, Netflix) deliver video over TCP (HTTPS), buffering ahead; it\'s live, two-way media like calls that relies on UDP.',
        'DNS falls back to TCP for large answers and zone transfers.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'TCP or UDP?', type: 'sort', intro: 'Which transport does each application use? 10 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: APPS,
      deck: 'terms',
      sort: {
        rounds: 10,
        mix: 'even',
        options: ['TCP', 'UDP'],
        question: 'TCP or UDP?',
        noun: 'applications',
        name: (r) => r.name,
        answer: (r) => r.answer,
        explain: (r) => r.why,
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'udp-terms', label: 'Term → Meaning', items: PAIRS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'Why do VoIP calls use UDP instead of TCP?', choices: ['Resending lost audio would arrive too late to be useful', 'UDP encrypts voice', 'TCP can\'t carry audio', 'UDP guarantees delivery'], answer: 0, explain: 'Real-time audio prefers skipping a lost packet to waiting for a resend.' },
        { q: 'How big is a UDP header?', choices: ['8 bytes', '20 bytes', '32 bytes', '4 bytes'], answer: 0, explain: 'Four 2-byte fields: source port, destination port, length, checksum.' },
        { q: 'Which statement about UDP is true?', choices: ['It doesn\'t acknowledge or resend data', 'It uses a three-way handshake', 'It numbers every byte', 'It slows down when the receiver is busy'], answer: 0, explain: 'UDP is connectionless and best effort. The others are TCP features.' },
        { q: 'Why does DHCP use UDP?', choices: ['A client with no address can\'t open a TCP connection, so it broadcasts', 'UDP is more secure', 'DHCP messages are large', 'Routers require UDP'], answer: 0, explain: 'TCP needs two known endpoints. A new client has no address and must broadcast.' },
        { q: 'A DNS query over UDP gets no answer. What happens?', choices: ['The DNS client times out and asks again', 'UDP resends it automatically', 'The router resends it', 'The connection resets'], answer: 0, explain: 'UDP itself does nothing; the application retries.' },
        { q: 'Which of these uses UDP?', choices: ['NTP', 'SSH', 'SMTP', 'HTTPS (HTTP/1.1)'], answer: 0, explain: 'NTP uses UDP 123. SSH, SMTP and classic HTTPS use TCP.' },
        { q: 'What is a UDP PDU called?', choices: ['Datagram', 'Segment', 'Frame', 'Bit'], answer: 0, explain: 'TCP sends segments; UDP sends datagrams. Frames are Layer 2.' },
        { q: 'HTTP/3 runs over QUIC. Which transport does QUIC use?', choices: ['UDP', 'TCP', 'ICMP', 'It runs directly on Ethernet'], answer: 0, explain: 'QUIC runs over UDP (port 443) and adds its own reliability and encryption.' },
        { q: 'Which can send to a broadcast or multicast address?', choices: ['UDP', 'TCP', 'Both', 'Neither'], answer: 0, explain: 'TCP connections are always between two hosts. UDP can send to many at once.' },
        { q: 'Which fields does a UDP header have?', choices: ['Source port, destination port, length, checksum', 'Sequence number, acknowledgement, window, flags', 'Source IP, destination IP, TTL, protocol', 'Source MAC, destination MAC, type, FCS'], answer: 0, explain: 'Just four fields. The second list is TCP; the third is IP; the fourth is Ethernet.' },
      ],
    },
  });
})();
