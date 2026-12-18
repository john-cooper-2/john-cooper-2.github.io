// study/topics.js
// The sections, exams and topics shown in the sidebar, in order, plus the place topic data files register themselves.

// Sections group the topics in the sidebar. They're for finding things, not an order to study in.
window.STUDY_SECTIONS = [
  { id: 'basics', name: 'Bits, Bytes & Speed' },
  { id: 'models', name: 'How Data Gets Around' },
  { id: 'cabling', name: 'Cables, Wi-Fi & Switches' },
  { id: 'addressing', name: 'Finding Each Device' },
  { id: 'routing', name: 'Getting Between Networks' },
  { id: 'transport', name: 'Delivering the Data' },
  { id: 'apps', name: 'The Apps You Use' },
  { id: 'security', name: 'Keeping Traffic Safe' },
  { id: 'troubleshooting', name: 'Fixing What Breaks' },
  { id: 'protocols', name: 'Protocols', obj: { 'netplus-009': ['1.4'] } },
  { id: 'sec-foundations', name: 'Security Foundations' },
  { id: 'sec-threats', name: 'Threats & Attacks' },
  { id: 'sec-architecture', name: 'Security Architecture' },
  { id: 'sec-operations', name: 'Security Operations' },
  { id: 'sec-governance', name: 'Governance & Risk' },
  { id: 'linux-system', name: 'Linux: The System' },
  { id: 'linux-files', name: 'Linux: Files & Text' },
  { id: 'linux-admin', name: 'Linux: Running a System' },
];

// The exams a topic can count towards. A concept is written once and tagged with every exam it
// appears on, so the sidebar filter and the practice exam never repeat it.
window.STUDY_EXAMS = [
  { id: 'aplus', short: 'A+', name: 'CompTIA A+' },
  { id: 'netplus', short: 'Network+', name: 'CompTIA Network+' },
  { id: 'secplus', short: 'Security+', name: 'CompTIA Security+ (V8, SY0-801)' },
  { id: 'ccna', short: 'CCNA', name: 'Cisco CCNA' },
  { id: 'linux', short: 'Linux', name: 'Linux fundamentals' },
];

// How a topic's Learn tab works, for the sidebar's Format filter.
window.STUDY_FORMATS = [
  { id: 'walk', name: 'Animated walkthroughs' },
  { id: 'tool', name: 'Interactive drawings' },
  { id: 'cards', name: 'Concept cards' },
  { id: 'lab', name: 'Has a terminal lab' },
  { id: 'drill', name: 'Has number drills' },
];

