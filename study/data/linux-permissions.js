// study/data/linux-permissions.js
// Permissions and ownership: rwx for user, group and other, octal and symbolic chmod, chown/chgrp,
// directory permissions, umask, SUID, SGID, sticky bit, ACLs, and security pitfalls.
// Learn mode is 'cards'. Practice: an octal drill, a match, a quiz and flashcards.
(function () {
  'use strict';

  const MATCH = [
    { id: 'm1', term: '755', answer: 'rwxr-xr-x: owner full, others read and run' },
    { id: 'm2', term: '644', answer: 'rw-r--r--: owner writes, others read' },
    { id: 'm3', term: '600', answer: 'rw-------: owner only (private keys)' },
    { id: 'm4', term: '700', answer: 'rwx------: owner-only directory or script' },
    { id: 'm5', term: '777', answer: 'rwxrwxrwx: everyone can do everything (avoid)' },
    { id: 'm6', term: '640', answer: 'rw-r-----: owner writes, group reads, others nothing' },
    { id: 'm7', term: '4755', answer: 'SUID set: runs as the file\'s owner' },
    { id: 'm8', term: '1777', answer: 'Sticky bit: only owners delete their files (/tmp)' },
    { id: 'm9', term: '2775', answer: 'SGID directory: new files inherit the group' },
  ];

  // Generated octal ↔ symbolic questions.
  const bits = (d) => ['r', 'w', 'x'].map((c, i) => ((d >> (2 - i)) & 1 ? c : '-')).join('');
  const sym = (oct) => oct.split('').map((d) => bits(Number(d))).join('');
  const COMMON = ['755', '644', '600', '700', '750', '640', '775', '664', '711', '444', '555', '751', '754', '660'];
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  function drill() {
    return shuffle(COMMON).slice(0, 10).map((oct, i) => {
      const others = shuffle(COMMON.filter((o) => o !== oct)).slice(0, 3);
      if (i % 2) {
        return { q: `What is ${sym(oct)} in octal?`, choices: [oct, ...others], answer: 0, explain: `${sym(oct).match(/.../g).join(' ')} → ${oct.split('').map((d) => `${d}`).join(' ')} (r=4, w=2, x=1).` };
      }
      return { q: `What does chmod ${oct} give?`, choices: [sym(oct), ...others.map(sym)], answer: 0, explain: `Each digit is r(4) + w(2) + x(1) for owner, group, others: ${oct} → ${sym(oct)}.` };
    });
  }

  StudyData.add({
    id: 'linux-permissions',
    name: 'Permissions & Ownership',

    terms: [
      { term: 'r / w / x', def: 'Read, write, execute. Values 4, 2, 1 in octal.' },
      { term: 'User / group / other', def: 'The three classes permissions apply to: the owner, the owning group, everyone else.' },
      { term: 'chmod', def: 'Changes permissions, symbolically (u+x) or in octal (755).' },
      { term: 'chown', def: 'Changes a file\'s owner (and group, with owner:group). Root only.' },
      { term: 'chgrp', def: 'Changes a file\'s group.' },
      { term: 'umask', def: 'Bits removed from default permissions for new files. 022 gives files 644 and directories 755.' },
      { term: 'Directory x permission', def: 'Lets you enter the directory and reach files inside. r lets you list names.' },
      { term: 'SUID', def: 'Set user ID: an executable runs with its owner\'s privileges. Shown as s in the owner execute place.' },
      { term: 'SGID', def: 'Set group ID: runs with the file\'s group; on a directory, new files inherit its group.' },
      { term: 'Sticky bit', def: 'On a directory, only a file\'s owner (or root) can delete or rename it. Shown as t. /tmp uses it.' },
      { term: 'ACL', def: 'Access control list: extra per-user or per-group permissions beyond the basic three (setfacl, getfacl).' },
      { term: 'Least privilege', def: 'Give files and users only the access they need. 777 is almost never right.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Who may read, change or run each file is decided by nine bits and an owner. Pick a card, or press Play.',
      groups: [
        { id: 'read', label: 'Reading permissions' },
        { id: 'change', label: 'Changing them' },
        { id: 'special', label: 'Special bits' },
        { id: 'sec', label: 'Security' },
      ],
      cards: [
        { id: 'ls', group: 'read', title: 'Reading ls -l', summary: 'Type, then owner, group, other.', code: { cmd: 'ls -l deploy.sh', out: '-rwxr-x--- 1 sam devs 812 Dec 8 10:01 deploy.sh\n│└┬┘└┬┘└┬┘   └owner└group\n│ u   g   o\n└ type: - file, d directory, l link' }, text: 'sam can read, write and run it; members of devs can read and run it; everyone else has no access.' },
        { id: 'octal', group: 'read', title: 'Octal numbers', summary: 'r=4, w=2, x=1; add them up.', facts: { '7': 'rwx', '6': 'rw-', '5': 'r-x', '4': 'r--', '0': '---' }, text: '`755` = rwx r-x r-x. `640` = rw- r-- ---. One digit each for user, group, other.' },
        { id: 'dir', group: 'read', title: 'Permissions on directories', summary: 'r lists, w creates and deletes, x enters.', text: 'Without **x** you can\'t `cd` into a directory or open files in it, even if the files themselves allow it. **w** on a directory lets you delete files in it, whoever owns them (unless the sticky bit is set).' },
        { id: 'chmod', group: 'change', title: 'chmod', summary: 'Symbolic or octal.', code: { cmd: 'chmod u+x deploy.sh', out: '$ chmod go-w shared.txt    (remove write from group and other)\n$ chmod 640 secrets.conf\n$ chmod -R 750 /srv/app      (recursive)' }, facts: { Who: 'u user, g group, o other, a all', Op: '+ add, - remove, = set exactly' } },
        { id: 'chown', group: 'change', title: 'chown & chgrp', summary: 'Change who owns it.', code: { cmd: 'sudo chown www-data:www-data /var/www/site -R', out: '$ sudo chgrp devs report.txt' }, text: 'Only root can give a file to another user, so users can\'t dodge disk quotas or frame others.' },
        { id: 'umask', group: 'change', title: 'umask', summary: 'Default permissions for new files.', code: { cmd: 'umask', out: '0022' }, text: 'Files start from 666 and directories from 777; the umask bits are removed. 022 → files 644, directories 755. 077 → private (600 / 700).' },
        { id: 'suid', group: 'special', title: 'SUID', summary: 'Run as the file\'s owner.', code: { cmd: 'ls -l /usr/bin/passwd', out: '-rwsr-xr-x 1 root root 68208 /usr/bin/passwd' }, text: '`passwd` needs to write /etc/shadow, so it runs as root whoever starts it. Set with `chmod u+s` or a leading 4 (`4755`).' },
        { id: 'sgid', group: 'special', title: 'SGID', summary: 'Run as the group; or inherit the group.', text: 'On a shared directory (`chmod g+s` or `2775`), new files get the directory\'s group, so the whole team can work on them.' },
        { id: 'sticky', group: 'special', title: 'Sticky bit', summary: 'Only owners can delete in a shared directory.', code: { cmd: 'ls -ld /tmp', out: 'drwxrwxrwt 18 root root 4096 Dec 8 /tmp' }, text: 'Everyone can write in /tmp, but the **t** stops users deleting each other\'s files. Set with `chmod +t` or a leading 1.' },
        { id: 'acl', group: 'special', title: 'ACLs', summary: 'Permissions for specific extra users or groups.', code: { cmd: 'setfacl -m u:alex:r report.txt', out: '$ getfacl report.txt\nuser::rw-\nuser:alex:r--\ngroup::r--\nother::---' }, text: 'A `+` at the end of the ls -l permissions means an ACL is set.' },
        { id: 'risk', group: 'sec', title: 'Permission pitfalls', summary: 'The mistakes attackers look for.', facts: { '777 / world-writable': 'Anyone can change or replace the file', 'SUID root binaries': 'A bug becomes root access (find / -perm -4000)', 'Readable private keys': 'SSH refuses keys that aren\'t 600', 'Writable scripts run by root': 'Edit the script, gain root' }, text: 'This is how [privilege escalation](#application-attacks) often works on Linux.' },
        { id: 'find', group: 'sec', title: 'Auditing permissions', summary: 'Find risky files.', code: { cmd: 'sudo find / -perm -4000 -type f 2>/dev/null', out: '/usr/bin/passwd\n/usr/bin/sudo\n/usr/bin/su\n…' }, text: '`find / -perm -0002 -type f` lists world-writable files.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'drill', label: 'Octal drill', type: 'quiz', source: 'drill', intro: 'Fresh conversions between octal and rwx every time.' },
        { id: 'match', label: 'Common modes', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      drill,
      match: { roundSize: [6, 8], modes: [{ id: 'modes', label: 'Mode → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'What does chmod 755 give?', choices: ['rwxr-xr-x', 'rw-r--r--', 'rwxrwxrwx', 'rwx------'], answer: 0, explain: '7 = rwx, 5 = r-x.' },
        { q: 'What does chmod 644 give?', choices: ['rw-r--r--', 'rwxr--r--', 'rw-rw-r--', 'r--r--r--'], answer: 0, explain: '6 = rw-, 4 = r--.' },
        { q: 'What is rw------- in octal?', choices: ['600', '700', '644', '400'], answer: 0, explain: 'Owner read and write only.' },
        { q: 'Which permission number should an SSH private key have?', choices: ['600', '644', '755', '777'], answer: 0, explain: 'SSH refuses keys others can read.' },
        { q: 'Which command makes a script executable for its owner?', choices: ['chmod u+x script.sh', 'chmod 644 script.sh', 'chown +x script.sh', 'exec script.sh'], answer: 0, explain: 'Add execute for the user.' },
        { q: 'Which command removes write permission from group and others?', choices: ['chmod go-w file', 'chmod u-w file', 'chmod a+w file', 'chown -w file'], answer: 0, explain: 'g and o, minus w.' },
        { q: 'Which command changes a file\'s owner to alex and group to devs?', choices: ['chown alex:devs file', 'chmod alex:devs file', 'chgrp alex devs file', 'usermod -o alex file'], answer: 0, explain: 'owner:group.' },
        { q: 'What does x permission on a directory allow?', choices: ['Entering it and accessing files inside', 'Listing file names', 'Running every file in it', 'Deleting it'], answer: 0, explain: 'r lists names; x lets you in.' },
        { q: 'A user has w on a directory but not on a file inside it. Can they delete the file (no sticky bit)?', choices: ['Yes: deleting changes the directory, not the file', 'No', 'Only if they own it', 'Only root can delete files'], answer: 0, explain: 'The sticky bit prevents this.' },
        { q: 'With umask 022, what permissions does a new file get?', choices: ['644', '755', '666', '600'], answer: 0, explain: '666 minus 022.' },
        { q: 'With umask 022, what permissions does a new directory get?', choices: ['755', '644', '777', '700'], answer: 0, explain: '777 minus 022.' },
        { q: 'What does the SUID bit do on an executable?', choices: ['It runs with the file owner\'s privileges', 'It runs only for the owner', 'It can\'t be deleted', 'It runs at boot'], answer: 0, explain: 'passwd uses it to update /etc/shadow.' },
        { q: 'How does SUID appear in ls -l?', choices: ['s in the owner\'s execute position', 't in the other execute position', 'A + after the permissions', 'S in the group position always'], answer: 0, explain: '-rwsr-xr-x.' },
        { q: 'Which special bit stops users deleting each other\'s files in /tmp?', choices: ['Sticky bit', 'SUID', 'SGID', 'Immutable bit'], answer: 0, explain: 'drwxrwxrwt.' },
        { q: 'A shared project directory should give new files the directory\'s group. What should be set?', choices: ['SGID on the directory', 'SUID on the directory', 'Sticky bit', '777'], answer: 0, explain: 'chmod g+s dir.' },
        { q: 'What does chmod 4755 set?', choices: ['SUID plus rwxr-xr-x', 'Sticky bit plus 755', 'SGID plus 755', 'Four copies of 755'], answer: 0, explain: '4 = SUID, 2 = SGID, 1 = sticky.' },
        { q: 'Why are SUID-root programs a security concern?', choices: ['A bug in them can give an attacker root', 'They use more memory', 'They can\'t be patched', 'They disable logging'], answer: 0, explain: 'Audit them with find -perm -4000.' },
        { q: 'Which command finds SUID files?', choices: ['find / -perm -4000', 'ls -suid /', 'grep suid /etc', 'chmod -l 4000'], answer: 0, explain: 'Add -type f and 2>/dev/null to tidy the output.' },
        { q: 'Why is chmod 777 a bad fix for "permission denied"?', choices: ['Anyone can then change or replace the file', 'It deletes the file', 'It makes the file root-only', 'It breaks the file system'], answer: 0, explain: 'Fix ownership or add a group instead.' },
        { q: 'Which command gives one extra user read access without changing the group?', choices: ['setfacl -m u:alex:r file', 'chmod o+r file', 'chown alex file', 'chgrp alex file'], answer: 0, explain: 'ACLs grant per-user access.' },
        { q: 'What does a + at the end of the ls -l permission string mean?', choices: ['An ACL is set', 'The file is SUID', 'The file is hidden', 'The file is a link'], answer: 0, explain: 'Use getfacl to see it.' },
        { q: 'Who can change a file\'s owner with chown?', choices: ['Only root', 'The file\'s owner', 'Anyone in the group', 'Anyone'], answer: 0, explain: 'Users can\'t give files away.' },
        { q: 'What is r-x in octal?', choices: ['5', '3', '6', '4'], answer: 0, explain: '4 + 1.' },
        { q: 'What do the first characters "d" and "l" mean in ls -l?', choices: ['Directory and symbolic link', 'Deleted and locked', 'Device and library', 'Disk and log'], answer: 0, explain: '- is a regular file.' },
        { q: 'Which command applies 750 to a directory and everything inside it?', choices: ['chmod -R 750 dir', 'chmod 750 dir/*', 'chmod +R 750 dir', 'chown -R 750 dir'], answer: 0, explain: '-R is recursive.' },
        { q: 'Which umask makes new files private to their owner?', choices: ['077', '022', '000', '777'], answer: 0, explain: 'Files 600, directories 700.' },
        { q: 'Which command changes only a file\'s group?', choices: ['chgrp', 'chmod g', 'groupmod', 'newgrp'], answer: 0, explain: 'Or chown :group file.' },
        { q: 'Root runs a backup script every night. A normal user can edit the script. What is the risk?', choices: ['The user can add commands that run as root', 'The backup will be slower', 'None', 'The script will be deleted'], answer: 0, explain: 'Scripts run by root must be writable only by root.' },
      ],
    },
  });
})();
