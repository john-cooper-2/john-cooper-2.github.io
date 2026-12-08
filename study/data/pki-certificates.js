// study/data/pki-certificates.js
// PKI and certificates: CAs, chains, certificate types, CSRs, revocation (CRL, OCSP, stapling),
// pinning and self-signed certs. Learn mode is 'cards'.
// Practice: a match of certificate terms, a sort of fixes, a quiz and flashcards.
(function () {
  'use strict';

  const MATCH = [
    { id: 'm1', term: 'Root CA', answer: 'Top of the chain; its certificate is self-signed and pre-trusted' },
    { id: 'm2', term: 'Intermediate CA', answer: 'Signs server certs so the root can stay offline' },
    { id: 'm3', term: 'CSR', answer: 'A request holding your public key and name, sent to a CA' },
    { id: 'm4', term: 'CRL', answer: 'A published list of revoked certificate serial numbers' },
    { id: 'm5', term: 'OCSP', answer: 'Asks the CA in real time whether one certificate is revoked' },
    { id: 'm6', term: 'OCSP stapling', answer: 'The server attaches a fresh signed OCSP answer itself' },
    { id: 'm7', term: 'Wildcard certificate', answer: 'Covers every subdomain at one level: *.example.com' },
    { id: 'm8', term: 'SAN certificate', answer: 'Lists several specific names in one certificate' },
    { id: 'm9', term: 'Self-signed certificate', answer: 'Signed by its own key; trusted by no one by default' },
    { id: 'm10', term: 'Certificate pinning', answer: 'An app accepts only one known cert or key for a site' },
  ];

  StudyData.add({
    id: 'pki-certificates',
    name: 'PKI & Certificates',

    terms: [
      { term: 'PKI', def: 'Public key infrastructure: the CAs, policies and systems that issue, manage and revoke certificates.' },
      { term: 'Certificate', def: 'An X.509 file binding a subject name to a public key, signed by an issuer, with validity dates.' },
      { term: 'Certificate authority (CA)', def: 'Verifies identity and signs certificates. Public CAs are trusted by browsers; private CAs by an organisation\'s own devices.' },
      { term: 'Chain of trust', def: 'Leaf certificate → intermediate CA(s) → root CA. Each is signed by the one above.' },
      { term: 'CSR', def: 'Certificate signing request: your public key and details, signed with your private key, sent to a CA.' },
      { term: 'Revocation', def: 'Cancelling a certificate before it expires, for example when its private key is stolen.' },
      { term: 'CRL', def: 'Certificate revocation list: a signed list of revoked serial numbers the CA publishes.' },
      { term: 'OCSP', def: 'Online Certificate Status Protocol: a real-time check on one certificate.' },
      { term: 'Wildcard certificate', def: 'One certificate for *.example.com: any single-level subdomain.' },
      { term: 'Subject Alternative Name (SAN)', def: 'A certificate field listing every name the certificate is valid for.' },
      { term: 'Web of trust', def: 'Decentralised trust where users sign each other\'s keys (PGP), instead of using CAs.' },
    ],

    learn: {
      view: 'cards',
      intro: 'A certificate is a public key with an ID card attached. PKI is the system of issuing and checking those ID cards. Pick a card, or press Play.',
      groups: [
        { id: 'trust', label: 'Trust' },
        { id: 'life', label: 'A certificate\'s life' },
        { id: 'kinds', label: 'Kinds of certificate' },
      ],
      cards: [
        { id: 'what', group: 'trust', title: 'What\'s in a certificate', summary: 'Name, public key, issuer, dates, signature.', facts: { Subject: 'CN=shop.example plus SANs', 'Public key': 'RSA or ECC', Issuer: 'The CA that signed it', Validity: 'Not before / not after', Serial: 'Unique number, used for revocation', Format: 'X.509; files .pem, .crt, .cer, .pfx/.p12 (with private key)' } },
        { id: 'chain', group: 'trust', title: 'Chain of trust', summary: 'Your cert → intermediate → root the device already trusts.', text: 'Operating systems and browsers ship a **root store**. A server sends its own cert and the intermediates; the client builds the chain up to a trusted root. Roots stay **offline**; intermediates do day-to-day signing.' },
        { id: 'private', group: 'trust', title: 'Public vs private CA', summary: 'Public CAs for the internet; your own CA for internal systems.', text: 'A company\'s private CA (such as Active Directory Certificate Services) issues certs for internal sites, Wi-Fi 802.1X and VPN users. Its root has to be pushed to company devices.' },
        { id: 'csr', group: 'life', title: 'Requesting: CSR', summary: 'Make a key pair, send the public half to the CA.', code: { cmd: 'openssl req -new -newkey rsa:2048 -keyout shop.key -out shop.csr', out: 'Common Name: shop.example\n(the private key stays in shop.key)' }, text: 'The CA checks you control the domain (DV), or the organisation (OV, EV), then returns a signed certificate.' },
        { id: 'revoke', group: 'life', title: 'Revoking: CRL & OCSP', summary: 'How clients learn a certificate was cancelled.', facts: { CRL: 'Download a whole list, refreshed periodically', OCSP: 'Ask about one cert, now', 'OCSP stapling': 'Server includes the CA\'s signed answer, faster and more private' }, warn: 'Revoke immediately if a private key leaks: until then, an attacker can impersonate the site.' },
        { id: 'expire', group: 'life', title: 'Expiry & renewal', summary: 'Certificates are short-lived on purpose.', text: 'Public TLS certs now last about a year or less, and are moving shorter. Automate renewal (ACME, as Let\'s Encrypt uses) so sites don\'t break when one expires.' },
        { id: 'escrow', group: 'life', title: 'Key escrow & recovery', summary: 'Keeping a copy of keys for recovery.', text: 'Organisations may escrow encryption keys so data stays readable if an employee leaves. Signing keys are usually not escrowed, to keep non-repudiation.' },
        { id: 'wild', group: 'kinds', title: 'Wildcard & SAN', summary: 'One certificate, many names.', facts: { Wildcard: '*.example.com covers www. and mail. but not a.b.example.com or example.com itself', SAN: 'Lists exact names: example.com, www.example.com, shop.example.net' } },
        { id: 'self', group: 'kinds', title: 'Self-signed', summary: 'Signed by its own key: encryption works, trust doesn\'t.', text: 'Fine for labs and internal tools if the cert is installed as trusted; on the internet browsers show a warning, and users who learn to click through are easy targets.' },
        { id: 'pin', group: 'kinds', title: 'Pinning', summary: 'Only accept this exact certificate or key.', text: 'Mobile apps pin their server\'s cert, so even a trusted-but-wrong CA can\'t intercept. The risk: rotating the cert breaks the app if the pin isn\'t updated.' },
        { id: 'other', group: 'kinds', title: 'Other certificate uses', summary: 'Not just websites.', facts: { 'Code signing': 'Proves who published software and that it wasn\'t changed', 'Email (S/MIME)': 'Signs and encrypts email', 'User/device': 'Smart cards, 802.1X, VPN logins', 'Root of trust': 'Hardware or a root CA everything else relies on' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'terms', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      match: { roundSize: [6, 8], modes: [{ id: 'pki', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'A web server\'s private key was stolen. What should happen first?', choices: ['Revoke the certificate and issue a new one with a new key', 'Wait for it to expire', 'Change the admin password only', 'Renew the same certificate'], answer: 0, explain: 'Revocation tells clients to stop trusting it.' },
        { q: 'What is sent to a CA to obtain a certificate?', choices: ['A CSR', 'The private key', 'A CRL', 'An OCSP response'], answer: 0, explain: 'The CSR holds the public key; the private key never leaves you.' },
        { q: 'Which lets a client check one certificate\'s revocation status in real time?', choices: ['OCSP', 'CRL', 'CSR', 'SAN'], answer: 0, explain: 'OCSP answers for a single certificate.' },
        { q: 'With OCSP stapling, who provides the revocation status?', choices: ['The web server, attaching the CA\'s signed response', 'The browser vendor', 'The DNS server', 'The user'], answer: 0, explain: 'It saves the client a lookup and hides browsing from the CA.' },
        { q: 'One certificate must cover mail.example.com, www.example.com and portal.example.com. What is simplest?', choices: ['A wildcard certificate for *.example.com', 'Three self-signed certs', 'A code-signing certificate', 'A root certificate'], answer: 0, explain: 'A SAN certificate listing all three would also work.' },
        { q: 'Why do CAs keep root keys offline and sign with intermediates?', choices: ['To limit damage if a signing key is compromised', 'Roots can\'t sign certificates', 'To make certificates cheaper', 'Because of key length limits'], answer: 0, explain: 'A compromised intermediate can be revoked; a compromised root is a disaster.' },
        { q: 'A browser warns about an internal site using a self-signed certificate. What\'s the proper fix?', choices: ['Issue a cert from the company\'s private CA, whose root devices trust', 'Tell users to click through', 'Disable HTTPS', 'Use a longer key'], answer: 0, explain: 'Trust comes from the chain, not key length.' },
        { q: 'A mobile app refuses to connect through a corporate TLS inspection proxy. What is the likely reason?', choices: ['Certificate pinning', 'OCSP stapling', 'An expired CRL', 'A wildcard cert'], answer: 0, explain: 'Pinned apps reject any certificate except the expected one.' },
        { q: 'What does a certificate\'s signature prove?', choices: ['The issuing CA vouched for the binding of name and public key', 'The site is not phishing', 'The data is encrypted', 'The server is patched'], answer: 0, explain: 'It\'s about identity, not honesty.' },
        { q: 'Which certificate proves that software came from a specific publisher unchanged?', choices: ['Code signing', 'Wildcard', 'Self-signed', 'Root'], answer: 0, explain: 'The OS checks code signatures before running installers or drivers.' },
        { q: 'Which file format usually bundles a certificate with its private key?', choices: ['.pfx / .p12', '.cer', '.csr', '.crl'], answer: 0, explain: 'PKCS#12 files hold both, protected by a password.' },
        { q: 'Which trust model has users sign each other\'s keys instead of using CAs?', choices: ['Web of trust', 'Hierarchical PKI', 'Bridge CA', 'Certificate pinning'], answer: 0, explain: 'PGP uses a web of trust.' },
        { q: 'Does a wildcard for *.example.com cover a.b.example.com?', choices: ['No: it covers one level only', 'Yes, any depth', 'Only with OCSP', 'Only if self-signed'], answer: 0, explain: 'The wildcard matches exactly one label.' },
        { q: 'A large list of revoked serial numbers that clients download is a…', choices: ['CRL', 'CSR', 'SAN', 'HSM'], answer: 0, explain: 'Certificate revocation lists are published by CAs.' },
        { q: 'Sites suddenly show errors after a weekend. The certificate\'s "not after" date was Saturday. What would prevent this?', choices: ['Automated renewal and expiry monitoring', 'A longer key', 'Revoking the certificate', 'A self-signed certificate'], answer: 0, explain: 'ACME automation and alerts stop surprise expirations.' },
      ],
    },
  });
})();
