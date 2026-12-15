// study/data/special-ip.js
// Special IP addresses: loopback, private, CGNAT, link-local, 0.0.0.0 and the rest, and where a
// packet to each one goes. Learn mode uses the 'diagram' view with the 'special-ip' drawing
// (views-special-ip.js): an address classifier, two packets on different paths, and a service's
// bind address. The ranges themselves are in special-ip.js, which also does the CIDR maths.
(function () {
  'use strict';

  const S = window.StudySpecialIp;

  // The table under the canvas, built from the same list the classifier uses.
  // A single address is shown without its /32 or /128.
  const SHOW_RANGES = {
    reserved: (c) => `${c.ranges.join(', ')}; IPv6 outside 2000::/3`,
    public: () => 'Everything else (IPv6: 2000::/3)',
  };
  const RANGE_ROWS = S.CATEGORIES.map((c) => ({
    id: c.id,
    ranges: SHOW_RANGES[c.id] ? SHOW_RANGES[c.id](c) : c.ranges.map((r) => r.replace(/\/(32|128)$/, '')).join(', '),
    name: c.name,
    goes: c.goes,
  }));

  StudyData.add({
    id: 'special-ip',
    name: 'Special IP Addresses: Where Does This Packet Go?',

    terms: [
      { term: 'Loopback', def: '127.0.0.0/8 and ::1: the machine talking to itself. The packet turns around inside the OS and never reaches the network card.' },
      { term: 'lo', def: 'The loopback interface on Linux. Virtual: it has no hardware and is always up.' },
      { term: '127.0.1.1', def: 'The address Debian and Ubuntu map the machine\'s own hostname to in /etc/hosts. It\'s loopback.' },
      { term: 'Private address (RFC 1918)', def: '10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Used inside networks; internet routers drop them.' },
      { term: 'CGNAT (RFC 6598)', def: '100.64.0.0/10, shared address space for carrier-grade NAT. Mesh VPNs such as Tailscale number devices from it.' },
      { term: 'Link-local / APIPA', def: '169.254.0.0/16 and fe80::/10. Self-assigned, only reaches the same link. In IPv4 it means DHCP got no answer.' },
      { term: 'Unspecified address', def: '0.0.0.0 and ::. As a source: "no address yet". As a listen address: all interfaces.' },
      { term: 'DNS sinkhole', def: 'Answering a blocked domain with an address that goes nowhere, usually 0.0.0.0, so the connection never happens.' },
      { term: 'Bind (listen) address', def: 'The address a service accepts connections on. 127.0.0.1: this machine only. 0.0.0.0: every interface.' },
      { term: 'docker0', def: 'Docker\'s default bridge, 172.17.0.1. Containers on the default network get 172.17.0.2 and up.' },
      { term: 'Port publishing (-p)', def: 'docker run -p 8080:80 maps host port 8080 to container port 80 on 0.0.0.0. -p 127.0.0.1:8080:80 keeps it local.' },
      { term: 'Multicast', def: '224.0.0.0/4 and ff00::/8: one packet to every device that joined a group. mDNS uses 224.0.0.251.' },
      { term: 'Limited broadcast', def: '255.255.255.255: every device on the local segment. Routers never forward it.' },
      { term: 'Documentation ranges', def: '192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 and 2001:db8::/32. Reserved for examples; never routed.' },
      { term: 'Loopback0 (Cisco)', def: 'A virtual router interface with a routable address. Always up; used as the router ID and management address.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'special-ip',
      intro: 'Some addresses never leave the machine, some never leave the local network, and some are never routed at all. Type any address to see which range it\'s in, or press Next to go through them.',
      start: { panel: 'classify', address: '' },
      overview: {
        title: 'Where does this packet go?',
        facts: {
          'Stays in this machine': '127.0.0.0/8, ::1',
          'Stays on the local link': '169.254.0.0/16, fe80::/10, 255.255.255.255',
          'Stays in your network or VPN': '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 100.64.0.0/10',
          'Never routed': '192.0.2.0/24 and the other documentation ranges',
          'Goes to the internet': 'Every public address',
        },
      },
      steps: [
        {
          caption: '**127.0.0.1** is loopback: the machine talking to itself. The whole **127.0.0.0/8** block is loopback, and IPv6 has one loopback address, **::1**.',
          title: 'Loopback', state: { panel: 'classify', address: '127.0.0.1' },
          facts: { 'Range': '127.0.0.0/8, ::1', 'Leaves the machine?': 'Never', 'Interface': 'lo on Linux, Loopback Pseudo-Interface 1 on Windows' },
        },
        {
          caption: '**127.0.1.1** gets two labels. Debian and Ubuntu map the machine\'s own hostname to it in `/etc/hosts`, and it\'s inside 127.0.0.0/8, so it\'s loopback too.',
          title: 'Debian\'s own-hostname address', state: { panel: 'classify', address: '127.0.1.1' },
          facts: { 'File': '/etc/hosts', 'Line': '127.0.1.1  server', 'Why': 'The hostname resolves with no network and no DNS server' },
        },
        {
          caption: '**172.17.0.2** is in Docker\'s default bridge, **172.17.0.0/16**, which sits inside the private range **172.16.0.0/12** (172.16.0.0 to 172.31.255.255). Both labels apply.',
          title: 'Overlapping ranges', state: { panel: 'classify', address: '172.17.0.2' },
          facts: { 'Docker bridge': '172.17.0.0/16', 'docker0 itself': '172.17.0.1', 'Private range': '172.16.0.0/12', 'Not private': '172.32.0.1, though it also starts "172."' },
        },
        {
          caption: '**100.64.0.0/10** is shared address space for carrier-grade NAT. Mesh VPNs such as Tailscale number their devices from it, because home LANs almost never use it.',
          title: 'CGNAT and mesh VPNs', state: { panel: 'classify', address: '100.64.0.7' },
          facts: { 'Range': '100.64.0.0 to 100.127.255.255', 'Defined by': 'RFC 6598', 'Seen on': 'ISP links with CGNAT, mesh VPN devices' },
        },
        {
          caption: '**169.254.x.x** is link-local. A device gives itself one when **DHCP gets no answer**, so seeing it usually means the DHCP server is down or unreachable. See [DHCP](#dhcp).',
          title: 'Link-local (APIPA)', state: { panel: 'classify', address: '169.254.10.20' },
          facts: { 'Range': '169.254.0.0/16 (IPv6: fe80::/10)', 'Windows calls it': 'APIPA', 'Reaches': 'The same link only: no gateway, no internet' },
        },
        {
          caption: '**0.0.0.0** means "no particular address". As a **listen address** it means every interface. As a **DNS answer** it\'s a sinkhole: ad blockers answer blocked domains with it.',
          title: '0.0.0.0, the unspecified address', state: { panel: 'classify', address: '0.0.0.0' },
          facts: { 'As a source': 'No address yet (a DHCP Discover)', 'As a listen address': 'All interfaces', 'As a DNS answer': 'Blocked: nothing to connect to' },
        },
        {
          caption: '**224.0.0.0/4** is multicast: one packet reaches every device that joined the group. **224.0.0.251** is mDNS, which finds printers and `.local` names without a DNS server.',
          title: 'Multicast', state: { panel: 'classify', address: '224.0.0.251' },
          facts: { 'Range': '224.0.0.0 to 239.255.255.255', 'mDNS': '224.0.0.251 (ff02::fb), UDP 5353', 'IPv6': 'ff00::/8' },
        },
        {
          caption: '**255.255.255.255** is the limited broadcast: every device on the local segment. Routers never forward it. A DHCP Discover is sent to it.',
          title: 'Limited broadcast', state: { panel: 'classify', address: '255.255.255.255' },
          facts: { 'Reaches': 'Every device in the VLAN', 'Routed': 'Never', 'IPv6': 'Has no broadcast; uses multicast' },
        },
        {
          caption: '**192.0.2.0/24**, **198.51.100.0/24**, **203.0.113.0/24** and **2001:db8::/32** are reserved for documentation, so an example can never point at a real server. This page uses them for its example addresses.',
          title: 'Documentation ranges', state: { panel: 'classify', address: '2001:db8::20' },
          facts: { 'IPv4': 'RFC 5737: three /24s', 'IPv6': 'RFC 3849: 2001:db8::/32', 'Routed': 'Never' },
        },
        {
          caption: '**Two packets** leave the same app. The one to 127.0.0.1 turns around inside the OS at `lo`; the network card never sees it. The one to 192.0.2.20 goes out of `eth0`, across the switch, to the other host.',
          title: 'Two packets, two paths', state: { panel: 'path', play: true },
          facts: { 'To 127.0.0.1': 'App → stack → lo → stack → service', 'To 192.0.2.20': 'App → stack → eth0 → switch → LAN host' },
        },
        {
          caption: 'With the **cable unplugged**, the loopback packet still arrives, because `lo` isn\'t a real card. That\'s why `ping 127.0.0.1` works with no network: it tests the TCP/IP software, not the network.',
          title: 'No cable, loopback still works', state: { panel: 'path', unplugged: true, play: true },
          facts: { 'To 127.0.0.1': 'Arrives', 'To 192.0.2.20': 'Dropped at eth0: no link', 'Proves': 'The OS network stack works' },
        },
        {
          caption: 'A service **listening on 127.0.0.1** only accepts connections that arrive on `lo`, so only programs on the same machine can reach it. Nothing on the LAN or the VPN can.',
          title: 'Listening on 127.0.0.1', state: { panel: 'bind', bind: '127.0.0.1' },
          facts: { 'This machine': 'Can connect', 'Local network': 'Can\'t connect', 'VPN peers': 'Can\'t connect' },
        },
        {
          caption: 'Listening on **0.0.0.0** accepts connections on every interface: `lo`, the network card and the VPN. Docker\'s `-p 8080:80` does this; `-p 127.0.0.1:8080:80` keeps the port local.',
          title: 'Listening on 0.0.0.0', state: { panel: 'bind', bind: '0.0.0.0' },
          facts: { 'This machine': 'Can connect', 'Local network': 'Can connect', 'VPN peers': 'Can connect', 'Unless': 'A firewall blocks the port (but see the Docker note below)' },
        },
      ],
      notes: [
        {
          title: 'The ranges at a glance',
          block: {
            type: 'table', caption: 'Special IP address ranges', noun: 'ranges', searchHint: 'Search, e.g. 169.254 or VPN',
            columns: [{ key: 'name', label: 'Type' }, { key: 'ranges', label: 'Range' }, { key: 'goes', label: 'Where a packet to it goes' }],
            rows: RANGE_ROWS,
          },
        },
        {
          title: 'Why some addresses get two labels',
          wide: true,
          text: [
            'Ranges can sit inside other ranges. 172.17.0.0/16 (Docker) is inside 172.16.0.0/12 (private), and 127.0.1.1 is inside 127.0.0.0/8 (loopback). The classifier lists every range an address is in, **most specific first**, the same rule routers use in [longest prefix match](#longest-prefix).',
            'The check compares bits, not text. 172.16.0.0/12 fixes the first 12 bits: `10101100.0001`. 172.17.0.2 starts `10101100.0001`, so it\'s in. 172.32.0.1 starts `10101100.0010`, so it\'s out, even though it also begins with "172.".',
          ],
        },
        {
          title: 'Try it: find the loopback interface',
          text: [
            '**Linux:** expect `lo  UNKNOWN  127.0.0.1/8 ::1/128` first, then the real interface (eth0, enp3s0 or wlan0) marked `UP` with its LAN address. `lo` shows UNKNOWN instead of UP because it has no cable to detect; that\'s normal.',
            '**Windows:** `ipconfig` doesn\'t list loopback at all, only real and virtual adapters. To see it, run `netsh interface ipv4 show interfaces` and look for "Loopback Pseudo-Interface 1".',
          ],
          block: {
            type: 'syntax',
            commands: [
              {
                platform: 'Linux',
                parts: [
                  { t: 'ip', label: 'the iproute2 tool, which replaced ifconfig', c: 0 },
                  { t: '-br', label: 'brief: one line per interface (name, state, addresses)', c: 1 },
                  { t: 'a', label: 'short for address: show each interface\'s addresses', c: 2 },
                ],
              },
              {
                platform: 'Windows (Command Prompt or PowerShell)',
                parts: [
                  { t: 'ipconfig', label: 'shows each adapter\'s IP address, mask and gateway', c: 0 },
                  { t: '/all', label: 'optional: adds the MAC address, DHCP server and DNS servers', c: 1 },
                ],
              },
            ],
          },
        },
        {
          title: 'Try it: ping loopback with the network unplugged',
          text: [
            'Unplug the cable or turn off Wi-Fi first. Every reply still comes back, in well under a millisecond (Windows shows `time<1ms`), because the packet never leaves the OS: it goes down the stack to `lo` and straight back up.',
            'A reply proves the TCP/IP software works. It says nothing about the cable, the card or the network; for those, ping the default gateway next. See [Ping](#ping).',
          ],
          block: {
            type: 'syntax',
            commands: [
              {
                platform: 'Linux',
                parts: [
                  { t: 'ping', label: 'sends ICMP echo requests and waits for replies', c: 0 },
                  { t: '-c 4', label: 'count: stop after 4. Without it, Linux pings until Ctrl+C', c: 1 },
                  { t: '127.0.0.1', label: 'the target: loopback', c: 2 },
                ],
              },
              {
                platform: 'Windows',
                parts: [
                  { t: 'ping', label: 'sends 4 echo requests by default', c: 0 },
                  { t: '127.0.0.1', label: 'the target: loopback', c: 2 },
                ],
              },
            ],
          },
        },
        {
          title: 'Try it: which services listen where',
          text: [
            'Read the **Local Address** column. `127.0.0.1:5335` or `[::1]:5335` means loopback only. `0.0.0.0:22`, `[::]:22` or `*:22` means every interface. A specific address like `192.0.2.10:8080` means that one interface only.',
            'On Ubuntu, `127.0.0.53:53` is systemd-resolved\'s local DNS stub; it\'s loopback too, since any 127.x.x.x address is.',
          ],
          block: {
            type: 'syntax',
            commands: [
              {
                platform: 'Linux',
                parts: [
                  { t: 'ss', label: 'socket statistics, which replaced netstat', c: 0 },
                  { t: '-t', label: 'TCP sockets only', c: 1 },
                  { t: '-l', label: 'listening sockets only, not open connections', c: 2 },
                  { t: '-n', label: 'numbers: show 53, not "domain", and skip name lookups', c: 3 },
                  { t: '-p', label: 'the process using each socket (run with sudo to see other users\' processes)', c: 4 },
                ],
              },
              {
                platform: 'Windows',
                parts: [
                  { t: 'netstat', label: 'lists connections and listening ports', c: 0 },
                  { t: '-a', label: 'all: connections and listening ports', c: 2 },
                  { t: '-n', label: 'numbers: addresses and ports, no name lookups', c: 3 },
                ],
                note: 'Add -o for the process ID. Pipe through findstr LISTENING to see only listening ports.',
              },
            ],
          },
        },
        {
          title: 'CCNA: loopback interfaces on Cisco routers',
          text: [
            'A Cisco loopback is a virtual interface you create with `interface Loopback0`. Unlike 127.0.0.1, it gets a normal, routable address that other routers can reach.',
            'It **never goes down**, because it isn\'t tied to a physical port. If one link fails, the loopback address is still reachable over any other path.',
            'That makes it the **router ID** for routing protocols: OSPF takes the `router-id` command if set, else the highest loopback address, else the highest address on an active physical interface. It\'s also the address to manage the router by (SSH, SNMP, the source of syslog messages).',
            'Same idea as `lo` on Linux: always up, not tied to hardware. The difference is reach: `lo` only answers the machine itself, while Loopback0 is advertised to the rest of the network.',
          ],
          block: {
            type: 'code', title: 'Cisco IOS',
            text: 'R1(config)# interface Loopback0\nR1(config-if)# ip address 192.0.2.1 255.255.255.255\nR1(config-if)# end\nR1# show ip interface brief | include Loopback\nLoopback0              192.0.2.1       YES manual up                    up',
          },
        },
      ],
      caveats: [
        'Linux and Windows answer on any 127.x.x.x address. macOS sets up only 127.0.0.1 on `lo0`; other 127 addresses have to be added by hand.',
        'Docker writes its own firewall (iptables) rules for published ports, and they\'re checked before ufw\'s. A port published on 0.0.0.0 can be reachable even when ufw says it\'s blocked. Publishing on 127.0.0.1 avoids that.',
        'On Linux, a program listening on `[::]` usually accepts IPv4 too; IPv4 clients show up as `::ffff:` addresses.',
        'Ad blockers don\'t all sinkhole with 0.0.0.0. Some answer NXDOMAIN ("no such domain") or their own address instead.',
        'Other special-use blocks, such as 198.18.0.0/15 (benchmarking) and 240.0.0.0/4 (future use), show in the classifier as "Other reserved space".',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Where does it go?', type: 'quiz', intro: 'Each answer comes with the reason.' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      quiz: [
        {
          q: 'A DNS resolver listens on 127.0.0.1:5335. Can a phone on the same Wi-Fi query it?',
          choices: ['No: 127.0.0.1 is loopback, which never leaves the host', 'Yes, as long as it uses port 5335', 'Yes, if the phone is on the same subnet', 'Only over IPv6'], answer: 0,
          explain: 'Only programs on the same machine can reach a loopback address. To serve the LAN, the resolver would have to listen on the LAN address or 0.0.0.0.',
        },
        {
          q: 'A laptop shows an address of 169.254.37.12. What most likely failed?',
          choices: ['DHCP: no server answered, so it gave itself a link-local address', 'DNS', 'The default route on the router', 'NAT on the router'], answer: 0,
          explain: '169.254.0.0/16 is self-assigned when DHCP gets no answer (APIPA). Check the cable or Wi-Fi, the switch port\'s VLAN and the DHCP server.',
        },
        {
          q: 'Which listen address exposes a service on every interface of the machine?',
          choices: ['0.0.0.0', '127.0.0.1', '255.255.255.255', '169.254.0.1'], answer: 0,
          explain: '0.0.0.0 as a listen address means all interfaces: loopback, the network card and any VPN interface.',
        },
        {
          q: 'Why do tutorials use addresses from 192.0.2.0/24?',
          choices: ['It\'s reserved for documentation and never routed', 'It\'s the most common home LAN range', 'It\'s part of the loopback range', 'It\'s assigned to the DNS root servers'], answer: 0,
          explain: 'RFC 5737 reserves 192.0.2.0/24, 198.51.100.0/24 and 203.0.113.0/24 for examples (2001:db8::/32 in IPv6), so an example never points at a real server.',
        },
        {
          q: 'With the network cable unplugged, ping 127.0.0.1 gets replies. What does that prove?',
          choices: ['The OS\'s TCP/IP software works', 'The cable is good', 'The default gateway is reachable', 'DNS is working'], answer: 0,
          explain: 'A loopback packet turns around inside the OS and never reaches the network card, so it tests the network stack only.',
        },
        {
          q: 'A container was started with docker run -p 8080:80. Who can reach port 8080?',
          choices: ['Anything that can reach the host on the network', 'Only programs on the host itself', 'Only other containers', 'Nothing, until a firewall rule allows it'], answer: 0,
          explain: '-p 8080:80 publishes on 0.0.0.0:8080. Docker\'s own iptables rules can bypass ufw, too. Use -p 127.0.0.1:8080:80 to keep it on the host.',
        },
        {
          q: 'A mesh VPN gave a laptop the address 100.96.0.12. Which range is that?',
          choices: ['Shared address space (CGNAT), 100.64.0.0/10', 'Public', 'Private (RFC 1918)', 'Link-local'], answer: 0,
          explain: '100.64.0.0/10 runs from 100.64.0.0 to 100.127.255.255. Mesh VPNs use it because home LANs rarely do.',
        },
        {
          q: 'Why is a Cisco router\'s Loopback0 address often used as its OSPF router ID?',
          choices: ['It never goes down, because it isn\'t tied to a physical port', 'It\'s faster than a physical interface', 'It\'s 127.0.0.1 on every router', 'OSPF only runs on loopback interfaces'], answer: 0,
          explain: 'A loopback stays up whatever happens to any one link, so the router ID stays stable. Without a router-id command, OSPF picks the highest loopback address first.',
        },
      ],
    },
  });
})();
