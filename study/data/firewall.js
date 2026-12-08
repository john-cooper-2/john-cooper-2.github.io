// study/data/firewall.js
// Topic 24: firewalls. Learn mode uses the 'scene' view (views.js): a local network and the
// internet, with a firewall between them that allows one packet and drops another.
(function () {
  'use strict';

  const SCENE = {
    title: 'A local network and the internet, with a firewall and routers between them',
    size: [1040, 600],
    zones: [
      { id: 'lan', x: 220, y: 300, r: 215, color: 'blue', label: 'Local network (trusted)' },
      { id: 'internet', x: 800, y: 300, r: 220, color: 'red', label: 'Internet (untrusted)' },
    ],
    devices: [
      { id: 'pc1', type: 'pc', x: 90, y: 190, name: 'PC 1', ip: '192.168.1.10', role: 'Client on the local network.' },
      { id: 'pc2', type: 'pc', x: 90, y: 410, name: 'PC 2', ip: '192.168.1.11', role: 'Client on the local network.' },
      { id: 'swL', type: 'switch', x: 230, y: 300, name: 'Switch', role: 'Connects the local PCs.' },
      { id: 'rL', type: 'router', x: 370, y: 300, name: 'Router', ip: '192.168.1.1', role: 'Default gateway for the local network.' },
      { id: 'fw', type: 'firewall', x: 505, y: 300, name: 'Firewall', role: 'Checks every packet that crosses between the two networks against its rules, then allows or drops it.' },
      { id: 'rE', type: 'router', x: 640, y: 300, name: 'Edge router', role: 'Connects the site to the internet.' },
      { id: 'swR', type: 'switch', x: 780, y: 300, name: 'Switch', role: 'Connects the two servers.' },
      { id: 'web', type: 'server', x: 920, y: 190, name: 'Web Server', label: false, ip: '203.0.113.10', role: 'Serves websites over HTTPS: TCP port 443.' },
      { id: 'calls', type: 'server', x: 920, y: 410, name: 'Calls Server', label: false, ip: '203.0.113.20', role: 'Handles voice calls on UDP port 9812 (a made-up service for this lesson).' },
    ],
    links: [
      { from: 'pc1', to: 'swL' },
      { from: 'pc2', to: 'swL' },
      { from: 'swL', to: 'rL' },
      { from: 'rL', to: 'fw', active: true },
      { from: 'fw', to: 'rE', active: true, style: 'flow' },
      { from: 'rE', to: 'swR', style: 'flow', color: 'red' },
      { from: 'swR', to: 'web' },
      { from: 'swR', to: 'calls' },
    ],
    labels: [
      { id: 'rule', type: 'code', near: 'fw', dy: -86, text: 'firewall allow port 443' },
      { id: 'web-tag', type: 'tag', near: 'web', dy: 62, text: 'Web Server – Port 443 (TCP)' },
      { id: 'calls-tag', type: 'tag', near: 'calls', dy: 62, text: 'Calls Server – Port 9812 (UDP)', color: 'amber' },
      { id: 'state', type: 'code', near: 'fw', dy: 98, text: 'state: 192.168.1.10:51514 ↔ 203.0.113.10:443', color: 'blue', hidden: true },
      { id: 'deny', type: 'code', near: 'fw', dy: 98, text: 'denied: no rule allows this port', color: 'red', hidden: true },
    ],
    focus: ['fw', 'rule', 'rL-fw', 'fw-rE'],
  };

  StudyData.add({
    id: 'firewall',
    name: 'Firewall',

    terms: [
      { term: 'Firewall', def: 'A device or program that checks traffic between networks against a set of rules and allows or blocks it.' },
      { term: 'Rule', def: 'One line of a firewall\'s policy: what traffic it matches (addresses, protocol, port) and what to do (allow or deny).' },
      { term: 'Allow (permit)', def: 'A rule action that lets matching traffic through.' },
      { term: 'Deny (block, drop)', def: 'A rule action that stops matching traffic.' },
      { term: 'Implicit deny', def: 'The unwritten last rule: anything not allowed by an earlier rule is denied.' },
      { term: 'ACL', def: 'Access control list: an ordered list of allow and deny rules, as on a router or firewall.' },
      { term: 'Stateless firewall', def: 'Checks each packet on its own against the rules, with no memory of connections. Reply traffic needs its own rule.' },
      { term: 'Stateful firewall', def: 'Tracks connections in a state table and automatically allows the replies to connections it has already allowed.' },
      { term: 'Port', def: 'A number (0–65535) in the TCP or UDP header that says which service the traffic is for.' },
      { term: 'Well-known ports', def: '0–1023, for common services: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'A firewall sits between the local network and the internet. Its one rule allows port 443. Press Play to send two packets and see which gets through.',
      steps: [
        {
          caption: 'PC 1 wants a page from the Web Server. Its packet is **TCP to 203.0.113.10, port 443** (HTTPS). It goes through the switch and router to the firewall.',
          focus: ['pc1', 'swL', 'rL', 'fw', 'pc1-swL', 'swL-rL', 'rL-fw'],
          packet: { path: ['pc1', 'swL', 'rL', 'fw'], label: 'TCP 443' },
        },
        {
          caption: '**Firewall checks rule: port 443 allowed.** The packet matches "allow port 443", so the firewall lets it through.',
          focus: ['fw', 'rule'],
          packet: { path: ['fw'], label: 'TCP 443', color: 'green' },
          status: { fw: 'ok' },
        },
        {
          caption: 'Allowed: the packet continues through the edge router and the switch to the **Web Server on port 443**.',
          focus: ['fw', 'rE', 'swR', 'web', 'fw-rE', 'rE-swR', 'swR-web', 'web-tag'],
          packet: { path: ['fw', 'rE', 'swR', 'web'], label: 'TCP 443', color: 'green' },
          status: { fw: 'ok', web: 'ok' },
        },
        {
          caption: 'The Web Server replies. A **stateful** firewall remembers PC 1\'s connection in its state table, so the reply is let back in without needing a rule of its own.',
          focus: ['web', 'swR', 'rE', 'fw', 'rL', 'swL', 'pc1', 'swR-web', 'rE-swR', 'fw-rE', 'rL-fw', 'swL-rL', 'pc1-swL', 'state'],
          labels: ['state'],
          packet: { path: ['web', 'swR', 'rE', 'fw', 'rL', 'swL', 'pc1'], label: 'reply', color: 'green' },
          status: { fw: 'ok', pc1: 'ok' },
        },
        {
          caption: 'Now PC 2 tries to reach the Calls Server: **UDP to 203.0.113.20, port 9812**. The packet travels to the firewall.',
          focus: ['pc2', 'swL', 'rL', 'fw', 'pc2-swL', 'swL-rL', 'rL-fw', 'calls-tag'],
          packet: { path: ['pc2', 'swL', 'rL', 'fw'], label: 'UDP 9812', color: 'amber' },
        },
        {
          caption: '**Denied: no rule allows this port.** Nothing matches UDP 9812, so the implicit deny applies and the firewall drops the packet. It never reaches the internet.',
          focus: ['fw', 'rule', 'deny'],
          labels: ['deny'],
          packet: { path: ['fw'], label: 'UDP 9812', drop: true },
          status: { fw: 'bad' },
        },
      ],
      notes: [
        {
          title: 'What a firewall is',
          text: 'A firewall is a device or program that sits between networks and checks every packet against a list of rules. Each rule matches traffic by things like source and destination address, protocol (TCP or UDP) and port, and then **allows** or **denies** it. Firewalls are usually placed where a trusted network meets an untrusted one, like a company network and the internet.',
        },
        {
          title: 'Allow and deny rules',
          text: [
            'Rules are checked **from the top down**, and the **first rule that matches** decides what happens. Later rules are never reached for that packet.',
            'So order matters: if `deny any` comes before `allow port 443`, nothing gets through. Put specific rules above general ones.',
          ],
        },
        {
          title: 'Implicit deny',
          text: 'If a packet matches no rule at all, it is **denied**. This unwritten last rule is the implicit deny. Cisco ACLs end with one, and most firewalls block inbound traffic unless a rule allows it. That\'s why PC 2\'s UDP 9812 packet was dropped: nothing allowed it.',
        },
        {
          title: 'Stateful vs. stateless',
          list: [
            '**Stateless** firewalls (like a basic ACL) check each packet on its own. Reply traffic needs its own rule, such as allowing packets back from source port 443.',
            '**Stateful** firewalls keep a **state table** of connections. Replies to a connection they already allowed are let back in automatically, and unrequested inbound traffic is still blocked.',
            'Most modern firewalls are stateful.',
          ],
        },
        {
          title: 'How ports identify services',
          text: 'The IP address gets a packet to the right host; the **port** says which service on that host it\'s for. A rule usually names the protocol too: "allow TCP 443" doesn\'t allow UDP 443.',
          list: [
            '**0–1023** well-known · **1024–49151** registered · **49152–65535** dynamic (temporary client ports)',
            '22 SSH · 25 SMTP · 53 DNS · 80 HTTP · 443 HTTPS · 3389 RDP',
          ],
        },
      ],
      caveats: [
        '`firewall allow port 443` is simplified for this lesson; it isn\'t any real product\'s syntax. A real rule also names the protocol, direction and addresses. On a Cisco router, for example, an ACL entry looks like `access-list 101 permit tcp any host 203.0.113.10 eq 443`.',
        'Here the firewall filters traffic going **out** to the internet, to show both outcomes. Many firewalls allow outbound traffic by default and focus on blocking unrequested **inbound** traffic.',
        'Port 9812 and the Calls Server are made up for this example; 9812 isn\'t a standard service port. The 203.0.113.x addresses are a range reserved for documentation.',
      ],
    },

    practice: {
      quiz: [
        {
          q: 'A firewall has one rule: allow TCP 443. A packet arrives for UDP port 9812. What happens?',
          choices: ['It\'s allowed, because the firewall has an allow rule', 'It\'s dropped by the implicit deny', 'It\'s sent back to the sender', 'It\'s allowed, because UDP isn\'t filtered'],
          answer: 1,
          explain: 'No rule matches UDP 9812, so the implicit deny at the end of the rule list drops it.',
        },
        {
          q: 'The rules read: 1) deny all traffic from 203.0.113.0/24, 2) allow TCP 443 from any. A packet from 203.0.113.5 to TCP port 443 arrives. What happens?',
          choices: ['Allowed by rule 2', 'Denied by rule 1', 'Allowed, because allow rules win', 'Denied by the implicit deny'],
          answer: 1,
          explain: 'Rules are checked top down and the first match wins. Rule 1 matches the source address, so the packet is denied before rule 2 is read.',
        },
        {
          q: 'What can a stateful firewall do that a stateless one can\'t?',
          choices: [
            'Filter by port number',
            'Track connections and automatically allow their replies',
            'Filter by IP address',
            'Block traffic',
          ],
          answer: 1,
          explain: 'Both kinds can filter by address and port. A stateful firewall also remembers connections in a state table, so replies are let back in without separate rules.',
        },
        {
          q: 'Users can browse the web, but no one can connect to an internal server with Remote Desktop. What\'s the most likely cause?',
          choices: ['A DNS failure', 'No firewall rule allows TCP port 3389', 'A bad network cable', 'An IP address conflict'],
          answer: 1,
          explain: 'Remote Desktop (RDP) uses TCP 3389. Web browsing working rules out cables and DNS; a missing allow rule (implicit deny) fits best.',
        },
        {
          q: 'Which port does HTTPS use by default?',
          choices: ['TCP 80', 'TCP 443', 'UDP 53', 'TCP 22'],
          answer: 1,
          explain: 'HTTPS is TCP 443. HTTP is 80, DNS is 53 (mostly UDP), SSH is 22.',
        },
        {
          q: 'Which range are the well-known ports?',
          choices: ['0–1023', '1024–49151', '49152–65535', '0–65535'],
          answer: 0,
          explain: '0–1023 are well-known ports for common services. 1024–49151 are registered; 49152–65535 are dynamic (temporary) ports.',
        },
        {
          q: 'A stateless firewall allows PCs to send to TCP port 443 on a web server. What else must it allow for web pages to load?',
          choices: [
            'Nothing else',
            'Return traffic from source port 443 back to the PCs\' temporary ports',
            'All UDP traffic',
            'Port 80 inbound to the PCs',
          ],
          answer: 1,
          explain: 'A stateless firewall doesn\'t remember connections, so the server\'s replies (from port 443 to the PC\'s high-numbered port) need a rule too.',
        },
      ],
      order: {
        prompt: 'Put the steps in order: how a firewall handles a packet.',
        items: [
          'A packet arrives at the firewall',
          'The firewall reads its addresses, protocol and port',
          'It compares the packet with the rules, from the top down',
          'The first matching rule decides: allow or deny',
          'If no rule matches, the implicit deny drops the packet',
        ],
        explain: 'First match wins, and the implicit deny catches anything no rule matched.',
      },
      match: {
        prompt: 'Match each port to its service.',
        options: ['SSH', 'SMTP', 'DNS', 'HTTP', 'HTTPS', 'RDP'],
        pairs: [
          { item: 'Port 22', answer: 'SSH' },
          { item: 'Port 25', answer: 'SMTP' },
          { item: 'Port 53', answer: 'DNS' },
          { item: 'Port 80', answer: 'HTTP' },
          { item: 'Port 443', answer: 'HTTPS' },
          { item: 'Port 3389', answer: 'RDP' },
        ],
        explain: 'These six come up constantly on A+, Network+ and CCNA exams.',
      },
      scene: {
        challenges: [
          {
            prompt: 'Click the device that decides whether port 443 traffic is allowed.',
            answer: { device: 'fw' },
            explain: 'The firewall checks each packet against its rules. Routers and switches forward traffic; they don\'t apply this policy here.',
          },
          {
            prompt: 'The Web Server\'s reply has just passed through the firewall on its way back to PC 1. Click the link it crosses next.',
            answer: { link: 'rL-fw' },
            explain: 'From the firewall the reply goes to the local router, then the switch, then PC 1.',
          },
          {
            prompt: 'Click the device that is the default gateway for PC 1 and PC 2.',
            answer: { device: 'rL' },
            explain: 'The local router (192.168.1.1) is the PCs\' default gateway: anything for another network goes to it first.',
          },
        ],
      },
      flashcards: [
        { front: 'Firewall', back: 'Checks traffic between networks against rules and allows or blocks it.' },
        { front: 'Implicit deny', back: 'Anything not allowed by a rule is denied.' },
        { front: 'Rule order', back: 'Top down; the first matching rule wins.' },
        { front: 'Stateless firewall', back: 'Checks each packet alone; replies need their own rules.' },
        { front: 'Stateful firewall', back: 'Tracks connections in a state table and allows their replies automatically.' },
        { front: 'Well-known ports', back: '0–1023. 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS.' },
        { front: 'Port 3389', back: 'RDP (Remote Desktop Protocol), TCP.' },
      ],
    },
  });
})();
