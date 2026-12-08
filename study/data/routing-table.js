// study/data/routing-table.js
// Topic 5.2: reading a routing table. Learn mode uses the 'output' view (views-routing.js): real-looking
// show ip route, route print and ip route output, worked out by routing.js from the devices below, so
// the output always agrees with the scenes and the quiz. Point at a line to see its route's path.
(function () {
  'use strict';

  const R = window.StudyRouting;

  // ---------- A branch router: connected networks, a static route, OSPF and a default ----------
  const BRANCH = {
    id: 'r1', name: 'R1', kind: 'router', platform: 'cisco',
    interfaces: [
      { name: 'GigabitEthernet0/0', ip: '192.168.10.1', prefix: 24, link: 'sw' },
      { name: 'GigabitEthernet0/1', ip: '10.0.12.1', prefix: 30, link: 'r2' },
      { name: 'GigabitEthernet0/2', ip: '203.0.113.2', prefix: 30, link: 'isp' },
    ],
    routes: [
      { code: 'S', net: '192.168.20.0', prefix: 24, via: '10.0.12.2' },
      { code: 'O', net: '10.10.0.0', prefix: 16, via: '10.0.12.2', metric: 2, age: '00:14:32' },
      { code: 'S', net: '0.0.0.0', prefix: 0, via: '203.0.113.1' },
    ],
  };

  const BRANCH_SCENE = {
    title: 'R1 connects a branch LAN, the HQ router R2 and an internet provider',
    size: [1040, 520],
    zones: [
      { id: 'lan', x: 160, y: 300, r: 150, color: 'blue', label: '192.168.10.0/24' },
      { id: 'hq', x: 820, y: 290, r: 190, color: 'green', label: 'HQ' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 90, y: 300, name: 'Branch PCs', ip: '192.168.10.0/24' },
      { id: 'sw', type: 'switch', x: 240, y: 300, name: 'Switch' },
      { id: 'r1', type: 'router', x: 440, y: 300, name: 'R1', ip: 'G0/0 .10.1 · G0/1 10.0.12.1 · G0/2 203.0.113.2' },
      { id: 'isp', type: 'cloud', x: 440, y: 100, name: 'ISP', ip: '203.0.113.1', role: 'The internet provider: R1\'s gateway of last resort.' },
      { id: 'r2', type: 'router', x: 680, y: 300, name: 'R2 (HQ)', ip: '10.0.12.2' },
      { id: 'srv', type: 'server', x: 900, y: 190, name: 'HQ servers', ip: '192.168.20.0/24' },
      { id: 'campus', type: 'cloud', x: 900, y: 400, name: 'HQ campus', ip: '10.10.0.0/16', role: 'Learned by R1 through OSPF.' },
    ],
    links: [
      { from: 'pc', to: 'sw' }, { from: 'sw', to: 'r1' }, { from: 'r1', to: 'isp' },
      { from: 'r1', to: 'r2' }, { from: 'r2', to: 'srv' }, { from: 'r2', to: 'campus' },
    ],
    labels: [
      { id: 'g0', type: 'tag', near: 'r1', dx: -95, dy: 55, text: 'G0/0' },
      { id: 'g1', type: 'tag', near: 'r1', dx: 95, dy: 55, text: 'G0/1' },
      { id: 'g2', type: 'tag', near: 'r1', dx: 55, dy: -90, text: 'G0/2' },
    ],
    focus: ['r1'],
  };

  // Which part of a scene a route leads to, by its exit interface. Local (/32) routes stay on the router.
  const pathBy = (map) => (r) => (r.code === 'L' ? ['r1'] : map[`${r.exit}${r.via == null ? '' : ' via'}`] || map[r.exit] || ['r1']);

  const BRANCH_PATHS = {
    'GigabitEthernet0/0': ['r1', 'sw-r1', 'sw', 'pc-sw', 'pc', 'g0'],
    'GigabitEthernet0/1': ['r1', 'r1-r2', 'r2', 'g1'],
    'GigabitEthernet0/1 via': ['r1', 'r1-r2', 'r2', 'g1'],
    'GigabitEthernet0/2': ['r1', 'r1-isp', 'isp', 'g2'],
  };
  // Static and OSPF routes through R2 go on to a particular network behind it.
  const branchPath = (r) => {
    if (r.via != null && R.intToIp(r.net) === '192.168.20.0') return ['r1', 'r1-r2', 'r2', 'r2-srv', 'srv', 'g1'];
    if (r.via != null && R.intToIp(r.net) === '10.10.0.0') return ['r1', 'r1-r2', 'r2', 'r2-campus', 'campus', 'g1'];
    return pathBy(BRANCH_PATHS)(r);
  };

  // ---------- A core router that hears from several routing protocols ----------
  const CORE = {
    id: 'core', name: 'CORE', kind: 'router', platform: 'cisco',
    interfaces: [
      { name: 'GigabitEthernet0/0', ip: '10.1.0.1', prefix: 30, link: 'ospf' },
      { name: 'GigabitEthernet0/1', ip: '10.2.0.1', prefix: 30, link: 'eigrp' },
      { name: 'GigabitEthernet0/2', ip: '10.3.0.1', prefix: 30, link: 'rip' },
      { name: 'GigabitEthernet0/3', ip: '198.51.100.2', prefix: 30, link: 'isp' },
    ],
    routes: [
      { code: 'O', net: '172.16.10.0', prefix: 24, via: '10.1.0.2', metric: 20, age: '01:02:11' },
      { code: 'O', net: '172.16.20.0', prefix: 24, via: '10.1.0.2', metric: 30, age: '01:02:11' },
      // Known to both OSPF and RIP: only the OSPF route (AD 110) is installed, RIP (120) waits.
      { code: 'O', net: '172.16.30.0', prefix: 24, via: '10.1.0.2', metric: 40, age: '01:02:11' },
      { code: 'R', net: '172.16.30.0', prefix: 24, via: '10.3.0.2', metric: 2, age: '00:00:17' },
      { code: 'D', net: '172.17.0.0', prefix: 16, via: '10.2.0.2', metric: 130816, age: '3d02h' },
      { code: 'R', net: '192.168.50.0', prefix: 24, via: '10.3.0.2', metric: 1, age: '00:00:17' },
      { code: 'B', net: '192.0.2.0', prefix: 24, via: '198.51.100.1', metric: 0, age: '2w1d' },
      { code: 'S', net: '0.0.0.0', prefix: 0, via: '198.51.100.1' },
    ],
  };

  const CORE_SCENE = {
    title: 'A core router with neighbours speaking OSPF, EIGRP, RIP and BGP',
    size: [1040, 540],
    zones: [{ id: 'z', x: 520, y: 280, r: 130, color: 'violet', label: 'CORE' }],
    devices: [
      { id: 'core', type: 'router', x: 520, y: 280, name: 'CORE' },
      { id: 'ospf', type: 'router', x: 200, y: 130, name: 'OSPF neighbour', ip: '10.1.0.2', role: 'Advertises 172.16.10.0, .20.0 and .30.0 with OSPF.' },
      { id: 'eigrp', type: 'router', x: 200, y: 430, name: 'EIGRP neighbour', ip: '10.2.0.2', role: 'Advertises 172.17.0.0/16 with EIGRP.' },
      { id: 'rip', type: 'router', x: 840, y: 430, name: 'RIP neighbour', ip: '10.3.0.2', role: 'An old router that still speaks RIP: 192.168.50.0/24 and 172.16.30.0/24.' },
      { id: 'isp', type: 'cloud', x: 840, y: 130, name: 'ISP (BGP)', ip: '198.51.100.1', role: 'Advertises 192.0.2.0/24 with BGP, and is the default route.' },
    ],
    links: [
      { from: 'core', to: 'ospf' }, { from: 'core', to: 'eigrp' }, { from: 'core', to: 'rip' }, { from: 'core', to: 'isp' },
    ],
    labels: [
      { id: 'lo', type: 'tag', near: 'ospf', dy: -62, text: 'OSPF · AD 110', color: 'green' },
      { id: 'le', type: 'tag', near: 'eigrp', dy: 62, text: 'EIGRP · AD 90', color: 'amber' },
      { id: 'lr', type: 'tag', near: 'rip', dy: 62, text: 'RIP · AD 120', color: 'red' },
      { id: 'lb', type: 'tag', near: 'isp', dy: -62, text: 'eBGP · AD 20', color: 'violet' },
    ],
    focus: ['core'],
  };
  const CORE_PATHS = {
    'GigabitEthernet0/0': ['core', 'core-ospf', 'ospf', 'lo'],
    'GigabitEthernet0/1': ['core', 'core-eigrp', 'eigrp', 'le'],
    'GigabitEthernet0/2': ['core', 'core-rip', 'rip', 'lr'],
    'GigabitEthernet0/3': ['core', 'core-isp', 'isp', 'lb'],
  };
  const corePath = (r) => (r.code === 'L' ? ['core'] : CORE_PATHS[r.exit] || ['core']);

  // ---------- Hosts: a Windows PC and a Linux server on the branch LAN ----------
  // Both have a default gateway and one extra route to a partner network through a VPN router.
  const WIN = {
    id: 'pc', name: 'PC', kind: 'host', platform: 'windows',
    interfaces: [{ name: 'Ethernet', ip: '192.168.10.50', prefix: 24 }],
    gateway: '192.168.10.1',
    routes: [{ code: 'S', net: '10.50.0.0', prefix: 16, via: '192.168.10.254', metric: 1, persistent: true }],
  };
  const LINUX = {
    id: 'pc', name: 'web01', kind: 'host', platform: 'linux',
    interfaces: [{ name: 'eth0', ip: '192.168.10.60', prefix: 24 }],
    gateway: '192.168.10.1',
    routes: [{ code: 'S', net: '10.50.0.0', prefix: 16, via: '192.168.10.254' }],
  };

  const hostScene = (name, ip) => ({
    title: `${name} on the branch LAN, with the main router and a VPN router`,
    size: [1040, 480],
    zones: [{ id: 'lan', x: 300, y: 260, r: 230, color: 'blue', label: '192.168.10.0/24' }],
    devices: [
      { id: 'pc', type: name === 'PC' ? 'pc' : 'server', x: 110, y: 260, name, ip },
      { id: 'sw', type: 'switch', x: 300, y: 260, name: 'Switch' },
      { id: 'r1', type: 'router', x: 490, y: 150, name: 'R1 (gateway)', ip: '192.168.10.1' },
      { id: 'vpn', type: 'router', x: 490, y: 370, name: 'VPN router', ip: '192.168.10.254' },
      { id: 'net', type: 'cloud', x: 800, y: 150, name: 'Everything else', ip: '0.0.0.0/0' },
      { id: 'partner', type: 'cloud', x: 800, y: 370, name: 'Partner network', ip: '10.50.0.0/16' },
    ],
    links: [
      { from: 'pc', to: 'sw' }, { from: 'sw', to: 'r1' }, { from: 'sw', to: 'vpn' },
      { from: 'r1', to: 'net' }, { from: 'vpn', to: 'partner' },
    ],
    labels: [],
    focus: ['pc'],
  });
  const hostPath = (r) => {
    if (r.prefix === 0) return ['pc', 'pc-sw', 'sw', 'sw-r1', 'r1', 'r1-net', 'net'];
    if (r.via != null) return ['pc', 'pc-sw', 'sw', 'sw-vpn', 'vpn', 'vpn-partner', 'partner'];
    if (r.prefix === 24) return ['pc', 'pc-sw', 'sw', 'sw-r1', 'sw-vpn', 'r1', 'vpn'];
    return ['pc'];
  };

  // Output text without the long Codes legend, for quiz questions.
  const brief = (dev) => R.text(R.showIpRoute(dev)).split('\n')
    .filter((l, i) => i === 0 || (!l.startsWith('Codes:') && !l.startsWith('       '))).join('\n');

  // Route codes for the matching game.
  const CODES = [
    { id: 'code-C', code: 'C', source: 'Directly connected network' },
    { id: 'code-L', code: 'L', source: 'Local: the router\'s own interface address (/32)' },
    { id: 'code-S', code: 'S', source: 'Static route, typed in by an admin' },
    { id: 'code-S*', code: 'S*', source: 'Static default route (candidate default)' },
    { id: 'code-O', code: 'O', source: 'OSPF' },
    { id: 'code-D', code: 'D', source: 'EIGRP' },
    { id: 'code-R', code: 'R', source: 'RIP' },
    { id: 'code-B', code: 'B', source: 'BGP' },
  ];

  StudyData.add({
    id: 'routing-table',
    name: 'Reading a Routing Table',

    terms: [
      { term: 'show ip route', def: 'The Cisco IOS command that displays the routing table.' },
      { term: 'route print', def: 'The Windows command that displays the routing table (netstat -r shows the same).' },
      { term: 'ip route', def: 'The Linux command that displays the routing table (short for ip route show).' },
      { term: 'Route code', def: 'The letter at the start of a Cisco route that says where it came from: C, L, S, O, D, R, B…' },
      { term: 'C (connected)', def: 'A network on one of the router\'s own interfaces. Added automatically when the interface is up.' },
      { term: 'L (local)', def: 'The router\'s own address on an interface, as a /32 host route.' },
      { term: 'S (static)', def: 'A route an administrator typed in.' },
      { term: 'S* (candidate default)', def: 'A static default route, 0.0.0.0/0. The * marks a candidate default.' },
      { term: 'O, D, R, B', def: 'Routes learned dynamically: OSPF, EIGRP, RIP and BGP.' },
      { term: '[AD/metric]', def: 'The two numbers in brackets after a learned route: administrative distance, then metric.' },
      { term: 'Administrative distance', def: 'How trusted a route\'s source is. Lower wins when two sources know the same network.' },
      { term: 'Metric', def: 'A protocol\'s cost to reach the network. Lower is better, but only compared within one protocol.' },
      { term: 'via', def: 'The next-hop address: the router the packet is sent to next.' },
      { term: 'Exit interface', def: 'The interface the packet leaves through.' },
      { term: 'Gateway of last resort', def: 'The router\'s default route next hop, used when nothing more specific matches.' },
      { term: 'On-link', def: 'In Windows route print: the network is directly connected, so there\'s no gateway to go through.' },
      { term: 'Variably subnetted', def: 'IOS heading: the classful network is split into subnets with different masks.' },
    ],

    learn: {
      view: 'output',
      intro: 'Real routing table output from four devices. Point at a line (or Tab to the output and use the arrow keys) to see what each part means and where the route leads. Next walks through the important lines.',
      outputs: [
        { id: 'branch', label: 'Cisco: branch router', scene: BRANCH_SCENE, lines: () => R.showIpRoute(BRANCH), pathFor: branchPath, focus: ['r1'], hint: 'R1 has three connected networks, a static route to the HQ servers, a route to the HQ campus learned by OSPF, and a default route to the ISP.' },
        { id: 'core', label: 'Cisco: core router', scene: CORE_SCENE, lines: () => R.showIpRoute(CORE), pathFor: corePath, focus: ['core'], hint: 'CORE hears routes from four protocols. Few real networks run all four at once; it\'s a way to see every code together.' },
        { id: 'windows', label: 'Windows: route print', scene: hostScene('PC', '192.168.10.50/24'), lines: () => R.routePrint(WIN), pathFor: hostPath, focus: ['pc'], hint: 'The IPv4 part of route print on a PC with a default gateway and one extra persistent route.' },
        { id: 'linux', label: 'Linux: ip route', scene: hostScene('web01', '192.168.10.60/24'), lines: () => R.linuxRoutes(LINUX), pathFor: hostPath, focus: ['pc'], hint: 'Linux shows the same table in one short line per route.' },
      ],
      partInfo: {
        cmd: 'The command that printed this table.',
        legend: 'The legend: what each route code means. IOS prints it at the top every time.',
        glr: 'The gateway of last resort: where packets go when no more specific route matches. "Not set" means unknown destinations are dropped.',
        head: 'A heading line: IOS groups subnets under their classful network (A /8, B /16, C /24) and says how many subnets and masks there are.',
        code: 'The route code says where the route came from.',
        net: 'The destination network and prefix length.',
        ad: 'The [administrative distance/metric] pair.',
        via: 'The next hop: the router the packet is handed to.',
        iface: 'The exit interface the packet leaves through.',
        age: 'How long ago the route was learned (or last refreshed, for RIP).',
        mask: 'The netmask: the prefix length written out in full (255.255.255.0 is a /24).',
        onlink: 'On-link: the network is directly connected, so the host delivers to it itself. There is no gateway to go through.',
        metric: 'The metric Windows uses to choose between routes to the same network: lower wins.',
      },
      steps: [
        { output: 'branch', find: 'Codes:', part: 'legend', caption: 'Every `show ip route` starts with the **legend**. The ones to know: **C** connected, **L** local, **S** static, **O** OSPF, **D** EIGRP, **R** RIP, **B** BGP, and **\\*** candidate default.' },
        { output: 'branch', find: 'Gateway of last resort', part: 'glr', caption: 'The **gateway of last resort** is the next hop of the default route: **203.0.113.1**, the ISP. Any packet that matches nothing more specific goes there.' },
        { output: 'branch', find: '192.168.10.0/24 is directly', part: 'code', caption: '**C**: 192.168.10.0/24 is **directly connected** on G0/0. The router added it because the interface is up with an address on that network.' },
        { output: 'branch', find: '192.168.10.1/32', part: 'code', caption: '**L**: the router\'s **own address** on G0/0, as a /32. Packets to exactly this address are for the router itself.' },
        { output: 'branch', find: '192.168.20.0/24', part: 'ad', caption: '**S**: a **static route** to the HQ servers. **[1/0]** is AD 1 (static) and metric 0. "**via 10.0.12.2**" is the next hop: R2.' },
        { output: 'branch', find: '10.10.0.0/16', part: 'ad', caption: '**O**: learned from **OSPF**. **[110/2]**: OSPF\'s AD is 110 and the cost to reach the HQ campus is 2. The time is how long ago it was learned.' },
        { output: 'branch', find: '0.0.0.0/0', part: 'code', caption: '**S\\***: the **static default route**, 0.0.0.0/0. It matches every address but loses to any more specific route.' },
        { output: 'core', find: '172.17.0.0/16', part: 'ad', caption: '**D** is **EIGRP** (AD 90). EIGRP metrics are large numbers like **130816**: metrics from different protocols can\'t be compared.' },
        { output: 'core', find: '192.0.2.0/24', part: 'ad', caption: '**B**: learned from **BGP**. External BGP has AD **20**, more trusted than any interior protocol.' },
        { output: 'core', find: '172.16.30.0/24', part: 'ad', caption: 'Both OSPF and RIP know **172.16.30.0/24**. Only the **OSPF** route is installed: AD 110 beats RIP\'s 120. The RIP route stays out of the table as a backup.' },
        { output: 'windows', find: '0.0.0.0          0.0.0.0', part: 'via', caption: 'Windows `route print`: the route with destination **0.0.0.0** and mask **0.0.0.0** is the **default gateway**, 192.168.10.1.' },
        { output: 'windows', find: 'On-link', part: 'onlink', caption: '**On-link** means the network is directly connected: the PC delivers to it itself, no gateway needed.' },
        { output: 'windows', find: 'Persistent Routes', caption: 'Routes added with `route -p add` are listed under **Persistent Routes**: they survive a restart.' },
        { output: 'linux', find: 'default via', part: 'via', caption: 'Linux `ip route`: **default via 192.168.10.1 dev eth0** is the default gateway, reached through eth0.' },
        { output: 'linux', find: '10.50.0.0/16', part: 'via', caption: 'A static route to **10.50.0.0/16 via 192.168.10.254**: traffic for the partner network goes to the VPN router instead of the default gateway.' },
      ],
      notes: [
        {
          title: 'Reading one Cisco route',
          text: [
            '`O    10.10.0.0/16 [110/2] via 10.0.12.2, 00:14:32, GigabitEthernet0/1`',
            'Code (**O**, OSPF) · network/prefix (**10.10.0.0/16**) · **[AD/metric]** · next hop (**via 10.0.12.2**) · age · **exit interface**.',
            'Connected routes have no brackets or next hop: `C 192.168.10.0/24 is directly connected, GigabitEthernet0/0`.',
          ],
        },
        {
          title: 'The same table on three platforms',
          list: [
            '**Cisco**: `show ip route`. Codes, [AD/metric], via, interface.',
            '**Windows**: `route print` (or `netstat -r`). Columns: Network Destination, Netmask, Gateway, Interface, Metric. Gateway "On-link" means directly connected.',
            '**Linux**: `ip route` (`ip r`). `default via …` is the default gateway; `proto kernel scope link` lines are connected networks. The older `route -n` still works on many systems.',
          ],
        },
        {
          title: 'Route codes',
          block: {
            type: 'table', caption: 'Cisco route codes', noun: 'codes', search: false,
            columns: [{ key: 'code', label: 'Code' }, { key: 'source', label: 'Where the route came from' }, { key: 'ad', label: 'Default AD' }],
            rows: [
              { id: 'c', code: 'C', source: 'Directly connected', ad: '0' },
              { id: 'l', code: 'L', source: 'Local interface address (/32)', ad: '0' },
              { id: 's', code: 'S', source: 'Static', ad: '1' },
              { id: 'ss', code: 'S*', source: 'Static default (candidate default)', ad: '1' },
              { id: 'd', code: 'D', source: 'EIGRP', ad: '90' },
              { id: 'o', code: 'O', source: 'OSPF', ad: '110' },
              { id: 'r', code: 'R', source: 'RIP', ad: '120' },
              { id: 'b', code: 'B', source: 'BGP', ad: '20 external, 200 internal' },
            ],
          },
        },
      ],
      caveats: [
        'Real output has more detail than shown here: OSPF codes like IA, E1 and E2, and EIGRP external routes (D EX, AD 170). The letters above are what Network+ expects.',
        'IOS versions differ slightly in spacing and headings. Older IOS (before 15) has no L routes.',
        'Windows metrics depend on the adapter\'s speed, so yours will differ. The IPv6 part of route print is left out.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Read the output', type: 'quiz', intro: 'Each question shows real-looking output. Read it, then answer.' },
        { id: 'match', label: 'Codes', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CODES,
      deck: 'terms',
      complete: { quiz: 80 },
      match: {
        roundSize: [6, 8],
        modes: [
          { id: 'code-source', label: 'Code → Source', term: (row) => row.code, answer: (row) => row.source, say: (pair) => `${pair.row.code} means ${pair.row.source}` },
        ],
      },
      quiz: [
        {
          q: 'How did R1 learn about 10.10.0.0/16?', code: brief(BRANCH),
          choices: ['OSPF', 'A static route', 'It\'s directly connected', 'BGP'], answer: 0,
          explain: 'The line starts with O, which is OSPF. Its [110/2] confirms it: 110 is OSPF\'s AD.',
        },
        {
          q: 'In R1\'s route to 10.10.0.0/16, what is the metric?', code: brief(BRANCH),
          choices: ['2', '110', '0', '16'], answer: 0,
          explain: 'In [110/2], 110 is the administrative distance and 2 is the metric (the OSPF cost).',
        },
        {
          q: 'Which interface does R1 send packets for 192.168.20.0/24 out of?', code: brief(BRANCH),
          choices: ['GigabitEthernet0/1', 'GigabitEthernet0/0', 'GigabitEthernet0/2', 'It drops them'], answer: 0,
          explain: 'The route says via 10.0.12.2. That next hop is on 10.0.12.0/30, connected on GigabitEthernet0/1.',
        },
        {
          q: 'R1 receives a packet for 8.8.8.8. Where does it go?', code: brief(BRANCH),
          choices: ['To 203.0.113.1, the gateway of last resort', 'Dropped: there\'s no route for it', 'To 10.0.12.2', 'Back out GigabitEthernet0/0'], answer: 0,
          explain: 'Nothing more specific matches 8.8.8.8, so the default route (S* 0.0.0.0/0 via 203.0.113.1) is used.',
        },
        {
          q: 'What does the L route 192.168.10.1/32 mean?', code: brief(BRANCH),
          choices: ['It\'s R1\'s own address on GigabitEthernet0/0', 'A route learned from a neighbour', 'A loopback interface', 'A route that\'s waiting as a backup'], answer: 0,
          explain: 'L is "local": the router\'s own interface address as a /32. Packets to it are for the router itself.',
        },
        {
          q: 'Both OSPF and RIP advertise 172.16.30.0/24 to CORE. Why does the table show only the OSPF route?', code: brief(CORE),
          choices: ['OSPF\'s AD (110) is lower than RIP\'s (120)', 'OSPF\'s metric (40) is lower than RIP\'s (2)', 'OSPF\'s route was learned first', 'RIP can only carry /16 networks'], answer: 0,
          explain: 'When two sources offer the same network, the lower administrative distance wins. Metrics from different protocols are never compared.',
        },
        {
          q: 'Which routing protocol does CORE use to learn 172.17.0.0/16?', code: brief(CORE),
          choices: ['EIGRP', 'RIP', 'OSPF', 'BGP'], answer: 0,
          explain: 'D is EIGRP (think DUAL, its algorithm). AD 90 confirms it.',
        },
        {
          q: 'What is the administrative distance of CORE\'s BGP route?', code: brief(CORE),
          choices: ['20', '0', '110', '200'], answer: 0,
          explain: '[20/0]: external BGP has an AD of 20. Internal BGP (between routers in the same AS) would be 200.',
        },
        {
          q: 'In this Windows output, what is the PC\'s default gateway?', code: R.text(R.routePrint(WIN)),
          choices: ['192.168.10.1', '192.168.10.254', '192.168.10.50', '0.0.0.0'], answer: 0,
          explain: 'The default route is the one with Network Destination 0.0.0.0 and Netmask 0.0.0.0. Its Gateway is 192.168.10.1.',
        },
        {
          q: 'In route print, what does a gateway of "On-link" mean?', code: R.text(R.routePrint(WIN)),
          choices: ['The network is directly connected, so no gateway is needed', 'The link is down', 'The route was added with -p', 'The gateway is the internet'], answer: 0,
          explain: 'On-link: the destination is on a network the PC is connected to, so it delivers directly.',
        },
        {
          q: 'Which route in this Linux table sends traffic for 10.50.1.9?', code: R.text(R.linuxRoutes(LINUX)),
          choices: ['10.50.0.0/16 via 192.168.10.254', 'default via 192.168.10.1', '192.168.10.0/24 dev eth0', 'None: it\'s dropped'], answer: 0,
          explain: '10.50.1.9 is inside 10.50.0.0/16, which is more specific than the default route, so it goes to 192.168.10.254.',
        },
        {
          q: 'R1\'s table shows "Gateway of last resort is not set". What happens to a packet for a network that isn\'t in the table?',
          choices: ['It\'s dropped (and an ICMP unreachable is sent back)', 'It\'s sent out every interface', 'It goes to the first static route', 'It\'s sent back to where it came from'], answer: 0,
          explain: 'With no default route, a router has nowhere to send unknown destinations, so it drops them and usually tells the sender.',
        },
        {
          q: 'Which command shows the routing table on a Cisco router?',
          choices: ['show ip route', 'show route table', 'route print', 'ip route show'], answer: 0,
          explain: 'show ip route on Cisco IOS. route print is Windows and ip route (show) is Linux.',
        },
        {
          q: 'A route reads: O 10.5.0.0/16 [110/65] via 10.0.0.2, 00:03:10, Serial0/0/0. What does 10.0.0.2 tell you?',
          choices: ['The next-hop router\'s address', 'The router\'s own address', 'The destination network', 'The DNS server'], answer: 0,
          explain: '"via" is followed by the next hop: the neighbouring router the packet is handed to.',
        },
      ],
    },
  });
})();
