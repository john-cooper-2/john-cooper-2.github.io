// study/data/track-cloud-essentials.js
// CompTIA Cloud Essentials (V3 course): a write-up and practice questions for each of the course's six
// topic areas. There's no exam, so no objective numbers or weights; how deep each area goes follows the
// retired CLO-002 objectives. The areas live in study/tracks.js; the shape is described at the top of
// study/objectives.js. Every question here is original.
StudyData.addTrack({
  id: 'cloud-essentials',
  objectives: {

    '1': {
      notes: [
        {
          title: 'What makes something "cloud"',
          list: [
            '**Elastic**: resources grow and shrink with demand. **Scalability**: the ability to handle more work by adding resources.',
            '**Self-service**: users create resources themselves through a portal or API, without waiting for IT to buy hardware.',
            '**Broad network access**: reachable over the network from many kinds of device.',
            '**Pay-as-you-go**: pay for what you use, like a utility bill.',
            '**Availability**: built to stay up, with redundancy the customer doesn\'t have to build.',
          ],
        },
        {
          title: 'Service and deployment models',
          list: [
            '**SaaS**: a finished application (webmail, CRM). **PaaS**: a platform to run your own code. **IaaS**: virtual servers, storage and networks.',
            '**Public** (shared, run by a provider), **private** (one organisation) and **hybrid** (both, linked).',
            '**Shared responsibility model**: the provider secures the physical cloud; the customer always secures their data and who can access it. How much else the customer handles depends on the model (most in IaaS, least in SaaS).',
          ],
        },
        {
          title: 'Networking',
          list: [
            '**Connectivity types**: a **VPN** over the internet (cheap, quick) or a **direct connect** private line to the provider (consistent speed, more cost).',
            '**Common access types**: **RDP** to Windows servers, **SSH** to Linux servers, **HTTPS** for web apps and consoles.',
            '**SDN** (software-defined networking): networks set up and changed through software rather than by re-cabling.',
            '**Load balancing** spreads traffic across servers. **DNS** turns names into addresses. **Firewalls** control what traffic is allowed.',
          ],
        },
        {
          title: 'Storage',
          list: [
            '**Types**: **object** (files with metadata in buckets, reached by URL; great for backups and media), **file** (shared folders), **block** (virtual disks attached to servers).',
            '**Features**: **compression** (shrinking data), **deduplication** (storing repeated data only once) and **capacity on demand** (more space whenever you need it).',
            '**Characteristics**: **performance** (how fast) and **hot vs cold** (hot is for data used often and costs more to store; cold is cheap to store but slower and costlier to read).',
            '**Software-defined storage**: storage pooled and managed by software across many devices. **CDN**: copies content to locations near users.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-1-a', type: 'single',
          stem: 'An online shop\'s servers are added automatically during a sale and removed afterwards. Which cloud characteristic is this?',
          options: ['Broad network access', 'Elastic', 'Shared responsibility', 'Deduplication'],
          answer: 'B',
          explanation: 'Elasticity means resources grow and shrink with demand.',
          whyWrong: {
            A: 'Broad network access is about reaching services from many devices.',
            C: 'Shared responsibility divides security duties.',
            D: 'Deduplication is a storage feature.',
          },
        },
        {
          id: 'ce-1-b', type: 'single',
          stem: 'A sales team signs up for a web-based CRM and just logs in to use it. Which service model is this?',
          options: ['SaaS', 'PaaS', 'IaaS', 'Private cloud'],
          answer: 'A',
          explanation: 'Using a finished application is SaaS.',
          whyWrong: {
            B: 'PaaS is for running your own code.',
            C: 'IaaS gives raw servers.',
            D: 'Private cloud is a deployment model.',
          },
        },
        {
          id: 'ce-1-c', type: 'single',
          stem: 'Under the shared responsibility model, who is always responsible for deciding which employees can access company data in a SaaS app?',
          options: ['The provider', 'Nobody', 'The internet service provider', 'The customer'],
          answer: 'D',
          explanation: 'Customers always own their data and access to it.',
          whyWrong: {
            A: 'The provider runs the app but doesn\'t decide who in the company gets in.',
            B: 'Someone must own access.',
            C: 'The ISP only carries traffic.',
          },
        },
        {
          id: 'ce-1-d', type: 'single',
          stem: 'A company needs consistent, high-bandwidth connectivity to its cloud provider that doesn\'t travel over the internet. What should it choose?',
          options: ['A VPN', 'RDP', 'Direct connect', 'A CDN'],
          answer: 'C',
          explanation: 'A direct connection is a private line to the provider.',
          whyWrong: {
            A: 'A VPN runs over the internet.',
            B: 'RDP is remote desktop access.',
            D: 'A CDN delivers content to users.',
          },
        },
        {
          id: 'ce-1-e', type: 'single',
          stem: 'Backups of 500 laptops contain many identical files. Which storage feature saves space by keeping only one copy?',
          options: ['Capacity on demand', 'Hot storage', 'Deduplication', 'Compression'],
          answer: 'C',
          explanation: 'Deduplication stores repeated data once.',
          whyWrong: {
            A: 'Capacity on demand adds space; it doesn\'t save it.',
            B: 'Hot storage is a tier, and an expensive one.',
            D: 'Compression shrinks each file but still stores each copy.',
          },
        },
        {
          id: 'ce-1-f', type: 'single',
          stem: 'A company stores scanned contracts that are almost never opened but must be kept for years. Which storage choice is **MOST** cost-effective?',
          options: ['Hot file storage', 'Hot block storage', 'A CDN', 'Cold object storage'],
          answer: 'D',
          explanation: 'Cold storage is cheapest for data that\'s rarely read.',
          whyWrong: {
            A: 'Hot storage costs more for rarely used data.',
            B: 'Hot block storage is expensive and for active disks.',
            C: 'A CDN speeds up delivery; it isn\'t long-term storage.',
          },
        },
        {
          id: 'ce-1-g', type: 'single',
          stem: 'An admin needs to manage a Linux server in the cloud from the command line securely. Which access type is used?',
          options: ['RDP', 'SSH', 'HTTP', 'FTP'],
          answer: 'B',
          explanation: 'SSH gives an encrypted command line.',
          whyWrong: {
            A: 'RDP is mainly for Windows desktops.',
            C: 'HTTP isn\'t a remote management method and isn\'t encrypted.',
            D: 'FTP transfers files without encryption.',
          },
        },
        {
          id: 'ce-1-h', type: 'multi',
          stem: 'Which **TWO** are characteristics of cloud computing? (Choose two.)',
          options: ['Waiting weeks for IT to install hardware', 'Pay-as-you-go', 'Self-service', 'Buying servers up front'],
          answer: ['B', 'C'],
          explanation: 'Users provision resources themselves and pay for what they use.',
          whyWrong: {
            A: 'Cloud resources are available in minutes.',
            D: 'Up-front purchases are what cloud avoids.',
          },
        },
        {
          id: 'ce-1-i', type: 'pbq', kind: 'match',
          stem: 'Match each storage type to its typical use.',
          items: ['Photos and backups reached by URL', 'A shared team folder', 'A virtual server\'s disk'],
          choices: ['Object storage', 'File storage', 'Block storage'],
          answer: ['Object storage', 'File storage', 'Block storage'],
          explanation: 'Objects suit media and backups, file storage suits shared folders, and block storage acts as a disk.',
        },
        {
          id: 'ce-1-j', type: 'pbq', kind: 'match',
          stem: 'Match each networking concept to its job.',
          items: ['Spreads visitors across several web servers', 'Turns a name like www.example.com into an address', 'Decides which traffic is allowed', 'Networks configured through software'],
          choices: ['Load balancing', 'DNS', 'Firewall', 'SDN'],
          answer: ['Load balancing', 'DNS', 'Firewall', 'SDN'],
          explanation: 'Each concept is from the cloud networking list.',
        },
      ],
    },

    '2': {
      notes: [
        {
          title: 'Assessing a move to the cloud',
          list: [
            '**Current and future requirements**: what the business needs now and expects to need.',
            '**Baseline**: measure how things perform today, so you can compare after the move.',
            '**Feasibility study**: can this realistically be done, and is it worth it?',
            '**Gap analysis**: the difference between where you are and where you need to be, both **business** (skills, processes) and **technical** (systems, integrations).',
            '**Reporting** on **compute**, **network** and **storage** use; **benchmarks** to compare against; **documentation and diagrams** of what exists.',
          ],
        },
        {
          title: 'Money',
          list: [
            '**Capital expenditure (CapEx)**: buying assets up front, like servers, then depreciating them. **Operating expenditure (OpEx)**: ongoing costs, like a monthly cloud bill. Cloud moves spending from CapEx to OpEx.',
            '**Variable vs fixed cost**: cloud bills vary with use; owned hardware is a fixed cost whether used or not.',
            '**Licensing models**: **BYOL** (bring your own licence you already own) or **subscription** (pay per month or year).',
            '**Contracts**, **billing**, and a **request for information (RFI)** to gather details from possible providers.',
            '**Human capital**: **training** and **professional development** so staff can run the new environment.',
          ],
        },
        {
          title: 'Vendor relations',
          list: [
            '**Professional services**: outside help that speeds **time to market**, fills gaps in **skill availability**, and provides **support** and **managed services**.',
            '**SOW** (statement of work): exactly what a vendor will deliver. **SLA** (service level agreement): promised levels like 99.9% uptime, and what happens if they\'re missed.',
            '**Evaluations**: a **pilot** (a small real trial), a **proof of concept** (does it work technically?), a **proof of value** (does it deliver the business benefit?) and **success criteria** agreed beforehand.',
            '**Key stakeholders** and a **point of contact** on each side. **Open-source vs proprietary**: free to change and avoid lock-in, or vendor-backed with support.',
          ],
        },
        {
          title: 'What cloud services offer',
          list: [
            '**Identity and access management**: single sign-on, multifactor authentication and federation.',
            '**Cloud-native applications** (microservices, containers), **data analytics** (machine learning, AI, big data), **digital marketing** (email campaigns, social media), **collaboration** tools, **VDI** (virtual desktops), **subscription services** and **self-service**.',
            '**Autonomous environments**, **IoT** and **blockchain** are covered in area 6.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-2-a', type: 'single',
          stem: 'A CFO notes that moving to the cloud means no more large server purchases every five years, just a monthly bill. Which financial shift is this?',
          options: ['From capital expenditure to operating expenditure', 'From operating expenditure to capital expenditure', 'From variable to fixed cost', 'From subscription to BYOL'],
          answer: 'A',
          explanation: 'Up-front purchases are CapEx; ongoing bills are OpEx.',
          whyWrong: {
            B: 'That\'s the opposite direction.',
            C: 'Cloud costs are usually variable, not fixed.',
            D: 'That\'s a licensing change.',
          },
        },
        {
          id: 'ce-2-b', type: 'single',
          stem: 'Before a migration, a company measures its current application response times so it can compare them afterwards. What is it creating?',
          options: ['A baseline', 'A request for information', 'A statement of work', 'A pilot'],
          answer: 'A',
          explanation: 'A baseline records current performance for later comparison.',
          whyWrong: {
            B: 'An RFI gathers information from vendors.',
            C: 'An SOW defines what a vendor delivers.',
            D: 'A pilot is a small trial.',
          },
        },
        {
          id: 'ce-2-c', type: 'single',
          stem: 'A company already owns database licences and wants to use them on cloud servers instead of paying again. Which licensing model is this?',
          options: ['Pay-as-you-go', 'Subscription', 'Open source', 'BYOL'],
          answer: 'D',
          explanation: 'Bring your own licence reuses licences already owned.',
          whyWrong: {
            A: 'Pay-as-you-go is a billing approach.',
            B: 'A subscription would be a new, recurring payment.',
            C: 'The database is licensed, not open source.',
          },
        },
        {
          id: 'ce-2-d', type: 'single',
          stem: 'Which document states that a provider promises 99.95% uptime and gives credits if it falls short?',
          options: ['RFI', 'Gap analysis', 'SLA', 'SOW'],
          answer: 'C',
          explanation: 'Service level agreements set promised service levels and remedies.',
          whyWrong: {
            A: 'An RFI asks vendors for information.',
            B: 'A gap analysis compares current and needed states.',
            D: 'An SOW lists deliverables for a project.',
          },
        },
        {
          id: 'ce-2-e', type: 'single',
          stem: 'A company runs a short trial to confirm a cloud analytics tool can technically connect to its data. What is this?',
          options: ['SLA', 'Proof of concept', 'Feasibility study', 'Proof of value'],
          answer: 'B',
          explanation: 'A proof of concept tests whether something works technically.',
          whyWrong: {
            A: 'An SLA is a contract term.',
            C: 'A feasibility study weighs whether the whole project is realistic.',
            D: 'Proof of value tests the business benefit.',
          },
        },
        {
          id: 'ce-2-f', type: 'single',
          stem: 'A team lists the skills and systems it has today and the ones the cloud project needs, then the difference between them. What is this?',
          options: ['Gap analysis', 'Benchmark', 'Point of contact', 'Billing report'],
          answer: 'A',
          explanation: 'Gap analysis compares the current state with the required state.',
          whyWrong: {
            B: 'A benchmark is a performance comparison.',
            C: 'A point of contact is a person.',
            D: 'A billing report shows spend.',
          },
        },
        {
          id: 'ce-2-g', type: 'single',
          stem: 'A company has no staff with cloud skills and needs to launch in three months. What helps **MOST**?',
          options: ['Delaying training', 'Writing a longer RFI', 'Engaging professional services', 'Buying more servers'],
          answer: 'C',
          explanation: 'Professional services fill skill gaps and shorten time to market.',
          whyWrong: {
            A: 'Delaying training makes the gap worse.',
            B: 'An RFI gathers information but doesn\'t add skills.',
            D: 'Servers don\'t solve a skills gap.',
          },
        },
        {
          id: 'ce-2-h', type: 'single',
          stem: 'Staff currently sign in to eight cloud apps with eight passwords. Which identity benefit solves this?',
          options: ['VDI', 'Big data', 'A CDN', 'Single sign-on'],
          answer: 'D',
          explanation: 'SSO lets one sign-in cover many apps.',
          whyWrong: {
            A: 'VDI delivers desktops.',
            B: 'Big data is analytics.',
            C: 'A CDN delivers content.',
          },
        },
        {
          id: 'ce-2-i', type: 'pbq', kind: 'match',
          stem: 'Match each document or step to its purpose.',
          items: ['Ask several providers for details about their services', 'Define exactly what a consultant will deliver', 'Agree in advance how a pilot will be judged', 'Test whether a solution delivers the expected business benefit'],
          choices: ['Request for information', 'Statement of work', 'Success criteria', 'Proof of value'],
          answer: ['Request for information', 'Statement of work', 'Success criteria', 'Proof of value'],
          explanation: 'Each item is from the assessment and vendor lists.',
        },
        {
          id: 'ce-2-j', type: 'pbq', kind: 'match',
          stem: 'Match each cost to its type.',
          items: ['Buying a storage array outright', 'A monthly cloud invoice', 'A bill that rises and falls with usage', 'A data-centre lease that costs the same each month'],
          choices: ['Capital expenditure', 'Operating expenditure', 'Variable cost', 'Fixed cost'],
          answer: ['Capital expenditure', 'Operating expenditure', 'Variable cost', 'Fixed cost'],
          explanation: 'Up-front assets are CapEx, ongoing bills OpEx, usage-based costs variable, and steady costs fixed.',
        },
      ],
    },

    '3': {
      notes: [
        {
          title: 'Designing for failure',
          list: [
            '**Redundancy**: more than one of everything important, so a single failure doesn\'t stop the service.',
            '**High availability**: designing so the service stays up, often by running across several data centres (zones).',
            '**Disaster recovery**: the plan for getting back after a major failure.',
            '**Recovery objectives**: **RPO** (recovery point objective) is how much data, in time, you can afford to lose. **RTO** (recovery time objective) is how long you can afford to be down.',
          ],
        },
        {
          title: 'Migration approaches',
          list: [
            '**Lift and shift**: move applications as they are onto cloud servers. Quick, but doesn\'t gain much from cloud features.',
            '**Rip and replace**: throw out the old system and replace it with a cloud-native or SaaS one. Bigger change and cost up front, more benefit later.',
            '**Hybrid**: keep some systems on-premises and move others, linked together.',
            '**Phased**: move in stages, one group of applications at a time, to limit risk.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-3-a', type: 'single',
          stem: 'A business says it can afford to lose at most one hour of data. Which objective is this?',
          options: ['RTO', 'RPO', 'SLA', 'SOW'],
          answer: 'B',
          explanation: 'RPO is the maximum acceptable data loss, measured in time.',
          whyWrong: {
            A: 'RTO is how long it can be down.',
            C: 'An SLA is a provider\'s promise.',
            D: 'An SOW lists deliverables.',
          },
        },
        {
          id: 'ce-3-b', type: 'single',
          stem: 'An app must be running again within four hours of a disaster. Which objective is this?',
          options: ['RPO', 'RTO', 'Baseline', 'Benchmark'],
          answer: 'B',
          explanation: 'RTO is the maximum acceptable downtime.',
          whyWrong: {
            A: 'RPO is about data loss.',
            C: 'A baseline measures current performance.',
            D: 'A benchmark is a comparison point.',
          },
        },
        {
          id: 'ce-3-c', type: 'single',
          stem: 'A company moves its existing servers to cloud VMs unchanged to close a data centre quickly. Which approach is this?',
          options: ['Rip and replace', 'Phased', 'Lift and shift', 'Hybrid'],
          answer: 'C',
          explanation: 'Moving systems as they are is lift and shift.',
          whyWrong: {
            A: 'Rip and replace swaps the system for a new one.',
            B: 'Phased is about doing it in stages.',
            D: 'Hybrid keeps some systems on-premises.',
          },
        },
        {
          id: 'ce-3-d', type: 'single',
          stem: 'A company retires its old in-house email server and moves everyone to a SaaS email service. Which approach is this?',
          options: ['Rip and replace', 'Hybrid', 'Lift and shift', 'Redundancy'],
          answer: 'A',
          explanation: 'Replacing the system with a new cloud service is rip and replace.',
          whyWrong: {
            B: 'Nothing stays on-premises.',
            C: 'Lift and shift would move the same server.',
            D: 'Redundancy is a design principle.',
          },
        },
        {
          id: 'ce-3-e', type: 'single',
          stem: 'A company moves HR systems first, then finance a quarter later, then everything else, checking each stage. Which approach is this?',
          options: ['Rip and replace', 'Disaster recovery', 'Lift and shift', 'Phased'],
          answer: 'D',
          explanation: 'Moving in stages is a phased migration.',
          whyWrong: {
            A: 'Rip and replace is about replacing systems.',
            B: 'DR is recovery planning.',
            C: 'Lift and shift is about moving unchanged.',
          },
        },
        {
          id: 'ce-3-f', type: 'single',
          stem: 'A website runs on two servers in different data centres so it stays online if one fails. Which design principle is this?',
          options: ['Deduplication', 'Lift and shift', 'Capital expenditure', 'Redundancy for high availability'],
          answer: 'D',
          explanation: 'Duplicating servers across locations keeps the service available.',
          whyWrong: {
            A: 'That\'s a storage feature.',
            B: 'That\'s a migration approach.',
            C: 'That\'s a financial term.',
          },
        },
        {
          id: 'ce-3-g', type: 'single',
          stem: 'A company must keep its manufacturing systems on-site for now but moves its websites and email to the cloud, connected by a VPN. Which approach is this?',
          options: ['Hybrid', 'Rip and replace', 'Phased only', 'Lift and shift of everything'],
          answer: 'A',
          explanation: 'Keeping some systems on-premises and linking them to cloud systems is hybrid.',
          whyWrong: {
            B: 'Nothing is being replaced outright.',
            C: 'The key point is that some systems stay.',
            D: 'Not everything moves.',
          },
        },
        {
          id: 'ce-3-h', type: 'pbq', kind: 'match',
          stem: 'Match each migration approach to its description.',
          items: ['Move as-is, quickly', 'Replace with a new cloud system', 'Move in stages to limit risk', 'Some systems stay on-premises, linked to the cloud'],
          choices: ['Lift and shift', 'Rip and replace', 'Phased', 'Hybrid'],
          answer: ['Lift and shift', 'Rip and replace', 'Phased', 'Hybrid'],
          explanation: 'These are the four migration approaches.',
        },
      ],
    },

    '4': {
      notes: [
        {
          title: 'Running things in the cloud',
          list: [
            '**Data management**: **replication** (copies kept in sync elsewhere), **locality** (where data is physically stored) and **backup**.',
            '**Availability**: spreading across **zones** (separate data centres in one region) and **geo-redundancy** (copies in different regions).',
            '**Disposable resources**: servers treated as replaceable; when one breaks, replace it from a template rather than repairing it.',
            '**Monitoring and visibility**: **alerts** when something goes wrong, and **logging** of what happened.',
            '**Optimization**: **auto-scaling** (adding and removing resources with demand) and **right-sizing** (choosing the size that matches real use).',
          ],
        },
        {
          title: 'DevOps',
          list: [
            '**Provisioning** with **infrastructure as code** and **templates**: environments built from files, the same every time.',
            '**CI/CD** (continuous integration / continuous delivery): code changes are built, tested and released automatically.',
            '**Testing in QA environments**: **sandboxing** (an isolated place to try things), **load testing** (how it copes with heavy use) and **regression testing** (making sure old features still work).',
            '**Configuration management**: **orchestration**, **automation**, and **upgrades and patching**.',
            '**API integration**: connecting systems through their APIs.',
          ],
        },
        {
          title: 'Reporting on spend',
          list: [
            'Costs come from **storage**, **network** (especially data leaving the cloud), **compute** and **maintenance**.',
            '**Instances**: **reserved** (commit for one to three years at a discount) or **spot** (spare capacity, cheap, can be taken back at short notice).',
            '**Chargebacks**: billing each department for its own use, made possible by **resource tagging**.',
            '**Licensing type** and **licensing quantity**: make sure you aren\'t paying for more licences than are used.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-4-a', type: 'single',
          stem: 'Finance wants each department charged for the cloud resources it uses. What makes this possible?',
          options: ['Load testing', 'Resource tagging with chargebacks', 'Geo-redundancy', 'Spot instances'],
          answer: 'B',
          explanation: 'Tags identify owners so costs can be charged back.',
          whyWrong: {
            A: 'Load testing checks performance.',
            C: 'Geo-redundancy is about availability.',
            D: 'Spot lowers prices but doesn\'t assign costs.',
          },
        },
        {
          id: 'ce-4-b', type: 'single',
          stem: 'After an update, a feature that worked last month has broken. Which testing should have caught this?',
          options: ['Sandboxing alone', 'Load testing', 'Regression testing', 'Right-sizing'],
          answer: 'C',
          explanation: 'Regression tests check that existing features still work after changes.',
          whyWrong: {
            A: 'A sandbox is a place to test, not a kind of test.',
            B: 'Load testing checks behaviour under heavy use.',
            D: 'Right-sizing is about resource size.',
          },
        },
        {
          id: 'ce-4-c', type: 'single',
          stem: 'A team wants to know whether its app can handle 10,000 users at once before launch day. What should it run?',
          options: ['A load test', 'A chargeback report', 'A regression test', 'A backup'],
          answer: 'A',
          explanation: 'Load testing measures performance under heavy use.',
          whyWrong: {
            B: 'Chargebacks are about cost.',
            C: 'Regression tests check old features.',
            D: 'Backups protect data.',
          },
        },
        {
          id: 'ce-4-d', type: 'single',
          stem: 'A company wants its data copied to a second region in case a whole region goes down. What is this?',
          options: ['Spot instances', 'Chargebacks', 'Geo-redundancy', 'Right-sizing'],
          answer: 'C',
          explanation: 'Copies in different regions survive a regional outage.',
          whyWrong: {
            A: 'Spot is a pricing model.',
            B: 'Chargebacks are about billing.',
            D: 'Right-sizing matches size to use.',
          },
        },
        {
          id: 'ce-4-e', type: 'single',
          stem: 'A web server becomes faulty. Instead of fixing it, the team deletes it and builds a new one from a template in minutes. Which concept is this?',
          options: ['Data locality', 'BYOL', 'Regression testing', 'Disposable resources'],
          answer: 'D',
          explanation: 'Treating servers as replaceable is the disposable resources approach.',
          whyWrong: {
            A: 'Locality is about where data is stored.',
            B: 'BYOL is a licensing model.',
            C: 'Regression testing checks features.',
          },
        },
        {
          id: 'ce-4-f', type: 'single',
          stem: 'A steady database server will run all day, every day, for three years. Which instance pricing saves the most?',
          options: ['Chargeback', 'Reserved', 'Spot', 'On-demand with no commitment'],
          answer: 'B',
          explanation: 'Committing long term to a steady workload earns a big discount.',
          whyWrong: {
            A: 'Chargeback is a billing practice, not a pricing model.',
            C: 'Spot can be taken back at short notice, which a database can\'t risk.',
            D: 'On-demand costs more for always-on use.',
          },
        },
        {
          id: 'ce-4-g', type: 'single',
          stem: 'A report shows the company pays for 300 software licences but only 180 people use the software. What should be reviewed?',
          options: ['Geo-redundancy', 'Data locality', 'Auto-scaling', 'Licensing quantity'],
          answer: 'D',
          explanation: 'Paying for unused licences is a licensing quantity problem.',
          whyWrong: {
            A: 'Geo-redundancy is about availability.',
            B: 'Locality is about where data is stored.',
            C: 'Auto-scaling adjusts servers.',
          },
        },
        {
          id: 'ce-4-h', type: 'single',
          stem: 'A development team wants every code change built, tested and released automatically. What is this?',
          options: ['A chargeback', 'A request for information', 'CI/CD', 'Cold storage'],
          answer: 'C',
          explanation: 'Continuous integration and delivery automate build, test and release.',
          whyWrong: {
            A: 'That\'s a billing practice.',
            B: 'That\'s a procurement document.',
            D: 'That\'s a storage tier.',
          },
        },
        {
          id: 'ce-4-i', type: 'pbq', kind: 'match',
          stem: 'Match each need to the operations concept.',
          items: ['Add servers automatically when traffic rises', 'Move a mostly idle server to a smaller size', 'Be told when a service stops responding', 'Build identical environments from files'],
          choices: ['Auto-scaling', 'Right-sizing', 'Alerts', 'Infrastructure as code'],
          answer: ['Auto-scaling', 'Right-sizing', 'Alerts', 'Infrastructure as code'],
          explanation: 'Each concept is from the operations list.',
        },
        {
          id: 'ce-4-j', type: 'pbq', kind: 'match',
          stem: 'Match each cost item to what drives it.',
          items: ['Customers downloading large videos from the cloud', 'Terabytes kept in buckets', 'Virtual servers running all month', 'Cheap capacity for a batch job that can be interrupted'],
          choices: ['Network (data out)', 'Storage', 'Compute', 'Spot instances'],
          answer: ['Network (data out)', 'Storage', 'Compute', 'Spot instances'],
          explanation: 'Each cost comes from one area of cloud spend.',
        },
      ],
    },

    '5': {
      notes: [
        {
          title: 'Risk management',
          list: [
            '**Risk assessment**: start with an **asset inventory**, **classify** each asset by importance and sensitivity, and give it an **owner**.',
            '**Risk response**: **mitigation** (reduce it), **acceptance** (live with it), **avoidance** (stop the risky activity) or **transfer** (move it to someone else, such as through insurance or a contract).',
            '**Documentation**: record **findings** and keep a **risk register** listing each risk, its owner and its response.',
            '**Vendor lock-in**: depending so heavily on one provider that leaving is hard. **Data portability**: being able to get your data out in a usable form.',
          ],
        },
        {
          title: 'Policies and procedures',
          list: [
            '**Standard operating procedures**, **change management** and **resource management** (who can create what, and how it\'s tracked).',
            '**Security policies**, including **incident response**; **access and control policies**; **department-specific policies**; and **communication policies** (who tells whom, and how, especially during incidents).',
          ],
        },
        {
          title: 'Compliance',
          list: [
            '**Data sovereignty**: data is subject to the laws of the country where it\'s stored.',
            '**Regulatory concerns** (laws such as privacy rules), **industry-based requirements** (such as PCI DSS for card payments or healthcare privacy rules), **international standards** (such as ISO 27001) and provider **certifications** that show they meet them.',
          ],
        },
        {
          title: 'Security',
          list: [
            'A **threat** is something that could cause harm; a **vulnerability** is a weakness it could exploit.',
            '**Security assessments**: **penetration testing** (simulated attacks), **vulnerability scanning** and **application scanning**.',
            '**Data categories**: **public**, **private** and **sensitive**.',
            '**Confidentiality** through **encryption** and **sanitization** (wiping data properly). **Integrity** through **validation**. **Availability** through **backup** and **recovery**. A **breach** is when data gets out to people who shouldn\'t have it.',
            '**Application and infrastructure security**: **audit** logs, **access** control, **authorization** and **hardening**.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-5-a', type: 'single',
          stem: 'A company buys cyber insurance to cover losses from a data breach. Which risk response is this?',
          options: ['Transfer', 'Acceptance', 'Avoidance', 'Mitigation'],
          answer: 'A',
          explanation: 'Insurance moves the financial impact to someone else.',
          whyWrong: {
            B: 'Acceptance means living with it.',
            C: 'Avoidance means stopping the activity.',
            D: 'Mitigation reduces the risk itself.',
          },
        },
        {
          id: 'ce-5-b', type: 'single',
          stem: 'A company decides not to launch a feature because storing the required data would carry too much legal risk. Which response is this?',
          options: ['Transfer', 'Avoidance', 'Mitigation', 'Acceptance'],
          answer: 'B',
          explanation: 'Not doing the risky activity at all is avoidance.',
          whyWrong: {
            A: 'Nothing is moved to another party.',
            C: 'They aren\'t reducing it; they\'re removing it.',
            D: 'They aren\'t accepting the risk.',
          },
        },
        {
          id: 'ce-5-c', type: 'single',
          stem: 'Where should identified risks, their owners and planned responses be recorded?',
          options: ['A CDN', 'A risk register', 'A billing report', 'A statement of work'],
          answer: 'B',
          explanation: 'A risk register tracks each risk and how it\'s handled.',
          whyWrong: {
            A: 'A CDN delivers content.',
            C: 'A billing report shows spend.',
            D: 'An SOW lists deliverables.',
          },
        },
        {
          id: 'ce-5-d', type: 'single',
          stem: 'A company worries that its data is stored in a format only one provider\'s tools can read. Which concern is this?',
          options: ['Data sanitization', 'Integrity validation', 'Data portability and vendor lock-in', 'Penetration testing'],
          answer: 'C',
          explanation: 'Being unable to move data easily is a portability problem that leads to lock-in.',
          whyWrong: {
            A: 'Sanitization is wiping data.',
            B: 'Validation checks data is correct.',
            D: 'Pen testing simulates attacks.',
          },
        },
        {
          id: 'ce-5-e', type: 'single',
          stem: 'A company hires testers to try to break into its cloud application, as an attacker would. What is this?',
          options: ['Penetration testing', 'Gap analysis', 'Load testing', 'Vulnerability scanning'],
          answer: 'A',
          explanation: 'Simulated attacks are penetration tests.',
          whyWrong: {
            B: 'Gap analysis compares states.',
            C: 'Load testing checks performance.',
            D: 'Scanning finds known weaknesses automatically, without exploiting them.',
          },
        },
        {
          id: 'ce-5-f', type: 'single',
          stem: 'A European company must keep customer data within the EU because of local law. Which concept is this?',
          options: ['Right-sizing', 'Sanitization', 'Data portability', 'Data sovereignty'],
          answer: 'D',
          explanation: 'Data is subject to the laws of where it\'s stored, so location matters.',
          whyWrong: {
            A: 'Right-sizing is about resources.',
            B: 'Sanitization is wiping data.',
            C: 'Portability is about moving data.',
          },
        },
        {
          id: 'ce-5-g', type: 'single',
          stem: 'Before old cloud storage volumes are deleted, the data on them is securely wiped. Which part of the CIA triad does this protect?',
          options: ['Integrity', 'Availability', 'Accounting', 'Confidentiality'],
          answer: 'D',
          explanation: 'Sanitization stops data being read by others, protecting confidentiality.',
          whyWrong: {
            A: 'Integrity is about correctness.',
            B: 'Availability is about access when needed.',
            C: 'Accounting isn\'t part of the CIA triad.',
          },
        },
        {
          id: 'ce-5-h', type: 'single',
          stem: 'A company takes card payments in its cloud shop. Which requirement applies because of its industry?',
          options: ['A risk register', 'PCI DSS', 'BYOL', 'Geo-redundancy'],
          answer: 'B',
          explanation: 'PCI DSS is the industry standard for handling card data.',
          whyWrong: {
            A: 'A register is a document, not an industry requirement.',
            C: 'BYOL is licensing.',
            D: 'Geo-redundancy is a design choice.',
          },
        },
        {
          id: 'ce-5-i', type: 'pbq', kind: 'match',
          stem: 'Match each risk response to the example.',
          items: ['Adding MFA to reduce account takeovers', 'Deciding a low-impact risk isn\'t worth fixing', 'Insuring against outage losses', 'Cancelling a project that is too risky'],
          choices: ['Mitigation', 'Acceptance', 'Transfer', 'Avoidance'],
          answer: ['Mitigation', 'Acceptance', 'Transfer', 'Avoidance'],
          explanation: 'These are the four risk responses.',
        },
        {
          id: 'ce-5-j', type: 'pbq', kind: 'match',
          stem: 'Match each security measure to what it protects.',
          items: ['Encrypting stored files', 'Checking data hasn\'t been altered', 'Keeping backups to restore after a failure'],
          choices: ['Confidentiality', 'Integrity', 'Availability'],
          answer: ['Confidentiality', 'Integrity', 'Availability'],
          explanation: 'Encryption keeps data private, validation checks it\'s unchanged, and backups keep it available.',
        },
      ],
    },

    '6': {
      notes: [
        {
          title: 'Where cloud is heading',
          text: 'This area has no CompTIA objectives behind it, so these notes stick to technology that\'s already in wide use.',
          list: [
            '**Artificial intelligence and machine learning** as cloud services: providers rent out ready-made AI (translation, image recognition, chat assistants) and the GPUs to train custom models, so companies don\'t buy that hardware themselves.',
            '**Serverless computing**: code that runs only when triggered and is billed per run, with no servers to manage.',
            '**Edge computing**: processing close to where data is produced (factories, shops, phones) to cut delay, with the cloud handling storage and heavy analysis.',
            '**Internet of Things (IoT)**: sensors and devices sending data to cloud platforms that store and analyse it.',
            '**Containers and Kubernetes** as the standard way to package and run applications across clouds.',
            '**Autonomous environments**: systems that adjust themselves, such as auto-scaling and self-healing services that replace failed parts.',
            '**Blockchain**: a shared ledger that many parties can add to but no one can quietly change. Providers offer it as a managed service, though real business uses are narrower than once expected.',
          ],
        },
      ],
      questions: [
        {
          id: 'ce-6-a', type: 'single',
          stem: 'A factory processes camera footage on-site to spot defects instantly and sends only summaries to the cloud. Which trend is this?',
          options: ['BYOL', 'Cold storage', 'Edge computing', 'Lift and shift'],
          answer: 'C',
          explanation: 'Processing near the source to cut delay is edge computing.',
          whyWrong: {
            A: 'That\'s licensing.',
            B: 'That\'s a storage tier.',
            D: 'That\'s a migration approach.',
          },
        },
        {
          id: 'ce-6-b', type: 'single',
          stem: 'A small company wants to use image recognition without buying GPUs or training its own model. What should it use?',
          options: ['A cloud AI service through an API', 'A CDN', 'A risk register', 'A new on-premises data centre'],
          answer: 'A',
          explanation: 'Providers offer ready-made AI services that are called through an API.',
          whyWrong: {
            B: 'A CDN delivers content.',
            C: 'A register tracks risks.',
            D: 'That\'s the expense it wants to avoid.',
          },
        },
        {
          id: 'ce-6-c', type: 'single',
          stem: 'A service notices a failed component and replaces it automatically, with no one stepping in. Which idea is this?',
          options: ['Capital expenditure', 'Autonomous (self-healing) environments', 'A phased migration', 'Data sovereignty'],
          answer: 'B',
          explanation: 'Systems that fix and adjust themselves are autonomous environments.',
          whyWrong: {
            A: 'That\'s a finance term.',
            C: 'That\'s a migration approach.',
            D: 'That\'s about legal jurisdiction.',
          },
        },
        {
          id: 'ce-6-d', type: 'single',
          stem: 'Several shipping companies want a shared record of handovers that none of them can quietly change. Which technology fits?',
          options: ['Blockchain', 'Serverless', 'VDI', 'Cold storage'],
          answer: 'A',
          explanation: 'A blockchain is a shared ledger that can\'t be altered without everyone seeing it.',
          whyWrong: {
            B: 'Serverless is a way to run code.',
            C: 'VDI delivers desktops.',
            D: 'Cold storage is a storage tier.',
          },
        },
        {
          id: 'ce-6-e', type: 'pbq', kind: 'match',
          stem: 'Match each technology to its description.',
          items: ['Code that runs only when triggered, billed per run', 'Sensors sending readings to a cloud platform', 'Packaging apps to run the same anywhere', 'Processing data close to where it\'s produced'],
          choices: ['Serverless', 'IoT', 'Containers', 'Edge computing'],
          answer: ['Serverless', 'IoT', 'Containers', 'Edge computing'],
          explanation: 'Each technology is from this area\'s list.',
        },
      ],
    },
  },
});
