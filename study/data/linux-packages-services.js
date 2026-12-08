// study/data/linux-packages-services.js
// Packages, services and logs: apt/dpkg, dnf/rpm, repositories, snap/flatpak, systemctl, unit files,
// journalctl, /var/log, updates and keeping systems patched. Learn mode is 'cards'.
// Practice: a family sort, a systemctl match, a quiz and flashcards.
(function () {
  'use strict';

  const FAMILY = [
    { id: 'f1', text: 'apt install nginx', answer: 'Debian / Ubuntu' },
    { id: 'f2', text: 'dpkg -i package.deb', answer: 'Debian / Ubuntu' },
    { id: 'f3', text: 'Repositories listed in /etc/apt/sources.list', answer: 'Debian / Ubuntu' },
    { id: 'f4', text: 'apt update && apt upgrade', answer: 'Debian / Ubuntu' },
    { id: 'f5', text: 'dnf install nginx', answer: 'Red Hat / Fedora' },
    { id: 'f6', text: 'rpm -qa | grep openssl', answer: 'Red Hat / Fedora' },
    { id: 'f7', text: 'Repositories in /etc/yum.repos.d/', answer: 'Red Hat / Fedora' },
    { id: 'f8', text: 'yum update (older systems)', answer: 'Red Hat / Fedora' },
  ];

  const SYSTEMCTL = [
    { id: 's1', term: 'systemctl start nginx', answer: 'Start the service now' },
    { id: 's2', term: 'systemctl stop nginx', answer: 'Stop the service now' },
    { id: 's3', term: 'systemctl restart nginx', answer: 'Stop then start it' },
    { id: 's4', term: 'systemctl reload nginx', answer: 'Re-read config without stopping' },
    { id: 's5', term: 'systemctl enable nginx', answer: 'Start it automatically at boot' },
    { id: 's6', term: 'systemctl disable nginx', answer: 'Don\'t start it at boot' },
    { id: 's7', term: 'systemctl status nginx', answer: 'Show state, PID and recent log lines' },
    { id: 's8', term: 'journalctl -u nginx', answer: 'Show the service\'s logs' },
    { id: 's9', term: 'systemctl --failed', answer: 'List units that failed' },
  ];

  StudyData.add({
    id: 'linux-packages-services',
    name: 'Packages, Services & Logs',

    terms: [
      { term: 'Package', def: 'An archive of a program\'s files plus metadata: version, dependencies, install scripts.' },
      { term: 'Package manager', def: 'Installs, updates and removes packages and resolves dependencies: apt, dnf, pacman, zypper.' },
      { term: 'Repository', def: 'A server hosting signed packages for a distribution.' },
      { term: 'Dependency', def: 'Another package a package needs. Managers install them automatically.' },
      { term: 'apt', def: 'Debian/Ubuntu high-level package tool. apt update refreshes lists; apt upgrade installs updates.' },
      { term: 'dpkg', def: 'Debian\'s low-level tool for .deb files. Doesn\'t resolve dependencies.' },
      { term: 'dnf / yum', def: 'Red Hat family package tool (dnf replaced yum).' },
      { term: 'rpm', def: 'Red Hat\'s low-level package tool for .rpm files.' },
      { term: 'snap / flatpak', def: 'Distribution-independent packages bundling their own dependencies, sandboxed.' },
      { term: 'systemd unit', def: 'A configuration file systemd manages: services (.service), timers, mounts, targets.' },
      { term: 'systemctl', def: 'Controls systemd: start, stop, restart, enable, disable, status.' },
      { term: 'journalctl', def: 'Reads the systemd journal (logs). -u for a unit, -f to follow, -b for this boot.' },
      { term: 'GPG signature', def: 'Packages are signed; the manager checks signatures against trusted repository keys.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Install software from trusted repositories, run it as a service, and read its logs. Pick a card, or press Play.',
      groups: [
        { id: 'pkg', label: 'Packages' },
        { id: 'svc', label: 'Services' },
        { id: 'logs', label: 'Logs' },
      ],
      cards: [
        { id: 'apt', group: 'pkg', title: 'apt (Debian, Ubuntu)', summary: 'update the lists, then install or upgrade.', code: { cmd: 'sudo apt update && sudo apt install -y nginx', out: 'Reading package lists... Done\nThe following NEW packages will be installed: nginx nginx-common\n…' }, facts: { 'apt update': 'Refresh the package lists (installs nothing)', 'apt upgrade': 'Install available updates', 'apt remove / purge': 'Uninstall (purge also deletes config)', 'apt search': 'Find packages', 'apt show': 'Package details' } },
        { id: 'dnf', group: 'pkg', title: 'dnf (RHEL, Fedora)', summary: 'The Red Hat family equivalent.', facts: { 'dnf install': 'Install', 'dnf update / upgrade': 'Update everything', 'dnf remove': 'Uninstall', 'dnf search / info': 'Find / describe', 'dnf history': 'Past transactions, with undo' } },
        { id: 'low', group: 'pkg', title: 'dpkg & rpm', summary: 'The low-level tools underneath.', code: { cmd: 'dpkg -l | grep openssl', out: 'ii  openssl  3.0.13-0ubuntu3  amd64  Secure Sockets Layer toolkit' }, text: '`dpkg -i file.deb` and `rpm -ivh file.rpm` install a local file but don\'t fetch dependencies. `rpm -qa` lists everything installed.' },
        { id: 'repo', group: 'pkg', title: 'Repositories & trust', summary: 'Signed packages from known sources.', text: 'Sources live in /etc/apt/sources.list(.d) or /etc/yum.repos.d. Packages are **GPG-signed**. Adding random third-party repositories or piping scripts from the web into a shell bypasses that trust.' },
        { id: 'other', group: 'pkg', title: 'Other ways to install', summary: 'snap, flatpak, AppImage, source.', text: '**snap** and **flatpak** bundle dependencies and sandbox apps. Building from source (`./configure && make && sudo make install`) gives no automatic updates.' },
        { id: 'systemctl', group: 'svc', title: 'systemctl', summary: 'Start, stop, enable, status.', code: { cmd: 'systemctl status ssh', out: '● ssh.service - OpenBSD Secure Shell server\n     Loaded: loaded (/lib/systemd/system/ssh.service; enabled)\n     Active: active (running) since Mon 2026-12-07 09:00:02 UTC\n   Main PID: 801 (sshd)' }, warn: '**start** runs it now; **enable** runs it at boot. You usually need both (`enable --now`).' },
        { id: 'units', group: 'svc', title: 'Unit files', summary: 'How systemd knows what to run.', code: { cmd: 'cat /etc/systemd/system/app.service', out: '[Unit]\nDescription=My app\nAfter=network.target\n\n[Service]\nUser=app\nExecStart=/opt/app/run\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target' }, text: 'After editing, run `systemctl daemon-reload`.' },
        { id: 'timers', group: 'svc', title: 'Timers & targets', summary: 'Scheduled units and boot states.', text: 'systemd **timers** can replace cron jobs. **Targets** group units: multi-user.target, graphical.target. See [shell scripting & scheduling](#linux-shell-scripting).' },
        { id: 'journal', group: 'logs', title: 'journalctl', summary: 'systemd\'s logs.', code: { cmd: 'journalctl -u nginx --since "1 hour ago"', out: 'Dec 08 10:02:11 web nginx[812]: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)' }, facts: { '-u unit': 'One service', '-f': 'Follow', '-b': 'This boot', '-p err': 'Errors and worse', '--since': 'Time range' } },
        { id: 'varlog', group: 'logs', title: '/var/log', summary: 'Text log files.', facts: { 'syslog / messages': 'General system log (Debian / Red Hat)', 'auth.log / secure': 'Logins, sudo, SSH', 'kern.log': 'Kernel', 'dmesg': 'Kernel ring buffer: hardware and drivers' }, text: '**logrotate** compresses and removes old logs so disks don\'t fill.' },
        { id: 'patch', group: 'logs', title: 'Keeping patched', summary: 'Updates are the most important security task.', text: 'Run updates regularly or enable **unattended-upgrades** / dnf-automatic for security fixes. Kernel updates need a reboot (or live patching). Check `needrestart` or `dnf needs-restarting`.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'family', label: 'Which family?', type: 'sort', intro: 'Debian/Ubuntu or Red Hat/Fedora? 8 rounds.' },
        { id: 'systemctl', label: 'systemctl', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: FAMILY,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Debian / Ubuntu', 'Red Hat / Fedora'],
        question: 'Which distribution family?', noun: 'commands',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => (r.answer === 'Debian / Ubuntu' ? 'apt, dpkg and .deb belong to the Debian family.' : 'dnf, yum, rpm and .rpm belong to the Red Hat family.'),
      },
      match: { roundSize: [6, 8], modes: [{ id: 'systemctl', label: 'Command → Does', items: SYSTEMCTL, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'What does "apt update" do?', choices: ['Refreshes the list of available packages', 'Installs all updates', 'Upgrades the kernel only', 'Removes old packages'], answer: 0, explain: 'apt upgrade installs the updates.' },
        { q: 'Which command installs available updates on Ubuntu?', choices: ['apt upgrade', 'apt update', 'apt install', 'dpkg -u'], answer: 0, explain: 'Run apt update first.' },
        { q: 'Which command installs a package on Fedora?', choices: ['dnf install', 'apt install', 'pacman -S', 'zypper add'], answer: 0, explain: 'yum on older systems.' },
        { q: 'Which tool installs a local .deb file without resolving dependencies?', choices: ['dpkg -i', 'apt get', 'rpm -i', 'snap install'], answer: 0, explain: 'apt install ./file.deb resolves them.' },
        { q: 'Which command lists all installed RPM packages?', choices: ['rpm -qa', 'rpm -l', 'dnf list repos', 'dpkg -l'], answer: 0, explain: 'dpkg -l on Debian.' },
        { q: 'What is the difference between apt remove and apt purge?', choices: ['purge also deletes configuration files', 'remove deletes config too', 'purge only removes config', 'No difference'], answer: 0, explain: 'remove keeps config.' },
        { q: 'Why are packages signed with GPG?', choices: ['So the manager can verify they came from the repository unaltered', 'To compress them', 'To make them install faster', 'To license them'], answer: 0, explain: 'Integrity and authenticity.' },
        { q: 'Which command starts a service immediately?', choices: ['systemctl start', 'systemctl enable', 'systemctl load', 'service --boot'], answer: 0, explain: 'enable is for boot.' },
        { q: 'Which command makes a service start at boot?', choices: ['systemctl enable', 'systemctl start', 'systemctl reload', 'systemctl restart'], answer: 0, explain: 'enable --now does both.' },
        { q: 'Which command shows whether a service is running and its recent logs?', choices: ['systemctl status', 'systemctl show-log', 'ps status', 'journalctl --status'], answer: 0, explain: 'Includes the last few log lines.' },
        { q: 'Which command re-reads a service\'s config without fully stopping it (if supported)?', choices: ['systemctl reload', 'systemctl restart', 'systemctl enable', 'systemctl reset'], answer: 0, explain: 'Restart stops then starts.' },
        { q: 'After editing a unit file, what must you run?', choices: ['systemctl daemon-reload', 'systemctl reboot', 'apt update', 'journalctl -r'], answer: 0, explain: 'So systemd reads the change.' },
        { q: 'Which command shows logs for the ssh service?', choices: ['journalctl -u ssh', 'systemctl logs ssh', 'cat /var/ssh', 'dmesg ssh'], answer: 0, explain: '-u selects the unit.' },
        { q: 'Which journalctl option follows new log entries?', choices: ['-f', '-b', '-u', '-r'], answer: 0, explain: 'Like tail -f.' },
        { q: 'Which journalctl option shows logs from the current boot only?', choices: ['-b', '-f', '-k', '-p'], answer: 0, explain: '-b -1 is the previous boot.' },
        { q: 'Where are SSH login attempts logged on Ubuntu?', choices: ['/var/log/auth.log', '/var/log/kern.log', '/var/log/ssh.txt', '/etc/ssh/log'], answer: 0, explain: '/var/log/secure on RHEL.' },
        { q: 'Which command shows kernel and hardware messages?', choices: ['dmesg', 'journalctl -u kernel', 'kernlog', 'uname -m'], answer: 0, explain: 'Useful for disk and USB errors.' },
        { q: 'Which tool stops log files growing forever?', choices: ['logrotate', 'logclean', 'cron alone', 'journalctl -d'], answer: 0, explain: 'Rotates, compresses and deletes old logs.' },
        { q: 'Where are apt repositories configured?', choices: ['/etc/apt/sources.list and sources.list.d', '/etc/yum.repos.d', '/var/lib/apt', '/usr/share/apt'], answer: 0, explain: 'yum.repos.d is the Red Hat family.' },
        { q: 'Which command lists services that failed?', choices: ['systemctl --failed', 'systemctl list-dead', 'journalctl --failed', 'ps --failed'], answer: 0, explain: 'Shows failed units.' },
        { q: 'Which packaging formats bundle dependencies and run sandboxed across distributions?', choices: ['snap and flatpak', '.deb and .rpm', 'tar and gzip', 'pip and npm'], answer: 0, explain: 'Distribution-independent.' },
        { q: 'Which setting installs security updates automatically on Ubuntu?', choices: ['unattended-upgrades', 'apt autoclean', 'cron-apt -x', 'snap refresh only'], answer: 0, explain: 'dnf-automatic on RHEL.' },
        { q: 'A service fails to start with "Address already in use". What is likely?', choices: ['Another process is listening on that port', 'The disk is full', 'The package isn\'t signed', 'The user is locked'], answer: 0, explain: 'Check with ss -tlnp.' },
        { q: 'Which old command was replaced by systemctl on systemd distros?', choices: ['service (and init scripts)', 'apt', 'cron', 'ifconfig'], answer: 0, explain: '"service nginx restart" still works as a wrapper.' },
        { q: 'Which unit file section says which target starts the service at boot?', choices: ['[Install] WantedBy=', '[Service] ExecStart=', '[Unit] After=', '[Boot] Start='], answer: 0, explain: 'Usually WantedBy=multi-user.target.' },
        { q: 'Which unit setting runs a service as a non-root user?', choices: ['User=', 'Owner=', 'Run=', 'Account='], answer: 0, explain: 'Least privilege for services.' },
        { q: 'Which Arch Linux command installs a package?', choices: ['pacman -S', 'apt install', 'dnf install', 'emerge'], answer: 0, explain: 'pacman -Syu updates everything.' },
        { q: 'Why is "curl https://example.com/install.sh | sudo bash" risky?', choices: ['It runs unreviewed code as root, bypassing package signing', 'It is slower', 'curl can\'t download scripts', 'bash can\'t read from pipes'], answer: 0, explain: 'Download and read it first, or use a signed package.' },
      ],
    },
  });
})();
