// study/special-ip.js
// Classifies an IPv4 or IPv6 address into the special ranges (loopback, private, CGNAT,
// link-local and so on) for the Special IP Addresses topic. No page code here, so the same file
// runs in the browser (window.StudySpecialIp) and in Node for the tests (special-ip.test.js).
//
// Every address is turned into a BigInt (32 bits for IPv4, 128 for IPv6), and a range matches when
// the first <prefix> bits of the address equal the range's. That's real CIDR maths: 172.17.0.2 is in
// 172.16.0.0/12, while 172.32.0.1 isn't, even though both start with "172.".
//
//   parseAddress(text)        { family: 4 | 6, value: BigInt, text: normalized form } or null
//   parseCidr('10.0.0.0/8')   { family, value, prefix, text } or null
//   inCidr(address, cidr)     true if the parsed address is inside the parsed range
//   checkInput(text)          { ok: true, address } or { ok: false, error: 'what is wrong' }
//   classify(text)            { ok, address, matches: [{ category, range, rangeText }] }, most
//                             specific range first, or { ok: false, error }
//   CATEGORIES                every category: id, name, tag, rfc, ranges, meaning, goes, homelab
(function (root) {
  'use strict';

  // ---------- Parsing ----------

  // "192.0.2.10" → BigInt. Four decimal parts of 0–255 with no leading zeros (010 is ambiguous:
  // some tools read it as octal), no signs or spaces. Returns null if it isn't valid.
  function parseIPv4(text) {
    const parts = String(text).split('.');
    if (parts.length !== 4) return null;
    let value = 0n;
    for (const p of parts) {
      if (!/^(0|[1-9]\d{0,2})$/.test(p)) return null;
      const n = Number(p);
      if (n > 255) return null;
      value = (value << 8n) | BigInt(n);
    }
    return value;
  }

  // "2001:db8::20" → BigInt. Handles :: (one run of zero groups), and an IPv4 address in the last
  // 32 bits (::ffff:192.0.2.1). A zone like %eth0 (fe80::1%eth0) must be removed first.
  function parseIPv6(text) {
    const s = String(text).toLowerCase();
    if (!/^[0-9a-f:.]+$/.test(s)) return null;
    const halves = s.split('::');
    if (halves.length > 2) return null;

    // Turns one side of the :: into 16-bit groups. An IPv4 tail counts as two groups.
    function groups(side, isLast) {
      if (side === '') return [];
      const list = side.split(':');
      const out = [];
      for (let i = 0; i < list.length; i++) {
        const g = list[i];
        if (isLast && i === list.length - 1 && g.includes('.')) {
          const v4 = parseIPv4(g);
          if (v4 === null) return null;
          out.push(Number(v4 >> 16n), Number(v4 & 0xffffn));
        } else if (/^[0-9a-f]{1,4}$/.test(g)) {
          out.push(parseInt(g, 16));
        } else {
          return null;
        }
      }
      return out;
    }

    let all;
    if (halves.length === 2) {
      const head = groups(halves[0], false);
      const tail = groups(halves[1], true);
      if (!head || !tail) return null;
      const missing = 8 - head.length - tail.length;
      if (missing < 1) return null; // :: must stand for at least one group
      all = head.concat(new Array(missing).fill(0), tail);
    } else {
      all = groups(s, true);
      if (!all || all.length !== 8) return null;
    }
    return all.reduce((acc, g) => (acc << 16n) | BigInt(g), 0n);
  }

  function formatIPv4(value) {
    return [24n, 16n, 8n, 0n].map((shift) => String((value >> shift) & 0xffn)).join('.');
  }

  // Writes an IPv6 address the standard short way (RFC 5952): lowercase, no leading zeros, and the
  // longest run of two or more zero groups replaced by ::.
  function formatIPv6(value) {
    const g = [];
    for (let i = 7; i >= 0; i--) g.push(Number((value >> BigInt(i * 16)) & 0xffffn));
    let bestStart = -1, bestLen = 0;
    for (let i = 0; i < 8;) {
      if (g[i] !== 0) { i++; continue; }
      let j = i;
      while (j < 8 && g[j] === 0) j++;
      if (j - i > bestLen && j - i >= 2) { bestStart = i; bestLen = j - i; }
      i = j;
    }
    const hex = g.map((n) => n.toString(16));
    if (bestStart < 0) return hex.join(':');
    const left = hex.slice(0, bestStart).join(':');
    const right = hex.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
  }

  // Any address, IPv4 or IPv6. Spaces around it, [brackets] and an IPv6 zone (%eth0) are allowed.
  function parseAddress(text) {
    if (typeof text !== 'string') return null;
    let s = text.trim();
    if (/^\[.*\]$/.test(s)) s = s.slice(1, -1);
    if (s.includes(':')) {
      const zone = s.indexOf('%');
      if (zone > 0) {
        if (!/^[\w.-]+$/.test(s.slice(zone + 1))) return null;
        s = s.slice(0, zone);
      }
      const value = parseIPv6(s);
      return value === null ? null : { family: 6, value, text: formatIPv6(value) };
    }
    const value = parseIPv4(s);
    return value === null ? null : { family: 4, value, text: formatIPv4(value) };
  }

  // A range like "10.0.0.0/8" or "fe80::/10". The address must be the start of the range
  // (no host bits set), so a typo in the table below is caught by the tests.
  function parseCidr(text) {
    const [addr, bits, extra] = String(text).split('/');
    if (extra !== undefined || !/^\d{1,3}$/.test(bits || '')) return null;
    const a = parseAddress(addr);
    if (!a) return null;
    const width = a.family === 4 ? 32 : 128;
    const prefix = Number(bits);
    if (prefix > width) return null;
    const hostBits = BigInt(width - prefix);
    if ((a.value >> hostBits) << hostBits !== a.value) return null;
    return { family: a.family, value: a.value, prefix, text: `${a.text}/${prefix}` };
  }

  // True when the first <prefix> bits match. A /0 matches every address of that family.
  function inCidr(address, cidr) {
    if (!address || !cidr || address.family !== cidr.family) return false;
    const hostBits = BigInt((cidr.family === 4 ? 32 : 128) - cidr.prefix);
    return (address.value >> hostBits) === (cidr.value >> hostBits);
  }

  // The range's first and last address, for showing "172.16.0.0 – 172.31.255.255".
  function rangeBounds(cidr) {
    const width = cidr.family === 4 ? 32 : 128;
    const size = 1n << BigInt(width - cidr.prefix);
    const fmt = cidr.family === 4 ? formatIPv4 : formatIPv6;
    return { first: fmt(cidr.value), last: fmt(cidr.value + size - 1n) };
  }

  // ---------- The categories ----------
  // ranges   CIDR strings. A single address is written as a /32 or /128.
  // tag      the short label on the result; colour is extra, the text always says it.
  // goes     where a packet sent to this address ends up.
  // fallback true for the two categories used only when nothing else matches.
  const CATEGORIES = [
    {
      id: 'debian-host', name: 'Debian\'s own-hostname address', tag: 'Own hostname', color: 'violet',
      rfc: 'Debian convention, not an RFC', ranges: ['127.0.1.1/32'],
      meaning: 'Debian and Ubuntu put a line like "127.0.1.1 server" in /etc/hosts when the machine has no fixed IP at install time. It\'s inside the loopback range, so it never leaves the machine.',
      goes: 'Stays inside this machine, like any loopback address.',
      homelab: 'Lets a machine resolve its own name with no network and no DNS server, so tools like sudo don\'t stall looking it up.',
    },
    {
      id: 'loopback', name: 'Loopback', tag: 'Loopback', color: 'amber',
      rfc: 'RFC 1122 (IPv4), RFC 4291 (IPv6)', ranges: ['127.0.0.0/8', '::1/128'],
      meaning: 'The machine talking to itself. The operating system hands the packet straight back up its own network stack, through the virtual lo interface.',
      goes: 'Turns around inside the OS. It never reaches the network card, so nothing else on the network can send to it or see it.',
      homelab: 'A service only programs on the same machine may reach. For example, a recursive DNS resolver bound to 127.0.0.1 on a non-standard port such as 5335, so only the DNS filter on that machine can query it.',
    },
    {
      id: 'docker-bridge', name: 'Docker\'s default bridge network', tag: 'Docker bridge', color: 'blue',
      rfc: 'Docker default, inside RFC 1918\'s 172.16.0.0/12', ranges: ['172.17.0.0/16'],
      meaning: 'Docker creates the docker0 bridge as 172.17.0.1 and gives each container on the default network an address after it (172.17.0.2, .3 …). User-defined networks get other 172.x ranges.',
      goes: 'Across the docker0 bridge to a container on this host. Other machines reach the container only through a published port.',
      homelab: 'Container-to-container traffic on a Docker host. If the LAN also uses 172.17.x.x, Docker\'s range clashes with it and those LAN hosts become unreachable from the Docker host.',
    },
    {
      id: 'private', name: 'Private (RFC 1918)', tag: 'Private', color: 'green',
      rfc: 'RFC 1918', ranges: ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16'],
      meaning: 'Free for anyone to use inside their own network. Internet routers drop them, so the same addresses are reused in millions of homes and offices.',
      goes: 'Stays on the local network, or crosses a VPN. To reach the internet, the router swaps it for its public address (NAT).',
      homelab: 'Home and office LANs: the router, NAS, hypervisor and every other device on the network.',
    },
    {
      id: 'unique-local', name: 'Unique local (IPv6)', tag: 'Unique local', color: 'green',
      rfc: 'RFC 4193', ranges: ['fc00::/7'],
      meaning: 'IPv6\'s counterpart to the private ranges: usable inside a site, not routed on the internet. In practice they start with fd.',
      goes: 'Stays inside the site or VPN that uses it.',
      homelab: 'Stable internal IPv6 addresses that don\'t change when the ISP changes the public prefix. Some mesh VPNs also hand them out.',
    },
    {
      id: 'cgnat', name: 'Shared address space (CGNAT)', tag: 'CGNAT', color: 'violet',
      rfc: 'RFC 6598', ranges: ['100.64.0.0/10'],
      meaning: 'Set aside for carrier-grade NAT: an ISP puts customers behind one more layer of NAT and numbers the link between them from this range. It runs from 100.64.0.0 to 100.127.255.255.',
      goes: 'To the ISP\'s NAT device, or, on a mesh VPN, through the encrypted tunnel to the peer that owns the address.',
      homelab: 'Mesh VPNs such as Tailscale give each device an address here, because it rarely clashes with home LAN ranges. If the router\'s WAN address is in this range, the ISP is using CGNAT and port forwarding from the internet won\'t work.',
    },
    {
      id: 'link-local', name: 'Link-local (APIPA)', tag: 'Link-local', color: 'amber',
      rfc: 'RFC 3927 (IPv4), RFC 4291 (IPv6)', ranges: ['169.254.0.0/16', 'fe80::/10'],
      meaning: 'An address a device gives itself. IPv4 uses it only when DHCP gets no answer (Windows calls it APIPA). Every IPv6 interface always has an fe80:: address as well as any others.',
      goes: 'Only to devices on the same link. Routers never forward it, so no gateway and no internet.',
      homelab: 'A 169.254.x.x address is a sign the DHCP server is down or unreachable: check the cable, the Wi-Fi, the switch port\'s VLAN and the DHCP server itself.',
    },
    {
      id: 'unspecified', name: 'Unspecified', tag: 'Unspecified', color: 'grey',
      rfc: 'RFC 1122 (IPv4), RFC 4291 (IPv6)', ranges: ['0.0.0.0/32', '::/128'],
      meaning: '"No particular address." A device that has no address yet uses it as its source (a DHCP Discover comes from 0.0.0.0). A program listening on it accepts connections on every interface.',
      goes: 'Nowhere useful as a destination. Linux treats a connection to 0.0.0.0 as one to this machine; Windows refuses it. Either way it never reaches the real server.',
      homelab: 'As a listen address: "all interfaces". As a DNS answer: a sinkhole. DNS-based ad blockers answer blocked domains with 0.0.0.0, so the ad never loads.',
    },
    {
      id: 'multicast', name: 'Multicast', tag: 'Multicast', color: 'blue',
      rfc: 'RFC 5771 (IPv4), RFC 4291 (IPv6)', ranges: ['224.0.0.0/4', 'ff00::/8'],
      meaning: 'One-to-many: a packet sent to a group address goes to every device that joined the group. 224.0.0.0 to 239.255.255.255 in IPv4; ff00::/8 in IPv6.',
      goes: 'To every member of the group. Addresses in 224.0.0.x stay on the local segment; routers don\'t forward them.',
      homelab: 'Discovery on the LAN. mDNS (224.0.0.251, ff02::fb) is how printers, Chromecasts and .local names are found without a DNS server. OSPF routers use 224.0.0.5 and 224.0.0.6.',
    },
    {
      id: 'broadcast', name: 'Limited broadcast', tag: 'Broadcast', color: 'red',
      rfc: 'RFC 919, RFC 922', ranges: ['255.255.255.255/32'],
      meaning: 'Every device on the local segment. IPv6 has no broadcast; it uses multicast instead.',
      goes: 'To every device in the same broadcast domain (VLAN). Routers never forward it.',
      homelab: 'DHCP discovery: a new device doesn\'t know where the DHCP server is, so its Discover goes to 255.255.255.255.',
    },
    {
      id: 'documentation', name: 'Documentation', tag: 'Documentation', color: 'grey',
      rfc: 'RFC 5737 (IPv4), RFC 3849 (IPv6)', ranges: ['192.0.2.0/24', '198.51.100.0/24', '203.0.113.0/24', '2001:db8::/32'],
      meaning: 'Reserved for examples in books, tutorials and documentation, so an example can never point at someone\'s real server.',
      goes: 'Nowhere: never routed. Seeing one in real traffic means something was copied from an example and not changed.',
      homelab: 'Write-ups and diagrams. This page uses them for every example address that isn\'t one of the special ranges.',
    },
    {
      id: 'ipv4-mapped', name: 'IPv4-mapped IPv6', tag: 'IPv4-mapped', color: 'grey',
      rfc: 'RFC 4291', ranges: ['::ffff:0.0.0.0/96'],
      meaning: 'An IPv4 address written inside an IPv6 one (::ffff:192.0.2.1). A program listening on IPv6 sees IPv4 clients this way.',
      goes: 'To the IPv4 address in the last 32 bits.',
      homelab: 'Shows up in logs of services listening on [::]: an IPv4 client appears as ::ffff: followed by its address.',
    },
    {
      id: 'reserved', name: 'Other reserved space', tag: 'Reserved', color: 'grey', fallback: true,
      rfc: 'RFC 6890 and others',
      ranges: ['0.0.0.0/8', '192.0.0.0/24', '198.18.0.0/15', '240.0.0.0/4'],
      meaning: 'Set aside for special uses not covered here (benchmarking, future use, "this network"). For IPv6, everything outside 2000::/3 that isn\'t one of the ranges above is reserved.',
      goes: 'Not routed on the public internet.',
      homelab: 'Rarely seen. 198.18.0.0/15 sometimes shows up as a fake-IP range in proxy tools.',
    },
    {
      id: 'public', name: 'Public', tag: 'Public', color: 'green', fallback: true,
      rfc: 'Assigned by the regional internet registries', ranges: ['0.0.0.0/0', '2000::/3'],
      meaning: 'Globally unique and routable on the internet. Every public address belongs to one organization at a time.',
      goes: 'Out through the default gateway to the internet.',
      homelab: 'The router\'s WAN address, and every server on the internet. Anything listening on a public address can be reached by anyone unless a firewall stops it.',
    },
  ];

  // Parse every range once. A bad range in the table throws straight away, rather than never matching.
  for (const c of CATEGORIES) {
    c.parsed = c.ranges.map((r) => {
      const p = parseCidr(r);
      if (!p) throw new Error(`special-ip.js: bad range ${r} in ${c.id}`);
      return p;
    });
  }

  // Global unicast: the only part of IPv6 handed out for use on the internet.
  const GLOBAL_V6 = parseCidr('2000::/3');

  // Says what's wrong with the text, in words a visitor can act on.
  function checkInput(text) {
    const s = String(text == null ? '' : text).trim();
    if (!s) return { ok: false, error: 'Type an IPv4 address (like 127.0.0.1) or an IPv6 address (like ::1).' };
    if (s.includes('/')) return { ok: false, error: 'Type one address, without the /prefix.' };
    const address = parseAddress(s);
    if (address) return { ok: true, address };
    if (s.includes(':')) return { ok: false, error: `"${s}" isn't a valid IPv6 address. It needs up to 8 groups of 1–4 hex digits, separated by colons, with :: used at most once.` };
    if (/^[\d.]+$/.test(s)) {
      const parts = s.split('.');
      if (parts.length !== 4) return { ok: false, error: `An IPv4 address has 4 numbers separated by dots; "${s}" has ${parts.length}.` };
      if (parts.some((p) => p === '')) return { ok: false, error: 'One of the 4 numbers is missing.' };
      if (parts.some((p) => /^0\d/.test(p))) return { ok: false, error: 'Leave out leading zeros (write 10, not 010).' };
      return { ok: false, error: 'Each of the 4 numbers must be from 0 to 255.' };
    }
    return { ok: false, error: `"${s}" isn't an IP address. Hostnames aren't looked up here.` };
  }

  // All the categories an address falls in, most specific range first. When two ranges overlap
  // (127.0.1.1 is also loopback; 172.17.0.0/16 is also private) both are returned. The fallback
  // categories (reserved, public) are used only when nothing else matches.
  function classify(text) {
    const check = checkInput(text);
    if (!check.ok) return check;
    const address = check.address;
    const find = (list) => {
      const out = [];
      for (const category of list) {
        let best = null;
        for (const range of category.parsed) {
          if (inCidr(address, range) && (!best || range.prefix > best.prefix)) best = range;
        }
        if (best) out.push({ category, range: best });
      }
      return out.sort((a, b) => b.range.prefix - a.range.prefix);
    };
    let matches = find(CATEGORIES.filter((c) => !c.fallback));
    if (!matches.length) {
      // IPv4: the reserved blocks, else public. IPv6: only 2000::/3 is public; the rest is reserved.
      if (address.family === 4) matches = find([byId('reserved')]);
      else if (!inCidr(address, GLOBAL_V6)) matches = [{ category: byId('reserved'), range: null }];
      if (!matches.length) matches = find([byId('public')]);
    }
    for (const m of matches) m.rangeText = m.range ? m.range.text : 'Outside 2000::/3';
    return { ok: true, address, matches };
  }

  function byId(id) {
    return CATEGORIES.find((c) => c.id === id);
  }

  const api = { parseIPv4, parseIPv6, formatIPv4, formatIPv6, parseAddress, parseCidr, inCidr, rangeBounds, checkInput, classify, byId, CATEGORIES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.StudySpecialIp = api;
})(typeof window !== 'undefined' ? window : this);
