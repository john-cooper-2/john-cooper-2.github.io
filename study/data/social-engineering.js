// study/data/social-engineering.js
// Social engineering: phishing and its variants, pretexting, impersonation, watering holes, typosquatting,
// physical tricks, and the principles attackers use. Learn mode is 'cards'.
// Practice: an attack sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const ATTACKS = [
    { id: 's1', text: 'A mass email: "Your mailbox is full, log in here"', answer: 'Phishing' },
    { id: 's2', text: 'An email to the CFO, using her name and a real supplier invoice', answer: 'Spear phishing' },
    { id: 's3', text: 'A targeted email aimed at the CEO about a board matter', answer: 'Spear phishing' },
    { id: 's4', text: 'A call from "Microsoft support" saying your PC is infected', answer: 'Vishing' },
    { id: 's5', text: 'A text: "Your parcel is held, pay £1.99 here"', answer: 'Smishing' },
    { id: 's6', text: 'Someone follows an employee through a badge door', answer: 'Tailgating' },
    { id: 's7', text: 'A "delivery driver" with full hands asks you to hold the door', answer: 'Tailgating' },
    { id: 's8', text: 'A voicemail from "HMRC" demanding a call back about unpaid tax', answer: 'Vishing' },
    { id: 's11', text: 'A WhatsApp-style text from "your CEO" asking for gift cards', answer: 'Smishing' },
    { id: 's12', text: 'A link to rnicrosoft.com in an email', answer: 'Typosquatting' },
    { id: 's13', text: 'A local trade association\'s site starts serving malware to members', answer: 'Watering hole' },
    { id: 's14', text: 'A generic "Reset your password" email sent to thousands', answer: 'Phishing' },
    { id: 's9', text: 'Infecting a website the target\'s staff visit often', answer: 'Watering hole' },
    { id: 's10', text: 'Registering g00gle.com to catch typing mistakes', answer: 'Typosquatting' },
  ];

  const PRINCIPLES = [
    { id: 'p1', term: 'Authority', answer: '"This is the CEO. Do it now."' },
    { id: 'p2', term: 'Urgency', answer: '"Your account closes in 1 hour"' },
    { id: 'p3', term: 'Scarcity', answer: '"Only 3 left at this price"' },
    { id: 'p4', term: 'Social proof (consensus)', answer: '"Everyone in your team already did this"' },
    { id: 'p5', term: 'Familiarity / liking', answer: 'A friendly caller who seems to know you' },
    { id: 'p6', term: 'Intimidation', answer: '"You\'ll be reported if you don\'t comply"' },
    { id: 'p7', term: 'Trust', answer: 'Posing as IT, a colleague or a known supplier' },
    { id: 'p8', term: 'Pretexting', answer: 'An invented, believable story to justify the request' },
  ];

  StudyData.add({
    id: 'social-engineering',
    name: 'Social Engineering',

    terms: [
      { term: 'Social engineering', def: 'Manipulating people into giving access or information, instead of attacking technology.' },
      { term: 'Phishing', def: 'Fraudulent messages, usually email, that trick people into clicking, entering credentials or opening files.' },
      { term: 'Spear phishing', def: 'Phishing aimed at a specific person or group, using details about them.' },
      { term: 'Whaling', def: 'Spear phishing aimed at senior executives.' },
      { term: 'Vishing', def: 'Voice phishing: phone calls.' },
      { term: 'Smishing', def: 'SMS phishing: text messages.' },
      { term: 'Business email compromise (BEC)', def: 'Using a real or spoofed executive or supplier email to request payments or data.' },
      { term: 'Pretexting', def: 'Creating a believable story to justify an unusual request.' },
      { term: 'Watering hole', def: 'Compromising a website the target group visits, then waiting for them.' },
      { term: 'Typosquatting', def: 'Registering misspelt domain names to catch typing errors. Also URL hijacking.' },
      { term: 'Brand impersonation', def: 'Copying a known brand\'s look to make fake messages or sites convincing.' },
      { term: 'Misinformation / disinformation', def: 'False information: spread by mistake / spread on purpose to influence.' },
      { term: 'Tailgating / piggybacking', def: 'Following someone through a secured door. Piggybacking is with their consent.' },
    ],

    learn: {
      view: 'cards',
      intro: 'The easiest way past security is often a person. Pick a card, or press Play.',
      groups: [
        { id: 'msg', label: 'Through messages' },
        { id: 'web', label: 'Through the web' },
        { id: 'phys', label: 'In person' },
        { id: 'defend', label: 'Why it works, and defending' },
      ],
      cards: [
        { id: 'phish', group: 'msg', title: 'Phishing', summary: 'A fake message that gets you to click, log in or open.', text: 'Look for a mismatched sender, a link whose real address differs from its text, urgency, and requests for credentials.' },
        { id: 'spear', group: 'msg', title: 'Spear phishing & whaling', summary: 'Personalised attacks on specific people.', text: 'Researched from LinkedIn and company sites, so they mention real names and projects. **Whaling** targets executives, who can approve large payments.' },
        { id: 'vish', group: 'msg', title: 'Vishing & smishing', summary: 'The same tricks by phone call and text message.', text: 'Callers spoof caller ID and may use AI voice cloning. Texts use short links that hide the real site.' },
        { id: 'bec', group: 'msg', title: 'Business email compromise', summary: '"Please pay this new account today."', text: 'Uses a compromised or look-alike executive or supplier mailbox. Defend with **out-of-band verification**: call a known number before changing payment details.' },
        { id: 'pretext', group: 'msg', title: 'Pretexting & impersonation', summary: 'A believable story and a borrowed identity.', text: '"Hi, I\'m from IT. We\'re migrating mailboxes and I need you to approve this prompt." The pretext explains why the request seems normal.' },
        { id: 'water', group: 'web', title: 'Watering hole', summary: 'Poison the well the targets drink from.', text: 'Instead of attacking a well-defended company, attackers compromise an industry forum or supplier site its staff visit.' },
        { id: 'typo', group: 'web', title: 'Typosquatting & brand impersonation', summary: 'Look-alike domains and copied branding.', facts: { Examples: 'micros0ft.com, paypa1.com, example-login.com' } },
        { id: 'disinfo', group: 'web', title: 'Misinformation & disinformation', summary: 'False stories that shape behaviour.', text: 'Disinformation is deliberate. Influence campaigns spread it through social media to damage reputations or set up other attacks.' },
        { id: 'tail', group: 'phys', title: 'Tailgating', summary: 'Walking in behind someone.', text: 'Prevented by **access control vestibules**, guards and a culture where challenging strangers is normal.' },
        { id: 'shoulder', group: 'phys', title: 'Shoulder surfing & dumpster diving', summary: 'Reading screens and searching rubbish.', text: 'Privacy screens stop the first; shredding and clean-desk policies stop the second.' },
        { id: 'principles', group: 'defend', title: 'Why it works', summary: 'Authority, urgency, scarcity, social proof, familiarity, intimidation, trust.', text: 'Attackers create pressure so the target acts before thinking. Spotting the pressure is the main defence.' },
        { id: 'defense', group: 'defend', title: 'Defending', summary: 'Training, verification, and technical backstops.', facts: { People: 'Awareness training, phishing simulations, easy reporting', Process: 'Out-of-band verification for payments and resets', Technical: 'Email filtering, SPF/DKIM/DMARC, MFA, URL rewriting' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'name', label: 'Name the attack', type: 'sort', intro: 'Which social engineering attack is each scenario? 10 rounds.' },
        { id: 'principles', label: 'Pressure tactics', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ATTACKS,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['Phishing', 'Spear phishing', 'Vishing', 'Smishing', 'Tailgating', 'Watering hole', 'Typosquatting'],
        question: 'Which attack is it?', noun: 'scenarios',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => `That's ${r.answer.toLowerCase()}.`,
      },
      match: { roundSize: [6, 8], modes: [{ id: 'principles', label: 'Tactic → Example', items: PRINCIPLES, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'An email targets only the finance director, mentioning a real supplier. What is it?', choices: ['Spear phishing', 'Phishing', 'Vishing', 'Smishing'], answer: 0, explain: 'Targeted and researched.' },
        { q: 'Which attack is aimed specifically at senior executives?', choices: ['Whaling', 'Smishing', 'Tailgating', 'Pharming'], answer: 0, explain: 'The "big fish".' },
        { q: 'A caller claims to be from IT and asks for the user\'s MFA code. What should the user do?', choices: ['Refuse and report it; IT never needs your code', 'Give it if the caller knows their name', 'Give it if it\'s urgent', 'Email it instead'], answer: 0, explain: 'Codes are never shared.' },
        { q: 'Attackers compromise an industry news site used by their targets. What is this?', choices: ['Watering hole attack', 'Typosquatting', 'Whaling', 'Pretexting'], answer: 0, explain: 'They wait for victims at a place they visit.' },
        { q: 'An attacker registers examp1e.com. What is this?', choices: ['Typosquatting', 'DNS poisoning', 'Watering hole', 'Pharming'], answer: 0, explain: 'A look-alike domain catches mistakes.' },
        { q: 'A text says a parcel is held and asks for a small payment. What is it?', choices: ['Smishing', 'Vishing', 'Whaling', 'Spam over IM'], answer: 0, explain: 'SMS phishing.' },
        { q: 'A "supplier" emails new bank details for upcoming invoices. What is the best control?', choices: ['Verify by calling a known number from existing records', 'Reply to the email to confirm', 'Pay a small test amount', 'Forward to the supplier\'s address in the email'], answer: 0, explain: 'Out-of-band verification defeats BEC.' },
        { q: '"Your account will be deleted in 30 minutes" uses which principle?', choices: ['Urgency', 'Scarcity', 'Social proof', 'Familiarity'], answer: 0, explain: 'Time pressure stops careful thinking.' },
        { q: 'Which control best stops tailgating?', choices: ['Access control vestibule', 'Email filter', 'Privacy screen', 'Shredder'], answer: 0, explain: 'One person through at a time.' },
        { q: 'Which control best stops shoulder surfing?', choices: ['Privacy screen filters', 'Spam filters', 'Shredding', 'Badges'], answer: 0, explain: 'They narrow the viewing angle.' },
        { q: 'An attacker invents a story about an audit to justify asking for staff lists. What is this?', choices: ['Pretexting', 'Typosquatting', 'Watering hole', 'Dumpster diving'], answer: 0, explain: 'The pretext makes the request seem normal.' },
        { q: 'A false story is spread on purpose to damage a company\'s reputation. What is it?', choices: ['Disinformation', 'Misinformation', 'Phishing', 'Pretexting'], answer: 0, explain: 'Misinformation is unintentional; disinformation is deliberate.' },
        { q: 'Which email technology helps stop attackers spoofing your own domain?', choices: ['DMARC with SPF and DKIM', 'S/MIME only', 'IMAP', 'POP3'], answer: 0, explain: 'They let receivers reject forged mail from your domain.' },
        { q: '"Everyone else in your department has already filled this in" uses which principle?', choices: ['Social proof (consensus)', 'Authority', 'Scarcity', 'Intimidation'], answer: 0, explain: 'People follow the crowd.' },
        { q: 'Which is the most effective long-term defence against phishing?', choices: ['Regular awareness training with simulations, plus MFA', 'Blocking all email attachments', 'Changing passwords monthly', 'Antivirus alone'], answer: 0, explain: 'People and technical backstops together.' },
        { q: 'An attacker searches the office recycling for printed network diagrams. What is it?', choices: ['Dumpster diving', 'Shoulder surfing', 'Tailgating', 'Pretexting'], answer: 0, explain: 'Shred sensitive documents.' },
      ],
    },
  });
})();