// Each topic:
//   id       the topic's id. It is also the data file's name (study/data/<id>.js) and the page link (study.html#<id>).
//   name     what the sidebar and the window title show.
//   section  the section it's listed under (an id from STUDY_SECTIONS).
//   exams    the exams it's on (ids from STUDY_EXAMS). The practice exam draws its questions from these.
//   format   'walk' (an animated scene), 'tool' (an interactive drawing) or 'cards' (concept cards).
//   lab      true if Practice has terminal challenges.  drill: true if it has generated number drills.
//   file     optional: load study/data/<file>.js instead, when one file holds several topics.
//   soon     true while study/data/<id>.js doesn't exist yet: the topic shows as "Coming soon".
//   obj      optional: the CompTIA objectives it covers, per track (ids from tracks.js), for example
//            { 'secplus-801': ['1.1'] }. Picking that track lists the topic under those objectives.
window.STUDY_TOPICS = (() => {
  const A = 'aplus', N = 'netplus', S = 'secplus', C = 'ccna', L = 'linux'; // short names for the exam ids
  return [
    // Bits, Bytes & Speed
    { id: 'bits-and-bytes', name: 'Bits & Bytes', section: 'basics', exams: [A, N], format: 'tool' },
    { id: 'binary', name: 'Binary', section: 'basics', exams: [N, C], format: 'tool', drill: true, obj: { 'netplus-009': ['1.7'], 'ccna-v2': ['1.3', '1.4'], 'ccna-v11': ['1.6'] } },
    { id: 'hexadecimal', name: 'Hexadecimal', section: 'basics', exams: [N, C], format: 'tool', drill: true, obj: { 'netplus-009': ['1.8'], 'ccna-v2': ['1.4'], 'ccna-v11': ['1.8'] } },
    { id: 'data-units', name: 'Data Units', section: 'basics', exams: [A, N], format: 'tool', obj: { 'netplus-009': ['1.5'] } },
    { id: 'bandwidth-throughput-latency', name: 'Bandwidth, Throughput & Latency', section: 'basics', exams: [A, N, C], format: 'tool', obj: { 'aplus-1201': ['5.5'], 'netplus-009': ['5.4'], 'ccna-v2': ['2.4'], 'ccna-v11': ['4.7'] } },

    // How Data Gets Around
    { id: 'osi-model', name: 'OSI Model', section: 'models', exams: [N, C, S], format: 'tool', obj: { 'netplus-009': ['1.1', '5.1'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },
    { id: 'tcp-ip-model', name: 'TCP/IP Model', section: 'models', exams: [A, N, C], format: 'tool', obj: { 'netplus-009': ['1.1'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },
    { id: 'encapsulation', name: 'Encapsulation & PDUs', section: 'models', exams: [N, C], format: 'walk', obj: { 'netplus-009': ['1.1'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },

    // Cables, Wi-Fi & Switches
    { id: 'copper-cabling', name: 'Copper Cabling', section: 'cabling', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['3.2'], 'netplus-009': ['1.5', '5.2'], 'ccna-v2': ['1.1'], 'ccna-v11': ['1.3', '1.4'] } },
    { id: 'fiber-optics', name: 'Fiber Optics', section: 'cabling', exams: [A, N, C], format: 'tool', obj: { 'aplus-1201': ['3.2'], 'netplus-009': ['1.5', '5.2'], 'ccna-v2': ['1.1'], 'ccna-v11': ['1.3', '1.4'] } },
    { id: 'transceivers', name: 'Transceivers & Ethernet Standards', section: 'cabling', exams: [N, C], format: 'tool', obj: { 'netplus-009': ['1.5', '5.2'], 'ccna-v2': ['1.1'], 'ccna-v11': ['1.3'] } },
    { id: 'connectors-wiring', name: 'Connectors & Wiring Standards', section: 'cabling', exams: [A, N], format: 'tool', obj: { 'aplus-1201': ['2.8', '3.2'], 'netplus-009': ['1.5', '5.2'] } },
    { id: 'poe', name: 'Power over Ethernet (PoE)', section: 'cabling', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.5'], 'netplus-009': ['5.2'], 'ccna-v2': ['2.2'], 'ccna-v11': ['1.1', '2.7'] } },
    { id: 'wifi-standards', name: '802.11 Wi-Fi Standards', section: 'cabling', exams: [A, N, C], format: 'tool', obj: { 'aplus-1201': ['2.2'], 'netplus-009': ['1.5', '2.3'], 'ccna-v2': ['1.5'], 'ccna-v11': ['1.11'] } },
    { id: 'wireless-concepts', name: 'Wireless Concepts', section: 'cabling', exams: [A, N, C, S], format: 'tool', obj: { 'aplus-1201': ['2.2', '5.5'], 'netplus-009': ['2.3', '5.4'], 'ccna-v2': ['1.5', '1.6'], 'ccna-v11': ['1.11', '5.9'] } },
    { id: 'mac-address', name: 'MAC Address', section: 'cabling', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.5'], 'netplus-009': ['1.1'], 'ccna-v2': ['1.4', '2.4'], 'ccna-v11': ['1.13'] } },
    { id: 'switch', name: 'Switch', section: 'cabling', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.5'], 'netplus-009': ['1.2', '2.2'], 'ccna-v2': ['2.1', '2.2'], 'ccna-v11': ['1.13', '2.1'] } },

    // Finding Each Device
    { id: 'ip-address', name: 'IP Address', section: 'addressing', exams: [A, N, C], format: 'walk', drill: true, obj: { 'aplus-1201': ['2.6'], 'aplus-1202': ['1.7'], 'netplus-009': ['1.7'], 'ccna-v2': ['1.3'], 'ccna-v11': ['1.6'] } },
    { id: 'special-ip', name: 'Special IP Addresses: Where Does This Packet Go?', section: 'addressing', exams: [A, N, C], format: 'tool', obj: { 'aplus-1201': ['2.6'], 'netplus-009': ['1.7'], 'ccna-v2': ['1.3'], 'ccna-v11': ['1.7'] } },
    { id: 'static-ip', name: 'Static IP', section: 'addressing', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.6'], 'aplus-1202': ['1.7'], 'netplus-009': ['1.7', '5.3'], 'ccna-v2': ['1.3', '1.6'], 'ccna-v11': ['1.6', '1.10'] } },
    { id: 'dhcp', name: 'DHCP', section: 'addressing', exams: [A, N, C], format: 'walk', obj: { 'cloudplus-004': ['6.2'], 'aplus-1201': ['2.4', '2.6'], 'aplus-1202': ['1.7'], 'netplus-009': ['3.4'], 'ccna-v2': ['1.7'], 'ccna-v11': ['4.3', '4.6'] } },
    { id: 'arp', name: 'ARP', section: 'addressing', exams: [N, C, S], format: 'walk', obj: { 'netplus-009': ['4.2', '5.5'], 'ccna-v2': ['2.4', '4.7'], 'ccna-v11': ['1.13', '5.7'] } },

    // Getting Between Networks
    { id: 'router-gateway', name: 'Router & Default Gateway', section: 'routing', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.5', '2.6'], 'netplus-009': ['1.2', '5.3'], 'ccna-v2': ['3.1'], 'ccna-v11': ['1.1', '3.2'] } },
    { id: 'routing-table', name: 'Reading a Routing Table', section: 'routing', exams: [N, C], format: 'tool', obj: { 'cloudplus-004': ['1.3', '6.2'], 'netplus-009': ['2.1', '5.3'], 'ccna-v2': ['3.1'], 'ccna-v11': ['3.1'] } },
    { id: 'longest-prefix', name: 'Route Selection: Longest Prefix Match', section: 'routing', exams: [N, C], format: 'tool', obj: { 'netplus-009': ['2.1'], 'ccna-v2': ['3.1'], 'ccna-v11': ['3.2'] } },
    { id: 'admin-distance', name: 'Administrative Distance & Metrics', section: 'routing', exams: [N, C], format: 'walk', lab: true, obj: { 'netplus-009': ['2.1'], 'ccna-v2': ['3.1'], 'ccna-v11': ['3.2'] } },
    { id: 'static-routes', name: 'Configuring Static Routes', section: 'routing', exams: [N, C], format: 'walk', lab: true, obj: { 'cloudplus-004': ['1.3'], 'netplus-009': ['2.1'], 'ccna-v2': ['3.2'], 'ccna-v11': ['3.3'] } },
    { id: 'default-routes', name: 'Default Routes & the Gateway of Last Resort', section: 'routing', exams: [N, C], format: 'walk', lab: true, obj: { 'netplus-009': ['2.1', '5.3'], 'ccna-v2': ['3.2'], 'ccna-v11': ['3.3'] } },
    { id: 'dynamic-routing', name: 'Dynamic Routing: OSPF & BGP', section: 'routing', exams: [N, C], format: 'walk', obj: { 'cloudplus-004': ['1.3'], 'netplus-009': ['2.1'], 'ccna-v2': ['3.3'], 'ccna-v11': ['3.4'] } },

    // Delivering the Data
    { id: 'tcp', name: 'TCP', section: 'transport', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.1'], 'netplus-009': ['1.4'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },
    { id: 'udp', name: 'UDP', section: 'transport', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['2.1'], 'netplus-009': ['1.4'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },
    { id: 'ports', name: 'Ports', section: 'transport', exams: [A, N, C, S], format: 'walk', obj: { 'aplus-1201': ['2.1'], 'netplus-009': ['1.4'], 'secplus-801': ['2.4'], 'secplus-701': ['2.2'], 'ccna-v2': ['4.6'], 'ccna-v11': ['1.5', '5.6'] } },

    // The Apps You Use
    { id: 'dns', name: 'DNS', section: 'apps', exams: [A, N, C, S], format: 'walk', obj: { 'cloud-essentials': ['1'], 'cloudplus-004': ['6.2'], 'aplus-1201': ['2.4'], 'netplus-009': ['3.4', '5.5'], 'ccna-v2': ['4.4'], 'ccna-v11': ['4.3'] } },
    { id: 'http', name: 'HTTP', section: 'apps', exams: [A, N], format: 'walk', obj: { 'cloudplus-004': ['6.2'], 'aplus-1201': ['2.1'], 'netplus-009': ['1.4'] } },
    { id: 'https', name: 'HTTPS', section: 'apps', exams: [A, N, S], format: 'walk', obj: { 'aplus-1201': ['2.1'], 'aplus-1202': ['2.11'], 'netplus-009': ['1.4'], 'secplus-801': ['1.3', '3.2'], 'secplus-701': ['1.4', '3.2'] } },
    { id: 'load-balancer', name: 'Load Balancer', section: 'apps', exams: [A, N, S], format: 'walk', obj: { 'cloud-essentials': ['1'], 'cloudplus-004': ['1.3'], 'aplus-1201': ['2.3'], 'netplus-009': ['1.2'], 'secplus-801': ['3.4'], 'secplus-701': ['3.4'] } },

    // Keeping Traffic Safe
    { id: 'firewall', name: 'Firewall', section: 'security', exams: [A, N, C, S], format: 'walk', obj: { 'cloud-essentials': ['1'], 'cloudplus-004': ['4.5'], 'aplus-1201': ['2.5'], 'aplus-1202': ['1.7', '2.10'], 'netplus-009': ['1.2', '4.3'], 'secplus-801': ['3.2', '4.1'], 'secplus-701': ['3.2', '4.5'], 'ccna-v2': ['4.6'], 'ccna-v11': ['1.1'] } },
    { id: 'tls-ssl', name: 'TLS/SSL', section: 'security', exams: [N, S], format: 'walk', obj: { 'cloudplus-004': ['6.3'], 'netplus-009': ['4.1'], 'secplus-801': ['1.3', '3.2'], 'secplus-701': ['1.4', '3.2'] } },
    { id: 'vpn', name: 'VPN', section: 'security', exams: [A, N, C, S], format: 'walk', obj: { 'cloud-essentials': ['1'], 'cloudplus-004': ['1.3'], 'aplus-1201': ['2.6'], 'aplus-1202': ['4.9'], 'netplus-009': ['1.2', '3.5'], 'secplus-801': ['3.2'], 'secplus-701': ['3.2'], 'ccna-v2': ['4.5'], 'ccna-v11': ['5.5'] } },

    // Fixing What Breaks
    { id: 'ping', name: 'Ping', section: 'troubleshooting', exams: [A, N, C], format: 'walk', obj: { 'aplus-1201': ['5.5'], 'netplus-009': ['5.5'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.10'] } },
    { id: 'icmp', name: 'ICMP', section: 'troubleshooting', exams: [N, C, S], format: 'walk', obj: { 'netplus-009': ['1.4', '5.5'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.10'] } },

    // Protocols (both topics are in study/data/protocols.js)
    { id: 'protocol-definitions', name: 'Protocol Definitions', section: 'protocols', exams: [A, N, C, S], format: 'cards', file: 'protocols', obj: { 'netplus-009': ['1.4'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },
    { id: 'protocols', name: 'Common Protocols & Ports', section: 'protocols', exams: [A, N, C, S], format: 'cards', obj: { 'aplus-1201': ['2.1'], 'ccna-v2': ['2.4'], 'ccna-v11': ['1.5'] } },

    // Security Foundations
    { id: 'security-concepts', name: 'CIA, AAA & Zero Trust', section: 'sec-foundations', exams: [A, S, C], format: 'cards', obj: { 'cloud-essentials': ['5'], 'aplus-1202': ['2.1'], 'netplus-009': ['4.1'], 'secplus-801': ['1.1', '3.2'], 'secplus-701': ['1.2'], 'ccna-v11': ['5.1', '5.8'] } },
    { id: 'security-controls', name: 'Security Controls', section: 'sec-foundations', exams: [S, C], format: 'cards', obj: { 'secplus-801': ['1.1'], 'secplus-701': ['1.1'], 'ccna-v11': ['5.2'] } },
    { id: 'cryptography', name: 'Cryptography', section: 'sec-foundations', exams: [S], format: 'cards', obj: { 'secplus-801': ['1.3'], 'secplus-701': ['1.4'] } },
    { id: 'pki-certificates', name: 'PKI & Certificates', section: 'sec-foundations', exams: [A, N, S, C], format: 'cards', obj: { 'aplus-1202': ['2.11'], 'netplus-009': ['4.1'], 'secplus-801': ['1.3'], 'secplus-701': ['1.4'], 'ccna-v11': ['5.4'] } },
    { id: 'identity-access', name: 'Identity & Access Management', section: 'sec-foundations', exams: [A, S, C], format: 'cards', obj: { 'cloud-essentials': ['2'], 'cloudplus-004': ['4.3'], 'aplus-1202': ['2.1'], 'netplus-009': ['4.1'], 'secplus-801': ['4.5'], 'secplus-701': ['4.6'], 'ccna-v2': ['4.1'], 'ccna-v11': ['5.4', '5.8'] } },

    // Threats & Attacks
    { id: 'threat-actors', name: 'Threat Actors & Vectors', section: 'sec-threats', exams: [S], format: 'cards', obj: { 'secplus-801': ['2.2'], 'secplus-701': ['2.1'] } },
    { id: 'social-engineering', name: 'Social Engineering', section: 'sec-threats', exams: [A, S, C], format: 'cards', obj: { 'aplus-1202': ['2.5'], 'netplus-009': ['4.2'], 'secplus-801': ['2.3', '2.5', '5.6'], 'secplus-701': ['2.2', '5.6'], 'ccna-v11': ['5.2'] } },
    { id: 'malware', name: 'Malware', section: 'sec-threats', exams: [A, S, C], format: 'cards', obj: { 'aplus-1202': ['2.4', '2.6'], 'secplus-801': ['2.5'], 'secplus-701': ['2.4'], 'ccna-v11': ['5.1'] } },
    { id: 'network-attacks', name: 'Network Attacks', section: 'sec-threats', exams: [A, N, S, C], format: 'cards', obj: { 'cloudplus-004': ['4.6'], 'aplus-1202': ['2.5'], 'netplus-009': ['4.2'], 'secplus-801': ['2.5'], 'secplus-701': ['2.4'], 'ccna-v2': ['4.7'], 'ccna-v11': ['5.1', '5.7'] } },
    { id: 'application-attacks', name: 'Application & Password Attacks', section: 'sec-threats', exams: [A, S], format: 'cards', obj: { 'aplus-1202': ['2.5'], 'secplus-801': ['2.5'], 'secplus-701': ['2.3', '2.4'] } },
    { id: 'ai-security', name: 'AI Threats & Security', section: 'sec-threats', exams: [A, S, C], format: 'cards', obj: { 'aplus-1202': ['4.10'], 'secplus-801': ['2.6'], 'ccna-v2': ['5.1', '5.2'], 'ccna-v11': ['6.4'] } },

    // Security Architecture
    { id: 'security-architecture', name: 'Secure Architecture & Cloud', section: 'sec-architecture', exams: [N, S], format: 'cards', obj: { 'cloud-essentials': ['1', '3'], 'cloudplus-004': ['1.1', '2.1'], 'netplus-009': ['1.3', '1.8'], 'secplus-801': ['3.1', '3.2'], 'secplus-701': ['3.1', '3.2'] } },
    { id: 'resilience-recovery', name: 'Resilience, Backups & Recovery', section: 'sec-architecture', exams: [A, N, S], format: 'cards', obj: { 'cloud-essentials': ['3'], 'cloudplus-004': ['1.2', '3.3'], 'aplus-1202': ['4.3'], 'netplus-009': ['3.3'], 'secplus-801': ['3.4'], 'secplus-701': ['3.4'] } },
    { id: 'hardening', name: 'Hardening Devices & Data', section: 'sec-architecture', exams: [A, S, C], format: 'cards', obj: { 'cloudplus-004': ['4.4'], 'aplus-1202': ['2.7'], 'netplus-009': ['4.3'], 'secplus-801': ['3.3', '4.1', '4.2'], 'secplus-701': ['2.5', '3.3', '4.1', '4.2'], 'ccna-v2': ['4.1'], 'ccna-v11': ['5.3'] } },

    // Security Operations
    { id: 'vulnerability-management', name: 'Vulnerability Management', section: 'sec-operations', exams: [S], format: 'cards', obj: { 'cloud-essentials': ['5'], 'cloudplus-004': ['4.1'], 'secplus-801': ['2.4', '4.3'], 'secplus-701': ['2.3', '4.3'] } },
    { id: 'security-operations', name: 'Monitoring & Security Tools', section: 'sec-operations', exams: [N, S], format: 'cards', obj: { 'cloudplus-004': ['3.1', '4.6'], 'netplus-009': ['3.2'], 'secplus-801': ['4.1', '4.4', '4.6'], 'secplus-701': ['4.4', '4.5', '4.7'] } },
    { id: 'incident-response', name: 'Incident Response & Forensics', section: 'sec-operations', exams: [A, S], format: 'cards', obj: { 'aplus-1202': ['4.6'], 'secplus-801': ['4.7', '4.8'], 'secplus-701': ['4.8', '4.9'] } },

    // Governance & Risk
    { id: 'governance-risk', name: 'Governance & Risk Management', section: 'sec-governance', exams: [S], format: 'cards', obj: { 'cloud-essentials': ['5'], 'secplus-801': ['5.1', '5.2', '5.6'], 'secplus-701': ['5.1', '5.2', '5.6'] } },
    { id: 'compliance-privacy', name: 'Compliance, Privacy & Third Parties', section: 'sec-governance', exams: [A, S], format: 'cards', obj: { 'cloud-essentials': ['5'], 'cloudplus-004': ['4.2'], 'aplus-1202': ['4.6'], 'secplus-801': ['5.3', '5.4', '5.5'], 'secplus-701': ['5.3', '5.4', '5.5'] } },

    // Linux: The System
    { id: 'linux-architecture', name: 'Kernel, Shells & Terminals', section: 'linux-system', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-processes', name: 'Processes & Jobs', section: 'linux-system', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-packages-services', name: 'Packages, Services & Logs', section: 'linux-system', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },

    // Linux: Files & Text
    { id: 'linux-filesystem', name: 'The Filesystem & Navigation', section: 'linux-files', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-file-management', name: 'Managing Files', section: 'linux-files', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-text-tools', name: 'grep, man & Text Tools', section: 'linux-files', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-awk', name: 'awk', section: 'linux-files', exams: [L], format: 'cards' },

    // Linux: Running a System
    { id: 'linux-users-groups', name: 'Users & Groups', section: 'linux-admin', exams: [L, A], format: 'cards', obj: { 'aplus-1202': ['1.9'] } },
    { id: 'linux-permissions', name: 'Permissions & Ownership', section: 'linux-admin', exams: [L, A, S], format: 'cards', obj: { 'aplus-1202': ['1.9'], 'secplus-801': ['4.5'], 'secplus-701': ['4.6'] } },
    { id: 'linux-networking', name: 'Networking Commands', section: 'linux-admin', exams: [L, A, N, C], format: 'cards', obj: { 'aplus-1202': ['1.9'], 'netplus-009': ['5.5'], 'ccna-v2': ['1.6'], 'ccna-v11': ['1.10'] } },
    { id: 'linux-shell-scripting', name: 'Shell Scripting & Scheduling', section: 'linux-admin', exams: [L], format: 'cards', obj: { 'cloudplus-004': ['2.4'] } },
  ];
})();

// Topic data files call StudyData.add({ id: '...', ... }) when they load.
// The page loads a topic's file the first time it's opened (see loadTopic in app.js).
// Track data files (study/data/track-<id>.js, the objectives' write-ups and questions) call
// StudyData.addTrack({ id: '...', objectives: { ... } }) the same way (see objectives.js).
window.STUDY_DATA = {};
window.STUDY_TRACK_DATA = {};
window.StudyData = {
  add(topic) {
    window.STUDY_DATA[topic.id] = topic;
  },
  addTrack(track) {
    window.STUDY_TRACK_DATA[track.id] = track;
  },
};
