// study/data/network-attacks.js
// Network attacks: DDoS (amplification, reflection), on-path, ARP and DNS attacks, replay, wireless
// attacks (evil twin, rogue AP, deauthentication, jamming), Bluetooth, MAC flooding, VLAN hopping,
// credential replay. Learn mode is 'cards'. Practice: an attack sort, a mitigation match, a quiz and flashcards.
(function () {
  'use strict';

  const ATTACKS = [
    { id: 'a1', text: 'Thousands of bots flood a site with requests', answer: 'DDoS' },
    { id: 'a2', text: 'Small DNS queries with a spoofed source make big replies hit the victim', answer: 'DDoS' },
    { id: 'a3', text: 'Fake ARP replies make the gateway\'s IP point to the attacker\'s MAC', answer: 'On-path' },
    { id: 'a4', text: 'An attacker relays traffic between victim and bank, reading it', answer: 'On-path' },
    { id: 'a5', text: 'An access point named "CoffeeShop_Free" copies the real one', answer: 'Wireless' },
    { id: 'a6', text: 'Deauthentication frames knock clients off Wi-Fi', answer: 'Wireless' },
    { id: 'a7', text: 'An employee plugs a cheap router into a desk port', answer: 'Wireless' },
    { id: 'a8', text: 'Thousands of fake MACs fill the switch\'s table so it floods frames', answer: 'Switching' },
    { id: 'a9', text: 'Double-tagged frames reach a VLAN the attacker isn\'t on', answer: 'Switching' },
    { id: 'a10', text: 'A rogue DHCP server hands out the attacker as gateway', answer: 'On-path' },
    { id: 'a11', text: 'A captured login message is sent again later to get in', answer: 'Replay' },
    { id: 'a12', text: 'A stolen session cookie is reused to take over a logged-in session', answer: 'Replay' },
  ];

  const FIXES = [
    { id: 'f1', term: 'ARP poisoning', answer: 'Dynamic ARP inspection on switches' },
    { id: 'f2', term: 'Rogue DHCP server', answer: 'DHCP snooping' },
    { id: 'f3', term: 'MAC flooding', answer: 'Port security limiting MACs per port' },
    { id: 'f4', term: 'VLAN hopping', answer: 'Disable auto-trunking; unused native VLAN' },
    { id: 'f5', term: 'Evil twin', answer: 'WPA3/802.1X with server certificate checks' },
    { id: 'f6', term: 'DNS poisoning', answer: 'DNSSEC' },
    { id: 'f7', term: 'Replay', answer: 'Timestamps, nonces and session tokens that expire' },
    { id: 'f8', term: 'DDoS', answer: 'Upstream scrubbing / CDN and rate limiting' },
    { id: 'f9', term: 'Rogue access point', answer: 'Wireless IDS and 802.1X on switch ports' },
  ];

  StudyData.add({
    id: 'network-attacks',
    name: 'Network Attacks',

    terms: [
      { term: 'DoS / DDoS', def: 'Denial of service: overwhelming a target. Distributed: from many sources at once, usually a botnet.' },
      { term: 'Amplification', def: 'Sending small requests that trigger much bigger replies (DNS, NTP, memcached) towards the victim.' },
      { term: 'Reflection', def: 'Spoofing the victim\'s address so third-party servers send their replies to it.' },
      { term: 'On-path attack', def: 'Getting between two parties to read or change traffic. Formerly man-in-the-middle.' },
      { term: 'ARP poisoning', def: 'Fake ARP replies link the attacker\'s MAC to another IP, usually the gateway.' },
      { term: 'DNS poisoning', def: 'Putting false records into a DNS cache to send users to the wrong IP.' },
      { term: 'Domain hijacking', def: 'Taking control of a domain\'s registration to change where it points.' },
      { term: 'Replay attack', def: 'Capturing valid data, such as a login, and sending it again.' },
      { term: 'Evil twin', def: 'A fake access point copying a real network\'s name.' },
      { term: 'Rogue access point', def: 'An unauthorised AP connected to the network, often by an employee.' },
      { term: 'Deauthentication attack', def: 'Forged management frames that disconnect Wi-Fi clients.' },
      { term: 'Jamming', def: 'Radio noise that blocks wireless communication.' },
      { term: 'Bluejacking / bluesnarfing', def: 'Sending unsolicited Bluetooth messages / stealing data over Bluetooth.' },
      { term: 'MAC flooding', def: 'Filling a switch\'s MAC table so it floods traffic out every port like a hub.' },
      { term: 'VLAN hopping', def: 'Reaching another VLAN by switch spoofing or double tagging.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Attacks on the network itself: overwhelming it, getting between devices, or fooling its protocols. Pick a card, or press Play.',
      groups: [
        { id: 'avail', label: 'Overwhelming' },
        { id: 'path', label: 'Getting in the middle' },
        { id: 'wifi', label: 'Wireless' },
        { id: 'l2', label: 'Switches and VLANs' },
      ],
      cards: [
        { id: 'ddos', group: 'avail', title: 'DDoS', summary: 'Many machines flood one target.', facts: { Volumetric: 'Fill the bandwidth', Protocol: 'Exhaust state (SYN floods)', Application: 'Expensive requests to a web app' }, text: 'Mitigated upstream by the ISP, a CDN or a scrubbing service; rate limiting and auto-scaling help.' },
        { id: 'amp', group: 'avail', title: 'Reflection & amplification', summary: 'Make other servers attack for you.', text: 'Spoof the victim\'s IP, send a 60-byte DNS query that returns a 4,000-byte answer, and repeat across thousands of open resolvers. **BCP 38** ingress filtering stops spoofing at the source.' },
        { id: 'onpath', group: 'path', title: 'On-path', summary: 'Read or change traffic between two parties.', text: 'Achieved by ARP poisoning, rogue DHCP, evil twins or DNS poisoning. Encryption with certificate checks ([TLS](#tls-ssl)) limits the damage.' },
        { id: 'arp', group: 'path', title: 'ARP poisoning', summary: 'Lie about who owns the gateway\'s IP.', text: '[ARP](#arp) has no authentication, so any host can claim any IP. **Dynamic ARP inspection** checks replies against DHCP snooping records.' },
        { id: 'dns', group: 'path', title: 'DNS attacks', summary: 'Send people to the wrong place.', facts: { 'Cache poisoning': 'False records in a resolver', 'Domain hijacking': 'Stolen registrar account', 'URL redirection': 'Altered links or hosts file' }, text: 'DNSSEC signs records; registrar locks and MFA protect domains. See [DNS](#dns).' },
        { id: 'replay', group: 'path', title: 'Replay & session hijacking', summary: 'Reuse what was captured.', text: 'Captured hashes (**pass the hash**), tokens and cookies can be replayed. Defences: TLS everywhere, nonces, timestamps, short-lived tokens.' },
        { id: 'evil', group: 'wifi', title: 'Evil twin & rogue AP', summary: 'Fake or unauthorised access points.', text: 'An **evil twin** copies the SSID to lure clients; a **rogue AP** is plugged into your network without permission. Wireless IDS, site surveys and 802.1X find and block them.' },
        { id: 'deauth', group: 'wifi', title: 'Deauthentication & jamming', summary: 'Kick clients off, or drown the signal.', text: 'Deauth frames force reconnection, often onto an evil twin, or capture handshakes. **802.11w** (protected management frames, required in WPA3) stops forged deauth. Jamming is plain radio noise.' },
        { id: 'bt', group: 'wifi', title: 'Bluetooth & RFID/NFC', summary: 'Short-range, still attackable.', facts: { Bluejacking: 'Unsolicited messages', Bluesnarfing: 'Data theft', 'RFID cloning': 'Copying badges', NFC: 'Skimming at close range' } },
        { id: 'macflood', group: 'l2', title: 'MAC flooding', summary: 'Overfill the switch\'s table.', text: 'With no room left, the [switch](#switch) floods unknown frames to every port, so the attacker can capture them. **Port security** limits MACs per port.' },
        { id: 'vlan', group: 'l2', title: 'VLAN hopping', summary: 'Escape your VLAN.', facts: { 'Switch spoofing': 'Pretend to be a switch and negotiate a trunk', 'Double tagging': 'Two 802.1Q tags; the outer matches the native VLAN' }, text: 'Turn off auto-trunking (DTP), and use an unused VLAN as the native VLAN.' },
        { id: 'dhcp', group: 'l2', title: 'Rogue DHCP & starvation', summary: 'Hand out bad settings, or none at all.', text: 'Starvation exhausts the scope; a rogue server then offers the attacker as gateway or DNS. **DHCP snooping** only trusts server replies on uplink ports. See [DHCP](#dhcp).' },
      ],
    },

    practice: {
      tabs: [
        { id: 'kind', label: 'What kind?', type: 'sort', intro: 'DDoS, on-path, wireless, switching or replay? 10 rounds.' },
        { id: 'fixes', label: 'Attack → Defence', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ATTACKS,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['DDoS', 'On-path', 'Wireless', 'Switching', 'Replay'],
        question: 'What kind of attack?', noun: 'attacks',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ DDoS: 'It aims to overwhelm.', 'On-path': 'It puts the attacker between the victim and the destination.', Wireless: 'It attacks or abuses Wi-Fi.', Switching: 'It abuses how switches and VLANs work.', Replay: 'It reuses captured valid data.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'fixes', label: 'Attack → Defence', items: FIXES, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Attackers send small spoofed queries to open DNS resolvers, which send large replies to the victim. What is this?', choices: ['A reflected amplification DDoS', 'DNS poisoning', 'Domain hijacking', 'A replay attack'], answer: 0, explain: 'Reflection plus amplification.' },
        { q: 'Which switch feature stops ARP poisoning?', choices: ['Dynamic ARP inspection', 'Port mirroring', 'STP', 'PoE'], answer: 0, explain: 'DAI validates ARP against DHCP snooping bindings.' },
        { q: 'A fake access point uses the same SSID as the corporate network. What is it?', choices: ['Evil twin', 'Rogue AP', 'Bluejacking', 'Jamming'], answer: 0, explain: 'It impersonates the real network.' },
        { q: 'An employee connects a personal wireless router to a desk port. What is it?', choices: ['Rogue access point', 'Evil twin', 'Honeypot', 'Captive portal'], answer: 0, explain: 'Unauthorised, but not necessarily impersonating anything.' },
        { q: 'Which Wi-Fi feature prevents forged deauthentication frames?', choices: ['Protected management frames (802.11w)', 'WPS', 'MAC filtering', 'SSID hiding'], answer: 0, explain: 'Required in WPA3.' },
        { q: 'A switch begins sending all traffic out every port after an attack. What happened?', choices: ['MAC flooding filled its table', 'VLAN hopping', 'ARP poisoning', 'DNS poisoning'], answer: 0, explain: 'A full table makes it flood like a hub.' },
        { q: 'Which attack uses two 802.1Q tags to reach another VLAN?', choices: ['Double tagging', 'Switch spoofing', 'MAC flooding', 'ARP poisoning'], answer: 0, explain: 'The first switch strips the native-VLAN outer tag.' },
        { q: 'Clients get a wrong default gateway from an unknown server. Which control prevents this?', choices: ['DHCP snooping', 'Port mirroring', 'Jumbo frames', 'Link aggregation'], answer: 0, explain: 'Only trusted ports may send DHCP offers.' },
        { q: 'An attacker captures an authentication exchange and resends it later. What is this?', choices: ['Replay attack', 'Brute force', 'Phishing', 'Jamming'], answer: 0, explain: 'Nonces and timestamps defeat replays.' },
        { q: 'Which protects DNS answers from being forged?', choices: ['DNSSEC', 'DHCP snooping', 'SNMPv3', 'Port security'], answer: 0, explain: 'Records are digitally signed.' },
        { q: 'Someone steals data from a phone over Bluetooth. What is this?', choices: ['Bluesnarfing', 'Bluejacking', 'War driving', 'Jamming'], answer: 0, explain: 'Bluejacking only sends unwanted messages.' },
        { q: 'An attacker takes over a company\'s domain at the registrar. What is this?', choices: ['Domain hijacking', 'Typosquatting', 'DNS amplification', 'URL redirection'], answer: 0, explain: 'Protect registrar accounts with MFA and registry locks.' },
        { q: 'Which is the most effective protection against a large volumetric DDoS?', choices: ['An upstream scrubbing service or CDN', 'A bigger on-site firewall', 'Changing the server IP', 'Antivirus'], answer: 0, explain: 'It has to be stopped before it fills your link.' },
        { q: 'Which attack involves using a captured NTLM hash to log in without cracking it?', choices: ['Pass the hash', 'Rainbow table', 'Brute force', 'Birthday attack'], answer: 0, explain: 'The hash itself is replayed as the credential.' },
        { q: 'Which radio-based attack simply blocks Wi-Fi with noise?', choices: ['Jamming', 'Evil twin', 'Deauthentication', 'Bluejacking'], answer: 0, explain: 'It needs no protocol knowledge.' },
        { q: 'How do you stop switch spoofing VLAN hopping?', choices: ['Disable dynamic trunking on access ports', 'Enable PoE', 'Use jumbo frames', 'Enable SNMP'], answer: 0, explain: 'Set access ports to access mode explicitly.' },
      ],
    },
  });
})();
