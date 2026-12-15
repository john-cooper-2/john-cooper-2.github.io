// Test cases for study/special-ip.js. Run with: node study/special-ip.test.js
// Prints each failure and a total, and exits with code 1 if anything failed.
'use strict';

const lib = require('./special-ip.js');

const results = [];
function eq(name, actual, expected) {
  const a = JSON.stringify(actual, (k, v) => (typeof v === 'bigint' ? v.toString() : v));
  const e = JSON.stringify(expected, (k, v) => (typeof v === 'bigint' ? v.toString() : v));
  results.push({ name, pass: a === e, detail: a === e ? '' : `expected ${e}, got ${a}` });
}
// The category ids an address falls in, most specific first.
const ids = (text) => {
  const r = lib.classify(text);
  return r.ok ? r.matches.map((m) => m.category.id) : 'invalid';
};

// --- IPv4 parsing ---
eq('parseIPv4: 192.0.2.10', lib.parseIPv4('192.0.2.10'), 3221225994n);
eq('parseIPv4: 255.255.255.255', lib.parseIPv4('255.255.255.255'), 4294967295n);
eq('parseIPv4: 0.0.0.0', lib.parseIPv4('0.0.0.0'), 0n);
eq('parseIPv4: part over 255', lib.parseIPv4('256.0.0.1'), null);
eq('parseIPv4: three parts', lib.parseIPv4('10.0.1'), null);
eq('parseIPv4: leading zero', lib.parseIPv4('10.0.0.010'), null);
eq('parseIPv4: empty part', lib.parseIPv4('10..0.1'), null);
eq('parseIPv4: sign', lib.parseIPv4('+10.0.0.1'), null);

// --- IPv6 parsing and formatting ---
eq('parseIPv6: ::1', lib.parseIPv6('::1'), 1n);
eq('parseIPv6: ::', lib.parseIPv6('::'), 0n);
eq('parseIPv6: full form', lib.parseIPv6('2001:0db8:0000:0000:0000:0000:0000:0020'), lib.parseIPv6('2001:db8::20'));
eq('parseIPv6: uppercase', lib.parseIPv6('FE80::1'), lib.parseIPv6('fe80::1'));
eq('parseIPv6: IPv4 tail', lib.parseIPv6('::ffff:192.0.2.1'), (0xffffn << 32n) | 3221225985n);
eq('parseIPv6: two ::', lib.parseIPv6('1::2::3'), null);
eq('parseIPv6: nine groups', lib.parseIPv6('1:2:3:4:5:6:7:8:9'), null);
eq('parseIPv6: seven groups, no ::', lib.parseIPv6('1:2:3:4:5:6:7'), null);
eq('parseIPv6: :: standing for nothing', lib.parseIPv6('1:2:3:4::5:6:7:8'), null);
eq('parseIPv6: five hex digits', lib.parseIPv6('12345::1'), null);
eq('parseIPv6: not hex', lib.parseIPv6('fg80::1'), null);
eq('formatIPv6: compresses the longest zero run', lib.formatIPv6(lib.parseIPv6('2001:db8:0:0:1:0:0:1')), '2001:db8::1:0:0:1');
eq('formatIPv6: a single zero group stays', lib.formatIPv6(lib.parseIPv6('2001:db8:0:1:1:1:1:1')), '2001:db8:0:1:1:1:1:1');
eq('formatIPv6: ::', lib.formatIPv6(0n), '::');
eq('formatIPv6: ::1', lib.formatIPv6(1n), '::1');

// --- parseAddress ---
eq('parseAddress: spaces trimmed', lib.parseAddress('  127.0.0.1 ').text, '127.0.0.1');
eq('parseAddress: [brackets]', lib.parseAddress('[::1]').text, '::1');
eq('parseAddress: zone removed', lib.parseAddress('fe80::1%eth0').text, 'fe80::1');
eq('parseAddress: hostname', lib.parseAddress('localhost'), null);
eq('parseAddress: not a string', lib.parseAddress(127), null);

// --- parseCidr and inCidr ---
eq('parseCidr: 172.16.0.0/12', lib.parseCidr('172.16.0.0/12').prefix, 12);
eq('parseCidr: host bits set', lib.parseCidr('172.17.0.1/12'), null);
eq('parseCidr: prefix too long', lib.parseCidr('10.0.0.0/33'), null);
eq('parseCidr: no prefix', lib.parseCidr('10.0.0.0'), null);
const in12 = (ip) => lib.inCidr(lib.parseAddress(ip), lib.parseCidr('172.16.0.0/12'));
eq('inCidr: first address of 172.16.0.0/12', in12('172.16.0.0'), true);
eq('inCidr: last address of 172.16.0.0/12', in12('172.31.255.255'), true);
eq('inCidr: 172.32.0.1 is outside, though it starts "172."', in12('172.32.0.1'), false);
eq('inCidr: 172.15.255.255 is outside', in12('172.15.255.255'), false);
eq('inCidr: families never mix', lib.inCidr(lib.parseAddress('::1'), lib.parseCidr('0.0.0.0/0')), false);
eq('inCidr: /0 matches everything', lib.inCidr(lib.parseAddress('203.0.113.9'), lib.parseCidr('0.0.0.0/0')), true);
eq('rangeBounds: 100.64.0.0/10', lib.rangeBounds(lib.parseCidr('100.64.0.0/10')), { first: '100.64.0.0', last: '100.127.255.255' });

