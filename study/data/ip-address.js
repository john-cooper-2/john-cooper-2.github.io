// study/data/ip-address.js
// IPv4 addresses. Learn mode is a 'scene': a home network with private addresses behind a router
// that has one public address. The steps cover the dotted-decimal format, network and host parts,
// the subnet mask, private and public ranges, NAT, and the special addresses. Practice: a sort of
// addresses (private, routable or special), a subnetting drill with new numbers every time, a quiz
// and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A home network with private addresses, a router with one public address, and a web server on the internet',
    size: [1040, 540],
    zones: [
      { id: 'lan', x: 250, y: 280, r: 230, color: 'blue', label: 'Home network · 192.168.1.0/24' },
      { id: 'inet', x: 840, y: 280, r: 170, color: 'violet', label: 'Internet' },
    ],
    devices: [
      { id: 'pc', type: 'pc', x: 120, y: 170, name: 'PC', ip: '192.168.1.10', role: 'Private address 192.168.1.10, mask 255.255.255.0 (/24).' },
      { id: 'phone', type: 'phone', x: 120, y: 400, name: 'Phone', ip: '192.168.1.11', role: 'Same network as the PC: 192.168.1.x.' },
      { id: 'sw', type: 'switch', x: 270, y: 280, name: 'Switch' },
      { id: 'rt', type: 'router', x: 470, y: 280, name: 'Router', ip: '192.168.1.1 (inside), 203.0.113.5 (outside)', role: 'The default gateway. It has one address on each network, and translates private addresses to its public one (NAT).' },
      { id: 'web', type: 'server', x: 860, y: 280, name: 'Web server', ip: '93.184.216.34', role: 'A public address: reachable from anywhere on the internet.' },
    ],
    links: [
      { from: 'pc', to: 'sw' },
      { from: 'phone', to: 'sw' },
      { from: 'sw', to: 'rt' },
      { from: 'rt', to: 'web', style: 'flow' },
    ],
    labels: [
      { id: 'ip-pc', type: 'code', near: 'pc', dy: -66, text: '192.168.1.10 /24' },
      { id: 'parts', type: 'code', near: 'pc', dx: 60, dy: -110, text: 'network 192.168.1 | host .10', color: 'violet', hidden: true },
      { id: 'ip-phone', type: 'code', near: 'phone', dy: 66, text: '192.168.1.11', hidden: true },
      { id: 'gw', type: 'code', near: 'rt', dy: -66, text: 'inside 192.168.1.1', hidden: true },
      { id: 'pub', type: 'code', near: 'rt', dy: 70, text: 'outside 203.0.113.5', color: 'amber', hidden: true },
      { id: 'nat', type: 'tag', x: 660, y: 150, text: 'NAT: 192.168.1.10 → 203.0.113.5', color: 'amber', hidden: true },
      { id: 'ip-web', type: 'code', near: 'web', dy: 70, text: '93.184.216.34', hidden: true },
    ],
    focus: ['pc', 'ip-pc'],
  };

  // ---------- Subnetting drill: made fresh each time ----------
  const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const toStr = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
  const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
  function drill() {
    const qs = [];
    for (let i = 0; i < 4; i++) {
      const p = rand(23, 30);
      const hosts = 2 ** (32 - p) - 2;
      qs.push({ q: `How many usable host addresses does a /${p} network have?`,
        choices: [hosts, hosts + 2, 2 ** (32 - p - 1) - 2, 2 ** (32 - p + 1) - 2].map((n) => n.toLocaleString('en-US')),
        answer: 0, explain: `/${p} leaves ${32 - p} host bits: 2^${32 - p} = ${(hosts + 2).toLocaleString('en-US')} addresses, minus the network and broadcast addresses = ${hosts.toLocaleString('en-US')}.` });
    }
    for (let i = 0; i < 4; i++) {
      const p = rand(25, 30);
      const ip = ((192 << 24) | (168 << 16) | (rand(0, 50) << 8) | rand(1, 254)) >>> 0;
      const net = (ip & maskOf(p)) >>> 0;
      const size = 2 ** (32 - p);
      const bc = (net + size - 1) >>> 0;
      qs.push({ q: `Which network is ${toStr(ip)}/${p} on?`,
        choices: [net, (net + size) >>> 0, (net - size) >>> 0, (ip & 0xffffff00) >>> 0 === net ? (net + size * 2) >>> 0 : (ip & 0xffffff00) >>> 0].map(toStr),
        answer: 0, explain: `A /${p} network holds ${size} addresses, so networks start at multiples of ${size} in the last octet. ${toStr(ip)} falls in ${toStr(net)} to ${toStr(bc)}.` });
    }
    for (let i = 0; i < 4; i++) {
      const p = rand(25, 30);
      const net = ((10 << 24) | (rand(0, 9) << 16) | (rand(0, 9) << 8) | (rand(0, 255) & maskOf(p) & 255)) >>> 0;
      const size = 2 ** (32 - p);
      const bc = (net + size - 1) >>> 0;
      qs.push({ q: `What is the broadcast address of ${toStr(net)}/${p}?`,
        choices: [bc, (bc - 1) >>> 0, (net + size) >>> 0, ((net & 0xffffff00) | 255) >>> 0 === bc ? (bc - size) >>> 0 : ((net & 0xffffff00) | 255) >>> 0].map(toStr),
        answer: 0, explain: `${toStr(net)}/${p} has ${size} addresses, so the last one, the broadcast, is ${toStr(net)} + ${size - 1} = ${toStr(bc)}.` });
    }
    // Drop any question whose choices clash (possible at the edges of the ranges).
    return qs.filter((q) => new Set(q.choices).size === q.choices.length);
  }

  const ADDRS = [
    { id: 'i1', ip: '10.20.30.40', kind: 'Private', why: 'Anything starting 10. is private (10.0.0.0/8).' },
    { id: 'i2', ip: '172.16.5.4', kind: 'Private', why: '172.16.0.0 to 172.31.255.255 is private (172.16.0.0/12).' },
    { id: 'i3', ip: '172.31.200.1', kind: 'Private', why: '172.31 is the top of the private 172.16–172.31 range.' },
    { id: 'i4', ip: '192.168.0.100', kind: 'Private', why: '192.168.x.x is private (192.168.0.0/16).' },
    { id: 'i5', ip: '172.32.0.1', kind: 'Routable', why: 'The private 172 range stops at 172.31, so 172.32 is public.' },
    { id: 'i6', ip: '8.8.8.8', kind: 'Routable', why: 'A public address (Google\'s DNS server).' },
    { id: 'i7', ip: '192.169.1.1', kind: 'Routable', why: 'Only 192.168.x.x is private; 192.169 is public.' },
    { id: 'i8', ip: '1.1.1.1', kind: 'Routable', why: 'A public address (Cloudflare\'s DNS server).' },
    { id: 'i9', ip: '127.0.0.1', kind: 'Special', why: 'Loopback: the device talking to itself. Never leaves the machine.' },
    { id: 'i10', ip: '169.254.10.20', kind: 'Special', why: 'APIPA (link-local): what a device gives itself when DHCP fails.' },
    { id: 'i11', ip: '255.255.255.255', kind: 'Special', why: 'The limited broadcast address: everyone on this network.' },
    { id: 'i12', ip: '224.0.0.5', kind: 'Special', why: '224–239 is multicast (Class D). 224.0.0.5 is used by OSPF routers.' },
  ];

  StudyData.add({
    id: 'ip-address',
    name: 'IP Address',

    terms: [
      { term: 'IP address', def: 'A logical address that identifies a device\'s interface on a network. IPv4 addresses are 32 bits, written as four octets: 192.168.1.10.' },
      { term: 'Subnet mask', def: 'Marks which bits of an address are the network part (1s) and which are the host part (0s). 255.255.255.0 = /24.' },
      { term: 'Network part', def: 'The bits shared by every device on the same network: 192.168.1 in 192.168.1.10/24.' },
      { term: 'Host part', def: 'The bits that identify one device on the network: the .10 in 192.168.1.10/24.' },
      { term: 'Network address', def: 'The first address of a network, with all host bits 0 (192.168.1.0). Names the network; not given to a device.' },
      { term: 'Broadcast address', def: 'The last address of a network, with all host bits 1 (192.168.1.255). Reaches every device on it.' },
      { term: 'Private address', def: 'From 10.0.0.0/8, 172.16.0.0/12 or 192.168.0.0/16. Free to use inside any network, but not routed on the internet.' },
      { term: 'Public address', def: 'A globally unique address that can be reached across the internet.' },
      { term: 'NAT', def: 'Network Address Translation: the router swaps private source addresses for its public address on the way out.' },
      { term: 'Loopback', def: '127.0.0.0/8, usually 127.0.0.1: the device itself. Pinging it tests the TCP/IP software.' },
      { term: 'APIPA', def: '169.254.0.0/16: an address a device gives itself when it can\'t reach a DHCP server. Only works on the local link.' },
      { term: 'CIDR', def: 'Writing the mask as a prefix length after a slash: /24, /26. Replaced the old fixed classes.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Every device on a network needs an IP address, and every address has a network part and a host part. Press Play to take one apart.',
      steps: [
        {
          caption: 'An **IPv4 address** is **32 bits**, written as four **octets** in decimal with dots: `192.168.1.10`. Each octet is 0 to 255. It identifies this PC\'s network interface.',
          focus: ['pc', 'ip-pc'],
          labels: [],
        },
        {
          caption: 'The **subnet mask** (/24, or 255.255.255.0) splits the address: the first 24 bits, **192.168.1**, are the **network**; the last 8, **.10**, are the **host**. Every device here shares 192.168.1.',
          focus: ['pc', 'ip-pc', 'parts'],
          labels: ['parts'],
        },
        {
          caption: 'The phone is **192.168.1.11**: same network part, so the PC talks to it **directly** through the switch. No router needed.',
          focus: ['pc', 'phone', 'sw', 'pc-sw', 'phone-sw', 'ip-pc', 'ip-phone'],
          labels: ['ip-phone'],
          packet: { path: ['pc', 'sw', 'phone'], label: 'same network' },
          status: { phone: 'ok' },
        },
        {
          caption: 'The web server, **93.184.216.34**, is on a **different network**, so the PC sends to its **default gateway**, the router at **192.168.1.1**. See [Router & Default Gateway](#router-gateway).',
          focus: ['pc', 'sw', 'rt', 'pc-sw', 'sw-rt', 'ip-pc', 'gw', 'ip-web', 'web'],
          labels: ['gw', 'ip-web'],
          packet: { path: ['pc', 'sw', 'rt'], label: 'to 93.184.216.34' },
        },
        {
          caption: '192.168.x.x is a **private** range: it\'s used in millions of homes and **isn\'t routed on the internet**. So the router uses **NAT**: it swaps the private source for its one **public** address, **203.0.113.5**, and keeps track of the conversation.',
          focus: ['rt', 'web', 'rt-web', 'gw', 'pub', 'nat', 'ip-web'],
          labels: ['gw', 'pub', 'nat', 'ip-web'],
          packet: { path: ['rt', 'web'], label: 'from 203.0.113.5', color: 'amber' },
          status: { web: 'ok' },
        },
        {
          caption: 'Some addresses are special. **192.168.1.0** names the network and **192.168.1.255** is its broadcast, so a /24 has **254** usable addresses. **127.0.0.1** is the device itself; a **169.254.x.x** address means DHCP failed.',
          focus: ['pc', 'phone', 'rt', 'ip-pc', 'ip-phone', 'gw'],
          labels: ['ip-phone', 'gw'],
        },
      ],
      notes: [
        {
          title: 'Address ranges to know',
          block: {
            type: 'table',
            caption: 'Private and special IPv4 ranges',
            noun: 'ranges',
            search: false,
            columns: [
              { key: 'range', label: 'Range' },
              { key: 'cidr', label: 'Prefix' },
              { key: 'use', label: 'Used for' },
            ],
            rows: [
              { id: 'p10', range: '10.0.0.0 – 10.255.255.255', cidr: '10.0.0.0/8', use: 'Private: large organizations' },
              { id: 'p172', range: '172.16.0.0 – 172.31.255.255', cidr: '172.16.0.0/12', use: 'Private: medium networks' },
              { id: 'p192', range: '192.168.0.0 – 192.168.255.255', cidr: '192.168.0.0/16', use: 'Private: homes and small offices' },
              { id: 'lo', range: '127.0.0.0 – 127.255.255.255', cidr: '127.0.0.0/8', use: 'Loopback (127.0.0.1)' },
              { id: 'apipa', range: '169.254.0.0 – 169.254.255.255', cidr: '169.254.0.0/16', use: 'APIPA / link-local: DHCP failed' },
              { id: 'mc', range: '224.0.0.0 – 239.255.255.255', cidr: '224.0.0.0/4', use: 'Multicast (Class D)' },
              { id: 'cgn', range: '100.64.0.0 – 100.127.255.255', cidr: '100.64.0.0/10', use: 'Carrier-grade NAT, inside ISPs' },
            ],
          },
        },
        {
          title: 'How many hosts?',
          text: [
            'With **h** host bits, a network has **2ʰ** addresses. Take away the network address and the broadcast address, and **2ʰ − 2** are left for devices.',
            '/24: 8 host bits → 256 − 2 = **254** hosts. /26: 6 bits → **62**. /30: 2 bits → **2** (perfect for a link between two routers).',
          ],
        },
        {
          title: 'The old classes',
          text: 'Before CIDR, the first octet decided the mask. You\'ll still see the names:',
          list: [
            '**Class A**: 1–126, default mask /8.',
            '**Class B**: 128–191, default mask /16.',
            '**Class C**: 192–223, default mask /24.',
            '**Class D**: 224–239, multicast. **Class E**: 240–255, experimental.',
          ],
        },
        {
          title: 'IPv6 in one paragraph',
          text: 'IPv4 has about 4.3 billion addresses, which ran out; NAT and private ranges stretch them. **IPv6** uses **128-bit** addresses written in hex, like `2001:db8::10`, with enough for every device to have a public address. Most networks now run both. See [Hexadecimal](#hexadecimal).',
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Private ranges: "10, 172.16 to 31, 192.168".',
            '169.254 = "DHCP didn\'t answer". 127 = "me".',
            'Usable hosts = 2ʰ − 2: one for the network name, one for the broadcast.',
          ],
        },
      ],
      caveats: [
        '203.0.113.0/24 (the router\'s public address here) and 93.184.216.34 are addresses set aside for documentation and examples.',
        'The 2ʰ − 2 rule has exceptions: /31 networks (two addresses, no broadcast) are allowed on point-to-point links, and a /32 is a single host route.',
        '127.0.0.0 and 0.0.0.0 fall outside Class A for practical purposes, which is why Class A is usually given as 1–126.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'What kind?', type: 'sort', intro: 'Private, publicly routable, or special? 9 rounds.' },
        { id: 'drill', label: 'Subnetting drill', type: 'quiz', source: 'drill', intro: 'Host counts, network addresses and broadcasts, with new numbers every time. Work out the block size first.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ADDRS,
      deck: 'terms',
      drill,
      sort: {
        rounds: 9,
        mix: 'even',
        options: ['Private', 'Routable', 'Special'],
        question: 'Private, publicly routable, or special?',
        noun: 'addresses',
        name: (r) => r.ip,
        answer: (r) => r.kind,
        explain: (r) => r.why,
      },
      quiz: [
        { q: 'Which of these is a private IP address?', choices: ['172.20.1.5', '172.32.1.5', '192.169.1.5', '11.0.0.1'], answer: 0, explain: '172.16.0.0 to 172.31.255.255 is private, so 172.20 is in it. 172.32 and 192.169 are just outside the private ranges.' },
        { q: 'A PC has the address 169.254.33.7. What does that tell you?', choices: ['It couldn\'t get an address from a DHCP server', 'It has a static address', 'It\'s on the internet directly', 'It\'s using IPv6'], answer: 0, explain: '169.254.x.x is APIPA: Windows assigns it to itself when DHCP fails. Check the cable, the Wi-Fi or the DHCP server.' },
        { q: 'How many usable host addresses does a /24 network have?', choices: ['254', '256', '255', '252'], answer: 0, explain: '8 host bits = 256 addresses, minus the network and broadcast addresses = 254.' },
        { q: 'What is the network address of 192.168.10.77/24?', choices: ['192.168.10.0', '192.168.0.0', '192.168.10.255', '192.168.10.1'], answer: 0, explain: '/24 keeps the first three octets and sets the host octet to 0.' },
        { q: 'Which address tests the local TCP/IP software, without using the network?', choices: ['127.0.0.1', '192.168.1.1', '255.255.255.255', '0.0.0.0'], answer: 0, explain: '127.0.0.1 is loopback: traffic never leaves the device.' },
        { q: 'Why can thousands of homes all use 192.168.1.0/24 at the same time?', choices: ['Private addresses aren\'t routed on the internet; NAT gives each home one public address', 'Each ISP has its own copy of the internet', 'IPv4 addresses repeat every 256 networks', 'Routers ignore the first three octets'], answer: 0, explain: 'Private ranges are reused everywhere. The router translates them to its public address with NAT.' },
        { q: 'What is the subnet mask for /26?', choices: ['255.255.255.192', '255.255.255.224', '255.255.255.128', '255.255.192.0'], answer: 0, explain: '26 ones: three full octets (24) plus 2 more = 128 + 64 = 192.' },
        { q: 'What is the broadcast address of 10.1.1.0/24?', choices: ['10.1.1.255', '10.1.1.0', '10.255.255.255', '255.255.255.255'], answer: 0, explain: 'The broadcast is the last address: every host bit set to 1.' },
        { q: 'Two PCs are 192.168.5.10/24 and 192.168.6.10/24. Can they talk without a router?', choices: ['No: they\'re on different networks (192.168.5 and 192.168.6)', 'Yes: they\'re both 192.168', 'Yes: the host parts match', 'Only if they use IPv6'], answer: 0, explain: 'With /24 the first three octets are the network. 5 ≠ 6, so traffic must go through a router.' },
        { q: 'How many bits are in an IPv4 address?', choices: ['32', '48', '64', '128'], answer: 0, explain: 'Four octets of 8 bits. IPv6 addresses are 128 bits; MAC addresses are 48.' },
        { q: 'Which range is multicast (Class D)?', choices: ['224.0.0.0 – 239.255.255.255', '192.0.0.0 – 223.255.255.255', '240.0.0.0 – 255.255.255.255', '128.0.0.0 – 191.255.255.255'], answer: 0, explain: 'Class D, 224–239, is multicast. 240 and up is Class E (experimental).' },
      ],
    },
  });
})();
