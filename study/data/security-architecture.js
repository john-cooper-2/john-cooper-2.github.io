// study/data/security-architecture.js
// Secure architecture: cloud models and shared responsibility, IaC, serverless, microservices,
// segmentation, SDN, ICS/SCADA, IoT, embedded/RTOS, network appliances and placement, SASE/SD-WAN.
// Learn mode is 'cards'. Practice: a responsibility sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const RESP = [
    { id: 'r1', text: 'Patching the guest OS on an IaaS virtual machine', answer: 'Customer' },
    { id: 'r2', text: 'Configuring who can access an S3-style storage bucket', answer: 'Customer' },
    { id: 'r3', text: 'Managing user accounts and MFA in a SaaS app', answer: 'Customer' },
    { id: 'r4', text: 'Classifying and protecting the data you store', answer: 'Customer' },
    { id: 'r5', text: 'Physical security of the data centre', answer: 'Provider' },
    { id: 'r6', text: 'The hypervisor running customers\' VMs', answer: 'Provider' },
    { id: 'r7', text: 'Patching the application in a SaaS product', answer: 'Provider' },
    { id: 'r8', text: 'Replacing failed disks in the provider\'s servers', answer: 'Provider' },
  ];

  const MATCH = [
    { id: 'm1', term: 'IaaS', answer: 'Rent VMs, storage and networks; you manage the OS up' },
    { id: 'm2', term: 'PaaS', answer: 'A platform to deploy code; provider runs the OS' },
    { id: 'm3', term: 'SaaS', answer: 'Finished software over the web, like webmail' },
    { id: 'm4', term: 'Infrastructure as code', answer: 'Servers and networks defined in version-controlled files' },
    { id: 'm5', term: 'Serverless', answer: 'Functions run on demand with no servers to manage' },
    { id: 'm6', term: 'Microservices', answer: 'An app split into small independent services' },
    { id: 'm7', term: 'SDN', answer: 'Network control plane separated and centrally programmed' },
    { id: 'm8', term: 'SASE', answer: 'Cloud-delivered networking and security (SD-WAN + SSE)' },
    { id: 'm9', term: 'ICS / SCADA', answer: 'Systems controlling industrial and utility equipment' },
    { id: 'm10', term: 'Air gap', answer: 'Physically separated from all other networks' },
  ];

  StudyData.add({
    id: 'security-architecture',
    name: 'Secure Architecture & Cloud',

    terms: [
      { term: 'Shared responsibility model', def: 'The split of security duties between cloud provider and customer, which changes with IaaS, PaaS and SaaS.' },
      { term: 'Hybrid cloud', def: 'A mix of on-premises and public cloud, or of several clouds, working together.' },
      { term: 'Infrastructure as code (IaC)', def: 'Defining infrastructure in files (Terraform, CloudFormation), so it is repeatable and reviewable.' },
      { term: 'Serverless', def: 'Running functions without managing servers; the provider handles scaling and the OS.' },
      { term: 'Containerization', def: 'Packaging an app with its dependencies to run isolated on a shared kernel (Docker).' },
      { term: 'Virtualization', def: 'Running multiple VMs on one host through a hypervisor. VM escape is the key risk.' },
      { term: 'Segmentation', def: 'Dividing networks into zones (VLANs, subnets, microsegments) to limit movement.' },
      { term: 'Screened subnet', def: 'A network zone for public-facing servers between the internet and the internal LAN. Formerly the DMZ.' },
      { term: 'Jump server', def: 'A hardened host admins connect through to reach sensitive systems.' },
      { term: 'SD-WAN', def: 'Software-defined WAN: steering branch traffic over several links by policy.' },
      { term: 'SASE', def: 'Secure access service edge: SD-WAN combined with cloud security services (SWG, CASB, ZTNA, FWaaS).' },
      { term: 'RTOS', def: 'Real-time operating system for embedded devices that must respond within strict time limits.' },
      { term: 'Fail-open / fail-closed', def: 'Whether a security device lets traffic through or blocks it when it fails.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Where systems run and how they are joined shapes how they can be attacked. Pick a card, or press Play.',
      groups: [
        { id: 'cloud', label: 'Cloud' },
        { id: 'net', label: 'Network design' },
        { id: 'special', label: 'Special systems' },
        { id: 'choose', label: 'Choosing an architecture' },
      ],
      cards: [
        { id: 'models', group: 'cloud', title: 'IaaS, PaaS, SaaS', summary: 'How much the provider runs for you.', facts: { IaaS: 'You: OS, apps, data. Provider: hardware, hypervisor', PaaS: 'You: code and data. Provider: OS and runtime', SaaS: 'You: data, users, settings. Provider: the rest' } },
        { id: 'shared', group: 'cloud', title: 'Shared responsibility', summary: 'The provider secures the cloud; you secure what you put in it.', warn: 'Most cloud breaches are customer misconfigurations: public storage buckets, weak identity, exposed keys.' },
        { id: 'deploy', group: 'cloud', title: 'Public, private, hybrid, community', summary: 'Who shares the infrastructure.', text: 'Hybrid and multi-cloud add complexity: consistent identity, logging and policy across providers matter.' },
        { id: 'iac', group: 'cloud', title: 'Infrastructure as code', summary: 'Infrastructure defined in reviewed files.', text: 'Repeatable, version-controlled and testable. Scan templates for misconfigurations before deployment, and keep secrets out of the files.' },
        { id: 'server', group: 'cloud', title: 'Serverless, containers & microservices', summary: 'Smaller pieces, new risks.', text: 'Less OS to patch, but many more APIs, identities and dependencies to secure. Container images should be minimal and scanned.' },
        { id: 'seg', group: 'net', title: 'Segmentation & zones', summary: 'Separate by trust and function.', facts: { 'Screened subnet': 'Public servers, isolated from the LAN', Microsegmentation: 'Rules between individual workloads', 'Air gap': 'No network connection at all' } },
        { id: 'place', group: 'net', title: 'Device placement', summary: 'Where firewalls, IPS, proxies and jump servers go.', facts: { Inline: 'IPS, firewall: traffic passes through, can block', 'Tap / monitor': 'IDS: sees a copy, can only alert', 'Jump server': 'Single hardened entry for admins', Proxy: 'Forward (users out) or reverse (into web servers)' } },
        { id: 'fail', group: 'net', title: 'Fail-open vs fail-closed', summary: 'What happens when a security device dies.', text: '**Fail-closed** blocks everything: secure, but an outage. **Fail-open** passes traffic: available, but unprotected. Choose per device.' },
        { id: 'sdn', group: 'net', title: 'SDN, SD-WAN & SASE', summary: 'Networks controlled by software and delivered from the cloud.', text: '**SDN** separates the control plane from the data plane. **SD-WAN** links branches over cheap internet with policy. **SASE** adds cloud security (SWG, CASB, ZTNA) near the user.' },
        { id: 'ics', group: 'special', title: 'ICS / SCADA', summary: 'Systems that run physical processes.', text: 'Power, water and factories. Often old, hard to patch and safety-critical, so they rely on **segmentation** and monitoring.' },
        { id: 'iot', group: 'special', title: 'IoT & embedded', summary: 'Small devices, weak defaults.', text: 'Cameras, sensors and smart devices often ship with default passwords and stop getting updates. Put them on their own segment. Embedded systems with an **RTOS** have little room for security software.' },
        { id: 'choose', group: 'choose', title: 'Considerations', summary: 'Every architecture trades these off.', facts: { List: 'Availability, resilience, cost, responsiveness, scalability, ease of deployment, risk transference, ease of recovery, patch availability, inability to patch, power, compute' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'resp', label: 'Whose job?', type: 'sort', intro: 'Provider or customer? 8 rounds.' },
        { id: 'match', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: RESP,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Customer', 'Provider'],
        question: 'Whose responsibility?', noun: 'duties',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Customer' ? 'Customers always own their data, identities and configuration, plus whatever the service model leaves to them.' : 'Providers own the physical layer and the parts of the stack they run for you.'),
      },
      match: { roundSize: [6, 8], modes: [{ id: 'arch', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'In IaaS, who is responsible for patching the virtual machine\'s operating system?', choices: ['The customer', 'The provider', 'Both equally', 'Nobody'], answer: 0, explain: 'IaaS hands you the OS.' },
        { q: 'In every cloud model, which is always the customer\'s responsibility?', choices: ['Their data and who can access it', 'The physical data centre', 'The hypervisor', 'Network cabling'], answer: 0, explain: 'Data and identity stay with the customer.' },
        { q: 'Webmail used through a browser is which service model?', choices: ['SaaS', 'PaaS', 'IaaS', 'On-premises'], answer: 0, explain: 'Finished software delivered over the web.' },
        { q: 'Which approach lets infrastructure be version-controlled and reviewed like code?', choices: ['Infrastructure as code', 'Serverless', 'Air gapping', 'Virtualization'], answer: 0, explain: 'Templates are stored and reviewed in source control.' },
        { q: 'A web server should be reachable from the internet but not give access to the internal LAN. Where should it go?', choices: ['A screened subnet', 'The internal LAN', 'An air-gapped network', 'The management VLAN'], answer: 0, explain: 'The screened subnet (DMZ) isolates public servers.' },
        { q: 'Admins must connect to sensitive servers only through one hardened, monitored host. What is it?', choices: ['A jump server', 'A proxy', 'A load balancer', 'A honeypot'], answer: 0, explain: 'Also called a bastion host.' },
        { q: 'Which device placement can block attacks rather than just alert?', choices: ['Inline (IPS)', 'Tap/monitor (IDS)', 'Port mirror', 'SPAN'], answer: 0, explain: 'Inline devices are in the traffic path.' },
        { q: 'A firewall fails and all traffic is blocked. What mode is it in?', choices: ['Fail-closed', 'Fail-open', 'Active/active', 'Transparent'], answer: 0, explain: 'Secure but unavailable.' },
        { q: 'Which architecture separates the network control plane from the data plane?', choices: ['SDN', 'VLAN', 'NAT', 'STP'], answer: 0, explain: 'Software-defined networking centralises control.' },
        { q: 'Which combines SD-WAN with cloud-delivered security services?', choices: ['SASE', 'SCADA', 'SIEM', 'SOAR'], answer: 0, explain: 'Secure access service edge.' },
        { q: 'Industrial controllers can\'t be patched. What is the most important control?', choices: ['Network segmentation and isolation', 'Antivirus on each controller', 'Daily reboots', 'Longer passwords'], answer: 0, explain: 'Limit who and what can reach them.' },
        { q: 'A breach exposes files from a cloud storage bucket left public. Whose failure is it in the shared responsibility model?', choices: ['The customer\'s', 'The provider\'s', 'The ISP\'s', 'The CA\'s'], answer: 0, explain: 'Access configuration belongs to the customer.' },
        { q: 'Which risk is specific to virtualization?', choices: ['VM escape', 'Tailgating', 'Bluejacking', 'Dumpster diving'], answer: 0, explain: 'Breaking out of a VM to the hypervisor or other VMs.' },
        { q: 'Which describes an air-gapped network?', choices: ['Physically isolated from other networks', 'Protected by a firewall', 'On its own VLAN', 'Using wireless only'], answer: 0, explain: 'No connection at all, so data moves by removable media.' },
        { q: 'IoT cameras should be placed…', choices: ['On their own network segment', 'On the same VLAN as servers', 'Directly on the internet', 'On the guest Wi-Fi with laptops'], answer: 0, explain: 'Isolation limits what a compromised device can reach.' },
        { q: 'Embedded devices with strict timing needs often run which kind of OS?', choices: ['RTOS', 'Desktop Linux', 'Windows Server', 'ChromeOS'], answer: 0, explain: 'Real-time operating systems respond within guaranteed limits.' },
      ],
    },
  });
})();
