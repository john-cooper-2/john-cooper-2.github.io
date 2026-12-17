// study/data/track-aplus-1201.js
// CompTIA A+ Core 1 220-1201 (V15): a write-up and practice questions for each objective.
// The domains, weights and objective titles live in study/tracks.js; this file holds what's under
// them. The shape is described at the top of study/objectives.js.
// Every question here is original. Example addresses use the documentation ranges
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) and example.com names.
StudyData.addTrack({
  id: 'aplus-1201',
  objectives: {

    // ---------- 1.0 Mobile Devices ----------

    '1.1': {
      notes: [
        {
          title: 'What gets replaced in a laptop',
          list: [
            '**Battery**: the part that wears out first. Many modern laptops have an internal battery held by screws or adhesive rather than a latch, so check the service manual before opening the case.',
            '**Keyboard/keys**: single keycaps can often be clipped back on. A whole keyboard may come out from the top, or may be riveted to the palm rest, which then gets replaced as one piece.',
            '**RAM**: laptops use the smaller **SODIMM** module. Many thin laptops have RAM soldered to the board, which can\'t be upgraded at all.',
            '**HDD/SSD**: older laptops take a 2.5-inch drive; newer ones use an **M.2** SSD. Check whether the M.2 slot is SATA or NVMe before buying a drive.',
            '**Wireless cards**: usually a small M.2 card with antenna leads (often marked main and aux) that clip onto it. Reconnect both or Wi-Fi range suffers.',
          ],
        },
        {
          title: 'Privacy and security parts',
          list: [
            '**Biometrics**: fingerprint readers (often in the power button) and IR cameras for face sign-in. After a replacement the user has to enrol again.',
            '**Near-field scanner features**: an NFC reader for tapping a badge or smart card to sign in.',
            'A physical webcam shutter or privacy switch also counts here.',
          ],
        },
        {
          title: 'Working safely inside',
          list: [
            'Power off, unplug the charger and disconnect the battery before touching the board.',
            'Use an ESD strap or mat, keep screws in order (laptops use several lengths), and take photos as you go.',
            'Use plastic spudgers, not metal screwdrivers, to open clips and ribbon cable latches.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-1.1-a', type: 'single',
          stem: 'A user wants to upgrade a thin laptop from 8 GB to 16 GB of RAM. The technician opens it and finds no memory slots. What is the **MOST** likely reason?',
          options: ['The laptop uses DIMMs under the keyboard', 'The RAM is soldered to the motherboard', 'The RAM is inside the battery', 'The laptop uses ECC memory'],
          answer: 'B',
          explanation: 'Many thin laptops have soldered memory. It can\'t be upgraded without replacing the board.',
          whyWrong: {
            A: 'Laptops use SODIMMs, not full-size DIMMs.',
            C: 'Memory is never inside a battery.',
            D: 'ECC memory still uses slots, and laptops rarely use it.',
          },
        },
        {
          id: 'a1-1.1-b', type: 'single',
          stem: 'After replacing a laptop\'s wireless card, the user reports weak Wi-Fi and slow speeds next to the access point. What should the technician check **FIRST**?',
          options: ['That both antenna leads are attached to the card', 'The battery health', 'The RAM speed', 'The SSD firmware'],
          answer: 'A',
          explanation: 'A missing or loose antenna lead gives exactly this symptom right after a card swap.',
          whyWrong: {
            B: 'Battery health doesn\'t affect Wi-Fi signal.',
            C: 'RAM speed doesn\'t affect Wi-Fi strength.',
            D: 'SSD firmware has nothing to do with the radio.',
          },
        },
        {
          id: 'a1-1.1-c', type: 'single',
          stem: 'A technician is replacing an M.2 SSD in a laptop. The new drive is NVMe, but the laptop doesn\'t detect it. The old drive was M.2 SATA. What is the **MOST** likely cause?',
          options: ['The drive needs a 3.5-inch caddy', 'The battery is too weak', 'The drive needs a Molex connector', 'The slot supports only SATA M.2 drives'],
          answer: 'D',
          explanation: 'M.2 is a form factor. A slot may support SATA, NVMe or both, and an NVMe drive won\'t work in a SATA-only slot.',
          whyWrong: {
            A: 'M.2 drives don\'t use 3.5-inch caddies.',
            B: 'Battery level doesn\'t stop a drive being detected.',
            C: 'M.2 drives are powered through the slot.',
          },
        },
        {
          id: 'a1-1.1-d', type: 'single',
          stem: 'A company wants users to sign in to laptops by tapping their ID badge. Which feature is needed?',
          options: ['A fingerprint reader', 'A webcam shutter', 'A near-field (NFC) scanner', 'A docking station'],
          answer: 'C',
          explanation: 'Tapping a badge uses an NFC reader.',
          whyWrong: {
            A: 'A fingerprint reader reads fingers, not badges.',
            B: 'A webcam shutter is a privacy cover.',
            D: 'A dock adds ports and displays.',
          },
        },
        {
          id: 'a1-1.1-e', type: 'pbq', kind: 'order',
          stem: 'Put these steps for replacing a laptop\'s internal battery in order.',
          items: ['Shut down the laptop and unplug the charger', 'Put on an ESD strap', 'Remove the bottom panel, keeping track of screw lengths', 'Disconnect the battery cable from the motherboard', 'Remove and replace the battery', 'Reassemble, then power on and check charging'],
          explanation: 'Power is removed first, ESD protection goes on before touching anything inside, and the battery is disconnected before anything else is handled.',
        },
      ],
    },

    '1.2': {
      notes: [
        {
          title: 'Connection methods',
          list: [
            '**USB-C**: reversible, carries data, power and video. **MicroUSB** and **miniUSB** are older, one-way-up connectors on older phones and devices.',
            '**Lightning**: Apple\'s own 8-pin reversible connector on older iPhones and accessories. Newer iPhones have moved to USB-C.',
            '**NFC**: a few centimetres of range. Used for tap-to-pay and quick pairing.',
            '**Bluetooth**: short-range wireless (around 10 m for most devices) for headsets, keyboards and speakers.',
            '**Tethering/hotspot**: sharing a phone\'s cellular data with other devices over USB, Bluetooth or Wi-Fi.',
          ],
        },
        {
          title: 'Accessories',
          list: [
            '**Stylus**, **headsets**, **speakers**, **webcam**, **trackpad / drawing pad / track points**, **camera**, **microphone**.',
            '**Docking station**: adds ports, displays and power through one connection, often USB-C or Thunderbolt. **Port replicator**: a simpler device that copies the laptop\'s ports to the desk.',
            '**Wi-Fi antenna connector/placement**: antennas run around the screen bezel. A pinched lead after a screen repair weakens signal.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-1.2-a', type: 'single',
          stem: 'A salesperson wants to give their laptop internet access on a train using their phone\'s 5G data. What should they use?',
          options: ['A port replicator', 'An RJ11 cable', 'Tethering or a mobile hotspot', 'NFC'],
          answer: 'C',
          explanation: 'Tethering or a hotspot shares the phone\'s cellular connection.',
          whyWrong: {
            A: 'A port replicator copies ports at a desk.',
            B: 'RJ11 is for telephone lines.',
            D: 'NFC has a few centimetres of range and isn\'t used to share internet.',
          },
        },
        {
          id: 'a1-1.2-b', type: 'single',
          stem: 'An employee wants one cable to connect their laptop to two monitors, a wired network and power at their desk. Which accessory fits **BEST**?',
          options: ['A microUSB cable', 'A Bluetooth headset', 'A stylus', 'A USB-C or Thunderbolt docking station'],
          answer: 'D',
          explanation: 'A dock combines displays, networking, peripherals and charging over one connection.',
          whyWrong: {
            A: 'MicroUSB can\'t carry multiple displays and laptop power.',
            B: 'A headset is audio only.',
            C: 'A stylus is an input device.',
          },
        },
        {
          id: 'a1-1.2-c', type: 'single',
          stem: 'Which connection does a phone use for tap-to-pay at a shop terminal?',
          options: ['Bluetooth', 'NFC', 'Wi-Fi', 'Lightning'],
          answer: 'B',
          explanation: 'Contactless payment uses NFC, which works only within a few centimetres.',
          whyWrong: {
            A: 'Bluetooth has a much longer range and is used for accessories.',
            C: 'Wi-Fi connects to networks, not payment terminals.',
            D: 'Lightning is a wired connector.',
          },
        },
        {
          id: 'a1-1.2-d', type: 'single',
          stem: 'A user\'s new tablet has a reversible connector that carries charging, data and video to an external display. Which connector is it **MOST** likely?',
          options: ['USB-C', 'MicroUSB', 'MiniUSB', 'DB9'],
          answer: 'A',
          explanation: 'USB-C is reversible and can carry power, data and video.',
          whyWrong: {
            B: 'MicroUSB isn\'t reversible.',
            C: 'MiniUSB isn\'t reversible and doesn\'t carry video in normal use.',
            D: 'DB9 is an old serial connector.',
          },
        },
        {
          id: 'a1-1.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the connection or accessory.',
          items: ['Wireless headphones for a phone', 'Taking handwritten notes on a tablet', 'Charging an older iPhone', 'Connecting a laptop at a desk to monitors and a wired network'],
          choices: ['Bluetooth', 'Stylus', 'Lightning', 'Docking station'],
          answer: ['Bluetooth', 'Stylus', 'Lightning', 'Docking station'],
          explanation: 'Headphones pair over Bluetooth, handwriting uses a stylus, older iPhones charge over Lightning, and a dock connects the desk.',
        },
      ],
    },

    '1.3': {
      notes: [
        {
          title: 'Getting a mobile device online',
          list: [
            '**Wireless/cellular data**: 3G, 4G and 5G can each be turned on or off, and roaming is a separate switch. **Hotspot** shares the connection. **Wi-Fi** is set up with the network name and key.',
            '**SIM / eSIM**: the SIM ties the device to a carrier account. An eSIM is built in and set up by scanning a QR code or through the carrier\'s app.',
            '**Bluetooth pairing**: enable Bluetooth, put the accessory into pairing mode, find it on the device, enter the PIN if asked (often 0000 or shown on screen), then test it.',
            '**Location services**: **GPS** uses satellites and works outdoors. **Cellular location** estimates position from towers and works where GPS can\'t.',
          ],
        },
        {
          title: 'Managing company devices',
          list: [
            '**MDM** (mobile device management) pushes configurations, enforces policies (PIN length, encryption, remote wipe) and installs **corporate applications**.',
            '**Corporate-owned** devices are fully managed. **BYOD** (bring your own device) usually separates work data into a managed container so personal data stays private.',
            '**Synchronization**: mail, calendar, contacts, cloud storage and business apps sync with the account. Watch **data caps**: syncing large files over cellular can use up a plan.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-1.3-a', type: 'single',
          stem: 'A company lets staff use their own phones for work but must be able to wipe work data without touching personal photos. What should be set up?',
          options: ['MDM with a separate work container for BYOD', 'Bluetooth pairing', 'A factory reset on every phone', 'Cellular location services'],
          answer: 'A',
          explanation: 'MDM can manage and wipe just the work container on a personal device.',
          whyWrong: {
            B: 'Bluetooth pairing doesn\'t manage data.',
            C: 'A factory reset wipes everything, including personal data.',
            D: 'Location services don\'t separate or wipe data.',
          },
        },
        {
          id: 'a1-1.3-b', type: 'single',
          stem: 'A user travelling abroad got a large bill after their phone synced photos to cloud storage. Which setting would have prevented it?',
          options: ['Enabling GPS', 'Turning on Bluetooth', 'Limiting sync to Wi-Fi only, or turning off cellular data roaming', 'Switching to an eSIM'],
          answer: 'C',
          explanation: 'Restricting sync to Wi-Fi, or turning off roaming, keeps large transfers off the cellular plan.',
          whyWrong: {
            A: 'GPS doesn\'t use data for syncing.',
            B: 'Bluetooth doesn\'t control cellular data.',
            D: 'An eSIM is still a cellular connection.',
          },
        },
        {
          id: 'a1-1.3-c', type: 'single',
          stem: 'A delivery app can\'t find a driver\'s location inside a large concrete warehouse, though it works outside. Why?',
          options: ['MDM has disabled the app', 'Bluetooth is turned off', 'The SIM card is damaged', 'GPS needs a view of the sky; inside, the phone falls back to less precise cellular or Wi-Fi location'],
          answer: 'D',
          explanation: 'GPS signals are weak indoors. The phone has to rely on less precise methods.',
          whyWrong: {
            A: 'A disabled app wouldn\'t work outside either.',
            B: 'Bluetooth isn\'t needed for GPS.',
            C: 'A damaged SIM would affect calls and data everywhere.',
          },
        },
        {
          id: 'a1-1.3-d', type: 'single',
          stem: 'A user gets a new phone without a SIM tray. How is it connected to the carrier?',
          options: ['Through NFC with the old phone', 'By activating an eSIM, often by scanning a QR code', 'By plugging in a USB-C SIM adapter', 'By pairing over Bluetooth'],
          answer: 'B',
          explanation: 'Phones without a tray use an eSIM, activated with a carrier QR code or app.',
          whyWrong: {
            A: 'NFC doesn\'t transfer carrier service.',
            C: 'There\'s no standard USB-C SIM adapter for this.',
            D: 'Bluetooth doesn\'t connect to a carrier.',
          },
        },
        {
          id: 'a1-1.3-e', type: 'pbq', kind: 'order',
          stem: 'Put the steps for pairing a Bluetooth headset with a phone in order.',
          items: ['Enable Bluetooth on the phone', 'Put the headset into pairing mode', 'Find the headset in the phone\'s device list', 'Enter or confirm the PIN code', 'Test connectivity with a call or audio'],
          explanation: 'This is the pairing sequence in the A+ objectives: enable, pair, find, PIN, test.',
        },
      ],
    },

    // ---------- 2.0 Networking ----------

    '2.1': {
      notes: [
        {
          title: 'Ports to know for A+',
          block: {
            type: 'table', caption: 'The A+ Core 1 port list', noun: 'ports', search: false,
            columns: [{ key: 'port', label: 'Port', sortBy: (r) => parseInt(r.port, 10) }, { key: 'proto', label: 'Protocol' }, { key: 'use', label: 'Used for' }],
            rows: [
              { id: 'p0', port: '20-21 TCP', proto: 'FTP', use: 'File transfer (20 data, 21 control), unencrypted' },
              { id: 'p1', port: '22 TCP', proto: 'SSH', use: 'Encrypted remote command line; also SFTP' },
              { id: 'p2', port: '23 TCP', proto: 'Telnet', use: 'Unencrypted remote command line' },
              { id: 'p3', port: '25 TCP', proto: 'SMTP', use: 'Sending mail between servers' },
              { id: 'p4', port: '53 TCP/UDP', proto: 'DNS', use: 'Name resolution (UDP for most queries)' },
              { id: 'p5', port: '67/68 UDP', proto: 'DHCP', use: 'Automatic addressing (67 server, 68 client)' },
              { id: 'p6', port: '80 TCP', proto: 'HTTP', use: 'Unencrypted web' },
              { id: 'p7', port: '110 TCP', proto: 'POP3', use: 'Downloading mail' },
              { id: 'p8', port: '137-139', proto: 'NetBIOS / NetBT', use: 'Legacy Windows naming and sharing' },
              { id: 'p9', port: '143 TCP', proto: 'IMAP', use: 'Mail kept on the server, synced' },
              { id: 'p10', port: '389 TCP/UDP', proto: 'LDAP', use: 'Directory lookups' },
              { id: 'p11', port: '443 TCP', proto: 'HTTPS', use: 'Encrypted web' },
              { id: 'p12', port: '445 TCP', proto: 'SMB / CIFS', use: 'Windows file and printer sharing' },
              { id: 'p13', port: '3389 TCP', proto: 'RDP', use: 'Remote Desktop' },
            ],
          },
          wide: true,
        },
        {
          title: 'TCP vs UDP',
          list: [
            '**TCP** is connection-oriented: a three-way handshake, acknowledgements and retransmission. Used where every byte matters (web, mail, file transfer).',
            '**UDP** is connectionless: no handshake and no retransmission, so it\'s faster with less overhead. Used for DNS queries, DHCP, streaming and voice.',
            'The [Ports](#ports) topic has a matching game for drilling these.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.1-a', type: 'single',
          stem: 'A help desk technician needs to connect to a user\'s Windows desktop and see their screen. The firewall must allow which port?',
          options: ['22', '23', '445', '3389'],
          answer: 'D',
          explanation: 'Remote Desktop Protocol uses TCP 3389.',
          whyWrong: {
            A: 'SSH gives a command line, not a Windows desktop.',
            B: 'Telnet is an unencrypted command line.',
            C: '445 is SMB file sharing.',
          },
        },
        {
          id: 'a1-2.1-b', type: 'single',
          stem: 'A user wants mail on their phone and laptop to stay in sync, with messages kept on the server. Which protocol should the mail app use?',
          options: ['IMAP', 'POP3', 'FTP', 'SMTP'],
          answer: 'A',
          explanation: 'IMAP keeps mail on the server and syncs folders and read status across devices.',
          whyWrong: {
            B: 'POP3 usually downloads and removes mail from the server.',
            C: 'FTP transfers files.',
            D: 'SMTP sends mail; it doesn\'t retrieve it.',
          },
        },
        {
          id: 'a1-2.1-c', type: 'multi',
          stem: 'A technician is replacing Telnet and FTP with secure alternatives. Which **TWO** ports will the new services use? (Choose two.)',
          options: ['443', '22', '21', '23'],
          answer: ['A', 'B'],
          explanation: 'SSH (22) replaces Telnet and can carry SFTP. HTTPS (443) is the encrypted web port, often used for secure file portals.',
          whyWrong: {
            C: '21 is FTP itself.',
            D: '23 is Telnet itself.',
          },
        },
        {
          id: 'a1-2.1-d', type: 'single',
          stem: 'Why does a DNS query normally use UDP rather than TCP?',
          options: ['UDP guarantees delivery', 'UDP is encrypted', 'A query is small and quick, so UDP avoids the overhead of a handshake', 'TCP can\'t carry names'],
          answer: 'C',
          explanation: 'One small question and answer don\'t need a connection. If an answer is lost, the client simply asks again.',
          whyWrong: {
            A: 'UDP doesn\'t guarantee delivery; TCP does.',
            B: 'UDP has no encryption.',
            D: 'TCP carries DNS for large answers and zone transfers.',
          },
        },
        {
          id: 'a1-2.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each port to its protocol.',
          items: ['25', '53', '67/68', '110', '389', '445'],
          choices: ['SMTP', 'DNS', 'DHCP', 'POP3', 'LDAP', 'SMB'],
          answer: ['SMTP', 'DNS', 'DHCP', 'POP3', 'LDAP', 'SMB'],
          explanation: 'These are straight from the A+ port list.',
        },
      ],
    },

    '2.2': {
      notes: [
        {
          title: 'Frequencies and channels',
          list: [
            '**2.4 GHz**: longest range and best at getting through walls, but crowded and slower. Only channels **1, 6 and 11** don\'t overlap in North America.',
            '**5 GHz**: faster with many more channels, but shorter range.',
            '**6 GHz**: Wi-Fi 6E and Wi-Fi 7. Lots of clean spectrum and the shortest range.',
            '**Channel selection**: pick the least crowded channel. **Widths**: 20, 40, 80 or 160 MHz. Wider is faster but uses more spectrum and meets more interference. **Regulations**: each country decides which channels and power levels are allowed.',
          ],
        },
        {
          title: '802.11 standards',
          list: [
            '**802.11a** 5 GHz, 54 Mbps. **802.11b** 2.4 GHz, 11 Mbps. **802.11g** 2.4 GHz, 54 Mbps.',
            '**802.11n (Wi-Fi 4)** 2.4 and 5 GHz, MIMO. **802.11ac (Wi-Fi 5)** 5 GHz. **802.11ax (Wi-Fi 6/6E)** 2.4, 5 and 6 GHz. **802.11be (Wi-Fi 7)** adds wider channels on all three bands.',
            'The [802.11 Wi-Fi Standards](#wifi-standards) topic goes further.',
          ],
        },
        {
          title: 'Other wireless',
          list: [
            '**Bluetooth**: personal area network for accessories, about 10 m.',
            '**NFC**: a few centimetres, for payments and badges.',
            '**RFID**: tags read by radio, for inventory, access cards and toll passes. Passive tags have no battery and are powered by the reader.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.2-a', type: 'single',
          stem: 'A home office on the far side of the house from the router gets a weak 5 GHz signal. Which band will **MOST** likely give a more reliable connection there?',
          options: ['6 GHz', '2.4 GHz', 'A wider 5 GHz channel', 'NFC'],
          answer: 'B',
          explanation: '2.4 GHz travels further and gets through walls better than 5 or 6 GHz.',
          whyWrong: {
            A: '6 GHz has the shortest range of the three.',
            C: 'A wider channel doesn\'t increase range.',
            D: 'NFC works only at a few centimetres.',
          },
        },
        {
          id: 'a1-2.2-b', type: 'single',
          stem: 'A technician is setting up three 2.4 GHz access points in a small office. Which channels avoid overlap?',
          options: ['1, 2 and 3', '1, 6 and 11', '3, 7 and 12', '6, 7 and 8'],
          answer: 'B',
          explanation: 'Channels 1, 6 and 11 are the non-overlapping 2.4 GHz channels in North America.',
          whyWrong: {
            A: 'Adjacent channels overlap heavily.',
            C: 'These overlap with each other and with neighbours on 1, 6 and 11.',
            D: 'Adjacent channels overlap heavily.',
          },
        },
        {
          id: 'a1-2.2-c', type: 'single',
          stem: 'A warehouse wants to track pallets automatically as they pass through a doorway, without scanning each label. Which technology fits?',
          options: ['NFC', 'Bluetooth', 'RFID', '802.11b'],
          answer: 'C',
          explanation: 'RFID readers at a doorway can read tags on many items as they pass.',
          whyWrong: {
            A: 'NFC needs the tag held within a few centimetres.',
            B: 'Bluetooth pairs devices; it isn\'t a tagging system.',
            D: '802.11b is an old Wi-Fi standard.',
          },
        },
        {
          id: 'a1-2.2-d', type: 'single',
          stem: 'A user wants the newest standard that can use the 6 GHz band. Which should they choose?',
          options: ['802.11be (Wi-Fi 7)', '802.11n (Wi-Fi 4)', '802.11ac (Wi-Fi 5)', '802.11g'],
          answer: 'A',
          explanation: 'Wi-Fi 6E introduced 6 GHz, and Wi-Fi 7 also uses it. Of these options only Wi-Fi 7 does.',
          whyWrong: {
            B: 'Wi-Fi 4 uses 2.4 and 5 GHz.',
            C: 'Wi-Fi 5 is 5 GHz only.',
            D: '802.11g is 2.4 GHz only.',
          },
        },
        {
          id: 'a1-2.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each Wi-Fi standard to its band or bands.',
          items: ['802.11b', '802.11a', '802.11n', '802.11ac', '802.11ax (Wi-Fi 6E)'],
          choices: ['2.4 GHz only', '5 GHz only (an early standard)', '2.4 and 5 GHz', '5 GHz only (Wi-Fi 5)', '2.4, 5 and 6 GHz'],
          answer: ['2.4 GHz only', '5 GHz only (an early standard)', '2.4 and 5 GHz', '5 GHz only (Wi-Fi 5)', '2.4, 5 and 6 GHz'],
          explanation: 'b is 2.4 only, a and ac are 5 only, n added dual-band, and 6E added 6 GHz.',
        },
      ],
    },

    '2.3': {
      notes: [
        {
          title: 'Server roles',
          list: [
            '**DNS** turns names into addresses. **DHCP** hands out IP settings.',
            '**Fileshare** and **print servers** share files and printers centrally.',
            '**Mail servers** send and store mail. **Web servers** host sites. **Database servers** store application data.',
            '**Syslog** collects log messages from many devices in one place.',
            '**AAA** (authentication, authorization and accounting) checks who you are, what you may do, and records what you did. RADIUS and TACACS+ are examples.',
            '**NTP** keeps clocks in sync, which matters for logs, certificates and Kerberos sign-in.',
          ],
        },
        {
          title: 'Internet appliances',
          list: [
            '**Spam gateway**: filters mail before it reaches the mail server.',
            '**UTM** (unified threat management): one box combining firewall, IPS, antivirus, web filtering and VPN.',
            '**Load balancer**: spreads requests across several servers.',
            '**Proxy server**: makes requests on clients\' behalf, often to filter and cache web traffic.',
          ],
        },
        {
          title: 'Legacy, embedded and IoT',
          list: [
            '**SCADA** systems control industrial equipment such as power, water and factories. They often run old software that can\'t be patched, so they\'re kept on isolated networks.',
            '**IoT devices** (cameras, thermostats, smart speakers) are often poorly secured. Put them on their own network or VLAN.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.3-a', type: 'single',
          stem: 'Log timestamps from different servers disagree by several minutes, making an incident hard to piece together. Which service should be configured?',
          options: ['Syslog', 'Proxy', 'DHCP', 'NTP'],
          answer: 'D',
          explanation: 'NTP synchronises clocks so log times line up.',
          whyWrong: {
            A: 'Syslog collects logs but doesn\'t fix the clocks that stamp them.',
            B: 'A proxy forwards web requests.',
            C: 'DHCP hands out addresses.',
          },
        },
        {
          id: 'a1-2.3-b', type: 'single',
          stem: 'A small business wants firewall, antivirus scanning, web filtering and VPN in one device. What should it buy?',
          options: ['A print server', 'A database server', 'A load balancer', 'A UTM appliance'],
          answer: 'D',
          explanation: 'Unified threat management combines these security functions in one box.',
          whyWrong: {
            A: 'A print server manages printers.',
            B: 'A database server stores data.',
            C: 'A load balancer spreads traffic across servers.',
          },
        },
        {
          id: 'a1-2.3-c', type: 'single',
          stem: 'A water treatment plant runs control systems on an old OS that the vendor no longer patches. How should the network be designed around them?',
          options: ['Keep the SCADA systems on an isolated network segment', 'Put them on the guest Wi-Fi', 'Expose them to the internet for remote access', 'Turn off their logging'],
          answer: 'A',
          explanation: 'Unpatchable legacy systems are protected by isolating them.',
          whyWrong: {
            B: 'Guest Wi-Fi is the least trusted network.',
            C: 'Internet exposure makes them easy targets.',
            D: 'Logging helps detect problems.',
          },
        },
        {
          id: 'a1-2.3-d', type: 'single',
          stem: 'A company wants a single place where every network device sends its log messages. Which server role is this?',
          options: ['Fileshare', 'Syslog server', 'DNS server', 'Web server'],
          answer: 'B',
          explanation: 'A syslog server collects log messages from many sources.',
          whyWrong: {
            A: 'A file share stores files, not live log streams.',
            C: 'DNS resolves names.',
            D: 'A web server hosts sites.',
          },
        },
        {
          id: 'a1-2.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the server or appliance.',
          items: ['Check users\' credentials when they join the Wi-Fi', 'Strip junk mail before it reaches inboxes', 'Spread website visitors across four servers', 'Filter and cache employees\' web browsing'],
          choices: ['AAA server', 'Spam gateway', 'Load balancer', 'Proxy server'],
          answer: ['AAA server', 'Spam gateway', 'Load balancer', 'Proxy server'],
          explanation: 'AAA (such as RADIUS) checks credentials, a spam gateway filters mail, a load balancer spreads requests, and a proxy filters and caches browsing.',
        },
      ],
    },

    '2.4': {
      notes: [
        {
          title: 'DNS records',
          list: [
            '**A**: name to IPv4 address. **AAAA**: name to IPv6 address.',
            '**CNAME**: an alias pointing one name at another (www.example.com to example.com).',
            '**MX**: which server receives mail for the domain. The lowest preference number is tried first.',
            '**TXT**: free text, used mainly for mail security records and proving domain ownership.',
          ],
        },
        {
          title: 'Spam management with TXT records',
          list: [
            '**SPF** (Sender Policy Framework): lists which servers may send mail for the domain.',
            '**DKIM** (DomainKeys Identified Mail): the sending server signs each message; the public key is published in DNS so receivers can check the signature.',
            '**DMARC**: tells receivers what to do when SPF or DKIM fails (none, quarantine or reject) and where to send reports.',
          ],
        },
        {
          title: 'DHCP',
          list: [
            '**Scope**: the range of addresses the server hands out, plus options like gateway and DNS server.',
            '**Exclusions**: addresses inside the scope that are never handed out, such as ones used by printers with static IPs.',
            '**Reservations**: a specific address always given to a specific MAC address.',
            '**Leases**: how long a client may keep its address before renewing. Clients try to renew halfway through.',
            'The [DHCP](#dhcp) and [DNS](#dns) topics walk through both step by step.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.4-a', type: 'single',
          stem: 'Mail from example.com is landing in recipients\' spam folders because a new cloud mail service isn\'t listed as an allowed sender. Which record should be updated?',
          options: ['The CNAME record', 'The AAAA record', 'The SPF TXT record', 'A DHCP reservation'],
          answer: 'C',
          explanation: 'SPF lists the servers allowed to send for the domain.',
          whyWrong: {
            A: 'CNAME creates an alias.',
            B: 'AAAA maps a name to IPv6.',
            D: 'DHCP has nothing to do with mail delivery.',
          },
        },
        {
          id: 'a1-2.4-b', type: 'single',
          stem: 'A network printer must always receive 192.0.2.50 from DHCP. What should be configured?',
          options: ['A reservation for the printer\'s MAC address', 'A shorter lease time', 'An exclusion for 192.0.2.50', 'An MX record'],
          answer: 'A',
          explanation: 'A reservation ties an address to one MAC so the printer always gets it.',
          whyWrong: {
            B: 'Lease time doesn\'t fix which address a device gets.',
            C: 'An exclusion stops DHCP handing out that address to anyone, including the printer.',
            D: 'MX records are for mail.',
          },
        },
        {
          id: 'a1-2.4-c', type: 'single',
          stem: 'An admin wants www.example.com to point to the same place as example.com without keeping two IP addresses up to date. Which record should be used?',
          options: ['AAAA', 'TXT', 'CNAME', 'MX'],
          answer: 'C',
          explanation: 'A CNAME makes one name an alias of another.',
          whyWrong: {
            A: 'AAAA holds an IPv6 address directly.',
            B: 'TXT holds text such as SPF.',
            D: 'MX is for mail servers.',
          },
        },
        {
          id: 'a1-2.4-d', type: 'single',
          stem: 'Several servers in the 192.0.2.1–192.0.2.20 range have static addresses inside the DHCP scope, and conflicts keep happening. What should be configured?',
          options: ['A reservation for each client PC', 'A longer lease', 'A DMARC record', 'An exclusion range for 192.0.2.1–192.0.2.20'],
          answer: 'D',
          explanation: 'Excluding the static range stops DHCP handing those addresses to clients.',
          whyWrong: {
            A: 'Reserving every PC doesn\'t stop the server giving out the static addresses.',
            B: 'A longer lease doesn\'t prevent conflicts.',
            C: 'DMARC is a mail policy record.',
          },
        },
        {
          id: 'a1-2.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each DNS record or mail setting to what it does.',
          items: ['Maps a name to an IPv4 address', 'Maps a name to an IPv6 address', 'Names the domain\'s mail server', 'Signs outgoing mail with a key published in DNS', 'Tells receivers to reject mail that fails checks'],
          choices: ['A', 'AAAA', 'MX', 'DKIM', 'DMARC'],
          answer: ['A', 'AAAA', 'MX', 'DKIM', 'DMARC'],
          explanation: 'A and AAAA give addresses, MX names the mail server, DKIM signs, and DMARC sets the policy for failures.',
        },
      ],
    },

    '2.5': {
      notes: [
        {
          title: 'Devices',
          list: [
            '**Router**: connects different networks and forwards traffic between them by IP address. A home "router" is usually a router, switch, access point and firewall in one box.',
            '**Switch**: connects devices in one network and forwards frames by MAC address. **Unmanaged** switches just work out of the box; **managed** switches can be configured with VLANs, port security and monitoring.',
            '**Access point**: connects wireless devices to the wired network.',
            '**Patch panel**: where cable runs from the walls end, so short patch cables can connect them to switch ports.',
            '**Firewall**: allows or blocks traffic based on rules.',
            '**NIC**: the network interface in each device, with a burned-in **MAC address**.',
          ],
        },
        {
          title: 'Getting the internet in',
          list: [
            '**Cable modem**: uses the coaxial TV cable (DOCSIS).',
            '**DSL modem**: uses telephone lines.',
            '**ONT** (optical network terminal): where a fibre-to-the-premises line ends and becomes Ethernet.',
          ],
        },
        {
          title: 'PoE',
          list: [
            'Power over Ethernet runs power and data on one cable, for access points, cameras and phones.',
            'A **PoE switch** provides it on its ports; a **PoE injector** adds it to one cable from a normal switch.',
            '**Standards**: 802.3af up to 15.4 W per port, 802.3at (PoE+) 30 W, 802.3bt 60 W or 90 W. See [PoE](#poe).',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.5-a', type: 'single',
          stem: 'A small office needs to add one PoE camera, but its switch has no PoE. What is the cheapest fix?',
          options: ['An ONT', 'A PoE injector', 'A new router', 'A patch panel'],
          answer: 'B',
          explanation: 'An injector adds power to one cable without replacing the switch.',
          whyWrong: {
            A: 'An ONT terminates fibre internet.',
            C: 'A router doesn\'t provide PoE to one camera.',
            D: 'A patch panel just terminates cables.',
          },
        },
        {
          id: 'a1-2.5-b', type: 'single',
          stem: 'A company needs to split its switch ports into separate VLANs for staff and guests. Which kind of switch is required?',
          options: ['A PoE injector', 'Unmanaged', 'A DSL modem', 'Managed'],
          answer: 'D',
          explanation: 'Only managed switches can be configured with VLANs.',
          whyWrong: {
            A: 'An injector only adds power.',
            B: 'Unmanaged switches have no configuration.',
            C: 'A DSL modem connects to the internet over phone lines.',
          },
        },
        {
          id: 'a1-2.5-c', type: 'single',
          stem: 'A home has a new fibre-to-the-premises service. Which device converts the fibre to Ethernet for the router?',
          options: ['Cable modem', 'DSL modem', 'ONT', 'Access point'],
          answer: 'C',
          explanation: 'An optical network terminal ends the fibre line and provides Ethernet.',
          whyWrong: {
            A: 'A cable modem uses coaxial cable.',
            B: 'A DSL modem uses telephone lines.',
            D: 'An access point provides Wi-Fi.',
          },
        },
        {
          id: 'a1-2.5-d', type: 'single',
          stem: 'Which device forwards traffic between the office network 192.0.2.0/24 and the internet?',
          options: ['Router', 'Patch panel', 'NIC', 'Unmanaged switch'],
          answer: 'A',
          explanation: 'Routers connect different networks.',
          whyWrong: {
            B: 'A patch panel is passive.',
            C: 'A NIC connects one device.',
            D: 'A switch connects devices within one network.',
          },
        },
        {
          id: 'a1-2.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each device to its job.',
          items: ['Where wall cable runs end in the network closet', 'Connects laptops to the wired network without cables', 'Connects to the TV coaxial line for internet', 'Gives a device its MAC address'],
          choices: ['Patch panel', 'Access point', 'Cable modem', 'NIC'],
          answer: ['Patch panel', 'Access point', 'Cable modem', 'NIC'],
          explanation: 'Runs end at the patch panel, access points give wireless access, cable modems use coax, and the NIC carries the MAC.',
        },
      ],
    },

    '2.6': {
      notes: [
        {
          title: 'IP addressing',
          list: [
            '**IPv4 private addresses** (not routed on the internet): 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Everything else is mostly **public**.',
            '**APIPA**: 169.254.x.x. Windows gives itself one when it can\'t reach a DHCP server, so seeing it means DHCP failed.',
            '**IPv6**: 128-bit addresses written in hex, like 2001:db8::10.',
            '**Static** addresses are typed in by hand; **dynamic** ones come from DHCP.',
            '**Subnet mask** separates the network part from the host part (255.255.255.0 = /24). **Gateway** is the router address used for anything outside the local subnet.',
          ],
        },
        {
          title: 'VLANs and VPNs',
          list: [
            '**VLAN**: splits one physical switch into separate networks, for example staff, guest and IoT.',
            '**VPN**: an encrypted tunnel across the internet, so a remote laptop acts as if it\'s on the office network.',
          ],
        },
        {
          title: 'Setting up a SOHO router',
          list: [
            'Change the default admin password, update the firmware, set WPA3 (or WPA2) with a strong passphrase, and set up a separate guest network.',
            'The [IP Address](#ip-address) and [Special IP Addresses](#special-ip) topics have drills for this.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.6-a', type: 'single',
          stem: 'A user\'s PC shows the address 169.254.33.7 and can\'t reach anything. What does this tell the technician?',
          options: ['The PC has a public address', 'The PC couldn\'t get an address from a DHCP server', 'DNS is misconfigured', 'The PC is on the VPN'],
          answer: 'B',
          explanation: '169.254.x.x is APIPA, which Windows uses when DHCP doesn\'t answer.',
          whyWrong: {
            A: 'APIPA addresses are link-local, not public.',
            C: 'DNS problems don\'t change the IP address.',
            D: 'A VPN address would come from the VPN\'s range.',
          },
        },
        {
          id: 'a1-2.6-b', type: 'single',
          stem: 'A PC is set to 192.0.2.25, mask 255.255.255.0, gateway 192.0.2.1. It reaches local printers but no websites. DNS works. Which setting should be checked **FIRST**?',
          options: ['The subnet mask', 'That 192.0.2.1 really is the router\'s address', 'The VLAN on the printer', 'The MAC address'],
          answer: 'B',
          explanation: 'Local traffic works and DNS answers, so the problem is reaching other networks, which depends on the gateway.',
          whyWrong: {
            A: 'The mask matches a normal /24 and local traffic works.',
            C: 'The printer works, so its VLAN isn\'t the issue.',
            D: 'MAC addresses don\'t stop routing.',
          },
        },
        {
          id: 'a1-2.6-c', type: 'single',
          stem: 'Which of these is a private IPv4 address?',
          options: ['172.32.1.5', '8.8.4.4', '172.20.1.5', '203.0.113.5'],
          answer: 'C',
          explanation: '172.16.0.0/12 covers 172.16.0.0 to 172.31.255.255, so 172.20.1.5 is private.',
          whyWrong: {
            A: '172.32 is just outside the private range.',
            B: 'This is a public address.',
            D: 'This is a documentation range, not a private one.',
          },
        },
        {
          id: 'a1-2.6-d', type: 'single',
          stem: 'A home user wants visitors to use the Wi-Fi without being able to see their NAS. What should be set up?',
          options: ['A guest network kept separate from the home network', 'A PoE injector', 'A VPN for each visitor', 'A static IP for each visitor'],
          answer: 'A',
          explanation: 'A guest network gives internet access but keeps visitors off the internal network.',
          whyWrong: {
            B: 'PoE provides power.',
            C: 'A VPN gives remote access into a network, the opposite of what\'s wanted.',
            D: 'Static IPs don\'t separate networks.',
          },
        },
        {
          id: 'a1-2.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each address to its type.',
          items: ['10.4.8.20', '169.254.10.20', '2001:db8::20', '198.51.100.20'],
          choices: ['Private IPv4', 'APIPA', 'IPv6', 'Documentation (example) IPv4'],
          answer: ['Private IPv4', 'APIPA', 'IPv6', 'Documentation (example) IPv4'],
          explanation: '10.x is private, 169.254.x is APIPA, the colons mark IPv6, and 198.51.100.0/24 is reserved for examples.',
        },
      ],
    },

    '2.7': {
      notes: [
        {
          title: 'Internet connection types',
          list: [
            '**Fiber**: the fastest and most reliable, often symmetrical (same upload and download).',
            '**Cable**: shares the coaxial TV line. Fast downloads, slower uploads, and speeds can drop at busy times because neighbours share capacity.',
            '**DSL**: uses phone lines. Slower, and the further from the provider\'s equipment, the slower it gets.',
            '**Cellular**: 4G or 5G through a mobile carrier, often with data caps.',
            '**Satellite**: available almost anywhere. Traditional geostationary satellites add a lot of latency (over 500 ms round trip); low-earth-orbit services are much lower. Rain and snow can interrupt it.',
            '**WISP** (wireless internet service provider): fixed radio links from a tower to an antenna on the building, common in rural areas.',
          ],
        },
        {
          title: 'Network types',
          list: [
            '**PAN**: a person\'s devices, like a phone and Bluetooth earbuds.',
            '**LAN**: one building or office. **WLAN**: a wireless LAN.',
            '**MAN**: across a city, such as a council linking its buildings.',
            '**WAN**: across long distances, linking sites; the internet is the largest WAN.',
            '**SAN**: a dedicated network for storage, giving servers block-level access to disk arrays.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.7-a', type: 'single',
          stem: 'A remote cabin far from any cable or phone lines needs internet. Which kind of connection is **MOST** likely to be available?',
          options: ['Cable', 'Fiber to the premises', 'DSL', 'Satellite or a WISP'],
          answer: 'D',
          explanation: 'Satellite works almost anywhere, and a WISP can reach rural sites by radio.',
          whyWrong: {
            A: 'Cable needs a coaxial line.',
            B: 'Fiber needs a fibre line run to the building.',
            C: 'DSL needs phone lines.',
          },
        },
        {
          id: 'a1-2.7-b', type: 'single',
          stem: 'A gamer on a geostationary satellite service complains of lag even though download speeds are fine. Why?',
          options: ['The router is using 2.4 GHz', 'Satellite links have no bandwidth', 'The PC has an APIPA address', 'The signal travels a very long way to and from the satellite, causing high latency'],
          answer: 'D',
          explanation: 'Geostationary satellites are about 36,000 km up, so the round trip adds well over half a second.',
          whyWrong: {
            A: 'Wi-Fi band doesn\'t add that kind of delay.',
            B: 'Bandwidth is fine, per the scenario.',
            C: 'An APIPA address would mean no internet at all.',
          },
        },
        {
          id: 'a1-2.7-c', type: 'single',
          stem: 'A city wants to connect its library, town hall and fire stations with its own high-speed links. Which network type is this?',
          options: ['PAN', 'MAN', 'SAN', 'WLAN'],
          answer: 'B',
          explanation: 'A metropolitan area network spans a city.',
          whyWrong: {
            A: 'A PAN covers one person\'s devices.',
            C: 'A SAN is for storage.',
            D: 'A WLAN is a local wireless network.',
          },
        },
        {
          id: 'a1-2.7-d', type: 'single',
          stem: 'A user\'s DSL speed is much lower than a neighbour\'s on the same plan. Their house is much further from the exchange. What explains it?',
          options: ['The neighbour has a private IP', 'DSL uses satellites', 'DSL speed drops with distance from the provider\'s equipment', 'DSL is shared like cable'],
          answer: 'C',
          explanation: 'DSL signals weaken over long copper phone lines, so distance lowers speed.',
          whyWrong: {
            A: 'Private addressing doesn\'t affect line speed.',
            B: 'DSL runs on phone lines.',
            D: 'DSL lines aren\'t shared the way cable is.',
          },
        },
        {
          id: 'a1-2.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each description to the network type.',
          items: ['A phone and a smartwatch over Bluetooth', 'Servers reaching shared disk arrays over a dedicated network', 'An office\'s Wi-Fi', 'Head office linked to branches in other countries'],
          choices: ['PAN', 'SAN', 'WLAN', 'WAN'],
          answer: ['PAN', 'SAN', 'WLAN', 'WAN'],
          explanation: 'Personal devices make a PAN, storage networks are SANs, office Wi-Fi is a WLAN, and long-distance links form a WAN.',
        },
      ],
    },

    '2.8': {
      notes: [
        {
          title: 'Building and fixing cables',
          list: [
            '**Cable stripper**: removes the outer jacket without nicking the pairs.',
            '**Crimper**: presses an RJ45 (or RJ11) connector onto the cable end.',
            '**Punchdown tool**: pushes wires into the slots of a patch panel, keystone jack or 110 block and trims them.',
            '**Cable tester**: checks each wire is connected and in the right order, and finds opens, shorts and crossed pairs.',
            '**Toner probe**: the tone generator goes on one end and the probe finds the matching cable at the other, for tracing unlabelled runs.',
          ],
        },
        {
          title: 'Testing ports and wireless',
          list: [
            '**Loopback plug**: sends a port\'s output straight back into it, to test whether a NIC or switch port works.',
            '**Wi-Fi analyzer**: shows nearby networks, channels and signal strength, for picking channels and finding dead spots.',
            '**Network tap**: copies all traffic on a link to a monitoring device.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-2.8-a', type: 'single',
          stem: 'A technician is terminating new cable runs on the back of a patch panel. Which tool is needed?',
          options: ['Punchdown tool', 'Wi-Fi analyzer', 'Loopback plug', 'Crimper'],
          answer: 'A',
          explanation: 'Patch panels use punchdown terminations.',
          whyWrong: {
            B: 'A Wi-Fi analyzer measures wireless signals.',
            C: 'A loopback plug tests ports.',
            D: 'A crimper attaches plugs to cable ends, not panel terminations.',
          },
        },
        {
          id: 'a1-2.8-b', type: 'single',
          stem: 'A technician suspects a PC\'s NIC is faulty but wants to rule out the cable and switch. Which tool tests the NIC alone?',
          options: ['Toner probe', 'Loopback plug', 'Punchdown tool', 'Cable stripper'],
          answer: 'B',
          explanation: 'A loopback plug sends the NIC\'s own signal back to it.',
          whyWrong: {
            A: 'A toner probe traces cables.',
            C: 'A punchdown tool terminates wires.',
            D: 'A stripper removes cable jackets.',
          },
        },
        {
          id: 'a1-2.8-c', type: 'single',
          stem: 'After making a patch cable, a technician wants to confirm that all eight wires are connected in the right order. Which tool should be used?',
          options: ['Cable tester', 'Wi-Fi analyzer', 'Crimper', 'Network tap'],
          answer: 'A',
          explanation: 'A cable tester checks continuity and pin order.',
          whyWrong: {
            B: 'A Wi-Fi analyzer is for wireless.',
            C: 'The crimper made the cable but doesn\'t test it.',
            D: 'A tap copies traffic.',
          },
        },
        {
          id: 'a1-2.8-d', type: 'single',
          stem: 'Users in one corner of an office report slow Wi-Fi. Which tool helps find the cause?',
          options: ['Loopback plug', 'Cable stripper', 'Wi-Fi analyzer', 'Punchdown tool'],
          answer: 'C',
          explanation: 'A Wi-Fi analyzer shows signal strength and channel congestion in that spot.',
          whyWrong: {
            A: 'A loopback plug tests wired ports.',
            B: 'A stripper prepares cable ends.',
            D: 'A punchdown tool terminates cables.',
          },
        },
        {
          id: 'a1-2.8-e', type: 'pbq', kind: 'order',
          stem: 'Put the steps for making a new Ethernet patch cable in order.',
          items: ['Cut the cable to length', 'Strip the outer jacket with a cable stripper', 'Untwist and arrange the wires in T568B order', 'Trim the wires evenly and insert them into the RJ45 connector', 'Crimp the connector', 'Test the cable with a cable tester'],
          explanation: 'Cut, strip, arrange, insert, crimp, then test before using it.',
        },
      ],
    },

    // ---------- 3.0 Hardware ----------

    '3.1': {
      notes: [
        {
          title: 'Panel types',
          list: [
            '**LCD** panels need a backlight behind them. There are three kinds of panel:',
            '**IPS** (in-plane switching): the best colour and viewing angles. Used for photo and design work.',
            '**TN** (twisted nematic): the fastest response and cheapest, but colours shift when viewed from the side.',
            '**VA** (vertical alignment): deeper blacks and higher contrast than IPS, with response times in between.',
            '**OLED**: each pixel makes its own light, so there\'s no backlight and blacks are truly black. Static images can cause burn-in.',
            '**Mini-LED**: still an LCD, but backlit by thousands of tiny LEDs in zones, giving much better contrast than a plain LED backlight.',
          ],
        },
        {
          title: 'Other parts',
          list: [
            '**Touch screen / digitizer**: the layer that senses touch and passes it to the system as input.',
            '**Inverter**: in older LCDs with fluorescent (CCFL) backlights, it turns DC into the high-voltage AC the tube needs. A failed inverter gives a very dim picture you can just make out with a torch. LED-backlit screens don\'t have one.',
          ],
        },
        {
          title: 'Attributes',
          list: [
            '**Screen resolution**: pixels across and down (1920×1080, 3840×2160).',
            '**Pixel density** (PPI): how tightly packed the pixels are. Higher means sharper at the same size.',
            '**Refresh rate** (Hz): how often the image is redrawn each second. 60 Hz is standard; gaming screens run 144 Hz or more.',
            '**Color gamut**: the range of colours a screen can show, given as a percentage of a standard like sRGB or DCI-P3.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.1-a', type: 'single',
          stem: 'A graphic designer needs a monitor with accurate colours that look the same from any angle. Which panel type is **BEST**?',
          options: ['VA', 'TN', 'A CCFL-backlit LCD', 'IPS'],
          answer: 'D',
          explanation: 'IPS panels give the best colour accuracy and viewing angles of the LCD types.',
          whyWrong: {
            A: 'VA has good contrast, but its colour and angles are weaker than IPS.',
            B: 'TN colours shift badly off-angle.',
            C: 'The backlight type isn\'t what decides colour accuracy here, and CCFL is outdated.',
          },
        },
        {
          id: 'a1-3.1-b', type: 'single',
          stem: 'A laptop\'s screen is extremely dim, but shining a torch at it shows the desktop faintly. The laptop is about 15 years old. Which part has **MOST** likely failed?',
          options: ['The inverter or backlight', 'The RAM', 'The GPU', 'The digitizer'],
          answer: 'A',
          explanation: 'If the image is there but unlit, the backlight isn\'t working. Older CCFL screens often lose the inverter.',
          whyWrong: {
            B: 'RAM problems don\'t remove the backlight.',
            C: 'The GPU is drawing an image, as the torch shows.',
            D: 'The digitizer handles touch input, not light.',
          },
        },
        {
          id: 'a1-3.1-c', type: 'single',
          stem: 'A user plays fast-paced games and wants smoother motion. Which attribute matters **MOST**?',
          options: ['Pixel density', 'Refresh rate', 'Panel thickness', 'Color gamut'],
          answer: 'B',
          explanation: 'A higher refresh rate redraws the screen more often, so motion looks smoother.',
          whyWrong: {
            A: 'Pixel density is about sharpness.',
            C: 'Thickness doesn\'t affect motion.',
            D: 'Gamut is about the range of colours.',
          },
        },
        {
          id: 'a1-3.1-d', type: 'single',
          stem: 'A lobby display has shown the same logo all day for two years. A faint outline of it now stays on screen whatever is shown. Which display type is **MOST** prone to this?',
          options: ['TN', 'Mini-LED', 'OLED', 'IPS'],
          answer: 'C',
          explanation: 'OLED pixels age unevenly when they show the same image for a long time, causing burn-in.',
          whyWrong: {
            A: 'TN LCDs aren\'t prone to permanent burn-in.',
            B: 'Mini-LED is an LCD with a backlight, far less prone to burn-in.',
            D: 'IPS may show temporary image retention but rarely permanent burn-in.',
          },
        },
        {
          id: 'a1-3.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each display term to its description.',
          items: ['Each pixel makes its own light', 'Fastest response, poor viewing angles', 'Senses finger input on the screen', 'Range of colours a screen can show', 'Number of pixels across and down'],
          choices: ['OLED', 'TN', 'Digitizer', 'Color gamut', 'Resolution'],
          answer: ['OLED', 'TN', 'Digitizer', 'Color gamut', 'Resolution'],
          explanation: 'OLED is self-lit, TN trades angles for speed, the digitizer senses touch, gamut is colour range, and resolution is pixel count.',
        },
      ],
    },

    '3.2': {
      notes: [
        {
          title: 'Network cables',
          list: [
            '**Copper twisted pair** comes in **categories**: Cat 5e (1 Gbps), Cat 6 (10 Gbps to about 55 m), Cat 6a (10 Gbps to 100 m). **UTP** is unshielded; **STP** is shielded for areas with electrical interference. **Direct burial** cable is made to be buried without conduit.',
            '**T568A / T568B**: the two wiring orders. Use the same standard at both ends for a normal (straight-through) cable. T568B is the most common in the US.',
            '**Coaxial**: TV and cable internet, with an **F-type** screw-on connector.',
            '**Plenum-rated**: a jacket that gives off less toxic smoke when burning, required in air-handling spaces above ceilings and below floors.',
            '**Optical fibre**: **single-mode** for long distances (kilometres), **multimode** for shorter runs inside buildings.',
            'The [Copper Cabling](#copper-cabling), [Fiber Optics](#fiber-optics) and [Connectors & Wiring](#connectors-wiring) topics go further.',
          ],
        },
        {
          title: 'Peripheral and video cables',
          list: [
            '**USB 2.0**: 480 Mbps. **USB 3.0**: 5 Gbps (blue ports). **Thunderbolt**: up to 40 Gbps (Thunderbolt 3 and 4), now over a USB-C connector.',
            '**Serial**: old RS-232 using a **DB9** connector, still found on network equipment console ports and industrial devices.',
            '**HDMI**: digital video and audio, the TV standard. **DisplayPort**: digital video and audio, common on PCs, supports daisy-chaining monitors. **DVI**: older digital (DVI-D) or analog (DVI-A) video, no audio. **VGA**: old analog video, blue 15-pin connector. **USB-C** can carry DisplayPort video too.',
          ],
        },
        {
          title: 'Drive cables, adapters and connectors',
          list: [
            '**SATA**: 7-pin data cable for internal drives, plus a 15-pin SATA power connector. **eSATA**: the external version.',
            '**Molex**: the old 4-pin power connector for older drives and fans.',
            '**RJ11**: 6-position connector for phone lines and DSL. **RJ45**: 8-pin Ethernet connector.',
            'Fibre connectors: **ST** (round, twist-lock bayonet), **SC** (square, push-pull), **LC** (small, latching, often in pairs).',
            '**Punchdown block**: where cables are terminated on a panel rather than with a plug.',
            '**Lightning**, **microUSB**, **miniUSB** and **USB-C** are the mobile connectors from 1.2.',
            '**Adapters** convert one connector to another, such as USB-C to HDMI or DVI to VGA (only works when the DVI port carries analog).',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.2-a', type: 'single',
          stem: 'A cable run must pass through the space above a drop ceiling that is used for air return. What kind of cable is required?',
          options: ['Riser-rated multimode fibre', 'Coaxial', 'Direct burial', 'Plenum-rated'],
          answer: 'D',
          explanation: 'Air-handling spaces need plenum-rated cable, which gives off less toxic smoke in a fire.',
          whyWrong: {
            A: 'Riser-rated cable is for vertical shafts, not plenum spaces.',
            B: 'Coax is for TV and cable internet, and its jacket still has to be plenum-rated.',
            C: 'Direct burial is for underground.',
          },
        },
        {
          id: 'a1-3.2-b', type: 'single',
          stem: 'A user wants to connect a new monitor to a PC with a single cable that carries video and audio and lets a second monitor daisy-chain from the first. Which cable fits **BEST**?',
          options: ['DVI', 'VGA', 'DB9', 'DisplayPort'],
          answer: 'D',
          explanation: 'DisplayPort carries video and audio and supports daisy-chaining (multi-stream transport).',
          whyWrong: {
            A: 'DVI carries no audio and doesn\'t daisy-chain.',
            B: 'VGA is analog video only.',
            C: 'DB9 is a serial connector.',
          },
        },
        {
          id: 'a1-3.2-c', type: 'single',
          stem: 'Two buildings 5 km apart need a network link. Which cable should be used?',
          options: ['Cat 6a', 'Multimode fibre', 'Single-mode fibre', 'Coaxial'],
          answer: 'C',
          explanation: 'Single-mode fibre carries signals over many kilometres.',
          whyWrong: {
            A: 'Copper Ethernet is limited to 100 m.',
            B: 'Multimode is for runs of a few hundred metres.',
            D: 'Coax isn\'t used for this kind of link.',
          },
        },
        {
          id: 'a1-3.2-d', type: 'single',
          stem: 'A technician needs to connect to the console port of an older switch. The port is a 9-pin D-shaped connector. Which cable type is needed?',
          options: ['USB-C', 'Serial (DB9)', 'F-type coax', 'RJ11'],
          answer: 'B',
          explanation: 'A 9-pin D-shell console port uses an RS-232 serial cable with a DB9 connector (often through a USB adapter on modern laptops).',
          whyWrong: {
            A: 'The port is DB9, not USB-C.',
            C: 'F-type is for coax.',
            D: 'RJ11 is for phone lines.',
          },
        },
        {
          id: 'a1-3.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each connector to where it\'s used.',
          items: ['F-type', 'RJ11', 'LC', 'Molex', 'RJ45'],
          choices: ['Coaxial cable for TV and cable internet', 'Telephone and DSL lines', 'Small latching fibre connector', 'Old 4-pin internal power', 'Ethernet twisted pair'],
          answer: ['Coaxial cable for TV and cable internet', 'Telephone and DSL lines', 'Small latching fibre connector', 'Old 4-pin internal power', 'Ethernet twisted pair'],
          explanation: 'F-type is coax, RJ11 is phone, LC is fibre, Molex is legacy power, and RJ45 is Ethernet.',
        },
        {
          id: 'a1-3.2-f', type: 'pbq', kind: 'order',
          stem: 'Put the wire colours in T568B order, pin 1 to pin 8.',
          items: ['White/orange', 'Orange', 'White/green', 'Blue', 'White/blue', 'Green', 'White/brown', 'Brown'],
          explanation: 'T568B swaps the orange and green pairs compared with T568A, which starts white/green, green.',
        },
      ],
    },

    '3.3': {
      notes: [
        {
          title: 'Form factors and generations',
          list: [
            '**DIMM**: full-size modules for desktops. **SODIMM**: smaller modules for laptops and small PCs.',
            '**DDR iterations**: DDR3, DDR4 and DDR5 each have a different notch position, so a module only fits a board made for its generation. Each generation is faster and uses less voltage than the one before.',
            'Mixing speeds works, but every module runs at the speed of the slowest.',
          ],
        },
        {
          title: 'ECC and channels',
          list: [
            '**ECC** (error-correcting code) memory detects and fixes single-bit errors. Used in servers and workstations where a silent error matters. The board and CPU must support it.',
            '**Channel configurations**: single, dual, triple or quad channel. Installing matched modules in the right slots (usually the same colour; check the manual) lets the CPU read them in parallel for more bandwidth.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.3-a', type: 'single',
          stem: 'A user bought a DDR5 DIMM for a desktop board with DDR4 slots. What will happen?',
          options: ['It won\'t fit, because the notch is in a different place', 'It will work after a BIOS update', 'It will fit only in the second slot', 'It will run at DDR4 speed'],
          answer: 'A',
          explanation: 'DDR generations are keyed differently and aren\'t compatible.',
          whyWrong: {
            B: 'Firmware can\'t change the physical slot.',
            C: 'All slots on the board are DDR4.',
            D: 'It can\'t be inserted at all.',
          },
        },
        {
          id: 'a1-3.3-b', type: 'single',
          stem: 'A company is buying a file server and wants memory errors corrected automatically. What should it order?',
          options: ['SODIMMs', 'The fastest non-ECC DDR5', 'Single-channel memory', 'ECC memory with a board and CPU that support it'],
          answer: 'D',
          explanation: 'ECC detects and corrects memory errors, but needs board and CPU support.',
          whyWrong: {
            A: 'SODIMM is a size, not an error-correcting feature.',
            B: 'Speed doesn\'t correct errors.',
            C: 'Channel layout doesn\'t correct errors.',
          },
        },
        {
          id: 'a1-3.3-c', type: 'single',
          stem: 'A PC has two 8 GB modules installed next to each other, and the system reports single-channel mode. What should the technician do?',
          options: ['Replace them with SODIMMs', 'Enable ECC in the BIOS', 'Move the modules into the matching slots shown in the motherboard manual', 'Add a third module'],
          answer: 'C',
          explanation: 'Dual channel needs the modules in the paired slots, which are often not next to each other.',
          whyWrong: {
            A: 'SODIMMs don\'t fit desktop slots.',
            B: 'ECC doesn\'t affect channel mode.',
            D: 'A third module may break the pairing further.',
          },
        },
        {
          id: 'a1-3.3-d', type: 'single',
          stem: 'A technician adds a 3200 MT/s module to a PC that already has a 2666 MT/s module. What is the result?',
          options: ['Both run at 3200 MT/s', 'Both run at 2666 MT/s', 'The PC won\'t boot', 'Only the new module is used'],
          answer: 'B',
          explanation: 'Mixed modules usually run at the speed of the slowest one.',
          whyWrong: {
            A: 'The slower module can\'t run faster than its rating.',
            C: 'Mixed speeds normally work.',
            D: 'Both modules are used.',
          },
        },
        {
          id: 'a1-3.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each situation to the RAM characteristic.',
          items: ['Upgrading a laptop', 'Upgrading a desktop', 'A server that must correct bit errors', 'Pairing modules for more bandwidth'],
          choices: ['SODIMM', 'DIMM', 'ECC', 'Dual channel'],
          answer: ['SODIMM', 'DIMM', 'ECC', 'Dual channel'],
          explanation: 'Laptops take SODIMMs, desktops DIMMs, servers use ECC, and matched pairs give dual channel.',
        },
      ],
    },

    '3.4': {
      notes: [
        {
          title: 'Hard drives and SSDs',
          list: [
            '**Hard drives** have spinning platters. **Spindle speeds**: 5,400 rpm (laptops, quiet), 7,200 rpm (desktops), 10,000 and 15,000 rpm (servers). Faster means quicker access. **Form factors**: 2.5-inch (laptops) and 3.5-inch (desktops).',
            '**SSDs** have no moving parts, so they\'re much faster and survive drops.',
            '**Interfaces**: **SATA** (about 600 MB/s at most), **NVMe** over **PCIe** (several GB/s), and **SAS** (servers, dual-ported and reliable).',
            '**SSD form factors**: **M.2** (a stick in a slot; SATA or NVMe), **mSATA** (an older small card), and 2.5-inch.',
          ],
        },
        {
          title: 'RAID',
          list: [
            '**RAID 0** (striping): at least 2 drives, faster, **no redundancy**. One failure loses everything.',
            '**RAID 1** (mirroring): 2 drives with identical copies. Survives one failure; half the space is usable.',
            '**RAID 5** (striping with parity): at least 3 drives. Survives one failure; one drive\'s worth of space goes to parity.',
            '**RAID 6** (double parity): at least 4 drives. Survives two failures.',
            '**RAID 10** (a stripe of mirrors): at least 4 drives. Fast and survives one failure per mirror pair; half the space is usable.',
            'RAID is not a backup: deleting a file or ransomware affects every copy.',
          ],
        },
        {
          title: 'Removable and optical',
          list: [
            '**Flash drives** and **memory cards** (SD, microSD) for moving data.',
            '**Optical drives**: CD (700 MB), DVD (4.7 GB single layer), Blu-ray (25 GB single layer). Mostly external now.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.4-a', type: 'single',
          stem: 'A small server has four drives and must keep running if any two drives fail at the same time. Which RAID level should be used?',
          options: ['RAID 6', 'RAID 5', 'RAID 0', 'RAID 1'],
          answer: 'A',
          explanation: 'RAID 6 has double parity and survives two drive failures.',
          whyWrong: {
            B: 'RAID 5 survives only one failure.',
            C: 'RAID 0 has no redundancy.',
            D: 'RAID 1 is two drives mirrored.',
          },
        },
        {
          id: 'a1-3.4-b', type: 'single',
          stem: 'A video editor wants the fastest possible scratch drive and doesn\'t care if its contents are lost. Two drives are available. Which setup fits?',
          options: ['RAID 10', 'RAID 1', 'RAID 5', 'RAID 0'],
          answer: 'D',
          explanation: 'RAID 0 stripes data for speed with no redundancy, which is fine for scratch data.',
          whyWrong: {
            A: 'RAID 10 needs at least four drives.',
            B: 'RAID 1 gives redundancy, not extra write speed.',
            C: 'RAID 5 needs at least three drives.',
          },
        },
        {
          id: 'a1-3.4-c', type: 'single',
          stem: 'A user wants the fastest storage for a new desktop. The board has an M.2 slot that supports PCIe. What should they buy?',
          options: ['A 7,200 rpm SATA hard drive', 'An NVMe M.2 SSD', 'An mSATA SSD', 'A Blu-ray drive'],
          answer: 'B',
          explanation: 'NVMe over PCIe is far faster than SATA.',
          whyWrong: {
            A: 'Spinning drives are the slowest option.',
            C: 'mSATA is an older SATA form factor.',
            D: 'Optical drives are slow removable media.',
          },
        },
        {
          id: 'a1-3.4-d', type: 'single',
          stem: 'An office keeps its only copy of client files on a RAID 1 array. A user deletes a folder by mistake. What happens?',
          options: ['The folder is deleted from both drives, because RAID isn\'t a backup', 'The second drive still has the folder', 'RAID 1 restores it automatically', 'The array goes into a degraded state'],
          answer: 'A',
          explanation: 'Mirroring copies every change, including deletions, to both drives.',
          whyWrong: {
            B: 'The mirror copies the deletion straight away.',
            C: 'RAID has no undo.',
            D: 'A deletion isn\'t a drive failure.',
          },
        },
        {
          id: 'a1-3.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each RAID level to its description.',
          items: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'],
          choices: ['Striping, no redundancy, 2+ drives', 'Mirroring, 2 drives', 'Striping with parity, survives one failure, 3+ drives', 'Double parity, survives two failures, 4+ drives', 'Striped mirrors, 4+ drives'],
          answer: ['Striping, no redundancy, 2+ drives', 'Mirroring, 2 drives', 'Striping with parity, survives one failure, 3+ drives', 'Double parity, survives two failures, 4+ drives', 'Striped mirrors, 4+ drives'],
          explanation: 'These are the five RAID levels in the objectives and their minimum drive counts.',
        },
      ],
    },

    '3.5': {
      notes: [
        {
          title: 'Motherboards',
          list: [
            '**Form factors**: **ATX** (full size, 12 × 9.6 in), **microATX** (9.6 × 9.6 in, fewer slots), **ITX** (Mini-ITX, 6.7 × 6.7 in, for small builds). The case has to support the board size.',
            '**Connectors**: **PCIe** slots (x1, x4, x16) for expansion cards, with the x16 for graphics. **PCI** is the old parallel slot. **SATA** and **eSATA** for drives. **M.2** for SSDs and Wi-Fi cards. **Headers** for front-panel buttons, USB, audio and fans. **Power connectors**: the 24-pin main and the 4/8-pin CPU power.',
            '**Compatibility**: the CPU must match the socket. Intel and AMD use different sockets, and each changes over the generations. **Multisocket** boards hold two or more CPUs, mostly in servers.',
          ],
        },
        {
          title: 'BIOS/UEFI settings',
          list: [
            '**Boot options**: the order of devices to boot from (USB, network/PXE, SSD).',
            '**USB permissions**: turn USB ports off, for security.',
            '**TPM** security features and **Secure Boot** (only boots signed boot loaders; Windows 11 needs both).',
            '**Fan considerations** and **temperature monitoring**.',
            '**Boot password** (needed to start the PC) and **BIOS password** (needed to change settings).',
            '**Virtualization support**: Intel VT-x or AMD-V must be on to run hypervisors.',
          ],
        },
        {
          title: 'Encryption hardware',
          list: [
            '**TPM** (Trusted Platform Module): a chip on the board that stores keys, used by BitLocker and for measured boot.',
            '**HSM** (hardware security module): a dedicated device for storing and using keys, usually in data centres.',
          ],
        },
        {
          title: 'CPUs, expansion cards and cooling',
          list: [
            '**x86/x64**: Intel and AMD desktop and laptop CPUs. **ARM**: power-efficient, used in phones, tablets and newer laptops (Apple silicon, Snapdragon).',
            '**Core configurations**: more cores handle more tasks at once. Many CPUs mix performance and efficiency cores.',
            '**Expansion cards**: sound, video (graphics), capture (records video from a camera or console) and network cards.',
            '**Cooling**: **fans**, a **heat sink** on the CPU, **thermal paste or pads** between them (replace whenever the cooler is removed), and **liquid** cooling with a pump and radiator.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.5-a', type: 'single',
          stem: 'A user can\'t install a hypervisor because it says hardware virtualization is unavailable. The CPU supports it. What should be changed?',
          options: ['Add more RAM', 'Disable Secure Boot', 'Enable virtualization (VT-x or AMD-V) in the UEFI settings', 'Install the hypervisor on an external drive'],
          answer: 'C',
          explanation: 'Virtualization support is often turned off by default in firmware.',
          whyWrong: {
            A: 'More RAM doesn\'t enable the CPU feature.',
            B: 'Secure Boot doesn\'t block hardware virtualization.',
            D: 'The install location doesn\'t matter.',
          },
        },
        {
          id: 'a1-3.5-b', type: 'single',
          stem: 'A PC won\'t upgrade to Windows 11 because of a missing security requirement. The board has a firmware TPM. What should the technician check?',
          options: ['That the boot password is set', 'That the TPM and Secure Boot are enabled in UEFI', 'That the PC has a PCI slot', 'That ECC memory is installed'],
          answer: 'B',
          explanation: 'Windows 11 requires TPM 2.0 and Secure Boot capability, and both can be turned off in firmware.',
          whyWrong: {
            A: 'A boot password isn\'t required.',
            C: 'Slot types don\'t affect the upgrade.',
            D: 'ECC isn\'t a Windows 11 requirement.',
          },
        },
        {
          id: 'a1-3.5-c', type: 'single',
          stem: 'After removing a CPU cooler to clean it, what must be done before refitting it?',
          options: ['Reset the boot order', 'Update the BIOS', 'Clean off the old thermal paste and apply fresh paste', 'Replace the CPU'],
          answer: 'C',
          explanation: 'Old paste won\'t seal properly again, which raises temperatures.',
          whyWrong: {
            A: 'Boot order is unrelated.',
            B: 'Cooling doesn\'t need a firmware update.',
            D: 'The CPU doesn\'t need replacing.',
          },
        },
        {
          id: 'a1-3.5-d', type: 'single',
          stem: 'A customer wants a very small living-room PC. Which motherboard form factor fits?',
          options: ['ATX', 'microATX', 'Multisocket server board', 'Mini-ITX'],
          answer: 'D',
          explanation: 'Mini-ITX is the smallest of these at 6.7 × 6.7 inches.',
          whyWrong: {
            A: 'ATX is the largest common desktop size.',
            B: 'microATX is smaller than ATX but bigger than ITX.',
            C: 'Multisocket boards are large server boards.',
          },
        },
        {
          id: 'a1-3.5-e', type: 'single',
          stem: 'A streamer wants to record gameplay from a games console on their PC. Which expansion card is needed?',
          options: ['Capture card', 'Network card', 'Sound card', 'RAID controller'],
          answer: 'A',
          explanation: 'A capture card takes a video input (such as HDMI) and records it on the PC.',
          whyWrong: {
            B: 'A network card doesn\'t take video input.',
            C: 'A sound card handles audio only.',
            D: 'A RAID controller manages drives.',
          },
        },
        {
          id: 'a1-3.5-f', type: 'pbq', kind: 'match',
          stem: 'Match each UEFI setting to its purpose.',
          items: ['Stop anyone changing firmware settings', 'Only allow signed boot loaders', 'Let the PC boot from a USB installer', 'Block USB storage for security', 'Store BitLocker keys in hardware'],
          choices: ['BIOS password', 'Secure Boot', 'Boot options', 'USB permissions', 'TPM'],
          answer: ['BIOS password', 'Secure Boot', 'Boot options', 'USB permissions', 'TPM'],
          explanation: 'Each setting is from the BIOS/UEFI list in the objectives.',
        },
      ],
    },

    '3.6': {
      notes: [
        {
          title: 'Input and output',
          list: [
            '**Input**: North America uses **110–120 VAC**; much of the world uses **220–240 VAC**. Most modern PSUs switch automatically. Older ones have a red switch on the back; setting it to 115 on a 230 V supply can destroy the PSU.',
            '**Output**: **12 V** for the CPU, graphics card and fans (most of the load); **5 V** and **3.3 V** for drives, USB and chipset logic.',
            '**20+4 pin motherboard connector**: the 24-pin main power, which can split to 20 pins for older boards.',
          ],
        },
        {
          title: 'Choosing one',
          list: [
            '**Wattage rating**: add up the parts\' power draw and leave headroom, around 20–30% more.',
            '**Modular**: cables detach, so only the ones needed are fitted. Tidier and better airflow.',
            '**Redundant**: two PSUs in one server, each able to run it alone, so one can fail or be swapped without downtime.',
            '**Energy efficiency**: 80 PLUS ratings (Bronze, Silver, Gold, Platinum, Titanium) mean at least 80% of power drawn reaches the parts; higher grades waste less as heat.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.6-a', type: 'single',
          stem: 'A user is adding a new graphics card that, with the rest of the parts, will draw about 520 W at full load. Which PSU should they choose?',
          options: ['450 W', '650 W', '500 W', '550 W'],
          answer: 'B',
          explanation: '650 W leaves about 25% headroom above 520 W.',
          whyWrong: {
            A: '450 W is far too low.',
            C: '500 W is below the load.',
            D: '550 W leaves almost no headroom.',
          },
        },
        {
          id: 'a1-3.6-b', type: 'single',
          stem: 'A company\'s file server must keep running if a power supply fails. What should be installed?',
          options: ['A modular power supply', 'A higher-wattage PSU', 'Redundant power supplies', 'An 80 PLUS Titanium PSU'],
          answer: 'C',
          explanation: 'Redundant PSUs let the server run on one while the other is replaced.',
          whyWrong: {
            A: 'Modular cables don\'t add redundancy.',
            B: 'One bigger PSU is still a single point of failure.',
            D: 'Efficiency doesn\'t add redundancy.',
          },
        },
        {
          id: 'a1-3.6-c', type: 'single',
          stem: 'A technician takes an older PC with a manual voltage switch to a country that uses 230 VAC. What should be checked before plugging it in?',
          options: ['That the PSU is 80 PLUS Gold', 'That the 24-pin cable is connected', 'That the PSU is modular', 'That the switch is set to 230 V'],
          answer: 'D',
          explanation: 'If a manual switch is left at 115 V on a 230 V supply, the PSU can be destroyed.',
          whyWrong: {
            A: 'Efficiency rating doesn\'t matter for input voltage.',
            B: 'The 24-pin connects to the board, not the wall.',
            C: 'Modular cabling doesn\'t affect input voltage.',
          },
        },
        {
          id: 'a1-3.6-d', type: 'single',
          stem: 'Which PSU output voltage carries most of the load for the CPU and graphics card?',
          options: ['12 V', '120 V', '5 V', '3.3 V'],
          answer: 'A',
          explanation: 'The CPU and GPU are fed from the 12 V rail.',
          whyWrong: {
            B: '120 V is wall input, not PSU output.',
            C: '5 V powers USB and some drive electronics.',
            D: '3.3 V powers chipset logic.',
          },
        },
        {
          id: 'a1-3.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each PSU feature to its benefit.',
          items: ['Modular cables', 'Redundant supplies', '80 PLUS Gold rating', 'Auto-switching input'],
          choices: ['Only the cables you need, for better airflow', 'No downtime if one supply fails', 'Less power wasted as heat', 'Works on 120 V or 240 V without a switch'],
          answer: ['Only the cables you need, for better airflow', 'No downtime if one supply fails', 'Less power wasted as heat', 'Works on 120 V or 240 V without a switch'],
          explanation: 'Each feature solves a different problem: tidiness, uptime, efficiency and travel.',
        },
      ],
    },

    '3.7': {
      notes: [
        {
          title: 'Setting up',
          list: [
            '**Unbox properly**: printers are heavy, so lift with two people; remove all the packing tape and the shipping locks inside. Choose a location with power, network, ventilation and room to open the trays.',
            '**Drivers**: use the right driver for the operating system. **PCL** (Printer Control Language) is common for office printing and fast. **PostScript** describes the page independently of the device, so it gives consistent output for graphics and publishing.',
            '**Firmware**: update it for fixes and security patches.',
            '**Connectivity**: USB (one computer), Ethernet or wireless (shared on the network).',
          ],
        },
        {
          title: 'Sharing and settings',
          list: [
            '**Printer share**: a computer shares a printer attached to it. **Print server**: a dedicated server manages queues and drivers for many printers.',
            '**Configuration settings**: **duplex** (both sides), **orientation** (portrait or landscape), **tray settings** (which tray holds which paper) and **quality** (draft to best).',
          ],
        },
        {
          title: 'Security and scanning',
          list: [
            '**User authentication** and **badging**: users sign in at the printer, often by tapping a badge.',
            '**Secured prints**: the job waits until the user releases it at the device with a PIN or badge, so confidential pages aren\'t left in the tray.',
            '**Audit logs**: who printed, copied or scanned what and when.',
            '**Network scan services**: scan to **email**, to an **SMB** shared folder, or to **cloud** storage. The **ADF** (automatic document feeder) feeds stacks of pages; the **flatbed** is for single pages, books and fragile originals.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.7-a', type: 'single',
          stem: 'HR staff worry that confidential documents sit in the shared printer\'s tray where anyone can pick them up. Which feature fixes this?',
          options: ['Secured print release with a PIN or badge', 'Scan to SMB', 'A PostScript driver', 'Duplex printing'],
          answer: 'A',
          explanation: 'Secured prints only print when the owner authenticates at the device.',
          whyWrong: {
            B: 'Scanning settings don\'t affect print collection.',
            C: 'The driver language doesn\'t control who collects pages.',
            D: 'Duplex saves paper.',
          },
        },
        {
          id: 'a1-3.7-b', type: 'single',
          stem: 'A new laser printer grinds and jams on its very first print. It was just unpacked. What should the technician check **FIRST**?',
          options: ['The audit logs', 'That all packing tape and shipping locks have been removed', 'The firmware version', 'The PCL driver'],
          answer: 'B',
          explanation: 'Leftover packing material or shipping locks are a common cause of problems on a newly unboxed printer.',
          whyWrong: {
            A: 'Logs won\'t explain a mechanical fault.',
            C: 'Firmware rarely causes grinding.',
            D: 'A driver doesn\'t cause physical jams.',
          },
        },
        {
          id: 'a1-3.7-c', type: 'single',
          stem: 'A design team gets inconsistent layouts when printing complex graphics. Which driver type is **BEST**?',
          options: ['A USB driver', 'A generic text-only driver', 'PostScript', 'PCL'],
          answer: 'C',
          explanation: 'PostScript describes pages independently of the device, giving consistent results for graphics.',
          whyWrong: {
            A: 'A USB driver is about the connection, not the page language.',
            B: 'Text-only drivers can\'t print graphics properly.',
            D: 'PCL is quick for office documents but less consistent for complex graphics.',
          },
        },
        {
          id: 'a1-3.7-d', type: 'single',
          stem: 'Staff want to scan a 40-page contract straight into a shared folder on the file server. Which combination fits?',
          options: ['Duplex printing', 'A printer share', 'The flatbed with scan to email', 'The ADF with scan to SMB'],
          answer: 'D',
          explanation: 'The ADF handles stacks of pages, and scan to SMB saves straight to a network share.',
          whyWrong: {
            A: 'Duplex printing is for output.',
            B: 'A printer share shares printing, not scanning.',
            C: 'The flatbed means scanning 40 pages one at a time, and email doesn\'t save to the share.',
          },
        },
        {
          id: 'a1-3.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the printer feature.',
          items: ['Print on both sides of the paper', 'Track who printed what', 'Manage queues and drivers for 30 printers centrally', 'Use letterhead from tray 2 automatically'],
          choices: ['Duplex', 'Audit logs', 'Print server', 'Tray settings'],
          answer: ['Duplex', 'Audit logs', 'Print server', 'Tray settings'],
          explanation: 'Each need maps to one setting or service in the objectives.',
        },
      ],
    },

    '3.8': {
      notes: [
        {
          title: 'Laser',
          list: [
            '**Replace toner** when prints fade. **Apply a maintenance kit** at the page count the printer reports; it usually includes a fuser and rollers.',
            '**Calibrate** to line up colours and density. **Clean** with a toner vacuum (toner is fine enough to pass through a normal vacuum\'s filter) and lint-free cloths.',
            'The fuser runs very hot; let it cool before touching it.',
          ],
        },
        {
          title: 'Inkjet',
          list: [
            'Parts: **ink cartridge**, **printhead**, **roller** and **feeder**.',
            '**Maintenance**: run the printhead cleaning routine for streaks or missing colours, **replace cartridges**, **calibrate** (align) the heads after replacing them, and **clear jams**.',
          ],
        },
        {
          title: 'Thermal',
          list: [
            'Used for receipts and labels. Needs **special thermal paper** that darkens with heat; the **feed assembly** moves it past the heating element.',
            '**Maintenance**: replace paper, **clean the heating element** with isopropyl alcohol, and **remove debris**.',
          ],
        },
        {
          title: 'Impact',
          list: [
            'Dot-matrix printers strike an inked ribbon. Used where **multipart paper** (carbon copies) is needed, like invoices and some warehouse forms.',
            '**Maintenance**: replace the **ribbon**, the **printhead** when pins fail, and the **paper**.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-3.8-a', type: 'single',
          stem: 'A laser printer shows "Perform printer maintenance" after 200,000 pages. What should the technician do?',
          options: ['Replace the ribbon', 'Install the manufacturer\'s maintenance kit and reset the counter', 'Clean the heating element with alcohol', 'Replace the toner only'],
          answer: 'B',
          explanation: 'Maintenance kits are scheduled by page count and include parts such as the fuser and rollers. The counter is reset afterwards.',
          whyWrong: {
            A: 'Ribbons belong to impact printers.',
            C: 'Heating elements belong to thermal printers.',
            D: 'Toner alone doesn\'t clear a maintenance message.',
          },
        },
        {
          id: 'a1-3.8-b', type: 'single',
          stem: 'A warehouse needs to print three-part carbon delivery forms. Which printer type is required?',
          options: ['Impact', 'Inkjet', 'Thermal', 'Laser'],
          answer: 'A',
          explanation: 'Only impact printers press through multipart forms.',
          whyWrong: {
            B: 'Inkjets spray ink onto one sheet.',
            C: 'Thermal printers need heat-sensitive paper and don\'t strike.',
            D: 'Lasers fuse toner onto one sheet.',
          },
        },
        {
          id: 'a1-3.8-c', type: 'single',
          stem: 'A receipt printer\'s output has a faint blank line running down every receipt. What should be done **FIRST**?',
          options: ['Run the inkjet cleaning routine', 'Replace the toner', 'Apply a laser maintenance kit', 'Clean the heating element and remove debris'],
          answer: 'D',
          explanation: 'Dirt on a thermal printer\'s heating element leaves a blank line.',
          whyWrong: {
            A: 'This isn\'t an inkjet.',
            B: 'Thermal printers use no toner.',
            C: 'This isn\'t a laser printer.',
          },
        },
        {
          id: 'a1-3.8-d', type: 'single',
          stem: 'A technician needs to clean spilled toner inside a laser printer. Which tool should be used?',
          options: ['Compressed air indoors', 'A household vacuum', 'A toner vacuum', 'A damp paper towel'],
          answer: 'C',
          explanation: 'Toner particles are fine enough to pass through ordinary vacuum filters. A toner vacuum is built to trap them.',
          whyWrong: {
            A: 'Compressed air spreads toner everywhere.',
            B: 'A normal vacuum blows fine toner back into the room.',
            D: 'Water smears toner and can damage parts.',
          },
        },
        {
          id: 'a1-3.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each maintenance task to the printer type.',
          items: ['Replace the ribbon', 'Run printhead cleaning for missing colours', 'Apply a fuser maintenance kit', 'Load heat-sensitive paper'],
          choices: ['Impact', 'Inkjet', 'Laser', 'Thermal'],
          answer: ['Impact', 'Inkjet', 'Laser', 'Thermal'],
          explanation: 'Ribbons are impact, printhead cleaning is inkjet, fusers are laser, and heat-sensitive paper is thermal.',
        },
      ],
    },

    // ---------- 4.0 Virtualization and Cloud Computing ----------

    '4.1': {
      notes: [
        {
          title: 'Why run virtual machines',
          list: [
            '**Sandbox**: try suspicious files or risky changes somewhere that can be thrown away.',
            '**Test development**: build and test software on several operating systems without spare hardware.',
            '**Application virtualization**: run **legacy software or an old OS** that won\'t run on current hardware, and **cross-platform virtualization** (Windows on a Mac, Linux on Windows).',
          ],
        },
        {
          title: 'Hypervisors and other kinds',
          list: [
            '**Type 1** (bare metal): runs directly on the hardware. Used on servers: VMware ESXi, Microsoft Hyper-V, Proxmox VE, KVM.',
            '**Type 2** (hosted): runs as an app on a normal OS. Used on desktops: VirtualBox, VMware Workstation.',
            '**Containers**: share the host\'s kernel and package just an app and its libraries, so they start in seconds and use far less memory than a VM. Docker is the common example.',
            '**Desktop virtualization / VDI**: users\' desktops run as VMs in the data centre and are reached over the network from any device.',
          ],
        },
        {
          title: 'Requirements',
          list: [
            '**Security**: a VM can still be attacked. Patch guests, keep VMs isolated, and protect the hypervisor, since control of it means control of every VM.',
            '**Network**: virtual switches connect VMs to each other and to the physical network (bridged, NAT or internal only).',
            '**Storage**: each VM\'s disk is a file or volume; leave room for snapshots, which grow over time.',
            'The CPU needs virtualization support turned on in the firmware (3.5), and enough RAM for host and guests together.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-4.1-a', type: 'single',
          stem: 'A company wants to run 12 servers on one physical host in its data centre, with the best performance. Which hypervisor type should it use?',
          options: ['Type 1', 'VDI', 'Type 2', 'A container runtime only'],
          answer: 'A',
          explanation: 'A Type 1 hypervisor runs directly on the hardware without a host OS in the way.',
          whyWrong: {
            B: 'VDI is a way to deliver desktops, not a hypervisor type.',
            C: 'Type 2 runs on top of an OS and is meant for desktops.',
            D: 'Containers share one kernel and can\'t run different operating systems.',
          },
        },
        {
          id: 'a1-4.1-b', type: 'single',
          stem: 'A technician wants to open a suspicious email attachment safely to see what it does. What should be used?',
          options: ['A shared file server', 'A container on the production host', 'A sandbox VM that can be reverted', 'The technician\'s own laptop'],
          answer: 'C',
          explanation: 'A sandbox VM keeps the file isolated and can be rolled back afterwards.',
          whyWrong: {
            A: 'Running it on a server risks spreading it.',
            B: 'A production host is the wrong place to test malware.',
            D: 'That risks infecting a real machine.',
          },
        },
        {
          id: 'a1-4.1-c', type: 'single',
          stem: 'An accounting firm still needs an application that only runs on an operating system from 2009. What is the **BEST** way to keep it?',
          options: ['Keep a 2009 PC on the internet', 'Install it on the newest OS directly', 'Run it in a cloud SaaS', 'Run the old OS in a virtual machine'],
          answer: 'D',
          explanation: 'A VM lets legacy software run on modern hardware, isolated from the rest of the network.',
          whyWrong: {
            A: 'An old, unpatched PC online is a security risk.',
            B: 'It doesn\'t run on the newest OS.',
            C: 'The vendor doesn\'t offer it as SaaS.',
          },
        },
        {
          id: 'a1-4.1-d', type: 'single',
          stem: 'A developer wants to run 20 copies of a small web app that start in seconds and use little memory. What is the **BEST** choice?',
          options: ['Twenty physical servers', 'Containers', 'Twenty full VMs', 'VDI'],
          answer: 'B',
          explanation: 'Containers share the host kernel, so they start quickly and are lightweight.',
          whyWrong: {
            A: 'Physical servers are expensive and slow to provision.',
            C: 'Each VM carries a full OS and uses far more resources.',
            D: 'VDI delivers desktops to users.',
          },
        },
        {
          id: 'a1-4.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the virtualization approach.',
          items: ['A Mac user needs to run Windows apps', 'Data-centre server consolidation', 'Users reach their desktops from thin clients', 'Packaging an app with its libraries'],
          choices: ['Type 2 hypervisor', 'Type 1 hypervisor', 'VDI', 'Containers'],
          answer: ['Type 2 hypervisor', 'Type 1 hypervisor', 'VDI', 'Containers'],
          explanation: 'Desktops use Type 2, servers Type 1, central desktops are VDI, and packaged apps are containers.',
        },
      ],
    },

    '4.2': {
      notes: [
        {
          title: 'Cloud models',
          list: [
            '**Public cloud**: run by a provider and shared by many customers (AWS, Azure, Google Cloud).',
            '**Private cloud**: used by one organisation, in its own data centre or hosted for it.',
            '**Hybrid cloud**: a mix of public and private, linked together.',
            '**Community cloud**: shared by organisations with common needs, such as several hospitals or councils.',
          ],
        },
        {
          title: 'Service models',
          list: [
            '**IaaS**: the provider gives virtual machines, storage and networks; you manage the OS and up.',
            '**PaaS**: the provider also runs the OS and runtime; you deploy your code.',
            '**SaaS**: the provider runs the whole application; you just use it (webmail, office suites).',
          ],
        },
        {
          title: 'Characteristics',
          list: [
            '**Shared vs dedicated resources**: most cloud hardware is shared, but dedicated hosts can be paid for.',
            '**Metered utilization**: you pay for what you use. **Ingress/egress**: data coming in is usually free; data going out is usually charged.',
            '**Elasticity**: resources grow and shrink automatically with demand.',
            '**Availability**: spreading across zones and regions to stay up when part of the provider fails.',
            '**File synchronization**: files stay the same across devices through cloud storage.',
            '**Multitenancy**: many customers share the same infrastructure, kept separate from each other.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-4.2-a', type: 'single',
          stem: 'A company wants email and office apps without managing any servers or software updates. Which service model fits?',
          options: ['SaaS', 'PaaS', 'IaaS', 'A private cloud'],
          answer: 'A',
          explanation: 'With SaaS the provider runs everything and the company just uses the app.',
          whyWrong: {
            B: 'PaaS is for deploying your own code.',
            C: 'With IaaS the company still manages the OS and software.',
            D: 'A private cloud is a deployment model and still needs managing.',
          },
        },
        {
          id: 'a1-4.2-b', type: 'single',
          stem: 'An online shop\'s traffic triples every December. It wants cloud servers to be added automatically and removed afterwards. Which characteristic is this?',
          options: ['Community cloud', 'Multitenancy', 'File synchronization', 'Elasticity'],
          answer: 'D',
          explanation: 'Elasticity scales resources up and down with demand.',
          whyWrong: {
            A: 'A community cloud is a deployment model.',
            B: 'Multitenancy means sharing infrastructure with other customers.',
            C: 'File sync keeps files the same across devices.',
          },
        },
        {
          id: 'a1-4.2-c', type: 'single',
          stem: 'A company\'s cloud bill jumped after it started letting customers download large video files from cloud storage. What is the **MOST** likely cause?',
          options: ['A switch to a private cloud', 'Ingress charges for uploads', 'Egress charges for data leaving the cloud', 'Lost elasticity'],
          answer: 'C',
          explanation: 'Providers usually charge for data going out (egress), and large downloads add up.',
          whyWrong: {
            A: 'Nothing in the scenario changed the deployment model.',
            B: 'Uploads into the cloud are usually free.',
            D: 'Elasticity doesn\'t cause transfer charges.',
          },
        },
        {
          id: 'a1-4.2-d', type: 'single',
          stem: 'A company keeps sensitive records in its own data centre but runs its public website on a cloud provider, with the two linked. Which model is this?',
          options: ['Community cloud', 'Hybrid cloud', 'Private cloud only', 'Public cloud only'],
          answer: 'B',
          explanation: 'Linking a private environment with a public cloud is hybrid cloud.',
          whyWrong: {
            A: 'A community cloud is shared by similar organisations.',
            C: 'Part of it is public.',
            D: 'Part of it is private.',
          },
        },
        {
          id: 'a1-4.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the cloud service model.',
          items: ['Renting virtual servers and installing your own OS', 'Uploading your code to a managed runtime', 'Using a web-based CRM', 'Renting virtual networks and storage'],
          choices: ['IaaS (servers)', 'PaaS', 'SaaS', 'IaaS (networks and storage)'],
          answer: ['IaaS (servers)', 'PaaS', 'SaaS', 'IaaS (networks and storage)'],
          explanation: 'Raw infrastructure is IaaS, a managed runtime is PaaS, and a finished app is SaaS.',
        },
      ],
    },

    // ---------- 5.0 Hardware and Network Troubleshooting ----------

    '5.1': {
      notes: [
        {
          title: 'Symptoms and their usual causes',
          list: [
            '**POST beeps**: the firmware reports a fault before video works. The pattern depends on the board maker; look it up in the manual. Memory and video faults are the common ones.',
            '**Proprietary crash screens**: Windows\' blue screen (BSOD), a macOS kernel panic. Note the stop code; recent driver or RAM changes are common causes.',
            '**Blank screen** with fans running: check the monitor cable and input, then RAM seating and the graphics card.',
            '**No power**: check the outlet, the PSU switch, the 24-pin and CPU power connectors, and the front-panel power header.',
            '**Sluggish performance** and **overheating**: dust, a failed fan, or dried thermal paste. CPUs slow themselves down (throttle) when hot.',
            '**Burning smell**: turn off at once. Usually a failing PSU or a burnt component.',
            '**Random shutdowns**: overheating or a failing PSU.',
            '**Application crashes**: often bad RAM; test with a memory diagnostic.',
            '**Unusual noise**: a failing fan bearing or a coil whine.',
            '**Capacitor swelling**: bulging or leaking tops on board capacitors. Replace the board.',
            '**Inaccurate system date/time**: a flat CMOS battery (CR2032). The time resets whenever the PC is unplugged.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.1-a', type: 'single',
          stem: 'Each time a desktop is unplugged overnight, the clock resets and the BIOS settings return to defaults. What should be replaced?',
          options: ['The CPU', 'The RAM', 'The power supply', 'The CMOS battery'],
          answer: 'D',
          explanation: 'The CMOS battery keeps the clock and settings when there\'s no power.',
          whyWrong: {
            A: 'The CPU doesn\'t keep the clock.',
            B: 'RAM doesn\'t store firmware settings.',
            C: 'A failing PSU causes shutdowns, not lost settings.',
          },
        },
        {
          id: 'a1-5.1-b', type: 'single',
          stem: 'A PC shuts itself off after about 20 minutes of gaming. The CPU fan is clogged with dust. What is happening?',
          options: ['The CPU is overheating and the system shuts down to protect it', 'The CMOS battery is flat', 'The RAM is the wrong generation', 'The OS is corrupt'],
          answer: 'A',
          explanation: 'Heavy load plus poor cooling raises temperatures until the protection shuts the system down.',
          whyWrong: {
            B: 'A flat CMOS battery causes clock problems.',
            C: 'Wrong-generation RAM wouldn\'t fit at all.',
            D: 'Corruption wouldn\'t appear only under heavy load.',
          },
        },
        {
          id: 'a1-5.1-c', type: 'single',
          stem: 'A technician notices a burning smell from a running PC. What should they do **FIRST**?',
          options: ['Update the drivers', 'Power it off and disconnect it', 'Run a memory test', 'Open the case while it runs to find the smell'],
          answer: 'B',
          explanation: 'A burning smell means a component may be failing or on fire. Safety comes first.',
          whyWrong: {
            A: 'Drivers don\'t cause burning smells.',
            C: 'Testing can wait until it\'s safe.',
            D: 'Working inside a live, possibly burning PC is dangerous.',
          },
        },
        {
          id: 'a1-5.1-d', type: 'single',
          stem: 'A PC gives a beep pattern and shows nothing on screen right after a RAM upgrade. What should be checked **FIRST**?',
          options: ['The Wi-Fi card', 'The printer driver', 'That the new modules are fully seated and compatible', 'The CMOS battery'],
          answer: 'C',
          explanation: 'A beep code straight after a RAM change usually points to the memory.',
          whyWrong: {
            A: 'Wi-Fi isn\'t needed to POST.',
            B: 'Drivers load long after POST.',
            D: 'The CMOS battery doesn\'t cause beeps after a RAM swap.',
          },
        },
        {
          id: 'a1-5.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to its most likely cause.',
          items: ['Bulging tops on components near the CPU', 'Programs crash randomly and a memory test shows errors', 'Nothing happens when the power button is pressed, and the outlet works', 'The date is wrong at every startup'],
          choices: ['Swollen capacitors on the motherboard', 'Faulty RAM', 'Power supply or front-panel connection', 'Flat CMOS battery'],
          answer: ['Swollen capacitors on the motherboard', 'Faulty RAM', 'Power supply or front-panel connection', 'Flat CMOS battery'],
          explanation: 'Each symptom points to one part on the A+ list.',
        },
      ],
    },

    '5.2': {
      notes: [
        {
          title: 'Drive symptoms',
          list: [
            '**Clicking sounds**: a hard drive\'s heads failing. Back up immediately if it still reads.',
            '**Grinding noises**: a hard drive\'s bearing or platter damage.',
            '**S.M.A.R.T. failure**: the drive\'s self-monitoring predicts failure. Back up and replace it.',
            '**Extended read/write times** and **low IOPS**: a failing drive, a nearly full SSD, or a RAID array rebuilding.',
            '**Data loss/corruption**: bad sectors or a failing drive. Run a disk check and restore from backup.',
            '**Bootable device not found**: wrong boot order, a loose cable, or a dead drive.',
            '**Missing drives in OS**: a new drive may need initialising and partitioning in Disk Management, or a cable is loose.',
            '**LED status indicators**: drive bays often show amber for a fault.',
          ],
        },
        {
          title: 'RAID problems',
          list: [
            '**RAID failure**: a degraded array is still running without its redundancy. Replace the failed drive quickly, before another one fails.',
            '**Array missing**: the controller or its configuration failed. Don\'t initialise the array, which wipes it.',
            '**Audible alarms**: some RAID controllers beep when an array is degraded.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.2-a', type: 'single',
          stem: 'A laptop\'s hard drive is clicking, and files are taking much longer to open. What should the technician do **FIRST**?',
          options: ['Back up the user\'s data', 'Defragment the drive', 'Reinstall the OS', 'Update the BIOS'],
          answer: 'A',
          explanation: 'Clicking means the drive is failing. Saving the data comes before anything else.',
          whyWrong: {
            B: 'Defragmenting puts heavy load on a dying drive.',
            C: 'Reinstalling wipes data and the drive is still failing.',
            D: 'Firmware won\'t fix a mechanical fault.',
          },
        },
        {
          id: 'a1-5.2-b', type: 'single',
          stem: 'A server\'s RAID 5 array is beeping and one drive bay shows an amber light. The server is still running. What should be done?',
          options: ['Remove a second drive to test', 'Initialise the array', 'Replace the failed drive so the array can rebuild', 'Ignore it, since the server still works'],
          answer: 'C',
          explanation: 'The array is degraded. A second failure would lose data, so the bad drive should be replaced and the array rebuilt.',
          whyWrong: {
            A: 'Removing another drive would break a RAID 5 array.',
            B: 'Initialising wipes the array.',
            D: 'The array has no redundancy left.',
          },
        },
        {
          id: 'a1-5.2-c', type: 'single',
          stem: 'A new second SSD is installed in a desktop but doesn\'t appear in File Explorer. The BIOS detects it. What should be done next?',
          options: ['Run a S.M.A.R.T. test', 'Flash the BIOS', 'Replace the SATA cable', 'Initialise and partition it in Disk Management'],
          answer: 'D',
          explanation: 'If the firmware sees it, it\'s connected. A new disk needs initialising and a volume before Windows shows it.',
          whyWrong: {
            A: 'There\'s no sign of a failing drive.',
            B: 'The BIOS already detects it.',
            C: 'The cable works, since the BIOS sees the drive.',
          },
        },
        {
          id: 'a1-5.2-d', type: 'single',
          stem: 'A PC shows "Bootable device not found" after a USB stick was left in overnight. What is the **MOST** likely fix?',
          options: ['Replace the SSD', 'Remove the USB stick or put the SSD first in the boot order', 'Reinstall Windows', 'Replace the CMOS battery'],
          answer: 'B',
          explanation: 'The PC tried to boot from the USB stick. Removing it or fixing the boot order solves it.',
          whyWrong: {
            A: 'There\'s no sign the SSD failed.',
            C: 'Windows is probably fine.',
            D: 'Nothing points to the CMOS battery.',
          },
        },
        {
          id: 'a1-5.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to the best response.',
          items: ['S.M.A.R.T. reports the drive is about to fail', 'A hard drive makes a grinding noise', 'Disk Management shows an unallocated new disk', 'The RAID controller no longer lists the array'],
          choices: ['Back up and replace the drive soon', 'Stop using it and recover the data', 'Create a partition and format it', 'Check the controller; don\'t initialise the array'],
          answer: ['Back up and replace the drive soon', 'Stop using it and recover the data', 'Create a partition and format it', 'Check the controller; don\'t initialise the array'],
          explanation: 'Predicted failure means back up, physical damage means stop, a new disk needs a partition, and a missing array needs the controller checked first.',
        },
      ],
    },

    '5.3': {
      notes: [
        {
          title: 'Display and projector symptoms',
          list: [
            '**Incorrect input source**: the screen shows "no signal" because it\'s on HDMI 2 while the PC is on HDMI 1. Check this first.',
            '**Physical cabling issues**: loose or damaged cables cause flicker, wrong colours or no picture.',
            '**Burnt-out bulb**: the projector shows nothing or flags a lamp error. Let it cool before replacing it, and don\'t touch the new bulb\'s glass.',
            '**Intermittent projector shutdown**: usually overheating from a blocked filter or vent.',
            '**Dim image**: brightness set low, an ageing lamp, or a failing backlight.',
            '**Fuzzy image**: wrong resolution (not the screen\'s native one), or a projector out of focus.',
            '**Display burn-in**: a static image left too long, mostly on OLED.',
            '**Dead pixels**: pixels that stay black. Stuck ones stay a single colour.',
            '**Flashing screen**: a loose cable, a refresh-rate mismatch, or a failing backlight.',
            '**Incorrect color display**: a loose cable or bent pin, or wrong colour settings.',
            '**Audio issues**: HDMI and DisplayPort carry sound, so the output device may be set to the monitor.',
            '**Sizing issues** and **distorted image**: wrong resolution or scaling. On projectors, a trapezoid shape is fixed with keystone correction.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.3-a', type: 'single',
          stem: 'A projector in a conference room shuts off after about 30 minutes of use, then works again later. What is the **MOST** likely cause?',
          options: ['The wrong input source', 'A dead pixel', 'A burnt-out bulb', 'Overheating from a clogged air filter'],
          answer: 'D',
          explanation: 'Shutting down after running a while and recovering when cool points to overheating.',
          whyWrong: {
            A: 'A wrong input shows "no signal" from the start.',
            B: 'Dead pixels don\'t cause shutdowns.',
            C: 'A burnt-out bulb wouldn\'t work again later.',
          },
        },
        {
          id: 'a1-5.3-b', type: 'single',
          stem: 'A user connects a laptop to a meeting room TV over HDMI. The picture is fine, but no sound comes from the laptop speakers. Why?',
          options: ['Audio has switched to the TV through HDMI', 'The TV has dead pixels', 'The HDMI cable is analog', 'The laptop needs a VGA cable'],
          answer: 'A',
          explanation: 'HDMI carries audio, and Windows often switches output to the display.',
          whyWrong: {
            B: 'Dead pixels don\'t affect sound.',
            C: 'HDMI is digital.',
            D: 'VGA carries no audio at all.',
          },
        },
        {
          id: 'a1-5.3-c', type: 'single',
          stem: 'Text on a new 4K monitor looks blurry. The display settings show 1920 × 1080. What should be done?',
          options: ['Change the input source', 'Lower the refresh rate', 'Set the resolution to the monitor\'s native 3840 × 2160', 'Replace the monitor'],
          answer: 'C',
          explanation: 'LCDs look sharpest at their native resolution; anything else is scaled and looks fuzzy.',
          whyWrong: {
            A: 'The input is working, since there\'s a picture.',
            B: 'Refresh rate doesn\'t cause blur in text.',
            D: 'The monitor isn\'t faulty.',
          },
        },
        {
          id: 'a1-5.3-d', type: 'single',
          stem: 'A monitor displays everything with a pink tint, and the tint changes when the cable is wiggled. What should be done?',
          options: ['Replace the graphics card', 'Reseat or replace the video cable, and check for bent pins', 'Update the monitor firmware', 'Change the colour profile'],
          answer: 'B',
          explanation: 'If moving the cable changes the colour, the cable or connector is the problem.',
          whyWrong: {
            A: 'The cable is the obvious first suspect.',
            C: 'Firmware doesn\'t react to cable movement.',
            D: 'A profile wouldn\'t change when the cable moves.',
          },
        },
        {
          id: 'a1-5.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each display symptom to its likely cause.',
          items: ['"No signal" on a new monitor', 'One pixel stays black on every image', 'A projected image is wider at the top than the bottom', 'The projector shows a lamp warning and nothing on screen'],
          choices: ['Incorrect input source', 'Dead pixel', 'Keystone correction needed', 'Burnt-out bulb'],
          answer: ['Incorrect input source', 'Dead pixel', 'Keystone correction needed', 'Burnt-out bulb'],
          explanation: 'Each symptom comes from the list in the objectives.',
        },
      ],
    },

    '5.4': {
      notes: [
        {
          title: 'Battery and charging',
          list: [
            '**Poor battery health**: lithium-ion batteries lose capacity with charge cycles and heat. Check the battery health report, and replace the battery if it\'s well below its design capacity.',
            '**Swollen battery**: lifts the screen or the back cover. Stop using the device, don\'t puncture it, and replace and recycle the battery. It\'s a fire risk.',
            '**Improper charging**: try another charger and cable, clean lint out of the port, and check for **physically damaged ports**.',
          ],
        },
        {
          title: 'Screen and input',
          list: [
            '**Broken screen**: replace the display assembly.',
            '**Digitizer issues** and **cursor drift / touch calibration**: touch registers in the wrong place or by itself. Clean the screen, remove the screen protector, recalibrate, or replace the digitizer.',
            '**Stylus does not work**: check it\'s charged and paired (if active), and that the device supports that stylus.',
          ],
        },
        {
          title: 'Everything else',
          list: [
            '**Liquid damage**: power off at once, don\'t charge it, and dry it out. Corrosion can show up days later. Many devices have a liquid indicator sticker that turns red.',
            '**Overheating**: blocked vents, heavy apps, or a failing battery. Close apps and check for a swollen battery.',
            '**Poor/no connectivity**: toggle airplane mode, forget and rejoin Wi-Fi, check the SIM, or reset network settings.',
            '**Malware**: unexpected pop-ups, data use or battery drain. Remove suspicious apps; restore if it persists.',
            '**Unable to install new applications**: storage full, OS too old, or blocked by MDM policy.',
            '**Degraded performance**: low storage, too many background apps, or an old battery making the OS slow the CPU.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.4-a', type: 'single',
          stem: 'A user says their laptop\'s trackpad is pushing up and the case no longer closes flat. What should the technician do?',
          options: ['Charge it to 100%', 'Recalibrate the trackpad', 'Update the trackpad driver', 'Stop using the laptop and replace the swollen battery'],
          answer: 'D',
          explanation: 'A bulging case near the trackpad is a classic sign of a swollen battery, which is a fire risk.',
          whyWrong: {
            A: 'Charging a swollen battery is dangerous.',
            B: 'Calibration doesn\'t fix a physical swelling.',
            C: 'A driver can\'t fix a hardware hazard.',
          },
        },
        {
          id: 'a1-5.4-b', type: 'single',
          stem: 'A phone only charges if the cable is held at an angle. Another cable does the same. What should be checked **FIRST**?',
          options: ['The battery health', 'The charging port for lint or damage', 'The screen digitizer', 'The MDM profile'],
          answer: 'B',
          explanation: 'If two cables behave the same, the port is the problem. Lint is common and easy to clean out.',
          whyWrong: {
            A: 'Battery health doesn\'t depend on cable angle.',
            C: 'The digitizer handles touch.',
            D: 'MDM doesn\'t affect a physical connection.',
          },
        },
        {
          id: 'a1-5.4-c', type: 'single',
          stem: 'A tablet registers taps about a centimetre to the left of where the user touches. What should the technician try **FIRST**?',
          options: ['Clean the screen and run touch calibration', 'Reset network settings', 'Replace the battery', 'Replace the charging port'],
          answer: 'A',
          explanation: 'Taps landing in the wrong place is a calibration or digitizer issue. Cleaning and calibrating come before replacing parts.',
          whyWrong: {
            B: 'Network settings don\'t affect touch.',
            C: 'The battery doesn\'t affect where touches land.',
            D: 'The charging port isn\'t involved.',
          },
        },
        {
          id: 'a1-5.4-d', type: 'single',
          stem: 'A user dropped their phone in a sink. It still turns on. What should they do?',
          options: ['Use a hair dryer on high heat', 'Charge it straight away to check it works', 'Power it off, don\'t charge it, and let it dry before testing', 'Keep using it normally'],
          answer: 'C',
          explanation: 'Power and moisture together cause short circuits and corrosion. Turning it off and drying it gives it the best chance.',
          whyWrong: {
            A: 'High heat can damage the battery and screen.',
            B: 'Charging a wet phone can short it.',
            D: 'Corrosion can still develop.',
          },
        },
        {
          id: 'a1-5.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each mobile symptom to the likely cause.',
          items: ['App store says "not enough space"', 'Battery drains fast and pop-up ads appear on the home screen', 'Phone gets hot and slow after two years, and battery health is 68%', 'A company app won\'t install on a managed phone'],
          choices: ['Storage is full', 'Malware', 'Worn battery causing slowdowns', 'Blocked by MDM policy'],
          answer: ['Storage is full', 'Malware', 'Worn battery causing slowdowns', 'Blocked by MDM policy'],
          explanation: 'Each symptom points to one cause from the objectives.',
        },
      ],
    },

    '5.5': {
      notes: [
        {
          title: 'Network symptoms',
          list: [
            '**Intermittent wireless connectivity**: weak signal, interference, or roaming between access points. Check with a Wi-Fi analyzer.',
            '**Slow network speeds**: congestion, an old Wi-Fi standard, a damaged cable that has dropped the link to 100 Mbps, or a duplex mismatch.',
            '**Limited connectivity**: the device has an address but can\'t reach the internet. Often an APIPA (169.254.x.x) address from a DHCP failure, or a wrong gateway.',
            '**Jitter** and **poor VoIP quality**: delay that varies from packet to packet. QoS for voice traffic is the usual fix.',
            '**Port flapping**: a switch port going up and down repeatedly. Usually a bad cable, a bad port or a failing NIC.',
            '**High latency**: long delays, from congestion, distance or satellite links.',
            '**External interference**: microwaves, cordless phones and neighbouring networks on the same 2.4 GHz channels.',
            '**Authentication failures**: a wrong Wi-Fi password, an expired certificate or account, or the clock being wrong.',
            '**Intermittent internet connectivity**: the ISP, the modem, or overheating network gear.',
          ],
        },
        {
          title: 'Useful commands',
          list: [
            '`ipconfig /all` shows the address, gateway and DNS servers. `ipconfig /release` and `/renew` get a new DHCP lease.',
            '`ping` tests reachability. `tracert` shows where along the path it fails. `nslookup` tests DNS.',
            'The [Ping](#ping) and [DHCP](#dhcp) topics go further.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.5-a', type: 'single',
          stem: 'A user\'s PC shows "No internet access" and `ipconfig` shows 169.254.88.10. Other users are fine. What should the technician try **FIRST**?',
          options: ['Replace the router', 'Check the cable, then run ipconfig /release and /renew', 'Reinstall the browser', 'Change the DNS server'],
          answer: 'B',
          explanation: 'APIPA means the PC didn\'t get a DHCP lease. Since others are fine, start with this PC\'s connection and a renewal.',
          whyWrong: {
            A: 'Others work, so the router is fine.',
            C: 'The browser isn\'t involved.',
            D: 'DNS isn\'t the issue until the PC has a valid address.',
          },
        },
        {
          id: 'a1-5.5-b', type: 'single',
          stem: 'A switch log shows a desk port going up and down dozens of times an hour. What should be checked **FIRST**?',
          options: ['The patch cable and wall jack for that desk', 'The DHCP scope', 'The user\'s password', 'The DNS records'],
          answer: 'A',
          explanation: 'Port flapping is usually a physical problem with the cable, jack or NIC.',
          whyWrong: {
            B: 'DHCP doesn\'t make links go up and down.',
            C: 'A password doesn\'t affect the link.',
            D: 'DNS doesn\'t affect the link.',
          },
        },
        {
          id: 'a1-5.5-c', type: 'single',
          stem: 'Users\' VoIP calls break up whenever large backups run over the network. What fix should be applied?',
          options: ['Turn off DHCP', 'Use a static IP on each phone', 'Configure QoS to prioritise voice traffic', 'Change the Wi-Fi password'],
          answer: 'C',
          explanation: 'QoS gives voice packets priority, so congestion from backups doesn\'t cause jitter on calls.',
          whyWrong: {
            A: 'Turning off DHCP would break addressing.',
            B: 'Static IPs don\'t prioritise traffic.',
            D: 'The password doesn\'t affect call quality.',
          },
        },
        {
          id: 'a1-5.5-d', type: 'single',
          stem: 'A laptop loses Wi-Fi every time someone uses the break room microwave next to the access point. What is the cause?',
          options: ['An authentication failure', 'Port flapping', 'An APIPA address', 'External interference on the 2.4 GHz band'],
          answer: 'D',
          explanation: 'Microwave ovens operate around 2.4 GHz and interfere with Wi-Fi on that band.',
          whyWrong: {
            A: 'The user\'s credentials haven\'t changed.',
            B: 'Port flapping is a wired switch port problem.',
            C: 'APIPA comes from DHCP failure, not interference.',
          },
        },
        {
          id: 'a1-5.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to the likely cause.',
          items: ['Wi-Fi rejects a user after an IT password change', 'Web pages load, but every action takes seconds over a satellite link', 'Calls sound robotic and choppy', 'A gigabit PC links at only 100 Mbps'],
          choices: ['Authentication failure from a saved old password', 'High latency', 'Jitter', 'A damaged cable'],
          answer: ['Authentication failure from a saved old password', 'High latency', 'Jitter', 'A damaged cable'],
          explanation: 'Old credentials fail to authenticate, satellite links add latency, choppy calls mean jitter, and a damaged pair drops the link speed.',
        },
      ],
    },

    '5.6': {
      notes: [
        {
          title: 'Print quality',
          list: [
            '**Lines down the printed pages**: on a laser, a scratched or dirty drum (imaging unit); on an inkjet, clogged nozzles (run head cleaning).',
            '**Speckling**: loose toner, from a leaking cartridge or a dirty drum or printer interior.',
            '**Double/echo images** (ghosting): the drum isn\'t being cleaned properly, or the fuser is failing. Replace the drum or cartridge first.',
            '**Faded prints**: low toner or ink, or economy mode turned on.',
            '**Garbled print**: pages of random characters, usually a wrong or corrupt driver.',
            '**Incorrect page orientation**: the setting in the app or driver, not a fault.',
          ],
        },
        {
          title: 'Paper handling and mechanics',
          list: [
            '**Paper jams** and **multipage misfeed**: worn pickup rollers, damp or wrong paper, or an overfilled tray. Fan the paper and check the rollers.',
            '**Paper not feeding**: worn rollers or the wrong tray selected.',
            '**Tray not recognized**: not fully seated, or not enabled in the driver\'s device settings.',
            '**Grinding noise**: worn gears, or something stuck in the paper path.',
            '**Finishing issues**: **staple jams** and **hole punch** problems in the finisher unit.',
          ],
        },
        {
          title: 'Queue and connectivity',
          list: [
            '**Multiple prints pending in queue** and **frozen print queue**: restart the **Print Spooler** service and clear stuck jobs.',
            '**Connectivity issues**: check the printer\'s IP address (it may have changed if it uses DHCP; a reservation prevents this), the cable, and the Wi-Fi.',
          ],
        },
      ],
      questions: [
        {
          id: 'a1-5.6-a', type: 'single',
          stem: 'Every page from a laser printer shows a faint copy of the previous image lower down the page. What should be replaced **FIRST**?',
          options: ['The paper tray', 'The drum or imaging unit', 'The network cable', 'The print driver'],
          answer: 'B',
          explanation: 'Ghost images usually mean the drum isn\'t being cleaned of the last image.',
          whyWrong: {
            A: 'The tray handles paper, not imaging.',
            C: 'The job is arriving fine.',
            D: 'A bad driver garbles output rather than repeating it.',
          },
        },
        {
          id: 'a1-5.6-b', type: 'single',
          stem: 'Users\' print jobs sit in the queue and none print. Clearing them from the queue doesn\'t work. What should be done?',
          options: ['Reseat the paper tray', 'Replace the toner', 'Restart the Print Spooler service', 'Replace the fuser'],
          answer: 'C',
          explanation: 'A frozen queue is usually fixed by restarting the spooler and clearing its stuck jobs.',
          whyWrong: {
            A: 'Paper trays don\'t freeze the queue.',
            B: 'Toner doesn\'t affect the queue.',
            D: 'The fuser is hardware; the jobs never reach it.',
          },
        },
        {
          id: 'a1-5.6-c', type: 'single',
          stem: 'A printer that worked yesterday now prints pages of random symbols after a PC was reimaged. What is the **MOST** likely cause?',
          options: ['An incorrect or corrupt print driver', 'Low toner', 'A dirty drum', 'Worn pickup rollers'],
          answer: 'A',
          explanation: 'Garbled output after a reimage points to the driver.',
          whyWrong: {
            B: 'Low toner makes pages faded.',
            C: 'A drum problem leaves marks, not random characters.',
            D: 'Rollers cause feeding problems.',
          },
        },
        {
          id: 'a1-5.6-d', type: 'single',
          stem: 'A printer often pulls several sheets at once and then jams. What should be checked?',
          options: ['The print driver', 'The Print Spooler', 'The printer\'s IP address', 'The paper (fan it, check it isn\'t damp) and the pickup rollers'],
          answer: 'D',
          explanation: 'Multipage misfeeds come from sticky or damp paper or worn rollers.',
          whyWrong: {
            A: 'A driver doesn\'t affect how many sheets are pulled.',
            B: 'The spooler manages jobs, not paper.',
            C: 'The IP address doesn\'t affect feeding.',
          },
        },
        {
          id: 'a1-5.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each printer problem to the fix.',
          items: ['Vertical streaks on inkjet prints', 'Faded laser prints across the whole page', 'Office PCs can\'t find the printer after a power cut', 'Toner speckles across pages'],
          choices: ['Run printhead cleaning', 'Replace the toner cartridge', 'Set a DHCP reservation or static IP for the printer', 'Clean inside the printer and check for a leaking cartridge'],
          answer: ['Run printhead cleaning', 'Replace the toner cartridge', 'Set a DHCP reservation or static IP for the printer', 'Clean inside the printer and check for a leaking cartridge'],
          explanation: 'Streaks are clogged nozzles, fading is low toner, a changed IP breaks the connection, and speckles are loose toner.',
        },
      ],
    },
  },
});
