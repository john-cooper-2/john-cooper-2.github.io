// study/data/linux-file-management.js
// Managing files: touch, mkdir, cp, mv, rm, ln, find, locate, file, stat, wildcards, archives
// (tar, gzip) and viewing files (cat, less, head, tail). Learn mode is 'cards'.
// Practice: a command match, a pick-the-command sort, a quiz and flashcards.
(function () {
  'use strict';

  const CMDS = [
    { id: 'c1', term: 'mkdir -p a/b/c', answer: 'Make nested directories in one go' },
    { id: 'c2', term: 'cp -r src/ dest/', answer: 'Copy a directory and everything in it' },
    { id: 'c3', term: 'mv old.txt new.txt', answer: 'Rename a file' },
    { id: 'c4', term: 'rm -r folder', answer: 'Delete a directory and its contents' },
    { id: 'c5', term: 'rmdir folder', answer: 'Remove an empty directory' },
    { id: 'c6', term: 'touch notes.txt', answer: 'Create an empty file or update its timestamp' },
    { id: 'c7', term: 'ln -s /opt/app/bin/app app', answer: 'Create a symbolic link' },
    { id: 'c8', term: 'find / -name "*.conf"', answer: 'Search the tree for files by name' },
    { id: 'c9', term: 'tar -czf backup.tar.gz dir/', answer: 'Create a gzip-compressed archive' },
    { id: 'c10', term: 'tar -xzf backup.tar.gz', answer: 'Extract a gzip-compressed archive' },
    { id: 'c11', term: 'tail -f /var/log/syslog', answer: 'Follow a log as new lines arrive' },
    { id: 'c12', term: 'file mystery.bin', answer: 'Identify what kind of data a file holds' },
  ];

  const WHICH = [
    { id: 'w1', text: 'Read a 50,000-line log one page at a time', answer: 'less' },
    { id: 'w2', text: 'Scroll back and search inside a long file', answer: 'less' },
    { id: 'w3', text: 'Print a short config file to the screen', answer: 'cat' },
    { id: 'w4', text: 'Join two files together into one', answer: 'cat' },
    { id: 'w5', text: 'See the first 10 lines of a CSV', answer: 'head' },
    { id: 'w6', text: 'Check a file\'s header row only', answer: 'head' },
    { id: 'w7', text: 'See the last 20 lines of a log', answer: 'tail' },
    { id: 'w8', text: 'Watch a log live while restarting a service', answer: 'tail' },
  ];

  StudyData.add({
    id: 'linux-file-management',
    name: 'Managing Files',

    terms: [
      { term: 'cp', def: 'Copy files. -r for directories, -i to ask before overwriting, -p to keep permissions and times.' },
      { term: 'mv', def: 'Move or rename files and directories.' },
      { term: 'rm', def: 'Remove files. -r for directories, -f to force without asking. There is no recycle bin.' },
      { term: 'mkdir / rmdir', def: 'Make a directory (-p for parents) / remove an empty directory.' },
      { term: 'touch', def: 'Create an empty file, or update an existing file\'s timestamp.' },
      { term: 'Symbolic (soft) link', def: 'A pointer to another path (ln -s). Breaks if the target moves or is deleted.' },
      { term: 'Hard link', def: 'A second name for the same inode (ln). The data stays until every name is removed.' },
      { term: 'Wildcards (globbing)', def: '* matches anything, ? one character, [abc] one of a set. The shell expands them.' },
      { term: 'find', def: 'Searches the directory tree live, by name, size, time, owner, type and more.' },
      { term: 'locate', def: 'Searches a prebuilt database of file names: fast but can be out of date (updatedb refreshes it).' },
      { term: 'tar', def: 'Bundles files into one archive; -z adds gzip compression, -j bzip2, -J xz.' },
      { term: 'less', def: 'A pager for reading long files: scroll, / to search, q to quit.' },
      { term: 'head / tail', def: 'Show the first / last lines of a file (10 by default). tail -f follows new lines.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Create, copy, move, delete, link, find, archive and read files. Pick a card, or press Play.',
      groups: [
        { id: 'basic', label: 'Creating and moving' },
        { id: 'links', label: 'Links and wildcards' },
        { id: 'find', label: 'Finding' },
        { id: 'view', label: 'Reading and archiving' },
      ],
      cards: [
        { id: 'create', group: 'basic', title: 'touch & mkdir', summary: 'Make files and directories.', code: { cmd: 'mkdir -p projects/site/css && touch projects/site/index.html', out: '' }, text: '`-p` creates any missing parent directories, and doesn\'t complain if they already exist.' },
        { id: 'cp', group: 'basic', title: 'cp', summary: 'Copy.', code: { cmd: 'cp -rv photos/ /mnt/backup/', out: "'photos/a.jpg' -> '/mnt/backup/photos/a.jpg'\n'photos/b.jpg' -> '/mnt/backup/photos/b.jpg'" }, facts: { '-r': 'Recursive (directories)', '-i': 'Ask before overwriting', '-p': 'Preserve mode, owner, times', '-v': 'Show what\'s copied' } },
        { id: 'mv', group: 'basic', title: 'mv', summary: 'Move or rename: same command.', text: '`mv draft.txt final.txt` renames. `mv final.txt ~/Documents/` moves. Moving within one filesystem is instant: only the name changes.' },
        { id: 'rm', group: 'basic', title: 'rm & rmdir', summary: 'Delete, permanently.', facts: { 'rm file': 'Delete a file', 'rm -r dir': 'Delete a directory tree', 'rm -i': 'Confirm each one', rmdir: 'Only removes empty directories' }, warn: '`rm -rf` with a wrong path (or a stray space, as in `rm -rf / tmp`) can destroy a system. There is no undo.' },
        { id: 'ln', group: 'links', title: 'Hard & symbolic links', summary: 'Two ways to give a file another name.', code: { cmd: 'ln -s /etc/nginx/sites-available/site /etc/nginx/sites-enabled/site', out: '$ ls -l /etc/nginx/sites-enabled\nlrwxrwxrwx 1 root root 34 Dec 8 site -> /etc/nginx/sites-available/site' }, facts: { Symbolic: 'Points at a path; can cross filesystems and link directories', Hard: 'Same inode; same filesystem only; no directories' } },
        { id: 'glob', group: 'links', title: 'Wildcards', summary: '*, ? and [ ].', facts: { '*.log': 'Every name ending .log', 'file?.txt': 'file1.txt, fileA.txt', '[abc]*': 'Names starting a, b or c', '{a,b}.txt': 'Brace expansion: a.txt b.txt' }, text: 'The **shell** expands wildcards before the command runs. Check with `echo rm *.tmp` before running `rm *.tmp`.' },
        { id: 'find', group: 'find', title: 'find', summary: 'Search live by name, type, size, time, owner.', code: { cmd: 'find /var/log -name "*.log" -size +100M -mtime -7', out: '/var/log/app/debug.log' }, facts: { '-name / -iname': 'By name (-iname ignores case)', '-type f / d': 'Files / directories', '-size +100M': 'Bigger than 100 MB', '-mtime -7': 'Modified in the last 7 days', '-user sam': 'Owned by sam', '-exec … {} \\;': 'Run a command on each result' } },
        { id: 'locate', group: 'find', title: 'locate, which & whereis', summary: 'Faster lookups.', facts: { locate: 'Database search; run updatedb first', 'which python3': 'Path of the program the shell would run', whereis: 'Binary, source and man page locations' } },
        { id: 'info', group: 'find', title: 'file & stat', summary: 'What is it, and its details.', code: { cmd: 'file report', out: 'report: PDF document, version 1.7\n$ stat report\n  Size: 48213   Blocks: 96   IO Block: 4096   regular file\nAccess: (0644/-rw-r--r--)  Uid: ( 1000/ sam)' }, text: 'Linux doesn\'t rely on extensions; `file` reads the contents.' },
        { id: 'view', group: 'view', title: 'cat, less, head, tail', summary: 'Reading files.', facts: { cat: 'Print whole file (and join files)', less: 'Page through: space, b, /search, q', 'head -n 5': 'First 5 lines', 'tail -n 20': 'Last 20 lines', 'tail -f': 'Follow new lines' } },
        { id: 'tar', group: 'view', title: 'tar & compression', summary: 'Bundle and shrink.', code: { cmd: 'tar -czvf site-backup.tar.gz /var/www', out: '$ tar -tzf site-backup.tar.gz   (list contents)\n$ tar -xzf site-backup.tar.gz   (extract)' }, facts: { '-c / -x / -t': 'Create / extract / list', '-z / -j / -J': 'gzip / bzip2 / xz', '-f': 'Archive file name (comes last in the group)', Others: 'gzip, gunzip, zip, unzip' } },
        { id: 'editors', group: 'view', title: 'Editing files', summary: 'nano and vi/vim.', facts: { nano: 'Simple: Ctrl+O saves, Ctrl+X exits', vi: 'i to insert, Esc then :wq to save and quit, :q! to quit without saving' } },
      ],
    },

    practice: {
      tabs: [
        { id: 'cmds', label: 'Commands', type: 'match' },
        { id: 'view', label: 'Which viewer?', type: 'sort', intro: 'cat, less, head or tail? 8 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: WHICH,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['cat', 'less', 'head', 'tail'],
        question: 'Which command?', noun: 'jobs',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ cat: 'cat prints the whole file at once, or joins files.', less: 'less pages through big files and searches them.', head: 'head shows the start of a file.', tail: 'tail shows the end, and -f follows it live.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'cmds', label: 'Command → Does', items: CMDS, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which command renames report.txt to final.txt?', choices: ['mv report.txt final.txt', 'cp report.txt final.txt', 'rename -f report.txt', 'ren report.txt final.txt'], answer: 0, explain: 'mv moves or renames.' },
        { q: 'Which command copies a directory and all its contents?', choices: ['cp -r', 'cp -a only for files', 'mv -r', 'copy /s'], answer: 0, explain: '-r is recursive (-a also preserves attributes).' },
        { q: 'Which command deletes a non-empty directory?', choices: ['rm -r dir', 'rmdir dir', 'del dir', 'rm dir'], answer: 0, explain: 'rmdir only works on empty directories.' },
        { q: 'Which option makes mkdir create missing parent directories?', choices: ['-p', '-r', '-a', '-f'], answer: 0, explain: 'mkdir -p a/b/c.' },
        { q: 'Which command creates an empty file?', choices: ['touch', 'mkfile', 'new', 'cat'], answer: 0, explain: 'It also updates timestamps on existing files.' },
        { q: 'Which command creates a symbolic link?', choices: ['ln -s target linkname', 'ln target linkname', 'link -s', 'cp -l'], answer: 0, explain: 'Without -s, ln makes a hard link.' },
        { q: 'A symbolic link\'s target is deleted. What happens?', choices: ['The link breaks (dangling link)', 'The data is kept', 'The link becomes a copy', 'The link is deleted too'], answer: 0, explain: 'A hard link would keep the data.' },
        { q: 'Which statement about hard links is true?', choices: ['They share the same inode and must be on the same filesystem', 'They can point to directories', 'They break when the original name is deleted', 'They have their own data copy'], answer: 0, explain: 'Data remains until all names are removed.' },
        { q: 'Which wildcard matches exactly one character?', choices: ['?', '*', '!', '#'], answer: 0, explain: '* matches any number of characters.' },
        { q: 'Which command finds files named *.conf under /etc?', choices: ['find /etc -name "*.conf"', 'locate -d /etc conf', 'grep /etc *.conf', 'ls -find /etc'], answer: 0, explain: 'Quote the pattern so the shell doesn\'t expand it first.' },
        { q: 'Which find option searches for files larger than 1 GB?', choices: ['-size +1G', '-big 1G', '-larger 1G', '-s >1G'], answer: 0, explain: '+ means more than.' },
        { q: 'locate can\'t find a file created a minute ago. Why?', choices: ['Its database hasn\'t been updated (run updatedb)', 'locate only searches /home', 'The file is hidden', 'locate needs root'], answer: 0, explain: 'find searches live; locate uses a database.' },
        { q: 'Which command shows the full path of the program that runs for "python3"?', choices: ['which python3', 'find python3', 'whatis python3', 'type -f python3'], answer: 0, explain: 'It searches your PATH.' },
        { q: 'Which command identifies a file\'s type by reading its contents?', choices: ['file', 'stat', 'type', 'ls -t'], answer: 0, explain: 'Linux doesn\'t depend on extensions.' },
        { q: 'Which command follows a log file as new lines are written?', choices: ['tail -f', 'head -f', 'less -n', 'cat -f'], answer: 0, explain: 'Ctrl+C stops it.' },
        { q: 'Which command shows the first 5 lines of a file?', choices: ['head -n 5 file', 'tail -n 5 file', 'less -5 file', 'cat -5 file'], answer: 0, explain: 'head defaults to 10.' },
        { q: 'In less, which key searches forward?', choices: ['/', '?', 's', 'f'], answer: 0, explain: '? searches backward; n repeats; q quits.' },
        { q: 'Which tar command creates a gzip-compressed archive of /home/sam?', choices: ['tar -czf sam.tar.gz /home/sam', 'tar -xzf sam.tar.gz /home/sam', 'tar -tf sam.tar /home/sam', 'gzip -r /home/sam'], answer: 0, explain: 'c create, z gzip, f file.' },
        { q: 'Which tar option extracts an archive?', choices: ['-x', '-c', '-t', '-z'], answer: 0, explain: '-t lists the contents.' },
        { q: 'Which tar option lists an archive\'s contents without extracting?', choices: ['-t', '-x', '-c', '-v'], answer: 0, explain: 'tar -tzf file.tar.gz.' },
        { q: 'Which cp option asks before overwriting an existing file?', choices: ['-i', '-f', '-n', '-u'], answer: 0, explain: 'Interactive.' },
        { q: 'You deleted a file with rm. How do you restore it from the trash?', choices: ['You can\'t: rm doesn\'t use a trash; restore from backup', 'rm -u', 'undo', 'mv ~/.trash'], answer: 0, explain: 'Command-line deletes are permanent.' },
        { q: 'In vi, how do you save and quit?', choices: ['Esc, then :wq', 'Ctrl+S then Ctrl+Q', ':q! only', 'Ctrl+X'], answer: 0, explain: ':q! quits without saving.' },
        { q: 'In nano, which keys exit?', choices: ['Ctrl+X', 'Esc :q', 'Ctrl+C', 'Alt+F4'], answer: 0, explain: 'Ctrl+O writes the file.' },
        { q: 'Which command shows a file\'s size, permissions, inode and timestamps?', choices: ['stat', 'file', 'du', 'wc'], answer: 0, explain: 'Detailed metadata.' },
        { q: 'Before running "rm *.bak", how can you check what it will delete?', choices: ['echo rm *.bak (or ls *.bak)', 'rm -n *.bak', 'rm --dry *.bak', 'You can\'t'], answer: 0, explain: 'The shell expands the wildcard so you can see the list.' },
        { q: 'Which find option runs a command on every match?', choices: ['-exec cmd {} \\;', '-run', '-do', '| each'], answer: 0, explain: 'Or pipe to xargs.' },
        { q: 'Which command joins part1 and part2 into whole.txt?', choices: ['cat part1 part2 > whole.txt', 'join part1 part2', 'cp part1 part2 whole.txt', 'mv part1 part2 whole.txt'], answer: 0, explain: 'cat concatenates.' },
      ],
    },
  });
})();
