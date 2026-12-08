// study/data/admin-distance.js
// Topic 5.4: administrative distance and metrics. Learn mode is a 'scene': R1 hears about the same
// network from OSPF and from a floating static route, and the link fails. Practice has two terminal
// challenges (practice.terminal) where the visitor sets up a floating static route themselves.
(function () {
  'use strict';

  // ---------- The network: two paths from R1 to the server LAN ----------
  // R1–R2 is the main link, running OSPF. R1–R3–R2 is a backup path, for a floating static route.
  const network = (r1Routes) => ({
    devices: {
      pc: { id: 'pc', name: 'PC', kind: 'host', platform: 'windows', interfaces: [{ name: 'Ethernet', ip: '192.168.1.10', prefix: 24, link: 'r1' }], gateway: '192.168.1.1' },
      r1: {
        id: 'r1', name: 'R1', kind: 'router', platform: 'cisco',
        interfaces: [
          { name: 'GigabitEthernet0/0', ip: '192.168.1.1', prefix: 24, link: 'pc' },
          { name: 'GigabitEthernet0/1', ip: '10.0.12.1', prefix: 30, link: 'r2' },
          { name: 'GigabitEthernet0/2', ip: '10.0.13.1', prefix: 30, link: 'r3' },
        ],
        routes: r1Routes,
      },
      r2: {
        id: 'r2', name: 'R2', kind: 'router', platform: 'cisco',
        interfaces: [
          { name: 'GigabitEthernet0/0', ip: '10.0.12.2', prefix: 30, link: 'r1' },
          { name: 'GigabitEthernet0/1', ip: '10.0.23.2', prefix: 30, link: 'r3' },
          { name: 'GigabitEthernet0/2', ip: '10.50.0.1', prefix: 24, link: 'srv' },
        ],
        // R2 already has its own backup route home, so replies get back when the main link fails.
        routes: [
          { code: 'O', net: '192.168.1.0', prefix: 24, via: '10.0.12.1', metric: 2, age: '00:22:41' },
          { code: 'S', net: '192.168.1.0', prefix: 24, via: '10.0.23.1', ad: 130 },
        ],
      },
      r3: {
        id: 'r3', name: 'R3', kind: 'router', platform: 'cisco',
        interfaces: [
          { name: 'GigabitEthernet0/0', ip: '10.0.13.2', prefix: 30, link: 'r1' },
          { name: 'GigabitEthernet0/1', ip: '10.0.23.1', prefix: 30, link: 'r2' },
        ],
        routes: [
          { code: 'S', net: '192.168.1.0', prefix: 24, via: '10.0.13.1' },
          { code: 'S', net: '10.50.0.0', prefix: 24, via: '10.0.23.2' },
        ],
      },
      srv: { id: 'srv', name: 'Server', kind: 'host', platform: 'linux', interfaces: [{ name: 'eth0', ip: '10.50.0.10', prefix: 24, link: 'r2' }], gateway: '10.50.0.1' },
    },
  });

  const OSPF_ROUTE = { code: 'O', net: '10.50.0.0', prefix: 24, via: '10.0.12.2', metric: 2, age: '00:22:41' };

  const SCENE = {
    title: 'R1 can reach the server LAN through R2 directly, or through R3 as a backup',
    size: [1040, 520],
    zones: [{ id: 'lan', x: 890, y: 230, r: 120, color: 'green', label: '10.50.0.0/24' }],
    devices: [
      { id: 'pc', type: 'pc', x: 90, y: 230, name: 'PC', ip: '192.168.1.10/24' },
      { id: 'r1', type: 'router', x: 290, y: 230, name: 'R1', ip: 'G0/1 10.0.12.1 · G0/2 10.0.13.1' },
      { id: 'r2', type: 'router', x: 690, y: 230, name: 'R2', ip: 'G0/0 10.0.12.2 · G0/1 10.0.23.2' },
      { id: 'r3', type: 'router', x: 490, y: 420, name: 'R3 (backup path)', ip: '10.0.13.2 · 10.0.23.1' },
      { id: 'srv', type: 'server', x: 890, y: 230, name: 'Server', ip: '10.50.0.10/24' },
    ],
    links: [
      { from: 'pc', to: 'r1' }, { from: 'r1', to: 'r2', active: true }, { from: 'r1', to: 'r3' },
      { from: 'r3', to: 'r2' }, { from: 'r2', to: 'srv' },
    ],
    labels: [
      { id: 'ospf', type: 'code', x: 490, y: 150, text: 'O 10.50.0.0/24 [110/2] via 10.0.12.2', color: 'green', hidden: true },
      { id: 'float', type: 'code', x: 490, y: 330, text: 'S 10.50.0.0/24 [130/0] via 10.0.13.2', color: 'amber', hidden: true },
      { id: 'wait', type: 'tag', x: 490, y: 365, text: 'backup: not installed', color: 'grey', hidden: true },
      { id: 'cut', type: 'tag', x: 490, y: 195, text: 'link down', color: 'red', hidden: true },
      { id: 'inuse', type: 'tag', x: 490, y: 365, text: 'installed', color: 'green', hidden: true },
    ],
    focus: ['r1', 'r1-r2', 'r1-r3'],
  };

  // Checks for a floating static route to 10.50.0.0/24 through R3 (by next hop or exit interface).
  function floatingChecks(net, R) {
    const r1 = net.devices.r1;
    const st = (r1.routes || []).find((r) => (r.code || 'S') === 'S' && r.net === '10.50.0.0' && r.prefix === 24
      && (r.via === '10.0.13.2' || r.iface === 'GigabitEthernet0/2'));
    const ad = st ? (st.ad != null ? st.ad : 1) : 0; // a static route with no AD given has AD 1
    const { winner } = R.lookup(r1, '10.50.0.10');
    // Fail the main link (both ends) on a copy, and see if traffic still gets through.
    const cut = JSON.parse(JSON.stringify(net));
    cut.devices.r1.interfaces[1].down = true;
    cut.devices.r2.interfaces[0].down = true;
    const failover = R.ping(cut, 'pc', '10.50.0.10');
    return [
      { ok: Boolean(st), text: 'R1 has a static route to 10.50.0.0/24 through R3 (next hop 10.0.13.2)' },
      { ok: Boolean(st) && ad > 110, text: st ? `Its AD is ${ad}: ${ad > 110 ? 'higher than OSPF\'s 110, so it waits as a backup' : 'not higher than OSPF\'s 110, so it would replace the OSPF route'}` : 'Its AD is higher than OSPF\'s 110' },
      { ok: Boolean(winner) && winner.code === 'O', text: winner && winner.code === 'O' ? 'While the main link is up, R1 uses the OSPF route through R2' : 'While the main link is up, R1 should use the OSPF route through R2' },
      { ok: failover.ok, text: failover.ok ? 'If the R1–R2 link fails, traffic still gets through R3' : 'If the R1–R2 link fails, traffic should still get through R3' },
    ];
  }

  const CHALLENGE_SCENE = Object.assign({}, SCENE, { labels: [], focus: [] });

  // Protocol and AD pairs, for the matching game.
  const ADS = [
    { id: 'ad-connected', source: 'Directly connected', ad: '0' },
    { id: 'ad-static', source: 'Static route', ad: '1' },
    { id: 'ad-ebgp', source: 'External BGP (eBGP)', ad: '20' },
    { id: 'ad-eigrp', source: 'EIGRP (internal)', ad: '90' },
    { id: 'ad-ospf', source: 'OSPF', ad: '110' },
    { id: 'ad-isis', source: 'IS-IS', ad: '115' },
    { id: 'ad-rip', source: 'RIP', ad: '120' },
    { id: 'ad-eigrp-ex', source: 'EIGRP external', ad: '170' },
    { id: 'ad-ibgp', source: 'Internal BGP (iBGP)', ad: '200' },
    { id: 'ad-unknown', source: 'Unknown: never used', ad: '255' },
  ];

  StudyData.add({
    id: 'admin-distance',
    name: 'Administrative Distance & Metrics',

    terms: [
      { term: 'Administrative distance (AD)', def: 'How much a router trusts a route\'s source, from 0 to 255. Lower is more trusted.' },
      { term: 'Metric', def: 'A routing protocol\'s measure of how good a path is (hop count, cost, bandwidth and delay). Lower is better.' },
      { term: 'AD vs. metric', def: 'AD chooses between sources (OSPF vs. RIP); the metric chooses between paths from the same source.' },
      { term: 'Floating static route', def: 'A static route given a higher AD than the dynamic route, so it only takes over if that route disappears.' },
      { term: 'AD 0', def: 'Directly connected networks: the most trusted.' },
      { term: 'AD 1', def: 'Static routes (by default).' },
      { term: 'AD 20 / 200', def: 'External BGP / internal BGP.' },
      { term: 'AD 90', def: 'EIGRP (internal routes).' },
      { term: 'AD 110', def: 'OSPF.' },
      { term: 'AD 120', def: 'RIP.' },
      { term: 'AD 255', def: 'Unknown or untrusted: the route is never used.' },
      { term: 'Hop count', def: 'RIP\'s metric: the number of routers to cross. 16 means unreachable.' },
      { term: 'Cost', def: 'OSPF\'s metric, worked out from interface bandwidth.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'R1 knows two ways to the server LAN. Press Play to see which one goes in the routing table, and what happens when the main link fails.',
      steps: [
        {
          caption: 'R1 learns **10.50.0.0/24** from **OSPF** through R2. OSPF\'s administrative distance is **110**.',
          focus: ['r1', 'r1-r2', 'r2', 'ospf'], labels: ['ospf'],
        },
        {
          caption: 'An admin also added a **static route** to the same network through R3, with its AD set to **130**. Normally a static route has AD 1 and would win.',
          focus: ['r1', 'r1-r3', 'r3', 'float', 'wait'], labels: ['ospf', 'float'],
        },
        {
          caption: 'Same network, same prefix, two sources: the router installs the one with the **lowest AD**. 110 beats 130, so the OSPF route goes in the table and the static route **floats** above it, unused.',
          focus: ['r1', 'ospf', 'float', 'wait'], labels: ['ospf', 'float', 'wait'],
        },
        {
          caption: 'Traffic to the server takes the OSPF path through R2.',
          focus: ['pc', 'r1', 'r2', 'srv', 'pc-r1', 'r1-r2', 'r2-srv'], labels: ['ospf', 'float', 'wait'],
          packet: { path: ['pc', 'r1', 'r2', 'srv'], label: '→ 10.50.0.10', color: 'green' },
          status: { srv: 'ok' },
        },
        {
          caption: 'The R1–R2 link **fails**. OSPF loses its neighbour, and its route to 10.50.0.0/24 is **removed** from the table.',
          focus: ['r1-r2', 'cut', 'ospf'], labels: ['cut', 'float'],
          status: { 'r1-r2': 'bad' },
        },
        {
          caption: 'Now the floating static route is the best route left, so it\'s **installed**. Traffic goes through R3. When the main link comes back, OSPF\'s route returns and wins again.',
          focus: ['pc', 'r1', 'r3', 'r2', 'srv', 'pc-r1', 'r1-r3', 'r3-r2', 'r2-srv', 'float', 'inuse'], labels: ['cut', 'float', 'inuse'],
          packet: { path: ['pc', 'r1', 'r3', 'r2', 'srv'], label: '→ 10.50.0.10', color: 'amber' },
          status: { 'r1-r2': 'bad', srv: 'ok' },
        },
      ],
      notes: [
        {
          title: 'Default administrative distances',
          block: {
            type: 'table', caption: 'Cisco default administrative distances (lower is more trusted)', noun: 'sources', search: false,
            columns: [
              { key: 'source', label: 'Route source' },
              { key: 'ad', label: 'AD', sortBy: (row) => Number(row.ad) },
              { key: 'note', label: 'Notes' },
            ],
            rows: [
              { id: 'c', source: 'Directly connected', ad: '0', note: 'An interface\'s own network' },
              { id: 's', source: 'Static route', ad: '1', note: 'Can be raised to make a floating static route' },
              { id: 'eb', source: 'External BGP (eBGP)', ad: '20', note: 'Between different autonomous systems' },
              { id: 'e', source: 'EIGRP (internal)', ad: '90', note: 'Cisco\'s advanced distance-vector protocol' },
              { id: 'o', source: 'OSPF', ad: '110', note: 'Link-state, cost from bandwidth' },
              { id: 'is', source: 'IS-IS', ad: '115', note: 'Link-state, mostly in service providers' },
              { id: 'r', source: 'RIP', ad: '120', note: 'Distance-vector, hop count (max 15)' },
              { id: 'ex', source: 'EIGRP external', ad: '170', note: 'Routes redistributed into EIGRP' },
              { id: 'ib', source: 'Internal BGP (iBGP)', ad: '200', note: 'Within one autonomous system' },
              { id: 'u', source: 'Unknown', ad: '255', note: 'Never installed' },
            ],
          },
        },
        {
          title: 'AD or metric?',
          list: [
            '**Longest prefix first.** AD and metric only compare routes to the **same network with the same prefix**.',
            '**AD** decides between different sources: OSPF (110) beats RIP (120) even if RIP\'s path looks shorter.',
            '**Metric** decides between paths from the same protocol: OSPF cost 10 beats OSPF cost 20. Metrics from different protocols mean different things, so they\'re never compared.',
            'Metrics by protocol: RIP uses **hop count**, OSPF uses **cost** (from bandwidth), EIGRP uses **bandwidth and delay** by default, BGP uses **path attributes** like AS path length.',
          ],
        },
        {
          title: 'Floating static routes',
          text: [
            'Add an AD at the end of a static route: `ip route 10.50.0.0 255.255.255.0 10.0.13.2 130`.',
            'Pick a number **higher than the route it backs up**: above 110 to back up OSPF, above 90 for EIGRP, above 1 to back up another static route. It stays out of the table until the main route disappears.',
          ],
        },
      ],
      caveats: [
        'These are Cisco\'s defaults. Other vendors use different numbers (Juniper calls it "route preference"), and an admin can change them.',
        'A floating static route only takes over if the main route actually leaves the table. If the link stays up but traffic is lost further along, a static route can\'t tell.',
        'Network+ mostly asks about connected, static, EIGRP, OSPF, RIP and BGP. IS-IS (115) and EIGRP external (170) are here for completeness.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Which route is used?', type: 'quiz' },
        { id: 'terminal', label: 'Floating static', type: 'terminal', intro: 'Type real IOS commands on R1. The network is tested after every change.' },
        { id: 'match', label: 'Protocol ↔ AD', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ADS,
      deck: 'terms',
      complete: { quiz: 80, terminal: true },
      match: {
        roundSize: [6, 8],
        modes: [
          { id: 'source-ad', label: 'Source → AD', term: (row) => row.source, answer: (row) => row.ad, say: (pair) => `${pair.row.source} has an AD of ${pair.row.ad}` },
        ],
      },
      terminal: {
        challenges: [
          {
            id: 'ad-floating',
            title: 'Add a floating static route',
            goal: 'R1 reaches 10.50.0.0/24 through R2 using OSPF. Add a static route through R3 (10.0.13.2) that is only used if the OSPF route disappears.',
            network: network([OSPF_ROUTE]),
            device: 'r1',
            start: 'priv',
            scene: CHALLENGE_SCENE,
            tests: [{ from: 'pc', to: '10.50.0.10', label: 'PC → Server' }],
            target: '10.50.0.0/24',
            verify: floatingChecks,
            hints: [
              'Start with configure terminal (conf t), then use ip route.',
              'The route is ip route 10.50.0.0 255.255.255.0 10.0.13.2, followed by an administrative distance.',
              'The AD must be higher than OSPF\'s 110, for example 130.',
            ],
            answer: 'configure terminal, then ip route 10.50.0.0 255.255.255.0 10.0.13.2 130',
            explain: 'OSPF (AD 110) keeps winning while it has a route. If the R1–R2 link fails, the OSPF route goes away and the static route (AD 130) takes over.',
          },
          {
            id: 'ad-fix-backup',
            title: 'Fix a backup that took over',
            goal: 'Someone added a static route to 10.50.0.0/24 through R3 without an AD, so all traffic now takes the slow backup path. Make OSPF the main route again, keeping the static route as a backup.',
            network: network([OSPF_ROUTE, { code: 'S', net: '10.50.0.0', prefix: 24, via: '10.0.13.2' }]),
            device: 'r1',
            start: 'config',
            scene: CHALLENGE_SCENE,
            tests: [{ from: 'pc', to: '10.50.0.10', label: 'PC → Server' }],
            target: '10.50.0.0/24',
            verify: floatingChecks,
            hints: [
              'Look at the table with do show ip route: which route is installed for 10.50.0.0/24, and what is its AD?',
              'A static route has AD 1 unless you give it another, and 1 beats OSPF\'s 110.',
              'Enter the same route again with an AD above 110 at the end. It replaces the old one.',
            ],
            answer: 'ip route 10.50.0.0 255.255.255.0 10.0.13.2 130 (or no ip route 10.50.0.0 255.255.255.0 10.0.13.2 first, then add it with 130)',
            explain: 'With AD 130 the static route loses to OSPF\'s 110, so the OSPF route is installed again and the static route waits.',
          },
        ],
      },
      quiz: [
        {
          q: 'A router learns 10.1.1.0/24 from both OSPF and RIP. Which route goes in the routing table?',
          choices: ['The OSPF route (AD 110)', 'The RIP route (AD 120)', 'Both, load-balanced', 'Whichever has the lower metric'], answer: 0,
          explain: 'Same network and prefix from two sources: the lower AD wins. OSPF\'s 110 beats RIP\'s 120.',
        },
        {
          q: 'A router learns 172.16.0.0/16 from EIGRP and has a static route for the same network with no AD given. Which is used?',
          choices: ['The static route', 'The EIGRP route', 'Neither', 'Both'], answer: 0,
          explain: 'A static route has AD 1 by default, which beats EIGRP\'s 90.',
        },
        {
          q: 'A router has 10.0.0.0/8 from OSPF (AD 110) and 10.2.0.0/16 from RIP (AD 120). Which is used for 10.2.3.4?',
          choices: ['The RIP /16', 'The OSPF /8', 'Whichever has the lower metric', 'Both'], answer: 0,
          explain: 'Different prefixes, so AD isn\'t compared at all. Longest prefix match picks the /16.',
        },
        {
          q: 'Two OSPF routes to 10.5.0.0/24: one with cost 20, one with cost 65. Which is used?',
          choices: ['Cost 20', 'Cost 65', 'Both, alternately', 'The one learned first'], answer: 0,
          explain: 'Same source, same AD, so the metric decides. Lower cost wins. (Equal costs would be load-balanced.)',
        },
        {
          q: 'A router learns 192.168.5.0/24 from eBGP and from OSPF. Which is installed?',
          choices: ['eBGP (AD 20)', 'OSPF (AD 110)', 'Both', 'Neither'], answer: 0,
          explain: 'External BGP has an AD of 20, lower than OSPF\'s 110.',
        },
        {
          q: 'An admin wants a static route to back up an EIGRP route. Which AD should the static route have?',
          choices: ['95', '1', '50', '0'], answer: 0,
          explain: 'It must be higher than EIGRP\'s 90 to stay out of the table while EIGRP has a route. 95 works.',
        },
        {
          q: 'An admin adds ip route 10.9.0.0 255.255.0.0 10.0.0.2 115 to back up an OSPF route. What happens?',
          choices: ['OSPF\'s route is used; the static route waits', 'The static route replaces OSPF\'s', 'Both are used', 'The command is rejected'], answer: 0,
          explain: '115 is higher than OSPF\'s 110, so it floats: it\'s only installed if the OSPF route disappears.',
        },
        {
          q: 'What is the default administrative distance of a directly connected network?',
          choices: ['0', '1', '90', '110'], answer: 0,
          explain: 'Connected networks are trusted most: AD 0. Static routes are 1.',
        },
        {
          q: 'What is the default administrative distance of RIP?',
          choices: ['120', '110', '90', '20'], answer: 0,
          explain: 'RIP is 120. OSPF is 110, EIGRP 90 and eBGP 20.',
        },
        {
          q: 'What is the difference between administrative distance and metric?',
          choices: ['AD compares route sources; metric compares paths within one protocol', 'AD is for static routes; metric is for dynamic ones', 'They are two names for the same thing', 'AD is the number of hops; metric is the bandwidth'], answer: 0,
          explain: 'AD says how trusted a source is. Each protocol\'s metric ranks its own paths.',
        },
        {
          q: 'Which metric does RIP use?',
          choices: ['Hop count', 'Cost based on bandwidth', 'Bandwidth and delay', 'AS path length'], answer: 0,
          explain: 'RIP counts routers to cross, up to 15. A hop count of 16 means unreachable.',
        },
        {
          q: 'What is the AD of internal BGP (iBGP)?',
          choices: ['200', '20', '110', '255'], answer: 0,
          explain: 'iBGP is 200, so routes from interior protocols are preferred over iBGP. External BGP is 20.',
        },
        {
          q: 'A route has an administrative distance of 255. What does the router do with it?',
          choices: ['Never uses it', 'Uses it only as a default route', 'Prefers it over all others', 'Load-balances with it'], answer: 0,
          explain: '255 means the source isn\'t trusted at all, so the route is never installed.',
        },
      ],
    },
  });
})();
