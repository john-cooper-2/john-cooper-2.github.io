// study/data/security-controls.js
// Security controls: the four categories and six types, plus change management. Learn mode is 'cards'.
// Practice: a sort by control type, a category sort, a quiz and flashcards.
(function () {
  'use strict';

  const TYPES = [
    { id: 't1', text: 'A firewall rule blocking telnet', answer: 'Preventive', cat: 'Technical' },
    { id: 't2', text: 'A locked server room door', answer: 'Preventive', cat: 'Physical' },
    { id: 't3', text: 'Requiring MFA for VPN logins', answer: 'Preventive', cat: 'Technical' },
    { id: 't4', text: 'A "This area is monitored" sign', answer: 'Deterrent', cat: 'Physical' },
    { id: 't5', text: 'A login banner warning of prosecution', answer: 'Deterrent', cat: 'Technical' },
    { id: 't6', text: 'An IDS alert on port-scanning', answer: 'Detective', cat: 'Technical' },
    { id: 't7', text: 'Reviewing logs every morning', answer: 'Detective', cat: 'Operational' },
    { id: 't8', text: 'Motion-activated CCTV recording', answer: 'Detective', cat: 'Physical' },
    { id: 't9', text: 'Restoring files from backup after ransomware', answer: 'Corrective', cat: 'Operational' },
    { id: 't10', text: 'Antivirus quarantining an infected file', answer: 'Corrective', cat: 'Technical' },
    { id: 't11', text: 'Patching a server after an exploit', answer: 'Corrective', cat: 'Technical' },
    { id: 't12', text: 'Using a hot site while the main office is flooded', answer: 'Compensating', cat: 'Operational' },
    { id: 't13', text: 'Isolating an unpatchable legacy machine on its own VLAN', answer: 'Compensating', cat: 'Technical' },
    { id: 't14', text: 'An acceptable use policy', answer: 'Directive', cat: 'Managerial' },
    { id: 't15', text: 'A procedure that says "shred all printed customer data"', answer: 'Directive', cat: 'Operational' },
  ];

  const CATS = [
    { id: 'k1', text: 'A risk assessment', answer: 'Managerial' },
    { id: 'k2', text: 'A security policy approved by the board', answer: 'Managerial' },
    { id: 'k3', text: 'Vendor risk reviews', answer: 'Managerial' },
    { id: 'k4', text: 'Security awareness training', answer: 'Operational' },
    { id: 'k5', text: 'Guards checking badges', answer: 'Operational' },
    { id: 'k6', text: 'A configuration management process', answer: 'Operational' },
    { id: 'k7', text: 'Full-disk encryption', answer: 'Technical' },
    { id: 'k8', text: 'An access control list on a router', answer: 'Technical' },
    { id: 'k9', text: 'Endpoint detection and response software', answer: 'Technical' },
    { id: 'k10', text: 'Bollards outside the entrance', answer: 'Physical' },
    { id: 'k11', text: 'A fence with a locked gate', answer: 'Physical' },
    { id: 'k12', text: 'Badge readers on doors', answer: 'Physical' },
  ];

  StudyData.add({
    id: 'security-controls',
    name: 'Security Controls',

    terms: [
      { term: 'Technical control', def: 'Implemented by systems: firewalls, encryption, MFA, antivirus. Also called logical controls.' },
      { term: 'Managerial control', def: 'Administrative oversight: policies, risk assessments, planning. Also called administrative controls.' },
      { term: 'Operational control', def: 'Carried out day to day by people: training, guards, procedures, change management.' },
      { term: 'Physical control', def: 'Protects the physical space: locks, fences, bollards, badges.' },
      { term: 'Preventive', def: 'Stops an incident before it happens.' },
      { term: 'Deterrent', def: 'Discourages an attacker from trying.' },
      { term: 'Detective', def: 'Notices an incident while or after it happens.' },
      { term: 'Corrective', def: 'Fixes things and restores normal after an incident.' },
      { term: 'Compensating', def: 'An alternative control used when the preferred one isn\'t possible.' },
      { term: 'Directive', def: 'Tells people what to do: policies and procedures.' },
      { term: 'Change management', def: 'A formal process for approving, testing, scheduling and documenting changes, with a backout plan.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Every control has a category (how it\'s implemented) and a type (what it does). Pick a card, or press Play.',
      groups: [
        { id: 'cat', label: 'Categories: how it\'s done' },
        { id: 'type', label: 'Types: what it does' },
        { id: 'change', label: 'Change management' },
      ],
      cards: [
        { id: 'tech', group: 'cat', title: 'Technical', summary: 'Controls built into hardware and software.', facts: { Examples: 'Firewalls, encryption, MFA, ACLs, EDR' } },
        { id: 'mgr', group: 'cat', title: 'Managerial', summary: 'Oversight and planning: deciding what security should be.', facts: { Examples: 'Policies, risk assessments, security plans, vendor reviews' } },
        { id: 'ops', group: 'cat', title: 'Operational', summary: 'Things people do every day to keep security working.', facts: { Examples: 'Awareness training, guards, backups, configuration management' } },
        { id: 'phys', group: 'cat', title: 'Physical', summary: 'Barriers and protections you can touch.', facts: { Examples: 'Locks, fences, bollards, badge readers, lighting' } },
        { id: 'prev', group: 'type', title: 'Preventive', summary: 'Stops the bad thing from happening.', facts: { Examples: 'Firewall deny rule, door lock, MFA' } },
        { id: 'det', group: 'type', title: 'Deterrent', summary: 'Makes an attacker decide not to try.', facts: { Examples: 'Warning signs, login banners, visible cameras' }, warn: 'A deterrent doesn\'t physically stop anyone; a lock does (preventive).' },
        { id: 'dtc', group: 'type', title: 'Detective', summary: 'Spots the bad thing during or after.', facts: { Examples: 'IDS, log review, CCTV recording, audits' } },
        { id: 'corr', group: 'type', title: 'Corrective', summary: 'Repairs damage and restores normal operation.', facts: { Examples: 'Restoring backups, patching, quarantining malware' } },
        { id: 'comp', group: 'type', title: 'Compensating', summary: 'A substitute when the ideal control can\'t be used.', facts: { Examples: 'Isolating a legacy system that can\'t be patched; extra monitoring when duties can\'t be separated' } },
        { id: 'dir', group: 'type', title: 'Directive', summary: 'Instructs people on what to do.', facts: { Examples: 'Acceptable use policy, procedures, standards' } },
        { id: 'both', group: 'type', title: 'One control, two labels', summary: 'Every control has a category and a type.', text: 'A badge reader is **physical** and **preventive**. Log review is **operational** and **detective**. Exam questions often ask for just one of the two.' },
        { id: 'cm', group: 'change', title: 'The change process', summary: 'Request, assess impact, approve, test, schedule, implement, document.', facts: { Approval: 'Change advisory board (CAB)', 'Key parts': 'Owner, stakeholders, impact analysis, test results, backout plan, maintenance window' }, warn: 'An unapproved "quick fix" is one of the most common causes of outages and security gaps.' },
        { id: 'cmtech', group: 'change', title: 'Technical side of changes', summary: 'What a change can break.', text: 'Changes may need **allow/deny list** updates, a service or application **restart**, **downtime**, and updated **diagrams, policies and version control**. Legacy apps and dependencies are easy to miss.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'types', label: 'Which type?', type: 'sort', intro: 'Preventive, deterrent, detective, corrective, compensating or directive? 10 rounds.' },
        { id: 'cats', label: 'Which category?', type: 'sort', source: 'cats', intro: 'Technical, managerial, operational or physical? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: TYPES,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['Preventive', 'Deterrent', 'Detective', 'Corrective', 'Compensating', 'Directive'],
        question: 'Which control type?', noun: 'controls',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => `${r.answer}. It\'s also a ${r.cat.toLowerCase()} control.`,
      },
      cats: {
        items: CATS,
        rounds: 8, mix: 'even',
        options: ['Technical', 'Managerial', 'Operational', 'Physical'],
        question: 'Which category?', noun: 'controls',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Technical: 'Done by technology.', Managerial: 'Oversight and planning.', Operational: 'Done by people, day to day.', Physical: 'Protects the physical space.' })[r.answer],
      },
      quiz: [
        { q: 'A sign saying "Trespassers will be prosecuted" is which type of control?', choices: ['Deterrent', 'Preventive', 'Detective', 'Corrective'], answer: 0, explain: 'It discourages but doesn\'t stop anyone.' },
        { q: 'Which control category does a security awareness programme belong to?', choices: ['Operational', 'Technical', 'Physical', 'Managerial'], answer: 0, explain: 'People carry it out day to day. (Some sources call it managerial; operational is the CompTIA answer.)' },
        { q: 'A legacy system can\'t be patched, so it is placed on an isolated VLAN with strict ACLs. What type of control is the isolation?', choices: ['Compensating', 'Corrective', 'Directive', 'Deterrent'], answer: 0, explain: 'It substitutes for the patch that can\'t be applied.' },
        { q: 'Restoring a server from backup after an attack is which control type?', choices: ['Corrective', 'Detective', 'Preventive', 'Deterrent'], answer: 0, explain: 'It returns things to normal after the incident.' },
        { q: 'An IDS is mainly which type of control?', choices: ['Detective', 'Preventive', 'Corrective', 'Compensating'], answer: 0, explain: 'An IDS alerts; an IPS can also block (preventive).' },
        { q: 'A risk assessment is which category of control?', choices: ['Managerial', 'Operational', 'Technical', 'Physical'], answer: 0, explain: 'It\'s oversight and planning.' },
        { q: 'Bollards in front of a building are which category and type?', choices: ['Physical, preventive', 'Technical, detective', 'Managerial, deterrent', 'Operational, corrective'], answer: 0, explain: 'They physically stop vehicles.' },
        { q: 'An acceptable use policy is which control type?', choices: ['Directive', 'Detective', 'Corrective', 'Compensating'], answer: 0, explain: 'It tells people what to do.' },
        { q: 'Which group typically approves changes in a formal change management process?', choices: ['Change advisory board', 'The help desk', 'The CEO only', 'Any administrator'], answer: 0, explain: 'The CAB reviews impact and approves.' },
        { q: 'What must every change request include in case it goes wrong?', choices: ['A backout plan', 'A press release', 'A penetration test', 'A new firewall'], answer: 0, explain: 'The backout plan returns systems to the previous state.' },
        { q: 'Why are changes scheduled in a maintenance window?', choices: ['To limit the impact of downtime or problems on users', 'Because firewalls only allow changes at night', 'To avoid documentation', 'To skip testing'], answer: 0, explain: 'Low-impact times reduce disruption.' },
        { q: 'Which is a technical preventive control?', choices: ['Multifactor authentication', 'Security guard', 'Log review', 'Warning banner'], answer: 0, explain: 'MFA blocks logins without the second factor.' },
        { q: 'Motion-activated video recording is which type of control?', choices: ['Detective', 'Preventive', 'Directive', 'Corrective'], answer: 0, explain: 'It records events for later discovery; visible cameras can also deter.' },
        { q: 'A small team can\'t fully separate duties, so managers review every transaction log weekly. This review is…', choices: ['A compensating control', 'A preventive control', 'A deterrent control', 'A directive control'], answer: 0, explain: 'It makes up for missing separation of duties.' },
        { q: 'After a change, which documentation should be updated?', choices: ['Diagrams, policies and procedures affected', 'Nothing, if it worked', 'Only the firewall log', 'Only the CAB minutes'], answer: 0, explain: 'Out-of-date documentation causes later mistakes.' },
        { q: 'Antivirus that removes a detected virus is acting as which type?', choices: ['Corrective', 'Deterrent', 'Directive', 'Compensating'], answer: 0, explain: 'Removing the threat restores the system.' },
      ],
    },
  });
})();
