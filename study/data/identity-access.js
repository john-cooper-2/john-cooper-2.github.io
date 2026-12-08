// study/data/identity-access.js
// Identity and access management: MFA, passwords and passwordless, SSO and federation (SAML, OAuth,
// OpenID Connect, Kerberos, LDAP), access control models, PAM, and provisioning. Learn mode is 'cards'.
// Practice: a factor sort, an access-model sort, a protocol match, a quiz and flashcards.
(function () {
  'use strict';

  const FACTORS = [
    { id: 'f1', text: 'A password', answer: 'Know' },
    { id: 'f2', text: 'A PIN', answer: 'Know' },
    { id: 'f3', text: 'Answers to security questions', answer: 'Know' },
    { id: 'f4', text: 'A code from an authenticator app', answer: 'Have' },
    { id: 'f5', text: 'A smart card', answer: 'Have' },
    { id: 'f6', text: 'A FIDO2 hardware security key', answer: 'Have' },
    { id: 'f7', text: 'A fingerprint', answer: 'Are' },
    { id: 'f8', text: 'Face recognition', answer: 'Are' },
    { id: 'f9', text: 'An iris scan', answer: 'Are' },
    { id: 'f10', text: 'Logging in only from the office\'s IP range', answer: 'Somewhere' },
    { id: 'f11', text: 'GPS location of the phone', answer: 'Somewhere' },
  ];

  const MODELS = {
    items: [
      { id: 'm1', text: 'Users get permissions from their job role, like "Nurse"', answer: 'RBAC' },
      { id: 'm2', text: 'New accountants are added to the Accounts group and get its access', answer: 'RBAC' },
      { id: 'm3', text: 'The file\'s owner decides who else can open it', answer: 'DAC' },
      { id: 'm4', text: 'Windows NTFS permissions set by the file owner', answer: 'DAC' },
      { id: 'm5', text: 'Labels like Secret and Top Secret, set by policy; users can\'t change them', answer: 'MAC' },
      { id: 'm6', text: 'Military clearance levels', answer: 'MAC' },
      { id: 'm7', text: 'Access allowed if department = Finance AND device is managed AND time is 9 to 5', answer: 'ABAC' },
      { id: 'm8', text: 'Decisions based on many attributes of user, resource and context', answer: 'ABAC' },
    ],
    rounds: 8, mix: 'even',
    options: ['RBAC', 'DAC', 'MAC', 'ABAC'],
    question: 'Which access control model?', noun: 'scenarios',
    name: (r) => r.text, answer: (r) => r.answer,
    explain: (r) => ({ RBAC: 'Role-based: permissions follow job roles or groups.', DAC: 'Discretionary: the owner decides.', MAC: 'Mandatory: labels and clearances set by the system.', ABAC: 'Attribute-based: rules over many attributes.' })[r.answer],
  };

  const PROTOCOLS = [
    { id: 'p1', term: 'SAML', answer: 'XML assertions for web single sign-on between organisations' },
    { id: 'p2', term: 'OAuth 2.0', answer: 'Lets an app act for you without your password (authorization)' },
    { id: 'p3', term: 'OpenID Connect', answer: 'Identity layer on OAuth: "Sign in with…" (authentication)' },
    { id: 'p4', term: 'Kerberos', answer: 'Ticket-based login inside Windows domains, port 88' },
    { id: 'p5', term: 'LDAP', answer: 'Queries a directory of users and groups, port 389 (636 LDAPS)' },
    { id: 'p6', term: 'RADIUS', answer: 'Central AAA for Wi-Fi and VPNs, UDP 1812/1813' },
    { id: 'p7', term: 'TACACS+', answer: 'Cisco AAA for device admin, TCP 49, encrypts everything' },
    { id: 'p8', term: '802.1X', answer: 'Port-based network access control using EAP' },
  ];

  StudyData.add({
    id: 'identity-access',
    name: 'Identity & Access Management',

    terms: [
      { term: 'MFA', def: 'Multifactor authentication: two or more factors of different types.' },
      { term: 'Passwordless', def: 'Logging in with a device-bound key or biometric (FIDO2, passkeys, Windows Hello) instead of a password.' },
      { term: 'SSO', def: 'Single sign-on: authenticate once, reach many applications.' },
      { term: 'Federation', def: 'Trusting another organisation\'s identity provider, so its users can sign in to your services.' },
      { term: 'Identity provider (IdP)', def: 'The system that authenticates users and vouches for them to applications (service providers).' },
      { term: 'Provisioning / deprovisioning', def: 'Creating accounts and access when someone joins; removing them promptly when they leave.' },
      { term: 'PAM', def: 'Privileged access management: vaults, just-in-time and audited access for admin accounts.' },
      { term: 'Just-in-time permissions', def: 'Admin rights granted only for a short task, then removed automatically.' },
      { term: 'Password vaulting', def: 'Storing shared admin credentials in a vault that checks them out and rotates them.' },
      { term: 'Ephemeral credentials', def: 'Short-lived credentials issued for one session or task.' },
      { term: 'Attestation', def: 'Proof that a device or authenticator is genuine and in a known state.' },
      { term: 'Time-of-day restrictions', def: 'Allowing logins only during set hours.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Who are you, and what may you do? Pick a card, or press Play.',
      groups: [
        { id: 'authn', label: 'Proving who you are' },
        { id: 'sso', label: 'Signing in once' },
        { id: 'authz', label: 'Deciding what you may do' },
        { id: 'life', label: 'Managing accounts' },
      ],
      cards: [
        { id: 'mfa', group: 'authn', title: 'Multifactor authentication', summary: 'Factors of different types: know, have, are, somewhere.', text: 'MFA stops most password attacks. Methods from weakest to strongest: **SMS codes** (SIM swapping), **push notifications** (MFA fatigue), **authenticator app codes**, **hardware keys** (FIDO2, phishing-resistant).' },
        { id: 'pw', group: 'authn', title: 'Password policy', summary: 'Length beats complexity; never reuse.', facts: { Good: 'Long passphrases, a password manager, blocking known-breached passwords', Settings: 'Length, complexity, reuse history, age, lockout' }, text: 'Current guidance (NIST) favours length and breach checks over forced frequent changes.' },
        { id: 'pwless', group: 'authn', title: 'Passwordless', summary: 'A key pair on your device replaces the password.', text: 'With FIDO2 / passkeys the private key never leaves the device, and the login is tied to the real site\'s domain, so phishing pages get nothing usable.' },
        { id: 'bio', group: 'authn', title: 'Biometrics', summary: 'Something you are: fingerprint, face, iris, voice.', facts: { FAR: 'False acceptance rate: impostors let in (worst for security)', FRR: 'False rejection rate: real users refused', CER: 'Crossover error rate: where FAR = FRR; lower is better' } },
        { id: 'sso', group: 'sso', title: 'Single sign-on', summary: 'One login, many apps.', text: 'Fewer passwords and one place to enforce MFA and disable accounts. The trade-off: the IdP becomes a high-value target.' },
        { id: 'saml', group: 'sso', title: 'SAML', summary: 'XML-based SSO for web apps, common in enterprises.', text: 'The **IdP** authenticates the user and sends a signed **assertion** to the **service provider**, which trusts it.' },
        { id: 'oauth', group: 'sso', title: 'OAuth & OpenID Connect', summary: 'OAuth authorizes apps; OIDC adds authentication.', text: '**OAuth 2.0** gives an app a token to access your data ("allow this app to read your calendar") without your password. **OpenID Connect** builds on it to say who you are: "Sign in with Google".' },
        { id: 'dir', group: 'sso', title: 'Directories: LDAP & Kerberos', summary: 'Where accounts live, and how domain logins work.', facts: { LDAP: 'TCP 389, LDAPS 636: query users and groups', Kerberos: 'TCP/UDP 88: tickets from the domain controller\'s KDC', 'Active Directory': 'Microsoft\'s directory, using both' } },
        { id: 'models', group: 'authz', title: 'Access control models', summary: 'RBAC, ABAC, DAC, MAC and rule-based.', facts: { RBAC: 'By role or group', ABAC: 'By attributes and context', DAC: 'Owner decides', MAC: 'Labels and clearances', 'Rule-based': 'Fixed rules for everyone, like firewall ACLs or time-of-day limits' } },
        { id: 'pam', group: 'authz', title: 'Privileged access', summary: 'Admin accounts get extra protection.', text: 'Use **separate admin accounts**, **just-in-time** elevation, a **password vault** that rotates shared credentials, and **ephemeral credentials**. Every privileged session is recorded.' },
        { id: 'prov', group: 'life', title: 'Joiners, movers, leavers', summary: 'Access must follow people through the organisation.', text: '**Provision** on day one with role-based access; **adjust** when people change jobs; **deprovision** immediately when they leave. Forgotten accounts are a classic way in.' },
        { id: 'interop', group: 'life', title: 'Interoperability & attestation', summary: 'Making identity work across systems, and trusting the device.', text: 'Standards (SAML, OIDC, SCIM for provisioning) let identity systems talk. **Attestation** proves an authenticator or device is genuine before it\'s trusted.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'factors', label: 'Which factor?', type: 'sort', intro: 'Something you know, have, are, or somewhere you are? 8 rounds.' },
        { id: 'models', label: 'Access models', type: 'sort', source: 'models', intro: 'Which access control model is it? 8 rounds.' },
        { id: 'protocols', label: 'Protocols', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: FACTORS,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Know', 'Have', 'Are', 'Somewhere'],
        question: 'Which factor type?', noun: 'factors',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Know: 'Something you know.', Have: 'Something you have.', Are: 'Something you are (biometric).', Somewhere: 'Somewhere you are (location).' })[r.answer],
      },
      models: MODELS,
      match: { roundSize: [6, 8], modes: [{ id: 'iam-protocols', label: 'Protocol → What it does', items: PROTOCOLS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which is the most phishing-resistant MFA method?', choices: ['FIDO2 hardware security key', 'SMS code', 'Email code', 'Security questions'], answer: 0, explain: 'FIDO2 binds the login to the real site\'s domain.' },
        { q: 'A user is flooded with push prompts until they approve one. What attack is this?', choices: ['MFA fatigue', 'SIM swapping', 'Pass the hash', 'Credential stuffing'], answer: 0, explain: 'Number matching and rate limits help.' },
        { q: 'Which access model assigns permissions through job roles?', choices: ['RBAC', 'MAC', 'DAC', 'ABAC'], answer: 0, explain: 'Role-based access control.' },
        { q: 'Which model uses security labels such as Secret and Top Secret?', choices: ['MAC', 'DAC', 'RBAC', 'Rule-based'], answer: 0, explain: 'Mandatory access control, enforced by the system.' },
        { q: 'A "Sign in with Google" button on a third-party site most likely uses…', choices: ['OpenID Connect', 'Kerberos', 'RADIUS', 'TACACS+'], answer: 0, explain: 'OIDC is the authentication layer on OAuth 2.0.' },
        { q: 'An app asks permission to read your calendar without learning your password. Which protocol is this?', choices: ['OAuth 2.0', 'SAML', 'LDAP', 'Kerberos'], answer: 0, explain: 'OAuth is for delegated authorization.' },
        { q: 'Which protocol provides ticket-based authentication in Active Directory?', choices: ['Kerberos', 'RADIUS', 'SAML', 'OAuth'], answer: 0, explain: 'The KDC issues ticket-granting tickets.' },
        { q: 'Which biometric measure is the point where false acceptance equals false rejection?', choices: ['Crossover error rate', 'False acceptance rate', 'False rejection rate', 'Enrolment rate'], answer: 0, explain: 'A lower CER means a more accurate system.' },
        { q: 'Which biometric error is worse for security?', choices: ['False acceptance', 'False rejection', 'Crossover', 'Enrolment failure'], answer: 0, explain: 'It lets an impostor in.' },
        { q: 'An employee left a month ago and their account still works. Which process failed?', choices: ['Deprovisioning', 'Provisioning', 'Attestation', 'Federation'], answer: 0, explain: 'Accounts must be disabled when people leave.' },
        { q: 'Admins receive elevated rights only for an approved task, removed automatically after an hour. What is this?', choices: ['Just-in-time permissions', 'Privilege creep', 'Role-based access', 'Password vaulting'], answer: 0, explain: 'JIT access limits standing privileges.' },
        { q: 'Two companies let each other\'s staff sign in to shared apps with their own accounts. What is this?', choices: ['Federation', 'Provisioning', 'Key escrow', 'Least privilege'], answer: 0, explain: 'Federated identity trusts the partner\'s IdP.' },
        { q: 'Which uses XML assertions for web single sign-on?', choices: ['SAML', 'OAuth', 'LDAP', 'RADIUS'], answer: 0, explain: 'The IdP sends signed XML assertions.' },
        { q: 'Which port does LDAPS use?', choices: ['636', '389', '88', '1812'], answer: 0, explain: 'LDAP is 389; LDAP over TLS is 636.' },
        { q: 'A password and a security question answer together are…', choices: ['Single-factor authentication', 'Two-factor authentication', 'Biometric authentication', 'Passwordless'], answer: 0, explain: 'Both are something you know.' },
        { q: 'Which AAA protocol encrypts the entire payload and separates authentication from authorization?', choices: ['TACACS+', 'RADIUS', 'LDAP', 'Kerberos'], answer: 0, explain: 'RADIUS encrypts only the password.' },
        { q: 'Shared admin passwords are checked out from a vault and changed after each use. What is this?', choices: ['Password vaulting', 'Key escrow', 'SSO', 'Federation'], answer: 0, explain: 'A PAM feature that keeps shared credentials unknown and rotated.' },
        { q: 'Which access control model would allow access based on department, device compliance and time together?', choices: ['ABAC', 'RBAC', 'DAC', 'MAC'], answer: 0, explain: 'Attribute-based control combines many attributes.' },
      ],
    },
  });
})();