// --- classify: one range each ---
eq('classify: 127.0.0.1', ids('127.0.0.1'), ['loopback']);
eq('classify: 127.255.255.254 is still loopback', ids('127.255.255.254'), ['loopback']);
eq('classify: ::1', ids('::1'), ['loopback']);
eq('classify: 10.0.0.5', ids('10.0.0.5'), ['private']);
eq('classify: 192.168.0.1', ids('192.168.0.1'), ['private']);
eq('classify: 172.31.0.1', ids('172.31.0.1'), ['private']);
eq('classify: 100.64.0.7', ids('100.64.0.7'), ['cgnat']);
eq('classify: 100.127.255.255 is the last CGNAT address', ids('100.127.255.255'), ['cgnat']);
eq('classify: 100.128.0.1 is past CGNAT', ids('100.128.0.1'), ['public']);
eq('classify: 169.254.10.20', ids('169.254.10.20'), ['link-local']);
eq('classify: fe80::1', ids('fe80::1'), ['link-local']);
eq('classify: febf::1 is the end of fe80::/10', ids('febf::1'), ['link-local']);
eq('classify: 0.0.0.0', ids('0.0.0.0'), ['unspecified']);
eq('classify: ::', ids('::'), ['unspecified']);
eq('classify: 224.0.0.251', ids('224.0.0.251'), ['multicast']);
eq('classify: 239.255.255.255', ids('239.255.255.255'), ['multicast']);
eq('classify: ff02::fb', ids('ff02::fb'), ['multicast']);
eq('classify: 255.255.255.255', ids('255.255.255.255'), ['broadcast']);
eq('classify: 192.0.2.20', ids('192.0.2.20'), ['documentation']);
eq('classify: 198.51.100.1', ids('198.51.100.1'), ['documentation']);
eq('classify: 203.0.113.255', ids('203.0.113.255'), ['documentation']);
eq('classify: 2001:db8::20', ids('2001:db8::20'), ['documentation']);
eq('classify: fd00::1', ids('fd00::1'), ['unique-local']);
eq('classify: ::ffff:192.0.2.1', ids('::ffff:192.0.2.1'), ['ipv4-mapped']);

// --- classify: overlapping ranges show both, most specific first ---
eq('classify: 127.0.1.1 is Debian\'s address and loopback', ids('127.0.1.1'), ['debian-host', 'loopback']);
eq('classify: 172.17.0.2 is Docker and private', ids('172.17.0.2'), ['docker-bridge', 'private']);
eq('classify: 172.18.0.1 is private only', ids('172.18.0.1'), ['private']);
eq('classify: range shown is the one that matched', lib.classify('172.17.0.2').matches.map((m) => m.rangeText), ['172.17.0.0/16', '172.16.0.0/12']);

// --- classify: fallbacks ---
eq('classify: 203.0.114.1 is public', ids('203.0.114.1'), ['public']);
eq('classify: 2606:4700::1 is public', ids('2606:4700::1'), ['public']);
eq('classify: 240.0.0.1 is reserved, not public', ids('240.0.0.1'), ['reserved']);
eq('classify: 0.1.2.3 is reserved', ids('0.1.2.3'), ['reserved']);
eq('classify: 198.18.0.1 is reserved', ids('198.18.0.1'), ['reserved']);
eq('classify: 4000::1 is outside 2000::/3, so reserved', ids('4000::1'), ['reserved']);
eq('classify: reserved IPv6 range text', lib.classify('4000::1').matches[0].rangeText, 'Outside 2000::/3');
eq('classify: normalized address', lib.classify('2001:0DB8:0:0::0020').address.text, '2001:db8::20');

// --- checkInput error messages ---
const err = (text) => lib.checkInput(text).error;
eq('checkInput: empty', /Type an IPv4/.test(err('  ')), true);
eq('checkInput: prefix', err('10.0.0.0/8'), 'Type one address, without the /prefix.');
eq('checkInput: three parts', err('10.0.1'), 'An IPv4 address has 4 numbers separated by dots; "10.0.1" has 3.');
eq('checkInput: out of range', err('10.0.0.300'), 'Each of the 4 numbers must be from 0 to 255.');
eq('checkInput: leading zero', err('10.0.0.01'), 'Leave out leading zeros (write 10, not 010).');
eq('checkInput: hostname', /isn't an IP address/.test(err('server')), true);
eq('checkInput: bad IPv6', /isn't a valid IPv6/.test(err('1::2::3')), true);
eq('checkInput: valid', lib.checkInput('::1').ok, true);

// --- the table itself ---
eq('every category has its text', lib.CATEGORIES.every((c) => c.name && c.tag && c.meaning && c.goes && c.homelab), true);
eq('category ids are unique', new Set(lib.CATEGORIES.map((c) => c.id)).size, lib.CATEGORIES.length);

const failed = results.filter((r) => !r.pass);
for (const r of failed) console.log(`FAIL  ${r.name}: ${r.detail}`);
console.log(`${results.length - failed.length} of ${results.length} passed`);
if (failed.length) process.exitCode = 1;
