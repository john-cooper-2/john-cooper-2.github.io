// study/data/compliance-privacy.js
// Compliance, privacy and third-party risk: regulations and frameworks, audits and assessments,
// privacy concepts (GDPR rights, data subject, retention, sovereignty), and vendor agreements
// (SLA, MOU, MOA, MSA, SOW, NDA, BPA). Learn mode is 'cards'. Practice: two matches, a quiz and flashcards.
(function () {
  'use strict';

  const AGREEMENTS = [
    { id: 'a1', term: 'SLA', answer: 'Measurable service levels, like 99.9% uptime, with penalties' },
    { id: 'a2', term: 'MOU', answer: 'Informal statement of intent between parties' },
    { id: 'a3', term: 'MOA', answer: 'More formal agreement on responsibilities' },
    { id: 'a4', term: 'MSA', answer: 'Master terms for an ongoing relationship' },
    { id: 'a5', term: 'SOW / WO', answer: 'Specific deliverables, timeline and cost for one job' },
    { id: 'a6', term: 'NDA', answer: 'Promise to keep information confidential' },
    { id: 'a7', term: 'BPA', answer: 'How business partners share profits, losses and duties' },
    { id: 'a8', term: 'Right-to-audit clause', answer: 'Lets you inspect a vendor\'s security' },
  ];

  const REGS = [
    { id: 'r1', term: 'GDPR', answer: 'EU law protecting personal data of people in the EU' },
    { id: 'r2', term: 'HIPAA', answer: 'US law protecting health information' },
    { id: 'r3', term: 'PCI DSS', answer: 'Industry standard for handling payment card data' },
    { id: 'r4', term: 'SOX', answer: 'US law on financial reporting accuracy for public companies' },
    { id: 'r5', term: 'ISO 27001', answer: 'International standard for an information security management system' },
    { id: 'r6', term: 'NIST CSF', answer: 'Framework: Govern, Identify, Protect, Detect, Respond, Recover' },
    { id: 'r7', term: 'SOC 2 Type II', answer: 'Audit report on a service provider\'s controls over time' },
    { id: 'r8', term: 'CIS Controls', answer: 'Prioritised list of practical security safeguards' },
  ];

  StudyData.add({
    id: 'compliance-privacy',
    name: 'Compliance, Privacy & Third Parties',

    terms: [
      { term: 'Compliance', def: 'Meeting the requirements of laws, regulations, standards and contracts.' },
      { term: 'Attestation', def: 'A formal statement, often by an auditor or officer, that controls are in place and working.' },
      { term: 'Internal vs external audit', def: 'Audits by the organisation\'s own team (or audit committee) vs by an independent outside firm.' },
      { term: 'Data subject', def: 'The person personal data is about.' },
      { term: 'Right to be forgotten', def: 'A GDPR right to have personal data erased in many cases.' },
      { term: 'Data sovereignty', def: 'Data is subject to the laws of the country where it is stored.' },
      { term: 'Data retention', def: 'How long data must be kept, and when it must be destroyed.' },
      { term: 'Data inventory', def: 'A record of what data the organisation holds, where, and why.' },
      { term: 'PII', def: 'Personally identifiable information: data that identifies a person.' },
      { term: 'Due diligence', def: 'Investigating a vendor\'s security and finances before signing.' },
      { term: 'Due care', def: 'Acting responsibly and following through on security duties.' },
      { term: 'Supply chain analysis', def: 'Assessing the risks from vendors and their own suppliers.' },
      { term: 'Penalties for non-compliance', def: 'Fines, sanctions, reputational damage, loss of licence, contractual impact.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Rules from outside (laws, standards, contracts) and how you prove you follow them. Pick a card, or press Play.',
      groups: [
        { id: 'rules', label: 'Rules and frameworks' },
        { id: 'prove', label: 'Proving it' },
        { id: 'privacy', label: 'Privacy' },
        { id: 'vendor', label: 'Third parties' },
      ],
      cards: [
        { id: 'laws', group: 'rules', title: 'Laws & regulations', summary: 'GDPR, HIPAA, SOX and more.', facts: { GDPR: 'EU personal data; fines up to 4% of global turnover', HIPAA: 'US health data', SOX: 'US financial reporting', 'State laws': 'Breach notification, privacy (such as CCPA)' } },
        { id: 'standards', group: 'rules', title: 'Standards & frameworks', summary: 'How to build and measure a programme.', facts: { 'PCI DSS': 'Payment cards (contractual)', 'ISO 27001/27002': 'ISMS and controls', 'NIST CSF / 800-53': 'Framework and control catalogue', 'CIS Controls': 'Prioritised safeguards' } },
        { id: 'consequence', group: 'rules', title: 'Consequences', summary: 'What non-compliance costs.', text: 'Fines, sanctions, reputational damage, loss of licence and contractual impact. **Due diligence** and **due care** show the organisation acted responsibly.' },
        { id: 'audit', group: 'prove', title: 'Audits & assessments', summary: 'Internal, external and self-assessments.', facts: { Internal: 'Compliance team, audit committee, self-assessments', External: 'Regulators, independent auditors, assessments for certification', Report: 'SOC 2 Type I (a point in time) vs Type II (a period)' } },
        { id: 'pentest', group: 'prove', title: 'Penetration testing as evidence', summary: 'Showing controls work in practice.', text: 'Physical, offensive, defensive and integrated tests, in known, partially known or unknown environments. See [vulnerability management](#vulnerability-management).' },
        { id: 'monitor', group: 'prove', title: 'Compliance monitoring', summary: 'Continuous, not once a year.', text: 'Automated checks, reporting and **attestation** by responsible officers keep compliance current.' },
        { id: 'priv', group: 'privacy', title: 'Privacy basics', summary: 'Collect less, protect it, respect people\'s rights.', text: 'Know your **data inventory**, keep data only as long as **retention** rules require, and honour rights like access and the **right to be forgotten**.' },
        { id: 'roles', group: 'privacy', title: 'Controller, processor, subject', summary: 'Who decides, who processes, who it\'s about.', text: 'The **controller** decides why and how; the **processor** acts on instructions; the **data subject** is the person. Both controller and processor have legal duties.' },
        { id: 'sov', group: 'privacy', title: 'Sovereignty & location', summary: 'Where data lives decides whose laws apply.', text: 'Cloud regions matter: some data must stay in-country. Geographic restrictions in the cloud enforce it.' },
        { id: 'vendor', group: 'vendor', title: 'Vendor assessment', summary: 'Check before you trust.', facts: { Methods: 'Due diligence, questionnaires, independent assessments, penetration tests, evidence of internal audits, right-to-audit clauses', Ongoing: 'Monitoring and rules of engagement' } },
        { id: 'agree', group: 'vendor', title: 'Agreement types', summary: 'SLA, MOU, MOA, MSA, SOW, NDA, BPA.', text: 'An **MSA** sets general terms; each **SOW** defines a job; an **SLA** sets measurable service levels; an **NDA** protects confidential information.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'agreements', label: 'Agreements', type: 'match' },
        { id: 'regs', label: 'Laws & frameworks', type: 'match', source: 'regs' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      match: { roundSize: [6, 8], modes: [{ id: 'agreements', label: 'Agreement → Purpose', items: AGREEMENTS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      regs: { roundSize: [6, 8], modes: [{ id: 'regs', label: 'Name → What it covers', items: REGS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which agreement defines guaranteed uptime and penalties for missing it?', choices: ['SLA', 'MOU', 'NDA', 'BPA'], answer: 0, explain: 'Service level agreement.' },
        { q: 'Which agreement is the least formal statement of intent?', choices: ['MOU', 'MSA', 'SLA', 'SOW'], answer: 0, explain: 'A memorandum of understanding.' },
        { q: 'Which document describes the specific tasks, deliverables and timeline for one project?', choices: ['SOW', 'MSA', 'NDA', 'MOU'], answer: 0, explain: 'Statement of work under a master agreement.' },
        { q: 'Which standard applies to any organisation that processes payment cards?', choices: ['PCI DSS', 'HIPAA', 'SOX', 'GDPR'], answer: 0, explain: 'Required by card brands.' },
        { q: 'Which regulation protects US health information?', choices: ['HIPAA', 'GDPR', 'SOX', 'GLBA'], answer: 0, explain: 'Health Insurance Portability and Accountability Act.' },
        { q: 'A person in the EU asks a company to delete their personal data. Which right is this?', choices: ['Right to be forgotten', 'Data sovereignty', 'Legal hold', 'Due care'], answer: 0, explain: 'Erasure under GDPR.' },
        { q: 'Data stored in another country is subject to that country\'s laws. What is this?', choices: ['Data sovereignty', 'Data retention', 'Data masking', 'Data minimisation'], answer: 0, explain: 'Location decides jurisdiction.' },
        { q: 'Which audit report covers a service provider\'s controls over a period of time?', choices: ['SOC 2 Type II', 'SOC 2 Type I', 'SOC 1 only', 'A penetration test'], answer: 0, explain: 'Type I is a single point in time.' },
        { q: 'Which contract clause lets a customer inspect a vendor\'s security?', choices: ['Right-to-audit clause', 'Non-compete clause', 'Force majeure', 'Indemnity'], answer: 0, explain: 'It gives assessment rights.' },
        { q: 'Investigating a vendor\'s security before signing is…', choices: ['Due diligence', 'Due care', 'Attestation', 'Legal hold'], answer: 0, explain: 'Due care is acting responsibly afterwards.' },
        { q: 'Which law requires public companies to keep accurate financial records and controls?', choices: ['SOX', 'HIPAA', 'FERPA', 'PCI DSS'], answer: 0, explain: 'Sarbanes-Oxley.' },
        { q: 'Which framework\'s 2.0 version organises security into Govern, Identify, Protect, Detect, Respond and Recover?', choices: ['NIST CSF', 'ISO 27001', 'PCI DSS', 'COBIT'], answer: 0, explain: 'NIST CSF 2.0 added Govern.' },
        { q: 'Who is the "data subject"?', choices: ['The person the data is about', 'The company storing it', 'The IT team', 'The regulator'], answer: 0, explain: 'GDPR terminology.' },
        { q: 'Which agreement keeps a contractor from revealing confidential information?', choices: ['NDA', 'SLA', 'MOU', 'BPA'], answer: 0, explain: 'Non-disclosure agreement.' },
        { q: 'Which is a possible consequence of non-compliance?', choices: ['Fines and loss of licence', 'Lower insurance premiums', 'Faster audits', 'Reduced risk'], answer: 0, explain: 'Plus reputational and contractual damage.' },
        { q: 'A company records what personal data it holds, where and why. What is this?', choices: ['Data inventory', 'Data masking', 'Legal hold', 'Risk register'], answer: 0, explain: 'You can\'t protect what you don\'t know you have.' },
      ],
    },
  });
})();
