// study/routing.js
// A small routing engine for the routing topics. It works on plain data describing devices:
//
//   {
//     id: 'r1', name: 'R1', kind: 'router' | 'host', platform: 'cisco' | 'windows' | 'linux',
//     interfaces: [{ name: 'GigabitEthernet0/0', ip: '10.1.1.1', prefix: 24, link: 'pc1', down: false }],
//     routes: [{ code: 'S', net: '10.2.0.0', prefix: 24, via: '10.1.12.2', iface, ad, metric, age }],
//     gateway: '192.168.1.1',   // hosts only: becomes their default route
//   }
//
// Route codes follow Cisco's show ip route: C connected, L local, S static (S* when it's a default),
// O OSPF, D EIGRP, R RIP, B BGP. Connected (C) and local (L) routes are worked out from the interfaces,
// so data files only list the other routes.
//
// What it offers (window.StudyRouting):
//   installed(device)            the routes actually in the table: for each network, the lowest AD wins
//   lookup(device, ip)           longest prefix match, then lowest AD, then lowest metric
//   forward(network, fromId, ip) follow a packet router by router: { ok, path, hops, reason }
//   ping(network, fromId, ip)    forward there and back
//   showIpRoute / routePrint / linuxRoutes(device)   real-looking output, as lines of labelled parts
//   shell(device, network, opts) a command interpreter for the terminal (terminal.js):
//                                Cisco IOS, Windows route, or Linux ip route, with plain-English hints
//   question(device, ip)         a "Where does this packet go?" quiz question, worked out by lookup()
//
// IP maths comes from the subnet visualizer (projects/subnet-visualizer/subnet.js), loaded first.
(function () {
  'use strict';

  const { isValidIp, ipToInt, intToIp, prefixToMask, maskToPrefix, toBinary } = window;

  // Administrative distance for each route code. Lower is more trusted.
  const AD = { C: 0, L: 0, S: 1, D: 90, O: 110, R: 120, B: 20 };
  const SOURCE = {
    C: 'directly connected network', L: 'local address of this router', S: 'static route',
    'S*': 'static default route', O: 'OSPF', D: 'EIGRP', R: 'RIP', B: 'BGP',
  };

  const maskOf = (prefix) => prefixToMask(prefix);
  const netOf = (ip, prefix) => (ip & maskOf(prefix)) >>> 0;
  const contains = (net, prefix, ip) => netOf(ip, prefix) === net;
  const cidr = (r) => `${intToIp(r.net)}/${r.prefix}`;

  // ---------- Turning a device's data into routes ----------

  // Every route the device knows about, as numbers, before choosing between sources.
  function candidates(dev) {
    const list = [];
    const up = dev.interfaces.filter((i) => !i.down);
    for (const i of up) {
      const ip = ipToInt(i.ip);
      list.push({ code: 'C', net: netOf(ip, i.prefix), prefix: i.prefix, ad: 0, metric: 0, iface: i.name, via: null });
      // Routers also list their own address on each interface as a /32 "local" route.
      if (dev.kind === 'router') list.push({ code: 'L', net: ip, prefix: 32, ad: 0, metric: 0, iface: i.name, via: null });
    }
    if (dev.gateway) {
      list.push({ code: 'S', net: 0, prefix: 0, ad: 1, metric: 0, via: ipToInt(dev.gateway), iface: up[0] && up[0].name, gateway: true });
    }
    for (const r of dev.routes || []) {
      const code = r.code || 'S';
      list.push({
        code,
        net: netOf(ipToInt(r.net), r.prefix),
        prefix: r.prefix,
        ad: r.ad != null ? r.ad : (code === 'B' && r.ibgp ? 200 : AD[code]),
        metric: r.metric || 0,
        via: r.via ? ipToInt(r.via) : null,
        iface: r.iface || null,
        age: r.age,
        persistent: r.persistent,
        data: r, // the original, so a route can be removed again
      });
    }
    // A route can only be used if its exit interface is up and its next hop is on a network the
    // device is connected to. (Real routers can also look a next hop up recursively; these lessons don't.)
    return list.filter((r) => {
      if (r.iface && !up.some((i) => i.name === r.iface)) return false;
      if (r.via != null && r.code !== 'C' && r.code !== 'L' && !r.iface) {
        return up.some((i) => contains(netOf(ipToInt(i.ip), i.prefix), i.prefix, r.via));
      }
      return true;
    }).map((r) => {
      // The exit interface of a next-hop route is the interface on the next hop's network.
      if (r.via != null && !r.iface) {
        const i = up.find((x) => contains(netOf(ipToInt(x.ip), x.prefix), x.prefix, r.via));
        r.exit = i && i.name;
      } else r.exit = r.iface;
      return r;
    });
  }

  // The routing table: for each network and prefix, only the route with the lowest AD (then
  // lowest metric) is installed. The others wait as backups, like a floating static route.
  function installed(dev) {
    const best = new Map();
    for (const r of candidates(dev)) {
      const key = `${r.net}/${r.prefix}`;
      const have = best.get(key);
      if (!have || r.ad < have.ad || (r.ad === have.ad && r.metric < have.metric)) best.set(key, r);
    }
    return [...best.values()].sort((a, b) => a.net - b.net || a.prefix - b.prefix);
  }

  // Longest prefix match. Returns { winner, matches } where matches are every installed route that
  // contains the address, most specific first.
  function lookup(dev, ip) {
    const n = typeof ip === 'number' ? ip : ipToInt(ip);
    const matches = installed(dev)
      .filter((r) => contains(r.net, r.prefix, n))
      .sort((a, b) => b.prefix - a.prefix || a.ad - b.ad || a.metric - b.metric);
    return { winner: matches[0] || null, matches };
  }

  // ---------- Following a packet through a network ----------
  // network: { devices: { id: device } }

  function owner(network, ip) {
    for (const dev of Object.values(network.devices)) {
      if (dev.interfaces.some((i) => !i.down && ipToInt(i.ip) === ip)) return dev;
    }
    return null;
  }

  // Moves a packet from device fromId toward dest one hop at a time, using each device's table.
  function forward(network, fromId, dest) {
    const target = typeof dest === 'number' ? dest : ipToInt(dest);
    let dev = network.devices[fromId];
    const path = [dev.id];
    const hops = [];
    for (let ttl = 16; ttl > 0; ttl--) {
      if (dev.interfaces.some((i) => !i.down && ipToInt(i.ip) === target)) return { ok: true, path, hops };
      const { winner } = lookup(dev, target);
      if (!winner) {
        return { ok: false, path, hops, at: dev.id, reason: `${dev.name} has no route to ${intToIp(target)}, so it drops the packet.` };
      }
      hops.push({ device: dev.id, route: winner });
      // Connected network: deliver straight to the address. A static route that names only an
      // exit interface (on a point-to-point link) hands the packet to the device at the other end.
      const nextIp = winner.via != null ? winner.via : target;
      const link = winner.code !== 'C' && winner.via == null && (dev.interfaces.find((i) => i.name === winner.exit) || {}).link;
      const next = link ? network.devices[link] : owner(network, nextIp);
      if (!next) {
        return {
          ok: false, path, hops, at: dev.id,
          reason: winner.via != null
            ? `${dev.name} sends it to ${intToIp(nextIp)}, but nothing answers at that address.`
            : `${dev.name} sends it out ${winner.exit} to deliver directly, but no device on that network has ${intToIp(target)}.`,
        };
      }
      if (path.includes(next.id)) {
        path.push(next.id);
        return { ok: false, path, hops, at: next.id, loop: true, reason: `Routing loop: the packet comes back to ${next.name} and goes round until its TTL runs out.` };
      }
      path.push(next.id);
      dev = next;
    }
    return { ok: false, path, hops, at: dev.id, loop: true, reason: 'The TTL ran out: the packet was going round in a loop.' };
  }

  // The source address a device uses to reach dest: the address of the interface it sends out of.
  function sourceFor(dev, dest) {
    const { winner } = lookup(dev, dest);
    const i = winner && dev.interfaces.find((x) => x.name === winner.exit);
    return i ? ipToInt(i.ip) : ipToInt(dev.interfaces[0].ip);
  }

  // A ping: there, then the reply back to the sender's address.
  function ping(network, fromId, dest) {
    const target = typeof dest === 'number' ? dest : ipToInt(dest);
    const there = forward(network, fromId, target);
    if (!there.ok) return { ok: false, there, reason: there.reason };
    const far = owner(network, target);
    const back = forward(network, far.id, sourceFor(network.devices[fromId], target));
    if (!back.ok) return { ok: false, there, back, reason: `The request reaches ${far.name}, but the reply can't get back: ${back.reason}` };
    return { ok: true, there, back };
  }

  // ---------- Output that looks like the real thing ----------
  // Each output is a list of lines; each line is { parts: [{ t: text, k: kind }], route }.
  // Kinds: code, net, ad, via, iface, age, glr (gateway of last resort), head, text.

  const CODES_LEGEND = [
    'Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP',
    '       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area',
    '       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2',
    '       E1 - OSPF external type 1, E2 - OSPF external type 2',
    '       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2',
    '       ia - IS-IS inter area, * - candidate default, U - per-user static route',
    '       o - ODR, P - periodic downloaded static route, H - NHRP, l - LISP',
    '       + - replicated route, % - next hop override',
  ];

  // The classful network an address belongs to (A /8, B /16, C /24). Cisco groups subnets under it.
  function classful(net) {
    const first = net >>> 24;
    const prefix = first < 128 ? 8 : first < 192 ? 16 : 24;
    return { net: netOf(net, prefix), prefix };
  }

  const line = (...parts) => ({ parts: parts.map((p) => (typeof p === 'string' ? { t: p, k: 'text' } : p)) });

  function showIpRoute(dev) {
    const routes = installed(dev);
    const out = [line({ t: `${dev.name}#show ip route`, k: 'cmd' })];
    for (const text of CODES_LEGEND) out.push(line({ t: text, k: 'legend' }));
    out.push(line(''));
    const def = routes.find((r) => r.prefix === 0);
    if (def) {
      out.push({ parts: [{ t: `Gateway of last resort is ${def.via != null ? intToIp(def.via) : '0.0.0.0'} to network 0.0.0.0`, k: 'glr' }], route: def });
    } else {
      out.push(line({ t: 'Gateway of last resort is not set', k: 'glr' }));
    }
    out.push(line(''));

    // Group subnets under their classful network, the way IOS prints them. Once a classful network
    // has any subnet (say an L /32), a route for the whole classful network goes in the group too:
    // "192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks", then the C /24 and the L /32.
    const subnetted = new Set(routes.filter((r) => r.prefix > classful(r.net).prefix).map((r) => classful(r.net).net));
    const groups = new Map();
    for (const r of routes) {
      const c = classful(r.net);
      const sub = r.prefix >= c.prefix && subnetted.has(c.net);
      const key = sub ? `${c.net}/${c.prefix}` : `top:${r.net}/${r.prefix}`;
      if (!groups.has(key)) groups.set(key, { c, list: [], sub });
      groups.get(key).list.push(r);
    }
    const ordered = [...groups.values()].sort((a, b) => a.list[0].net - b.list[0].net || a.list[0].prefix - b.list[0].prefix);
    for (const g of ordered) {
      if (g.sub) {
        const masks = new Set(g.list.map((r) => r.prefix));
        const n = g.list.length;
        out.push(line({ t: masks.size > 1
          ? `      ${intToIp(g.c.net)}/${g.c.prefix} is variably subnetted, ${n} subnet${n === 1 ? '' : 's'}, ${masks.size} masks`
          : `      ${intToIp(g.c.net)}/${[...masks][0]} is subnetted, ${n} subnet${n === 1 ? '' : 's'}`, k: 'head' }));
      }
      for (const r of g.list) out.push(routeLine(r, g.sub ? 9 : 6));
    }
    return out;
  }

  // One route line, e.g. "O        10.1.2.0/24 [110/2] via 10.1.12.2, 00:12:31, GigabitEthernet0/1".
  function routeLine(r, width) {
    const code = r.code === 'S' && r.prefix === 0 ? 'S*' : r.code;
    const parts = [{ t: code.padEnd(width), k: 'code' }, { t: cidr(r), k: 'net' }];
    if (r.via == null) {
      parts.push({ t: ' is directly connected, ', k: 'text' }, { t: r.exit, k: 'iface' });
    } else {
      parts.push({ t: ' ', k: 'text' }, { t: `[${r.ad}/${r.metric}]`, k: 'ad' }, { t: ' via ', k: 'text' }, { t: intToIp(r.via), k: 'via' });
      if (r.age) parts.push({ t: ', ', k: 'text' }, { t: r.age, k: 'age' });
      if (r.age || r.iface) parts.push({ t: ', ', k: 'text' }, { t: r.exit, k: 'iface' });
    }
    return { parts, route: r };
  }

  // Windows "route print" (the IPv4 part). Metrics assume a 1 Gbps wired adapter (interface metric 25).
  function routePrint(dev) {
    const i = dev.interfaces[0];
    const me = i.ip;
    const net = netOf(ipToInt(me), i.prefix);
    const bcast = (net | (~maskOf(i.prefix) >>> 0)) >>> 0;
    const row = (dest, mask, gw, ifc, metric, route, onlink) => ({
      parts: [
        { t: dest.padStart(17), k: 'net' }, { t: mask.padStart(17), k: 'mask' },
        { t: gw.padStart(17), k: onlink ? 'onlink' : 'via' }, { t: ifc.padStart(16), k: 'iface' }, { t: String(metric).padStart(7), k: 'metric' },
      ],
      route,
    });
    const routes = installed(dev);
    const out = [
      line({ t: 'C:\\> route print -4', k: 'cmd' }),
      line('==========================================================================='),
      line({ t: 'IPv4 Route Table', k: 'head' }),
      line('==========================================================================='),
      line({ t: 'Active Routes:', k: 'head' }),
      line({ t: 'Network Destination        Netmask          Gateway       Interface  Metric', k: 'head' }),
    ];
    const def = routes.find((r) => r.prefix === 0);
    if (def) out.push(row('0.0.0.0', '0.0.0.0', intToIp(def.via), me, 25, def));
    for (const r of routes.filter((x) => x.code === 'S' && x.prefix > 0)) {
      out.push(row(intToIp(r.net), intToIp(maskOf(r.prefix)), intToIp(r.via), me, 25 + (r.metric || 1), r));
    }
    out.push(
      row('127.0.0.0', '255.0.0.0', 'On-link', '127.0.0.1', 331, null, true),
      row('127.0.0.1', '255.255.255.255', 'On-link', '127.0.0.1', 331, null, true),
      row(intToIp(net), intToIp(maskOf(i.prefix)), 'On-link', me, 281, routes.find((r) => r.code === 'C'), true),
      row(me, '255.255.255.255', 'On-link', me, 281, null, true),
      row(intToIp(bcast), '255.255.255.255', 'On-link', me, 281, null, true),
      row('224.0.0.0', '240.0.0.0', 'On-link', me, 281, null, true),
      row('255.255.255.255', '255.255.255.255', 'On-link', me, 281, null, true),
      line('==========================================================================='),
      line({ t: 'Persistent Routes:', k: 'head' }),
    );
    const persistent = routes.filter((r) => r.persistent);
    if (!persistent.length) out.push(line('  None'));
    else {
      out.push(line('  Network Address          Netmask  Gateway Address  Metric'));
      for (const r of persistent) out.push(row(intToIp(r.net), intToIp(maskOf(r.prefix)), intToIp(r.via), '', r.metric || 1, r));
    }
    return out;
  }

  // Linux "ip route".
  function linuxRoutes(dev) {
    const routes = installed(dev);
    const out = [line({ t: `${dev.user || 'admin'}@${dev.name}:~$ ip route`, k: 'cmd' })];
    const def = routes.find((r) => r.prefix === 0);
    if (def) {
      out.push({ parts: [{ t: 'default', k: 'net' }, ' via ', { t: intToIp(def.via), k: 'via' }, ' dev ', { t: def.exit, k: 'iface' }, def.gateway ? ' proto dhcp metric 100' : ''].map((p) => (typeof p === 'string' ? { t: p, k: 'text' } : p)), route: def });
    }
    for (const r of routes.filter((x) => x.prefix > 0)) {
      if (r.code === 'C') {
        const i = dev.interfaces.find((x) => x.name === r.exit);
        out.push({ parts: [{ t: cidr(r), k: 'net' }, { t: ' dev ', k: 'text' }, { t: r.exit, k: 'iface' }, { t: ` proto kernel scope link src ${i.ip} metric 100`, k: 'text' }], route: r });
      } else {
        out.push({ parts: [{ t: cidr(r), k: 'net' }, { t: ' via ', k: 'text' }, { t: intToIp(r.via), k: 'via' }, { t: ' dev ', k: 'text' }, { t: r.exit, k: 'iface' }], route: r });
      }
    }
    return out;
  }

  const text = (lines) => lines.map((l) => l.parts.map((p) => p.t).join('')).join('\n');

  // ---------- Reading what the visitor typed ----------

  // Interface names can be abbreviated, like on a real router: g0/0, gi0/0, Gig0/0, GigabitEthernet0/0.
  function findIface(dev, typed) {
    const m = String(typed).toLowerCase().match(/^([a-z-]+)\s*([\d/.]+)$/);
    if (!m) return null;
    return dev.interfaces.find((i) => {
      const n = i.name.toLowerCase().match(/^([a-z-]+)\s*([\d/.]+)$/);
      return n && n[1].startsWith(m[1]) && n[2] === m[2];
    }) || null;
  }

  // A keyword typed in full or shortened, as IOS allows: "conf" for configure, "sh" for show.
  const kw = (typed, word, min = 1) => Boolean(typed) && typed.length >= min && word.startsWith(typed.toLowerCase());

  const ok = (t) => ({ text: t, kind: 'out' });
  const err = (t) => ({ text: t, kind: 'err' });
  const hint = (t) => ({ text: `Hint: ${t}`, kind: 'hint' });

  // Checks an address, mask and next hop that are about to become a route. Returns a list of
  // messages if something's wrong, or null if it's fine. style picks how the real OS phrases errors.
  function checkRoute(dev, netStr, prefix, viaStr, style) {
    const net = ipToInt(netStr);
    if (netOf(net, prefix) !== net) {
      const real = intToIp(netOf(net, prefix));
      const msg = style === 'cisco' ? '%Inconsistent address and mask'
        : style === 'windows' ? 'The route addition failed: The specified mask parameter is invalid. (Destination & Mask) != Destination.'
          : 'Error: Invalid prefix for given prefix length.';
      return [err(msg), hint(`${netStr} has bits set past the /${prefix} mask. The network address for that mask is ${real}.`)];
    }
    if (viaStr) {
      const via = ipToInt(viaStr);
      if (dev.interfaces.some((i) => ipToInt(i.ip) === via)) {
        return [err(style === 'cisco' ? '%Invalid next hop address (it\'s this router)' : 'The next hop is this device\'s own address.'),
          hint(`${viaStr} belongs to ${dev.name} itself. The next hop is the neighbouring device's address on a shared network.`)];
      }
      const reachable = dev.interfaces.some((i) => !i.down && contains(netOf(ipToInt(i.ip), i.prefix), i.prefix, via));
      if (!reachable) {
        const nets = dev.interfaces.filter((i) => !i.down).map((i) => `${i.name} ${intToIp(netOf(ipToInt(i.ip), i.prefix))}/${i.prefix}`).join(', ');
        const msg = style === 'cisco' ? '% Next hop not reachable'
          : style === 'windows' ? 'The route addition failed: Either the interface index is wrong or the gateway does not lie on the same network as the interface. Check the IP Address Table for the machine.'
            : 'Error: Nexthop has invalid gateway.';
        return [err(msg), hint(`the next hop isn't reachable from ${dev.name}: ${viaStr} isn't on any network it's connected to (${nets}). Use the neighbour's address on a shared link.`)];
      }
    }
    return null;
  }

  // Parses a mask typed as 255.255.255.0. Returns { prefix } or { messages }.
  function readMask(mask, style) {
    if (/^\/?\d{1,2}$/.test(mask)) {
      return { messages: [err(style === 'cisco' ? '% Invalid input detected at \'^\' marker.' : 'The route addition failed: The specified mask parameter is invalid.'),
        hint(`write the mask out in full: /${mask.replace('/', '')} is ${isValidPrefix(mask) ? intToIp(maskOf(Number(mask.replace('/', '')))) : 'not a valid prefix'}.`)] };
    }
    if (!isValidIp(mask)) return { messages: [err('% Invalid input detected at \'^\' marker.'), hint(`"${mask}" isn't a subnet mask. A /24 is 255.255.255.0.`)] };
    const prefix = maskToPrefix(mask);
    if (prefix == null) return { messages: [err('% Invalid input detected at \'^\' marker.'), hint(`${mask} isn't a valid mask: its 1 bits must all come first, like 255.255.255.0.`)] };
    return { prefix };
  }
  const isValidPrefix = (p) => Number(String(p).replace('/', '')) <= 32;

  const badIp = (s) => [err('% Invalid input detected at \'^\' marker.'), hint(`"${s}" isn't a full IPv4 address: it needs four numbers from 0 to 255, like 10.2.0.0.`)];

  // The ping a platform prints, worked out with ping() above.
  function pingOutput(network, dev, destStr, style) {
    if (!isValidIp(destStr || '')) return badIp(destStr || '(nothing)');
    const r = ping(network, dev.id, destStr);
    const lines = [];
    if (style === 'cisco') {
      lines.push(ok('Type escape sequence to abort.'), ok(`Sending 5, 100-byte ICMP Echos to ${destStr}, timeout is 2 seconds:`));
      lines.push(r.ok ? ok('!!!!!') : ok('.....'));
      lines.push(ok(r.ok ? 'Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms' : 'Success rate is 0 percent (0/5)'));
    } else if (style === 'windows') {
      lines.push(ok(`Pinging ${destStr} with 32 bytes of data:`));
      for (let n = 0; n < 4; n++) lines.push(ok(r.ok ? `Reply from ${destStr}: bytes=32 time=1ms TTL=${128 - (r.there.path.length - 1)}` : 'Request timed out.'));
      lines.push(ok(`Ping statistics for ${destStr}:`), ok(`    Packets: Sent = 4, Received = ${r.ok ? 4 : 0}, Lost = ${r.ok ? 0 : 4} (${r.ok ? 0 : 100}% loss),`));
    } else {
      lines.push(ok(`PING ${destStr} (${destStr}) 56(84) bytes of data.`));
      if (r.ok) for (let n = 1; n <= 4; n++) lines.push(ok(`64 bytes from ${destStr}: icmp_seq=${n} ttl=${64 - (r.there.path.length - 1)} time=0.9 ms`));
      lines.push(ok(`--- ${destStr} ping statistics ---`), ok(`4 packets transmitted, ${r.ok ? 4 : 0} received, ${r.ok ? 0 : 100}% packet loss`));
    }
    if (!r.ok) lines.push(hint(r.reason));
    return lines;
  }

  // ---------- The shells ----------
  // shell(device, network, { onChange(), start: 'priv' | 'config' }) returns { prompt(), handle(line) }.
  // onChange is called after a route is added or removed, so a challenge can re-test the network.
  function shell(dev, network, opts = {}) {
    if (dev.platform === 'windows') return windowsShell(dev, network, opts);
    if (dev.platform === 'linux') return linuxShell(dev, network, opts);
    return ciscoShell(dev, network, opts);
  }

  function addRoute(dev, route, opts) {
    dev.routes = dev.routes || [];
    // The same network and next hop again replaces the old one, as on a real router.
    dev.routes = dev.routes.filter((r) => !(r.code === 'S' && r.net === route.net && r.prefix === route.prefix && (r.via || '') === (route.via || '') && (r.iface || '') === (route.iface || '')));
    dev.routes.push(route);
    if (opts.onChange) opts.onChange({ added: route });
  }

  function removeRoutes(dev, test, opts) {
    const before = (dev.routes || []).length;
    dev.routes = (dev.routes || []).filter((r) => !test(r));
    const removed = before - dev.routes.length;
    if (removed && opts.onChange) opts.onChange({ removed });
    return removed;
  }

  // Cisco IOS: user mode (R1>), privileged EXEC (R1#) and global configuration (R1(config)#).
  function ciscoShell(dev, network, opts) {
    let mode = opts.start || 'priv';
    const prompt = () => `${dev.name}${mode === 'user' ? '>' : mode === 'priv' ? '#' : '(config)#'}`;
    const invalid = () => err('% Invalid input detected at \'^\' marker.');

    function help() {
      const list = mode === 'config'
        ? ['ip route <network> <mask> <next-hop | interface> [distance]', 'no ip route <network> <mask> [next-hop]', 'do show ip route', 'end / exit']
        : mode === 'priv' ? ['show ip route', 'show ip interface brief', 'show running-config', 'ping <address>', 'configure terminal', 'disable']
          : ['enable', 'show ip route', 'ping <address>'];
      return [ok('Commands you can use here:'), ...list.map((c) => ok('  ' + c))];
    }

    function show(words) {
      if (kw(words[1], 'ip') && kw(words[2], 'route', 2)) return text(showIpRoute(dev)).split('\n').slice(1).map(ok);
      if (kw(words[1], 'ip') && kw(words[2], 'interface', 3) && kw(words[3], 'brief', 2)) {
        const out = [ok('Interface              IP-Address      OK? Method Status                Protocol')];
        for (const i of dev.interfaces) {
          const st = i.down ? 'down' : 'up';
          out.push(ok(`${i.name.padEnd(23)}${i.ip.padEnd(16)}YES manual ${st.padEnd(22)}${st}`));
        }
        return out;
      }
      if (kw(words[1], 'running-config', 3)) {
        const out = [ok('Building configuration...'), ok('!'), ok(`hostname ${dev.name}`), ok('!')];
        for (const i of dev.interfaces) out.push(ok(`interface ${i.name}`), ok(` ip address ${i.ip} ${intToIp(maskOf(i.prefix))}`), ok(i.down ? ' shutdown' : ' no shutdown'), ok('!'));
        for (const r of (dev.routes || []).filter((x) => (x.code || 'S') === 'S')) {
          out.push(ok(`ip route ${r.net} ${intToIp(maskOf(r.prefix))}${r.iface ? ' ' + r.iface : ''}${r.via ? ' ' + r.via : ''}${r.ad && r.ad !== 1 ? ' ' + r.ad : ''}`));
        }
        out.push(ok('end'));
        return out;
      }
      return [invalid(), hint('try "show ip route", "show ip interface brief" or "show running-config".')];
    }

    // ip route <network> <mask> <next-hop | interface [next-hop]> [distance]
    function ipRoute(args, removing) {
      if (args.length < (removing ? 2 : 3)) {
        return [err('% Incomplete command.'), hint('the form is: ip route <network> <mask> <next-hop or exit interface> [distance], for example ip route 10.2.0.0 255.255.255.0 192.168.12.2')];
      }
      const [netStr, maskStr, ...rest] = args;
      if (!isValidIp(netStr)) return badIp(netStr);
      const m = readMask(maskStr, 'cisco');
      if (m.messages) return m.messages;
      let via = null;
      let iface = null;
      let ad = null;
      for (const [n, tok] of rest.entries()) {
        if (isValidIp(tok) && !via) via = tok;
        else if (/^\d+$/.test(tok) && n === rest.length - 1 && (via || iface)) {
          ad = Number(tok);
          if (ad < 1 || ad > 255) return [invalid(), hint('the administrative distance goes from 1 to 255.')];
        } else if (findIface(dev, tok) && !iface) iface = findIface(dev, tok).name;
        else if (/^\d/.test(tok)) return badIp(tok);
        else return [invalid(), hint(`"${tok}" isn't an interface on ${dev.name}. Its interfaces are ${dev.interfaces.map((i) => i.name).join(', ')}.`)];
      }
      if (removing) {
        const net = intToIp(netOf(ipToInt(netStr), m.prefix));
        const n = removeRoutes(dev, (r) => (r.code || 'S') === 'S' && r.net === net && r.prefix === m.prefix && (!via || r.via === via), opts);
        return n ? [] : [err('%No matching route to delete')];
      }
      if (!via && !iface) return [err('% Incomplete command.'), hint('add the next hop (the neighbour\'s IP address) or the exit interface after the mask.')];
      const problem = checkRoute(dev, netStr, m.prefix, via, 'cisco');
      if (problem) return problem;
      addRoute(dev, { code: 'S', net: netStr, prefix: m.prefix, via, iface, ad: ad || 1 }, opts);
      return [];
    }

    function handle(input) {
      let words = input.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      if (words[0] === '?' || words[0] === 'help') return help();
      // "do" runs an EXEC command (show, ping) from configuration mode.
      const viaDo = mode === 'config' && words[0] === 'do';
      if (viaDo) words = words.slice(1);
      const [w0, w1] = words;
      const execOnly = mode === 'config' && !viaDo;

      if (kw(w0, 'enable', 2)) { mode = mode === 'user' ? 'priv' : mode; return []; }
      if (kw(w0, 'disable', 4)) { mode = 'user'; return []; }
      if (kw(w0, 'configure', 4)) {
        if (mode === 'user') return [invalid(), hint('configuration needs privileged mode: type enable first.')];
        if (w1 && !kw(w1, 'terminal', 1)) return [invalid(), hint('the full command is configure terminal (conf t for short).')];
        mode = 'config';
        return [ok('Enter configuration commands, one per line.  End with CNTL/Z.')];
      }
      if (kw(w0, 'end', 3) || (kw(w0, 'exit', 3) && mode === 'config')) { if (mode === 'config') mode = 'priv'; return []; }
      if (kw(w0, 'exit', 3)) { mode = 'user'; return []; }
      if (kw(w0, 'show', 2)) {
        if (execOnly) return [invalid(), hint('in configuration mode, put "do" in front: do show ip route.')];
        return show(words);
      }
      if (kw(w0, 'ping', 2)) {
        if (execOnly) return [invalid(), hint('in configuration mode, put "do" in front: do ping ' + (w1 || '<address>') + '.')];
        return pingOutput(network, dev, w1, 'cisco');
      }
      if (w0 === 'ip' && kw(w1, 'route', 2)) {
        if (mode !== 'config') return [invalid(), hint('ip route is a global configuration command: type configure terminal (or conf t) first.')];
        return ipRoute(words.slice(2), false);
      }
      if (w0 === 'no' && words[1] === 'ip' && kw(words[2], 'route', 2)) {
        if (mode !== 'config') return [invalid(), hint('type configure terminal first.')];
        return ipRoute(words.slice(3), true);
      }
      if (w0 === 'route') return [invalid(), hint('that\'s the Windows command. On a Cisco router it\'s: ip route <network> <mask> <next-hop>.')];
      return [invalid(), hint('type ? to see the commands this simulator knows.')];
    }

    return { prompt, handle };
  }

  // Windows Command Prompt: route print / add / delete, and ping.
  function windowsShell(dev, network, opts) {
    const prompt = () => 'C:\\>';
    function handle(input) {
      const words = input.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      const lower = words.map((w) => w.toLowerCase());
      if (lower[0] === 'ping') return pingOutput(network, dev, words[1], 'windows');
      if (lower[0] === 'ipconfig') {
        const i = dev.interfaces[0];
        return [ok('Ethernet adapter Ethernet:'), ok(''), ok(`   IPv4 Address. . . . . . . . . . . : ${i.ip}`), ok(`   Subnet Mask . . . . . . . . . . . : ${intToIp(maskOf(i.prefix))}`), ok(`   Default Gateway . . . . . . . . . : ${dev.gateway || ''}`)];
      }
      if (lower[0] === 'ip') return [err('\'ip\' is not recognized as an internal or external command.'), hint('that\'s Linux (or Cisco). On Windows the command is route add <network> mask <mask> <gateway>.')];
      if (lower[0] !== 'route') return [err(`'${words[0]}' is not recognized as an internal or external command,`), err('operable program or batch file.'), hint('this simulator knows route print, route add, route delete, ipconfig and ping.')];

      const persistent = lower.includes('-p');
      const args = words.filter((w) => w.toLowerCase() !== '-p' && w.toLowerCase() !== '-4');
      const verb = (args[1] || '').toLowerCase();
      if (verb === 'print') return text(routePrint(dev)).split('\n').slice(1).map(ok);
      if (verb === 'delete') {
        if (!args[2] || !isValidIp(args[2])) return badIp(args[2] || '(nothing)');
        const n = removeRoutes(dev, (r) => r.net === args[2], opts);
        return n ? [ok(' OK!')] : [err('The route deletion failed: Element not found.')];
      }
      if (verb !== 'add') return [err('The syntax of this command is incorrect.'), hint('try route print, or route add <network> mask <mask> <gateway>.')];

      // route [-p] add <destination> [mask <netmask>] <gateway> [metric <n>] [if <n>]
      let dest = args[2];
      if (!dest) return [err('The syntax of this command is incorrect.'), hint('route add 10.2.0.0 mask 255.255.255.0 192.168.1.2')];
      if (dest.includes('/')) return [err('The route addition failed: The parameter is incorrect.'), hint(`write the mask separately: route add ${dest.split('/')[0]} mask ${isValidPrefix(dest.split('/')[1]) ? intToIp(maskOf(Number(dest.split('/')[1]))) : '255.255.255.0'} <gateway>.`)];
      if (!isValidIp(dest)) return badIp(dest);
      let i = 3;
      let prefix = 32;
      const notes = [];
      if ((args[i] || '').toLowerCase() === 'mask') {
        const m = readMask(args[i + 1] || '', 'windows');
        if (m.messages) return m.messages;
        prefix = m.prefix;
        i += 2;
      } else {
        notes.push(hint('with no mask, Windows adds a route to that one address (255.255.255.255). For a whole network, add mask 255.255.255.0 (or whatever the network\'s mask is).'));
      }
      const gw = args[i];
      if (!gw) return [err('The syntax of this command is incorrect.'), hint('the gateway (next hop) goes after the mask.')];
      if (!isValidIp(gw)) return badIp(gw);
      let metric;
      for (let j = i + 1; j < args.length; j += 2) {
        const k = args[j].toLowerCase();
        if (k === 'metric') metric = Number(args[j + 1]);
        else if (k !== 'if') return [err('The syntax of this command is incorrect.'), hint(`"${args[j]}" isn't understood here: after the gateway, only metric <n> and if <n> are allowed.`)];
      }
      const problem = checkRoute(dev, dest, prefix, gw, 'windows');
      if (problem) return problem;
      addRoute(dev, { code: 'S', net: dest, prefix, via: gw, metric, persistent }, opts);
      return [ok(' OK!'), ...notes];
    }
    return { prompt, handle };
  }

  // Linux shell: ip route (and the older route command), with sudo needed for changes.
  function linuxShell(dev, network, opts) {
    const user = dev.user || 'admin';
    const prompt = () => `${user}@${dev.name}:~$`;
    function handle(input) {
      let words = input.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      const sudo = words[0] === 'sudo';
      if (sudo) words = words.slice(1);
      const [w0, w1, w2] = words;
      if (w0 === 'ping') return pingOutput(network, dev, words.filter((w) => !/^-|^\d+$/.test(w) || isValidIp(w))[1], 'linux');
      if (w0 === 'route' && w1 === 'add') return legacyRoute(words.slice(2), sudo);
      if (w0 !== 'ip') return [err(`${w0}: command not found`), hint('this simulator knows ip route, ip route add, ip route del and ping.')];
      if (!w1 || !kw(w1, 'route', 1)) return [err(`Object "${w1 || ''}" is unknown, try "ip help".`)];
      if (!w2 || kw(w2, 'show', 1) || kw(w2, 'list', 1)) return text(linuxRoutes(dev)).split('\n').slice(1).map(ok);
      const adding = kw(w2, 'add', 1);
      const deleting = kw(w2, 'delete', 3);
      if (!adding && !deleting) return [err(`Command "${w2}" is unknown, try "ip route help".`)];
      if (!sudo) return [err('RTNETLINK answers: Operation not permitted'), hint('changing routes needs root: put sudo in front of the command.')];

      // ip route add <network>/<prefix> via <gateway> [dev <interface>]
      const args = words.slice(3);
      const destTok = args[0];
      if (!destTok) return [err('Error: argument is missing.'), hint('ip route add 10.2.0.0/24 via 192.168.1.2')];
      let [destIp, pre] = destTok === 'default' ? ['0.0.0.0', '0'] : destTok.split('/');
      if (!isValidIp(destIp)) return badIp(destIp);
      const notes = [];
      if (pre == null) { pre = '32'; notes.push(hint('with no /prefix, Linux adds a route to that one address. For a network, write it as 10.2.0.0/24.')); }
      const prefix = Number(pre);
      if (!/^\d{1,2}$/.test(pre) || prefix > 32) return [err(`Error: any valid prefix is expected rather than "${destTok}".`)];
      let via = null;
      let devName = null;
      for (let j = 1; j < args.length; j += 2) {
        if (args[j] === 'via') via = args[j + 1];
        else if (args[j] === 'dev') devName = args[j + 1];
        else if (args[j] !== 'metric' && args[j] !== 'proto') return [err(`Error: either "to" is duplicate, or "${args[j]}" is a garbage.`)];
      }
      if (deleting) {
        const net = intToIp(netOf(ipToInt(destIp), prefix));
        const n = removeRoutes(dev, (r) => r.net === net && r.prefix === prefix, opts);
        return n ? [] : [err('RTNETLINK answers: No such process')];
      }
      if (via && !isValidIp(via)) return badIp(via);
      let iface = null;
      if (devName) {
        const f = dev.interfaces.find((x) => x.name === devName);
        if (!f) return [err(`Cannot find device "${devName}"`), hint(`this machine's interface is ${dev.interfaces.map((x) => x.name).join(', ')}.`)];
        iface = f.name;
      }
      if (!via && !iface) return [err('Error: either "via" or "dev" is needed.'), hint('add via <gateway>, like: ip route add 10.2.0.0/24 via 192.168.1.2')];
      const problem = checkRoute(dev, destIp, prefix, via, 'linux');
      if (problem) return problem;
      addRoute(dev, { code: 'S', net: destIp, prefix, via, iface: via ? null : iface }, opts);
      return notes;
    }

    // The older net-tools form: route add -net 10.2.0.0 netmask 255.255.255.0 gw 192.168.1.2
    function legacyRoute(args, sudo) {
      if (!sudo) return [err('SIOCADDRT: Operation not permitted'), hint('changing routes needs root: put sudo in front.')];
      const get = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
      const net = get('-net');
      const m = readMask(get('netmask') || '', 'linux');
      const gw = get('gw');
      if (!net || !isValidIp(net)) return badIp(net || '(nothing)');
      if (m.messages) return m.messages;
      if (!gw || !isValidIp(gw)) return badIp(gw || '(nothing)');
      const problem = checkRoute(dev, net, m.prefix, gw, 'linux');
      if (problem) return problem;
      addRoute(dev, { code: 'S', net, prefix: m.prefix, via: gw }, opts);
      return [hint('that works. The modern equivalent is: ip route add ' + `${net}/${m.prefix} via ${gw}`)];
    }
    return { prompt, handle };
  }

  // ---------- Quiz questions worked out from a table ----------
  // "Where does this packet go?" for device and a destination address. The right answer comes from
  // lookup(), so it can't disagree with the rules taught in the lesson.
  function describe(r) {
    if (!r) return 'Dropped: no route matches';
    if (r.via == null) return `Delivered directly out ${r.exit} (connected network)`;
    return `Next hop ${intToIp(r.via)} out ${r.exit}`;
  }

  function question(dev, dest, opts = {}) {
    const { winner, matches } = lookup(dev, dest);
    const right = describe(winner);
    const others = [];
    // Wrong answers: the other routes that match first (the tempting ones), then other next hops,
    // then connected networks, which are the easiest to rule out.
    const rest = installed(dev).filter((x) => x.code !== 'L').sort((a, b) => (a.via == null) - (b.via == null));
    for (const r of matches.slice(1).concat(rest)) {
      const d = describe(r);
      if (d !== right && !others.includes(d)) others.push(d);
    }
    if (winner && !installed(dev).some((r) => r.prefix === 0) && !others.includes(describe(null))) others.splice(1, 0, describe(null));
    const choices = [right, ...others.slice(0, 3)];
    const why = !winner
      ? `No route contains ${dest}, and there's no default route, so ${dev.name} drops it.`
      : matches.length === 1
        ? `Only ${winner.code === 'S' && winner.prefix === 0 ? 'the default route' : cidr(winner)} contains ${dest}${winner.prefix === 0 ? ' (0.0.0.0/0 matches everything)' : ''}.`
        : `Routes that contain ${dest}: ${matches.map((r) => `${cidr(r)}${r.prefix === 0 ? ' (default)' : ''}`).join(', ')}. The longest prefix, ${cidr(winner)}, wins${matches[1] && matches[1].prefix === winner.prefix ? ` (it ties on prefix length, so the lower AD or metric decides)` : ''}.`;
    return {
      q: opts.q || `${dev.name} receives a packet for ${dest}. Where does it send it?`,
      code: text(showIpRoute(dev)).split('\n').filter((l, i) => i === 0 || !l.startsWith('Codes:') && !l.startsWith('       ')).join('\n'),
      choices,
      answer: 0,
      explain: why,
    };
  }

  // Binary helpers for the longest-prefix-match view.
  const bits = (ip) => (typeof ip === 'number' ? ip : ipToInt(ip)).toString(2).padStart(32, '0');

  window.StudyRouting = {
    AD, SOURCE, installed, candidates, lookup, forward, ping, owner, showIpRoute, routePrint, linuxRoutes, text,
    shell, question, describe, cidr, bits, toBinary, ipToInt, intToIp, isValidIp, contains, netOf, maskOf,
  };
})();
