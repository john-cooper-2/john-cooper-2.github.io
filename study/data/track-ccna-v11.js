// study/data/track-ccna-v11.js
// Cisco CCNA 200-301 v1.1, the blueprint tested until February 2, 2027.
// Much of v1.1 is the same material as v2.0, so those objectives borrow the matching v2.0 write-ups
// and questions with "from" (app.js merges them in), and every borrowed question sits under one v1.1
// objective only. What only v1.1 lists (QoS, NTP, TCP and UDP, topologies, the WLC GUI, REST, JSON,
// SD-Access and so on) is written here. The shape is described at the top of study/objectives.js.
// Every question here is original. Example addresses use the documentation ranges.
(function () {
  const V2 = 'ccna-v2';
  const from = (n, notes, questions) => ({ track: V2, n, notes, questions });

  StudyData.addTrack({
    id: 'ccna-v11',
    objectives: {

      // ---------- 1.0 Network Fundamentals ----------

      '1.1': {
        notes: [
          {
            title: 'What each component does',
            list: [
              '**Router**: forwards packets between networks at layer 3, using the routing table. Separates broadcast domains. See [Router and gateway](#router-gateway).',
              '**Layer 2 switch**: forwards frames inside a LAN by MAC address. Each port is its own collision domain. See [Switch](#switch).',
              '**Layer 3 switch**: a switch that can also route between VLANs in hardware, using SVIs or routed ports.',
              '**Next-generation firewall (NGFW)**: a stateful firewall that also identifies applications and users, and usually includes an **IPS**. See [Firewall](#firewall).',
              '**IPS**: inspects traffic inline and blocks known attacks; an IDS only alerts.',
              '**Access point**: connects wireless clients to the wired network. **Controller** (WLC): manages many lightweight APs centrally.',
              '**Endpoints**: user devices, phones, printers, IoT. **Servers**: provide services such as web, DNS, files.',
              '**PoE**: lets a switch power phones, APs and cameras over the data cable. See [PoE](#poe).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.1-a', type: 'single',
            stem: 'Which device separates broadcast domains and forwards traffic between different IP networks?',
            options: ['Layer 2 switch', 'Router', 'Access point', 'Hub'],
            answer: 'B',
            explanation: 'Routers work at layer 3 and don\'t forward broadcasts between networks.',
            whyWrong: {
              A: 'A layer 2 switch forwards broadcasts to every port in the VLAN.',
              C: 'An AP bridges wireless clients onto the LAN.',
              D: 'A hub repeats everything out every port.',
            },
          },
          {
            id: 'c1-1.1-b', type: 'single',
            stem: 'A company wants one device to inspect traffic, identify applications such as file-sharing, and block known exploits inline. Which fits **BEST**?',
            options: ['A next-generation firewall with IPS', 'A layer 2 switch', 'An IDS on a SPAN port', 'A wireless LAN controller'],
            answer: 'A',
            explanation: 'An NGFW adds application awareness and intrusion prevention to stateful filtering.',
            whyWrong: {
              B: 'Switches don\'t inspect application traffic.',
              C: 'An IDS on a copy of traffic can only alert, not block.',
              D: 'A WLC manages access points.',
            },
          },
          {
            id: 'c1-1.1-c', type: 'single',
            stem: 'Which device lets a switch\'s users in VLAN 10 reach VLAN 20 without sending traffic to an external router?',
            options: ['A layer 2 switch with a trunk', 'An IDS', 'An access point', 'A layer 3 switch with SVIs'],
            answer: 'D',
            explanation: 'A layer 3 switch routes between its SVIs internally.',
            whyWrong: {
              A: 'A layer 2 switch can carry VLANs but not route between them.',
              B: 'An IDS only watches traffic.',
              C: 'APs don\'t route between VLANs.',
            },
          },
          {
            id: 'c1-1.1-d', type: 'single',
            stem: 'What is the main difference between an IDS and an IPS?',
            options: ['An IDS encrypts traffic', 'An IPS only works on wireless', 'An IPS sits inline and can block; an IDS only alerts', 'They are two names for the same thing'],
            answer: 'C',
            explanation: 'Prevention needs to be in the traffic path; detection can watch a copy.',
            whyWrong: {
              A: 'Neither encrypts traffic.',
              B: 'IPSs protect any traffic that passes through them.',
              D: 'Detection and prevention behave differently.',
            },
          },
          {
            id: 'c1-1.1-e', type: 'pbq', kind: 'match',
            stem: 'Match each component to its role.',
            items: ['Router', 'Layer 2 switch', 'Next-generation firewall', 'Wireless LAN controller', 'Access point', 'Server'],
            choices: ['Forwards packets between networks', 'Forwards frames within a LAN by MAC address', 'Filters traffic with application awareness', 'Centrally manages lightweight APs', 'Connects wireless clients to the wired network', 'Provides services such as DNS or web'],
            answer: ['Forwards packets between networks', 'Forwards frames within a LAN by MAC address', 'Filters traffic with application awareness', 'Centrally manages lightweight APs', 'Connects wireless clients to the wired network', 'Provides services such as DNS or web'],
            explanation: 'Each of these is the component\'s main job in a network.',
          },
        ],
      },

      '1.2': {
        notes: [
          {
            title: 'Campus designs',
            list: [
              '**Three-tier**: **access** (users plug in), **distribution** (aggregates access switches, routes between VLANs, applies policy) and **core** (fast transport between distribution blocks). For large campuses.',
              '**Two-tier (collapsed core)**: distribution and core combined into one layer. For small and medium sites where a separate core isn\'t worth the cost.',
              '**Spine-leaf** (data centers): every **leaf** connects to every **spine**, and leaves never connect to each other. Any server is the same number of hops from any other, which suits east-west traffic between servers.',
            ],
          },
          {
            title: 'Other topologies',
            list: [
              '**WAN**: links between sites, such as MPLS, internet VPNs or SD-WAN, in **hub-and-spoke**, **full mesh** or **partial mesh** layouts.',
              '**SOHO**: a small office or home, often one device that routes, switches, firewalls and provides Wi-Fi.',
              '**On-premises and cloud**: services run in the organisation\'s own data center, a public cloud, or both (hybrid), connected by VPN or a dedicated link.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.2-a', type: 'single',
            stem: 'In a data center, every access switch connects to every aggregation switch above it, and the access switches never connect to each other. Which architecture is this?',
            options: ['Hub-and-spoke', 'SOHO', 'Spine-leaf', 'Collapsed core'],
            answer: 'C',
            explanation: 'Leaves connect to every spine, giving equal paths between any two servers.',
            whyWrong: {
              A: 'Hub-and-spoke is a WAN layout with one central site.',
              B: 'SOHO is a single small-office device.',
              D: 'A collapsed core merges distribution and core in a campus.',
            },
          },
          {
            id: 'c1-1.2-b', type: 'single',
            stem: 'A two-building company wants a layered campus design but can\'t justify separate core switches. What design fits?',
            options: ['Spine-leaf', 'Three-tier', 'Full mesh WAN', 'Two-tier (collapsed core)'],
            answer: 'D',
            explanation: 'Collapsing the core into the distribution layer keeps the hierarchy with fewer devices.',
            whyWrong: {
              A: 'Spine-leaf is a data center design.',
              B: 'Three-tier adds the separate core they can\'t justify.',
              C: 'A WAN design doesn\'t describe the campus.',
            },
          },
          {
            id: 'c1-1.2-c', type: 'single',
            stem: 'In a three-tier campus, which layer do users\' PCs and phones connect to?',
            options: ['Distribution', 'Access', 'Core', 'Spine'],
            answer: 'B',
            explanation: 'End devices plug into access switches.',
            whyWrong: {
              A: 'Distribution aggregates access switches.',
              C: 'The core joins distribution blocks.',
              D: 'Spine is a data center term.',
            },
          },
          {
            id: 'c1-1.2-d', type: 'single',
            stem: 'Twenty branches each connect only to headquarters, and branch-to-branch traffic passes through headquarters. What WAN topology is this?',
            options: ['Hub-and-spoke', 'Spine-leaf', 'Full mesh', 'Point-to-multipoint wireless'],
            answer: 'A',
            explanation: 'Headquarters is the hub; each branch is a spoke.',
            whyWrong: {
              B: 'Spine-leaf is inside a data center.',
              C: 'Full mesh links every site to every other.',
              D: 'The topology describes the links, not the medium.',
            },
          },
          {
            id: 'c1-1.2-e', type: 'pbq', kind: 'match',
            stem: 'Match each description to the architecture.',
            items: ['Access, distribution and core layers', 'Distribution and core combined', 'Every leaf connects to every spine', 'One device routes, switches and provides Wi-Fi for a small office', 'Some workloads on-premises, some in a public cloud'],
            choices: ['Three-tier', 'Two-tier', 'Spine-leaf', 'SOHO', 'Hybrid cloud'],
            answer: ['Three-tier', 'Two-tier', 'Spine-leaf', 'SOHO', 'Hybrid cloud'],
            explanation: 'Each is a common topology named in the v1.1 blueprint.',
          },
        ],
      },

      '1.3': {
        from: [from('1.1', ['Cables, pinouts and distance'], ['c2-1.1-c', 'c2-1.1-e'])],
        notes: [
          {
            title: 'Shared media and point-to-point',
            list: [
              '**Shared media**: several devices on one collision domain, such as old hubs and coax Ethernet, and Wi-Fi today. Only one can send at a time, so they use half duplex and collision handling (CSMA/CD on wired, CSMA/CA on wireless).',
              '**Point-to-point**: one device at each end of a link, such as a switch port to a PC. Full duplex, no collisions.',
              '**Copper**: cheap and easy, limited to 100 m, can carry PoE. **Fiber**: immune to electrical interference, much longer runs, needs a transceiver (SFP) at each end. See [Copper cabling](#copper-cabling) and [Fiber optics](#fiber-optics).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.3-a', type: 'single',
            stem: 'Which cable type should link two buildings 2 km apart?',
            options: ['Single-mode fiber', 'Multimode fiber', 'Cat 6 copper', 'Coaxial cable'],
            answer: 'A',
            explanation: 'Single-mode fiber carries signals for kilometers.',
            whyWrong: {
              B: 'Multimode suits shorter runs, usually within a building.',
              C: 'Copper Ethernet is limited to 100 m.',
              D: 'Coax isn\'t used for modern Ethernet links.',
            },
          },
          {
            id: 'c1-1.3-b', type: 'single',
            stem: 'A cable must run alongside heavy machinery that creates strong electrical interference. Which medium is **BEST**?',
            options: ['Coaxial', 'Unshielded twisted pair', 'Fiber', 'A crossover cable'],
            answer: 'C',
            explanation: 'Fiber carries light, so electromagnetic interference doesn\'t affect it.',
            whyWrong: {
              A: 'Coax is shielded but still electrical.',
              B: 'UTP is the most vulnerable to interference.',
              D: 'Crossover is a wiring pattern for copper.',
            },
          },
          {
            id: 'c1-1.3-c', type: 'pbq', kind: 'match',
            stem: 'Match each link to its description.',
            items: ['Switch port to a PC', 'Several devices on a hub', 'Wi-Fi clients sharing a channel', 'Single-mode fiber', 'Cat 6 copper'],
            choices: ['Point-to-point, full duplex', 'Shared media, CSMA/CD', 'Shared media, CSMA/CA', 'Long distance, needs transceivers', 'Up to 100 m, can carry PoE'],
            answer: ['Point-to-point, full duplex', 'Shared media, CSMA/CD', 'Shared media, CSMA/CA', 'Long distance, needs transceivers', 'Up to 100 m, can carry PoE'],
            explanation: 'Point-to-point links avoid collisions; shared media need collision handling; fiber goes far, copper carries power.',
          },
        ],
      },

      '1.4': {
        from: [from('1.1', ['Reading interface status', 'Error counters and what causes them', 'A switch port with a duplex mismatch'], ['c2-1.1-a', 'c2-1.1-b', 'c2-1.1-d', 'c2-1.1-f'])],
        questions: [
          {
            id: 'c1-1.4-a', type: 'single',
            stem: 'An interface shows a steadily rising count of **giants**. What is the most likely cause?',
            options: ['A cable that is too short', 'An administratively down port', 'A duplex mismatch', 'An MTU mismatch with the neighbour'],
            answer: 'D',
            explanation: 'Giants are frames larger than the port accepts, usually because the far end sends a bigger MTU, such as jumbo frames.',
            whyWrong: {
              A: 'Short cables don\'t create oversized frames.',
              B: 'An admin-down port counts nothing.',
              C: 'Duplex mismatches cause collisions, CRC errors and runts.',
            },
          },
        ],
      },

      '1.5': {
        notes: [
          {
            title: 'TCP and UDP side by side',
            list: [
              '**TCP** is **connection-oriented**: a three-way handshake (**SYN, SYN-ACK, ACK**) sets up the session first. It numbers every byte, **acknowledges** what arrives, **retransmits** what\'s lost, delivers data **in order**, and uses **windowing** for flow control. More reliable, more overhead (20-byte header at least).',
              '**UDP** is **connectionless**: it just sends. No handshake, no acknowledgements, no retransmission, no ordering, 8-byte header. Faster and lighter; the application handles any loss.',
              '**TCP** suits web (HTTP/HTTPS), SSH, email (SMTP, IMAP), file transfer (FTP, SFTP).',
              '**UDP** suits DNS queries, DHCP, SNMP, syslog, TFTP, NTP and real-time voice and video, where a late packet is no better than a lost one.',
              'See [TCP](#tcp), [UDP](#udp) and [Ports](#ports).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.5-a', type: 'single',
            stem: 'Which transport protocol should a voice-over-IP call use for its audio, and why?',
            options: ['TCP, because it has a smaller header', 'UDP, because a retransmitted voice packet would arrive too late to be useful', 'UDP, because it guarantees in-order delivery', 'TCP, because every packet must arrive'],
            answer: 'B',
            explanation: 'Real-time audio tolerates a little loss but not delay. UDP avoids waiting for retransmissions.',
            whyWrong: {
              A: 'TCP\'s header is larger, not smaller.',
              C: 'UDP doesn\'t guarantee order.',
              D: 'Retransmitted audio would play late, making the call worse.',
            },
          },
          {
            id: 'c1-1.5-b', type: 'multi',
            stem: 'Which **TWO** are features of TCP? (Choose two.)',
            options: ['No flow control', 'An 8-byte header', 'A three-way handshake before data', 'Connectionless delivery', 'Acknowledgements and retransmission'],
            answer: ['C', 'E'],
            explanation: 'TCP sets up a connection and guarantees delivery with acknowledgements.',
            whyWrong: {
              A: 'TCP uses windowing for flow control.',
              B: 'UDP has the 8-byte header; TCP\'s is at least 20.',
              D: 'UDP is connectionless.',
            },
          },
          {
            id: 'c1-1.5-c', type: 'single',
            stem: 'What are the three messages of TCP\'s connection setup, in order?',
            options: ['SYN, SYN-ACK, ACK', 'SYN, ACK, FIN', 'ACK, SYN, FIN', 'Discover, Offer, Request'],
            answer: 'A',
            explanation: 'The client sends SYN, the server answers SYN-ACK, and the client confirms with ACK.',
            whyWrong: {
              B: 'FIN isn\'t part of setup.',
              C: 'FIN closes a connection.',
              D: 'Those are DHCP messages.',
            },
          },
          {
            id: 'c1-1.5-d', type: 'single',
            stem: 'Which application normally uses UDP?',
            options: ['SMTP', 'SSH', 'DNS queries', 'HTTPS'],
            answer: 'C',
            explanation: 'DNS queries are small and quick, so they use UDP port 53 (falling back to TCP for large answers and zone transfers).',
            whyWrong: {
              A: 'SMTP uses TCP 25.',
              B: 'SSH uses TCP 22.',
              D: 'HTTPS uses TCP 443 (HTTP/3 uses QUIC over UDP, but classic HTTPS is TCP).',
            },
          },
          {
            id: 'c1-1.5-e', type: 'pbq', kind: 'match',
            stem: 'Match each feature to TCP or UDP.',
            items: ['Connection-oriented', 'Connectionless', 'Retransmits lost segments', 'Used by TFTP', 'Used by SSH', 'Windowing for flow control'],
            choices: ['TCP', 'UDP'],
            answer: ['TCP', 'UDP', 'TCP', 'UDP', 'TCP', 'TCP'],
            explanation: 'TCP is reliable and connection-oriented; UDP is fast and connectionless. TFTP runs on UDP 69, SSH on TCP 22.',
          },
        ],
      },

      '1.6': {
        from: [from('1.3', ['Working out a subnet', 'Common faults', 'Checking an interface on IOS'], ['c2-1.3-a', 'c2-1.3-b', 'c2-1.3-d', 'c2-1.3-f'])],
        questions: [
          {
            id: 'c1-1.6-a', type: 'single',
            stem: 'A network needs at least 50 hosts in each subnet, using as few addresses as possible. Which prefix should each subnet use?',
            options: ['/27', '/25', '/28', '/26'],
            answer: 'D',
            explanation: 'A /26 gives 62 usable hosts; a /27 gives only 30.',
            whyWrong: {
              A: '/27 has 30 usable hosts, too few.',
              B: '/25 gives 126, more than needed.',
              C: '/28 gives 14.',
            },
          },
        ],
      },

      '1.7': {
        from: [from('1.3', ['Public and private'], ['c2-1.3-c', 'c2-1.3-e'])],
        notes: [
          {
            title: 'Why private addresses exist',
            list: [
              'IPv4 has about 4.3 billion addresses, not enough for every device. RFC 1918 sets aside ranges any organisation may reuse internally.',
              'Private addresses aren\'t routed on the internet; **NAT** (usually PAT) translates them to a public address on the way out. See [Static IP](#static-ip) and topic 4.1.',
              '10.0.0.0/8 is one large block; 172.16.0.0/12 runs from 172.16 to **172.31**; 192.168.0.0/16 covers 192.168.0–255.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.7-a', type: 'single',
            stem: 'Why do hosts with RFC 1918 addresses need NAT to reach the internet?',
            options: ['Private addresses can\'t be used with TCP', 'Internet routers don\'t route private addresses', 'Private addresses are only for IPv6', 'NAT encrypts the traffic'],
            answer: 'B',
            explanation: 'Private ranges are reused by many organisations, so the internet doesn\'t carry them; NAT swaps in a public address.',
            whyWrong: {
              A: 'Private addresses work fine with TCP internally.',
              C: 'RFC 1918 is IPv4.',
              D: 'NAT doesn\'t encrypt anything.',
            },
          },
          {
            id: 'c1-1.7-b', type: 'single',
            stem: 'Which range is the full 172.16.0.0/12 private block?',
            options: ['172.16.0.0 to 172.16.255.255', '172.16.0.0 to 172.31.255.255', '172.0.0.0 to 172.255.255.255', '172.16.0.0 to 172.32.255.255'],
            answer: 'B',
            explanation: 'A /12 covers 16 values in the second octet: 16 through 31.',
            whyWrong: {
              A: 'That\'s only 172.16.0.0/16.',
              C: 'That would be a /8, and most of it is public.',
              D: '172.32 is outside the block.',
            },
          },
          {
            id: 'c1-1.7-c', type: 'pbq', kind: 'match',
            stem: 'Match each address to its type.',
            items: ['10.20.30.40', '192.168.5.1', '172.31.0.9', '169.254.10.10', '198.51.100.7'],
            choices: ['Private (10.0.0.0/8)', 'Private (192.168.0.0/16)', 'Private (172.16.0.0/12)', 'Link-local (APIPA)', 'Not private (documentation range)'],
            answer: ['Private (10.0.0.0/8)', 'Private (192.168.0.0/16)', 'Private (172.16.0.0/12)', 'Link-local (APIPA)', 'Not private (documentation range)'],
            explanation: '198.51.100.0/24 is reserved for documentation and isn\'t RFC 1918.',
          },
        ],
      },

      '1.8': {
        from: [from('1.4', ['Writing IPv6 addresses', 'Assignment: static, SLAAC, DHCPv6 and modified EUI-64', 'Checking IPv6 on IOS'], ['c2-1.4-a', 'c2-1.4-b', 'c2-1.4-c', 'c2-1.4-d'])],
        questions: [
          {
            id: 'c1-1.8-a', type: 'pbq', kind: 'order',
            stem: 'Put the steps of building a modified EUI-64 interface ID from a MAC address in order.',
            items: ['Split the 48-bit MAC into two 24-bit halves', 'Insert FFFE between the halves', 'Flip the 7th bit of the first byte', 'Use the 64-bit result as the interface ID after the /64 prefix'],
            explanation: 'Split, insert FFFE, flip the universal/local bit, then append to the prefix.',
          },
        ],
      },

      '1.9': {
        from: [from('1.4', ['Address types to recognise'], ['c2-1.4-e', 'c2-1.4-f'])],
        notes: [
          {
            title: 'Anycast and multicast',
            list: [
              '**Anycast**: the same unicast address configured on several devices; packets go to the nearest one by routing. Used for DNS and other services that should answer from the closest site. On IOS: `ipv6 address 2001:db8:53::1/128 anycast`.',
              '**Multicast** (ff00::/8) replaces broadcast. Common ones: **ff02::1** all nodes, **ff02::2** all routers, **ff02::5** OSPFv3 routers, **ff02::1:ff00:0/104** solicited-node addresses used by neighbor discovery.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.9-a', type: 'single',
            stem: 'Three DNS servers in different cities share one IPv6 address, and clients reach the closest one. What address type is this?',
            options: ['Multicast', 'Link-local', 'Anycast', 'Unique local'],
            answer: 'C',
            explanation: 'Anycast assigns one address to several devices; routing delivers to the nearest.',
            whyWrong: {
              A: 'Multicast delivers to every member of a group.',
              B: 'Link-local addresses aren\'t routed.',
              D: 'Unique local is a private address range, not a delivery method.',
            },
          },
          {
            id: 'c1-1.9-b', type: 'single',
            stem: 'IPv6 has no broadcast. What does a host use to reach every node on its link?',
            options: ['The multicast address ff02::1', '::1', 'fe80::1', 'ff02::2'],
            answer: 'A',
            explanation: 'ff02::1 is the all-nodes multicast group.',
            whyWrong: {
              B: '::1 is loopback.',
              C: 'That\'s a link-local unicast address.',
              D: 'ff02::2 is all routers only.',
            },
          },
          {
            id: 'c1-1.9-c', type: 'single',
            stem: 'Which prefix do unique local addresses use in practice?',
            options: ['fe80::/10', 'ff00::/8', '2001:db8::/32', 'fd00::/8'],
            answer: 'D',
            explanation: 'Unique local is fc00::/7, and only the fd00::/8 half is used today.',
            whyWrong: {
              A: 'fe80::/10 is link-local.',
              B: 'ff00::/8 is multicast.',
              C: '2001:db8::/32 is for documentation.',
            },
          },
        ],
      },

      '1.10': {
        from: [from('1.6', true, ['c2-1.6-a', 'c2-1.6-b', 'c2-1.6-d', 'c2-1.6-e', 'c2-1.6-f'])],
      },

      '1.11': {
        from: [from('1.5', ['Bands and channels', 'RF characteristics', 'Causes of interference'], ['c2-1.5-a', 'c2-1.5-b', 'c2-1.5-c', 'c2-1.5-e', 'c2-1.5-f'])],
        notes: [
          {
            title: 'SSIDs',
            text: 'An **SSID** is the network name clients see. One AP can broadcast several SSIDs, each mapped to its own VLAN and security settings. The **BSSID** is the MAC address of one AP radio serving an SSID; an **ESS** is several APs sharing an SSID so clients can roam between them.',
          },
        ],
      },

      '1.12': {
        from: [from('1.2', true, ['c2-1.2-a', 'c2-1.2-b', 'c2-1.2-c', 'c2-1.2-d', 'c2-1.2-e'])],
        notes: [
          {
            title: 'VRFs',
            list: [
              'A **VRF** (virtual routing and forwarding) instance splits one router into several separate routing tables. Each interface belongs to one VRF, and traffic stays inside its VRF.',
              'Because the tables are separate, **overlapping addresses** can be used in different VRFs, such as two customers both using the same private range.',
              'Configure with `vrf definition CUST-A` (with `address-family ipv4`), then `vrf forwarding CUST-A` on the interface before its IP address. Check with `show ip route vrf CUST-A`.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.12-a', type: 'single',
            stem: 'A service provider router must keep two customers\' traffic separate, and both customers use the same private subnet. What allows this?',
            options: ['An ACL between the customers', 'A container for each customer', 'A separate VLAN on one routing table', 'A VRF for each customer'],
            answer: 'D',
            explanation: 'VRFs give each customer its own routing table, so overlapping prefixes don\'t clash.',
            whyWrong: {
              A: 'ACLs filter traffic but don\'t allow overlapping addresses.',
              B: 'Containers virtualize applications, not router tables.',
              C: 'One routing table can\'t hold the same prefix twice.',
            },
          },
        ],
      },

      '1.13': {
        notes: [
          {
            title: 'How a switch forwards a frame',
            list: [
              '**Learning**: the switch records each frame\'s **source MAC** and the port it arrived on in its **MAC address table** (also called the CAM table).',
              '**Forwarding**: if the **destination MAC** is in the table, the frame goes out only that port.',
              '**Flooding**: if the destination is unknown, or is the broadcast address ffff.ffff.ffff, the frame goes out every port in the VLAN except the one it came in on.',
              '**Filtering**: if the destination is on the same port the frame arrived on, it\'s dropped.',
              '**Aging**: entries not refreshed are removed, after **300 seconds** by default on Cisco switches.',
              '`show mac address-table` lists entries; `clear mac address-table dynamic` empties the learned ones. See [Switch](#switch) and [MAC address](#mac-address).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-1.13-a', type: 'single',
            stem: 'A switch receives a frame for a destination MAC that isn\'t in its MAC address table. What does it do?',
            options: ['Floods it out every port in the VLAN except the incoming one', 'Drops it', 'Sends it to the default gateway', 'Sends an ARP request'],
            answer: 'A',
            explanation: 'Unknown unicast frames are flooded so the destination can receive and answer.',
            whyWrong: {
              B: 'Switches don\'t drop unknown unicast.',
              C: 'Switches forward by MAC, not to a gateway.',
              D: 'ARP is done by hosts and routers, not by the switch for forwarding.',
            },
          },
          {
            id: 'c1-1.13-b', type: 'single',
            stem: 'What does a switch use to build its MAC address table?',
            options: ['ARP replies from the router', 'The source MAC of frames it receives', 'CDP messages', 'The destination MAC of frames it receives'],
            answer: 'B',
            explanation: 'Each incoming frame tells the switch where its sender is.',
            whyWrong: {
              A: 'Switches learn from all frames, not ARP specifically.',
              C: 'CDP is about neighbours, not hosts.',
              D: 'The destination is what it looks up, not what it learns.',
            },
          },
          {
            id: 'c1-1.13-c', type: 'single',
            stem: 'How long does a dynamically learned MAC address stay in a Cisco switch\'s table if the host stops sending?',
            options: ['4 hours', '60 seconds', '300 seconds by default', 'Until the switch reloads'],
            answer: 'C',
            explanation: 'The default aging time is 300 seconds (5 minutes).',
            whyWrong: {
              A: 'Four hours is the default ARP timeout on IOS routers.',
              B: 'Too short; that\'s CDP\'s advertisement interval.',
              D: 'Dynamic entries age out.',
            },
          },
          {
            id: 'c1-1.13-d', type: 'single',
            stem: 'A frame arrives on Gi1/0/3 addressed to a MAC that the table also lists on Gi1/0/3. What happens?',
            options: ['The switch filters (drops) it', 'It sends it back out Gi1/0/3', 'It floods the frame', 'It forwards it to the root bridge'],
            answer: 'A',
            explanation: 'The destination is on the segment the frame came from, so forwarding it would be pointless.',
            whyWrong: {
              B: 'Frames aren\'t sent back out the port they arrived on.',
              C: 'The destination is known.',
              D: 'Spanning tree doesn\'t forward frames to the root.',
            },
          },
          {
            id: 'c1-1.13-e', type: 'pbq', kind: 'match',
            stem: 'Match each situation to what the switch does.',
            items: ['Frame arrives from a new source MAC', 'Destination MAC is known on another port', 'Destination MAC is unknown', 'Destination is ffff.ffff.ffff', 'An entry hasn\'t been refreshed for 300 seconds'],
            choices: ['Learn it', 'Forward out that port', 'Flood within the VLAN', 'Flood as a broadcast', 'Age it out'],
            answer: ['Learn it', 'Forward out that port', 'Flood within the VLAN', 'Flood as a broadcast', 'Age it out'],
            explanation: 'Learning, forwarding, flooding and aging are how the MAC table works.',
          },
        ],
      },

      // ---------- 2.0 Network Access ----------

      '2.1': {
        from: [
          from('2.2', ['IP phones: a voice VLAN', 'A desk port with a phone and PC'], ['c2-2.2-a']),
          from('2.1', ['Why an SVI stays down'], ['c2-2.1-d']),
        ],
        notes: [
          {
            title: 'VLANs across switches',
            list: [
              'A **VLAN** is a separate layer 2 broadcast domain. **Normal-range** VLANs are **1–1005** (1002–1005 are reserved for old Token Ring and FDDI); extended range is 1006–4094.',
              'Create and name it: `vlan 10` then `name USERS`. Put a port in it: `switchport mode access` and `switchport access vlan 10`. Every port starts in **VLAN 1**, the **default VLAN**.',
              'For a VLAN to span switches, it must exist on each switch and be allowed on the **trunks** between them (topic 2.2).',
              '**Inter-VLAN routing** needs layer 3: a **router on a stick** (one trunk to a router with a subinterface per VLAN, `encapsulation dot1Q 10`) or **SVIs** on a layer 3 switch.',
              '`show vlan brief` lists VLANs and their access ports; trunk ports don\'t appear there.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-2.1-a', type: 'single',
            stem: 'VLAN 30 was created on switch A, and a PC on switch B is in VLAN 30, but the two PCs in VLAN 30 can\'t reach each other. The trunk between the switches is up. What should be checked?',
            options: ['That the PCs use IPv6', 'That CDP is enabled', 'That VLAN 30 exists on switch B and is allowed on the trunk', 'That both PCs have the same default gateway'],
            answer: 'C',
            explanation: 'For a VLAN to span switches, it must exist on each switch and cross the trunk.',
            whyWrong: {
              A: 'The IP version isn\'t the issue at layer 2.',
              B: 'CDP doesn\'t carry user traffic.',
              D: 'Hosts in the same VLAN talk directly, without the gateway.',
            },
          },
          {
            id: 'c1-2.1-b', type: 'single',
            stem: 'A router has one link to a switch trunk and must route between VLANs 10 and 20. What is configured on the router?',
            options: ['Two physical interfaces in one VLAN', 'An SVI per VLAN', 'A single IP address on the physical interface for both VLANs', 'A subinterface per VLAN with encapsulation dot1Q'],
            answer: 'D',
            explanation: 'Router on a stick uses subinterfaces such as Gi0/0/0.10 with `encapsulation dot1Q 10`.',
            whyWrong: {
              A: 'There\'s only one link, and routing needs different subnets.',
              B: 'SVIs are a layer 3 switch feature.',
              C: 'Each VLAN needs its own subnet and gateway address.',
            },
          },
          {
            id: 'c1-2.1-c', type: 'pbq', kind: 'order',
            stem: 'Put the steps to give a PC on access port Gi1/0/5 access to a new VLAN 40 in order.',
            items: ['vlan 40', 'name SALES', 'interface gigabitEthernet1/0/5', 'switchport mode access', 'switchport access vlan 40'],
            explanation: 'Create and name the VLAN, then enter the interface, make it an access port and assign the VLAN.',
          },
        ],
      },

      '2.2': {
        from: [from('2.1', ['802.1Q trunks'], ['c2-2.1-b', 'c2-2.1-c', 'c2-2.1-f'])],
        questions: [
          {
            id: 'c1-2.2-a', type: 'single',
            stem: 'Two switch ports are both left at `switchport mode dynamic auto`. What does the link become?',
            options: ['Err-disabled', 'An access link, because neither side starts trunk negotiation', 'A trunk', 'An EtherChannel'],
            answer: 'B',
            explanation: 'Dynamic auto only answers DTP; it never asks. One side must be trunk or dynamic desirable.',
            whyWrong: {
              A: 'This isn\'t an error condition.',
              C: 'Neither port asks to trunk.',
              D: 'EtherChannel needs channel-group configuration.',
            },
          },
          {
            id: 'c1-2.2-b', type: 'single',
            stem: 'Which command shows each trunk\'s native VLAN and the VLANs allowed and active on it?',
            options: ['show cdp neighbors', 'show vlan brief', 'show mac address-table', 'show interfaces trunk'],
            answer: 'D',
            explanation: '`show interfaces trunk` lists mode, encapsulation, native VLAN and allowed, active and forwarding VLANs.',
            whyWrong: {
              A: 'CDP shows neighbours.',
              B: '`show vlan brief` lists access ports, not trunks.',
              C: 'The MAC table shows learned addresses.',
            },
          },
        ],
      },

      '2.3': {
        from: [from('2.3', true, true)],
      },

      '2.4': {
        from: [from('2.1', ['EtherChannel with LACP', 'SVIs and a trunk with a port channel'], ['c2-2.1-a', 'c2-2.1-e'])],
        questions: [
          {
            id: 'c1-2.4-a', type: 'single',
            stem: 'Which mode pair forms an LACP EtherChannel?',
            options: ['passive and passive', 'desirable and active', 'active and passive', 'auto and passive'],
            answer: 'C',
            explanation: 'At least one LACP side must be active.',
            whyWrong: {
              A: 'Both waiting means nothing starts.',
              B: 'Desirable is PAgP; it can\'t pair with LACP.',
              D: 'Auto is PAgP.',
            },
          },
          {
            id: 'c1-2.4-b', type: 'single',
            stem: 'A layer 3 EtherChannel between two layer 3 switches needs an IP address. Where is it configured?',
            options: ['On interface port-channel, after no switchport', 'On an SVI', 'In the LACP configuration', 'On each member interface'],
            answer: 'A',
            explanation: 'The port-channel is the logical routed interface; members carry no addresses.',
            whyWrong: {
              B: 'An SVI belongs to a VLAN, not a routed bundle.',
              C: 'LACP has no address settings.',
              D: 'Member interfaces join the bundle without their own IPs.',
            },
          },
          {
            id: 'c1-2.4-c', type: 'pbq', kind: 'match',
            stem: 'Match each EtherChannel mode to its protocol and behaviour.',
            items: ['active', 'passive', 'desirable', 'auto', 'on'],
            choices: ['LACP, starts negotiation', 'LACP, only answers', 'PAgP, starts negotiation', 'PAgP, only answers', 'No negotiation, forced bundle'],
            answer: ['LACP, starts negotiation', 'LACP, only answers', 'PAgP, starts negotiation', 'PAgP, only answers', 'No negotiation, forced bundle'],
            explanation: 'LACP uses active/passive, PAgP uses desirable/auto, and on skips negotiation entirely.',
          },
        ],
      },

      '2.5': {
        from: [from('2.5', true, true)],
        notes: [
          {
            title: 'BPDU filter',
            text: '**BPDU filter** stops a port sending (and, when set on the interface, also processing) BPDUs. Configured globally (`spanning-tree portfast bpdufilter default`), it only affects PortFast ports and removes PortFast if a BPDU arrives. Configured on an interface (`spanning-tree bpdufilter enable`), it effectively turns spanning tree off on that port, which can allow a loop. BPDU guard is the safer choice for edge ports.',
          },
        ],
      },

      '2.6': {
        notes: [
          {
            title: 'Three wireless architectures',
            list: [
              '**Autonomous**: each AP is configured and managed on its own. Fine for a few APs; hard to keep consistent at scale.',
              '**Lightweight (split-MAC)**: APs handle real-time radio work, and a **WLC** handles management, security and roaming. AP and WLC talk over **CAPWAP** (UDP 5246 control, 5247 data); in local mode client traffic is tunnelled to the WLC.',
              '**Cloud-based**: APs are managed from a cloud dashboard (Cisco Meraki, for example); client traffic goes straight onto the local network.',
              'An **embedded wireless controller** runs the WLC on an AP or switch for smaller sites.',
            ],
          },
          {
            title: 'Lightweight AP modes',
            list: [
              '**Local** (default): serves clients and tunnels their traffic to the WLC; also scans other channels briefly.',
              '**FlexConnect**: serves clients and can switch their traffic locally at the branch, and keeps working if the WAN link to the WLC fails.',
              '**Monitor**: serves no clients; scans for rogues and intrusions full time.',
              '**Sniffer**: captures 802.11 frames and sends them to an analyser such as Wireshark.',
              '**Rogue detector**: watches the wired side for rogue APs\' client MACs.',
              '**SE-Connect**: spectrum analysis to find non-Wi-Fi interference.',
              '**Bridge / mesh**: AP-to-AP links where cabling isn\'t possible.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-2.6-a', type: 'single',
            stem: 'A branch\'s APs are managed by a WLC at headquarters. If the WAN link fails, branch clients must keep working locally. Which AP mode fits?',
            options: ['Local', 'FlexConnect', 'Sniffer', 'Monitor'],
            answer: 'B',
            explanation: 'FlexConnect can switch traffic locally and keep serving clients when the controller is unreachable.',
            whyWrong: {
              A: 'Local mode tunnels traffic to the WLC and depends on it.',
              C: 'Sniffer mode only captures traffic.',
              D: 'Monitor mode serves no clients.',
            },
          },
          {
            id: 'c1-2.6-b', type: 'single',
            stem: 'Which protocol carries control and data between lightweight APs and a WLC?',
            options: ['LACP', 'CAPWAP', 'GRE', 'CDP'],
            answer: 'B',
            explanation: 'CAPWAP uses UDP 5246 for control and 5247 for data.',
            whyWrong: {
              A: 'LACP bundles links.',
              C: 'GRE is a general tunnelling protocol, not the AP–WLC protocol.',
              D: 'CDP discovers neighbours.',
            },
          },
          {
            id: 'c1-2.6-c', type: 'single',
            stem: 'A security team wants an AP that serves no clients and scans every channel for rogue APs full time. Which mode?',
            options: ['Local', 'FlexConnect', 'Monitor', 'Bridge'],
            answer: 'C',
            explanation: 'Monitor mode dedicates the radio to scanning.',
            whyWrong: {
              A: 'Local mode mostly serves clients, scanning only briefly.',
              B: 'FlexConnect serves clients.',
              D: 'Bridge mode links APs together.',
            },
          },
          {
            id: 'c1-2.6-d', type: 'single',
            stem: 'In a split-MAC architecture, what does the WLC handle?',
            options: ['Management, security policy and roaming', 'Powering the APs', 'Running spanning tree for the APs', 'Sending beacons and acknowledging frames in real time'],
            answer: 'A',
            explanation: 'The AP keeps the time-critical radio work; the controller handles the rest centrally.',
            whyWrong: {
              B: 'Power comes from PoE on the switch.',
              C: 'Spanning tree runs on switches.',
              D: 'Real-time radio work stays on the AP.',
            },
          },
          {
            id: 'c1-2.6-e', type: 'pbq', kind: 'match',
            stem: 'Match each AP mode to its purpose.',
            items: ['Local', 'FlexConnect', 'Monitor', 'Sniffer', 'SE-Connect', 'Bridge'],
            choices: ['Serves clients, tunnels traffic to the WLC', 'Serves clients, can switch traffic locally at a branch', 'Scans full time for rogues', 'Captures frames for an analyser', 'Spectrum analysis of interference', 'Wireless link between APs'],
            answer: ['Serves clients, tunnels traffic to the WLC', 'Serves clients, can switch traffic locally at a branch', 'Scans full time for rogues', 'Captures frames for an analyser', 'Spectrum analysis of interference', 'Wireless link between APs'],
            explanation: 'These are the lightweight AP modes the v1.1 blueprint names.',
          },
        ],
      },

      '2.7': {
        from: [from('2.2', ['Access points'], ['c2-2.2-b', 'c2-2.2-c'])],
        notes: [
          {
            title: 'Connecting a WLC',
            list: [
              '**Distribution system ports** carry client and management traffic to the switch. They connect to **trunks**, because the WLC maps each WLAN to a VLAN.',
              '**Service port**: out-of-band management, connected to an access port in a management network.',
              '**Redundancy port**: connects a pair of WLCs for high availability. Plus a **console** port.',
              'Several distribution ports can be bundled with **LAG**. On AireOS controllers LAG is a static bundle: the switch side must use `channel-group N mode on`, because the WLC doesn\'t negotiate LACP or PAgP.',
              'WLC logical interfaces: the **management** interface (APs join it over CAPWAP), **dynamic interfaces** (one per client VLAN, mapped to WLANs), and the **virtual** interface used for things like web authentication redirects.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-2.7-a', type: 'single',
            stem: 'An AireOS WLC\'s four distribution ports are configured for LAG. How should the switch ports be bundled?',
            options: ['channel-group 1 mode desirable', 'They should not be bundled', 'channel-group 1 mode active', 'channel-group 1 mode on'],
            answer: 'D',
            explanation: 'The controller doesn\'t run LACP or PAgP, so the switch must form a static channel.',
            whyWrong: {
              A: 'PAgP isn\'t supported by the WLC either.',
              B: 'LAG on the WLC requires a bundle on the switch.',
              C: 'LACP active would get no LACP from the WLC.',
            },
          },
          {
            id: 'c1-2.7-b', type: 'single',
            stem: 'How should the switch port facing a WLC distribution port be configured?',
            options: ['As a routed port', 'As an access port in the client VLAN', 'Shut down until needed', 'As a trunk carrying the WLAN VLANs and management VLAN'],
            answer: 'D',
            explanation: 'The WLC bridges each WLAN onto its VLAN, so its uplink carries several VLANs.',
            whyWrong: {
              A: 'The WLC needs layer 2 VLANs.',
              B: 'One VLAN can\'t carry all the WLANs and management.',
              C: 'The port is how the WLC reaches the network.',
            },
          },
          {
            id: 'c1-2.7-c', type: 'pbq', kind: 'match',
            stem: 'Match each WLAN component connection to its switch port type.',
            items: ['WLC distribution system port', 'WLC service port', 'Lightweight AP in local mode', 'Autonomous AP with several SSIDs', 'Four WLC distribution ports bundled'],
            choices: ['Trunk', 'Access port in a management network', 'Access port', 'Trunk with management VLAN native', 'Static EtherChannel (mode on)'],
            answer: ['Trunk', 'Access port in a management network', 'Access port', 'Trunk with management VLAN native', 'Static EtherChannel (mode on)'],
            explanation: 'Devices that carry several VLANs need trunks; single-VLAN devices use access ports; WLC LAG is static.',
          },
        ],
      },

      '2.8': {
        from: [from('4.1', ['TACACS+ or RADIUS'], ['c2-4.1-d'])],
        notes: [
          {
            title: 'Ways in to manage a device',
            list: [
              '**Console**: a direct serial cable (rollover or USB) to the console port. Works with no network, so it\'s the last resort when everything else is broken.',
              '**Telnet** (TCP 23): remote CLI in **clear text**, passwords included. Don\'t use it.',
              '**SSH** (TCP 22): encrypted remote CLI. The standard way in (topic 4.8).',
              '**HTTP** (TCP 80) and **HTTPS** (TCP 443): web GUIs. Disable HTTP with `no ip http server` and use `ip http secure-server`.',
              '**TACACS+ / RADIUS**: central login checks, so admins use one account and every login is recorded.',
              '**Cloud managed**: the device is configured from a vendor dashboard over an outbound HTTPS connection, with no local login needed day to day.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-2.8-a', type: 'single',
            stem: 'Which remote management method sends passwords in clear text and should be disabled?',
            options: ['SSH', 'Telnet', 'HTTPS', 'Console'],
            answer: 'B',
            explanation: 'Telnet doesn\'t encrypt anything.',
            whyWrong: {
              A: 'SSH is encrypted.',
              C: 'HTTPS is encrypted.',
              D: 'Console is local, not remote.',
            },
          },
          {
            id: 'c1-2.8-b', type: 'single',
            stem: 'A switch\'s management VLAN is down and SSH is unreachable. How can an engineer still configure it?',
            options: ['Through SNMP traps', 'Through HTTPS', 'Through the console port', 'Through Telnet'],
            answer: 'C',
            explanation: 'The console doesn\'t depend on the network.',
            whyWrong: {
              A: 'Traps are notifications from the device, not a way in.',
              B: 'HTTPS needs the network too.',
              D: 'Telnet needs the same network path as SSH.',
            },
          },
          {
            id: 'c1-2.8-c', type: 'single',
            stem: 'Which commands leave a router\'s web GUI available only over an encrypted connection?',
            options: ['no ip http server and ip http secure-server', 'line console 0', 'transport input telnet', 'ip http server and no ip http secure-server'],
            answer: 'A',
            explanation: 'Turn off plain HTTP and turn on HTTPS.',
            whyWrong: {
              B: 'That enters console line configuration.',
              C: 'That allows Telnet on VTY lines.',
              D: 'That does the opposite.',
            },
          },
          {
            id: 'c1-2.8-d', type: 'pbq', kind: 'match',
            stem: 'Match each management access method to its port or description.',
            items: ['Telnet', 'SSH', 'HTTPS', 'Console', 'Cloud managed'],
            choices: ['TCP 23, clear text', 'TCP 22, encrypted', 'TCP 443, encrypted web GUI', 'Serial cable, works without the network', 'Outbound connection to a vendor dashboard'],
            answer: ['TCP 23, clear text', 'TCP 22, encrypted', 'TCP 443, encrypted web GUI', 'Serial cable, works without the network', 'Outbound connection to a vendor dashboard'],
            explanation: 'Use SSH and HTTPS, keep the console for emergencies, and avoid Telnet.',
          },
        ],
      },

      '2.9': {
        notes: [
          {
            title: 'Creating a WLAN on a WLC',
            list: [
              'These tab names are from the AireOS WLC GUI. The newer Catalyst 9800 GUI groups the same settings differently, but the ideas are the same.',
              '**WLANs > Create New**: a **profile name** (internal), the **SSID** (what clients see) and a **WLAN ID**.',
              '**General** tab: enable the WLAN, choose the **interface** (dynamic interface, which sets the VLAN), and whether the SSID is broadcast.',
              '**Security** tab: **Layer 2** (WPA2/WPA3 with PSK or 802.1X), **Layer 3** (web authentication, such as a guest portal) and **AAA Servers** (which RADIUS servers 802.1X uses).',
              '**QoS** tab: the profile for the WLAN\'s traffic: **Platinum** (voice), **Gold** (video), **Silver** (best effort, the default) and **Bronze** (background).',
              '**Advanced** tab: session timeout, client exclusion (blocking clients after repeated failures), DHCP address assignment required, peer-to-peer blocking, maximum clients and FlexConnect local switching.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-2.9-a', type: 'single',
            stem: 'A WLAN carries voice traffic from Wi-Fi phones. Which QoS profile should it use?',
            options: ['Gold', 'Platinum', 'Silver', 'Bronze'],
            answer: 'B',
            explanation: 'Platinum is the highest-priority profile, intended for voice.',
            whyWrong: {
              A: 'Gold is for video.',
              C: 'Silver is best effort.',
              D: 'Bronze is background traffic.',
            },
          },
          {
            id: 'c1-2.9-b', type: 'single',
            stem: 'On which WLAN tab is the VLAN (interface) that clients are placed in chosen?',
            options: ['General', 'Security', 'Advanced', 'QoS'],
            answer: 'A',
            explanation: 'The General tab holds the status, SSID, and interface or interface group.',
            whyWrong: {
              B: 'Security holds authentication settings.',
              C: 'Advanced holds timers and client limits.',
              D: 'QoS holds the priority profile.',
            },
          },
          {
            id: 'c1-2.9-c', type: 'single',
            stem: 'A guest WLAN should send users to a login web page before they get access. Where is that set?',
            options: ['Security tab, Layer 2, PSK', 'Advanced tab, session timeout', 'Security tab, Layer 3, web authentication', 'QoS tab, Bronze'],
            answer: 'C',
            explanation: 'Web authentication (a captive portal) is a layer 3 security setting.',
            whyWrong: {
              A: 'PSK is a shared passphrase, not a login page.',
              B: 'Session timeout only limits how long a session lasts.',
              D: 'QoS doesn\'t control access.',
            },
          },
          {
            id: 'c1-2.9-d', type: 'single',
            stem: 'Which Advanced tab setting stops guest clients on the same WLAN from reaching each other directly?',
            options: ['Session timeout', 'Client exclusion', 'Aironet IE', 'Peer-to-peer blocking'],
            answer: 'D',
            explanation: 'Peer-to-peer blocking stops clients on a WLAN talking to each other.',
            whyWrong: {
              A: 'Session timeout forces reauthentication after a time.',
              B: 'Client exclusion blocks clients that fail authentication repeatedly.',
              C: 'Aironet IE adds Cisco-specific information to beacons.',
            },
          },
          {
            id: 'c1-2.9-e', type: 'pbq', kind: 'match',
            stem: 'Match each setting to the WLAN tab where it is configured.',
            items: ['SSID and interface', 'WPA2 PSK', 'RADIUS server for 802.1X', 'Platinum profile', 'Client exclusion'],
            choices: ['General', 'Security (Layer 2)', 'Security (AAA Servers)', 'QoS', 'Advanced'],
            answer: ['General', 'Security (Layer 2)', 'Security (AAA Servers)', 'QoS', 'Advanced'],
            explanation: 'These are the WLAN tabs of a Cisco WLC\'s GUI.',
          },
        ],
      },

      // ---------- 3.0 IP Connectivity ----------

      '3.1': {
        from: [from('3.1', ['Reading a route', 'A routing table'], ['c2-3.1-c', 'c2-3.1-e'])],
        questions: [
          {
            id: 'c1-3.1-a', type: 'single',
            stem: 'In `show ip route`, what does "Gateway of last resort is 198.51.100.1 to network 0.0.0.0" mean?',
            options: ['A default route exists, sending unmatched traffic to 198.51.100.1', 'The router has no routes except connected ones', '198.51.100.1 is the OSPF router ID', 'The router\'s own address is 198.51.100.1'],
            answer: 'A',
            explanation: 'The gateway of last resort is the next hop of the default route.',
            whyWrong: {
              B: 'It says nothing about other routes; it means a default route exists.',
              C: 'Router IDs aren\'t shown here.',
              D: 'Own addresses show as L routes.',
            },
          },
          {
            id: 'c1-3.1-b', type: 'single',
            stem: 'What does the code `S*` mean in a routing table?',
            options: ['A route from a secondary address', 'A static route that is the candidate default', 'A route learned by SNMP', 'A summary route'],
            answer: 'B',
            explanation: 'S is static and the asterisk marks the candidate default route.',
            whyWrong: {
              A: 'Secondary addresses produce C and L routes.',
              C: 'SNMP doesn\'t install routes.',
              D: 'Summaries aren\'t coded S*.',
            },
          },
          {
            id: 'c1-3.1-c', type: 'pbq', kind: 'match',
            stem: 'Match each routing table code to its source.',
            items: ['C', 'L', 'S', 'O', 'O IA', 'D'],
            choices: ['Directly connected network', 'The router\'s own interface address', 'Static', 'OSPF, same area', 'OSPF, another area', 'EIGRP'],
            answer: ['Directly connected network', 'The router\'s own interface address', 'Static', 'OSPF, same area', 'OSPF, another area', 'EIGRP'],
            explanation: 'The code letter at the start of each route names where it came from.',
          },
        ],
      },

      '3.2': {
        from: [from('3.1', ['Choosing the route for a packet'], ['c2-3.1-a', 'c2-3.1-b', 'c2-3.1-d', 'c2-3.1-f'])],
        questions: [
          {
            id: 'c1-3.2-a', type: 'single',
            stem: 'OSPF offers two paths to 203.0.113.0/24 with equal cost. What does the router do by default?',
            options: ['Uses only the one learned first', 'Uses the one with the lower router ID', 'Installs both and load-shares across them', 'Uses neither until the costs differ'],
            answer: 'C',
            explanation: 'Equal-cost paths from the same protocol are installed together (ECMP).',
            whyWrong: {
              A: 'Learning order doesn\'t decide between equal paths.',
              B: 'Router IDs don\'t pick between equal routes.',
              D: 'Equal paths are fine; they\'re shared.',
            },
          },
        ],
      },

      '3.3': {
        from: [from('3.2', true, true)],
      },

      '3.4': {
        from: [from('3.3', true, ['c2-3.3-a', 'c2-3.3-b', 'c2-3.3-c', 'c2-3.3-d', 'c2-3.3-f', 'c2-3.3-g'])],
        caveats: ['v1.1 asks for OSPFv2 only. The borrowed notes also show OSPFv3, which v2.0 adds.'],
      },

      '3.5': {
        from: [from('3.4', true, true)],
      },

      // ---------- 4.0 IP Services ----------

      '4.1': {
        from: [from('4.3', true, true)],
      },

      '4.2': {
        notes: [
          {
            title: 'Why time matters',
            text: 'Logs from different devices only line up if their clocks agree. Certificates, Kerberos and time-based rules also fail when clocks drift. **NTP** (UDP **123**) keeps devices synchronized to a common source.',
          },
          {
            title: 'Stratum and modes',
            list: [
              '**Stratum** counts the distance from a reference clock: **0** is the clock itself (GPS, atomic), **1** is a server attached to it, each hop adds one. **16** means unsynchronized.',
              '**Client mode**: `ntp server 192.0.2.123` makes the router sync from that server. Configure two or more for redundancy.',
              '**Server mode**: once synchronized, an IOS router answers NTP requests from other devices, so branch devices can use their local router.',
              '`ntp master 3` makes a router an authoritative source from its own clock, at stratum 3. For labs or isolated networks only.',
              '**Peer** (symmetric) mode lets two devices sync with each other.',
            ],
          },
          {
            title: 'Checking NTP',
            block: {
              type: 'code',
              title: 'show ntp status and associations',
              text: 'R1(config)# ntp server 192.0.2.123\nR1(config)# clock timezone UTC 0\n\nR1# show ntp status\nClock is synchronized, stratum 3, reference is 192.0.2.123\n\nR1# show ntp associations\n  address         ref clock       st   when   poll reach  delay  offset   disp\n*~192.0.2.123     198.51.100.5     2     41     64   377  1.203  -0.412  1.902\n * sys.peer, # selected, + candidate, - outlyer, x falseticker, ~ configured',
            },
          },
        ],
        questions: [
          {
            id: 'c1-4.2-a', type: 'single',
            stem: 'A router syncs from an NTP server at stratum 2. What stratum does the router report?',
            options: ['16', '1', '2', '3'],
            answer: 'D',
            explanation: 'Each hop from the reference adds one.',
            whyWrong: {
              A: '16 means unsynchronized.',
              B: 'Stratum 1 servers are attached to reference clocks.',
              C: 'That\'s the server\'s stratum.',
            },
          },
          {
            id: 'c1-4.2-b', type: 'single',
            stem: 'Which command makes a router synchronize its clock from 192.0.2.123?',
            options: ['clock set 192.0.2.123', 'ntp master 192.0.2.123', 'ip ntp 192.0.2.123', 'ntp server 192.0.2.123'],
            answer: 'D',
            explanation: '`ntp server` configures client mode toward that server.',
            whyWrong: {
              A: '`clock set` sets the time by hand.',
              B: '`ntp master` makes the router itself a source and takes a stratum, not an address.',
              C: 'Not an IOS command.',
            },
          },
          {
            id: 'c1-4.2-c', type: 'single',
            stem: 'Which port does NTP use?',
            options: ['UDP 161', 'TCP 123', 'UDP 123', 'UDP 514'],
            answer: 'C',
            explanation: 'NTP runs over UDP 123.',
            whyWrong: {
              A: 'UDP 161 is SNMP.',
              B: 'NTP doesn\'t use TCP.',
              D: 'UDP 514 is syslog.',
            },
          },
          {
            id: 'c1-4.2-d', type: 'single',
            stem: '`show ntp status` says "Clock is unsynchronized, stratum 16". What does that mean?',
            options: ['The router is the most accurate clock on the network', 'The router hasn\'t synchronized with any NTP source', 'NTP is working normally', 'The router is 16 hops from the server'],
            answer: 'B',
            explanation: 'Stratum 16 means unsynchronized. Check reachability to the server and that UDP 123 isn\'t blocked.',
            whyWrong: {
              A: 'Lower stratum is more accurate; 16 is not synced at all.',
              C: 'It isn\'t working.',
              D: '16 is a special value, not a hop count.',
            },
          },
          {
            id: 'c1-4.2-e', type: 'pbq', kind: 'match',
            stem: 'Match each NTP item to its meaning.',
            items: ['Stratum 0', 'Stratum 1', 'Stratum 16', 'ntp server', 'ntp master', '* in show ntp associations'],
            choices: ['The reference clock itself', 'Server attached to a reference clock', 'Unsynchronized', 'Client mode toward a server', 'Make this router an authoritative source', 'The peer currently synced to'],
            answer: ['The reference clock itself', 'Server attached to a reference clock', 'Unsynchronized', 'Client mode toward a server', 'Make this router an authoritative source', 'The peer currently synced to'],
            explanation: 'Stratum counts distance from the reference; the commands set client or master mode; * marks sys.peer.',
          },
        ],
      },

      '4.3': {
        from: [
          from('1.7', ['How a client gets an address (DORA)'], ['c2-1.7-c', 'c2-1.7-f']),
          from('4.4', ['The records'], ['c2-4.4-b', 'c2-4.4-c', 'c2-4.4-e']),
        ],
        notes: [
          {
            title: 'What DHCP and DNS do for a network',
            list: [
              '**DHCP** gives hosts their address, mask, default gateway, DNS servers and lease time automatically, so nobody types them on every device and addresses aren\'t duplicated.',
              '**DNS** turns names into addresses. A client asks its configured resolver (a **recursive** query); the resolver works through the root, TLD and authoritative servers (**iterative** queries) and caches the answer for its TTL.',
              'DNS uses UDP 53 for most queries, and TCP 53 for large answers and zone transfers.',
            ],
          },
        ],
      },

      '4.4': {
        from: [from('5.4', true, true)],
      },

      '4.5': {
        from: [from('5.6', true, true)],
      },

      '4.6': {
        from: [from('1.7', ['An IOS DHCP server', 'Relay and client', 'Common faults'], ['c2-1.7-a', 'c2-1.7-b', 'c2-1.7-d', 'c2-1.7-e'])],
        questions: [
          {
            id: 'c1-4.6-a', type: 'pbq', kind: 'match',
            stem: 'Match each DHCP task to its IOS command.',
            items: ['Make an interface get its address by DHCP', 'Relay client requests to a server on another subnet', 'Keep addresses out of the pool', 'Set the default gateway handed to clients', 'See which addresses are leased'],
            choices: ['ip address dhcp', 'ip helper-address 198.51.100.10', 'ip dhcp excluded-address 192.0.2.1 192.0.2.10', 'default-router 192.0.2.1', 'show ip dhcp binding'],
            answer: ['ip address dhcp', 'ip helper-address 198.51.100.10', 'ip dhcp excluded-address 192.0.2.1 192.0.2.10', 'default-router 192.0.2.1', 'show ip dhcp binding'],
            explanation: 'These are the commands for a DHCP client, relay, and server pool on IOS.',
          },
        ],
      },

      '4.7': {
        notes: [
          {
            title: 'Why QoS',
            text: 'When a link is congested, something has to wait or be dropped. **QoS** decides what: voice and video get priority because they suffer from delay, **jitter** (variation in delay) and loss, while a file transfer barely notices. Cisco\'s usual targets for voice are under 150 ms one-way delay, under 30 ms jitter and under 1% loss. Each device applies its own **per-hop behavior (PHB)** to the markings it sees.',
          },
          {
            title: 'Classification and marking',
            list: [
              '**Classification** identifies traffic, using ACLs, ports or deep inspection (NBAR).',
              '**Marking** writes the class into the packet so later devices don\'t have to re-classify: **CoS** (3 bits in the 802.1Q tag, layer 2) or **DSCP** (6 bits in the IP header, layer 3).',
              'Common DSCP values: **EF (46)** for voice, **AF41** for interactive video, **CS** values for control traffic, **0** (default) for best effort.',
              'The **trust boundary** is where the network starts trusting markings, typically at the IP phone or the access switch port, so users can\'t mark their own traffic as voice.',
            ],
          },
          {
            title: 'Queuing, congestion, policing and shaping',
            list: [
              '**Queuing** holds packets in separate queues by class during congestion. **CBWFQ** gives each class a guaranteed share; **LLQ** adds a strict-priority queue for voice.',
              '**Congestion avoidance**: when a queue fills, **tail drop** drops everything arriving; **WRED** drops some lower-priority packets early and randomly, so TCP senders slow down before the queue overflows.',
              '**Policing** enforces a rate by **dropping** (or re-marking) excess traffic immediately, with no buffering. Works inbound or outbound; typical at a provider edge.',
              '**Shaping** **buffers** excess traffic and sends it later, smoothing it to a rate. Outbound only; adds delay but avoids drops, so it\'s used to match a slower provider rate.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-4.7-a', type: 'single',
            stem: 'Which DSCP value is normally used to mark voice traffic?',
            options: ['EF (46)', 'CS1 (8)', '0', 'AF11 (10)'],
            answer: 'A',
            explanation: 'Expedited Forwarding is the standard marking for voice.',
            whyWrong: {
              B: 'CS1 is often used for scavenger, lower-than-best-effort traffic.',
              C: '0 is best effort.',
              D: 'AF11 is a low assured forwarding class.',
            },
          },
          {
            id: 'c1-4.7-b', type: 'single',
            stem: 'A branch has a 1 Gbps port but pays for 200 Mbps from the provider, which drops anything above that. What should the branch router do outbound?',
            options: ['Police to 1 Gbps', 'Mark everything EF', 'Turn off queuing', 'Shape to 200 Mbps so excess is buffered instead of dropped by the provider'],
            answer: 'D',
            explanation: 'Shaping smooths output to the contracted rate, avoiding the provider\'s drops.',
            whyWrong: {
              A: 'Policing at 1 Gbps does nothing useful, and policing drops rather than buffers.',
              B: 'Marking everything EF makes priority meaningless.',
              C: 'Queuing is what protects important traffic during congestion.',
            },
          },
          {
            id: 'c1-4.7-c', type: 'single',
            stem: 'What is the difference between policing and shaping?',
            options: ['Policing buffers; shaping drops', 'Both buffer excess traffic', 'Policing drops or re-marks excess traffic; shaping buffers and delays it', 'Shaping works inbound only'],
            answer: 'C',
            explanation: 'Policing is a hard limit; shaping smooths traffic using a buffer.',
            whyWrong: {
              A: 'That\'s reversed.',
              B: 'Policing doesn\'t buffer.',
              D: 'Shaping is outbound only.',
            },
          },
          {
            id: 'c1-4.7-d', type: 'single',
            stem: 'Where is the trust boundary usually placed in a campus with IP phones?',
            options: ['At the internet edge router', 'At the IP phone or the access switch port', 'At the core switches', 'On each user\'s PC'],
            answer: 'B',
            explanation: 'Trusting markings from the phone but not the PC behind it stops users giving their own traffic priority.',
            whyWrong: {
              A: 'Traffic would cross the campus with untrusted markings.',
              C: 'The core should receive traffic that\'s already classified.',
              D: 'PCs could then mark anything as voice.',
            },
          },
          {
            id: 'c1-4.7-e', type: 'pbq', kind: 'match',
            stem: 'Match each QoS tool to what it does.',
            items: ['Classification', 'Marking', 'LLQ', 'WRED', 'Policing', 'Shaping'],
            choices: ['Identifies which class traffic belongs to', 'Writes a CoS or DSCP value', 'Strict-priority queue for voice', 'Drops some packets early to avoid a full queue', 'Drops or re-marks traffic over a rate', 'Buffers traffic to smooth it to a rate'],
            answer: ['Identifies which class traffic belongs to', 'Writes a CoS or DSCP value', 'Strict-priority queue for voice', 'Drops some packets early to avoid a full queue', 'Drops or re-marks traffic over a rate', 'Buffers traffic to smooth it to a rate'],
            explanation: 'These are the per-hop behaviors the v1.1 objective lists.',
          },
        ],
      },

      '4.8': {
        notes: [
          {
            title: 'Turning on SSH',
            list: [
              'SSH needs a **hostname** other than the default and a **domain name**, because the RSA key is named from them.',
              '`crypto key generate rsa modulus 2048` creates the key pair. SSH version 2 needs at least 768 bits; use 2048 or more.',
              '`ip ssh version 2` refuses the older, weaker version 1.',
              'A login method: `username <user> secret <password>` with `login local` on the VTY lines, or AAA.',
              '`transport input ssh` on `line vty 0 15` refuses Telnet. `access-class 10 in` limits which addresses may connect.',
              'Check with `show ip ssh` (version and settings) and `show ssh` (current sessions).',
            ],
          },
          {
            title: 'The whole configuration',
            block: {
              type: 'code',
              title: 'SSH-only management',
              text: 'Router(config)# hostname R1\nR1(config)# ip domain-name example.com\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# ip ssh version 2\nR1(config)# username <user> privilege 15 secret <password>\nR1(config)# access-list 10 permit 192.0.2.0 0.0.0.255\nR1(config)# line vty 0 15\nR1(config-line)# login local\nR1(config-line)# transport input ssh\nR1(config-line)# access-class 10 in\n\nR1# show ip ssh\nSSH Enabled - version 2.0',
            },
          },
        ],
        questions: [
          {
            id: 'c1-4.8-a', type: 'single',
            stem: '`crypto key generate rsa` fails with a message asking for a domain name. What must be configured first?',
            options: ['ip domain-name', 'ip ssh version 2', 'transport input ssh', 'enable secret'],
            answer: 'A',
            explanation: 'The RSA key is named from the hostname and domain name, so both are needed first.',
            whyWrong: {
              B: 'The version setting comes after the key exists.',
              C: 'That\'s a VTY line setting.',
              D: 'The enable secret isn\'t used to name the key.',
            },
          },
          {
            id: 'c1-4.8-b', type: 'single',
            stem: 'Which command on the VTY lines stops Telnet while allowing SSH?',
            options: ['login local', 'no telnet', 'ip ssh version 2', 'transport input ssh'],
            answer: 'D',
            explanation: 'Only the listed protocols are accepted on the lines.',
            whyWrong: {
              A: 'That sets how users are authenticated.',
              B: 'Not an IOS command.',
              C: 'That selects the SSH version.',
            },
          },
          {
            id: 'c1-4.8-c', type: 'single',
            stem: 'How can SSH logins be limited to the management subnet 192.0.2.0/24?',
            options: ['ip access-group on the VTY lines', 'A standard ACL applied with access-class on the VTY lines', 'An extended ACL on every interface', 'ip ssh source-interface'],
            answer: 'B',
            explanation: '`access-class 10 in` on `line vty 0 15` filters who may connect to the device.',
            whyWrong: {
              A: 'ip access-group is an interface command.',
              C: 'That would work but is far more effort and easy to get wrong.',
              D: 'That sets the source of outbound SSH from the device.',
            },
          },
          {
            id: 'c1-4.8-d', type: 'single',
            stem: 'What is the minimum RSA modulus size for SSH version 2?',
            options: ['768 bits', '360 bits', '512 bits', '4096 bits'],
            answer: 'A',
            explanation: 'IOS requires at least 768 bits for SSHv2; 2048 is the usual choice.',
            whyWrong: {
              B: 'Too small for any modern use.',
              C: '512 bits only allows SSHv1.',
              D: '4096 works but isn\'t the minimum.',
            },
          },
          {
            id: 'c1-4.8-e', type: 'pbq', kind: 'order',
            stem: 'Put the SSH setup steps in a working order.',
            items: ['hostname R1', 'ip domain-name example.com', 'crypto key generate rsa modulus 2048', 'ip ssh version 2', 'username <user> secret <password>', 'line vty 0 15, then login local and transport input ssh'],
            explanation: 'The key needs the hostname and domain first; version 2 needs the key; logins need an account and the VTY settings.',
          },
        ],
      },

      '4.9': {
        from: [from('4.2', ['Moving files securely'], ['c2-4.2-a', 'c2-4.2-d'])],
        notes: [
          {
            title: 'TFTP and FTP',
            list: [
              '**TFTP** (UDP **69**): tiny and simple. **No authentication**, no directory listing, no encryption. Used where simplicity matters, such as network boot and IP phones fetching their configs, on trusted networks.',
              '**FTP** (TCP **21** for control, **20** for data in active mode, or a negotiated high port in passive mode): asks for a **username and password**, can list and manage directories, but sends everything, credentials included, in clear text.',
              'On IOS, both are used with `copy`: `copy tftp: flash:` or `copy ftp://<user>:<password>@192.0.2.60/<file> flash:`. For anything sensitive, use SCP or SFTP instead.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-4.9-a', type: 'single',
            stem: 'Which statement is true of TFTP?',
            options: ['It encrypts transfers', 'It requires a username and password', 'It has no authentication and runs over UDP 69', 'It uses TCP 21'],
            answer: 'C',
            explanation: 'TFTP is deliberately minimal.',
            whyWrong: {
              A: 'Neither TFTP nor FTP encrypts.',
              B: 'FTP asks for credentials; TFTP doesn\'t.',
              D: 'TCP 21 is FTP.',
            },
          },
          {
            id: 'c1-4.9-b', type: 'single',
            stem: 'An engineer needs to list the files on a remote server before choosing one to copy. Which protocol supports that?',
            options: ['NTP', 'FTP', 'SNMP', 'TFTP'],
            answer: 'B',
            explanation: 'FTP supports directory listings; TFTP can only get or put a named file.',
            whyWrong: {
              A: 'NTP synchronizes time.',
              C: 'SNMP manages devices, not file servers.',
              D: 'TFTP has no directory listing.',
            },
          },
          {
            id: 'c1-4.9-c', type: 'pbq', kind: 'match',
            stem: 'Match each statement to TFTP or FTP.',
            items: ['UDP 69', 'TCP 21 control channel', 'No authentication', 'Username and password, sent in clear text', 'Can list directories'],
            choices: ['TFTP', 'FTP'],
            answer: ['TFTP', 'FTP', 'TFTP', 'FTP', 'FTP'],
            explanation: 'TFTP is minimal and unauthenticated; FTP authenticates (in clear text) and manages directories.',
          },
        ],
      },

      // ---------- 5.0 Security Fundamentals ----------

      '5.1': {
        notes: [
          {
            title: 'The four words',
            list: [
              '**Threat**: anything that could cause harm, such as an attacker, malware, or a fire.',
              '**Vulnerability**: a weakness that a threat could use: unpatched software, a default password, an open port.',
              '**Exploit**: the code or technique that actually takes advantage of a vulnerability.',
              '**Mitigation**: what reduces the risk: patching, hardening, filtering, training, monitoring.',
              'See [Security concepts](#security-concepts).',
            ],
          },
          {
            title: 'Common attacks on networks',
            list: [
              '**Denial of service (DoS / DDoS)**: overwhelming a target so legitimate users can\'t reach it, often from many machines at once.',
              '**Spoofing**: forging an address (IP, MAC, ARP, DHCP) to impersonate something trusted.',
              '**Reflection and amplification**: spoofed requests to open services (DNS, NTP) whose larger replies flood the victim.',
              '**Man-in-the-middle (on-path)**: intercepting traffic between two parties, for example by ARP spoofing.',
              '**Reconnaissance**: scanning and probing to map targets before an attack.',
              '**Malware**, **social engineering** (phishing) and **password attacks** (brute force, dictionary).',
              'More in [Network attacks](#network-attacks), [Malware](#malware) and [Social engineering](#social-engineering).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.1-a', type: 'single',
            stem: 'A switch still uses the vendor\'s default admin password. In security terms, what is the default password?',
            options: ['A mitigation', 'An exploit', 'A vulnerability', 'A threat'],
            answer: 'C',
            explanation: 'It\'s a weakness a threat could take advantage of.',
            whyWrong: {
              A: 'Changing it would be the mitigation.',
              B: 'The exploit would be logging in with it.',
              D: 'The threat is whoever might use it.',
            },
          },
          {
            id: 'c1-5.1-b', type: 'single',
            stem: 'Attackers send small DNS queries with the victim\'s address as the source to many open resolvers, and the much larger replies flood the victim. What attack is this?',
            options: ['Phishing', 'Brute force', 'MAC flooding', 'Reflection and amplification'],
            answer: 'D',
            explanation: 'Spoofed requests are reflected off third parties, and the replies are bigger than the requests.',
            whyWrong: {
              A: 'Phishing tricks people with messages.',
              B: 'Brute force guesses passwords.',
              C: 'MAC flooding fills a switch\'s MAC table.',
            },
          },
          {
            id: 'c1-5.1-c', type: 'single',
            stem: 'Which is a mitigation rather than a threat or vulnerability?',
            options: ['Applying the vendor\'s security patch', 'A ransomware group', 'An unpatched web server', 'A script that uses a known flaw'],
            answer: 'A',
            explanation: 'Patching removes the weakness.',
            whyWrong: {
              B: 'That\'s a threat actor.',
              C: 'That\'s a vulnerability.',
              D: 'That\'s an exploit.',
            },
          },
          {
            id: 'c1-5.1-d', type: 'single',
            stem: 'An attacker sends forged ARP replies so traffic between users and the gateway passes through the attacker\'s laptop. What is this?',
            options: ['A password attack', 'A man-in-the-middle attack using ARP spoofing', 'A DDoS attack', 'Reconnaissance'],
            answer: 'B',
            explanation: 'ARP spoofing places the attacker on the path between victims; DAI is the switch defence.',
            whyWrong: {
              A: 'No passwords are being guessed.',
              C: 'The goal is interception, not overload.',
              D: 'Reconnaissance is information gathering beforehand.',
            },
          },
          {
            id: 'c1-5.1-e', type: 'pbq', kind: 'match',
            stem: 'Match each term to its example.',
            items: ['Threat', 'Vulnerability', 'Exploit', 'Mitigation'],
            choices: ['An attacker looking for exposed routers', 'Telnet enabled with a weak password', 'A tool that logs in with common default passwords', 'Disabling Telnet and using SSH with strong passwords'],
            answer: ['An attacker looking for exposed routers', 'Telnet enabled with a weak password', 'A tool that logs in with common default passwords', 'Disabling Telnet and using SSH with strong passwords'],
            explanation: 'The threat uses an exploit against a vulnerability; the mitigation removes the vulnerability.',
          },
        ],
      },

      '5.2': {
        notes: [
          {
            title: 'People and places',
            list: [
              '**User awareness**: keeping everyone alert to risks: phishing simulations, posters, reminders, clear rules about what to report.',
              '**Training**: formal, often role-based teaching, such as secure coding for developers or incident handling for the help desk, with records of who completed it.',
              '**Physical access control**: badges and card readers, locks, an **access control vestibule** (mantrap) to stop tailgating, cameras, guards, and locked wiring closets and racks. Physical access to a device bypasses most network controls, since a console cable or a reset button is all it takes.',
              'See [Security controls](#security-controls) and [Social engineering](#social-engineering).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.2-a', type: 'single',
            stem: 'A company sends staff fake phishing emails each month and shows those who click a short lesson. Which program element is this?',
            options: ['Physical access control', 'Port security', 'User awareness', 'Accounting'],
            answer: 'C',
            explanation: 'Simulations and quick reminders build awareness across all users.',
            whyWrong: {
              A: 'Physical controls protect places and devices.',
              B: 'Port security is a switch feature.',
              D: 'Accounting records actions.',
            },
          },
          {
            id: 'c1-5.2-b', type: 'single',
            stem: 'Visitors have been following employees through a secure door. What physical control stops this?',
            options: ['A syslog server', 'Security awareness posters only', 'A stronger Wi-Fi password', 'An access control vestibule (mantrap)'],
            answer: 'D',
            explanation: 'A vestibule lets only one person through at a time after authentication.',
            whyWrong: {
              A: 'Logging records events; it doesn\'t stop entry.',
              B: 'Posters help but don\'t physically prevent it.',
              C: 'Wi-Fi security doesn\'t stop tailgating.',
            },
          },
          {
            id: 'c1-5.2-c', type: 'single',
            stem: 'Why should network closets be locked even if every device has strong passwords?',
            options: ['Physical access allows console access and password recovery', 'It is required for PoE', 'Locks improve cooling', 'Passwords don\'t work on switches'],
            answer: 'A',
            explanation: 'With physical access, an attacker can use the console and recovery procedures, or simply unplug or steal equipment.',
            whyWrong: {
              B: 'PoE has nothing to do with locks.',
              C: 'Locks don\'t affect cooling.',
              D: 'Passwords work, but physical access gets around them.',
            },
          },
          {
            id: 'c1-5.2-d', type: 'single',
            stem: 'What separates training from awareness in a security program?',
            options: ['Training is formal, often role-specific teaching; awareness is ongoing reminders for everyone', 'Training is only about physical security', 'Awareness is only for IT staff', 'They are the same thing'],
            answer: 'A',
            explanation: 'Training builds specific skills; awareness keeps security in mind day to day.',
            whyWrong: {
              B: 'Training covers whatever a role needs.',
              C: 'Awareness is for all users.',
              D: 'They have different goals and audiences.',
            },
          },
          {
            id: 'c1-5.2-e', type: 'pbq', kind: 'match',
            stem: 'Match each measure to the program element it belongs to.',
            items: ['Monthly phishing simulation', 'Incident-handling course for the help desk', 'Badge reader on the data center door', 'Locked rack for core switches', 'Posters about reporting lost badges'],
            choices: ['User awareness', 'Training', 'Physical access control'],
            answer: ['User awareness', 'Training', 'Physical access control', 'Physical access control', 'User awareness'],
            explanation: 'Awareness reaches everyone informally, training builds role skills, and physical controls protect places and devices.',
          },
        ],
      },

      '5.3': {
        from: [from('4.1', ['Local accounts'], ['c2-4.1-c'])],
        notes: [
          {
            title: 'Line passwords and the enable secret',
            list: [
              '**Console**: `line console 0`, `password <password>`, `login`. Without `login`, the password is never asked for.',
              '**VTY**: the same on `line vty 0 15`, or better, `login local` with usernames.',
              '**enable secret** protects privileged EXEC and is hashed. The old `enable password` is stored weakly; if both exist, the **secret** is used.',
              '`service password-encryption` hides the remaining plain-text passwords as **type 7**, which only stops someone reading them over your shoulder; it is easily reversed.',
              '`security passwords min-length 10` sets a minimum length. `login block-for 120 attempts 3 within 60` blocks logins for 2 minutes after 3 failures in a minute.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.3-a', type: 'single',
            stem: 'A console line has `password <password>` but nobody is asked for it when they connect. What is missing?',
            options: ['transport input ssh', 'The login command on the line', 'service password-encryption', 'enable secret'],
            answer: 'B',
            explanation: '`login` tells the line to check the configured password.',
            whyWrong: {
              A: 'Console lines don\'t use transport input.',
              C: 'That only hides passwords in the config.',
              D: 'That protects privileged mode, not the console login.',
            },
          },
          {
            id: 'c1-5.3-b', type: 'single',
            stem: 'A router has both `enable password` and `enable secret` configured with different values. Which one works?',
            options: ['Neither, until one is removed', 'Either', 'The enable secret', 'The enable password'],
            answer: 'C',
            explanation: 'IOS uses the secret when both are set.',
            whyWrong: {
              A: 'Both can be configured; the secret takes precedence.',
              B: 'Only the secret is accepted.',
              D: 'The weaker password is ignored when a secret exists.',
            },
          },
          {
            id: 'c1-5.3-c', type: 'single',
            stem: 'Which command slows down password-guessing against a router\'s VTY lines?',
            options: ['no ip domain-lookup', 'exec-timeout 0 0', 'service password-encryption', 'login block-for 120 attempts 3 within 60'],
            answer: 'D',
            explanation: 'It blocks logins for a period after repeated failures.',
            whyWrong: {
              A: 'That stops DNS lookups of typos.',
              B: 'That disables idle timeouts, which weakens security.',
              C: 'That hides passwords in the config.',
            },
          },
          {
            id: 'c1-5.3-d', type: 'pbq', kind: 'match',
            stem: 'Match each command to what it does.',
            items: ['enable secret <password>', 'service password-encryption', 'login (on a line)', 'login local (on a line)', 'security passwords min-length 10'],
            choices: ['Hashed password for privileged EXEC', 'Hides plain-text passwords as type 7', 'Checks the line password', 'Checks local usernames', 'Sets the minimum password length'],
            answer: ['Hashed password for privileged EXEC', 'Hides plain-text passwords as type 7', 'Checks the line password', 'Checks local usernames', 'Sets the minimum password length'],
            explanation: 'These are the IOS commands for local password control.',
          },
        ],
      },

      '5.4': {
        notes: [
          {
            title: 'Password policy',
            list: [
              '**Management**: unique passwords per system, kept in a password manager; no sharing; change them when there\'s a sign of compromise, and on staff departure for shared accounts.',
              '**Complexity and length**: length matters most. Current guidance (NIST SP 800-63B) favours long passphrases and screening new passwords against breached-password lists over forced periodic changes and composition rules.',
              'Lockouts or delays after repeated failures slow guessing attacks.',
            ],
          },
          {
            title: 'Alternatives and additions',
            list: [
              '**Multifactor authentication (MFA)** combines factors from different categories: **something you know** (password, PIN), **something you have** (phone app, hardware key, smart card) and **something you are** (biometric). Two passwords are still one factor.',
              '**Certificates**: a device or user proves identity with a private key and a certificate signed by a trusted CA. Used in 802.1X (EAP-TLS) and VPNs. See [PKI and certificates](#pki-certificates).',
              '**Biometrics**: fingerprint, face, iris. Convenient, but can\'t be changed if compromised. A **false acceptance** lets the wrong person in; a **false rejection** locks the right person out.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.4-a', type: 'single',
            stem: 'Which login is multifactor authentication?',
            options: ['A username plus a password', 'A password plus a code from an authenticator app on the user\'s phone', 'Two different passwords', 'A password plus a PIN'],
            answer: 'B',
            explanation: 'Something you know plus something you have.',
            whyWrong: {
              A: 'A username isn\'t a secret factor.',
              C: 'Still one factor.',
              D: 'Both are something you know.',
            },
          },
          {
            id: 'c1-5.4-b', type: 'single',
            stem: 'Network devices should authenticate to the wired network with no shared secret to steal. Which method fits?',
            options: ['Certificates with 802.1X EAP-TLS', 'MAC address filtering', 'A shared PSK', 'Telnet passwords'],
            answer: 'A',
            explanation: 'Each device proves identity with its own private key and certificate.',
            whyWrong: {
              B: 'MAC addresses are easily spoofed.',
              C: 'A PSK is a shared secret.',
              D: 'Telnet is clear text and not network access control.',
            },
          },
          {
            id: 'c1-5.4-c', type: 'single',
            stem: 'Which password policy change does current NIST guidance support?',
            options: ['Limiting passwords to 8 characters', 'Forcing every password to change every 30 days', 'Requiring passwords to be written down', 'Allowing long passphrases and checking new passwords against breached lists'],
            answer: 'D',
            explanation: 'Length and screening against known-breached passwords beat frequent forced changes.',
            whyWrong: {
              A: 'Longer is stronger.',
              B: 'Forced periodic changes lead to weak, predictable passwords.',
              C: 'A password manager is the secure way to keep them.',
            },
          },
          {
            id: 'c1-5.4-d', type: 'single',
            stem: 'A fingerprint reader occasionally lets an unauthorized person in. What is that error called?',
            options: ['Crossover', 'False rejection', 'False acceptance', 'Tailgating'],
            answer: 'C',
            explanation: 'Accepting the wrong person is a false acceptance; refusing the right one is a false rejection.',
            whyWrong: {
              A: 'The crossover rate is where the two error rates meet.',
              B: 'That would be locking out an authorized user.',
              D: 'Tailgating is following someone through a door.',
            },
          },
          {
            id: 'c1-5.4-e', type: 'pbq', kind: 'match',
            stem: 'Match each item to its authentication factor.',
            items: ['Password', 'Hardware security key', 'Fingerprint', 'PIN', 'Smart card', 'Face recognition'],
            choices: ['Something you know', 'Something you have', 'Something you are'],
            answer: ['Something you know', 'Something you have', 'Something you are', 'Something you know', 'Something you have', 'Something you are'],
            explanation: 'MFA needs factors from at least two of these categories.',
          },
        ],
      },

      '5.5': {
        from: [from('4.5', true, true)],
      },

      '5.6': {
        from: [from('4.6', true, true)],
      },

      '5.7': {
        from: [from('4.7', ['DHCP snooping', 'Dynamic ARP inspection', 'Port security', 'Access switch hardening'], ['c2-4.7-a', 'c2-4.7-b', 'c2-4.7-c'])],
        questions: [
          {
            id: 'c1-5.7-a', type: 'single',
            stem: 'An engineer wants port security to learn each desk\'s current PC MAC and keep it in the configuration without typing it. Which command?',
            options: ['switchport port-security mac-address sticky', 'ip dhcp snooping trust', 'switchport port-security maximum 1', 'switchport port-security violation protect'],
            answer: 'A',
            explanation: 'Sticky learning adds the learned MACs to the running config.',
            whyWrong: {
              B: 'That\'s a DHCP snooping setting.',
              C: 'That sets how many MACs are allowed, not how they\'re recorded.',
              D: 'That sets what happens on a violation.',
            },
          },
          {
            id: 'c1-5.7-b', type: 'pbq', kind: 'match',
            stem: 'Match each port security violation mode to its behaviour.',
            items: ['shutdown', 'restrict', 'protect'],
            choices: ['Err-disables the port', 'Drops the traffic, logs and counts the violation', 'Drops the traffic silently'],
            answer: ['Err-disables the port', 'Drops the traffic, logs and counts the violation', 'Drops the traffic silently'],
            explanation: 'Shutdown is the default and the strictest; protect gives no notice at all.',
          },
        ],
      },

      '5.8': {
        from: [from('4.1', ['A device as an AAA client', 'A router using TACACS+ with a local fallback'], ['c2-4.1-a', 'c2-4.1-b', 'c2-4.1-e'])],
        notes: [
          {
            title: 'The three A\'s',
            list: [
              '**Authentication**: who are you? Proving identity with a password, certificate or other factor.',
              '**Authorization**: what may you do? Which commands, networks or VLANs this identity gets.',
              '**Accounting**: what did you do? Records of logins, commands and session times, for auditing and billing.',
              '**802.1X** applies AAA to network access: the **supplicant** (client), the **authenticator** (switch or AP, which blocks the port until authentication succeeds) and the **authentication server** (RADIUS).',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.8-a', type: 'single',
            stem: 'An auditor asks for a record of every command each administrator ran last month. Which part of AAA provides it?',
            options: ['Authorization', 'Auditing mode in SNMP', 'Accounting', 'Authentication'],
            answer: 'C',
            explanation: 'Accounting records what users did.',
            whyWrong: {
              A: 'Authorization decides what they were allowed to do.',
              B: 'SNMP isn\'t part of AAA.',
              D: 'Authentication proves who logged in.',
            },
          },
          {
            id: 'c1-5.8-b', type: 'single',
            stem: 'In 802.1X, which role does the access switch play?',
            options: ['Supplicant', 'Authentication server', 'Certificate authority', 'Authenticator'],
            answer: 'D',
            explanation: 'The switch relays between the client and the RADIUS server and opens the port when access is granted.',
            whyWrong: {
              A: 'The client device is the supplicant.',
              B: 'RADIUS is the authentication server.',
              C: 'A CA issues certificates and isn\'t an 802.1X role.',
            },
          },
        ],
      },

      '5.9': {
        from: [from('1.5', ['Security protocols'], ['c2-1.5-d'])],
        notes: [
          {
            title: 'WPA, WPA2 and WPA3 compared',
            list: [
              '**WPA** was a stopgap after WEP: **TKIP** (based on RC4). Deprecated.',
              '**WPA2** (802.11i) uses **AES-CCMP**. Personal mode\'s PSK handshake can be captured and the passphrase guessed offline, so weak passphrases are at risk.',
              '**WPA3** adds **SAE** for personal networks, **required Protected Management Frames**, and a **192-bit** Enterprise mode with **GCMP-256**. **Enhanced Open (OWE)** encrypts open guest networks without a password.',
              'All three have **Personal** (pre-shared key) and **Enterprise** (802.1X with RADIUS) modes.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.9-a', type: 'single',
            stem: 'Which encryption does WPA2 use?',
            options: ['WEP keys', 'AES-CCMP', 'TKIP with RC4', 'GCMP-256 only'],
            answer: 'B',
            explanation: 'WPA2 requires AES-based CCMP.',
            whyWrong: {
              A: 'WEP is the broken original standard.',
              C: 'That\'s the original WPA.',
              D: 'GCMP-256 is WPA3\'s 192-bit Enterprise mode.',
            },
          },
          {
            id: 'c1-5.9-b', type: 'single',
            stem: 'A café wants its open guest Wi-Fi encrypted without asking customers for a password. Which feature does that?',
            options: ['Enhanced Open (OWE)', 'WPA2-Enterprise', 'WPA2-Personal', 'MAC filtering'],
            answer: 'A',
            explanation: 'OWE gives each client an encrypted connection on an open network.',
            whyWrong: {
              B: 'That needs user accounts and RADIUS.',
              C: 'That needs a passphrase.',
              D: 'MAC filtering doesn\'t encrypt anything.',
            },
          },
          {
            id: 'c1-5.9-c', type: 'single',
            stem: 'What is the difference between WPA2-Personal and WPA2-Enterprise?',
            options: ['Personal is encrypted and Enterprise isn\'t', 'Enterprise uses TKIP', 'They use different frequency bands', 'Personal uses one shared passphrase; Enterprise authenticates each user with 802.1X and RADIUS'],
            answer: 'D',
            explanation: 'Enterprise gives each user their own credentials, so access can be revoked individually.',
            whyWrong: {
              A: 'Both are encrypted.',
              B: 'Both use AES-CCMP.',
              C: 'Security mode doesn\'t affect the band.',
            },
          },
          {
            id: 'c1-5.9-d', type: 'pbq', kind: 'match',
            stem: 'Match each feature to the protocol that introduced it.',
            items: ['TKIP', 'AES-CCMP required', 'SAE', 'Protected Management Frames required', '192-bit mode with GCMP-256'],
            choices: ['WPA', 'WPA2', 'WPA3'],
            answer: ['WPA', 'WPA2', 'WPA3', 'WPA3', 'WPA3'],
            explanation: 'WPA brought TKIP, WPA2 required AES, and WPA3 added SAE, mandatory PMF and the 192-bit mode.',
          },
        ],
      },

      '5.10': {
        notes: [
          {
            title: 'A WPA2 PSK WLAN, step by step',
            list: [
              'These steps follow the AireOS WLC GUI.',
              '**WLANs**: choose **Create New**, then **Go**. Enter the **profile name**, the **SSID** and a **WLAN ID**, and **Apply**.',
              '**General** tab: set **Status** to Enabled and pick the **Interface** (the client VLAN).',
              '**Security > Layer 2**: Layer 2 Security **WPA+WPA2**; tick **WPA2 Policy** with **AES** encryption.',
              '**Authentication Key Management**: tick **PSK** (and untick 802.1X); choose ASCII format and enter the passphrase, **8 to 63** characters.',
              '**Apply**, then save the configuration. Clients join with the SSID and passphrase.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-5.10-a', type: 'single',
            stem: 'On the WLAN\'s Security > Layer 2 page, which Authentication Key Management option makes it a WPA2-Personal network?',
            options: ['CCKM', '802.1X', 'PSK', 'Web Auth'],
            answer: 'C',
            explanation: 'PSK uses a shared passphrase, which is Personal mode.',
            whyWrong: {
              A: 'CCKM is a Cisco fast-roaming key method for 802.1X.',
              B: '802.1X is Enterprise mode.',
              D: 'Web authentication is a layer 3 setting.',
            },
          },
          {
            id: 'c1-5.10-b', type: 'single',
            stem: 'How long can a WPA2 ASCII passphrase be?',
            options: ['4 to 8 characters', '8 to 63 characters', 'Up to 16 characters', 'Exactly 64 characters'],
            answer: 'B',
            explanation: 'ASCII passphrases are 8–63 characters (a raw hex key is 64 hex digits).',
            whyWrong: {
              A: 'Too short to be allowed.',
              C: 'The limit is 63.',
              D: '64 is the hex key format, not ASCII.',
            },
          },
          {
            id: 'c1-5.10-c', type: 'single',
            stem: 'A new WPA2 PSK WLAN was created, but clients can\'t see it. Security settings are correct. What is the likely cause?',
            options: ['AES was selected', 'The QoS profile is Silver', 'The passphrase is too long', 'The WLAN\'s Status wasn\'t set to Enabled on the General tab'],
            answer: 'D',
            explanation: 'A disabled WLAN isn\'t broadcast.',
            whyWrong: {
              A: 'AES is correct for WPA2.',
              B: 'Silver is the normal default.',
              C: 'A wrong passphrase stops joining, not seeing the SSID.',
            },
          },
          {
            id: 'c1-5.10-d', type: 'single',
            stem: 'Which encryption should be ticked under WPA2 Policy?',
            options: ['AES', 'TKIP', 'WEP', 'None'],
            answer: 'A',
            explanation: 'WPA2 uses AES-CCMP; TKIP is legacy and limits clients to slow 802.11a/b/g rates.',
            whyWrong: {
              B: 'TKIP is deprecated.',
              C: 'WEP is broken and not part of WPA2.',
              D: 'WPA2 needs encryption.',
            },
          },
          {
            id: 'c1-5.10-e', type: 'pbq', kind: 'order',
            stem: 'Put the steps to create a WPA2 PSK WLAN on the WLC GUI in order.',
            items: ['WLANs > Create New > Go', 'Enter profile name, SSID and WLAN ID, then Apply', 'General tab: enable the WLAN and choose the interface', 'Security > Layer 2: WPA+WPA2, WPA2 Policy with AES', 'Authentication Key Management: PSK, then enter the passphrase', 'Apply and save the configuration'],
            explanation: 'Create the WLAN, set its general settings, then its security, then apply and save.',
          },
        ],
      },

      // ---------- 6.0 Automation and Programmability ----------

      '6.1': {
        from: [from('5.3', ['Choosing between them'], ['c2-5.3-a', 'c2-5.3-c', 'c2-5.3-d', 'c2-5.3-e'])],
        notes: [
          {
            title: 'What automation changes',
            list: [
              '**Consistency**: the same change is made the same way everywhere, removing typos and forgotten steps.',
              '**Speed and scale**: one engineer can change hundreds of devices in minutes.',
              '**Visibility and compliance**: scripts can check every device against a standard and report drift.',
              'Devices are increasingly managed through **APIs** and structured data (JSON, XML, YAML) described by **data models** (YANG), rather than by scraping CLI output.',
              'The risk: a mistake is also pushed everywhere quickly, so changes are tested and rolled out in stages.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-6.1-a', type: 'single',
            stem: 'Which is the biggest benefit of automating a change across 200 switches instead of typing it on each?',
            options: ['Testing is no longer needed', 'Every switch gets the same change, without manual errors', 'The switches forward traffic faster', 'The switches no longer need passwords'],
            answer: 'B',
            explanation: 'Automation brings consistency and speed.',
            whyWrong: {
              A: 'Automated changes still need testing, since errors spread fast.',
              C: 'Management method doesn\'t change forwarding speed.',
              D: 'Automation still authenticates to devices.',
            },
          },
        ],
      },

      '6.2': {
        from: [from('5.3', ['Five ways to manage a network'], ['c2-5.3-b'])],
        notes: [
          {
            title: 'Planes',
            list: [
              '**Data plane**: forwarding frames and packets, applying ACLs and NAT. Happens on every device.',
              '**Control plane**: deciding how to forward: routing protocols, spanning tree, ARP.',
              '**Management plane**: how admins and tools reach and configure the device: SSH, SNMP, APIs.',
            ],
          },
          {
            title: 'Traditional and controller-based',
            list: [
              '**Traditional**: every device runs its own control plane and is configured one at a time.',
              '**Controller-based (SDN)**: a central **controller** holds the policy and much of the control logic, and programs the devices\' data planes. Admins and apps talk to the controller instead of each device.',
              '**Southbound** interfaces program devices: OpenFlow, NETCONF, RESTCONF, and also SSH and SNMP. **Northbound** interfaces, usually REST APIs, let apps and scripts use the controller.',
              'Benefits: consistent policy, faster provisioning, a network-wide view; the controller itself must be made redundant.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-6.2-a', type: 'single',
            stem: 'Which plane runs OSPF to build the routing table?',
            options: ['Management plane', 'Forwarding plane', 'Control plane', 'Data plane'],
            answer: 'C',
            explanation: 'Routing protocols decide how traffic should be forwarded.',
            whyWrong: {
              A: 'The management plane is admin access.',
              B: '"Forwarding plane" is another name for the data plane.',
              D: 'The data plane forwards packets using the result.',
            },
          },
          {
            id: 'c1-6.2-b', type: 'single',
            stem: 'In controller-based networking, which is an example of a southbound protocol?',
            options: ['NETCONF', 'A REST API used by a ticketing app', 'HTTP between a browser and a web server', 'SMTP'],
            answer: 'A',
            explanation: 'NETCONF lets the controller configure devices.',
            whyWrong: {
              B: 'Apps talking to the controller use the northbound API.',
              C: 'That\'s not controller-to-device communication.',
              D: 'SMTP is email.',
            },
          },
          {
            id: 'c1-6.2-c', type: 'single',
            stem: 'What is the main difference between traditional and controller-based networks?',
            options: ['Traditional networks can\'t use VLANs', 'Controller-based networks don\'t forward packets', 'Controller-based networks centralise policy and control, instead of configuring each device separately', 'Traditional networks have no data plane'],
            answer: 'C',
            explanation: 'The controller holds the policy and programs the devices.',
            whyWrong: {
              A: 'VLANs work in both.',
              B: 'Devices still forward; the controller programs them.',
              D: 'Every network forwards traffic in a data plane.',
            },
          },
          {
            id: 'c1-6.2-d', type: 'pbq', kind: 'match',
            stem: 'Match each item to its plane or interface.',
            items: ['Forwarding a frame out a port', 'Spanning tree electing a root', 'An admin connecting by SSH', 'Controller configuring a switch with NETCONF', 'Script asking the controller for a device list over REST'],
            choices: ['Data plane', 'Control plane', 'Management plane', 'Southbound interface', 'Northbound interface'],
            answer: ['Data plane', 'Control plane', 'Management plane', 'Southbound interface', 'Northbound interface'],
            explanation: 'Planes describe a device\'s jobs; north and south describe a controller\'s interfaces.',
          },
        ],
      },

      '6.3': {
        notes: [
          {
            title: 'Underlay, overlay and fabric',
            list: [
              '**Underlay**: the physical network of switches and links, running a routing protocol so every device can reach every other. Its only job is IP reachability.',
              '**Overlay**: virtual networks built on top of the underlay with tunnels, so endpoints in the same virtual network connect no matter where they physically are.',
              '**Fabric**: the underlay and overlay together, managed as one system.',
              'In **Cisco SD-Access**, the underlay is a routed network (often IS-IS, built automatically), the overlay uses **VXLAN** for the data plane and **LISP** for the control plane (finding where each endpoint is), and **Scalable Group Tags (SGTs)** carry policy. **Catalyst Center** (formerly DNA Center) is the controller.',
              'Fabric roles: **edge nodes** connect endpoints, **border nodes** connect the fabric to other networks, and **control plane nodes** keep the endpoint location database.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-6.3-a', type: 'single',
            stem: 'In an SD-Access fabric, what is the underlay?',
            options: ['The controller software', 'The policy tags', 'The virtual networks users connect to', 'The physical routed network providing IP reachability between devices'],
            answer: 'D',
            explanation: 'The underlay is the physical transport that the overlay rides on.',
            whyWrong: {
              A: 'The controller manages the fabric.',
              B: 'SGTs carry policy in the overlay.',
              C: 'That\'s the overlay.',
            },
          },
          {
            id: 'c1-6.3-b', type: 'single',
            stem: 'Which protocol carries overlay traffic between fabric nodes in SD-Access?',
            options: ['OSPF', 'VXLAN', 'STP', 'CDP'],
            answer: 'B',
            explanation: 'VXLAN encapsulates endpoint traffic in the data plane.',
            whyWrong: {
              A: 'A routing protocol may run in the underlay, not carry the overlay.',
              C: 'Spanning tree isn\'t used to carry fabric traffic.',
              D: 'CDP is discovery.',
            },
          },
          {
            id: 'c1-6.3-c', type: 'single',
            stem: 'Which SD-Access node type connects the fabric to networks outside it, such as the data center or internet?',
            options: ['Control plane node', 'Edge node', 'Access point', 'Border node'],
            answer: 'D',
            explanation: 'Border nodes are the fabric\'s exits.',
            whyWrong: {
              A: 'Control plane nodes track endpoint locations.',
              B: 'Edge nodes connect endpoints.',
              C: 'APs connect wireless clients.',
            },
          },
          {
            id: 'c1-6.3-d', type: 'single',
            stem: 'What does LISP provide in SD-Access?',
            options: ['The control plane that maps where each endpoint is', 'Power to endpoints', 'Encryption of user traffic', 'Spanning tree for the fabric'],
            answer: 'A',
            explanation: 'LISP tracks which edge node each endpoint sits behind.',
            whyWrong: {
              B: 'PoE provides power.',
              C: 'LISP doesn\'t encrypt.',
              D: 'The fabric is routed, not spanning tree based.',
            },
          },
          {
            id: 'c1-6.3-e', type: 'pbq', kind: 'match',
            stem: 'Match each SD-Access element to its role.',
            items: ['Underlay', 'Overlay', 'VXLAN', 'LISP', 'SGT', 'Catalyst Center'],
            choices: ['Physical routed network', 'Virtual networks on top', 'Data plane encapsulation', 'Control plane: endpoint locations', 'Policy group tag', 'The controller'],
            answer: ['Physical routed network', 'Virtual networks on top', 'Data plane encapsulation', 'Control plane: endpoint locations', 'Policy group tag', 'The controller'],
            explanation: 'Together these form a software-defined fabric.',
          },
        ],
      },

      '6.4': {
        from: [from('5.1', ['From chatbot to agent', 'Keeping an agent safe'], ['c2-5.1-a', 'c2-5.1-b', 'c2-5.1-d', 'c2-5.1-f'])],
        notes: [
          {
            title: 'Machine learning in operations',
            list: [
              '**Supervised learning** trains on labelled examples, such as traffic marked normal or malicious, then classifies new data.',
              '**Unsupervised learning** finds patterns in unlabelled data, such as a device\'s normal baseline, and flags what doesn\'t fit.',
              'Network uses: anomaly detection, baselining, capacity forecasting, and AI-driven assurance in platforms such as Catalyst Center and Meraki that suggest likely causes of problems.',
            ],
          },
        ],
        questions: [
          {
            id: 'c1-6.4-a', type: 'single',
            stem: 'A tool learns each switch\'s normal traffic pattern with no labelled examples, then alerts when one behaves unusually. What kind of machine learning is this?',
            options: ['Rule-based filtering', 'Generative AI', 'Unsupervised learning', 'Supervised learning'],
            answer: 'C',
            explanation: 'Finding a baseline and outliers in unlabelled data is unsupervised.',
            whyWrong: {
              A: 'Fixed rules aren\'t learned from data.',
              B: 'Nothing is being generated.',
              D: 'Supervised learning needs labelled examples.',
            },
          },
        ],
      },

      '6.5': {
        notes: [
          {
            title: 'REST in one page',
            list: [
              'A REST API is reached over **HTTP(S)** at a **URI**, such as `https://controller.example.com/api/v1/devices`. It is **stateless**: each request carries everything needed, including authentication.',
              '**CRUD to HTTP verbs**: **Create = POST**, **Read = GET**, **Update = PUT** (replace) or **PATCH** (change part), **Delete = DELETE**.',
              '**Status codes**: **200** OK, **201** Created, **204** No Content, **400** Bad Request, **401** Unauthorized (not authenticated), **403** Forbidden (authenticated but not allowed), **404** Not Found, **500** Internal Server Error.',
              '**Authentication**: **basic** (username and password, base64-encoded, so only over HTTPS), an **API key**, or a **bearer token** (often from OAuth) in the Authorization header.',
              '**Data encoding**: usually **JSON**; also XML and YAML.',
            ],
          },
          {
            title: 'A request and its answer',
            block: {
              type: 'code',
              title: 'Reading the device list with a token',
              text: '$ curl -s -H "Authorization: Bearer <token>" \\\n    https://controller.example.com/api/v1/devices\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{"devices": [{"hostname": "a1", "ip": "192.0.2.11", "reachable": true}]}',
            },
          },
        ],
        questions: [
          {
            id: 'c1-6.5-a', type: 'single',
            stem: 'Which HTTP verb creates a new object through a REST API?',
            options: ['GET', 'POST', 'HEAD', 'DELETE'],
            answer: 'B',
            explanation: 'Create maps to POST.',
            whyWrong: {
              A: 'GET reads.',
              C: 'HEAD reads only the headers.',
              D: 'DELETE removes.',
            },
          },
          {
            id: 'c1-6.5-b', type: 'single',
            stem: 'A script gets **401** from a controller\'s API. What does that mean?',
            options: ['The server crashed', 'The object doesn\'t exist', 'The request succeeded', 'The request wasn\'t authenticated, such as a missing or expired token'],
            answer: 'D',
            explanation: '401 Unauthorized means the credentials were missing or not accepted.',
            whyWrong: {
              A: 'That\'s 500.',
              B: 'That\'s 404.',
              C: 'Success is in the 200s.',
            },
          },
          {
            id: 'c1-6.5-c', type: 'single',
            stem: 'What does "stateless" mean for a REST API?',
            options: ['The API can\'t change any data', 'Each request carries everything needed; the server keeps no session between requests', 'Responses are never cached', 'The API works without a network'],
            answer: 'B',
            explanation: 'That\'s why every request includes its authentication.',
            whyWrong: {
              A: 'REST APIs create, update and delete data.',
              C: 'Responses can be cached.',
              D: 'It\'s accessed over HTTP.',
            },
          },
          {
            id: 'c1-6.5-d', type: 'single',
            stem: 'Why must basic authentication only be used over HTTPS?',
            options: ['Base64 encoding is not encryption, so the credentials could be read', 'HTTP doesn\'t support headers', 'Basic authentication needs port 443 to work', 'Basic authentication is a type of certificate'],
            answer: 'A',
            explanation: 'Base64 is trivially decoded; TLS protects it in transit.',
            whyWrong: {
              B: 'HTTP supports headers.',
              C: 'It works over HTTP too, which is the problem.',
              D: 'It sends a username and password.',
            },
          },
          {
            id: 'c1-6.5-e', type: 'pbq', kind: 'match',
            stem: 'Match each CRUD operation to its HTTP verb.',
            items: ['Create', 'Read', 'Update (replace)', 'Update (partial)', 'Delete'],
            choices: ['POST', 'GET', 'PUT', 'PATCH', 'DELETE'],
            answer: ['POST', 'GET', 'PUT', 'PATCH', 'DELETE'],
            explanation: 'These are the standard REST mappings.',
          },
        ],
      },

      '6.6': {
        from: [from('5.5', true, ['c2-5.5-a', 'c2-5.5-c', 'c2-5.5-d', 'c2-5.5-f'])],
        questions: [
          {
            id: 'c1-6.6-a', type: 'single',
            stem: 'Which tool describes the desired end state declaratively and records what it built in a state file?',
            options: ['Telnet', 'Ansible ad-hoc commands', 'Terraform', 'SNMP'],
            answer: 'C',
            explanation: 'Terraform compares the desired state to its state file and plans the changes.',
            whyWrong: {
              A: 'Telnet is manual remote access.',
              B: 'Ad-hoc Ansible commands run one-off tasks with no state file.',
              D: 'SNMP monitors devices.',
            },
          },
        ],
      },

      '6.7': {
        notes: [
          {
            title: 'JSON rules',
            list: [
              'An **object** is wrapped in **curly braces** `{ }` and holds **key: value** pairs separated by commas.',
              '**Keys** are strings in **double quotes**.',
              '**Values** can be a string (double quotes), a number, **true** or **false**, **null**, an **array** in square brackets `[ ]`, or another object.',
              'No comments, no trailing comma after the last item, and single quotes aren\'t allowed.',
            ],
          },
          {
            title: 'An example',
            block: {
              type: 'code',
              title: 'One interface as JSON',
              text: '{\n  "name": "GigabitEthernet1/0/1",\n  "enabled": true,\n  "mtu": 1500,\n  "description": null,\n  "ipv4": {\n    "address": "192.0.2.1",\n    "prefix_length": 24\n  },\n  "vlans": [10, 20, 30]\n}',
            },
          },
        ],
        questions: [
          {
            id: 'c1-6.7-a', type: 'single',
            stem: 'In the JSON example, what type is the value of "vlans"?',
            options: ['An object', 'An array', 'A boolean', 'A string'],
            answer: 'B',
            explanation: 'Square brackets hold an array.',
            whyWrong: {
              A: 'Objects use curly braces, like "ipv4".',
              C: 'Booleans are true or false.',
              D: 'Strings are in double quotes.',
            },
          },
          {
            id: 'c1-6.7-b', type: 'single',
            stem: 'Which is valid JSON?',
            options: ['{"hostname": "a1", "ports": 48}', '{\'hostname\': \'a1\'}', '{"hostname": "a1",}', '{hostname: "a1"}'],
            answer: 'A',
            explanation: 'Keys and strings use double quotes, and there\'s no trailing comma.',
            whyWrong: {
              B: 'Single quotes aren\'t allowed.',
              C: 'Trailing commas aren\'t allowed.',
              D: 'Keys must be quoted.',
            },
          },
          {
            id: 'c1-6.7-c', type: 'single',
            stem: 'In the example, what type is the value of "ipv4"?',
            options: ['null', 'A number', 'An object', 'An array'],
            answer: 'C',
            explanation: 'Curly braces with key/value pairs make an object nested in the outer one.',
            whyWrong: {
              A: '"description" is the null value.',
              B: 'It contains keys and values, not a single number.',
              D: 'Arrays use square brackets.',
            },
          },
          {
            id: 'c1-6.7-d', type: 'single',
            stem: 'How is the boolean "true" written in JSON?',
            options: ['True', '"true"', 'TRUE', 'true'],
            answer: 'D',
            explanation: 'Booleans are lower-case and unquoted.',
            whyWrong: {
              A: 'JSON is case-sensitive; True isn\'t valid.',
              B: 'Quoted, it becomes a string.',
              C: 'Upper case isn\'t valid either.',
            },
          },
          {
            id: 'c1-6.7-e', type: 'pbq', kind: 'match',
            stem: 'Match each value from the example to its JSON type.',
            items: ['"GigabitEthernet1/0/1"', 'true', '1500', 'null', '[10, 20, 30]', '{"address": "192.0.2.1", "prefix_length": 24}'],
            choices: ['String', 'Boolean', 'Number', 'Null', 'Array', 'Object'],
            answer: ['String', 'Boolean', 'Number', 'Null', 'Array', 'Object'],
            explanation: 'These are JSON\'s value types.',
          },
        ],
      },
    },
  });
})();
