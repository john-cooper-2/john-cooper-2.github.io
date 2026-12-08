// study/data/linux-text-tools.js
// Text tools and the pipeline: grep (and regex basics), pipes, redirection (>, >>, 2>, <, 2>&1),
// sort, uniq, wc, cut, tr, sed, awk, tee, xargs, diff. Learn mode is 'cards'.
// Practice: a redirection sort, a command match, a quiz and flashcards.
(function () {
  'use strict';

  const REDIR = [
    { id: 'r1', text: 'Save ls output to files.txt, replacing what was there', answer: '>' },
    { id: 'r2', text: 'Overwrite report.txt with a new report', answer: '>' },
    { id: 'r3', text: 'Add a line to the end of a log without losing earlier lines', answer: '>>' },
    { id: 'r4', text: 'Append today\'s backup result to backup.log', answer: '>>' },
    { id: 'r5', text: 'Send error messages only to errors.txt', answer: '2>' },
    { id: 'r6', text: 'Throw away "Permission denied" messages from find', answer: '2>' },
    { id: 'r7', text: 'Feed the output of one command into another', answer: '|' },
    { id: 'r8', text: 'Count how many processes are running with ps and wc', answer: '|' },
  ];

  const CMDS = [
    { id: 'c1', term: 'grep -i error app.log', answer: 'Lines containing "error", any case' },
    { id: 'c2', term: 'grep -r "TODO" src/', answer: 'Search every file under src/' },
    { id: 'c3', term: 'grep -v "^#" config', answer: 'Lines that are not comments' },
    { id: 'c4', term: 'wc -l file', answer: 'Count lines' },
    { id: 'c5', term: 'sort | uniq -c', answer: 'Count how often each line appears' },
    { id: 'c6', term: 'cut -d: -f1 /etc/passwd', answer: 'First colon-separated field: usernames' },
    { id: 'c7', term: "sed 's/http:/https:/g' file", answer: 'Replace text on every line' },
    { id: 'c8', term: "awk '{print $1}' access.log", answer: 'Print the first whitespace-separated column' },
    { id: 'c9', term: 'tee out.txt', answer: 'Show output and save it to a file at once' },
    { id: 'c10', term: "tr 'a-z' 'A-Z'", answer: 'Translate characters, here to uppercase' },
    { id: 'c11', term: 'diff old.conf new.conf', answer: 'Show differences between two files' },
    { id: 'c12', term: 'sort -n', answer: 'Sort numerically' },
  ];

  StudyData.add({
    id: 'linux-text-tools',
    name: 'grep, man & Text Tools',

    terms: [
      { term: 'grep', def: 'Prints lines matching a pattern. -i ignore case, -v invert, -r recursive, -n line numbers, -c count, -E extended regex.' },
      { term: 'Regular expression', def: 'A pattern language: ^ start of line, $ end, . any character, * zero or more, [0-9] a digit.' },
      { term: 'Pipe (|)', def: 'Sends one command\'s standard output into the next command\'s standard input.' },
      { term: 'stdin / stdout / stderr', def: 'The three standard streams: input (0), output (1), errors (2).' },
      { term: '> and >>', def: 'Redirect stdout to a file: > overwrites, >> appends.' },
      { term: '2> and 2>&1', def: 'Redirect stderr to a file / send stderr to wherever stdout is going.' },
      { term: '<', def: 'Take stdin from a file.' },
      { term: 'sort / uniq', def: 'Sort lines / remove (or count with -c) adjacent duplicate lines. Sort before uniq.' },
      { term: 'wc', def: 'Word count: lines (-l), words (-w), bytes (-c).' },
      { term: 'cut', def: 'Extract columns: -d sets the delimiter, -f picks fields.' },
      { term: 'sed', def: 'Stream editor: find-and-replace and other edits on each line.' },
      { term: 'awk', def: 'A small language for processing columns of text.' },
      { term: 'tee', def: 'Copies its input to the screen and to a file.' },
      { term: 'xargs', def: 'Turns input lines into arguments for another command.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Unix tools each do one thing well. Pipes join them into something powerful. Pick a card, or press Play.',
      groups: [
        { id: 'grep', label: 'Searching' },
        { id: 'flow', label: 'Pipes and redirection' },
        { id: 'tools', label: 'Shaping text' },
      ],
      cards: [
        { id: 'grep', group: 'grep', title: 'grep', summary: 'Find lines that match.', code: { cmd: 'grep -in "failed password" /var/log/auth.log', out: '1042:Dec  8 03:12:44 srv sshd[812]: Failed password for root from 203.0.113.9\n1043:Dec  8 03:12:47 srv sshd[812]: Failed password for root from 203.0.113.9' }, facts: { '-i': 'Ignore case', '-v': 'Lines that DON\'T match', '-r': 'Search directories recursively', '-n': 'Show line numbers', '-c': 'Count matches', '-l': 'Only list file names', '-E': 'Extended regex (or egrep)', '-w': 'Whole words only' } },
        { id: 'regex', group: 'grep', title: 'Regex basics', summary: 'Patterns, not just words.', facts: { '^root': 'Lines starting with root', 'bash$': 'Lines ending with bash', '.': 'Any one character', '*': 'Zero or more of the previous', '[0-9]+': 'One or more digits (with -E)', 'a|b': 'a or b (with -E)' }, code: { cmd: "grep -E '^[0-9]{1,3}(\\.[0-9]{1,3}){3}' ips.txt", out: '(lines starting with an IPv4 address)' } },
        { id: 'man', group: 'grep', title: 'Reading man pages', summary: 'Find what you need fast.', text: 'Inside `man`, press `/` and type a word to search, `n` for the next match, `q` to quit. `man -k compress` finds commands about compression. See [kernel, shells and terminals](#linux-architecture).' },
        { id: 'streams', group: 'flow', title: 'Three streams', summary: 'stdin (0), stdout (1), stderr (2).', text: 'Normal output and error messages are separate streams, so you can save results while still seeing errors, or hide errors while keeping results.' },
        { id: 'pipe', group: 'flow', title: 'Pipes', summary: 'Output of one becomes input of the next.', code: { cmd: "cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -5", out: '   912 203.0.113.9\n   301 198.51.100.4\n   122 192.0.2.77\n    40 10.0.0.5\n    12 10.0.0.8' }, text: 'Top 5 IP addresses in a web log: take column 1, sort, count duplicates, sort by count, keep 5.' },
        { id: 'redir', group: 'flow', title: 'Redirection', summary: '>, >>, 2>, 2>&1, <.', facts: { 'cmd > f': 'stdout to f (overwrite)', 'cmd >> f': 'stdout to f (append)', 'cmd 2> f': 'stderr to f', 'cmd > f 2>&1': 'Both to f', 'cmd < f': 'stdin from f', 'cmd 2>/dev/null': 'Discard errors' }, warn: '`sort file > file` empties the file before sort reads it. Write to a new file instead.' },
        { id: 'tee', group: 'flow', title: 'tee & xargs', summary: 'Split a stream; build commands from lines.', code: { cmd: 'find . -name "*.tmp" | xargs rm', out: '$ ./build.sh | tee build.log     (watch it and keep a copy)' } },
        { id: 'sort', group: 'tools', title: 'sort, uniq, wc', summary: 'Order, de-duplicate, count.', facts: { 'sort -n': 'Numeric', 'sort -r': 'Reverse', 'sort -k2': 'By column 2', 'uniq -c': 'Count repeats (input must be sorted)', 'wc -l': 'Line count' } },
        { id: 'cut', group: 'tools', title: 'cut & tr', summary: 'Pick columns; swap characters.', code: { cmd: 'cut -d: -f1,7 /etc/passwd | head -3', out: 'root:/bin/bash\ndaemon:/usr/sbin/nologin\nbin:/usr/sbin/nologin' }, text: '`tr` translates or deletes characters: `tr -d \'\\r\'` removes Windows line endings.' },
        { id: 'sed', group: 'tools', title: 'sed', summary: 'Edit text in a stream.', code: { cmd: "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", out: '' }, text: '`s/old/new/` replaces the first match per line; add `g` for all. `-i` edits the file in place. `sed -n \'10,20p\'` prints lines 10–20.' },
        { id: 'awk', group: 'tools', title: 'awk', summary: 'Columns and simple logic.', code: { cmd: "awk -F: '$3 >= 1000 {print $1}' /etc/passwd", out: 'sam\nalex' }, text: 'Prints usernames with a UID of 1000 or more: the human accounts.' },
        { id: 'diff', group: 'tools', title: 'diff', summary: 'What changed between two files?', code: { cmd: 'diff sshd_config.bak sshd_config', out: '32c32\n< PermitRootLogin yes\n---\n> PermitRootLogin no' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'redir', label: 'Which operator?', type: 'sort', intro: '>, >>, 2> or a pipe? 8 rounds.' },
        { id: 'cmds', label: 'Commands', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: REDIR,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['>', '>>', '2>', '|'],
        question: 'Which operator?', noun: 'tasks',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ '>': 'Redirect output to a file, replacing it.', '>>': 'Redirect output to a file, appending.', '2>': 'Redirect the error stream.', '|': 'Pipe output into another command.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'cmds', label: 'Command → Does', items: CMDS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which command finds lines containing "error" in app.log, ignoring case?', choices: ['grep -i error app.log', 'grep -v error app.log', 'find -i error app.log', 'cat app.log -i error'], answer: 0, explain: '-i ignores case.' },
        { q: 'Which grep option shows lines that do NOT match?', choices: ['-v', '-i', '-n', '-c'], answer: 0, explain: 'Invert match.' },
        { q: 'Which grep option searches all files in a directory tree?', choices: ['-r', '-a', '-l', '-d'], answer: 0, explain: 'Recursive.' },
        { q: 'Which grep option prints the count of matching lines?', choices: ['-c', '-n', '-l', '-h'], answer: 0, explain: '-n adds line numbers.' },
        { q: 'In a regular expression, what does ^ mean?', choices: ['Start of the line', 'End of the line', 'Any character', 'Not'], answer: 0, explain: '$ is end of line. Inside [ ] ^ means "not".' },
        { q: 'What does > do?', choices: ['Redirects output to a file, overwriting it', 'Appends output to a file', 'Redirects errors', 'Pipes to another command'], answer: 0, explain: '>> appends.' },
        { q: 'What does >> do?', choices: ['Appends output to a file', 'Overwrites a file', 'Reads input from a file', 'Redirects errors'], answer: 0, explain: 'Earlier content is kept.' },
        { q: 'Which stream number is stderr?', choices: ['2', '0', '1', '3'], answer: 0, explain: '0 stdin, 1 stdout, 2 stderr.' },
        { q: 'How do you hide error messages from a command?', choices: ['cmd 2>/dev/null', 'cmd >/dev/null', 'cmd | null', 'cmd 0>/dev/null'], answer: 0, explain: 'Only stderr is discarded.' },
        { q: 'How do you send both output and errors to log.txt?', choices: ['cmd > log.txt 2>&1', 'cmd 2> log.txt', 'cmd | log.txt', 'cmd < log.txt'], answer: 0, explain: '2>&1 points stderr at stdout\'s destination.' },
        { q: 'What does the pipe | do?', choices: ['Sends one command\'s output to another\'s input', 'Runs two commands at once unrelated', 'Writes to a file', 'Comments out the rest of the line'], answer: 0, explain: 'The heart of the Unix toolbox.' },
        { q: 'Which command counts the lines in a file?', choices: ['wc -l', 'count -l', 'grep -l', 'ls -l'], answer: 0, explain: 'Word count, lines.' },
        { q: 'Why does "uniq" usually follow "sort"?', choices: ['uniq only removes adjacent duplicates', 'uniq sorts first anyway', 'sort removes duplicates', 'It doesn\'t matter'], answer: 0, explain: 'Sorting groups identical lines together.' },
        { q: 'Which command prints usernames from /etc/passwd?', choices: ['cut -d: -f1 /etc/passwd', 'cut -f1 /etc/passwd', 'grep -f1 /etc/passwd', 'sort -1 /etc/passwd'], answer: 0, explain: 'Fields are colon-separated.' },
        { q: 'Which sed command replaces every "cat" with "dog" on each line?', choices: ["sed 's/cat/dog/g'", "sed 's/cat/dog/'", "sed 'r/cat/dog/'", "sed -g cat dog"], answer: 0, explain: 'Without g only the first per line.' },
        { q: 'Which sed option edits a file in place?', choices: ['-i', '-e', '-n', '-r'], answer: 0, explain: 'Back it up first.' },
        { q: 'Which command prints the second column of space-separated text?', choices: ["awk '{print $2}'", "cut -f2", "sed -2", "grep $2"], answer: 0, explain: 'cut -f2 would need -d" " to split on spaces.' },
        { q: 'Which command shows output on screen and saves it to a file?', choices: ['tee', 'cat', 'more', 'echo'], answer: 0, explain: 'Like a T-junction in a pipe.' },
        { q: 'Which command sorts lines numerically in reverse?', choices: ['sort -rn', 'sort -n', 'sort -r', 'sort -u'], answer: 0, explain: 'Largest first.' },
        { q: 'Which command converts text to uppercase?', choices: ["tr 'a-z' 'A-Z'", "sed upper", "awk -u", "cut -U"], answer: 0, explain: 'tr translates character sets.' },
        { q: 'Which command shows the differences between two config files?', choices: ['diff', 'cmp -s', 'comm -3', 'cat'], answer: 0, explain: 'diff shows changed lines.' },
        { q: 'Why does "sort data.txt > data.txt" leave data.txt empty?', choices: ['The shell truncates the file before sort reads it', 'sort can\'t read text', 'It needs >>', 'sort deletes input files'], answer: 0, explain: 'Redirect to a different file.' },
        { q: 'Which turns a list of file names into arguments for rm?', choices: ['xargs', 'tee', 'cut', 'tr'], answer: 0, explain: 'find … | xargs rm.' },
        { q: 'Which grep pattern matches lines ending in "bash"?', choices: ['bash$', '^bash', 'bash*', '.bash'], answer: 0, explain: '$ anchors the end.' },
        { q: 'Which grep option matches whole words only, so "cat" doesn\'t match "concatenate"?', choices: ['-w', '-x', '-o', '-s'], answer: 0, explain: '-x matches whole lines.' },
        { q: 'Which command reads input from a file instead of the keyboard?', choices: ['cmd < file', 'cmd > file', 'cmd | file', 'cmd 2> file'], answer: 0, explain: '< redirects stdin.' },
        { q: 'Which command counts failed SSH logins in auth.log?', choices: ['grep "Failed password" /var/log/auth.log | wc -l', 'wc auth.log', 'cat auth.log | sort', 'find auth.log -failed'], answer: 0, explain: 'Find the lines, then count them.' },
        { q: 'Inside man, which key quits?', choices: ['q', 'Esc', 'Ctrl+Q', 'x'], answer: 0, explain: '/ searches, n finds the next match.' },
      ],
    },
  });
})();
