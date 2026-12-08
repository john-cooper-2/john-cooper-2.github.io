// study/data/linux-networking.js
// Linux networking commands: ip, ss, ping, traceroute, dig/nslookup/host, curl/wget, ssh/scp, nmcli,
// hostname, /etc/hosts, /etc/resolv.conf, firewalls (ufw, firewalld, iptables/nftables), tcpdump.
// Learn mode is 'cards'. Practice: a pick-the-command sort, an old-vs-new match, a quiz and flashcards.
(function () {
  'use strict';

  const WHICH = [
    { id: 'w1', text: 'Show this machine\'s IP addresses', answer: 'ip' },
    { id: 'w2', text: 'Show the routing table and default gateway', answer: 'ip' },
    { id: 'w3', text: 'Bring the eth0 interface down', answer: 'ip' },
    { id: 'w4', text: 'See which programs are listening on which ports', answer: 'ss' },
    { id: 'w5', text: 'List established TCP connections', answer: 'ss' },
    { id: 'w6', text: 'Look up the A record for example.com', answer: 'dig' },
    { id: 'w7', text: 'Check which DNS server answered and how fast', answer: 'dig' },
    { id: 'w8', text: 'Log in to a remote server securely', answer: 'ssh' },
    { id: 'w9', text: 'Run one command on a remote server', answer: 'ssh' },
    { id: 'w10', text: 'Fetch a web page\'s headers from the command line', answer: 'curl' },
    { id: 'w11', text: 'Test an HTTP API with a POST request', answer: 'curl' },
  ];

  const OLDNEW = [
    { id: 'o1', term: 'ifconfig', answer: 'ip addr (ip a)' },
    { id: 'o2', term: 'route -n', answer: 'ip route (ip r)' },
    { id: 'o3', term: 'arp -a', answer: 'ip neigh' },
    { id: 'o4', term: 'netstat -tulpn', answer: 'ss -tulpn' },
    { id: 'o5', term: 'iptables', answer: 'nftables (nft)' },
    { id: 'o6', term: 'nslookup', answer: 'dig (or host)' },
    { id: 'o7', term: 'telnet / rsh', answer: 'ssh' },
    { id: 'o8', term: 'ftp / rcp', answer: 'scp / sftp / rsync' },
  ];

  StudyData.add({
    id: 'linux-networking',
    name: 'Networking Commands',

    terms: [
      { term: 'ip', def: 'The modern tool for addresses (ip a), routes (ip r), links (ip link) and neighbours (ip neigh). Replaces ifconfig and route.' },
      { term: 'ss', def: 'Socket statistics: shows listening ports and connections. Replaces netstat.' },
      { term: 'dig', def: 'Detailed DNS lookups: dig example.com MX, dig @8.8.8.8 example.com.' },
      { term: 'nslookup / host', def: 'Simpler DNS lookup tools.' },
      { term: 'curl / wget', def: 'Transfer data by URL. curl for testing HTTP and APIs; wget for downloading files.' },
      { term: 'ssh', def: 'Secure Shell: encrypted remote login and commands, TCP 22.' },
      { term: 'scp / sftp / rsync', def: 'Copy files over SSH. rsync only sends what changed.' },
      { term: 'SSH keys', def: 'A key pair for SSH login: private key stays on your machine, public key goes in ~/.ssh/authorized_keys.' },
      { term: '/etc/hosts', def: 'Local name-to-IP mappings checked before DNS (usually).' },
      { term: '/etc/resolv.conf', def: 'Lists the DNS servers the system uses (often managed by systemd-resolved).' },
      { term: 'nmcli', def: 'Command-line control of NetworkManager: connections, Wi-Fi, IP settings.' },
      { term: 'ufw / firewalld', def: 'Friendly front ends to the kernel firewall on Ubuntu / Red Hat.' },
      { term: 'tcpdump', def: 'Captures packets on the command line; the output can be opened in Wireshark.' },
    ],

    learn: {
      view: 'cards',
      intro: 'The commands that show and fix a Linux machine\'s network. Pick a card, or press Play.',
      groups: [
        { id: 'me', label: 'This machine' },
        { id: 'test', label: 'Testing connections' },
        { id: 'remote', label: 'Remote access' },
        { id: 'protect', label: 'Firewalls and capture' },
      ],
      cards: [
        { id: 'ipa', group: 'me', title: 'ip addr & ip link', summary: 'Interfaces and addresses.', code: { cmd: 'ip -br a', out: 'lo      UNKNOWN  127.0.0.1/8 ::1/128\neth0    UP       192.168.1.20/24 fe80::5054:ff:fe12:3456/64' }, text: '`ip link set eth0 down` / `up` toggles an interface. Changes made with `ip` don\'t survive a reboot; use the distro\'s config (Netplan, NetworkManager) for that.' },
        { id: 'ipr', group: 'me', title: 'ip route', summary: 'Routing table and default gateway.', code: { cmd: 'ip r', out: 'default via 192.168.1.1 dev eth0 proto dhcp\n192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20' }, text: 'See [routing tables](#routing-table) for how to read routes. `ip neigh` shows the [ARP](#arp) cache.' },
        { id: 'names', group: 'me', title: 'hostname, /etc/hosts, resolv.conf', summary: 'Names and DNS settings.', facts: { hostnamectl: 'Show or set the hostname', '/etc/hosts': '127.0.0.1 localhost; local overrides', '/etc/resolv.conf': 'nameserver lines (DNS servers)', '/etc/nsswitch.conf': 'Order: files (hosts) then dns' } },
        { id: 'nmcli', group: 'me', title: 'nmcli', summary: 'NetworkManager from the command line.', code: { cmd: 'nmcli dev status', out: 'DEVICE  TYPE      STATE      CONNECTION\neth0    ethernet  connected  Wired 1\nwlan0   wifi      connected  Office' } },
        { id: 'ping', group: 'test', title: 'ping & traceroute', summary: 'Reachability and path.', code: { cmd: 'ping -c 3 8.8.8.8', out: '64 bytes from 8.8.8.8: icmp_seq=1 ttl=117 time=14.2 ms\n…\n3 packets transmitted, 3 received, 0% packet loss' }, text: 'Linux ping runs until Ctrl+C unless given `-c`. `traceroute` (or `tracepath`, `mtr`) shows each hop. See [ping](#ping) and [ICMP](#icmp).' },
        { id: 'ss', group: 'test', title: 'ss', summary: 'What\'s listening and connected.', code: { cmd: 'sudo ss -tulpn', out: 'Netid State  Local Address:Port  Process\ntcp   LISTEN 0.0.0.0:22           users:(("sshd",pid=801))\ntcp   LISTEN 127.0.0.1:5432       users:(("postgres",pid=922))' }, facts: { '-t / -u': 'TCP / UDP', '-l': 'Listening only', '-p': 'Show the process', '-n': 'Numbers, not names' } },
        { id: 'dig', group: 'test', title: 'dig, host, nslookup', summary: 'DNS lookups.', code: { cmd: 'dig +short example.com MX', out: '10 mail.example.com.' }, text: '`dig @1.1.1.1 example.com` asks a specific server, which is useful for proving whether your DNS server is the problem. See [DNS](#dns).' },
        { id: 'curl', group: 'test', title: 'curl & wget', summary: 'Talk HTTP from the terminal.', code: { cmd: 'curl -I https://example.com', out: 'HTTP/2 200\ncontent-type: text/html; charset=UTF-8' }, facts: { 'curl -v': 'Verbose: shows TLS and headers', 'curl -X POST -d …': 'Send data', 'wget URL': 'Download a file', 'nc -zv host 443': 'netcat: is the port open?' } },
        { id: 'ssh', group: 'remote', title: 'ssh', summary: 'Encrypted remote shell.', code: { cmd: 'ssh -i ~/.ssh/id_ed25519 sam@203.0.113.20', out: 'Welcome to Ubuntu 24.04 LTS\nsam@web01:~$' }, text: 'Generate keys with `ssh-keygen -t ed25519`, install with `ssh-copy-id`. Server settings live in **/etc/ssh/sshd_config**: disable root login and password authentication.' },
        { id: 'scp', group: 'remote', title: 'scp, sftp, rsync', summary: 'Copy files over SSH.', code: { cmd: 'rsync -avz site/ sam@web01:/var/www/site/', out: 'sending incremental file list\nindex.html\nsent 2,114 bytes  received 54 bytes' } },
        { id: 'fw', group: 'protect', title: 'Host firewalls', summary: 'ufw, firewalld, nftables, iptables.', code: { cmd: 'sudo ufw allow 22/tcp && sudo ufw enable', out: 'Rule added\nFirewall is active and enabled on system startup' }, facts: { ufw: 'Ubuntu', 'firewall-cmd': 'RHEL/Fedora (zones)', 'nft / iptables': 'The rules underneath' }, warn: 'Allow SSH **before** enabling a firewall on a remote server, or you\'ll lock yourself out.' },
        { id: 'tcpdump', group: 'protect', title: 'tcpdump', summary: 'Packet capture in the terminal.', code: { cmd: 'sudo tcpdump -i eth0 -n port 53', out: '10:15:02.118 IP 192.168.1.20.51344 > 192.168.1.1.53: A? example.com.\n10:15:02.131 IP 192.168.1.1.53 > 192.168.1.20.51344: A 93.184.216.34' }, text: '`-w file.pcap` saves for Wireshark.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'which', label: 'Which command?', type: 'sort', intro: 'ip, ss, dig, ssh or curl? 10 rounds.' },
        { id: 'oldnew', label: 'Old → New', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WHICH,
      deck: 'terms',
      sort: {
        rounds: 10, mix: 'even',
        options: ['ip', 'ss', 'dig', 'ssh', 'curl'],
        question: 'Which command?', noun: 'tasks',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ ip: 'ip handles addresses, links and routes.', ss: 'ss shows sockets: listening ports and connections.', dig: 'dig does DNS lookups.', ssh: 'ssh gives secure remote access.', curl: 'curl talks to URLs, such as HTTP.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'oldnew', label: 'Old tool → Modern replacement', items: OLDNEW, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which command shows IP addresses on modern Linux?', choices: ['ip addr', 'ipconfig', 'netstat -i', 'route'], answer: 0, explain: 'ifconfig is deprecated; ipconfig is Windows.' },
        { q: 'Which command shows the default gateway?', choices: ['ip route', 'ip addr', 'ss -r', 'dig'], answer: 0, explain: 'Look for "default via".' },
        { q: 'Which command lists listening TCP and UDP ports with their programs?', choices: ['ss -tulpn', 'ip -l', 'ping -l', 'dig -p'], answer: 0, explain: 'netstat -tulpn on older systems.' },
        { q: 'Which file lists the DNS servers a Linux system uses?', choices: ['/etc/resolv.conf', '/etc/hosts', '/etc/dns.conf', '/etc/nsswitch.conf'], answer: 0, explain: 'nameserver lines.' },
        { q: 'Which file maps names to IPs locally, checked before DNS?', choices: ['/etc/hosts', '/etc/resolv.conf', '/etc/hostname', '/etc/networks'], answer: 0, explain: 'Order is set in nsswitch.conf.' },
        { q: 'Which command queries a specific DNS server, 1.1.1.1?', choices: ['dig @1.1.1.1 example.com', 'dig example.com 1.1.1.1 -s', 'ping 1.1.1.1 example.com', 'host -s 1.1.1.1'], answer: 0, explain: '@ selects the server.' },
        { q: 'Which command shows only the MX records for a domain?', choices: ['dig example.com MX', 'dig -mx', 'host --mail', 'nslookup -a'], answer: 0, explain: 'Add +short for just the answer.' },
        { q: 'How do you send exactly 4 pings on Linux?', choices: ['ping -c 4 host', 'ping -n 4 host', 'ping -t 4 host', 'ping 4 host'], answer: 0, explain: '-n is the Windows option.' },
        { q: 'Which command generates an SSH key pair?', choices: ['ssh-keygen', 'ssh-copy-id', 'ssh-add', 'gpg --gen'], answer: 0, explain: 'ed25519 is a good choice.' },
        { q: 'Which command installs your public key on a server?', choices: ['ssh-copy-id user@host', 'ssh-keygen -i', 'scp id_rsa host:', 'ssh-add host'], answer: 0, explain: 'It appends to ~/.ssh/authorized_keys.' },
        { q: 'Where does a server store the public keys allowed to log in as a user?', choices: ['~/.ssh/authorized_keys', '~/.ssh/known_hosts', '/etc/ssh/keys', '~/.ssh/id_rsa'], answer: 0, explain: 'known_hosts stores servers you\'ve connected to.' },
        { q: 'Which file configures the SSH server?', choices: ['/etc/ssh/sshd_config', '/etc/ssh/ssh_config', '~/.ssh/config', '/etc/sshd'], answer: 0, explain: 'ssh_config (no d) is for the client.' },
        { q: 'Which two sshd settings harden a server most?', choices: ['PermitRootLogin no and PasswordAuthentication no', 'Port 2222 and Banner', 'X11Forwarding yes and UseDNS yes', 'MaxSessions 100'], answer: 0, explain: 'Keys only, and no direct root login.' },
        { q: 'Which command copies only changed files to a server over SSH?', choices: ['rsync -avz', 'scp -r', 'cp -r', 'ftp put'], answer: 0, explain: 'rsync sends differences.' },
        { q: 'Which command fetches only the HTTP headers of a page?', choices: ['curl -I URL', 'wget -h URL', 'curl -o URL', 'dig URL'], answer: 0, explain: 'A HEAD request.' },
        { q: 'Which tool captures packets in the terminal?', choices: ['tcpdump', 'ss', 'ip', 'dig'], answer: 0, explain: 'Wireshark is the graphical one.' },
        { q: 'Which Ubuntu tool provides a simple host firewall?', choices: ['ufw', 'firewall-cmd', 'iptables-save', 'netfilter-gui'], answer: 0, explain: 'firewall-cmd is RHEL\'s firewalld.' },
        { q: 'What must you do before enabling a firewall on a remote server?', choices: ['Allow SSH', 'Reboot', 'Delete all rules', 'Disable DNS'], answer: 0, explain: 'Otherwise your session is cut off.' },
        { q: 'Which command shows the ARP (neighbour) cache?', choices: ['ip neigh', 'ip route', 'ss -a', 'arp-scan'], answer: 0, explain: 'arp -a on older systems.' },
        { q: 'Which command shows each router on the path to a host?', choices: ['traceroute (or tracepath)', 'ping', 'ss', 'route'], answer: 0, explain: 'mtr combines it with ping.' },
        { q: 'Which command checks whether TCP port 443 is open on a host?', choices: ['nc -zv host 443', 'ping -p 443 host', 'dig host:443', 'ip port 443'], answer: 0, explain: 'netcat in scan mode.' },
        { q: 'Which command changes a machine\'s hostname permanently on systemd systems?', choices: ['hostnamectl set-hostname', 'hostname -p', 'echo > /etc/hosts', 'uname -n'], answer: 0, explain: 'hostname alone changes it until reboot.' },
        { q: 'Changes made with "ip addr add" are lost when?', choices: ['After a reboot', 'Never', 'After an hour', 'When you log out'], answer: 0, explain: 'Use Netplan, NetworkManager or ifcfg files for permanent settings.' },
        { q: 'Which command line tool controls NetworkManager?', choices: ['nmcli', 'netplan', 'ifup', 'wpa_cli only'], answer: 0, explain: 'nmtui is a text UI.' },
        { q: 'A server listens on 127.0.0.1:5432. Who can connect?', choices: ['Only programs on the same machine', 'Anyone on the LAN', 'Anyone on the internet', 'Nobody'], answer: 0, explain: '0.0.0.0 would listen on all interfaces.' },
        { q: 'Which ss options show numeric ports instead of service names?', choices: ['-n', '-p', '-l', '-a'], answer: 0, explain: 'Faster and unambiguous.' },
        { q: 'Which command saves a packet capture for Wireshark?', choices: ['tcpdump -w capture.pcap', 'tcpdump -r capture.pcap', 'ss -w', 'wireshark -c'], answer: 0, explain: '-r reads a saved file.' },
        { q: 'Which protocol replaced telnet for remote administration?', choices: ['SSH', 'FTP', 'RDP', 'SNMP'], answer: 0, explain: 'Telnet sends everything in clear text.' },
      ],
    },
  });
})();
