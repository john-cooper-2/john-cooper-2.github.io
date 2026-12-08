// study/data/static-routes.js
// Topic 5.5: configuring static routes on Cisco IOS, Windows and Linux. Learn mode is a 'scene' plus a
// syntax comparison; Practice has six terminal challenges (see practice.js, "Terminal challenges"),
// each a small network that only works once the right route is typed in.
(function () {
  'use strict';

  // ---------- Building blocks for the challenge networks ----------
  const host = (id, name, platform, ip, prefix, gateway, link) => ({
    id, name, kind: 'host', platform,
    interfaces: [{ name: platform === 'linux' ? 'eth0' : 'Ethernet', ip, prefix, link }],
    gateway,
  });
  const router = (id, name, interfaces, routes) => ({ id, name, kind: 'router', platform: 'cisco', interfaces, routes: routes || [] });
  const gi = (n, ip, prefix, link) => ({ name: `GigabitEthernet0/${n}`, ip, prefix, link });

  // PC1 — R1 — R2 — Server. R2 already knows the way back to PC1's network.
  const lineNet = (r1Routes, serial) => ({
    devices: {
      pc: host('pc', 'PC1', 'windows', '192.168.1.10', 24, '192.168.1.1', 'r1'),
      r1: router('r1', 'R1', [gi(0, '192.168.1.1', 24, 'pc'), serial ? { name: 'Serial0/0/0', ip: '10.0.12.1', prefix: 30, link: 'r2' } : gi(1, '10.0.12.1', 30, 'r2')], r1Routes),
      r2: router('r2', 'R2', [serial ? { name: 'Serial0/0/0', ip: '10.0.12.2', prefix: 30, link: 'r1' } : gi(0, '10.0.12.2', 30, 'r1'), gi(1, '192.168.2.1', 24, 'srv')],
        [{ code: 'S', net: '192.168.1.0', prefix: 24, via: '10.0.12.1' }]),
      srv: host('srv', 'Server', 'linux', '192.168.2.10', 24, '192.168.2.1', 'r2'),
    },
  });
  const lineScene = (serial) => ({
    title: `PC1 and R1 on 192.168.1.0/24, a ${serial ? 'serial' : ''} link from R1 to R2, and a server on 192.168.2.0/24`,
    size: [1040, 380],
    zones: [
      { id: 'a', x: 150, y: 190, r: 130, color: 'blue', label: '192.168.1.0/24' },
      { id: 'b', x: 890, y: 190, r: 130, color: 'green', label: '192.168.2.0/24' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 190, name: 'PC1', ip: '192.168.1.10' },
      { id: 'r1', type: 'router', x: 360, y: 190, name: 'R1', ip: `G0/0 .1.1 · ${serial ? 'S0/0/0' : 'G0/1'} 10.0.12.1` },
      { id: 'r2', type: 'router', x: 680, y: 190, name: 'R2', ip: `${serial ? 'S0/0/0' : 'G0/0'} 10.0.12.2 · G0/1 .2.1` },
      { id: 'srv', type: 'server', x: 920, y: 190, name: 'Server', ip: '192.168.2.10' },
    ],
    links: [{ from: 'pc', to: 'r1' }, { from: 'r1', to: 'r2', style: serial ? 'flow' : 'solid' }, { from: 'r2', to: 'srv' }],
    labels: [{ id: 'l12', type: 'tag', x: 520, y: 150, text: `10.0.12.0/30${serial ? ' · serial' : ''}` }],
    focus: [],
  });

  // PC1 — R1, which has two branches: R2 (192.168.2.0/24) and R3 (192.168.3.0/24).
  const forkNet = (r1Routes, r3Routes) => ({
    devices: {
      pc: host('pc', 'PC1', 'windows', '192.168.1.10', 24, '192.168.1.1', 'r1'),
      r1: router('r1', 'R1', [gi(0, '192.168.1.1', 24, 'pc'), gi(1, '10.0.12.1', 30, 'r2'), gi(2, '10.0.13.1', 30, 'r3')], r1Routes),
      r2: router('r2', 'R2', [gi(0, '10.0.12.2', 30, 'r1'), gi(1, '192.168.2.1', 24, 'srv2')], [{ code: 'S', net: '192.168.1.0', prefix: 24, via: '10.0.12.1' }]),
      r3: router('r3', 'R3', [gi(0, '10.0.13.2', 30, 'r1'), gi(1, '192.168.3.1', 24, 'srv3')], r3Routes || [{ code: 'S', net: '192.168.1.0', prefix: 24, via: '10.0.13.1' }]),
      srv2: host('srv2', 'Server 2', 'linux', '192.168.2.10', 24, '192.168.2.1', 'r2'),
      srv3: host('srv3', 'Server 3', 'linux', '192.168.3.10', 24, '192.168.3.1', 'r3'),
    },
  });
  const FORK_SCENE = {
    title: 'R1 connects PC1\'s network to R2 (192.168.2.0/24) and R3 (192.168.3.0/24)',
    size: [1040, 500],
    zones: [
      { id: 'a', x: 130, y: 250, r: 120, color: 'blue', label: '192.168.1.0/24' },
      { id: 'b', x: 880, y: 120, r: 110, color: 'green', label: '192.168.2.0/24' },
      { id: 'c', x: 880, y: 390, r: 110, color: 'violet', label: '192.168.3.0/24' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 250, name: 'PC1', ip: '192.168.1.10' },
      { id: 'r1', type: 'router', x: 340, y: 250, name: 'R1', ip: 'G0/1 10.0.12.1 · G0/2 10.0.13.1' },
      { id: 'r2', type: 'router', x: 620, y: 120, name: 'R2', ip: '10.0.12.2' },
      { id: 'r3', type: 'router', x: 620, y: 390, name: 'R3', ip: '10.0.13.2' },
      { id: 'srv2', type: 'server', x: 900, y: 120, name: 'Server 2', ip: '192.168.2.10' },
      { id: 'srv3', type: 'server', x: 900, y: 390, name: 'Server 3', ip: '192.168.3.10' },
    ],
    links: [
      { from: 'pc', to: 'r1' }, { from: 'r1', to: 'r2' }, { from: 'r1', to: 'r3' },
      { from: 'r2', to: 'srv2' }, { from: 'r3', to: 'srv3' },
    ],
    labels: [
      { id: 'cmd', type: 'code', near: 'r1', dy: 105, text: 'ip route 192.168.2.0 255.255.255.0 10.0.12.2', hidden: true },
      { id: 'back', type: 'code', near: 'r2', dy: -78, text: 'ip route 192.168.1.0 255.255.255.0 10.0.12.1', color: 'green', hidden: true },
      { id: 'none', type: 'code', near: 'r1', dy: 105, text: 'no route to 192.168.2.0/24', color: 'red', hidden: true },
      { id: 'n12', type: 'tag', x: 480, y: 160, text: '10.0.12.0/30' },
      { id: 'n13', type: 'tag', x: 480, y: 345, text: '10.0.13.0/30' },
    ],
    focus: ['r1'],
  };

  // PC on a LAN with two routers: the main gateway R1, and a lab router (.254) to 10.10.0.0/16.
  const labNet = (platform, name, ip) => ({
    devices: {
      pc: host('pc', name, platform, ip, 24, '192.168.1.1'),
      r1: router('r1', 'R1', [gi(0, '192.168.1.1', 24), gi(1, '203.0.113.2', 30)]),
      lab: router('lab', 'Lab router', [gi(0, '192.168.1.254', 24), gi(1, '10.10.0.1', 16, 'labsrv')]),
      labsrv: host('labsrv', 'Lab server', 'linux', '10.10.5.20', 16, '10.10.0.1'),
    },
  });
  const labScene = (type, name, ip) => ({
    title: `${name} on 192.168.1.0/24 with its default gateway R1 and a lab router leading to 10.10.0.0/16`,
    size: [1040, 440],
    zones: [{ id: 'lan', x: 300, y: 220, r: 200, color: 'blue', label: '192.168.1.0/24' }],
    devices: [
      { id: 'pc', type, x: 140, y: 220, name, ip },
      { id: 'r1', type: 'router', x: 420, y: 110, name: 'R1 (default gateway)', ip: '192.168.1.1' },
      { id: 'lab', type: 'router', x: 420, y: 330, name: 'Lab router', ip: '192.168.1.254' },
      { id: 'labsrv', type: 'server', x: 820, y: 330, name: 'Lab server', ip: '10.10.5.20/16' },
      { id: 'net', type: 'cloud', x: 820, y: 110, name: 'Internet' },
    ],
    links: [{ from: 'pc', to: 'r1' }, { from: 'pc', to: 'lab' }, { from: 'lab', to: 'labsrv' }, { from: 'r1', to: 'net' }],
    labels: [],
    focus: [],
  });

  // A route on a device, if it exists.
  const find = (dev, test) => (dev.routes || []).find((r) => (r.code || 'S') === 'S' && test(r));

  StudyData.add({
    id: 'static-routes',
    name: 'Configuring Static Routes',

    terms: [
      { term: 'Static route', def: 'A route an administrator enters by hand. It doesn\'t change unless someone changes it.' },
      { term: 'ip route', def: 'Cisco global configuration command: ip route <network> <mask> <next-hop | exit-interface> [AD].' },
      { term: 'route add', def: 'Windows command: route add <network> mask <mask> <gateway> [metric n].' },
      { term: 'route -p add', def: 'Windows: adds a persistent route that survives a restart.' },
      { term: 'ip route add', def: 'Linux command: sudo ip route add <network>/<prefix> via <gateway> [dev <interface>].' },
      { term: 'Next hop', def: 'The IP address of the neighbouring router to send the packet to. It must be on a network this device is connected to.' },
      { term: 'Exit interface', def: 'The local interface to send the packet out of. Best on point-to-point links like serial.' },
      { term: 'configure terminal', def: 'Enters global configuration mode on Cisco (conf t for short). Needed before ip route.' },
      { term: 'no ip route', def: 'Removes a static route on Cisco.' },
      { term: 'Persistent route', def: 'A route saved to survive a reboot: route -p on Windows, a config file on Linux, the startup config on Cisco.' },
      { term: 'Return route', def: 'The route back. Every router on the way back needs to know how to reach the sender too.' },
      { term: 'Routing loop', def: 'Routers keep handing a packet between each other until its TTL runs out, usually because of a wrong route.' },
    ],

    learn: {
      view: 'scene',
      scene: FORK_SCENE,
      intro: 'PC1 can\'t reach Server 2 yet. Press Play to see what R1 is missing, and what a static route does.',
      steps: [
        {
          caption: 'PC1 sends a packet to Server 2 (192.168.2.10). It reaches its gateway, R1, but R1 has **no route to 192.168.2.0/24**, so it drops it.',
          focus: ['pc', 'r1', 'pc-r1', 'none'], labels: ['none'],
          packet: { path: ['pc', 'r1'], label: '→ 192.168.2.10', drop: true },
          status: { r1: 'bad' },
        },
        {
          caption: 'Routers only know their **connected networks** on their own. R1 knows 192.168.1.0/24, 10.0.12.0/30 and 10.0.13.0/30, but nothing behind R2 or R3.',
          focus: ['r1', 'pc', 'n12', 'n13', 'r1-r2', 'r1-r3', 'pc-r1'],
        },
        {
          caption: 'The fix on R1: `ip route 192.168.2.0 255.255.255.0 10.0.12.2`: the **network**, its **mask**, and the **next hop**, R2\'s address on the link they share.',
          focus: ['r1', 'cmd', 'r2', 'r1-r2'], labels: ['cmd'],
        },
        {
          caption: 'Now R1 forwards the packet to R2, and R2 delivers it to Server 2 on its connected network.',
          focus: ['pc', 'r1', 'r2', 'srv2', 'pc-r1', 'r1-r2', 'r2-srv2', 'cmd'], labels: ['cmd'],
          packet: { path: ['pc', 'r1', 'r2', 'srv2'], label: '→ 192.168.2.10', color: 'green' },
          status: { srv2: 'ok' },
        },
        {
          caption: 'The reply needs a route **back**. R2 must know how to reach 192.168.1.0/24 too. Here it already has one: forgetting the return route is a very common mistake.',
          focus: ['srv2', 'r2', 'r1', 'pc', 'r2-srv2', 'r1-r2', 'pc-r1', 'back'], labels: ['cmd', 'back'],
          packet: { path: ['srv2', 'r2', 'r1', 'pc'], label: 'reply', color: 'green' },
          status: { pc: 'ok', srv2: 'ok' },
        },
        {
          caption: 'Server 3 still can\'t be reached: R1 needs **one route per remote network** (or a summary or default route). Each static route covers exactly the range you give it.',
          focus: ['r1', 'r3', 'srv3', 'r1-r3', 'r3-srv3'], labels: ['cmd'],
        },
      ],
      notes: [
        {
          title: 'The same route on three platforms',
          block: {
            type: 'syntax',
            commands: [
              {
                platform: 'Cisco IOS (global configuration mode)',
                parts: [
                  { t: 'ip route', label: 'the command', c: 0 },
                  { t: '192.168.2.0', label: 'destination network', c: 1 },
                  { t: '255.255.255.0', label: 'subnet mask, written out', c: 2 },
                  { t: '10.0.12.2', label: 'next hop (or an exit interface like g0/1)', c: 3 },
                  { t: '[130]', label: 'optional administrative distance', c: 4 },
                ],
                note: 'Type configure terminal (conf t) first. Remove it with no ip route … Save with copy running-config startup-config.',
              },
              {
                platform: 'Windows (Command Prompt as administrator)',
                parts: [
                  { t: 'route', label: 'the command', c: 0 },
                  { t: '-p', label: 'persistent: survives a restart', c: 5 },
                  { t: 'add' },
                  { t: '192.168.2.0', label: 'destination network', c: 1 },
                  { t: 'mask 255.255.255.0', label: 'subnet mask, written out', c: 2 },
                  { t: '10.0.12.2', label: 'gateway (next hop)', c: 3 },
                  { t: '[metric 5]', label: 'optional metric', c: 4 },
                ],
                note: 'No /24 here: the mask must be written out. View with route print; remove with route delete 192.168.2.0.',
              },
              {
                platform: 'Linux (as root)',
                parts: [
                  { t: 'sudo', label: 'run as root', c: 5 },
                  { t: 'ip route add', label: 'the command', c: 0 },
                  { t: '192.168.2.0/24', label: 'destination network with /prefix', c: 1 },
                  { t: 'via 10.0.12.2', label: 'gateway (next hop)', c: 3 },
                  { t: '[dev eth0]', label: 'optional exit interface', c: 4 },
                ],
                note: 'Gone after a reboot unless added to the network configuration (netplan, NetworkManager or /etc/network/interfaces). Remove with ip route del 192.168.2.0/24.',
              },
            ],
          },
        },
        {
          title: 'Next hop or exit interface?',
          list: [
            '**Next hop** (`… 10.0.12.2`): works on any link. The router finds the exit interface from the next hop\'s network.',
            '**Exit interface** (`… Serial0/0/0`): fine on **point-to-point** links, where there\'s only one device at the other end. On Ethernet, the router would have to ARP for every destination, so use a next hop (or both).',
          ],
        },
        {
          title: 'Why use static routes?',
          list: [
            '**Pros**: no routing protocol traffic, predictable, secure (nothing advertised), no extra CPU.',
            '**Cons**: they don\'t adapt when a link fails (unless floating) and become a lot of work in big networks.',
            'Typical uses: small networks, a **stub network** with only one way out, default routes to the ISP, and backups.',
          ],
        },
      ],
      caveats: [
        'A static route that names only an exit interface has AD 1 on current IOS, the same as one with a next hop. (Some older material says 0, as if it were connected.)',
        'The simulator checks that the next hop is on a connected network. Real IOS also accepts a next hop further away and looks it up recursively.',
        'Windows needs an elevated (administrator) Command Prompt to change routes; the simulator skips that.',
      ],
    },

    practice: {
      tabs: [
        { id: 'terminal', label: 'Fix the network', type: 'terminal', intro: 'Each network is missing a route, or has a wrong one. Type the commands to fix it; every change is tested straight away.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      complete: { quiz: 80, terminal: true },
      terminal: {
        challenges: [
          {
            id: 'sr-next-hop',
            title: 'Cisco: route with a next hop',
            goal: 'PC1 can\'t reach the server on 192.168.2.0/24. Add a static route on R1 using R2 as the next hop.',
            network: lineNet([]),
            device: 'r1', start: 'priv',
            scene: lineScene(false),
            tests: [{ from: 'pc', to: '192.168.2.10', label: 'PC1 → Server' }],
            target: '192.168.2.0/24',
            hints: [
              'ip route only works in global configuration mode: type configure terminal (conf t) first.',
              'The form is ip route <network> <mask> <next hop>. The network is 192.168.2.0 with mask 255.255.255.0.',
              'The next hop is R2\'s address on the link: 10.0.12.2.',
            ],
            answer: 'configure terminal, then ip route 192.168.2.0 255.255.255.0 10.0.12.2',
            explain: 'R1 now knows 192.168.2.0/24 is reached through R2, and R2 already had the route back.',
          },
          {
            id: 'sr-exit-iface',
            title: 'Cisco: route with an exit interface',
            goal: 'R1 and R2 are joined by a serial link. Add the route to 192.168.2.0/24 on R1 using the exit interface instead of a next hop.',
            network: lineNet([], true),
            device: 'r1', start: 'config',
            scene: lineScene(true),
            tests: [{ from: 'pc', to: '192.168.2.10', label: 'PC1 → Server' }],
            target: '192.168.2.0/24',
            verify: (net) => {
              const r = find(net.devices.r1, (x) => x.net === '192.168.2.0' && x.prefix === 24);
              return [{ ok: Boolean(r && r.iface === 'Serial0/0/0' && !r.via), text: 'The route names the exit interface, Serial0/0/0 (no next hop)' }];
            },
            hints: [
              'You\'re already in configuration mode. Check the interface names with do show ip interface brief.',
              'Put the interface where the next hop would go: ip route <network> <mask> <interface>.',
              'Interface names can be shortened, like s0/0/0.',
            ],
            answer: 'ip route 192.168.2.0 255.255.255.0 Serial0/0/0',
            explain: 'On a point-to-point link there\'s only one device at the other end, so naming the exit interface is enough.',
          },
          {
            id: 'sr-two-routes',
            title: 'Cisco: two remote networks',
            goal: 'PC1 needs to reach both Server 2 (192.168.2.0/24, behind R2) and Server 3 (192.168.3.0/24, behind R3). Add the routes R1 needs.',
            network: forkNet([]),
            device: 'r1', start: 'priv',
            scene: Object.assign({}, FORK_SCENE, { labels: FORK_SCENE.labels.filter((l) => !l.hidden), focus: [] }),
            tests: [
              { from: 'pc', to: '192.168.2.10', label: 'PC1 → Server 2' },
              { from: 'pc', to: '192.168.3.10', label: 'PC1 → Server 3' },
            ],
            hints: [
              'One static route covers one network, so you need two.',
              'Server 2\'s network is behind R2 (10.0.12.2); Server 3\'s is behind R3 (10.0.13.2).',
              'ip route 192.168.2.0 255.255.255.0 10.0.12.2, then the same idea for 192.168.3.0.',
            ],
            answer: 'conf t, ip route 192.168.2.0 255.255.255.0 10.0.12.2, ip route 192.168.3.0 255.255.255.0 10.0.13.2',
            explain: 'Each remote network needs its own route (or one summary route that covers both, with the same next hop).',
          },
          {
            id: 'sr-windows',
            title: 'Windows: persistent route',
            goal: 'The PC reaches the internet through R1, but the lab network 10.10.0.0/16 is behind the lab router (192.168.1.254). Add a route on the PC that survives a restart.',
            network: labNet('windows', 'PC', '192.168.1.50'),
            device: 'pc',
            scene: labScene('pc', 'PC', '192.168.1.50'),
            tests: [{ from: 'pc', to: '10.10.5.20', label: 'PC → Lab server' }],
            target: '10.10.0.0/16',
            verify: (net) => {
              const r = find(net.devices.pc, (x) => x.net === '10.10.0.0' && x.prefix === 16);
              return [{ ok: Boolean(r && r.persistent), text: r && !r.persistent ? 'The route works, but it isn\'t persistent: it would be gone after a restart (add -p)' : 'The route is persistent (added with -p)' }];
            },
            hints: [
              'Without a route, the PC sends lab traffic to its default gateway, R1, which doesn\'t know the lab.',
              'Windows syntax: route -p add <network> mask <mask> <gateway>.',
              'A /16 mask is 255.255.0.0, and the gateway is the lab router, 192.168.1.254.',
            ],
            answer: 'route -p add 10.10.0.0 mask 255.255.0.0 192.168.1.254',
            explain: 'The route is more specific than the default route, so lab traffic goes to the lab router and everything else still goes to R1. -p keeps it after a restart.',
          },
          {
            id: 'sr-linux',
            title: 'Linux: ip route add',
            goal: 'The Linux server web01 needs to reach the lab network 10.10.0.0/16 through the lab router (192.168.1.254). Add the route.',
            network: labNet('linux', 'web01', '192.168.1.60'),
            device: 'pc',
            scene: labScene('server', 'web01', '192.168.1.60'),
            tests: [{ from: 'pc', to: '10.10.5.20', label: 'web01 → Lab server' }],
            target: '10.10.0.0/16',
            hints: [
              'Changing routes needs root, so the command starts with sudo.',
              'Linux uses /prefix notation: ip route add <network>/<prefix> via <gateway>.',
              'sudo ip route add 10.10.0.0/16 via …: the gateway is the lab router.',
            ],
            answer: 'sudo ip route add 10.10.0.0/16 via 192.168.1.254',
            explain: 'web01 now sends lab traffic to the lab router. To keep it after a reboot, it would also go in the network configuration.',
          },
          {
            id: 'sr-fix-loop',
            title: 'Fix a wrong next hop',
            goal: 'Someone pointed R1\'s route for 192.168.2.0/24 at R3 by mistake. R3 sends everything it doesn\'t know back to R1, so packets go round in a loop. Fix R1\'s routing.',
            network: forkNet(
              [{ code: 'S', net: '192.168.2.0', prefix: 24, via: '10.0.13.2' }],
              [{ code: 'S', net: '0.0.0.0', prefix: 0, via: '10.0.13.1' }],
            ),
            device: 'r1', start: 'priv',
            scene: Object.assign({}, FORK_SCENE, { labels: FORK_SCENE.labels.filter((l) => !l.hidden), focus: [] }),
            tests: [{ from: 'pc', to: '192.168.2.10', label: 'PC1 → Server 2' }],
            target: '192.168.2.0/24',
            verify: (net) => [{ ok: !find(net.devices.r1, (x) => x.net === '192.168.2.0' && x.via === '10.0.13.2'), text: 'The wrong route through R3 (10.0.13.2) is removed' }],
            hints: [
              'Look first: show ip route, or show running-config to see the exact command that was used.',
              'Remove the wrong route with no ip route 192.168.2.0 255.255.255.0 10.0.13.2 (in configuration mode).',
              'Then add the right one: Server 2\'s network is behind R2, 10.0.12.2.',
            ],
            answer: 'conf t, no ip route 192.168.2.0 255.255.255.0 10.0.13.2, ip route 192.168.2.0 255.255.255.0 10.0.12.2',
            explain: 'With the wrong route gone and the right one in, packets go to R2. Adding the right route without removing the wrong one would leave two equal routes, and some traffic would still loop.',
          },
        ],
      },
      quiz: [
        {
          q: 'Which Cisco command adds a static route to 10.20.0.0/16 through 10.0.0.2?',
          choices: ['ip route 10.20.0.0 255.255.0.0 10.0.0.2', 'ip route 10.20.0.0/16 10.0.0.2', 'route add 10.20.0.0 mask 255.255.0.0 10.0.0.2', 'ip route add 10.20.0.0/16 via 10.0.0.2'], answer: 0,
          explain: 'IOS wants the mask written out, then the next hop. The other two forms are Windows and Linux.',
        },
        {
          q: 'Which Windows command adds a route to 10.20.0.0/16 through 192.168.1.254 that survives a restart?',
          choices: ['route -p add 10.20.0.0 mask 255.255.0.0 192.168.1.254', 'route add 10.20.0.0/16 192.168.1.254', 'route add -p 10.20.0.0 255.255.0.0', 'ip route add 10.20.0.0/16 via 192.168.1.254'], answer: 0,
          explain: '-p makes it persistent, and Windows needs the word mask before the mask.',
        },
        {
          q: 'Which Linux command adds a route to 10.20.0.0/16 through 192.168.1.254?',
          choices: ['sudo ip route add 10.20.0.0/16 via 192.168.1.254', 'sudo ip route 10.20.0.0 255.255.0.0 192.168.1.254', 'route print 10.20.0.0', 'sudo ip add route 10.20.0.0/16 192.168.1.254'], answer: 0,
          explain: 'ip route add, the network with its /prefix, then via and the gateway. It needs root, hence sudo.',
        },
        {
          q: 'An admin types ip route 10.2.0.0 255.255.255.0 10.0.12.2 and gets "% Invalid input detected". The prompt is R1#. What\'s wrong?',
          choices: ['They\'re not in global configuration mode', 'The mask is wrong', 'The next hop is unreachable', 'Static routes need an AD'], answer: 0,
          explain: 'ip route is a configuration command. R1# is privileged EXEC mode; configure terminal first gives R1(config)#.',
        },
        {
          q: 'R1 is 10.0.12.1/30 on the link to R2. What next hop should R1 use for routes through R2?',
          choices: ['10.0.12.2', '10.0.12.1', '10.0.12.3', '10.0.12.0'], answer: 0,
          explain: 'The next hop is the neighbour\'s address on the shared network. In a /30, .1 and .2 are the two hosts; .0 is the network and .3 the broadcast.',
        },
        {
          q: 'A static route is added on R1 to reach a server behind R2. Pings from the PC still fail; R2\'s table has no route to the PC\'s network. What\'s the problem?',
          choices: ['There\'s no return route on R2', 'R1\'s route has the wrong AD', 'The PC\'s mask is wrong', 'Static routes only work one hop'], answer: 0,
          explain: 'The request gets there but the reply can\'t get back. Every router on the return path needs a route too.',
        },
        {
          q: 'When is a static route with only an exit interface (no next hop) a good choice?',
          choices: ['On a point-to-point link, like a serial link', 'On a busy Ethernet LAN', 'For a default route to the internet over Ethernet', 'Never: it isn\'t allowed'], answer: 0,
          explain: 'With only one device at the other end, the interface is enough. On Ethernet, the router would ARP for every destination.',
        },
        {
          q: 'Which is an advantage of static routing over dynamic routing?',
          choices: ['No routing protocol traffic or CPU load', 'It adapts automatically to link failures', 'It scales best to large networks', 'It needs no configuration'], answer: 0,
          explain: 'Static routes are quiet and predictable, but they don\'t adapt and need configuring by hand.',
        },
        {
          q: 'Which command removes the Cisco static route ip route 10.2.0.0 255.255.255.0 10.0.12.2?',
          choices: ['no ip route 10.2.0.0 255.255.255.0 10.0.12.2', 'delete ip route 10.2.0.0', 'route delete 10.2.0.0', 'ip route remove 10.2.0.0'], answer: 0,
          explain: 'On Cisco, "no" in front of a configuration command undoes it.',
        },
        {
          q: 'An admin types route add 10.20.0.0 192.168.1.254 on Windows, without a mask. What route is added?',
          choices: ['A route to just the address 10.20.0.0 (a /32)', 'A route to 10.20.0.0/16', 'A route to 10.20.0.0/8, based on its class', 'Nothing: the command fails'], answer: 0,
          explain: 'With no mask, Windows uses 255.255.255.255: a host route to that one address.',
        },
        {
          q: 'A network has one branch office with a single link to HQ. What\'s the simplest way to route the branch\'s traffic?',
          choices: ['A static default route on the branch router pointing to HQ', 'Run BGP between them', 'Run OSPF with many areas', 'A static route to every network on the internet'], answer: 0,
          explain: 'A stub network with only one way out is the classic place for a static (default) route.',
        },
      ],
    },
  });
})();
