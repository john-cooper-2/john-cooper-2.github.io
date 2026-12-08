// study/data/security-concepts.js
// CIA, AAA and zero trust: the vocabulary the rest of security is built on. Learn mode is 'cards'.
// Practice: a CIA sort, an AAA match, a quiz and flashcards.
(function () {
  'use strict';

  const CIA = [
    { id: 'c1', text: 'Encrypting a laptop\'s drive in case it\'s stolen', answer: 'Confidentiality' },
    { id: 'c2', text: 'Only HR can open salary files', answer: 'Confidentiality' },
    { id: 'c3', text: 'A shoulder-surfer reads a password off the screen', answer: 'Confidentiality' },
    { id: 'c4', text: 'Hashing a download so users can check it wasn\'t altered', answer: 'Integrity' },
    { id: 'c5', text: 'An attacker changes the amount on a bank transfer', answer: 'Integrity' },
    { id: 'c6', text: 'Digitally signing a software update', answer: 'Integrity' },
    { id: 'c7', text: 'A DDoS knocks the web shop offline', answer: 'Availability' },
    { id: 'c8', text: 'Redundant power supplies and RAID', answer: 'Availability' },
    { id: 'c9', text: 'Ransomware locks every file on the file server', answer: 'Availability' },
    { id: 'c10', text: 'Keeping tested backups at another site', answer: 'Availability' },
  ];

  const AAA = [
    { id: 'a1', term: 'Identification', answer: 'Claiming an identity, such as typing a username' },
    { id: 'a2', term: 'Authentication', answer: 'Proving the claim: password, token, fingerprint' },
    { id: 'a3', term: 'Authorization', answer: 'Deciding what the proven identity may do' },
    { id: 'a4', term: 'Accounting', answer: 'Recording what was done, for audit' },
    { id: 'a5', term: 'Non-repudiation', answer: 'The sender can\'t deny sending it' },
    { id: 'a6', term: 'Policy enforcement point', answer: 'Where zero trust allows or blocks the request' },
    { id: 'a7', term: 'Policy decision point', answer: 'Where zero trust decides using policy and signals' },
    { id: 'a8', term: 'Gap analysis', answer: 'Comparing current security to the target state' },
  ];

  StudyData.add({
    id: 'security-concepts',
    name: 'CIA, AAA & Zero Trust',

    terms: [
      { term: 'Confidentiality', def: 'Only authorised people can read the data. Encryption and access control protect it.' },
      { term: 'Integrity', def: 'Data isn\'t changed without detection. Hashes and signatures protect it.' },
      { term: 'Availability', def: 'Systems and data are there when needed. Redundancy and backups protect it.' },
      { term: 'Non-repudiation', def: 'Proof of who did something, so they can\'t deny it. Digital signatures provide it.' },
      { term: 'AAA', def: 'Authentication, authorization and accounting: prove who you are, decide what you may do, record what you did.' },
      { term: 'Zero trust', def: 'Never trust by network location; verify every request using identity, device and context.' },
      { term: 'Least privilege', def: 'Give each person and system only the access needed for the job.' },
      { term: 'Defense in depth', def: 'Several independent layers of controls, so one failure isn\'t a breach.' },
      { term: 'Gap analysis', def: 'Comparing current controls against a framework or goal to find what\'s missing.' },
      { term: 'Deception technology', def: 'Honeypots, honeynets, honeyfiles and honeytokens that lure attackers and raise alerts when touched.' },
    ],

    learn: {
      view: 'cards',
      intro: 'The core ideas every security decision comes back to. Pick a card, or press Play.',
      groups: [
        { id: 'cia', label: 'The CIA triad' },
        { id: 'aaa', label: 'AAA' },
        { id: 'zt', label: 'Zero trust' },
        { id: 'principles', label: 'Principles' },
      ],
      cards: [
        { id: 'conf', group: 'cia', title: 'Confidentiality', summary: 'Keep data secret from people who shouldn\'t see it.', facts: { Tools: 'Encryption, access control, MFA, data masking', 'Broken by': 'Eavesdropping, stolen laptops, shoulder surfing' }, text: 'Confidentiality is about **reading**. A leaked database breaks it even if nothing is changed or lost.' },
        { id: 'int', group: 'cia', title: 'Integrity', summary: 'Make sure data isn\'t changed without anyone knowing.', facts: { Tools: 'Hashing, digital signatures, checksums, version control', 'Broken by': 'Tampering, on-path attacks, corrupted storage' }, text: 'Integrity is about **trust in the content**. A hash tells you a file changed; a signature also tells you who signed it.' },
        { id: 'avail', group: 'cia', title: 'Availability', summary: 'Keep systems and data usable when they\'re needed.', facts: { Tools: 'Redundancy, load balancing, backups, patching, DDoS protection', 'Broken by': 'DDoS, ransomware, hardware failure, power cuts' }, text: 'Availability is about **access**. See [resilience](#resilience-recovery) and [load balancers](#load-balancer).' },
        { id: 'nonrep', group: 'cia', title: 'Non-repudiation', summary: 'Proof of origin, so someone can\'t deny an action.', facts: { Tools: 'Digital signatures, audit logs' }, text: 'Only the private-key holder could have made the signature, so it proves who signed. Often listed alongside CIA.' },
        { id: 'authn', group: 'aaa', title: 'Authentication', summary: 'Proving you are who you claim to be.', facts: { Factors: 'Something you know, have, are; somewhere you are' }, text: 'Identification is the claim (a username); authentication is the proof. Two different **factor types** make MFA. See [identity and access](#identity-access).' },
        { id: 'authz', group: 'aaa', title: 'Authorization', summary: 'Deciding what an authenticated identity may do.', facts: { Models: 'RBAC, ABAC, MAC, DAC, rule-based' }, text: 'Authentication without authorization lets any logged-in user do anything. Authorization should follow **least privilege**.' },
        { id: 'acct', group: 'aaa', title: 'Accounting', summary: 'Recording who did what, and when.', facts: { Tools: 'Logs, SIEM, RADIUS/TACACS+ accounting' }, text: 'Accounting supports investigations, billing and non-repudiation. Logs must be protected from the people they record.' },
        { id: 'aaasys', group: 'aaa', title: 'Authenticating systems', summary: 'People aren\'t the only identities: devices and services authenticate too.', text: 'Devices prove identity with **certificates** (802.1X, mutual TLS); services use API keys or managed identities. A **RADIUS** or **TACACS+** server often centralises AAA for network gear and Wi-Fi.' },
        { id: 'ztidea', group: 'zt', title: 'Zero trust', summary: 'No implicit trust from being "inside". Verify every request.', text: ['The old model trusted anything on the internal network. Zero trust assumes the network is already hostile and checks **identity, device health and context** on every access.', 'It relies on MFA, microsegmentation, least privilege and continuous monitoring.'] },
        { id: 'ztplanes', group: 'zt', title: 'Control and data planes', summary: 'Zero trust splits deciding from enforcing.', facts: { 'Control plane': 'Policy engine + policy administrator = policy decision point (PDP)', 'Data plane': 'Policy enforcement point (PEP), between the subject and the resource' }, text: 'The **subject** (user or system) asks for access; the PEP passes the request to the PDP, which uses **adaptive identity**, threat intelligence and policy; the PEP then allows or blocks. **Implicit trust zones** are kept as small as possible.' },
        { id: 'lp', group: 'principles', title: 'Least privilege', summary: 'Only the access the job needs, for only as long as it\'s needed.', text: 'Limits the damage from a compromised account or a careless insider. Review access regularly: people collect permissions as they change roles (**privilege creep**).' },
        { id: 'did', group: 'principles', title: 'Defense in depth', summary: 'Layers of different controls, so one gap isn\'t fatal.', text: 'A firewall, then EDR on the host, then MFA, then encryption, then backups. An attacker who beats one layer meets the next.' },
        { id: 'deception', group: 'principles', title: 'Deception and disruption', summary: 'Fake targets that only an attacker would touch.', facts: { Honeypot: 'A decoy system', Honeynet: 'A network of decoys', Honeyfile: 'A tempting fake file (passwords.xlsx)', Honeytoken: 'Fake credentials or records that alert when used' } },
        { id: 'gap', group: 'principles', title: 'Gap analysis', summary: 'Where are we, where should we be, what\'s missing?', text: 'Compare current controls with a framework (NIST CSF, ISO 27001, CIS Controls) and list the gaps as a plan of work.' },
        { id: 'physical', group: 'principles', title: 'Physical security', summary: 'Every digital control fails if someone can walk off with the server.', facts: { Examples: 'Bollards, fences, access badges, access control vestibules (mantraps), guards, cameras, lighting', Sensors: 'Infrared, pressure, microwave, ultrasonic' }, text: 'An **access control vestibule** lets one person through at a time, stopping **tailgating**.' },
      ],
      notes: [
        { title: 'Authentication factors', list: ['**Something you know**: password, PIN.', '**Something you have**: phone app, hardware key, smart card.', '**Something you are**: fingerprint, face.', '**Somewhere you are**: location, network.', 'MFA needs factors of **different types**: a password plus a PIN is still one factor.'] },
      ],
      caveats: ['Exams differ slightly in which "As" they list: some add auditing or identification. The ideas are the same.'],
    },

    practice: {
      tabs: [
        { id: 'cia', label: 'C, I or A?', type: 'sort', intro: 'Which part of the CIA triad does each example protect or break? 8 rounds.' },
        { id: 'aaa', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CIA,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Confidentiality', 'Integrity', 'Availability'],
        question: 'Which part of CIA?', noun: 'examples',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Confidentiality: 'It\'s about who can read the data.', Integrity: 'It\'s about whether the data can be trusted not to have changed.', Availability: 'It\'s about whether the system or data can be used when needed.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'aaa', label: 'Term → Meaning', items: AAA, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'An attacker alters records in a database without being detected. Which security goal failed?', choices: ['Integrity', 'Confidentiality', 'Availability', 'Non-repudiation'], answer: 0, explain: 'Unauthorized, undetected change is an integrity failure.' },
        { q: 'Which provides non-repudiation for an email?', choices: ['A digital signature', 'Symmetric encryption', 'A strong password', 'A firewall'], answer: 0, explain: 'Only the private-key holder could have signed it.' },
        { q: 'A user types a username. Which AAA step is this?', choices: ['Identification', 'Authentication', 'Authorization', 'Accounting'], answer: 0, explain: 'The username is a claim; the password or token is the proof (authentication).' },
        { q: 'Logs showing which admin changed a firewall rule support which AAA function?', choices: ['Accounting', 'Authorization', 'Authentication', 'Identification'], answer: 0, explain: 'Accounting records actions for later review.' },
        { q: 'Which pair is true multifactor authentication?', choices: ['Password and a code from a phone app', 'Password and a PIN', 'Fingerprint and face scan', 'Two passwords'], answer: 0, explain: 'Know + have are different factor types. Password + PIN are both "know".' },
        { q: 'A user can log in but can open every file on the server. What\'s missing?', choices: ['Proper authorization (least privilege)', 'Authentication', 'Accounting', 'Encryption'], answer: 0, explain: 'Authorization decides what authenticated users may do.' },
        { q: 'What is the core idea of zero trust?', choices: ['Never trust by location; verify every request', 'Trust everything inside the firewall', 'Use one strong perimeter', 'Disable all remote access'], answer: 0, explain: 'Being on the internal network earns nothing on its own.' },
        { q: 'In zero trust, which component actually allows or blocks the connection?', choices: ['Policy enforcement point', 'Policy engine', 'Policy administrator', 'Threat feed'], answer: 0, explain: 'The PEP sits in the data plane and acts on the decision from the control plane.' },
        { q: 'Which belongs to the zero trust control plane?', choices: ['The policy engine', 'The policy enforcement point', 'The subject', 'The resource'], answer: 0, explain: 'Policy engine and administrator make up the policy decision point in the control plane.' },
        { q: 'A file named passwords.xlsx alerts the SOC whenever it\'s opened. What is it?', choices: ['A honeyfile', 'A honeynet', 'DLP', 'A canary deployment'], answer: 0, explain: 'A decoy file no legitimate user needs.' },
        { q: 'Which control stops tailgating into a data centre?', choices: ['Access control vestibule', 'Bollards', 'Fencing', 'Cameras alone'], answer: 0, explain: 'A vestibule (mantrap) admits one person at a time.' },
        { q: 'Which describes defense in depth?', choices: ['Multiple layers of different controls', 'One very strong firewall', 'Only encrypting data', 'Hiring more guards'], answer: 0, explain: 'Layers mean one failure doesn\'t expose everything.' },
        { q: 'A DDoS attack mainly threatens which goal?', choices: ['Availability', 'Confidentiality', 'Integrity', 'Non-repudiation'], answer: 0, explain: 'It stops legitimate users reaching the service.' },
        { q: 'Comparing current security controls to the NIST framework to see what\'s missing is a…', choices: ['Gap analysis', 'Penetration test', 'Risk transfer', 'Tabletop exercise'], answer: 0, explain: 'A gap analysis lists the difference between current and desired state.' },
        { q: 'An employee kept access from three previous roles. What is this called?', choices: ['Privilege creep', 'Privilege escalation', 'Least privilege', 'Separation of duties'], answer: 0, explain: 'Regular access reviews catch accumulated permissions.' },
        { q: 'Which sensor detects a person by body heat?', choices: ['Infrared', 'Pressure', 'Ultrasonic', 'Microwave'], answer: 0, explain: 'Passive infrared sensors detect heat; the others detect weight, sound or motion reflections.' },
        { q: 'Fake credentials planted in a database that trigger an alert if anyone uses them are…', choices: ['Honeytokens', 'Honeypots', 'Salts', 'Tokens for MFA'], answer: 0, explain: 'Honeytokens reveal data theft or misuse when they show up.' },
      ],
    },
  });
})();
