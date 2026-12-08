// study/data/linux-filesystem.js
// The Linux filesystem: the FHS directories, absolute and relative paths, navigation (pwd, cd, ls),
// hidden files, mounting, disks and filesystem types. Learn mode is 'cards'.
// Practice: a directory match, a path sort, a quiz and flashcards.
(function () {
  'use strict';

  const DIRS = [
    { id: 'd1', term: '/etc', answer: 'System-wide configuration files' },
    { id: 'd2', term: '/home', answer: 'Users\' personal directories' },
    { id: 'd3', term: '/root', answer: 'The root user\'s home directory' },
    { id: 'd4', term: '/var/log', answer: 'Log files' },
    { id: 'd5', term: '/tmp', answer: 'Temporary files, often cleared at boot' },
    { id: 'd6', term: '/bin, /usr/bin', answer: 'Commands for all users' },
    { id: 'd7', term: '/sbin, /usr/sbin', answer: 'System administration commands' },
    { id: 'd8', term: '/dev', answer: 'Device files like /dev/sda' },
    { id: 'd9', term: '/proc', answer: 'Virtual files about processes and the kernel' },
    { id: 'd10', term: '/boot', answer: 'Kernel and bootloader files' },
    { id: 'd11', term: '/mnt, /media', answer: 'Mount points for other filesystems and removable media' },
    { id: 'd12', term: '/opt', answer: 'Optional third-party software' },
  ];

  const PATHS = [
    { id: 'p1', text: '/home/sam/notes.txt', answer: 'Absolute' },
    { id: 'p2', text: '/etc/ssh/sshd_config', answer: 'Absolute' },
    { id: 'p3', text: '~/Downloads (expands to /home/you/Downloads)', answer: 'Absolute' },
    { id: 'p4', text: '/var/log/syslog', answer: 'Absolute' },
    { id: 'p5', text: 'Documents/report.pdf', answer: 'Relative' },
    { id: 'p6', text: '../shared/plan.md', answer: 'Relative' },
    { id: 'p7', text: './script.sh', answer: 'Relative' },
    { id: 'p8', text: 'logs/today.log', answer: 'Relative' },
  ];

  StudyData.add({
    id: 'linux-filesystem',
    name: 'The Filesystem & Navigation',

    terms: [
      { term: 'Root directory (/)', def: 'The top of the single directory tree. Every file and disk appears somewhere below it.' },
      { term: 'FHS', def: 'Filesystem Hierarchy Standard: defines what goes in /etc, /var, /usr and the rest.' },
      { term: 'Absolute path', def: 'A path from the root, starting with /: /etc/hosts.' },
      { term: 'Relative path', def: 'A path from the current directory: docs/file.txt or ../other.' },
      { term: '. and ..', def: 'The current directory, and its parent.' },
      { term: '~ (tilde)', def: 'Shortcut for your home directory, such as /home/sam.' },
      { term: 'Hidden file', def: 'A file whose name starts with a dot, like .bashrc. ls -a shows them.' },
      { term: 'Mount', def: 'Attaching a filesystem (a disk partition, USB stick or network share) at a directory.' },
      { term: '/etc/fstab', def: 'The file listing filesystems to mount at boot.' },
      { term: 'ext4 / XFS / Btrfs', def: 'Common Linux filesystems. ext4 is the usual default; XFS is RHEL\'s default.' },
      { term: 'inode', def: 'The record storing a file\'s metadata (owner, permissions, size, data location), but not its name.' },
      { term: 'Case sensitivity', def: 'Linux filenames are case-sensitive: File.txt and file.txt are different files.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Linux has one tree starting at /. Learn where things live and how to move around. Pick a card, or press Play.',
      groups: [
        { id: 'tree', label: 'The tree' },
        { id: 'nav', label: 'Moving around' },
        { id: 'disks', label: 'Disks and mounting' },
      ],
      cards: [
        { id: 'root', group: 'tree', title: 'One tree from /', summary: 'No drive letters: everything hangs off root.', text: 'A second disk or a USB stick is **mounted** somewhere in the tree, such as /mnt/data or /media/usb. Paths use forward slashes and are **case-sensitive**.' },
        { id: 'etc', group: 'tree', title: '/etc, /home, /root', summary: 'Configuration and personal files.', facts: { '/etc': 'Config: /etc/passwd, /etc/hosts, /etc/ssh/', '/home': 'One directory per user', '/root': 'The root user\'s home (not /home/root)' } },
        { id: 'var', group: 'tree', title: '/var, /tmp', summary: 'Data that changes.', facts: { '/var/log': 'Logs', '/var/www': 'Often web content', '/var/spool': 'Queues (mail, print)', '/tmp': 'Temporary, world-writable with the sticky bit' } },
        { id: 'bin', group: 'tree', title: '/bin, /sbin, /usr, /opt', summary: 'Where programs live.', facts: { '/usr/bin': 'Most user commands (/bin often links here)', '/usr/sbin': 'Admin commands', '/usr/lib': 'Libraries', '/opt': 'Third-party packages', '/usr/local': 'Locally installed software' } },
        { id: 'virt', group: 'tree', title: '/dev, /proc, /sys', summary: 'Files that aren\'t really files.', facts: { '/dev': 'Devices: /dev/sda (disk), /dev/null (discards everything)', '/proc': 'Process and kernel info: /proc/cpuinfo', '/sys': 'Kernel and device settings' } },
        { id: 'pwd', group: 'nav', title: 'pwd & cd', summary: 'Where am I, and go somewhere else.', code: { cmd: 'pwd', out: '/home/sam\n$ cd /var/log      (absolute)\n$ cd ..            (up one)\n$ cd -             (back to the previous directory)\n$ cd               (home)' } },
        { id: 'ls', group: 'nav', title: 'ls', summary: 'List a directory.', code: { cmd: 'ls -lah', out: 'drwxr-x--- 5 sam sam 4.0K Dec  8 09:12 .\n-rw-r--r-- 1 sam sam  220 Dec  1 10:00 .bashrc\n-rw-r--r-- 1 sam sam 1.2M Dec  8 09:10 report.pdf' }, facts: { '-l': 'Long format: permissions, owner, size, date', '-a': 'Include hidden files', '-h': 'Human-readable sizes', '-R': 'Recursive', '-t': 'Sort by time' } },
        { id: 'paths', group: 'nav', title: 'Absolute & relative paths', summary: 'From / or from here.', text: 'From /home/sam, `cd docs` and `cd /home/sam/docs` go to the same place. `..` is the parent; `.` is here; `~` is home. Tab completion fills in names.' },
        { id: 'tree', group: 'nav', title: 'Seeing the layout', summary: 'tree, du and df.', facts: { tree: 'Draws a directory tree (may need installing)', 'du -sh dir': 'Size of a directory', 'df -h': 'Free space on each mounted filesystem' } },
        { id: 'mount', group: 'disks', title: 'Mounting', summary: 'Attach a filesystem to a directory.', code: { cmd: 'sudo mount /dev/sdb1 /mnt/usb', out: '$ mount | grep sdb1\n/dev/sdb1 on /mnt/usb type vfat (rw)\n$ sudo umount /mnt/usb' }, text: 'Permanent mounts go in **/etc/fstab**. `lsblk` lists disks and partitions.' },
        { id: 'fs', group: 'disks', title: 'Filesystem types', summary: 'ext4, XFS, Btrfs, and the rest.', facts: { ext4: 'Default on many distros, journaling', XFS: 'RHEL default, large files', Btrfs: 'Snapshots, checksums', 'vfat / exFAT': 'USB sticks, shared with Windows', swap: 'Overflow memory on disk' } },
        { id: 'inode', group: 'disks', title: 'inodes', summary: 'Metadata separate from the name.', text: 'A directory maps names to inode numbers. That\'s why [hard links](#linux-file-management) work: two names, one inode. `ls -i` shows inode numbers; `df -i` shows inode use.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'dirs', label: 'Directories', type: 'match' },
        { id: 'paths', label: 'Absolute or relative?', type: 'sort', intro: 'Is each path absolute or relative? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: PATHS,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Absolute', 'Relative'],
        question: 'Absolute or relative?', noun: 'paths',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Absolute' ? 'It starts from / (the shell expands ~ to an absolute home path).' : 'It starts from the current directory.'),
      },
      match: { roundSize: [6, 8], modes: [{ id: 'dirs', label: 'Directory → Contents', items: DIRS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which directory holds system configuration files?', choices: ['/etc', '/var', '/usr', '/opt'], answer: 0, explain: 'For example /etc/hosts and /etc/ssh/sshd_config.' },
        { q: 'Where are most log files kept?', choices: ['/var/log', '/etc/log', '/logs', '/tmp/log'], answer: 0, explain: 'syslog, auth.log, journal and more.' },
        { q: 'What is the root user\'s home directory?', choices: ['/root', '/home/root', '/', '/etc/root'], answer: 0, explain: 'Separate from /home so it\'s available if /home fails to mount.' },
        { q: 'Which command prints the current directory?', choices: ['pwd', 'cd', 'ls', 'whoami'], answer: 0, explain: 'Print working directory.' },
        { q: 'Which command goes up one directory?', choices: ['cd ..', 'cd .', 'cd /', 'cd ~'], answer: 0, explain: '.. is the parent.' },
        { q: 'Which command returns to your home directory?', choices: ['cd (or cd ~)', 'cd /', 'cd ..', 'cd -'], answer: 0, explain: 'cd - goes to the previous directory.' },
        { q: 'Which ls option shows hidden files?', choices: ['-a', '-l', '-h', '-R'], answer: 0, explain: 'Hidden files start with a dot.' },
        { q: 'Which ls option shows permissions, owner, size and date?', choices: ['-l', '-a', '-t', '-1'], answer: 0, explain: 'Long listing.' },
        { q: 'Which is an absolute path?', choices: ['/usr/local/bin', 'bin/tool', '../bin', './bin'], answer: 0, explain: 'It starts at /.' },
        { q: 'What makes a file hidden in Linux?', choices: ['Its name starts with a dot', 'A hidden attribute', 'It is in /tmp', 'Its permissions are 000'], answer: 0, explain: 'Such as .bashrc and .ssh.' },
        { q: 'Which directory contains device files such as sda?', choices: ['/dev', '/proc', '/sys', '/mnt'], answer: 0, explain: '/dev/sda is the first disk.' },
        { q: 'Which virtual directory shows information about running processes?', choices: ['/proc', '/dev', '/var', '/boot'], answer: 0, explain: '/proc/<PID>/ per process; /proc/cpuinfo for the CPU.' },
        { q: 'Where is the kernel image stored?', choices: ['/boot', '/kernel', '/etc', '/lib'], answer: 0, explain: 'vmlinuz files and GRUB config.' },
        { q: 'Which command shows free space on each mounted filesystem?', choices: ['df -h', 'du -h', 'free -h', 'ls -h'], answer: 0, explain: 'du shows space used by directories.' },
        { q: 'Which command shows how much space a directory uses?', choices: ['du -sh', 'df -h', 'lsblk', 'mount'], answer: 0, explain: 'Disk usage, summarised, human-readable.' },
        { q: 'Which file lists filesystems to mount automatically at boot?', choices: ['/etc/fstab', '/etc/mtab', '/etc/hosts', '/boot/grub.cfg'], answer: 0, explain: 'The filesystem table.' },
        { q: 'Which command lists disks and partitions as a tree?', choices: ['lsblk', 'ls /dev', 'df', 'mount'], answer: 0, explain: 'List block devices.' },
        { q: 'Which command detaches a mounted filesystem?', choices: ['umount', 'unmount', 'eject -m', 'mount -d'], answer: 0, explain: 'Note: umount, no "n".' },
        { q: 'Are Linux filenames case-sensitive?', choices: ['Yes: Report.txt and report.txt are different', 'No', 'Only in /home', 'Only for directories'], answer: 0, explain: 'Unlike Windows by default.' },
        { q: 'Where is optional third-party software usually installed?', choices: ['/opt', '/etc', '/var', '/dev'], answer: 0, explain: 'Or /usr/local for locally built software.' },
        { q: 'Which directory is for temporary files any user can write?', choices: ['/tmp', '/etc', '/root', '/boot'], answer: 0, explain: 'The sticky bit stops users deleting each other\'s files.' },
        { q: 'From /home/sam, which command reaches /home/alex?', choices: ['cd ../alex', 'cd alex', 'cd ./alex', 'cd ~/alex'], answer: 0, explain: 'Up to /home, then into alex.' },
        { q: 'What does ~ mean in a path?', choices: ['Your home directory', 'The root directory', 'The previous directory', 'A temporary file'], answer: 0, explain: '~/Documents is /home/you/Documents.' },
        { q: 'Which filesystem is the default on many Debian and Ubuntu installs?', choices: ['ext4', 'NTFS', 'FAT32', 'APFS'], answer: 0, explain: 'RHEL defaults to XFS.' },
        { q: 'What does an inode store?', choices: ['A file\'s metadata and data location, but not its name', 'Only the file name', 'The file\'s contents', 'The directory path'], answer: 0, explain: 'Names live in directories.' },
        { q: 'Writing output to /dev/null does what?', choices: ['Discards it', 'Saves it to a log', 'Prints it twice', 'Sends it to the printer'], answer: 0, explain: 'The "bit bucket".' },
        { q: 'Which directory typically holds admin-only commands such as fdisk?', choices: ['/usr/sbin (or /sbin)', '/usr/bin', '/home', '/opt'], answer: 0, explain: 'System binaries.' },
        { q: 'Where would a USB stick typically be mounted automatically on a desktop?', choices: ['/media', '/dev', '/etc', '/proc'], answer: 0, explain: 'Often /media/<user>/<label>.' },
      ],
    },
  });
})();
