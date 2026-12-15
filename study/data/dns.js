// study/data/dns.js
// DNS. Learn mode is a 'scene': a laptop resolves www.example.com through its resolver, which asks
// a root server, a .com TLD server and example.com's authoritative server in turn. Then caching,
// record types and DNS security. Practice: put the lookup in order, match record types, a quiz
// and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A laptop, its DNS resolver, and the root, .com and example.com name servers',
    size: [1040, 560],
    devices: [
      { id: 'lap', type: 'pc', x: 120, y: 290, name: 'Laptop', ip: '192.168.1.10', role: 'Wants the address of www.example.com. Its own stub resolver asks the configured DNS server.' },
      { id: 'res', type: 'server', x: 420, y: 290, name: 'Resolver', ip: '192.168.1.2', role: 'The recursive resolver (the DNS server the laptop is set to use). It does the legwork and caches answers.' },
      { id: 'root', type: 'server', x: 800, y: 90, name: 'Root server', role: 'Knows where the servers for each top-level domain (.com, .org, .uk…) are.' },
      { id: 'tld', type: 'server', x: 860, y: 290, name: '.com TLD server', role: 'Knows which name servers are authoritative for each .com domain.' },
      { id: 'auth', type: 'server', x: 800, y: 490, name: 'example.com server', role: 'Authoritative for example.com: it holds the real records.' },
    ],
    links: [
      { from: 'lap', to: 'res' },
      { from: 'res', to: 'root' },
      { from: 'res', to: 'tld' },
      { from: 'res', to: 'auth' },
    ],
    labels: [
      { id: 'q', type: 'code', near: 'lap', dy: -70, text: 'www.example.com → ?', color: 'amber' },
      { id: 'a', type: 'code', near: 'lap', dy: -70, text: 'www.example.com → 93.184.216.34', color: 'green', hidden: true },
      { id: 'cache', type: 'code', near: 'res', dy: 76, text: 'cache: www.example.com, TTL 3600 s', color: 'violet', hidden: true },
      { id: 'r1', type: 'tag', near: 'root', dx: -190, dy: 0, text: '"Ask the .com servers"', color: 'grey', hidden: true },
      { id: 'r2', type: 'tag', near: 'tld', dx: -10, dy: -70, text: '"Ask ns1.example.com"', color: 'grey', hidden: true },
      { id: 'r3', type: 'tag', near: 'auth', dx: -200, dy: 0, text: '"93.184.216.34"', color: 'green', hidden: true },
      { id: 'poison', type: 'tag', near: 'res', dy: -80, text: 'Forged answer: www.example.com → attacker', color: 'red', hidden: true },
    ],
    focus: ['lap', 'res', 'q'],
  };

  const RECORDS = [
    { id: 'rr-a', term: 'A', answer: 'Name → IPv4 address' },
    { id: 'rr-aaaa', term: 'AAAA', answer: 'Name → IPv6 address' },
    { id: 'rr-cname', term: 'CNAME', answer: 'Alias: this name is another name' },
    { id: 'rr-mx', term: 'MX', answer: 'The domain\'s mail servers' },
    { id: 'rr-ns', term: 'NS', answer: 'The domain\'s authoritative name servers' },
    { id: 'rr-ptr', term: 'PTR', answer: 'Reverse lookup: IP address → name' },
    { id: 'rr-txt', term: 'TXT', answer: 'Free text: SPF, DKIM, DMARC, domain verification' },
    { id: 'rr-soa', term: 'SOA', answer: 'Start of authority: the zone\'s main settings' },
    { id: 'rr-srv', term: 'SRV', answer: 'Where a service runs: host and port' },
    { id: 'rr-naptr', term: 'NAPTR', answer: 'Rewrite rules that turn a name or number into a URI' },
    { id: 'rr-svcb', term: 'SVCB', answer: 'How to connect to a service: endpoint and settings' },
    { id: 'rr-https', term: 'HTTPS', answer: 'SVCB for websites: HTTP versions, hints, aliases' },
  ];

  StudyData.add({
    id: 'dns',
    name: 'DNS',

    terms: [
      { term: 'DNS', def: 'Domain Name System: the internet\'s directory, turning names like example.com into IP addresses. UDP and TCP port 53.' },
      { term: 'Resolver (recursive)', def: 'The DNS server a device is set to use. It chases the answer through other servers and caches it.' },
      { term: 'Root servers', def: 'The top of DNS. They point to the servers for each top-level domain. There are 13 named root server identities, run as hundreds of copies worldwide.' },
      { term: 'TLD server', def: 'Top-level domain server, for .com, .org, .uk and so on. Points to each domain\'s authoritative servers.' },
      { term: 'Authoritative server', def: 'Holds the actual records for a domain, and gives the final answer.' },
      { term: 'TTL', def: 'Time to live: how many seconds an answer may be cached before it must be looked up again.' },
      { term: 'FQDN', def: 'Fully qualified domain name: the complete name, such as www.example.com.' },
      { term: 'Zone', def: 'The part of the namespace one set of servers is responsible for, with all its records.' },
      { term: 'hosts file', def: 'A local file of name-to-address entries, checked before DNS. Windows: C:\\Windows\\System32\\drivers\\etc\\hosts; Linux: /etc/hosts.' },
      { term: 'DNS poisoning', def: 'Getting false records into a resolver\'s cache, so users are sent to the wrong address.' },
      { term: 'DNSSEC', def: 'Adds digital signatures to DNS records so resolvers can check answers are genuine.' },
      { term: 'DoH / DoT', def: 'DNS over HTTPS (443) and DNS over TLS (853): encrypt lookups so they can\'t be read or changed on the way.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'People use names; networks use numbers. Press Play to follow one lookup from the laptop all the way down the DNS tree and back.',
      steps: [
        {
          caption: 'The browser needs an address for **www.example.com**. The laptop checks its own cache and **hosts file**; no luck. It asks its configured **DNS resolver**: "What\'s the A record for www.example.com?"',
          focus: ['lap', 'res', 'lap-res', 'q'],
          labels: [],
          packet: { path: ['lap', 'res'], label: 'query' },
          pdu: { title: 'The query', parts: [{ kind: 'ip', name: 'IP', lines: ['192.168.1.10 → 192.168.1.2'] }, { kind: 'udp', name: 'UDP', lines: ['dst port 53'] }, { kind: 'data', name: 'DNS', lines: ['A www.example.com?'] }] },
        },
        {
          caption: 'The resolver doesn\'t know either, so it starts at the top: a **root server**. The root doesn\'t know example.com, but it knows who runs **.com**: "Ask the .com TLD servers."',
          focus: ['res', 'root', 'res-root', 'r1'],
          labels: ['r1'],
          packet: { path: ['res', 'root', 'res'], label: '.com?' },
        },
        {
          caption: 'The **.com TLD server** doesn\'t hold example.com\'s records either, but it knows the domain\'s **authoritative name servers**: "Ask ns1.example.com."',
          focus: ['res', 'tld', 'res-tld', 'r2'],
          labels: ['r2'],
          packet: { path: ['res', 'tld', 'res'], label: 'example.com?' },
        },
        {
          caption: 'The **authoritative** server for example.com has the real record: **www.example.com A 93.184.216.34**, with a **TTL** of 3600 seconds.',
          focus: ['res', 'auth', 'res-auth', 'r3'],
          labels: ['r3'],
          packet: { path: ['res', 'auth', 'res'], label: 'www?', color: 'green' },
          status: { auth: 'ok' },
        },
        {
          caption: 'The resolver answers the laptop and **caches** the record for its TTL. The next person to ask gets the answer instantly, with no trip to the root. The laptop caches it too.',
          focus: ['res', 'lap', 'lap-res', 'a', 'cache'],
          labels: ['a', 'cache'],
          packet: { path: ['res', 'lap'], label: 'answer', color: 'green' },
          status: { lap: 'ok' },
        },
        {
          caption: 'Two styles of query: the laptop asks **recursively** ("get me the final answer"), while the resolver asks the root, TLD and authoritative servers **iteratively** ("tell me who to ask next").',
          focus: ['lap', 'res', 'root', 'tld', 'auth', 'lap-res', 'res-root', 'res-tld', 'res-auth'],
          labels: [],
        },
        {
          caption: 'Classic DNS has **no protection**. In **DNS poisoning**, an attacker gets a forged record into the resolver\'s cache, and everyone who asks is sent to the attacker\'s server. **DNSSEC** signs records so forgeries can be spotted.',
          focus: ['res', 'lap', 'lap-res', 'poison'],
          labels: ['poison'],
          packet: { path: ['res', 'lap'], label: 'forged', color: 'red' },
          status: { res: 'bad', lap: 'bad' },
        },
      ],
      notes: [
        {
          title: 'Record types',
          block: {
            type: 'table',
            caption: 'The DNS records you need to know',
            noun: 'records',
            search: false,
            columns: [
              { key: 'term', label: 'Record' },
              { key: 'answer', label: 'What it holds' },
              { key: 'ex', label: 'Example' },
            ],
            rows: RECORDS.map((r) => Object.assign({ ex: ({
              'rr-a': 'www → 93.184.216.34', 'rr-aaaa': 'www → 2606:2800:220:1::', 'rr-cname': 'shop → shops.host.net',
              'rr-mx': '10 mail.example.com', 'rr-ns': 'ns1.example.com', 'rr-ptr': '34.216.184.93.in-addr.arpa → www',
              'rr-txt': 'v=spf1 include:_spf.mail.com -all', 'rr-soa': 'primary server, admin, serial, timers', 'rr-srv': '_sip._tcp → sip.example.com:5060',
              'rr-naptr': '100 10 "S" "SIP+D2U" "" _sip._udp.example.com', 'rr-svcb': '_dns.resolver.example → 1 dns.example alpn=dot',
              'rr-https': 'example.com → 1 . alpn="h3,h2"',
            })[r.id] }, r)),
          },
        },
        {
          title: 'Record types in depth',
          list: [
            '**A (Address):** maps a name to a 32-bit IPv4 address, such as `www → 93.184.216.34`. A name can have several A records; resolvers hand them out in rotating order (round robin), which spreads visitors across servers. This is the record behind almost every lookup.',
            '**AAAA ("quad A"):** the IPv6 version of A, holding a 128-bit address. It has four A\'s because an IPv6 address is four times as long as an IPv4 one. Dual-stack devices ask for both A and AAAA and usually prefer IPv6 when it works.',
            '**SRV (Service):** says which host and port offer a service, so clients don\'t need either hard-coded. The name follows the pattern `_service._protocol.domain`, and the record holds a **priority** (lower is tried first), a **weight** (shares load between servers of equal priority), a **port** and a **target** host. Windows clients find Active Directory domain controllers with SRV lookups such as `_ldap._tcp.dc._msdcs.corp.example`, so a broken SRV record can stop PCs from logging in to the domain. SIP phones and XMPP chat use SRV too.',
            '**PTR (Pointer):** the reverse of A and AAAA: it maps an IP address back to a name. The address is written backwards under a special zone, so 93.184.216.34 is looked up as `34.216.184.93.in-addr.arpa` (IPv6 uses `ip6.arpa`). PTR records are set by whoever owns the IP block, usually the ISP or host. Mail servers check them and often reject email from addresses with no matching PTR, and logs and tools like `tracert` use them to show names instead of numbers.',
            '**TXT (Text):** holds free-form text that other systems read. Its main jobs are email security (**SPF** lists the servers allowed to send a domain\'s mail, **DKIM** publishes the public key that signs it, and **DMARC** at `_dmarc.domain` says what to do with mail that fails those checks) and **domain verification**, where a service such as Microsoft 365 asks you to add a code to prove you control the domain.',
            '**NAPTR (Naming Authority Pointer):** holds rewrite rules (an order, a preference, flags, a service name and a regular expression) that turn a name or a phone number into a URI or into the next name to look up. Its main use is in VoIP. A SIP client reads a domain\'s NAPTR records to choose a transport (SIP over UDP, TCP or TLS), then follows them to an SRV record and then to A or AAAA. **ENUM** uses NAPTR under `e164.arpa` to turn a phone number into a SIP address.',
            '**NS (Name Server):** names the authoritative servers for a zone. NS records in the parent zone (.com) **delegate** a domain to its own servers; this is how a resolver walking down from the root finds who has the real answers. A domain should have at least two name servers, on separate networks, so one outage doesn\'t take the whole domain offline.',
            '**SVCB (Service Binding):** a newer, general record (RFC 9460, 2023) that tells a client **how** to connect to a service, not just where. One answer can carry the endpoint plus settings such as supported protocols (`alpn`), the port, address hints (`ipv4hint`, `ipv6hint`) and keys for Encrypted Client Hello. That saves extra lookups and failed connection attempts. Priority 0 means **alias mode** ("go look at this other name"); 1 and up are actual endpoints. Clients use it to discover encrypted DNS (DoH or DoT) on a resolver.',
            '**HTTPS:** the SVCB record specialized for websites. Before connecting, a browser learns that the site supports HTTP/3 (`alpn="h3,h2"`), so it can skip the plain-HTTP request and the redirect to HTTPS. It can also get address hints and Encrypted Client Hello keys from the same lookup. Unlike a CNAME, it can sit at the bare domain (`example.com`) and point to another host, which helps sites hosted on a CDN. It is unrelated to the HTTPS protocol port, 443: it is just a DNS record named after it.',
          ],
        },
        {
          title: 'Testing DNS',
          block: {
            type: 'code',
            title: 'nslookup (Windows, Linux, macOS) and dig (Linux, macOS)',
            text: 'C:\\> nslookup www.example.com 192.0.2.53\nServer:   dns-server\nAddress:  192.0.2.53\n\nNon-authoritative answer:\nName:     www.example.com\nAddress:  93.184.216.34\n\nC:\\> nslookup ads.example.net 192.0.2.53     (a name a filtering resolver blocks)\nServer:   dns-server\nAddress:  192.0.2.53\n\nName:     ads.example.net\nAddresses:  ::\n          0.0.0.0\n\nC:\\> nslookup -type=MX example.com\nexample.com   MX preference = 20, mail exchanger = backup.example.com\nexample.com   MX preference = 10, mail exchanger = mail.example.com\n\n$ dig example.com @192.0.2.53\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR\n;; flags: qr rd ra ad\n;; ANSWER SECTION:\nexample.com.    3600    IN    A    93.184.216.34\n;; Query time: 24 msec\n;; SERVER: 192.0.2.53#53\n\n$ dig example.com MX +short\n10 mail.example.com.\n\nC:\\> ipconfig /flushdns      (clear the PC\'s DNS cache)\nC:\\> ipconfig /displaydns    (show it)',
          },
        },
        {
          title: 'Reading nslookup',
          list: [
            '**Server and Address:** the resolver that answered. Put a server after the name (`nslookup www.example.com 192.0.2.53`) to test that server instead of the PC\'s usual one, and check these two lines to confirm which one replied.',
            '**"Non-authoritative answer":** the resolver looked the answer up or had it cached; it doesn\'t own the domain. Only the domain\'s own name servers give authoritative answers. Seeing this line is normal.',
            '**Several addresses:** big sites publish many A and AAAA records, so traffic spreads across servers. Windows lists the IPv6 (AAAA) ones first.',
            '**A blocked name:** filtering resolvers such as Pi-hole answer `0.0.0.0` and `::`, the IPv4 and IPv6 addresses that lead nowhere. There\'s no "Non-authoritative" line, because the resolver made the answer up itself instead of passing one on.',
            '**MX preference:** mail servers try the **lowest** number first; higher numbers are backups. nslookup doesn\'t sort them, so read the numbers, not the order.',
            '**NS lookups** also list each name server\'s own addresses as "additional" records, which saves the asker a second lookup.',
            '**SPF in TXT records:** `v=spf1 include:_spf.example.com ~all` lists the servers allowed to send the domain\'s mail. `~all` is a soft fail (treat other senders as suspicious); `-all` is a hard fail (reject them).',
            '**One nslookup is several queries.** It first does a reverse (PTR) lookup of the server\'s address to print the server\'s name. Windows also tries the name with the PC\'s DNS suffix added (`www.example.com.lan`). A resolver\'s query log shows all of them.',
          ],
        },
        {
          title: 'Reading dig',
          list: [
            '**Syntax:** `dig name type @server -p port`. The type defaults to A; `@` marks the server, so argument order doesn\'t matter. `+short` prints only the answer.',
            '**status:** `NOERROR` (answered), `NXDOMAIN` (the name doesn\'t exist) or `SERVFAIL` (the server couldn\'t give an answer it trusts, including a failed DNSSEC check).',
            '**flags:** `qr` this is a reply, `rd` recursion was asked for, `ra` the server offers recursion, `aa` the answer came from the domain\'s own server, `ad` the answer passed DNSSEC validation.',
            '**Query time:** run the same lookup twice. A first lookup takes tens or hundreds of milliseconds; a cached one takes close to 0.',
            '**SERVER:** which resolver answered, and on which port (`192.0.2.53#53`).',
            '**EDNS udp size:** the largest reply the server will send over UDP before falling back to TCP. 1232 bytes is the common value.',
            '**Testing DNSSEC:** `dig fail01.dnssec.works` has deliberately broken signatures, so a validating resolver answers `SERVFAIL`. If it returns an address, the resolver isn\'t checking DNSSEC. `dig dnssec.works` should come back with the `ad` flag.',
            '**nslookup or dig:** nslookup ships with Windows and is enough to answer "does this resolve?", but it hides the status and flags. dig shows everything; on Debian it\'s in the `bind9-dnsutils` package.',
          ],
        },
        {
          title: 'Forwarding vs. recursive resolvers',
          block: {
            type: 'table',
            caption: 'Two ways a resolver gets an answer it doesn\'t have cached',
            noun: 'rows',
            search: false,
            columns: [
              { key: 'k', label: '' },
              { key: 'fwd', label: 'Forwarding' },
              { key: 'rec', label: 'Recursive' },
            ],
            rows: [
              { k: 'Who does the lookup', fwd: 'One upstream provider, such as the ISP or a public resolver', rec: 'The resolver itself, step by step from the root' },
              { k: 'Who sees every name looked up', fwd: 'That provider', rec: 'No single company; each server sees only its part' },
              { k: 'Speed of a new name', fwd: 'Usually fast, from the provider\'s large cache', rec: 'Slower the first time, then instant from its own cache' },
              { k: 'Who checks DNSSEC', fwd: 'The provider, if it does', rec: 'The resolver itself' },
              { k: 'Example', fwd: 'A home router passing lookups to the ISP', rec: 'Unbound on a home server' },
            ],
          },
        },
        {
          title: 'Troubleshooting',
          list: [
            '**Websites work by IP but not by name:** DNS. Check the PC\'s DNS server setting, then test with `nslookup`.',
            '**A site moved but some users still reach the old one:** cached records. Wait out the TTL, or flush caches (`ipconfig /flushdns`).',
            '**One PC resolves a name differently from everyone else:** check its **hosts file**; malware sometimes edits it.',
            'Real nslookup and dig runs and a Pi-hole query log, from my home lab: [Pi-hole + Unbound](projects/home-lab-pihole-unbound/).',
          ],
        },
        {
          title: 'Securing DNS',
          list: [
            '**DNSSEC**: signatures on records, so forged answers fail validation. Protects integrity, not privacy.',
            '**DNS over HTTPS (DoH, port 443)** and **DNS over TLS (DoT, port 853)**: encrypt lookups between the client and resolver.',
            '**DNS filtering**: resolvers that refuse to answer for known-malicious domains. See [Security Operations](#security-operations).',
            'Email security records (SPF, DKIM, DMARC) live in DNS as TXT records.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Root → TLD → authoritative: read the name right to left. www.example.com. is really "(root) . com . example . www".',
            'MX = Mail eXchanger. PTR = PoinTeR back from address to name.',
            'SRV = where a SeRVice lives (host and port). SVCB and HTTPS = how to connect to it (protocols, hints, keys).',
          ],
        },
      ],
      caveats: [
        'Real resolvers rarely start at the root for every lookup: they cache the .com servers for days, so most lookups skip the first steps.',
        'The 13 root server identities (a.root-servers.net to m.root-servers.net) are each served by many machines around the world using anycast.',
        'Lookups use UDP 53; answers too large for UDP, and zone transfers between servers, use TCP 53.',
      ],
    },

    practice: {
      tabs: [
        { id: 'records', label: 'Record types', type: 'match' },
        { id: 'order', label: 'Lookup order', type: 'order', intro: 'Nothing is cached anywhere. Put the lookup in order.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: RECORDS,
      deck: 'terms',
      order: {
        prompt: 'Put the steps of an uncached lookup in order',
        items: [
          'The PC checks its own cache and hosts file',
          'The PC asks its configured resolver',
          'The resolver asks a root server',
          'The resolver asks the .com TLD server',
          'The resolver asks example.com\'s authoritative server',
          'The resolver caches the answer and replies to the PC',
        ],
        explain: 'Local cache first, then the resolver, which walks down the tree: root, TLD, authoritative, then caches and answers.',
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'record-types', label: 'Record → What it holds', term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'Which DNS record type maps a name to an IPv6 address?', choices: ['AAAA', 'A', 'PTR', 'CNAME'], answer: 0, explain: 'AAAA (quad A) is for IPv6; A is for IPv4.' },
        { q: 'Which record tells other mail servers where to deliver email for a domain?', choices: ['MX', 'TXT', 'NS', 'SOA'], answer: 0, explain: 'MX (mail exchanger) records list the domain\'s mail servers, with priorities.' },
        { q: 'Which record type is used for a reverse lookup (IP address to name)?', choices: ['PTR', 'A', 'CNAME', 'SRV'], answer: 0, explain: 'PTR records live in the in-addr.arpa (IPv4) and ip6.arpa (IPv6) zones.' },
        { q: 'Which port does DNS use for ordinary lookups?', choices: ['UDP 53', 'TCP 80', 'UDP 67', 'TCP 443'], answer: 0, explain: 'UDP 53. TCP 53 is used for zone transfers and large answers.' },
        { q: 'A website moved to a new server, but some users still reach the old one an hour later. What explains this?', choices: ['They have the old record cached until its TTL runs out', 'DNS is down', 'The PTR record is wrong', 'The new server has no MAC address'], answer: 0, explain: 'Resolvers and PCs cache answers for the TTL. Flushing caches or waiting fixes it.' },
        { q: 'Which command clears the DNS cache on a Windows PC?', choices: ['ipconfig /flushdns', 'ipconfig /release', 'nslookup /clear', 'arp -d'], answer: 0, explain: 'ipconfig /flushdns empties the local resolver cache; /displaydns shows it.' },
        { q: 'Which server holds the actual records for a domain?', choices: ['The authoritative name server', 'The root server', 'The recursive resolver', 'The DHCP server'], answer: 0, explain: 'Root and TLD servers only point the way; the authoritative server has the records.' },
        { q: 'An attacker inserts false records into a resolver\'s cache. What is this?', choices: ['DNS poisoning', 'ARP spoofing', 'Domain hijacking', 'Typosquatting'], answer: 0, explain: 'Cache poisoning sends everyone using that resolver to the attacker. DNSSEC helps prevent it.' },
        { q: 'What does DNSSEC provide?', choices: ['Digital signatures so answers can be verified as genuine', 'Encryption of lookups', 'Faster lookups', 'Load balancing across servers'], answer: 0, explain: 'DNSSEC protects integrity and authenticity. DoH and DoT encrypt lookups.' },
        { q: 'Which record type creates an alias, pointing one name at another name?', choices: ['CNAME', 'A', 'MX', 'NS'], answer: 0, explain: 'CNAME (canonical name) says "this name is really that name".' },
        { q: 'Where are SPF, DKIM and DMARC email-security policies published?', choices: ['In DNS TXT records', 'In MX records', 'In the hosts file', 'In PTR records'], answer: 0, explain: 'All three are published as TXT records in the domain\'s DNS.' },
        { q: 'Windows PCs can\'t find a domain controller to log in to Active Directory. Which records do they look up to find one?', choices: ['SRV', 'MX', 'PTR', 'TXT'], answer: 0, explain: 'Domain controllers are advertised with SRV records such as _ldap._tcp.dc._msdcs.domain.' },
        { q: 'What do the priority and weight fields of an SRV record do?', choices: ['Lower priority is tried first; weight shares load among equal priorities', 'Higher priority is tried first; weight sets the TTL', 'Priority sets the port; weight sets the protocol', 'Both set how long the record is cached'], answer: 0, explain: 'Clients use the lowest priority available and split traffic between those servers by weight.' },
        { q: 'A SIP phone needs to know whether a provider accepts SIP over UDP, TCP or TLS before looking up its SRV records. Which record answers that?', choices: ['NAPTR', 'SVCB', 'CNAME', 'SOA'], answer: 0, explain: 'NAPTR rewrite rules point to the right SRV name for each transport. ENUM uses NAPTR to map phone numbers to SIP addresses.' },
        { q: 'Which record lets a browser learn, before connecting, that a site supports HTTP/3?', choices: ['HTTPS', 'TXT', 'AAAA', 'SRV'], answer: 0, explain: 'The HTTPS record (a type of SVCB) lists ALPN protocols such as h3 and h2, plus address hints.' },
        { q: 'How is SVCB different from SRV?', choices: ['SVCB also carries connection settings such as protocols and address hints', 'SVCB only works for email', 'SVCB maps IP addresses to names', 'SVCB replaces NS records'], answer: 0, explain: 'SRV gives a host and port. SVCB adds key=value settings (alpn, port, ipv4hint, ECH) so the client knows how to connect.' },
        { q: 'Email from a server is being rejected because its IP address has no matching name. Which record is missing?', choices: ['PTR', 'MX', 'A', 'NS'], answer: 0, explain: 'Receiving mail servers do a reverse lookup on the sending IP. The PTR is set by whoever owns the IP block.' },
        { q: 'Which records in the .com zone send resolvers on to example.com\'s own servers?', choices: ['NS', 'SOA', 'A', 'CNAME'], answer: 0, explain: 'NS records delegate a zone to its authoritative name servers.' },
        { q: 'In dig output, what does the ad flag mean?', choices: ['The answer passed DNSSEC validation', 'The answer came from an ad blocker', 'The answer came from the domain\'s own server', 'The answer was cached'], answer: 0, explain: 'ad is "authenticated data": the resolver checked the DNSSEC signatures. aa is the flag for an answer from the domain\'s own server.' },
        { q: 'A domain has MX records with preferences 20 and 10. Which mail server is tried first?', choices: ['The one with preference 10', 'The one with preference 20', 'Whichever nslookup lists first', 'Both at once, split evenly'], answer: 0, explain: 'Lower preference is tried first; higher numbers are backups. nslookup doesn\'t sort the list.' },
        { q: 'dig fail01.dnssec.works returns an address instead of SERVFAIL. What does that show?', choices: ['The resolver isn\'t validating DNSSEC', 'The domain\'s signatures are fine', 'The resolver is blocking ads', 'The PC\'s DNS cache is stale'], answer: 0, explain: 'That test domain has deliberately broken signatures. A validating resolver refuses to answer with SERVFAIL.' },
        { q: 'A single PC resolves the bank\'s website to a strange address; every other PC is fine. What should be checked first?', choices: ['The PC\'s hosts file', 'The root servers', 'The bank\'s MX record', 'The switch'], answer: 0, explain: 'The hosts file is checked before DNS, and malware edits it to redirect sites.' },
      ],
    },
  });
})();
