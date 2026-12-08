// study/data/security-operations.js
// Monitoring and security tools: logs, SIEM, SOAR, EDR/XDR, IDS/IPS, DLP, NAC, web filtering,
// email security (SPF, DKIM, DMARC), file integrity monitoring, SNMP/NetFlow, automation.
// Learn mode is 'cards'. Practice: a pick-the-tool sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const TOOLS = [
    { id: 't1', text: 'Collect logs from every system and correlate them into alerts', answer: 'SIEM' },
    { id: 't2', text: 'One dashboard showing failed logins across all servers', answer: 'SIEM' },
    { id: 't3', text: 'Stop employees emailing spreadsheets of card numbers outside', answer: 'DLP' },
    { id: 't4', text: 'Block uploads of files labelled Confidential to personal cloud storage', answer: 'DLP' },
    { id: 't5', text: 'Keep unknown laptops off the network until they pass a health check', answer: 'NAC' },
    { id: 't6', text: 'Put unpatched devices into a quarantine VLAN', answer: 'NAC' },
    { id: 't7', text: 'Record process activity on laptops and isolate an infected one', answer: 'EDR' },
    { id: 't8', text: 'Spot PowerShell launching from a Word macro on a PC', answer: 'EDR' },
    { id: 't9', text: 'Automatically block an IP and open a ticket when an alert fires', answer: 'SOAR' },
    { id: 't10', text: 'Run a playbook that disables an account after impossible travel', answer: 'SOAR' },
  ];

  const MATCH = [
    { id: 'm1', term: 'SPF', answer: 'DNS record listing servers allowed to send for a domain' },
    { id: 'm2', term: 'DKIM', answer: 'Signs outgoing mail; key published in DNS' },
    { id: 'm3', term: 'DMARC', answer: 'Policy for mail failing SPF/DKIM, plus reports' },
    { id: 'm4', term: 'IDS', answer: 'Detects and alerts on suspicious traffic' },
    { id: 'm5', term: 'IPS', answer: 'Inline: detects and blocks' },
    { id: 'm6', term: 'FIM', answer: 'Alerts when critical files change' },
    { id: 'm7', term: 'NetFlow', answer: 'Summaries of who talked to whom, how much' },
    { id: 'm8', term: 'SNMP trap', answer: 'A device pushes an alert to the manager' },
    { id: 'm9', term: 'Secure web gateway', answer: 'Filters users\' web traffic by URL and content' },
    { id: 'm10', term: 'Sandbox', answer: 'Runs suspicious files safely to watch what they do' },
  ];

  StudyData.add({
    id: 'security-operations',
    name: 'Monitoring & Security Tools',

    terms: [
      { term: 'SIEM', def: 'Security information and event management: collects, correlates and alerts on logs from across the organisation.' },
      { term: 'SOAR', def: 'Security orchestration, automation and response: runs playbooks that automate responses to alerts.' },
      { term: 'EDR', def: 'Endpoint detection and response: monitors endpoints in detail and lets analysts investigate and contain.' },
      { term: 'XDR', def: 'Extended detection and response: EDR-style correlation across endpoints, network, email and cloud.' },
      { term: 'IDS / IPS', def: 'Intrusion detection (alerts) / prevention (inline, blocks). Signature or anomaly based.' },
      { term: 'DLP', def: 'Data loss prevention: detects and blocks sensitive data leaving by email, web, USB or cloud.' },
      { term: 'NAC', def: 'Network access control: checks devices (identity, health) before letting them on the network.' },
      { term: 'SPF / DKIM / DMARC', def: 'DNS-based email authentication that stops domain spoofing.' },
      { term: 'File integrity monitoring', def: 'Watches important files and alerts when they change.' },
      { term: 'Agent vs agentless', def: 'Software installed on the host / monitoring through the network or APIs without installing anything.' },
      { term: 'SNMP', def: 'Simple Network Management Protocol: polls devices (UDP 161) and receives traps (UDP 162). Use v3.' },
      { term: 'NetFlow', def: 'Flow records summarising traffic: source, destination, ports, bytes, time.' },
      { term: 'Alert tuning', def: 'Adjusting rules to cut false positives without missing real attacks.' },
    ],

    learn: {
      view: 'cards',
      intro: 'You can\'t respond to what you can\'t see. These tools collect, detect, block and automate. Pick a card, or press Play.',
      groups: [
        { id: 'see', label: 'Seeing' },
        { id: 'detect', label: 'Detecting and blocking' },
        { id: 'email', label: 'Email' },
        { id: 'auto', label: 'Automating' },
      ],
      cards: [
        { id: 'logs', group: 'see', title: 'Log sources', summary: 'Every system can tell you something.', facts: { Sources: 'Firewall, application, endpoint, OS security, IPS/IDS, network, metadata, vulnerability scans, packet captures' }, text: 'Logs must be **centralised**, **time-synchronised** (NTP) and **protected**, or they can\'t be trusted.' },
        { id: 'siem', group: 'see', title: 'SIEM', summary: 'Collect, correlate, alert, report.', text: 'Turns millions of events into a few meaningful alerts: "5 failed logins, then a success, then a new admin account". Needs **tuning** to avoid alert fatigue. Also supports **retention** and reporting.' },
        { id: 'net', group: 'see', title: 'SNMP, NetFlow & packet capture', summary: 'Health, conversations and full content.', facts: { SNMP: 'Device health and counters', NetFlow: 'Who talked to whom', 'Packet capture': 'Everything, for deep analysis (Wireshark)' } },
        { id: 'edr', group: 'detect', title: 'EDR & XDR', summary: 'Behaviour on endpoints, and beyond.', text: 'Catches what antivirus misses by watching behaviour; can **isolate** a host with one click. XDR correlates across more sources.' },
        { id: 'ids', group: 'detect', title: 'IDS & IPS', summary: 'Signatures and anomalies.', facts: { Signature: 'Matches known attack patterns; misses new ones', Anomaly: 'Flags differences from a baseline; more false positives', Placement: 'IDS via tap or mirror; IPS inline' } },
        { id: 'dlp', group: 'detect', title: 'DLP', summary: 'Stop sensitive data leaving.', text: 'Looks for patterns (card numbers, ID numbers) and labels on endpoints, email, web and cloud, then blocks, warns or logs.' },
        { id: 'nac', group: 'detect', title: 'NAC', summary: 'Check devices before they connect.', text: 'Uses **802.1X** and posture checks (patched? antivirus running?). Non-compliant devices go to a remediation VLAN. Agents can be **persistent** or **dissolvable**.' },
        { id: 'web', group: 'detect', title: 'Web filtering & gateways', summary: 'Control where users browse.', facts: { Methods: 'URL categories, reputation, block lists, content inspection', Deployment: 'Agent-based, proxy, secure web gateway, DNS filtering' } },
        { id: 'fim', group: 'detect', title: 'File integrity monitoring', summary: 'Know when key files change.', text: 'Hashes system files and configs and alerts on change: a sign of tampering or an unauthorised update.' },
        { id: 'spf', group: 'email', title: 'SPF, DKIM, DMARC', summary: 'Proving mail really came from your domain.', facts: { SPF: 'Which servers may send for the domain (TXT record)', DKIM: 'A signature on each message, verified with a DNS public key', DMARC: 'What to do on failure (none, quarantine, reject), and reports' }, text: 'An **email gateway** adds spam, malware and link scanning. See [social engineering](#social-engineering).' },
        { id: 'soar', group: 'auto', title: 'SOAR & automation', summary: 'Let scripts do the repetitive work.', text: 'Playbooks enrich alerts, block indicators, disable accounts, open tickets and provision users. Benefits: speed, consistency, staff freed up. Risks: complexity, cost, and a single point of failure if a bad rule runs everywhere.' },
        { id: 'scan', group: 'auto', title: 'Benchmarks & scanning', summary: 'Checking configuration continuously.', text: 'SCAP-based tools compare systems against benchmarks and report drift automatically.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'tool', label: 'Pick the tool', type: 'sort', intro: 'SIEM, DLP, NAC, EDR or SOAR? 10 rounds.' },
        { id: 'match', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: TOOLS,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['SIEM', 'DLP', 'NAC', 'EDR', 'SOAR'],
        question: 'Which tool?', noun: 'jobs',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ SIEM: 'Central log collection and correlation.', DLP: 'Stopping sensitive data from leaving.', NAC: 'Controlling which devices may join the network.', EDR: 'Detailed monitoring and response on endpoints.', SOAR: 'Automating responses with playbooks.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'secops', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which tool correlates logs from many sources to detect attacks?', choices: ['SIEM', 'DLP', 'NAC', 'UTM'], answer: 0, explain: 'Security information and event management.' },
        { q: 'Which tool runs automated playbooks in response to alerts?', choices: ['SOAR', 'SIEM', 'IDS', 'MDM'], answer: 0, explain: 'Orchestration, automation and response.' },
        { q: 'Which email record lists the servers allowed to send mail for a domain?', choices: ['SPF', 'DKIM', 'DMARC', 'MX'], answer: 0, explain: 'A TXT record in DNS.' },
        { q: 'Which adds a cryptographic signature to outgoing email?', choices: ['DKIM', 'SPF', 'DMARC', 'S/MIME only'], answer: 0, explain: 'Receivers verify it with the public key in DNS.' },
        { q: 'Which tells receiving servers to reject mail that fails SPF and DKIM checks?', choices: ['DMARC', 'SPF', 'DKIM', 'STARTTLS'], answer: 0, explain: 'A policy of p=reject.' },
        { q: 'An IDS alerts on a new attack only because traffic differs from normal. What detection method is this?', choices: ['Anomaly-based', 'Signature-based', 'Heuristic hashing', 'Allow listing'], answer: 0, explain: 'It compares against a baseline.' },
        { q: 'What is the main difference between an IDS and an IPS?', choices: ['An IPS sits inline and can block', 'An IDS encrypts traffic', 'An IPS only logs', 'There is none'], answer: 0, explain: 'An IDS only alerts.' },
        { q: 'Which tool blocks an employee uploading customer data to personal cloud storage?', choices: ['DLP', 'NAC', 'SIEM', 'IDS'], answer: 0, explain: 'Data loss prevention inspects outgoing data.' },
        { q: 'A visitor\'s laptop is put in a guest VLAN until it passes checks. Which tool does this?', choices: ['NAC', 'DLP', 'SOAR', 'EDR'], answer: 0, explain: 'Network access control with posture checks.' },
        { q: 'Which tool alerts when /etc/passwd or system32 files change?', choices: ['File integrity monitoring', 'NetFlow', 'DLP', 'SNMP'], answer: 0, explain: 'FIM compares hashes.' },
        { q: 'Why must logs from different systems use NTP?', choices: ['So events can be correlated in the right order', 'To encrypt them', 'To compress them', 'To delete them faster'], answer: 0, explain: 'Clock drift breaks timelines.' },
        { q: 'Analysts ignore alerts because there are too many false positives. What is needed?', choices: ['Alert tuning', 'More alerts', 'Turning off the SIEM', 'A new firewall'], answer: 0, explain: 'Tune rules to reduce noise.' },
        { q: 'Which provides flow data on who talked to whom and how much, without full packets?', choices: ['NetFlow', 'Packet capture', 'SNMP traps', 'Syslog'], answer: 0, explain: 'Metadata about conversations.' },
        { q: 'Which UDP port receives SNMP traps?', choices: ['162', '161', '514', '69'], answer: 0, explain: 'Polling uses 161; traps go to 162.' },
        { q: 'A tool can isolate an infected laptop from the network with one click. What is it?', choices: ['EDR', 'SIEM', 'DLP', 'WAF'], answer: 0, explain: 'Endpoint detection and response.' },
        { q: 'A suspicious attachment is opened in an isolated environment to watch its behaviour. What is this?', choices: ['Sandboxing', 'Tokenization', 'Steganography', 'Geofencing'], answer: 0, explain: 'Safe detonation.' },
        { q: 'What is a risk of heavy security automation?', choices: ['A bad rule can cause widespread disruption quickly', 'It is always slower', 'It removes all logs', 'It can\'t be audited'], answer: 0, explain: 'Test playbooks and keep human oversight.' },
      ],
    },
  });
})();
