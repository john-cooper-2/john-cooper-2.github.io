// study/data/governance-risk.js
// Governance and risk management: policies, standards, procedures, roles, risk identification and
// analysis (qualitative, quantitative: SLE, ARO, ALE), risk responses, registers, appetite, BIA,
// and security awareness. Learn mode is 'cards'. Practice: an ALE drill, a response sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const RESPONSES = [
    { id: 'r1', text: 'Buying cyber insurance', answer: 'Transfer' },
    { id: 'r2', text: 'Outsourcing payment processing to a compliant provider', answer: 'Transfer' },
    { id: 'r3', text: 'Installing EDR on every laptop to lower the chance of ransomware', answer: 'Mitigate' },
    { id: 'r4', text: 'Adding MFA to cut account takeover risk', answer: 'Mitigate' },
    { id: 'r5', text: 'Shutting down an old FTP server rather than securing it', answer: 'Avoid' },
    { id: 'r6', text: 'Deciding not to launch in a country with unclear data laws', answer: 'Avoid' },
    { id: 'r7', text: 'A small risk costs less than any fix, so it is documented and left', answer: 'Accept' },
    { id: 'r8', text: 'Signing an exception for a lab system that can\'t be patched', answer: 'Accept' },
  ];

  const MATCH = [
    { id: 'm1', term: 'Policy', answer: 'High-level statement of what must be done and why' },
    { id: 'm2', term: 'Standard', answer: 'Specific mandatory rules, like "AES-256 for laptops"' },
    { id: 'm3', term: 'Procedure', answer: 'Step-by-step instructions for a task' },
    { id: 'm4', term: 'Guideline', answer: 'Recommended, optional advice' },
    { id: 'm5', term: 'Data owner', answer: 'Senior person accountable for a data set' },
    { id: 'm6', term: 'Data custodian', answer: 'Implements protection day to day (often IT)' },
    { id: 'm7', term: 'Data controller', answer: 'Decides why and how personal data is processed' },
    { id: 'm8', term: 'Data processor', answer: 'Processes personal data on the controller\'s behalf' },
    { id: 'm9', term: 'Risk register', answer: 'A list of risks with owners, ratings and responses' },
    { id: 'm10', term: 'Risk appetite', answer: 'How much risk the organisation is willing to take' },
  ];

  // Generated ALE questions: SLE = AV × EF, ALE = SLE × ARO.
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  function drill() {
    const out = [];
    for (let i = 0; i < 10; i++) {
      const av = pick([20000, 40000, 50000, 80000, 100000, 200000, 250000, 500000]);
      const ef = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 1]);
      const aro = pick([0.1, 0.2, 0.25, 0.5, 1, 2, 4]);
      const sle = av * ef, ale = sle * aro;
      const kind = i % 3;
      if (kind === 0) {
        out.push({ q: `An asset is worth ${money(av)}. One incident would destroy ${ef * 100}% of it. What is the SLE?`, choices: [money(sle), money(av * aro), money(sle * aro === sle ? sle * 2 : sle * aro), money(av)], answer: 0, explain: `SLE = asset value × exposure factor = ${money(av)} × ${ef} = ${money(sle)}.` });
      } else if (kind === 1) {
        out.push({ q: `The SLE is ${money(sle)} and the incident is expected ${aro === 1 ? 'once a year' : `${aro} times a year`}. What is the ALE?`, choices: [money(ale), money(sle / (aro || 1) === ale ? ale * 3 : sle / aro), money(sle + aro), money(ale * 10)], answer: 0, explain: `ALE = SLE × ARO = ${money(sle)} × ${aro} = ${money(ale)}.` });
      } else {
        out.push({ q: `Asset value ${money(av)}, exposure factor ${ef * 100}%, ARO ${aro}. What is the ALE?`, choices: [money(ale), money(av * aro), money(sle), money(av * ef + aro)], answer: 0, explain: `SLE = ${money(av)} × ${ef} = ${money(sle)}; ALE = ${money(sle)} × ${aro} = ${money(ale)}.` });
      }
    }
    // Drop any question whose wrong answers happen to equal the right one.
    return out.filter((q) => new Set(q.choices).size === q.choices.length);
  }

  StudyData.add({
    id: 'governance-risk',
    name: 'Governance & Risk Management',

    terms: [
      { term: 'Governance', def: 'How an organisation directs and oversees security: structures, policies, roles and accountability.' },
      { term: 'Risk', def: 'The likelihood that a threat exploits a vulnerability, times the impact if it does.' },
      { term: 'SLE', def: 'Single loss expectancy: the cost of one incident. SLE = asset value × exposure factor.' },
      { term: 'ARO', def: 'Annualized rate of occurrence: how many times a year the incident is expected.' },
      { term: 'ALE', def: 'Annualized loss expectancy: expected yearly loss. ALE = SLE × ARO.' },
      { term: 'Exposure factor (EF)', def: 'The percentage of an asset\'s value lost in one incident.' },
      { term: 'Qualitative analysis', def: 'Rating risk with categories like high, medium, low, often on a heat map.' },
      { term: 'Quantitative analysis', def: 'Rating risk in numbers, usually money: SLE, ARO, ALE.' },
      { term: 'Risk register', def: 'A record of identified risks, their owners, ratings, responses and status.' },
      { term: 'Key risk indicator (KRI)', def: 'A metric that warns a risk is increasing.' },
      { term: 'Risk appetite / tolerance', def: 'How much risk the organisation will take on overall / the acceptable variation around it.' },
      { term: 'Residual risk', def: 'The risk left after controls are applied.' },
      { term: 'Inherent risk', def: 'The risk before any controls.' },
      { term: 'BIA', def: 'Business impact analysis: identifies critical functions and the impact of losing them, setting RTO and RPO.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Security is a business decision: how much risk, at what cost, owned by whom. Pick a card, or press Play.',
      groups: [
        { id: 'gov', label: 'Governance' },
        { id: 'risk', label: 'Risk' },
        { id: 'people', label: 'People' },
      ],
      cards: [
        { id: 'docs', group: 'gov', title: 'Policies, standards, procedures', summary: 'Why, what exactly, and how.', facts: { Policies: 'AUP, information security, business continuity, incident response, SDLC, change management', Standards: 'Passwords, access control, encryption, physical security', Procedures: 'Onboarding/offboarding, playbooks, change management steps' } },
        { id: 'struct', group: 'gov', title: 'Governance structures', summary: 'Boards, committees, and who decides.', text: 'Boards and committees set direction; government entities set laws; organisations may be **centralised** or **decentralised**. External rules come from regulation, law, industry and contracts.' },
        { id: 'roles', group: 'gov', title: 'Data roles', summary: 'Owner, controller, processor, custodian.', facts: { Owner: 'Accountable for the data', Controller: 'Decides purposes (GDPR term)', Processor: 'Processes for the controller', 'Custodian / steward': 'Handles it day to day' } },
        { id: 'monitor', group: 'gov', title: 'Monitoring & revision', summary: 'Policies are living documents.', text: 'Review regularly and after incidents, audits or changes in law. Track compliance with metrics.' },
        { id: 'id', group: 'risk', title: 'Identifying & assessing', summary: 'Ad hoc, recurring, one-time or continuous.', text: 'Find threats and vulnerabilities, then rate **likelihood** and **impact**. Record everything in the **risk register** with an owner and KRIs.' },
        { id: 'quant', group: 'risk', title: 'SLE, ARO, ALE', summary: 'Putting a yearly price on a risk.', facts: { SLE: 'Asset value × exposure factor', ALE: 'SLE × ARO' }, text: 'Example: a $100,000 server, 50% damaged per incident (SLE $50,000), twice a year (ARO 2): **ALE $100,000**. A control costing less than the ALE it removes is worth buying.' },
        { id: 'qual', group: 'risk', title: 'Qualitative analysis', summary: 'High / medium / low on a heat map.', text: 'Quicker and works when numbers are unknown, but subjective. Most organisations mix both methods.' },
        { id: 'respond', group: 'risk', title: 'Risk responses', summary: 'Transfer, accept, avoid, mitigate.', facts: { Transfer: 'Insurance, outsourcing', Accept: 'Document it; exceptions and exemptions', Avoid: 'Stop the risky activity', Mitigate: 'Add controls to reduce it' } },
        { id: 'appetite', group: 'risk', title: 'Appetite & tolerance', summary: 'How much risk is acceptable?', facts: { Expansionary: 'Willing to take risk to grow', Neutral: 'Balanced', Conservative: 'Avoids risk' }, text: 'Controls aim to bring **residual risk** within appetite.' },
        { id: 'bia', group: 'risk', title: 'Business impact analysis', summary: 'What matters most, and how long can it be down?', text: 'Identifies mission-essential functions and sets **RTO**, **RPO**, MTTR and MTBF targets. See [resilience](#resilience-recovery).' },
        { id: 'aware', group: 'people', title: 'Security awareness', summary: 'Training that changes behaviour.', facts: { Topics: 'Phishing, anomalous behaviour, password management, removable media, social engineering, operational security, hybrid/remote work', Methods: 'Phishing campaigns, computer-based training, reporting metrics' } },
        { id: 'hr', group: 'people', title: 'Personnel controls', summary: 'Security through the employee lifecycle.', facts: { Hiring: 'Background checks, NDAs', 'In role': 'Least privilege, separation of duties, job rotation, mandatory vacation', Leaving: 'Offboarding: revoke access, recover equipment' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'ale', label: 'ALE drill', type: 'quiz', source: 'drill', intro: 'Fresh SLE and ALE calculations every time.' },
        { id: 'responses', label: 'Which response?', type: 'sort', intro: 'Transfer, accept, avoid or mitigate? 8 rounds.' },
        { id: 'match', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: RESPONSES,
      deck: 'terms',
      drill,
      sort: {
        rounds: 8, mix: 'even',
        options: ['Transfer', 'Accept', 'Avoid', 'Mitigate'],
        question: 'Which risk response?', noun: 'decisions',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Transfer: 'Someone else carries the financial impact.', Accept: 'The risk is acknowledged and left.', Avoid: 'The risky activity is stopped.', Mitigate: 'Controls reduce likelihood or impact.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'gov', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'What is the formula for ALE?', choices: ['SLE × ARO', 'AV × EF', 'SLE ÷ ARO', 'AV × ARO'], answer: 0, explain: 'Single loss expectancy times the yearly rate.' },
        { q: 'What is the formula for SLE?', choices: ['Asset value × exposure factor', 'ALE × ARO', 'ARO × EF', 'Asset value ÷ ARO'], answer: 0, explain: 'The cost of one incident.' },
        { q: 'A laptop worth $2,000 is lost about 5 times a year. EF is 100%. What is the ALE?', choices: ['$10,000', '$2,000', '$400', '$5,000'], answer: 0, explain: 'SLE $2,000 × ARO 5.' },
        { q: 'Buying cyber insurance is which risk response?', choices: ['Transfer', 'Accept', 'Avoid', 'Mitigate'], answer: 0, explain: 'The insurer carries the financial impact.' },
        { q: 'A company stops offering a risky service entirely. Which response is this?', choices: ['Avoid', 'Transfer', 'Accept', 'Mitigate'], answer: 0, explain: 'No activity, no risk.' },
        { q: 'Which document lists risks, owners, ratings and responses?', choices: ['Risk register', 'BIA', 'SLA', 'AUP'], answer: 0, explain: 'The central risk record.' },
        { q: 'Risk remaining after controls are applied is…', choices: ['Residual risk', 'Inherent risk', 'Risk appetite', 'Exposure factor'], answer: 0, explain: 'Inherent risk is before controls.' },
        { q: 'Which analysis uses ratings like high, medium and low?', choices: ['Qualitative', 'Quantitative', 'Statistical', 'Financial'], answer: 0, explain: 'Quantitative uses numbers.' },
        { q: 'Which document is a high-level statement of management intent?', choices: ['Policy', 'Procedure', 'Guideline', 'Baseline'], answer: 0, explain: 'Standards and procedures implement it.' },
        { q: 'Which is optional advice rather than a requirement?', choices: ['Guideline', 'Standard', 'Policy', 'Procedure'], answer: 0, explain: 'Guidelines recommend.' },
        { q: 'Who is accountable for a data set and decides its classification?', choices: ['Data owner', 'Data custodian', 'Data processor', 'End user'], answer: 0, explain: 'Usually a senior business manager.' },
        { q: 'A cloud provider processing customer data on a company\'s instructions is the…', choices: ['Data processor', 'Data controller', 'Data owner', 'Data subject'], answer: 0, explain: 'The company is the controller.' },
        { q: 'Which analysis identifies critical business functions and sets recovery targets?', choices: ['Business impact analysis', 'Gap analysis', 'Penetration test', 'Root cause analysis'], answer: 0, explain: 'The BIA drives RTO and RPO.' },
        { q: 'Requiring staff to take a week off so someone else does their job helps detect fraud. What is this?', choices: ['Mandatory vacation', 'Separation of duties', 'Least privilege', 'Onboarding'], answer: 0, explain: 'Hidden fraud often surfaces when someone else covers.' },
        { q: 'No single person can both create and approve a payment. What is this?', choices: ['Separation of duties', 'Job rotation', 'Mandatory vacation', 'Least privilege'], answer: 0, explain: 'Collusion would be needed for fraud.' },
        { q: 'A metric that warns a risk is rising, such as unpatched servers increasing, is a…', choices: ['Key risk indicator', 'KPI only', 'SLA', 'Risk appetite'], answer: 0, explain: 'KRIs give early warning.' },
        { q: 'A control costs $30,000 a year and reduces ALE from $100,000 to $20,000. Is it worth it?', choices: ['Yes: it saves $80,000 for $30,000', 'No: it costs money', 'Only if ALE reaches zero', 'Can\'t tell'], answer: 0, explain: 'Benefit exceeds cost.' },
        { q: 'An organisation that takes on risk to grow quickly has which risk appetite?', choices: ['Expansionary', 'Conservative', 'Neutral', 'Avoidant'], answer: 0, explain: 'It accepts more risk for reward.' },
      ],
    },
  });
})();
