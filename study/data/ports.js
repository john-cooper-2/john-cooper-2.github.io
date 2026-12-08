// study/data/ports.js
// Topic 6.3: ports. Learn mode uses the 'scene' view (views.js): a laptop talking to a server
// that has a numbered "door" for each service. The reference table and the range bar are lesson
// blocks (blocks.js). Practice mode uses tabs (practice.js): matching, flashcards, a TCP/UDP
// sort, the quiz and a firewall challenge.
(function () {
  'use strict';

  // ---------- The port data ----------
  // One row per line of the reference table. Everything else in this file (the matching game,
  // flashcards, sort and table) is built from these rows, so a fix here fixes it everywhere.
  //   id         stable id, used to remember missed items
  //   port       as shown; sortPort is the number the table sorts by
  //   transport  'TCP', 'UDP' or 'TCP/UDP'
  //   tags       the exams it's on: A+ for the core set, Net+ for every row
  //   why        why it uses that transport (the explanation in the TCP or UDP? sort)
  const A = ['A+', 'Net+'];
  const N = ['Net+'];
  const ROWS = [
    { id: 'ftp', port: '20, 21', sortPort: 20, protocol: 'FTP', transport: 'TCP', func: 'File transfer (20 = data, 21 = control)', tags: A,
      why: 'A file has to arrive complete, so both FTP connections, control on 21 and data on 20, use TCP.' },
    { id: 'ssh', port: '22', sortPort: 22, protocol: 'SSH / SFTP', transport: 'TCP', func: 'Encrypted remote command line; secure file transfer', tags: A,
      why: 'A remote session has to arrive complete and in order, so SSH uses TCP. SFTP runs inside SSH, on the same port.' },
    { id: 'telnet', port: '23', sortPort: 23, protocol: 'Telnet', transport: 'TCP', func: 'Unencrypted remote command line (insecure)', tags: A,
      why: 'Every keystroke in a Telnet session has to arrive, in order, so it uses TCP.' },
    { id: 'smtp', port: '25', sortPort: 25, protocol: 'SMTP', transport: 'TCP', func: 'Sending email between mail servers', tags: A,
      why: 'An email has to arrive whole, so SMTP uses TCP\'s reliable delivery.' },
    { id: 'dns', port: '53', sortPort: 53, protocol: 'DNS', transport: 'TCP/UDP', func: 'Resolves names to IP addresses', tags: A,
      why: 'Most lookups are one small question and answer, so they use UDP for speed. Zone transfers between DNS servers, and answers too big for one UDP message, use TCP.' },
    { id: 'dhcp', port: '67, 68', sortPort: 67, protocol: 'DHCP', transport: 'UDP', func: 'Automatic IP address assignment (67 = server, 68 = client)', tags: A,
      why: 'A computer asking for an address doesn\'t have one yet, so it can\'t set up a TCP connection. DHCP broadcasts over UDP instead.' },
    { id: 'tftp', port: '69', sortPort: 69, protocol: 'TFTP', transport: 'UDP', func: 'Simple file transfer with no authentication', tags: N,
      why: 'TFTP is kept deliberately simple: it runs over UDP and acknowledges each block itself.' },
    { id: 'http', port: '80', sortPort: 80, protocol: 'HTTP', transport: 'TCP', func: 'Unencrypted web traffic', tags: A,
      why: 'A web page has to arrive complete, so HTTP uses TCP.' },
    { id: 'pop3', port: '110', sortPort: 110, protocol: 'POP3', transport: 'TCP', func: 'Downloading email from a server', tags: A,
      why: 'Downloaded mail has to arrive whole, so POP3 uses TCP.' },
    { id: 'ntp', port: '123', sortPort: 123, protocol: 'NTP', transport: 'UDP', func: 'Time synchronization', tags: N,
      why: 'Time messages are tiny and time-sensitive. A late, re-sent reply would be wrong anyway, so NTP uses UDP.' },
    { id: 'netbios', port: '137–139', sortPort: 137, protocol: 'NetBIOS', transport: 'TCP/UDP', func: 'Legacy Windows name and session services', tags: A,
      why: 'It splits by port: 137 (names) is mostly UDP, 138 (datagrams) is UDP, and 139 (sessions) is TCP.' },
    { id: 'imap', port: '143', sortPort: 143, protocol: 'IMAP', transport: 'TCP', func: 'Accessing email kept on the server', tags: A,
      why: 'Reading and managing mail on a server needs reliable delivery, so IMAP uses TCP.' },
    { id: 'snmp', port: '161, 162', sortPort: 161, protocol: 'SNMP', transport: 'UDP', func: 'Network device monitoring (162 = traps/alerts)', tags: A,
      why: 'Polls (161) and traps (162) are small messages sent often, so SNMP uses UDP and skips the connection setup.' },
    { id: 'ldap', port: '389', sortPort: 389, protocol: 'LDAP', transport: 'TCP/UDP', func: 'Directory services such as Active Directory lookups', tags: A,
      why: 'Directory lookups normally use TCP. UDP 389 is used for some small queries, such as Windows clients finding a domain controller.' },
    { id: 'https', port: '443', sortPort: 443, protocol: 'HTTPS', transport: 'TCP', func: 'Encrypted web traffic (HTTP over TLS)', tags: A,
      why: 'HTTPS is HTTP over TLS, and TLS runs over TCP. (Newer HTTP/3 also uses UDP 443, but the exam answer is TCP.)' },
    { id: 'smb', port: '445', sortPort: 445, protocol: 'SMB', transport: 'TCP', func: 'Windows file and printer sharing', tags: A,
      why: 'Shared files have to arrive intact, so SMB uses TCP.' },
    { id: 'syslog', port: '514', sortPort: 514, protocol: 'Syslog', transport: 'UDP', func: 'Sending log messages to a log server', tags: N,
      why: 'Traditional syslog fires each log line off as a single UDP message, with no connection. (Many systems can also use TCP.)' },
    { id: 'submission', port: '587', sortPort: 587, protocol: 'SMTP (submission)', transport: 'TCP', func: 'Email clients sending outgoing mail', tags: N,
      why: 'It\'s SMTP, just on the port for mail apps, so it uses TCP like SMTP on 25.' },
    { id: 'ldaps', port: '636', sortPort: 636, protocol: 'LDAPS', transport: 'TCP', func: 'LDAP over TLS (encrypted)', tags: N,
      why: 'LDAPS wraps LDAP in TLS, and TLS runs over TCP.' },
    { id: 'imaps', port: '993', sortPort: 993, protocol: 'IMAPS', transport: 'TCP', func: 'IMAP over TLS', tags: N,
      why: 'IMAPS is IMAP inside TLS, and TLS runs over TCP.' },
    { id: 'pop3s', port: '995', sortPort: 995, protocol: 'POP3S', transport: 'TCP', func: 'POP3 over TLS', tags: N,
      why: 'POP3S is POP3 inside TLS, and TLS runs over TCP.' },
    { id: 'mssql', port: '1433', sortPort: 1433, protocol: 'Microsoft SQL Server', transport: 'TCP', func: 'Database connections', tags: N,
      why: 'Queries and their results have to arrive complete and in order, so database connections use TCP.' },
    { id: 'mysql', port: '3306', sortPort: 3306, protocol: 'MySQL', transport: 'TCP', func: 'Database connections', tags: N,
      why: 'Queries and their results have to arrive complete and in order, so database connections use TCP.' },
    { id: 'rdp', port: '3389', sortPort: 3389, protocol: 'RDP', transport: 'TCP', func: 'Windows Remote Desktop', tags: A,
      why: 'The exam answer is TCP 3389. Newer versions of Remote Desktop can add UDP 3389 to make the screen feel smoother.' },
    { id: 'sip', port: '5060, 5061', sortPort: 5060, protocol: 'SIP', transport: 'TCP/UDP', func: 'Setting up VoIP calls (5061 = over TLS)', tags: N,
      why: 'SIP runs over UDP or TCP on 5060. 5061 is SIP over TLS, on TCP. The voice itself travels separately, over RTP on UDP.' },
  ];

  // The function text without its bracketed note, for the matching game:
  // "File transfer (20 = data, 21 = control)" becomes "File transfer".
  const short = (row) => row.func.replace(/\s*\([^)]*\)$/, '');
  // The TCP or UDP? sort's three answers.
  const sortAnswer = (row) => (row.transport === 'TCP/UDP' ? 'Both' : row.transport);

  // ---------- Learn-mode scene ----------
  // A laptop, the network in between, and a server. The tags to the right of the server are its
  // "doors": the ports where a service is listening. 8080 only appears for the second run.
  const SCENE = {
    title: 'A laptop sending requests across a network to a server with open ports 22, 80 and 443',
    size: [1040, 480],
    devices: [
      { id: 'pc', type: 'pc', x: 130, y: 250, name: 'Laptop', ip: '192.168.1.10', role: 'The client. It picks a temporary (ephemeral) port for each connection it starts.' },
      { id: 'net', type: 'cloud', x: 420, y: 250, name: 'Network', role: 'Everything between the two: switches, routers, the internet. It delivers by IP address; ports only matter at each end.' },
      { id: 'srv', type: 'server', x: 690, y: 250, name: 'Server', ip: '203.0.113.10', role: 'Runs three services: SSH on 22, HTTP on 80 and HTTPS on 443. Nothing is listening on 8080.' },
    ],
    links: [
      { from: 'pc', to: 'net' },
      { from: 'net', to: 'srv' },
    ],
    labels: [
      { id: 'doors', type: 'text', near: 'srv', dx: 172, dy: -140, text: 'Listening ports' },
      { id: 'door-22', type: 'tag', near: 'srv', dx: 172, dy: -90, text: '22 · SSH' },
      { id: 'door-80', type: 'tag', near: 'srv', dx: 172, dy: -30, text: '80 · HTTP' },
      { id: 'door-443', type: 'tag', near: 'srv', dx: 172, dy: 30, text: '443 · HTTPS' },
      { id: 'door-8080', type: 'tag', near: 'srv', dx: 172, dy: 90, text: '8080 · nothing listening', color: 'red', hidden: true },
      { id: 'eph', type: 'code', near: 'pc', dy: 100, text: 'source port 51234', color: 'green', hidden: true },
      { id: 'eph2', type: 'code', near: 'pc', dy: 100, text: 'source port 51240', color: 'amber', hidden: true },
      { id: 'sock-req', type: 'code', x: 420, y: 110, text: '192.168.1.10:51234 → 203.0.113.10:443', color: 'blue', hidden: true },
      { id: 'sock-rep', type: 'code', x: 420, y: 110, text: '203.0.113.10:443 → 192.168.1.10:51234', color: 'green', hidden: true },
      { id: 'sock-closed', type: 'code', x: 420, y: 110, text: '192.168.1.10:51240 → 203.0.113.10:8080', color: 'amber', hidden: true },
      { id: 'sock-rst', type: 'code', x: 420, y: 110, text: '203.0.113.10:8080 → 192.168.1.10:51240  RST', color: 'red', hidden: true },
    ],
    focus: ['srv', 'doors', 'door-22', 'door-80', 'door-443'],
  };

  // ---------- Practice: firewall challenge scene ----------
  const RULES_SCENE = {
    title: 'An office PC, a firewall and a server in a row',
    size: [900, 320],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 180, name: 'Office PC' },
      { id: 'fw', type: 'firewall', x: 450, y: 180, name: 'Firewall' },
      { id: 'srv', type: 'server', x: 790, y: 180, name: 'Server' },
    ],
    links: [
      { from: 'pc', to: 'fw' },
      { from: 'fw', to: 'srv' },
    ],
  };

  StudyData.add({
    id: 'ports',
    name: 'Ports',

    terms: [
      { term: 'Port', def: 'A number from 0 to 65535 in the TCP or UDP header that says which application or service on a device the data is for.' },
      { term: 'Socket', def: 'An IP address plus a port, such as 192.168.1.10:443. One end of a connection.' },
      { term: 'Socket pair', def: 'The two sockets of a connection: source address and port, destination address and port.' },
      { term: 'Listening', def: 'A service is waiting for connections on a port. That port is "open".' },
      { term: 'Closed port', def: 'No service is listening. TCP answers with a reset (RST); UDP gets an ICMP "port unreachable" message back.' },
      { term: 'Well-known ports', def: '0–1023: standard services such as HTTP (80) and SSH (22).' },
      { term: 'Registered ports', def: '1024–49151: assigned to specific applications, such as RDP (3389).' },
      { term: 'Dynamic (ephemeral) ports', def: '49152–65535: temporary ports a client picks for its side of a connection.' },
      { term: 'Source port', def: 'The port the sender is using. For a client this is usually an ephemeral port.' },
      { term: 'Destination port', def: 'The port the data is going to, which picks the service on the receiving device.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'One server, three services, each behind its own numbered door. Press Play to follow a request to port 443 and back, then a request to a port where nothing is listening.',
      steps: [
        {
          caption: 'The laptop wants a web page from the server over HTTPS. Its operating system picks a random **ephemeral source port**, 51234, for its side of the connection. The laptop\'s socket: `192.168.1.10:51234`.',
          focus: ['pc', 'eph'],
          labels: ['eph'],
        },
        {
          caption: 'The request crosses the network to the server\'s **destination port 443**. A web server is listening there, so the HTTPS door opens. Socket pair: `192.168.1.10:51234 → 203.0.113.10:443`.',
          focus: ['pc', 'net', 'srv', 'pc-net', 'net-srv', 'door-443', 'eph', 'sock-req'],
          labels: ['eph', 'sock-req'],
          packet: { path: ['pc', 'net', 'srv'], label: '→ 443' },
          status: { 'door-443': 'ok' },
        },
        {
          caption: 'The server replies with the ports swapped: **source 443, destination 51234**. Port 51234 tells the laptop which browser tab the reply belongs to. Socket pair: `203.0.113.10:443 → 192.168.1.10:51234`.',
          focus: ['srv', 'net', 'pc', 'net-srv', 'pc-net', 'door-443', 'eph', 'sock-rep'],
          labels: ['eph', 'sock-rep'],
          packet: { path: ['srv', 'net', 'pc'], label: '443 → 51234', color: 'green' },
          status: { 'door-443': 'ok', pc: 'ok' },
        },
        {
          caption: 'A second run: the laptop tries **port 8080** on the same server, from a new ephemeral port, 51240. Socket pair: `192.168.1.10:51240 → 203.0.113.10:8080`. **Rejected: no service listening on this port.**',
          focus: ['pc', 'net', 'srv', 'pc-net', 'net-srv', 'door-8080', 'eph2', 'sock-closed'],
          labels: ['door-8080', 'eph2', 'sock-closed'],
          packet: { path: ['pc', 'net', 'srv'], label: '→ 8080', color: 'amber', drop: true },
          status: { 'door-8080': 'bad' },
        },
        {
          caption: 'Over TCP, the server answers a closed port with a **reset (RST)**: `203.0.113.10:8080 → 192.168.1.10:51240`, and the browser shows "connection refused". Over UDP, an ICMP "port unreachable" message comes back instead.',
          focus: ['srv', 'net', 'pc', 'net-srv', 'pc-net', 'door-8080', 'eph2', 'sock-rst'],
          labels: ['door-8080', 'eph2', 'sock-rst'],
          packet: { path: ['srv', 'net', 'pc'], label: 'RST', color: 'red' },
          status: { 'door-8080': 'bad', pc: 'bad' },
        },
      ],
      notes: [
        {
          title: 'What is a port?',
          text: [
            'An **IP address** gets data to the right **device**. A **port** number gets it to the right **application or service** on that device. One server can run a website, remote login and email at the same time, each listening on its own port.',
            'Think of an apartment building: the IP address is the building\'s **street address**, and the port is the **apartment number**. You need both to reach the right door.',
            'A **socket** is an IP address plus a port, written with a colon: `192.168.1.10:443`. A connection is a pair of sockets, one at each end: `192.168.1.10:51234 → 203.0.113.10:443`.',
          ],
        },
        {
          title: 'Port ranges',
          text: 'Port numbers are 16 bits, so they run from 0 to 65535. They\'re split into three ranges:',
          block: {
            type: 'ranges',
            max: 65535,
            unit: 'ports',
            ranges: [
              { from: 0, to: 1023, name: 'Well-known', note: 'Standard services like HTTP (80) and SSH (22).', color: 'blue' },
              { from: 1024, to: 49151, name: 'Registered', note: 'Assigned to specific applications, like RDP (3389) and MySQL (3306).', color: 'violet' },
              { from: 49152, to: 65535, name: 'Dynamic / ephemeral', note: 'Temporary ports a client picks for its side of a connection, like 51234 in the scene.', color: 'green' },
            ],
            caption: 'Drawn to scale: the well-known ports are the thin sliver at the start of the bar.',
          },
        },
        {
          title: 'TCP ports and UDP ports',
          text: [
            'Every port number exists twice: once for [TCP](#tcp) and once for [UDP](#udp). TCP port 53 and UDP port 53 are separate doors, and each service uses one or both.',
            '**DNS uses both**: UDP 53 for most lookups, because they\'re small and quick, and TCP 53 for zone transfers between DNS servers and for answers too large for one UDP message.',
            'That\'s why firewall rules name the protocol as well as the port: allowing TCP 53 doesn\'t allow UDP 53.',
          ],
        },
        {
          title: 'When nothing is listening',
          list: [
            '**Open**: a service is listening, and the connection goes ahead.',
            '**Closed, over TCP**: the device replies with a reset (RST), so the app reports "connection refused" straight away.',
            '**Closed, over UDP**: the device usually sends back an ICMP "port unreachable" message.',
            '**Blocked by a firewall**: the packet is usually dropped silently, so the app waits until it times out.',
          ],
        },
        {
          title: 'Common ports',
          text: 'Sort by any column, search, or show only the A+ ports. Network+ covers every row.',
          block: {
            type: 'table',
            caption: 'Common ports and their protocols',
            noun: 'ports',
            searchHint: 'Port, protocol or what it does',
            columns: [
              { key: 'port', label: 'Port', sortBy: (row) => row.sortPort },
              { key: 'protocol', label: 'Protocol' },
              { key: 'transport', label: 'TCP/UDP' },
              { key: 'func', label: 'What it does' },
            ],
            rows: ROWS,
            tags: 'tags',
            filter: { label: 'Exam', options: [{ label: 'All ports' }, { label: 'A+ ports', tag: 'A+' }] },
          },
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          text: 'Tricks to help the numbers stick. They\'re only memory aids: they don\'t explain why a service got its number.',
          list: [
            'SSH is 22, Telnet is 23: the insecure one comes right after.',
            '443 = HTTPS: the S adds security, and the number is the biggest of the web pair (80 and 443).',
            'Mail that goes out: 25 and 587. Mail you read: 110 and 143, or 995 and 993 when secure.',
            'DHCP: the server (67) comes before the client (68).',
            'SNMP: 161 asks the question, 162 raises the alarm (traps).',
            'FTP: 21 does the talking (control), 20 carries the files (data).',
            'The secure versions got bigger numbers: LDAP 389 → LDAPS 636, IMAP 143 → IMAPS 993, POP3 110 → POP3S 995.',
          ],
        },
      ],
      caveats: [
        'Exam tags follow this guide\'s list: **A+** for the core set and **Net+** for every row. CompTIA revises its objectives with each exam version, so check the current A+ Core 1 and Network+ objectives. Some rows, such as POP3S 995, IMAPS 993, MySQL 3306 and NetBIOS 137–139, may not be listed on every version.',
        'The table gives each service\'s main transport. Some also use the other one: HTTP/3 runs over **UDP 443** (QUIC), Remote Desktop can add **UDP 3389**, and syslog can run over TCP (or TCP 6514 with TLS). For exam questions, use the table.',
        'FTP\'s port 20 only carries data in **active** mode. In **passive** mode, which most clients use today, the server picks a higher port for the data connection.',
        '**SFTP** is file transfer over SSH, on port 22. It isn\'t the same as **FTPS** (FTP over TLS), which uses 989 and 990.',
        'The 49152–65535 dynamic range is IANA\'s. Operating systems pick their own: Windows follows IANA, while Linux uses 32768–60999 by default.',
        'In the scene, nothing stands between the laptop and the server, so the reset comes straight back. Port 8080 is often used as a second web port, but here it\'s simply one the server isn\'t using. The 203.0.113.x addresses are reserved for documentation.',
      ],
    },

    practice: {
      // Shown as tabs; the goals in complete decide when the topic is marked complete.
      tabs: [
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck', intro: 'Flip a card, then mark it. Cards you send back come up again in this deck, and more often in the matching game, until you get them 3 times in a row.' },
        { id: 'sort', label: 'TCP or UDP?', type: 'sort', intro: 'Sort each protocol by the transport it uses. 10 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz', intro: 'Exam-style questions on every port in the table, whichever exam filter is chosen.' },
        { id: 'rules', label: 'Firewall challenge', type: 'rules' },
      ],
      items: ROWS,
      filter: { label: 'Exam', options: [{ label: 'All ports' }, { label: 'A+ ports', tag: 'A+' }] },
      complete: { quiz: 80, matchModes: ['port-protocol', 'protocol-function', 'port-function'] },

      // ----- Matching game: three modes, each turning a row into a term and its answer -----
      match: {
        roundSize: [6, 8],
        modes: [
          {
            id: 'port-protocol',
            label: 'Port → Protocol',
            term: (row) => row.port,
            answer: (row) => row.protocol,
            say: (pair) => `${pair.row.protocol} is port ${pair.row.port}`,
          },
          {
            id: 'protocol-function',
            label: 'Protocol → Function',
            term: (row) => row.protocol,
            answer: short,
            say: (pair) => `${pair.row.protocol} → ${short(pair.row)}`,
          },
          {
            id: 'port-function',
            label: 'Port → Function',
            term: (row) => row.port,
            answer: short,
            say: (pair) => `port ${pair.row.port} (${pair.row.protocol}) → ${short(pair.row)}`,
          },
        ],
      },

      // ----- Flashcards: port or protocol on the front, everything else on the back -----
      deck: {
        faces: [
          { id: 'port', label: 'Port number', front: (row) => `Port ${row.port}` },
          { id: 'protocol', label: 'Protocol name', front: (row) => row.protocol },
        ],
        // face: which front this line repeats, so it's left off the back.
        back: (row) => [
          { label: 'Port', text: row.port, face: 'port' },
          { label: 'Protocol', text: row.protocol, face: 'protocol' },
          { label: 'Transport', text: row.transport },
          { label: 'What it does', text: row.func },
        ],
      },

      // ----- TCP or UDP? -----
      sort: {
        rounds: 10,
        options: ['TCP', 'UDP', 'Both'], // the first is the most common answer; the game mixes in the others
        name: (row) => row.protocol,
        hint: (row) => `port ${row.port}`,
        answer: sortAnswer,
        explain: (row) => row.why,
      },

      // ----- Exam-style quiz -----
      quiz: [
        {
          q: 'A technician must allow Remote Desktop through a firewall. Which port should be opened?',
          choices: ['22', '3389', '445', '5060'],
          answer: 1,
          explain: 'Remote Desktop Protocol (RDP) uses TCP 3389. 22 is SSH, 445 is SMB and 5060 is SIP.',
        },
        {
          q: 'Which port should be blocked to stop unencrypted remote logins?',
          choices: ['22', '23', '443', '3389'],
          answer: 1,
          explain: 'Telnet (23) sends everything, passwords included, in plain text. SSH on 22 is the encrypted replacement.',
        },
        {
          q: 'A user can send email but can\'t receive it in their mail app, which keeps mail on the server. Which port should be checked?',
          choices: ['25', '587', '143 (or 993 if encrypted)', '110'],
          answer: 2,
          explain: 'Mail kept on the server is read with IMAP: 143, or 993 for IMAPS. 25 and 587 are for sending; 110 is POP3, which downloads mail rather than keeping it on the server.',
        },
        {
          q: 'Name lookups work, but zone transfers between two DNS servers fail. What should the firewall allow?',
          choices: ['UDP 53', 'TCP 53', 'UDP 67', 'TCP 389'],
          answer: 1,
          explain: 'Ordinary lookups use UDP 53, but zone transfers use TCP 53. If only UDP 53 is allowed, lookups work and transfers fail.',
        },
        {
          q: 'Users can reach websites by IP address but not by name. Which port is most likely blocked?',
          choices: ['53', '80', '123', '443'],
          answer: 0,
          explain: 'Reaching sites by IP but not by name points to DNS, port 53.',
        },
        {
          q: 'New PCs on a network get 169.254.x.x addresses instead of addresses from the server. Which ports does the service that should have assigned them use?',
          choices: ['UDP 67 and 68', 'TCP 20 and 21', 'UDP 161 and 162', 'TCP 137 and 139'],
          answer: 0,
          explain: 'A 169.254.x.x (APIPA) address means DHCP failed. DHCP uses UDP 67 on the server and UDP 68 on the client.',
        },
        {
          q: 'An admin needs to copy files to a Linux server securely. Only one port can be opened. Which one?',
          choices: ['21', '22', '69', '445'],
          answer: 1,
          explain: 'SFTP runs over SSH on port 22, so one port gives both secure file transfer and a remote command line. FTP (21) and TFTP (69) aren\'t encrypted.',
        },
        {
          q: 'A monitoring server should receive alerts that switches send when something goes wrong. Which port must reach the monitoring server?',
          choices: ['UDP 161', 'UDP 162', 'UDP 514', 'TCP 389'],
          answer: 1,
          explain: 'SNMP traps (unrequested alerts from devices) go to UDP 162 on the manager. 161 is where devices listen for the manager\'s polls; 514 is syslog.',
        },
        {
          q: 'A website loads with http:// but not with https://. Which port is probably blocked?',
          choices: ['80', '443', '8080', '993'],
          answer: 1,
          explain: 'HTTPS uses TCP 443. HTTP working means port 80 is open.',
        },
        {
          q: 'A security team wants web traffic encrypted. Which port carries the unencrypted traffic they want to phase out?',
          choices: ['80', '443', '22', '636'],
          answer: 0,
          explain: 'Port 80 is plain HTTP. 443 is HTTPS, 22 is SSH and 636 is LDAPS: all encrypted.',
        },
        {
          q: 'A company mail server must accept email from other mail servers on the internet. Which port must be open?',
          choices: ['25', '110', '143', '587'],
          answer: 0,
          explain: 'Mail servers send email to each other with SMTP on port 25. 587 is for users\' mail apps; 110 and 143 are for reading mail.',
        },
        {
          q: 'Staff mail apps need to send outgoing mail through the company mail server. Which port is meant for this?',
          choices: ['25', '587', '993', '995'],
          answer: 1,
          explain: '587 is SMTP submission: mail apps hand outgoing mail to their server there. 25 is for server-to-server mail; 993 and 995 are for reading mail securely.',
        },
        {
          q: 'Users can\'t open shared folders on a Windows file server. Which port should be checked?',
          choices: ['389', '445', '3389', '1433'],
          answer: 1,
          explain: 'Windows file and printer sharing is SMB on TCP 445. 389 is LDAP, 3389 is RDP and 1433 is Microsoft SQL Server.',
        },
        {
          q: 'Routers should send their logs to a central log server. Which port does the log server need to receive on?',
          choices: ['UDP 123', 'UDP 162', 'UDP 514', 'TCP 636'],
          answer: 2,
          explain: 'Syslog uses UDP 514. 123 is NTP, 162 is SNMP traps and 636 is LDAPS.',
        },
        {
          q: 'Logins fail because the clocks on several servers have drifted apart. Which port does the protocol that keeps clocks in sync use?',
          choices: ['UDP 69', 'UDP 123', 'TCP 143', 'UDP 161'],
          answer: 1,
          explain: 'NTP keeps clocks in sync on UDP 123. Logins with Kerberos (as in Active Directory) fail when clocks are too far apart.',
        },
        {
          q: 'Directory lookups to Active Directory must be encrypted. Which port should applications use?',
          choices: ['389', '443', '636', '993'],
          answer: 2,
          explain: 'LDAPS (LDAP over TLS) uses 636. Plain LDAP is 389.',
        },
        {
          q: 'A web application can\'t reach its MySQL database on another server. Which port should be checked?',
          choices: ['1433', '3306', '3389', '5060'],
          answer: 1,
          explain: 'MySQL uses TCP 3306. 1433 is Microsoft SQL Server.',
        },
        {
          q: 'A firewall must let an app server connect to a Microsoft SQL Server database. Which port?',
          choices: ['1433', '3306', '445', '636'],
          answer: 0,
          explain: 'Microsoft SQL Server uses TCP 1433. MySQL uses 3306.',
        },
        {
          q: 'New VoIP phones can\'t set up calls through the firewall. Which ports are used to set up the calls?',
          choices: ['5060 and 5061', '161 and 162', '67 and 68', '20 and 21'],
          answer: 0,
          explain: 'SIP sets up VoIP calls on 5060, and 5061 for SIP over TLS. The voice itself then travels over RTP.',
        },
        {
          q: 'Network switches download their configuration from a server with a simple protocol that has no login. Which port does it use?',
          choices: ['TCP 21', 'TCP 22', 'UDP 69', 'UDP 514'],
          answer: 2,
          explain: 'TFTP uses UDP 69 and has no authentication. That\'s why it\'s used for simple jobs like loading device configs, and why it should stay inside the network.',
        },
        {
          q: 'FTP uses two ports. Which one carries the commands, such as logging in and listing files?',
          choices: ['20', '21', '22', '69'],
          answer: 1,
          explain: '21 is FTP\'s control connection. 20 carries the data in active mode.',
        },
        {
          q: 'A mail app downloads mail with POP3 over an encrypted connection. Which port does it use?',
          choices: ['110', '143', '993', '995'],
          answer: 3,
          explain: 'POP3S (POP3 over TLS) is 995. Plain POP3 is 110; IMAPS is 993.',
        },
        {
          q: 'A browser opens a connection from source port 51234. Which range is that port in?',
          choices: ['Well-known (0–1023)', 'Registered (1024–49151)', 'Dynamic/ephemeral (49152–65535)', 'Reserved (65536 and up)'],
          answer: 2,
          explain: 'Clients pick a temporary port from the dynamic (ephemeral) range for their side of a connection. Port numbers stop at 65535.',
        },
        {
          q: 'An old Windows application finds computers by their NetBIOS names. Which ports does it need?',
          choices: ['137–139', '161–162', '389 and 636', '5060–5061'],
          answer: 0,
          explain: 'NetBIOS uses 137 (names), 138 (datagrams) and 139 (sessions).',
        },
        {
          q: 'Which of these is a well-known port?',
          choices: ['443', '1433', '3389', '51234'],
          answer: 0,
          explain: 'Well-known ports are 0–1023, so 443 is one. 1433 and 3389 are registered; 51234 is in the dynamic range.',
        },
        {
          q: 'What is 192.168.1.10:443?',
          choices: ['A MAC address', 'A socket: an IP address plus a port', 'A subnet mask', 'Two IP addresses'],
          answer: 1,
          explain: 'A socket is an IP address and a port together. It names one end of a connection.',
        },
        {
          q: 'An audit finds Telnet enabled on the routers. What should replace it?',
          choices: ['FTP on port 21', 'SSH on port 22', 'HTTP on port 80', 'SNMP on port 161'],
          answer: 1,
          explain: 'SSH (22) gives the same remote command line as Telnet (23), but encrypted.',
        },
      ],

      // ----- Firewall challenge -----
      rules: {
        scene: RULES_SCENE,
        client: 'pc',
        firewall: 'fw',
        server: 'srv',
        options: [
          { port: '21', name: 'FTP', why: 'FTP transfers files with no encryption, so logins cross the network in plain text.' },
          { port: '22', name: 'SSH', why: 'SSH is the encrypted remote command line, and also carries SFTP.' },
          { port: '23', name: 'Telnet', why: 'Telnet is a remote command line with no encryption: anyone listening can read the password.' },
          { port: '25', name: 'SMTP', why: 'SMTP on 25 is for mail servers sending to each other; mail apps send on 587.' },
          { port: '53', name: 'DNS', why: 'DNS answers name lookups; this server doesn\'t need to.' },
          { port: '80', name: 'HTTP', why: 'HTTP is web traffic with no encryption.' },
          { port: '110', name: 'POP3', why: 'POP3 downloads mail with no encryption; its secure version is 995.' },
          { port: '143', name: 'IMAP', why: 'IMAP reads mail on the server with no encryption; its secure version is 993.' },
          { port: '443', name: 'HTTPS', why: 'HTTPS is encrypted web traffic.' },
          { port: '445', name: 'SMB', why: 'SMB is Windows file and printer sharing.' },
          { port: '587', name: 'Submission', why: '587 is SMTP submission: how mail apps send outgoing mail.' },
          { port: '993', name: 'IMAPS', why: 'IMAPS reads mail kept on the server, encrypted with TLS.' },
          { port: '3389', name: 'RDP', why: 'RDP is Windows Remote Desktop.' },
        ],
        scenarios: [
          { goal: 'Allow secure web traffic and remote command-line access only.', allow: ['443', '22'], tests: ['80', '23'] },
          { goal: 'Staff must send mail from their mail apps and read it securely, with mail kept on the server.', allow: ['587', '993'], tests: ['25', '143', '110'] },
          { goal: 'Admins need Windows Remote Desktop and Windows file sharing on this server.', allow: ['3389', '445'], tests: ['23', '80'] },
          { goal: 'This is a public website. It must load both with and without encryption.', allow: ['80', '443'], tests: ['22', '21'] },
        ],
      },
    },
  });
})();
