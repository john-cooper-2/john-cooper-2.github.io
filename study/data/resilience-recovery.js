// study/data/resilience-recovery.js
// Resilience and recovery: high availability, RAID, power, backups (full/incremental/differential,
// 3-2-1, snapshots, replication), sites (hot/warm/cold), RPO/RTO/MTTR/MTBF, and testing.
// Learn mode is 'cards'. Practice: a metric sort, a site/backup match, a quiz and flashcards.
(function () {
  'use strict';

  const METRICS = [
    { id: 'r1', text: 'We can lose at most 4 hours of data', answer: 'RPO' },
    { id: 'r2', text: 'Decides how often backups must run', answer: 'RPO' },
    { id: 'r3', text: 'Database replicated every 5 minutes to meet this', answer: 'RPO' },
    { id: 'r4', text: 'The shop must be back online within 2 hours', answer: 'RTO' },
    { id: 'r5', text: 'How long the business can tolerate the system being down', answer: 'RTO' },
    { id: 'r6', text: 'Decides whether a hot or cold site is needed', answer: 'RTO' },
    { id: 'r7', text: 'Average time it takes to repair a failed disk array', answer: 'MTTR' },
    { id: 'r8', text: 'Lowered by keeping spare parts on site', answer: 'MTTR' },
    { id: 'r9', text: 'A drive runs 1.2 million hours on average before failing', answer: 'MTBF' },
    { id: 'r10', text: 'Higher means more reliable hardware', answer: 'MTBF' },
  ];

  const MATCH = [
    { id: 'm1', term: 'Hot site', answer: 'Fully equipped with current data; switch over in minutes' },
    { id: 'm2', term: 'Warm site', answer: 'Hardware ready, data needs restoring; hours to days' },
    { id: 'm3', term: 'Cold site', answer: 'Space and power only; weeks to bring up' },
    { id: 'm4', term: 'Full backup', answer: 'Everything, every time; slowest backup, fastest restore' },
    { id: 'm5', term: 'Incremental backup', answer: 'Changes since the last backup of any kind' },
    { id: 'm6', term: 'Differential backup', answer: 'Changes since the last full backup' },
    { id: 'm7', term: 'Snapshot', answer: 'Point-in-time image of a VM or volume' },
    { id: 'm8', term: 'Replication', answer: 'Continuous copying of data to another system' },
    { id: 'm9', term: 'UPS', answer: 'Battery power for minutes during an outage' },
    { id: 'm10', term: 'Generator', answer: 'Long-term power during extended outages' },
  ];

  StudyData.add({
    id: 'resilience-recovery',
    name: 'Resilience, Backups & Recovery',

    terms: [
      { term: 'High availability', def: 'Designing systems to stay up, usually with redundancy and failover. Often measured in "nines" (99.999%).' },
      { term: 'RAID 0', def: 'Striping across disks: fast, no redundancy. One failure loses everything.' },
      { term: 'RAID 1', def: 'Mirroring: two copies. Survives one disk failure.' },
      { term: 'RAID 5', def: 'Striping with distributed parity, at least 3 disks. Survives one disk failure.' },
      { term: 'RAID 6', def: 'Striping with double parity, at least 4 disks. Survives two disk failures.' },
      { term: 'RAID 10', def: 'A stripe of mirrors, at least 4 disks: fast and redundant.' },
      { term: 'RPO', def: 'Recovery point objective: the maximum acceptable data loss, measured in time.' },
      { term: 'RTO', def: 'Recovery time objective: the maximum acceptable time to restore service.' },
      { term: 'MTTR', def: 'Mean time to repair: average time to fix a failure.' },
      { term: 'MTBF', def: 'Mean time between failures: average running time between failures of a repairable system.' },
      { term: '3-2-1 rule', def: 'Three copies of data, on two kinds of media, with one off-site.' },
      { term: 'Immutable backup', def: 'A backup that can\'t be changed or deleted for a set time, protecting it from ransomware.' },
      { term: 'Platform diversity', def: 'Using different vendors or technologies so one flaw can\'t take everything down.' },
      { term: 'Continuity of operations (COOP)', def: 'Plans to keep essential functions running during a disruption.' },
    ],

    learn: {
      view: 'cards',
      intro: 'Things will fail. Resilience keeps them running; recovery brings them back. Pick a card, or press Play.',
      groups: [
        { id: 'ha', label: 'Staying up' },
        { id: 'backup', label: 'Backups' },
        { id: 'sites', label: 'Sites and plans' },
        { id: 'metrics', label: 'Measuring' },
      ],
      cards: [
        { id: 'redund', group: 'ha', title: 'Redundancy & failover', summary: 'No single point of failure.', text: 'Duplicate power supplies, NICs, links, servers ([load balancers](#load-balancer), clustering) and whole sites. **Platform diversity** and multi-cloud avoid one vendor\'s outage taking everything down.' },
        { id: 'raid', group: 'ha', title: 'RAID', summary: 'Several disks acting as one.', facts: { 'RAID 0': 'Striping, no redundancy', 'RAID 1': 'Mirror, 2+ disks', 'RAID 5': 'Parity, 3+ disks, 1 can fail', 'RAID 6': 'Double parity, 4+ disks, 2 can fail', 'RAID 10': 'Mirrored stripes, 4+ disks' }, warn: 'RAID is not a backup: deleted or encrypted files are deleted or encrypted on every disk.' },
        { id: 'power', group: 'ha', title: 'Power', summary: 'UPS for minutes, generators for hours.', facts: { UPS: 'Battery; rides through short outages and gives time to shut down', Generator: 'Fuel; runs for long outages', PDU: 'Distributes power in racks; dual feeds for redundancy' } },
        { id: 'types', group: 'backup', title: 'Full, incremental, differential', summary: 'Trade backup time against restore time.', facts: { Full: 'Restore: just the full', Incremental: 'Restore: the full + every incremental since', Differential: 'Restore: the full + the latest differential' } },
        { id: '321', group: 'backup', title: '3-2-1 and immutability', summary: 'Copies ransomware can\'t reach.', text: '3 copies, 2 media types, 1 off-site. Add an **offline or immutable** copy, and **encrypt** backups. Backups must be **tested** with real restores.' },
        { id: 'snap', group: 'backup', title: 'Snapshots, replication & journaling', summary: 'Faster recovery points.', text: '**Snapshots** capture a VM or volume instantly. **Replication** keeps a near-live copy elsewhere (but copies corruption too). **Journaling** records changes so data can be rolled forward.' },
        { id: 'sites', group: 'sites', title: 'Hot, warm & cold sites', summary: 'How ready the alternate site is.', facts: { Hot: 'Ready now, expensive', Warm: 'Some setup needed', Cold: 'Empty room, cheap, slow', Geographic: 'Far enough away that one disaster can\'t hit both' } },
        { id: 'plans', group: 'sites', title: 'BCP & DRP', summary: 'Keep the business running; restore the IT.', text: 'The **business continuity plan** covers how the organisation operates during disruption. The **disaster recovery plan** covers restoring systems. **COOP** keeps essential functions going.' },
        { id: 'tests', group: 'sites', title: 'Testing the plans', summary: 'An untested plan is a guess.', facts: { Tabletop: 'Talk through a scenario', Simulation: 'Practise realistic steps', 'Parallel processing': 'Run the backup site alongside the main one', Failover: 'Actually switch to the backup' } },
        { id: 'rpo', group: 'metrics', title: 'RPO & RTO', summary: 'How much data you can lose; how long you can be down.', text: 'RPO sets backup frequency: a 1-hour RPO needs backups or replication at least hourly. RTO sets the recovery method: a 15-minute RTO needs a hot site or failover.' },
        { id: 'mttr', group: 'metrics', title: 'MTTR & MTBF', summary: 'How fast you fix; how often things break.', text: 'Raise MTBF with better hardware and redundancy; lower MTTR with spares, monitoring and practised procedures.' },
        { id: 'capacity', group: 'metrics', title: 'Capacity planning', summary: 'People, technology and infrastructure.', text: 'Make sure there are enough staff, licences, bandwidth and hardware to cope with growth and with running from a recovery site.' },
      ],
    },

    practice: {
      tabs: [
        { id: 'metrics', label: 'Which metric?', type: 'sort', intro: 'RPO, RTO, MTTR or MTBF? 8 rounds.' },
        { id: 'match', label: 'Sites & backups', type: 'match' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: METRICS,
      deck: 'terms',
      sort: {
        rounds: 8, mix: 'even',
        options: ['RPO', 'RTO', 'MTTR', 'MTBF'],
        question: 'Which metric?', noun: 'statements',
        name: (r) => r.text, answer: (r) => r.answer,
        explain: (r) => ({ RPO: 'Data loss tolerance, measured back in time.', RTO: 'Downtime tolerance.', MTTR: 'Average repair time.', MTBF: 'Average time between failures.' })[r.answer],
      },
      match: { roundSize: [6, 8], modes: [{ id: 'sites', label: 'Term → Meaning', items: MATCH, term: (r) => r.term, answer: (r) => r.answer, say: (p) => `${p.row.term}: ${p.row.answer}` }] },
      quiz: [
        { q: 'Which RAID level survives two simultaneous disk failures?', choices: ['RAID 6', 'RAID 5', 'RAID 1', 'RAID 0'], answer: 0, explain: 'Double parity.' },
        { q: 'Which RAID level gives no redundancy?', choices: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 10'], answer: 0, explain: 'Striping only.' },
        { q: 'What is the minimum number of disks for RAID 5?', choices: ['3', '2', '4', '5'], answer: 0, explain: 'Two for data plus parity spread across three.' },
        { q: 'The business can lose no more than 30 minutes of orders. Which metric is this?', choices: ['RPO', 'RTO', 'MTTR', 'MTBF'], answer: 0, explain: 'Acceptable data loss.' },
        { q: 'Systems must be running within 4 hours of a disaster. Which metric is this?', choices: ['RTO', 'RPO', 'MTBF', 'SLA'], answer: 0, explain: 'Acceptable downtime.' },
        { q: 'Full backup on Sunday, incrementals daily. Failure on Thursday. What must be restored?', choices: ['Sunday\'s full plus Mon, Tue and Wed incrementals', 'Only Wednesday\'s incremental', 'Sunday\'s full only', 'Sunday\'s full plus Wednesday only'], answer: 0, explain: 'Every incremental since the full is needed.' },
        { q: 'Full backup on Sunday, differentials daily. Failure on Thursday. What must be restored?', choices: ['Sunday\'s full plus Wednesday\'s differential', 'All differentials', 'Only Wednesday\'s differential', 'Sunday\'s full only'], answer: 0, explain: 'Each differential holds all changes since the full.' },
        { q: 'Which backup protects best against ransomware deleting backups?', choices: ['Immutable or offline backups', 'RAID 1', 'Snapshots on the same server', 'Replication'], answer: 0, explain: 'Attackers can\'t alter or reach them.' },
        { q: 'Which alternate site can take over within minutes?', choices: ['Hot site', 'Warm site', 'Cold site', 'Mobile site'], answer: 0, explain: 'It runs with current data.' },
        { q: 'Which is the cheapest but slowest alternate site?', choices: ['Cold site', 'Hot site', 'Warm site', 'Cloud failover'], answer: 0, explain: 'Space and power only.' },
        { q: 'Why is RAID not a backup?', choices: ['Deletions, corruption and encryption affect every disk', 'RAID is too slow', 'RAID can\'t store files', 'RAID requires the cloud'], answer: 0, explain: 'It protects against disk failure only.' },
        { q: 'Which describes the 3-2-1 backup rule?', choices: ['3 copies, 2 media types, 1 off-site', '3 backups per day, 2 tapes, 1 disk', '3 sites, 2 admins, 1 key', '3 full, 2 incremental, 1 differential'], answer: 0, explain: 'A widely used baseline.' },
        { q: 'Which provides power for a few minutes during an outage?', choices: ['UPS', 'Generator', 'PDU', 'Surge protector'], answer: 0, explain: 'Generators cover longer outages.' },
        { q: 'Staff talk through how they would respond to a flood scenario, without touching systems. What is this?', choices: ['Tabletop exercise', 'Failover test', 'Parallel processing', 'Penetration test'], answer: 0, explain: 'Discussion-based testing.' },
        { q: 'Which metric improves by keeping spare parts and practising repairs?', choices: ['MTTR', 'MTBF', 'RPO', 'ALE'], answer: 0, explain: 'Repairs get faster.' },
        { q: 'Why choose a backup site in a different region?', choices: ['So one disaster can\'t affect both sites', 'Lower latency', 'Cheaper power', 'Required by RAID'], answer: 0, explain: 'Geographic dispersion.' },
        { q: 'Which RAID level is a stripe of mirrors?', choices: ['RAID 10', 'RAID 5', 'RAID 6', 'RAID 0'], answer: 0, explain: 'Also called RAID 1+0.' },
      ],
    },
  });
})();
