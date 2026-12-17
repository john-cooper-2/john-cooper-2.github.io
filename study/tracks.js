// study/tracks.js
// The exam tracks: each CompTIA exam laid out the way CompTIA lays it out, as domains (with their share
// of the exam) holding numbered objectives. The titles are CompTIA's own objective titles; what each
// objective covers is written up in study/data/track-<id>.js, loaded the first time it's opened.
//
// Each track:
//   id        used in addresses (study.html#secplus-801/1.1) and in topics' obj tags (topics.js)
//   exam      the STUDY_EXAMS id it belongs to, so topics tagged for the exam still match
//   name, code, version   e.g. 'Security+', 'SY0-801', 'V8'
//   note      optional: shown under the track's name (which version is current, and so on)
//   samples   optional: CompTIA's official sample questions page, linked from the practice page
//   kind      'course' for a track with no exam (Cloud Essentials): topic areas instead of weighted
//             domains, and no mock exam
//   domains   [{ n: '1.0', name, weight (percent of the exam), objectives: [[number, title], ...] }]
window.STUDY_TRACKS = [
  {
    id: 'aplus-1201', exam: 'aplus', name: 'A+ Core 1', code: '220-1201', version: 'V15',
    samples: 'https://www.comptia.org/en-us/certifications/a/core-1-v15/practice-questions/',
    domains: [
      { n: '1.0', name: 'Mobile Devices', weight: 13, objectives: [
        ['1.1', 'Given a scenario, monitor mobile device hardware and use appropriate replacement techniques'],
        ['1.2', 'Compare and contrast accessories and connectivity options for mobile devices'],
        ['1.3', 'Given a scenario, configure basic mobile device network connectivity and provide application support'],
      ] },
      { n: '2.0', name: 'Networking', weight: 23, objectives: [
        ['2.1', 'Compare and contrast Transmission Control Protocol (TCP) and User Datagram Protocol (UDP) ports, protocols, and their purposes'],
        ['2.2', 'Explain wireless networking technologies'],
        ['2.3', 'Summarize services provided by networked hosts'],
        ['2.4', 'Explain common network configuration concepts'],
        ['2.5', 'Compare and contrast common networking hardware devices'],
        ['2.6', 'Given a scenario, configure basic wired/wireless small office/home office (SOHO) networks'],
        ['2.7', 'Compare and contrast internet connection types, network types, and their characteristics'],
        ['2.8', 'Explain networking tools and their purposes'],
      ] },
      { n: '3.0', name: 'Hardware', weight: 25, objectives: [
        ['3.1', 'Compare and contrast display components and attributes'],
        ['3.2', 'Summarize basic cable types and their connectors, features, and purposes'],
        ['3.3', 'Compare and contrast RAM characteristics'],
        ['3.4', 'Compare and contrast storage devices'],
        ['3.5', 'Given a scenario, install and configure motherboards, central processing units (CPUs), and add-on cards'],
        ['3.6', 'Given a scenario, install the appropriate power supply'],
        ['3.7', 'Given a scenario, deploy and configure multifunction devices/printers and settings'],
        ['3.8', 'Given a scenario, perform appropriate printer maintenance'],
      ] },
      { n: '4.0', name: 'Virtualization and Cloud Computing', weight: 11, objectives: [
        ['4.1', 'Explain virtualization concepts'],
        ['4.2', 'Summarize cloud computing concepts'],
      ] },
      { n: '5.0', name: 'Hardware and Network Troubleshooting', weight: 28, objectives: [
        ['5.1', 'Given a scenario, troubleshoot motherboards, RAM, CPUs, and power'],
        ['5.2', 'Given a scenario, troubleshoot drive and RAID issues'],
        ['5.3', 'Given a scenario, troubleshoot video, projector, and display issues'],
        ['5.4', 'Given a scenario, troubleshoot common mobile device issues'],
        ['5.5', 'Given a scenario, troubleshoot network issues'],
        ['5.6', 'Given a scenario, troubleshoot printer issues'],
      ] },
    ],
  },
  {
    id: 'aplus-1202', exam: 'aplus', name: 'A+ Core 2', code: '220-1202', version: 'V15',
    samples: 'https://www.comptia.org/en-us/certifications/a/core-2-v15/practice-questions/',
    domains: [
      { n: '1.0', name: 'Operating Systems', weight: 28, objectives: [
        ['1.1', 'Explain common operating system (OS) types and their purposes'],
        ['1.2', 'Given a scenario, perform OS installations and upgrades in a diverse environment'],
        ['1.3', 'Compare and contrast basic features of Microsoft Windows editions'],
        ['1.4', 'Given a scenario, use Microsoft Windows operating system features and tools'],
        ['1.5', 'Given a scenario, use the appropriate Microsoft command-line tools'],
        ['1.6', 'Given a scenario, configure Microsoft Windows settings'],
        ['1.7', 'Given a scenario, configure Microsoft Windows networking features on a client/desktop'],
        ['1.8', 'Explain common features and tools of the macOS/desktop operating system'],
        ['1.9', 'Identify common features and tools of the Linux client/desktop operating system'],
        ['1.10', 'Given a scenario, install applications according to requirements'],
        ['1.11', 'Given a scenario, install and configure cloud-based productivity tools'],
      ] },
      { n: '2.0', name: 'Security', weight: 28, objectives: [
        ['2.1', 'Summarize various security measures and their purposes'],
        ['2.2', 'Given a scenario, configure and apply basic Microsoft Windows OS security settings'],
        ['2.3', 'Compare and contrast wireless security protocols and authentication methods'],
        ['2.4', 'Summarize types of malware and tools/methods for detection, removal, and prevention'],
        ['2.5', 'Compare and contrast common social engineering attacks, threats, and vulnerabilities'],
        ['2.6', 'Given a scenario, implement procedures for basic small office/home office (SOHO) malware removal'],
        ['2.7', 'Given a scenario, apply workstation security options and hardening techniques'],
        ['2.8', 'Given a scenario, apply common methods for securing mobile devices'],
        ['2.9', 'Compare and contrast common data destruction and disposal methods'],
        ['2.10', 'Given a scenario, apply security settings on SOHO wireless and wired networks'],
        ['2.11', 'Given a scenario, configure relevant security settings in a browser'],
      ] },
      { n: '3.0', name: 'Software Troubleshooting', weight: 23, objectives: [
        ['3.1', 'Given a scenario, troubleshoot common Windows OS issues'],
        ['3.2', 'Given a scenario, troubleshoot common mobile OS and application issues'],
        ['3.3', 'Given a scenario, troubleshoot common mobile OS and application security issues'],
        ['3.4', 'Given a scenario, troubleshoot common personal computer (PC) security issues'],
      ] },
      { n: '4.0', name: 'Operational Procedures', weight: 21, objectives: [
        ['4.1', 'Given a scenario, implement best practices associated with documentation and support systems information management'],
        ['4.2', 'Given a scenario, apply change management procedures'],
        ['4.3', 'Given a scenario, implement workstation backup and recovery methods'],
        ['4.4', 'Given a scenario, use common safety procedures'],
        ['4.5', 'Summarize environmental impacts and local environment controls'],
        ['4.6', 'Explain the importance of prohibited content/activity and privacy, licensing, and policy concepts'],
        ['4.7', 'Given a scenario, use proper communication techniques and professionalism'],
        ['4.8', 'Explain the basics of scripting'],
        ['4.9', 'Given a scenario, use remote access technologies'],
        ['4.10', 'Explain basic concepts related to artificial intelligence (AI)'],
      ] },
    ],
  },
  {
    id: 'netplus-009', exam: 'netplus', name: 'Network+', code: 'N10-009', version: 'V9',
    samples: 'https://www.comptia.org/en-us/certifications/network/practice-questions/',
    domains: [
      { n: '1.0', name: 'Networking Concepts', weight: 23, objectives: [
        ['1.1', 'Explain concepts related to the Open Systems Interconnection (OSI) reference model'],
        ['1.2', 'Compare and contrast networking appliances, applications, and functions'],
        ['1.3', 'Summarize cloud concepts and connectivity options'],
        ['1.4', 'Explain common networking ports, protocols, services, and traffic types'],
        ['1.5', 'Compare and contrast transmission media and transceivers'],
        ['1.6', 'Compare and contrast network topologies, architectures, and types'],
        ['1.7', 'Given a scenario, use appropriate IPv4 network addressing'],
        ['1.8', 'Summarize evolving use cases for modern network environments'],
      ] },
      { n: '2.0', name: 'Network Implementation', weight: 20, objectives: [
        ['2.1', 'Explain characteristics of routing technologies'],
        ['2.2', 'Given a scenario, configure switching technologies and features'],
        ['2.3', 'Given a scenario, select and configure wireless devices and technologies'],
        ['2.4', 'Explain important factors of physical installations'],
      ] },
      { n: '3.0', name: 'Network Operations', weight: 19, objectives: [
        ['3.1', 'Explain the purpose of organizational processes and procedures'],
        ['3.2', 'Given a scenario, use network monitoring technologies'],
        ['3.3', 'Explain disaster recovery (DR) concepts'],
        ['3.4', 'Given a scenario, implement IPv4 and IPv6 network services'],
        ['3.5', 'Compare and contrast network access and management methods'],
      ] },
      { n: '4.0', name: 'Network Security', weight: 14, objectives: [
        ['4.1', 'Explain the importance of basic network security concepts'],
        ['4.2', 'Summarize various types of attacks and their impact to the network'],
        ['4.3', 'Given a scenario, apply network security features, defense techniques, and solutions'],
      ] },
      { n: '5.0', name: 'Network Troubleshooting', weight: 24, objectives: [
        ['5.1', 'Explain the troubleshooting methodology'],
        ['5.2', 'Given a scenario, troubleshoot common cabling and physical interface issues'],
        ['5.3', 'Given a scenario, troubleshoot common issues with network services'],
        ['5.4', 'Given a scenario, troubleshoot common performance issues'],
        ['5.5', 'Given a scenario, use the appropriate tool or protocol to solve networking issues'],
      ] },
    ],
  },
  {
    id: 'secplus-801', exam: 'secplus', name: 'Security+', code: 'SY0-801', version: 'V8',
    note: 'Current version, launched November 2026',
    domains: [
      { n: '1.0', name: 'General Security Concepts', weight: 16, objectives: [
        ['1.1', 'Explain security concepts and controls'],
        ['1.2', 'Given a scenario, demonstrate the impact of change management processes on security'],
        ['1.3', 'Explain the importance of using appropriate cryptographic solutions'],
      ] },
      { n: '2.0', name: 'Threats, Vulnerabilities, and Attacks', weight: 24, objectives: [
        ['2.1', 'Explain characteristics of threats and vulnerabilities'],
        ['2.2', 'Describe common threat actors and motivations'],
        ['2.3', 'Describe threat vectors and sources'],
        ['2.4', 'Explain types of vulnerabilities and attack surfaces'],
        ['2.5', 'Given a scenario, analyze indicators of malicious activity'],
        ['2.6', 'Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage'],
      ] },
      { n: '3.0', name: 'Security Architecture', weight: 19, objectives: [
        ['3.1', 'Compare and contrast security implications of different architecture models'],
        ['3.2', 'Given a scenario, manage the security architecture to best protect the infrastructure'],
        ['3.3', 'Summarize concepts and strategies used to protect data'],
        ['3.4', 'Explain the importance of resilience and recovery in security architecture'],
      ] },
      { n: '4.0', name: 'Security Operations', weight: 27, objectives: [
        ['4.1', 'Given a scenario, apply mitigating controls, techniques, and solutions to secure the environment'],
        ['4.2', 'Explain the security implications of proper hardware, software, and data asset management'],
        ['4.3', 'Given a scenario, perform tasks associated with vulnerability management'],
        ['4.4', 'Explain security alerting and monitoring concepts and tools'],
        ['4.5', 'Given a scenario, apply concepts related to identity and access management'],
        ['4.6', 'Given a scenario, apply automation and orchestration solutions to secure operations'],
        ['4.7', 'Summarize concepts associated with incident response activities'],
        ['4.8', 'Given a scenario, use data, artifacts and sources to support a security investigation'],
      ] },
      { n: '5.0', name: 'Security Program Management and Oversight', weight: 14, objectives: [
        ['5.1', 'Explain the importance of governance, risk, and compliance artifacts'],
        ['5.2', 'Explain the impact of risk management processes on the security of the organization'],
        ['5.3', 'Explain the assessment and management processes associated with third-party risk'],
        ['5.4', 'Summarize elements of effective security compliance'],
        ['5.5', 'Explain concepts associated with audit and assessment activities'],
        ['5.6', 'Given a scenario, apply security awareness concepts to improve organizational security'],
      ] },
    ],
  },
  {
    id: 'secplus-701', exam: 'secplus', name: 'Security+', code: 'SY0-701', version: 'V7',
    samples: 'https://www.comptia.org/en-us/certifications/security/v7/practice-questions/',
    note: 'Retiring version',
    domains: [
      { n: '1.0', name: 'General Security Concepts', weight: 12, objectives: [
        ['1.1', 'Compare and contrast various types of security controls'],
        ['1.2', 'Summarize fundamental security concepts'],
        ['1.3', 'Explain the importance of change management processes and the impact to security'],
        ['1.4', 'Explain the importance of using appropriate cryptographic solutions'],
      ] },
      { n: '2.0', name: 'Threats, Vulnerabilities, and Mitigations', weight: 22, objectives: [
        ['2.1', 'Compare and contrast common threat actors and motivations'],
        ['2.2', 'Explain common threat vectors and attack surfaces'],
        ['2.3', 'Explain various types of vulnerabilities'],
        ['2.4', 'Given a scenario, analyze indicators of malicious activity'],
        ['2.5', 'Explain the purpose of mitigation techniques used to secure the enterprise'],
      ] },
      { n: '3.0', name: 'Security Architecture', weight: 18, objectives: [
        ['3.1', 'Compare and contrast security implications of different architecture models'],
        ['3.2', 'Given a scenario, apply security principles to secure enterprise infrastructure'],
        ['3.3', 'Compare and contrast concepts and strategies to protect data'],
        ['3.4', 'Explain the importance of resilience and recovery in security architecture'],
      ] },
      { n: '4.0', name: 'Security Operations', weight: 28, objectives: [
        ['4.1', 'Given a scenario, apply common security techniques to computing resources'],
        ['4.2', 'Explain the security implications of proper hardware, software, and data asset management'],
        ['4.3', 'Explain various activities associated with vulnerability management'],
        ['4.4', 'Explain security alerting and monitoring concepts and tools'],
        ['4.5', 'Given a scenario, modify enterprise capabilities to enhance security'],
        ['4.6', 'Given a scenario, implement and maintain identity and access management'],
        ['4.7', 'Explain the importance of automation and orchestration related to secure operations'],
        ['4.8', 'Explain appropriate incident response activities'],
        ['4.9', 'Given a scenario, use data sources to support an investigation'],
      ] },
      { n: '5.0', name: 'Security Program Management and Oversight', weight: 20, objectives: [
        ['5.1', 'Summarize elements of effective security governance'],
        ['5.2', 'Explain elements of the risk management process'],
        ['5.3', 'Explain the processes associated with third-party risk assessment and management'],
        ['5.4', 'Summarize elements of effective security compliance'],
        ['5.5', 'Explain types and purposes of audits and assessments'],
        ['5.6', 'Given a scenario, implement security awareness practices'],
      ] },
    ],
  },
  {
    id: 'cloudplus-004', exam: 'cloudplus', name: 'Cloud+', code: 'CV0-004', version: 'V4',
    domains: [
      { n: '1.0', name: 'Cloud Architecture', weight: 23, objectives: [
        ['1.1', 'Given a scenario, use the appropriate cloud service model'],
        ['1.2', 'Explain concepts related to service availability'],
        ['1.3', 'Explain cloud networking concepts'],
        ['1.4', 'Compare and contrast storage resources and technologies'],
        ['1.5', 'Explain the purpose of cloud-native design concepts'],
        ['1.6', 'Compare and contrast containerization concepts'],
        ['1.7', 'Compare and contrast virtualization concepts'],
        ['1.8', 'Summarize cost considerations related to cloud usage'],
        ['1.9', 'Explain the importance of database concepts'],
        ['1.10', 'Compare and contrast methods for optimizing workloads using cloud resources'],
        ['1.11', 'Identify evolving technologies in the cloud'],
      ] },
      { n: '2.0', name: 'Deployment', weight: 19, objectives: [
        ['2.1', 'Compare and contrast cloud deployment models'],
        ['2.2', 'Given a scenario, implement appropriate deployment strategies'],
        ['2.3', 'Summarize aspects of cloud migration'],
        ['2.4', 'Given a scenario, use code to deploy and configure cloud resources'],
        ['2.5', 'Given a set of requirements, provision the appropriate cloud resources'],
      ] },
      { n: '3.0', name: 'Operations', weight: 17, objectives: [
        ['3.1', 'Given a scenario, configure appropriate resources to achieve observability'],
        ['3.2', 'Given a scenario, configure appropriate scaling approaches'],
        ['3.3', 'Given a scenario, use appropriate backup and recovery methods'],
        ['3.4', 'Given a scenario, manage the life cycle of cloud resources'],
      ] },
      { n: '4.0', name: 'Security', weight: 19, objectives: [
        ['4.1', 'Explain vulnerability management concepts'],
        ['4.2', 'Compare and contrast aspects of compliance and regulation'],
        ['4.3', 'Given a scenario, implement identity and access management'],
        ['4.4', 'Given a scenario, apply security best practices'],
        ['4.5', 'Given a scenario, apply security controls in the cloud'],
        ['4.6', 'Given a scenario, monitor suspicious activities to identify common attacks'],
      ] },
      { n: '5.0', name: 'DevOps Fundamentals', weight: 10, objectives: [
        ['5.1', 'Explain source control concepts'],
        ['5.2', 'Explain concepts related to continuous integration/continuous deployment (CI/CD) pipelines'],
        ['5.3', 'Explain concepts related to integration of systems'],
        ['5.4', 'Explain the importance of tools used in DevOps environments'],
      ] },
      { n: '6.0', name: 'Troubleshooting', weight: 12, objectives: [
        ['6.1', 'Given a scenario, troubleshoot deployment issues'],
        ['6.2', 'Given a scenario, troubleshoot network issues'],
        ['6.3', 'Given a scenario, troubleshoot security issues'],
      ] },
    ],
  },
  {
    id: 'cloud-essentials', exam: 'cloudessentials', name: 'Cloud Essentials', code: 'V3', version: 'V3', kind: 'course',
    note: 'A course with a CompCert competency certificate, not an exam. The CLO-002 exam retired on September 25, 2025.',
    domains: [
      { n: '1', name: 'Cloud concepts', objectives: [['1', 'Cloud concepts']] },
      { n: '2', name: 'Cloud business principles', objectives: [['2', 'Cloud business principles']] },
      { n: '3', name: 'Cloud design and migration', objectives: [['3', 'Cloud design and migration']] },
      { n: '4', name: 'Operating in the cloud', objectives: [['4', 'Operating in the cloud']] },
      { n: '5', name: 'Cloud governance and compliance', objectives: [['5', 'Cloud governance and compliance']] },
      { n: '6', name: 'Future trends and innovations', objectives: [['6', 'Future trends and innovations']] },
    ],
  },
];
