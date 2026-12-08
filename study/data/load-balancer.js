// study/data/load-balancer.js
// Load balancer. Learn mode is a 'scene': users reach a virtual IP on a load balancer, which spreads
// them across three web servers. The steps show round robin, health checks taking a failed server
// out, least connections, sticky sessions, TLS offload, and active/passive pairs.
// Practice: a sort of algorithms, a match, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'Users reach one address; the load balancer spreads them over three servers',
    size: [1060, 520],
    zones: [{ id: 'pool', x: 860, y: 260, r: 190, color: 'blue', label: 'Server pool' }],
    devices: [
      { id: 'u1', type: 'pc', x: 90, y: 120, name: 'User A' },
      { id: 'u2', type: 'phone', x: 90, y: 260, name: 'User B' },
      { id: 'u3', type: 'pc', x: 90, y: 400, name: 'User C' },
      { id: 'net', type: 'cloud', x: 290, y: 260, name: 'Internet' },
      { id: 'lb', type: 'switch', x: 530, y: 260, name: 'Load balancer', ip: 'VIP 203.0.113.80', role: 'Owns the virtual IP that DNS points to. Chooses a healthy server for each new connection.' },
      { id: 'lb2', type: 'switch', x: 530, y: 440, name: 'Standby LB', role: 'Takes over the virtual IP if the active load balancer fails.' },
      { id: 'w1', type: 'server', x: 860, y: 130, name: 'Web 1', ip: '10.0.0.11' },
      { id: 'w2', type: 'server', x: 860, y: 260, name: 'Web 2', ip: '10.0.0.12' },
      { id: 'w3', type: 'server', x: 860, y: 390, name: 'Web 3', ip: '10.0.0.13' },
    ],
    links: [
      { from: 'u1', to: 'net' }, { from: 'u2', to: 'net' }, { from: 'u3', to: 'net' },
      { from: 'net', to: 'lb' },
      { from: 'lb', to: 'w1' }, { from: 'lb', to: 'w2' }, { from: 'lb', to: 'w3' },
      { from: 'lb', to: 'lb2', style: 'flow' },
    ],
    labels: [
      { id: 'rr', type: 'code', x: 530, y: 60, text: 'Round robin: 1 → 2 → 3 → 1 …', color: 'blue', hidden: true },
      { id: 'hc', type: 'code', x: 530, y: 60, text: 'Health check GET /health → Web 2 timed out', color: 'red', hidden: true },
      { id: 'lc', type: 'code', x: 530, y: 60, text: 'Connections: Web 1 = 40, Web 3 = 12 → pick Web 3', color: 'blue', hidden: true },
      { id: 'sticky', type: 'code', x: 530, y: 60, text: 'Cookie LB=web1 → always Web 1', color: 'amber', hidden: true },
      { id: 'tls', type: 'tag', near: 'lb', dx: 0, dy: -80, text: 'TLS ends here; HTTP to servers', color: 'green', hidden: true },
      { id: 'ha', type: 'tag', near: 'lb2', dx: 0, dy: 60, text: 'Heartbeat: takes the VIP if the active one dies', color: 'amber', hidden: true },
    ],
    focus: ['lb', 'w1', 'w2', 'w3'],
  };

  const ALGOS = [
    { id: 'a1', text: 'Each new connection goes to the next server in turn', answer: 'Round robin' },
    { id: 'a2', text: 'Servers are identical and requests are similar in cost', answer: 'Round robin' },
    { id: 'a3', text: 'The simplest method, with no knowledge of server load', answer: 'Round robin' },
    { id: 'a4', text: 'Send the next user to the server with the fewest open sessions', answer: 'Least connections' },
    { id: 'a5', text: 'Some sessions last hours, others seconds', answer: 'Least connections' },
    { id: 'a6', text: 'Counts open connections per server', answer: 'Least connections' },
    { id: 'a7', text: 'A shopping cart is stored in one server\'s memory', answer: 'Sticky sessions' },
    { id: 'a8', text: 'A cookie pins the user to the same server', answer: 'Sticky sessions' },
    { id: 'a9', text: 'Hashing the client IP so it always lands on one server', answer: 'Sticky sessions' },
  ];

  const TERMS_MATCH = [
    { id: 'm1', term: 'Virtual IP (VIP)', answer: 'The one address clients connect to' },
    { id: 'm2', term: 'Health check', answer: 'Probe that removes failed servers from the pool' },
    { id: 'm3', term: 'Persistence', answer: 'Keeping one user on one server' },
    { id: 'm4', term: 'TLS offload', answer: 'The LB decrypts so servers don\'t have to' },
    { id: 'm5', term: 'Active/passive', answer: 'A standby unit waits to take over' },
    { id: 'm6', term: 'Active/active', answer: 'Both units carry traffic at once' },
    { id: 'm7', term: 'Layer 4 balancing', answer: 'Decides on IPs and ports only' },
    { id: 'm8', term: 'Layer 7 balancing', answer: 'Decides on HTTP content like the URL path' },
  ];

  StudyData.add({
    id: 'load-balancer',
    name: 'Load Balancer',

    terms: [
      { term: 'Load balancer', def: 'A device or service that spreads client connections across several servers for capacity and availability.' },
      { term: 'Virtual IP (VIP)', def: 'The shared address clients connect to. The load balancer owns it and forwards to real servers.' },
      { term: 'Server pool', def: 'The group of real servers behind a load balancer (also called a farm or back end).' },
      { term: 'Health check', def: 'A regular probe (ping, TCP connect or HTTP request) that takes failed servers out of rotation.' },
      { term: 'Round robin', def: 'Hand each new connection to the next server in the list.' },
      { term: 'Least connections', def: 'Hand each new connection to the server with the fewest open connections.' },
      { term: 'Session persistence', def: 'Also called sticky sessions or affinity: keep a client on the same server, by cookie or source IP.' },
      { term: 'TLS offload', def: 'The load balancer terminates HTTPS, sparing the servers the encryption work and letting it inspect requests.' },
      { term: 'Active/passive', def: 'High availability where a standby device takes over only when the active one fails.' },
      { term: 'Reverse proxy', def: 'A server in front of web servers that receives client requests on their behalf. Layer 7 load balancers are reverse proxies.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'One server can only take so many users, and it can fail. Press Play to see a load balancer share the work and route around failures.',
      steps: [
        {
          caption: '[DNS](#dns) points the site name at the load balancer\'s **virtual IP**. Users never see the real servers. With **round robin**, connections go to Web 1, then 2, then 3, then 1 again.',
          focus: ['u1', 'u2', 'u3', 'net', 'lb', 'w1', 'w2', 'w3', 'u1-net', 'u2-net', 'u3-net', 'net-lb', 'lb-w1', 'lb-w2', 'lb-w3', 'rr'],
          labels: ['rr'],
          packet: { path: ['u1', 'net', 'lb', 'w1'], label: 'A → 1' },
        },
        {
          caption: 'Every few seconds the load balancer runs a **health check**, here an HTTP request to /health. Web 2 stops answering, so it\'s **taken out of the pool**. Users never hit the dead server; capacity just drops.',
          focus: ['lb', 'w1', 'w2', 'w3', 'lb-w1', 'lb-w2', 'lb-w3', 'hc'],
          labels: ['hc'],
          packet: { path: ['lb', 'w2'], label: '/health', drop: true, color: 'red' },
          status: { w2: 'bad', w1: 'ok', w3: 'ok' },
        },
        {
          caption: 'Some users stay for hours, others seconds. **Least connections** sends the next user to the server with the fewest open connections, which balances better when work is uneven.',
          focus: ['u3', 'net', 'lb', 'w3', 'u3-net', 'net-lb', 'lb-w3', 'lc'],
          labels: ['lc'],
          packet: { path: ['u3', 'net', 'lb', 'w3'], label: 'C → 3' },
          status: { w2: 'bad' },
        },
        {
          caption: 'If an app keeps a user\'s session in one server\'s memory, moving them breaks it. **Sticky sessions** (persistence) use a cookie or the source IP to send the same user back to the same server.',
          focus: ['u1', 'net', 'lb', 'w1', 'u1-net', 'net-lb', 'lb-w1', 'sticky'],
          labels: ['sticky'],
          packet: { path: ['u1', 'net', 'lb', 'w1'], label: 'A → 1 again', color: 'amber' },
        },
        {
          caption: 'A **layer 7** load balancer can **offload TLS**: it holds the certificate, decrypts [HTTPS](#https), and can route by URL path (/images to one pool, /api to another). **Layer 4** balancers just forward by IP and port.',
          focus: ['lb', 'net', 'net-lb', 'tls'],
          labels: ['tls'],
          status: { lb: 'ok' },
        },
        {
          caption: 'The load balancer could itself be a single point of failure, so it\'s paired. In **active/passive**, the standby watches a heartbeat and takes over the virtual IP if the active one dies. In **active/active**, both carry traffic.',
          focus: ['lb', 'lb2', 'lb-lb2', 'ha'],
          labels: ['ha'],
          status: { lb2: 'ok' },
        },
      ],
      notes: [
        {
          title: 'Why use one',
          list: [
            '**Scalability**: add servers to the pool as demand grows (horizontal scaling).',
            '**Availability**: health checks route around failures; servers can be patched one at a time.',
            '**Security**: servers sit on private addresses; the load balancer can absorb some DDoS and enforce TLS.',
          ],
        },
        {
          title: 'Algorithms',
          block: {
            type: 'table',
            caption: 'Common load-balancing methods',
            noun: 'methods',
            search: false,
            columns: [
              { key: 'm', label: 'Method' },
              { key: 'how', label: 'How it picks' },
            ],
            rows: [
              { id: 'rr', m: 'Round robin', how: 'Next server in turn' },
              { id: 'wrr', m: 'Weighted round robin', how: 'In turn, but bigger servers get more' },
              { id: 'lc', m: 'Least connections', how: 'Fewest open connections' },
              { id: 'rt', m: 'Least response time', how: 'Fastest recent answers' },
              { id: 'hash', m: 'Source IP hash', how: 'Same client IP, same server' },
            ],
          },
        },
        {
          title: 'Related ideas',
          list: [
            '**DNS round robin** returns several A records in rotating order: cheap, but it has no health checks.',
            '**Clustering** joins servers that share state; load balancing just spreads connections.',
            '**Global server load balancing** sends users to the nearest healthy data centre.',
          ],
        },
      ],
      caveats: [
        'The scene draws the load balancer with the switch icon; real ones are appliances, virtual machines or cloud services.',
      ],
    },

    practice: {
      tabs: [
        { id: 'algos', label: 'Which method?', type: 'sort', intro: 'Round robin, least connections or sticky sessions? 8 rounds.' },
        { id: 'terms', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ALGOS,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Round robin', 'Least connections', 'Sticky sessions'],
        question: 'Which method fits?',
        noun: 'clues',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          'Round robin': 'Taking turns, with no knowledge of load.',
          'Least connections': 'Tracking how busy each server is.',
          'Sticky sessions': 'Keeping a user on one server.',
        })[r.answer],
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'lb-terms', label: 'Term → Meaning', items: TERMS_MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'What address does DNS give clients for a load-balanced website?', choices: ['The load balancer\'s virtual IP', 'Each server\'s private IP', 'The default gateway', 'The DNS server\'s IP'], answer: 0, explain: 'Clients connect to the VIP; the load balancer picks a real server.' },
        { q: 'How does a load balancer know a server has failed?', choices: ['Health checks', 'ARP', 'The user reports it', 'SNMP traps only'], answer: 0, explain: 'Regular probes remove unresponsive servers from rotation.' },
        { q: 'Users lose their shopping carts when the load balancer moves them between servers. What fixes it?', choices: ['Session persistence (sticky sessions)', 'Round robin', 'More servers', 'A shorter DNS TTL'], answer: 0, explain: 'Persistence keeps a user on the server holding their session (or store sessions centrally).' },
        { q: 'Which method sends new connections to the least busy server?', choices: ['Least connections', 'Round robin', 'Source IP hash', 'Weighted round robin'], answer: 0, explain: 'It counts active connections per server.' },
        { q: 'What is TLS offloading?', choices: ['The load balancer decrypts HTTPS so servers don\'t have to', 'Turning off TLS', 'Moving TLS to the client', 'Using UDP instead of TCP'], answer: 0, explain: 'It saves server CPU and lets the balancer inspect and route requests.' },
        { q: 'Which load balancer can route /api and /images to different server pools?', choices: ['Layer 7', 'Layer 4', 'Layer 2', 'Layer 1'], answer: 0, explain: 'Only an application-layer balancer reads the HTTP path.' },
        { q: 'Two load balancers: one handles all traffic, the other waits. What is this?', choices: ['Active/passive', 'Active/active', 'Round robin', 'Clustering'], answer: 0, explain: 'The passive unit takes over on failure.' },
        { q: 'What is the main weakness of DNS round robin compared with a load balancer?', choices: ['No health checks, so dead servers still get traffic', 'It is too expensive', 'It needs special hardware', 'It only works for UDP'], answer: 0, explain: 'DNS keeps handing out failed servers\' addresses until someone removes them.' },
        { q: 'Adding more servers behind a load balancer is called…', choices: ['Scaling out (horizontal scaling)', 'Scaling up (vertical scaling)', 'Failover', 'Clustering'], answer: 0, explain: 'Scaling up means a bigger single server; scaling out means more servers.' },
        { q: 'Which round robin variant sends more connections to more powerful servers?', choices: ['Weighted round robin', 'Least connections', 'Source IP hash', 'Plain round robin'], answer: 0, explain: 'Weights reflect each server\'s capacity.' },
      ],
    },
  });
})();
