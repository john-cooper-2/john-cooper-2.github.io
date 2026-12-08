// study/data/default-routes.js
// Topic 5.6: default routes and the gateway of last resort. Learn mode is a 'scene' with a branch
// router whose only way out is the ISP; Practice has three terminal challenges (Cisco, Windows, Linux).
(function () {
  'use strict';

  const R = window.StudyRouting;

  const gi = (n, ip, prefix, link) => ({ name: `GigabitEthernet0/${n}`, ip, prefix, link });

  // host — R1 — ISP — two internet servers. R1 knows the internal network 10.8.0.0/16 through R2.
  // (In real life R1 would also NAT the private addresses; the ISP here simply routes them back.)
  const network = (hostDev, r1Routes) => ({
    devices: {
      pc: hostDev,
      r1: {
        id: 'r1', name: 'R1', kind: 'router', platform: 'cisco',
        interfaces: [gi(0, '192.168.1.1', 24, 'pc'), gi(1, '203.0.113.2', 30, 'isp'), gi(2, '10.0.12.1', 30, 'r2')],
        routes: [{ code: 'S', net: '10.8.0.0', prefix: 16, via: '10.0.12.2' }].concat(r1Routes),
      },
      r2: {
        id: 'r2', name: 'R2', kind: 'router', platform: 'cisco',
        interfaces: [gi(0, '10.0.12.2', 30, 'r1'), gi(1, '10.8.0.1', 16, 'files')],
        routes: [{ code: 'S', net: '0.0.0.0', prefix: 0, via: '10.0.12.1' }],
      },
      files: { id: 'files', name: 'File server', kind: 'host', platform: 'linux', interfaces: [{ name: 'eth0', ip: '10.8.0.20', prefix: 16 }], gateway: '10.8.0.1' },
      isp: {
        id: 'isp', name: 'ISP', kind: 'router', platform: 'cisco',
        interfaces: [gi(0, '203.0.113.1', 30, 'r1'), gi(1, '198.51.100.1', 24, 'web'), gi(2, '192.0.2.1', 24, 'dns')],
        routes: [{ code: 'S', net: '192.168.1.0', prefix: 24, via: '203.0.113.2' }],
      },
      web: { id: 'web', name: 'Web server', kind: 'host', platform: 'linux', interfaces: [{ name: 'eth0', ip: '198.51.100.10', prefix: 24 }], gateway: '198.51.100.1' },
      dns: { id: 'dns', name: 'DNS server', kind: 'host', platform: 'linux', interfaces: [{ name: 'eth0', ip: '192.0.2.53', prefix: 24 }], gateway: '192.0.2.1' },
    },
  });
  const PC = (platform, name, ip, gateway) => ({
    id: 'pc', name, kind: 'host', platform, interfaces: [{ name: platform === 'linux' ? 'eth0' : 'Ethernet', ip, prefix: 24, link: 'r1' }], gateway,
  });
  const DEFAULT = { code: 'S', net: '0.0.0.0', prefix: 0, via: '203.0.113.1' };

  const scene = (pcName, pcType) => ({
    title: `${pcName} behind branch router R1, which connects to an internal router R2 and to the ISP`,
    size: [1040, 520],
    zones: [{ id: 'inet', x: 830, y: 150, r: 170, color: 'violet', label: 'Internet' }],
    devices: [
      { id: 'pc', type: pcType, x: 100, y: 300, name: pcName, ip: '192.168.1.0/24' },
      { id: 'r1', type: 'router', x: 320, y: 300, name: 'R1', ip: 'G0/1 203.0.113.2 · G0/2 10.0.12.1' },
      { id: 'r2', type: 'router', x: 560, y: 430, name: 'R2', ip: '10.0.12.2' },
      { id: 'files', type: 'server', x: 820, y: 430, name: 'File server', ip: '10.8.0.20 (10.8.0.0/16)' },
      { id: 'isp', type: 'router', x: 560, y: 150, name: 'ISP', ip: '203.0.113.1' },
      { id: 'web', type: 'server', x: 850, y: 90, name: 'Web server', ip: '198.51.100.10' },
      { id: 'dns', type: 'server', x: 850, y: 230, name: 'DNS server', ip: '192.0.2.53' },
    ],
    links: [
      { from: 'pc', to: 'r1' }, { from: 'r1', to: 'isp' }, { from: 'r1', to: 'r2' }, { from: 'r2', to: 'files' },
      { from: 'isp', to: 'web' }, { from: 'isp', to: 'dns' },
    ],
    labels: [
      { id: 'def', type: 'code', near: 'r1', dy: -110, dx: -40, text: 'S* 0.0.0.0/0 via 203.0.113.1', color: 'violet', hidden: true },
      { id: 'spec', type: 'code', near: 'r1', dy: 110, dx: -40, text: 'S 10.8.0.0/16 via 10.0.12.2', color: 'green', hidden: true },
      { id: 'glr', type: 'code', x: 300, y: 60, text: 'Gateway of last resort is 203.0.113.1 to network 0.0.0.0', hidden: true },
    ],
    focus: ['r1'],
  });

  const R1_DEMO = network(PC('windows', 'PCs', '192.168.1.10', '192.168.1.1'), [DEFAULT]).devices.r1;
  const brief = (dev) => R.text(R.showIpRoute(dev)).split('\n').filter((l) => !l.startsWith('Codes:') && !l.startsWith('       ')).join('\n');

  const tests = [
    { from: 'pc', to: '198.51.100.10', label: 'PC → Web server' },
    { from: 'pc', to: '192.0.2.53', label: 'PC → DNS server' },
  ];
  // A default route on device id: 0.0.0.0/0 (or a gateway setting, for hosts).
  const hasDefault = (net, id, via) => {
    const d = net.devices[id];
    return (d.routes || []).some((r) => r.prefix === 0 && r.via === via) || d.gateway === via;
  };

  StudyData.add({
    id: 'default-routes',
    name: 'Default Routes',

    terms: [
      { term: 'Default route', def: '0.0.0.0/0: the route used when no more specific route matches. Every address matches it.' },
      { term: 'Gateway of last resort', def: 'Cisco\'s name for the default route\'s next hop, shown at the top of show ip route.' },
      { term: 'Quad zero', def: 'Nickname for the default route: 0.0.0.0 0.0.0.0.' },
      { term: 'S*', def: 'A static route marked as a candidate default in show ip route.' },
      { term: 'Default gateway', def: 'On a host, the default route: where it sends everything not on its own network.' },
      { term: 'Stub network', def: 'A network with only one way out. A default route is all it needs.' },
      { term: 'ip route 0.0.0.0 0.0.0.0 <next hop>', def: 'Cisco command for a static default route.' },
      { term: 'default via', def: 'How Linux ip route shows the default route.' },
      { term: '"Gateway of last resort is not set"', def: 'The router has no default route: packets to unknown networks are dropped.' },
    ],

    learn: {
      view: 'scene',
      scene: scene('PCs', 'pc'),
      intro: 'R1 knows its own networks and one internal route. Everything else is the internet. Press Play to see how one default route covers it.',
      steps: [
        {
          caption: 'R1 has a route to the internal network **10.8.0.0/16** through R2, and its connected networks. It can\'t list every network on the internet.',
          focus: ['r1', 'r2', 'files', 'r1-r2', 'r2-files', 'spec'], labels: ['spec'],
        },
        {
          caption: 'So it has a **default route**: `ip route 0.0.0.0 0.0.0.0 203.0.113.1`. 0.0.0.0/0 matches **every** address. In show ip route it\'s marked **S\\*** (static, candidate default).',
          focus: ['r1', 'isp', 'r1-isp', 'def'], labels: ['spec', 'def'],
        },
        {
          caption: 'Its next hop becomes the **gateway of last resort**, printed at the top of show ip route.',
          focus: ['r1', 'glr', 'def'], labels: ['spec', 'def', 'glr'],
        },
        {
          caption: 'A packet for the **file server (10.8.0.20)** matches both 10.8.0.0/16 and 0.0.0.0/0. The /16 is longer, so it wins: the default route **loses to anything more specific**.',
          focus: ['pc', 'r1', 'r2', 'files', 'pc-r1', 'r1-r2', 'r2-files', 'spec'], labels: ['spec', 'def'],
          packet: { path: ['pc', 'r1', 'r2', 'files'], label: '→ 10.8.0.20', color: 'green' },
          status: { files: 'ok' },
        },
        {
          caption: 'A packet for the **web server (198.51.100.10)** matches only the default route, so it goes to the ISP.',
          focus: ['pc', 'r1', 'isp', 'web', 'pc-r1', 'r1-isp', 'isp-web', 'def'], labels: ['spec', 'def'],
          packet: { path: ['pc', 'r1', 'isp', 'web'], label: '→ 198.51.100.10', color: 'violet' },
          status: { web: 'ok' },
        },
        {
          caption: 'Hosts work the same way: a PC\'s **default gateway** is its default route. R2 has one too, pointing at R1: it\'s a **stub** with only one way out.',
          focus: ['pc', 'r1', 'r2', 'pc-r1', 'r1-r2'], labels: ['def'],
        },
      ],
      notes: [
        {
          title: 'Default routes on each platform',
          list: [
            '**Cisco**: `ip route 0.0.0.0 0.0.0.0 203.0.113.1` (shows as S\\*, and sets the gateway of last resort).',
            '**Windows**: set the default gateway in the adapter settings, or `route -p add 0.0.0.0 mask 0.0.0.0 192.168.1.1`.',
            '**Linux**: `sudo ip route add default via 192.168.1.1` (`default` is short for 0.0.0.0/0).',
            'A dynamic protocol can hand out a default too, for example OSPF\'s **default-information originate**.',
          ],
        },
        {
          title: 'R1\'s table',
          block: { type: 'code', title: 'R1#show ip route (legend left out)', text: brief(R1_DEMO) },
        },
        {
          title: 'Things to remember',
          list: [
            '0.0.0.0/0 has a prefix length of **0**, the shortest possible, so **any** other matching route beats it.',
            'No default route means **"Gateway of last resort is not set"**: unknown destinations are dropped and the sender gets an ICMP "destination unreachable".',
            'Two routers that point their default routes at each other, with no real way out, make a **routing loop** for unknown addresses.',
          ],
        },
      ],
      caveats: [
        'Private addresses like 192.168.1.0/24 aren\'t routed on the internet: in real life R1 would use NAT. The ISP here routes them back so the simulation stays about routing.',
        'IOS also has ip default-network and ip default-gateway (the second only for switches or routers with routing turned off). They\'re rarely asked about.',
      ],
    },

    practice: {
      tabs: [
        { id: 'terminal', label: 'Add a default route', type: 'terminal', intro: 'Three devices that can only reach what they know. Give each one a default route.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      complete: { quiz: 80, terminal: true },
      terminal: {
        challenges: [
          {
            id: 'def-cisco',
            title: 'Cisco: default to the ISP',
            goal: 'R1 has no route to the internet. Add a default route to the ISP (203.0.113.1) so the PCs can reach every internet address, not just these two servers.',
            network: network(PC('windows', 'PC', '192.168.1.10', '192.168.1.1'), []),
            device: 'r1', start: 'priv',
            scene: Object.assign(scene('PC', 'pc'), { focus: [] }),
            tests,
            verify: (net) => [{ ok: hasDefault(net, 'r1', '203.0.113.1'), text: 'R1 has a default route (0.0.0.0 0.0.0.0) to 203.0.113.1' }],
            hints: [
              'Enter configuration mode with configure terminal.',
              'A default route is a static route to network 0.0.0.0 with mask 0.0.0.0.',
              'ip route 0.0.0.0 0.0.0.0 followed by the ISP\'s address.',
            ],
            answer: 'conf t, then ip route 0.0.0.0 0.0.0.0 203.0.113.1',
            explain: 'One route now covers every address R1 doesn\'t know about. show ip route lists it as S* and sets the gateway of last resort to 203.0.113.1.',
          },
          {
            id: 'def-windows',
            title: 'Windows: missing gateway',
            goal: 'This PC has no default gateway, so it can only reach its own network. Add a default route through R1 (192.168.1.1).',
            network: network(PC('windows', 'PC', '192.168.1.10'), [DEFAULT]),
            device: 'pc',
            scene: Object.assign(scene('PC', 'pc'), { focus: [] }),
            tests,
            verify: (net) => [{ ok: hasDefault(net, 'pc', '192.168.1.1'), text: 'The PC has a default route (0.0.0.0 mask 0.0.0.0) to 192.168.1.1' }],
            hints: [
              'Check with route print or ipconfig: there\'s no 0.0.0.0 route and no default gateway.',
              'Windows syntax: route add <network> mask <mask> <gateway>.',
              'The "network" for a default route is 0.0.0.0 with mask 0.0.0.0.',
            ],
            answer: 'route add 0.0.0.0 mask 0.0.0.0 192.168.1.1 (add -p to keep it after a restart)',
            explain: 'That\'s exactly what setting a default gateway does. Normally DHCP or the adapter settings provide it.',
          },
          {
            id: 'def-linux',
            title: 'Linux: default via',
            goal: 'This Linux machine has no default route. Add one through R1 (192.168.1.1).',
            network: network(PC('linux', 'web01', '192.168.1.60'), [DEFAULT]),
            device: 'pc',
            scene: Object.assign(scene('web01', 'server'), { focus: [] }),
            tests: tests.map((t) => Object.assign({}, t, { label: t.label.replace('PC', 'web01') })),
            verify: (net) => [{ ok: hasDefault(net, 'pc', '192.168.1.1'), text: 'web01 has a default route to 192.168.1.1' }],
            hints: [
              'ip route shows only the connected network: there\'s no "default via" line.',
              'Changing routes needs sudo.',
              'The word default stands for 0.0.0.0/0: sudo ip route add default via …',
            ],
            answer: 'sudo ip route add default via 192.168.1.1',
            explain: 'ip route now starts with "default via 192.168.1.1 dev eth0".',
          },
        ],
      },
      quiz: [
        {
          q: 'Which Cisco command creates a default route through 203.0.113.1?',
          choices: ['ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'ip route 255.255.255.255 0.0.0.0 203.0.113.1', 'ip default 203.0.113.1', 'ip route 0.0.0.0 255.255.255.255 203.0.113.1'], answer: 0,
          explain: 'Network 0.0.0.0 with mask 0.0.0.0 (a /0) matches every address.',
        },
        {
          q: 'A router has routes to 10.0.0.0/8 and 0.0.0.0/0. Which does it use for 10.4.4.4?',
          choices: ['10.0.0.0/8', '0.0.0.0/0', 'Both', 'Neither'], answer: 0,
          explain: 'Both match, and the /8 is longer. The default route only wins when nothing else matches.',
        },
        {
          q: 'What does "Gateway of last resort is not set" mean?',
          choices: ['There is no default route', 'The router has no interfaces up', 'The router can\'t reach its neighbours', 'DHCP has failed'], answer: 0,
          explain: 'Without a default route, packets to networks not in the table are dropped.',
        },
        {
          q: 'What does the * in "S* 0.0.0.0/0 [1/0] via 203.0.113.1" mean?',
          choices: ['Candidate default route', 'The route is down', 'The route was learned by BGP', 'It\'s the best of several routes'], answer: 0,
          explain: 'In the IOS legend, * marks a candidate default. S* is a static default route.',
        },
        {
          q: 'On Linux, which line in ip route output is the default gateway?',
          choices: ['default via 192.168.1.1 dev eth0', '192.168.1.0/24 dev eth0 proto kernel scope link', '127.0.0.0/8 dev lo', 'broadcast 192.168.1.255 dev eth0'], answer: 0,
          explain: '"default" is 0.0.0.0/0, and via gives the gateway.',
        },
        {
          q: 'Where is a default route most useful?',
          choices: ['A stub network with only one link out', 'The core of the internet', 'Between two routers that both have many links', 'On a switch that only forwards frames'], answer: 0,
          explain: 'With only one way out, there\'s no choice to make: one default route covers everything.',
        },
        {
          q: 'In Windows route print, how does the default gateway appear?',
          choices: ['Network Destination 0.0.0.0, Netmask 0.0.0.0', 'Network Destination 255.255.255.255', 'Network Destination 127.0.0.0', 'Network Destination 224.0.0.0'], answer: 0,
          explain: 'The default route is 0.0.0.0 with mask 0.0.0.0. 255.255.255.255 is broadcast, 127.0.0.0 loopback and 224.0.0.0 multicast.',
        },
        {
          q: 'What is the prefix length of a default route?',
          choices: ['/0', '/32', '/8', '/24'], answer: 0,
          explain: '0.0.0.0/0: no bits need to match, so it matches every address.',
        },
      ],
    },
  });
})();
