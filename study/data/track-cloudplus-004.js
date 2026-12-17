// study/data/track-cloudplus-004.js
// CompTIA Cloud+ CV0-004 (V4): a write-up and practice questions for each objective.
// The domains, weights and objective titles live in study/tracks.js; this file holds what's under
// them. The shape is described at the top of study/objectives.js.
// Every question here is original. Example addresses use the documentation ranges
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) and example.com names.
StudyData.addTrack({
  id: 'cloudplus-004',
  objectives: {

    // ---------- 1.0 Cloud Architecture ----------

    '1.1': {
      notes: [
        {
          title: 'Service models',
          list: [
            '**IaaS**: the provider runs the hardware, network and hypervisor; you get virtual machines, storage and networks and manage the OS and everything above it.',
            '**PaaS**: the provider also runs the OS and runtime; you deploy code and data. Managed databases and app platforms are examples.',
            '**SaaS**: the provider runs the whole application; you manage users, settings and your data.',
            '**FaaS** (serverless functions): you upload a function that runs when triggered by an event and you pay per execution. Nothing runs (or is billed) when idle.',
          ],
        },
        {
          title: 'Shared responsibility model',
          list: [
            'The provider always secures the physical data centres, hardware and the virtualization layer ("security of the cloud").',
            'The customer always owns their data, their user accounts and who has access ("security in the cloud").',
            'Everything in between shifts with the model: in IaaS you patch the OS; in PaaS the provider does; in SaaS you mostly manage access and configuration.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.1-a', type: 'single',
          stem: 'A team wants to run a small piece of code each time a file lands in storage, with no servers to manage and no charge when it isn\'t running. Which service model fits **BEST**?',
          options: ['IaaS', 'FaaS', 'SaaS', 'A dedicated host'],
          answer: 'B',
          explanation: 'Functions run on events and are billed per execution, with no idle servers.',
          whyWrong: {
            A: 'IaaS means managing VMs that run (and cost) all the time.',
            C: 'SaaS is a finished application, not custom code.',
            D: 'A dedicated host is a whole physical server.',
          },
        },
        {
          id: 'cp-1.1-b', type: 'single',
          stem: 'A company runs its web servers on IaaS virtual machines. A critical OS vulnerability is announced. Who is responsible for patching the guest OS?',
          options: ['The customer', 'The cloud provider', 'The hypervisor vendor', 'Nobody, because cloud VMs patch themselves'],
          answer: 'A',
          explanation: 'In IaaS, the customer manages the operating system and everything above it.',
          whyWrong: {
            B: 'The provider secures the hardware and hypervisor, not the guest OS.',
            C: 'The hypervisor vendor doesn\'t patch customer VMs.',
            D: 'IaaS VMs don\'t patch themselves unless the customer sets that up.',
          },
        },
        {
          id: 'cp-1.1-c', type: 'single',
          stem: 'Developers want to deploy their web app code without managing operating systems or runtimes, but they still write the app themselves. Which model fits?',
          options: ['SaaS', 'On-premises', 'IaaS', 'PaaS'],
          answer: 'D',
          explanation: 'PaaS runs the OS and runtime so developers only deploy code.',
          whyWrong: {
            A: 'SaaS is someone else\'s finished app.',
            B: 'On-premises means running everything yourself.',
            C: 'IaaS leaves the OS to the customer.',
          },
        },
        {
          id: 'cp-1.1-d', type: 'single',
          stem: 'Under the shared responsibility model, which is **ALWAYS** the customer\'s responsibility, whatever the service model?',
          options: ['The physical data centre', 'The hypervisor', 'Their data and who can access it', 'The provider\'s network hardware'],
          answer: 'C',
          explanation: 'Customers always own their data and access management.',
          whyWrong: {
            A: 'The provider secures the facility.',
            B: 'The provider runs the hypervisor.',
            D: 'The provider runs its network hardware.',
          },
        },
        {
          id: 'cp-1.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each workload to the service model.',
          items: ['Hosted email and calendar for all staff', 'VMs where the team installs its own OS hardening', 'A managed app platform that runs uploaded code', 'Resizing images whenever one is uploaded'],
          choices: ['SaaS', 'IaaS', 'PaaS', 'FaaS'],
          answer: ['SaaS', 'IaaS', 'PaaS', 'FaaS'],
          explanation: 'Finished apps are SaaS, raw VMs IaaS, managed runtimes PaaS, and event-triggered code FaaS.',
        },
      ],
    },

    '1.2': {
      notes: [
        {
          title: 'Resource availability',
          list: [
            '**Region**: a geographic area with its own set of data centres. **Availability zone**: one or more separate data centres inside a region, with independent power and networking. Spreading across zones survives a data-centre failure; across regions survives a regional one.',
            '**Cloud bursting**: running normally on-premises (or in a private cloud) and overflowing into public cloud at peak times.',
            '**Edge computing**: processing data close to where it\'s produced or used, to cut latency.',
            '**Availability monitoring**: health checks and uptime tracking that trigger alerts or failover.',
          ],
        },
        {
          title: 'Disaster recovery',
          list: [
            '**RTO** (recovery time objective): how long the service can be down.',
            '**RPO** (recovery point objective): how much data, measured in time, can be lost. An RPO of 15 minutes needs backups or replication at least every 15 minutes.',
            '**Hot site**: fully running and up to date; take over in minutes. **Warm site**: equipment ready but data needs restoring; hours. **Cold site**: space and power only; days.',
            '**Multicloud tenancy**: using more than one provider, to avoid depending on one or to use each where it\'s strongest. It adds complexity.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.2-a', type: 'single',
          stem: 'A company can lose no more than five minutes of order data in a disaster. Which value does this set?',
          options: ['Availability zone count', 'Region', 'RPO', 'RTO'],
          answer: 'C',
          explanation: 'RPO is the maximum acceptable data loss, measured in time.',
          whyWrong: {
            A: 'Zone count is an architecture choice, not the objective.',
            B: 'A region is a location.',
            D: 'RTO is how long the service may be down.',
          },
        },
        {
          id: 'cp-1.2-b', type: 'single',
          stem: 'An app must keep running if one data centre in a region loses power. What is the **MOST** cost-effective design?',
          options: ['Use a bigger instance', 'Run in a second region only', 'Use a cold site', 'Run instances across multiple availability zones'],
          answer: 'D',
          explanation: 'Availability zones are separate data centres in the same region, built for this.',
          whyWrong: {
            A: 'A bigger instance is still in one place.',
            B: 'Multi-region costs more and isn\'t needed for a single data-centre failure.',
            C: 'A cold site takes days to bring up.',
          },
        },
        {
          id: 'cp-1.2-c', type: 'single',
          stem: 'A retailer runs its shop in its own data centre but sends extra traffic to a public cloud during holiday sales. What is this called?',
          options: ['Edge computing', 'Cloud bursting', 'A hot site', 'Multicloud tenancy'],
          answer: 'B',
          explanation: 'Overflowing into public cloud at peaks is cloud bursting.',
          whyWrong: {
            A: 'Edge computing moves processing closer to users.',
            C: 'A hot site is a DR standby.',
            D: 'Multicloud means using several providers.',
          },
        },
        {
          id: 'cp-1.2-d', type: 'single',
          stem: 'A bank\'s DR plan requires the backup site to take over within minutes with current data. Which type of site is needed?',
          options: ['Hot site', 'Cold site', 'Warm site', 'An archive tier'],
          answer: 'A',
          explanation: 'Only a hot site is running and up to date.',
          whyWrong: {
            B: 'A cold site takes days.',
            C: 'A warm site needs hours to restore data.',
            D: 'Archive storage is for long-term retention, with slow retrieval.',
          },
        },
        {
          id: 'cp-1.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each term to its description.',
          items: ['Maximum time a service may be down', 'Processing data close to factory sensors', 'Separate data centres inside one region', 'Space and power only, available in days'],
          choices: ['RTO', 'Edge computing', 'Availability zones', 'Cold site'],
          answer: ['RTO', 'Edge computing', 'Availability zones', 'Cold site'],
          explanation: 'Each term is from the availability list.',
        },
      ],
    },

    '1.3': {
      notes: [
        {
          title: 'Connecting to the cloud',
          list: [
            '**Public** connections go over the internet. **Private** connections don\'t.',
            '**VPN**: an encrypted tunnel over the internet, quick to set up and cheap.',
            '**Dedicated connections**: a private circuit from your site to the provider (AWS Direct Connect, Azure ExpressRoute). More consistent latency and bandwidth.',
          ],
        },
        {
          title: 'Network services',
          list: [
            '**Application load balancer**: works at layer 7, routing by URL path, host name or headers.',
            '**Network load balancer**: works at layer 4 (TCP/UDP), very fast, passes traffic through without reading it.',
            '**Application gateway**: a layer 7 load balancer, often with a web application firewall built in (the Azure name).',
            '**CDN**: copies content to servers around the world so users load it from nearby.',
            '**Firewalls**: control traffic in and out.',
          ],
        },
        {
          title: 'VPCs, routing and switching',
          list: [
            '**VPC** (virtual private cloud): your own isolated network in the provider\'s cloud, split into **subnets**.',
            '**Peering**: connects two VPCs directly. It isn\'t transitive: if A peers with B and B with C, A can\'t reach C through B.',
            '**Transit gateway**: a hub that connects many VPCs and on-premises networks, instead of a mesh of peerings.',
            '**Routing and switching**: **VLANs**, **SDN** (software-defined networking, where the network is configured centrally by software), **BGP** (used with dedicated connections to exchange routes), **static routes** and **route tables** (which control where each subnet\'s traffic goes).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.3-a', type: 'single',
          stem: 'A company has 25 VPCs that all need to reach each other and the on-premises network. Which design is easiest to manage?',
          options: ['A transit gateway as a central hub', 'A separate VPN from each VPC to every other VPC', 'Peering every VPC with every other VPC', 'A CDN'],
          answer: 'A',
          explanation: 'A transit gateway connects many networks through one hub.',
          whyWrong: {
            B: 'That\'s a mesh of VPNs, even harder to manage.',
            C: 'A full mesh of 25 VPCs needs 300 peerings.',
            D: 'A CDN caches content for users.',
          },
        },
        {
          id: 'cp-1.3-b', type: 'single',
          stem: 'A web app sends /api requests to one group of servers and /images to another. Which load balancer can do this?',
          options: ['A transit gateway', 'Network load balancer', 'Application load balancer', 'A static route'],
          answer: 'C',
          explanation: 'Layer 7 load balancers can route by URL path.',
          whyWrong: {
            A: 'A transit gateway connects networks.',
            B: 'A layer 4 load balancer doesn\'t read URLs.',
            D: 'A route sends traffic by IP address, not URL.',
          },
        },
        {
          id: 'cp-1.3-c', type: 'single',
          stem: 'A company moving large amounts of data needs consistent latency and bandwidth between its data centre and the cloud, not over the internet. What should it use?',
          options: ['A CDN', 'VPC peering', 'A site-to-site VPN', 'A dedicated connection'],
          answer: 'D',
          explanation: 'A dedicated circuit to the provider avoids the internet and gives predictable performance.',
          whyWrong: {
            A: 'A CDN serves content to users.',
            B: 'Peering connects VPCs to each other.',
            C: 'A VPN still runs over the internet.',
          },
        },
        {
          id: 'cp-1.3-d', type: 'single',
          stem: 'VPC A is peered with VPC B, and VPC B is peered with VPC C. A server in A can\'t reach a server in C. Why?',
          options: ['B\'s firewall must be disabled', 'Peering isn\'t transitive, so A needs its own connection to C', 'VPCs can never talk to each other', 'The CDN is down'],
          answer: 'B',
          explanation: 'Traffic can\'t pass through one peered VPC to reach another.',
          whyWrong: {
            A: 'Even with no firewall, peering doesn\'t pass traffic on.',
            C: 'Peering or a transit gateway connects VPCs.',
            D: 'A CDN doesn\'t route between VPCs.',
          },
        },
        {
          id: 'cp-1.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the network service.',
          items: ['Serve videos quickly to users in many countries', 'Spread millions of TCP connections across servers at high speed', 'Decide where each subnet\'s traffic goes', 'An encrypted tunnel to the cloud over the internet'],
          choices: ['CDN', 'Network load balancer', 'Route table', 'VPN'],
          answer: ['CDN', 'Network load balancer', 'Route table', 'VPN'],
          explanation: 'Each service is from the cloud networking list.',
        },
      ],
    },

    '1.4': {
      notes: [
        {
          title: 'Storage types',
          list: [
            '**Object storage**: files stored as objects with metadata in buckets, reached over HTTP APIs. Scales almost without limit; good for backups, media and static websites (Amazon S3, Azure Blob).',
            '**Block storage**: raw volumes attached to a VM like a disk. Lowest latency; used for OS disks and databases.',
            '**File storage**: a shared filesystem over NFS or SMB that many servers mount at once.',
          ],
        },
        {
          title: 'Tiers, disks, cost and performance',
          list: [
            '**Hot**: frequent access, highest storage cost, lowest access cost. **Warm** (cool): infrequent access. **Cold**: rare access. **Archive**: cheapest to store but retrieval can take hours and costs more.',
            '**SSD** volumes for high IOPS and low latency; **HDD** volumes for cheap, large, sequential throughput like logs.',
            '**Performance implications**: IOPS, throughput and latency depend on the disk type and volume size.',
            '**Cost implications**: you pay for capacity, for requests, and for retrieval from cold tiers and data leaving the cloud.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.4-a', type: 'single',
          stem: 'A company must keep seven years of financial records that will almost never be read, as cheaply as possible. Which tier fits?',
          options: ['Hot', 'SSD block storage', 'Warm', 'Archive'],
          answer: 'D',
          explanation: 'Archive is the cheapest for data that\'s rarely retrieved and can wait hours.',
          whyWrong: {
            A: 'Hot is for frequent access and costs the most to store.',
            B: 'SSD volumes are expensive and for active workloads.',
            C: 'Warm costs more than archive for data that\'s almost never read.',
          },
        },
        {
          id: 'cp-1.4-b', type: 'single',
          stem: 'A database VM needs a low-latency disk with high IOPS. Which storage should be attached?',
          options: ['SSD block storage', 'Object storage', 'HDD file storage', 'Archive tier'],
          answer: 'A',
          explanation: 'Block storage on SSDs gives the lowest latency for databases.',
          whyWrong: {
            B: 'Object storage is reached over HTTP and isn\'t a disk.',
            C: 'HDD file shares are slower.',
            D: 'Archive retrieval takes hours.',
          },
        },
        {
          id: 'cp-1.4-c', type: 'single',
          stem: 'Ten web servers need to read and write the same set of uploaded files at the same time. Which storage type fits?',
          options: ['Local ephemeral disks', 'Block storage attached to one VM', 'File storage', 'Archive storage'],
          answer: 'C',
          explanation: 'A shared filesystem (NFS or SMB) can be mounted by many servers at once.',
          whyWrong: {
            A: 'Each server\'s local disk is separate and may be lost.',
            B: 'A block volume is normally attached to one VM.',
            D: 'Archive is too slow.',
          },
        },
        {
          id: 'cp-1.4-d', type: 'single',
          stem: 'A team moved log files to the cold tier, but their monthly bill went up because they read the logs every day. Why?',
          options: ['Cold tiers store data on SSDs', 'Cold tiers charge more for each retrieval', 'Cold storage is always more expensive', 'Logs can\'t be stored in cold tiers'],
          answer: 'B',
          explanation: 'Cold tiers are cheap to store but expensive to read often.',
          whyWrong: {
            A: 'Media type isn\'t the reason.',
            C: 'Cold storage is cheaper to keep data in.',
            D: 'Logs can be stored there.',
          },
        },
        {
          id: 'cp-1.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each workload to the storage choice.',
          items: ['Images for a website, reached by URL', 'A VM\'s operating system disk', 'A shared team drive mounted by several servers', 'Last month\'s data, read a few times a quarter'],
          choices: ['Object storage', 'Block storage', 'File storage', 'Warm (cool) tier'],
          answer: ['Object storage', 'Block storage', 'File storage', 'Warm (cool) tier'],
          explanation: 'Each workload fits one storage type or tier.',
        },
      ],
    },

    '1.5': {
      notes: [
        {
          title: 'Cloud-native design',
          list: [
            '**Cloud-provided managed services**: let the provider run databases, queues and caches so you don\'t patch or scale them yourself.',
            '**Microservices**: an app split into small services that each do one job and can be deployed and scaled separately.',
            '**Loosely coupled architecture**: services talk through APIs or queues and don\'t depend on each other\'s internals, so one can fail or change without breaking the rest.',
            '**Fan-out**: one message or event is sent to many receivers at once, such as an order event going to billing, shipping and email services.',
            '**Service discovery**: services find each other by name through a registry or DNS, because instances come and go with changing addresses.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.5-a', type: 'single',
          stem: 'When an order is placed, the billing, inventory and email services all need to know. Which pattern sends one event to all three?',
          options: ['Fan-out', 'Service discovery', 'Vertical scaling', 'A monolith'],
          answer: 'A',
          explanation: 'Fan-out delivers one message to many subscribers.',
          whyWrong: {
            B: 'Service discovery finds where services are.',
            C: 'Vertical scaling makes a server bigger.',
            D: 'A monolith is one big application.',
          },
        },
        {
          id: 'cp-1.5-b', type: 'single',
          stem: 'Container instances are created and destroyed constantly, so their IP addresses keep changing. How do other services find them?',
          options: ['Tagging', 'Hard-coded IP addresses', 'Service discovery', 'A cold site'],
          answer: 'C',
          explanation: 'Service discovery keeps a current list of instances by name.',
          whyWrong: {
            A: 'Tags label resources for cost and management.',
            B: 'Hard-coded addresses break when instances change.',
            D: 'A cold site is for DR.',
          },
        },
        {
          id: 'cp-1.5-c', type: 'single',
          stem: 'A failure in the email service brings down the whole shop, because the checkout code calls it directly and waits. Which change helps **MOST**?',
          options: ['Move both into one server', 'Loosely couple them with a message queue', 'Use a larger VM', 'Remove the email service'],
          answer: 'B',
          explanation: 'A queue lets checkout finish while email catches up later.',
          whyWrong: {
            A: 'Merging them increases coupling.',
            C: 'A bigger VM doesn\'t stop the dependency.',
            D: 'Customers still need emails.',
          },
        },
        {
          id: 'cp-1.5-d', type: 'single',
          stem: 'A small team doesn\'t want to patch, back up and scale its own database servers. What should it use?',
          options: ['Ephemeral storage', 'A dedicated host', 'More VMs', 'A provider-managed database service'],
          answer: 'D',
          explanation: 'Managed services hand patching, backup and scaling to the provider.',
          whyWrong: {
            A: 'Ephemeral storage loses data.',
            B: 'A dedicated host is still self-managed.',
            C: 'More VMs means more to manage.',
          },
        },
        {
          id: 'cp-1.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each concept to its description.',
          items: ['Small services, each deployed on its own', 'Services interact only through APIs or queues', 'One event delivered to many services', 'Finding a service\'s current address by name'],
          choices: ['Microservices', 'Loose coupling', 'Fan-out', 'Service discovery'],
          answer: ['Microservices', 'Loose coupling', 'Fan-out', 'Service discovery'],
          explanation: 'These are the cloud-native terms in the objectives.',
        },
      ],
    },

    '1.6': {
      notes: [
        {
          title: 'Running containers',
          list: [
            '**Stand-alone**: containers run directly with a runtime like Docker on one host. Fine for small setups.',
            '**Workload orchestration**: a platform like Kubernetes schedules containers across many hosts, restarts failed ones, scales them and rolls out updates.',
            '**Networking / port mapping**: a container\'s port is published on the host, for example host port 8080 to container port 80 (`docker run -p 8080:80`).',
          ],
        },
        {
          title: 'Storage and images',
          list: [
            '**Ephemeral storage**: the container\'s own writable layer. It\'s lost when the container is removed or replaced.',
            '**Persistent volumes**: storage that lives outside the container and survives restarts and replacements. Databases need these.',
            '**Image registries**: where container images are stored and pulled from. Public (Docker Hub) or private (a company\'s own registry).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.6-a', type: 'single',
          stem: 'A database running in a container loses all its data every time the container is redeployed. What should be added?',
          options: ['A persistent volume', 'Port mapping', 'A public registry', 'More ephemeral storage'],
          answer: 'A',
          explanation: 'Persistent volumes keep data outside the container\'s life cycle.',
          whyWrong: {
            B: 'Port mapping is for networking.',
            C: 'A registry stores images, not data.',
            D: 'Ephemeral storage is what\'s being lost.',
          },
        },
        {
          id: 'cp-1.6-b', type: 'single',
          stem: 'A web container listens on port 80. Users must reach it on the host\'s port 8080. What configures this?',
          options: ['A persistent volume', 'An image registry', 'Port mapping 8080:80', 'Host affinity'],
          answer: 'C',
          explanation: 'Port mapping publishes a container port on a host port.',
          whyWrong: {
            A: 'Volumes are storage.',
            B: 'Registries store images.',
            D: 'Host affinity is a VM placement rule.',
          },
        },
        {
          id: 'cp-1.6-c', type: 'single',
          stem: 'A company runs 300 containers across 40 hosts and needs failed containers restarted automatically. What does it need?',
          options: ['More ephemeral storage', 'A workload orchestration platform such as Kubernetes', 'Stand-alone Docker on each host', 'A larger image registry'],
          answer: 'B',
          explanation: 'Orchestration schedules, restarts and scales containers across many hosts.',
          whyWrong: {
            A: 'Storage doesn\'t restart containers.',
            C: 'Stand-alone hosts don\'t coordinate with each other.',
            D: 'A registry only stores images.',
          },
        },
        {
          id: 'cp-1.6-d', type: 'single',
          stem: 'A company doesn\'t want its internal container images visible on the internet. Where should it store them?',
          options: ['A public registry', 'Ephemeral storage', 'A CDN', 'A private image registry'],
          answer: 'D',
          explanation: 'A private registry requires authentication to pull images.',
          whyWrong: {
            A: 'Public registries can be pulled by anyone.',
            B: 'Ephemeral storage disappears.',
            C: 'A CDN serves public content.',
          },
        },
        {
          id: 'cp-1.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each container concept to its description.',
          items: ['Storage that survives a container being replaced', 'Storage lost when the container is removed', 'Where images are pulled from', 'Running containers on one host without a scheduler'],
          choices: ['Persistent volume', 'Ephemeral storage', 'Image registry', 'Stand-alone'],
          answer: ['Persistent volume', 'Ephemeral storage', 'Image registry', 'Stand-alone'],
          explanation: 'These are the container terms in the objectives.',
        },
      ],
    },

    '1.7': {
      notes: [
        {
          title: 'Hosts and VMs',
          list: [
            '**Stand-alone**: one hypervisor host on its own; if it fails, its VMs go down.',
            '**Clustering**: several hosts managed together, so VMs can move or restart on another host if one fails.',
            '**Cloning**: copying a VM to create identical ones quickly (generalise it first so names and IDs aren\'t duplicated).',
            '**Host affinity**: rules that keep VMs together on the same host, for example two that talk constantly. **Anti-affinity** keeps them apart, so redundant VMs don\'t fail together.',
            '**Hardware pass-through**: giving a VM direct access to a physical device such as a GPU or NIC, for near-native performance. That VM usually can\'t be live-migrated.',
          ],
        },
        {
          title: 'Networks and storage',
          list: [
            '**VM networks**: virtual switches connecting VMs to each other and the physical network.',
            '**Overlay networks**: virtual networks carried inside another network (for example VXLAN), so VMs on different hosts share one logical network.',
            '**Storage**: **local** disks on the host (fast but tied to it), a **SAN** (block storage over a dedicated network), or **NAS** (file storage over the normal network). Shared storage is needed for live migration between hosts.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.7-a', type: 'single',
          stem: 'Two domain controller VMs must never end up on the same physical host. Which rule should be set?',
          options: ['Anti-affinity', 'Hardware pass-through', 'Affinity', 'Cloning'],
          answer: 'A',
          explanation: 'Anti-affinity keeps VMs on different hosts so a single failure doesn\'t take both.',
          whyWrong: {
            B: 'Pass-through gives a VM a physical device.',
            C: 'Affinity keeps them together.',
            D: 'Cloning copies VMs.',
          },
        },
        {
          id: 'cp-1.7-b', type: 'single',
          stem: 'A machine learning VM needs direct, near-native access to a physical GPU. What should be configured?',
          options: ['NAS storage', 'Anti-affinity', 'Hardware pass-through', 'An overlay network'],
          answer: 'C',
          explanation: 'Pass-through gives the VM the physical device directly.',
          whyWrong: {
            A: 'NAS is file storage.',
            B: 'Anti-affinity is a placement rule.',
            D: 'Overlay networks are virtual networks.',
          },
        },
        {
          id: 'cp-1.7-c', type: 'single',
          stem: 'VMs must restart on another host automatically if their host fails. What is needed?',
          options: ['More RAM on the one host', 'Local disks only', 'A stand-alone host', 'A cluster of hosts with shared storage'],
          answer: 'D',
          explanation: 'Clustering with shared storage lets VMs restart elsewhere.',
          whyWrong: {
            A: 'More RAM doesn\'t prevent a host failure.',
            B: 'Local disks tie VMs to one host.',
            C: 'A stand-alone host has nowhere to fail over to.',
          },
        },
        {
          id: 'cp-1.7-d', type: 'single',
          stem: 'A team needs 20 identical test servers based on one configured VM. What is the quickest method?',
          options: ['Install each from scratch', 'Clone the configured VM', 'Use hardware pass-through', 'Set an affinity rule'],
          answer: 'B',
          explanation: 'Cloning copies a configured VM quickly.',
          whyWrong: {
            A: 'Manual installs are slow and inconsistent.',
            C: 'Pass-through is for devices.',
            D: 'Affinity controls placement.',
          },
        },
        {
          id: 'cp-1.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each virtualization term to its description.',
          items: ['Block storage over a dedicated storage network', 'File shares over the normal network', 'A logical network stretched across hosts', 'Keep two chatty VMs on the same host'],
          choices: ['SAN', 'NAS', 'Overlay network', 'Host affinity'],
          answer: ['SAN', 'NAS', 'Overlay network', 'Host affinity'],
          explanation: 'Each term is from the virtualization list.',
        },
      ],
    },

    '1.8': {
      notes: [
        {
          title: 'Billing models',
          list: [
            '**Pay-as-you-go**: billed by the second or hour, no commitment. Most flexible, highest unit price.',
            '**Reserved resources**: commit to one or three years for a large discount. For steady workloads.',
            '**Spot instances**: spare capacity at a deep discount, but the provider can reclaim it at short notice. For work that can be interrupted, like batch jobs.',
            '**Dedicated host**: a whole physical server for you alone, for compliance or software licences tied to physical cores.',
          ],
        },
        {
          title: 'Keeping costs under control',
          list: [
            '**Resource metering**: the provider measures usage (compute hours, storage, requests, data out) and bills on it.',
            '**Tagging**: labelling resources by project, team or environment so costs can be split and tracked.',
            '**Rightsizing**: matching instance sizes to actual use, for example moving a VM that idles at 5% CPU to a smaller size.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.8-a', type: 'single',
          stem: 'A company runs a nightly batch job that can be restarted if interrupted, and wants the lowest compute price. Which billing model fits?',
          options: ['Pay-as-you-go', 'Dedicated host', 'Reserved resources', 'Spot instances'],
          answer: 'D',
          explanation: 'Spot is the cheapest and suits interruptible work.',
          whyWrong: {
            A: 'Pay-as-you-go costs more than spot.',
            B: 'A dedicated host is the most expensive option.',
            C: 'Reserved suits steady, always-on workloads.',
          },
        },
        {
          id: 'cp-1.8-b', type: 'single',
          stem: 'Finance can\'t tell which department is responsible for which part of the cloud bill. What should be put in place?',
          options: ['Hardware pass-through', 'A larger CDN', 'Tagging resources by department', 'Spot instances'],
          answer: 'C',
          explanation: 'Tags let costs be grouped by department.',
          whyWrong: {
            A: 'Pass-through is a VM feature.',
            B: 'A CDN doesn\'t split costs.',
            D: 'Spot lowers prices but doesn\'t show ownership.',
          },
        },
        {
          id: 'cp-1.8-c', type: 'single',
          stem: 'A database server runs 24/7 at steady load and will for years. Which billing model saves the most?',
          options: ['Reserved resources', 'Cloud bursting', 'Spot instances', 'Pay-as-you-go'],
          answer: 'A',
          explanation: 'A long-term commitment gives a big discount on steady workloads.',
          whyWrong: {
            B: 'Bursting is an architecture, not a billing model.',
            C: 'A database can\'t risk being reclaimed.',
            D: 'Pay-as-you-go costs more for always-on use.',
          },
        },
        {
          id: 'cp-1.8-d', type: 'single',
          stem: 'Monitoring shows a large VM averaging 4% CPU and 10% memory use for months. What should be done?',
          options: ['Move it to a dedicated host', 'Rightsize it to a smaller instance', 'Add another identical VM', 'Turn off metering'],
          answer: 'B',
          explanation: 'Rightsizing matches size to real use and cuts cost.',
          whyWrong: {
            A: 'A dedicated host costs more.',
            C: 'Another VM doubles the waste.',
            D: 'Metering can\'t be turned off and isn\'t the issue.',
          },
        },
        {
          id: 'cp-1.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the billing model.',
          items: ['Software licensed per physical CPU core', 'A two-week test with unknown load', 'A web tier that runs steadily for three years', 'Rendering frames that can be retried'],
          choices: ['Dedicated host', 'Pay-as-you-go', 'Reserved resources', 'Spot instances'],
          answer: ['Dedicated host', 'Pay-as-you-go', 'Reserved resources', 'Spot instances'],
          explanation: 'Each workload suits one billing model.',
        },
      ],
    },

    '1.9': {
      notes: [
        {
          title: 'Database types',
          list: [
            '**Relational** (SQL): tables with a fixed schema, related by keys, queried with SQL. Strong consistency (ACID transactions). Good for orders, accounts and finance. Examples: PostgreSQL, MySQL, SQL Server.',
            '**Non-relational** (NoSQL): flexible structures such as documents, key-value pairs, wide columns or graphs. Scale out easily and suit fast-changing or very large data. Examples: MongoDB (document), Redis (key-value).',
          ],
        },
        {
          title: 'Deployment options',
          list: [
            '**Self-managed**: you install the database on VMs and handle patching, backups, replication and scaling. Full control.',
            '**Provider-managed**: the provider runs it (Amazon RDS, Azure SQL Database). Backups, patching and failover are handled for you; you have less low-level control.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.9-a', type: 'single',
          stem: 'A banking app needs transactions where a transfer either fully completes or doesn\'t happen at all. Which database type fits **BEST**?',
          options: ['Key-value cache only', 'Object storage', 'A flat file', 'Relational'],
          answer: 'D',
          explanation: 'Relational databases provide ACID transactions.',
          whyWrong: {
            A: 'A cache isn\'t a reliable store for transactions.',
            B: 'Object storage isn\'t a database.',
            C: 'A flat file has no transactions.',
          },
        },
        {
          id: 'cp-1.9-b', type: 'single',
          stem: 'An app stores user profiles where each user can have different fields, and the structure changes often. Which type fits?',
          options: ['Block storage', 'A non-relational document database', 'A relational database with a fixed schema', 'An archive tier'],
          answer: 'B',
          explanation: 'Document databases handle flexible, changing structures.',
          whyWrong: {
            A: 'Block storage is a disk, not a database.',
            C: 'Fixed schemas need changes every time the structure changes.',
            D: 'Archive is for rarely read data.',
          },
        },
        {
          id: 'cp-1.9-c', type: 'single',
          stem: 'A small team wants automated backups, patching and failover for its database without managing servers. Which option fits?',
          options: ['Self-managed on VMs', 'Self-managed on a dedicated host', 'Provider-managed', 'A spreadsheet'],
          answer: 'C',
          explanation: 'Managed databases handle these tasks for you.',
          whyWrong: {
            A: 'Self-managed means doing these tasks yourself.',
            B: 'Still self-managed.',
            D: 'A spreadsheet isn\'t a database server.',
          },
        },
        {
          id: 'cp-1.9-d', type: 'single',
          stem: 'A company needs a database version and an OS-level setting that the managed service doesn\'t support. What must it do?',
          options: ['Self-manage the database on its own VMs', 'Switch to object storage', 'Use the managed service anyway', 'Use a CDN'],
          answer: 'A',
          explanation: 'Self-managing gives full control over versions and settings.',
          whyWrong: {
            B: 'Object storage isn\'t a database.',
            C: 'The managed service can\'t provide those.',
            D: 'A CDN caches content.',
          },
        },
        {
          id: 'cp-1.9-e', type: 'pbq', kind: 'match',
          stem: 'Match each statement to the database concept.',
          items: ['Tables, schemas and SQL queries', 'Flexible documents or key-value pairs', 'You patch and back it up yourself', 'The provider handles backups and failover'],
          choices: ['Relational', 'Non-relational', 'Self-managed', 'Provider-managed'],
          answer: ['Relational', 'Non-relational', 'Self-managed', 'Provider-managed'],
          explanation: 'These are the database concepts in the objectives.',
        },
      ],
    },

    '1.10': {
      notes: [
        {
          title: 'Choosing compute',
          list: [
            '**VMs**: full control, long-running workloads, any software.',
            '**Containers**: lightweight, fast to start, dense packing; good for microservices.',
            '**Serverless**: no servers to manage, scales to zero, pay per run; good for short, event-driven tasks.',
          ],
        },
        {
          title: 'Tuning storage and network',
          list: [
            '**Storage**: match **IOPS** (small random reads and writes, as in databases) and **throughput** (large sequential transfers, as in video or backups) to the workload.',
            '**Network**: reduce **latency** by placing resources close together or near users; size links for **throughput**.',
          ],
        },
        {
          title: 'Automating',
          list: [
            '**Orchestration**: coordinating many resources or containers automatically.',
            '**Workflow**: chaining steps (for example upload, then process, then notify) so they run in order without manual work.',
            '**Managed services**: handing scaling and tuning to the provider.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.10-a', type: 'single',
          stem: 'A video processing job moves large files sequentially and is limited by how many MB/s the disk delivers. Which storage metric should be increased?',
          options: ['IOPS', 'Latency', 'Tag count', 'Throughput'],
          answer: 'D',
          explanation: 'Large sequential transfers depend on throughput.',
          whyWrong: {
            A: 'IOPS matters for small random operations.',
            B: 'Latency should be reduced, not increased, and isn\'t the bottleneck here.',
            C: 'Tags don\'t affect performance.',
          },
        },
        {
          id: 'cp-1.10-b', type: 'single',
          stem: 'A database does thousands of small random reads and writes per second and is slow. Which metric is **MOST** likely the bottleneck?',
          options: ['Region count', 'Throughput', 'IOPS', 'Bandwidth to users'],
          answer: 'C',
          explanation: 'Many small random operations are limited by IOPS.',
          whyWrong: {
            A: 'Regions don\'t affect disk speed.',
            B: 'Throughput is about large sequential transfers.',
            D: 'The problem is at the disk.',
          },
        },
        {
          id: 'cp-1.10-c', type: 'single',
          stem: 'An app tier in one region talks to a database in another region, and every page takes seconds. What is the **BEST** fix?',
          options: ['Add more IOPS', 'Place the app and database in the same region', 'Use spot instances', 'Increase the archive tier'],
          answer: 'B',
          explanation: 'Cross-region calls add latency; putting them together reduces it.',
          whyWrong: {
            A: 'Disk speed isn\'t the delay.',
            C: 'Billing doesn\'t affect latency.',
            D: 'Archive storage is unrelated.',
          },
        },
        {
          id: 'cp-1.10-d', type: 'single',
          stem: 'A task runs for two seconds when a form is submitted, about 100 times a day. Which compute option is **MOST** cost-effective?',
          options: ['Serverless', 'A cluster of reserved VMs', 'A dedicated host', 'A VM running all day'],
          answer: 'A',
          explanation: 'Serverless charges only for the few seconds it runs.',
          whyWrong: {
            B: 'Reserved VMs are for steady loads.',
            C: 'A dedicated host is very expensive.',
            D: 'A VM costs money while idle.',
          },
        },
        {
          id: 'cp-1.10-e', type: 'pbq', kind: 'match',
          stem: 'Match each workload to the compute or optimization choice.',
          items: ['A legacy app needing a full OS and custom drivers', 'Dozens of small microservices packed onto few hosts', 'Run upload, resize and notify steps in order automatically', 'A short function triggered by a queue message'],
          choices: ['VM', 'Containers', 'Workflow', 'Serverless'],
          answer: ['VM', 'Containers', 'Workflow', 'Serverless'],
          explanation: 'Each workload fits one choice.',
        },
      ],
    },

    '1.11': {
      notes: [
        {
          title: 'Machine learning and AI services',
          list: [
            'Cloud providers offer ready-made AI services called through APIs: **text recognition** (OCR from images and documents), **text translation**, **visual recognition** (objects and faces in images), **sentiment analysis** (whether text is positive or negative), **voice-to-text** (transcription) and **text-to-voice** (speech synthesis).',
            '**Generative AI**: models that create new text, images or code from a prompt.',
          ],
        },
        {
          title: 'Internet of Things',
          list: [
            '**Sensors** measure things like temperature or vibration.',
            '**Gateways** collect data from local devices and forward it to the cloud, often translating protocols.',
            '**Communication** and **transmission protocols**: lightweight protocols such as MQTT (publish/subscribe messaging) and low-power radio like Zigbee or LoRaWAN.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-1.11-a', type: 'single',
          stem: 'A company wants to scan thousands of paper invoices and pull out the text automatically. Which AI service fits?',
          options: ['Text-to-voice', 'Generative AI', 'Sentiment analysis', 'Text recognition'],
          answer: 'D',
          explanation: 'Text recognition (OCR) reads text from images.',
          whyWrong: {
            A: 'Text-to-voice speaks text aloud.',
            B: 'Generative AI creates new content.',
            C: 'Sentiment analysis judges tone.',
          },
        },
        {
          id: 'cp-1.11-b', type: 'single',
          stem: 'A retailer wants to know whether thousands of product reviews are positive or negative. Which service fits?',
          options: ['Visual recognition', 'Sentiment analysis', 'Voice-to-text', 'Text translation'],
          answer: 'B',
          explanation: 'Sentiment analysis classifies the tone of text.',
          whyWrong: {
            A: 'Visual recognition analyses images.',
            C: 'Voice-to-text transcribes speech.',
            D: 'Translation changes language.',
          },
        },
        {
          id: 'cp-1.11-c', type: 'single',
          stem: 'Hundreds of factory sensors use a low-power local protocol, but the cloud platform needs IP. What device connects them?',
          options: ['An IoT gateway', 'A CDN', 'A bastion host', 'A transit gateway'],
          answer: 'A',
          explanation: 'IoT gateways gather local device data and forward it to the cloud.',
          whyWrong: {
            B: 'A CDN serves content.',
            C: 'A bastion host is for admin access.',
            D: 'A transit gateway connects networks in the cloud.',
          },
        },
        {
          id: 'cp-1.11-d', type: 'single',
          stem: 'A call centre wants written transcripts of every recorded call. Which service fits?',
          options: ['Text-to-voice', 'Visual recognition', 'Voice-to-text', 'Sentiment analysis only'],
          answer: 'C',
          explanation: 'Voice-to-text transcribes speech.',
          whyWrong: {
            A: 'Text-to-voice does the opposite.',
            B: 'Visual recognition is for images.',
            D: 'Sentiment analysis needs the text first.',
          },
        },
        {
          id: 'cp-1.11-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the technology.',
          items: ['Draft product descriptions from a short prompt', 'Spot damaged items in photos from a production line', 'Read aloud order updates to customers by phone', 'Lightweight publish/subscribe messages from IoT devices'],
          choices: ['Generative AI', 'Visual recognition', 'Text-to-voice', 'MQTT'],
          answer: ['Generative AI', 'Visual recognition', 'Text-to-voice', 'MQTT'],
          explanation: 'Each need fits one technology from the objectives.',
        },
      ],
    },

    // ---------- 2.0 Deployment ----------

    '2.1': {
      notes: [
        {
          title: 'Deployment models',
          list: [
            '**Public cloud**: shared infrastructure run by a provider, available to anyone who pays.',
            '**Private cloud**: cloud-style infrastructure (self-service, automation, pooling) used by one organisation. It may be **on premises** in its own data centre or hosted for it by someone else.',
            '**Hybrid cloud**: public and private linked together, with workloads or data moving between them.',
            '**Community cloud**: shared by organisations with common requirements, like several universities or government agencies.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-2.1-a', type: 'single',
          stem: 'Several regional hospitals share a cloud built to meet the same healthcare regulations, paid for jointly. Which model is this?',
          options: ['Public', 'Community', 'Hybrid', 'Private'],
          answer: 'B',
          explanation: 'A community cloud is shared by organisations with common requirements.',
          whyWrong: {
            A: 'A public cloud is open to anyone.',
            C: 'Hybrid links public and private.',
            D: 'A private cloud serves one organisation.',
          },
        },
        {
          id: 'cp-2.1-b', type: 'single',
          stem: 'A company runs self-service VMs with automation in its own data centre, only for its own staff. Which model is this?',
          options: ['On-premises private cloud', 'Public cloud', 'Community cloud', 'SaaS'],
          answer: 'A',
          explanation: 'Cloud-style infrastructure for one organisation in its own facility is an on-premises private cloud.',
          whyWrong: {
            B: 'It\'s not shared with the public.',
            C: 'It isn\'t shared with other organisations.',
            D: 'SaaS is a service model, not a deployment model.',
          },
        },
        {
          id: 'cp-2.1-c', type: 'single',
          stem: 'A firm keeps its customer database in its private data centre but runs its web front end in a public cloud, connected by a VPN. Which model is this?',
          options: ['Public', 'Community', 'Private', 'Hybrid'],
          answer: 'D',
          explanation: 'Linking private and public environments is hybrid.',
          whyWrong: {
            A: 'Part of it is private.',
            B: 'Community clouds are shared by similar organisations.',
            C: 'Part of it is public.',
          },
        },
        {
          id: 'cp-2.1-d', type: 'single',
          stem: 'A startup wants to launch quickly with no hardware purchases and pay only for what it uses. Which model fits **BEST**?',
          options: ['Community cloud', 'On-premises private cloud', 'Public cloud', 'A colocation cage'],
          answer: 'C',
          explanation: 'Public cloud needs no up-front hardware and bills by use.',
          whyWrong: {
            A: 'A community cloud needs partners with shared needs.',
            B: 'A private cloud needs hardware.',
            D: 'Colocation needs owned hardware.',
          },
        },
        {
          id: 'cp-2.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each description to the deployment model.',
          items: ['Open to any paying customer', 'Used by one organisation only', 'Shared by agencies with the same rules', 'Private systems linked with a public provider'],
          choices: ['Public', 'Private', 'Community', 'Hybrid'],
          answer: ['Public', 'Private', 'Community', 'Hybrid'],
          explanation: 'These are the four deployment models.',
        },
      ],
    },

    '2.2': {
      notes: [
        {
          title: 'Deployment strategies',
          list: [
            '**Blue-green**: two identical environments. Blue runs production; the new version goes to green. When it\'s tested, traffic switches to green. Rollback is switching back. Costs double the resources during the switch.',
            '**Canary**: release to a small share of users first (say 5%), watch for errors, then widen it. Limits the damage of a bad release.',
            '**Rolling**: update instances in batches, a few at a time, so the service stays up. Old and new versions run side by side for a while.',
            '**In-place**: update the existing servers directly. Simple, but there may be downtime and rollback means redeploying the old version.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-2.2-a', type: 'single',
          stem: 'A team wants to release a new version to 5% of users, watch error rates, then expand. Which strategy is this?',
          options: ['Canary', 'Blue-green', 'In-place', 'Rolling'],
          answer: 'A',
          explanation: 'Canary releases go to a small group first.',
          whyWrong: {
            B: 'Blue-green switches all traffic at once.',
            C: 'In-place updates the existing servers directly.',
            D: 'Rolling updates servers in batches, not by user share.',
          },
        },
        {
          id: 'cp-2.2-b', type: 'single',
          stem: 'A company needs to roll back instantly if a release fails, and it can afford to run two full environments briefly. Which strategy fits?',
          options: ['Manual patching', 'Rolling', 'In-place', 'Blue-green'],
          answer: 'D',
          explanation: 'Blue-green rollback is just switching traffic back to the old environment.',
          whyWrong: {
            A: 'That isn\'t a deployment strategy.',
            B: 'Rolling rollback has to go back through the batches.',
            C: 'In-place rollback means redeploying.',
          },
        },
        {
          id: 'cp-2.2-c', type: 'single',
          stem: 'A cluster of 20 web servers is updated four at a time while the rest keep serving users. Which strategy is this?',
          options: ['Canary', 'In-place on all servers at once', 'Rolling', 'Blue-green'],
          answer: 'C',
          explanation: 'Updating in batches is a rolling deployment.',
          whyWrong: {
            A: 'Canary is about user share.',
            B: 'All at once would take the service down.',
            D: 'Blue-green uses a second full environment.',
          },
        },
        {
          id: 'cp-2.2-d', type: 'single',
          stem: 'A small internal tool on one server can be down for 10 minutes overnight. Which is the simplest strategy?',
          options: ['Canary', 'In-place', 'Multi-region active-active', 'Blue-green'],
          answer: 'B',
          explanation: 'If downtime is acceptable, updating the server directly is simplest.',
          whyWrong: {
            A: 'Canary needs many users and routing.',
            C: 'That\'s far more than needed.',
            D: 'Blue-green adds cost and complexity.',
          },
        },
        {
          id: 'cp-2.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each description to the strategy.',
          items: ['Switch all traffic from one full environment to another', 'Release to a small group of users first', 'Replace instances a batch at a time', 'Upgrade the running servers directly'],
          choices: ['Blue-green', 'Canary', 'Rolling', 'In-place'],
          answer: ['Blue-green', 'Canary', 'Rolling', 'In-place'],
          explanation: 'These are the four strategies in the objectives.',
        },
      ],
    },

    '2.3': {
      notes: [
        {
          title: 'Migration types',
          list: [
            '**On-premises to cloud**: the most common. **Cloud to on-premises** (repatriation): often for cost or control. **Cloud to cloud**: changing providers or regions.',
          ],
        },
        {
          title: 'Application migration strategies',
          list: [
            '**Rehost** ("lift and shift"): move as-is to cloud VMs. Fastest, little benefit from cloud features.',
            '**Replatform**: small changes to use cloud services, such as moving the database to a managed service, without rewriting the app.',
            '**Refactor**: change the code to make better use of the cloud, such as using managed queues or storage APIs.',
            '**Re-architect**: redesign the application, such as breaking a monolith into microservices.',
            '**Retain**: keep it where it is for now. **Retire**: switch it off because it\'s no longer needed.',
          ],
        },
        {
          title: 'Things to weigh',
          list: [
            '**Resource allocation**: storage, compute, networking.',
            '**Platform compatibility**, **cost**, **management overhead** and **service availability**.',
            '**Vendor lock-in**: the more provider-specific services you use, the harder it is to leave.',
            '**Environmental** (power and cooling, carbon), **regulatory** and **compliance** requirements, such as where data may be stored.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-2.3-a', type: 'single',
          stem: 'A company moves its VMs to the cloud unchanged to meet a data-centre lease deadline. Which strategy is this?',
          options: ['Refactor', 'Rehost', 'Retire', 'Re-architect'],
          answer: 'B',
          explanation: 'Moving as-is is rehosting (lift and shift).',
          whyWrong: {
            A: 'Refactoring changes the code.',
            C: 'Retiring switches it off.',
            D: 'Re-architecting redesigns the app.',
          },
        },
        {
          id: 'cp-2.3-b', type: 'single',
          stem: 'During migration, the app servers move to VMs unchanged, but the self-managed database moves to the provider\'s managed database service. Which strategy is this?',
          options: ['Rehost', 'Retain', 'Re-architect', 'Replatform'],
          answer: 'D',
          explanation: 'Small changes to use managed services without rewriting the app is replatforming.',
          whyWrong: {
            A: 'Rehost would move the database unchanged too.',
            B: 'Retain keeps it on-premises.',
            C: 'The app isn\'t being redesigned.',
          },
        },
        {
          id: 'cp-2.3-c', type: 'single',
          stem: 'A team rebuilds a large monolithic app as microservices running on serverless functions and containers. Which strategy is this?',
          options: ['Re-architect', 'Retain', 'Rehost', 'Replatform'],
          answer: 'A',
          explanation: 'Redesigning the structure of the application is re-architecting.',
          whyWrong: {
            B: 'Retain leaves it in place.',
            C: 'Rehost moves it unchanged.',
            D: 'Replatforming makes small changes, not a redesign.',
          },
        },
        {
          id: 'cp-2.3-d', type: 'single',
          stem: 'A CIO worries that using many provider-specific services will make it hard to switch providers later. What is this concern?',
          options: ['Data locality', 'Management overhead', 'Vendor lock-in', 'Rightsizing'],
          answer: 'C',
          explanation: 'Dependence on one provider\'s services is vendor lock-in.',
          whyWrong: {
            A: 'Locality is about where data sits.',
            B: 'Overhead is about the effort to run things.',
            D: 'Rightsizing is about instance size.',
          },
        },
        {
          id: 'cp-2.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each decision to the migration strategy.',
          items: ['An old reporting tool nobody uses will be shut down', 'A mainframe app stays on-premises for now', 'Code is changed to store files in object storage instead of local disk', 'VMs are copied to the cloud exactly as they are'],
          choices: ['Retire', 'Retain', 'Refactor', 'Rehost'],
          answer: ['Retire', 'Retain', 'Refactor', 'Rehost'],
          explanation: 'Each decision matches one of the R strategies.',
        },
      ],
    },

    '2.4': {
      notes: [
        {
          title: 'Infrastructure and configuration as code',
          list: [
            '**IaC** (infrastructure as code): networks, VMs and services defined in files (Terraform, CloudFormation) and created by tools, not by clicking in a console.',
            '**CaC** (configuration as code): settings inside servers defined in files (Ansible playbooks, for example).',
            '**Repeatability**: the same files build identical environments every time.',
            '**Drift detection**: finding where the live environment has changed from what the code says, usually because someone changed it by hand.',
            '**Versioning**: keeping the files in source control so every change is tracked and can be rolled back.',
            '**Testing** and **documentation**: check the code before applying it, and the files themselves document the setup.',
          ],
        },
        {
          title: 'Scripting logic and formats',
          list: [
            '**Variables** (named values), **conditionals** (if/else), **operators** (comparison and arithmetic), **data types** (string, number, boolean, list) and **functions** (reusable blocks).',
            '**JSON**: braces and quoted keys, `{"name": "web01", "size": 2}`. **YAML**: indentation-based and easier to read, `name: web01`. YAML depends on consistent spaces; tabs aren\'t allowed for indentation.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-2.4-a', type: 'single',
          stem: 'Someone changed a security group by hand in the console, so production no longer matches the IaC files. What process finds this?',
          options: ['Tagging', 'Rightsizing', 'Drift detection', 'Cloud bursting'],
          answer: 'C',
          explanation: 'Drift detection compares live resources with the code.',
          whyWrong: {
            A: 'Tags label resources.',
            B: 'Rightsizing is about instance size.',
            D: 'Bursting is about extra capacity.',
          },
        },
        {
          id: 'cp-2.4-b', type: 'single',
          stem: 'A team needs identical test, staging and production environments built the same way every time. What should it use?',
          options: ['Infrastructure as code', 'Manual console changes', 'Screenshots of the settings', 'A CDN'],
          answer: 'A',
          explanation: 'IaC builds the same environment from the same files, every time.',
          whyWrong: {
            B: 'Manual changes drift apart.',
            C: 'Screenshots don\'t build anything.',
            D: 'A CDN serves content.',
          },
        },
        {
          id: 'cp-2.4-c', type: 'single',
          stem: 'A YAML file fails to load with an indentation error. What is a likely cause?',
          options: ['The values are in quotes', 'The keys are lower case', 'The file uses curly braces', 'A tab was used instead of spaces'],
          answer: 'D',
          explanation: 'YAML indentation must use spaces; a tab causes errors.',
          whyWrong: {
            A: 'Quoted values are allowed.',
            B: 'Case doesn\'t cause indentation errors.',
            C: 'Braces are valid YAML (YAML accepts JSON-style syntax).',
          },
        },
        {
          id: 'cp-2.4-d', type: 'single',
          stem: 'A deployment script must create a large instance only when the environment is production. Which scripting element handles this?',
          options: ['A data type', 'A conditional', 'A tag', 'A comment'],
          answer: 'B',
          explanation: 'An if/else conditional chooses based on a value.',
          whyWrong: {
            A: 'A data type describes a value.',
            C: 'A tag labels a resource.',
            D: 'Comments don\'t run.',
          },
        },
        {
          id: 'cp-2.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each term to its description.',
          items: ['Defines VMs, networks and services in files', 'Defines settings inside the servers in files', 'Keeps every change to the files tracked', 'A reusable block of code called by name'],
          choices: ['Infrastructure as code', 'Configuration as code', 'Versioning', 'Function'],
          answer: ['Infrastructure as code', 'Configuration as code', 'Versioning', 'Function'],
          explanation: 'Each term is from the objectives.',
        },
      ],
    },

    '2.5': {
      notes: [
        {
          title: 'Turning requirements into resources',
          list: [
            '**Compute**: CPU, memory and GPU needs decide instance type and size.',
            '**Storage**: capacity, type (block, file, object) and tier.',
            '**Performance**: IOPS, throughput and latency targets.',
            '**Network**: bandwidth, latency, public or private access, and connectivity to on-premises.',
            '**Availability**: uptime targets decide zones, regions and redundancy.',
            '**Security**: encryption, isolation and access controls.',
            '**Compliance**: where data may be stored and which standards apply.',
            '**Cost**: budget limits shape billing models and sizes.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-2.5-a', type: 'single',
          stem: 'Patient records must legally stay within one country. Which requirement drives the choice of region?',
          options: ['Compliance', 'Performance', 'Compute', 'Cost'],
          answer: 'A',
          explanation: 'Legal rules on where data is stored are compliance requirements.',
          whyWrong: {
            B: 'Performance isn\'t the reason here.',
            C: 'Compute is about processing power.',
            D: 'Cost isn\'t driving the region choice here.',
          },
        },
        {
          id: 'cp-2.5-b', type: 'single',
          stem: 'An app must stay up if a whole data centre fails. Which requirement is this, and how is it met?',
          options: ['Cost; use spot instances', 'Availability; deploy across multiple availability zones', 'Storage; use the archive tier', 'Compute; use a larger instance'],
          answer: 'B',
          explanation: 'Surviving a data-centre failure is an availability requirement met with multiple zones.',
          whyWrong: {
            A: 'Spot instances can be reclaimed and lower availability.',
            C: 'Archive storage doesn\'t keep an app running.',
            D: 'A bigger instance is still in one place.',
          },
        },
        {
          id: 'cp-2.5-c', type: 'single',
          stem: 'A machine learning training job needs GPUs and 256 GB of memory. Which requirement category is this?',
          options: ['Compliance', 'Network', 'Compute', 'Availability'],
          answer: 'C',
          explanation: 'CPU, GPU and memory needs are compute requirements.',
          whyWrong: {
            A: 'Compliance is about rules.',
            B: 'Network is about connectivity.',
            D: 'Availability is about uptime.',
          },
        },
        {
          id: 'cp-2.5-d', type: 'single',
          stem: 'A requirement says all stored data must be encrypted with keys the company controls. Which category is this?',
          options: ['Compute', 'Storage capacity', 'Performance', 'Security'],
          answer: 'D',
          explanation: 'Encryption and key control are security requirements.',
          whyWrong: {
            A: 'Compute is about processing.',
            B: 'Capacity is about size.',
            C: 'Performance is about speed.',
          },
        },
        {
          id: 'cp-2.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each requirement statement to its category.',
          items: ['Responses must be under 50 ms for users in Europe', 'The project can spend at most $2,000 a month', 'The app needs a private link to the head office network', 'We need 40 TB for video files'],
          choices: ['Performance', 'Cost', 'Network', 'Storage'],
          answer: ['Performance', 'Cost', 'Network', 'Storage'],
          explanation: 'Each statement belongs to one requirement category.',
        },
      ],
    },

    // ---------- 3.0 Operations ----------

    '3.1': {
      notes: [
        {
          title: 'Logging, monitoring and tracing',
          list: [
            '**Logging**: **collection** (getting logs off each resource), **aggregation** (bringing them into one searchable place) and **retention** (how long they\'re kept, often set by compliance).',
            '**Monitoring**: **metrics** such as CPU, memory, latency and error rate, tracked over time.',
            '**Tracing**: following one request through every service it touches, to see where time is spent or where it fails. Essential with microservices.',
          ],
        },
        {
          title: 'Alerting',
          list: [
            'Alerts fire when a metric crosses a threshold or a log pattern appears.',
            '**Triage**: decide how serious an alert is and who handles it. **Response**: the action taken, manual or automated (restart, scale, page the on-call engineer).',
            'Too many low-value alerts cause alert fatigue, and real problems get missed.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-3.1-a', type: 'single',
          stem: 'A request passes through eight microservices and is sometimes slow. Which observability tool shows which service adds the delay?',
          options: ['Log retention', 'A CPU metric on one server', 'Distributed tracing', 'Tagging'],
          answer: 'C',
          explanation: 'Tracing follows one request through each service with timings.',
          whyWrong: {
            A: 'Retention is how long logs are kept.',
            B: 'One server\'s CPU doesn\'t show the whole path.',
            D: 'Tags label resources.',
          },
        },
        {
          id: 'cp-3.1-b', type: 'single',
          stem: 'Logs are spread across 60 VMs, and engineers SSH into each one to search them. What should be set up?',
          options: ['Log aggregation into a central platform', 'More alerts', 'Vertical scaling', 'Shorter retention'],
          answer: 'A',
          explanation: 'Aggregation collects logs in one searchable place.',
          whyWrong: {
            B: 'More alerts don\'t make logs searchable.',
            C: 'Scaling doesn\'t help log access.',
            D: 'Shorter retention doesn\'t centralise logs.',
          },
        },
        {
          id: 'cp-3.1-c', type: 'single',
          stem: 'The on-call team gets 400 alerts a night and has started ignoring them. What is the **BEST** fix?',
          options: ['Turn off all alerts', 'Delete the logs', 'Add more alerts', 'Tune thresholds and triage so only actionable alerts page people'],
          answer: 'D',
          explanation: 'Reducing noise to actionable alerts tackles alert fatigue.',
          whyWrong: {
            A: 'No alerts means real problems go unnoticed.',
            B: 'Deleting logs removes evidence.',
            C: 'More alerts make it worse.',
          },
        },
        {
          id: 'cp-3.1-d', type: 'single',
          stem: 'An auditor requires security logs to be kept for one year. Which logging setting covers this?',
          options: ['Tracing', 'Retention', 'Triage', 'Collection'],
          answer: 'B',
          explanation: 'Retention sets how long logs are kept.',
          whyWrong: {
            A: 'Tracing follows requests.',
            C: 'Triage handles alerts.',
            D: 'Collection is gathering logs.',
          },
        },
        {
          id: 'cp-3.1-e', type: 'pbq', kind: 'order',
          stem: 'Put these steps in order, from a problem happening to it being handled.',
          items: ['Logs and metrics are collected from the resource', 'They are aggregated in the monitoring platform', 'A threshold is crossed and an alert fires', 'The alert is triaged for severity and owner', 'The team or automation responds'],
          explanation: 'Data is collected and aggregated before alerts fire; alerts are triaged before the response.',
        },
      ],
    },

    '3.2': {
      notes: [
        {
          title: 'Scaling types',
          list: [
            '**Horizontal** (scaling out/in): add or remove instances. Needs a load balancer and an app that can run as several copies. No downtime and almost no upper limit.',
            '**Vertical** (scaling up/down): make one instance bigger or smaller. Simple, but usually needs a restart and hits a maximum size.',
          ],
        },
        {
          title: 'Approaches',
          list: [
            '**Triggered** scaling reacts automatically: to **load** (CPU or requests above a threshold), to an **event** (a queue filling up), or to **trending** (predicting growth from past patterns and scaling ahead of it).',
            '**Scheduled**: scale at known times, like before 9 a.m. on weekdays.',
            '**Manual**: an admin changes capacity by hand.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-3.2-a', type: 'single',
          stem: 'A payroll system gets heavy use every Friday from 8 to 11 a.m. What is the **BEST** scaling approach?',
          options: ['No scaling', 'Vertical scaling once a year', 'Manual scaling when users complain', 'Scheduled scaling before Friday morning'],
          answer: 'D',
          explanation: 'Known, repeating peaks suit scheduled scaling.',
          whyWrong: {
            A: 'Users would face slowdowns.',
            B: 'A yearly change doesn\'t match a weekly peak.',
            C: 'Waiting for complaints is too late.',
          },
        },
        {
          id: 'cp-3.2-b', type: 'single',
          stem: 'A stateless web tier behind a load balancer needs more capacity without downtime. Which scaling type fits?',
          options: ['Manual vertical with a reboot', 'Horizontal', 'Scaling the database only', 'Vertical'],
          answer: 'B',
          explanation: 'Adding instances behind a load balancer adds capacity without downtime.',
          whyWrong: {
            A: 'A reboot causes downtime.',
            C: 'The web tier is what needs capacity.',
            D: 'Vertical scaling usually needs a restart.',
          },
        },
        {
          id: 'cp-3.2-c', type: 'single',
          stem: 'Image-processing workers should be added whenever more than 1,000 jobs are waiting in the queue. Which approach is this?',
          options: ['Vertical', 'Scheduled', 'Event-triggered', 'Manual'],
          answer: 'C',
          explanation: 'Scaling on a queue depth reacts to an event.',
          whyWrong: {
            A: 'Vertical is a type, not a trigger.',
            B: 'Scheduled scaling uses fixed times.',
            D: 'Manual needs a person.',
          },
        },
        {
          id: 'cp-3.2-d', type: 'single',
          stem: 'A legacy app can only run as a single instance and now needs more memory. Which scaling type is the only option?',
          options: ['Vertical', 'Horizontal', 'Event-triggered horizontal', 'Cloud bursting to many copies'],
          answer: 'A',
          explanation: 'If the app can\'t run as several copies, the instance itself must get bigger.',
          whyWrong: {
            B: 'Horizontal needs multiple copies.',
            C: 'That\'s still horizontal.',
            D: 'Bursting adds instances too.',
          },
        },
        {
          id: 'cp-3.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the scaling approach.',
          items: ['Add servers when average CPU passes 70%', 'Add capacity ahead of growth predicted from last year\'s data', 'Add capacity every weekday at 8:30 a.m.', 'An admin adds two servers before a product launch'],
          choices: ['Load-triggered', 'Trending', 'Scheduled', 'Manual'],
          answer: ['Load-triggered', 'Trending', 'Scheduled', 'Manual'],
          explanation: 'Each scenario fits one approach in the objectives.',
        },
      ],
    },

    '3.3': {
      notes: [
        {
          title: 'Backups',
          list: [
            '**Types**: **full** (everything), **incremental** (changes since the last backup of any kind), **differential** (changes since the last full).',
            '**Locations**: **on site** for fast restores; **off site** (another region or provider) to survive a site loss.',
            '**Schedule**, **retention** (how long copies are kept), **replication** (copying data continuously or regularly to another location) and **encryption** of backups.',
            '**Testing**: prove **recoverability** (you can actually restore) and **integrity** (the data isn\'t corrupt).',
          ],
        },
        {
          title: 'Recovery',
          list: [
            '**In-place** recovery restores over the original. **Parallel** recovery restores into a separate environment alongside it, to check before switching or to recover without overwriting.',
            '**Bulk** recovery restores everything; **granular** restores a single file, mailbox item or database table.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-3.3-a', type: 'single',
          stem: 'A user deleted one email from a large mailbox backup. Which recovery option is **BEST**?',
          options: ['A new full backup', 'In-place restore of the whole server', 'Granular', 'Bulk'],
          answer: 'C',
          explanation: 'Granular recovery restores a single item.',
          whyWrong: {
            A: 'A new backup doesn\'t recover anything.',
            B: 'Restoring the whole server overwrites other changes.',
            D: 'Bulk restores everything.',
          },
        },
        {
          id: 'cp-3.3-b', type: 'single',
          stem: 'After ransomware, a team wants to restore a database and check it\'s clean before taking production traffic, without touching the infected copy. Which recovery type fits?',
          options: ['Granular only', 'Bulk in-place', 'In-place', 'Parallel'],
          answer: 'D',
          explanation: 'Parallel recovery restores to a separate environment for checking.',
          whyWrong: {
            A: 'Granular restores single items.',
            B: 'In-place overwrites the original.',
            C: 'In-place overwrites the original.',
          },
        },
        {
          id: 'cp-3.3-c', type: 'single',
          stem: 'All backups are stored in the same region as production. What risk does this leave?',
          options: ['Backups will be too fast', 'A regional outage could take out production and backups together', 'Retention can\'t be set', 'Backups can\'t be encrypted'],
          answer: 'B',
          explanation: 'Off-site copies are needed to survive the loss of a whole site or region.',
          whyWrong: {
            A: 'Speed isn\'t the risk.',
            C: 'Retention can be set anywhere.',
            D: 'Encryption works in any region.',
          },
        },
        {
          id: 'cp-3.3-d', type: 'single',
          stem: 'Restoring from a full on Sunday plus incrementals Monday to Thursday, which backups are needed for a Friday morning restore?',
          options: ['The full plus all four incrementals', 'Thursday\'s incremental only', 'The full plus Thursday\'s incremental only', 'The full only'],
          answer: 'A',
          explanation: 'Each incremental holds only one day\'s changes, so all of them are needed.',
          whyWrong: {
            B: 'An incremental needs the full and earlier incrementals.',
            C: 'That would be true for differentials.',
            D: 'The full lacks the week\'s changes.',
          },
        },
        {
          id: 'cp-3.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each term to its description.',
          items: ['Proving a backup can actually be restored', 'Checking backed-up data isn\'t corrupt', 'Copying data to another region continuously', 'How long backups are kept'],
          choices: ['Recoverability testing', 'Integrity testing', 'Replication', 'Retention'],
          answer: ['Recoverability testing', 'Integrity testing', 'Replication', 'Retention'],
          explanation: 'Each term is from the backup list.',
        },
      ],
    },

    '3.4': {
      notes: [
        {
          title: 'Keeping resources current',
          list: [
            '**Patches**: fixes for security flaws and bugs, applied regularly.',
            '**Updates**: **major** versions can change features and break compatibility; **minor** versions add small features and fixes and should be safe. In version 3.2.1, 3 is major, 2 is minor and 1 is the patch.',
            '**Testing**: try updates in a non-production environment first.',
          ],
        },
        {
          title: 'Data and retirement',
          list: [
            '**Ephemeral data**: temporary, lost when an instance stops (instance-store disks, container layers). Never keep anything important there.',
            '**Persistent data**: survives restarts (attached volumes, databases, object storage).',
            '**Decommissioning**: removing resources properly, deleting or archiving data, and cleaning up access. Watch vendor **end of life** (no longer sold or developed) and **end of support** (no more patches) dates.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-3.4-a', type: 'single',
          stem: 'A team stored uploaded files on an instance\'s temporary local disk. After the instance was stopped and started, the files were gone. Why?',
          options: ['A patch deleted them', 'The files were encrypted', 'The bucket policy blocked them', 'The local disk was ephemeral storage'],
          answer: 'D',
          explanation: 'Ephemeral storage is wiped when the instance stops.',
          whyWrong: {
            A: 'No patch was involved.',
            B: 'Encryption doesn\'t delete files.',
            C: 'They weren\'t in a bucket.',
          },
        },
        {
          id: 'cp-3.4-b', type: 'single',
          stem: 'A database engine goes from version 13.4 to 14.0. What should the team expect compared with going to 13.5?',
          options: ['An identical change', 'A smaller change than 13.5', 'A major update that may break compatibility, so it needs more testing', 'No testing is needed'],
          answer: 'C',
          explanation: 'Major version changes can include breaking changes.',
          whyWrong: {
            A: 'Major and minor updates differ.',
            B: 'A major update is bigger.',
            D: 'Major updates need testing.',
          },
        },
        {
          id: 'cp-3.4-c', type: 'single',
          stem: 'An OS version reaches end of support next month. What does this mean?',
          options: ['It stops booting', 'No more security patches will be released for it', 'It becomes free', 'It will update itself to the next version'],
          answer: 'B',
          explanation: 'After end of support, vulnerabilities aren\'t patched.',
          whyWrong: {
            A: 'It still runs.',
            C: 'Licensing doesn\'t change that way.',
            D: 'It doesn\'t upgrade itself.',
          },
        },
        {
          id: 'cp-3.4-d', type: 'single',
          stem: 'A project ends and its servers will be removed. What should be done as part of decommissioning?',
          options: ['Archive or securely delete the data and remove the access accounts', 'Delete only the tags', 'Leave the storage volumes for later', 'Just stop the instances and leave them'],
          answer: 'A',
          explanation: 'Decommissioning handles data and access, not just compute.',
          whyWrong: {
            B: 'Tags don\'t matter on their own.',
            C: 'Orphaned volumes cost money and expose data.',
            D: 'Stopped resources still cost money and hold data.',
          },
        },
        {
          id: 'cp-3.4-e', type: 'pbq', kind: 'order',
          stem: 'Put these steps for applying a major update in order.',
          items: ['Read the release notes for breaking changes', 'Take a backup or snapshot', 'Apply the update in a test environment', 'Test the application', 'Apply to production in a maintenance window', 'Monitor after the change'],
          explanation: 'Understand it, protect against failure, test, then deploy and watch.',
        },
      ],
    },

    // ---------- 4.0 Security ----------

    '4.1': {
      notes: [
        {
          title: 'The steps',
          list: [
            '**Scanning scope**: decide what to scan: which accounts, networks, instances, containers and images. Check the provider\'s rules on scanning first.',
            '**Identification**: scanners find known vulnerabilities and misconfigurations.',
            '**Assessment**: rate each finding by severity (often the CVSS score), how exposed the system is, and how important it is to the business.',
            '**Remediation**: patch, reconfigure, or add a compensating control, then rescan to confirm the fix.',
          ],
        },
        {
          title: 'CVEs',
          list: [
            '**CVE** (Common Vulnerabilities and Exposures): a public catalogue giving each known vulnerability an ID, like CVE-2024-12345, so everyone refers to the same flaw.',
            'CVEs are usually paired with a **CVSS** score from 0 to 10 to show severity.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.1-a', type: 'single',
          stem: 'A scan finds 2,000 vulnerabilities across the cloud estate. What should the team do **NEXT**?',
          options: ['Patch them in alphabetical order', 'Ignore those under CVSS 10', 'Delete the scan report', 'Assess and prioritise them by severity and exposure'],
          answer: 'D',
          explanation: 'Assessment ranks findings so the riskiest are fixed first.',
          whyWrong: {
            A: 'Alphabetical order ignores risk.',
            B: 'Many serious flaws score below 10.',
            C: 'The report is needed for remediation.',
          },
        },
        {
          id: 'cp-4.1-b', type: 'single',
          stem: 'A vendor advisory and a security news article both mention the same flaw. How can a team be sure they refer to the same one?',
          options: ['Compare the article dates', 'Check the vendor\'s logo', 'Check that both use the same CVE ID', 'Count the words'],
          answer: 'C',
          explanation: 'A CVE ID uniquely identifies a vulnerability.',
          whyWrong: {
            A: 'Dates don\'t identify a flaw.',
            B: 'Logos don\'t identify a flaw.',
            D: 'That tells you nothing.',
          },
        },
        {
          id: 'cp-4.1-c', type: 'single',
          stem: 'After patching a critical flaw, what confirms the remediation worked?',
          options: ['Rescanning the affected systems', 'Closing the ticket', 'Restarting the scanner', 'Changing the scan scope'],
          answer: 'A',
          explanation: 'A rescan verifies that the vulnerability is gone.',
          whyWrong: {
            B: 'Closing a ticket proves nothing.',
            C: 'Restarting the scanner doesn\'t test the systems.',
            D: 'Changing scope could hide it.',
          },
        },
        {
          id: 'cp-4.1-d', type: 'single',
          stem: 'Before scanning its cloud instances, what should a company check?',
          options: ['That logging is turned off', 'That the scan scope is defined and allowed by the provider\'s policy', 'That the CVSS scores are known', 'That every instance is stopped'],
          answer: 'B',
          explanation: 'Scope sets what\'s scanned, and providers publish rules for testing.',
          whyWrong: {
            A: 'Logging should stay on.',
            C: 'Scores come after identification.',
            D: 'Stopped instances can\'t be scanned for running services.',
          },
        },
        {
          id: 'cp-4.1-e', type: 'pbq', kind: 'order',
          stem: 'Put the vulnerability management steps in order.',
          items: ['Define the scanning scope', 'Identify vulnerabilities with a scanner', 'Assess and prioritise the findings', 'Remediate the highest risks first', 'Rescan to confirm'],
          explanation: 'Scope, identify, assess, remediate, then verify.',
        },
      ],
    },

    '4.2': {
      notes: [
        {
          title: 'Data terms',
          list: [
            '**Data sovereignty**: data is subject to the laws of the country where it\'s stored.',
            '**Data locality**: where data is physically stored, and rules requiring it to stay in a certain place.',
            '**Data ownership**: who is responsible for a data set and decides how it\'s used.',
            '**Data classification**: labelling data by sensitivity (public, internal, confidential, restricted) so it gets the right protection.',
          ],
        },
        {
          title: 'Retention',
          list: [
            '**Regulatory** retention: laws require keeping certain records for set periods.',
            '**Contractual** retention: agreements with customers or partners set how long data is kept.',
            '**Litigation hold**: during legal action, relevant data must be preserved and normal deletion stopped.',
          ],
        },
        {
          title: 'Industry standards',
          list: [
            '**SOC 2**: an independent audit report on a service provider\'s controls for security, availability, processing integrity, confidentiality and privacy.',
            '**PCI DSS**: required for anyone storing, processing or transmitting payment card data.',
            '**ISO 27001**: the international standard for an information security management system (ISMS).',
            '**Cloud Security Alliance (CSA)**: publishes the Cloud Controls Matrix and the STAR registry, where providers publish their security assessments.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.2-a', type: 'single',
          stem: 'A company is being sued, and its lawyers tell IT to stop the automatic deletion of email for certain staff. What is this?',
          options: ['Data locality', 'Data classification', 'A litigation hold', 'Rightsizing'],
          answer: 'C',
          explanation: 'A litigation hold preserves data relevant to legal action.',
          whyWrong: {
            A: 'Locality is about location.',
            B: 'Classification labels sensitivity.',
            D: 'Rightsizing is about instance size.',
          },
        },
        {
          id: 'cp-4.2-b', type: 'single',
          stem: 'A European customer\'s data is stored in another country\'s region, so it can be subject to that country\'s laws. Which concept is this?',
          options: ['Contractual retention', 'Data sovereignty', 'Data ownership', 'SOC 2'],
          answer: 'B',
          explanation: 'Sovereignty means stored data is subject to local laws.',
          whyWrong: {
            A: 'Retention is about how long.',
            C: 'Ownership is about who is responsible for the data.',
            D: 'SOC 2 is an audit report.',
          },
        },
        {
          id: 'cp-4.2-c', type: 'single',
          stem: 'An online shop wants to take card payments in its cloud app. Which standard must it meet?',
          options: ['CSA STAR only', 'SOC 2 only', 'ISO 27001 only', 'PCI DSS'],
          answer: 'D',
          explanation: 'PCI DSS applies to card data.',
          whyWrong: {
            A: 'CSA STAR is a cloud assurance registry.',
            B: 'SOC 2 is an audit report, not the card standard.',
            C: 'ISO 27001 is a general security standard and doesn\'t replace PCI DSS.',
          },
        },
        {
          id: 'cp-4.2-d', type: 'single',
          stem: 'Before signing with a SaaS vendor, a company asks for independent proof of the vendor\'s security and availability controls. What should it request?',
          options: ['A SOC 2 report', 'A litigation hold', 'A CVE ID', 'A data classification label'],
          answer: 'A',
          explanation: 'SOC 2 reports are independent audits of a provider\'s controls.',
          whyWrong: {
            B: 'A litigation hold preserves data.',
            C: 'A CVE identifies a vulnerability.',
            D: 'A label marks data sensitivity.',
          },
        },
        {
          id: 'cp-4.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each item to its description.',
          items: ['Standard for an information security management system', 'Labelling files as confidential or public', 'A contract requires deleting client data after two years', 'Publishes the Cloud Controls Matrix'],
          choices: ['ISO 27001', 'Data classification', 'Contractual retention', 'Cloud Security Alliance'],
          answer: ['ISO 27001', 'Data classification', 'Contractual retention', 'Cloud Security Alliance'],
          explanation: 'Each item is from the compliance list.',
        },
      ],
    },

    '4.3': {
      notes: [
        {
          title: 'Access to the management environment',
          list: [
            '**Web portal**: the provider\'s console in a browser.',
            '**Programmatic access**: the **API**, an **SDK** (libraries for programming languages) and the **CLI** (command-line tool). These use access keys or tokens, which must be protected like passwords.',
            '**Access to resources**: **API**, **SSH** (Linux), **RDP** (Windows), and a **bastion host**: a single hardened server in a public subnet that admins connect to first, then jump to private instances. Private instances have no public addresses.',
          ],
        },
        {
          title: 'Authentication',
          list: [
            '**Local users**: accounts created directly in the cloud account.',
            '**Federation**: users sign in with their company identity provider, through **SAML** or **OpenID Connect** (an identity layer on top of OAuth 2.0).',
            '**Token-based**: short-lived tokens instead of long-lived passwords or keys.',
            '**Directory-based**: accounts come from a directory like Active Directory.',
            '**MFA** on every account, especially admins.',
          ],
        },
        {
          title: 'Authorization and accounting',
          list: [
            '**Role-based access control**: permissions come from job roles. **Group-based**: permissions given to groups that users join. **Discretionary**: the resource owner decides who gets access.',
            '**OAuth 2.0**: lets an app act on a user\'s behalf with limited permissions, without getting their password.',
            '**Audit trail**: a log of who did what and when (for example, every API call).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.3-a', type: 'single',
          stem: 'Private instances must have no public IP addresses, but admins still need SSH access. What is the standard design?',
          options: ['A hardened bastion host in a public subnet', 'Give each instance a public IP', 'Use a CDN', 'Open port 22 to the internet on every instance'],
          answer: 'A',
          explanation: 'Admins connect to the bastion first and jump from there to private instances.',
          whyWrong: {
            B: 'That breaks the requirement.',
            C: 'A CDN serves content.',
            D: 'That exposes every instance.',
          },
        },
        {
          id: 'cp-4.3-b', type: 'single',
          stem: 'Staff should sign in to the cloud console with their existing company accounts and MFA. What should be set up?',
          options: ['A local user for each employee', 'Shared admin keys', 'Discretionary access control', 'Federation with the company identity provider through SAML or OpenID Connect'],
          answer: 'D',
          explanation: 'Federation lets the company identity provider handle sign-in.',
          whyWrong: {
            A: 'Local users mean separate passwords to manage.',
            B: 'Shared keys remove accountability.',
            C: 'DAC is an authorization model, not a sign-in method.',
          },
        },
        {
          id: 'cp-4.3-c', type: 'single',
          stem: 'A security team needs to find out which user deleted a storage bucket last Tuesday. Where should they look?',
          options: ['The route table', 'The audit trail of API calls', 'The CDN cache', 'The image registry'],
          answer: 'B',
          explanation: 'Audit logs record who did what and when.',
          whyWrong: {
            A: 'Route tables direct traffic.',
            C: 'The CDN cache stores content.',
            D: 'The registry stores images.',
          },
        },
        {
          id: 'cp-4.3-d', type: 'single',
          stem: 'A scheduling app needs to read users\' calendars without ever seeing their passwords. Which standard allows this?',
          options: ['A bastion host', 'Local users', 'OAuth 2.0', 'RDP'],
          answer: 'C',
          explanation: 'OAuth 2.0 grants an app limited access on a user\'s behalf.',
          whyWrong: {
            A: 'A bastion host is for admin access to servers.',
            B: 'Local users don\'t delegate access.',
            D: 'RDP is remote desktop.',
          },
        },
        {
          id: 'cp-4.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each method to its description.',
          items: ['Permissions based on job function', 'The resource owner decides who has access', 'Scripts manage resources from a terminal', 'Code manages resources through language libraries'],
          choices: ['Role-based access control', 'Discretionary access control', 'CLI', 'SDK'],
          answer: ['Role-based access control', 'Discretionary access control', 'CLI', 'SDK'],
          explanation: 'Each method is from the IAM list.',
        },
      ],
    },

    '4.4': {
      notes: [
        {
          title: 'Principles and baselines',
          list: [
            '**Zero Trust**: verify every request; don\'t trust anything because it\'s inside the network.',
            '**Principle of least privilege**: give only the permissions needed.',
            '**Benchmarks**: **CIS** (Center for Internet Security) benchmarks and **vendor-specific** guides give tested secure settings to follow.',
            '**Hardening** (remove what isn\'t needed, change defaults) and **patching**.',
          ],
        },
        {
          title: 'Protecting data and secrets',
          list: [
            '**Encryption** of **data in transit** (TLS) and **data at rest** (disk and storage encryption, ideally with keys you control).',
            '**Secrets management**: keep passwords, API keys and certificates in a secrets vault, not in code or config files.',
            '**API security**: authentication, rate limiting, input validation and keys that are rotated.',
            '**Storage security**: for **object storage**, block public access unless intended and use bucket policies; for **file storage**, set proper share and file permissions.',
          ],
        },
        {
          title: 'Container security',
          list: [
            'Run containers as **unprivileged** users where possible; **privileged** containers have near-root access to the host.',
            'Set tight **file access permissions** in images and on mounted volumes, and scan images for vulnerabilities.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.4-a', type: 'single',
          stem: 'A developer committed a database password inside application code to a repository. What should the team use instead?',
          options: ['A longer password in the code', 'A comment warning not to share it', 'A public bucket', 'A secrets management vault'],
          answer: 'D',
          explanation: 'Secrets belong in a vault the app reads at runtime, not in code.',
          whyWrong: {
            A: 'It\'s still exposed in the code.',
            B: 'A comment doesn\'t protect anything.',
            C: 'A public bucket exposes it to everyone.',
          },
        },
        {
          id: 'cp-4.4-b', type: 'single',
          stem: 'A company wants a tested, widely accepted list of secure settings for its Linux VMs. What should it follow?',
          options: ['A CIS benchmark', 'A canary release', 'A litigation hold', 'A spot instance'],
          answer: 'A',
          explanation: 'CIS benchmarks give secure configuration baselines.',
          whyWrong: {
            B: 'A canary is a release strategy.',
            C: 'A litigation hold preserves data.',
            D: 'Spot is a billing model.',
          },
        },
        {
          id: 'cp-4.4-c', type: 'single',
          stem: 'A container is set to run as privileged "to avoid permission errors". Why is this a risk?',
          options: ['It stops port mapping', 'It disables logging', 'A compromised container could gain near-root access to the host', 'It makes the image smaller'],
          answer: 'C',
          explanation: 'Privileged containers can reach host devices and kernel features.',
          whyWrong: {
            A: 'Port mapping isn\'t affected.',
            B: 'Logging isn\'t affected.',
            D: 'Image size isn\'t affected.',
          },
        },
        {
          id: 'cp-4.4-d', type: 'single',
          stem: 'An object storage bucket with customer documents was found readable by anyone on the internet. What should have been in place?',
          options: ['A bigger bucket', 'A block on public access and a restrictive bucket policy', 'A CDN in front of it', 'The archive tier'],
          answer: 'B',
          explanation: 'Blocking public access prevents accidental exposure.',
          whyWrong: {
            A: 'Size doesn\'t matter.',
            C: 'A CDN could expose it further.',
            D: 'The tier doesn\'t control access.',
          },
        },
        {
          id: 'cp-4.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each practice to its description.',
          items: ['Verify every request, inside or outside the network', 'Use TLS between services', 'Encrypt disks and storage', 'Give each role only the permissions it needs'],
          choices: ['Zero Trust', 'Encryption in transit', 'Encryption at rest', 'Least privilege'],
          answer: ['Zero Trust', 'Encryption in transit', 'Encryption at rest', 'Least privilege'],
          explanation: 'Each practice is from the best practices list.',
        },
      ],
    },

    '4.5': {
      notes: [
        {
          title: 'Network controls',
          list: [
            '**Network ACL**: rules on a subnet. Usually **stateless**, so return traffic needs its own rule. Rules are often processed in number order.',
            '**Network security group** (security group): rules on an instance or network interface. Usually **stateful**, so replies are allowed automatically.',
            '**WAF** (web application firewall): inspects HTTP traffic and blocks attacks like SQL injection and cross-site scripting.',
            '**DDoS protection**: the provider\'s service absorbs and filters floods of traffic.',
            '**IPS/IDS**: detect (IDS) or detect and block (IPS) suspicious traffic.',
          ],
        },
        {
          title: 'Other controls',
          list: [
            '**Endpoint protection** on VMs: anti-malware and EDR.',
            '**DLP**: finds and blocks sensitive data leaving.',
            '**IAM policies**: documents that say which identities may do which actions on which resources.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.5-a', type: 'single',
          stem: 'A web app is being hit with SQL injection attempts through its login form. Which control blocks these at the HTTP layer?',
          options: ['DDoS protection', 'Network ACL', 'DLP', 'WAF'],
          answer: 'D',
          explanation: 'A WAF inspects HTTP requests for attacks like SQL injection.',
          whyWrong: {
            A: 'DDoS protection handles traffic floods.',
            B: 'ACLs filter by address and port, not request content.',
            C: 'DLP watches data leaving.',
          },
        },
        {
          id: 'cp-4.5-b', type: 'single',
          stem: 'An admin adds an inbound rule for port 443 to a subnet\'s network ACL, but replies never reach clients. Why?',
          options: ['The ACL is stateless and needs an outbound rule for return traffic', 'WAFs block port 443', 'Security groups block all replies', 'DLP blocked the replies'],
          answer: 'A',
          explanation: 'Stateless ACLs don\'t track connections, so replies need their own rule.',
          whyWrong: {
            B: 'WAFs inspect 443 traffic, they don\'t block the port.',
            C: 'Security groups are stateful and allow replies.',
            D: 'DLP watches for sensitive data.',
          },
        },
        {
          id: 'cp-4.5-c', type: 'single',
          stem: 'A developer\'s role should be able to read objects in one bucket but not delete anything. Where is this defined?',
          options: ['An IDS signature', 'A CDN setting', 'An IAM policy', 'A WAF rule'],
          answer: 'C',
          explanation: 'IAM policies define allowed actions on resources.',
          whyWrong: {
            A: 'IDS signatures detect attacks.',
            B: 'CDN settings control caching.',
            D: 'WAF rules inspect web traffic.',
          },
        },
        {
          id: 'cp-4.5-d', type: 'single',
          stem: 'A site is flooded with traffic from thousands of sources and goes offline. Which control is designed for this?',
          options: ['Endpoint protection', 'DDoS protection', 'DLP', 'An IAM policy'],
          answer: 'B',
          explanation: 'DDoS protection absorbs and filters floods.',
          whyWrong: {
            A: 'Endpoint tools protect individual hosts.',
            C: 'DLP stops data leaving.',
            D: 'IAM controls permissions.',
          },
        },
        {
          id: 'cp-4.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each control to where or how it works.',
          items: ['Stateful rules on an instance\'s interface', 'Stateless rules on a subnet', 'Alerts on suspicious traffic without blocking it', 'Anti-malware on each VM'],
          choices: ['Network security group', 'Network ACL', 'IDS', 'Endpoint protection'],
          answer: ['Network security group', 'Network ACL', 'IDS', 'Endpoint protection'],
          explanation: 'Each control is from the cloud security controls list.',
        },
      ],
    },

    '4.6': {
      notes: [
        {
          title: 'What to watch',
          list: [
            '**Event monitoring**: sign-ins, permission changes, new resources and API calls.',
            '**Deviation from the baseline**: activity unlike normal, such as a sudden spike in outbound traffic or sign-ins from new countries.',
            '**Unnecessary open ports**: anything open that doesn\'t need to be is a way in.',
          ],
        },
        {
          title: 'Attack types',
          list: [
            '**Vulnerability exploitation**: from **human error** (misconfigurations) and **outdated software**.',
            '**Social engineering**, especially **phishing** for cloud console credentials.',
            '**Malware**, including **ransomware** that encrypts cloud storage or VMs.',
            '**DDoS**: flooding services.',
            '**Cryptojacking**: attackers use stolen accounts or compromised instances to mine cryptocurrency, often seen as a sudden jump in compute costs.',
            '**Zombie instances**: forgotten resources still running, unpatched and unmonitored, which cost money and are easy targets.',
            '**Metadata attacks**: abusing the instance metadata service (169.254.169.254), often through server-side request forgery, to steal the instance\'s temporary credentials.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-4.6-a', type: 'single',
          stem: 'The cloud bill jumps tenfold overnight, and dozens of large GPU instances have appeared in an unused region. What is the **MOST** likely attack?',
          options: ['Cryptojacking', 'A zombie instance', 'Phishing only', 'Data sovereignty violation'],
          answer: 'A',
          explanation: 'Attackers often launch GPU instances with stolen credentials to mine cryptocurrency.',
          whyWrong: {
            B: 'Zombie instances are forgotten, not suddenly launched.',
            C: 'Phishing may have stolen the keys, but the activity is cryptojacking.',
            D: 'That\'s a compliance issue.',
          },
        },
        {
          id: 'cp-4.6-b', type: 'single',
          stem: 'A web app has a server-side request forgery flaw, and logs show it was used to request 169.254.169.254. What was the attacker after?',
          options: ['The CDN cache', 'The audit trail', 'The instance\'s temporary credentials from the metadata service', 'The DNS zone file'],
          answer: 'C',
          explanation: '169.254.169.254 is the instance metadata service, which can return credentials.',
          whyWrong: {
            A: 'The CDN isn\'t at that address.',
            B: 'Audit logs aren\'t there.',
            D: 'DNS zones aren\'t served there.',
          },
        },
        {
          id: 'cp-4.6-c', type: 'single',
          stem: 'A test VM from a project that ended two years ago is still running, unpatched, with a public IP. What is it called?',
          options: ['A bastion host', 'A zombie instance', 'A transit gateway', 'A canary'],
          answer: 'B',
          explanation: 'Forgotten, still-running resources are zombie instances.',
          whyWrong: {
            A: 'A bastion host is a deliberate, hardened jump server.',
            C: 'A transit gateway connects networks.',
            D: 'A canary is a release strategy.',
          },
        },
        {
          id: 'cp-4.6-d', type: 'single',
          stem: 'A storage bucket is accidentally left public after a rushed change. Which attack category does this fall under?',
          options: ['DDoS', 'Cryptojacking', 'Outdated software', 'Vulnerability exploitation from human error'],
          answer: 'D',
          explanation: 'Misconfigurations are human error that attackers exploit.',
          whyWrong: {
            A: 'DDoS floods services.',
            B: 'Cryptojacking mines currency.',
            C: 'No software version is involved.',
          },
        },
        {
          id: 'cp-4.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each observation to what it indicates.',
          items: ['Outbound data from a database server is 50 times its normal level', 'Port 3389 is open to the internet on a Linux web server', 'Files in cloud storage are suddenly encrypted with a ransom note', 'Thousands of requests per second from many countries'],
          choices: ['Deviation from the baseline', 'Unnecessary open port', 'Ransomware', 'DDoS'],
          answer: ['Deviation from the baseline', 'Unnecessary open port', 'Ransomware', 'DDoS'],
          explanation: 'Each observation points to one item on the list.',
        },
      ],
    },

    // ---------- 5.0 DevOps Fundamentals ----------

    '5.1': {
      notes: [
        {
          title: 'Source control',
          list: [
            '**Version management**: every change to code is recorded, with who made it and why, and any version can be restored.',
            '**Code commit**: saving a set of changes with a message to the local history. **Code push**: sending commits to the shared remote repository.',
            '**Branch management**: work happens on branches (features, fixes) kept separate from the main branch until ready.',
            '**Pull request**: asking for a branch to be merged, which opens it for **code review** by others.',
            '**Code merge**: combining a branch into another, such as a reviewed feature into main.',
            '**Repositories**: **public** (anyone can see) or **private** (only allowed people).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-5.1-a', type: 'single',
          stem: 'A developer finishes a feature on a branch and wants teammates to check it before it joins main. What should they open?',
          options: ['A pull request', 'A canary release', 'A litigation hold', 'A new repository'],
          answer: 'A',
          explanation: 'A pull request asks for review and merging.',
          whyWrong: {
            B: 'A canary is a deployment strategy.',
            C: 'That\'s legal preservation.',
            D: 'A new repository isn\'t needed.',
          },
        },
        {
          id: 'cp-5.1-b', type: 'single',
          stem: 'A developer has committed changes locally, but colleagues can\'t see them on the shared server. What step is missing?',
          options: ['Branch', 'Commit', 'Push', 'Clone'],
          answer: 'C',
          explanation: 'Commits stay local until pushed to the remote.',
          whyWrong: {
            A: 'Branching doesn\'t share changes.',
            B: 'They\'ve already committed.',
            D: 'Cloning copies a repository down.',
          },
        },
        {
          id: 'cp-5.1-c', type: 'single',
          stem: 'A company\'s internal infrastructure code includes network layouts it doesn\'t want public. What type of repository should hold it?',
          options: ['Public', 'An image registry', 'A CDN', 'Private'],
          answer: 'D',
          explanation: 'Private repositories restrict who can see the code.',
          whyWrong: {
            A: 'Public repositories are visible to anyone.',
            B: 'Registries store container images.',
            C: 'A CDN serves content publicly.',
          },
        },
        {
          id: 'cp-5.1-d', type: 'single',
          stem: 'A bug appeared last week. How does version management help find the cause?',
          options: ['It stops all deployments', 'The history shows every change, who made it and when, so the faulty change can be found and reverted', 'It hides the change author', 'It deletes old versions'],
          answer: 'B',
          explanation: 'Commit history makes changes traceable and reversible.',
          whyWrong: {
            A: 'It doesn\'t stop deployments.',
            C: 'It records authors.',
            D: 'Version control keeps old versions.',
          },
        },
        {
          id: 'cp-5.1-e', type: 'pbq', kind: 'order',
          stem: 'Put these source control steps in order for a new feature.',
          items: ['Create a feature branch', 'Commit changes to the branch', 'Push the branch to the remote', 'Open a pull request', 'Code review by a teammate', 'Merge into main'],
          explanation: 'Branch, commit, push, request review, review, then merge.',
        },
      ],
    },

    '5.2': {
      notes: [
        {
          title: 'The pipeline',
          list: [
            '**Continuous integration**: every change is merged often and **built** and **tested** automatically (**code integration**).',
            '**Continuous deployment** (or delivery): changes that pass are released automatically (**code deployment**).',
            '**Automation**, **testing** (unit, integration, security scans) and **security** checks run at every stage. A **workflow** defines the stages and their order.',
            '**Artifacts**: the outputs of a build that get deployed.',
          ],
        },
        {
          title: 'Kinds of build output',
          list: [
            '**Images**: **VM** images and **container** images.',
            '**Packages**: **RPM** (Red Hat, Fedora), **Debian** (.deb for Debian and Ubuntu), **ZIP** and **tar** archives.',
            '**Flat file**: a single plain file, such as a compiled binary or a config file.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-5.2-a', type: 'single',
          stem: 'Every time code is pushed, a system builds it and runs the test suite automatically, and failures are reported within minutes. What is this?',
          options: ['Manual deployment', 'A litigation hold', 'Rightsizing', 'Continuous integration'],
          answer: 'D',
          explanation: 'Automatically building and testing every change is CI.',
          whyWrong: {
            A: 'Nothing here is manual.',
            B: 'That\'s legal preservation.',
            C: 'That\'s about instance size.',
          },
        },
        {
          id: 'cp-5.2-b', type: 'single',
          stem: 'A pipeline produces an application packaged for Ubuntu servers. Which package format is it?',
          options: ['A flat file', 'Debian (.deb)', 'A VM image', 'RPM'],
          answer: 'B',
          explanation: 'Ubuntu is Debian-based and uses .deb packages.',
          whyWrong: {
            A: 'A flat file isn\'t a package format.',
            C: 'A VM image is a full machine.',
            D: 'RPM is for Red Hat and Fedora.',
          },
        },
        {
          id: 'cp-5.2-c', type: 'single',
          stem: 'A team wants vulnerable libraries caught before code reaches production. Where should the check go?',
          options: ['As a security scanning stage in the CI/CD pipeline', 'In a quarterly manual review only', 'In the billing dashboard', 'After customers report problems'],
          answer: 'A',
          explanation: 'Automated security checks in the pipeline catch issues before release.',
          whyWrong: {
            B: 'Quarterly is too slow.',
            C: 'Billing doesn\'t scan code.',
            D: 'That\'s too late.',
          },
        },
        {
          id: 'cp-5.2-d', type: 'single',
          stem: 'What is a build artifact?',
          options: ['A comment in the code', 'A failed test', 'The output of a build, such as a container image or package, that gets deployed', 'A source branch'],
          answer: 'C',
          explanation: 'Artifacts are the deployable outputs of the build stage.',
          whyWrong: {
            A: 'Comments are part of the source.',
            B: 'A test result isn\'t deployed.',
            D: 'A branch holds source code.',
          },
        },
        {
          id: 'cp-5.2-e', type: 'pbq', kind: 'order',
          stem: 'Put these CI/CD pipeline stages in order.',
          items: ['Developer pushes code', 'Pipeline builds the code', 'Automated tests and security scans run', 'An artifact is stored', 'The artifact is deployed to production'],
          explanation: 'Push, build, test, store the artifact, then deploy.',
        },
      ],
    },

    '5.3': {
      notes: [
        {
          title: 'Ways systems talk',
          list: [
            '**Event-driven architectures**: services react to events (an order placed, a file uploaded) published to a queue or event bus, rather than calling each other directly.',
            '**REST**: web services over HTTP using verbs (GET, POST, PUT, DELETE) on resources, usually with JSON. Stateless and the most common.',
            '**SOAP**: an older, stricter web service protocol using XML messages and a formal contract (WSDL). Still found in enterprise and finance systems.',
            '**RPC** (remote procedure call): calling a function on another system as if it were local; gRPC is a modern example.',
            '**WebSockets**: a long-lived two-way connection, for chat, live dashboards and games.',
            '**GraphQL**: one endpoint where the client asks for exactly the fields it needs.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-5.3-a', type: 'single',
          stem: 'A live trading dashboard must receive price updates the moment they change, without the browser polling. Which technology fits?',
          options: ['WebSockets', 'SOAP', 'A nightly batch file', 'REST polling every minute'],
          answer: 'A',
          explanation: 'WebSockets keep a two-way connection open so the server can push updates.',
          whyWrong: {
            B: 'SOAP is request/response.',
            C: 'A nightly file is far too slow.',
            D: 'Polling every minute isn\'t immediate.',
          },
        },
        {
          id: 'cp-5.3-b', type: 'single',
          stem: 'A mobile app wants to fetch a user\'s name and last three orders in one request, without extra fields. Which API style suits this?',
          options: ['SOAP', 'WebSockets', 'FTP', 'GraphQL'],
          answer: 'D',
          explanation: 'GraphQL lets the client specify exactly the fields to return.',
          whyWrong: {
            A: 'SOAP returns fixed message structures.',
            B: 'WebSockets are for continuous two-way messages.',
            C: 'FTP transfers files.',
          },
        },
        {
          id: 'cp-5.3-c', type: 'single',
          stem: 'An older banking partner provides a web service with XML messages and a WSDL contract. Which protocol is this?',
          options: ['GraphQL', 'SOAP', 'WebSockets', 'REST with JSON'],
          answer: 'B',
          explanation: 'XML messages with a WSDL contract are SOAP.',
          whyWrong: {
            A: 'GraphQL has its own query language.',
            C: 'WebSockets are a connection type.',
            D: 'REST usually uses JSON and no WSDL.',
          },
        },
        {
          id: 'cp-5.3-d', type: 'single',
          stem: 'When a file is uploaded, a thumbnail service and a virus scanner both react without the upload service knowing about either. Which design is this?',
          options: ['SOAP', 'A monolith', 'Event-driven architecture', 'Vertical scaling'],
          answer: 'C',
          explanation: 'Services reacting to published events is event-driven.',
          whyWrong: {
            A: 'SOAP is a protocol.',
            B: 'A monolith is one application.',
            D: 'Vertical scaling is about size.',
          },
        },
        {
          id: 'cp-5.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each description to the integration method.',
          items: ['GET /orders/42 returns JSON over HTTP', 'Call a function on another server as if it were local', 'A persistent two-way connection for a chat app', 'The client asks for exactly the fields it wants'],
          choices: ['REST', 'RPC', 'WebSockets', 'GraphQL'],
          answer: ['REST', 'RPC', 'WebSockets', 'GraphQL'],
          explanation: 'Each method is from the integration list.',
        },
      ],
    },

    '5.4': {
      notes: [
        {
          title: 'Tools',
          list: [
            '**Git**: distributed version control. **GitHub Actions**: CI/CD workflows defined in YAML that run on repository events. **Jenkins**: a self-hosted automation server for CI/CD pipelines.',
            '**Terraform**: infrastructure as code across many providers. You write the desired state, `terraform plan` shows the changes, `terraform apply` makes them, and a state file tracks what exists.',
            '**Ansible**: configuration management and automation. Agentless (connects over SSH), with YAML playbooks.',
            '**Docker**: builds and runs containers. **Kubernetes**: orchestrates containers across clusters.',
            '**ELK stack**: **Elasticsearch** (search and storage), **Logstash** (collecting and processing logs) and **Kibana** (dashboards and search) for central logging.',
            '**Grafana**: dashboards and alerts for metrics from many sources.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-5.4-a', type: 'single',
          stem: 'A team wants to configure 200 Linux servers the same way without installing an agent on them. Which tool fits **BEST**?',
          options: ['Ansible', 'Kibana', 'Docker', 'Grafana'],
          answer: 'A',
          explanation: 'Ansible is agentless and pushes configuration over SSH.',
          whyWrong: {
            B: 'Kibana visualises logs.',
            C: 'Docker runs containers.',
            D: 'Grafana shows dashboards.',
          },
        },
        {
          id: 'cp-5.4-b', type: 'single',
          stem: 'An engineer wants to preview what infrastructure changes will happen before applying them with Terraform. Which command shows this?',
          options: ['terraform apply', 'git push', 'docker run', 'terraform plan'],
          answer: 'D',
          explanation: 'plan shows the changes without making them.',
          whyWrong: {
            A: 'apply makes the changes.',
            B: 'git push sends commits.',
            C: 'docker run starts a container.',
          },
        },
        {
          id: 'cp-5.4-c', type: 'single',
          stem: 'A company wants to collect logs from all servers, store them centrally and search them in a web interface. Which stack fits?',
          options: ['Terraform and Git', 'ELK (Elasticsearch, Logstash, Kibana)', 'Jenkins only', 'Docker only'],
          answer: 'B',
          explanation: 'ELK collects, stores and visualises logs.',
          whyWrong: {
            A: 'These handle infrastructure and source code.',
            C: 'Jenkins runs pipelines.',
            D: 'Docker runs containers.',
          },
        },
        {
          id: 'cp-5.4-d', type: 'single',
          stem: 'A repository should run its tests automatically whenever a pull request is opened, using YAML workflow files stored in the repo. Which tool fits?',
          options: ['Grafana', 'Ansible', 'GitHub Actions', 'Kubernetes'],
          answer: 'C',
          explanation: 'GitHub Actions runs workflows on repository events.',
          whyWrong: {
            A: 'Grafana is for dashboards.',
            B: 'Ansible configures servers.',
            D: 'Kubernetes orchestrates containers.',
          },
        },
        {
          id: 'cp-5.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each job to the tool.',
          items: ['Orchestrate containers across a cluster', 'Self-hosted CI/CD automation server', 'Dashboards of CPU and latency metrics', 'Build a container image from a file'],
          choices: ['Kubernetes', 'Jenkins', 'Grafana', 'Docker'],
          answer: ['Kubernetes', 'Jenkins', 'Grafana', 'Docker'],
          explanation: 'Each tool is from the DevOps list.',
        },
      ],
    },

    // ---------- 6.0 Troubleshooting ----------

    '6.1': {
      notes: [
        {
          title: 'Why deployments fail',
          list: [
            '**Incompatibility**: versions, OS images or APIs that don\'t work together.',
            '**Misconfigurations**: wrong **resource allocation** (too little memory, wrong instance type), **permission issues** (the deployment role can\'t create something), **oversubscription** (more allocated than the host can really provide) and **sizing issues**.',
            '**Outdated component definitions**: templates referring to old images, versions or settings that no longer exist.',
            '**Deprecation of functionality**: a feature or API version the provider has retired.',
            '**Outages**: **full** (the service is down) or **partial** (some regions, zones or features affected). Check the provider\'s status page.',
            '**Resource limits**: **API throttling** (too many calls too quickly, often HTTP 429) and **service quotas** (account limits such as the maximum number of instances or IP addresses; raise them through a support request).',
            '**Regional service availability**: not every service or instance type exists in every region.',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-6.1-a', type: 'single',
          stem: 'A deployment fails when creating the 21st instance, with an error that the account limit was reached. What should be done?',
          options: ['Use a smaller CDN', 'Rewrite the template in JSON', 'Change the deployment to canary', 'Request a service quota increase'],
          answer: 'D',
          explanation: 'Account limits are service quotas, which can be raised.',
          whyWrong: {
            A: 'A CDN isn\'t involved.',
            B: 'The format isn\'t the problem.',
            C: 'The strategy doesn\'t change the quota.',
          },
        },
        {
          id: 'cp-6.1-b', type: 'single',
          stem: 'A script creating many resources starts receiving HTTP 429 errors. What is happening?',
          options: ['API throttling: the script is making too many requests too quickly', 'A full outage', 'The instance is oversubscribed', 'The region is deprecated'],
          answer: 'A',
          explanation: '429 Too Many Requests means the API is rate-limiting the caller. Add backoff and retries.',
          whyWrong: {
            B: 'An outage gives different errors, not rate limiting.',
            C: 'Oversubscription is about host resources.',
            D: 'Regions aren\'t deprecated by 429s.',
          },
        },
        {
          id: 'cp-6.1-c', type: 'single',
          stem: 'A template that worked in one region fails in another, saying the instance type is not available. What is the cause?',
          options: ['Drift detection', 'Regional service availability', 'Permission issues', 'A litigation hold'],
          answer: 'B',
          explanation: 'Not every instance type or service is offered in every region.',
          whyWrong: {
            A: 'Drift detection finds manual changes.',
            C: 'A permission error would say access is denied.',
            D: 'That\'s legal preservation.',
          },
        },
        {
          id: 'cp-6.1-d', type: 'single',
          stem: 'A pipeline suddenly fails because the base image ID in the template no longer exists. What kind of issue is this?',
          options: ['A partial outage', 'API throttling', 'An outdated component definition', 'Data sovereignty'],
          answer: 'C',
          explanation: 'Templates pointing at retired images are outdated definitions.',
          whyWrong: {
            A: 'The image was removed, not unavailable.',
            B: 'Throttling gives 429 errors.',
            D: 'That\'s about legal jurisdiction.',
          },
        },
        {
          id: 'cp-6.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each error to the likely deployment issue.',
          items: ['"AccessDenied: not authorized to perform CreateBucket"', '"API version 2019-01-01 is no longer supported"', 'Several regions report errors on the provider status page', 'Hosts have more vCPUs assigned than physical cores can serve, and VMs are slow'],
          choices: ['Permission issue', 'Deprecation of functionality', 'Partial outage', 'Oversubscription'],
          answer: ['Permission issue', 'Deprecation of functionality', 'Partial outage', 'Oversubscription'],
          explanation: 'Each error points to one issue in the objectives.',
        },
      ],
    },

    '6.2': {
      notes: [
        {
          title: 'Services and addressing',
          list: [
            '**Network service unavailability**: **DHCP** (no addresses), **DNS** (names don\'t resolve), **NTP** (clocks drift, so certificates and tokens fail), **NAT** (private instances can\'t reach the internet) and **HTTP**.',
            '**HTTP status codes**: 200 OK; 301/302 redirect; 400 bad request; 401 not authenticated; 403 forbidden; 404 not found; 429 too many requests; 500 server error; 502 bad gateway (a proxy got a bad reply from the server behind it); 503 service unavailable; 504 gateway timeout.',
            '**IP addressing issues**: **scope exhaustion** (a subnet has no free addresses) and **network overlap** (two networks use the same range, so they can\'t be peered or routed together).',
          ],
        },
        {
          title: 'Routing, switching and performance',
          list: [
            '**Routing issues**: **missing routes** (no route-table entry to the destination) and **misconfigured routes** (pointing to the wrong gateway).',
            '**Switching issues**: **VLAN issues** such as **misconfigured tags**, and **access vs trunk ports** (access carries one untagged VLAN; trunks carry several tagged VLANs).',
            '**Latency**, **bandwidth/throughput issues**, **network device misconfiguration**, **protocol incompatibility** and **protocol deprecations** (an old protocol version a newer device no longer supports).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-6.2-a', type: 'single',
          stem: 'A company can\'t peer its new VPC (198.51.100.0/24) with an existing VPC that also uses 198.51.100.0/24. What is the problem?',
          options: ['Scope exhaustion', 'Network overlap: both use the same address range', 'A 404 error', 'NTP drift'],
          answer: 'B',
          explanation: 'Overlapping ranges can\'t be routed between each other.',
          whyWrong: {
            A: 'Scope exhaustion means running out of addresses.',
            C: '404 is a web error.',
            D: 'Time isn\'t the issue.',
          },
        },
        {
          id: 'cp-6.2-b', type: 'single',
          stem: 'Users see "502 Bad Gateway" from the load balancer. What does this point to?',
          options: ['The load balancer got an invalid or no response from the servers behind it', 'The user isn\'t signed in', 'The page doesn\'t exist', 'The user sent too many requests'],
          answer: 'A',
          explanation: '502 means a gateway or proxy received a bad reply from upstream.',
          whyWrong: {
            B: 'That\'s 401.',
            C: 'That\'s 404.',
            D: 'That\'s 429.',
          },
        },
        {
          id: 'cp-6.2-c', type: 'single',
          stem: 'Instances in a private subnet can\'t download updates from the internet, though public instances can. What is **MOST** likely missing?',
          options: ['A trunk port', 'A DNS TXT record', 'A CDN', 'A route to a NAT gateway'],
          answer: 'D',
          explanation: 'Private instances reach the internet through NAT, which needs a route.',
          whyWrong: {
            A: 'Trunk ports are a switching concept.',
            B: 'TXT records don\'t provide internet access.',
            C: 'A CDN serves content to users.',
          },
        },
        {
          id: 'cp-6.2-d', type: 'single',
          stem: 'New instances in a small subnet fail to launch with an error that no IP addresses are available. What is this?',
          options: ['Network overlap', 'A 403 error', 'Scope exhaustion', 'Protocol deprecation'],
          answer: 'C',
          explanation: 'The subnet has run out of addresses.',
          whyWrong: {
            A: 'Overlap is about two networks clashing.',
            B: '403 is a web permission error.',
            D: 'Deprecation is about old protocols.',
          },
        },
        {
          id: 'cp-6.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each HTTP status code to its meaning.',
          items: ['401', '403', '404', '503', '504'],
          choices: ['Not authenticated', 'Authenticated but not allowed', 'Not found', 'Service unavailable', 'Gateway timeout'],
          answer: ['Not authenticated', 'Authenticated but not allowed', 'Not found', 'Service unavailable', 'Gateway timeout'],
          explanation: 'These are common status codes to recognise when troubleshooting.',
        },
      ],
    },

    '6.3': {
      notes: [
        {
          title: 'Security problems',
          list: [
            '**Cipher suite deprecations**: when old TLS versions (1.0, 1.1) or weak ciphers are turned off, older clients and integrations can no longer connect until they\'re updated.',
            '**Authorization issues**: **privilege escalation** (an account gaining more rights than it should, often through an over-permissive role) and **unauthorized access**.',
            '**Authentication issues**: **leaked credentials**, such as access keys pushed to a public repository. Revoke and rotate them immediately, then check what they were used for.',
            '**Software vulnerability issues**: unpatched components being exploited.',
            '**Unauthorized software**: tools or services installed without approval (shadow IT).',
          ],
        },
      ],
      questions: [
        {
          id: 'cp-6.3-a', type: 'single',
          stem: 'A developer accidentally pushed cloud access keys to a public repository. What should be done **FIRST**?',
          options: ['Make the repository private and wait', 'Revoke and rotate the keys', 'Delete the commit and do nothing else', 'Email the developer\'s manager'],
          answer: 'B',
          explanation: 'Exposed keys can be harvested within minutes; they must be revoked straight away.',
          whyWrong: {
            A: 'The exposure has already happened.',
            C: 'The keys may already have been copied.',
            D: 'Reporting comes after the keys are revoked.',
          },
        },
        {
          id: 'cp-6.3-b', type: 'single',
          stem: 'After the load balancer was set to allow TLS 1.2 and above only, an old partner integration can no longer connect. What is the cause?',
          options: ['A leaked credential', 'Scope exhaustion', 'A missing route', 'Cipher suite or protocol deprecation; the partner still uses an old TLS version'],
          answer: 'D',
          explanation: 'Clients that only support older TLS fail once those versions are disabled.',
          whyWrong: {
            A: 'Credentials aren\'t involved.',
            B: 'Addresses aren\'t the issue.',
            C: 'Routing worked before the change.',
          },
        },
        {
          id: 'cp-6.3-c', type: 'single',
          stem: 'A developer\'s role, which can edit IAM policies, is used to grant itself full admin rights. What is this?',
          options: ['Privilege escalation', 'API throttling', 'Data locality', 'Port mapping'],
          answer: 'A',
          explanation: 'Gaining more rights than intended is privilege escalation.',
          whyWrong: {
            B: 'Throttling limits API calls.',
            C: 'Locality is about where data sits.',
            D: 'Port mapping is container networking.',
          },
        },
        {
          id: 'cp-6.3-d', type: 'single',
          stem: 'A team signed up for an unapproved file-sharing service and is storing client data there. What is this?',
          options: ['A canary release', 'A cipher deprecation', 'Unauthorized software (shadow IT)', 'Federation'],
          answer: 'C',
          explanation: 'Unapproved tools are unauthorized software.',
          whyWrong: {
            A: 'That\'s a release strategy.',
            B: 'That\'s about TLS.',
            D: 'Federation is a sign-in method.',
          },
        },
        {
          id: 'cp-6.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each event to the security issue.',
          items: ['A contractor\'s account still works a month after they left', 'A server is breached through a library with a known CVE', 'A user\'s token is used from two countries at once', 'A cryptocurrency miner is found installed on a build server'],
          choices: ['Unauthorized access', 'Software vulnerability', 'Leaked credentials', 'Unauthorized software'],
          answer: ['Unauthorized access', 'Software vulnerability', 'Leaked credentials', 'Unauthorized software'],
          explanation: 'Each event matches one issue in the objectives.',
        },
      ],
    },
  },
});
