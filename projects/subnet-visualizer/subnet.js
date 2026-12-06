// Subnet math. Every IPv4 address and mask is handled as an unsigned 32-bit
// number; `>>> 0` keeps JavaScript's bitwise results unsigned.

// 1. Four dot-separated parts, each a whole number from 0 to 255.
function isValidIp(str) {
  if (typeof str !== "string") return false;
  const parts = str.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255);
}

// 2. "192.168.1.10" -> 3232235786
function ipToInt(str) {
  if (!isValidIp(str)) throw new Error(`Invalid IP address: "${str}"`);
  return str
    .trim()
    .split(".")
    .reduce((acc, part) => ((acc << 8) | Number(part)) >>> 0, 0);
}

// 3. 3232235786 -> "192.168.1.10"
function intToIp(num) {
  return [24, 16, 8, 0].map((shift) => (num >>> shift) & 255).join(".");
}

// 4. 24 -> 0xFFFFFF00 (4294967040)
function prefixToMask(prefix) {
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error(`Invalid prefix: ${prefix} (must be 0-32)`);
  }
  // JS shifts are taken mod 32, so `x << 32` is `x`: handle /0 explicitly.
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
}

// 5. "255.255.255.0" -> 24. Returns null for anything that is not a valid
// mask, including ones whose 1 bits are not all contiguous from the left
// (e.g. "255.0.255.0").
function maskToPrefix(maskStr) {
  if (!isValidIp(maskStr)) return null;
  const mask = ipToInt(maskStr);
  const wildcard = ~mask >>> 0;
  // A valid mask's inverse is 0...01...1, so adding 1 gives a power of two
  // and the AND of the two is 0.
  if ((wildcard & (wildcard + 1)) !== 0) return null;
  let prefix = 0;
  for (let m = mask; m; m = (m << 1) >>> 0) prefix++;
  return prefix;
}

// Parses a mask typed in either form: "/24", "24" or "255.255.255.0".
// Returns the prefix length, or null if the input is not a valid mask.
function parseMask(input) {
  const s = String(input).trim();
  const cidr = s.match(/^\/?(\d{1,2})$/);
  if (cidr) {
    const n = Number(cidr[1]);
    return n <= 32 ? n : null;
  }
  return maskToPrefix(s);
}

// 32-bit number -> "11000000.10101000.00000001.00001010"
function toBinary(num) {
  return num
    .toString(2)
    .padStart(32, "0")
    .match(/.{8}/g)
    .join(".");
}

// 6. Every result for an address and prefix length.
// /31 follows RFC 3021 (point-to-point link: both addresses usable) and
// /32 is a single host, so neither loses a network or broadcast address.
function calculate(ip, prefix) {
  const ipInt = ipToInt(ip);
  const mask = prefixToMask(prefix);
  const wildcard = ~mask >>> 0;
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | wildcard) >>> 0;
  const total = 2 ** (32 - prefix);

  let first, last, usable;
  if (prefix === 32) {
    first = last = network;
    usable = 1;
  } else if (prefix === 31) {
    first = network;
    last = broadcast;
    usable = 2;
  } else {
    first = network + 1;
    last = broadcast - 1;
    usable = total - 2;
  }

  return {
    ip: intToIp(ipInt),
    prefix,
    cidr: `/${prefix}`,
    subnetMask: intToIp(mask),
    wildcardMask: intToIp(wildcard),
    networkAddress: intToIp(network),
    broadcastAddress: intToIp(broadcast),
    firstUsableHost: intToIp(first),
    lastUsableHost: intToIp(last),
    usableHosts: usable,
    totalAddresses: total,
    binary: {
      ip: toBinary(ipInt),
      subnetMask: toBinary(mask),
      wildcardMask: toBinary(wildcard),
      networkAddress: toBinary(network),
      broadcastAddress: toBinary(broadcast),
    },
  };
}

// 8. A random practice problem: an address plus a mask written as "/24" or
// "255.255.255.0" (half the time each). The first octet is 1-223 without 127,
// so it is an ordinary unicast address (no loopback, multicast or reserved
// ranges); the prefix is /8 to /30, the range worth practising by hand.
// `rand` returns a number in [0, 1) like Math.random; tests pass a fixed one.
function randomProblem(rand = Math.random) {
  const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
  let first = between(1, 222);
  if (first >= 127) first++; // skip 127 (loopback): 127..222 become 128..223
  const ip = [first, between(0, 255), between(0, 255), between(0, 255)].join(".");
  const prefix = between(8, 30);
  const mask = rand() < 0.5 ? `/${prefix}` : intToIp(prefixToMask(prefix));
  return { ip, prefix, mask };
}

// Lets tests.js `require` this file under Node; in the browser the functions
// above are plain globals.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    isValidIp,
    ipToInt,
    intToIp,
    prefixToMask,
    maskToPrefix,
    parseMask,
    toBinary,
    calculate,
    randomProblem,
  };
}
