// study/data/protocols.js
// The protocols an IT support tech meets every day, in one list, used by two topics:
//   protocol-definitions  Learn uses the 'glossary' view (views-cards.js): every definition as plain
//                         text, grouped. Practice is flashcards.
//   protocols             Learn uses the 'cards' view: one card per protocol, with its port, layer and
//                         details. Practice: matching, a TCP or UDP? sort, a quiz and flashcards.
// topics.js points protocol-definitions at this file (file: 'protocols'), so the list is written once.
(function () {
  'use strict';

  const GROUPS = [
    { id: 'core', label: 'Core network plumbing' },
    { id: 'services', label: 'Services every network depends on' },
    { id: 'remote', label: 'Remote access' },
    { id: 'web', label: 'Web' },
    { id: 'files', label: 'File sharing' },
    { id: 'email', label: 'Email' },
    { id: 'monitor', label: 'Monitoring and management' },
    { id: 'directory', label: 'Directory and authentication' },
  ];

  // One row per protocol. Everything in both topics is built from these rows.
  //   name       short name;  full: what it stands for
  //   port       as shown ('' for protocols with no port);  transport: 'TCP', 'UDP', 'Both' or 'None'
  //   tag        the line beside the name in the definitions list
  //   def        the plain-text definition (definitions list, flashcards, key terms)
  //   summary    one line for the card;  facts, text, warn: the card's detail (see views-cards.js)
  //   why        why it uses that transport (the TCP or UDP? sort's explanation)
  const ROWS = [
    // ---------- Core network plumbing ----------
    { id: 'ip', group: 'core', name: 'IP', full: 'Internet Protocol', port: '', transport: 'None', tag: 'Layer 3',
      def: 'Addresses every packet and routes it between networks. It works at Layer 3, and almost everything else on this list travels inside IP packets.',
      summary: 'Addresses and routes every packet.',
      facts: { Layer: '3 (Network)', Ports: 'None: ports belong to TCP and UDP', Versions: 'IPv4 (32-bit), IPv6 (128-bit)' },
      text: 'IP is best effort: it gets each packet one hop closer, but doesn\'t promise delivery or order. That\'s TCP\'s job. See [IP Address](#ip-address) and [Router & Default Gateway](#router-gateway).' },
    { id: 'tcp', group: 'core', name: 'TCP', full: 'Transmission Control Protocol', port: '', transport: 'None', tag: 'Layer 4, reliable',
      def: 'Reliable, ordered delivery. It does a three-way handshake first (SYN, SYN-ACK, ACK) and resends anything that gets lost. Web, SSH and email use it.',
      summary: 'Reliable and in order, after a handshake.',
      facts: { Layer: '4 (Transport)', 'IP protocol number': '6', Setup: 'SYN → SYN-ACK → ACK' },
      text: 'Every byte is numbered and acknowledged, so missing data is sent again and arrives in order. That costs a round trip to set up, plus a little delay. See [TCP](#tcp).' },
    { id: 'udp', group: 'core', name: 'UDP', full: 'User Datagram Protocol', port: '', transport: 'None', tag: 'Layer 4, fast',
      def: 'No handshake and no guarantees, but faster. Each message is sent on its own. DNS lookups, streaming, voice calls and games use it.',
      summary: 'No handshake, no guarantees, less delay.',
      facts: { Layer: '4 (Transport)', 'IP protocol number': '17', Setup: 'None' },
      text: 'If a message is lost, UDP doesn\'t notice. The app either doesn\'t care (a dropped video frame) or asks again itself (a DNS lookup). See [UDP](#udp).' },
    { id: 'icmp', group: 'core', name: 'ICMP', full: 'Internet Control Message Protocol', port: '', transport: 'None', tag: 'No ports',
      def: 'Error and diagnostic messages, such as "destination unreachable" and "time exceeded". ping and traceroute are built on it. It has no ports.',
      summary: 'Errors and diagnostics: ping and traceroute.',
      facts: { Layer: '3 (Network)', 'IP protocol number': '1', 'Message types': 'Echo request/reply, unreachable, time exceeded' },
      text: 'ping sends echo requests and waits for echo replies. traceroute uses the "time exceeded" messages routers send when a packet\'s TTL runs out. See [ICMP](#icmp) and [Ping](#ping).',
      warn: 'Blocking all ICMP breaks more than ping: path MTU discovery relies on its "fragmentation needed" messages.' },
    { id: 'arp', group: 'core', name: 'ARP', full: 'Address Resolution Protocol', port: '', transport: 'None', tag: 'Local network only',
      def: 'Finds the MAC address for an IP address on your local network. It\'s how a packet addressed to the gateway at 192.168.1.1 reaches the gateway\'s actual network card.',
      summary: 'Finds the MAC address for a local IP.',
      facts: { Layer: 'Between 2 and 3', Request: 'Broadcast: "Who has 192.168.1.1?"', Reply: 'Unicast: "It\'s at aa:bb:cc:…"' },
      text: 'Answers are cached for a few minutes (`arp -a` shows the cache). ARP never crosses a router: to reach another network, a device ARPs for its gateway. See [ARP](#arp).',
      warn: 'ARP has no authentication, which is what ARP poisoning abuses. IPv6 uses Neighbor Discovery (NDP) instead.' },

    // ---------- Services every network depends on ----------
    { id: 'dns', group: 'services', name: 'DNS', full: 'Domain Name System', port: '53', transport: 'Both', tag: 'UDP/TCP 53',
      def: 'Translates names like example.com into IP addresses. DNS filters such as Pi-hole and resolvers such as Unbound do their work at this step.',
      summary: 'Turns names into IP addresses.',
      facts: { Port: 'UDP 53 for lookups, TCP 53 for zone transfers and large answers', Records: 'A, AAAA, CNAME, MX, NS, PTR, TXT, SOA, SRV, NAPTR, SVCB, HTTPS' },
      text: 'A device asks its resolver, which asks the root, the TLD and the domain\'s own servers, then caches the answer for its TTL. See [DNS](#dns).',
      why: 'Lookups are one small question and answer, so they use UDP. Zone transfers and answers too big for one message use TCP.' },
    { id: 'dhcp', group: 'services', name: 'DHCP', full: 'Dynamic Host Configuration Protocol', port: '67, 68', transport: 'UDP', tag: 'UDP 67/68',
      def: 'Hands out IP addresses, the gateway and the DNS server to devices when they join. Only one device on a network should do it, which is why it matters whether the ISP\'s gateway or your own router runs DHCP.',
      summary: 'Gives devices their address, gateway and DNS.',
      facts: { Ports: 'UDP 67 (server), 68 (client)', Steps: 'Discover, Offer, Request, Acknowledge (DORA)' },
      text: 'A device that gets no answer gives itself a 169.254.x.x (APIPA) address, a sure sign DHCP failed. See [DHCP](#dhcp).',
      warn: 'Two DHCP servers on one network hand out clashing settings. A rogue one is also an attack: DHCP snooping blocks it.',
      why: 'A device asking for an address doesn\'t have one yet, so it can\'t open a TCP connection. It broadcasts over UDP.' },
    { id: 'ntp', group: 'services', name: 'NTP', full: 'Network Time Protocol', port: '123', transport: 'UDP', tag: 'UDP 123',
      def: 'Keeps clocks in sync. Logs, certificates and authentication all break when clocks drift apart.',
      summary: 'Keeps every clock in sync.',
      facts: { Port: 'UDP 123', Stratum: '0 is the reference clock; each hop away adds 1' },
      text: 'Kerberos refuses logins when a clock is more than 5 minutes out by default. Certificates look "not yet valid", and log timelines stop lining up across devices.',
      why: 'Time messages are tiny and time-sensitive. A late, re-sent reply would be wrong anyway, so NTP uses UDP.' },

    // ---------- Remote access ----------
    { id: 'ssh', group: 'remote', name: 'SSH', full: 'Secure Shell', port: '22', transport: 'TCP', tag: 'TCP 22',
      def: 'An encrypted command line on another machine. Its file-transfer modes, SFTP and SCP, run inside it on the same port.',
      summary: 'Encrypted remote command line.',
      facts: { Port: 'TCP 22', 'Carries': 'SFTP and SCP file transfers, tunnels', Login: 'Password or key pair' },
      text: 'Key pairs are safer than passwords: the private key never leaves your machine. The server proves who it is with its host key the first time you connect.',
      why: 'A remote session has to arrive complete and in order, so SSH uses TCP.' },
    { id: 'telnet', group: 'remote', name: 'Telnet', full: 'Teletype Network', port: '23', transport: 'TCP', tag: 'TCP 23, plaintext',
      def: 'The plaintext remote command line SSH replaced. Know it so you know to avoid it.',
      summary: 'Plaintext remote command line. Avoid it.',
      facts: { Port: 'TCP 23', Encryption: 'None', 'Replaced by': 'SSH' },
      warn: 'Everything, including the password, crosses the network as readable text. Anyone capturing traffic sees it.',
      why: 'Every keystroke has to arrive, in order, so Telnet uses TCP.' },
    { id: 'rdp', group: 'remote', name: 'RDP', full: 'Remote Desktop Protocol', port: '3389', transport: 'TCP', tag: 'TCP 3389',
      def: 'Windows remote desktop: the full screen, keyboard and mouse of another PC. It\'s everywhere in help desk work.',
      summary: 'Windows remote desktop.',
      facts: { Port: 'TCP 3389 (newer versions add UDP 3389)', Client: 'mstsc (Remote Desktop Connection)' },
      warn: 'Never leave 3389 open to the internet: it\'s one of the most attacked ports. Put RDP behind a VPN or a Remote Desktop Gateway.',
      why: 'The exam answer is TCP 3389. Newer versions add UDP 3389 to make the screen feel smoother.' },

    // ---------- Web ----------
    { id: 'http', group: 'web', name: 'HTTP', full: 'Hypertext Transfer Protocol', port: '80', transport: 'TCP', tag: 'TCP 80',
      def: 'Web traffic in plain text.',
      summary: 'Web traffic, unencrypted.',
      facts: { Port: 'TCP 80', Methods: 'GET, POST, PUT, DELETE', 'Status codes': '200 OK, 301 moved, 404 not found, 500 server error' },
      text: 'Anyone on the path can read or change it, so sites now redirect port 80 to HTTPS. See [HTTP](#http).',
      why: 'A web page has to arrive complete, so HTTP uses TCP.' },
    { id: 'https', group: 'web', name: 'HTTPS', full: 'HTTP Secure', port: '443', transport: 'TCP', tag: 'TCP 443',
      def: 'HTTP wrapped in TLS encryption. TLS is the same idea as SSH\'s encryption layer, applied to web traffic.',
      summary: 'HTTP inside TLS encryption.',
      facts: { Port: 'TCP 443 (HTTP/3 uses UDP 443)', Proves: 'The server\'s identity, with a certificate' },
      text: 'TLS checks the server\'s certificate, agrees on keys, then encrypts everything after. See [HTTPS](#https) and [TLS/SSL](#tls-ssl).',
      why: 'HTTPS is HTTP over TLS, and TLS runs over TCP. (HTTP/3 uses UDP 443, but the exam answer is TCP.)' },

    // ---------- File sharing ----------
    { id: 'smb', group: 'files', name: 'SMB', full: 'Server Message Block', port: '445', transport: 'TCP', tag: 'TCP 445',
      def: 'Windows file shares, like \\\\server\\share. It\'s what most NAS boxes use to share files with Windows PCs.',
      summary: 'Windows file and printer sharing.',
      facts: { Port: 'TCP 445 (older systems: NetBIOS on 137–139)', Also: 'Printer sharing; Samba on Linux' },
      warn: 'Turn off SMBv1. It\'s what the WannaCry ransomware spread through.',
      why: 'Shared files have to arrive intact, so SMB uses TCP.' },
    { id: 'nfs', group: 'files', name: 'NFS', full: 'Network File System', port: '2049', transport: 'TCP', tag: 'TCP 2049',
      def: 'Linux and Unix file shares. Hypervisors such as Proxmox can keep virtual machine storage on it.',
      summary: 'Linux and Unix file sharing.',
      facts: { Port: 'TCP 2049 (older NFSv3 also used UDP)', Mount: 'mount server:/export /mnt/share' },
      text: 'Shares are listed in `/etc/exports` on the server. Older versions trust the client\'s user ID; NFSv4 can use Kerberos to authenticate.',
      why: 'NFSv4 uses TCP so file data arrives intact. Older NFSv3 could also run over UDP.' },
    { id: 'ftp', group: 'files', name: 'FTP', full: 'File Transfer Protocol', port: '20, 21', transport: 'TCP', tag: 'TCP 20/21, plaintext',
      def: 'Old and plaintext file transfer: 21 carries the commands, 20 carries the data. SFTP replaced it.',
      summary: 'Old plaintext file transfer.',
      facts: { Ports: 'TCP 21 (control), 20 (data)', 'Secure options': 'SFTP (over SSH, port 22) or FTPS (FTP over TLS)' },
      warn: 'The login crosses the network as readable text. SFTP and FTPS sound alike but are different protocols: SFTP runs inside SSH.',
      why: 'A file has to arrive complete, so both FTP connections use TCP.' },

    // ---------- Email ----------
    { id: 'smtp', group: 'email', name: 'SMTP', full: 'Simple Mail Transfer Protocol', port: '25, 587', transport: 'TCP', tag: 'TCP 25, 587',
      def: 'Sends mail. Port 25 is between mail servers; 587 is for mail apps submitting outgoing mail.',
      summary: 'Sends mail.',
      facts: { Ports: 'TCP 25 (server to server), 587 (client submission), 465 (submission over TLS)' },
      text: 'SMTP only sends. Reading mail is IMAP or POP3. Many home ISPs block outgoing 25 to stop spam from infected PCs.',
      why: 'An email has to arrive whole, so SMTP uses TCP.' },
    { id: 'imap', group: 'email', name: 'IMAP', full: 'Internet Message Access Protocol', port: '143, 993', transport: 'TCP', tag: 'TCP 143, 993 secure',
      def: 'Reads mail and keeps it on the server, so every device sees the same folders.',
      summary: 'Reads mail, keeps it on the server.',
      facts: { Ports: 'TCP 143, 993 (IMAPS, over TLS)', 'Best for': 'Several devices on one mailbox' },
      why: 'Reading and managing mail on a server needs reliable delivery, so IMAP uses TCP.' },
    { id: 'pop3', group: 'email', name: 'POP3', full: 'Post Office Protocol 3', port: '110, 995', transport: 'TCP', tag: 'TCP 110, 995 secure',
      def: 'Downloads mail, usually removing it from the server.',
      summary: 'Downloads mail to one device.',
      facts: { Ports: 'TCP 110, 995 (POP3S, over TLS)', 'Best for': 'One device, or keeping mail offline' },
      text: 'A classic help desk call: "my mail disappeared from my phone after I set up my laptop". The laptop was on POP3 and downloaded it.',
      why: 'Downloaded mail has to arrive whole, so POP3 uses TCP.' },

    // ---------- Monitoring and management ----------
    { id: 'snmp', group: 'monitor', name: 'SNMP', full: 'Simple Network Management Protocol', port: '161, 162', transport: 'UDP', tag: 'UDP 161, traps 162',
      def: 'Polls routers, switches and printers for status on 161. Devices send alerts, called traps, to 162.',
      summary: 'Polls devices for status; receives traps.',
      facts: { Ports: 'UDP 161 (polls), 162 (traps)', Parts: 'Manager, agent, MIB (the list of values)' },
      warn: 'SNMP v1 and v2c send their "community string" password in plain text. Use SNMPv3, which adds authentication and encryption.',
      why: 'Polls and traps are small messages sent often, so SNMP uses UDP and skips connection setup.' },
    { id: 'syslog', group: 'monitor', name: 'Syslog', full: 'System Logging Protocol', port: '514', transport: 'UDP', tag: 'UDP 514',
      def: 'Sends log messages to a central server. It\'s how a honeypot such as OpenCanary sends its alerts to a SIEM such as Wazuh.',
      summary: 'Sends logs to a central server.',
      facts: { Port: 'UDP 514 (TCP is also common; 6514 over TLS)', Severity: '0 Emergency … 7 Debug' },
      text: 'Collecting logs in one place keeps them safe if a device is compromised, and lets a SIEM connect events across devices.',
      why: 'Traditional syslog fires each log line off as a single UDP message, with no connection.' },

    // ---------- Directory and authentication ----------
    { id: 'ldap', group: 'directory', name: 'LDAP', full: 'Lightweight Directory Access Protocol', port: '389, 636', transport: 'Both', tag: 'TCP 389, 636 secure',
      def: 'Queries directories like Active Directory: users, groups and computers.',
      summary: 'Queries directories like Active Directory.',
      facts: { Ports: 'TCP 389, 636 (LDAPS, over TLS)', Example: 'Is this user in the VPN Users group?' },
      text: 'Names in a directory read like paths: `CN=Ana,OU=Sales,DC=example,DC=com`.',
      why: 'Directory lookups normally use TCP. UDP 389 is used for small queries, such as Windows clients finding a domain controller.' },
    { id: 'kerberos', group: 'directory', name: 'Kerberos', full: 'Kerberos', port: '88', transport: 'Both', tag: 'Port 88',
      def: 'The ticket-based login system Active Directory uses. You sign in once and get tickets for each service, so your password never crosses the network.',
      summary: 'Ticket-based login for Active Directory.',
      facts: { Port: '88 (TCP and UDP)', 'Issued by': 'The KDC, on a domain controller', First: 'A ticket-granting ticket (TGT)' },
      text: 'At sign-in the KDC gives you a ticket-granting ticket. You trade it for a service ticket each time you open a file share or app.',
      warn: 'Kerberos needs clocks in sync: more than 5 minutes apart and logins fail. That\'s why NTP matters.',
      why: 'Kerberos uses both: UDP for small messages and TCP when tickets get too big for one.' },
  ];

  const WITH_PORT = ROWS.filter((r) => r.port);
  // Rows the TCP or UDP? sort asks about: everything except TCP and UDP themselves.
  const SORTABLE = ROWS.filter((r) => r.id !== 'tcp' && r.id !== 'udp');
  const SORT_LABEL = { TCP: 'TCP', UDP: 'UDP', Both: 'Both', None: 'No port' };
  const portText = (r) => (r.port ? `${r.transport === 'Both' ? 'TCP/UDP' : r.transport} ${r.port}` : 'No port');

  // The key terms drawer, for both topics.
  const TERMS = ROWS.map((r) => ({ term: r.name, def: r.def }));

  // Flashcards for the definitions topic: name on one side, definition on the other.
  const DEF_DECK = {
    rows: ROWS.map((r) => ({ id: `def:${r.id}`, name: r.name, def: r.def })),
    faces: [
      { id: 'name', label: 'Protocol', front: (r) => r.name },
      { id: 'def', label: 'Definition', front: (r) => r.def },
    ],
    back: (r) => [
      { label: 'Protocol', text: r.name, face: 'name' },
      { label: 'Definition', text: r.def, face: 'def' },
    ],
  };

  // ---------- Topic 1: the definitions, as plain text ----------
  StudyData.add({
    id: 'protocol-definitions',
    name: 'Protocol Definitions',
    terms: TERMS,
    learn: {
      view: 'glossary',
      noun: 'protocol',
      intro: 'Every protocol in one plain list, grouped by what it\'s for. Press Next to go through the groups, or just read.',
      groups: GROUPS,
      entries: ROWS.map((r) => ({ id: r.id, group: r.group, name: r.name, full: r.full, tag: r.tag, def: r.def })),
      notes: [
        { title: 'Want more on one?', text: 'Each protocol has a card with its port, layer and the details that come up in support work, in [Common Protocols & Ports](#protocols). Practice there has matching, a TCP or UDP? sort and a quiz.' },
      ],
    },
    practice: {
      tabs: [{ id: 'cards', label: 'Flashcards', type: 'deck' }],
      items: [],
      deck: DEF_DECK,
    },
  });

  // ---------- Topic 2: one card per protocol, with practice ----------
  StudyData.add({
    id: 'protocols',
    name: 'Common Protocols & Ports',
    terms: TERMS,
    learn: {
      view: 'cards',
      intro: 'The protocols behind everyday IT work. Pick a card, or press Play to go through them. For the plain definitions only, see [Protocol Definitions](#protocol-definitions).',
      pick: 'Pick a protocol',
      groups: GROUPS,
      cards: ROWS.map((r) => ({
        id: r.id, group: r.group, title: r.name, summary: r.summary,
        facts: Object.assign({ Name: r.full }, r.facts), text: r.text, warn: r.warn,
      })),
      notes: [
        { title: 'Plaintext and its secure replacement',
          list: ['Telnet (23) → SSH (22)', 'HTTP (80) → HTTPS (443)', 'FTP (20/21) → SFTP (22) or FTPS', 'IMAP (143) → IMAPS (993)', 'POP3 (110) → POP3S (995)', 'LDAP (389) → LDAPS (636)', 'SNMP v1/v2c → SNMPv3 (same ports)'] },
        { title: 'No ports here', text: 'IP, ICMP and ARP have no port numbers. Ports belong to TCP and UDP, so only protocols that ride on them have one. ICMP and ARP still get blocked or allowed by firewalls, just by type rather than port.' },
        { kind: 'tips', title: 'Memory aids',
          list: ['**22 SSH, 23 Telnet**: the secure one comes first.', '**IMAP keeps, POP pops**: POP3 pops mail off the server.', '**161 asks, 162 tells**: SNMP polls on 161, traps arrive on 162.', '**SMB = 445**, Windows shares; **NFS = 2049**, Linux shares.'] },
      ],
      caveats: [
        'Ports are conventions: a service can be moved to any port. The exams expect the defaults listed here.',
        'Several protocols can use either transport. The sort uses the usual exam answer and explains the exceptions.',
      ],
    },
    practice: {
      tabs: [
        { id: 'ports', label: 'Protocol → Port', type: 'match' },
        { id: 'jobs', label: 'What does it do?', type: 'match', source: 'jobs' },
        { id: 'sort', label: 'TCP or UDP?', type: 'sort', intro: 'TCP, UDP, both, or no port at all? 10 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ROWS,
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'port', label: 'Protocol → Port', items: WITH_PORT, term: (r) => r.name, answer: portText, say: (p) => `${p.row.name} uses ${portText(p.row)}` }],
      },
      jobs: {
        roundSize: [6, 8],
        modes: [{ id: 'job', label: 'Protocol → What it does', term: (r) => r.name, answer: (r) => r.summary, say: (p) => `${p.row.name}: ${p.row.summary}` }],
      },
      sort: {
        rounds: 10, mix: 'even',
        items: SORTABLE,
        options: ['TCP', 'UDP', 'Both', 'No port'],
        question: 'Which transport does it use?', noun: 'protocols',
        name: (r) => r.name, hint: (r) => (r.full !== r.name ? r.full : ''),
        answer: (r) => SORT_LABEL[r.transport],
        explain: (r) => r.why || `${r.name} isn't carried by TCP or UDP, so it has no port number.`,
      },
      deck: {
        rows: ROWS,
        faces: [
          { id: 'name', label: 'Protocol', front: (r) => r.name },
          { id: 'port', label: 'Port', front: (r) => portText(r) },
          { id: 'job', label: 'What it does', front: (r) => r.summary },
        ],
        back: (r) => [
          { label: 'Protocol', text: `${r.name} (${r.full})`, face: 'name' },
          { label: 'Port', text: portText(r), face: 'port' },
          { label: 'What it does', text: r.def, face: 'job' },
        ],
      },
      quiz: [
        { q: 'A user can reach websites by IP address but not by name. Which protocol is failing?', choices: ['DNS', 'DHCP', 'ARP', 'NTP'], answer: 0, explain: 'DNS turns names into IP addresses. If IPs work but names don\'t, it\'s DNS.' },
        { q: 'A laptop shows a 169.254.x.x address. Which service didn\'t answer?', choices: ['DHCP', 'DNS', 'NTP', 'SNMP'], answer: 0, explain: 'With no DHCP reply, Windows gives itself an APIPA address in 169.254.0.0/16.' },
        { q: 'Which protocol finds the MAC address that goes with an IP on the local network?', choices: ['ARP', 'DNS', 'ICMP', 'DHCP'], answer: 0, explain: 'ARP broadcasts "who has this IP?" and the owner replies with its MAC.' },
        { q: 'ping and traceroute are built on which protocol?', choices: ['ICMP', 'UDP', 'TCP', 'ARP'], answer: 0, explain: 'ping uses ICMP echo request and reply; traceroute relies on ICMP time exceeded messages.' },
        { q: 'Which protocol has no port number?', choices: ['ICMP', 'NTP', 'DNS', 'Syslog'], answer: 0, explain: 'Ports belong to TCP and UDP. ICMP rides directly inside IP.' },
        { q: 'Which port should be open to allow encrypted remote command-line access?', choices: ['TCP 22', 'TCP 23', 'TCP 3389', 'TCP 443'], answer: 0, explain: 'SSH runs on TCP 22. Telnet (23) is the plaintext one.' },
        { q: 'A technician needs to transfer files securely to a Linux server that only allows port 22. What should they use?', choices: ['SFTP', 'FTP', 'TFTP', 'SMB'], answer: 0, explain: 'SFTP runs inside SSH on port 22.' },
        { q: 'Which protocol sends usernames and passwords in plain text and should be replaced by SSH?', choices: ['Telnet', 'RDP', 'SFTP', 'HTTPS'], answer: 0, explain: 'Telnet has no encryption at all.' },
        { q: 'A help desk tech wants to see and control a user\'s full Windows desktop. Which port does that use by default?', choices: ['3389', '22', '445', '5900'], answer: 0, explain: 'RDP uses TCP 3389. (5900 is VNC.)' },
        { q: 'Which port carries HTTPS?', choices: ['TCP 443', 'TCP 80', 'TCP 8080', 'UDP 53'], answer: 0, explain: 'HTTPS is HTTP inside TLS, on TCP 443.' },
        { q: 'Which port does Windows file sharing use?', choices: ['TCP 445', 'TCP 2049', 'TCP 21', 'TCP 389'], answer: 0, explain: 'SMB uses TCP 445. NFS (2049) is the Linux equivalent.' },
        { q: 'A Linux server shares a folder that other Linux machines mount. Which protocol is most likely?', choices: ['NFS', 'SMB', 'FTP', 'LDAP'], answer: 0, explain: 'NFS on TCP 2049 is the native Linux and Unix file share.' },
        { q: 'Which FTP port carries the commands?', choices: ['21', '20', '22', '69'], answer: 0, explain: '21 is control; 20 is data in active mode.' },
        { q: 'A user\'s mail app needs to send outgoing mail to the company server. Which port is meant for that?', choices: ['TCP 587', 'TCP 110', 'TCP 143', 'TCP 993'], answer: 0, explain: '587 is SMTP submission for mail apps. 25 is server to server.' },
        { q: 'A user reads mail on a phone and a laptop and wants both to show the same folders. Which protocol should they use?', choices: ['IMAP', 'POP3', 'SMTP', 'SNMP'], answer: 0, explain: 'IMAP keeps mail on the server. POP3 downloads it to one device.' },
        { q: 'Which is the secure port for POP3?', choices: ['995', '993', '465', '110'], answer: 0, explain: 'POP3S is 995. IMAPS is 993.' },
        { q: 'A monitoring server polls switches and printers for their status. Which protocol and port?', choices: ['SNMP, UDP 161', 'Syslog, UDP 514', 'SNMP, UDP 162', 'NTP, UDP 123'], answer: 0, explain: 'Polls go to 161. Traps come back on 162.' },
        { q: 'Which SNMP version adds authentication and encryption?', choices: ['SNMPv3', 'SNMPv2c', 'SNMPv1', 'All of them'], answer: 0, explain: 'v1 and v2c send the community string in plain text.' },
        { q: 'Firewalls and servers need to send their logs to a SIEM. Which protocol is the traditional way?', choices: ['Syslog', 'SNMP', 'LDAP', 'NTP'], answer: 0, explain: 'Syslog sends log messages to a central server, traditionally on UDP 514.' },
        { q: 'Logins to the domain start failing on one PC, and its clock is 10 minutes fast. Which protocols are involved?', choices: ['Kerberos fails because NTP isn\'t keeping time', 'DNS fails because DHCP expired', 'LDAP fails because SMB is blocked', 'ARP fails because ICMP is blocked'], answer: 0, explain: 'Kerberos rejects tickets when clocks are more than 5 minutes apart. NTP keeps them in sync.' },
        { q: 'Which port does Kerberos use?', choices: ['88', '389', '636', '445'], answer: 0, explain: 'Kerberos uses 88. LDAP is 389, LDAPS 636.' },
        { q: 'An app needs to check whether a user is in an Active Directory group, encrypted. Which port?', choices: ['636', '389', '88', '3268'], answer: 0, explain: 'LDAPS, LDAP inside TLS, uses 636.' },
        { q: 'Which uses UDP rather than TCP?', choices: ['NTP', 'SSH', 'SMTP', 'HTTPS'], answer: 0, explain: 'NTP uses UDP 123. The others need reliable delivery.' },
        { q: 'Which protocol does a three-way handshake before sending data?', choices: ['TCP', 'UDP', 'ICMP', 'ARP'], answer: 0, explain: 'SYN, SYN-ACK, ACK sets up a TCP connection.' },
        { q: 'Which protocol is responsible for addressing packets and routing them between networks?', choices: ['IP', 'TCP', 'ARP', 'DHCP'], answer: 0, explain: 'IP works at Layer 3, addressing and routing every packet.' },
      ],
    },
  });
})();
