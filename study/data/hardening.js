// study/data/hardening.js
// Hardening devices and data: baselines, endpoint protections, mobile device management, wireless
// security settings, secure protocols, data classification and protection, asset disposal.
// Learn mode is 'cards'. Practice: a secure-or-not sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const SECURE = [
    { id: 's1', text: 'SSH for managing a switch', answer: 'Secure' },
    { id: 's2', text: 'SNMPv3 for monitoring', answer: 'Secure' },
    { id: 's3', text: 'SFTP for moving files', answer: 'Secure' },
    { id: 's4', text: 'WPA3-Enterprise for the office Wi-Fi', answer: 'Secure' },
    { id: 's5', text: 'LDAPS for directory lookups', answer: 'Secure' },
    { id: 's6', text: 'HTTPS for the admin web page', answer: 'Secure' },
    { id: 's7', text: 'Telnet for managing a router', answer: 'Insecure' },
    { id: 's8', text: 'SNMPv1 with community string "public"', answer: 'Insecure' },
    { id: 's9', text: 'FTP for uploading payroll files', answer: 'Insecure' },
    { id: 's10', text: 'WEP on a warehouse access point', answer: 'Insecure' },
    { id: 's11', text: 'WPS PIN enabled on the guest router', answer: 'Insecure' },
    { id: 's12', text: 'HTTP for a login page', answer: 'Insecure' },
  ];

  const MATCH = [
    { id: 'm1', term: 'MDM', answer: 'Centrally enforces policy on phones and tablets' },
    { id: 'm2', term: 'BYOD', answer: 'Staff use their own devices for work' },
    { id: 'm3', term: 'COPE', answer: 'Company-owned, personal use allowed' },
    { id: 'm4', term: 'CYOD', answer: 'Staff choose from approved company devices' },
    { id: 'm5', term: 'Containerization (mobile)', answer: 'Work data kept separate from personal apps' },
    { id: 'm6', term: 'Remote wipe', answer: 'Erase a lost device over the network' },
    { id: 'm7', term: 'Geofencing', answer: 'Policy that changes when a device enters an area' },
    { id: 'm8', term: 'Jailbreaking / rooting', answer: 'Removing OS restrictions, bypassing security' },
    { id: 'm9', term: 'Sideloading', answer: 'Installing apps from outside the official store' },
  ];

  StudyData.add({
    id: 'hardening',
    name: 'Hardening Devices & Data',

    terms: [
      { term: 'Hardening', def: 'Reducing a system\'s attack surface: removing what isn\'t needed and securing what is.' },
      { term: 'Secure baseline', def: 'A documented, approved secure configuration that systems are built to and checked against.' },
      { term: 'CIS Benchmarks', def: 'Widely used, free hardening guides for operating systems, cloud services and applications.' },
      { term: 'Host-based firewall', def: 'A firewall running on the device itself.' },
      { term: 'HIPS', def: 'Host-based intrusion prevention: watches and blocks malicious activity on the host.' },
      { term: 'EDR / XDR', def: 'Endpoint detection and response: records endpoint behaviour, detects threats and lets analysts respond. XDR extends across network, email and cloud.' },
      { term: 'Application allow list', def: 'Only approved applications may run; everything else is blocked.' },
      { term: 'MDM', def: 'Mobile device management: enforcing passcodes, encryption, apps and remote wipe on mobile devices.' },
      { term: 'WPA3', def: 'Current Wi-Fi security. SAE replaces the WPA2 pre-shared key handshake, resisting offline guessing.' },
      { term: 'Data classification', def: 'Labelling data by sensitivity (public, internal, confidential, restricted) to decide how to protect it.' },
      { term: 'Sanitization', def: 'Removing data so it can\'t be recovered: overwriting, crypto-erase, degaussing.' },
      { term: 'Destruction', def: 'Physically destroying media: shredding, pulverising, incinerating.' },
      { term: 'Certificate of destruction', def: 'A vendor\'s documented proof that media was destroyed.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Hardening means turning off what you don\'t need and locking down what you do. Pick a card, or press Play.',
      groups: [
        { id: 'base', label: 'Baselines and endpoints' },
        { id: 'mobile', label: 'Mobile and wireless' },
        { id: 'data', label: 'Data' },
      ],
      cards: [
        { id: 'baseline', group: 'base', title: 'Secure baselines', summary: 'Establish, deploy, maintain.', text: 'Start from a benchmark (CIS, vendor guides), deploy with Group Policy or configuration management, and check for **drift**. Change default passwords, disable unneeded services and ports, remove unneeded software.' },
        { id: 'endpoint', group: 'base', title: 'Endpoint protection', summary: 'Layers on each device.', facts: { Prevent: 'Host firewall, HIPS, application allow list, full-disk encryption', Detect: 'EDR / XDR, file integrity monitoring', Maintain: 'Patching, secure boot, removing admin rights' } },
        { id: 'targets', group: 'base', title: 'Hardening targets', summary: 'Everything gets hardened, not just PCs.', facts: { 'Network gear': 'Management on its own VLAN, SSH not Telnet, SNMPv3', Servers: 'Minimal roles, logging', ICS: 'Segmentation', 'Embedded / IoT': 'Change defaults, update firmware', Cloud: 'Least-privilege identities, no public storage' } },
        { id: 'protocols', group: 'base', title: 'Secure protocols', summary: 'Replace the plain-text ones.', facts: { 'Telnet (23)': 'SSH (22)', 'FTP (21)': 'SFTP (22) or FTPS (989/990)', 'HTTP (80)': 'HTTPS (443)', 'SNMPv1/v2c': 'SNMPv3', 'LDAP (389)': 'LDAPS (636)', 'SMTP (25)': 'SMTP with TLS (587) / SMTPS (465)' } },
        { id: 'mdm', group: 'mobile', title: 'Mobile device management', summary: 'Policy for phones and tablets.', text: 'Enforce passcodes, encryption, OS updates and approved apps; **containerise** work data; **remote wipe** lost devices. Block **jailbroken** or **rooted** devices and **sideloading**.' },
        { id: 'deploy', group: 'mobile', title: 'Deployment models', summary: 'Who owns the device?', facts: { BYOD: 'Personal device: cheap, least control', COPE: 'Company-owned, personal use allowed', CYOD: 'Choose from an approved list', 'Corporate-owned': 'Most control' } },
        { id: 'wifi', group: 'mobile', title: 'Wireless security', summary: 'WPA3, 802.1X, and turning off WPS.', facts: { 'WPA3-Personal': 'SAE handshake', 'WPA2/3-Enterprise': '802.1X with a RADIUS server, per-user credentials', Avoid: 'WEP, WPA (TKIP), WPS' }, text: 'Do a **site survey** and heat map to place APs well and spot rogue ones. See [wireless concepts](#wireless-concepts).' },
        { id: 'class', group: 'data', title: 'Data classification', summary: 'Label it, then protect it to match.', facts: { Levels: 'Public, internal (private), confidential (sensitive), restricted (critical)', Types: 'Regulated, trade secret, intellectual property, legal, financial, PII, PHI' } },
        { id: 'protect', group: 'data', title: 'Protecting data', summary: 'Methods that match the state and sensitivity.', facts: { Methods: 'Encryption, hashing, masking, tokenization, obfuscation, segmentation, permission restrictions', Location: 'Geographic restrictions and data sovereignty' } },
        { id: 'dispose', group: 'data', title: 'Disposal', summary: 'Sanitize, destroy, and get it certified.', facts: { Sanitize: 'Overwrite or crypto-erase (for reuse)', Degauss: 'Magnetic media only, not SSDs', Destroy: 'Shred, pulverise, incinerate', Proof: 'Certificate of destruction' }, warn: 'Formatting or deleting doesn\'t remove data: it can be recovered.' },
        { id: 'asset', group: 'data', title: 'Asset management', summary: 'You can\'t protect what you don\'t know you have.', text: 'Track every asset from **acquisition** through **assignment** (owner), **monitoring** and **inventory** to **disposal**, including data retention requirements.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'secure', label: 'Secure or not?', type: 'sort', intro: 'Is each choice secure or insecure? 8 rounds.' },
        { id: 'mobile', label: 'Mobile terms', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: SECURE,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Secure', 'Insecure'],
        question: 'Secure or insecure?', noun: 'choices',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Secure' ? 'It encrypts and authenticates.' : 'It sends data or credentials in clear text, or uses broken security.'),
      },
      match: { roundSize: [6, 8], modes: [{ id: 'mobile', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which should replace Telnet for managing network devices?', choices: ['SSH', 'FTP', 'SNMPv1', 'HTTP'], answer: 0, explain: 'SSH encrypts the session.' },
        { q: 'Which version of SNMP adds encryption and authentication?', choices: ['SNMPv3', 'SNMPv1', 'SNMPv2c', 'All versions'], answer: 0, explain: 'v1 and v2c use plain community strings.' },
        { q: 'Which wireless feature should be disabled because its PIN is easily brute-forced?', choices: ['WPS', 'WPA3', '802.1X', 'Band steering'], answer: 0, explain: 'WPS PINs can be cracked in hours.' },
        { q: 'Which Wi-Fi setup gives each user their own credentials via a RADIUS server?', choices: ['WPA2/WPA3-Enterprise', 'WPA3-Personal', 'Open with captive portal', 'WEP'], answer: 0, explain: 'Enterprise mode uses 802.1X.' },
        { q: 'Which method sanitizes an SSD for reuse?', choices: ['Cryptographic erase or the manufacturer\'s secure erase', 'Degaussing', 'Quick format', 'Deleting files'], answer: 0, explain: 'Degaussing doesn\'t work on flash memory.' },
        { q: 'What document proves a vendor destroyed old drives?', choices: ['Certificate of destruction', 'NDA', 'SLA', 'MOU'], answer: 0, explain: 'Keep it for audits.' },
        { q: 'Only approved programs may run on kiosks. What is this?', choices: ['Application allow listing', 'Sandboxing', 'Containerization', 'Geofencing'], answer: 0, explain: 'Everything not listed is blocked.' },
        { q: 'Staff use their own phones, and work data is kept separate. What is the separation called?', choices: ['Containerization', 'Jailbreaking', 'Sideloading', 'Tethering'], answer: 0, explain: 'Work data can be wiped without touching personal data.' },
        { q: 'Which mobile model gives the organisation most control?', choices: ['Corporate-owned', 'BYOD', 'COPE', 'CYOD'], answer: 0, explain: 'Corporate-owned, business use only.' },
        { q: 'A phone has had its OS restrictions removed to install any app. What is it?', choices: ['Jailbroken / rooted', 'Containerised', 'Geofenced', 'Encrypted'], answer: 0, explain: 'MDM should block such devices.' },
        { q: 'Which is the first step in creating a secure baseline?', choices: ['Establish it from a benchmark and requirements', 'Deploy it to all devices', 'Scan for drift', 'Audit after a breach'], answer: 0, explain: 'Establish, deploy, maintain.' },
        { q: 'Which tool records detailed endpoint behaviour so analysts can investigate and respond?', choices: ['EDR', 'DLP', 'SIEM', 'NAC'], answer: 0, explain: 'Endpoint detection and response.' },
        { q: 'Medical records are which data type?', choices: ['PHI', 'Public', 'Trade secret', 'Intellectual property'], answer: 0, explain: 'Protected health information.' },
        { q: 'Why doesn\'t formatting a drive make it safe to give away?', choices: ['The data can still be recovered', 'It damages the drive', 'It encrypts the data', 'It is illegal'], answer: 0, explain: 'Sanitize or destroy instead.' },
        { q: 'Which secure protocol replaces FTP and runs over SSH?', choices: ['SFTP', 'FTPS', 'TFTP', 'SCP over Telnet'], answer: 0, explain: 'FTPS is FTP over TLS.' },
        { q: 'A tablet\'s camera is disabled automatically when it enters the lab. What feature is this?', choices: ['Geofencing', 'Geotagging', 'Remote wipe', 'Containerization'], answer: 0, explain: 'Location-based policy.' },
      ],
    },
  });
})();
