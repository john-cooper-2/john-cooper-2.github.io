// study/data/http.js
// HTTP. Learn mode is a 'scene': a browser asks a web server for a page. The steps show the
// request (method, path, headers), the response (status code, headers, body), extra requests for
// images and scripts, a 404, a redirect, and cookies. Practice: status codes matched to meanings,
// a sort of methods, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A browser and a web server, with the internet between them',
    size: [1040, 460],
    devices: [
      { id: 'br', type: 'pc', x: 150, y: 240, name: 'Browser', ip: '192.168.1.10', role: 'The HTTP client. It sends requests and draws the pages that come back.' },
      { id: 'net', type: 'cloud', x: 520, y: 240, name: 'Internet' },
      { id: 'web', type: 'server', x: 890, y: 240, name: 'Web server', ip: '93.184.216.34', role: 'Listens on TCP port 80 for HTTP (443 for HTTPS) and answers each request.' },
    ],
    links: [
      { from: 'br', to: 'net' },
      { from: 'net', to: 'web' },
    ],
    labels: [
      { id: 'req', type: 'code', x: 520, y: 80, text: 'GET /index.html HTTP/1.1', color: 'blue', hidden: true },
      { id: 'ok', type: 'code', x: 520, y: 80, text: 'HTTP/1.1 200 OK', color: 'green', hidden: true },
      { id: 'more', type: 'code', x: 520, y: 80, text: 'GET /logo.png · GET /style.css · GET /app.js', color: 'blue', hidden: true },
      { id: 'nf', type: 'code', x: 520, y: 80, text: 'HTTP/1.1 404 Not Found', color: 'red', hidden: true },
      { id: 'post', type: 'code', x: 520, y: 80, text: 'POST /login → 302 Found, Set-Cookie: session=…', color: 'amber', hidden: true },
      { id: 'plain', type: 'tag', x: 520, y: 400, text: 'Plain text: anyone on the path can read it', color: 'red', hidden: true },
    ],
    focus: ['br', 'web'],
  };

  const pdu = (title, lines, kind) => ({ title, parts: [{ kind: 'tcp', name: 'TCP', lines: [kind === 'res' ? 'src port 80' : 'dst port 80'] }, { kind: 'data', name: 'HTTP', lines }] });

  const CODES = [
    { id: 'c200', term: '200 OK', answer: 'Success: here\'s what you asked for' },
    { id: 'c201', term: '201 Created', answer: 'Success: a new resource was made' },
    { id: 'c301', term: '301 Moved Permanently', answer: 'It lives at a new URL for good' },
    { id: 'c302', term: '302 Found', answer: 'Temporarily somewhere else: follow the Location header' },
    { id: 'c304', term: '304 Not Modified', answer: 'Your cached copy is still good' },
    { id: 'c400', term: '400 Bad Request', answer: 'The request was malformed' },
    { id: 'c401', term: '401 Unauthorized', answer: 'You need to log in (authenticate)' },
    { id: 'c403', term: '403 Forbidden', answer: 'Logged in or not, you aren\'t allowed' },
    { id: 'c404', term: '404 Not Found', answer: 'There\'s nothing at that URL' },
    { id: 'c500', term: '500 Internal Server Error', answer: 'The server crashed handling the request' },
    { id: 'c502', term: '502 Bad Gateway', answer: 'A proxy got a bad answer from the server behind it' },
    { id: 'c503', term: '503 Service Unavailable', answer: 'Overloaded or down for maintenance' },
  ];

  const METHODS = [
    { id: 'm1', text: 'Open a web page', answer: 'GET' },
    { id: 'm2', text: 'Load an image on a page', answer: 'GET' },
    { id: 'm3', text: 'Search with the query in the URL (?q=switch)', answer: 'GET' },
    { id: 'm4', text: 'Submit a login form', answer: 'POST' },
    { id: 'm5', text: 'Upload a photo to a new post', answer: 'POST' },
    { id: 'm6', text: 'Send a new order to a shop\'s API', answer: 'POST' },
    { id: 'm9', text: 'Remove a comment through an API', answer: 'DELETE' },
    { id: 'm10', text: 'Delete a stored file by its URL', answer: 'DELETE' },
  ];

  StudyData.add({
    id: 'http',
    name: 'HTTP',

    terms: [
      { term: 'HTTP', def: 'Hypertext Transfer Protocol: how browsers and web servers exchange pages and data. TCP port 80. Unencrypted.' },
      { term: 'URL', def: 'Uniform Resource Locator: scheme, host, optional port, path and query, as in http://example.com:80/shop?item=5.' },
      { term: 'Request', def: 'What the client sends: a method, a path, the HTTP version, headers and sometimes a body.' },
      { term: 'Response', def: 'What the server sends back: a status code, headers and usually a body (the page, image or data).' },
      { term: 'Method', def: 'What the request wants to do: GET (fetch), POST (submit), PUT (replace), DELETE (remove) and others.' },
      { term: 'Status code', def: 'A three-digit result: 2xx success, 3xx redirect, 4xx client error, 5xx server error.' },
      { term: 'Header', def: 'A name: value line with extra information, such as Host, User-Agent, Content-Type or Set-Cookie.' },
      { term: 'Cookie', def: 'A small value the server asks the browser to store and send back, used to keep you logged in between requests.' },
      { term: 'Stateless', def: 'Each HTTP request stands alone; the server doesn\'t remember earlier ones. Cookies and sessions add memory.' },
      { term: 'Proxy', def: 'A server that makes requests on a client\'s behalf, for caching, filtering or hiding the client.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'Every web page is a conversation of requests and responses. Press Play to load a page, hit a missing one, and log in.',
      steps: [
        {
          caption: 'After [DNS](#dns) and a [TCP](#tcp) handshake to port **80**, the browser sends a **request**: the method **GET**, the path **/index.html**, the version, and **headers** like `Host: example.com`.',
          focus: ['br', 'net', 'web', 'br-net', 'net-web', 'req'],
          labels: ['req'],
          packet: { path: ['br', 'net', 'web'], label: 'GET' },
          pdu: pdu('The request', ['GET /index.html HTTP/1.1', 'Host: example.com', 'User-Agent: Firefox/…', 'Accept: text/html']),
        },
        {
          caption: 'The server answers with a **status line**, **200 OK**, then headers such as `Content-Type: text/html`, then the **body**: the HTML of the page.',
          focus: ['web', 'net', 'br', 'br-net', 'net-web', 'ok'],
          labels: ['ok'],
          packet: { path: ['web', 'net', 'br'], label: '200 OK', color: 'green' },
          status: { br: 'ok' },
          pdu: pdu('The response', ['HTTP/1.1 200 OK', 'Content-Type: text/html', 'Content-Length: 1256', '(blank line, then the HTML)'], 'res'),
        },
        {
          caption: 'The HTML refers to images, styles and scripts, so the browser makes **more GET requests**, one for each. A typical page needs dozens. HTTP/2 and HTTP/3 send many over one connection at once.',
          focus: ['br', 'net', 'web', 'br-net', 'net-web', 'more'],
          labels: ['more'],
          packet: { path: ['br', 'net', 'web'], label: 'GET ×3' },
        },
        {
          caption: 'Ask for a page that doesn\'t exist and the server says **404 Not Found**. The code\'s first digit tells you whose problem it is: **4xx** means the request (the client) was wrong; **5xx** means the server failed.',
          focus: ['web', 'net', 'br', 'br-net', 'net-web', 'nf'],
          labels: ['nf'],
          packet: { path: ['web', 'net', 'br'], label: '404', color: 'red' },
          status: { br: 'bad' },
        },
        {
          caption: 'Logging in sends a **POST** with the username and password in the body. The server replies **302 Found** (go to your account page) and **Set-Cookie**. The browser sends that cookie with every later request, because HTTP itself is **stateless**.',
          focus: ['br', 'net', 'web', 'br-net', 'net-web', 'post'],
          labels: ['post'],
          packet: { path: ['br', 'net', 'web', 'net', 'br'], label: 'POST', color: 'amber' },
          pdu: pdu('The login request', ['POST /login HTTP/1.1', 'Content-Type: application/x-www-form-urlencoded', 'user=sam&password=hunter2']),
        },
        {
          caption: 'Over plain HTTP, all of that, **including the password and the cookie**, crosses the network as **readable text**. Anyone on the path (a shared Wi-Fi, a compromised router) can read or change it. That\'s what [HTTPS](#https) fixes.',
          focus: ['br', 'net', 'web', 'br-net', 'net-web', 'plain'],
          labels: ['plain'],
          status: { net: 'bad' },
        },
      ],
      notes: [
        {
          title: 'Status code families',
          list: [
            '**1xx** Informational: keep going (rarely seen).',
            '**2xx** Success: 200 OK, 201 Created, 204 No Content.',
            '**3xx** Redirection: 301 moved permanently, 302 found (temporary), 304 not modified.',
            '**4xx** Client error: 400 bad request, 401 unauthorized (log in), 403 forbidden, 404 not found, 429 too many requests.',
            '**5xx** Server error: 500 internal error, 502 bad gateway, 503 unavailable, 504 gateway timeout.',
          ],
        },
        {
          title: 'Methods',
          block: {
            type: 'table',
            caption: 'The common HTTP methods',
            noun: 'methods',
            search: false,
            columns: [
              { key: 'm', label: 'Method' },
              { key: 'does', label: 'Does' },
              { key: 'body', label: 'Has a body?' },
            ],
            rows: [
              { id: 'get', m: 'GET', does: 'Fetch a resource. Shouldn\'t change anything.', body: 'No: any data goes in the URL' },
              { id: 'post', m: 'POST', does: 'Submit data: forms, logins, new items', body: 'Yes' },
              { id: 'put', m: 'PUT', does: 'Create or replace a resource at a URL', body: 'Yes' },
              { id: 'patch', m: 'PATCH', does: 'Change part of a resource', body: 'Yes' },
              { id: 'delete', m: 'DELETE', does: 'Remove a resource', body: 'Usually no' },
              { id: 'head', m: 'HEAD', does: 'Like GET, but only the headers', body: 'No' },
            ],
          },
        },
        {
          title: 'Trying it yourself',
          block: {
            type: 'code',
            title: 'curl shows the raw conversation',
            text: '$ curl -I http://example.com\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nCache-Control: max-age=604800\nContent-Length: 1256\n\n-I asks for headers only (a HEAD request). -v shows the request too.',
          },
        },
        {
          title: 'HTTP versions',
          list: [
            '**HTTP/1.1** (1997): text, one request at a time per connection. Still everywhere.',
            '**HTTP/2** (2015): binary, many requests at once over one TCP connection.',
            '**HTTP/3** (2022): runs over QUIC on **UDP** 443, so one lost packet doesn\'t hold up everything else.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            '4xx: "you" messed up. 5xx: the server did.',
            '401 = who are you? (log in). 403 = I know who you are, and no.',
          ],
        },
      ],
      caveats: [
        'Port 8080 is a common alternative for HTTP, often used by proxies and development servers.',
        'The scene leaves out the DNS lookup and TCP handshake before the first request; see those topics.',
      ],
    },

    practice: {
      tabs: [
        { id: 'codes', label: 'Status codes', type: 'match' },
        { id: 'methods', label: 'Which method?', type: 'sort', intro: 'Which HTTP method fits each action? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: METHODS,
      deck: 'terms',
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['GET', 'POST', 'DELETE'],
        question: 'Which HTTP method?',
        noun: 'actions',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          GET: 'Fetching something without changing it is a GET.',
          POST: 'Submitting new data to the server is a POST.',
          DELETE: 'Removing a resource is a DELETE.',
        })[r.answer],
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'status-codes', label: 'Code → Meaning', items: CODES, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'Which port does unencrypted HTTP use by default?', choices: ['TCP 80', 'TCP 443', 'UDP 53', 'TCP 21'], answer: 0, explain: 'HTTP is TCP 80; HTTPS is TCP 443.' },
        { q: 'A user gets "404 Not Found". What does it mean?', choices: ['The server has nothing at that URL', 'The server is down', 'The user must log in', 'DNS failed'], answer: 0, explain: '404 is a client error: the server answered, but the requested path doesn\'t exist.' },
        { q: 'Which status code family means the server itself failed?', choices: ['5xx', '4xx', '3xx', '2xx'], answer: 0, explain: '5xx are server errors, like 500 or 503. 4xx are client errors.' },
        { q: 'Which HTTP method is normally used to submit a login form?', choices: ['POST', 'GET', 'HEAD', 'DELETE'], answer: 0, explain: 'POST carries the form data in the request body, not the URL.' },
        { q: 'A load balancer returns "502 Bad Gateway". Where is the problem most likely?', choices: ['The web server behind the load balancer returned an invalid response or none', 'The user\'s browser', 'The user\'s DNS settings', 'The user\'s password'], answer: 0, explain: '502 comes from a proxy or gateway that couldn\'t get a good answer from the server behind it.' },
        { q: 'What is the difference between 401 and 403?', choices: ['401: you need to authenticate; 403: you\'re not allowed even if you do', '401 is a server error; 403 is a client error', '401 means not found; 403 means moved', 'They mean the same'], answer: 0, explain: '401 Unauthorized asks for credentials. 403 Forbidden refuses regardless.' },
        { q: 'Why does a website use cookies?', choices: ['HTTP is stateless, so cookies let the server recognise the same browser across requests', 'To encrypt the connection', 'To speed up DNS', 'To compress images'], answer: 0, explain: 'Each request stands alone; a session cookie ties them to one logged-in user.' },
        { q: 'Which status code tells the browser a page has moved to a new URL for good?', choices: ['301', '302', '304', '200'], answer: 0, explain: '301 Moved Permanently. 302 is temporary; 304 means "use your cache".' },
        { q: 'Why is logging in over plain HTTP dangerous?', choices: ['The password crosses the network as readable text', 'HTTP can\'t carry passwords', 'It uses UDP', 'Servers reject HTTP logins'], answer: 0, explain: 'Anyone on the path can capture it. HTTPS encrypts the whole conversation.' },
        { q: 'Which transport does HTTP/3 run over?', choices: ['QUIC over UDP', 'TCP', 'ICMP', 'SCTP'], answer: 0, explain: 'HTTP/3 uses QUIC on UDP 443. HTTP/1.1 and HTTP/2 use TCP.' },
        { q: 'Which header tells the server which website the browser wants, when many sites share one IP address?', choices: ['Host', 'User-Agent', 'Cookie', 'Content-Type'], answer: 0, explain: 'The Host header lets one server run many websites (virtual hosting).' },
      ],
    },
  });
})();
