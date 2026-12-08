// study/data/static-ip.js
// Static IP addresses. Learn mode is a 'scene': an office where the server and printer have
// addresses typed in by an admin, while the PCs get theirs from DHCP. The steps cover the four
// settings, which devices need static addresses, and the classic mistakes (wrong gateway,
// duplicate address). Practice: a sort of devices (static or DHCP), a quiz, matching and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'An office network: a server and printer with static addresses, PCs using DHCP, and a router',
    size: [1040, 540],
    zones: [
      { id: 'static', x: 200, y: 280, r: 170, color: 'amber', label: 'Static: typed in by an admin' },
      { id: 'dyn', x: 800, y: 280, r: 170, color: 'green', label: 'Dynamic: from DHCP' },
    ],
    devices: [
      { id: 'srv', type: 'server', x: 170, y: 180, name: 'File server', ip: '192.168.1.5 (static)', role: 'Everyone connects to it by address, so its address must never change.' },
      { id: 'prn', type: 'server', x: 170, y: 390, name: 'Printer', ip: '192.168.1.6 (static)', role: 'PCs have the printer\'s address saved, so it gets a static one too.' },
      { id: 'sw', type: 'switch', x: 500, y: 280, name: 'Switch' },
      { id: 'rt', type: 'router', x: 500, y: 90, name: 'Router', ip: '192.168.1.1 (static)', role: 'The default gateway, and the DHCP server for the PCs. Gateways always have static addresses.' },
      { id: 'pc1', type: 'pc', x: 820, y: 180, name: 'PC 1', ip: '192.168.1.101 (DHCP)', role: 'Gets its address automatically. It may change; nobody needs to know it.' },
      { id: 'pc2', type: 'pc', x: 820, y: 390, name: 'PC 2', ip: '192.168.1.102 (DHCP)', role: 'Gets its address automatically.' },
    ],
    links: [
      { from: 'srv', to: 'sw' },
      { from: 'prn', to: 'sw' },
      { from: 'rt', to: 'sw' },
      { from: 'pc1', to: 'sw' },
      { from: 'pc2', to: 'sw' },
    ],
    labels: [
      { id: 'cfg-ip', type: 'code', near: 'prn', dx: 10, dy: 64, text: 'IP       192.168.1.6', hidden: true },
      { id: 'cfg-mask', type: 'code', near: 'prn', dx: 10, dy: 94, text: 'Mask     255.255.255.0', hidden: true },
      { id: 'cfg-gw', type: 'code', near: 'prn', dx: 10, dy: 124, text: 'Gateway  192.168.1.1', hidden: true },
      { id: 'cfg-gw-bad', type: 'code', near: 'prn', dx: 10, dy: 124, text: 'Gateway  192.168.1.254 ✗', color: 'red', hidden: true },
      { id: 'cfg-dns', type: 'code', near: 'prn', dx: 10, dy: 154, text: 'DNS      192.168.1.1', hidden: true },
      { id: 'ip-srv', type: 'code', near: 'srv', dy: -64, text: '192.168.1.5', color: 'amber' },
      { id: 'ip-pc1', type: 'code', near: 'pc1', dy: -64, text: '192.168.1.101', color: 'green', hidden: true },
      { id: 'pool', type: 'tag', x: 800, y: 500, text: 'DHCP pool: 192.168.1.100 – 192.168.1.199', color: 'green', hidden: true },
      { id: 'dup', type: 'tag', x: 500, y: 470, text: 'Address conflict: two devices claim 192.168.1.101', color: 'red', hidden: true },
    ],
    focus: ['srv', 'prn', 'rt', 'ip-srv'],
  };

  const DEVICES = [
    { id: 'd1', text: 'A file server everyone maps a drive to', answer: 'Static', why: 'Clients connect to it by address (or a DNS name that points at one), so it must not change.' },
    { id: 'd2', text: 'The router that is the default gateway', answer: 'Static', why: 'Every host has the gateway\'s address configured; if it changed, nobody could leave the network.' },
    { id: 'd3', text: 'A network printer', answer: 'Static', why: 'PCs save the printer\'s address. A static address (or a DHCP reservation) keeps printing working.' },
    { id: 'd4', text: 'The DNS server', answer: 'Static', why: 'Clients are told the DNS server\'s address, so it has to stay put.' },
    { id: 'd5', text: 'A managed switch\'s management address', answer: 'Static', why: 'Admins connect to it by address to manage it.' },
    { id: 'd6', text: 'A visitor\'s laptop on guest Wi-Fi', answer: 'DHCP', why: 'It comes and goes and nobody needs to reach it: DHCP is ideal.' },
    { id: 'd7', text: 'Staff desktop PCs', answer: 'DHCP', why: 'There are many of them and nothing connects to them by address. DHCP saves the work and avoids mistakes.' },
    { id: 'd8', text: 'Employees\' phones on the office Wi-Fi', answer: 'DHCP', why: 'Phones join and leave constantly: let DHCP handle them.' },
    { id: 'd9', text: 'A tablet in the meeting room', answer: 'DHCP', why: 'Nothing needs to find it by address.' },
    { id: 'd10', text: 'Laptops that move between offices', answer: 'DHCP', why: 'A static address would be wrong in every other office. DHCP gives the right settings wherever they are.' },
  ];

  const PAIRS = [
    { id: 's-ip', term: 'IP address', answer: 'This device\'s own address: 192.168.1.6' },
    { id: 's-mask', term: 'Subnet mask', answer: 'Which part is the network: 255.255.255.0' },
    { id: 's-gw', term: 'Default gateway', answer: 'The router to send other networks\' traffic to' },
    { id: 's-dns', term: 'DNS server', answer: 'Where to look up names like example.com' },
    { id: 's-res', term: 'DHCP reservation', answer: 'DHCP always gives one MAC address the same IP' },
    { id: 's-excl', term: 'DHCP exclusion', answer: 'Addresses the DHCP server must never hand out' },
    { id: 's-conflict', term: 'IP conflict', answer: 'Two devices using the same address' },
    { id: 's-apipa', term: '169.254.x.x', answer: 'What a DHCP client gives itself if no server answers' },
  ];

  StudyData.add({
    id: 'static-ip',
    name: 'Static IP',

    terms: [
      { term: 'Static IP address', def: 'An address typed into the device by an admin. It never changes unless someone changes it.' },
      { term: 'Dynamic IP address', def: 'An address leased automatically from a DHCP server. It can change over time.' },
      { term: 'Default gateway', def: 'The router a host sends traffic to when the destination is on another network.' },
      { term: 'DNS server setting', def: 'The address the device asks to turn names into IP addresses.' },
      { term: 'DHCP reservation', def: 'A DHCP setting that always gives the same address to one MAC address: a "static" address managed centrally.' },
      { term: 'DHCP exclusion', def: 'A range inside the DHCP scope that the server won\'t hand out, kept free for static addresses.' },
      { term: 'IP address conflict', def: 'Two devices on a network using the same address. Both lose connectivity on and off.' },
      { term: 'APIPA', def: '169.254.x.x: what a device set to DHCP gives itself when no DHCP server answers.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Some devices need an address that never changes. Press Play to see which ones, what has to be typed in, and what goes wrong when it\'s typed wrong.',
      steps: [
        {
          caption: 'A **static IP** is typed in by hand and **never changes**. A **dynamic** address comes from [DHCP](#dhcp) automatically. Most devices use DHCP; a few need static addresses.',
          focus: ['srv', 'prn', 'rt', 'pc1', 'pc2', 'ip-srv'],
          labels: [],
        },
        {
          caption: 'Devices **other things connect to** need addresses that don\'t move: **servers**, **printers**, the **router** (default gateway), DNS servers and the management addresses of switches and access points.',
          focus: ['srv', 'prn', 'rt', 'ip-srv'],
          labels: [],
        },
        {
          caption: 'Setting a static address means typing **four settings**: the **IP address**, the **subnet mask**, the **default gateway** and the **DNS server**. DHCP normally provides all four.',
          focus: ['prn', 'cfg-ip', 'cfg-mask', 'cfg-gw', 'cfg-dns'],
          labels: ['cfg-ip', 'cfg-mask', 'cfg-gw', 'cfg-dns'],
        },
        {
          caption: 'A typo in the **gateway** is a classic fault: the printer still works for PCs on the **same network**, but can\'t reach anything beyond it, like a cloud print service. Nothing answers at 192.168.1.254.',
          focus: ['prn', 'sw', 'rt', 'prn-sw', 'cfg-ip', 'cfg-mask', 'cfg-gw-bad', 'cfg-dns'],
          labels: ['cfg-ip', 'cfg-mask', 'cfg-gw-bad', 'cfg-dns'],
          packet: { path: ['prn', 'sw'], label: 'to .254?', color: 'red', drop: true },
          status: { prn: 'bad' },
        },
        {
          caption: 'PCs get addresses from the **DHCP pool**, here .100 to .199. Static addresses should sit **outside** the pool (the server is .5, the printer .6), or be **excluded** from it.',
          focus: ['pc1', 'pc2', 'rt', 'pool', 'ip-pc1', 'ip-srv'],
          labels: ['pool', 'ip-pc1'],
          packet: { path: ['rt', 'sw', 'pc1'], label: 'lease .101', color: 'green' },
          status: { pc1: 'ok' },
        },
        {
          caption: 'If someone gives a device a static **.101**, inside the pool, DHCP may hand the same address to a PC: an **IP conflict**, and both lose connectivity on and off. A **DHCP reservation** avoids this: the same address every time, managed in one place.',
          focus: ['pc1', 'srv', 'dup', 'pool'],
          labels: ['dup', 'pool'],
          status: { pc1: 'bad', srv: 'bad' },
        },
      ],
      notes: [
        {
          title: 'Static or DHCP?',
          list: [
            '**Static** (or a DHCP reservation): servers, printers, routers and gateways, firewalls, DNS and DHCP servers, switches and access points (their management address), IP cameras that a recorder connects to.',
            '**DHCP**: PCs, laptops, phones, tablets, guest devices: anything that nothing else needs to find by address.',
            '**DHCP reservation**: a good middle ground. The device keeps DHCP settings, but always gets the same address, and changes are made centrally.',
          ],
        },
        {
          title: 'Setting a static address',
          block: {
            type: 'syntax',
            commands: [
              {
                platform: 'Windows (Command Prompt as administrator)',
                parts: [
                  { t: 'netsh interface ip set address' },
                  { t: '"Ethernet"', label: 'adapter name', c: 5 },
                  { t: 'static' },
                  { t: '192.168.1.6', label: 'IP address', c: 1 },
                  { t: '255.255.255.0', label: 'subnet mask', c: 2 },
                  { t: '192.168.1.1', label: 'default gateway', c: 3 },
                ],
                note: 'DNS is set separately: netsh interface ip set dns "Ethernet" static 192.168.1.1. Or use Settings → Network → Edit IP assignment → Manual.',
              },
              {
                platform: 'Linux (iproute2, until the next reboot)',
                parts: [
                  { t: 'ip addr add' },
                  { t: '192.168.1.6/24', label: 'IP address and prefix (the mask)', c: 1 },
                  { t: 'dev eth0', label: 'interface', c: 5 },
                ],
                note: 'Then the gateway: ip route add default via 192.168.1.1. To make it permanent, use the distribution\'s network config (netplan, NetworkManager or /etc/network/interfaces).',
              },
              {
                platform: 'Cisco router interface',
                parts: [
                  { t: 'ip address' },
                  { t: '192.168.1.1', label: 'IP address', c: 1 },
                  { t: '255.255.255.0', label: 'subnet mask', c: 2 },
                ],
                note: 'In interface configuration mode (interface g0/0), followed by no shutdown.',
              },
            ],
          },
        },
        {
          title: 'Troubleshooting a static address',
          list: [
            '**Can reach the local network but nothing beyond:** check the default gateway.',
            '**Can reach addresses but not names:** check the DNS server setting.',
            '**Some local devices unreachable:** check the subnet mask matches the rest of the network.',
            '**Connectivity drops in and out, "duplicate address" warnings:** an IP conflict. Find the other device with `arp -a`, and move one of them.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'If other devices need to find it, make it static. If it only goes out to find others, DHCP is fine.',
            'Four boxes to fill in: address, mask, gateway, DNS. Miss one and something breaks.',
          ],
        },
      ],
      caveats: [
        'ISPs also talk about "static IP": a public address that doesn\'t change, usually for a fee, needed for hosting servers or some VPNs. The idea is the same, but it\'s set by the ISP.',
        'IPv6 hosts usually configure themselves (SLAAC) or use DHCPv6; static IPv6 addresses are mainly for servers and routers.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'Static or DHCP?', type: 'sort', intro: 'Should each device get a static address (or reservation), or use DHCP? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: DEVICES,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Static', 'DHCP'],
        question: 'Static address or DHCP?',
        noun: 'devices',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => r.why,
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'static-terms', label: 'Setting → Meaning', items: PAIRS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'Which device should normally have a static IP address?', choices: ['A network printer', 'A visitor\'s laptop', 'A staff smartphone', 'A desktop PC'], answer: 0, explain: 'Other devices connect to the printer by address, so it shouldn\'t change. Client devices use DHCP.' },
        { q: 'A PC with a static address can reach other PCs on its subnet but not the internet. Which setting is most likely wrong?', choices: ['Default gateway', 'Subnet mask', 'MAC address', 'Hostname'], answer: 0, explain: 'Local traffic doesn\'t use the gateway; everything off the subnet does. A wrong gateway breaks only the remote traffic.' },
        { q: 'A PC with a static address can ping 8.8.8.8 but can\'t open websites by name. What should be checked?', choices: ['The DNS server setting', 'The default gateway', 'The subnet mask', 'The cable'], answer: 0, explain: 'Reaching an IP address proves the gateway works. Failing on names points to DNS.' },
        { q: 'Which four settings make up a typical static IPv4 configuration?', choices: ['IP address, subnet mask, default gateway, DNS server', 'IP address, MAC address, gateway, hostname', 'IP address, DHCP server, lease time, DNS server', 'MAC address, subnet mask, VLAN, DNS server'], answer: 0, explain: 'These four are what DHCP would otherwise supply.' },
        { q: 'Users report a "duplicate IP address" warning on a printer with a static address. What is the best long-term fix?', choices: ['Exclude the printer\'s address from the DHCP pool, or use a reservation', 'Restart the printer every morning', 'Give every PC a static address', 'Shorten the DHCP lease time'], answer: 0, explain: 'The DHCP server handed the printer\'s address to someone else. Keep static addresses out of the pool.' },
        { q: 'What is a DHCP reservation?', choices: ['The DHCP server always gives the same IP to a particular MAC address', 'A range of addresses DHCP never hands out', 'A backup DHCP server', 'A lease that never expires on any device'], answer: 0, explain: 'A reservation ties an address to a MAC address, so the device gets a predictable address while still using DHCP.' },
        { q: 'Why should the default gateway have a static address?', choices: ['Every host is configured with its address; if it changed, they\'d lose the way off the network', 'Routers can\'t use DHCP', 'Static addresses are faster', 'It makes NAT work'], answer: 0, explain: 'Hosts send off-network traffic to the gateway\'s address, so it has to stay the same.' },
        { q: 'A new server is given 192.168.1.150 statically. The DHCP pool is 192.168.1.100–200. What could happen?', choices: ['DHCP could give .150 to another device, causing a conflict', 'Nothing: static addresses take priority', 'The server will get a second address', 'The DHCP server will stop working'], answer: 0, explain: 'DHCP doesn\'t know about static addresses inside its pool unless they\'re excluded or reserved.' },
        { q: 'A laptop with a static office address is taken to a hotel and can\'t connect. Why?', choices: ['Its static settings belong to the office network, not the hotel\'s', 'Hotels block static addresses by law', 'Its MAC address changed', 'The battery is low'], answer: 0, explain: 'Static settings only work on the network they were made for. Laptops should use DHCP.' },
        { q: 'A PC set to DHCP shows 169.254.20.3. What does that mean?', choices: ['No DHCP server answered, so it gave itself an APIPA address', 'It received a static address', 'It\'s connected to the internet', 'It has an IPv6 address'], answer: 0, explain: 'APIPA addresses (169.254.x.x) appear when DHCP fails. Check the connection and the DHCP server.' },
      ],
    },
  });
})();
