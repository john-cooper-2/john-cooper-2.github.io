// study/data/threat-actors.js
// Threat actors, their motivations and attributes, and threat vectors / attack surfaces.
// Learn mode is 'cards'. Practice: an actor sort, a vector match, a quiz and flashcards.
(function () {
  'use strict';

  const ACTORS = [
    { id: 'a1', text: 'Funded by a government; spends years quietly inside a target', answer: 'Nation-state' },
    { id: 'a2', text: 'Advanced persistent threat (APT) stealing defence secrets', answer: 'Nation-state' },
    { id: 'a3', text: 'Ransomware gang that sells access and launders crypto', answer: 'Organized crime' },
    { id: 'a4', text: 'Steals card numbers to sell on dark-web markets', answer: 'Organized crime' },
    { id: 'a5', text: 'Defaces a company\'s site to protest its policies', answer: 'Hacktivist' },
    { id: 'a6', text: 'Leaks documents to expose wrongdoing for a cause', answer: 'Hacktivist' },
    { id: 'a7', text: 'A fired admin who still has access deletes backups', answer: 'Insider threat' },
    { id: 'a8', text: 'An employee copies customer lists before joining a rival', answer: 'Insider threat' },
    { id: 'a9', text: 'Runs downloaded attack tools without understanding them', answer: 'Unskilled attacker' },
    { id: 'a10', text: 'Low skill, low funding, mostly after bragging rights', answer: 'Unskilled attacker' },
    { id: 'a11', text: 'A department sets up its own cloud file sharing without IT', answer: 'Shadow IT' },
    { id: 'a12', text: 'Staff install an unapproved app to get work done faster', answer: 'Shadow IT' },
  ];

  const VECTORS = [
    { id: 'v1', term: 'Message-based', answer: 'Email, SMS and instant messages carrying lures or links' },
    { id: 'v2', term: 'Image-based', answer: 'Malicious code or links hidden in image files' },
    { id: 'v3', term: 'File-based', answer: 'Infected documents, PDFs and installers' },
    { id: 'v4', term: 'Voice call', answer: 'Vishing: phone calls impersonating support or a bank' },
    { id: 'v5', term: 'Removable device', answer: 'USB drives dropped in a car park' },
    { id: 'v6', term: 'Vulnerable software', answer: 'Unpatched apps, client-based or agentless' },
    { id: 'v7', term: 'Unsupported systems', answer: 'End-of-life OSes that get no more patches' },
    { id: 'v8', term: 'Unsecure networks', answer: 'Open Wi-Fi, weak wired ports, Bluetooth' },
    { id: 'v9', term: 'Open service ports', answer: 'Exposed services listening that don\'t need to be' },
    { id: 'v10', term: 'Default credentials', answer: 'admin/admin left on routers and cameras' },
    { id: 'v11', term: 'Supply chain', answer: 'Compromising a vendor, MSP or software update' },
  ];

  StudyData.add({
    id: 'threat-actors',
    name: 'Threat Actors & Vectors',

    terms: [
      { term: 'Threat actor', def: 'The person or group behind an attack.' },
      { term: 'Nation-state', def: 'A government-backed actor: very skilled and well funded, often after espionage or disruption.' },
      { term: 'APT', def: 'Advanced persistent threat: a skilled attacker who stays hidden in a network for a long time.' },
      { term: 'Organized crime', def: 'Professional groups motivated by money: ransomware, fraud, data theft.' },
      { term: 'Hacktivist', def: 'Attacks to promote a political or social cause.' },
      { term: 'Insider threat', def: 'Someone with legitimate access who misuses it, deliberately or by accident.' },
      { term: 'Unskilled attacker', def: 'Uses others\' tools and scripts with little understanding. Once called a "script kiddie".' },
      { term: 'Shadow IT', def: 'Systems and services used without IT\'s knowledge or approval.' },
      { term: 'Threat vector', def: 'The path an attacker uses to get in: email, USB, unpatched software, a supplier.' },
      { term: 'Attack surface', def: 'All the points where an attacker could try to get in. Smaller is better.' },
      { term: 'Supply chain attack', def: 'Compromising a target through a trusted vendor, service provider or software update.' },
      { term: 'Threat intelligence', def: 'Information about actors, their tools and indicators of compromise, shared to help defenders.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Who attacks, why, and how they get in. Pick a card, or press Play.',
      groups: [
        { id: 'who', label: 'Threat actors' },
        { id: 'why', label: 'Attributes and motives' },
        { id: 'how', label: 'Vectors and surfaces' },
      ],
      cards: [
        { id: 'ns', group: 'who', title: 'Nation-state', summary: 'Government-backed, highly skilled, patient.', facts: { Resources: 'Very high', Motives: 'Espionage, war, disruption of critical infrastructure', Example: 'APT groups' } },
        { id: 'oc', group: 'who', title: 'Organized crime', summary: 'Businesses whose product is crime.', facts: { Resources: 'High', Motives: 'Money: ransomware, fraud, extortion, data sales' } },
        { id: 'hack', group: 'who', title: 'Hacktivist', summary: 'Attacks for a cause.', facts: { Resources: 'Varies', Motives: 'Philosophical or political beliefs, publicity', Methods: 'DDoS, defacement, data leaks' } },
        { id: 'ins', group: 'who', title: 'Insider threat', summary: 'Already inside, already trusted.', facts: { Resources: 'Legitimate access and knowledge', Motives: 'Revenge, money, carelessness' }, text: 'Least privilege, separation of duties, monitoring and fast deprovisioning reduce the risk.' },
        { id: 'unsk', group: 'who', title: 'Unskilled attacker', summary: 'Borrowed tools, little understanding.', facts: { Resources: 'Low', Motives: 'Curiosity, disruption, bragging' } },
        { id: 'shadow', group: 'who', title: 'Shadow IT', summary: 'Well-meaning staff creating unmanaged risk.', text: 'Unapproved cloud apps and devices skip patching, logging and data protection. The fix is usually offering an approved tool that does the job.' },
        { id: 'attr', group: 'why', title: 'Attributes', summary: 'Internal or external, resources and funding, sophistication.', text: 'Exams describe an actor by these: **internal/external**, **resources/funding**, and **level of sophistication/capability**.' },
        { id: 'motive', group: 'why', title: 'Motivations', summary: 'Why they attack.', facts: { List: 'Data exfiltration, espionage, service disruption, blackmail, financial gain, philosophical/political beliefs, ethical (bug bounty), revenge, chaos, war' } },
        { id: 'msg', group: 'how', title: 'Message & file vectors', summary: 'Email, SMS, IM, images and files.', text: 'Most attacks still start with a message: a link, an attachment or a request. See [social engineering](#social-engineering).' },
        { id: 'net', group: 'how', title: 'Network & device vectors', summary: 'Open ports, weak Wi-Fi, Bluetooth, USB.', facts: { Wired: 'Unused live switch ports', Wireless: 'Open or weak Wi-Fi, rogue access points', Bluetooth: 'Unpatched stacks, unwanted pairing', Removable: 'Malicious USB drives' } },
        { id: 'sw', group: 'how', title: 'Software & system vectors', summary: 'Unpatched, unsupported and default-configured.', text: 'Unsupported (end-of-life) systems get no fixes. **Default credentials** and **open service ports** are the first things scanners check.' },
        { id: 'supply', group: 'how', title: 'Supply chain', summary: 'Attack the supplier to reach its customers.', facts: { Paths: 'Managed service providers (MSPs), vendors, hardware suppliers, software updates' }, text: 'One compromised update can reach thousands of organisations at once.' },
        { id: 'surface', group: 'how', title: 'Reducing the attack surface', summary: 'Less exposed means fewer ways in.', text: 'Disable unused services and ports, remove old software, close default accounts, segment networks, and know every asset you own.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'actors', label: 'Who is it?', type: 'sort', intro: 'Which threat actor fits? 10 rounds.' },
        { id: 'vectors', label: 'Vectors', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ACTORS,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['Nation-state', 'Organized crime', 'Hacktivist', 'Insider threat', 'Unskilled attacker', 'Shadow IT'],
        question: 'Which threat actor?', noun: 'descriptions',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ 'Nation-state': 'Government resources and long-term goals.', 'Organized crime': 'Money is the motive.', Hacktivist: 'A cause is the motive.', 'Insider threat': 'Legitimate access, misused.', 'Unskilled attacker': 'Other people\'s tools, low skill.', 'Shadow IT': 'Unapproved technology, usually well meant.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'vectors', label: 'Vector → Example', items: VECTORS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which threat actor has the most resources and is most likely to be an APT?', choices: ['Nation-state', 'Hacktivist', 'Unskilled attacker', 'Shadow IT'], answer: 0, explain: 'Governments fund long-running campaigns.' },
        { q: 'A group encrypts a hospital\'s files and demands payment. Which actor is most likely?', choices: ['Organized crime', 'Hacktivist', 'Nation-state', 'Insider'], answer: 0, explain: 'Financial gain points to organized crime.' },
        { q: 'A DDoS against a company that\'s in the news for environmental damage, claimed by an activist group. Who is it?', choices: ['Hacktivist', 'Organized crime', 'Insider threat', 'Competitor'], answer: 0, explain: 'The motive is a cause.' },
        { q: 'Marketing uses a free file-sharing site IT never approved. What is this?', choices: ['Shadow IT', 'Insider threat', 'Supply chain attack', 'Hacktivism'], answer: 0, explain: 'Unsanctioned technology.' },
        { q: 'Attackers compromise an IT provider and use its remote tools to reach the provider\'s customers. What vector is this?', choices: ['Supply chain (MSP)', 'Removable media', 'Bluetooth', 'Default credentials'], answer: 0, explain: 'Managed service providers are a supply-chain target.' },
        { q: 'Which attribute describes whether an actor works for the target organisation?', choices: ['Internal or external', 'Sophistication', 'Funding', 'Motivation'], answer: 0, explain: 'Insiders are internal.' },
        { q: 'A camera on the network still uses admin/admin. What vulnerability is this?', choices: ['Default credentials', 'Zero-day', 'Supply chain', 'Shadow IT'], answer: 0, explain: 'Always change default passwords.' },
        { q: 'USB drives labelled "Salaries 2026" are left in the car park. What vector is this?', choices: ['Removable device', 'Message-based', 'Voice call', 'Supply chain'], answer: 0, explain: 'Curious staff plug them in.' },
        { q: 'Which is the best way to reduce attack surface?', choices: ['Disable unused services, ports and accounts', 'Buy more firewalls', 'Use longer passwords only', 'Hire more staff'], answer: 0, explain: 'Fewer exposed components means fewer targets.' },
        { q: 'Windows 7 machines still run a factory line. Which vector do they represent?', choices: ['Unsupported systems', 'Shadow IT', 'Default credentials', 'Image-based'], answer: 0, explain: 'No more security updates are made for them.' },
        { q: 'A security researcher reports a bug for a reward. What motivation is this?', choices: ['Ethical', 'Financial gain through crime', 'Revenge', 'Espionage'], answer: 0, explain: 'Bug bounties reward ethical disclosure.' },
        { q: 'Which threat actor has legitimate access and knowledge of internal systems?', choices: ['Insider threat', 'Nation-state', 'Hacktivist', 'Unskilled attacker'], answer: 0, explain: 'Insiders don\'t need to break in.' },
        { q: 'A phone call pretending to be the bank\'s fraud team uses which vector?', choices: ['Voice call', 'Message-based', 'Removable device', 'File-based'], answer: 0, explain: 'Vishing uses voice.' },
        { q: 'Which actor typically has the lowest sophistication?', choices: ['Unskilled attacker', 'Nation-state', 'Organized crime', 'APT'], answer: 0, explain: 'They rely on existing tools.' },
        { q: 'An attacker stays hidden in a network for 18 months, quietly collecting data. This describes…', choices: ['An advanced persistent threat', 'A hacktivist', 'Shadow IT', 'A DDoS'], answer: 0, explain: 'Persistence and stealth define an APT.' },
        { q: 'A switch port in an empty meeting room is live and on the main VLAN. What vector is this?', choices: ['Unsecure wired network', 'Bluetooth', 'Voice call', 'Supply chain'], answer: 0, explain: 'Disable unused ports or use 802.1X.' },
      ],
    },
  });
})();
