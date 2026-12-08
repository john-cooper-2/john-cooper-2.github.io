// study/data/tls-ssl.js
// TLS/SSL. Learn mode is a 'scene': a client, a server and a certificate authority. The steps walk
// the TLS 1.3 handshake (ClientHello, ServerHello + key share, certificate, chain check, Finished),
// then symmetric encrypted data, then what goes wrong (expired cert, name mismatch, old versions).
// Practice: handshake order, a symmetric/asymmetric/hash sort, a quiz and flashcards.
(function () {
  'use strict';

  const SCENE = {
    title: 'A client, a server, and the certificate authority they both rely on',
    size: [1040, 480],
    devices: [
      { id: 'cl', type: 'pc', x: 160, y: 260, name: 'Client', role: 'Trusts a built-in list of root CAs. Checks the server\'s certificate chain against it.' },
      { id: 'sv', type: 'server', x: 860, y: 260, name: 'shop.example', role: 'Has a certificate for shop.example and the private key that matches it. The key never leaves the server.' },
      { id: 'ca', type: 'server', x: 510, y: 90, name: 'Certificate authority', role: 'Signed shop.example\'s certificate (through an intermediate) after checking the shop controls the domain.' },
    ],
    links: [
      { from: 'cl', to: 'sv' },
      { from: 'ca', to: 'sv', style: 'flow', color: 'green' },
    ],
    labels: [
      { id: 'hello', type: 'code', x: 510, y: 330, text: 'ClientHello: TLS 1.3, ciphers, key share', color: 'blue', hidden: true },
      { id: 'shello', type: 'code', x: 510, y: 330, text: 'ServerHello: chosen cipher, key share', color: 'blue', hidden: true },
      { id: 'chain', type: 'code', x: 510, y: 330, text: 'shop.example ← Intermediate CA ← Root CA (trusted)', color: 'green', hidden: true },
      { id: 'fin', type: 'code', x: 510, y: 330, text: 'Finished ✓ Finished ✓', color: 'green', hidden: true },
      { id: 'data', type: 'code', x: 510, y: 330, text: 'AES-GCM encrypted application data', color: 'green', hidden: true },
      { id: 'bad', type: 'code', x: 510, y: 330, text: 'Expired · wrong name · untrusted CA · SSL 3.0', color: 'red', hidden: true },
      { id: 'priv', type: 'tag', near: 'sv', dx: 0, dy: 80, text: 'Private key stays here', color: 'amber', hidden: true },
    ],
    focus: ['cl', 'sv'],
  };

  const pdu = (title, lines) => ({ title, parts: [{ kind: 'tcp', name: 'TCP', lines: ['port 443'] }, { kind: 'data', name: 'TLS', lines }] });

  const CRYPTO = [
    { id: 'k1', text: 'Encrypting the bulk of the web page data', answer: 'Symmetric' },
    { id: 'k2', text: 'AES', answer: 'Symmetric' },
    { id: 'k3', text: 'ChaCha20', answer: 'Symmetric' },
    { id: 'k4', text: 'One shared key both encrypts and decrypts', answer: 'Symmetric' },
    { id: 'k5', text: 'RSA', answer: 'Asymmetric' },
    { id: 'k6', text: 'Elliptic-curve Diffie-Hellman key exchange', answer: 'Asymmetric' },
    { id: 'k7', text: 'Signing a certificate', answer: 'Asymmetric' },
    { id: 'k8', text: 'A public key and a private key', answer: 'Asymmetric' },
    { id: 'k9', text: 'SHA-256', answer: 'Hash' },
    { id: 'k10', text: 'A fixed-length fingerprint that can\'t be reversed', answer: 'Hash' },
    { id: 'k11', text: 'Detecting that a message was changed', answer: 'Hash' },
  ];

  StudyData.add({
    id: 'tls-ssl',
    name: 'TLS/SSL',

    terms: [
      { term: 'TLS', def: 'Transport Layer Security: encrypts and authenticates a connection. TLS 1.2 and 1.3 are current.' },
      { term: 'SSL', def: 'Secure Sockets Layer: TLS\'s predecessor. Every version is broken and disabled. The name lingers.' },
      { term: 'Handshake', def: 'The opening exchange where client and server agree on a version and cipher, check the certificate and make session keys.' },
      { term: 'Cipher suite', def: 'The set of algorithms used together, such as TLS_AES_128_GCM_SHA256.' },
      { term: 'Symmetric encryption', def: 'One shared key encrypts and decrypts. Fast. AES, ChaCha20.' },
      { term: 'Asymmetric encryption', def: 'A public/private key pair. Slow, used to agree keys and sign. RSA, ECC.' },
      { term: 'Perfect forward secrecy', def: 'Fresh session keys for each connection, so a stolen server key can\'t decrypt old recorded traffic.' },
      { term: 'Certificate chain', def: 'Server certificate → intermediate CA → root CA. The client must reach a root it trusts.' },
      { term: 'Mutual TLS (mTLS)', def: 'Both sides present certificates, so the server authenticates the client too.' },
    ],

    learn: {
      view: 'scene',
      scene: SCENE,
      intro: 'TLS turns any TCP connection into a private, verified one. Press Play to walk a TLS 1.3 handshake.',
      steps: [
        {
          caption: 'After the [TCP](#tcp) handshake, the client sends **ClientHello**: the TLS versions and **cipher suites** it supports, a random number, and a **key share** for Diffie-Hellman.',
          focus: ['cl', 'sv', 'cl-sv', 'hello'],
          labels: ['hello'],
          packet: { path: ['cl', 'sv'], label: 'ClientHello' },
          pdu: pdu('ClientHello', ['Versions: TLS 1.3, 1.2', 'Ciphers: AES-128-GCM, ChaCha20…', 'SNI: shop.example', 'Key share: (public DH value)']),
        },
        {
          caption: 'The server picks one version and cipher and sends **ServerHello** with its own key share. Each side combines the two shares into the **same secret** without ever sending it. Everything after this is encrypted.',
          focus: ['cl', 'sv', 'cl-sv', 'shello'],
          labels: ['shello'],
          packet: { path: ['sv', 'cl'], label: 'ServerHello' },
          pdu: pdu('ServerHello', ['Version: TLS 1.3', 'Cipher: TLS_AES_128_GCM_SHA256', 'Key share: (public DH value)']),
        },
        {
          caption: 'The server sends its **certificate** and signs the handshake with its **private key**. The client follows the **chain** up to a root CA it already trusts, and checks the name and dates.',
          focus: ['cl', 'sv', 'ca', 'cl-sv', 'ca-sv', 'chain', 'priv'],
          labels: ['chain', 'priv'],
          packet: { path: ['sv', 'cl'], label: 'Certificate', color: 'green' },
          status: { cl: 'ok' },
        },
        {
          caption: 'Both sides send **Finished**, a hash of the whole handshake. If anyone tampered with any message, the hashes won\'t match. TLS 1.3 does all this in **one round trip**; TLS 1.2 took two.',
          focus: ['cl', 'sv', 'cl-sv', 'fin'],
          labels: ['fin'],
          packet: { path: ['cl', 'sv', 'cl'], label: 'Finished', color: 'green' },
        },
        {
          caption: 'Application data now flows under fast **symmetric** encryption (AES or ChaCha20). Asymmetric crypto was used only to agree the keys and prove identity. Fresh keys per session give **forward secrecy**.',
          focus: ['cl', 'sv', 'cl-sv', 'data'],
          labels: ['data'],
          packet: { path: ['cl', 'sv'], label: '🔒 data', color: 'green' },
          status: { cl: 'ok', sv: 'ok' },
        },
        {
          caption: 'Handshakes fail when the certificate is **expired**, issued for a **different name**, signed by an **untrusted CA** (self-signed), or **revoked**, or when one side only offers old versions like **SSL 3.0** or TLS 1.0.',
          focus: ['cl', 'sv', 'cl-sv', 'bad'],
          labels: ['bad'],
          status: { cl: 'bad' },
        },
      ],
      notes: [
        {
          title: 'Versions',
          block: {
            type: 'table',
            caption: 'SSL and TLS versions',
            noun: 'versions',
            search: false,
            columns: [
              { key: 'v', label: 'Version' },
              { key: 'year', label: 'Year' },
              { key: 'status', label: 'Status' },
            ],
            rows: [
              { id: 's2', v: 'SSL 2.0 / 3.0', year: '1995 / 1996', status: 'Broken (POODLE). Disabled everywhere.' },
              { id: 't10', v: 'TLS 1.0 / 1.1', year: '1999 / 2006', status: 'Deprecated in 2021. Disable.' },
              { id: 't12', v: 'TLS 1.2', year: '2008', status: 'Fine with modern ciphers' },
              { id: 't13', v: 'TLS 1.3', year: '2018', status: 'Current. Faster, removed weak options' },
            ],
          },
        },
        {
          title: 'Why both kinds of crypto?',
          text: '**Asymmetric** crypto solves the key problem (strangers can agree a secret and prove identity) but is slow. **Symmetric** crypto is fast but needs a shared key. TLS uses asymmetric to set up a symmetric key, then symmetric for the data. **Hashes** check integrity throughout.',
        },
        {
          title: 'Where else TLS shows up',
          list: [
            '**HTTPS** (443), **SMTPS** (465) and SMTP with STARTTLS (587), **IMAPS** (993), **POP3S** (995), **LDAPS** (636).',
            '**FTPS** is FTP over TLS. (SFTP is different: it runs over SSH.)',
            'SSL **VPNs** and many apps use TLS for their own protocols.',
          ],
        },
        {
          title: 'Checking a server',
          block: { type: 'code', title: 'openssl shows the version, cipher and chain', text: '$ openssl s_client -connect shop.example:443 -servername shop.example\n…\nCertificate chain\n 0 s:CN = shop.example\n   i:CN = Example Intermediate CA\nProtocol  : TLSv1.3\nCipher    : TLS_AES_128_GCM_SHA256' },
        },
      ],
      caveats: [
        'TLS 1.2 handshakes with RSA key exchange have no forward secrecy; TLS 1.3 removed that option.',
        'Revocation checking (CRL, OCSP) is covered in the PKI topic.',
      ],
    },

    practice: {
      tabs: [
        { id: 'order', label: 'Handshake order', type: 'order' },
        { id: 'crypto', label: 'Which crypto?', type: 'sort', intro: 'Symmetric, asymmetric or hashing? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CRYPTO,
      deck: 'terms',
      order: {
        prompt: 'Put the TLS 1.3 connection in order.',
        items: ['TCP three-way handshake', 'ClientHello with key share', 'ServerHello with key share', 'Server certificate and signature', 'Client verifies the chain', 'Finished messages', 'Encrypted application data'],
        explain: 'TCP first, then hellos to agree keys, then the certificate proves identity, Finished confirms nothing was tampered with, then data.',
      },
      sort: {
        rounds: 8,
        mix: 'even',
        options: ['Symmetric', 'Asymmetric', 'Hash'],
        question: 'Which kind of cryptography?',
        noun: 'items',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          Symmetric: 'One shared key, fast: used for the bulk data.',
          Asymmetric: 'Key pairs: used for key exchange and signatures.',
          Hash: 'One-way fingerprints: used for integrity.',
        })[r.answer],
      },
      quiz: [
        { q: 'Which versions of SSL/TLS should be allowed on a modern server?', choices: ['TLS 1.2 and TLS 1.3', 'SSL 3.0 and TLS 1.0', 'TLS 1.0 and 1.1', 'Only SSL 3.0'], answer: 0, explain: 'SSL and TLS 1.0/1.1 are deprecated and vulnerable.' },
        { q: 'Why does TLS use symmetric encryption for the data instead of asymmetric?', choices: ['Symmetric is much faster', 'Asymmetric can\'t encrypt', 'Symmetric needs no key', 'Asymmetric is less secure'], answer: 0, explain: 'Asymmetric sets up the key; symmetric does the heavy lifting quickly.' },
        { q: 'What does a client check in the server\'s certificate?', choices: ['Name, validity dates, and a chain to a trusted root', 'Only the server\'s IP', 'The server\'s MAC address', 'The server\'s password'], answer: 0, explain: 'A mismatch in any of these triggers a warning.' },
        { q: 'Which property means stealing a server\'s private key later can\'t decrypt recorded past sessions?', choices: ['Perfect forward secrecy', 'Non-repudiation', 'Key escrow', 'Certificate pinning'], answer: 0, explain: 'Ephemeral Diffie-Hellman keys are thrown away after each session.' },
        { q: 'How many round trips does a full TLS 1.3 handshake take?', choices: ['One', 'Two', 'Three', 'Zero, always'], answer: 0, explain: 'TLS 1.3 needs one round trip (or zero when resuming). TLS 1.2 needed two.' },
        { q: 'Which is a symmetric cipher used by TLS?', choices: ['AES', 'RSA', 'ECDHE', 'SHA-256'], answer: 0, explain: 'RSA and ECDHE are asymmetric; SHA-256 is a hash.' },
        { q: 'In mutual TLS, what extra thing happens?', choices: ['The client also presents a certificate', 'The server sends two certificates', 'Encryption is done twice', 'UDP is used'], answer: 0, explain: 'mTLS authenticates both sides; common between services and for device auth.' },
        { q: 'The POODLE attack led to disabling which protocol?', choices: ['SSL 3.0', 'TLS 1.3', 'IPsec', 'SSH 2'], answer: 0, explain: 'POODLE exploited SSL 3.0\'s padding.' },
        { q: 'Which protocol is FTP secured with TLS?', choices: ['FTPS', 'SFTP', 'TFTP', 'SCP'], answer: 0, explain: 'FTPS is FTP over TLS. SFTP and SCP run over SSH.' },
        { q: 'What part of the handshake proves nobody tampered with the earlier messages?', choices: ['The Finished messages', 'The ClientHello', 'The TCP SYN', 'The SNI'], answer: 0, explain: 'Finished contains a keyed hash over the whole handshake transcript.' },
        { q: 'A user gets a certificate warning only on one site, and the certificate says "Issued to: *.other.example". What\'s wrong?', choices: ['Name mismatch: the cert doesn\'t cover the site name', 'The cert is expired', 'TLS 1.3 isn\'t supported', 'The user\'s clock is wrong'], answer: 0, explain: 'The certificate is valid, but for a different domain.' },
      ],
    },
  });
})();
