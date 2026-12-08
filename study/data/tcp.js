// study/data/tcp.js
// TCP. Learn mode is a 'scene': a laptop and a web server with the internet between them. The
// steps show the three-way handshake, sequence and acknowledgement numbers, a lost segment being
// resent, flow control and closing the connection, with the TCP header under each step.
// Practice: a sort of features (TCP, UDP or both), put the handshake in order, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A laptop and a web server with the internet between them',
    size: [1040, 460],
    devices: [
      { id: 'cli', type: 'pc', x: 150, y: 240, name: 'Laptop', ip: '192.168.1.10', role: 'The client. It opens the connection from an ephemeral port, 51234.' },
      { id: 'net', type: 'cloud', x: 520, y: 240, name: 'Internet', role: 'Packets can be delayed, arrive out of order, or be lost on the way. TCP copes with all three.' },
      { id: 'srv', type: 'server', x: 890, y: 240, name: 'Web server', ip: '203.0.113.10', role: 'Listening on TCP port 443.' },
    ],
    links: [
      { from: 'cli', to: 'net' },
      { from: 'net', to: 'srv' },
    ],
    labels: [
      { id: 'listen', type: 'tag', near: 'srv', dy: -76, text: 'LISTEN on 443' },
      { id: 'syn-sent', type: 'tag', near: 'cli', dy: -76, text: 'SYN-SENT', color: 'amber', hidden: true },
      { id: 'synrcvd', type: 'tag', near: 'srv', dy: -76, text: 'SYN-RECEIVED', color: 'amber', hidden: true },
      { id: 'est-c', type: 'tag', near: 'cli', dy: -76, text: 'ESTABLISHED', color: 'green', hidden: true },
      { id: 'est-s', type: 'tag', near: 'srv', dy: -76, text: 'ESTABLISHED', color: 'green', hidden: true },
      { id: 'seq', type: 'code', x: 520, y: 90, text: 'bytes 1–1000 (seq 1)  ·  1001–2000 (seq 1001)', hidden: true },
      { id: 'lost', type: 'code', x: 520, y: 90, text: 'seq 2001 lost → no ACK → resend', color: 'red', hidden: true },
      { id: 'win', type: 'code', x: 520, y: 90, text: 'window 64 KB: "send up to this much before waiting"', color: 'violet', hidden: true },
      { id: 'fin', type: 'code', x: 520, y: 90, text: 'FIN → ACK, FIN ← ACK: closed', color: 'grey', hidden: true },
    ],
    focus: ['cli', 'srv', 'listen'],
  };

  const TCP = (lines, changed) => ({ kind: 'tcp', name: 'TCP header', changed, lines: ['src 51234 → dst 443'].concat(lines) });
  const pdu = (title, lines, data) => ({ title, parts: [{ kind: 'ip', name: 'IP', lines: ['192.168.1.10 ↔ 203.0.113.10'] }, TCP(lines)].concat(data ? [{ kind: 'data', name: 'Data', lines: [data] }] : []) });

  const FEATURES = [
    { id: 'f1', text: 'Sets up a connection with a three-way handshake first', answer: 'TCP' },
    { id: 'f2', text: 'Resends data that wasn\'t acknowledged', answer: 'TCP' },
    { id: 'f3', text: 'Puts data back in order with sequence numbers', answer: 'TCP' },
    { id: 'f4', text: 'Flow control with a window size', answer: 'TCP' },
    { id: 'f5', text: 'Header of at least 20 bytes', answer: 'TCP' },
    { id: 'f6', text: 'Connectionless: just sends', answer: 'UDP' },
    { id: 'f7', text: 'Header of only 8 bytes', answer: 'UDP' },
    { id: 'f8', text: 'No acknowledgements and no resending', answer: 'UDP' },
    { id: 'f9', text: 'Can send to a broadcast or multicast address', answer: 'UDP' },
    { id: 'f10', text: 'Uses port numbers to reach the right application', answer: 'Both' },
    { id: 'f11', text: 'Has a checksum to detect damaged data', answer: 'Both' },
    { id: 'f12', text: 'Runs on top of IP, at the Transport layer', answer: 'Both' },
  ];

  StudyData.add({
    id: 'tcp',
    name: 'TCP',

    terms: [
      { term: 'TCP', def: 'Transmission Control Protocol: a Layer 4 protocol that delivers data reliably and in order, over a connection.' },
      { term: 'Three-way handshake', def: 'How a TCP connection starts: SYN, SYN-ACK, ACK.' },
      { term: 'SYN', def: 'Synchronize: the flag that asks to open a connection, carrying the sender\'s starting sequence number.' },
      { term: 'ACK', def: 'Acknowledge: the flag (and number) that says "I\'ve received everything up to here; send the next byte".' },
      { term: 'Sequence number', def: 'Numbers each byte sent, so the receiver can put segments in order and spot gaps.' },
      { term: 'Retransmission', def: 'Sending a segment again when no acknowledgement arrives in time.' },
      { term: 'Window size', def: 'How much data the receiver will accept before the sender must wait for an ACK. TCP\'s flow control.' },
      { term: 'FIN', def: 'Finish: the flag that closes one direction of a connection politely.' },
      { term: 'RST', def: 'Reset: abruptly ends a connection, or refuses one to a closed port.' },
      { term: 'Segment', def: 'The PDU at the Transport layer: a TCP header plus data.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'TCP guarantees that what\'s sent arrives, complete and in order, across a network that guarantees nothing. Press Play to follow a connection from handshake to goodbye.',
      steps: [
        {
          caption: '**SYN**: the laptop asks to open a connection to port 443. It picks a random starting **sequence number** (shown here as 0 for simplicity) and sets the **SYN** flag.',
          focus: ['cli', 'net', 'srv', 'cli-net', 'net-srv', 'syn-sent', 'listen'],
          labels: ['syn-sent'],
          packet: { path: ['cli', 'net', 'srv'], label: 'SYN' },
          pdu: pdu('Step 1 of the handshake', ['flags SYN', 'seq 0']),
        },
        {
          caption: '**SYN-ACK**: the server agrees. It acknowledges the laptop\'s SYN (**ack 1**: "next I expect byte 1") and sends its own SYN with its own starting number.',
          focus: ['srv', 'net', 'cli', 'cli-net', 'net-srv', 'syn-sent', 'synrcvd'],
          labels: ['syn-sent', 'synrcvd'],
          packet: { path: ['srv', 'net', 'cli'], label: 'SYN-ACK', color: 'green' },
          pdu: pdu('Step 2 of the handshake', ['flags SYN, ACK', 'seq 0', 'ack 1']),
        },
        {
          caption: '**ACK**: the laptop acknowledges the server\'s SYN. The connection is **ESTABLISHED** at both ends, and data can flow both ways. That\'s the **three-way handshake**.',
          focus: ['cli', 'net', 'srv', 'cli-net', 'net-srv', 'est-c', 'est-s'],
          labels: ['est-c', 'est-s'],
          packet: { path: ['cli', 'net', 'srv'], label: 'ACK' },
          status: { cli: 'ok', srv: 'ok' },
          pdu: pdu('Step 3 of the handshake', ['flags ACK', 'seq 1', 'ack 1']),
        },
        {
          caption: 'The server sends the web page in **segments**, each with a **sequence number** saying where its bytes belong. The laptop **acknowledges** what has arrived: "ack 2001" means "I have everything up to byte 2000".',
          focus: ['srv', 'net', 'cli', 'cli-net', 'net-srv', 'est-c', 'est-s', 'seq'],
          labels: ['est-c', 'est-s', 'seq'],
          packet: { path: ['srv', 'net', 'cli'], label: 'seq 1001', color: 'green' },
          pdu: pdu('Data from the server', ['flags ACK', 'seq 1001', 'ack 1'], '1000 bytes of the page'),
        },
        {
          caption: 'A segment is **lost** on the way. No acknowledgement comes back for it, so after a timeout the server **resends** it. The laptop holds later segments until the gap is filled, so the app always gets the data **complete and in order**.',
          focus: ['srv', 'net', 'cli', 'net-srv', 'lost'],
          labels: ['lost'],
          packet: { path: ['srv', 'net'], label: 'seq 2001', color: 'red', drop: true },
          status: { net: 'bad' },
        },
        {
          caption: '**Flow control**: every segment carries a **window size**, how much more the receiver can take. A slow receiver shrinks it, and the sender slows down. TCP also backs off when it detects loss (**congestion control**).',
          focus: ['cli', 'net', 'srv', 'cli-net', 'net-srv', 'win', 'est-c', 'est-s'],
          labels: ['win', 'est-c', 'est-s'],
          packet: { path: ['cli', 'net', 'srv'], label: 'window 64K' },
          pdu: pdu('An acknowledgement from the laptop', ['flags ACK', 'ack 3001', 'window 65535']),
        },
        {
          caption: 'To finish, each side sends a **FIN** and the other **ACKs** it: a polite close. A **RST** (reset) ends a connection abruptly instead, and is what a closed port sends back.',
          focus: ['cli', 'net', 'srv', 'cli-net', 'net-srv', 'fin'],
          labels: ['fin'],
          packet: { path: ['cli', 'net', 'srv'], label: 'FIN' },
          pdu: pdu('Closing', ['flags FIN, ACK']),
        },
      ],
      notes: [
        {
          title: 'What TCP adds on top of IP',
          text: 'IP just delivers packets, best effort: they can be lost, duplicated or arrive out of order. TCP turns that into a reliable stream:',
          list: [
            '**Connection setup**: the three-way handshake, before any data.',
            '**Sequencing**: every byte is numbered, so data is rebuilt in order.',
            '**Acknowledgements and retransmission**: missing data is sent again.',
            '**Flow control**: the window stops a fast sender drowning a slow receiver.',
            '**Congestion control**: senders slow down when the network is losing packets.',
          ],
        },
        {
          title: 'The TCP flags',
          block: {
            type: 'table',
            caption: 'TCP header flags',
            noun: 'flags',
            search: false,
            columns: [
              { key: 'flag', label: 'Flag' },
              { key: 'name', label: 'Name' },
              { key: 'use', label: 'Used for' },
            ],
            rows: [
              { id: 'syn', flag: 'SYN', name: 'Synchronize', use: 'Opening a connection (handshake steps 1 and 2)' },
              { id: 'ack', flag: 'ACK', name: 'Acknowledge', use: 'Confirming data received; set on almost every segment after the first' },
              { id: 'fin', flag: 'FIN', name: 'Finish', use: 'Closing a connection politely' },
              { id: 'rst', flag: 'RST', name: 'Reset', use: 'Aborting a connection, or refusing one to a closed port' },
              { id: 'psh', flag: 'PSH', name: 'Push', use: 'Hand this data to the application straight away' },
              { id: 'urg', flag: 'URG', name: 'Urgent', use: 'Marks urgent data (rarely used)' },
            ],
          },
        },
        {
          title: 'Who uses TCP?',
          text: 'Anything where every byte must arrive: web pages ([HTTP](#http) and [HTTPS](#https)), email (SMTP, IMAP, POP3), file transfer (FTP, SFTP, SMB), remote access (SSH, RDP) and databases. For the port numbers, see [Ports](#ports). For the other choice, see [UDP](#udp).',
        },
        {
          title: 'Seeing connections',
          block: {
            type: 'code',
            title: 'netstat -an (Windows) or ss -tan (Linux)',
            text: '  Proto  Local Address          Foreign Address        State\n  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING\n  TCP    192.168.1.10:51234     203.0.113.10:443       ESTABLISHED\n  TCP    192.168.1.10:51240     203.0.113.10:8080      SYN_SENT\n  TCP    192.168.1.10:51190     198.51.100.7:443       TIME_WAIT',
          },
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'The handshake is a phone call: "Can you hear me?" (SYN) · "Yes, can you hear me?" (SYN-ACK) · "Yes." (ACK).',
            'TCP is a tracked parcel with a signature on delivery; UDP is a postcard.',
          ],
        },
      ],
      caveats: [
        'Real sequence numbers start at a random 32-bit value for security; tools like Wireshark show "relative" numbers starting at 0, as the scene does.',
        'Strictly, closing takes four messages (FIN, ACK, FIN, ACK), though the middle two are often combined into one.',
        'Modern TCP usually acknowledges every other segment, and uses selective acknowledgements (SACK) and fast retransmit rather than always waiting for a timeout.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'TCP, UDP or both?', type: 'sort', intro: 'Which protocol has each feature? 9 rounds.' },
        { id: 'order', label: 'Handshake', type: 'order', intro: 'Put the messages of a TCP connection in order.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: FEATURES,
      deck: 'terms',
      sort: {
        rounds: 9,
        mix: 'even',
        options: ['TCP', 'UDP', 'Both'],
        question: 'TCP, UDP or both?',
        noun: 'features',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          TCP: 'That\'s part of TCP\'s reliability: UDP doesn\'t do it.',
          UDP: 'That\'s UDP: small and simple, with no connection or reliability.',
          Both: 'Both transport protocols do this.',
        })[r.answer],
      },
      order: {
        prompt: 'Put the messages in order: open, send, close',
        items: ['SYN', 'SYN-ACK', 'ACK', 'Data, then ACKs', 'FIN', 'ACK (closed)'],
        explain: 'SYN, SYN-ACK, ACK opens the connection; data flows with acknowledgements; FIN and its ACK close it.',
      },
      quiz: [
        { q: 'What is the order of the TCP three-way handshake?', choices: ['SYN, SYN-ACK, ACK', 'SYN, ACK, SYN-ACK', 'ACK, SYN, FIN', 'SYN, SYN, ACK'], answer: 0, explain: 'The client sends SYN, the server answers SYN-ACK, and the client confirms with ACK.' },
        { q: 'At which OSI layer does TCP work?', choices: ['Layer 4, Transport', 'Layer 3, Network', 'Layer 7, Application', 'Layer 2, Data Link'], answer: 0, explain: 'TCP and UDP are the Transport layer protocols.' },
        { q: 'How does TCP know a segment was lost?', choices: ['No acknowledgement for it arrives in time', 'The router sends a lost-segment message', 'The checksum tells it', 'The receiver sends a FIN'], answer: 0, explain: 'The sender waits for an ACK; if it doesn\'t come (or duplicate ACKs show a gap), it retransmits.' },
        { q: 'What does the window size control?', choices: ['How much data can be sent before waiting for an acknowledgement', 'How long a connection stays open', 'The largest packet size on the link', 'How many connections a server accepts'], answer: 0, explain: 'It\'s TCP\'s flow control: the receiver advertises how much more it can take.' },
        { q: 'A client connects to a server port where nothing is listening. What does the server send back?', choices: ['A TCP RST (reset)', 'A SYN-ACK', 'A FIN', 'Nothing at all'], answer: 0, explain: 'A closed TCP port answers with RST, so the client reports "connection refused". (A firewall that drops it would send nothing.)' },
        { q: 'Which of these uses TCP?', choices: ['HTTPS', 'DHCP', 'TFTP', 'Syslog over UDP 514'], answer: 0, explain: 'Web pages need every byte, so HTTPS runs over TCP 443. DHCP, TFTP and classic syslog use UDP.' },
        { q: 'What are sequence numbers used for?', choices: ['Putting data back in order and spotting missing pieces', 'Encrypting the data', 'Choosing the route', 'Identifying the application'], answer: 0, explain: 'Each byte is numbered, so the receiver can reorder segments and acknowledge exactly what arrived. Ports identify the application.' },
        { q: 'What is the minimum size of a TCP header?', choices: ['20 bytes', '8 bytes', '40 bytes', '64 bytes'], answer: 0, explain: '20 bytes without options. UDP\'s header is 8 bytes.' },
        { q: 'Which flag closes a TCP connection gracefully?', choices: ['FIN', 'RST', 'SYN', 'URG'], answer: 0, explain: 'FIN closes politely, with each side acknowledging. RST aborts.' },
        { q: 'Why is TCP described as "connection-oriented"?', choices: ['Both ends set up and track a connection before data is sent', 'It needs a cable, not Wi-Fi', 'It only works on LANs', 'It connects to the router first'], answer: 0, explain: 'The handshake creates shared state at both ends: sequence numbers, windows and so on.' },
        { q: 'netstat shows many connections in SYN_SENT to one server. What does that suggest?', choices: ['The server isn\'t answering the handshake: down, or blocked by a firewall', 'The connections are working normally', 'The client is closing them', 'DNS is failing'], answer: 0, explain: 'SYN_SENT means the client sent SYN and is still waiting for SYN-ACK.' },
      ],
    },
  });
})();
