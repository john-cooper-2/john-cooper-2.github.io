// study/data/track-netplus-009.js
// CompTIA Network+ N10-009 (V9): a write-up and practice questions for each objective.
// The domains, weights and objective titles live in study/tracks.js; this file holds what's under
// them. The shape is described at the top of study/objectives.js.
// Every question here is original. Example addresses use the documentation ranges
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) and example.com names.
StudyData.addTrack({
  id: 'netplus-009',
  objectives: {

    // ---------- 1.0 Networking Concepts ----------

    '1.1': {
      notes: [
        {
          title: 'The seven layers',
          list: [
            '**7 Application**: what the user\'s software talks: HTTP, DNS, SMTP, SSH.',
            '**6 Presentation**: how data is represented: encoding, compression, encryption (TLS is often placed here).',
            '**5 Session**: setting up, keeping and ending conversations between applications.',
            '**4 Transport**: getting data from one program to another. TCP (reliable, ordered) and UDP (fast, no guarantees). Ports live here. The unit is a **segment** (TCP) or **datagram** (UDP).',
            '**3 Network**: getting packets between networks. IP addresses and routers. The unit is a **packet**.',
            '**2 Data link**: getting frames across one link. MAC addresses, switches, VLANs. The unit is a **frame**.',
            '**1 Physical**: bits as signals on copper, fibre or radio. Cables, connectors, hubs, transceivers.',
          ],
        },
        {
          title: 'Using the model',
          text: [
            'Each layer adds its own header as data goes down the stack (**encapsulation**) and strips it on the way up. A switch reads up to layer 2, a router up to layer 3, a firewall often up to 4 or 7.',
            'The model is mostly used to place things: "it\'s a layer 1 problem" means a cable or signal; "layer 3" means addressing or routing. Troubleshooting from the bottom up or the top down follows the same layers.',
          ],
        },
      ],
      caveats: ['A common memory aid from layer 1 up is "Please Do Not Throw Sausage Pizza Away". It\'s a mnemonic, not a fact about the layers.'],
      questions: [
        {
          id: 'n9-1.1-a', type: 'single',
          stem: 'A technician finds that a user\'s patch cable has a broken connector clip and the link light is off. At which OSI layer is the problem?',
          options: ['Layer 2', 'Layer 1', 'Layer 3', 'Layer 7'],
          answer: 'B',
          explanation: 'Cables, connectors and link signals are physical layer concerns.',
          whyWrong: {
            A: 'Layer 2 covers frames and MAC addresses, which only matter once there\'s a working link.',
            C: 'Layer 3 covers IP addressing and routing.',
            D: 'Layer 7 covers applications such as HTTP.',
          },
        },
        {
          id: 'n9-1.1-b', type: 'single',
          stem: 'Which device makes forwarding decisions based on MAC addresses?',
          options: ['Switch', 'Router', 'Hub', 'Load balancer'],
          answer: 'A',
          explanation: 'A switch learns which MAC address is on which port and forwards frames at layer 2.',
          whyWrong: {
            B: 'A router forwards packets based on IP addresses at layer 3.',
            C: 'A hub repeats every signal out every port without looking at addresses.',
            D: 'A load balancer spreads connections across servers, usually by layer 4 or 7 information.',
          },
        },
        {
          id: 'n9-1.1-c', type: 'pbq', kind: 'match',
          stem: 'Match each item to the OSI layer it belongs to.',
          items: ['IP address', 'TCP port number', 'MAC address', 'HTTP request', 'Fibre optic signal'],
          choices: ['Layer 3 - Network', 'Layer 4 - Transport', 'Layer 2 - Data link', 'Layer 7 - Application', 'Layer 1 - Physical'],
          answer: ['Layer 3 - Network', 'Layer 4 - Transport', 'Layer 2 - Data link', 'Layer 7 - Application', 'Layer 1 - Physical'],
          explanation: 'IP addresses are network layer, ports are transport, MACs are data link, HTTP is application, and light on a fibre is physical.',
        },
        {
          id: 'n9-1.1-d', type: 'single',
          stem: 'At the transport layer, what is a unit of TCP data called?',
          options: ['Frame', 'Bit', 'Packet', 'Segment'],
          answer: 'D',
          explanation: 'TCP data at layer 4 is a segment; UDP\'s is usually called a datagram.',
          whyWrong: {
            A: 'Frames are layer 2.',
            B: 'Bits are layer 1.',
            C: 'Packets are layer 3.',
          },
        },
        {
          id: 'n9-1.1-e', type: 'pbq', kind: 'order',
          stem: 'A web page is sent from a server. Put the headers in the order they are added as the data moves down the stack.',
          items: ['HTTP data is created', 'TCP header is added (segment)', 'IP header is added (packet)', 'Ethernet header and trailer are added (frame)', 'Bits are sent on the wire'],
          explanation: 'Encapsulation goes from layer 7 down: application data, then the transport header, network header, data link header and trailer, and finally the physical signal.',
        },
        {
          id: 'n9-1.1-f', type: 'single',
          stem: 'Which layer is responsible for setting up, maintaining and ending the conversation between two applications?',
          options: ['Presentation', 'Transport', 'Session', 'Network'],
          answer: 'C',
          explanation: 'Managing dialogues between applications is the session layer\'s job.',
          whyWrong: {
            A: 'Presentation handles formatting, encoding and encryption.',
            B: 'Transport moves data between programs reliably or quickly, but the session layer manages the dialogue.',
            D: 'Network handles addressing and routing between networks.',
          },
        },
      ],
    },

    '1.2': {
      notes: [
        {
          title: 'Appliances (physical or virtual)',
          list: [
            '**Router**: joins networks and forwards packets between them by IP address.',
            '**Switch**: connects devices in one network and forwards frames by MAC address.',
            '**Firewall**: allows or blocks traffic by rules.',
            '**IDS / IPS**: an IDS watches traffic and alerts; an IPS sits inline and can block.',
            '**Load balancer**: spreads requests across several servers and stops sending to one that fails its health check.',
            '**Proxy**: makes requests on behalf of clients, so traffic can be filtered, cached and logged.',
            '**NAS** (network-attached storage): a file server on the network, shared with SMB or NFS. Clients see files and folders.',
            '**SAN** (storage area network): a separate network giving servers block-level storage over Fibre Channel or iSCSI. Servers see it as a local disk.',
            '**Wireless**: **access points** connect Wi-Fi clients to the wired network; a **wireless controller** manages many APs centrally.',
          ],
          text: 'Any of these can be a box in a rack or a virtual machine doing the same job.',
        },
        {
          title: 'Applications and functions',
          list: [
            '**CDN** (content delivery network): copies of a site\'s content kept on servers close to users, so pages load faster and the origin server is spared.',
            '**VPN**: an encrypted tunnel across an untrusted network.',
            '**QoS** (quality of service): marking and prioritising traffic, so voice and video get through before bulk downloads when a link is busy.',
            '**TTL** (time to live): in IP, a counter every router lowers by one, with the packet dropped at zero, so a routing loop can\'t keep it forever. In DNS, TTL is how long a record may be cached.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-1.2-a', type: 'single',
          stem: 'A database cluster needs storage that each server sees as a local disk, delivered over a dedicated Fibre Channel network. Which solution fits?',
          options: ['CDN', 'Proxy', 'SAN', 'NAS'],
          answer: 'C',
          explanation: 'A SAN delivers block-level storage over a dedicated network such as Fibre Channel; servers see it as a disk.',
          whyWrong: {
            A: 'A CDN caches web content near users.',
            B: 'A proxy forwards client requests; it doesn\'t provide storage.',
            D: 'A NAS shares files and folders over SMB or NFS, not block devices.',
          },
        },
        {
          id: 'n9-1.2-b', type: 'single',
          stem: 'Users in another country complain a company website loads slowly. The company wants copies of images and scripts served from locations near those users. What should it use?',
          options: ['QoS', 'IPS', 'NAS', 'CDN'],
          answer: 'D',
          explanation: 'A content delivery network caches content on servers close to users.',
          whyWrong: {
            A: 'QoS prioritises traffic on links you control; it can\'t shorten the distance to another country.',
            B: 'An IPS blocks attacks; it doesn\'t speed up delivery.',
            C: 'A NAS is local file storage.',
          },
        },
        {
          id: 'n9-1.2-c', type: 'single',
          stem: 'Voice calls break up whenever someone on the same office link starts a large download. Which function should be configured?',
          options: ['TTL', 'QoS', 'A CDN', 'A proxy'],
          answer: 'B',
          explanation: 'QoS prioritises voice traffic over bulk data when the link is congested.',
          whyWrong: {
            A: 'TTL limits how many hops a packet can take.',
            C: 'A CDN speeds up web content from the internet, not internal voice.',
            D: 'A proxy filters and caches web requests; it doesn\'t prioritise traffic.',
          },
        },
        {
          id: 'n9-1.2-d', type: 'single',
          stem: 'What stops an IP packet from circling forever if two routers send it back and forth?',
          options: ['The TTL field reaches zero and the packet is dropped', 'The firewall resets the connection', 'The switch learns the loop and blocks it', 'The checksum fails after 30 seconds'],
          answer: 'A',
          explanation: 'Every router lowers the TTL by one. When it hits zero, the packet is discarded.',
          whyWrong: {
            B: 'A firewall isn\'t part of a loop between two routers.',
            C: 'Switches handle layer 2 loops with spanning tree; this is a routing loop.',
            D: 'Checksums detect corruption, not loops, and don\'t expire with time.',
          },
        },
        {
          id: 'n9-1.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the appliance that meets it.',
          items: ['Manage 40 access points from one console', 'Alert on suspicious traffic without blocking it', 'Send web requests to whichever of four servers is healthy', 'Filter and log staff web browsing', 'Connect the office LAN to the internet provider\'s network'],
          choices: ['Wireless controller', 'IDS', 'Load balancer', 'Proxy', 'Router'],
          answer: ['Wireless controller', 'IDS', 'Load balancer', 'Proxy', 'Router'],
          explanation: 'A controller manages APs, an IDS only alerts, a load balancer spreads requests across healthy servers, a proxy filters browsing, and a router joins networks.',
        },
      ],
    },

    '1.3': {
      notes: [
        {
          title: 'Virtual networks in the cloud',
          list: [
            '**NFV** (network functions virtualization): routers, firewalls and load balancers run as software on ordinary servers instead of dedicated hardware.',
            '**VPC** (virtual private cloud): your own isolated network inside a cloud provider, with your own address ranges and subnets.',
            '**Network security groups**: firewall rules attached to individual instances or network interfaces. In AWS and Azure they are stateful, so reply traffic is allowed automatically.',
            '**Network security lists**: firewall rules applied to a whole subnet. AWS calls them network ACLs, which are stateless (replies need their own rule); Oracle Cloud calls them security lists.',
          ],
        },
        {
          title: 'Gateways and connectivity',
          list: [
            '**Internet gateway**: connects a VPC to the internet, both ways, for resources with public addresses.',
            '**NAT gateway**: lets resources in a private subnet start connections out to the internet (for updates, say) while blocking connections coming in.',
            '**VPN**: an encrypted tunnel from your site to the VPC over the internet. Quick to set up, but it shares the internet\'s performance.',
            '**Direct Connect**: a dedicated private circuit from your site to the provider (AWS Direct Connect; Azure calls it ExpressRoute). More consistent speed and latency, and it doesn\'t cross the public internet.',
          ],
        },
        {
          title: 'Models and properties',
          list: [
            '**Deployment**: public (shared provider hardware), private (one organisation), hybrid (both, connected).',
            '**Service models**: **IaaS** gives you virtual machines and networks to manage; **PaaS** gives you a platform to deploy code on; **SaaS** gives you a finished application.',
            '**Scalability**: the ability to grow to handle more load. **Elasticity**: growing and shrinking automatically as load changes, paying only for what\'s used.',
            '**Multitenancy**: many customers share the same physical hardware, kept apart logically.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-1.3-a', type: 'single',
          stem: 'Servers in a private cloud subnet need to download OS updates from the internet, but nothing on the internet may start a connection to them. What should be added?',
          options: ['NAT gateway', 'Direct Connect', 'Internet gateway with public IPs on each server', 'A second VPC'],
          answer: 'A',
          explanation: 'A NAT gateway lets private resources make outbound connections while refusing unsolicited inbound ones.',
          whyWrong: {
            B: 'Direct Connect links your site to the provider; it doesn\'t give internet access.',
            C: 'Public IPs through an internet gateway would expose the servers to inbound connections.',
            D: 'Another VPC adds an isolated network; it doesn\'t solve internet access.',
          },
        },
        {
          id: 'n9-1.3-b', type: 'single',
          stem: 'A company needs a private, consistent-latency link between its data center and its cloud provider that doesn\'t cross the public internet. Which option fits?',
          options: ['Internet gateway', 'Site-to-site VPN', 'Direct Connect', 'Network security group'],
          answer: 'C',
          explanation: 'A dedicated circuit such as AWS Direct Connect avoids the internet and gives steadier performance.',
          whyWrong: {
            A: 'An internet gateway connects the VPC to the internet.',
            B: 'A VPN is encrypted but still runs over the internet, with variable latency.',
            D: 'A security group is a set of firewall rules, not a connection.',
          },
        },
        {
          id: 'n9-1.3-c', type: 'single',
          stem: 'An online store\'s web servers increase from 4 to 20 automatically during a sale, then drop back to 4, and the company pays only for what ran. Which property is this?',
          options: ['Private deployment', 'NFV', 'Multitenancy', 'Elasticity'],
          answer: 'D',
          explanation: 'Growing and shrinking automatically with demand is elasticity.',
          whyWrong: {
            A: 'A private deployment is about who owns the cloud, not automatic scaling.',
            B: 'NFV runs network functions as software.',
            C: 'Multitenancy is many customers sharing hardware.',
          },
        },
        {
          id: 'n9-1.3-d', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to its cloud service model.',
          items: ['Staff use a hosted email and calendar service through a browser', 'Developers upload code and the provider runs it on a managed platform', 'An admin builds virtual machines and configures their networks'],
          choices: ['SaaS', 'PaaS', 'IaaS'],
          answer: ['SaaS', 'PaaS', 'IaaS'],
          explanation: 'A finished application is SaaS, a platform for code is PaaS, and virtual infrastructure you manage is IaaS.',
        },
        {
          id: 'n9-1.3-e', type: 'single',
          stem: 'An admin wants firewall rules that apply only to two specific database instances in a subnet, not to everything in it. What should the rules be attached to?',
          options: ['The internet gateway', 'A network security group on those instances', 'The NAT gateway', 'A network security list on the subnet'],
          answer: 'B',
          explanation: 'Security groups attach to individual instances or interfaces, so they can target just those two.',
          whyWrong: {
            A: 'The internet gateway isn\'t where per-instance firewall rules go.',
            C: 'The NAT gateway handles outbound address translation, not per-instance rules.',
            D: 'A security list (network ACL) applies to everything in the subnet.',
          },
        },
        {
          id: 'n9-1.3-f', type: 'single',
          stem: 'A company replaces its hardware firewall appliances with firewall software running as virtual machines on standard servers. What is this called?',
          options: ['Multitenancy', 'A VPC', 'Direct Connect', 'Network functions virtualization'],
          answer: 'D',
          explanation: 'Running network functions as software on general-purpose hardware is NFV.',
          whyWrong: {
            A: 'Multitenancy is many customers sharing infrastructure.',
            B: 'A VPC is an isolated cloud network, not a way of running appliances.',
            C: 'Direct Connect is a private link to a cloud provider.',
          },
        },
      ],
    },

    '1.4': {
      notes: [
        {
          title: 'Ports to know',
          list: [
            '**20/21** FTP (data/control) · **22** SSH and SFTP · **23** Telnet · **25** SMTP',
            '**53** DNS · **67/68** DHCP (server/client) · **69** TFTP · **80** HTTP',
            '**123** NTP · **161/162** SNMP (queries/traps) · **389** LDAP · **443** HTTPS',
            '**445** SMB · **514** Syslog · **587** SMTP submission with TLS (SMTPS on the exam) · **636** LDAPS',
            '**1433** Microsoft SQL Server · **3389** RDP · **5060/5061** SIP (plain/TLS)',
          ],
          text: 'The [Ports](#ports) topic has a matching game for these: its Practice tab pairs each port with its protocol, and ports you miss come up more often.',
        },
        {
          title: 'Protocols in the IP header',
          list: [
            '**TCP**: connection-oriented, with a handshake, acknowledgements and retransmission. Web, email, file transfer.',
            '**UDP**: no connection and no guarantees, so less overhead. DNS queries, DHCP, VoIP, streaming.',
            '**ICMP**: error and diagnostic messages, such as ping and "destination unreachable". No ports.',
            '**GRE**: a simple tunnel that wraps one packet inside another, with no encryption of its own.',
            '**IPsec**: encrypts and authenticates IP traffic. **AH** (Authentication Header) authenticates but doesn\'t encrypt; **ESP** (Encapsulating Security Payload) encrypts and can authenticate; **IKE** (UDP 500, and 4500 through NAT) negotiates the keys.',
          ],
        },
        {
          title: 'Traffic types',
          list: [
            '**Unicast**: one sender to one receiver.',
            '**Broadcast**: one to every device on the local network (IPv4 only; IPv6 has no broadcast).',
            '**Multicast**: one to a group of receivers that asked to join (224.0.0.0/4 in IPv4).',
            '**Anycast**: one address shared by several servers in different places; traffic goes to the nearest one. Public DNS resolvers use this.',
          ],
        },
      ],
      caveats: [
        'CompTIA pairs SMTPS with port 587. Strictly, 587 is mail submission that upgrades to TLS with STARTTLS, and 465 is SMTP over TLS from the first byte. For the exam, answer 587.',
        'SFTP runs over SSH on 22. FTPS (FTP with TLS) is a different protocol on 989/990 or 21.',
      ],
      questions: [
        {
          id: 'n9-1.4-a', type: 'single',
          stem: 'A firewall must allow staff to reach a Windows server with Remote Desktop. Which port should be opened?',
          options: ['3389', '22', '5060', '445'],
          answer: 'A',
          explanation: 'RDP listens on TCP 3389.',
          whyWrong: {
            B: '22 is SSH.',
            C: '5060 is SIP for VoIP.',
            D: '445 is SMB file sharing.',
          },
        },
        {
          id: 'n9-1.4-b', type: 'pbq', kind: 'match',
          stem: 'Match each port to its protocol.',
          items: ['53', '123', '389', '514', '1433', '161'],
          choices: ['DNS', 'NTP', 'LDAP', 'Syslog', 'SQL Server', 'SNMP'],
          answer: ['DNS', 'NTP', 'LDAP', 'Syslog', 'SQL Server', 'SNMP'],
          explanation: 'DNS 53, NTP 123, LDAP 389, Syslog 514, SQL Server 1433 and SNMP 161 (with traps on 162).',
        },
        {
          id: 'n9-1.4-c', type: 'single',
          stem: 'A company wants to replace Telnet for managing switches with something that encrypts the session. Which protocol and port should it use?',
          options: ['SMB on 445', 'TFTP on 69', 'SSH on 22', 'HTTP on 80'],
          answer: 'C',
          explanation: 'SSH gives an encrypted command-line session on port 22.',
          whyWrong: {
            A: 'SMB is file sharing, not device management.',
            B: 'TFTP transfers files with no authentication or encryption.',
            D: 'HTTP is unencrypted web traffic.',
          },
        },
        {
          id: 'n9-1.4-d', type: 'single',
          stem: 'Two branch routers need a tunnel that both authenticates and encrypts the traffic between them. Which IPsec component provides the encryption?',
          options: ['AH', 'ESP', 'GRE', 'ICMP'],
          answer: 'B',
          explanation: 'ESP encrypts the payload, and can authenticate it too.',
          whyWrong: {
            A: 'AH authenticates but doesn\'t encrypt.',
            C: 'GRE tunnels traffic but has no encryption.',
            D: 'ICMP carries error and diagnostic messages.',
          },
        },
        {
          id: 'n9-1.4-e', type: 'single',
          stem: 'A public DNS provider gives the same IP address to servers in many cities, and each user reaches the closest one. Which traffic type is this?',
          options: ['Anycast', 'Broadcast', 'Multicast', 'Unicast to a single server'],
          answer: 'A',
          explanation: 'One address announced from many places, with traffic going to the nearest, is anycast.',
          whyWrong: {
            B: 'Broadcast goes to every host on a local network.',
            C: 'Multicast goes to every member of a group, not the nearest one.',
            D: 'The scenario has many servers sharing one address, not one server.',
          },
        },
        {
          id: 'n9-1.4-f', type: 'multi',
          stem: 'Which **TWO** of these normally use UDP? (Choose two.)',
          options: ['SSH', 'DHCP', 'SMB', 'HTTPS', 'TFTP'],
          answer: ['B', 'E'],
          explanation: 'DHCP (67/68) and TFTP (69) run over UDP.',
          whyWrong: {
            A: 'SSH uses TCP 22.',
            C: 'SMB uses TCP 445.',
            D: 'HTTPS normally uses TCP 443 (HTTP/3 runs over UDP, but the exam treats HTTPS as TCP).',
          },
        },
      ],
    },

    '1.5': {
      notes: [
        {
          title: 'Wireless media',
          list: [
            '**802.11** Wi-Fi standards: 802.11n (Wi-Fi 4, 2.4 and 5 GHz), 802.11ac (Wi-Fi 5, 5 GHz), 802.11ax (Wi-Fi 6 on 2.4/5 GHz, Wi-Fi 6E adds 6 GHz), 802.11be (Wi-Fi 7). Older a/b/g still appear in questions.',
            '**Cellular**: 4G LTE and 5G, used for mobile users and as a backup WAN link.',
            '**Satellite**: reaches remote places. Traditional geostationary satellites add high latency (around 600 ms round trip); low-earth-orbit services are much lower.',
          ],
        },
        {
          title: 'Wired media',
          list: [
            '**802.3** is Ethernet. Twisted-pair categories: Cat 5e (1 Gbps), Cat 6 (1 Gbps, 10 Gbps up to about 55 m), Cat 6a (10 Gbps to 100 m), Cat 8 (25/40 Gbps to 30 m, for data centers). Copper Ethernet runs reach 100 m.',
            '**Single-mode fibre**: a thin core, one light path, laser light, long distances (kilometres). **Multimode**: a thicker core, many light paths, cheaper optics, shorter runs (hundreds of metres).',
            '**DAC** (direct attach copper): a short twinax cable with transceivers built onto both ends, for linking switches and servers in the same or next rack.',
            '**Coaxial**: cable TV and cable internet (RG-6 with F-type connectors).',
            '**Plenum** cable has a fire-resistant jacket that gives off less toxic smoke, required in air-handling spaces such as above drop ceilings. **Non-plenum** (PVC) is cheaper and fine elsewhere.',
          ],
        },
        {
          title: 'Transceivers and connectors',
          list: [
            'Transceivers carry **Ethernet** or **Fibre Channel**. **SFP** modules take one lane (1 Gbps, or 10/25 Gbps as SFP+/SFP28); **QSFP** takes four lanes in one module (40 or 100 Gbps).',
            'Fibre connectors: **LC** (small, push-latch, the common one on SFPs), **SC** (square, push-pull), **ST** (round, bayonet twist), **MPO** (many fibres in one connector, for 40/100 Gbps).',
            'Copper connectors: **RJ45** (Ethernet, 8 pins), **RJ11** (phone lines, smaller), **F-type** (screw-on coax for cable modems), **BNC** (bayonet coax, older networks and video).',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-1.5-a', type: 'single',
          stem: 'Two buildings 8 km apart must be linked at 10 Gbps. Which medium fits?',
          options: ['Multimode fibre', 'Single-mode fibre', 'Cat 6a', 'Coaxial'],
          answer: 'B',
          explanation: 'Single-mode fibre carries signals for kilometres.',
          whyWrong: {
            A: 'Multimode is limited to a few hundred metres at 10 Gbps.',
            C: 'Copper Ethernet is limited to 100 m.',
            D: 'Coax isn\'t used for 10 Gbps building links.',
          },
        },
        {
          id: 'n9-1.5-b', type: 'single',
          stem: 'Network cable is being run through the space above a drop ceiling that the building uses for air return. Which cable is required?',
          options: ['Shielded patch cable', 'Direct burial', 'Plenum-rated', 'PVC non-plenum'],
          answer: 'C',
          explanation: 'Air-handling spaces need plenum cable, whose jacket gives off less toxic smoke in a fire.',
          whyWrong: {
            A: 'Shielding is about interference, not fire rating.',
            B: 'Direct burial cable is for underground runs.',
            D: 'PVC gives off toxic smoke and isn\'t allowed in plenum spaces.',
          },
        },
        {
          id: 'n9-1.5-c', type: 'single',
          stem: 'Two top-of-rack switches in adjacent racks need a 25 Gbps link at the lowest cost. Which option fits **BEST**?',
          options: ['Cat 5e', 'Single-mode fibre with long-range optics', 'RG-6 coax', 'A DAC cable'],
          answer: 'D',
          explanation: 'Direct attach copper is the cheap choice for short, high-speed links between nearby equipment.',
          whyWrong: {
            A: 'Cat 5e only supports 1 Gbps.',
            B: 'Long-range single-mode optics work but cost far more than needed for a few metres.',
            C: 'RG-6 coax is for cable TV and internet, not switch links.',
          },
        },
        {
          id: 'n9-1.5-d', type: 'pbq', kind: 'match',
          stem: 'Match each connector to where you would find it.',
          items: ['RJ45', 'RJ11', 'F-type', 'LC', 'MPO'],
          choices: ['Ethernet patch cable', 'Analog phone line', 'Cable modem coax', 'SFP fibre module', '100 Gbps multi-fibre trunk'],
          answer: ['Ethernet patch cable', 'Analog phone line', 'Cable modem coax', 'SFP fibre module', '100 Gbps multi-fibre trunk'],
          explanation: 'RJ45 is Ethernet, RJ11 is phone, F-type screws onto coax, LC is the small fibre connector on SFPs, and MPO carries many fibres at once.',
        },
        {
          id: 'n9-1.5-e', type: 'single',
          stem: 'A switch port needs a single module that provides a 40 Gbps uplink. Which form factor should be ordered?',
          options: ['SFP', 'RJ11', 'QSFP', 'BNC'],
          answer: 'C',
          explanation: 'QSFP modules combine four lanes for 40 or 100 Gbps.',
          whyWrong: {
            A: 'An SFP is a single lane, up to 25 Gbps as SFP28.',
            B: 'RJ11 is a phone connector.',
            D: 'BNC is a coax connector.',
          },
        },
        {
          id: 'n9-1.5-f', type: 'single',
          stem: 'A remote cabin uses geostationary satellite internet, and video calls have a noticeable delay. What is the **MOST** likely cause?',
          options: ['High latency from the distance to the satellite', 'Plenum cable', 'Crosstalk in the cable', 'Duplex mismatch'],
          answer: 'A',
          explanation: 'Geostationary satellites orbit about 36,000 km up, so every round trip takes around 600 ms.',
          whyWrong: {
            B: 'Cable jacket type doesn\'t affect latency.',
            C: 'Crosstalk affects copper twisted pair, not the satellite link.',
            D: 'A duplex mismatch causes errors and slow speeds on Ethernet, not a consistent delay.',
          },
        },
      ],
    },

    '1.6': {
      notes: [
        {
          title: 'Topologies',
          list: [
            '**Star / hub and spoke**: everything connects to a central point. Simple; the centre is a single point of failure. WANs often use hub and spoke, with branches connecting to headquarters.',
            '**Mesh**: devices connect to many or all others. Many paths, so very resilient, but costly. A full mesh of n sites needs n(n−1)/2 links.',
            '**Point to point**: one link between two endpoints.',
            '**Hybrid**: a mix, which is what most real networks are.',
          ],
        },
        {
          title: 'Architectures',
          list: [
            '**Three-tier hierarchical**: **access** (where users plug in), **distribution** (policy, routing between VLANs, aggregating access switches) and **core** (fast transport between distribution blocks).',
            '**Collapsed core**: distribution and core merged into one layer, for smaller networks.',
            '**Spine and leaf**: every leaf switch connects to every spine switch, and servers connect to leaves. Any server is the same number of hops from any other, which suits data centers.',
          ],
        },
        {
          title: 'Traffic flows',
          text: '**North-south** traffic goes in and out of the data center (users to servers, servers to the internet). **East-west** traffic moves between servers inside it, such as an app server talking to a database. Modern applications produce a lot of east-west traffic, which is why spine and leaf replaced three-tier designs in data centers.',
        },
      ],
      questions: [
        {
          id: 'n9-1.6-a', type: 'single',
          stem: 'A data center design connects every leaf switch to every spine switch, so any two servers are always the same number of hops apart. Which architecture is this?',
          options: ['Three-tier hierarchical', 'Spine and leaf', 'Collapsed core', 'Point to point'],
          answer: 'B',
          explanation: 'Full connections between leaves and spines give equal paths between any servers.',
          whyWrong: {
            A: 'Three-tier uses access, distribution and core layers, with uneven paths.',
            C: 'Collapsed core merges two layers of the three-tier model.',
            D: 'Point to point is a single link between two endpoints.',
          },
        },
        {
          id: 'n9-1.6-b', type: 'single',
          stem: 'A small company with one building wants a simpler design than three tiers, combining the core and distribution layers. What is this called?',
          options: ['Full mesh', 'Spine and leaf', 'Hub and spoke', 'Collapsed core'],
          answer: 'D',
          explanation: 'Merging the core and distribution layers is a collapsed core design.',
          whyWrong: {
            A: 'A full mesh connects every device to every other.',
            B: 'Spine and leaf is a data center design.',
            C: 'Hub and spoke describes sites connecting to a central site.',
          },
        },
        {
          id: 'n9-1.6-c', type: 'single',
          stem: 'An application server sends heavy traffic to a database server in the same data center. What kind of traffic flow is this?',
          options: ['Broadcast', 'East-west', 'Out-of-band', 'North-south'],
          answer: 'B',
          explanation: 'Traffic between servers inside the data center is east-west.',
          whyWrong: {
            A: 'Broadcast describes delivery to all hosts, not direction.',
            C: 'Out-of-band is a separate management path.',
            D: 'North-south enters or leaves the data center.',
          },
        },
        {
          id: 'n9-1.6-d', type: 'single',
          stem: 'Five branch offices must each have a direct link to every other office. How many links are needed?',
          options: ['20', '25', '5', '10'],
          answer: 'D',
          explanation: 'A full mesh needs n(n−1)/2 links: 5 × 4 / 2 = 10.',
          whyWrong: {
            A: '20 counts each link twice (5 × 4).',
            B: '25 is 5 squared and includes each site linking to itself.',
            C: '5 would be a ring or a star, not a full mesh.',
          },
        },
        {
          id: 'n9-1.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each job to the layer of the three-tier model that does it.',
          items: ['Users\' PCs and phones plug in here', 'Routes between VLANs and applies policy', 'Moves traffic quickly between buildings'],
          choices: ['Access', 'Distribution', 'Core'],
          answer: ['Access', 'Distribution', 'Core'],
          explanation: 'End devices connect at access, distribution aggregates and applies policy, and the core provides fast transport.',
        },
      ],
    },

    '1.7': {
      notes: [
        {
          title: 'Special ranges',
          list: [
            '**Private (RFC 1918)**: `10.0.0.0/8`, `172.16.0.0/12` (172.16.0.0–172.31.255.255), `192.168.0.0/16`. Not routed on the internet; reached the outside through NAT.',
            '**APIPA**: `169.254.0.0/16`. A Windows PC gives itself one of these when it can\'t reach a DHCP server, so seeing one usually means a DHCP problem.',
            '**Loopback**: `127.0.0.0/8`, usually `127.0.0.1` (localhost). Traffic never leaves the machine.',
            'Everything else that\'s routable is **public**.',
          ],
        },
        {
          title: 'Classes (for reference)',
          list: [
            '**A**: first octet 1–126, default mask /8. **B**: 128–191, /16. **C**: 192–223, /24.',
            '**D**: 224–239, multicast. **E**: 240–255, experimental.',
            '127 is left out of class A because it\'s loopback. Classes are history now, but questions still ask about them.',
          ],
        },
        {
          title: 'Subnetting, CIDR and VLSM',
          text: [
            '**CIDR** writes the mask as a prefix length: `/26` means 26 network bits, leaving 6 host bits, so 2⁶ = 64 addresses and 62 usable hosts (minus the network and broadcast addresses).',
            'Example: `198.51.100.64/26` runs from .64 (network) to .127 (broadcast), with hosts .65–.126.',
            '**VLSM** uses different prefix lengths in the same network, so each subnet is only as big as it needs: a /30 or /31 for a router link, a /24 for a user floor.',
            'The [IP address](#ip-address) topic has subnetting drills.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-1.7-a', type: 'single',
          stem: 'A user\'s PC shows the address `169.254.31.7` and can\'t reach anything. What is the **MOST** likely cause?',
          options: ['The PC couldn\'t reach a DHCP server', 'The DNS server is down', 'The default gateway is wrong', 'The PC has a duplicate static IP'],
          answer: 'A',
          explanation: '169.254.x.x is APIPA, which Windows uses when DHCP doesn\'t answer.',
          whyWrong: {
            B: 'A DNS failure doesn\'t change the PC\'s own address.',
            C: 'A wrong gateway still leaves the PC with its DHCP address.',
            D: 'A duplicate static IP would show that static address, not an APIPA one.',
          },
        },
        {
          id: 'n9-1.7-b', type: 'single',
          stem: 'Which of these addresses is private under RFC 1918?',
          options: ['11.0.0.1', '192.169.1.1', '172.20.5.10', '172.32.5.10'],
          answer: 'C',
          explanation: '172.16.0.0/12 covers 172.16.0.0 to 172.31.255.255, so 172.20.5.10 is private.',
          whyWrong: {
            A: 'Only 10.x.x.x is private in that range; 11.0.0.1 is public.',
            B: 'Only 192.168.x.x is private; 192.169 is public.',
            D: '172.32 is just outside the 172.16–172.31 range.',
          },
        },
        {
          id: 'n9-1.7-c', type: 'single',
          stem: 'How many usable host addresses does a /27 subnet have?',
          options: ['62', '32', '30', '14'],
          answer: 'C',
          explanation: 'A /27 leaves 5 host bits: 2⁵ = 32 addresses, minus network and broadcast = 30.',
          whyWrong: {
            A: '62 is a /26.',
            B: '32 is the total, including network and broadcast.',
            D: '14 is a /28.',
          },
        },
        {
          id: 'n9-1.7-d', type: 'single',
          stem: 'A host is configured as `203.0.113.77/26`. What is its subnet\'s broadcast address?',
          options: ['203.0.113.63', '203.0.113.127', '203.0.113.255', '203.0.113.64'],
          answer: 'B',
          explanation: '/26 subnets go in blocks of 64: .0, .64, .128, .192. .77 is in the .64 block, which ends at .127.',
          whyWrong: {
            A: '.63 is the broadcast of the .0 block.',
            C: '.255 would be the broadcast of a /24.',
            D: '.64 is the network address, not the broadcast.',
          },
        },
        {
          id: 'n9-1.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each address to its type.',
          items: ['127.0.0.1', '10.44.0.9', '169.254.10.20', '224.0.0.5', '198.51.100.20'],
          choices: ['Loopback', 'Private (RFC 1918)', 'APIPA', 'Multicast (class D)', 'Public'],
          answer: ['Loopback', 'Private (RFC 1918)', 'APIPA', 'Multicast (class D)', 'Public'],
          explanation: '127/8 is loopback, 10/8 is private, 169.254/16 is APIPA, 224–239 is multicast, and the last is a routable address (from a documentation range, used here as a stand-in for any public address).',
        },
        {
          id: 'n9-1.7-f', type: 'single',
          stem: 'A network uses a /24 for each user floor and a /30 for each link between routers. What technique is this?',
          options: ['Classful addressing', 'APIPA', 'NAT', 'VLSM'],
          answer: 'D',
          explanation: 'Using different prefix lengths in one design is variable length subnet masking.',
          whyWrong: {
            A: 'Classful addressing uses fixed /8, /16 and /24 masks.',
            B: 'APIPA is self-assigned addressing when DHCP fails.',
            C: 'NAT translates addresses; it doesn\'t size subnets.',
          },
        },
      ],
    },

    '1.8': {
      notes: [
        {
          title: 'SDN and SD-WAN',
          text: 'Software-defined networking moves the decisions about where traffic goes into a central controller. **SD-WAN** applies this to branch links: it is **application aware** (sends voice over the best link and bulk traffic over the cheapest), **transport agnostic** (uses broadband, cellular and MPLS alike), supports **zero-touch provisioning** (a new branch box configures itself from the controller when plugged in), and uses **central policy management**.',
        },
        {
          title: 'VXLAN',
          text: 'VXLAN carries layer 2 Ethernet frames inside UDP packets (port 4789) across a layer 3 network (**layer 2 encapsulation**). It allows about 16 million segments (a 24-bit ID) instead of VLANs\' 4,094, and stretches a layer 2 segment between data centers (**data center interconnect**).',
        },
        {
          title: 'Zero Trust, SASE and SSE',
          list: [
            '**Zero trust architecture**: no device or user is trusted for being on the network. **Policy-based authentication** checks identity and context on every request, **authorization** is per resource, and access follows **least privilege**.',
            '**SASE** combines SD-WAN networking with cloud-delivered security. **SSE** is the security part alone: secure web gateway, CASB and Zero Trust network access.',
          ],
        },
        {
          title: 'Infrastructure as code',
          list: [
            '**Automation**: **playbooks, templates and reusable tasks** (Ansible playbooks, Terraform modules) build and change devices the same way every time. They also catch **configuration drift** and enforce **compliance**, handle **upgrades**, and work from **dynamic inventories** that discover devices instead of a fixed list.',
            '**Source control**: configs live in **version control** (Git) in a **central repository**. **Branching** lets people work on changes separately, and **conflict identification** flags when two changes touch the same lines.',
          ],
        },
        {
          title: 'IPv6',
          list: [
            'IPv6 exists to **mitigate address exhaustion**: 128-bit addresses instead of 32. Written in hex, like `2001:db8:0:1::25`.',
            '**Compatibility**: **dual stack** runs IPv4 and IPv6 side by side; **tunneling** carries IPv6 inside IPv4 across networks that don\'t support it; **NAT64** translates between IPv6-only clients and IPv4 servers.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-1.8-a', type: 'single',
          stem: 'A new branch router is shipped to a store, plugged in by a non-technical manager, and downloads its full configuration from a central controller. Which feature is this?',
          options: ['Zero-touch provisioning', 'Dual stack', 'Port mirroring', 'Spanning tree'],
          answer: 'A',
          explanation: 'A device configuring itself from a controller with no on-site setup is zero-touch provisioning.',
          whyWrong: {
            B: 'Dual stack runs IPv4 and IPv6 together.',
            C: 'Port mirroring copies traffic to a monitor port.',
            D: 'Spanning tree prevents switching loops.',
          },
        },
        {
          id: 'n9-1.8-b', type: 'single',
          stem: 'A company runs out of VLAN IDs in its multi-tenant data center and needs to stretch layer 2 segments between two sites. Which technology fits?',
          options: ['NAT64', 'VXLAN', 'APIPA', 'Port security'],
          answer: 'B',
          explanation: 'VXLAN uses a 24-bit ID for about 16 million segments and carries layer 2 across layer 3 links between data centers.',
          whyWrong: {
            A: 'NAT64 translates between IPv6 and IPv4.',
            C: 'APIPA is self-assigned IPv4 addressing.',
            D: 'Port security limits which MAC addresses can use a switch port.',
          },
        },
        {
          id: 'n9-1.8-c', type: 'single',
          stem: 'IPv6-only mobile phones need to reach a website that only has an IPv4 address. Which mechanism allows this?',
          options: ['Dual stack on the phones', 'VXLAN', 'NAT64', 'Branching'],
          answer: 'C',
          explanation: 'NAT64 translates IPv6 traffic to IPv4 and back.',
          whyWrong: {
            A: 'The phones are IPv6-only, so they can\'t use dual stack.',
            B: 'VXLAN extends layer 2 segments.',
            D: 'Branching is a version control feature.',
          },
        },
        {
          id: 'n9-1.8-d', type: 'single',
          stem: 'Two engineers edit the same firewall template in Git. When the second one tries to merge, Git reports that both changed the same lines. What has happened?',
          options: ['Conflict identification', 'Zero-touch provisioning', 'Dynamic inventory', 'Configuration drift'],
          answer: 'A',
          explanation: 'Version control flags overlapping changes so a person can decide how to combine them.',
          whyWrong: {
            B: 'Zero-touch provisioning configures new devices automatically.',
            C: 'A dynamic inventory discovers which devices exist.',
            D: 'Drift is a device\'s running config moving away from the approved one.',
          },
        },
        {
          id: 'n9-1.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each SD-WAN or IaC feature to its description.',
          items: ['Sends voice over the lowest-latency link and backups over the cheapest', 'Works the same over broadband, cellular or MPLS', 'Detects when a switch\'s running config no longer matches the template', 'Finds devices to manage automatically instead of from a fixed list'],
          choices: ['Application aware', 'Transport agnostic', 'Configuration drift detection', 'Dynamic inventory'],
          answer: ['Application aware', 'Transport agnostic', 'Configuration drift detection', 'Dynamic inventory'],
          explanation: 'Routing by application is application aware; using any link is transport agnostic; noticing changes from the template is drift detection; discovering devices is a dynamic inventory.',
        },
        {
          id: 'n9-1.8-f', type: 'single',
          stem: 'A company wants web filtering, CASB and Zero Trust access delivered from the cloud, without changing its WAN. Which offering fits **BEST**?',
          options: ['VXLAN', 'Three-tier design', 'SD-WAN', 'SSE'],
          answer: 'D',
          explanation: 'SSE is the cloud-delivered security part of SASE, without the SD-WAN networking.',
          whyWrong: {
            A: 'VXLAN extends layer 2 segments.',
            B: 'Three-tier is a campus network design.',
            C: 'SD-WAN changes the WAN, which the company doesn\'t want.',
          },
        },
      ],
    },

    // ---------- 2.0 Network Implementation ----------

    '2.1': {
      notes: [
        {
          title: 'Static and dynamic routing',
          text: [
            '**Static routes** are typed in by an admin. Predictable and light, but they don\'t react when a link fails, and they become hard to manage as the network grows. A **default route** (`0.0.0.0/0`) is a static route for "everything else".',
            '**Dynamic routing** protocols let routers share what they know and re-route around failures automatically.',
          ],
          list: [
            '**OSPF**: an open-standard link-state protocol. Each router builds a full map of the area and picks paths by **cost**, which is based on bandwidth. Common inside organisations.',
            '**EIGRP**: Cisco\'s advanced distance-vector protocol. Fast to converge; uses bandwidth and delay in its metric.',
            '**BGP**: the path-vector protocol that routes between organisations (autonomous systems) on the internet. It chooses by policy and path attributes rather than speed.',
          ],
        },
        {
          title: 'How a router picks a route',
          list: [
            '**1. Prefix length**: the most specific match wins. For a packet to 192.0.2.10, a route to `192.0.2.0/24` beats one to `192.0.0.0/16`, whatever their source.',
            '**2. Administrative distance**: if two sources offer the same prefix, the more trusted source wins (lower is better). Cisco defaults: connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120, iBGP 200.',
            '**3. Metric**: if one protocol offers several paths to the same prefix, the lowest metric (OSPF cost, EIGRP metric) wins.',
            'The routing topics go deeper: [Routing table](#routing-table), [Longest prefix](#longest-prefix), [Administrative distance](#admin-distance), [Static routes](#static-routes), [Default routes](#default-routes) and [Dynamic routing](#dynamic-routing).',
          ],
        },
        {
          title: 'Address translation, FHRP and subinterfaces',
          list: [
            '**NAT** rewrites addresses as traffic passes, typically private inside addresses to a public one. **PAT** (port address translation, or NAT overload) lets many inside hosts share one public address by tracking each connection\'s port.',
            '**FHRP** (first hop redundancy protocol: HSRP, VRRP, GLBP) lets two routers share a **virtual IP (VIP)** that hosts use as their default gateway. If the active router fails, the standby takes over the VIP and hosts don\'t notice.',
            '**Subinterfaces**: one physical router port split into logical interfaces, one per VLAN, each with its own IP and 802.1Q tag. This is "router on a stick" for routing between VLANs.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-2.1-a', type: 'single',
          stem: 'A router has routes to `198.51.100.0/24` via OSPF and to `198.51.100.0/25` via a static route. Where will it send a packet for `198.51.100.20`?',
          options: ['Via OSPF, because its administrative distance is lower', 'Via OSPF, because OSPF has a better metric', 'It load-balances across both', 'Via the /25 static route, because it\'s the longest prefix match'],
          answer: 'D',
          explanation: 'Prefix length is checked first. The /25 is more specific and contains .20, so it wins before AD or metric are considered.',
          whyWrong: {
            A: 'AD only breaks ties between identical prefixes, and static (1) is lower than OSPF (110) anyway.',
            B: 'Metrics only compare routes to the same prefix from the same protocol.',
            C: 'Different prefixes aren\'t load-balanced; the more specific one is used.',
          },
        },
        {
          id: 'n9-2.1-b', type: 'single',
          stem: 'A router learns `203.0.113.0/24` from both EIGRP and OSPF, using Cisco default values. Which route goes in the routing table?',
          options: ['OSPF, administrative distance 110', 'EIGRP, administrative distance 90', 'Both, load-balanced', 'Whichever was learned first'],
          answer: 'B',
          explanation: 'Same prefix, different sources: the lower administrative distance wins, and EIGRP\'s 90 beats OSPF\'s 110.',
          whyWrong: {
            A: '110 is higher, so OSPF is less trusted.',
            C: 'Routes from different protocols aren\'t load-balanced together.',
            D: 'Learning order doesn\'t matter; AD decides.',
          },
        },
        {
          id: 'n9-2.1-c', type: 'single',
          stem: 'Users\' default gateway is a router that fails twice a year. The company adds a second router so the gateway address keeps working if either fails. What should be configured?',
          options: ['BGP', 'A subinterface', 'An FHRP with a virtual IP', 'PAT'],
          answer: 'C',
          explanation: 'A first hop redundancy protocol shares a virtual gateway IP between two routers, so one can take over for the other.',
          whyWrong: {
            A: 'BGP exchanges routes between organisations; it doesn\'t provide a shared gateway address.',
            B: 'A subinterface splits one port into VLAN interfaces.',
            D: 'PAT shares one public address among many hosts.',
          },
        },
        {
          id: 'n9-2.1-d', type: 'single',
          stem: 'An ISP gives a small office one public IP address, and 40 PCs need internet access through it. What makes this possible?',
          options: ['PAT', 'A virtual IP', 'OSPF', 'Static routing'],
          answer: 'A',
          explanation: 'Port address translation tracks each connection by port, so many hosts share one public address.',
          whyWrong: {
            B: 'A VIP is a shared gateway address for redundancy.',
            C: 'OSPF shares routes between routers.',
            D: 'Static routing chooses paths; it doesn\'t share an address.',
          },
        },
        {
          id: 'n9-2.1-e', type: 'pbq', kind: 'order',
          stem: 'Put the router\'s route selection checks in the order it applies them.',
          items: ['Longest prefix match', 'Lowest administrative distance', 'Lowest metric'],
          explanation: 'The most specific prefix wins first. For identical prefixes from different sources, AD decides. For identical prefixes from one protocol, the metric decides.',
        },
        {
          id: 'n9-2.1-f', type: 'pbq', kind: 'match',
          stem: 'Match each routing protocol to its description.',
          items: ['Open-standard link-state protocol that picks paths by cost', 'Cisco\'s advanced distance-vector protocol', 'Path-vector protocol used between autonomous systems on the internet'],
          choices: ['OSPF', 'EIGRP', 'BGP'],
          answer: ['OSPF', 'EIGRP', 'BGP'],
          explanation: 'OSPF is link-state and open, EIGRP is Cisco\'s advanced distance vector, and BGP is the internet\'s path-vector protocol.',
        },
      ],
    },

    '2.2': {
      notes: [
        {
          title: 'VLANs',
          list: [
            'A **VLAN** splits one switch into separate layer 2 networks. Devices in different VLANs need a router or layer 3 switch to talk.',
            'The **VLAN database** holds the VLANs the switch knows about (IDs 1–4094).',
            'An **SVI** (switch virtual interface, such as `interface vlan 10`) gives a layer 3 switch an IP address in a VLAN, so it can route between VLANs or be managed.',
          ],
        },
        {
          title: 'Interface configuration',
          list: [
            '**Access ports** carry one VLAN to an end device. **Trunk ports** carry many VLANs between switches, with **802.1Q tagging**: a 4-byte tag holding the 12-bit VLAN ID is added to each frame.',
            '**Native VLAN**: the one VLAN on a trunk whose frames travel untagged (VLAN 1 by default). It must match on both ends, and changing it away from 1 is a hardening step.',
            '**Voice VLAN**: an access port carries a second, tagged VLAN for an IP phone, with the PC behind the phone on the data VLAN.',
            '**Link aggregation** (LACP, 802.3ad) bundles several ports into one logical link for more bandwidth and redundancy.',
            '**Speed and duplex** must match on both ends. A **duplex mismatch** (one side full, one half) causes late collisions and very slow transfers.',
          ],
        },
        {
          title: 'Spanning tree and MTU',
          list: [
            '**Spanning tree (STP, 802.1D)** stops layer 2 loops. Switches elect a **root bridge** (lowest bridge ID) and block redundant paths, unblocking them if the active path fails. Without it, a loop causes a broadcast storm in seconds.',
            '**MTU**: the largest frame payload a link carries, 1500 bytes for standard Ethernet. **Jumbo frames** raise it (often to 9000) for storage and data center traffic. Every device on the path must agree, or large frames are dropped.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-2.2-a', type: 'single',
          stem: 'Two switches are joined by a trunk. Traffic in VLAN 1 passes but nothing else does, and the logs report a native VLAN mismatch. What should the technician check?',
          options: ['The DHCP scope', 'That both ends use the same native VLAN and allowed VLAN list', 'The OSPF cost', 'The patch panel labels'],
          answer: 'B',
          explanation: 'Trunk settings, including the native VLAN and allowed VLANs, must match on both ends.',
          whyWrong: {
            A: 'DHCP doesn\'t control which VLANs cross a trunk.',
            C: 'OSPF cost is a routing metric, not a trunk setting.',
            D: 'Labels don\'t affect how the trunk is configured.',
          },
        },
        {
          id: 'n9-2.2-b', type: 'single',
          stem: 'A file transfer between a server and a switch runs at a fraction of the expected speed, and the switch port shows late collisions. What is the **MOST** likely cause?',
          options: ['Duplex mismatch', 'Wrong VLAN', 'Jumbo frames enabled everywhere', 'Native VLAN tagging'],
          answer: 'A',
          explanation: 'Late collisions on a switch port are the classic sign of one side at full duplex and the other at half.',
          whyWrong: {
            B: 'A wrong VLAN stops communication entirely rather than slowing it with collisions.',
            C: 'Consistent jumbo frames don\'t cause collisions.',
            D: 'Native VLAN tagging affects trunks, not collisions.',
          },
        },
        {
          id: 'n9-2.2-c', type: 'single',
          stem: 'A technician accidentally connects two ports on the same switch with a patch cable, and the network floods with broadcasts. Which feature should have prevented this?',
          options: ['Link aggregation', 'A voice VLAN', 'Spanning tree', 'An SVI'],
          answer: 'C',
          explanation: 'STP detects the loop and blocks one of the ports.',
          whyWrong: {
            A: 'Link aggregation bundles links on purpose; it doesn\'t stop accidental loops.',
            B: 'A voice VLAN separates phone traffic.',
            D: 'An SVI gives a VLAN a layer 3 address.',
          },
        },
        {
          id: 'n9-2.2-d', type: 'single',
          stem: 'An IP phone and a PC share one wall jack: the PC plugs into the phone. Phone traffic should be in VLAN 20 and PC traffic in VLAN 10. How should the switch port be configured?',
          options: ['Access VLAN 20 only', 'Trunk with native VLAN 20', 'Two separate SVIs on the port', 'Access VLAN 10 with voice VLAN 20'],
          answer: 'D',
          explanation: 'A voice VLAN lets one access port carry the PC\'s untagged data VLAN and the phone\'s tagged voice VLAN.',
          whyWrong: {
            A: 'That would put the PC in the voice VLAN.',
            B: 'A full trunk to a desk is unnecessary and less secure.',
            C: 'SVIs are VLAN interfaces on the switch, not port settings.',
          },
        },
        {
          id: 'n9-2.2-e', type: 'single',
          stem: 'A storage network is set to a 9000-byte MTU, but large transfers fail while small ones work. One switch in the path still uses 1500. What is the problem?',
          options: ['The jumbo frame setting isn\'t consistent along the path', 'The link aggregation group is too large', 'The native VLAN is wrong', 'Spanning tree is blocking the port'],
          answer: 'A',
          explanation: 'Every device on the path must support the larger MTU, or frames bigger than 1500 bytes are dropped.',
          whyWrong: {
            B: 'The size of a LAG doesn\'t affect MTU.',
            C: 'A native VLAN problem doesn\'t depend on frame size.',
            D: 'A blocked port would stop all traffic, not only large frames.',
          },
        },
        {
          id: 'n9-2.2-f', type: 'pbq', kind: 'match',
          stem: 'Match each switch feature to what it does.',
          items: ['Adds a 4-byte tag with the VLAN ID to frames on a trunk', 'Bundles four ports into one logical link', 'Gives a layer 3 switch an IP address in VLAN 30', 'Elects a root bridge and blocks redundant paths'],
          choices: ['802.1Q', 'LACP', 'SVI', 'STP'],
          answer: ['802.1Q', 'LACP', 'SVI', 'STP'],
          explanation: 'Tagging is 802.1Q, bundling is LACP, a VLAN interface is an SVI, and loop prevention is STP.',
        },
      ],
    },

    '2.3': {
      notes: [
        {
          title: 'Frequencies and channels',
          list: [
            '**2.4 GHz**: longest range, best through walls, but crowded, with only three **non-overlapping channels** (1, 6 and 11 in North America).',
            '**5 GHz**: many more channels and faster, shorter range.',
            '**6 GHz** (Wi-Fi 6E and 7): a large clean band, shortest range.',
            '**Channel width**: 20, 40, 80 or 160 MHz. Wider is faster but uses up more of the band, so neighbouring APs overlap more.',
            '**Band steering** nudges dual-band clients onto 5 or 6 GHz.',
            '**Regulatory impacts**: each country sets which channels and power levels are allowed. **802.11h** adds DFS (dynamic frequency selection, moving off channels radar is using) and TPC (transmit power control) for 5 GHz.',
          ],
        },
        {
          title: 'Names and network types',
          list: [
            '**SSID**: the network name users see. **BSSID**: the MAC address of one AP radio. **ESSID**: one SSID spread across several APs so clients can roam.',
            '**Infrastructure** mode: clients connect through APs (normal). **Ad hoc**: devices connect directly with no AP. **Mesh**: APs link to each other wirelessly, so not every AP needs a cable. **Point to point**: a wireless bridge between two sites.',
          ],
        },
        {
          title: 'Security and access',
          list: [
            '**WPA2** uses AES (CCMP). **WPA3** adds SAE for personal networks, which resists offline password guessing, and stronger enterprise modes.',
            '**PSK** (pre-shared key, "Personal"): one password for everyone. **Enterprise**: each user signs in with their own credentials through 802.1X and a RADIUS server, so one person can be removed without changing everyone\'s password.',
            '**Guest networks** keep visitors off the internal network. **Captive portals** make users accept terms or sign in on a web page before they get access.',
          ],
        },
        {
          title: 'Antennas and AP types',
          list: [
            '**Omnidirectional** antennas cover all around, for open offices. **Directional** antennas (Yagi, patch) focus in one direction, for long corridors or links between buildings.',
            '**Autonomous** APs are configured one by one. **Lightweight** APs are managed by a wireless controller, which suits anything more than a few APs.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-2.3-a', type: 'single',
          stem: 'Three access points in an open office all use the 2.4 GHz band. Which channel plan avoids overlap?',
          options: ['3, 6, 9', '1, 6, 11', '6, 6, 6', '1, 2, 3'],
          answer: 'B',
          explanation: 'In North America, channels 1, 6 and 11 are the only three in 2.4 GHz that don\'t overlap.',
          whyWrong: {
            A: 'Channels 3, 6 and 9 overlap each other.',
            C: 'All three on one channel compete for the same airtime.',
            D: 'Adjacent channels overlap heavily.',
          },
        },
        {
          id: 'n9-2.3-b', type: 'single',
          stem: 'A company wants to remove one employee\'s Wi-Fi access without changing the password for everyone else. Which authentication should it use?',
          options: ['WPA2-Personal', 'MAC filtering', 'WPA3-Enterprise with 802.1X', 'An open network with a captive portal'],
          answer: 'C',
          explanation: 'Enterprise mode authenticates each user individually through RADIUS, so one account can be disabled.',
          whyWrong: {
            A: 'Personal mode uses one shared password.',
            B: 'MAC addresses are easy to spoof and don\'t identify users.',
            D: 'An open network with a portal is for guests, not staff security.',
          },
        },
        {
          id: 'n9-2.3-c', type: 'single',
          stem: 'Users walking through a building stay connected to "Corp-WiFi" as they move from one AP to another. What makes this possible?',
          options: ['Channel bonding', 'Ad hoc mode', 'A unique BSSID on every AP that clients must choose', 'An ESSID shared across the APs'],
          answer: 'D',
          explanation: 'An extended service set uses the same SSID on many APs so clients can roam between them.',
          whyWrong: {
            A: 'Channel bonding widens a channel for speed; it doesn\'t help roaming.',
            B: 'Ad hoc connects devices directly with no APs.',
            C: 'Each radio does have its own BSSID, but clients roam by SSID without picking one by hand.',
          },
        },
        {
          id: 'n9-2.3-d', type: 'single',
          stem: 'A warehouse wants a wireless link between two buildings 300 m apart with clear line of sight. Which antenna type fits **BEST**?',
          options: ['The AP\'s built-in antenna', 'Omnidirectional', 'Dipole antennas pointing up', 'Directional'],
          answer: 'D',
          explanation: 'Directional antennas focus the signal toward the far end, which suits point-to-point links.',
          whyWrong: {
            A: 'Built-in antennas are usually omnidirectional and short range.',
            B: 'Omnidirectional antennas spread signal everywhere, wasting it for a single link.',
            C: 'Dipoles are omnidirectional.',
          },
        },
        {
          id: 'n9-2.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each wireless term to its meaning.',
          items: ['The network name users see', 'The MAC address of one AP radio', 'Moves clients off 2.4 GHz onto 5 GHz', 'Changes channel when radar is detected on 5 GHz', 'A web page guests must accept before getting access'],
          choices: ['SSID', 'BSSID', 'Band steering', '802.11h (DFS)', 'Captive portal'],
          answer: ['SSID', 'BSSID', 'Band steering', '802.11h (DFS)', 'Captive portal'],
          explanation: 'The name is the SSID, a radio\'s MAC is the BSSID, band steering moves clients, DFS avoids radar, and a captive portal gates guest access.',
        },
        {
          id: 'n9-2.3-f', type: 'single',
          stem: 'A school is installing 60 access points and wants to configure and update them from one place. Which kind of AP fits?',
          options: ['Ad hoc devices', 'Autonomous APs', 'Lightweight APs with a wireless controller', 'Point-to-point bridges'],
          answer: 'C',
          explanation: 'Lightweight APs take their configuration from a controller, so dozens can be managed together.',
          whyWrong: {
            A: 'Ad hoc has no APs at all.',
            B: 'Autonomous APs are set up one at a time.',
            D: 'Bridges link sites; they don\'t serve classrooms.',
          },
        },
      ],
    },

    '2.4': {
      notes: [
        {
          title: 'Locations and racks',
          list: [
            '**MDF** (main distribution frame): the main wiring room where the building\'s connections come together and the provider\'s circuits arrive.',
            '**IDF** (intermediate distribution frame): a wiring closet on each floor or wing that connects back to the MDF.',
            '**Rack size** is measured in rack units: 1U is 1.75 inches (44.45 mm), and a full-height rack is usually 42U.',
            '**Port-side exhaust/intake**: switches blow air front-to-back or back-to-front. Mount them so they all pull from the cold aisle and exhaust into the hot aisle.',
            '**Lockable** racks and rooms keep people away from the equipment.',
          ],
        },
        {
          title: 'Cabling',
          text: 'Horizontal cable from the desks ends at a **patch panel**, and short patch cables connect the panel to the switch. Fibre ends at a **fiber distribution panel**. This keeps the permanent cabling untouched when ports are moved.',
        },
        {
          title: 'Power',
          list: [
            '**UPS**: batteries that keep equipment running through short outages and give time for a clean shutdown or a generator to start.',
            '**PDU**: a power strip built for racks, often with per-outlet monitoring and remote switching.',
            '**Power load**: add up what each device draws so circuits, PDUs and the UPS aren\'t overloaded.',
            '**Voltage**: equipment and circuits must match (for example 120 V or 208/240 V).',
          ],
        },
        {
          title: 'Environment',
          list: [
            '**Temperature**: keep intake air cool; ASHRAE recommends about 18–27 °C for data centers.',
            '**Humidity**: too dry builds static, too damp causes condensation. Around 40–60% relative humidity is a common target.',
            '**Fire suppression**: clean-agent gas systems put out fires without water damage; pre-action sprinklers hold water out of the pipes until a fire is confirmed.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-2.4-a', type: 'single',
          stem: 'A building has a main wiring room where the ISP circuits arrive, and a closet on each floor with access switches. What is each floor\'s closet called?',
          options: ['MDF', 'IDF', 'DMZ', 'PDU'],
          answer: 'B',
          explanation: 'Intermediate distribution frames serve each floor and connect back to the main one.',
          whyWrong: {
            A: 'The MDF is the main room where the circuits arrive.',
            C: 'A DMZ is a network zone, not a room.',
            D: 'A PDU distributes power in a rack.',
          },
        },
        {
          id: 'n9-2.4-b', type: 'single',
          stem: 'A new switch runs hot even though the room is cool. It\'s mounted backwards, so it pulls air from the hot aisle. What should be checked when installing switches?',
          options: ['Port-side intake and exhaust airflow direction', 'The PoE budget', 'The fibre connector type', 'The native VLAN'],
          answer: 'A',
          explanation: 'Switches move air in one direction; mounting must match the hot and cold aisle layout.',
          whyWrong: {
            B: 'The PoE budget is about power to devices, not airflow.',
            C: 'Connector types don\'t affect cooling.',
            D: 'VLANs don\'t affect cooling.',
          },
        },
        {
          id: 'n9-2.4-c', type: 'single',
          stem: 'A server room needs fire suppression that won\'t damage the equipment with water. Which option fits **BEST**?',
          options: ['Wet-pipe sprinklers', 'Handheld water extinguishers', 'Raising the humidity', 'Clean-agent gas system'],
          answer: 'D',
          explanation: 'Clean-agent systems put out fires without leaving water or residue on equipment.',
          whyWrong: {
            A: 'Wet-pipe sprinklers spray water on everything.',
            B: 'Water extinguishers are unsafe on electrical equipment.',
            C: 'Humidity control isn\'t fire suppression.',
          },
        },
        {
          id: 'n9-2.4-d', type: 'single',
          stem: 'An admin needs to fit a 2U server, three 1U switches and a 4U UPS in a rack. How many rack units are needed?',
          options: ['7U', '10U', '9U', '12U'],
          answer: 'C',
          explanation: '2 + (3 × 1) + 4 = 9U.',
          whyWrong: {
            A: '7U leaves out two of the switches.',
            B: '10U counts one unit too many.',
            D: '12U counts each switch as 2U.',
          },
        },
        {
          id: 'n9-2.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each item to its purpose.',
          items: ['Keeps equipment running for minutes during a power cut', 'Rack power strip with per-outlet monitoring', 'Where horizontal desk cabling terminates', 'Where incoming fibre runs terminate'],
          choices: ['UPS', 'PDU', 'Patch panel', 'Fiber distribution panel'],
          answer: ['UPS', 'PDU', 'Patch panel', 'Fiber distribution panel'],
          explanation: 'A UPS bridges outages, a PDU distributes rack power, copper ends at a patch panel, and fibre at a fiber distribution panel.',
        },
        {
          id: 'n9-2.4-f', type: 'single',
          stem: 'Technicians in a wiring closet notice frequent static shocks when touching equipment in winter. Which environmental factor should be adjusted?',
          options: ['Voltage', 'Humidity', 'Rack size', 'Channel width'],
          answer: 'B',
          explanation: 'Very dry air builds static electricity; raising humidity toward the target range reduces it.',
          whyWrong: {
            A: 'Voltage is about power supply, not static.',
            C: 'Rack size doesn\'t affect static.',
            D: 'Channel width is a wireless setting.',
          },
        },
      ],
    },

    // ---------- 3.0 Network Operations ----------

    '3.1': {
      notes: [
        {
          title: 'Documentation',
          list: [
            '**Physical diagrams** show where things actually are: racks, rooms, cable runs. **Logical diagrams** show how traffic flows: subnets, VLANs, routing.',
            '**Rack diagrams**: which device sits in which U of which rack. **Cable maps**: which patch panel port goes to which wall jack and switch port.',
            '**Network diagrams by layer**: **layer 1** shows cables and ports, **layer 2** shows switches, VLANs and trunks, **layer 3** shows subnets, routers and routes.',
            '**Asset inventory**: hardware, software, **licensing** (what you\'re entitled to run) and **warranty support** (what the vendor will repair or replace, and until when).',
            '**IPAM** (IP address management): a record of every subnet and address assignment, which prevents duplicates and shows free space.',
            '**SLA**: the service levels a provider promises, such as uptime and repair time.',
            '**Wireless survey / heat map**: measured signal coverage across the floor plan.',
          ],
        },
        {
          title: 'Life-cycle management',
          list: [
            '**End-of-life (EOL)**: the vendor stops selling the product. **End-of-support (EOS)**: the vendor stops fixing it, including security patches. Plan replacements before EOS.',
            '**Software management**: keep **OS** and **firmware** current with **patches and bug fixes**, tested before wide rollout.',
            '**Decommissioning**: remove a device cleanly: wipe its configuration and data, update documentation and IPAM, and remove its monitoring and accounts.',
          ],
        },
        {
          title: 'Change and configuration management',
          list: [
            '**Change management**: every change goes through a **request process** that\'s tracked, such as a service request ticket, then is reviewed, approved and scheduled.',
            '**Configuration management**: keep the **production configuration** (what\'s running), a **backup configuration** (a saved copy to restore), and a **baseline or golden configuration** (the approved standard new devices start from and others are checked against).',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-3.1-a', type: 'single',
          stem: 'A technician needs to know which switch port a particular wall jack in room 214 connects to. Which document should be checked?',
          options: ['Cable map', 'Logical network diagram', 'SLA', 'Golden configuration'],
          answer: 'A',
          explanation: 'Cable maps record which jack goes to which patch panel and switch port.',
          whyWrong: {
            B: 'A logical diagram shows subnets and traffic flow, not individual jacks.',
            C: 'An SLA describes a provider\'s service promises.',
            D: 'A golden config is a standard device configuration.',
          },
        },
        {
          id: 'n9-3.1-b', type: 'single',
          stem: 'A vendor announces it will stop releasing security patches for a firewall model next March. Which milestone is this?',
          options: ['Baseline', 'End-of-life', 'Decommissioning', 'End-of-support'],
          answer: 'D',
          explanation: 'End-of-support is when the vendor stops fixing the product, including security updates.',
          whyWrong: {
            A: 'A baseline is a standard configuration.',
            B: 'End-of-life usually means the vendor stops selling it; support can continue for a while after.',
            C: 'Decommissioning is the owner removing the device from service.',
          },
        },
        {
          id: 'n9-3.1-c', type: 'single',
          stem: 'Every new branch switch should start from the same approved, hardened settings. What should be kept for this?',
          options: ['A rack diagram', 'A golden configuration', 'A heat map', 'A warranty record'],
          answer: 'B',
          explanation: 'A golden (baseline) configuration is the approved standard that devices are built from and checked against.',
          whyWrong: {
            A: 'A rack diagram shows where devices are mounted.',
            C: 'A heat map shows wireless coverage.',
            D: 'A warranty record shows repair coverage.',
          },
        },
        {
          id: 'n9-3.1-d', type: 'single',
          stem: 'Two servers were given the same static IP address by different admins. Which tool would have prevented this?',
          options: ['IPAM', 'SLA', 'Rack diagram', 'Wireless survey'],
          answer: 'A',
          explanation: 'IP address management tracks every assignment, so an address already in use shows as taken.',
          whyWrong: {
            B: 'An SLA covers a provider\'s service levels.',
            C: 'A rack diagram shows physical placement.',
            D: 'A wireless survey measures Wi-Fi coverage.',
          },
        },
        {
          id: 'n9-3.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each question to the document that answers it.',
          items: ['Which VLANs are trunked between the core and floor 3?', 'Which U of rack B holds the firewall?', 'How many seats of the monitoring software do we own?', 'What uptime does the ISP promise?'],
          choices: ['Layer 2 network diagram', 'Rack diagram', 'Asset inventory (licensing)', 'SLA'],
          answer: ['Layer 2 network diagram', 'Rack diagram', 'Asset inventory (licensing)', 'SLA'],
          explanation: 'VLANs and trunks are layer 2. Positions in a rack are on the rack diagram. Licence counts are in the inventory. Promised uptime is in the SLA.',
        },
      ],
    },

    '3.2': {
      notes: [
        {
          title: 'SNMP',
          list: [
            'A manager **polls** devices for values (interface counters, CPU); devices send **traps** (unrequested alerts such as "link down") to the manager on UDP 162.',
            'The **MIB** (management information base) defines what can be read, each value identified by an OID.',
            '**v2c** authenticates with a **community string**, a shared password sent in clear text. **v3** adds real user **authentication** and encryption. Use v3.',
          ],
        },
        {
          title: 'Other monitoring methods',
          list: [
            '**Flow data** (NetFlow, sFlow, IPFIX): who talked to whom, how much, on which ports. Good for spotting heavy users and odd connections.',
            '**Packet capture**: the full contents of traffic, for deep troubleshooting.',
            '**Baseline metrics**: what normal looks like, so **anomaly alerting** can flag departures.',
            '**Log aggregation**: logs sent to a **syslog collector** or a **SIEM**, which correlates events and alerts.',
            '**API integration**: monitoring tools pull data from devices and cloud platforms through their APIs and push alerts into ticketing and chat.',
            '**Port mirroring**: a switch copies traffic from some ports to one where a monitor or IDS listens.',
          ],
        },
        {
          title: 'What a monitoring solution does',
          list: [
            '**Network discovery**, either **ad hoc** (run when needed) or **scheduled** (regularly), finds devices automatically.',
            '**Traffic analysis**: what kinds of traffic are using the links.',
            '**Performance monitoring**: bandwidth, latency, errors and resource use over time.',
            '**Availability monitoring**: is it up? Usually by ping or service checks.',
            '**Configuration monitoring**: alerts when a device\'s config changes from its approved version.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-3.2-a', type: 'single',
          stem: 'An auditor flags that the network monitoring system sends SNMP community strings in clear text. What should be changed?',
          options: ['Move SNMP to TCP', 'Change the community string to a longer one', 'Upgrade to SNMPv3 with authentication and encryption', 'Disable traps only'],
          answer: 'C',
          explanation: 'SNMPv3 replaces community strings with authenticated users and can encrypt the traffic.',
          whyWrong: {
            A: 'Changing transport doesn\'t add encryption.',
            B: 'A longer community string is still sent in clear text.',
            D: 'Polling would still send the community string.',
          },
        },
        {
          id: 'n9-3.2-b', type: 'single',
          stem: 'A switch sends an alert to the monitoring server the moment an uplink goes down, without being asked. What is this message called?',
          options: ['Community string', 'Trap', 'Flow record', 'MIB'],
          answer: 'B',
          explanation: 'An SNMP trap is an alert the device sends on its own.',
          whyWrong: {
            A: 'A community string is v1/v2c\'s shared password.',
            C: 'A flow record summarises traffic, not device events.',
            D: 'The MIB defines what values exist; it isn\'t a message.',
          },
        },
        {
          id: 'n9-3.2-c', type: 'single',
          stem: 'The WAN link is saturated every afternoon. The team wants to know which hosts and applications use the most bandwidth, without capturing full packets. What should it collect?',
          options: ['A golden configuration', 'Syslog from the printers', 'Flow data', 'SNMP traps'],
          answer: 'C',
          explanation: 'Flow data shows which hosts, ports and volumes make up the traffic.',
          whyWrong: {
            A: 'A golden config is a standard device configuration.',
            B: 'Printer logs won\'t show WAN usage by host.',
            D: 'Traps report device events, not who uses bandwidth.',
          },
        },
        {
          id: 'n9-3.2-d', type: 'single',
          stem: 'A monitoring system raises an alert when a core switch\'s running configuration changes outside a change window. Which monitoring function is this?',
          options: ['Availability monitoring', 'Traffic analysis', 'Network discovery', 'Configuration monitoring'],
          answer: 'D',
          explanation: 'Watching for configuration changes is configuration monitoring.',
          whyWrong: {
            A: 'Availability monitoring checks whether devices are up.',
            B: 'Traffic analysis looks at what traffic uses the links.',
            C: 'Discovery finds devices.',
          },
        },
        {
          id: 'n9-3.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the monitoring method.',
          items: ['Know what normal traffic levels look like on Mondays', 'Send all firewall logs to one place for correlation', 'Give an IDS a copy of every packet on a switch port', 'Find new devices on the network every night'],
          choices: ['Baseline metrics', 'SIEM', 'Port mirroring', 'Scheduled network discovery'],
          answer: ['Baseline metrics', 'SIEM', 'Port mirroring', 'Scheduled network discovery'],
          explanation: 'A baseline defines normal, a SIEM collects and correlates logs, port mirroring copies traffic, and scheduled discovery finds devices regularly.',
        },
      ],
    },

    '3.3': {
      notes: [
        {
          title: 'Metrics',
          list: [
            '**RPO** (recovery point objective): how much data, measured in time, you can afford to lose. It sets how often you back up or replicate.',
            '**RTO** (recovery time objective): how long the service can be down before it must be back.',
            '**MTTR** (mean time to repair): how long a repair takes on average.',
            '**MTBF** (mean time between failures): how long something runs on average before it fails.',
          ],
        },
        {
          title: 'Sites',
          list: [
            '**Cold site**: space, power and cooling. Equipment and data must be brought in, so recovery takes days or weeks. Cheapest.',
            '**Warm site**: equipment and connectivity ready, data restored from backup. Hours to days.',
            '**Hot site**: running equipment with current data, ready in minutes. Most expensive.',
          ],
        },
        {
          title: 'High availability and testing',
          list: [
            '**Active-active**: both systems handle traffic all the time; if one fails, the other carries everything.',
            '**Active-passive**: one handles traffic while the other waits to take over.',
            '**Tabletop exercises** talk through a disaster scenario. **Validation tests** actually fail over or restore to prove it works.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-3.3-a', type: 'single',
          stem: 'Management says the order system must be back online within 2 hours of any outage. Which metric is this?',
          options: ['RTO', 'MTBF', 'RPO', 'MTTR'],
          answer: 'A',
          explanation: 'The maximum acceptable downtime is the recovery time objective.',
          whyWrong: {
            B: 'MTBF is how long equipment runs between failures.',
            C: 'RPO is how much data can be lost.',
            D: 'MTTR is the average repair time, a measure, not a target set by management.',
          },
        },
        {
          id: 'n9-3.3-b', type: 'single',
          stem: 'Two firewalls are clustered. Both pass traffic all the time, and if one fails the other handles everything. Which approach is this?',
          options: ['Tabletop', 'Active-active', 'Active-passive', 'Cold standby'],
          answer: 'B',
          explanation: 'Both members working at once is active-active.',
          whyWrong: {
            A: 'A tabletop is a discussion exercise.',
            C: 'In active-passive, one waits idle until needed.',
            D: 'A cold standby isn\'t running.',
          },
        },
        {
          id: 'n9-3.3-c', type: 'single',
          stem: 'A company\'s recovery site has racks, power and network connections, but its servers must be loaded from backups after a disaster. Which kind of site is it?',
          options: ['Hot site', 'Cold site', 'Warm site', 'Mobile site'],
          answer: 'C',
          explanation: 'Equipment is ready but data must be restored: a warm site.',
          whyWrong: {
            A: 'A hot site already has current data.',
            B: 'A cold site has no equipment.',
            D: 'A mobile site is brought in on a trailer.',
          },
        },
        {
          id: 'n9-3.3-d', type: 'single',
          stem: 'The team switches production traffic to the DR site for an afternoon to prove it works. What type of test is this?',
          options: ['Penetration test', 'Baseline', 'Tabletop exercise', 'Validation test'],
          answer: 'D',
          explanation: 'Actually failing over to confirm it works is a validation test.',
          whyWrong: {
            A: 'A pentest looks for security weaknesses.',
            B: 'A baseline is a measure of normal performance.',
            C: 'A tabletop only talks through the steps.',
          },
        },
        {
          id: 'n9-3.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each statement to the metric it describes.',
          items: ['We can lose at most one hour of transactions', 'Our switches run 200,000 hours between failures on average', 'Repairs take 4 hours on average', 'The service must be restored within 8 hours'],
          choices: ['RPO', 'MTBF', 'MTTR', 'RTO'],
          answer: ['RPO', 'MTBF', 'MTTR', 'RTO'],
          explanation: 'Data loss is RPO, time between failures is MTBF, repair time is MTTR, and allowed downtime is RTO.',
        },
      ],
    },

    '3.4': {
      notes: [
        {
          title: 'DHCP',
          list: [
            'A **scope** is the range of addresses a DHCP server hands out on one subnet, with **exclusions** for addresses it must not give out (printers, servers).',
            'A **reservation** always gives the same address to one device, matched by its MAC address.',
            '**Lease time**: how long a client may keep an address before renewing. Short leases suit busy guest networks.',
            '**Options** hand out more settings: default gateway (option 3), DNS servers (option 6), domain name, and more.',
            '**Relay / IP helper**: DHCP requests are broadcasts, which routers don\'t forward. A relay on the router passes them to a DHCP server on another subnet.',
            '**SLAAC** (stateless address autoconfiguration): IPv6 hosts build their own address from the router\'s advertised prefix, with no DHCP server needed.',
          ],
        },
        {
          title: 'DNS records',
          list: [
            '**A**: name → IPv4 address. **AAAA**: name → IPv6 address.',
            '**CNAME**: an alias pointing one name at another name.',
            '**MX**: the mail servers for a domain, with preference numbers (lowest tried first).',
            '**TXT**: free text, used for SPF, DKIM and domain verification.',
            '**NS**: the name servers that are authoritative for a zone.',
            '**PTR**: address → name, for reverse lookups.',
          ],
        },
        {
          title: 'DNS zones and servers',
          list: [
            '**Forward zones** map names to addresses; **reverse zones** map addresses to names (PTR records).',
            'An **authoritative** answer comes from a server that holds the zone. A **non-authoritative** answer comes from a resolver\'s cache, which is what you usually get.',
            '**Primary** servers hold the editable copy of a zone; **secondary** servers hold read-only copies transferred from the primary.',
            'A **recursive** resolver does the full lookup on a client\'s behalf, asking root, TLD and authoritative servers in turn.',
            'The **hosts file** maps names to addresses on one machine and is checked before DNS.',
            '**Security**: **DNSSEC** signs records so resolvers can check they weren\'t forged. **DoH** (DNS over HTTPS, port 443) and **DoT** (DNS over TLS, port 853) encrypt queries between the client and resolver.',
          ],
        },
        {
          title: 'Time',
          list: [
            '**NTP** (UDP 123) keeps clocks within milliseconds. Logs, Kerberos and certificates all depend on correct time.',
            '**PTP** (Precision Time Protocol) reaches sub-microsecond accuracy using hardware timestamps, for trading, telecom and industrial systems.',
            '**NTS** (Network Time Security) adds authentication to NTP, so clients can tell the time came from the real server.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-3.4-a', type: 'single',
          stem: 'PCs on a new floor\'s VLAN get APIPA addresses. The DHCP server is on a different subnet and works for every other floor. What is **MOST** likely missing?',
          options: ['A DHCP relay (IP helper) on the new VLAN\'s gateway', 'An MX record', 'A PTR record', 'A longer lease time'],
          answer: 'A',
          explanation: 'DHCP discovers are broadcasts and don\'t cross routers. The new VLAN needs a relay to forward them to the server.',
          whyWrong: {
            B: 'MX records are for mail.',
            C: 'PTR records are for reverse DNS, not addressing.',
            D: 'Lease time doesn\'t matter if clients never reach the server.',
          },
        },
        {
          id: 'n9-3.4-b', type: 'single',
          stem: 'A network printer must always receive the same address from DHCP. What should be configured?',
          options: ['A reservation for the printer\'s MAC address', 'SLAAC', 'A CNAME record', 'An exclusion for the whole scope'],
          answer: 'A',
          explanation: 'A reservation ties one address to one MAC so the device always gets it.',
          whyWrong: {
            B: 'SLAAC is IPv6 self-addressing.',
            C: 'A CNAME is a DNS alias.',
            D: 'Excluding the whole scope would stop DHCP handing out anything.',
          },
        },
        {
          id: 'n9-3.4-c', type: 'pbq', kind: 'match',
          stem: 'Match each DNS record type to what it holds.',
          items: ['A', 'AAAA', 'CNAME', 'MX', 'PTR', 'TXT'],
          choices: ['Name to IPv4 address', 'Name to IPv6 address', 'Alias to another name', 'Mail server for the domain', 'Address to name', 'SPF and verification text'],
          answer: ['Name to IPv4 address', 'Name to IPv6 address', 'Alias to another name', 'Mail server for the domain', 'Address to name', 'SPF and verification text'],
          explanation: 'A and AAAA map names to IPv4 and IPv6, CNAME is an alias, MX names mail servers, PTR is reverse lookup, and TXT holds text such as SPF.',
        },
        {
          id: 'n9-3.4-d', type: 'single',
          stem: 'An `nslookup` result is labelled "Non-authoritative answer". What does this mean?',
          options: ['The record is a CNAME', 'The answer came from a resolver\'s cache, not the zone\'s own name server', 'The name doesn\'t exist', 'DNSSEC validation failed'],
          answer: 'B',
          explanation: 'Non-authoritative means the resolver answered from what it had cached, rather than being the server that holds the zone.',
          whyWrong: {
            A: 'The label is about where the answer came from, not the record type.',
            C: 'A missing name gives NXDOMAIN, not this label.',
            D: 'A DNSSEC failure would give SERVFAIL.',
          },
        },
        {
          id: 'n9-3.4-e', type: 'single',
          stem: 'A company wants clients\' DNS queries to the resolver encrypted and sent over port 853. Which technology is this?',
          options: ['A secondary zone', 'DNSSEC', 'DNS over TLS', 'DNS over HTTPS'],
          answer: 'C',
          explanation: 'DoT encrypts DNS with TLS on port 853.',
          whyWrong: {
            A: 'A secondary zone is a read-only copy of a zone.',
            B: 'DNSSEC signs records; it doesn\'t encrypt queries.',
            D: 'DoH uses port 443, looking like normal web traffic.',
          },
        },
        {
          id: 'n9-3.4-f', type: 'single',
          stem: 'A stock trading platform needs its servers\' clocks synchronised to well under a microsecond. Which protocol fits?',
          options: ['NTS', 'SNMP', 'NTP', 'PTP'],
          answer: 'D',
          explanation: 'Precision Time Protocol uses hardware timestamps to reach sub-microsecond accuracy.',
          whyWrong: {
            A: 'NTS authenticates NTP; it doesn\'t make it more precise.',
            B: 'SNMP is for monitoring.',
            C: 'NTP is typically accurate to milliseconds.',
          },
        },
      ],
    },

    '3.5': {
      notes: [
        {
          title: 'VPNs',
          list: [
            '**Site-to-site**: two networks joined permanently by routers or firewalls; users don\'t do anything.',
            '**Client-to-site** (remote access): each user runs a VPN client to connect to the office.',
            '**Clientless**: access through a web browser to a portal, with no VPN software installed (often TLS-based).',
            '**Split tunnel**: only traffic for company networks goes through the VPN; internet traffic goes direct. Saves bandwidth, but that internet traffic isn\'t inspected. **Full tunnel**: everything goes through the VPN.',
          ],
        },
        {
          title: 'Managing devices',
          list: [
            '**SSH**: encrypted command line. **GUI**: a web or application interface, which should use HTTPS.',
            '**API**: scripts and tools configure devices through their programming interfaces.',
            '**Console**: a direct serial or USB connection to the device, which works even when the network doesn\'t.',
            '**Jump box / jump host**: a hardened, logged server admins connect to first, and from which they reach the devices.',
            '**In-band** management uses the same network as user traffic. **Out-of-band** management uses a separate network or connection (a console server, a cellular modem) that still works when the main network is down.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-3.5-a', type: 'single',
          stem: 'Remote staff send all traffic, including streaming video, through the VPN, and the office internet link is overloaded. Which change reduces the load?',
          options: ['Out-of-band management', 'Split tunnel', 'Site-to-site VPN', 'Full tunnel'],
          answer: 'B',
          explanation: 'A split tunnel sends only company traffic through the VPN, so internet traffic goes straight out from the user\'s location.',
          whyWrong: {
            A: 'Out-of-band management is for administering devices.',
            C: 'Site-to-site VPNs join offices, not individual remote users.',
            D: 'Full tunnel is the current setup that causes the load.',
          },
        },
        {
          id: 'n9-3.5-b', type: 'single',
          stem: 'A router\'s configuration error cut it off from the network. How can an admin still reach its command line?',
          options: ['Through the console port', 'Through the web GUI', 'Over SSH', 'Through its API'],
          answer: 'A',
          explanation: 'A console connection doesn\'t rely on the network, so it works when in-band access fails.',
          whyWrong: {
            B: 'The GUI is also reached over the network.',
            C: 'SSH needs the network path the error broke.',
            D: 'The API is reached over the network too.',
          },
        },
        {
          id: 'n9-3.5-c', type: 'single',
          stem: 'Contractors need occasional access to one internal web app, and the company doesn\'t want to install software on their laptops. Which option fits?',
          options: ['Site-to-site VPN', 'Client-to-site VPN', 'Console access', 'Clientless VPN'],
          answer: 'D',
          explanation: 'A clientless VPN gives access through the browser, with nothing to install.',
          whyWrong: {
            A: 'Site-to-site links whole networks, not individual contractors.',
            B: 'Client-to-site needs VPN software on each laptop.',
            C: 'Console access is a physical connection to a device.',
          },
        },
        {
          id: 'n9-3.5-d', type: 'single',
          stem: 'Admins must not connect straight from their laptops to production switches. They first log in to one hardened, logged server and connect onwards from there. What is that server?',
          options: ['A RADIUS server', 'A proxy server', 'A jump host', 'A syslog collector'],
          answer: 'C',
          explanation: 'A jump host is the single controlled entry point for admin access.',
          whyWrong: {
            A: 'RADIUS authenticates users; it isn\'t a server admins log in through.',
            B: 'A proxy forwards user web traffic.',
            D: 'A syslog collector gathers logs.',
          },
        },
        {
          id: 'n9-3.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the access or management method.',
          items: ['Head office and a warehouse are permanently linked by their firewalls', 'A cellular modem gives admins access to the core switch when the WAN is down', 'An Ansible script changes VLANs on 50 switches', 'A sales rep connects to the office from a hotel with a VPN app'],
          choices: ['Site-to-site VPN', 'Out-of-band management', 'API', 'Client-to-site VPN'],
          answer: ['Site-to-site VPN', 'Out-of-band management', 'API', 'Client-to-site VPN'],
          explanation: 'Linked networks are site-to-site, a separate path for admins is out-of-band, scripted changes use the API, and one user with an app is client-to-site.',
        },
      ],
    },

    // ---------- 4.0 Network Security ----------

    '4.1': {
      notes: [
        {
          title: 'Terms and the CIA triad',
          list: [
            'A **vulnerability** is a weakness. A **threat** is something that could use it. An **exploit** is the actual method or code that does. **Risk** is how likely and how harmful that would be.',
            '**Confidentiality** (only the right people can read it), **integrity** (it hasn\'t been changed) and **availability** (it\'s there when needed).',
          ],
        },
        {
          title: 'Encryption and certificates',
          list: [
            'Encrypt **data in transit** (TLS, SSH, IPsec, WPA3) and **data at rest** (disk, database and backup encryption).',
            'A **certificate** binds a public key to a name and is signed by a CA in a **PKI**. A **self-signed** certificate isn\'t trusted by browsers unless installed by hand; fine for a lab, not for a public site.',
          ],
        },
        {
          title: 'Identity and access management',
          list: [
            '**MFA**: two or more different kinds of factor. **Time-based** one-time codes (TOTP) from an app change every 30 seconds.',
            '**SSO**: sign in once to reach many systems. **SAML** passes a signed assertion from the identity provider to web apps. **LDAP** queries a directory (389; LDAPS on 636).',
            '**RADIUS** (UDP 1812/1813) authenticates network access such as Wi-Fi and VPN; it encrypts only the password. **TACACS+** (TCP 49) is used for logging in to network devices; it encrypts the whole session and keeps authentication, authorization and accounting separate, so each command can be authorised.',
            '**Authorization**: **least privilege** (only what\'s needed) and **role-based access control** (permissions given to roles, roles given to people).',
            '**Geofencing**: allowing or blocking access based on location.',
          ],
        },
        {
          title: 'Physical security and deception',
          text: '**Cameras** and **locks** protect equipment rooms. **Honeypots** (one fake system) and **honeynets** (a fake network) attract attackers, so any activity there is a warning sign and shows their methods.',
        },
        {
          title: 'Compliance and segmentation',
          list: [
            '**Audits and regulatory compliance**: **PCI DSS** governs card payment data; **GDPR** governs EU residents\' personal data. **Data locality** rules require some data to stay in a country or region.',
            '**Segmentation enforcement**: put higher-risk devices on their own networks: **IoT** and **IIoT**, **SCADA/ICS/OT** (industrial systems), **guest** users and **BYOD** personal devices. PCI DSS also expects the card environment to be segmented off.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-4.1-a', type: 'single',
          stem: 'Network engineers log in to routers, and the company wants every command each engineer runs to be authorised and logged separately, with the whole session encrypted. Which protocol fits?',
          options: ['TACACS+', 'SAML', 'RADIUS', 'LDAP'],
          answer: 'A',
          explanation: 'TACACS+ separates authorization from authentication, can approve each command, and encrypts the whole payload.',
          whyWrong: {
            B: 'SAML is for web single sign-on.',
            C: 'RADIUS combines authentication and authorization and encrypts only the password.',
            D: 'LDAP queries a directory; it doesn\'t authorise device commands.',
          },
        },
        {
          id: 'n9-4.1-b', type: 'single',
          stem: 'A security team learns of a flaw in a VPN appliance (no patch yet) and a public script that uses it to gain access. What is the public script?',
          options: ['Threat', 'Risk', 'Exploit', 'Vulnerability'],
          answer: 'C',
          explanation: 'The code that takes advantage of a weakness is an exploit.',
          whyWrong: {
            A: 'A threat is whoever or whatever might use it.',
            B: 'Risk is the likelihood and impact of it happening.',
            D: 'The flaw in the appliance is the vulnerability.',
          },
        },
        {
          id: 'n9-4.1-c', type: 'single',
          stem: 'A company that processes card payments must keep its payment systems on a separate network segment and pass a yearly assessment. Which standard requires this?',
          options: ['GDPR', 'SLA', 'RFC 1918', 'PCI DSS'],
          answer: 'D',
          explanation: 'PCI DSS sets the security requirements for handling card data.',
          whyWrong: {
            A: 'GDPR covers personal data of EU residents, not card security specifically.',
            B: 'An SLA is a service agreement.',
            C: 'RFC 1918 defines private IP ranges.',
          },
        },
        {
          id: 'n9-4.1-d', type: 'single',
          stem: 'A factory\'s industrial controllers can\'t be patched. What is the **BEST** network-level protection?',
          options: ['Put them on the guest Wi-Fi', 'Put them in their own segment with strict rules about what can reach them', 'Give them public IP addresses for remote monitoring', 'Disable all logging on them'],
          answer: 'B',
          explanation: 'Segmentation limits who can reach systems that can\'t be fixed.',
          whyWrong: {
            A: 'The guest network is shared with untrusted devices.',
            C: 'Public addresses expose them to the internet.',
            D: 'Removing logging hides attacks rather than stopping them.',
          },
        },
        {
          id: 'n9-4.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each control to the part of the CIA triad it mainly protects.',
          items: ['Encrypting a laptop\'s drive', 'Hashing a file and checking the hash after download', 'Redundant internet links'],
          choices: ['Confidentiality', 'Integrity', 'Availability'],
          answer: ['Confidentiality', 'Integrity', 'Availability'],
          explanation: 'Encryption keeps data secret, a hash check shows it wasn\'t changed, and redundancy keeps the service up.',
        },
        {
          id: 'n9-4.1-f', type: 'single',
          stem: 'Staff Wi-Fi authenticates each user against a central server over UDP 1812. Which protocol is in use?',
          options: ['RADIUS', 'LDAPS', 'TACACS+', 'NTS'],
          answer: 'A',
          explanation: 'RADIUS authenticates network access and uses UDP 1812 (1813 for accounting).',
          whyWrong: {
            B: 'LDAPS uses TCP 636.',
            C: 'TACACS+ uses TCP 49.',
            D: 'NTS secures time synchronisation.',
          },
        },
      ],
    },

    '4.2': {
      notes: [
        {
          title: 'Layer 2 attacks',
          list: [
            '**MAC flooding**: sending thousands of fake source MACs until the switch\'s CAM table is full, so it floods frames out every port like a hub and the attacker can capture them.',
            '**ARP poisoning / spoofing**: sending fake ARP replies so other hosts map the gateway\'s IP to the attacker\'s MAC, putting the attacker in the path.',
            '**VLAN hopping**: reaching a VLAN you shouldn\'t. **Switch spoofing** tricks a port into becoming a trunk; **double tagging** hides a second 802.1Q tag behind the native VLAN tag.',
          ],
        },
        {
          title: 'Other network attacks',
          list: [
            '**DoS / DDoS**: overwhelming a service so real users can\'t use it, from one source or many.',
            '**DNS poisoning**: false records put into a resolver\'s cache. **DNS spoofing**: forged DNS replies sent to a client. Either way, users go to the wrong address.',
            '**Rogue devices and services**: an unauthorised **DHCP** server hands out its own gateway and DNS settings; an unauthorised **AP** opens a back door into the network. An **evil twin** is a rogue AP copying a real network\'s name.',
            '**On-path** (man-in-the-middle): the attacker sits between two parties, reading or changing traffic.',
          ],
        },
        {
          title: 'People and malware',
          list: [
            '**Social engineering**: **phishing** emails, **dumpster diving** through rubbish for papers and old drives, **shoulder surfing** to watch someone type, and **tailgating** through a secure door behind someone.',
            '**Malware**: viruses, worms, ransomware, trojans and the like. Worms spread across the network on their own.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-4.2-a', type: 'single',
          stem: 'A switch suddenly starts sending every frame out of every port, and its MAC address table is full of thousands of random addresses. Which attack is this?',
          options: ['VLAN hopping', 'ARP poisoning', 'DNS poisoning', 'MAC flooding'],
          answer: 'D',
          explanation: 'Filling the CAM table with fake MACs makes the switch flood frames, so an attacker can capture traffic.',
          whyWrong: {
            A: 'VLAN hopping reaches another VLAN.',
            B: 'ARP poisoning changes hosts\' IP-to-MAC mappings, not the switch\'s table size.',
            C: 'DNS poisoning corrupts name resolution.',
          },
        },
        {
          id: 'n9-4.2-b', type: 'single',
          stem: 'Several PCs on a subnet show the default gateway\'s IP mapped to a MAC address that belongs to a desktop in the same room. What is happening?',
          options: ['A rogue DHCP server', 'MAC flooding', 'ARP spoofing for an on-path attack', 'Evil twin'],
          answer: 'C',
          explanation: 'Fake ARP replies have mapped the gateway\'s IP to the attacker\'s MAC, so traffic goes through the attacker.',
          whyWrong: {
            A: 'A rogue DHCP server hands out wrong settings, but the gateway IP here is correct; only its MAC is wrong.',
            B: 'MAC flooding fills the switch\'s table; it doesn\'t change hosts\' ARP caches.',
            D: 'An evil twin is a fake wireless network.',
          },
        },
        {
          id: 'n9-4.2-c', type: 'single',
          stem: 'New laptops get addresses from an unknown range and a gateway nobody recognises. Which attack or fault is **MOST** likely?',
          options: ['MAC flooding', 'A rogue DHCP server', 'Shoulder surfing', 'Double tagging'],
          answer: 'B',
          explanation: 'Unknown addresses and gateway settings point to an unauthorised DHCP server answering first.',
          whyWrong: {
            A: 'MAC flooding doesn\'t hand out IP settings.',
            C: 'Shoulder surfing is watching someone type.',
            D: 'Double tagging is a VLAN hopping technique.',
          },
        },
        {
          id: 'n9-4.2-d', type: 'single',
          stem: 'An attacker sends frames with two 802.1Q tags, the outer one matching the trunk\'s native VLAN, to reach a different VLAN. What is this?',
          options: ['DDoS', 'ARP poisoning', 'MAC flooding', 'VLAN hopping by double tagging'],
          answer: 'D',
          explanation: 'The first switch strips the native tag and forwards the frame with the inner tag into the target VLAN.',
          whyWrong: {
            A: 'DDoS overwhelms a service.',
            B: 'ARP poisoning targets IP-to-MAC mappings.',
            C: 'MAC flooding fills the CAM table.',
          },
        },
        {
          id: 'n9-4.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the attack.',
          items: ['Someone follows an employee through a badge door without badging', 'An attacker searches the company\'s recycling bins for documents', 'Thousands of hosts flood a website until it stops responding', 'A resolver returns a fake address for a bank\'s domain to all its users'],
          choices: ['Tailgating', 'Dumpster diving', 'DDoS', 'DNS poisoning'],
          answer: ['Tailgating', 'Dumpster diving', 'DDoS', 'DNS poisoning'],
          explanation: 'Following through a door is tailgating, searching rubbish is dumpster diving, a flood from many hosts is DDoS, and a resolver serving false records has been poisoned.',
        },
        {
          id: 'n9-4.2-f', type: 'single',
          stem: 'A café visitor sees two networks named "Cafe-Guest". One of them is run from a laptop in the corner. What is the laptop\'s network?',
          options: ['Evil twin', 'Honeypot', 'Captive portal', 'Rogue DHCP'],
          answer: 'A',
          explanation: 'A rogue AP copying a real network\'s name is an evil twin.',
          whyWrong: {
            B: 'A honeypot is a defender\'s decoy, not an attacker\'s network.',
            C: 'A captive portal is a login page, not a fake network.',
            D: 'A rogue DHCP server hands out addresses; this is a fake access point.',
          },
        },
      ],
    },

    '4.3': {
      notes: [
        {
          title: 'Hardening and access control',
          list: [
            '**Device hardening**: **disable unused ports and services**, **change default passwords**, keep firmware current, use SSH and HTTPS for management.',
            '**NAC** (network access control) decides which devices may join. **Port security** limits how many and which MAC addresses can use a switch port, and can shut the port if a different one appears. **802.1X** makes a device authenticate before the port opens. **MAC filtering** allows only listed MACs, which is easy to beat by copying an allowed MAC.',
            '**Key management**: generating, storing, rotating and revoking the keys behind VPNs, Wi-Fi and certificates.',
          ],
        },
        {
          title: 'Security rules',
          list: [
            '**ACLs** permit or deny traffic by address, port and protocol. Rules are read top to bottom, and the first match wins. Most end with an implicit "deny everything else".',
            '**URL filtering** blocks specific sites or addresses. **Content filtering** blocks by category or file type.',
          ],
        },
        {
          title: 'Zones',
          text: '**Trusted** zones are internal networks; **untrusted** is the internet. A **screened subnet** (DMZ) sits between them for public-facing servers, so the internet reaches those servers but not the internal network.',
        },
      ],
      questions: [
        {
          id: 'n9-4.3-a', type: 'single',
          stem: 'An ACL has these rules in order: 1) permit any to 198.51.100.10 port 443; 2) deny any to 198.51.100.0/24; 3) permit any any. What happens to traffic to 198.51.100.10 on port 22?',
          options: ['Permitted by rule 3', 'Denied by rule 2', 'Permitted by rule 1', 'Denied by the implicit deny'],
          answer: 'B',
          explanation: 'Rule 1 only matches port 443. Rule 2 matches any traffic to the /24, so port 22 is denied there; rule 3 is never reached.',
          whyWrong: {
            A: 'Rule 2 matched first, so processing stopped.',
            C: 'Rule 1 only permits port 443.',
            D: 'An explicit rule matched before the implicit deny.',
          },
        },
        {
          id: 'n9-4.3-b', type: 'single',
          stem: 'A visitor unplugs a lobby PC and plugs a laptop into its switch port. The company wants the port to shut down when this happens. What should be configured?',
          options: ['URL filtering', 'A longer DHCP lease', 'Port security with a sticky MAC address', 'A screened subnet'],
          answer: 'C',
          explanation: 'Port security can learn the allowed MAC and shut the port if a different device appears.',
          whyWrong: {
            A: 'URL filtering blocks websites.',
            B: 'Lease time doesn\'t control which devices connect.',
            D: 'A screened subnet is for public servers.',
          },
        },
        {
          id: 'n9-4.3-c', type: 'single',
          stem: 'A public web server must be reachable from the internet, but if it\'s compromised the attacker must not reach the internal network. Where should it go?',
          options: ['A screened subnet', 'The trusted internal VLAN', 'The guest Wi-Fi', 'The management network'],
          answer: 'A',
          explanation: 'The screened subnet sits between the internet and internal networks, with rules limiting what it can reach.',
          whyWrong: {
            B: 'Inside the trusted network, a compromise would reach everything.',
            C: 'The guest network isn\'t meant for servers, and it would expose guests.',
            D: 'The management network should be the most restricted, not internet-facing.',
          },
        },
        {
          id: 'n9-4.3-d', type: 'multi',
          stem: 'A new switch is about to be installed in a branch. Which **TWO** hardening steps should be done first? (Choose two.)',
          options: ['Put the management IP on the guest VLAN', 'Set every port to trunk mode', 'Shut down unused ports', 'Change the default admin password', 'Enable Telnet for remote access'],
          answer: ['C', 'D'],
          explanation: 'Default passwords are public, and unused ports are easy ways in. Both are basic hardening.',
          whyWrong: {
            A: 'The guest VLAN is untrusted and shouldn\'t reach management.',
            B: 'Trunk ports on desks invite VLAN hopping.',
            E: 'Telnet sends passwords in clear text; use SSH.',
          },
        },
        {
          id: 'n9-4.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each requirement to the control.',
          items: ['Block all gambling sites by category', 'Make devices sign in with a certificate before the port opens', 'Block one specific phishing site', 'Allow only listed hardware addresses on the guest Wi-Fi (weak, but cheap)'],
          choices: ['Content filtering', '802.1X', 'URL filtering', 'MAC filtering'],
          answer: ['Content filtering', '802.1X', 'URL filtering', 'MAC filtering'],
          explanation: 'Categories are content filtering, port authentication is 802.1X, a single site is URL filtering, and a hardware address list is MAC filtering.',
        },
      ],
    },

    // ---------- 5.0 Network Troubleshooting ----------

    '5.1': {
      notes: [
        {
          title: 'The seven steps',
          list: [
            '**1. Identify the problem**: gather information, question users, identify symptoms, find out whether anything has changed, duplicate the problem if you can, and take multiple problems one at a time.',
            '**2. Establish a theory of probable cause**: question the obvious (is it plugged in?), and consider several approaches: work the OSI model **top to bottom** or **bottom to top**, or **divide and conquer** by starting in the middle.',
            '**3. Test the theory** to find the cause. If it\'s confirmed, decide the next steps to fix it. If not, come up with a new theory or escalate.',
            '**4. Establish a plan of action** to fix it, and identify what else the fix might affect.',
            '**5. Implement the solution** or escalate if it\'s beyond your access or skills.',
            '**6. Verify full system functionality** and put preventive measures in place if they apply.',
            '**7. Document** findings, actions, outcomes and lessons learned, throughout the process.',
          ],
        },
      ],
      caveats: ['Questions often test the order. "What should the technician do **NEXT**?" means find which step the scenario is at, then pick the following one.'],
      questions: [
        {
          id: 'n9-5.1-a', type: 'single',
          stem: 'Users report they can\'t reach the file server. A technician confirms the symptoms and learns that a switch was replaced last night. What should the technician do **NEXT**?',
          options: ['Implement a fix', 'Document the lessons learned', 'Establish a theory of probable cause', 'Verify full system functionality'],
          answer: 'C',
          explanation: 'Identifying the problem, including asking what changed, is done. The next step is forming a theory, such as the new switch\'s VLAN configuration.',
          whyWrong: {
            A: 'There\'s no tested theory or plan yet.',
            B: 'Documentation finishes the process (though notes are kept throughout).',
            D: 'Verification comes after a fix.',
          },
        },
        {
          id: 'n9-5.1-b', type: 'single',
          stem: 'A technician\'s theory was a failed DHCP server, but tests show the server is working. What should the technician do?',
          options: ['Close the ticket', 'Establish a new theory or escalate', 'Implement the DHCP fix anyway', 'Document the solution'],
          answer: 'B',
          explanation: 'When a theory isn\'t confirmed, the method says to form a new one or escalate.',
          whyWrong: {
            A: 'The problem is still there.',
            C: 'Fixing something that isn\'t broken won\'t solve the problem.',
            D: 'There\'s no solution to document yet.',
          },
        },
        {
          id: 'n9-5.1-c', type: 'pbq', kind: 'order',
          stem: 'Put the troubleshooting steps in order.',
          items: ['Identify the problem', 'Establish a theory of probable cause', 'Test the theory to determine the cause', 'Establish a plan of action and identify potential effects', 'Implement the solution or escalate', 'Verify full system functionality and implement preventive measures', 'Document findings, actions, outcomes and lessons learned'],
          explanation: 'This is CompTIA\'s seven-step method in its exact order.',
        },
        {
          id: 'n9-5.1-d', type: 'single',
          stem: 'A technician starts troubleshooting by checking cables and link lights, then IP settings, then the application. Which approach is this?',
          options: ['Escalation', 'Divide and conquer', 'Top to bottom', 'Bottom to top'],
          answer: 'D',
          explanation: 'Starting at the physical layer and moving up is the bottom-to-top approach.',
          whyWrong: {
            A: 'Escalation hands the problem to someone else.',
            B: 'Divide and conquer starts in the middle, often with a ping.',
            C: 'Top to bottom starts at the application.',
          },
        },
        {
          id: 'n9-5.1-e', type: 'single',
          stem: 'After replacing a faulty access switch, a technician confirms that the affected users can work again. What should be done **NEXT**?',
          options: ['Implement preventive measures if applicable, then document', 'Establish a new theory', 'Duplicate the problem', 'Question users about symptoms'],
          answer: 'A',
          explanation: 'Verifying functionality includes preventive measures; then findings are documented.',
          whyWrong: {
            B: 'The problem is fixed, so no new theory is needed.',
            C: 'Duplicating the problem is also an early step.',
            D: 'Questioning users is part of identifying the problem, at the start.',
          },
        },
      ],
    },

    '5.2': {
      notes: [
        {
          title: 'Cable problems',
          list: [
            '**Incorrect cable**: single-mode optics with multimode fibre (or the reverse), the wrong category for the speed (Cat 5e can\'t do 10 Gbps), or **UTP** where **STP** is needed near heavy electrical interference.',
            '**Signal degradation**: **crosstalk** (signal bleeding between pairs, often from untwisting too much at the ends), **interference** (EMI from motors and lights), **attenuation** (signal fading over distance, past 100 m for copper).',
            '**Improper termination**: pairs in the wrong order or a bad crimp.',
            '**TX/RX transposed**: on fibre, transmit must connect to receive. Swap the two strands if the link won\'t come up.',
          ],
        },
        {
          title: 'Interface counters and states',
          list: [
            '**CRC errors**: frames damaged in transit, usually a cable, connector or interference problem.',
            '**Runts**: frames smaller than the 64-byte minimum, often from collisions or a duplex mismatch. **Giants**: frames larger than the maximum (1518 bytes standard), often an MTU mismatch.',
            '**Drops**: frames discarded, usually because buffers were full from congestion.',
            '**Port status**: **error disabled** (the switch shut the port itself, for example after a port security violation), **administratively down** (an admin used `shutdown`), **suspended** (a link left out of a port channel because its settings don\'t match).',
          ],
        },
        {
          title: 'Hardware',
          list: [
            '**PoE**: each switch has a **power budget**; when it\'s used up, new devices don\'t get power. **Incorrect standard**: 802.3af gives up to 15.4 W per port, 802.3at (PoE+) 30 W, and 802.3bt 60 or 90 W. A device that needs PoE+ won\'t run properly on an af port.',
            '**Transceivers**: a **mismatch** (wrong speed, wavelength or fibre type at each end) and **signal strength** (light levels too low from dirty connectors or long runs, or too high on a short run with long-range optics).',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-5.2-a', type: 'single',
          stem: 'A switch port\'s CRC error counter keeps climbing. The cable runs past a large industrial motor. What is the **MOST** likely cause?',
          options: ['Duplex mismatch', 'An MTU mismatch', 'The port is administratively down', 'Electromagnetic interference on the cable'],
          answer: 'D',
          explanation: 'CRC errors mean frames are being damaged in transit, and a motor next to the cable is a classic source of EMI.',
          whyWrong: {
            A: 'A duplex mismatch shows mainly as late collisions and runts.',
            B: 'An MTU mismatch shows as giants or drops of large frames.',
            C: 'A down port passes no frames at all.',
          },
        },
        {
          id: 'n9-5.2-b', type: 'single',
          stem: 'A new fibre link between two switches shows no light and won\'t come up, though both optics are correct. What should the technician try first?',
          options: ['Raise the MTU', 'Replace the fibre with Cat 6', 'Swap the TX and RX strands at one end', 'Change the VLAN'],
          answer: 'C',
          explanation: 'If transmit is connected to transmit, neither side receives. Rolling the strands is the quick check.',
          whyWrong: {
            A: 'MTU doesn\'t stop a link coming up.',
            B: 'Copper doesn\'t fit fibre optics and doesn\'t address the cause.',
            D: 'VLANs don\'t affect whether a physical link comes up.',
          },
        },
        {
          id: 'n9-5.2-c', type: 'single',
          stem: 'A new PTZ camera that needs 25 W powers on but keeps rebooting when it moves. The switch port is 802.3af. What is the problem?',
          options: ['The VLAN is wrong', 'The port\'s PoE standard can\'t supply enough power', 'The port is error disabled', 'The cable is plenum'],
          answer: 'B',
          explanation: '802.3af provides up to 15.4 W. A 25 W device needs 802.3at (PoE+) or better.',
          whyWrong: {
            A: 'A wrong VLAN affects data, not power.',
            C: 'An error-disabled port would give no power or link at all.',
            D: 'Cable jacket type doesn\'t limit power.',
          },
        },
        {
          id: 'n9-5.2-d', type: 'single',
          stem: 'A switch port shows "err-disabled" right after a user plugged a personal hub into the wall jack. What **MOST** likely caused it?',
          options: ['An admin ran the shutdown command', 'A port security violation', 'A bad transceiver', 'A full DHCP scope'],
          answer: 'B',
          explanation: 'Several new MAC addresses appeared on a port that allows only one, so port security shut it down.',
          whyWrong: {
            A: 'An admin shutdown shows as administratively down, not error disabled.',
            C: 'Copper desk ports don\'t use transceivers, and the timing matches the hub.',
            D: 'DHCP doesn\'t change a port\'s state.',
          },
        },
        {
          id: 'n9-5.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each interface symptom to its most likely cause.',
          items: ['Many giants on a server port', 'Runts and late collisions', 'Rising CRC errors on a long copper run', 'Port is "administratively down"'],
          choices: ['MTU mismatch', 'Duplex mismatch', 'Attenuation or a damaged cable', 'Someone ran the shutdown command'],
          answer: ['MTU mismatch', 'Duplex mismatch', 'Attenuation or a damaged cable', 'Someone ran the shutdown command'],
          explanation: 'Oversized frames point to MTU, runts with late collisions point to duplex, CRC errors point to the physical cable, and admin down means it was shut by hand.',
        },
        {
          id: 'n9-5.2-f', type: 'single',
          stem: 'A 10 Gbps link over a new 80 m copper run keeps dropping to 1 Gbps. The cable is labelled Cat 5e. What is the fix?',
          options: ['Enable jumbo frames', 'Use a shorter patch cable at the desk', 'Use Cat 6a or better', 'Change the native VLAN'],
          answer: 'C',
          explanation: 'Cat 5e is rated for 1 Gbps. 10 Gbps to 100 m needs Cat 6a.',
          whyWrong: {
            A: 'Jumbo frames don\'t change the link speed the cable supports.',
            B: 'The run is still Cat 5e; the cable category is the limit.',
            D: 'VLANs don\'t affect link speed.',
          },
        },
      ],
    },

    '5.3': {
      notes: [
        {
          title: 'Switching issues',
          list: [
            '**STP**: a **network loop** where STP is off or misconfigured causes broadcast storms. A low-powered switch winning **root bridge selection** sends traffic on poor paths; set the root\'s priority on purpose. Check **port roles** (root, designated, alternate) and **port states** (blocking, listening, learning, forwarding) to see what STP decided.',
            '**Incorrect VLAN assignment**: the device is on the wrong VLAN, so it gets the wrong subnet or can\'t reach its servers.',
            '**ACLs**: a rule blocking traffic that should pass.',
          ],
        },
        {
          title: 'Routing and addressing issues',
          list: [
            '**Route selection**: check the **routing table** for a route to the destination, and that a **default route** exists for everything else.',
            '**Address pool exhaustion**: the DHCP scope has run out, so new clients get APIPA addresses.',
            '**Incorrect default gateway**: local traffic works, but nothing beyond the subnet does.',
            '**Incorrect IP address** or **incorrect subnet mask**: the host thinks other hosts are on a different network, or reaches only some of them.',
            '**Duplicate IP address**: two devices fight over one address, and connections drop on and off. Windows usually warns about it.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-5.3-a', type: 'single',
          stem: 'A PC can ping other hosts on its own subnet but nothing outside it. Its IP address and mask are correct. What is the **MOST** likely cause?',
          options: ['Duplicate IP address', 'DHCP pool exhausted', 'Bad patch cable', 'Incorrect default gateway'],
          answer: 'D',
          explanation: 'Local traffic works, so the link and IP are fine. Traffic off the subnet needs the gateway.',
          whyWrong: {
            A: 'A duplicate IP causes intermittent problems even locally.',
            B: 'The PC already has a working address.',
            C: 'A bad cable would break local traffic too.',
          },
        },
        {
          id: 'n9-5.3-b', type: 'single',
          stem: 'On Monday morning, the last 30 people to arrive at a busy office all get 169.254.x.x addresses. Everyone who arrived earlier is fine. What is the **MOST** likely cause?',
          options: ['DHCP address pool exhaustion', 'Wrong default gateway', 'DNS failure', 'A routing loop'],
          answer: 'A',
          explanation: 'Early arrivals got addresses and later ones didn\'t, which points to the scope running out.',
          whyWrong: {
            B: 'A wrong gateway would still give a proper address.',
            C: 'DNS doesn\'t assign addresses.',
            D: 'A routing loop wouldn\'t cause APIPA addresses.',
          },
        },
        {
          id: 'n9-5.3-c', type: 'single',
          stem: 'Two hosts on the same switch and VLAN can\'t reach each other. Host A is 192.0.2.10/24 and host B is 192.0.2.140/25. What is wrong?',
          options: ['Host B has an incorrect subnet mask', 'Host A has the wrong gateway', 'The VLAN is wrong', 'A duplicate IP address'],
          answer: 'A',
          explanation: 'With /25, host B thinks its network is 192.0.2.128–255 and treats .10 as remote, sending replies to its gateway instead of directly.',
          whyWrong: {
            B: 'They\'re on the same subnet, so A doesn\'t need its gateway to reach B.',
            C: 'The scenario says they share a VLAN.',
            D: 'The addresses are different.',
          },
        },
        {
          id: 'n9-5.3-d', type: 'single',
          stem: 'After an access switch is added, all traffic in the building takes a slow path through it. `show spanning-tree` shows it is now the root bridge. What should be done?',
          options: ['Add a default route', 'Raise the MTU', 'Disable spanning tree', 'Set a lower bridge priority on the core switch so it becomes root'],
          answer: 'D',
          explanation: 'The lowest bridge ID becomes root. Setting the core\'s priority lower puts the root where it belongs.',
          whyWrong: {
            A: 'Routing doesn\'t change the layer 2 root.',
            B: 'MTU has nothing to do with root bridge selection.',
            C: 'Disabling STP risks loops and broadcast storms.',
          },
        },
        {
          id: 'n9-5.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to the most likely cause.',
          items: ['A PC gets an address from the voice subnet instead of the data subnet', 'Connections drop on and off, and Windows reports an address conflict', 'Traffic to one new partner network goes out the internet link instead of the VPN', 'A user can reach the web server by IP on port 80, but port 443 times out'],
          choices: ['Incorrect VLAN assignment', 'Duplicate IP address', 'Missing route in the routing table', 'An ACL blocking 443'],
          answer: ['Incorrect VLAN assignment', 'Duplicate IP address', 'Missing route in the routing table', 'An ACL blocking 443'],
          explanation: 'A wrong subnet means a wrong VLAN, conflicts mean a duplicate IP, traffic following the default route means a missing specific route, and one port blocked points to an ACL.',
        },
      ],
    },

    '5.4': {
      notes: [
        {
          title: 'Wired performance',
          list: [
            '**Bandwidth** is a link\'s capacity; **throughput** is what actually gets through. **Throughput capacity** limits on devices (a firewall rated for 500 Mbps on a 1 Gbps link) create **bottlenecks**.',
            '**Congestion / contention**: more traffic than the link can carry, so packets queue and drop.',
            '**Latency**: delay. **Jitter**: variation in delay, which ruins voice and video. **Packet loss**: packets that never arrive.',
          ],
        },
        {
          title: 'Wireless performance',
          list: [
            '**Interference** from microwaves, Bluetooth and neighbouring networks; **channel overlap** when nearby APs use the same or overlapping channels.',
            '**Signal degradation or loss** through walls, metal and distance; **insufficient coverage** where too few APs serve an area.',
            '**Client disassociation issues**: clients dropping off, from weak signal, interference, or deauthentication attacks.',
            '**Roaming misconfiguration**: APs with different SSIDs or security settings, or with power set so high that clients cling to a distant AP instead of moving to a closer one.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-5.4-a', type: 'single',
          stem: 'VoIP calls sound choppy. Monitoring shows average latency is fine, but delay varies between 20 ms and 180 ms from packet to packet. What is the problem?',
          options: ['Duplicate IP', 'Jitter', 'Not enough bandwidth', 'DNS failure'],
          answer: 'B',
          explanation: 'Variation in delay is jitter, and voice is very sensitive to it. QoS is the usual fix.',
          whyWrong: {
            A: 'A duplicate IP drops connections rather than making audio choppy.',
            C: 'The scenario points to varying delay, not a lack of capacity.',
            D: 'DNS doesn\'t affect an established call\'s audio.',
          },
        },
        {
          id: 'n9-5.4-b', type: 'single',
          stem: 'An office upgraded to a 1 Gbps internet connection, but speed tests never exceed 300 Mbps. The firewall\'s datasheet says it handles 300 Mbps with inspection on. What is the cause?',
          options: ['A routing loop', 'Attenuation', 'A bottleneck at the firewall\'s throughput capacity', 'Channel overlap'],
          answer: 'C',
          explanation: 'The firewall can\'t process more than 300 Mbps, so it limits everything behind it.',
          whyWrong: {
            A: 'A routing loop would cause failures, not a clean speed cap.',
            B: 'Attenuation affects cable signals, not a steady 300 Mbps cap.',
            D: 'Channel overlap is a wireless issue.',
          },
        },
        {
          id: 'n9-5.4-c', type: 'single',
          stem: 'Laptops in a conference room keep a weak connection to an AP down the hall instead of moving to the strong AP in the room. What is the **MOST** likely cause?',
          options: ['An incorrect subnet mask', 'Roaming misconfiguration, such as AP power set too high', 'Duplex mismatch', 'Plenum cabling'],
          answer: 'B',
          explanation: 'When distant APs transmit too strongly, clients don\'t see a reason to roam to the closer one.',
          whyWrong: {
            A: 'A wrong mask doesn\'t affect which AP is chosen.',
            C: 'Duplex mismatch is a wired issue.',
            D: 'Cable jackets don\'t affect roaming.',
          },
        },
        {
          id: 'n9-5.4-d', type: 'single',
          stem: 'Wi-Fi in a break room drops every lunchtime when the microwave is running. Which change helps **MOST**?',
          options: ['Move clients to 5 GHz', 'Use a wider 2.4 GHz channel', 'Add a second SSID on 2.4 GHz', 'Increase the DHCP lease time'],
          answer: 'A',
          explanation: 'Microwave ovens interfere with 2.4 GHz; 5 GHz avoids it.',
          whyWrong: {
            B: 'A wider 2.4 GHz channel is more exposed to interference, not less.',
            C: 'Another 2.4 GHz SSID suffers the same interference.',
            D: 'Lease time isn\'t related to interference.',
          },
        },
        {
          id: 'n9-5.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to the performance issue.',
          items: ['Pings show 0% loss but 400 ms round trips', 'One in ten pings never returns', 'Neighbouring APs both use channel 6', 'A warehouse corner shows no usable signal'],
          choices: ['High latency', 'Packet loss', 'Channel overlap', 'Insufficient wireless coverage'],
          answer: ['High latency', 'Packet loss', 'Channel overlap', 'Insufficient wireless coverage'],
          explanation: 'Slow round trips are latency, missing replies are loss, shared channels overlap, and dead areas need more coverage.',
        },
      ],
    },

    '5.5': {
      notes: [
        {
          title: 'Command-line tools',
          list: [
            '`ping`: is the host reachable, and how long does it take? (ICMP echo.)',
            '`traceroute` / `tracert`: every router along the path, and where it stops.',
            '`nslookup` and `dig`: query DNS. dig shows more detail.',
            '`ip a` / `ifconfig` / `ipconfig /all`: the host\'s addresses, mask, gateway and DNS servers.',
            '`arp -a`: the IP-to-MAC table.',
            '`netstat`: the host\'s open connections and listening ports.',
            '`tcpdump`: captures packets on the command line; a **protocol analyzer** such as Wireshark captures and decodes them in detail.',
            '`nmap`: scans hosts for open ports and services.',
            '**LLDP / CDP**: devices announce themselves to their neighbours, so `show lldp neighbors` reveals what\'s on the other end of a cable.',
            'A **speed tester** measures real throughput.',
          ],
        },
        {
          title: 'DNS checks against a filtering resolver',
          block: {
            type: 'code',
            title: 'nslookup against a Pi-hole-style DNS server (documentation addresses)',
            text: 'C:\\> nslookup www.example.com 192.0.2.53\nServer:   dns-server\nAddress:  192.0.2.53\n\nNon-authoritative answer:\nName:     www.example.com\nAddresses:  2001:db8::80\n            203.0.113.80\n\nC:\\> nslookup ads.example.net 192.0.2.53\nServer:   dns-server\nAddress:  192.0.2.53\n\nName:     ads.example.net\nAddresses:  ::\n            0.0.0.0\n\nC:\\> nslookup -type=MX example.com 192.0.2.53\nexample.com   MX preference = 10, mail exchanger = mail.example.com\nexample.com   MX preference = 20, mail exchanger = backup.example.com',
          },
        },
        {
          title: 'Reading those results',
          list: [
            'The first lookup is **non-authoritative**: the resolver answered from its cache or by asking on the client\'s behalf. It returns both an IPv6 (AAAA) and an IPv4 (A) address.',
            'The blocked domain comes back as `0.0.0.0` and `::`, addresses that lead nowhere. That\'s how a filtering resolver such as Pi-hole blocks ads and trackers by default.',
            '`-type=MX` asks for mail servers. The lowest preference number is tried first.',
            'The [DNS](#dns) topic has more examples, including dig.',
          ],
        },
        {
          title: 'Hardware tools',
          list: [
            '**Cable tester**: checks each pair is wired and connected correctly. **Toner** (tone generator and probe): finds which cable in a bundle or patch panel is which.',
            '**Tap**: a device inserted in a link that copies all traffic to a monitor, without depending on switch mirroring.',
            '**Wi-Fi analyzer**: shows nearby networks, channels and signal strength.',
            '**Visual fault locator**: shines bright red light down a fibre to show breaks and bad bends.',
          ],
        },
        {
          title: 'Device commands (Cisco-style)',
          list: [
            '`show mac-address-table`: which MAC is on which port. `show arp`: IP-to-MAC mappings the device knows.',
            '`show route` (`show ip route`): the routing table. `show interface`: status, speed, duplex and error counters.',
            '`show config` (`show running-config`): the current configuration. `show vlan`: VLANs and their ports.',
            '`show power` (`show power inline`): PoE budget and what each port draws.',
          ],
        },
      ],
      questions: [
        {
          id: 'n9-5.5-a', type: 'single',
          stem: 'A technician needs to find which of 48 unlabelled cables in a patch panel goes to a wall jack in room 112. Which tool should be used?',
          options: ['Visual fault locator', 'Protocol analyzer', 'Toner and probe', 'Wi-Fi analyzer'],
          answer: 'C',
          explanation: 'A tone generator on the jack and a probe at the panel identifies the right cable.',
          whyWrong: {
            A: 'A visual fault locator is for fibre, not copper.',
            B: 'A protocol analyzer reads traffic, not physical cable paths.',
            D: 'A Wi-Fi analyzer measures wireless signals.',
          },
        },
        {
          id: 'n9-5.5-b', type: 'single',
          stem: 'A website is unreachable by name, and the technician wants to see each router along the path to its IP to find where traffic stops. Which command should be used?',
          options: ['netstat', 'arp -a', 'show vlan', 'tracert'],
          answer: 'D',
          explanation: 'tracert (traceroute) lists each hop and shows where replies stop.',
          whyWrong: {
            A: 'netstat shows local connections and listening ports.',
            B: 'arp -a shows the local IP-to-MAC table.',
            C: 'show vlan lists a switch\'s VLANs.',
          },
        },
        {
          id: 'n9-5.5-c', type: 'single',
          stem: '`nslookup ads.example.net` against the office resolver returns `0.0.0.0`. What does this mean?',
          options: ['The domain\'s web server is down', 'The resolver is blocking the domain', 'The PC has no default gateway', 'The DNS server is unreachable'],
          answer: 'B',
          explanation: 'Filtering resolvers like Pi-hole answer blocked names with 0.0.0.0 so the browser can\'t connect.',
          whyWrong: {
            A: 'A down web server wouldn\'t change the DNS answer.',
            C: 'The query reached the resolver and got an answer, so the network path is working.',
            D: 'An unreachable server would time out, not answer.',
          },
        },
        {
          id: 'n9-5.5-d', type: 'single',
          stem: 'An admin wants to know which device is connected to switch port Gi1/0/24 without walking to the closet. Which command helps **MOST**?',
          options: ['show power', 'ping', 'nslookup', 'show lldp neighbors (or show cdp neighbors)'],
          answer: 'D',
          explanation: 'LLDP and CDP show the neighbouring device\'s name, model and port.',
          whyWrong: {
            A: 'show power shows PoE draw, not the device\'s identity.',
            B: 'ping needs an address you already know.',
            C: 'nslookup queries DNS.',
          },
        },
        {
          id: 'n9-5.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the tool or command.',
          items: ['See which ports a server is listening on, from another machine', 'Find a break in a fibre run', 'Check a cable\'s eight wires are connected correctly', 'Check which MAC address is learned on each switch port', 'Capture packets on a Linux server\'s interface'],
          choices: ['nmap', 'Visual fault locator', 'Cable tester', 'show mac-address-table', 'tcpdump'],
          answer: ['nmap', 'Visual fault locator', 'Cable tester', 'show mac-address-table', 'tcpdump'],
          explanation: 'nmap scans ports remotely, a VFL finds fibre breaks, a cable tester checks the pairs, the MAC table maps MACs to ports, and tcpdump captures packets.',
        },
        {
          id: 'n9-5.5-f', type: 'single',
          stem: 'An IP phone won\'t power on. The switch port is up and other phones work. Which command shows whether the switch has run out of PoE budget?',
          options: ['show power', 'show arp', 'show config', 'show route'],
          answer: 'A',
          explanation: '`show power inline` shows the PoE budget and how much each port draws.',
          whyWrong: {
            B: 'show arp shows IP-to-MAC mappings.',
            C: 'show config shows settings, not live power use.',
            D: 'show route shows the routing table.',
          },
        },
      ],
    },
  },
});
