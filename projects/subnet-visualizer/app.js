// 7. UI: read the inputs, call calculate(), show the results.
// Recalculates on every keystroke; invalid input shows an error under its
// field and blanks the results.

(function () {
  const ipInput = document.getElementById("ip");
  const maskInput = document.getElementById("mask");
  const ipError = document.getElementById("ip-error");
  const maskError = document.getElementById("mask-error");
  const results = document.getElementById("results");

  const out = {
    network: document.getElementById("out-network"),
    broadcast: document.getElementById("out-broadcast"),
    first: document.getElementById("out-first"),
    last: document.getElementById("out-last"),
    usable: document.getElementById("out-usable"),
    cidr: document.getElementById("out-cidr"),
    mask: document.getElementById("out-mask"),
    wildcard: document.getElementById("out-wildcard"),
    note: document.getElementById("out-note"),
    binary: document.getElementById("out-binary"),
  };

  function setError(input, errorEl, message) {
    errorEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  // The eight answer cards, in page order.
  const KEYS = ["network", "broadcast", "first", "last", "usable", "cidr", "mask", "wildcard"];

  // Practice mode hides the answers so you can work them out yourself.
  // `revealed` holds the answers shown so far ("binary" for the binary view);
  // it empties whenever the problem changes.
  const practiceBox = document.getElementById("practice");
  const showAllButton = document.getElementById("show-all");
  const showBinaryButton = document.getElementById("show-binary");
  const binaryTable = document.getElementById("binary-table");
  let practice = false;
  const revealed = new Set();
  const hidden = (key) => practice && !revealed.has(key);

  function clearResults() {
    for (const key of KEYS) {
      out[key].textContent = "—";
    }
    out.note.textContent = "";
    out.binary.replaceChildren();
    results.classList.add("empty");
    showAllButton.hidden = true;
    showBinaryButton.hidden = true;
    binaryTable.hidden = false;
  }

  // In place of a hidden answer: a button that shows just that one.
  function revealButton(key) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reveal";
    button.textContent = "Show";
    button.setAttribute("aria-label", "Show the answer");
    button.addEventListener("click", () => {
      revealed.add(key);
      render(current);
      refreshTooltip();
    });
    return button;
  }

  // One row of the binary table: the first `prefix` bits are network bits,
  // the rest host bits. The dots between octets don't count as bits.
  function binaryRow(label, dotted, bits, prefix) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = label;
    const tdDotted = document.createElement("td");
    tdDotted.className = "dotted";
    tdDotted.textContent = dotted;
    const tdBits = document.createElement("td");
    tdBits.className = "bits";

    // Split index in the dotted binary string, counting the separators.
    const split = prefix + Math.floor(Math.min(prefix, 31) / 8);
    const net = document.createElement("span");
    net.className = "bits-net";
    net.textContent = bits.slice(0, split);
    const host = document.createElement("span");
    host.className = "bits-host";
    host.textContent = bits.slice(split);
    tdBits.append(net, host);

    tr.append(th, tdDotted, tdBits);
    return tr;
  }

  function render(r) {
    results.classList.remove("empty");
    const values = {
      network: r.networkAddress,
      broadcast: r.broadcastAddress,
      first: r.firstUsableHost,
      last: r.lastUsableHost,
      usable: r.usableHosts.toLocaleString(),
      cidr: r.cidr,
      mask: r.subnetMask,
      wildcard: r.wildcardMask,
    };
    for (const key of KEYS) {
      if (hidden(key)) out[key].replaceChildren(revealButton(key));
      else out[key].textContent = values[key];
    }

    // The binary view gives away the network and broadcast addresses, so it hides too.
    binaryTable.hidden = hidden("binary");
    showBinaryButton.hidden = !hidden("binary");
    showAllButton.hidden = !practice || [...KEYS, "binary"].every((key) => revealed.has(key));

    // The /31 and /32 notes explain the host counts, so they show with the usable hosts.
    if (hidden("usable")) {
      out.note.textContent = "";
    } else if (r.prefix === 32) {
      out.note.textContent = "/32 is a single host route: the one address is the network, broadcast and only host.";
    } else if (r.prefix === 31) {
      out.note.textContent = "/31 is a point-to-point link (RFC 3021): both addresses are usable and there is no broadcast.";
    } else {
      out.note.textContent = "";
    }

    out.binary.replaceChildren(
      binaryRow("IP address", r.ip, r.binary.ip, r.prefix),
      binaryRow("Subnet mask", r.subnetMask, r.binary.subnetMask, r.prefix),
      binaryRow("Wildcard mask", r.wildcardMask, r.binary.wildcardMask, r.prefix),
      binaryRow("Network", r.networkAddress, r.binary.networkAddress, r.prefix),
      binaryRow("Broadcast", r.broadcastAddress, r.binary.broadcastAddress, r.prefix)
    );
  }

  function update() {
    const ip = ipInput.value.trim();
    const maskText = maskInput.value.trim();

    const ipOk = isValidIp(ip);
    const prefix = parseMask(maskText);
    const maskOk = prefix !== null;

    // Don't nag about an empty field; just wait for input.
    setError(ipInput, ipError, ip && !ipOk ? "Enter four numbers from 0 to 255, separated by dots." : "");
    setError(
      maskInput,
      maskError,
      maskText && !maskOk
        ? "Use a prefix from /0 to /32, or a dotted mask whose 1 bits all come first (e.g. 255.255.255.0)."
        : ""
    );

    // A new problem: hide its answers again.
    revealed.clear();

    if (ipOk && maskOk) {
      current = calculate(ip, prefix);
      render(current);
    } else {
      current = null;
      clearResults();
    }
    refreshTooltip();
  }

  // ---------------------------------------------------------------------
  // Info tooltips. Each entry gives a definition and, when there is a valid
  // result, a worked explanation of the value currently shown.
  // ---------------------------------------------------------------------

  let current = null; // latest calculate() result, or null

  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const pow2 = (n) => "2" + String(n).replace(/\d/g, (d) => SUP[d]);
  const fmt = (n) => n.toLocaleString();
  const hostBits = (r) => 32 - r.prefix;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const hostBitsText = (r) => plural(hostBits(r), "host bit");

  const TIPS = {
    network: {
      title: "Network address",
      def: "The first address in the subnet. It names the subnet itself, so it can't be given to a device.",
      why: (r) =>
        r.prefix === 32
          ? `A /32 has no host bits, so the network address is the IP itself: ${r.ip} AND ${r.subnetMask} = ${r.networkAddress}.`
          : `Keep the first ${plural(r.prefix, "bit")} of ${r.ip} (the network bits) and set the other ${hostBitsText(r)} to 0. ` +
            `This is the IP AND the subnet mask: ${r.ip} AND ${r.subnetMask} = ${r.networkAddress}.`,
    },
    broadcast: {
      title: "Broadcast address",
      def: "The last address in the subnet. A packet sent to it goes to every device on the subnet, so it can't be given to a single device.",
      why: (r) =>
        r.prefix >= 31
          ? `A /${r.prefix} has no separate broadcast address. ${r.broadcastAddress} is just the last address in the range, and it can be given to a device.`
          : `Set all ${hostBitsText(r)} to 1. This is the network address OR the wildcard mask: ` +
            `${r.networkAddress} OR ${r.wildcardMask} = ${r.broadcastAddress}.`,
    },
    first: {
      title: "First usable host",
      def: "The lowest address you can give to a device. It comes right after the network address, which is reserved.",
      why: (r) =>
        r.prefix === 32
          ? `A /32 has only one address, ${r.ip}, so it is the only host.`
          : r.prefix === 31
          ? `A /31 is a point-to-point link (RFC 3021). Neither address is reserved, so the first host is the network address itself: ${r.firstUsableHost}.`
          : `Network address + 1: ${r.networkAddress} + 1 = ${r.firstUsableHost}.`,
    },
    last: {
      title: "Last usable host",
      def: "The highest address you can give to a device. It comes right before the broadcast address, which is reserved.",
      why: (r) =>
        r.prefix === 32
          ? `A /32 has only one address, ${r.ip}, so it is the only host.`
          : r.prefix === 31
          ? `A /31 is a point-to-point link (RFC 3021). There is no broadcast address, so the last host is the last address in the range: ${r.lastUsableHost}.`
          : `Broadcast address − 1: ${r.broadcastAddress} − 1 = ${r.lastUsableHost}.`,
    },
    usable: {
      title: "Usable hosts",
      def: "How many addresses in the subnet can be given to devices: all the addresses, minus the network and broadcast addresses.",
      why: (r) => {
        const h = hostBits(r);
        const base = `/${r.prefix} leaves ${hostBitsText(r)}, so the subnet has ${pow2(h)} = ${fmt(r.totalAddresses)} address${r.totalAddresses === 1 ? "" : "es"}.`;
        if (r.prefix === 32) return `${base} It is a single host, so nothing is reserved: 1 usable host.`;
        if (r.prefix === 31) return `${base} On a point-to-point link (RFC 3021) neither is reserved: 2 usable hosts.`;
        return `${base} Take away 2 for the network and broadcast addresses: ${fmt(r.totalAddresses)} − 2 = ${fmt(r.usableHosts)}.`;
      },
    },
    cidr: {
      title: "Subnet mask (CIDR)",
      def: "CIDR notation writes the mask as a slash and a number: how many 1 bits the mask starts with. Those bits are the network part of the address, and the rest are the host part.",
      why: (r) =>
        `/${r.prefix} means ${plural(r.prefix, "network bit")} followed by ${hostBitsText(r)} (${r.prefix} + ${hostBits(r)} = 32).`,
    },
    mask: {
      title: "Subnet mask (dotted)",
      def: "The same mask written like an IP address: 32 bits with all the 1s first, split into four 8-bit octets and each octet written in decimal.",
      why: (r) => {
        const octets = r.binary.subnetMask.split(".");
        const dec = r.subnetMask.split(".");
        return `${plural(r.prefix, "one")} then ${plural(hostBits(r), "zero")}: ` + octets.map((o, i) => `${o} = ${dec[i]}`).join(", ") + ".";
      },
    },
    wildcard: {
      title: "Wildcard mask",
      def: "The subnet mask with every bit flipped. Cisco ACLs and OSPF use it: a 0 bit means \"must match\" and a 1 bit means \"any value\".",
      why: (r) =>
        `Subtract each octet of the mask from 255: 255.255.255.255 − ${r.subnetMask} = ${r.wildcardMask}. ` +
        `In an ACL, "${r.networkAddress} ${r.wildcardMask}" matches every address in this subnet.`,
    },
    binary: {
      title: "Binary view",
      def: "Each address written as 32 bits, 8 per octet. Network bits (blue) are the same for every address in the subnet. Host bits (orange) pick out one address inside it.",
      why: (r) =>
        r.prefix === 32
          ? "Here all 32 bits are network bits, so there are no host bits."
          : r.prefix === 0
          ? "Here all 32 bits are host bits. The network address is all 0s and the broadcast address is all 1s."
          : `Here the first ${plural(r.prefix, "bit")} ${r.prefix === 1 ? "is a network bit" : "are network bits"} and the last ${hostBitsText(r)} ${hostBits(r) === 1 ? "is" : "are"} the host part. ` +
            `The network address has every host bit set to 0, and the broadcast address has every host bit set to 1.`,
    },
  };

  const tooltip = document.getElementById("tooltip");
  let tipButton = null; // the info button the tooltip is showing for
  let hideTimer = null;

  function fillTooltip(key) {
    const tip = TIPS[key];
    const title = document.createElement("strong");
    title.textContent = tip.title;
    const def = document.createElement("p");
    def.textContent = tip.def;
    const why = document.createElement("p");
    why.className = "why";
    why.textContent = !current
      ? "Enter a valid IP address and mask to see how this value is worked out."
      : hidden(key)
      ? "Practice mode: show the answer to see how it's worked out."
      : tip.why(current);
    tooltip.replaceChildren(title, def, why);
  }

  // Place the tooltip below the result card (or the button, for headings) so
  // the value it explains stays visible; above it if there is no room.
  // Always kept inside the viewport.
  function positionTooltip() {
    const anchor = tipButton.closest(".grid > div") || tipButton;
    const b = anchor.getBoundingClientRect();
    const t = tooltip.getBoundingClientRect();
    const gap = 8;
    let left = anchor === tipButton ? b.left + b.width / 2 - t.width / 2 : b.left;
    left = Math.max(gap, Math.min(left, window.innerWidth - t.width - gap));
    let top = b.bottom + gap;
    if (top + t.height > window.innerHeight - gap && b.top - gap - t.height > gap) {
      top = b.top - gap - t.height;
    }
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function showTooltip(button) {
    clearTimeout(hideTimer);
    if (tipButton && tipButton !== button) tipButton.removeAttribute("aria-describedby");
    tipButton = button;
    fillTooltip(button.dataset.tip);
    tooltip.hidden = false;
    button.setAttribute("aria-describedby", "tooltip");
    positionTooltip();
  }

  function hideTooltip() {
    clearTimeout(hideTimer);
    tooltip.hidden = true;
    if (tipButton) tipButton.removeAttribute("aria-describedby");
    tipButton = null;
  }

  // Short delay so the pointer can move from the button onto the tooltip.
  function hideSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideTooltip, 150);
  }

  function refreshTooltip() {
    if (!tipButton) return;
    fillTooltip(tipButton.dataset.tip);
    positionTooltip();
  }

  for (const button of document.querySelectorAll(".info")) {
    button.addEventListener("mouseenter", () => showTooltip(button));
    button.addEventListener("mouseleave", hideSoon);
    button.addEventListener("focus", () => showTooltip(button));
    button.addEventListener("blur", hideTooltip);
    // Tap on touch screens (some browsers don't focus buttons on tap).
    // Tapping anywhere else closes it.
    button.addEventListener("click", () => showTooltip(button));
  }
  tooltip.addEventListener("mouseenter", () => clearTimeout(hideTimer));
  tooltip.addEventListener("mouseleave", hideSoon);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideTooltip();
  });
  document.addEventListener("pointerdown", (e) => {
    if (tipButton && !tipButton.contains(e.target) && !tooltip.contains(e.target)) hideTooltip();
  });
  window.addEventListener("scroll", () => tipButton && positionTooltip(), { passive: true });
  window.addEventListener("resize", () => tipButton && positionTooltip());

  // Random: a new address and mask (see randomProblem in subnet.js).
  document.getElementById("random").addEventListener("click", () => {
    const problem = randomProblem();
    ipInput.value = problem.ip;
    maskInput.value = problem.mask;
    update();
  });

  practiceBox.addEventListener("change", () => {
    practice = practiceBox.checked;
    revealed.clear();
    if (current) render(current);
    refreshTooltip();
  });

  showAllButton.addEventListener("click", () => {
    for (const key of [...KEYS, "binary"]) revealed.add(key);
    render(current);
    refreshTooltip();
  });

  showBinaryButton.addEventListener("click", () => {
    revealed.add("binary");
    render(current);
    refreshTooltip();
  });

  ipInput.addEventListener("input", update);
  maskInput.addEventListener("input", update);
  document.getElementById("calc-form").addEventListener("submit", (e) => e.preventDefault());
  update();
})();
