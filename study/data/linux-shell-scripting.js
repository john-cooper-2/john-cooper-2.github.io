// study/data/linux-shell-scripting.js
// Shell scripting and scheduling: variables, environment and PATH, quoting, shebang, exit codes,
// if/for/while, arguments, functions, aliases and .bashrc, history, cron and at.
// Learn mode is 'cards'. Practice: a cron match, a quoting sort, a quiz and flashcards.
(function () {
  'use strict';

  const CRON = [
    { id: 'c1', term: '0 2 * * *', answer: 'Every day at 02:00' },
    { id: 'c2', term: '*/15 * * * *', answer: 'Every 15 minutes' },
    { id: 'c3', term: '0 9 * * 1-5', answer: '09:00 Monday to Friday' },
    { id: 'c4', term: '30 23 * * 0', answer: '23:30 every Sunday' },
    { id: 'c5', term: '0 0 1 * *', answer: 'Midnight on the 1st of each month' },
    { id: 'c6', term: '0 * * * *', answer: 'At the start of every hour' },
    { id: 'c7', term: '@reboot', answer: 'Once, when the system starts' },
    { id: 'c8', term: '0 6,18 * * *', answer: 'At 06:00 and 18:00 every day' },
  ];

  const QUOTES = [
    { id: 'q1', text: "echo 'Cost: $5'  prints  Cost: $5", answer: 'Single quotes' },
    { id: 'q2', text: 'Keep everything literal, no variables expanded', answer: 'Single quotes' },
    { id: 'q3', text: "Print the text $HOME without expanding it", answer: 'Single quotes' },
    { id: 'q4', text: 'echo "Hello $USER"  prints  Hello sam', answer: 'Double quotes' },
    { id: 'q5', text: 'Keep spaces in a file name but still expand $var', answer: 'Double quotes' },
    { id: 'q6', text: 'Safely use "$1" when the argument may contain spaces', answer: 'Double quotes' },
    { id: 'q7', text: 'Put the output of date into a variable', answer: 'Command substitution' },
    { id: 'q8', text: 'today=$(date +%F)', answer: 'Command substitution' },
  ];

  StudyData.add({
    id: 'linux-shell-scripting',
    name: 'Shell Scripting & Scheduling',

    terms: [
      { term: 'Shell script', def: 'A text file of shell commands run in order. Made executable with chmod +x.' },
      { term: 'Shebang', def: 'The first line, such as #!/bin/bash, naming the interpreter that runs the script.' },
      { term: 'Variable', def: 'name=value (no spaces around =), read as $name or ${name}.' },
      { term: 'Environment variable', def: 'A variable exported to child processes: PATH, HOME, USER, SHELL.' },
      { term: 'PATH', def: 'The list of directories the shell searches for commands, separated by colons.' },
      { term: 'Exit status', def: 'A number a command returns: 0 means success, anything else failure. Read with $?.' },
      { term: '$1, $2, $@, $#', def: 'Script arguments: the first, second, all of them, and how many.' },
      { term: 'Command substitution', def: '$(command) is replaced by the command\'s output.' },
      { term: 'alias', def: 'A shortcut for a command, such as alias ll=\'ls -alh\'.' },
      { term: '~/.bashrc', def: 'Runs for each new interactive bash shell: aliases, prompt, PATH changes.' },
      { term: 'cron', def: 'The scheduler for repeating jobs. Each user edits their table with crontab -e.' },
      { term: 'at', def: 'Runs a job once at a given time.' },
      { term: 'history', def: 'Lists previous commands. !! repeats the last; Ctrl+R searches.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Anything you type, you can save in a script and schedule. Pick a card, or press Play.',
      groups: [
        { id: 'env', label: 'The shell environment' },
        { id: 'script', label: 'Writing scripts' },
        { id: 'sched', label: 'Scheduling' },
      ],
      cards: [
        { id: 'vars', group: 'env', title: 'Variables & export', summary: 'name=value, then $name.', code: { cmd: 'name="Sam"; echo "Hi $name"', out: 'Hi Sam\n$ export EDITOR=nano     (now child processes see it too)\n$ env | grep EDITOR\nEDITOR=nano' }, warn: '`name = "Sam"` (with spaces) fails: the shell tries to run a command called name.' },
        { id: 'path', group: 'env', title: 'PATH', summary: 'Where the shell looks for commands.', code: { cmd: 'echo $PATH', out: '/usr/local/bin:/usr/bin:/bin:/home/sam/.local/bin' }, text: 'The current directory isn\'t on PATH, which is why you run your own script as `./script.sh`. Add to PATH in ~/.bashrc: `export PATH="$PATH:$HOME/bin"`.' },
        { id: 'rc', group: 'env', title: '.bashrc, aliases & history', summary: 'Customise your shell.', facts: { '~/.bashrc': 'Each interactive shell', '~/.profile / ~/.bash_profile': 'Login shells', 'alias ll=\'ls -alh\'': 'A shortcut', 'source ~/.bashrc': 'Reload without logging out', 'history / !! / Ctrl+R': 'Previous commands' } },
        { id: 'quote', group: 'env', title: 'Quoting', summary: 'Single, double, and $( ).', facts: { "'single'": 'Everything literal', '"double"': 'Spaces kept; $variables and $(commands) expanded', '$(cmd)': 'Replaced by the command\'s output', '\\': 'Escape one character' } },
        { id: 'shebang', group: 'script', title: 'A first script', summary: 'Shebang, chmod +x, run.', code: { cmd: 'cat backup.sh', out: '#!/bin/bash\n# Back up the site with today\'s date\nset -euo pipefail\ndest="/backups/site-$(date +%F).tar.gz"\ntar -czf "$dest" /var/www/site\necho "Saved $dest"\n\n$ chmod +x backup.sh && ./backup.sh' }, text: '`set -euo pipefail` stops the script on errors, unset variables and failed pipes.' },
        { id: 'exit', group: 'script', title: 'Exit codes', summary: '0 is success.', code: { cmd: 'grep -q root /etc/passwd; echo $?', out: '0' }, text: '`&&` runs the next command only if the first succeeded; `||` only if it failed: `mkdir logs || echo "failed"`.' },
        { id: 'args', group: 'script', title: 'Arguments', summary: '$1, $2, $@, $#, $0.', code: { cmd: './greet.sh Sam Alex', out: '# inside: echo "$# names: $@"  →  2 names: Sam Alex\n# $0 is the script name, $1 is Sam' } },
        { id: 'if', group: 'script', title: 'if & tests', summary: 'Decide.', code: { cmd: 'cat check.sh', out: 'if [ -f /etc/nginx/nginx.conf ]; then\n  echo "config exists"\nelif [ "$1" = "force" ]; then\n  echo "forcing"\nelse\n  echo "missing" >&2; exit 1\nfi' }, facts: { '-f / -d': 'Is a file / directory', '-z': 'String is empty', '-eq -ne -lt -gt': 'Number comparisons', '= / !=': 'String comparisons' } },
        { id: 'loops', group: 'script', title: 'for & while', summary: 'Repeat.', code: { cmd: 'for f in *.log; do gzip "$f"; done', out: '$ while read -r user; do id "$user"; done < users.txt' } },
        { id: 'func', group: 'script', title: 'Functions', summary: 'Name a block of commands.', code: { cmd: 'cat lib.sh', out: 'log() { echo "$(date +%T) $*"; }\nlog "starting backup"' } },
        { id: 'cron', group: 'sched', title: 'cron', summary: 'minute hour day-of-month month day-of-week.', code: { cmd: 'crontab -e', out: '# m  h  dom mon dow  command\n  0  2  *   *   *    /home/sam/backup.sh >> /home/sam/backup.log 2>&1' }, facts: { 'crontab -l': 'List your jobs', 'crontab -e': 'Edit them', '/etc/crontab, /etc/cron.d/': 'System jobs (with a user field)', '/etc/cron.daily/': 'Scripts run daily' }, warn: 'cron runs with a minimal PATH and no terminal: use full paths and redirect output to a log.' },
        { id: 'at', group: 'sched', title: 'at & systemd timers', summary: 'One-off jobs, and the systemd way.', code: { cmd: 'echo "systemctl restart app" | at 03:00', out: 'job 4 at Tue Dec  9 03:00:00 2026\n$ atq   (list)    $ atrm 4   (remove)' }, text: 'systemd timers (`systemctl list-timers`) are an alternative to cron with logging built in.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'cron', label: 'Read the cron', type: 'match' },
        { id: 'quotes', label: 'Quoting', type: 'sort', intro: 'Single quotes, double quotes or command substitution? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: QUOTES,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['Single quotes', 'Double quotes', 'Command substitution'],
        question: 'Which do you need?', noun: 'cases',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ 'Single quotes': 'Single quotes keep everything literal.', 'Double quotes': 'Double quotes keep spaces but expand variables.', 'Command substitution': '$(…) inserts a command\'s output.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'cron', label: 'Schedule → Meaning', items: CRON, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'What is the first line of a bash script that names its interpreter?', choices: ['#!/bin/bash', '//bash', '<?bash', '@echo bash'], answer: 0, explain: 'The shebang.' },
        { q: 'Which command makes script.sh executable?', choices: ['chmod +x script.sh', 'exec script.sh', 'chown +x script.sh', 'run script.sh'], answer: 0, explain: 'Then run ./script.sh.' },
        { q: 'Why run your own script as ./script.sh instead of script.sh?', choices: ['The current directory isn\'t on PATH', 'The dot makes it run as root', 'Scripts need a dot to be read', 'It runs faster'], answer: 0, explain: './ gives an explicit path.' },
        { q: 'Which line correctly sets a variable?', choices: ['name="Sam"', 'name = "Sam"', '$name="Sam"', 'set name "Sam"'], answer: 0, explain: 'No spaces around =.' },
        { q: 'Which variable holds the exit status of the last command?', choices: ['$?', '$!', '$#', '$0'], answer: 0, explain: '0 means success.' },
        { q: 'What exit status means success?', choices: ['0', '1', '-1', '255'], answer: 0, explain: 'Any non-zero is a failure.' },
        { q: 'Which variable holds the number of arguments passed to a script?', choices: ['$#', '$@', '$1', '$?'], answer: 0, explain: '$@ is all of them.' },
        { q: 'What does echo \'$HOME\' print?', choices: ['$HOME', '/home/sam', 'Nothing', 'An error'], answer: 0, explain: 'Single quotes prevent expansion.' },
        { q: 'What does echo "$HOME" print?', choices: ['/home/sam (your home directory)', '$HOME', '"$HOME"', 'Nothing'], answer: 0, explain: 'Double quotes expand variables.' },
        { q: 'Which syntax inserts a command\'s output?', choices: ['$(command)', '${command}', '$[command]', '@(command)'], answer: 0, explain: 'Backticks also work but nest badly.' },
        { q: 'Which command makes a variable visible to programs started from the shell?', choices: ['export', 'set', 'local', 'declare -r'], answer: 0, explain: 'It becomes an environment variable.' },
        { q: 'What does PATH contain?', choices: ['Directories searched for commands', 'Your home directory', 'The current directory', 'The shell\'s name'], answer: 0, explain: 'Colon-separated.' },
        { q: 'Which file usually holds a user\'s aliases?', choices: ['~/.bashrc', '/etc/passwd', '~/.ssh/config', '/etc/aliases'], answer: 0, explain: '/etc/aliases is for mail.' },
        { q: 'How do you reload ~/.bashrc without logging out?', choices: ['source ~/.bashrc', 'reload bashrc', 'bash -r', 'exec .bashrc'], answer: 0, explain: 'Or ". ~/.bashrc".' },
        { q: 'Which command repeats the previous command?', choices: ['!!', '!$', '$$', '..'], answer: 0, explain: 'sudo !! reruns it with sudo.' },
        { q: 'Which keys search back through command history?', choices: ['Ctrl+R', 'Ctrl+H', 'Ctrl+S', 'Ctrl+F'], answer: 0, explain: 'Reverse incremental search.' },
        { q: 'In "cmd1 && cmd2", when does cmd2 run?', choices: ['Only if cmd1 succeeds', 'Only if cmd1 fails', 'Always', 'In parallel'], answer: 0, explain: '|| runs on failure.' },
        { q: 'Which test checks that a file exists and is a regular file?', choices: ['[ -f file ]', '[ -d file ]', '[ -z file ]', '[ -x file ]'], answer: 0, explain: '-d is a directory.' },
        { q: 'Which operator compares numbers for equality in [ ]?', choices: ['-eq', '==', '=', '-is'], answer: 0, explain: '= compares strings.' },
        { q: 'What are the five time fields of a cron entry, in order?', choices: ['Minute, hour, day of month, month, day of week', 'Hour, minute, day, month, year', 'Second, minute, hour, day, month', 'Day, month, year, hour, minute'], answer: 0, explain: 'm h dom mon dow.' },
        { q: 'What does "0 2 * * *" mean in cron?', choices: ['Every day at 02:00', 'Every 2 minutes', 'At 00:02', 'On the 2nd of every month'], answer: 0, explain: 'Minute 0, hour 2.' },
        { q: 'What does "*/10 * * * *" mean?', choices: ['Every 10 minutes', 'At 10 minutes past every hour', 'Every 10 hours', '10 times a day'], answer: 0, explain: 'Step values with /.' },
        { q: 'Which command edits your crontab?', choices: ['crontab -e', 'cron -e', 'vi /etc/cron', 'at -e'], answer: 0, explain: 'crontab -l lists it.' },
        { q: 'A script works in the terminal but fails from cron. What is a likely cause?', choices: ['cron\'s minimal PATH and environment', 'cron can\'t run bash', 'Scripts must be in /etc', 'cron runs as root always'], answer: 0, explain: 'Use full paths and log output.' },
        { q: 'Which command runs a job once at a set time?', choices: ['at', 'cron', 'nohup', 'sleep'], answer: 0, explain: 'atq lists queued jobs.' },
        { q: 'Which loops over every .log file in the directory?', choices: ['for f in *.log; do …; done', 'while *.log; do …; done', 'foreach (*.log)', 'loop *.log'], answer: 0, explain: 'The shell expands the wildcard.' },
        { q: 'Why quote "$file" in scripts?', choices: ['So names with spaces stay one argument', 'Quotes make it faster', 'It is required syntax for all variables', 'It hides the value'], answer: 0, explain: 'Unquoted, "my file.txt" becomes two arguments.' },
        { q: 'What does "set -e" do in a script?', choices: ['Stops the script when a command fails', 'Enables echo', 'Exports every variable', 'Enables debugging output'], answer: 0, explain: 'set -x prints each command.' },
      ],
    },
  });
})();
