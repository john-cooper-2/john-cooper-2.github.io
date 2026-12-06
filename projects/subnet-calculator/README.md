# Subnet Calculator

A static web page for working out IPv4 subnet details. Open `index.html` in a browser; there is no build step and no dependencies.

**Inputs:** an IP address, plus a mask in either form: `/24`, `24` or `255.255.255.0`.

**Outputs:** network address, broadcast address, first and last usable host, number of usable hosts, subnet mask in CIDR and dotted form, wildcard mask (the inverse mask used by Cisco ACLs), and a binary view with network and host bits highlighted.

Edge cases: `/31` is treated as a point-to-point link (RFC 3021, both addresses usable) and `/32` as a single host.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page structure and inputs |
| `style.css` | Layout (follows the system light/dark setting) |
| `subnet.js` | Math: `isValidIp`, `ipToInt`, `intToIp`, `prefixToMask`, `maskToPrefix`, `calculate`, plus helpers `parseMask` and `toBinary` |
| `app.js` | UI: reads the inputs, calls `calculate`, shows the results |
| `tests.js` | Test cases for `subnet.js` |

## Running the tests

- **Browser:** open `index.html?test`. The results appear below the calculator.
- **Node:** `node tests.js`
