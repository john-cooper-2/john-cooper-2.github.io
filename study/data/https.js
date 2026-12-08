// study/data/https.js
// HTTPS. Learn mode is a 'scene': a browser, a coffee-shop attacker on the path, and a bank's web
// server. The steps show the TCP connection to 443, the TLS handshake and certificate check, the
// encrypted request, what an eavesdropper can and can't see, a certificate warning, and HSTS.
// Practice: a sort of what an eavesdropper sees, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A browser on café Wi-Fi visits a bank, with an eavesdropper on the same network',
    size: [1040, 480],
    zones: [{ id: 'cafe', x: 220, y: 250, r: 190, color: 'amber', label: 'Café Wi-Fi' }],
    devices: [
      { id: 'br', type: 'pc', x: 150, y: 190, name: 'Browser', ip: '10.0.0.23', role: 'Wants https://bank.example. It checks the certificate before trusting the server.' },
      { id: 'eve', type: 'pc', x: 260, y: 370, name: 'Eavesdropper', ip: '10.0.0.66', role: 'Captures every packet on the shared Wi-Fi.' },
      { id: 'ap', type: 'ap', x: 330, y: 190, name: 'Café AP' },
      { id: 'net', type: 'cloud', x: 600, y: 190, name: 'Internet' },
      { id: 'bank', type: 'server', x: 900, y: 190, name: 'bank.example', ip: '203.0.113.50', role: 'Holds a certificate for bank.example signed by a trusted certificate authority, and the matching private key.' },
    ],
    links: [
      { from: 'br', to: 'ap', style: 'flow' },
      { from: 'eve', to: 'ap', style: 'flow' },
      { from: 'ap', to: 'net' },
      { from: 'net', to: 'bank' },
    ],
    labels: [
      { id: 'tcp', type: 'code', x: 600, y: 70, text: 'TCP handshake to port 443', color: 'blue', hidden: true },
      { id: 'cert', type: 'code', x: 600, y: 70, text: 'Certificate: bank.example, signed by a trusted CA', color: 'green', hidden: true },
      { id: 'enc', type: 'code', x: 600, y: 70, text: '17 03 03 01 a2 9f c1 e8 … (encrypted)', color: 'green', hidden: true },
      { id: 'sees', type: 'tag', near: 'eve', dx: 0, dy: 70, text: 'Sees: IPs, port 443, bank.example, sizes', color: 'amber', hidden: true },
      { id: 'warn', type: 'tag', near: 'br', dx: 0, dy: -80, text: '⚠ Your connection is not private', color: 'red', hidden: true },
      { id: 'hsts', type: 'code', x: 600, y: 70, text: 'Strict-Transport-Security: max-age=31536000', color: 'blue', hidden: true },
    ],
    focus: ['br', 'bank'],
  };

  const pdu = (title, lines, color) => ({ title, parts: [{ kind: 'tcp', name: 'TCP', lines: ['dst port 443'] }, { kind: 'data', name: color || 'TLS', lines }] });
  const PATH = ['br', 'ap', 'net', 'bank'];
  const BACK = ['bank', 'net', 'ap', 'br'];
  const ALL = ['br', 'ap', 'net', 'bank', 'br-ap', 'ap-net', 'net-bank'];

  const SEES = [
    { id: 's1', text: 'The server\'s IP address', answer: 'Visible' },
    { id: 's2', text: 'The destination port (443)', answer: 'Visible' },
    { id: 's3', text: 'The site name, from DNS and the TLS hello (SNI)', answer: 'Visible' },
    { id: 's4', text: 'How much data is sent and when', answer: 'Visible' },
    { id: 's5', text: 'The certificate the server sends (TLS 1.2)', answer: 'Visible' },
    { id: 's6', text: 'The full URL path, like /account/statement', answer: 'Hidden' },
    { id: 's7', text: 'The password in the login form', answer: 'Hidden' },
    { id: 's8', text: 'The session cookie', answer: 'Hidden' },
    { id: 's9', text: 'The HTML of the page', answer: 'Hidden' },
    { id: 's10', text: 'The search terms in ?q=…', answer: 'Hidden' },
    { id: 's11', text: 'Request headers like User-Agent', answer: 'Hidden' },
  ];

  StudyData.add({
    id: 'https',
    name: 'HTTPS',

    terms: [
      { term: 'HTTPS', def: 'HTTP carried inside TLS, so the conversation is encrypted and the server is authenticated. TCP port 443.' },
      { term: 'TLS', def: 'Transport Layer Security: the protocol that does HTTPS\'s encryption and server checks. Replaced SSL.' },
      { term: 'Certificate', def: 'A signed file binding a domain name to a public key, issued by a certificate authority.' },
      { term: 'Certificate authority (CA)', def: 'A trusted organisation that signs certificates after checking the requester controls the domain.' },
      { term: 'Padlock', def: 'The browser\'s sign that the connection is encrypted and the certificate checked out. It does not mean the site is honest.' },
      { term: 'HSTS', def: 'HTTP Strict Transport Security: a header telling the browser to use only HTTPS for this site from now on.' },
      { term: 'SNI', def: 'Server Name Indication: the site name sent in the clear in the TLS hello, so one IP can host many HTTPS sites.' },
      { term: 'On-path attack', def: 'An attacker between client and server reading or changing traffic. Also called man-in-the-middle.' },
      { term: 'SSL stripping', def: 'An on-path attack that keeps the victim on plain HTTP while talking HTTPS to the real server. HSTS prevents it.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'HTTPS is HTTP inside an encrypted tunnel. Press Play to see what that protects on a shared Wi-Fi, and what it doesn\'t.',
      steps: [
        {
          caption: 'The browser opens a [TCP](#tcp) connection to port **443** instead of 80. Everyone on the café Wi-Fi, including the eavesdropper, can see this happen.',
          focus: [...ALL, 'tcp', 'eve', 'eve-ap'],
          labels: ['tcp'],
          packet: { path: PATH, label: 'SYN :443' },
        },
        {
          caption: 'The [TLS handshake](#tls-ssl) starts. The server sends its **certificate**. The browser checks that it\'s for **bank.example**, hasn\'t expired, and is signed by a **CA** it trusts. That proves it\'s talking to the real bank, not an impostor.',
          focus: [...ALL, 'cert'],
          labels: ['cert'],
          packet: { path: BACK, label: 'Certificate', color: 'green' },
          status: { br: 'ok' },
          pdu: pdu('Server → browser', ['ServerHello', 'Certificate: CN=bank.example', 'Issuer: Example Trusted CA', 'Valid: 2026-03-01 to 2027-03-01']),
        },
        {
          caption: 'Both sides agree on **session keys**. From now on, the HTTP request, headers, cookies and page are all **encrypted**. The eavesdropper captures only scrambled bytes.',
          focus: [...ALL, 'enc', 'eve', 'eve-ap'],
          labels: ['enc'],
          packet: { path: PATH, label: '🔒 GET', color: 'green' },
          status: { eve: 'bad' },
          pdu: pdu('Browser → bank', ['Application Data (encrypted):', 'GET /account HTTP/1.1', 'Cookie: session=…', '(only the endpoints can read this)'], 'TLS (encrypted)'),
        },
        {
          caption: 'HTTPS **doesn\'t hide everything**. The eavesdropper still sees the IP addresses, port 443, the **site name** (from DNS and the TLS hello) and the size and timing of traffic. It hides **what** you do on the site, not **which** site.',
          focus: ['eve', 'eve-ap', 'ap', 'sees'],
          labels: ['sees'],
        },
        {
          caption: 'Suppose the eavesdropper intercepts the connection and sends **its own certificate**. It can\'t get one for bank.example signed by a trusted CA, so the browser shows a **warning**. Clicking past that warning is how many on-path attacks succeed.',
          focus: ['br', 'br-ap', 'ap', 'eve', 'eve-ap', 'warn'],
          labels: ['warn'],
          packet: { path: ['eve', 'ap', 'br'], label: 'Fake cert', color: 'red' },
          status: { br: 'bad' },
        },
        {
          caption: 'If the user typed just **bank.example**, the first request might go out as plain HTTP, and an attacker could keep them on it (**SSL stripping**). The bank sends **HSTS**, so the browser always uses HTTPS for it from then on.',
          focus: [...ALL, 'hsts'],
          labels: ['hsts'],
          packet: { path: BACK, label: 'HSTS', color: 'blue' },
          status: { br: 'ok' },
        },
      ],
      notes: [
        {
          title: 'What HTTPS gives you',
          list: [
            '**Confidentiality**: nobody on the path can read the content.',
            '**Integrity**: nobody can change it in transit without detection.',
            '**Authentication**: the certificate proves the server owns the name. (Clients are rarely authenticated this way.)',
          ],
        },
        {
          title: 'What it doesn\'t',
          list: [
            'It doesn\'t make a site trustworthy: phishing sites get certificates too, often free.',
            'It doesn\'t hide which site you visit, or the IPs, or traffic sizes.',
            'It doesn\'t protect data once it reaches the server, or malware on your own machine.',
          ],
        },
        {
          title: 'HTTP vs HTTPS',
          block: {
            type: 'table',
            caption: 'HTTP compared with HTTPS',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'k', label: '' },
              { key: 'http', label: 'HTTP' },
              { key: 'https', label: 'HTTPS' },
            ],
            rows: [
              { id: 'port', k: 'Port', http: 'TCP 80', https: 'TCP 443' },
              { id: 'enc', k: 'Encrypted', http: 'No', https: 'Yes, with TLS' },
              { id: 'auth', k: 'Server proven', http: 'No', https: 'Yes, by certificate' },
              { id: 'url', k: 'URL starts', http: 'http://', https: 'https://' },
            ],
          },
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: ['The padlock means "private line", not "honest caller".', '443: the S adds a "4" in front of the 80s… loosely. Just learn 443.'],
        },
      ],
      caveats: [
        'Encrypted Client Hello (ECH) and DNS over HTTPS can hide the site name too, where both ends support them.',
        'Companies often run TLS inspection proxies that decrypt HTTPS; that works because company devices are made to trust the proxy\'s own CA.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sees', label: 'What can they see?', type: 'sort', intro: 'Someone captures your HTTPS traffic on public Wi-Fi. Can they see each thing? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: SEES,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Visible', 'Hidden'],
        question: 'Can the eavesdropper see it?',
        noun: 'items',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Visible' ? 'TLS can\'t hide addressing, the site name or traffic patterns: the network needs some of it to deliver packets.' : 'Everything inside the HTTP conversation, from the path to the cookies, is encrypted.'),
      },
      quiz: [
        { q: 'A browser connects to https://bank.example with no port given. Which port does it use?', choices: ['TCP 443', 'TCP 80', 'TCP 22', 'UDP 443 only'], answer: 0, explain: 'HTTPS is TCP 443. (HTTP/3 also uses UDP 443.)' },
        { q: 'What protocol provides HTTPS\'s encryption?', choices: ['TLS', 'IPsec', 'SSH', 'WPA3'], answer: 0, explain: 'HTTPS is HTTP over TLS. SSL was the older name and is now obsolete.' },
        { q: 'A user sees a padlock in the address bar. What does that prove?', choices: ['The connection is encrypted and the certificate matches the site name', 'The site is safe and not phishing', 'The site has no malware', 'The site is run by a bank'], answer: 0, explain: 'Phishing sites can have valid certificates. The padlock is about the connection, not the owner\'s honesty.' },
        { q: 'On public Wi-Fi, what can an eavesdropper still see about your HTTPS traffic?', choices: ['The site name and IP address', 'Your password', 'The page content', 'The URL path'], answer: 0, explain: 'DNS and SNI reveal the site name; IPs are needed for routing. Content is encrypted.' },
        { q: 'A browser shows "Your connection is not private". What is a likely cause?', choices: ['The certificate is expired, self-signed or for a different name', 'The site uses port 443', 'The DNS server is slow', 'The site uses HTTP/2'], answer: 0, explain: 'The browser couldn\'t validate the certificate. It could be a misconfiguration or an on-path attack.' },
        { q: 'What does HSTS do?', choices: ['Tells the browser to always use HTTPS for that site', 'Speeds up the TLS handshake', 'Hides the site name', 'Issues certificates'], answer: 0, explain: 'HTTP Strict Transport Security prevents downgrade to HTTP, defeating SSL stripping.' },
        { q: 'Which attack keeps a victim on plain HTTP while the attacker talks HTTPS to the real server?', choices: ['SSL stripping', 'DNS poisoning', 'ARP flooding', 'Smurf attack'], answer: 0, explain: 'SSL stripping is an on-path downgrade attack. HSTS blocks it.' },
        { q: 'Who signs a public website\'s certificate so browsers will trust it?', choices: ['A certificate authority', 'The user\'s ISP', 'The DNS root servers', 'The browser vendor, for each site'], answer: 0, explain: 'Browsers ship with a list of trusted CA roots and accept certificates that chain to them.' },
        { q: 'Which three properties does HTTPS provide?', choices: ['Confidentiality, integrity, server authentication', 'Availability, speed, compression', 'Anonymity, confidentiality, availability', 'Integrity, anonymity, caching'], answer: 0, explain: 'It encrypts, detects tampering, and proves the server\'s identity. It doesn\'t make you anonymous.' },
        { q: 'How can a company firewall inspect HTTPS traffic from employee laptops?', choices: ['The laptops trust the company\'s own CA, so the proxy can re-sign certificates', 'HTTPS can\'t be encrypted on company networks', 'It reads the SNI to get the content', 'It blocks port 443'], answer: 0, explain: 'TLS inspection works because managed devices trust the inspecting proxy\'s certificate authority.' },
      ],
    },
  });
})();
