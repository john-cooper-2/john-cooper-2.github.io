// study/data/linux-architecture.js
// Linux architecture: Unix history, the kernel, user space, shells vs terminals, distributions,
// the boot process, and getting help. Learn mode is 'cards'. Practice: a layer sort, a match, a quiz and flashcards.
(function () {
  'use strict';

  const LAYERS = [
    { id: 'l1', text: 'Scheduling which process runs on the CPU next', answer: 'Kernel' },
    { id: 'l2', text: 'Device drivers talking to the network card', answer: 'Kernel' },
    { id: 'l3', text: 'Managing memory and virtual memory', answer: 'Kernel' },
    { id: 'l4', text: 'Enforcing file permissions on every open()', answer: 'Kernel' },
    { id: 'l5', text: 'Reading the command you typed and expanding *.txt', answer: 'Shell' },
    { id: 'l6', text: 'Running the commands in a script line by line', answer: 'Shell' },
    { id: 'l7', text: 'Keeping your command history and aliases', answer: 'Shell' },
    { id: 'l8', text: 'The window that draws text and passes your keystrokes on', answer: 'Terminal' },
    { id: 'l9', text: 'GNOME Terminal, Konsole or Windows Terminal', answer: 'Terminal' },
    { id: 'l10', text: 'Choosing the font and colours of the command line window', answer: 'Terminal' },
  ];

  const MATCH = [
    { id: 'm1', term: 'Kernel', answer: 'Core of the OS: hardware, memory, processes' },
    { id: 'm2', term: 'Shell', answer: 'Program that interprets your commands (bash, zsh)' },
    { id: 'm3', term: 'Terminal emulator', answer: 'Window that runs a shell and shows its text' },
    { id: 'm4', term: 'Distribution', answer: 'Kernel + tools + package manager, packaged together' },
    { id: 'm5', term: 'System call', answer: 'How a program asks the kernel to do something' },
    { id: 'm6', term: 'Bootloader (GRUB)', answer: 'Loads the kernel at startup' },
    { id: 'm7', term: 'init / systemd', answer: 'First user-space process, PID 1' },
    { id: 'm8', term: 'Kernel module', answer: 'Driver or feature loaded into the running kernel' },
    { id: 'm9', term: 'GNU', answer: 'Project supplying core tools like bash, ls and grep' },
    { id: 'm10', term: 'POSIX', answer: 'Standard keeping Unix-like systems compatible' },
  ];

  StudyData.add({
    id: 'linux-architecture',
    name: 'Kernel, Shells & Terminals',

    terms: [
      { term: 'Unix', def: 'The operating system created at Bell Labs in 1969. Linux, macOS and the BSDs are Unix-like.' },
      { term: 'Linux', def: 'Strictly, the kernel Linus Torvalds released in 1991. Usually means a whole OS built on it.' },
      { term: 'Kernel', def: 'The core of the OS: it manages the CPU, memory, devices and filesystems, and enforces security.' },
      { term: 'Kernel space vs user space', def: 'The kernel runs with full hardware access; ordinary programs run in a restricted user space and ask the kernel through system calls.' },
      { term: 'Shell', def: 'A command interpreter: reads commands, expands wildcards and variables, and runs programs. bash, zsh, sh, fish.' },
      { term: 'Terminal (emulator)', def: 'A program that provides a text window for a shell. Historically a physical device (tty).' },
      { term: 'Console', def: 'The terminal attached directly to the machine; on Linux, virtual consoles are reached with Ctrl+Alt+F1–F6.' },
      { term: 'Distribution (distro)', def: 'A packaged Linux OS: Ubuntu, Debian, Fedora, RHEL, Arch, openSUSE.' },
      { term: 'Open source / GPL', def: 'Source code anyone can read, change and share. The kernel uses the GPL v2 licence.' },
      { term: 'GRUB', def: 'The common Linux bootloader: it shows the boot menu and loads the kernel and initramfs.' },
      { term: 'systemd', def: 'The init system on most modern distros: PID 1, it starts and manages services.' },
      { term: 'man', def: 'The manual page command: man ls shows ls\'s documentation.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Linux is built in layers: hardware, the kernel, then the shell and programs you use. Pick a card, or press Play.',
      groups: [
        { id: 'history', label: 'Where it came from' },
        { id: 'layers', label: 'The layers' },
        { id: 'boot', label: 'Starting up' },
        { id: 'help', label: 'Getting help' },
      ],
      cards: [
        { id: 'unix', group: 'history', title: 'Unix', summary: 'The 1969 ancestor of Linux and macOS.', text: 'Unix introduced a hierarchical filesystem, small tools that do one job, pipes to combine them, and "everything is a file". **POSIX** standardises this so scripts work across Unix-like systems.' },
        { id: 'linux', group: 'history', title: 'Linux & GNU', summary: 'A free kernel plus free tools.', text: 'Linus Torvalds wrote the kernel in 1991; the **GNU** project supplied the compiler, shell and core utilities. Together they make a complete OS, sometimes called GNU/Linux.' },
        { id: 'distro', group: 'history', title: 'Distributions', summary: 'Same kernel, different packaging.', facts: { 'Debian family': 'Debian, Ubuntu, Mint: .deb packages, apt', 'Red Hat family': 'RHEL, Fedora, Rocky, Alma: .rpm packages, dnf', Others: 'Arch (pacman), openSUSE (zypper), Alpine (apk)' } },
        { id: 'kernel', group: 'layers', title: 'The kernel', summary: 'Manages hardware, memory, processes and files.', text: 'It schedules processes, allocates memory, runs device drivers (often as loadable **modules**), manages filesystems and networking, and enforces permissions.', code: { cmd: 'uname -r', out: '6.8.0-45-generic' } },
        { id: 'syscall', group: 'layers', title: 'User space & system calls', summary: 'Programs ask; the kernel does.', text: 'Programs can\'t touch hardware directly. To read a file or open a socket they make a **system call** (open, read, write, fork, exec). This boundary is a key security feature.' },
        { id: 'shell', group: 'layers', title: 'The shell', summary: 'Interprets what you type.', facts: { Shells: 'bash (most common), sh/dash, zsh (macOS default), fish', 'Does': 'Expands wildcards and variables, handles pipes and redirection, runs scripts' }, code: { cmd: 'echo $SHELL', out: '/bin/bash' } },
        { id: 'term', group: 'layers', title: 'Terminal vs shell', summary: 'The window vs the program inside it.', text: 'The **terminal** draws text and sends keystrokes; the **shell** decides what they mean. You can run zsh in GNOME Terminal or bash in Windows Terminal (via WSL). **tty** names come from teletypes.', code: { cmd: 'tty', out: '/dev/pts/0' } },
        { id: 'gui', group: 'layers', title: 'Desktop environments', summary: 'An optional graphical layer.', text: 'A display server (X11 or Wayland) plus a desktop (GNOME, KDE Plasma, Xfce). Servers usually run without one: everything is done over SSH.' },
        { id: 'boot', group: 'boot', title: 'The boot process', summary: 'Firmware → bootloader → kernel → init.', facts: { 1: 'BIOS/UEFI firmware runs POST and finds the boot disk', 2: 'GRUB loads the kernel and initramfs', 3: 'The kernel starts drivers and mounts the root filesystem', 4: 'systemd (PID 1) starts services and the login' } },
        { id: 'runlevels', group: 'boot', title: 'Targets & runlevels', summary: 'What state the system boots into.', facts: { 'multi-user.target': 'Text mode, networking (old runlevel 3)', 'graphical.target': 'With a desktop (old runlevel 5)', 'rescue.target': 'Single-user repair (old runlevel 1)' }, code: { cmd: 'systemctl get-default', out: 'graphical.target' } },
        { id: 'man', group: 'help', title: 'man pages', summary: 'The built-in manual.', code: { cmd: 'man ls', out: 'LS(1)          User Commands          LS(1)\nNAME\n       ls - list directory contents\n…  (q quits, / searches)' }, text: 'Sections: **1** user commands, **5** file formats, **8** admin commands. `man 5 passwd` shows the file format, not the command. `man -k keyword` (or `apropos`) searches descriptions.' },
        { id: 'help', group: 'help', title: 'Other help', summary: '--help, info, whatis, tldr.', text: '`ls --help` prints a quick summary. `whatis ls` gives a one-line description. `info` has longer GNU manuals. `type cd` tells you whether something is a builtin, alias or program.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'layers', label: 'Which layer?', type: 'sort', intro: 'Is it the kernel, the shell or the terminal? 9 rounds.' },
        { id: 'match', label: 'Match', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: LAYERS,
      deck: 'terms',
      sort: {
        rounds: 9, mix: 'even',
        options: ['Kernel', 'Shell', 'Terminal'],
        question: 'Which layer does it?', noun: 'jobs',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ Kernel: 'Hardware, memory, processes and permissions are the kernel\'s job.', Shell: 'Interpreting commands is the shell\'s job.', Terminal: 'Displaying text and passing keystrokes is the terminal\'s job.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'arch', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which part of Linux manages memory, processes and hardware?', choices: ['The kernel', 'The shell', 'The terminal', 'GRUB'], answer: 0, explain: 'The kernel is the core of the OS.' },
        { q: 'What is the shell?', choices: ['A program that interprets commands', 'The window that shows text', 'The bootloader', 'A device driver'], answer: 0, explain: 'bash, zsh and others interpret what you type.' },
        { q: 'What is the difference between a terminal and a shell?', choices: ['The terminal displays text; the shell interprets commands', 'They are the same thing', 'The shell displays text; the terminal runs commands', 'The terminal is part of the kernel'], answer: 0, explain: 'You can run any shell in any terminal.' },
        { q: 'Which command shows the running kernel version?', choices: ['uname -r', 'kernel -v', 'ls /kernel', 'version'], answer: 0, explain: 'uname -a shows more detail.' },
        { q: 'Which is the most common default shell on Linux?', choices: ['bash', 'PowerShell', 'cmd', 'fish'], answer: 0, explain: 'The Bourne Again Shell.' },
        { q: 'Which process has PID 1 on a modern Linux system?', choices: ['systemd (init)', 'bash', 'kernel', 'GRUB'], answer: 0, explain: 'The first user-space process starts everything else.' },
        { q: 'What loads the Linux kernel at boot?', choices: ['The bootloader, usually GRUB', 'systemd', 'The shell', 'cron'], answer: 0, explain: 'Firmware → GRUB → kernel → systemd.' },
        { q: 'How does a program ask the kernel to read a file?', choices: ['With a system call', 'By writing to the CPU directly', 'With a shell alias', 'Through GRUB'], answer: 0, explain: 'System calls cross from user space to kernel space.' },
        { q: 'Which package manager do Debian and Ubuntu use?', choices: ['apt', 'dnf', 'pacman', 'zypper'], answer: 0, explain: 'dnf is Red Hat family; pacman is Arch.' },
        { q: 'Which package manager do Fedora and RHEL use?', choices: ['dnf', 'apt', 'pacman', 'apk'], answer: 0, explain: 'dnf replaced yum.' },
        { q: 'Which command opens the manual page for grep?', choices: ['man grep', 'help grep', 'grep man', 'info --man grep'], answer: 0, explain: 'q quits, / searches.' },
        { q: 'Which man page section covers file formats such as /etc/passwd?', choices: ['5', '1', '8', '3'], answer: 0, explain: 'man 5 passwd.' },
        { q: 'Which man section holds system administration commands?', choices: ['8', '1', '5', '2'], answer: 0, explain: 'Section 1 is user commands.' },
        { q: 'Which command searches man page descriptions for a keyword?', choices: ['man -k (apropos)', 'man -s', 'whereis', 'locate'], answer: 0, explain: 'Useful when you don\'t know the command name.' },
        { q: 'Which shows a one-line description of a command?', choices: ['whatis', 'which', 'whoami', 'whereis'], answer: 0, explain: 'whatis ls → "ls (1) - list directory contents".' },
        { q: 'Which tells you whether "cd" is a shell builtin or a program?', choices: ['type cd', 'which cd', 'file cd', 'stat cd'], answer: 0, explain: 'cd must be a builtin: it changes the shell\'s own directory.' },
        { q: 'Who created the Linux kernel, and when?', choices: ['Linus Torvalds, 1991', 'Bell Labs, 1969', 'Richard Stallman, 1983', 'Microsoft, 1995'], answer: 0, explain: 'Unix came from Bell Labs in 1969; GNU began in 1983.' },
        { q: 'Which project supplied most of the core command-line tools used with Linux?', choices: ['GNU', 'BSD', 'POSIX', 'X11'], answer: 0, explain: 'bash, coreutils, grep and gcc are GNU.' },
        { q: 'What does POSIX define?', choices: ['A standard interface for Unix-like systems', 'A Linux distribution', 'A filesystem type', 'A desktop environment'], answer: 0, explain: 'It keeps tools and scripts portable.' },
        { q: 'Drivers that can be loaded into a running kernel are called…', choices: ['Kernel modules', 'Daemons', 'Shells', 'Packages'], answer: 0, explain: 'lsmod lists them; modprobe loads them.' },
        { q: 'Which systemd target boots to a text login with networking?', choices: ['multi-user.target', 'graphical.target', 'rescue.target', 'emergency.target'], answer: 0, explain: 'Equivalent to old runlevel 3.' },
        { q: 'Which keys switch to a virtual console on most Linux desktops?', choices: ['Ctrl+Alt+F3 (F1–F6)', 'Ctrl+Shift+T', 'Alt+Tab', 'Ctrl+C'], answer: 0, explain: 'Useful when the desktop freezes.' },
        { q: 'Which display technologies draw Linux desktops?', choices: ['X11 and Wayland', 'GRUB and UEFI', 'bash and zsh', 'ext4 and XFS'], answer: 0, explain: 'GNOME and KDE run on them.' },
        { q: 'What does "everything is a file" mean in Unix?', choices: ['Devices, pipes and processes are accessed through file-like interfaces', 'Only text files exist', 'Programs can\'t run', 'There are no directories'], answer: 0, explain: 'For example /dev/sda and /proc.' },
        { q: 'Which command prints the current shell\'s terminal device?', choices: ['tty', 'pwd', 'whoami', 'uname'], answer: 0, explain: 'Such as /dev/pts/0 for a terminal emulator.' },
        { q: 'Which command shows a quick usage summary for most GNU tools?', choices: ['command --help', 'command -man', 'help command --all', 'info -q command'], answer: 0, explain: 'ls --help, cp --help, and so on.' },
        { q: 'Which shell is the default on current macOS?', choices: ['zsh', 'bash', 'fish', 'tcsh'], answer: 0, explain: 'Apple switched from bash to zsh in 2019.' },
        { q: 'Why can\'t a normal program write directly to the disk hardware?', choices: ['User space is restricted; only the kernel accesses hardware', 'Disks are read-only', 'The shell blocks it', 'GRUB locks the disk'], answer: 0, explain: 'The kernel/user boundary enforces security.' },
      ],
    },
  });
})();
