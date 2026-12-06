// Test cases for subnet.js.
//   Browser: open index.html?test and the results appear under the visualizer.
//   Node:    node tests.js

(function () {
  const isNode = typeof window === "undefined";
  const lib = isNode
    ? require("./subnet.js")
    : { isValidIp, ipToInt, intToIp, prefixToMask, maskToPrefix, parseMask, toBinary, calculate, randomProblem };

  // In the browser, only run when asked for, so normal page loads stay quiet.
  if (!isNode && !/[?&]test\b/.test(window.location.search)) return;

  const results = [];

  function eq(name, actual, expected) {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    results.push({ name, pass: a === e, detail: a === e ? "" : `expected ${e}, got ${a}` });
  }

  function throws(name, fn) {
    let threw = false;
    try { fn(); } catch (_) { threw = true; }
    results.push({ name, pass: threw, detail: threw ? "" : "expected an error, none thrown" });
  }

  // --- isValidIp ---
  eq("isValidIp: typical address", lib.isValidIp("192.168.1.10"), true);
  eq("isValidIp: all zeros", lib.isValidIp("0.0.0.0"), true);
  eq("isValidIp: all 255", lib.isValidIp("255.255.255.255"), true);
  eq("isValidIp: surrounding spaces allowed", lib.isValidIp(" 10.0.0.1 "), true);
  eq("isValidIp: part over 255", lib.isValidIp("256.1.1.1"), false);
  eq("isValidIp: too few parts", lib.isValidIp("10.0.0"), false);
  eq("isValidIp: too many parts", lib.isValidIp("10.0.0.0.1"), false);
  eq("isValidIp: empty part", lib.isValidIp("10..0.1"), false);
  eq("isValidIp: negative", lib.isValidIp("10.-1.0.1"), false);
  eq("isValidIp: trailing dot", lib.isValidIp("10.0.0.1."), false);
  eq("isValidIp: four-digit part", lib.isValidIp("10.0.0.0001"), false);
  eq("isValidIp: letters", lib.isValidIp("10.0.a.1"), false);
  eq("isValidIp: plus sign", lib.isValidIp("+10.0.0.1"), false);
  eq("isValidIp: inner space", lib.isValidIp("10.0. 0.1"), false);
  eq("isValidIp: empty string", lib.isValidIp(""), false);
  eq("isValidIp: not a string", lib.isValidIp(12345), false);

  // --- ipToInt / intToIp ---
  eq("ipToInt: 0.0.0.0", lib.ipToInt("0.0.0.0"), 0);
  eq("ipToInt: 192.168.1.10", lib.ipToInt("192.168.1.10"), 3232235786);
  eq("ipToInt: 255.255.255.255 stays unsigned", lib.ipToInt("255.255.255.255"), 4294967295);
  eq("ipToInt: 128.0.0.0 stays unsigned", lib.ipToInt("128.0.0.0"), 2147483648);
  throws("ipToInt: rejects invalid input", () => lib.ipToInt("1.2.3"));
  eq("intToIp: 3232235786", lib.intToIp(3232235786), "192.168.1.10");
  eq("intToIp: 4294967295", lib.intToIp(4294967295), "255.255.255.255");
  eq("intToIp: 0", lib.intToIp(0), "0.0.0.0");
  eq("round trip: 172.16.254.3", lib.intToIp(lib.ipToInt("172.16.254.3")), "172.16.254.3");

  // --- prefixToMask ---
  eq("prefixToMask: /0", lib.intToIp(lib.prefixToMask(0)), "0.0.0.0");
  eq("prefixToMask: /1", lib.intToIp(lib.prefixToMask(1)), "128.0.0.0");
  eq("prefixToMask: /8", lib.intToIp(lib.prefixToMask(8)), "255.0.0.0");
  eq("prefixToMask: /20", lib.intToIp(lib.prefixToMask(20)), "255.255.240.0");
  eq("prefixToMask: /24", lib.prefixToMask(24), 4294967040);
  eq("prefixToMask: /31", lib.intToIp(lib.prefixToMask(31)), "255.255.255.254");
  eq("prefixToMask: /32", lib.intToIp(lib.prefixToMask(32)), "255.255.255.255");
  throws("prefixToMask: rejects 33", () => lib.prefixToMask(33));
  throws("prefixToMask: rejects -1", () => lib.prefixToMask(-1));
  throws("prefixToMask: rejects 24.5", () => lib.prefixToMask(24.5));

  // --- maskToPrefix ---
  eq("maskToPrefix: 255.255.255.0", lib.maskToPrefix("255.255.255.0"), 24);
  eq("maskToPrefix: 0.0.0.0", lib.maskToPrefix("0.0.0.0"), 0);
  eq("maskToPrefix: 255.255.255.255", lib.maskToPrefix("255.255.255.255"), 32);
  eq("maskToPrefix: 255.255.255.254", lib.maskToPrefix("255.255.255.254"), 31);
  eq("maskToPrefix: 255.255.240.0", lib.maskToPrefix("255.255.240.0"), 20);
  eq("maskToPrefix: 128.0.0.0", lib.maskToPrefix("128.0.0.0"), 1);
  eq("maskToPrefix: rejects 255.0.255.0", lib.maskToPrefix("255.0.255.0"), null);
  eq("maskToPrefix: rejects 0.255.255.255 (wildcard)", lib.maskToPrefix("0.255.255.255"), null);
  eq("maskToPrefix: rejects 255.255.253.0", lib.maskToPrefix("255.255.253.0"), null);
  eq("maskToPrefix: rejects 255.255.255.1", lib.maskToPrefix("255.255.255.1"), null);
  eq("maskToPrefix: rejects non-address", lib.maskToPrefix("255.255.255"), null);
  for (let p = 0; p <= 32; p++) {
    eq(`maskToPrefix round trip /${p}`, lib.maskToPrefix(lib.intToIp(lib.prefixToMask(p))), p);
  }

  // --- parseMask (either form) ---
  eq("parseMask: /24", lib.parseMask("/24"), 24);
  eq("parseMask: 24", lib.parseMask("24"), 24);
  eq("parseMask: /0", lib.parseMask("/0"), 0);
  eq("parseMask: dotted", lib.parseMask("255.255.0.0"), 16);
  eq("parseMask: rejects /33", lib.parseMask("/33"), null);
  eq("parseMask: rejects //24", lib.parseMask("//24"), null);
  eq("parseMask: rejects non-contiguous dotted", lib.parseMask("255.0.255.0"), null);
  eq("parseMask: rejects empty", lib.parseMask(""), null);

  // --- toBinary ---
  eq("toBinary: 192.168.1.10", lib.toBinary(lib.ipToInt("192.168.1.10")),
    "11000000.10101000.00000001.00001010");
  eq("toBinary: 0", lib.toBinary(0), "00000000.00000000.00000000.00000000");

  // --- calculate ---
  eq("calculate: 192.168.1.10/24", lib.calculate("192.168.1.10", 24), {
    ip: "192.168.1.10",
    prefix: 24,
    cidr: "/24",
    subnetMask: "255.255.255.0",
    wildcardMask: "0.0.0.255",
    networkAddress: "192.168.1.0",
    broadcastAddress: "192.168.1.255",
    firstUsableHost: "192.168.1.1",
    lastUsableHost: "192.168.1.254",
    usableHosts: 254,
    totalAddresses: 256,
    binary: {
      ip: "11000000.10101000.00000001.00001010",
      subnetMask: "11111111.11111111.11111111.00000000",
      wildcardMask: "00000000.00000000.00000000.11111111",
      networkAddress: "11000000.10101000.00000001.00000000",
      broadcastAddress: "11000000.10101000.00000001.11111111",
    },
  });

  const r26 = lib.calculate("10.1.2.200", 26);
  eq("calculate /26: network", r26.networkAddress, "10.1.2.192");
  eq("calculate /26: broadcast", r26.broadcastAddress, "10.1.2.255");
  eq("calculate /26: first host", r26.firstUsableHost, "10.1.2.193");
  eq("calculate /26: last host", r26.lastUsableHost, "10.1.2.254");
  eq("calculate /26: usable", r26.usableHosts, 62);
  eq("calculate /26: wildcard", r26.wildcardMask, "0.0.0.63");

  const r20 = lib.calculate("172.16.37.5", 20);
  eq("calculate /20: network", r20.networkAddress, "172.16.32.0");
  eq("calculate /20: broadcast", r20.broadcastAddress, "172.16.47.255");
  eq("calculate /20: usable", r20.usableHosts, 4094);
  eq("calculate /20: wildcard", r20.wildcardMask, "0.0.15.255");

  const r30 = lib.calculate("192.168.0.6", 30);
  eq("calculate /30: network", r30.networkAddress, "192.168.0.4");
  eq("calculate /30: hosts", [r30.firstUsableHost, r30.lastUsableHost, r30.usableHosts],
    ["192.168.0.5", "192.168.0.6", 2]);

  const r31 = lib.calculate("192.168.0.7", 31);
  eq("calculate /31 (RFC 3021): both addresses usable",
    [r31.networkAddress, r31.broadcastAddress, r31.firstUsableHost, r31.lastUsableHost, r31.usableHosts],
    ["192.168.0.6", "192.168.0.7", "192.168.0.6", "192.168.0.7", 2]);

  const r32 = lib.calculate("8.8.8.8", 32);
  eq("calculate /32: single host",
    [r32.networkAddress, r32.broadcastAddress, r32.firstUsableHost, r32.lastUsableHost, r32.usableHosts],
    ["8.8.8.8", "8.8.8.8", "8.8.8.8", "8.8.8.8", 1]);
  eq("calculate /32: wildcard", r32.wildcardMask, "0.0.0.0");

  const r0 = lib.calculate("203.0.113.9", 0);
  eq("calculate /0: whole address space",
    [r0.networkAddress, r0.broadcastAddress, r0.firstUsableHost, r0.lastUsableHost, r0.usableHosts],
    ["0.0.0.0", "255.255.255.255", "0.0.0.1", "255.255.255.254", 4294967294]);

  const r1 = lib.calculate("200.0.0.1", 1);
  eq("calculate /1: upper half stays unsigned",
    [r1.networkAddress, r1.broadcastAddress],
    ["128.0.0.0", "255.255.255.255"]);

  throws("calculate: rejects invalid IP", () => lib.calculate("300.1.1.1", 24));
  throws("calculate: rejects invalid prefix", () => lib.calculate("10.0.0.1", 40));

  // --- randomProblem ---
  // A fake random source that returns the given numbers in turn.
  const seq = (...values) => { let i = 0; return () => values[i++ % values.length]; };
  // The value that makes between(1, 222) pick `n`: the middle of n's slot.
  const pick = (n) => (n - 1 + 0.5) / 222;

  eq("randomProblem: lowest values give 1.0.0.0 /8 in CIDR form",
    lib.randomProblem(seq(0, 0, 0, 0, 0, 0)), { ip: "1.0.0.0", prefix: 8, mask: "/8" });
  eq("randomProblem: highest values give 223.255.255.255 /30 in dotted form",
    lib.randomProblem(seq(0.9999, 0.9999, 0.9999, 0.9999, 0.9999, 0.9999)),
    { ip: "223.255.255.255", prefix: 30, mask: "255.255.255.252" });
  eq("randomProblem: skips 127 (loopback)",
    lib.randomProblem(seq(pick(127), 0, 0, 0, 0, 0)).ip.split(".")[0], "128");
  eq("randomProblem: 126 is still possible",
    lib.randomProblem(seq(pick(126), 0, 0, 0, 0, 0)).ip.split(".")[0], "126");

  // 2,000 real random problems: each must be valid and inside the ranges.
  let allGood = true;
  let sawCidr = false;
  let sawDotted = false;
  for (let i = 0; i < 2000; i++) {
    const p = lib.randomProblem();
    const firstOctet = Number(p.ip.split(".")[0]);
    const ok = lib.isValidIp(p.ip) && firstOctet >= 1 && firstOctet <= 223 && firstOctet !== 127 &&
      p.prefix >= 8 && p.prefix <= 30 && lib.parseMask(p.mask) === p.prefix;
    if (!ok) allGood = false;
    if (p.mask.startsWith("/")) sawCidr = true; else sawDotted = true;
  }
  eq("randomProblem: 2,000 random problems are all valid and in range", allGood, true);
  eq("randomProblem: produces both mask forms", [sawCidr, sawDotted], [true, true]);

  // --- report ---
  const failed = results.filter((r) => !r.pass);
  const summary = `${results.length - failed.length} of ${results.length} tests passed`;

  if (isNode) {
    for (const r of failed) console.log(`FAIL  ${r.name}: ${r.detail}`);
    console.log(summary);
    process.exitCode = failed.length ? 1 : 0;
    return;
  }

  const section = document.getElementById("test-results");
  const list = document.getElementById("test-list");
  const summaryEl = document.getElementById("test-summary");
  summaryEl.textContent = summary;
  summaryEl.className = failed.length ? "fail" : "pass";
  for (const r of results) {
    const li = document.createElement("li");
    li.className = r.pass ? "pass" : "fail";
    li.textContent = (r.pass ? "PASS  " : "FAIL  ") + r.name + (r.detail ? ` — ${r.detail}` : "");
    list.append(li);
  }
  section.hidden = false;
  console.log(summary);
})();
