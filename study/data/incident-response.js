// study/data/incident-response.js
// Incident response and digital forensics: the IR process, playbooks, training and testing, threat
// hunting, root cause, chain of custody, legal hold, order of volatility, and evidence sources.
// Learn mode is 'cards'. Practice: the IR order, a phase sort, an order of volatility, a quiz and flashcards.
(function () {
  'use strict';

  const PHASES = [
    { id: 'p1', text: 'Writing the IR plan and building the response team', answer: 'Preparation' },
    { id: 'p2', text: 'Buying forensic tools and setting up a jump bag', answer: 'Preparation' },
    { id: 'p3', text: 'A SIEM alert is confirmed as a real intrusion', answer: 'Detection' },
    { id: 'p4', text: 'Deciding how serious the incident is and who to notify', answer: 'Analysis' },
    { id: 'p5', text: 'Pulling the infected server off the network', answer: 'Containment' },
    { id: 'p6', text: 'Blocking the attacker\'s IP at the firewall', answer: 'Containment' },
    { id: 'p7', text: 'Removing malware and deleting the attacker\'s accounts', answer: 'Eradication' },
    { id: 'p8', text: 'Restoring clean systems from backup and watching them closely', answer: 'Recovery' },
    { id: 'p9', text: 'A meeting to decide what to change so it doesn\'t happen again', answer: 'Lessons learned' },
    { id: 'p10', text: 'Updating the playbook after the post-incident review', answer: 'Lessons learned' },
  ];

  StudyData.add({
    id: 'incident-response',
    name: 'Incident Response & Forensics',

    terms: [
      { term: 'Incident', def: 'An event that actually or potentially harms the confidentiality, integrity or availability of systems or data.' },
      { term: 'Incident response plan', def: 'Documented roles, procedures and communications for handling incidents.' },
      { term: 'Playbook', def: 'Step-by-step instructions for a specific incident type, such as ransomware or phishing.' },
      { term: 'Containment', def: 'Limiting an incident\'s spread and damage: isolating hosts, blocking accounts.' },
      { term: 'Eradication', def: 'Removing the cause: malware, attacker accounts, persistence.' },
      { term: 'Root cause analysis', def: 'Finding the underlying reason an incident happened, so it can be fixed.' },
      { term: 'Threat hunting', def: 'Proactively searching for attackers who evaded detection.' },
      { term: 'Chain of custody', def: 'A record of everyone who handled evidence, when and why, proving it wasn\'t tampered with.' },
      { term: 'Legal hold', def: 'An instruction to preserve data relevant to litigation; normal deletion stops.' },
      { term: 'Order of volatility', def: 'Collect the most short-lived evidence first: CPU and memory before disk before backups.' },
      { term: 'E-discovery', def: 'Identifying and producing electronic records for legal proceedings.' },
      { term: 'Forensic image', def: 'A bit-for-bit copy of storage, verified with a hash, used for analysis instead of the original.' },
      { term: 'Write blocker', def: 'Hardware or software that stops any change to evidence media while it is copied.' },
    ],

    learn: {
      view: 'cards',
      intro: 'When something goes wrong, a practised process limits the damage and keeps evidence usable. Pick a card, or press Play.',
      groups: [
        { id: 'process', label: 'The process' },
        { id: 'ready', label: 'Getting ready' },
        { id: 'forensics', label: 'Forensics' },
      ],
      cards: [
        { id: 'prep', group: 'process', title: 'Preparation', summary: 'Plans, people, tools, communications.', text: 'Build the team (CIRT), write playbooks, set up contact lists, logging and tools before you need them.' },
        { id: 'detect', group: 'process', title: 'Detection & analysis', summary: 'Is this real, and how bad is it?', text: 'Alerts, user reports and threat hunting surface incidents. Analysis confirms them, scopes them and sets **priority**. Escalate and notify according to the plan.' },
        { id: 'contain', group: 'process', title: 'Containment', summary: 'Stop it spreading.', text: 'Isolate hosts, disable accounts, block indicators, segment. Choose carefully: pulling the plug destroys memory evidence. **Short-term** containment buys time for **long-term** fixes.' },
        { id: 'erad', group: 'process', title: 'Eradication & recovery', summary: 'Remove the cause, restore service.', text: 'Remove malware and persistence, patch the entry point, reset credentials. Restore from known-good backups and **monitor** closely for return.' },
        { id: 'lessons', group: 'process', title: 'Lessons learned', summary: 'What went well, what didn\'t, what changes.', text: 'Hold it soon after. Do **root cause analysis**, update playbooks and controls, and write the report.' },
        { id: 'train', group: 'ready', title: 'Training & testing', summary: 'Practise before it\'s real.', facts: { Tabletop: 'Talk through a scenario', Simulation: 'Act it out with realistic injects', 'Red vs blue': 'Live attack and defence' } },
        { id: 'hunt', group: 'ready', title: 'Threat hunting', summary: 'Assume they\'re in; go looking.', text: 'Start from a hypothesis or threat intelligence ("this group uses scheduled tasks"), then search logs and endpoints for signs that alerts missed.' },
        { id: 'custody', group: 'forensics', title: 'Chain of custody', summary: 'Who had the evidence, when, and what they did.', warn: 'A gap in the chain can make evidence unusable in court.' },
        { id: 'hold', group: 'forensics', title: 'Legal hold & e-discovery', summary: 'Preserve, then produce.', text: 'A **legal hold** suspends normal deletion for relevant data. **E-discovery** finds and hands over records for legal cases.' },
        { id: 'vol', group: 'forensics', title: 'Order of volatility', summary: 'Most fleeting first.', facts: { Order: 'CPU registers & cache → RAM (running processes, connections) → swap/page file → disk → remote logs → backups and archives' } },
        { id: 'acq', group: 'forensics', title: 'Acquisition & preservation', summary: 'Copy, hash, work on the copy.', text: 'Use a **write blocker**, make a **forensic image**, and **hash** both original and image to prove they match. Record timestamps and time offsets. Analyse only the copy.' },
        { id: 'sources', group: 'forensics', title: 'Evidence sources', summary: 'Where the story is written.', facts: { Logs: 'Firewall, application, endpoint, OS, IDS/IPS, network', Other: 'Packet captures, NetFlow, vulnerability scans, dashboards, metadata (email headers, file properties)' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'order', label: 'IR order', type: 'order' },
        { id: 'phase', label: 'Which phase?', type: 'sort', intro: 'Which incident response phase is each action? 10 rounds.' },
        { id: 'vol', label: 'Volatility', type: 'order', source: 'volatility' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PHASES,
      deck: 'terms',
      order: {
        prompt: 'Put the incident response process in order.',
        items: ['Preparation', 'Detection', 'Analysis', 'Containment', 'Eradication', 'Recovery', 'Lessons learned'],
        explain: 'Security+ lists these seven; NIST groups detection with analysis, and containment, eradication and recovery together.',
      },
      volatility: {
        prompt: 'Order evidence from most volatile (collect first) to least.',
        items: ['CPU registers and cache', 'RAM', 'Swap / page file', 'Hard drive', 'Remote logs', 'Backups and archives'],
        explain: 'Collect what disappears fastest first: memory is lost when the machine is powered off.',
      },
      sort: {
        rounds: 10, mix: 'even',
        options: ['Preparation', 'Detection', 'Analysis', 'Containment', 'Eradication', 'Recovery', 'Lessons learned'],
        question: 'Which phase?', noun: 'actions',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => `This happens during ${r.answer.toLowerCase()}.`,
      },
      quiz: [
        { q: 'What is the first phase of incident response?', choices: ['Preparation', 'Detection', 'Containment', 'Lessons learned'], answer: 0, explain: 'Plans and tools come before incidents.' },
        { q: 'An infected PC is disconnected from the network. Which phase is this?', choices: ['Containment', 'Eradication', 'Recovery', 'Preparation'], answer: 0, explain: 'It limits spread.' },
        { q: 'Malware and attacker accounts are removed. Which phase is this?', choices: ['Eradication', 'Containment', 'Recovery', 'Analysis'], answer: 0, explain: 'Removing the cause.' },
        { q: 'Which evidence should be collected first?', choices: ['RAM contents', 'Hard drive', 'Backups', 'Printed reports'], answer: 0, explain: 'Memory is the most volatile listed.' },
        { q: 'What document records everyone who handled evidence?', choices: ['Chain of custody', 'Legal hold', 'Playbook', 'SLA'], answer: 0, explain: 'It proves integrity of evidence.' },
        { q: 'Lawyers instruct IT to stop deleting email related to a lawsuit. What is this?', choices: ['Legal hold', 'E-discovery', 'Data retention', 'Chain of custody'], answer: 0, explain: 'Preservation for litigation.' },
        { q: 'How do investigators prove a forensic image matches the original drive?', choices: ['Compare hashes of both', 'Compare file counts', 'Check the drive label', 'Encrypt the image'], answer: 0, explain: 'Matching hashes prove a bit-for-bit copy.' },
        { q: 'Which device prevents changes to a drive while it is copied?', choices: ['Write blocker', 'Degausser', 'TPM', 'HSM'], answer: 0, explain: 'It keeps evidence pristine.' },
        { q: 'The team walks through a ransomware scenario around a table without touching systems. What is this?', choices: ['Tabletop exercise', 'Simulation', 'Penetration test', 'Failover test'], answer: 0, explain: 'Discussion-based.' },
        { q: 'Analysts search logs for signs of a known group\'s techniques without any alert firing. What is this?', choices: ['Threat hunting', 'Containment', 'E-discovery', 'Vulnerability scanning'], answer: 0, explain: 'Proactive searching.' },
        { q: 'What is the purpose of the lessons learned phase?', choices: ['Improve plans and controls to prevent recurrence', 'Assign blame', 'Delete the logs', 'Restore backups'], answer: 0, explain: 'Includes root cause analysis.' },
        { q: 'Step-by-step instructions for handling a phishing incident are a…', choices: ['Playbook', 'Policy', 'SLA', 'BIA'], answer: 0, explain: 'Specific procedures for one incident type.' },
        { q: 'Why might investigators avoid powering off a compromised server immediately?', choices: ['Memory evidence would be lost', 'It voids the warranty', 'Logs are only written at shutdown', 'It is illegal'], answer: 0, explain: 'RAM holds running processes and keys.' },
        { q: 'Clean systems are restored from backup and closely monitored. Which phase?', choices: ['Recovery', 'Eradication', 'Preparation', 'Detection'], answer: 0, explain: 'Returning to normal.' },
        { q: 'Finding the underlying reason an incident happened is…', choices: ['Root cause analysis', 'Containment', 'Threat hunting', 'Triage'], answer: 0, explain: 'Fix the cause, not just the symptom.' },
        { q: 'Producing electronic documents requested in a legal case is…', choices: ['E-discovery', 'Legal hold', 'Chain of custody', 'Data sovereignty'], answer: 0, explain: 'Electronic discovery.' },
        { q: 'Why record the time zone and clock offset of each system examined?', choices: ['To build an accurate timeline across systems', 'To set the system clock', 'Hashing requires it', 'Logs can\'t be read otherwise'], answer: 0, explain: 'Timestamps must be comparable.' },
      ],
    },
  });
})();
