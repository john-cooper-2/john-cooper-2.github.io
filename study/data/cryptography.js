// study/data/cryptography.js
// Cryptography for Security+: symmetric and asymmetric encryption, hashing, salting, signatures,
// key exchange, data states, obfuscation and blockchain. Learn mode is 'cards'.
// Practice: an algorithm sort, a match of uses, a quiz and flashcards.
(function () {
  'use strict';

  const ALGOS = [
    { id: 'a1', text: 'AES', answer: 'Symmetric' },
    { id: 'a2', text: '3DES (retired)', answer: 'Symmetric' },
    { id: 'a3', text: 'ChaCha20', answer: 'Symmetric' },
    { id: 'a4', text: 'RSA', answer: 'Asymmetric' },
    { id: 'a5', text: 'Elliptic curve cryptography (ECC)', answer: 'Asymmetric' },
    { id: 'a6', text: 'Diffie-Hellman', answer: 'Asymmetric' },
    { id: 'a7', text: 'DSA / ECDSA signatures', answer: 'Asymmetric' },
    { id: 'a8', text: 'SHA-256', answer: 'Hashing' },
    { id: 'a9', text: 'MD5 (broken for security)', answer: 'Hashing' },
    { id: 'a10', text: 'HMAC', answer: 'Hashing' },
    { id: 'a11', text: 'bcrypt / PBKDF2 (password hashing)', answer: 'Hashing' },
  ];

  const USES = [
    { id: 'u1', term: 'Encrypt a hard drive', answer: 'Symmetric cipher such as AES (full-disk encryption)' },
    { id: 'u2', term: 'Prove an email came from Sam', answer: 'Sign with Sam\'s private key' },
    { id: 'u3', term: 'Send Sam a secret only Sam can read', answer: 'Encrypt with Sam\'s public key' },
    { id: 'u4', term: 'Check a download wasn\'t altered', answer: 'Compare its hash' },
    { id: 'u5', term: 'Store passwords safely', answer: 'Salted, slow hash (key stretching)' },
    { id: 'u6', term: 'Agree a key over an open network', answer: 'Diffie-Hellman key exchange' },
    { id: 'u7', term: 'Hide a message inside an image', answer: 'Steganography' },
    { id: 'u8', term: 'Replace card numbers with stand-in values', answer: 'Tokenization' },
    { id: 'u9', term: 'Show only the last 4 digits', answer: 'Data masking' },
  ];

  StudyData.add({
    id: 'cryptography',
    name: 'Cryptography',

    terms: [
      { term: 'Plaintext / ciphertext', def: 'Readable data before encryption / scrambled data after it.' },
      { term: 'Symmetric encryption', def: 'One shared secret key encrypts and decrypts. Fast; the problem is sharing the key. AES.' },
      { term: 'Asymmetric encryption', def: 'A key pair: what one key locks, only the other unlocks. Public key shared, private key kept. RSA, ECC.' },
      { term: 'Hash', def: 'A fixed-length, one-way fingerprint of data. Any change gives a completely different hash.' },
      { term: 'Collision', def: 'Two different inputs with the same hash. Practical collisions broke MD5 and SHA-1.' },
      { term: 'Salt', def: 'A random value added to each password before hashing, so identical passwords hash differently and rainbow tables fail.' },
      { term: 'Key stretching', def: 'Hashing many times (bcrypt, PBKDF2, Argon2) to make each password guess slow.' },
      { term: 'Digital signature', def: 'A hash encrypted with the sender\'s private key. Proves integrity, authenticity and non-repudiation.' },
      { term: 'Key length', def: 'Longer keys are harder to brute-force: AES-256 vs AES-128, RSA 2048+ bits.' },
      { term: 'Key escrow', def: 'A trusted third party holds a copy of keys so data can be recovered.' },
      { term: 'TPM / HSM', def: 'Trusted Platform Module: a chip in a PC that stores keys. Hardware Security Module: a dedicated, hardened device for keys at scale.' },
      { term: 'Secure enclave', def: 'An isolated area of a processor that protects keys and sensitive operations even from the OS.' },
      { term: 'Tokenization', def: 'Replacing sensitive data with a random token; the mapping lives in a secure vault.' },
      { term: 'Blockchain', def: 'A distributed ledger where each block includes the hash of the one before, so history can\'t be changed silently.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Cryptography gives you confidentiality, integrity and proof of who sent something. Pick a card, or press Play.',
      groups: [
        { id: 'enc', label: 'Encryption' },
        { id: 'hash', label: 'Hashing' },
        { id: 'use', label: 'Putting it together' },
        { id: 'keys', label: 'Keys and hardware' },
        { id: 'other', label: 'Hiding data other ways' },
      ],
      cards: [
        { id: 'sym', group: 'enc', title: 'Symmetric', summary: 'One shared key for both directions.', facts: { Algorithms: 'AES (128/192/256), ChaCha20; old: DES, 3DES, RC4', Strength: 'Fast, good for bulk data', Weakness: 'Key distribution: how do you share the key safely?' }, text: 'Used for disk encryption, VPN tunnels, and the data part of [TLS](#tls-ssl).' },
        { id: 'asym', group: 'enc', title: 'Asymmetric', summary: 'A public key and a private key that undo each other.', facts: { Algorithms: 'RSA, ECC, Diffie-Hellman, DSA', Strength: 'Solves key sharing; enables signatures', Weakness: 'Slow, so used for small things' }, text: ['Encrypt with someone\'s **public** key → only their **private** key decrypts: confidentiality.', 'Sign with your **private** key → anyone verifies with your **public** key: authenticity.'] },
        { id: 'ecc', group: 'enc', title: 'Elliptic curve (ECC)', summary: 'Asymmetric crypto with much smaller keys.', text: 'A 256-bit ECC key is about as strong as 3072-bit RSA, so it suits phones, IoT and smart cards with little power.' },
        { id: 'kex', group: 'enc', title: 'Key exchange', summary: 'Agreeing a symmetric key over an untrusted network.', text: '**Diffie-Hellman** lets two sides compute the same secret from public values. **Ephemeral** versions (DHE, ECDHE) make new keys per session: perfect forward secrecy. Out-of-band exchange (in person, on paper) also works.' },
        { id: 'hashing', group: 'hash', title: 'Hashing', summary: 'A one-way, fixed-length fingerprint.', facts: { Good: 'SHA-256, SHA-3', Broken: 'MD5, SHA-1 (collisions)' }, code: { cmd: 'sha256sum installer.iso', out: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  installer.iso' }, text: 'You can\'t "decrypt" a hash. Compare the published hash with your own to check **integrity**.' },
        { id: 'salt', group: 'hash', title: 'Salting & key stretching', summary: 'Making stolen password hashes hard to crack.', text: ['A **salt** is random and stored with the hash. Two users with "Summer2026!" get different hashes, and precomputed **rainbow tables** become useless.', '**Key stretching** (bcrypt, PBKDF2, Argon2) runs the hash thousands of times so each guess costs real time.'] },
        { id: 'hmac', group: 'hash', title: 'HMAC', summary: 'A hash mixed with a secret key.', text: 'Proves integrity **and** that the sender knew the key. Used inside TLS and IPsec, and to sign API requests.' },
        { id: 'sig', group: 'use', title: 'Digital signatures', summary: 'Hash the message, encrypt the hash with your private key.', text: 'The receiver decrypts the signature with your public key and compares it with their own hash of the message. A match proves **integrity**, **authenticity** and **non-repudiation**. It does not give confidentiality.' },
        { id: 'states', group: 'use', title: 'Data states', summary: 'At rest, in transit, in use.', facts: { 'At rest': 'Full-disk (BitLocker, FileVault), partition, file, volume, database, record-level encryption', 'In transit': 'TLS, IPsec, SSH, VPNs', 'In use': 'Hardest: in memory; secure enclaves help' } },
        { id: 'hybrid', group: 'use', title: 'Hybrid encryption', summary: 'Asymmetric to share a key, symmetric for the data.', text: 'TLS, PGP and S/MIME all work this way: the slow asymmetric step protects only a small random key.' },
        { id: 'tpm', group: 'keys', title: 'TPM, HSM & key management', summary: 'Hardware that protects keys.', facts: { TPM: 'Chip on the motherboard; stores BitLocker keys, measures boot integrity', HSM: 'Dedicated appliance or cloud service for many keys and fast crypto', 'Key management system': 'Creates, rotates, stores and revokes keys centrally' } },
        { id: 'len', group: 'keys', title: 'Key length & lifetime', summary: 'Longer keys resist brute force; old keys should be rotated.', text: 'AES-128 is still strong; AES-256 adds margin. RSA below 2048 bits is weak. Algorithms age, so plan for **crypto agility**, including post-quantum algorithms.' },
        { id: 'steg', group: 'other', title: 'Obfuscation', summary: 'Hiding data rather than encrypting it.', facts: { Steganography: 'Hiding data inside images, audio or other files', Tokenization: 'Swapping real values for random tokens (card payments)', Masking: 'Showing ****-****-****-1234' } },
        { id: 'chain', group: 'other', title: 'Blockchain & open ledgers', summary: 'A chain of blocks, each holding the previous block\'s hash.', text: 'Changing an old block changes its hash and breaks every block after it, so the shared ledger exposes tampering.' },
      ],
      notes: [{ title: 'Which key does what?', block: { type: 'table', caption: 'Public and private key uses', noun: 'uses', search: false, columns: [{ key: 'goal', label: 'Goal' }, { key: 'key', label: 'Key used by the sender' }, { key: 'rx', label: 'Key used by the receiver' }], rows: [{ id: 'conf', goal: 'Confidentiality', key: 'Receiver\'s public key', rx: 'Receiver\'s private key' }, { id: 'sig', goal: 'Signature', key: 'Sender\'s private key', rx: 'Sender\'s public key' }] } }],
      caveats: ['Encoding (Base64) is not encryption: anyone can reverse it.'],
    },

    practice: {
      tabs: [
        { id: 'algos', label: 'Which kind?', type: 'sort', intro: 'Symmetric, asymmetric or hashing? 8 rounds.' },
        { id: 'uses', label: 'Pick the tool', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: ALGOS,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Symmetric', 'Asymmetric', 'Hashing'],
        question: 'Which kind of algorithm?', noun: 'algorithms',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Symmetric: 'One shared key.', Asymmetric: 'A public/private key pair.', Hashing: 'A one-way fingerprint, no key to decrypt.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'uses', label: 'Job → Tool', items: USES, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Alice wants to send Bob a file only Bob can read. Which key does she encrypt it with?', choices: ['Bob\'s public key', 'Bob\'s private key', 'Alice\'s private key', 'Alice\'s public key'], answer: 0, explain: 'Only Bob\'s private key can decrypt it.' },
        { q: 'Which key signs a document?', choices: ['The sender\'s private key', 'The sender\'s public key', 'The receiver\'s public key', 'A shared session key'], answer: 0, explain: 'Anyone can verify with the sender\'s public key.' },
        { q: 'Which provides integrity but not confidentiality?', choices: ['Hashing', 'AES', 'RSA encryption', 'A VPN'], answer: 0, explain: 'A hash detects change but hides nothing.' },
        { q: 'Why add a salt before hashing passwords?', choices: ['To defeat rainbow tables and make identical passwords hash differently', 'To make the hash shorter', 'To allow decryption later', 'To encrypt the password'], answer: 0, explain: 'Each salt forces attackers to crack every hash separately.' },
        { q: 'Which algorithm is symmetric?', choices: ['AES', 'RSA', 'ECC', 'Diffie-Hellman'], answer: 0, explain: 'The rest are asymmetric.' },
        { q: 'Which hash algorithms are considered broken for security use?', choices: ['MD5 and SHA-1', 'SHA-256 and SHA-3', 'bcrypt and Argon2', 'HMAC-SHA256'], answer: 0, explain: 'Practical collisions exist for both.' },
        { q: 'Which technique makes each password guess slow by hashing thousands of times?', choices: ['Key stretching', 'Salting', 'Tokenization', 'Steganography'], answer: 0, explain: 'bcrypt, PBKDF2 and Argon2 are key-stretching functions.' },
        { q: 'A laptop chip stores the BitLocker key and checks the boot process. What is it?', choices: ['TPM', 'HSM', 'SED', 'UEFI'], answer: 0, explain: 'The Trusted Platform Module is built into the motherboard.' },
        { q: 'A bank needs a dedicated, tamper-resistant device to manage thousands of keys. What fits?', choices: ['HSM', 'TPM', 'USB drive', 'Key escrow'], answer: 0, explain: 'Hardware security modules are made for this.' },
        { q: 'A payment system swaps card numbers for random values stored in a vault. What is this?', choices: ['Tokenization', 'Masking', 'Hashing', 'Steganography'], answer: 0, explain: 'The token is meaningless if stolen.' },
        { q: 'Hiding a message inside the pixels of an image is…', choices: ['Steganography', 'Tokenization', 'Hashing', 'Key escrow'], answer: 0, explain: 'It hides the existence of the message.' },
        { q: 'Why does TLS use both asymmetric and symmetric encryption?', choices: ['Asymmetric safely shares a key; symmetric is fast for data', 'Symmetric is more secure', 'Asymmetric can\'t sign', 'Regulations require two'], answer: 0, explain: 'Hybrid encryption gets the best of both.' },
        { q: 'Which offers the same strength as RSA with much smaller keys?', choices: ['ECC', '3DES', 'MD5', 'Blowfish'], answer: 0, explain: 'Elliptic curve keys are far shorter for equal security.' },
        { q: 'Encrypting data stored in a database protects data in which state?', choices: ['At rest', 'In transit', 'In use', 'In process'], answer: 0, explain: 'Stored data is at rest; TLS protects it in transit.' },
        { q: 'What makes a blockchain tamper-evident?', choices: ['Each block includes the hash of the previous block', 'It is encrypted with AES', 'It uses a single central server', 'It has no hashes'], answer: 0, explain: 'Changing an old block breaks every later link.' },
        { q: 'What does perfect forward secrecy rely on?', choices: ['Ephemeral session keys from Diffie-Hellman', 'Very long RSA keys', 'Salting', 'Key escrow'], answer: 0, explain: 'Throwaway keys mean a later key theft can\'t decrypt old sessions.' },
        { q: 'A third party keeps copies of encryption keys so data can be recovered. What is this?', choices: ['Key escrow', 'Key stretching', 'Tokenization', 'Certificate pinning'], answer: 0, explain: 'Escrow allows recovery if keys are lost.' },
        { q: 'Which provides authentication and integrity with a shared secret key?', choices: ['HMAC', 'SHA-256 alone', 'RSA encryption', 'Base64'], answer: 0, explain: 'HMAC combines a key with a hash.' },
      ],
    },
  });
})();
