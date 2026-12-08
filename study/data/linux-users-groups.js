// study/data/linux-users-groups.js
// Users and groups: root and sudo, UIDs and GIDs, /etc/passwd, /etc/shadow, /etc/group, useradd,
// usermod, passwd, groups, id, su, who/w/last, service accounts. Learn mode is 'cards'.
// Practice: a file match, a command sort, a quiz and flashcards.
(function () {
  'use strict';

  const FILES = [
    { id: 'f1', term: '/etc/passwd', answer: 'Accounts: name, UID, GID, home, shell (no passwords)' },
    { id: 'f2', term: '/etc/shadow', answer: 'Password hashes and ageing, root-only' },
    { id: 'f3', term: '/etc/group', answer: 'Groups and their members' },
    { id: 'f4', term: '/etc/sudoers', answer: 'Who may run what with sudo (edit with visudo)' },
    { id: 'f5', term: '/etc/skel', answer: 'Template files copied into new home directories' },
    { id: 'f6', term: '/etc/login.defs', answer: 'Defaults for new accounts, like UID ranges' },
    { id: 'f7', term: '~/.bashrc', answer: 'A user\'s shell settings and aliases' },
    { id: 'f8', term: '/var/log/auth.log (or secure)', answer: 'Login and sudo records' },
  ];

  const WHICH = [
    { id: 'w1', text: 'Create a new account called alex with a home directory', answer: 'useradd' },
    { id: 'w2', text: 'Add a service account for a web app', answer: 'useradd' },
    { id: 'w3', text: 'Add sam to the docker group, keeping existing groups', answer: 'usermod' },
    { id: 'w4', text: 'Lock an account that is under investigation', answer: 'usermod' },
    { id: 'w5', text: 'Change sam\'s login shell to zsh', answer: 'usermod' },
    { id: 'w6', text: 'Set a new password for alex', answer: 'passwd' },
    { id: 'w7', text: 'Force a user to choose a new password at next login', answer: 'passwd' },
    { id: 'w8', text: 'Remove a departed employee\'s account and home directory', answer: 'userdel' },
    { id: 'w9', text: 'Delete an unused test account', answer: 'userdel' },
  ];

  StudyData.add({
    id: 'linux-users-groups',
    name: 'Users & Groups',

    terms: [
      { term: 'root', def: 'The superuser, UID 0: unrestricted control of the system.' },
      { term: 'sudo', def: 'Runs one command with another user\'s (usually root\'s) privileges, after checking /etc/sudoers. Logged.' },
      { term: 'su', def: 'Switch user: starts a shell as another user. su - loads their full login environment.' },
      { term: 'UID / GID', def: 'Numeric user and group IDs. The kernel uses numbers, not names. Regular users usually start at 1000.' },
      { term: 'Primary group', def: 'The group a user\'s new files belong to by default.' },
      { term: 'Supplementary groups', def: 'Extra groups a user belongs to, granting extra access (such as sudo or docker).' },
      { term: '/etc/passwd', def: 'One line per account: name:x:UID:GID:comment:home:shell. Readable by everyone.' },
      { term: '/etc/shadow', def: 'Password hashes and ageing information, readable only by root.' },
      { term: 'Service account', def: 'An account for a program (www-data, mysql), often with a nologin shell.' },
      { term: 'useradd / adduser', def: 'Create accounts. adduser is a friendlier interactive script on Debian.' },
      { term: 'usermod', def: 'Change an account: groups (-aG), shell (-s), lock (-L), home (-d).' },
      { term: 'visudo', def: 'Edits /etc/sudoers safely, checking the syntax before saving.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Every process runs as a user, and every file belongs to a user and a group. Pick a card, or press Play.',
      groups: [
        { id: 'who', label: 'Who\'s who' },
        { id: 'files', label: 'Where accounts live' },
        { id: 'manage', label: 'Managing accounts' },
        { id: 'priv', label: 'Becoming root' },
      ],
      cards: [
        { id: 'root', group: 'who', title: 'root', summary: 'UID 0: can do anything.', text: 'Permissions don\'t restrict root. That\'s why you log in as a normal user and use **sudo** for the few commands that need it (**least privilege**).' },
        { id: 'ids', group: 'who', title: 'UIDs & GIDs', summary: 'Names are for people; numbers are for the kernel.', code: { cmd: 'id sam', out: 'uid=1000(sam) gid=1000(sam) groups=1000(sam),27(sudo),998(docker)' }, facts: { '0': 'root', '1–999': 'System and service accounts', '1000+': 'Regular users (on most distros)' } },
        { id: 'groups', group: 'who', title: 'Groups', summary: 'Grant access to many users at once.', text: 'Each user has a **primary group** and any number of **supplementary groups**. Membership of `sudo` (Debian) or `wheel` (Red Hat) usually allows sudo.', code: { cmd: 'groups', out: 'sam sudo docker' } },
        { id: 'svc', group: 'who', title: 'Service accounts', summary: 'Programs get their own users.', text: 'A web server running as `www-data` can only damage what `www-data` can write. Their shell is often `/usr/sbin/nologin`, so nobody can log in as them.' },
        { id: 'passwd', group: 'files', title: '/etc/passwd', summary: 'One line per account.', code: { cmd: 'grep sam /etc/passwd', out: 'sam:x:1000:1000:Sam Lee:/home/sam:/bin/bash' }, facts: { Fields: 'name : x (password in shadow) : UID : GID : comment : home : shell' } },
        { id: 'shadow', group: 'files', title: '/etc/shadow', summary: 'The password hashes, root-only.', code: { cmd: 'sudo grep sam /etc/shadow', out: 'sam:$y$j9T$Q1…:20065:0:99999:7:::' }, text: 'Hashes are salted ($y$ is yescrypt, $6$ SHA-512). A `!` or `*` in the hash field means the password is locked or unusable.' },
        { id: 'groupfile', group: 'files', title: '/etc/group', summary: 'Groups and members.', code: { cmd: 'grep docker /etc/group', out: 'docker:x:998:sam,alex' } },
        { id: 'add', group: 'manage', title: 'Creating accounts', summary: 'useradd (or adduser).', code: { cmd: 'sudo useradd -m -s /bin/bash -c "Alex Kim" alex && sudo passwd alex', out: 'New password:\nRetype new password:\npasswd: password updated successfully' }, facts: { '-m': 'Create the home directory', '-s': 'Login shell', '-G': 'Supplementary groups', '-c': 'Comment (full name)' } },
        { id: 'mod', group: 'manage', title: 'Changing accounts', summary: 'usermod and passwd.', facts: { 'usermod -aG docker sam': 'Add to a group (-a keeps the others!)', 'usermod -L / -U': 'Lock / unlock', 'passwd -e alex': 'Expire: must change at next login', 'chage -l alex': 'Show password ageing', 'userdel -r alex': 'Delete with home directory' }, warn: '`usermod -G docker sam` without `-a` REPLACES all of sam\'s supplementary groups, which can lock them out of sudo.' },
        { id: 'whoami', group: 'manage', title: 'Who is logged in?', summary: 'whoami, who, w, last.', facts: { whoami: 'Your current user', who: 'Who is logged in', w: 'Who, and what they are running', last: 'Recent logins (from /var/log/wtmp)', lastb: 'Failed logins' } },
        { id: 'sudo', group: 'priv', title: 'sudo', summary: 'One command as root, with your own password.', code: { cmd: 'sudo apt update', out: '[sudo] password for sam:' }, text: 'Rules live in **/etc/sudoers** (edit with `visudo`) and /etc/sudoers.d/. Every use is logged, so admins are accountable. `sudo -l` lists what you may run.' },
        { id: 'su', group: 'priv', title: 'su', summary: 'Become another user entirely.', text: '`su -` becomes root with root\'s environment, using **root\'s** password. `sudo -i` gives a root shell using **your** password. Many distros disable root\'s password so only sudo works.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'which', label: 'Which command?', type: 'sort', intro: 'useradd, usermod, passwd or userdel? 8 rounds.' },
        { id: 'files', label: 'Files', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WHICH,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['useradd', 'usermod', 'passwd', 'userdel'],
        question: 'Which command?', noun: 'tasks',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ useradd: 'useradd creates accounts.', usermod: 'usermod changes an existing account.', passwd: 'passwd sets or expires passwords.', userdel: 'userdel removes accounts (-r also removes the home directory).' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'files', label: 'File → Holds', items: FILES, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'What is root\'s UID?', choices: ['0', '1', '1000', '65535'], answer: 0, explain: 'UID 0 is the superuser.' },
        { q: 'Which file stores password hashes?', choices: ['/etc/shadow', '/etc/passwd', '/etc/group', '/etc/sudoers'], answer: 0, explain: 'Readable only by root.' },
        { q: 'Why does /etc/passwd show "x" in the password field?', choices: ['The hash is stored in /etc/shadow', 'The password is "x"', 'The account is locked', 'There is no password'], answer: 0, explain: 'passwd must be world-readable, so hashes moved to shadow.' },
        { q: 'Which command adds sam to the docker group without removing other groups?', choices: ['usermod -aG docker sam', 'usermod -G docker sam', 'groupadd sam docker', 'useradd -G docker sam'], answer: 0, explain: 'Without -a, -G replaces the group list.' },
        { q: 'Which command runs a single command as root?', choices: ['sudo', 'su', 'root', 'chroot'], answer: 0, explain: 'su switches to another user\'s shell.' },
        { q: 'Which file controls who may use sudo?', choices: ['/etc/sudoers', '/etc/shadow', '/etc/passwd', '/etc/group only'], answer: 0, explain: 'Plus files in /etc/sudoers.d/.' },
        { q: 'Which command should be used to edit /etc/sudoers?', choices: ['visudo', 'nano /etc/sudoers', 'sudoedit -s', 'vi -s'], answer: 0, explain: 'It checks syntax so a typo can\'t break sudo.' },
        { q: 'Which command shows your UID, GID and groups?', choices: ['id', 'whoami', 'who', 'groups -u'], answer: 0, explain: 'whoami only prints the name.' },
        { q: 'Which command creates a user with a home directory?', choices: ['useradd -m alex', 'useradd alex -h', 'mkdir /home/alex', 'adduser -n alex'], answer: 0, explain: '-m makes the home directory.' },
        { q: 'Which command deletes a user and their home directory?', choices: ['userdel -r alex', 'userdel alex', 'rm -r /home/alex', 'usermod -d alex'], answer: 0, explain: '-r removes the home directory and mail spool.' },
        { q: 'Which command locks an account?', choices: ['usermod -L alex (or passwd -l)', 'userdel alex', 'chmod 000 /home/alex', 'kill alex'], answer: 0, explain: 'It disables password login.' },
        { q: 'Which command forces a user to change their password at next login?', choices: ['passwd -e alex', 'passwd -l alex', 'usermod -p alex', 'chage -l alex'], answer: 0, explain: 'chage -d 0 also works.' },
        { q: 'Which command lists who is logged in and what they are doing?', choices: ['w', 'whoami', 'last', 'id'], answer: 0, explain: 'who shows just who.' },
        { q: 'Which command shows recent logins?', choices: ['last', 'w', 'who', 'history'], answer: 0, explain: 'Read from /var/log/wtmp.' },
        { q: 'On Debian and Ubuntu, which group grants sudo rights by default?', choices: ['sudo', 'wheel', 'admin', 'root'], answer: 0, explain: 'Red Hat family uses wheel.' },
        { q: 'On RHEL and Fedora, which group grants sudo rights by default?', choices: ['wheel', 'sudo', 'staff', 'adm'], answer: 0, explain: 'Debian family uses sudo.' },
        { q: 'What is the difference between "su -" and "sudo -i"?', choices: ['su - needs root\'s password; sudo -i needs your own', 'They need the same password', 'sudo -i doesn\'t give root', 'su - is logged and sudo isn\'t'], answer: 0, explain: 'sudo also logs each use.' },
        { q: 'A service account has /usr/sbin/nologin as its shell. Why?', choices: ['So nobody can log in interactively as it', 'To speed it up', 'It has no files', 'To give it root'], answer: 0, explain: 'The program still runs as that user.' },
        { q: 'What UID range do regular users usually get on modern distros?', choices: ['1000 and up', '0–99', '100–499 only', 'Negative numbers'], answer: 0, explain: 'Lower UIDs are system accounts.' },
        { q: 'Where are default files for new home directories kept?', choices: ['/etc/skel', '/etc/default', '/home/template', '/usr/share/home'], answer: 0, explain: 'Copied in by useradd -m.' },
        { q: 'Which command lists the groups you belong to?', choices: ['groups', 'id -n', 'getent', 'grouplist'], answer: 0, explain: 'id also shows them with numbers.' },
        { q: 'Which command lists what you\'re allowed to run with sudo?', choices: ['sudo -l', 'sudo -a', 'visudo -l', 'sudo --rules'], answer: 0, explain: 'It reads the sudoers rules for your user.' },
        { q: 'Which log records sudo use on Debian/Ubuntu?', choices: ['/var/log/auth.log', '/var/log/sudo', '/var/log/kern.log', '/etc/sudoers.log'], answer: 0, explain: 'RHEL uses /var/log/secure.' },
        { q: 'Which command creates a new group called devs?', choices: ['groupadd devs', 'useradd -g devs', 'addgroup -u devs', 'newgrp devs'], answer: 0, explain: 'newgrp switches your current group.' },
        { q: 'Why log in as a normal user and use sudo rather than logging in as root?', choices: ['Least privilege, fewer accidents, and an audit trail', 'root can\'t use SSH', 'sudo is faster', 'Normal users have more rights'], answer: 0, explain: 'Mistakes and malware run with fewer rights.' },
        { q: 'Which command changes a user\'s login shell?', choices: ['usermod -s /bin/zsh sam (or chsh)', 'passwd -s', 'useradd -s sam', 'shell sam zsh'], answer: 0, explain: 'chsh lets users change their own.' },
        { q: 'What does $6$ at the start of a shadow hash indicate?', choices: ['SHA-512 crypt', 'MD5', 'No password', 'A locked account'], answer: 0, explain: '$1$ is MD5; $y$ yescrypt.' },
        { q: 'Which command shows password ageing information for a user?', choices: ['chage -l alex', 'passwd -a alex', 'id -p alex', 'age alex'], answer: 0, explain: 'Last change, expiry and warning days.' },
      ],
    },
  });
})();
