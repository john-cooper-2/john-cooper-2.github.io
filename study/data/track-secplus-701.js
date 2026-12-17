// study/data/track-secplus-701.js
// CompTIA Security+ SY0-701 (V7), the retiring version.
// Most of V7 is the same material as V8, so each objective borrows the matching V8 write-ups and
// questions with "from" (app.js merges them in), then adds notes and questions for what only V7
// lists. The shape is described at the top of study/objectives.js.
(function () {
  const V8 = 'secplus-801';
  const from = (n, notes, questions) => ({ track: V8, n, notes, questions });

  StudyData.addTrack({
    id: 'secplus-701',
    objectives: {

      // ---------- 1.0 General Security Concepts ----------

      '1.1': {
        from: [from('1.1', ['Control categories (who or what carries it out)', 'Control types (what it does)'], ['801-1.1-a', '801-1.1-c', '801-1.1-e'])],
        caveats: ['V7 calls the deterring type **deterrent**. It\'s the same thing.'],
        questions: [
          {
            id: '701-1.1-a', type: 'single',
            stem: 'After a server is infected, an administrator restores it from last night\'s clean backup. Which control type is the backup acting as?',
            options: ['Detective', 'Corrective', 'Preventive', 'Directive'],
            answer: 'B',
            explanation: 'Restoring a system to a good state after an incident is corrective.',
            whyWrong: {
              A: 'Detective controls notice an incident; the infection was already found.',
              C: 'Preventive controls stop an incident happening; this one already happened.',
              D: 'Directive controls tell people what to do.',
            },
          },
          {
            id: '701-1.1-b', type: 'single',
            stem: 'A sign on the server room door reads "Authorized personnel only. All entries must be logged." Which control type is the sign?',
            options: ['Directive', 'Compensating', 'Corrective', 'Detective'],
            answer: 'A',
            explanation: 'The sign instructs people what they must do, which is directive.',
            whyWrong: {
              B: 'Nothing is being replaced by a substitute control.',
              C: 'The sign doesn\'t repair anything after an incident.',
              D: 'A sign can\'t detect anyone; the entry log would be detective.',
            },
          },
        ],
      },

      '1.2': {
        from: [
          from('1.1', ['CIA', 'AAA', 'Non-repudiation', 'Zero Trust and least privilege'], ['801-1.1-b', '801-1.1-d', '801-1.1-f']),
          from('4.1', ['Deception and disruption'], ['801-4.1-b']),
        ],
        notes: [
          {
            title: 'More on AAA',
            text: '**Authenticating people** uses passwords, tokens and biometrics; **authenticating systems** uses certificates, keys or 802.1X so a device proves what it is. **Authorization models** (RBAC, ABAC and so on) decide what each one can then do. A **gap analysis** compares the controls you have with the ones a framework says you should have.',
          },
          {
            title: 'Zero Trust: control plane and data plane',
            list: [
              'The **control plane** makes the decisions. The **policy engine** decides whether to grant access, using **policy-driven access control** and **adaptive identity** (context such as location, device and behaviour, not just a password). The **policy administrator** carries out that decision, setting up or tearing down the connection. **Threat scope reduction** limits what any one subject can reach.',
              'The **data plane** carries the traffic. A **subject or system** (the user or device) asks for a resource; the **policy enforcement point** sits in the path and allows or blocks the connection as the control plane decides. **Implicit trust zones** are the areas past the enforcement point; Zero Trust tries to keep them as small as possible.',
            ],
          },
          {
            title: 'Physical security',
            list: [
              '**Bollards** stop vehicles; **fencing** marks and protects the perimeter; **lighting** deters and helps cameras.',
              '**Access control vestibule** (mantrap): two doors, only one open at a time, so one person passes per badge.',
              '**Video surveillance**, **security guards** and **access badges** control and record who enters.',
              '**Sensors**: **infrared** detects body heat; **pressure** detects weight on a floor or mat; **microwave** and **ultrasonic** detect movement by sending out signals and measuring the reflections.',
            ],
          },
        ],
        questions: [
          {
            id: '701-1.2-c', type: 'pbq', kind: 'match',
            stem: 'Match each Zero Trust component to its job.',
            items: ['Decides whether a request should be granted', 'Sets up or tears down the session once a decision is made', 'Sits in the traffic path and allows or blocks the connection', 'Uses context such as device health and location to confirm identity'],
            choices: ['Policy engine', 'Policy administrator', 'Policy enforcement point', 'Adaptive identity'],
            answer: ['Policy engine', 'Policy administrator', 'Policy enforcement point', 'Adaptive identity'],
            explanation: 'The policy engine decides, the policy administrator acts on the decision, the enforcement point gates the traffic, and adaptive identity feeds context into the decision.',
          },
          {
            id: '701-1.2-a', type: 'single',
            stem: 'In a Zero Trust design, which component sits in the data path and allows or blocks a user\'s connection based on the decision it receives?',
            options: ['Policy engine', 'Implicit trust zone', 'Policy administrator', 'Policy enforcement point'],
            answer: 'D',
            explanation: 'The policy enforcement point is on the data plane, between the subject and the resource, and enforces the decision.',
            whyWrong: {
              A: 'The policy engine makes the decision on the control plane; it doesn\'t sit in the traffic path.',
              B: 'An implicit trust zone is the area behind the enforcement point, not a component.',
              C: 'The policy administrator relays the decision and sets up the session, but isn\'t the gate in the data path.',
            },
          },
          {
            id: '701-1.2-b', type: 'single',
            stem: 'A data center wants an alarm when someone walks across a raised floor tile at night, by detecting weight on the floor. Which sensor fits?',
            options: ['Infrared', 'Ultrasonic', 'Pressure', 'Microwave'],
            answer: 'C',
            explanation: 'Pressure sensors detect weight applied to a surface.',
            whyWrong: {
              A: 'Infrared detects body heat, not weight.',
              B: 'Ultrasonic sensors detect movement using sound reflections.',
              D: 'Microwave sensors detect movement using radio reflections.',
            },
          },
        ],
      },

      '1.3': {
        from: [from('1.2')],
      },

      '1.4': {
        from: [from('1.3')],
        notes: [
          {
            title: 'Key stretching and blockchain',
            list: [
              '**Key stretching** runs a password through a slow function many times (PBKDF2, bcrypt, scrypt, Argon2), so each guess costs an attacker far more time.',
              '**Blockchain**: a chain of records where each block includes the hash of the one before, so changing an old record breaks every block after it. An **open public ledger** is a blockchain anyone can read and verify, as with Bitcoin.',
            ],
          },
        ],
        questions: [
          {
            id: '701-1.4-a', type: 'single',
            stem: 'A developer stores passwords using bcrypt with a high work factor, so each password check takes about 250 ms. What is the purpose of the slow function?',
            options: ['Producing a shorter hash', 'Removing the need for a salt', 'Key stretching to slow down guessing', 'Encrypting the password so it can be recovered'],
            answer: 'C',
            explanation: 'Making each hash slow to compute is key stretching. A user barely notices 250 ms, but an attacker trying billions of guesses is slowed enormously.',
            whyWrong: {
              A: 'The slowness has nothing to do with hash length.',
              B: 'bcrypt includes its own salt; stretching doesn\'t replace salting.',
              D: 'bcrypt is one-way; the password can\'t be recovered from it.',
            },
          },
        ],
      },

      // ---------- 2.0 Threats, Vulnerabilities, and Mitigations ----------

      '2.1': {
        from: [from('2.2')],
        notes: [
          {
            title: 'What V7 adds',
            text: 'V7 also lists **shadow IT** as a threat actor (staff who set up systems IT doesn\'t know about, creating risk without meaning to), and the motivations **data exfiltration**, **service disruption**, **blackmail**, **war**, **philosophical/political beliefs** and **disruption/chaos**.',
          },
        ],
      },

      '2.2': {
        from: [from('2.3', ['Messages, images and attachments', 'Endpoints and the supply chain', 'People, devices, places and signals'], ['801-2.3-a', '801-2.3-b', '801-2.3-d', '801-2.3-e', '801-2.3-f'])],
        notes: [
          {
            title: 'More vectors and surfaces in V7',
            list: [
              '**File-based** and **voice call** vectors; **removable devices**.',
              '**Vulnerable software**: **client-based** software (installed on each machine) versus **agentless** (nothing installed, accessed remotely), which affects how it can be attacked and patched.',
              '**Unsupported systems and applications**, **open service ports**, and **default credentials**.',
              '**Unsecure networks**: **wireless**, **wired** (an open port in a lobby), and **Bluetooth**.',
              '**Supply chain**: **managed service providers**, **vendors** and **suppliers**.',
            ],
          },
          {
            title: 'Human vectors in V7',
            list: [
              '**Phishing**, **vishing** and **smishing**: by email, voice and SMS.',
              '**Misinformation** is false information spread by mistake; **disinformation** is false information spread on purpose.',
              '**Impersonation** and **pretexting**: pretexting is the made-up story ("I\'m from IT and your mailbox is about to be deleted") that makes the impersonation believable.',
              '**Business email compromise**: using a real or lookalike executive or supplier account to request payments.',
              '**Watering hole**: compromising a site the targets visit.',
              '**Brand impersonation**: fake emails and sites dressed up as a well-known company.',
              '**Typosquatting**: registering a misspelled domain (`examp1e.com`) to catch people who mistype or don\'t look closely.',
            ],
          },
        ],
        questions: [
          {
            id: '701-2.2-a', type: 'single',
            stem: 'Employees receive a login link to `rnicrosoft-support.com`, where "rn" looks like "m" at a glance. Which technique is the attacker using?',
            options: ['Bluesnarfing', 'Watering hole', 'Pretexting', 'Typosquatting'],
            answer: 'D',
            explanation: 'Registering a lookalike or misspelled domain to fool people is typosquatting.',
            whyWrong: {
              A: 'Bluesnarfing steals data over Bluetooth.',
              B: 'A watering hole compromises a real site the targets already visit.',
              C: 'Pretexting is the cover story; here the trick is the domain name.',
            },
          },
          {
            id: '701-2.2-b', type: 'single',
            stem: 'A caller says they are an auditor from head office who needs a list of admin accounts urgently before a board meeting. What social engineering technique does the made-up scenario represent?',
            options: ['Typosquatting', 'Pretexting', 'Disinformation', 'Smishing'],
            answer: 'B',
            explanation: 'Inventing a believable scenario to get information is pretexting.',
            whyWrong: {
              A: 'Typosquatting uses misspelled domain names.',
              C: 'Disinformation spreads false information widely; this is a targeted lie to one person.',
              D: 'Smishing uses SMS; this is a phone call.',
            },
          },
        ],
      },

      '2.3': {
        from: [from('2.4', ['Systems that are behind', 'Software and code', 'Configuration, identity and stray assets'])],
        notes: [
          {
            title: 'More vulnerability types in V7',
            list: [
              '**Memory injection**: placing malicious code in another process\'s memory, such as DLL injection.',
              '**Buffer overflow**: writing past the end of a buffer to crash a program or run code.',
              '**Hardware**: **firmware** flaws, and **end-of-life** or **legacy** hardware that no longer gets fixes.',
              '**Cloud-specific**: misconfigured storage, weak identity settings, exposed management APIs.',
              '**Web-based**: **SQL injection (SQLi)** puts SQL into input fields; **cross-site scripting (XSS)** gets the site to send the attacker\'s script to other users\' browsers.',
              '**Supply chain**: a compromised **service provider**, **hardware provider** or **software provider**.',
              '**Mobile devices**: **side loading** installs apps from outside the official store; **jailbreaking** (iOS) or rooting (Android) removes the OS\'s built-in protections.',
            ],
          },
        ],
        questions: [
          {
            id: '701-2.3-b', type: 'pbq', kind: 'match',
            stem: 'Match each finding to its vulnerability.',
            items: ['`\' OR 1=1 --` in a login form returns every user', 'A user installs an app from a website instead of the store', 'A phone\'s OS protections are removed to allow unsigned apps', 'A router\'s firmware has a known flaw the vendor will never fix', 'A malicious DLL is loaded into a running process'],
            choices: ['SQL injection', 'Side loading', 'Jailbreaking', 'End-of-life hardware', 'Memory injection'],
            answer: ['SQL injection', 'Side loading', 'Jailbreaking', 'End-of-life hardware', 'Memory injection'],
            explanation: 'Each finding maps to one V7 vulnerability type: injected SQL, apps from outside the store, removed OS protections, unsupported hardware and code placed in another process.',
          },
          {
            id: '701-2.3-a', type: 'single',
            stem: 'A comment box on a website saves input as-is and shows it to every visitor. An attacker posts a comment containing a `<script>` tag that sends visitors\' cookies to the attacker. Which vulnerability is this?',
            options: ['Cross-site scripting', 'Memory injection', 'SQL injection', 'Directory traversal'],
            answer: 'A',
            explanation: 'Getting a site to deliver the attacker\'s script to other users\' browsers is cross-site scripting (stored XSS here).',
            whyWrong: {
              B: 'Memory injection puts code into another process on the same machine.',
              C: 'SQL injection targets the database with SQL syntax.',
              D: 'Directory traversal reads files outside the web folder.',
            },
          },
        ],
      },

      '2.4': {
        from: [from('2.5', ['Malware', 'Physical and social engineering', 'Network attacks', 'Application and credential attacks', 'Indicators of compromise'], ['801-2.5-a', '801-2.5-b', '801-2.5-d', '801-2.5-e', '801-2.5-g'])],
        notes: [
          {
            title: 'More attacks in V7',
            list: [
              '**Bloatware**: unwanted software preinstalled on new devices, which adds attack surface.',
              '**DDoS variants**: **reflected** attacks spoof the victim\'s address so servers send their replies to the victim; **amplified** attacks pick requests that produce much bigger replies (DNS, NTP, memcached), multiplying the traffic.',
              '**Credential replay**: reusing captured credentials or hashes (pass-the-hash). **Malicious code**: scripts and macros that do harm.',
              '**Physical**: **RFID cloning** copies a badge from a short distance; **environmental** attacks target power, cooling or fire systems.',
              '**Cryptographic**: **downgrade** forces a weaker protocol; a **collision** is two different inputs with the same hash; a **birthday attack** uses probability to find collisions far faster than trying every value.',
            ],
          },
          {
            title: 'More indicators in V7',
            text: '**Blocked content** (security tools stopping something repeatedly), **resource inaccessibility** (files suddenly unreadable, as with ransomware), **out-of-cycle logging** (log entries at times nothing should run), **missing logs**, and **published/documented** indicators (an attack already described by a vendor or researcher).',
          },
        ],
        questions: [
          {
            id: '701-2.4-c', type: 'pbq', kind: 'match',
            stem: 'Match each attack to its name.',
            items: ['Finding two inputs with the same hash using probability', 'Forcing a connection onto an older, weaker TLS version', 'Copying a staff badge with a reader from a short distance', 'Unwanted software preinstalled on new laptops', 'Damaging the cooling system to take servers offline'],
            choices: ['Birthday', 'Downgrade', 'RFID cloning', 'Bloatware', 'Environmental'],
            answer: ['Birthday', 'Downgrade', 'RFID cloning', 'Bloatware', 'Environmental'],
            explanation: 'Each is one of the V7 attack types: hash collisions by probability, weaker protocol versions, badge cloning, preinstalled junk software and attacks on the physical environment.',
          },
          {
            id: '701-2.4-a', type: 'single',
            stem: 'An attacker sends small DNS queries to open resolvers, with the source address forged as the victim\'s. The resolvers send large replies to the victim. Which attack is this?',
            options: ['Reflected and amplified DDoS', 'Credential replay', 'DNS cache poisoning', 'Birthday attack'],
            answer: 'A',
            explanation: 'Forging the victim\'s address reflects the replies at it, and choosing queries with large answers amplifies the traffic.',
            whyWrong: {
              B: 'Credential replay reuses captured logins.',
              C: 'Cache poisoning corrupts a resolver\'s records; it doesn\'t flood anyone.',
              D: 'A birthday attack looks for hash collisions.',
            },
          },
          {
            id: '701-2.4-b', type: 'single',
            stem: 'Researchers show that two different PDF files produce the same MD5 hash. What has been demonstrated?',
            options: ['Key stretching', 'A downgrade attack', 'A collision', 'A replay attack'],
            answer: 'C',
            explanation: 'Two different inputs giving the same hash is a collision, which is why MD5 can\'t be trusted for integrity.',
            whyWrong: {
              A: 'Key stretching slows password hashing on purpose.',
              B: 'A downgrade forces a weaker protocol version.',
              D: 'Replay resends a captured message.',
            },
          },
        ],
      },

      '2.5': {
        from: [from('4.1', ['Reduce and contain'], false)],
        notes: [
          {
            title: 'Mitigation techniques',
            list: [
              '**Segmentation** and **isolation**: separate networks, and cut a compromised system off completely.',
              '**Access control**: **ACLs** on network devices and **permissions** on files, following **least privilege**.',
              '**Application allow list**: only approved software can run.',
              '**Patching**, **encryption**, and **monitoring**.',
              '**Configuration enforcement**: tools that check systems match the approved baseline and fix drift.',
              '**Decommissioning**: retire systems properly, removing their data, accounts and network access.',
            ],
          },
          {
            title: 'Hardening techniques',
            text: 'Encryption, installing **endpoint protection**, a **host-based firewall**, a **host-based intrusion prevention system (HIPS)**, **disabling unused ports and protocols**, **changing default passwords**, and **removing unnecessary software**.',
          },
        ],
        questions: [
          {
            id: '701-2.5-a', type: 'single',
            stem: 'A new network printer arrives with the admin password `admin`. What should be done **FIRST** before it goes on the network?',
            options: ['Add it to the allow list', 'Encrypt its storage', 'Install endpoint protection', 'Change the default password'],
            answer: 'D',
            explanation: 'Default credentials are public knowledge, so changing them is the first and cheapest hardening step.',
            whyWrong: {
              A: 'Allow lists control which software runs, not who can log in to the printer.',
              B: 'Encryption helps, but anyone with the default password could still take control.',
              C: 'Most printers can\'t run endpoint protection, and the default password is the bigger risk.',
            },
          },
          {
            id: '701-2.5-b', type: 'single',
            stem: 'A server runs Telnet, FTP and an unused web service in addition to the SSH it needs. Which technique reduces its attack surface **MOST** directly?',
            options: ['Increasing log retention', 'Disabling unused ports and protocols', 'Installing a newer CPU', 'Adding a second network card'],
            answer: 'B',
            explanation: 'Every running service is a possible way in. Turning off what isn\'t needed removes those ways in.',
            whyWrong: {
              A: 'Longer log retention helps investigations but leaves the services running.',
              C: 'Hardware upgrades don\'t change what\'s exposed.',
              D: 'Another network card adds an interface; it doesn\'t remove services.',
            },
          },
          {
            id: '701-2.5-c', type: 'single',
            stem: 'A workstation is confirmed to be infected. The responder unplugs it from the network but leaves it powered on. Which mitigation is this?',
            options: ['Configuration enforcement', 'Patching', 'Decommissioning', 'Isolation'],
            answer: 'D',
            explanation: 'Cutting a system off from everything else so the infection can\'t spread is isolation. Leaving it on preserves memory evidence.',
            whyWrong: {
              A: 'Configuration enforcement keeps systems matching a baseline.',
              B: 'Patching fixes a vulnerability; it doesn\'t contain an active infection.',
              C: 'Decommissioning permanently retires a system.',
            },
          },
          {
            id: '701-2.5-d', type: 'single',
            stem: 'A company wants each laptop to block inbound connections it doesn\'t need, even when the laptop is on hotel Wi-Fi. Which of the following provides this?',
            options: ['Host-based firewall', 'Network ACL on the office router', 'Load balancer', 'Screened subnet'],
            answer: 'A',
            explanation: 'A host-based firewall runs on the laptop itself, so it protects the laptop on any network.',
            whyWrong: {
              B: 'The office router\'s ACL does nothing when the laptop is in a hotel.',
              C: 'A load balancer spreads traffic between servers.',
              D: 'A screened subnet is part of the office network design.',
            },
          },
          {
            id: '701-2.5-e', type: 'pbq', kind: 'match',
            stem: 'Match each action to the mitigation technique it represents.',
            items: ['Only signed, approved programs may run', 'Remove the old file server\'s data and accounts before retiring it', 'A tool resets any setting that drifts from the baseline', 'Payroll staff get read access to payroll files and nothing else'],
            choices: ['Application allow list', 'Decommissioning', 'Configuration enforcement', 'Least privilege'],
            answer: ['Application allow list', 'Decommissioning', 'Configuration enforcement', 'Least privilege'],
            explanation: 'Permitting only approved software is an allow list. Retiring systems safely is decommissioning. Resetting drift is configuration enforcement. Just the access needed is least privilege.',
          },
        ],
      },

      // ---------- 3.0 Security Architecture ----------

      '3.1': {
        from: [from('3.1', true, ['801-3.1-a', '801-3.1-c', '801-3.1-d', '801-3.1-e', '801-3.1-f'])],
        notes: [
          {
            title: 'More architecture in V7',
            list: [
              '**Responsibility matrix**: the cloud provider\'s chart of which security tasks it handles and which the customer handles, for each service model.',
              '**Centralized vs decentralized**: one central system is easier to manage but a single point of failure; spreading it out is more resilient but harder to keep consistent.',
              '**Virtualization** runs many VMs, each with its own OS, on a hypervisor. **Containerization** runs apps in containers that share the host\'s kernel: lighter and faster, but weaker isolation than full VMs.',
              '**Software-defined networking (SDN)** separates the control plane (deciding where traffic goes) from the data plane (forwarding it), so the network is configured centrally in software.',
              '**IoT** and **ICS/SCADA** (industrial control systems and supervisory control and data acquisition): hard to patch and often designed with little security.',
              '**Network infrastructure**: **physical isolation** (air-gapped) and **logical segmentation**.',
              'Also weigh **responsiveness**, **ease of deployment**, **risk transference** (moving some risk to a provider), **patch availability** and **inability to patch**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-3.1-a', type: 'single',
            stem: 'A team wants to run 40 small web services on one host with minimal overhead. It accepts that they will share the host\'s kernel. Which technology fits?',
            options: ['SCADA', 'Full virtual machines', 'Containerization', 'Air-gapped network'],
            answer: 'C',
            explanation: 'Containers share the host kernel, which makes them light enough to run many on one host.',
            whyWrong: {
              A: 'SCADA controls industrial processes.',
              B: 'Each VM runs its own OS, which is heavier than the team wants.',
              D: 'An air gap is about network isolation, not running services.',
            },
          },
        ],
      },

      '3.2': {
        from: [
          from('3.2', ['Infrastructure considerations', 'Secure communication and access', 'Failure modes'], ['801-3.2-a', '801-3.2-b', '801-3.2-f']),
          from('4.1', ['Detect and block', 'Network access control'], ['801-4.1-c', '801-4.1-d']),
        ],
        notes: [
          {
            title: 'Placing and choosing devices in V7',
            list: [
              '**Active vs passive**: an active device can block (IPS); a passive one only watches (IDS). **Inline vs tap/monitor**: inline devices sit in the traffic path; a tap or monitor port gets a copy, so it can\'t block but can\'t break the link either.',
              '**Jump server**: a hardened host admins connect to first, and from which they reach sensitive servers. **Proxy server**: makes requests on behalf of clients, so traffic can be filtered and logged. **Load balancer** and **sensors** are also placed by design.',
              '**Port security** limits which MAC addresses can use a switch port. **802.1X** with **EAP** (Extensible Authentication Protocol) authenticates devices before the port opens.',
              '**Firewall types**: WAF, UTM, **NGFW** (next-generation, application-aware), Layer 4 and Layer 7.',
              '**SD-WAN** manages WAN links between sites in software over ordinary internet links. **SASE** combines SD-WAN with cloud-delivered security.',
              '**Selection of effective controls**: picking controls that fit the risk, the network and the budget.',
            ],
          },
        ],
        questions: [
          {
            id: '701-3.2-a', type: 'single',
            stem: 'Administrators must not connect directly from their laptops to production database servers. Instead they first connect to one hardened, logged host. What is that host called?',
            options: ['Proxy server', 'Jump server', 'Load balancer', 'Honeypot'],
            answer: 'B',
            explanation: 'A jump server is the single controlled entry point for admin access to sensitive systems.',
            whyWrong: {
              A: 'A proxy makes outbound requests for clients, usually web traffic.',
              C: 'A load balancer spreads traffic between servers.',
              D: 'A honeypot is a decoy for attackers.',
            },
          },
        ],
      },

      '3.3': {
        from: [
          from('3.3', ['Types and states', 'Classifications', 'Ways to secure data'], ['801-3.3-a', '801-3.3-c', '801-3.3-f']),
          from('3.1', false, ['801-3.1-b']),
        ],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Data types**: **regulated** (covered by law, such as health or card data), **trade secrets**, **intellectual property**, **legal information**, **financial information**, and **human-readable** versus **non-human-readable** (binary, encoded) data.',
              '**Private** classification: internal data not meant for the public.',
              '**Data sovereignty** and **geolocation**: data is subject to the laws of where it is stored, and location can be used to restrict access.',
              'More ways to secure data: **geographic restrictions**, **segmentation**, and **permission restrictions**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-3.3-a', type: 'pbq', kind: 'match',
            stem: 'Match each piece of data to its type.',
            items: ['The recipe for a company\'s best-selling sauce', 'Patient records covered by HIPAA', 'Quarterly revenue figures before they are announced', 'Contracts under review by the company\'s lawyers', 'A compiled program file'],
            choices: ['Trade secret', 'Regulated', 'Financial information', 'Legal information', 'Non-human-readable'],
            answer: ['Trade secret', 'Regulated', 'Financial information', 'Legal information', 'Non-human-readable'],
            explanation: 'Each is one of the V7 data types, chosen by what the data is and which rules apply to it.',
          },
        ],
      },

      '3.4': {
        from: [from('3.4')],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Geographic dispersion**: keep sites and backups far enough apart that one disaster can\'t hit both.',
              'Backups: **onsite/offsite**, **frequency**, **encryption** of backup data, **snapshots** (a point-in-time copy, often of a VM or volume), **replication** (copying data to another system continuously or on a schedule), and **journaling** (recording every change so you can replay up to a point in time).',
              '**Continuity of operations**: keeping essential functions running during a disruption.',
              '**Capacity planning** covers **people**, **technology** and **infrastructure**.',
              'Testing includes **tabletop exercises**, **failover**, **simulation** and **parallel processing**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-3.4-a', type: 'single',
            stem: 'A database writes every change to a separate log so that, after a crash, it can be restored to any moment up to the failure. Which technique is this?',
            options: ['Journaling', 'Snapshot', 'Load balancing', 'Geographic dispersion'],
            answer: 'A',
            explanation: 'Recording each change so it can be replayed is journaling.',
            whyWrong: {
              B: 'A snapshot captures one moment, not every change after it.',
              C: 'Load balancing spreads traffic.',
              D: 'Geographic dispersion is about where sites are.',
            },
          },
        ],
      },

      // ---------- 4.0 Security Operations ----------

      '4.1': {
        from: [from('4.1', ['Code, email and OS'], ['801-4.1-e', '801-4.1-g'])],
        notes: [
          {
            title: 'Secure baselines and hardening targets',
            text: 'A secure baseline is **established** (written from a benchmark), **deployed** (pushed to systems), and **maintained** (updated and checked for drift). Hardening targets include mobile devices, workstations, switches, routers, cloud infrastructure, servers, ICS/SCADA, embedded systems, **RTOS** (real-time operating systems, as in medical and industrial devices), and IoT devices.',
          },
          {
            title: 'Wireless',
            list: [
              '**Site surveys** measure signal and interference before placing access points; **heat maps** show signal strength across the floor plan.',
              '**WPA3** replaces WPA2\'s pre-shared key handshake with SAE, which resists offline password guessing.',
              '**AAA/RADIUS** with 802.1X (WPA3-Enterprise) gives each user their own login instead of one shared password.',
            ],
          },
          {
            title: 'Mobile solutions',
            list: [
              '**MDM** enforces policy on phones and tablets.',
              '**BYOD**: the employee\'s own device. **COPE** (corporate-owned, personally enabled): the company owns it but allows personal use. **CYOD** (choose your own device): the employee picks from approved models the company buys.',
              '**Connection methods**: cellular, Wi-Fi and Bluetooth, each with its own risks.',
            ],
          },
        ],
        questions: [
          {
            id: '701-4.1-d', type: 'pbq', kind: 'match',
            stem: 'Match each mobile deployment model to its description.',
            items: ['Employees use their own phones for work', 'The company owns the phone and allows personal use', 'Employees pick a model from an approved list that the company buys'],
            choices: ['BYOD', 'COPE', 'CYOD'],
            answer: ['BYOD', 'COPE', 'CYOD'],
            explanation: 'Who owns the device and who chooses it are what separate the three models.',
          },
          {
            id: '701-4.1-a', type: 'single',
            stem: 'A company buys phones, owns them and manages them with MDM, but lets employees install personal apps. Which deployment model is this?',
            options: ['VDI', 'BYOD', 'COPE', 'CYOD'],
            answer: 'C',
            explanation: 'Company-owned and personally enabled is COPE.',
            whyWrong: {
              A: 'VDI is virtual desktops, not a mobile ownership model.',
              B: 'BYOD means the employee owns the device.',
              D: 'CYOD is about employees choosing from approved models; ownership and personal use aren\'t the point.',
            },
          },
          {
            id: '701-4.1-b', type: 'single',
            stem: 'Before installing new access points, a technician walks the building measuring signal strength and interference. What is this called?',
            options: ['Penetration test', 'Site survey', 'War driving', 'Port mirroring'],
            answer: 'B',
            explanation: 'Measuring the wireless environment to plan AP placement is a site survey. The results are often shown as a heat map.',
            whyWrong: {
              A: 'A pentest attacks systems to find weaknesses.',
              C: 'War driving is looking for other people\'s wireless networks, usually from a vehicle.',
              D: 'Port mirroring copies switch traffic.',
            },
          },
          {
            id: '701-4.1-c', type: 'single',
            stem: 'A small office uses one shared Wi-Fi password and wants to resist offline password-guessing attacks against captured handshakes. Which change helps **MOST**?',
            options: ['Use WEP', 'Enable MAC filtering', 'Hide the SSID', 'Move to WPA3-Personal'],
            answer: 'D',
            explanation: 'WPA3-Personal uses SAE, which stops attackers from guessing the password offline from a captured handshake.',
            whyWrong: {
              A: 'WEP is broken and far weaker.',
              B: 'MAC addresses are easy to spoof.',
              C: 'Hidden SSIDs are still found easily and do nothing about handshake cracking.',
            },
          },
        ],
      },

      '4.2': {
        from: [from('4.2')],
        notes: [
          {
            title: 'More in V7',
            text: 'V7 names **inventory** and **enumeration** (finding every asset, for example by scanning) under tracking, and **sanitization** (wiping data so it can\'t be recovered), **destruction**, **certification** (proof of either) and **data retention** under disposal. Assignment covers **ownership** and **classification**.',
          },
        ],
      },

      '4.3': {
        from: [
          from('4.3'),
          from('2.1', ['Where threat information comes from', 'Naming and scoring vulnerabilities'], ['801-2.1-a', '801-2.1-c']),
        ],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Application security** testing: **static analysis** reads code without running it; **dynamic analysis** tests the running app; **package monitoring** watches the libraries an app depends on for new vulnerabilities.',
              '**Analysis**: **confirm** findings, **prioritize**, use **CVSS** and **CVE**, **classify** the vulnerability, and consider **exposure factor**, **environmental variables**, **industry/organizational impact** and **risk tolerance**.',
              '**Response**: patching, **insurance**, **segmentation**, **compensating controls**, and **exceptions and exemptions** (formally approved cases where a fix isn\'t applied, with a review date).',
              '**Validation**: **rescanning**, **audit** and **verification**.',
            ],
          },
        ],
      },

      '4.4': {
        from: [from('4.4')],
        notes: [
          {
            title: 'More in V7',
            text: 'V7 adds **alert response and remediation/validation**: acting on an alert, such as a **quarantine** of the affected file or host, and then confirming the fix worked.',
          },
        ],
      },

      '4.5': {
        from: [from('4.1', ['Detect and block', 'Network access control', 'Code, email and OS'], ['801-4.1-a'])],
        notes: [
          {
            title: 'Firewalls, IDS/IPS and filters',
            list: [
              '**Firewall** rules, access lists, ports/protocols and **screened subnets**.',
              '**IDS/IPS** detect by **signatures** (known patterns) and by **trends** (behaviour that departs from normal).',
              '**Web filter**: **agent-based** on each device or a **centralized proxy**; **URL scanning**, **content categorization**, **block rules** and **reputation** scores.',
              '**DNS filtering**: the resolver refuses to answer for known-bad or blocked domains, which stops many threats before a connection is made.',
            ],
          },
          {
            title: 'Secure protocols and other capabilities',
            list: [
              '**Protocol selection**, **port selection** and **transport method**: choose SSH over Telnet, SFTP over FTP, HTTPS over HTTP, LDAPS over LDAP, SNMPv3 over v1/v2c.',
              '**Email gateway** filtering, plus SPF, DKIM and DMARC.',
              '**File integrity monitoring (FIM)**: alerts when important files change, such as system binaries or web pages.',
              '**DLP**, **NAC**, **EDR/XDR**, and **user behavior analytics (UBA)**, which learns each user\'s normal activity and flags departures.',
            ],
          },
        ],
        questions: [
          {
            id: '701-4.5-a', type: 'single',
            stem: 'A company wants to stop users\' devices connecting to known malicious domains, without installing software on each device. Which control should it configure on its resolvers?',
            options: ['DNS filtering', 'Code signing', 'Port security', 'File integrity monitoring'],
            answer: 'A',
            explanation: 'A filtering resolver refuses to resolve blocked domains, so devices never reach them.',
            whyWrong: {
              B: 'Code signing proves who published software.',
              C: 'Port security limits devices on switch ports.',
              D: 'FIM watches files for changes.',
            },
          },
          {
            id: '701-4.5-b', type: 'single',
            stem: 'An alert fires when `/var/www/html/index.php` changes outside of a deployment window. Which tool raised it?',
            options: ['DNS filtering', 'Web filter', 'File integrity monitoring', 'NetFlow'],
            answer: 'C',
            explanation: 'FIM tracks hashes of important files and alerts when they change.',
            whyWrong: {
              A: 'DNS filtering blocks domains.',
              B: 'A web filter controls which sites users can visit.',
              D: 'NetFlow records traffic, not file changes.',
            },
          },
          {
            id: '701-4.5-d', type: 'single',
            stem: 'A company wants its web filter to block whole groups of sites, such as gambling and malware hosting, without listing every address. Which feature does this?',
            options: ['URL scanning of one address', 'File integrity monitoring', 'Content categorization', 'Port security'],
            answer: 'C',
            explanation: 'Content categorization groups sites into categories that can be blocked together.',
            whyWrong: {
              A: 'Scanning one URL at a time doesn\'t block whole categories.',
              B: 'FIM watches files for changes.',
              D: 'Port security limits devices on switch ports.',
            },
          },
          {
            id: '701-4.5-c', type: 'pbq', kind: 'match',
            stem: 'Match each insecure protocol to its secure replacement.',
            items: ['Telnet', 'FTP', 'HTTP', 'LDAP', 'SNMPv2c'],
            choices: ['SSH', 'SFTP', 'HTTPS', 'LDAPS', 'SNMPv3'],
            answer: ['SSH', 'SFTP', 'HTTPS', 'LDAPS', 'SNMPv3'],
            explanation: 'Each replacement adds encryption, and in most cases stronger authentication, to the same job.',
          },
        ],
      },

      '4.6': {
        from: [from('4.5', ['Accounts from start to finish', 'SSO and federation', 'MFA', 'Access control models', 'Access management and passwords'], ['801-4.5-a', '801-4.5-b', '801-4.5-c', '801-4.5-e', '801-4.5-f', '801-4.5-g'])],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Attribute-based access control (ABAC)**: decisions use attributes of the user, resource and context (department, clearance, time, location). More flexible than roles.',
              '**Time-of-day restrictions**, and **somewhere you are** as a factor (location).',
              '**Interoperability** (systems trusting the same identity standards) and **attestation** (confirming access is still correct).',
              '**Privileged access management (PAM)** tools: **just-in-time permissions**, **password vaulting** (admin passwords kept in a vault and checked out, often changed after each use), and **ephemeral credentials** (created for one session and then discarded).',
            ],
          },
        ],
        questions: [
          {
            id: '701-4.6-a', type: 'single',
            stem: 'Admins check out the domain admin password from a vault for each task, and the vault changes the password automatically when they check it back in. Which PAM feature is this?',
            options: ['Identity proofing', 'Password vaulting', 'Federation', 'Discretionary access control'],
            answer: 'B',
            explanation: 'Storing privileged passwords in a vault that controls and rotates them is password vaulting.',
            whyWrong: {
              A: 'Identity proofing confirms who someone is before creating an account.',
              C: 'Federation shares identity trust across organisations.',
              D: 'DAC lets owners share their own resources.',
            },
          },
        ],
      },

      '4.7': {
        from: [from('4.6', ['What gets automated', 'Why automate', 'What to weigh'], ['801-4.6-a', '801-4.6-b', '801-4.6-c', '801-4.6-e'])],
        notes: [
          {
            title: 'More in V7',
            list: [
              'More uses: **standard infrastructure configurations**, **security groups**, **ticket creation** and **escalation**, **enabling/disabling services and access**, **continuous integration and testing**, and **integrations and APIs** between tools.',
              'More benefits: **scaling in a secure manner**, **employee retention** (less tedious work), faster **reaction time**, and acting as a **workforce multiplier**.',
              'More considerations: **cost**, **single point of failure**, **technical debt** (quick automation that becomes hard to change), and **ongoing supportability**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-4.7-b', type: 'pbq', kind: 'match',
            stem: 'Sort each statement into a benefit or a consideration of automation.',
            items: ['Analysts spend less time on repetitive tasks, so they stay longer', 'One automation server failing stops every workflow', 'Responses happen in seconds instead of hours', 'Quick scripts pile up and become hard to change'],
            choices: ['Employee retention', 'Single point of failure', 'Reaction time', 'Technical debt'],
            answer: ['Employee retention', 'Single point of failure', 'Reaction time', 'Technical debt'],
            explanation: 'Retention and reaction time are benefits; single points of failure and technical debt are costs to plan for.',
          },
          {
            id: '701-4.7-a', type: 'single',
            stem: 'One engineer wrote all of the company\'s automation scripts without documentation, and then left. Nobody can safely change them now. Which consideration does this show?',
            options: ['Workforce multiplier', 'Reaction time', 'Enforcing baselines', 'Ongoing supportability'],
            answer: 'D',
            explanation: 'Automation has to be maintainable by others over time. Undocumented scripts nobody understands fail that test.',
            whyWrong: {
              A: 'A workforce multiplier is a benefit of automation; this is a problem with it.',
              B: 'Reaction time is how fast automation responds, which isn\'t the issue.',
              C: 'Enforcing baselines is a benefit, not the problem described.',
            },
          },
        ],
      },

      '4.8': {
        from: [from('4.7', ['Preparation', 'Identification and investigation', 'Notification and lessons learned'])],
        notes: [
          {
            title: 'The V7 process',
            text: 'V7 lists the process as **preparation**, **detection**, **analysis**, **containment**, **eradication**, **recovery** and **lessons learned**. Forensics in V7 also names **legal hold** (preserving data for litigation), **acquisition** (collecting evidence, most volatile first) and **reporting**.',
          },
        ],
      },

      '4.9': {
        from: [from('4.8', ['Log and trace data', 'Other sources'], ['801-4.8-a', '801-4.8-b', '801-4.8-c', '801-4.8-d', '801-4.8-e'])],
        notes: [
          {
            title: 'Log data in V7',
            text: 'V7 lists **firewall logs**, **application logs**, **endpoint logs**, **OS-specific security logs** (Windows Security event log, Linux `auth.log`), **IPS/IDS logs**, **network logs** and **metadata**, plus data sources: **vulnerability scans**, **automated reports**, **dashboards** and **packet captures**.',
          },
        ],
        questions: [
          {
            id: '701-4.9-a', type: 'single',
            stem: 'An analyst needs to know whether a known-bad external IP was blocked or allowed when it tried to reach the mail server last night. Which log is **BEST**?',
            options: ['Firewall logs', 'Vulnerability scan results', 'Application logs on a workstation', 'Dashboards'],
            answer: 'A',
            explanation: 'Firewall logs record each connection attempt and whether it was allowed or denied.',
            whyWrong: {
              B: 'Scan results show weaknesses, not connection attempts.',
              C: 'A workstation\'s application logs wouldn\'t see traffic to the mail server.',
              D: 'Dashboards summarise data; the firewall log holds the actual record.',
            },
          },
        ],
      },

      // ---------- 5.0 Security Program Management and Oversight ----------

      '5.1': {
        from: [
          from('5.1'),
          from('3.3', ['Who does what'], ['801-3.3-b']),
        ],
        notes: [
          {
            title: 'More in V7',
            list: [
              'More policies: **change management**, **software development lifecycle (SDLC)**, and **onboarding/offboarding**. **Playbooks** are listed under procedures.',
              '**External considerations**: **regulatory**, **legal**, **industry**, and **local/regional**, **national** and **global** rules.',
              '**Monitoring and revision**: documents are reviewed on a schedule and when things change.',
              '**Governance structures**: **boards**, **committees**, **government entities**, and **centralized/decentralized** governance.',
            ],
          },
        ],
      },

      '5.2': {
        from: [
          from('5.2'),
        ],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Risk assessment** frequency: **ad hoc**, **recurring**, **one-time** or **continuous**.',
              '**Key risk indicators (KRIs)**: measurements that warn a risk is growing, such as the number of unpatched critical systems.',
              '**Risk threshold** and **risk tolerance**: how far from the target level a risk may move before action is needed.',
              '**Risk appetite** can be **expansionary** (willing to take more risk for growth), **conservative** (avoids risk) or **neutral**.',
              '**Exposure factor**, and **exemption** and **exception** (approved departures from a policy or control).',
              '**Risk reporting**, and **business impact analysis** with RTO, RPO, MTTR and MTBF.',
            ],
          },
        ],
        questions: [
          {
            id: '701-5.2-a', type: 'single',
            stem: 'A bank\'s board says it will accept very little risk, even if that means slower growth. Which risk appetite is this?',
            options: ['Neutral', 'Ad hoc', 'Conservative', 'Expansionary'],
            answer: 'C',
            explanation: 'Preferring low risk over opportunity is a conservative appetite.',
            whyWrong: {
              A: 'Neutral balances risk and reward without leaning either way.',
              B: 'Ad hoc describes how often assessments happen, not appetite.',
              D: 'Expansionary accepts more risk to grow.',
            },
          },
        ],
      },

      '5.3': {
        from: [from('5.3', ['Agreements', 'Keeping watch'], ['801-5.3-a', '801-5.3-b', '801-5.3-c', '801-5.3-e'])],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Vendor assessment**: penetration testing, right-to-audit clauses, **evidence of internal audits**, **independent assessments**, and **supply chain analysis** (checking the vendor\'s own suppliers).',
              '**Vendor selection**: **due diligence** and avoiding **conflicts of interest**.',
              '**Business partners agreement (BPA)**: sets out how two partner companies share profits, responsibilities and decisions.',
              '**Work order (WO)**: V7 groups it with the statement of work, for a specific job under a broader agreement.',
              '**Questionnaires** sent to vendors as part of monitoring.',
            ],
          },
        ],
        questions: [
          {
            id: '701-5.3-b', type: 'pbq', kind: 'match',
            stem: 'Match each agreement to its purpose.',
            items: ['Promised uptime with credits if it\'s missed', 'A non-binding statement of shared intent', 'A formal document setting each party\'s responsibilities', 'How two partners share profits and losses', 'Keeping shared information confidential'],
            choices: ['SLA', 'MOU', 'MOA', 'BPA', 'NDA'],
            answer: ['SLA', 'MOU', 'MOA', 'BPA', 'NDA'],
            explanation: 'Service levels are an SLA; intent is an MOU; formal responsibilities are an MOA; partnership terms are a BPA; confidentiality is an NDA.',
          },
          {
            id: '701-5.3-a', type: 'single',
            stem: 'Two companies form a partnership to sell a joint product and need a document that sets out how they share profits, losses and responsibilities. Which agreement is this?',
            options: ['MOU', 'SLA', 'NDA', 'BPA'],
            answer: 'D',
            explanation: 'A business partners agreement defines how partners share profits, losses and responsibilities.',
            whyWrong: {
              A: 'An MOU states shared intent and usually isn\'t binding.',
              B: 'An SLA sets service levels.',
              C: 'An NDA covers confidentiality only.',
            },
          },
        ],
      },

      '5.4': {
        from: [from('5.4', ['If you don\'t comply', 'Privacy rights', 'Legal compliance'])],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Compliance reporting**: **internal** (to management and the board) and **external** (to regulators and customers).',
              '**Compliance monitoring**: **due diligence/care**, **attestation and acknowledgement**, internal and external checks, and **automation**.',
              'Privacy: **local/regional**, **national** and **global** laws; the **data subject** (the person the data is about); **data inventory and retention**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-5.4-a', type: 'pbq', kind: 'match',
            stem: 'Match each outcome to the consequence of non-compliance it represents.',
            items: ['A regulator imposes a large penalty', 'Customers leave after news of the breach', 'The card processor stops letting the company take card payments', 'A partner ends its contract, citing broken security terms'],
            choices: ['Fines', 'Reputational damage', 'Loss of license', 'Contractual impacts'],
            answer: ['Fines', 'Reputational damage', 'Loss of license', 'Contractual impacts'],
            explanation: 'Each outcome is a different kind of cost from failing to comply.',
          },
        ],
      },

      '5.5': {
        from: [from('5.5', ['Scoping and types of engagement', 'Penetration testing'], ['801-5.5-a', '801-5.5-b', '801-5.5-e'])],
        notes: [
          {
            title: 'Attestation',
            text: 'An **attestation** is a formal statement, usually from an independent auditor, that controls are in place and working as described. A SOC 2 report is a common example.',
          },
        ],
        questions: [
          {
            id: '701-5.5-a', type: 'single',
            stem: 'A customer asks a SaaS vendor for independent evidence that its controls work as described. The vendor provides a report signed by an outside auditor. What is this?',
            options: ['Self-assessment', 'Attestation', 'Passive reconnaissance', 'Acknowledgement'],
            answer: 'B',
            explanation: 'A formal statement by an independent party that controls are effective is an attestation.',
            whyWrong: {
              A: 'A self-assessment is done by the vendor itself, not an outside auditor.',
              C: 'Reconnaissance is information gathering before an attack or test.',
              D: 'An acknowledgement is a person confirming they read a policy.',
            },
          },
          {
            id: '701-5.5-b', type: 'single',
            stem: 'A company\'s internal audit team reports its findings directly to a group of board members, not to the IT director whose systems it audited. Who receives the report?',
            options: ['The data custodian', 'The change advisory board', 'The incident response team', 'The audit committee'],
            answer: 'D',
            explanation: 'Internal audit reports to the board\'s audit committee so it stays independent of the managers being audited.',
            whyWrong: {
              A: 'A data custodian looks after data, not audit oversight.',
              B: 'The CAB approves changes, not audit findings.',
              C: 'The IR team handles incidents.',
            },
          },
        ],
      },

      '5.6': {
        from: [from('5.6', ['Measuring whether it works', 'Topics'], ['801-5.6-b', '801-5.6-c', '801-5.6-d', '801-5.6-f'])],
        notes: [
          {
            title: 'More in V7',
            list: [
              '**Phishing campaigns**: simulated phishing to test and teach; training in **recognizing a phishing attempt** and **responding to reported suspicious messages**.',
              '**Anomalous behavior recognition**: spotting behaviour that is **risky**, **unexpected** or **unintentional**.',
              '**User guidance**: **policy/handbooks**, **insider threat** awareness, situational awareness, password management, removable media, social engineering, OPSEC and hybrid/remote work.',
              '**Reporting and monitoring**: **initial** and **recurring**. The program itself goes through **development** and **execution**.',
            ],
          },
        ],
        questions: [
          {
            id: '701-5.6-b', type: 'pbq', kind: 'match',
            stem: 'Match each behaviour to the kind of anomaly it is.',
            items: ['A user disables antivirus to make a game run faster', 'An accountant logs in at 3 a.m. for the first time in years', 'A user accidentally emails a spreadsheet to the wrong customer'],
            choices: ['Risky', 'Unexpected', 'Unintentional'],
            answer: ['Risky', 'Unexpected', 'Unintentional'],
            explanation: 'Deliberately weakening security is risky; activity out of character is unexpected; an honest mistake is unintentional.',
          },
          {
            id: '701-5.6-a', type: 'single',
            stem: 'An employee notices a coworker copying large numbers of files to a USB drive late at night, which isn\'t part of their job. What should awareness training have taught the employee to do?',
            options: ['Post about it on social media', 'Ignore it because it isn\'t their responsibility', 'Report the anomalous behavior through the proper channel', 'Confront the coworker directly'],
            answer: 'C',
            explanation: 'Training teaches staff to recognise unusual behaviour that may be an insider threat and to report it so security can investigate.',
            whyWrong: {
              A: 'Posting publicly could harm the investigation and the company.',
              B: 'Everyone has a part in reporting possible insider threats.',
              D: 'Confronting them may tip them off and isn\'t the employee\'s role.',
            },
          },
        ],
      },
    },
  });
}());
