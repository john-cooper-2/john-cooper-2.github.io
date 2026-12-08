// study/data/ping.js
// Ping. Learn mode is a 'scene': a PC, its switch, the gateway router, the internet and a remote
// server. The steps follow the classic troubleshooting ladder (loopback, own IP, gateway, remote IP,
// name) and show replies, timeouts, unreachables and TTL in the output.
// Practice: a sort of ping results to diagnoses, the ladder order, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'Testing outward from a PC, one hop at a time',
    size: [1060, 460],
    devices: [
      { id: 'pc', type: 'pc', x: 110, y: 240, name: 'PC', ip: '192.168.1.20', role: 'Where the problem is reported. Every test starts here.' },
      { id: 'sw', type: 'switch', x: 320, y: 240, name: 'Switch' },
      { id: 'gw', type: 'router', x: 520, y: 240, name: 'Gateway', ip: '192.168.1.1' },
      { id: 'net', type: 'cloud', x: 730, y: 240, name: 'Internet' },
      { id: 'srv', type: 'server', x: 940, y: 240, name: 'example.com', ip: '93.184.216.34' },
    ],
    links: [
      { from: 'pc', to: 'sw' }, { from: 'sw', to: 'gw' }, { from: 'gw', to: 'net' }, { from: 'net', to: 'srv' },
    ],
    labels: [
      { id: 'lo', type: 'code', x: 530, y: 70, text: 'ping 127.0.0.1 → Reply: the TCP/IP stack works', color: 'green', hidden: true },
      { id: 'gwok', type: 'code', x: 530, y: 70, text: 'ping 192.168.1.1 → Reply, time=1ms TTL=64', color: 'green', hidden: true },
      { id: 'far', type: 'code', x: 530, y: 70, text: 'ping 93.184.216.34 → Reply, time=24ms TTL=55', color: 'green', hidden: true },
      { id: 'name', type: 'code', x: 530, y: 70, text: 'ping example.com → could not find host', color: 'red', hidden: true },
      { id: 'to', type: 'code', x: 530, y: 70, text: 'Request timed out.', color: 'red', hidden: true },
      { id: 'dhu', type: 'code', x: 530, y: 70, text: 'Reply from 192.168.1.1: Destination host unreachable', color: 'amber', hidden: true },
    ],
    focus: ['pc', 'srv'],
  };

  const ALL = ['pc', 'sw', 'gw', 'net', 'srv', 'pc-sw', 'sw-gw', 'gw-net', 'net-srv'];
  const echo = (from, to, extra) => ({ title: 'ICMP echo request', parts: [
    { kind: 'ip', name: 'IP', lines: [`${from} → ${to}`, 'Protocol 1 (ICMP)', 'TTL 128'] },
    { kind: 'data', name: 'ICMP', lines: ['Type 8 (echo request)', 'Sequence 1', extra || '32 bytes of data'] },
  ] });

  const RESULTS = [
    { id: 'r1', text: 'Ping 127.0.0.1 fails', answer: 'Local stack' },
    { id: 'r2', text: 'Ping to your own IP address fails', answer: 'Local stack' },
    { id: 'r3', text: 'ipconfig shows 169.254.x.x and pings to anything fail', answer: 'Local stack' },
    { id: 'r4', text: 'Ping to the gateway times out but other PCs can reach it', answer: 'Network nearby' },
    { id: 'r5', text: 'Ping to a PC on the same switch times out', answer: 'Network nearby' },
    { id: 'r6', text: 'Gateway replies, but 8.8.8.8 times out', answer: 'Beyond the gateway' },
    { id: 'r7', text: '"Destination net unreachable" from the gateway', answer: 'Beyond the gateway' },
    { id: 'r8', text: 'Pings to the ISP work only some of the time, with high times', answer: 'Beyond the gateway' },
    { id: 'r9', text: 'ping 8.8.8.8 works but ping google.com says "could not find host"', answer: 'DNS' },
    { id: 'r10', text: 'Websites fail by name but load by IP address', answer: 'DNS' },
    { id: 'r11', text: 'nslookup times out but pinging the IP of the site works', answer: 'DNS' },
  ];

  StudyData.add({
    id: 'ping',
    name: 'Ping',

    terms: [
      { term: 'ping', def: 'A tool that sends ICMP echo requests and reports the echo replies, round-trip time and loss.' },
      { term: 'Echo request / reply', def: 'ICMP type 8 and type 0: the question and answer ping uses.' },
      { term: 'Round-trip time (RTT)', def: 'How long a reply took to come back, shown as time=… ms.' },
      { term: 'TTL', def: 'Time to live: a hop counter in the IP header. Each router lowers it by 1; at 0 the packet is dropped.' },
      { term: 'Loopback', def: '127.0.0.1 (::1 in IPv6): an address that never leaves the machine. Pinging it tests the local TCP/IP stack.' },
      { term: 'Request timed out', def: 'No reply came back in time: the host is down, unreachable, or blocking ICMP.' },
      { term: 'Destination host unreachable', def: 'A router (or your own PC) reports it has no way to deliver to that host.' },
      { term: 'Packet loss', def: 'The share of pings with no reply. Steady loss points to congestion or a bad link.' },
      { term: 'pathping / mtr', def: 'Tools combining ping and traceroute to show loss at each hop.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Ping asks "are you there?" and times the answer. Press Play to use it to find where a problem is, working outward from the PC.',
      steps: [
        {
          caption: 'Start at home: `ping 127.0.0.1`. The **loopback** address never leaves the PC, so a reply only proves the **TCP/IP stack** is working. If this fails, nothing else will.',
          focus: ['pc', 'lo'],
          labels: ['lo'],
          status: { pc: 'ok' },
        },
        {
          caption: 'Next, `ping 192.168.1.1`, the **default gateway**. Ping sends an **ICMP echo request**; the gateway sends an **echo reply**. This proves the cable, switch, [IP settings](#static-ip) and [ARP](#arp) all work.',
          focus: ['pc', 'sw', 'gw', 'pc-sw', 'sw-gw', 'gwok'],
          labels: ['gwok'],
          packet: { path: ['pc', 'sw', 'gw', 'sw', 'pc'], label: 'Echo', color: 'green' },
          status: { gw: 'ok' },
          pdu: echo('192.168.1.20', '192.168.1.1'),
        },
        {
          caption: 'Then a remote **IP address**. A reply proves routing to the internet works. Look at the numbers: **time** is the round trip, and **TTL=55** means the reply crossed about 9 routers (it probably started at 64).',
          focus: [...ALL, 'far'],
          labels: ['far'],
          packet: { path: ['pc', 'sw', 'gw', 'net', 'srv', 'net', 'gw', 'sw', 'pc'], label: 'Echo', color: 'green' },
          status: { srv: 'ok' },
          pdu: echo('192.168.1.20', '93.184.216.34'),
        },
        {
          caption: 'Finally a **name**. If the IP works but `ping example.com` says it **could not find host**, routing is fine and the problem is [DNS](#dns).',
          focus: ['pc', 'name'],
          labels: ['name'],
          status: { pc: 'bad' },
        },
        {
          caption: '**Request timed out** means no answer at all. The host may be down, a link may be broken, or a firewall may be **blocking ICMP**: many servers and Windows PCs drop pings by default, so a timeout doesn\'t prove the host is off.',
          focus: [...ALL, 'to'],
          labels: ['to'],
          packet: { path: ['pc', 'sw', 'gw', 'net', 'srv'], label: 'Echo', drop: true, color: 'red' },
          status: { srv: 'bad' },
        },
        {
          caption: '**Destination host unreachable** is different: something did answer, to say it couldn\'t deliver. The reply\'s source tells you who gave up, here the gateway, which found no route or no ARP answer. See [ICMP](#icmp).',
          focus: ['pc', 'sw', 'gw', 'pc-sw', 'sw-gw', 'dhu'],
          labels: ['dhu'],
          packet: { path: ['gw', 'sw', 'pc'], label: 'Unreachable', color: 'amber' },
          status: { gw: 'bad' },
        },
      ],
      notes: [
        {
          title: 'The ladder',
          list: [
            '1. `ping 127.0.0.1`: the local stack.',
            '2. Your own IP: the network adapter.',
            '3. The default gateway: the local network.',
            '4. A remote IP such as 8.8.8.8: routing and the internet link.',
            '5. A remote name: DNS.',
            'The first step that fails tells you where to look.',
          ],
        },
        {
          title: 'Useful options',
          block: {
            type: 'table',
            caption: 'ping options on Windows and Linux',
            noun: 'options',
            search: false,
            columns: [
              { key: 'does', label: 'Does' },
              { key: 'win', label: 'Windows' },
              { key: 'lin', label: 'Linux / macOS' },
            ],
            rows: [
              { id: 'count', does: 'Send N pings', win: '-n 10', lin: '-c 10' },
              { id: 'forever', does: 'Keep pinging until stopped', win: '-t', lin: '(the default)' },
              { id: 'size', does: 'Packet size in bytes', win: '-l 1400', lin: '-s 1400' },
              { id: 'df', does: 'Don\'t fragment (find the MTU)', win: '-f', lin: '-M do' },
              { id: 'v6', does: 'Force IPv6', win: '-6', lin: '-6 or ping6' },
              { id: 'name', does: 'Reverse-resolve the IP', win: '-a', lin: '(default with names)' },
            ],
          },
        },
        {
          title: 'Reading the output',
          block: { type: 'code', title: 'Windows ping', text: 'C:\\> ping -n 4 8.8.8.8\nReply from 8.8.8.8: bytes=32 time=14ms TTL=117\nReply from 8.8.8.8: bytes=32 time=13ms TTL=117\nRequest timed out.\nReply from 8.8.8.8: bytes=32 time=15ms TTL=117\n\nPackets: Sent = 4, Received = 3, Lost = 1 (25% loss)\nMinimum = 13ms, Maximum = 15ms, Average = 14ms' },
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: ['Work outward like ripples from a stone: me, my network, the world, then names.', 'Timed out = silence. Unreachable = someone said no.'],
        },
      ],
      caveats: [
        'Common starting TTLs are 64 (Linux, macOS), 128 (Windows) and 255 (network gear), so the TTL in a reply hints at the remote OS and distance.',
        'Ping tests ICMP only: a host can answer pings with its web server down, or block pings with everything working.',
      ],
    },

    practice: {
      tabs: [
        { id: 'diagnose', label: 'Where\'s the problem?', type: 'sort', intro: 'Given a ping result, where does the problem lie? 8 rounds.' },
        { id: 'ladder', label: 'The ladder', type: 'order' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: RESULTS,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Local stack', 'Network nearby', 'Beyond the gateway', 'DNS'],
        question: 'Where is the problem?',
        noun: 'results',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          'Local stack': 'Loopback and self tests failing means the PC\'s own network setup is broken.',
          'Network nearby': 'The PC works but can\'t reach its neighbours: a cable, port, VLAN or IP setting.',
          'Beyond the gateway': 'The LAN is fine; the problem is routing, the ISP or further out.',
          DNS: 'IP addresses work and names don\'t: name resolution is the problem.',
        })[r.answer],
      },
      order: {
        prompt: 'Put the ping troubleshooting steps in order, starting nearest the PC.',
        items: ['ping 127.0.0.1', 'ping your own IP address', 'ping the default gateway', 'ping a remote IP like 8.8.8.8', 'ping a remote name like example.com'],
        explain: 'Each step relies on the ones before it, so the first to fail pinpoints the layer at fault.',
      },
      quiz: [
        { q: 'Which ICMP messages does ping use?', choices: ['Echo request and echo reply', 'Time exceeded', 'Redirect', 'Source quench'], answer: 0, explain: 'Type 8 echo request, type 0 echo reply.' },
        { q: 'Pinging 127.0.0.1 succeeds. What does that prove?', choices: ['The local TCP/IP stack works', 'The cable is plugged in', 'The gateway is up', 'DNS works'], answer: 0, explain: 'Loopback traffic never leaves the machine.' },
        { q: 'A user can ping 8.8.8.8 but not google.com. What is the likely problem?', choices: ['DNS', 'The default gateway', 'The network cable', 'The NIC driver'], answer: 0, explain: 'IP connectivity works; name resolution doesn\'t.' },
        { q: 'Which Windows option makes ping run until stopped?', choices: ['-t', '-n', '-l', '-a'], answer: 0, explain: '-t pings continuously; Ctrl+C stops it. -n sets a count.' },
        { q: 'Which Linux option sets how many pings to send?', choices: ['-c', '-n', '-t', '-l'], answer: 0, explain: 'Linux ping runs forever unless given -c count.' },
        { q: 'A server doesn\'t answer pings but its website loads. Why?', choices: ['A firewall blocks ICMP', 'The server is down', 'DNS is broken', 'The TTL is too high'], answer: 0, explain: 'Blocking ICMP echo is common; ping tests only ICMP.' },
        { q: 'What does "Request timed out" mean?', choices: ['No reply arrived in time', 'A router said the host is unreachable', 'DNS failed', 'The packet was too big'], answer: 0, explain: 'Silence: down, unreachable, or filtered. Unreachable messages are explicit answers.' },
        { q: 'A reply shows TTL=118. Roughly how many routers did it cross, and what OS is likely?', choices: ['About 10, Windows (started at 128)', 'About 118, Linux', '0, a router', 'About 64, macOS'], answer: 0, explain: 'Windows starts at 128; 128 − 118 = 10 hops.' },
        { q: 'Which tool combines ping and traceroute to show packet loss per hop on Windows?', choices: ['pathping', 'tracert', 'nslookup', 'netstat'], answer: 0, explain: 'pathping (or mtr on Linux) samples each hop over time.' },
        { q: 'Which ping option helps find the largest packet that fits a path without fragmenting?', choices: ['Don\'t-fragment with a size (-f -l on Windows)', '-t', '-a', '-4'], answer: 0, explain: 'Increase the size until "Packet needs to be fragmented but DF set" appears.' },
        { q: 'A PC gets "Destination host unreachable" from its own IP when pinging a local address. What does it suggest?', choices: ['ARP got no reply: the host is off or not on that network', 'DNS failed', 'The remote firewall blocked ICMP', 'The TTL expired'], answer: 0, explain: 'For local targets, the PC itself reports unreachable when ARP fails.' },
      ],
    },
  });
})();
