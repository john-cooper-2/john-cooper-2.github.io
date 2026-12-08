// study/data/bandwidth-throughput-latency.js
// Bandwidth, throughput and latency. Learn mode uses the 'diagram' view with the 'transfer'
// drawing (views-numbers.js): a pipe whose size is the bandwidth, whose flow is the throughput and
// whose length is the latency, with sliders and a download-time calculator. Practice: a sort of
// symptoms by which one is the problem, a quiz, matching and flashcards.
(function () {
  'use strict';

  // Symptoms and situations, for the sort: which measure do they describe?
  const CASES = [
    { id: 'c1', text: 'A video call has a noticeable delay before the other person reacts', answer: 'Latency' },
    { id: 'c2', text: 'An online game feels laggy even though downloads are fast', answer: 'Latency' },
    { id: 'c3', text: 'Ping to a server on another continent is 180 ms', answer: 'Latency' },
    { id: 'c4', text: 'A satellite link takes over half a second for a reply', answer: 'Latency' },
    { id: 'c5', text: 'The ISP sells the plan as "500 Mbps"', answer: 'Bandwidth' },
    { id: 'c6', text: 'The switch port is Gigabit Ethernet', answer: 'Bandwidth' },
    { id: 'c7', text: 'Upgrading the link from 100 Mbps to 1 Gbps', answer: 'Bandwidth' },
    { id: 'c8', text: 'The most a Wi-Fi 6 radio could send in theory', answer: 'Bandwidth' },
    { id: 'c9', text: 'A speed test on a 1 Gbps line measures 640 Mbps', answer: 'Throughput' },
    { id: 'c10', text: 'A file copy runs at 45 MB/s on average', answer: 'Throughput' },
    { id: 'c11', text: 'Downloads slow down every evening when everyone is streaming', answer: 'Throughput' },
    { id: 'c12', text: 'How much data actually got through per second after overhead and retransmissions', answer: 'Throughput' },
  ];

  const PAIRS = [
    { id: 'p-bw', term: 'Bandwidth', answer: 'The most a link can carry per second' },
    { id: 'p-tp', term: 'Throughput', answer: 'What actually gets through per second' },
    { id: 'p-goodput', term: 'Goodput', answer: 'Useful application data per second, without headers or resends' },
    { id: 'p-lat', term: 'Latency', answer: 'Time for data to get from one end to the other' },
    { id: 'p-rtt', term: 'Round-trip time (RTT)', answer: 'There and back again: what ping measures' },
    { id: 'p-jitter', term: 'Jitter', answer: 'How much the latency varies from packet to packet' },
    { id: 'p-loss', term: 'Packet loss', answer: 'Packets that never arrive' },
    { id: 'p-cong', term: 'Congestion', answer: 'More traffic than the link can carry, so queues build up' },
  ];

  StudyData.add({
    id: 'bandwidth-throughput-latency',
    name: 'Bandwidth, Throughput & Latency',

    terms: [
      { term: 'Bandwidth', def: 'The maximum amount of data a link can carry per second, such as 1 Gbps. The size of the pipe.' },
      { term: 'Throughput', def: 'The amount of data that actually gets through per second. Always lower than the bandwidth.' },
      { term: 'Latency', def: 'The delay for data to travel from one end to the other, in milliseconds (ms).' },
      { term: 'Round-trip time (RTT)', def: 'The time to get there and back. Ping reports RTT.' },
      { term: 'Jitter', def: 'Variation in latency between packets. High jitter makes calls and video choppy.' },
      { term: 'Packet loss', def: 'The share of packets that never arrive. TCP resends them, which costs throughput; calls just lose audio.' },
      { term: 'Congestion', def: 'More traffic than a link can carry: packets queue up (more latency) or are dropped (loss).' },
      { term: 'Overhead', def: 'Headers, acknowledgements and other protocol traffic that use bandwidth but aren\'t your data.' },
      { term: 'Bottleneck', def: 'The slowest link on the path. It limits the throughput of the whole path.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'transfer',
      intro: 'Three different measures that all get called "speed". Press Play, then drag the sliders to see how each one changes a download.',
      overview: {
        title: 'Three measures',
        facts: { 'Bandwidth': 'How big the pipe is', 'Throughput': 'How much actually flows', 'Latency': 'How long the pipe is' },
      },
      start: { bandwidth: 100, efficiency: 80, latency: 20, size: 500 },
      steps: [
        {
          caption: '**Bandwidth** is the most a link can carry each second: the **size of the pipe**. It\'s what you buy: a 100 Mbps plan, a 1 Gbps switch port, a Wi-Fi standard\'s top rate.',
          title: 'Bandwidth: capacity',
          facts: { 'Measured in': 'bits per second (Mbps, Gbps)', 'Example': '100 Mbps plan' },
          state: { bandwidth: 100, efficiency: 80, latency: 20, size: 500, highlight: 'bandwidth' },
        },
        {
          caption: '**Throughput** is what actually flows. Headers, acknowledgements, other users and errors all take a share, so throughput is **always lower** than bandwidth. A speed test measures throughput.',
          title: 'Throughput: what you get',
          facts: { 'Bandwidth': '100 Mbps', 'Throughput': '80 Mbps', 'Lost to': 'Overhead, sharing, retransmissions' },
          state: { bandwidth: 100, efficiency: 80, latency: 20, size: 500, highlight: 'throughput' },
        },
        {
          caption: '**Latency** is the delay before data arrives: the **length of the pipe**. It comes from distance (light in fiber covers about 200 km per millisecond), every router on the way, and queues when links are busy.',
          title: 'Latency: delay',
          facts: { 'Measured in': 'milliseconds (ms)', 'Same city': 'about 5–20 ms', 'Across an ocean': 'about 70–150 ms' },
          state: { bandwidth: 100, efficiency: 80, latency: 20, size: 500, highlight: 'latency' },
        },
        {
          caption: 'Big files care about **throughput**. Doubling the bandwidth roughly halves the time for a 500 MB download, and the 20 ms of latency hardly matters.',
          title: 'A big download',
          facts: { 'File': '500 MB', 'At 80 Mbps': 'about 50 s', 'At 800 Mbps': 'about 5 s' },
          state: { bandwidth: 1000, efficiency: 80, latency: 20, size: 500, highlight: 'throughput' },
        },
        {
          caption: 'Small, back-and-forth traffic cares about **latency**. A web page needs dozens of small requests; a game sends tiny updates constantly. On a **600 ms** satellite link even a fast pipe feels slow.',
          title: 'Small, chatty traffic',
          facts: { 'File': '1 MB', 'Latency': '600 ms', 'Result': 'Most of the wait is latency' },
          state: { bandwidth: 100, efficiency: 80, latency: 600, size: 1, highlight: 'latency' },
        },
        {
          caption: 'The **slowest link** on the path is the **bottleneck**. A 1 Gbps PC on a 1 Gbps switch still downloads at most at the speed of a 50 Mbps internet connection.',
          title: 'The bottleneck',
          facts: { 'PC link': '1 Gbps', 'Internet link': '50 Mbps', 'Best possible': '50 Mbps' },
          state: { bandwidth: 50, efficiency: 90, latency: 25, size: 500, highlight: 'bandwidth' },
        },
      ],
      notes: [
        {
          title: 'Same word, three meanings',
          text: 'People say "my internet is slow" about all three. Knowing which one is the problem tells you what to fix.',
          list: [
            '**Bandwidth** problem: everything is limited to the link\'s size. Fix: a faster link or plan.',
            '**Throughput** problem: the link is fast but busy, lossy or shared. Fix: find the congestion, the errors or the bottleneck.',
            '**Latency** problem: things respond slowly even when little data is moving. Fix: a shorter path, less queuing, a closer server.',
          ],
        },
        {
          title: 'What affects each one',
          block: {
            type: 'table',
            caption: 'Causes and typical fixes',
            noun: 'measures',
            search: false,
            columns: [
              { key: 'm', label: 'Measure' },
              { key: 'cause', label: 'Limited by' },
              { key: 'test', label: 'How to see it' },
            ],
            rows: [
              { id: 'bw', m: 'Bandwidth', cause: 'The link or plan: cable category, Wi-Fi standard, ISP tier', test: 'Interface speed, the plan, device specs' },
              { id: 'tp', m: 'Throughput', cause: 'Bandwidth, the bottleneck link, congestion, errors and resends, overhead', test: 'Speed tests, file copy rates, iperf' },
              { id: 'lat', m: 'Latency', cause: 'Distance, number of hops, queuing on busy links, slow processing', test: 'ping (round-trip time), traceroute' },
              { id: 'jit', m: 'Jitter', cause: 'Queues that keep filling and emptying', test: 'Repeated pings, VoIP call statistics' },
            ],
          },
        },
        {
          title: 'Working out a download time',
          list: [
            'Time ≈ latency + (file size in bits ÷ throughput).',
            'A 500 MB file at 80 Mbps throughput: 500 × 8 = 4,000 Mb, ÷ 80 = **50 seconds**.',
            'Use the sliders in the drawing to try your own numbers, and see [Data Units](#data-units) for bits and bytes.',
          ],
        },
        {
          title: 'Memory tips (memory aids, not facts)',
          kind: 'tips',
          list: [
            'Bandwidth is the width of the motorway; throughput is how many cars actually get through; latency is how long the drive takes.',
            'A wider motorway doesn\'t make the journey shorter: more bandwidth doesn\'t lower latency.',
          ],
        },
      ],
      caveats: [
        'The drawing simplifies a download to latency plus size ÷ throughput. Real TCP transfers also start slowly and ramp up, so latency matters more than this suggests for short transfers.',
        'Strictly, ping measures round-trip time, which is roughly twice the one-way latency. The drawing\'s latency is one way.',
        'Latency figures in the steps are typical ballparks; real values depend on the route.',
      ],
    },

    practice: {
      tabs: [
        { id: 'sort', label: 'Which is it?', type: 'sort', intro: 'Is each situation about bandwidth, throughput or latency? 9 rounds.' },
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'match', label: 'Matching', type: 'match' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      items: CASES,
      deck: 'terms',
      sort: {
        rounds: 9,
        mix: 'even',
        options: ['Bandwidth', 'Throughput', 'Latency'],
        question: 'Bandwidth, throughput or latency?',
        noun: 'situations',
        name: (r) => r.text,
        answer: (r) => r.answer,
        explain: (r) => ({
          Latency: 'That\'s a delay, not an amount of data: latency.',
          Bandwidth: 'That\'s the link\'s maximum capacity: bandwidth.',
          Throughput: 'That\'s how much actually got through: throughput.',
        })[r.answer],
      },
      match: {
        roundSize: [6, 8],
        modes: [{ id: 'measures', label: 'Term → Meaning', items: PAIRS, term: (r) => r.term, answer: (r) => r.answer, say: (pair) => `${pair.row.term}: ${pair.row.answer}` }],
      },
      quiz: [
        { q: 'A speed test on a 1 Gbps fiber connection shows 870 Mbps. What is the 870 Mbps?', choices: ['Throughput', 'Bandwidth', 'Latency', 'Jitter'], answer: 0, explain: 'A speed test measures what actually gets through: throughput. The 1 Gbps plan is the bandwidth.' },
        { q: 'Users on a new satellite link say web pages are slow to start loading, though big downloads are fine. What is the likely cause?', choices: ['High latency', 'Low bandwidth', 'Jitter on the LAN', 'A duplex mismatch'], answer: 0, explain: 'Geostationary satellite links add about 600 ms of round-trip latency. Page loads need many round trips; big downloads mostly need throughput.' },
        { q: 'Which change would reduce latency to a server in another country?', choices: ['Using a server closer to the users', 'Upgrading the plan from 100 Mbps to 1 Gbps', 'Compressing files', 'Using a longer cable'], answer: 0, explain: 'Latency mostly comes from distance and hops. More bandwidth doesn\'t shorten the trip.' },
        { q: 'VoIP calls sound choppy, with words cutting in and out, even though average latency is fine. What should be checked?', choices: ['Jitter', 'Bandwidth of the WAN link', 'The MAC address table', 'DNS'], answer: 0, explain: 'Jitter (varying delay) makes audio packets arrive unevenly, so the call breaks up.' },
        { q: 'A PC on a 1 Gbps switch port downloads from the internet at no more than 95 Mbps. The office has a 100 Mbps internet link. Why?', choices: ['The internet link is the bottleneck', 'The switch port is faulty', 'The PC needs a 10 Gbps card', 'DNS is slow'], answer: 0, explain: 'The slowest link on the path limits throughput: 100 Mbps, minus a little overhead.' },
        { q: 'What unit is latency measured in?', choices: ['Milliseconds', 'Megabits per second', 'Megabytes', 'Hertz'], answer: 0, explain: 'Latency is a time: milliseconds. Bandwidth and throughput are in bits per second.' },
        { q: 'Why is throughput always lower than bandwidth?', choices: ['Headers, acknowledgements, sharing and resends use part of the capacity', 'Bandwidth is measured in bytes and throughput in bits', 'Throughput only counts uploads', 'Cables lose half their bandwidth with length'], answer: 0, explain: 'Overhead, other traffic, errors and retransmissions all take a share of the link.' },
        { q: 'What does ping report?', choices: ['Round-trip time', 'Bandwidth', 'Throughput', 'The number of hops'], answer: 0, explain: 'Ping times how long an echo takes to go there and back: the RTT. Traceroute lists the hops.' },
        { q: 'Every evening, downloads get much slower but ping times also rise. What\'s the most likely cause?', choices: ['Congestion: more traffic than the link can carry', 'A broken cable', 'A wrong subnet mask', 'An expired DHCP lease'], answer: 0, explain: 'When a link is busy, queues fill: latency rises and throughput per user falls. Evening peaks are a classic sign.' },
        { q: 'How long does a 200 MB file take at 40 Mbps throughput, ignoring latency?', choices: ['40 seconds', '5 seconds', '8 seconds', '200 seconds'], answer: 0, explain: '200 MB × 8 = 1,600 Mb. 1,600 ÷ 40 = 40 seconds.' },
      ],
    },
  });
})();
