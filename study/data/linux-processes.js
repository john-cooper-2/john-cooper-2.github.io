// study/data/linux-processes.js
// Processes: PIDs, parents, states, ps, top/htop, kill and signals, jobs (&, Ctrl+Z, bg, fg),
// nohup, nice/renice, memory and load (free, uptime). Learn mode is 'cards'.
// Practice: a signal match, a which-tool sort, a quiz and flashcards.
(function () {
  'use strict';

  const SIGNALS = [
    { id: 's1', term: 'SIGTERM (15)', answer: 'Polite request to exit; the default for kill' },
    { id: 's2', term: 'SIGKILL (9)', answer: 'Immediate kill; can\'t be caught or ignored' },
    { id: 's3', term: 'SIGINT (2)', answer: 'Interrupt, sent by Ctrl+C' },
    { id: 's4', term: 'SIGTSTP (20)', answer: 'Suspend, sent by Ctrl+Z' },
    { id: 's5', term: 'SIGHUP (1)', answer: 'Hang up; many daemons reload their config' },
    { id: 's6', term: 'SIGSTOP (19)', answer: 'Pause; can\'t be caught' },
    { id: 's7', term: 'SIGCONT (18)', answer: 'Resume a stopped process' },
  ];

  const WHICH = [
    { id: 'w1', text: 'A snapshot list of every process with its owner', answer: 'ps' },
    { id: 'w2', text: 'Find the PID of a running nginx for a script', answer: 'ps' },
    { id: 'w3', text: 'Watch CPU and memory use update live', answer: 'top' },
    { id: 'w4', text: 'Find which process is using 100% CPU right now', answer: 'top' },
    { id: 'w5', text: 'Ask a stuck process to stop', answer: 'kill' },
    { id: 'w6', text: 'Tell a daemon to reload its config with SIGHUP', answer: 'kill' },
    { id: 'w7', text: 'Start a long job at low priority', answer: 'nice' },
    { id: 'w8', text: 'Lower the priority of a running backup', answer: 'nice' },
  ];

  StudyData.add({
    id: 'linux-processes',
    name: 'Processes & Jobs',

    terms: [
      { term: 'Process', def: 'A running program, with its own PID, memory, owner and state.' },
      { term: 'PID / PPID', def: 'Process ID / parent process ID. Every process except PID 1 has a parent.' },
      { term: 'Daemon', def: 'A background service process, often ending in d: sshd, httpd, crond.' },
      { term: 'ps', def: 'Lists processes once. ps aux shows all; ps -ef shows parent PIDs.' },
      { term: 'top / htop', def: 'Live, sorted views of processes, CPU and memory.' },
      { term: 'Signal', def: 'A message to a process: TERM asks it to stop, KILL forces it, HUP often reloads.' },
      { term: 'kill / pkill / killall', def: 'Send signals by PID / by name pattern / by exact name.' },
      { term: 'Job control', def: 'Managing commands from one shell: & runs in the background, Ctrl+Z suspends, fg and bg resume.' },
      { term: 'nohup', def: 'Runs a command immune to hang-ups, so it keeps going after you log out.' },
      { term: 'nice / renice', def: 'Set / change a process\'s priority. -20 is highest, 19 lowest; only root can raise priority.' },
      { term: 'Zombie', def: 'A finished process whose parent hasn\'t collected its exit status. State Z.' },
      { term: 'Load average', def: 'Average number of processes running or waiting, over 1, 5 and 15 minutes.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Everything running is a process. See them, stop them, and juggle them. Pick a card, or press Play.',
      groups: [
        { id: 'see', label: 'Seeing processes' },
        { id: 'stop', label: 'Signals' },
        { id: 'jobs', label: 'Jobs and priority' },
      ],
      cards: [
        { id: 'what', group: 'see', title: 'What a process is', summary: 'A program running, with a PID and an owner.', text: 'Each process has a **PID**, a parent (**PPID**), a user it runs as, memory, open files and a **state**: R running, S sleeping, D waiting on disk, T stopped, Z zombie.' },
        { id: 'ps', group: 'see', title: 'ps', summary: 'A snapshot of processes.', code: { cmd: 'ps aux | grep nginx', out: 'root      812  0.0  0.1  55180  1532 ?  Ss  09:00  0:00 nginx: master process\nwww-data  813  0.0  0.2  55900  5264 ?  S   09:00  0:01 nginx: worker process' }, facts: { 'ps aux': 'All processes, BSD style', 'ps -ef': 'All, with PPID', 'pgrep nginx': 'Just the PIDs', 'pstree': 'Parent/child tree' } },
        { id: 'top', group: 'see', title: 'top & htop', summary: 'Live view, busiest first.', code: { cmd: 'top', out: 'load average: 0.42, 0.38, 0.30\nTasks: 212 total,   1 running, 211 sleeping\n%Cpu(s):  3.1 us,  1.0 sy, 95.6 id\nMiB Mem :  7845 total,  2210 free\n  PID USER   %CPU %MEM COMMAND\n 2210 sam    48.2  6.1 python3' }, text: 'In top: **P** sorts by CPU, **M** by memory, **k** kills, **q** quits. htop is a friendlier version.' },
        { id: 'mem', group: 'see', title: 'Memory & load', summary: 'free, uptime, vmstat.', facts: { 'free -h': 'RAM and swap used and free', uptime: 'How long up, plus load averages', 'Load average': 'Compare with CPU count: 4.0 on 4 cores is fully busy' } },
        { id: 'signals', group: 'stop', title: 'Signals', summary: 'TERM, KILL, INT, HUP, STOP, CONT.', facts: { 'TERM (15)': 'Please exit (default)', 'KILL (9)': 'Exit now, no clean-up', 'INT (2)': 'Ctrl+C', 'HUP (1)': 'Reload config (many daemons)', 'TSTP (20)': 'Ctrl+Z', 'CONT (18)': 'Resume' } },
        { id: 'kill', group: 'stop', title: 'kill, pkill, killall', summary: 'Send a signal.', code: { cmd: 'kill 2210', out: '$ kill -9 2210          (only if TERM didn\'t work)\n$ pkill -f backup.py\n$ killall firefox\n$ kill -HUP $(pgrep -o nginx)' }, warn: 'Try TERM first. KILL gives the program no chance to save data or remove lock files.' },
        { id: 'zombie', group: 'stop', title: 'Zombies & orphans', summary: 'Dead but listed; alive but parentless.', text: 'A **zombie** has finished but its parent hasn\'t read its exit status; it uses no CPU, and killing the parent clears it. An **orphan** lost its parent and is adopted by PID 1.' },
        { id: 'bg', group: 'jobs', title: 'Background & foreground', summary: '&, Ctrl+Z, bg, fg, jobs.', code: { cmd: 'sleep 300 &', out: '[1] 4521\n$ jobs\n[1]+  Running    sleep 300 &\n$ fg %1        (bring to the foreground)\n^Z             (Ctrl+Z suspends)\n$ bg %1        (continue in the background)' } },
        { id: 'nohup', group: 'jobs', title: 'Surviving logout', summary: 'nohup, disown, tmux/screen.', text: 'Jobs normally die when you log out (SIGHUP). `nohup cmd &` ignores it and writes output to nohup.out. **tmux** or **screen** keep a whole session running that you can reattach to.' },
        { id: 'nice', group: 'jobs', title: 'nice & renice', summary: 'Priority from -20 (high) to 19 (low).', code: { cmd: 'nice -n 10 tar -czf backup.tgz /srv', out: '$ sudo renice -n 5 -p 4521\n4521 (process ID) old priority 0, new priority 5' }, text: 'Anyone can be nicer (raise the number); only root can lower it.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'which', label: 'Which tool?', type: 'sort', intro: 'ps, top, kill or nice? 8 rounds.' },
        { id: 'signals', label: 'Signals', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WHICH,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['ps', 'top', 'kill', 'nice'],
        question: 'Which command?', noun: 'tasks',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ ps: 'ps takes a snapshot of processes.', top: 'top shows live resource use.', kill: 'kill sends signals.', nice: 'nice and renice set priority.' })[r.answer],
      },
      match: { roundSize: [6, 7], modes: [{ id: 'signals', label: 'Signal → Meaning', items: SIGNALS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which command lists all processes with their owners?', choices: ['ps aux', 'ls /proc -u', 'jobs', 'who'], answer: 0, explain: 'Or ps -ef.' },
        { q: 'Which command shows processes updating live, sorted by CPU?', choices: ['top', 'ps', 'jobs', 'pstree'], answer: 0, explain: 'htop is an alternative.' },
        { q: 'What signal does kill send by default?', choices: ['SIGTERM (15)', 'SIGKILL (9)', 'SIGHUP (1)', 'SIGINT (2)'], answer: 0, explain: 'A polite request to exit.' },
        { q: 'Which signal cannot be caught or ignored?', choices: ['SIGKILL (9)', 'SIGTERM (15)', 'SIGHUP (1)', 'SIGINT (2)'], answer: 0, explain: 'SIGSTOP can\'t be caught either.' },
        { q: 'What does Ctrl+C send to the foreground process?', choices: ['SIGINT', 'SIGKILL', 'SIGTSTP', 'SIGHUP'], answer: 0, explain: 'Interrupt.' },
        { q: 'What does Ctrl+Z do?', choices: ['Suspends the foreground job', 'Kills it', 'Sends it to the background running', 'Logs out'], answer: 0, explain: 'Then bg resumes it in the background.' },
        { q: 'Which command resumes a suspended job in the background?', choices: ['bg', 'fg', 'jobs', 'nohup'], answer: 0, explain: 'fg brings it to the foreground.' },
        { q: 'How do you start a command in the background?', choices: ['Add & at the end', 'Prefix it with bg', 'Press Ctrl+B', 'Use background cmd'], answer: 0, explain: 'sleep 60 &.' },
        { q: 'Which command lists background jobs in the current shell?', choices: ['jobs', 'ps -j', 'bg -l', 'top -b'], answer: 0, explain: 'Shows job numbers like %1.' },
        { q: 'Which command keeps a job running after you log out?', choices: ['nohup cmd &', 'cmd &', 'bg cmd', 'fg cmd'], answer: 0, explain: 'It ignores the hang-up signal.' },
        { q: 'Which command kills every process named firefox?', choices: ['killall firefox', 'kill firefox', 'kill -all firefox', 'ps -k firefox'], answer: 0, explain: 'pkill matches patterns.' },
        { q: 'Which command prints only the PIDs of processes matching "nginx"?', choices: ['pgrep nginx', 'ps nginx', 'grep nginx', 'kill -l nginx'], answer: 0, explain: 'Handy in scripts.' },
        { q: 'Which nice value gives the lowest priority?', choices: ['19', '-20', '0', '100'], answer: 0, explain: '-20 is highest.' },
        { q: 'Who can give a process a negative nice value (higher priority)?', choices: ['Only root', 'Any user', 'The process owner', 'Nobody'], answer: 0, explain: 'Users can only lower their priority.' },
        { q: 'Which command changes the priority of a running process?', choices: ['renice', 'nice', 'chpri', 'top -n'], answer: 0, explain: 'renice -n 5 -p PID.' },
        { q: 'What is a zombie process?', choices: ['A finished process whose parent hasn\'t collected its exit status', 'A process using 100% CPU', 'Malware', 'A process with no owner'], answer: 0, explain: 'State Z in ps.' },
        { q: 'Which PID adopts orphaned processes?', choices: ['1 (init/systemd)', '0', 'The shell', 'The kernel thread 2'], answer: 0, explain: 'PID 1 reaps them.' },
        { q: 'Which signal makes many daemons reload their configuration?', choices: ['SIGHUP', 'SIGKILL', 'SIGSTOP', 'SIGINT'], answer: 0, explain: 'Originally "hang up".' },
        { q: 'Which command shows RAM and swap usage?', choices: ['free -h', 'df -h', 'du -h', 'mem'], answer: 0, explain: 'df is disk space.' },
        { q: 'A 4-core server shows a load average of 8.0. What does it suggest?', choices: ['It is overloaded: twice as much work as cores', 'It is idle', 'It has 8 users', '8% CPU used'], answer: 0, explain: 'Compare load to core count.' },
        { q: 'Which command shows uptime and load averages?', choices: ['uptime', 'date', 'who -b', 'last'], answer: 0, explain: 'Also at the top of top.' },
        { q: 'Which ps form shows parent PIDs?', choices: ['ps -ef', 'ps aux', 'ps -u', 'ps -x'], answer: 0, explain: 'PPID column.' },
        { q: 'Which command shows processes as a parent/child tree?', choices: ['pstree', 'tree', 'ps -t', 'lsof'], answer: 0, explain: 'Shows how processes were started.' },
        { q: 'In top, which key sorts by memory use?', choices: ['M', 'P', 'K', 'Q'], answer: 0, explain: 'P sorts by CPU.' },
        { q: 'Why try "kill PID" before "kill -9 PID"?', choices: ['TERM lets the program clean up; KILL doesn\'t', 'kill -9 is slower', 'kill -9 needs root', 'TERM is the only one logged'], answer: 0, explain: 'KILL can leave corrupt files.' },
        { q: 'Which tool keeps a terminal session alive on a server so you can reattach later?', choices: ['tmux (or screen)', 'nohup', 'bg', 'cron'], answer: 0, explain: 'Detach with Ctrl+B d in tmux.' },
        { q: 'Which process state letter means "stopped"?', choices: ['T', 'S', 'R', 'D'], answer: 0, explain: 'R running, S sleeping, D disk wait, Z zombie.' },
        { q: 'Which directory holds a live folder for each process?', choices: ['/proc', '/run', '/var/run', '/dev'], answer: 0, explain: '/proc/<PID>/.' },
      ],
    },
  });
})();
