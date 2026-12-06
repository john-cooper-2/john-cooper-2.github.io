# Subnet Visualizer

A static web page for working out IPv4 subnet details. Open `index.html` in a browser; there is no build step and no dependencies.

**Inputs:** an IP address, plus a mask in either form: `/24`, `24` or `255.255.255.0`.

**Outputs:** network address, broadcast address, first and last usable host, number of usable hosts, subnet mask in CIDR and dotted form, wildcard mask (the inverse mask used by Cisco ACLs), and a binary view with network and host bits highlighted.

**Practice:** **Random** fills in a random address and mask (an ordinary unicast address, /8 to /30, with the mask written as `/n` or dotted). Turn on **Practice mode** to hide the answers, then work them out yourself and reveal each one with **Show**, or all at once with **Show all answers**. Answers hide again whenever the address or mask changes.

**Light/dark mode:** the button at the top right switches between them. The choice is remembered; with nothing saved, the page follows the device's setting.

Edge cases: `/31` is treated as a point-to-point link (RFC 3021, both addresses usable) and `/32` as a single host.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page structure and inputs |
| `style.css` | Layout, light and dark colours |
| `theme.js` | Light/dark mode: sets it before the page draws and runs the switch |
| `subnet.js` | Math: `isValidIp`, `ipToInt`, `intToIp`, `prefixToMask`, `maskToPrefix`, `calculate`, plus helpers `parseMask` and `toBinary`, and `randomProblem` for practice |
| `app.js` | UI: reads the inputs, calls `calculate`, shows the results; Random button and practice mode |
| `tests.js` | Test cases for `subnet.js` |

## Running the tests

- **Browser:** open `index.html?test`. The results appear below the visualizer.
- **Node:** `node tests.js`
