// study/data/vpn.js
// VPN. Learn mode is a 'scene': a remote worker, a hotel network, the internet, the office VPN
// concentrator, and a branch office router. The steps show remote access with a tunnel, the
// encapsulated packet, full vs split tunnel, site-to-site IPsec, and what VPNs don't do.
// Practice: a sort of VPN types, a protocol match, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A remote worker and a branch office, both tunnelling to head office',
    size: [1100, 520],
    zones: [
      { id: 'hq', x: 900, y: 260, r: 170, color: 'green', label: 'Head office 10.1.0.0/16' },
      { id: 'hotel', x: 150, y: 140, r: 110, color: 'amber', label: 'Hotel Wi-Fi' },
    ],
    devices: [
      { id: 'lap', type: 'pc', x: 150, y: 160, name: 'Laptop', ip: '192.168.5.20', role: 'Runs a VPN client. Inside the tunnel it gets office address 10.1.200.7.' },
      { id: 'net', type: 'cloud', x: 480, y: 260, name: 'Internet' },
      { id: 'br', type: 'router', x: 150, y: 400, name: 'Branch router', ip: '10.2.0.1', role: 'Holds a permanent site-to-site IPsec tunnel to head office for the whole branch.' },
      { id: 'bpc', type: 'pc', x: 40, y: 470, name: 'Branch PC', ip: '10.2.0.50' },
      { id: 'vpn', type: 'firewall', x: 790, y: 260, name: 'VPN concentrator', ip: '198.51.100.1', role: 'Terminates tunnels, checks who is connecting, and decrypts traffic into the office network.' },
      { id: 'files', type: 'server', x: 990, y: 180, name: 'File server', ip: '10.1.0.20' },
      { id: 'web', type: 'server', x: 480, y: 450, name: 'Streaming site', ip: '203.0.113.9' },
    ],
    links: [
      { from: 'lap', to: 'net' },
      { from: 'br', to: 'net' },
      { from: 'bpc', to: 'br' },
      { from: 'net', to: 'vpn' },
      { from: 'vpn', to: 'files' },
      { from: 'net', to: 'web' },
    ],
    labels: [
      { id: 'tun', type: 'tag', x: 480, y: 120, text: 'Encrypted tunnel', color: 'green', hidden: true },
      { id: 'auth', type: 'code', x: 480, y: 60, text: 'User + MFA → tunnel up, IP 10.1.200.7', color: 'blue', hidden: true },
      { id: 'full', type: 'tag', near: 'lap', dx: 0, dy: -85, text: 'Full tunnel: everything via office', color: 'blue', hidden: true },
      { id: 'split', type: 'tag', near: 'lap', dx: 0, dy: -85, text: 'Split tunnel: only 10.1.0.0/16 via VPN', color: 'amber', hidden: true },
      { id: 's2s', type: 'tag', x: 330, y: 360, text: 'Site-to-site IPsec, always on', color: 'green', hidden: true },
    ],
    focus: ['lap', 'vpn', 'files'],
  };

  const TYPES = [
    { id: 't1', text: 'A salesperson connects from a hotel to reach the CRM', answer: 'Remote access' },
    { id: 't2', text: 'A VPN client app on a laptop', answer: 'Remote access' },
    { id: 't3', text: 'Staff log in through a web portal to reach one internal app', answer: 'Remote access' },
    { id: 't4', text: 'Each user authenticates with their own credentials and MFA', answer: 'Remote access' },
    { id: 't5', text: 'A permanent tunnel between two office routers', answer: 'Site-to-site' },
    { id: 't6', text: 'Branch PCs reach head office with no software installed', answer: 'Site-to-site' },
    { id: 't7', text: 'Linking an on-premises network to a cloud VPC', answer: 'Site-to-site' },
    { id: 't8', text: 'Configured once on the edge devices, invisible to users', answer: 'Site-to-site' },
  ];

  const PROTOCOLS = [
    { id: 'p1', term: 'IPsec', answer: 'Network-layer suite (IKE, ESP, AH): site-to-site and client VPNs' },
    { id: 'p2', term: 'IKE', answer: 'Negotiates IPsec keys, UDP 500 (4500 with NAT)' },
    { id: 'p3', term: 'ESP', answer: 'IPsec part that encrypts and authenticates the payload, IP protocol 50' },
    { id: 'p4', term: 'AH', answer: 'IPsec part that authenticates but doesn\'t encrypt, IP protocol 51' },
    { id: 'p5', term: 'SSL/TLS VPN', answer: 'Tunnels over TCP 443, passes most firewalls, often clientless' },
    { id: 'p6', term: 'WireGuard', answer: 'Small modern VPN protocol over UDP' },
    { id: 'p7', term: 'GRE', answer: 'Tunnels any protocol but doesn\'t encrypt' },
    { id: 'p8', term: 'L2TP', answer: 'Layer 2 tunnel with no encryption, usually paired with IPsec' },
  ];

  StudyData.add({
    id: 'vpn',
    name: 'VPN',

    terms: [
      { term: 'VPN', def: 'Virtual Private Network: an encrypted tunnel across an untrusted network that makes a remote device or site act as if it\'s on the private network.' },
      { term: 'Tunnel', def: 'Wrapping (encapsulating) packets inside other packets so they cross a network that couldn\'t carry them directly.' },
      { term: 'Remote access VPN', def: 'One user\'s device connects to the organisation\'s network, usually with a client app.' },
      { term: 'Site-to-site VPN', def: 'A permanent tunnel joining two networks, run by their edge routers or firewalls.' },
      { term: 'Full tunnel', def: 'All the client\'s traffic goes through the VPN, including internet browsing.' },
      { term: 'Split tunnel', def: 'Only traffic for the organisation\'s networks goes through the VPN; the rest goes straight out.' },
      { term: 'VPN concentrator', def: 'A device or firewall feature that terminates many VPN tunnels.' },
      { term: 'IPsec', def: 'A suite that secures IP packets: IKE for keys, ESP for encryption, AH for authentication only.' },
      { term: 'Transport vs tunnel mode', def: 'IPsec transport mode protects only the payload; tunnel mode wraps the whole original packet in a new one.' },
      { term: 'Clientless VPN', def: 'Remote access through a browser using TLS, without installing a VPN client.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'A VPN builds a private path across the public internet. Press Play to see remote access, split tunnelling and site-to-site links.',
      steps: [
        {
          caption: 'The laptop on hotel Wi-Fi can\'t reach **10.1.0.20** directly: it\'s a [private address](#ip-address), and the office firewall blocks outsiders. The VPN client connects to the **concentrator**\'s public IP and the user signs in with **MFA**.',
          focus: ['lap', 'net', 'vpn', 'lap-net', 'net-vpn', 'auth'],
          labels: ['auth'],
          packet: { path: ['lap', 'net', 'vpn'], label: 'Login' },
          status: { vpn: 'ok' },
        },
        {
          caption: 'The tunnel is up. A packet for the file server is **encrypted and wrapped** in a new packet addressed to the concentrator. The hotel network and the internet see only laptop ↔ concentrator traffic.',
          focus: ['lap', 'net', 'vpn', 'files', 'lap-net', 'net-vpn', 'vpn-files', 'tun'],
          labels: ['tun'],
          packet: { path: ['lap', 'net', 'vpn', 'files'], label: '🔒', color: 'green' },
          pdu: { title: 'A tunnelled packet', parts: [
            { kind: 'ip', name: 'Outer IP', lines: ['192.168.5.20 → 198.51.100.1'], changed: true },
            { kind: 'udp', name: 'UDP 4500', lines: ['IPsec NAT traversal'] },
            { kind: 'data', name: 'ESP (encrypted)', lines: ['Inner IP 10.1.200.7 → 10.1.0.20', 'SMB request for the file share'] },
          ] },
        },
        {
          caption: 'With a **full tunnel**, the laptop\'s internet browsing also goes through the office, so it gets the office\'s web filtering and firewall. It\'s safer but slower, and loads the office connection.',
          focus: ['lap', 'net', 'vpn', 'web', 'lap-net', 'net-vpn', 'net-web', 'full'],
          labels: ['full'],
          packet: { path: ['lap', 'net', 'vpn', 'net', 'web'], label: '🔒 web', color: 'blue' },
        },
        {
          caption: 'With a **split tunnel**, only traffic for **10.1.0.0/16** uses the VPN; the streaming site is reached directly. It\'s faster and lighter on the office, but that browsing skips the office\'s security controls.',
          focus: ['lap', 'net', 'web', 'lap-net', 'net-web', 'split'],
          labels: ['split'],
          packet: { path: ['lap', 'net', 'web'], label: 'Direct', color: 'amber' },
        },
        {
          caption: 'The branch office uses a **site-to-site** IPsec tunnel between its router and head office. It\'s always on, and the branch PC needs no VPN software: it just sends traffic to its gateway, which tunnels it.',
          focus: ['bpc', 'br', 'net', 'vpn', 'files', 'bpc-br', 'br-net', 'net-vpn', 'vpn-files', 's2s'],
          labels: ['s2s'],
          packet: { path: ['bpc', 'br', 'net', 'vpn', 'files'], label: '🔒', color: 'green' },
          status: { br: 'ok' },
        },
      ],
      notes: [
        {
          title: 'Remote access vs site-to-site',
          block: {
            type: 'table',
            caption: 'The two main VPN types',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'k', label: '' },
              { key: 'ra', label: 'Remote access' },
              { key: 's2s', label: 'Site-to-site' },
            ],
            rows: [
              { id: 'who', k: 'Connects', ra: 'One device to a network', s2s: 'A network to a network' },
              { id: 'end', k: 'Endpoints', ra: 'Client app ↔ concentrator', s2s: 'Router/firewall ↔ router/firewall' },
              { id: 'when', k: 'Up', ra: 'On demand', s2s: 'Always' },
              { id: 'proto', k: 'Typical protocol', ra: 'TLS/SSL VPN, IPsec, WireGuard', s2s: 'IPsec' },
            ],
          },
        },
        {
          title: 'IPsec pieces',
          list: [
            '**IKE** (UDP 500, or 4500 through NAT) negotiates the keys.',
            '**ESP** (IP protocol 50) encrypts and authenticates.',
            '**AH** (IP protocol 51) authenticates only, and breaks through NAT.',
            '**Tunnel mode** wraps the whole packet (site-to-site); **transport mode** protects just the payload (host-to-host).',
          ],
        },
        {
          title: 'What a VPN doesn\'t do',
          list: [
            'It doesn\'t make you anonymous to the VPN provider, who sees everything.',
            'It doesn\'t stop malware or phishing on the device.',
            'A compromised laptop on the VPN is a compromised device **inside** the network. Zero-trust access (ZTNA) limits users to specific apps instead.',
          ],
        },
      ],
      caveats: [
        'Consumer "VPN" apps sell privacy from the local network and geo-shifting; they are remote-access VPNs to the provider, not to an office.',
        'The ports shown are the defaults; vendors often change them.',
      ],
    },

    practice: {
      tabs: [
        { id: 'types', label: 'Which type?', type: 'sort', intro: 'Remote access or site-to-site? 8 rounds.' },
        { id: 'protocols', label: 'Protocols', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: TYPES,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Remote access', 'Site-to-site'],
        question: 'Which kind of VPN?',
        noun: 'scenarios',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Remote access' ? 'One user or device joining the network: remote access.' : 'Two networks joined permanently by their edge devices: site-to-site.'),
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'vpn-protocols', label: 'Protocol → What it is', items: PROTOCOLS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'A company wants its two offices permanently connected over the internet. Which VPN fits?', choices: ['Site-to-site IPsec', 'Remote access client VPN', 'Clientless SSL VPN', 'GRE without encryption'], answer: 0, explain: 'Site-to-site joins whole networks with always-on tunnels.' },
        { q: 'Which VPN setting sends only corporate traffic through the tunnel?', choices: ['Split tunnel', 'Full tunnel', 'Transport mode', 'Always-on'], answer: 0, explain: 'Split tunnelling sends internet traffic directly, saving bandwidth but skipping corporate filtering.' },
        { q: 'Why might security teams prefer a full tunnel?', choices: ['All traffic passes through corporate inspection and filtering', 'It is faster', 'It uses less bandwidth', 'It avoids encryption'], answer: 0, explain: 'Full tunnel applies office security controls to all browsing.' },
        { q: 'Which IPsec protocol provides encryption?', choices: ['ESP', 'AH', 'IKE', 'GRE'], answer: 0, explain: 'ESP encrypts and authenticates. AH only authenticates. IKE negotiates keys.' },
        { q: 'Which port does IKE use?', choices: ['UDP 500', 'TCP 443', 'TCP 1723', 'UDP 53'], answer: 0, explain: 'IKE uses UDP 500, and UDP 4500 for NAT traversal.' },
        { q: 'A hotel firewall blocks everything but web traffic. Which VPN type is most likely to work?', choices: ['SSL/TLS VPN on TCP 443', 'IPsec with AH', 'L2TP alone', 'GRE'], answer: 0, explain: 'TLS VPNs look like HTTPS, which hotels allow.' },
        { q: 'Which IPsec mode wraps the entire original packet inside a new IP header?', choices: ['Tunnel mode', 'Transport mode', 'Aggressive mode', 'Main mode'], answer: 0, explain: 'Tunnel mode is used site-to-site. (Main and aggressive are IKE phase 1 modes.)' },
        { q: 'Which tunnelling protocol carries traffic but doesn\'t encrypt it?', choices: ['GRE', 'ESP', 'WireGuard', 'TLS'], answer: 0, explain: 'GRE is often run inside IPsec to add encryption.' },
        { q: 'What does a clientless VPN use instead of an installed client?', choices: ['A web browser over TLS', 'A serial cable', 'Telnet', 'SNMP'], answer: 0, explain: 'A web portal gives access to specific apps through the browser.' },
        { q: 'A user on a remote access VPN gets a 10.x address on a virtual adapter. Why?', choices: ['The tunnel gives the device an address on the office network', 'DHCP failed', 'The hotel uses 10.x', 'It is an APIPA address'], answer: 0, explain: 'The VPN assigns an inside address so the device behaves like it is on the office LAN.' },
        { q: 'Which access model gives users only specific applications rather than the whole network, unlike a traditional VPN?', choices: ['ZTNA', 'Full tunnel', 'Site-to-site', 'Port forwarding'], answer: 0, explain: 'Zero Trust Network Access checks each request and exposes only named apps.' },
      ],
    },
  });
})();
