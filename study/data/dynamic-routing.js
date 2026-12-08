// study/data/dynamic-routing.js
// Topic 5.7: dynamic routing, comparing OSPF (inside an organisation) with BGP (between organisations).
// Learn mode is a 'scene' with two autonomous systems; Practice has a speed sort: OSPF, BGP or either?
(function () {
  'use strict';

  const SCENE = {
    title: 'A company network running OSPF inside, connected by BGP to two internet providers',
    size: [1040, 560],
    zones: [
      { id: 'as1', x: 300, y: 290, r: 250, color: 'blue', label: 'AS 65001 · company · OSPF area 0' },
      { id: 'isp1', x: 880, y: 140, r: 120, color: 'violet', label: 'AS 64500 · ISP A' },
      { id: 'isp2', x: 880, y: 430, r: 120, color: 'amber', label: 'AS 64511 · ISP B' },
    ],
    devices: [
      { id: 'a1', type: 'router', x: 160, y: 180, name: 'A1', role: 'Internal router: OSPF only.' },
      { id: 'a2', type: 'router', x: 160, y: 400, name: 'A2', role: 'Internal router: OSPF only.' },
      { id: 'a3', type: 'router', x: 330, y: 290, name: 'A3', role: 'Internal router: OSPF only.' },
      { id: 'edge', type: 'router', x: 520, y: 290, name: 'Edge', role: 'Runs OSPF inside and eBGP with both ISPs.' },
      { id: 'ispa', type: 'router', x: 880, y: 140, name: 'ISP A', ip: 'AS 64500' },
      { id: 'ispb', type: 'router', x: 880, y: 430, name: 'ISP B', ip: 'AS 64511' },
    ],
    links: [
      { from: 'a1', to: 'a3' }, { from: 'a2', to: 'a3' }, { from: 'a1', to: 'a2' }, { from: 'a3', to: 'edge' },
      { from: 'edge', to: 'ispa' }, { from: 'edge', to: 'ispb' },
    ],
    labels: [
      { id: 'hello', type: 'tag', x: 250, y: 120, text: 'Hello → 224.0.0.5', color: 'blue', hidden: true },
      { id: 'lsa', type: 'code', x: 250, y: 510, text: 'every router builds the same map (LSDB) → SPF', hidden: true },
      { id: 'cost', type: 'tag', near: 'a3', dx: 95, dy: -30, text: 'cost 1 (10 Gbps)', hidden: true },
      { id: 'tcp', type: 'tag', x: 720, y: 290, text: 'eBGP · TCP 179', color: 'violet', hidden: true },
      { id: 'path', type: 'code', x: 720, y: 60, text: '203.0.113.0/24 AS path: 64500 64496', color: 'violet', hidden: true },
      { id: 'path2', type: 'code', x: 720, y: 520, text: '203.0.113.0/24 AS path: 64511 64499 64496', color: 'amber', hidden: true },
      { id: 'def', type: 'code', near: 'edge', dy: 110, text: 'default route into OSPF', hidden: true },
    ],
    focus: ['a1', 'a2', 'a3', 'edge', 'ispa', 'ispb'],
  };

  // Facts for the speed sort: does it describe OSPF, BGP, or either?
  const FACTS = [
    { id: 'f-ls', name: 'Link-state protocol', hint: 'every router has a full map of the area', answer: 'OSPF', explain: 'OSPF is link-state: routers share link details and each runs SPF on the same map.' },
    { id: 'f-cost', name: 'Metric is cost', hint: 'worked out from interface bandwidth', answer: 'OSPF', explain: 'OSPF cost = reference bandwidth ÷ interface bandwidth.' },
    { id: 'f-area', name: 'Areas, with area 0 as the backbone', hint: 'splits a big network up', answer: 'OSPF', explain: 'OSPF areas limit how far link-state updates travel; every area connects to area 0.' },
    { id: 'f-110', name: 'AD 110', hint: 'Cisco default', answer: 'OSPF', explain: 'OSPF\'s administrative distance is 110.' },
    { id: 'f-spf', name: 'Dijkstra\'s SPF algorithm', hint: 'shortest path first', answer: 'OSPF', explain: 'OSPF runs Dijkstra\'s shortest path first algorithm.' },
    { id: 'f-mc', name: 'Hellos to 224.0.0.5', hint: 'finds neighbours automatically', answer: 'OSPF', explain: 'OSPF discovers neighbours with hellos to multicast 224.0.0.5 (all OSPF routers).' },
    { id: 'f-89', name: 'IP protocol 89', hint: 'sits directly on IP', answer: 'OSPF', explain: 'OSPF has its own IP protocol number, 89; it doesn\'t use TCP or UDP.' },
    { id: 'f-igp', name: 'Interior gateway protocol', hint: 'inside one organisation', answer: 'OSPF', explain: 'OSPF is an IGP, used within one autonomous system.' },
    { id: 'f-pv', name: 'Path-vector protocol', hint: 'routes carry the list of ASes they crossed', answer: 'BGP', explain: 'BGP is path-vector: each route carries its AS path.' },
    { id: 'f-179', name: 'TCP port 179', hint: 'reliable sessions between peers', answer: 'BGP', explain: 'BGP peers talk over a TCP session on port 179.' },
    { id: 'f-inet', name: 'Routes the internet', hint: 'between ISPs and large organisations', answer: 'BGP', explain: 'BGP connects autonomous systems: it\'s the routing protocol of the internet.' },
    { id: 'f-attr', name: 'Chooses by path attributes', hint: 'like AS path length and local preference', answer: 'BGP', explain: 'BGP picks paths by attributes and policy, not a simple metric.' },
    { id: 'f-20', name: 'AD 20 (external), 200 (internal)', hint: 'Cisco defaults', answer: 'BGP', explain: 'eBGP is 20 and iBGP is 200.' },
    { id: 'f-egp', name: 'Exterior gateway protocol', hint: 'between organisations', answer: 'BGP', explain: 'BGP is the EGP in use today.' },
    { id: 'f-peers', name: 'Neighbours configured by hand', hint: 'each peer is typed in', answer: 'BGP', explain: 'BGP neighbours are configured explicitly; OSPF finds its own.' },
    { id: 'f-asn', name: 'Uses autonomous system numbers', hint: 'like AS 64500', answer: 'BGP', explain: 'BGP identifies every network by its ASN.' },
    { id: 'f-dyn', name: 'Dynamic routing protocol', hint: 'learns routes automatically', answer: 'Either', explain: 'Both learn and share routes automatically.' },
    { id: 'f-cidr', name: 'Supports CIDR and VLSM', hint: 'classless', answer: 'Either', explain: 'Both send the prefix length with every route.' },
    { id: 'f-open', name: 'Open standard', hint: 'any vendor', answer: 'Either', explain: 'Both are open standards (unlike EIGRP, which started as Cisco-only).' },
    { id: 'f-v6', name: 'Can carry IPv6 routes', hint: 'with the right version or extension', answer: 'Either', explain: 'OSPFv3 and Multiprotocol BGP both carry IPv6.' },
  ];

  StudyData.add({
    id: 'dynamic-routing',
    name: 'Dynamic Routing: OSPF & BGP',

    terms: [
      { term: 'Dynamic routing', def: 'Routers share routes with each other automatically and adapt when links change.' },
      { term: 'Autonomous system (AS)', def: 'A network under one administration, identified on the internet by an AS number.' },
      { term: 'IGP', def: 'Interior gateway protocol: routing inside one AS. OSPF, EIGRP, RIP, IS-IS.' },
      { term: 'EGP', def: 'Exterior gateway protocol: routing between autonomous systems. Today that means BGP.' },
      { term: 'OSPF', def: 'Open Shortest Path First: a link-state IGP using cost as its metric. AD 110.' },
      { term: 'BGP', def: 'Border Gateway Protocol: a path-vector EGP that routes the internet. TCP 179. AD 20 (eBGP) / 200 (iBGP).' },
      { term: 'Link-state', def: 'Each router learns the whole topology and works out its own best paths (OSPF, IS-IS).' },
      { term: 'Distance-vector', def: 'Each router only learns distances and directions from its neighbours (RIP; EIGRP is an advanced one).' },
      { term: 'Path-vector', def: 'Routes carry the list of ASes they have crossed, which also prevents loops (BGP).' },
      { term: 'Area 0', def: 'OSPF\'s backbone area. Every other area must connect to it.' },
      { term: 'LSA', def: 'Link-state advertisement: what OSPF routers flood to describe their links.' },
      { term: 'Convergence', def: 'The point where every router agrees on the network again after a change. Faster is better.' },
      { term: 'eBGP / iBGP', def: 'BGP between different ASes (external) / within the same AS (internal).' },
      { term: 'AS path', def: 'The list of AS numbers a BGP route has passed through. Shorter is preferred by default.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'One company, two internet providers. Press Play to see OSPF at work inside the company and BGP between the networks.',
      steps: [
        {
          caption: 'Inside the company, routers run **OSPF**, an **interior gateway protocol**. They find each other by sending **hellos** to multicast 224.0.0.5.',
          focus: ['a1', 'a2', 'a3', 'edge', 'a1-a3', 'a2-a3', 'a1-a2', 'a3-edge', 'hello'], labels: ['hello'],
          packet: { path: ['a1', 'a3', 'edge'], label: 'hello', color: 'blue' },
        },
        {
          caption: 'OSPF is **link-state**: each router floods **LSAs** describing its links, so every router in the area builds the **same map** and runs **SPF** (Dijkstra) on it to find its own best paths.',
          focus: ['a1', 'a2', 'a3', 'edge', 'a1-a3', 'a2-a3', 'a1-a2', 'a3-edge', 'lsa'], labels: ['lsa'],
        },
        {
          caption: 'OSPF\'s metric is **cost**, based on bandwidth: faster links cost less. If a link fails, routers flood the change and **converge** within seconds.',
          focus: ['a3', 'edge', 'a3-edge', 'cost'], labels: ['cost', 'lsa'],
        },
        {
          caption: 'Between organisations, the **Edge** router runs **BGP** with both ISPs. BGP peers are configured by hand and talk over **TCP port 179**. Between different ASes it\'s **eBGP** (AD 20).',
          focus: ['edge', 'ispa', 'ispb', 'edge-ispa', 'edge-ispb', 'tcp'], labels: ['tcp'],
        },
        {
          caption: 'BGP is **path-vector**: each route carries its **AS path**. Both ISPs can reach 203.0.113.0/24; by default BGP prefers the **shorter AS path**, here through ISP A. Admins can override this with policy.',
          focus: ['edge', 'ispa', 'ispb', 'edge-ispa', 'path', 'path2'], labels: ['tcp', 'path', 'path2'],
          packet: { path: ['ispa', 'edge'], label: '203.0.113.0/24', color: 'violet' },
        },
        {
          caption: 'Internal routers don\'t need the whole internet table (over 900,000 routes). The Edge router just advertises a **default route into OSPF**.',
          focus: ['edge', 'a3', 'a1', 'a2', 'a3-edge', 'a1-a3', 'a2-a3', 'def'], labels: ['def'],
          packet: { path: ['edge', 'a3', 'a1'], label: '0.0.0.0/0', color: 'blue' },
        },
      ],
      notes: [
        {
          title: 'OSPF and BGP side by side',
          block: {
            type: 'table', caption: 'OSPF compared with BGP', noun: 'features', search: false,
            columns: [{ key: 'f', label: 'Feature' }, { key: 'o', label: 'OSPF' }, { key: 'b', label: 'BGP' }],
            rows: [
              { id: 'scope', f: 'Used', o: 'Inside one organisation (IGP)', b: 'Between organisations, the internet (EGP)' },
              { id: 'type', f: 'Type', o: 'Link-state', b: 'Path-vector' },
              { id: 'alg', f: 'How it picks paths', o: 'SPF (Dijkstra) on cost', b: 'Path attributes and policy (AS path, local preference…)' },
              { id: 'metric', f: 'Metric', o: 'Cost, from bandwidth', b: 'No single metric: attributes' },
              { id: 'ad', f: 'Cisco AD', o: '110', b: '20 eBGP · 200 iBGP' },
              { id: 'transport', f: 'Runs over', o: 'IP protocol 89, multicast 224.0.0.5 / 224.0.0.6', b: 'TCP port 179' },
              { id: 'neighbors', f: 'Neighbours', o: 'Found automatically with hellos', b: 'Configured by hand' },
              { id: 'scale', f: 'Scale', o: 'Hundreds of routers, split into areas (area 0 is the backbone)', b: 'The whole internet: over 900,000 IPv4 routes' },
              { id: 'speed', f: 'Convergence', o: 'Fast (seconds)', b: 'Slower, by design: stability first' },
            ],
          },
        },
        {
          title: 'The other protocols you\'ll see',
          list: [
            '**RIP**: distance-vector, metric is **hop count** (max 15; 16 = unreachable), AD 120. Old and slow; small networks only. RIPv2 supports CIDR.',
            '**EIGRP**: Cisco\'s advanced distance-vector (sometimes called hybrid) protocol, metric from **bandwidth and delay**, AD 90, fast convergence.',
            '**IS-IS**: link-state like OSPF, AD 115, mostly in service providers.',
          ],
        },
        {
          title: 'Static or dynamic?',
          list: [
            '**Static**: small, simple or stub networks; full control; no overhead. Doesn\'t adapt.',
            '**Dynamic**: larger networks with several paths. Adapts to failures automatically, at the cost of some bandwidth, CPU and complexity.',
            'Most networks mix both: a dynamic protocol inside, static or BGP default routes at the edge.',
          ],
        },
      ],
      caveats: [
        'The internet routing table size changes all the time; "over 900,000 IPv4 routes" was true in 2024–2025 and keeps growing.',
        'AS numbers 64496–64511 are reserved for documentation, and 64512–65534 for private use, which is why they\'re used here.',
        'Real BGP path selection has many steps before AS path length (weight and local preference come first on Cisco). Network+ only expects the idea.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'OSPF or BGP?', type: 'sort', intro: 'Does each fact describe OSPF, BGP, or either? 10 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: FACTS,
      deck: 'terms',
      complete: { quiz: 80 },
      sort: {
        rounds: 10,
        mix: 'even',
        noun: 'facts',
        question: 'OSPF, BGP or either?',
        options: ['OSPF', 'BGP', 'Either'],
        name: (row) => row.name,
        hint: (row) => row.hint,
        answer: (row) => row.answer,
        explain: (row) => row.explain,
      },
      quiz: [
        {
          q: 'Which routing protocol connects different organisations\' networks across the internet?',
          choices: ['BGP', 'OSPF', 'RIP', 'EIGRP'], answer: 0,
          explain: 'BGP is the exterior gateway protocol that routes between autonomous systems.',
        },
        {
          q: 'Which type of protocol is OSPF?',
          choices: ['Link-state', 'Distance-vector', 'Path-vector', 'Hybrid'], answer: 0,
          explain: 'OSPF routers share link-state information and each builds a full map.',
        },
        {
          q: 'Which port does BGP use?',
          choices: ['TCP 179', 'UDP 520', 'TCP 89', 'UDP 179'], answer: 0,
          explain: 'BGP runs over TCP port 179. UDP 520 is RIP; 89 is OSPF\'s IP protocol number, not a port.',
        },
        {
          q: 'What is OSPF\'s metric?',
          choices: ['Cost, based on bandwidth', 'Hop count', 'AS path length', 'Delay only'], answer: 0,
          explain: 'OSPF cost is worked out from interface bandwidth: faster links cost less.',
        },
        {
          q: 'In OSPF, what is area 0?',
          choices: ['The backbone area every other area connects to', 'An area with no routers', 'The area for default routes only', 'The area for the internet'], answer: 0,
          explain: 'Area 0 is the backbone. Other areas connect to it so routes can pass between them.',
        },
        {
          q: 'What does BGP prefer by default when two routes to a network have different AS path lengths (all else equal)?',
          choices: ['The shorter AS path', 'The longer AS path', 'The lower OSPF cost', 'The route learned first'], answer: 0,
          explain: 'Fewer autonomous systems to cross is preferred. Admins often override it with policy.',
        },
        {
          q: 'Which is an advantage of dynamic routing over static routing?',
          choices: ['It adapts to link failures automatically', 'It uses no bandwidth', 'It\'s more predictable', 'It needs no CPU'], answer: 0,
          explain: 'Routers detect the change and recalculate. Static routes stay as typed.',
        },
        {
          q: 'What is an autonomous system?',
          choices: ['A network under one administration with its own routing policy', 'A router that needs no configuration', 'A single subnet', 'A type of routing loop'], answer: 0,
          explain: 'An AS is one organisation\'s network, identified on the internet by its AS number.',
        },
        {
          q: 'An organisation connects to two ISPs and wants to control which path traffic takes. Which protocol does it need with the ISPs?',
          choices: ['BGP', 'OSPF', 'RIP', 'STP'], answer: 0,
          explain: 'Multihoming to several ISPs is done with BGP. STP isn\'t a routing protocol at all.',
        },
        {
          q: 'How do OSPF routers find their neighbours?',
          choices: ['They send hello packets to multicast 224.0.0.5', 'An admin lists each one by hand', 'They ask a DHCP server', 'They use ARP broadcasts'], answer: 0,
          explain: 'OSPF discovers neighbours automatically with hellos. BGP neighbours are configured by hand.',
        },
        {
          q: 'Which protocol uses hop count as its metric, with 16 meaning unreachable?',
          choices: ['RIP', 'OSPF', 'BGP', 'EIGRP'], answer: 0,
          explain: 'RIP\'s maximum is 15 hops, which is why it only suits small networks.',
        },
      ],
    },
  });
})();
