// study/data/wireless-concepts.js
// Topic 3.7: wireless concepts: bands, channels, channel width, MIMO, antennas, signal strength and
// security. Learn mode uses the 'diagram' view with the 'channels' drawing (views-cabling.js); Practice
// adds a channel-planning game on floor plans (practice.channels).
(function () {
  'use strict';

  // Every step sets the whole drawing: which panel, which 2.4 GHz channels, which 5 GHz width.
  const ch24 = (sel) => ({ mode: '24', sel, width: 20 });
  const wide = (width) => ({ mode: 'width', sel: [1, 6, 11], width });

  StudyData.add({
    id: 'wireless-concepts',
    name: 'Wireless Concepts',

    terms: [
      { term: '2.4 GHz band', def: 'Longer range and better through walls, but only 3 non-overlapping channels (1, 6, 11) and lots of interference.' },
      { term: '5 GHz band', def: 'Many more channels and less interference, but shorter range.' },
      { term: '6 GHz band', def: 'Wi-Fi 6E/7 only: lots of clean spectrum, shortest range.' },
      { term: 'Channels 1, 6, 11', def: 'The only three 2.4 GHz channels (in North America) that don\'t overlap each other.' },
      { term: 'Channel width', def: '20, 40, 80, 160 (or 320) MHz. Wider is faster, but leaves fewer separate channels.' },
      { term: 'Channel bonding', def: 'Joining neighbouring 20 MHz channels into one wider channel.' },
      { term: 'DFS', def: 'Dynamic frequency selection: on some 5 GHz channels, APs must move away if they detect radar.' },
      { term: 'MIMO', def: 'Multiple antennas send multiple streams to one client at a time.' },
      { term: 'MU-MIMO', def: 'Multi-user MIMO: the AP sends streams to several clients at the same time.' },
      { term: 'Omnidirectional antenna', def: 'Radiates in all directions around it. Typical for indoor APs.' },
      { term: 'Directional antenna', def: 'Focuses signal one way (Yagi, patch, parabolic), for long links or narrow areas.' },
      { term: 'SSID', def: 'The network name clients see.' },
      { term: 'BSSID', def: 'The MAC address of one AP radio serving an SSID.' },
      { term: 'ESSID', def: 'One SSID offered by many APs, so clients can roam between them.' },
      { term: 'RSSI', def: 'Received signal strength indicator: how strong the signal is at the receiver.' },
      { term: 'dBm', def: 'Signal power relative to 1 milliwatt. Closer to 0 is stronger: −50 dBm is better than −80 dBm.' },
      { term: 'WPA2', def: 'Wi-Fi security with AES (CCMP). Personal uses a pre-shared key; Enterprise uses 802.1X.' },
      { term: 'WPA3', def: 'Newer Wi-Fi security. Personal uses SAE, which resists password guessing; Enterprise offers 192-bit mode.' },
      { term: 'Personal vs. Enterprise', def: 'Personal: one shared passphrase. Enterprise: each user logs in through 802.1X and a RADIUS server.' },
    ],

    learn: {
      view: 'diagram',
      diagram: 'channels',
      intro: 'Wi-Fi channels in the 2.4 GHz band overlap; 5 GHz trades channels for width. Choose channels or widths, or press Next for a guided tour.',
      start: ch24([1, 6, 11]),
      overview: {
        title: 'Bands and channels',
        facts: { '2.4 GHz': '11 channels in North America (13 in many countries), only 3 clear', '5 GHz': 'About 25 channels of 20 MHz, depending on the country', '6 GHz': 'Up to 59 channels of 20 MHz' },
      },
      steps: [
        {
          caption: 'In 2.4 GHz, channels are only **5 MHz apart** but each is about **20–22 MHz wide**, so neighbours overlap. **1, 6 and 11** are far enough apart not to.',
          title: 'Channels 1, 6 and 11', state: ch24([1, 6, 11]),
          facts: { 'Spacing': '5 MHz', 'Width': '20 MHz (22 MHz for 802.11b)', 'Clear channels': '1, 6, 11' },
        },
        {
          caption: 'Put access points on **1, 3 and 6** and their signals overlap: they interfere and slow each other down. Overlapping is worse than sharing the same channel, because devices can\'t coordinate.',
          title: 'Overlapping channels', state: ch24([1, 3, 6]),
          facts: { 'Problem': 'Adjacent-channel interference', 'Effect': 'Corrupted frames, retries, slow Wi-Fi', 'Fix': 'Use only 1, 6 and 11' },
        },
        {
          caption: 'Same channel (**co-channel**) neighbours take turns, which is slower but orderly. Plan so APs that can hear each other use **different** clear channels.',
          title: 'Co-channel interference', state: ch24([6]),
          facts: { 'Co-channel': 'Same channel: devices wait their turn', 'Adjacent-channel': 'Overlapping channels: real interference', 'Plan': 'Neighbours on different channels' },
        },
        {
          caption: '5 GHz has many more channels. At **20 MHz** this slice (channels 36 to 64) holds **eight** separate channels: easy to keep neighbours apart.',
          title: '5 GHz at 20 MHz', state: wide(20),
          facts: { 'Channels here': '8', 'Speed per channel': 'Lowest', 'Best for': 'Dense deployments' },
        },
        {
          caption: '**Channel bonding** joins neighbouring channels: **40 MHz** doubles the speed but halves the number of channels.',
          title: '40 MHz', state: wide(40),
          facts: { 'Channels here': '4', 'Speed per channel': 'About 2× 20 MHz', 'Introduced by': '802.11n' },
        },
        {
          caption: '**80 MHz** (the usual Wi-Fi 5/6 default) leaves just two here. Some 5 GHz channels need **DFS**: APs must leave them if radar is detected.',
          title: '80 MHz', state: wide(80),
          facts: { 'Channels here': '2', 'Speed per channel': 'About 4× 20 MHz', 'Watch for': 'DFS channels (52–144 in the US)' },
        },
        {
          caption: '**160 MHz** uses all eight for one very fast channel: great in a house, bad in an office full of APs. Wi-Fi 7 goes to **320 MHz** in the 6 GHz band.',
          title: '160 MHz', state: wide(160),
          facts: { 'Channels here': '1', 'Speed per channel': 'About 8× 20 MHz', 'Best for': 'Few APs, little interference' },
        },
      ],
      notes: [
        {
          title: 'Choosing a band',
          block: {
            type: 'table', caption: 'Wi-Fi bands compared', noun: 'bands', search: false,
            columns: [{ key: 'band', label: 'Band' }, { key: 'range', label: 'Range and walls' }, { key: 'channels', label: 'Clear 20 MHz channels' }, { key: 'note', label: 'Notes' }],
            rows: [
              { id: '24', band: '2.4 GHz', range: 'Longest; best through walls', channels: '3 (1, 6, 11)', note: 'Crowded: microwaves, Bluetooth, neighbours' },
              { id: '5', band: '5 GHz', range: 'Medium', channels: 'About 25 (varies by country)', note: 'Some channels need DFS (radar avoidance)' },
              { id: '6', band: '6 GHz', range: 'Shortest', channels: 'Up to 59', note: 'Wi-Fi 6E and 7 only; WPA3 required' },
            ],
          },
        },
        {
          title: 'Antennas and MIMO',
          list: [
            '**Omnidirectional** antennas cover a circle around the AP: right for most indoor ceilings.',
            '**Directional** antennas (Yagi, patch, parabolic dish) focus the signal one way: long corridors, building-to-building links.',
            '**MIMO** (802.11n onward): several antennas send several **spatial streams** to one client. Written like 4×4:4 (transmit × receive : streams).',
            '**MU-MIMO** (802.11ac wave 2 downlink, 802.11ax both ways): the AP serves several clients at the same moment.',
          ],
        },
        {
          title: 'Names and signal strength',
          list: [
            '**SSID**: the network name. **BSSID**: the MAC address of the AP radio. **ESSID**: one SSID across many APs, so clients can **roam**.',
            '**RSSI** and **dBm** measure received signal. Closer to 0 is stronger: about −30 dBm is excellent, **−67 dBm** is the usual target for voice and video, below −80 dBm is unreliable.',
            'What matters is signal **above the noise**: the signal-to-noise ratio (SNR). 25 dB or more is good.',
            'A **site survey** measures coverage and produces a **heat map** to place APs and channels.',
          ],
        },
        {
          title: 'Wireless security',
          list: [
            '**WEP** and the original **WPA** (TKIP) are broken. Don\'t use them.',
            '**WPA2**: AES encryption (CCMP). **WPA3**: SAE replaces the pre-shared key handshake and resists offline password guessing; 6 GHz requires it.',
            '**Personal** (PSK/SAE): one passphrase for everyone. Fine at home.',
            '**Enterprise**: each user signs in with their own credentials through **802.1X** and a **RADIUS** server. Leavers lose access without changing a shared password.',
          ],
        },
      ],
      caveats: [
        'Channel counts depend on the country\'s rules: 2.4 GHz has 11 channels in North America and 13 in much of the world (14 only in Japan, for 802.11b).',
        'The 5 GHz drawing shows channels 36 to 64 only; the full band has many more, including DFS channels.',
        'dBm targets like −67 dBm are common vendor guidance, not part of a standard.',
      ],
    },

    practice: {
      tabs: [
        { id: 'quiz', label: 'Quiz', type: 'quiz' },
        { id: 'channels', label: 'Channel planning', type: 'channels', intro: 'Give each access point a 2.4 GHz channel so that no neighbours interfere.' },
        { id: 'cards', label: 'Flashcards', type: 'deck' },
      ],
      deck: 'terms',
      complete: { quiz: 80 },
      channels: {
        scenarios: [
          {
            goal: 'A long corridor with three access points: each can hear only the one next to it.',
            plan: { size: [600, 260], rooms: [[20, 70, 560, 120], [20, 20, 180, 50], [210, 20, 180, 50], [400, 20, 180, 50]] },
            aps: [{ id: 'a', name: 'AP West', x: 110, y: 130 }, { id: 'b', name: 'AP Middle', x: 300, y: 130 }, { id: 'c', name: 'AP East', x: 490, y: 130 }],
            neighbors: [['a', 'b'], ['b', 'c']],
            range: 120,
            explain: 'Only neighbours need different channels: West and East can\'t hear each other, so they could even share one. 1, 6 and 11 is the safe habit.',
          },
          {
            goal: 'An open-plan office with three access points that can all hear each other.',
            plan: { size: [600, 360], rooms: [[30, 30, 540, 300]] },
            aps: [{ id: 'a', name: 'AP 1', x: 170, y: 120 }, { id: 'b', name: 'AP 2', x: 430, y: 120 }, { id: 'c', name: 'AP 3', x: 300, y: 260 }],
            neighbors: [['a', 'b'], ['b', 'c'], ['a', 'c']],
            range: 170,
            explain: 'Every pair are neighbours, so all three need clear channels: 1, 6 and 11, in any order.',
          },
          {
            goal: 'Four access points: AP 1 and AP 4 are at opposite ends and can\'t hear each other; every other pair can.',
            plan: { size: [600, 360], rooms: [[20, 20, 270, 150], [310, 20, 270, 150], [20, 190, 270, 150], [310, 190, 270, 150]] },
            aps: [{ id: 'a', name: 'AP 1', x: 100, y: 95 }, { id: 'b', name: 'AP 2', x: 420, y: 110 }, { id: 'c', name: 'AP 3', x: 180, y: 250 }, { id: 'd', name: 'AP 4', x: 500, y: 265 }],
            neighbors: [['a', 'b'], ['a', 'c'], ['b', 'c'], ['b', 'd'], ['c', 'd']],
            range: 150,
            explain: 'AP 2 and AP 3 hear everyone, so they need two of the clear channels; AP 1 and AP 4 can share the third, because they can\'t hear each other.',
          },
        ],
      },
      quiz: [
        {
          q: 'Which three 2.4 GHz channels don\'t overlap (in North America)?',
          choices: ['1, 6 and 11', '1, 5 and 9', '2, 7 and 12', '1, 2 and 3'], answer: 0,
          explain: '2.4 GHz channels are 5 MHz apart but about 20 MHz wide, so only channels 5 apart avoid each other: 1, 6, 11.',
        },
        {
          q: 'What is the main advantage of 2.4 GHz over 5 GHz?',
          choices: ['Longer range and better wall penetration', 'More non-overlapping channels', 'Less interference', 'Higher top speed'], answer: 0,
          explain: 'Lower frequencies travel further and through walls better. 5 GHz wins on channels, interference and speed.',
        },
        {
          q: 'What does a wider channel (say 80 MHz instead of 20 MHz) give you, and cost you?',
          choices: ['More speed, but fewer separate channels', 'More range, but less speed', 'Better security, but more interference', 'More channels, but less speed'], answer: 0,
          explain: 'Bonding channels multiplies throughput but uses up the spectrum other APs could use.',
        },
        {
          q: 'What does MU-MIMO allow an access point to do?',
          choices: ['Send to several clients at the same time', 'Use several SSIDs', 'Use the 6 GHz band', 'Encrypt with AES'], answer: 0,
          explain: 'Multi-user MIMO serves several clients at once with separate spatial streams.',
        },
        {
          q: 'Two buildings 300 m apart need a wireless link. Which antenna fits best?',
          choices: ['A directional antenna, like a Yagi or dish, at each end', 'An omnidirectional antenna at each end', 'A ceiling AP\'s built-in antenna', 'No antenna: use 6 GHz'], answer: 0,
          explain: 'Directional antennas focus the energy in one direction for long point-to-point links.',
        },
        {
          q: 'Which signal reading is the strongest?',
          choices: ['−45 dBm', '−67 dBm', '−80 dBm', '−90 dBm'], answer: 0,
          explain: 'dBm values are negative; closer to zero is stronger.',
        },
        {
          q: 'What is the BSSID?',
          choices: ['The MAC address of an access point radio', 'The network name', 'The Wi-Fi password', 'The channel number'], answer: 0,
          explain: 'The SSID is the name; the BSSID identifies the specific AP radio offering it.',
        },
        {
          q: 'A company wants each employee to log on to Wi-Fi with their own username and password. What should it use?',
          choices: ['WPA2 or WPA3 Enterprise with 802.1X and RADIUS', 'WPA2 Personal with a long passphrase', 'WEP', 'A hidden SSID'], answer: 0,
          explain: 'Enterprise mode authenticates each user through 802.1X against a RADIUS server.',
        },
        {
          q: 'What does WPA3 Personal use instead of WPA2\'s pre-shared key handshake?',
          choices: ['SAE (Simultaneous Authentication of Equals)', 'TKIP', 'WEP keys', 'MAC filtering'], answer: 0,
          explain: 'SAE protects against offline dictionary attacks on the passphrase.',
        },
        {
          q: 'Many 5 GHz channels require DFS. What does DFS do?',
          choices: ['Moves the AP off a channel if radar is detected', 'Bonds channels together', 'Encrypts the channel', 'Boosts transmit power'], answer: 0,
          explain: 'Dynamic frequency selection protects radar systems that share those frequencies.',
        },
        {
          q: 'Users\' devices show full bars but Wi-Fi is slow in a busy office. Which is the most likely cause?',
          choices: ['Channel interference between nearby access points', 'The SSID is too long', 'WPA3 is enabled', 'The APs are omnidirectional'], answer: 0,
          explain: 'Strong signal with poor throughput usually means interference or contention. A channel plan (and narrower channels) helps.',
        },
      ],
    },
  });
})();
