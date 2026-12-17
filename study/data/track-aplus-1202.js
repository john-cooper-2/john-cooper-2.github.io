// study/data/track-aplus-1202.js
// CompTIA A+ Core 2 220-1202 (V15): a write-up and practice questions for each objective.
// The domains, weights and objective titles live in study/tracks.js; this file holds what's under
// them. The shape is described at the top of study/objectives.js.
// Every question here is original. Example addresses use the documentation ranges
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32) and example.com names.
StudyData.addTrack({
  id: 'aplus-1202',
  objectives: {

    // ---------- 1.0 Operating Systems ----------

    '1.1': {
      notes: [
        {
          title: 'Operating systems',
          list: [
            '**Workstations**: **Windows** (most business desktops), **macOS** (Apple computers), **Linux** (free, many distributions, common on servers and developer machines) and **ChromeOS** (Chromebooks, built around the browser and cloud apps).',
            '**Mobile**: **iOS** (iPhone), **iPadOS** (iPad) and **Android** (many manufacturers).',
          ],
        },
        {
          title: 'Filesystems',
          list: [
            '**NTFS**: Windows\' standard. Permissions, encryption (EFS), compression and journaling.',
            '**ReFS** (Resilient File System): built for large volumes and data integrity on Windows Server and Pro for Workstations.',
            '**FAT32**: works almost everywhere, but no file can be over 4 GB.',
            '**exFAT**: for flash drives and memory cards. Large files and works on Windows and macOS.',
            '**ext4**: the common Linux default. **XFS**: a Linux filesystem for large files, the default on Red Hat-based systems.',
            '**APFS**: Apple\'s filesystem for macOS and iOS, built for SSDs.',
          ],
        },
        {
          title: 'Life cycle and compatibility',
          list: [
            '**End of life (EOL)**: after a vendor\'s end date there are no more security updates. Windows 10 reached end of support in October 2025.',
            '**Update limitations**: older versions stop getting feature updates first, then security updates.',
            '**Compatibility**: files and drives may not move cleanly between operating systems. A drive formatted APFS or ext4 won\'t open in Windows without extra software.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.1-a', type: 'single',
          stem: 'A user needs a USB drive that can hold a 9 GB video file and be read on both Windows and macOS. Which filesystem should it be formatted with?',
          options: ['FAT32', 'exFAT', 'NTFS', 'ext4'],
          answer: 'B',
          explanation: 'exFAT supports large files and works on both systems.',
          whyWrong: {
            A: 'FAT32 can\'t store files over 4 GB.',
            C: 'macOS can read NTFS but can\'t write to it without extra software.',
            D: 'Windows can\'t read ext4 natively.',
          },
        },
        {
          id: 'a2-1.1-b', type: 'single',
          stem: 'A company still has PCs running an operating system past its vendor end-of-life date. What is the main risk?',
          options: ['No more security patches are released for it', 'The PCs will stop booting', 'Files will be deleted', 'The license will be revoked'],
          answer: 'A',
          explanation: 'EOL systems keep running but stop getting security fixes, so new vulnerabilities stay open.',
          whyWrong: {
            B: 'EOL doesn\'t stop a PC from booting.',
            C: 'EOL doesn\'t delete files.',
            D: 'Licenses aren\'t revoked at EOL.',
          },
        },
        {
          id: 'a2-1.1-c', type: 'single',
          stem: 'Which operating system is designed mainly around a web browser and cloud apps?',
          options: ['macOS', 'Windows 11 Pro', 'iPadOS', 'ChromeOS'],
          answer: 'D',
          explanation: 'ChromeOS is built around Chrome and cloud services.',
          whyWrong: {
            A: 'macOS is a full desktop OS.',
            B: 'Windows is a full desktop OS.',
            C: 'iPadOS is for tablets.',
          },
        },
        {
          id: 'a2-1.1-d', type: 'single',
          stem: 'A technician needs a Windows filesystem that supports file permissions and encryption. Which should be used?',
          options: ['FAT32', 'exFAT', 'NTFS', 'APFS'],
          answer: 'C',
          explanation: 'NTFS supports permissions and EFS encryption.',
          whyWrong: {
            A: 'FAT32 has no permissions.',
            B: 'exFAT has no permissions.',
            D: 'APFS is Apple\'s filesystem.',
          },
        },
        {
          id: 'a2-1.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each filesystem to the OS it\'s mainly used with.',
          items: ['APFS', 'ext4', 'NTFS', 'ReFS', 'XFS'],
          choices: ['macOS', 'Linux (common default)', 'Windows (standard)', 'Windows Server (resilient storage)', 'Linux (Red Hat default)'],
          answer: ['macOS', 'Linux (common default)', 'Windows (standard)', 'Windows Server (resilient storage)', 'Linux (Red Hat default)'],
          explanation: 'APFS is Apple, ext4 and XFS are Linux, and NTFS and ReFS are Windows.',
        },
      ],
    },

    '1.2': {
      notes: [
        {
          title: 'Boot methods',
          list: [
            '**USB** or **solid-state/flash drives**: the usual way to install today.',
            '**Network** (PXE): the PC boots from a server on the network, used for deploying many machines.',
            '**Internet-based**: the installer downloads the OS, like macOS Recovery.',
            '**External/hot-swappable drive** and **internal hard drive (partition)**: installing from an image on another drive or partition.',
            '**Multiboot**: more than one OS on the same computer, chosen at startup.',
          ],
        },
        {
          title: 'Types of installation',
          list: [
            '**Clean install**: wipe and start fresh. **Upgrade**: keep files, settings and apps.',
            '**Image deployment**: copy a prepared image to many PCs. **Remote network installation**: install over the network. **Zero-touch deployment**: the device configures itself from the cloud when the user signs in (Windows Autopilot, Apple Business Manager).',
            '**Recovery partition**: a hidden partition that restores the factory setup. **Repair installation**: reinstalls Windows while keeping files and apps.',
            '**Third-party drivers**: storage controllers (like some RAID or NVMe controllers) may need a driver loaded during setup before the disk shows up.',
          ],
        },
        {
          title: 'Partitioning and formats',
          list: [
            '**MBR**: older; up to four primary partitions and disks up to 2 TB.',
            '**GPT**: newer; up to 128 partitions in Windows, huge disks, and needed for UEFI booting.',
            '**Drive format**: Windows installs on NTFS.',
          ],
        },
        {
          title: 'Upgrades',
          list: [
            'Before upgrading: **back up files and user preferences**, check **application and driver support**, and check **hardware compatibility**.',
            '**Feature updates** follow the **product life cycle**. **Upgrade paths**: **in-place upgrade** (keeps everything) or **clean install** (starts fresh).',
            '**Windows 11 hardware requirements**: **TPM 2.0**, **UEFI** with Secure Boot capability, a supported 64-bit CPU, 4 GB of RAM and 64 GB of storage.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.2-a', type: 'single',
          stem: 'During Windows setup on a new server, no drives appear on the "Where do you want to install" screen. The drives are on a RAID controller. What should the technician do?',
          options: ['Use a different USB port', 'Run chkdsk', 'Load the controller\'s third-party driver during setup', 'Convert the disk to MBR'],
          answer: 'C',
          explanation: 'Setup can\'t see disks behind a controller it has no driver for.',
          whyWrong: {
            A: 'The USB port isn\'t related to the missing disks.',
            B: 'chkdsk can\'t run on a disk Windows can\'t see.',
            D: 'The disks aren\'t visible, so the partition style isn\'t the issue yet.',
          },
        },
        {
          id: 'a2-1.2-b', type: 'single',
          stem: 'A 4 TB disk was set up as MBR, and Windows shows only 2 TB usable. What should be done?',
          options: ['Update the drivers', 'Format it as FAT32', 'Create five primary partitions', 'Convert it to GPT'],
          answer: 'D',
          explanation: 'MBR can only address up to 2 TB; GPT supports much larger disks.',
          whyWrong: {
            A: 'Drivers don\'t change partition limits.',
            B: 'FAT32 doesn\'t remove the MBR size limit.',
            C: 'MBR allows only four primary partitions.',
          },
        },
        {
          id: 'a2-1.2-c', type: 'single',
          stem: 'A company wants new laptops shipped straight to remote staff, with Windows setting itself up when the user signs in for the first time. Which method is this?',
          options: ['Clean install from USB', 'Zero-touch deployment', 'Recovery partition', 'Multiboot'],
          answer: 'B',
          explanation: 'Zero-touch deployment configures devices from the cloud without IT touching them.',
          whyWrong: {
            A: 'A USB install needs a technician at the machine.',
            C: 'A recovery partition restores factory settings.',
            D: 'Multiboot means several OSs on one PC.',
          },
        },
        {
          id: 'a2-1.2-d', type: 'single',
          stem: 'A PC fails the Windows 11 compatibility check. The CPU is supported. Which firmware settings should be checked?',
          options: ['TPM 2.0 and UEFI with Secure Boot', 'PXE and multiboot', 'ECC and dual-channel RAM', 'FAT32 and MBR'],
          answer: 'A',
          explanation: 'Windows 11 needs TPM 2.0 and UEFI with Secure Boot capability.',
          whyWrong: {
            B: 'Network boot and multiboot aren\'t requirements.',
            C: 'Memory type isn\'t a requirement.',
            D: 'Windows 11 needs GPT and NTFS, not these.',
          },
        },
        {
          id: 'a2-1.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each situation to the installation type.',
          items: ['Keep the user\'s apps and files while moving to a newer Windows version', 'Wipe a PC that has had malware and start fresh', 'Roll out the same configured image to 200 PCs', 'Fix a damaged Windows install but keep apps and files'],
          choices: ['In-place upgrade', 'Clean install', 'Image deployment', 'Repair installation'],
          answer: ['In-place upgrade', 'Clean install', 'Image deployment', 'Repair installation'],
          explanation: 'Each scenario matches one installation type in the objectives.',
        },
      ],
    },

    '1.3': {
      notes: [
        {
          title: 'Editions',
          list: [
            '**Home**: for personal use. Can\'t join a domain, no BitLocker management (it has simpler Device Encryption on supported hardware), no Group Policy Editor (gpedit.msc), and can\'t host Remote Desktop sessions.',
            '**Pro**: adds domain join, BitLocker, gpedit.msc and Remote Desktop hosting.',
            '**Pro for Workstations** (Windows 10): for high-end hardware. ReFS, more CPUs and much more RAM.',
            '**Enterprise**: volume licensing with extra security and management features for large organisations.',
            '**N versions**: sold in Europe without built-in media apps; a Media Feature Pack adds them back.',
          ],
        },
        {
          title: 'Feature differences to know',
          list: [
            '**Domain vs workgroup**: Home can only join a workgroup (peer-to-peer). Pro and up can join an Active Directory domain.',
            '**RDP**: every edition has the Remote Desktop client, but only Pro and up can be connected to.',
            '**RAM support**: Home supports up to 128 GB; Pro up to 2 TB; Pro for Workstations and Enterprise up to 6 TB.',
            '**Desktop styles / user interface**: Windows 11 has a centred taskbar and a simplified Start menu; Windows 10 has the left-aligned Start menu with live tiles.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.3-a', type: 'single',
          stem: 'A small business bought laptops with Windows 11 Home and now can\'t join them to the company domain. What is the fix?',
          options: ['Upgrade them to Windows 11 Pro', 'Enable BitLocker', 'Join them to a workgroup named after the domain', 'Install the N version'],
          answer: 'A',
          explanation: 'Home can\'t join a domain; Pro can.',
          whyWrong: {
            B: 'BitLocker doesn\'t enable domain join.',
            C: 'A workgroup isn\'t a domain, whatever it\'s called.',
            D: 'N versions only lack media apps.',
          },
        },
        {
          id: 'a2-1.3-b', type: 'single',
          stem: 'A user wants to connect to their home PC with Remote Desktop. The home PC runs Windows 11 Home. What is the problem?',
          options: ['RDP needs FAT32', 'Home has no RDP client', 'Home can\'t host incoming Remote Desktop sessions', 'Home can\'t use Wi-Fi'],
          answer: 'C',
          explanation: 'Home has the RDP client but can\'t accept connections. Pro or higher is needed on the PC being connected to.',
          whyWrong: {
            A: 'The filesystem doesn\'t affect RDP.',
            B: 'Home does include the client.',
            D: 'Home supports Wi-Fi.',
          },
        },
        {
          id: 'a2-1.3-c', type: 'single',
          stem: 'A technician tries to open gpedit.msc on a user\'s PC and gets an error that it can\'t be found. What is the **MOST** likely reason?',
          options: ['The PC is on a domain', 'The PC needs more RAM', 'Group Policy is disabled in the BIOS', 'The PC runs a Home edition'],
          answer: 'D',
          explanation: 'The Local Group Policy Editor isn\'t included in Home editions.',
          whyWrong: {
            A: 'Domain-joined PCs need Pro or higher, which includes gpedit.',
            B: 'RAM isn\'t the issue.',
            C: 'The BIOS doesn\'t control Group Policy.',
          },
        },
        {
          id: 'a2-1.3-d', type: 'single',
          stem: 'A customer in Europe bought Windows 11 Pro N and can\'t play videos in some apps. What should be installed?',
          options: ['Pro for Workstations', 'The Media Feature Pack', 'A new GPU driver only', 'BitLocker'],
          answer: 'B',
          explanation: 'N versions ship without media components; the Media Feature Pack adds them.',
          whyWrong: {
            A: 'A different edition isn\'t needed.',
            C: 'The missing piece is the media components, not the driver.',
            D: 'BitLocker encrypts drives.',
          },
        },
        {
          id: 'a2-1.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the lowest Windows edition that meets it.',
          items: ['Basic home use, no domain', 'Joining an Active Directory domain and BitLocker', 'Very high-end workstation hardware with ReFS', 'Volume licensing with advanced security for a large organisation'],
          choices: ['Home', 'Pro', 'Pro for Workstations', 'Enterprise'],
          answer: ['Home', 'Pro', 'Pro for Workstations', 'Enterprise'],
          explanation: 'Each step up adds what the next need requires.',
        },
      ],
    },

    '1.4': {
      notes: [
        {
          title: 'Task Manager',
          list: [
            'Open with **Ctrl+Shift+Esc**. **Processes**: what\'s running and what it uses; end a stuck one here. **Performance**: CPU, memory, disk, network and GPU graphs. **Startup**: turn off apps that start with Windows. **Services**: start and stop services. **Users**: who\'s signed in.',
          ],
        },
        {
          title: 'MMC snap-ins',
          list: [
            '**Event Viewer** (eventvwr.msc): system, application and security logs.',
            '**Disk Management** (diskmgmt.msc): partitions, volumes, drive letters.',
            '**Task Scheduler** (taskschd.msc): run tasks at set times or events.',
            '**Device Manager** (devmgmt.msc): hardware and drivers; roll back a bad driver here.',
            '**Certificate Manager** (certmgr.msc): the user\'s certificates.',
            '**Local Users and Groups** (lusrmgr.msc): local accounts (not on Home editions).',
            '**Performance Monitor** (perfmon.msc): detailed counters logged over time.',
            '**Group Policy Editor** (gpedit.msc): local policy settings (Pro and up).',
          ],
        },
        {
          title: 'Additional tools',
          list: [
            '**System Information** (msinfo32.exe): a full hardware and software report.',
            '**Resource Monitor** (resmon.exe): which process is using which file, port or disk, live.',
            '**System Configuration** (msconfig.exe): boot options such as Safe Mode.',
            '**Disk Cleanup** (cleanmgr.exe): removes temporary files. **Disk Defragment** (dfrgui.exe): optimises drives (trims SSDs, defragments hard drives).',
            '**Registry Editor** (regedit.exe): the Windows registry. Back it up before editing.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.4-a', type: 'single',
          stem: 'A PC started crashing after a graphics driver update. Where can the technician roll back the driver?',
          options: ['Task Scheduler', 'Disk Cleanup', 'Certificate Manager', 'Device Manager'],
          answer: 'D',
          explanation: 'Device Manager has a Roll Back Driver option in each device\'s properties.',
          whyWrong: {
            A: 'Task Scheduler runs tasks.',
            B: 'Disk Cleanup removes temporary files.',
            C: 'Certificate Manager handles certificates.',
          },
        },
        {
          id: 'a2-1.4-b', type: 'single',
          stem: 'A PC takes four minutes to become usable after sign-in because many apps launch at once. Where is the quickest place to stop them launching?',
          options: ['The Startup tab in Task Manager', 'Disk Management', 'Local Users and Groups', 'Event Viewer'],
          answer: 'A',
          explanation: 'Task Manager\'s Startup tab can disable apps that start with Windows.',
          whyWrong: {
            B: 'Disk Management handles partitions.',
            C: 'That tool manages accounts.',
            D: 'Event Viewer shows logs but doesn\'t disable apps.',
          },
        },
        {
          id: 'a2-1.4-c', type: 'single',
          stem: 'A server rebooted overnight for an unknown reason. Where should the technician look **FIRST**?',
          options: ['System Configuration', 'Disk Defragment', 'Event Viewer\'s System log', 'Certificate Manager'],
          answer: 'C',
          explanation: 'Unexpected shutdowns and their causes are recorded in the System log.',
          whyWrong: {
            A: 'msconfig changes boot settings; it doesn\'t record events.',
            B: 'Drive optimisation has no logs of reboots.',
            D: 'Certificates aren\'t related.',
          },
        },
        {
          id: 'a2-1.4-d', type: 'single',
          stem: 'A technician needs to find which process has a file locked so it can\'t be deleted. Which tool shows this?',
          options: ['Disk Management', 'Resource Monitor', 'winver', 'Task Scheduler'],
          answer: 'B',
          explanation: 'Resource Monitor\'s CPU tab can search for handles to a file and shows which process holds it.',
          whyWrong: {
            A: 'Disk Management works with partitions.',
            C: 'winver shows the Windows version.',
            D: 'Task Scheduler runs tasks.',
          },
        },
        {
          id: 'a2-1.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the tool.',
          items: ['Assign a drive letter to a new disk', 'Run a script every night at 2 a.m.', 'Record CPU usage over a week', 'Get a full hardware and software report', 'Boot into Safe Mode next restart'],
          choices: ['diskmgmt.msc', 'taskschd.msc', 'perfmon.msc', 'msinfo32.exe', 'msconfig.exe'],
          answer: ['diskmgmt.msc', 'taskschd.msc', 'perfmon.msc', 'msinfo32.exe', 'msconfig.exe'],
          explanation: 'Each tool name comes from the objectives\' list.',
        },
      ],
    },

    '1.5': {
      notes: [
        {
          title: 'Commands by job',
          list: [
            '**Navigation**: `cd` (change directory), `dir` (list files).',
            '**Network**: `ipconfig` (`/all`, `/release`, `/renew`, `/flushdns`), `ping`, `netstat` (connections and listening ports), `nslookup` (DNS), `net use` (map a network drive: `net use Z: \\\\server\\share`), `tracert` (path to a host), `pathping` (tracert plus packet loss at each hop).',
            '**Disk management**: `chkdsk` (check a disk for errors; `/f` fixes, `/r` finds bad sectors), `format`, `diskpart` (partition disks from the command line).',
            '**File management**: `md` (make a directory), `rmdir` (remove one), `robocopy` (robust copying with retries, and mirroring with `/mir`).',
            '**Informational**: `hostname`, `net user` (local accounts), `winver` (Windows version), `whoami` (current user), and `[command] /?` for help on any command.',
            '**OS management**: `gpupdate` (apply Group Policy now; `/force` reapplies all), `gpresult` (which policies apply; `/r` for a summary), `sfc /scannow` (check and repair protected system files).',
          ],
        },
      ],
      caveats: ['Many of these need an elevated prompt (Run as administrator), including sfc, chkdsk /f, diskpart and format.'],
      questions: [
        {
          id: 'a2-1.5-a', type: 'single',
          stem: 'A new Group Policy setting hasn\'t reached a user\'s PC, and the technician doesn\'t want to wait. Which command applies it now?',
          options: ['gpupdate /force', 'gpresult /r', 'sfc /scannow', 'net use'],
          answer: 'A',
          explanation: 'gpupdate /force reapplies all policy settings straight away.',
          whyWrong: {
            B: 'gpresult reports policies but doesn\'t apply them.',
            C: 'sfc repairs system files.',
            D: 'net use maps drives.',
          },
        },
        {
          id: 'a2-1.5-b', type: 'single',
          stem: 'A technician must copy 200 GB of files to a new server, keeping permissions and retrying if the network drops. Which command is **BEST**?',
          options: ['dir', 'md', 'robocopy', 'format'],
          answer: 'C',
          explanation: 'robocopy retries on failure, can copy permissions and can resume large jobs.',
          whyWrong: {
            A: 'dir lists files.',
            B: 'md creates a folder.',
            D: 'format erases a disk.',
          },
        },
        {
          id: 'a2-1.5-c', type: 'single',
          stem: 'Windows system files seem corrupted after a failed update. Which command checks and repairs them?',
          options: ['chkdsk', 'sfc /scannow', 'diskpart', 'hostname'],
          answer: 'B',
          explanation: 'System File Checker replaces damaged protected system files.',
          whyWrong: {
            A: 'chkdsk checks the filesystem and disk, not Windows\' own files.',
            C: 'diskpart manages partitions.',
            D: 'hostname shows the computer name.',
          },
        },
        {
          id: 'a2-1.5-d', type: 'single',
          stem: 'A user\'s web browsing is slow, and the technician wants to see which router along the path is dropping packets. Which command shows loss at each hop?',
          options: ['netstat', 'nslookup', 'ping', 'pathping'],
          answer: 'D',
          explanation: 'pathping traces the route and then measures packet loss at each hop.',
          whyWrong: {
            A: 'netstat shows local connections.',
            B: 'nslookup tests DNS.',
            C: 'ping tests only the final destination.',
          },
        },
        {
          id: 'a2-1.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the command.',
          items: ['Map drive S: to a shared folder', 'Show the signed-in user', 'Show which ports the PC is listening on', 'Find out which Windows build is installed', 'Check a disk for bad sectors'],
          choices: ['net use', 'whoami', 'netstat', 'winver', 'chkdsk /r'],
          answer: ['net use', 'whoami', 'netstat', 'winver', 'chkdsk /r'],
          explanation: 'Each command is from the objectives\' list.',
        },
      ],
    },

    '1.6': {
      notes: [
        {
          title: 'Control Panel applets',
          list: [
            '**Internet Options**: proxy, security zones, and clearing history for the legacy browser engine.',
            '**Devices and Printers**, **Programs and Features** (uninstall apps, turn Windows features on or off), **Network and Sharing Center**, **System**, **Windows Defender Firewall**, **Mail** (Outlook profiles), **Sound**, **User Accounts**, **Device Manager**, **Indexing Options** (what Windows Search indexes) and **Administrative Tools**.',
            '**File Explorer Options**: **view hidden files**, **hide extensions** (turn it off so file.pdf.exe can\'t pass as a PDF), and the **general** and **view** options.',
          ],
        },
        {
          title: 'Power Options',
          list: [
            '**Sleep/suspend/standby**: the PC keeps the session in RAM at low power and wakes in seconds.',
            '**Hibernate**: saves RAM to disk and powers off completely, so nothing is lost if the battery dies.',
            '**Power plans**: balanced, power saver, high performance.',
            '**Choose what closing the lid does**, **turn on fast startup** (a partial hibernate at shutdown so the next boot is faster), and **USB selective suspend** (powering down idle USB devices; turn it off if a device keeps disconnecting).',
          ],
        },
        {
          title: 'Settings app',
          list: [
            '**System**, **Devices**, **Network and Internet**, **Personalization**, **Apps**, **Accounts**, **Time and Language**, **Gaming**, **Ease of Access** (accessibility), **Privacy** (app permissions) and **Update and Security** (Windows Update and recovery).',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.6-a', type: 'single',
          stem: 'A user received "invoice.pdf.exe", but their PC shows it as "invoice.pdf". Which setting would have revealed the real file type?',
          options: ['Turn off "Hide extensions for known file types" in File Explorer Options', 'Open Indexing Options', 'Change the power plan', 'Enable USB selective suspend'],
          answer: 'A',
          explanation: 'Showing extensions reveals the .exe at the end.',
          whyWrong: {
            B: 'Indexing controls search, not how names display.',
            C: 'Power plans don\'t affect file names.',
            D: 'USB power settings don\'t affect file names.',
          },
        },
        {
          id: 'a2-1.6-b', type: 'single',
          stem: 'A user often leaves their laptop for days and returns to a flat battery and lost work. Which power setting fits **BEST**?',
          options: ['Sleep', 'High performance plan', 'Hibernate', 'Fast startup only'],
          answer: 'C',
          explanation: 'Hibernate saves the session to disk and turns the laptop off, so a flat battery loses nothing.',
          whyWrong: {
            A: 'Sleep keeps RAM powered and drains the battery.',
            B: 'High performance uses more power.',
            D: 'Fast startup affects boot after a shutdown; it doesn\'t save open work.',
          },
        },
        {
          id: 'a2-1.6-c', type: 'single',
          stem: 'A USB barcode scanner keeps disconnecting when idle. Which setting should be changed?',
          options: ['Change the sound device', 'Disable USB selective suspend', 'Turn on fast startup', 'Turn off indexing'],
          answer: 'B',
          explanation: 'Selective suspend powers down idle USB devices, which some devices don\'t handle.',
          whyWrong: {
            A: 'Sound settings aren\'t related.',
            C: 'Fast startup affects boot.',
            D: 'Indexing doesn\'t affect USB.',
          },
        },
        {
          id: 'a2-1.6-d', type: 'single',
          stem: 'A user needs the Windows Subsystem for Linux feature turned on. Where is it enabled?',
          options: ['Internet Options', 'Indexing Options', 'Sound', 'Programs and Features, "Turn Windows features on or off"'],
          answer: 'D',
          explanation: 'Optional Windows features are turned on from Programs and Features.',
          whyWrong: {
            A: 'Internet Options is for browser settings.',
            B: 'Indexing Options is for search.',
            C: 'Sound is for audio.',
          },
        },
        {
          id: 'a2-1.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the Settings or Control Panel area.',
          items: ['Stop an app using the microphone', 'Make text larger for a visually impaired user', 'Change the time zone', 'Set what happens when the laptop lid closes'],
          choices: ['Privacy', 'Ease of Access', 'Time and Language', 'Power Options'],
          answer: ['Privacy', 'Ease of Access', 'Time and Language', 'Power Options'],
          explanation: 'Each setting lives in one area of Windows.',
        },
      ],
    },

    '1.7': {
      notes: [
        {
          title: 'Domain vs workgroup',
          list: [
            '**Workgroup**: each PC manages its own accounts. Fine for a few computers.',
            '**Domain**: accounts and policies are managed centrally in Active Directory. Users sign in anywhere with one account and get **shared resources**: **printers**, **file servers** and **mapped drives**.',
          ],
        },
        {
          title: 'Firewall and network settings',
          list: [
            '**Local OS firewall**: **application restrictions and exceptions** allow particular apps through; **configuration** sets rules by port and program.',
            '**Client network configuration**: **IP addressing scheme**, **subnet mask**, **gateway**, **DNS settings**, and **static vs dynamic** (DHCP).',
            '**Establish network connections**: **VPN**, **wireless**, **wired** and **WWAN/cellular**.',
            '**Proxy settings**: send web traffic through a proxy server.',
            '**Public vs private network**: Public turns off network discovery and file sharing, for coffee shops and hotels. Private allows them, for trusted networks.',
            '**Network paths in File Explorer**: UNC paths like `\\\\fileserver\\share`.',
            '**Metered connections**: Windows limits background downloads and updates to save data.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.7-a', type: 'single',
          stem: 'A user connects a laptop to hotel Wi-Fi. Which network profile should be chosen?',
          options: ['Public', 'Domain', 'Private', 'Metered off'],
          answer: 'A',
          explanation: 'Public hides the laptop and turns off sharing on untrusted networks.',
          whyWrong: {
            B: 'The domain profile is applied automatically on the company network.',
            C: 'Private allows discovery and sharing, which is risky in a hotel.',
            D: 'Metered settings are about data use, not security.',
          },
        },
        {
          id: 'a2-1.7-b', type: 'single',
          stem: 'A laptop tethered to a phone keeps downloading large Windows updates and using up the data plan. What should be set?',
          options: ['Turn on network discovery', 'Change the DNS server', 'Mark the connection as metered', 'Switch to a static IP'],
          answer: 'C',
          explanation: 'Metered connections limit background downloads.',
          whyWrong: {
            A: 'Network discovery is about finding devices.',
            B: 'DNS doesn\'t limit updates.',
            D: 'Static IPs don\'t limit data use.',
          },
        },
        {
          id: 'a2-1.7-c', type: 'single',
          stem: 'A user can open \\\\fileserver\\finance but wants it to show as drive F: every time they sign in. What should be done?',
          options: ['Turn on hibernate', 'Enable a proxy', 'Set a static IP', 'Map a network drive with "Reconnect at sign-in"'],
          answer: 'D',
          explanation: 'Mapping a drive and reconnecting at sign-in gives it a persistent letter.',
          whyWrong: {
            A: 'Hibernate is a power setting.',
            B: 'A proxy is for web traffic.',
            C: 'A static IP doesn\'t create a drive letter.',
          },
        },
        {
          id: 'a2-1.7-d', type: 'single',
          stem: 'A new app can\'t receive connections from other PCs, and Windows Defender Firewall is blocking it. What is the correct fix?',
          options: ['Turn the firewall off', 'Add an exception that allows that app through the firewall', 'Set the network to Public', 'Change the subnet mask'],
          answer: 'B',
          explanation: 'An app exception allows just that app while keeping the firewall on.',
          whyWrong: {
            A: 'Turning off the firewall removes all its protection.',
            C: 'Public is more restrictive.',
            D: 'The mask isn\'t the problem.',
          },
        },
        {
          id: 'a2-1.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each client setting to its value for a PC on 192.0.2.0/24.',
          items: ['IP address', 'Subnet mask', 'Default gateway', 'DNS server'],
          choices: ['192.0.2.45', '255.255.255.0', '192.0.2.1 (the router)', '192.0.2.53 (the resolver)'],
          answer: ['192.0.2.45', '255.255.255.0', '192.0.2.1 (the router)', '192.0.2.53 (the resolver)'],
          explanation: 'A /24 mask is 255.255.255.0; the gateway is the router; DNS points at the resolver.',
        },
      ],
    },

    '1.8': {
      notes: [
        {
          title: 'Installing and removing apps',
          list: [
            '**.dmg**: a disk image you open, then drag the app into Applications. **.pkg**: an installer that runs through steps. **.app**: the application bundle itself.',
            '**App Store**: installs and updates apps from Apple. To uninstall, drag the app to the Trash (some apps include their own uninstaller).',
          ],
        },
        {
          title: 'Folders and accounts',
          list: [
            '**/Applications** (installed apps), **/Users** (home folders), **/Library** (system-wide settings and support files), **/System** (the OS, protected), **/Users/<user>/Library** (one user\'s settings; hidden by default).',
            '**Apple ID**: signs in to iCloud and the App Store. Companies may restrict personal Apple IDs on managed Macs.',
            '**Best practices**: backups, antivirus, updates and patches, and **Rapid Security Response** (small security fixes installed between full updates).',
          ],
        },
        {
          title: 'System Preferences / System Settings',
          list: [
            '**Displays**, **Networks**, **Printers**, **Scanners**, **Privacy** (which apps can use the camera, files and so on), **Accessibility** and **Time Machine** (automatic backups to an external or network drive).',
          ],
        },
        {
          title: 'Features and tools',
          list: [
            '**Multiple desktops** and **Mission Control** (see every window and desktop). **Keychain**: stores passwords and certificates. **Spotlight**: search (Cmd+Space).',
            '**iCloud**: iMessage, FaceTime, Drive. **Gestures** on the trackpad. **Finder**: the file manager. **Dock**: app launcher. **Continuity**: hand off tasks, calls and the clipboard between Apple devices.',
            '**Disk Utility**: format, partition and repair disks. **FileVault**: full-disk encryption. **Terminal**: command line. **Force Quit**: Cmd+Option+Esc to close a frozen app.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.8-a', type: 'single',
          stem: 'A Mac user\'s app has frozen and won\'t respond. What should they use?',
          options: ['Keychain', 'Disk Utility', 'Time Machine', 'Force Quit (Cmd+Option+Esc)'],
          answer: 'D',
          explanation: 'Force Quit closes unresponsive apps.',
          whyWrong: {
            A: 'Keychain stores passwords.',
            B: 'Disk Utility works with disks.',
            C: 'Time Machine restores backups.',
          },
        },
        {
          id: 'a2-1.8-b', type: 'single',
          stem: 'A company requires every MacBook\'s drive to be encrypted. Which feature should be enabled?',
          options: ['Continuity', 'Mission Control', 'FileVault', 'Spotlight'],
          answer: 'C',
          explanation: 'FileVault is macOS full-disk encryption.',
          whyWrong: {
            A: 'Continuity links Apple devices.',
            B: 'Mission Control shows windows and desktops.',
            D: 'Spotlight is search.',
          },
        },
        {
          id: 'a2-1.8-c', type: 'single',
          stem: 'A user downloaded an app as a .dmg file. What do they do next?',
          options: ['Open it and drag the app into the Applications folder', 'Copy it to /System', 'Run it in Terminal with sudo', 'Rename it to .exe'],
          answer: 'A',
          explanation: 'A .dmg is a disk image; most apps inside are installed by dragging them to Applications.',
          whyWrong: {
            B: '/System is protected and holds the OS.',
            C: 'Terminal isn\'t needed for a normal .dmg.',
            D: '.exe files are for Windows.',
          },
        },
        {
          id: 'a2-1.8-d', type: 'single',
          stem: 'A user wants hourly automatic backups of their Mac to an external drive. Which tool should be set up?',
          options: ['Keychain', 'Time Machine', 'FileVault', 'Finder'],
          answer: 'B',
          explanation: 'Time Machine backs up automatically, keeping hourly, daily and weekly copies.',
          whyWrong: {
            A: 'Keychain stores passwords.',
            C: 'FileVault encrypts.',
            D: 'Finder manages files by hand.',
          },
        },
        {
          id: 'a2-1.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each macOS tool to its job.',
          items: ['Find a file by name', 'Store website passwords', 'Repair a disk\'s filesystem', 'See all open windows at once', 'Copy on an iPhone and paste on the Mac'],
          choices: ['Spotlight', 'Keychain', 'Disk Utility', 'Mission Control', 'Continuity'],
          answer: ['Spotlight', 'Keychain', 'Disk Utility', 'Mission Control', 'Continuity'],
          explanation: 'Each tool is from the macOS list in the objectives.',
        },
      ],
    },

    '1.9': {
      notes: [
        {
          title: 'Commands',
          list: [
            '**File management**: `ls` (list), `pwd` (where am I), `mv` (move or rename), `cp` (copy), `rm` (delete), `chmod` (permissions), `chown` (owner), `grep` (search text), `find` (search for files).',
            '**Filesystem management**: `fsck` (check and repair a filesystem; run it unmounted), `mount` (attach a filesystem to a folder).',
            '**Administrative**: `su` (become another user, usually root), `sudo` (run one command as root).',
            '**Package management**: `apt` (Debian and Ubuntu), `dnf` (Fedora and Red Hat).',
            '**Network**: `ip` (addresses and routes), `ping`, `curl` (fetch a URL), `dig` (DNS), `traceroute`.',
            '**Informational**: `man` (manual pages), `cat` (show a file), `top` (live processes), `ps` (process list), `du` (space used by folders), `df` (free space on filesystems).',
            '**Text editor**: `nano`.',
          ],
        },
        {
          title: 'Files and components',
          list: [
            '`/etc/passwd`: user accounts. `/etc/shadow`: password hashes, readable only by root. `/etc/hosts`: names mapped to IPs locally. `/etc/fstab`: filesystems mounted at boot. `/etc/resolv.conf`: DNS servers.',
            '**Bootloader** (GRUB) starts the **kernel**, which then starts **systemd**, which starts services.',
            '**Root account**: has full control. Use sudo for single tasks rather than staying signed in as root.',
            'The Linux topics ([Permissions](#linux-permissions), [Managing Files](#linux-file-management), [Networking Commands](#linux-networking)) have hands-on labs.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.9-a', type: 'single',
          stem: 'A Linux server\'s disk is full. Which command shows how much free space each mounted filesystem has?',
          options: ['du', 'pwd', 'chmod', 'df'],
          answer: 'D',
          explanation: 'df reports free and used space per filesystem.',
          whyWrong: {
            A: 'du shows what folders use, useful next to find the culprit.',
            B: 'pwd prints the current directory.',
            C: 'chmod changes permissions.',
          },
        },
        {
          id: 'a2-1.9-b', type: 'single',
          stem: 'A technician needs to install a package on an Ubuntu desktop. Which command is used?',
          options: ['fsck', 'apt', 'dnf', 'mount'],
          answer: 'B',
          explanation: 'Ubuntu is Debian-based and uses apt.',
          whyWrong: {
            A: 'fsck checks filesystems.',
            C: 'dnf is for Fedora and Red Hat.',
            D: 'mount attaches filesystems.',
          },
        },
        {
          id: 'a2-1.9-c', type: 'single',
          stem: 'A Linux PC resolves names to the wrong DNS server. Which file lists the DNS servers it uses?',
          options: ['/etc/fstab', '/etc/shadow', '/etc/resolv.conf', '/etc/passwd'],
          answer: 'C',
          explanation: 'resolv.conf lists the nameservers.',
          whyWrong: {
            A: 'fstab lists filesystems to mount.',
            B: 'shadow holds password hashes.',
            D: 'passwd lists accounts.',
          },
        },
        {
          id: 'a2-1.9-d', type: 'single',
          stem: 'A user needs to run one command with root privileges without signing in as root. What should they use?',
          options: ['sudo', 'chown', 'su', 'top'],
          answer: 'A',
          explanation: 'sudo runs a single command as root and logs it.',
          whyWrong: {
            B: 'chown changes ownership.',
            C: 'su switches to the root account entirely.',
            D: 'top shows processes.',
          },
        },
        {
          id: 'a2-1.9-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the Linux command.',
          items: ['Search a log file for "error"', 'Make a script executable', 'See which processes use the most CPU live', 'Read the manual for a command', 'Fetch a web page from the command line'],
          choices: ['grep', 'chmod', 'top', 'man', 'curl'],
          answer: ['grep', 'chmod', 'top', 'man', 'curl'],
          explanation: 'Each command is from the Linux list in the objectives.',
        },
      ],
    },

    '1.10': {
      notes: [
        {
          title: 'System requirements',
          list: [
            '**32-bit vs 64-bit**: a 64-bit OS runs both 32-bit and 64-bit apps; a 32-bit OS runs only 32-bit apps (and can only use about 4 GB of RAM).',
            '**Dedicated vs integrated graphics** and **VRAM**: games and design apps may need a dedicated card with a minimum amount of video memory.',
            '**RAM**, **CPU** and **storage** requirements, plus **external hardware tokens** (some licensed software needs a USB dongle).',
            '**Application to OS compatibility**: check the app supports the OS version.',
          ],
        },
        {
          title: 'Distribution methods',
          list: [
            '**Physical media** vs a **mountable ISO file** (double-click to mount it as a virtual drive).',
            '**Downloadable package** (an installer or app store), and **image deployment** (apps baked into the image).',
          ],
        },
        {
          title: 'Impact of new applications',
          list: [
            '**Device**: will it slow the PC or conflict with other software?',
            '**Network**: will it use a lot of bandwidth or need firewall changes?',
            '**Operation**: will users need training, and will it change how they work?',
            '**Business**: licensing costs, support and security risks.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.10-a', type: 'single',
          stem: 'A user tries to install a 64-bit design app and gets an error that it isn\'t compatible. The PC has a 64-bit CPU. What is the **MOST** likely cause?',
          options: ['The PC has too much RAM', 'The app is on an ISO', 'The PC has integrated graphics', 'The installed Windows is 32-bit'],
          answer: 'D',
          explanation: 'A 32-bit OS can\'t run 64-bit applications, whatever the CPU supports.',
          whyWrong: {
            A: 'Too much RAM doesn\'t block an install.',
            B: 'An ISO is just a way to deliver it.',
            C: 'Graphics may affect performance, but this is a compatibility error.',
          },
        },
        {
          id: 'a2-1.10-b', type: 'single',
          stem: 'A CAD application requires 8 GB of VRAM. The PC has 32 GB of RAM and integrated graphics. What is needed?',
          options: ['A faster SSD', 'More system RAM', 'A dedicated graphics card with at least 8 GB of VRAM', 'A 32-bit OS'],
          answer: 'C',
          explanation: 'VRAM is the graphics card\'s own memory; integrated graphics borrow system RAM and won\'t meet the requirement.',
          whyWrong: {
            A: 'Storage speed doesn\'t provide VRAM.',
            B: 'System RAM isn\'t VRAM.',
            D: 'A 32-bit OS would make things worse.',
          },
        },
        {
          id: 'a2-1.10-c', type: 'single',
          stem: 'An engineering app only runs when a small USB device is plugged in. What is that device?',
          options: ['A USB network adapter', 'An external hardware token (license dongle)', 'A TPM', 'A webcam'],
          answer: 'B',
          explanation: 'Some software checks for a hardware license token before running.',
          whyWrong: {
            A: 'A network adapter doesn\'t license software.',
            C: 'A TPM is built into the motherboard.',
            D: 'A webcam isn\'t a license key.',
          },
        },
        {
          id: 'a2-1.10-d', type: 'single',
          stem: 'Before rolling out a new video app company-wide, a technician checks whether the office internet link can handle 200 users streaming at once. Which impact is being considered?',
          options: ['Network', 'Business', 'Operation', 'Device'],
          answer: 'A',
          explanation: 'Bandwidth use is a network impact.',
          whyWrong: {
            B: 'Business impact is about cost and risk.',
            C: 'Operational impact is about how people work.',
            D: 'Device impact is about the PC itself.',
          },
        },
        {
          id: 'a2-1.10-e', type: 'pbq', kind: 'match',
          stem: 'Match each concern to the impact type.',
          items: ['The app may slow older laptops', 'Staff will need training on a new workflow', 'Licences cost $40 per user per month', 'The app needs a new firewall rule'],
          choices: ['Device', 'Operation', 'Business', 'Network'],
          answer: ['Device', 'Operation', 'Business', 'Network'],
          explanation: 'These are the four impact areas in the objectives.',
        },
      ],
    },

    '1.11': {
      notes: [
        {
          title: 'Cloud productivity suites',
          list: [
            '**Email systems**: hosted mail such as Microsoft 365 (Exchange Online) or Google Workspace (Gmail).',
            '**Storage**: OneDrive, Google Drive and others. **Sync/folder settings** choose which folders sync to the device and which stay online only to save space.',
            '**Collaboration tools**: **spreadsheets**, **word processing**, **presentation tools**, **videoconferencing** and **instant messaging**, with several people editing the same file at once.',
          ],
        },
        {
          title: 'Accounts and licences',
          list: [
            '**Identity synchronization**: copying user accounts from on-premises Active Directory to the cloud directory so staff use one username and password for both.',
            '**Licensing assignment**: each user must be given a licence before they get mail, storage or apps. When someone leaves, the licence is removed and reused.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-1.11-a', type: 'single',
          stem: 'A new employee has an account but no mailbox and can\'t open the online office apps. What is the **MOST** likely cause?',
          options: ['Sync is paused', 'The firewall blocks port 3389', 'The PC needs a new NIC', 'No licence has been assigned to the account'],
          answer: 'D',
          explanation: 'Cloud suite services are tied to licences; without one, the account has no mailbox or apps.',
          whyWrong: {
            A: 'Paused sync affects files, not the mailbox.',
            B: '3389 is RDP, not related.',
            C: 'Hardware isn\'t the issue for one account.',
          },
        },
        {
          id: 'a2-1.11-b', type: 'single',
          stem: 'A company wants staff to sign in to the cloud suite with the same username and password they use on the office network. What should be set up?',
          options: ['A separate cloud-only account for each user', 'Identity synchronization from Active Directory', 'A shared mailbox', 'Instant messaging'],
          answer: 'B',
          explanation: 'Identity sync copies on-premises accounts (and often password hashes) to the cloud directory.',
          whyWrong: {
            A: 'Separate accounts means two passwords.',
            C: 'A shared mailbox doesn\'t solve sign-in.',
            D: 'Messaging doesn\'t handle identities.',
          },
        },
        {
          id: 'a2-1.11-c', type: 'single',
          stem: 'A laptop with a small SSD is filling up because the user\'s 400 GB cloud drive is syncing. What setting helps?',
          options: ['Set folders to online-only (files on demand)', 'Turn off the firewall', 'Remove the user\'s licence', 'Map a network drive'],
          answer: 'A',
          explanation: 'Online-only files appear in the folder but download only when opened.',
          whyWrong: {
            B: 'The firewall isn\'t related to storage.',
            C: 'Removing the licence removes access entirely.',
            D: 'A network drive doesn\'t change cloud sync.',
          },
        },
        {
          id: 'a2-1.11-d', type: 'single',
          stem: 'An employee leaves the company. What should be done with their cloud suite licence?',
          options: ['Leave it so the account stays active', 'Share it with their manager', 'Remove it from their account so it can be reassigned', 'Delete the company\'s whole subscription'],
          answer: 'C',
          explanation: 'Licences cost money and can be moved to another user once the account is disabled and data handled.',
          whyWrong: {
            A: 'An active leaver account is a security risk.',
            B: 'Licences are assigned per user, not shared.',
            D: 'Other staff still need it.',
          },
        },
        {
          id: 'a2-1.11-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the collaboration tool.',
          items: ['A weekly team call with screen sharing', 'Building a budget with formulas', 'A quick question to a colleague', 'Slides for a client pitch'],
          choices: ['Videoconferencing', 'Spreadsheets', 'Instant messaging', 'Presentation tools'],
          answer: ['Videoconferencing', 'Spreadsheets', 'Instant messaging', 'Presentation tools'],
          explanation: 'Each tool type is from the objectives.',
        },
      ],
    },

    // ---------- 2.0 Security ----------

    '2.1': {
      notes: [
        {
          title: 'Physical security',
          list: [
            '**Bollards** stop vehicles; **fences** mark and protect the perimeter; **lighting** removes hiding places.',
            '**Access control vestibule**: two doors where only one opens at a time, so people can\'t tailgate.',
            '**Badge readers**, **door locks**, **equipment locks** (cable locks for laptops) and **security guards**.',
            '**Video surveillance**, **alarm systems** and **motion sensors** detect and record.',
            '**Magnetometers**: metal detectors at entrances.',
            '**Biometrics**: retina, fingerprint, palm print, facial recognition (FRT) and voice recognition.',
            '**Physical access**: **key fobs**, **smart cards**, **mobile digital keys** (a phone as the key) and ordinary **keys**.',
          ],
        },
        {
          title: 'Logical security',
          list: [
            '**Principle of least privilege**: give only the access needed for the job.',
            '**Zero Trust**: never trust by default because of network location; verify every request.',
            '**ACLs**: rules listing who or what may access a resource.',
            '**MFA**: two or more different factor types. Methods: **email** codes, **hardware tokens**, **authenticator apps**, **SMS**, **voice call**, **TOTP** (time-based codes that change every 30 seconds), **OTP** (one-time codes).',
            '**SAML**: lets one identity provider sign users in to other services. **SSO**: one sign-in for many apps.',
            '**Just-in-time access** and **PAM** (privileged access management): admin rights granted only when needed and only for a short time.',
            '**MDM** (managing mobile devices), **DLP** (stopping sensitive data leaving), **IAM** (managing identities and their access) and **directory services** (such as Active Directory).',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.1-a', type: 'single',
          stem: 'An employee holds the secure door open for a stranger carrying boxes. Which control would **BEST** stop this?',
          options: ['Bollards', 'An access control vestibule', 'A fence', 'Brighter lighting'],
          answer: 'B',
          explanation: 'A vestibule lets only one person through at a time, preventing tailgating.',
          whyWrong: {
            A: 'Bollards stop vehicles.',
            C: 'A fence protects the perimeter, not the door.',
            D: 'Lighting deters but doesn\'t stop someone being let in.',
          },
        },
        {
          id: 'a2-2.1-b', type: 'single',
          stem: 'A sysadmin only needs domain admin rights for a 30-minute change once a month. Which approach fits **BEST**?',
          options: ['Just-in-time privileged access', 'A permanent domain admin account', 'Sharing the admin password', 'Disabling MFA during changes'],
          answer: 'A',
          explanation: 'JIT access grants admin rights only when needed and removes them afterwards.',
          whyWrong: {
            B: 'Permanent admin rights break least privilege.',
            C: 'Shared passwords remove accountability.',
            D: 'Disabling MFA weakens security.',
          },
        },
        {
          id: 'a2-2.1-c', type: 'single',
          stem: 'Staff currently sign in separately to mail, the HR system and the expense app. The company wants one sign-in for all three. What should be set up?',
          options: ['A separate MFA app per service', 'A longer password', 'ACLs on the file server', 'SSO using SAML'],
          answer: 'D',
          explanation: 'SSO with SAML lets one identity provider sign users in to many services.',
          whyWrong: {
            A: 'More MFA apps add sign-ins.',
            B: 'A longer password doesn\'t merge sign-ins.',
            C: 'File ACLs don\'t affect web app sign-in.',
          },
        },
        {
          id: 'a2-2.1-d', type: 'single',
          stem: 'A company wants to stop employees emailing files that contain credit card numbers outside the company. Which control fits?',
          options: ['TOTP', 'Bollards', 'DLP', 'A magnetometer'],
          answer: 'C',
          explanation: 'Data loss prevention scans outgoing data for sensitive content and blocks it.',
          whyWrong: {
            A: 'TOTP is a sign-in factor.',
            B: 'Bollards stop vehicles.',
            D: 'A magnetometer detects metal.',
          },
        },
        {
          id: 'a2-2.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each control to its purpose.',
          items: ['Stop a car being driven into the entrance', 'Detect weapons at the door', 'Make sure a laptop can\'t be carried off a desk', 'Give one sign-in for many apps', 'A six-digit code that changes every 30 seconds'],
          choices: ['Bollards', 'Magnetometer', 'Equipment (cable) lock', 'SSO', 'TOTP'],
          answer: ['Bollards', 'Magnetometer', 'Equipment (cable) lock', 'SSO', 'TOTP'],
          explanation: 'Each control is from the physical or logical list in the objectives.',
        },
      ],
    },

    '2.2': {
      notes: [
        {
          title: 'Defender and the firewall',
          list: [
            '**Microsoft Defender Antivirus**: built in. It can be turned off and on, and its **definitions** update through Windows Update. It turns itself off when another antivirus is installed.',
            '**Windows Defender Firewall**: can be turned on or off per profile. Rules can allow or block **ports** and **applications**.',
          ],
        },
        {
          title: 'Users and sign-in',
          list: [
            '**Local account** (exists only on that PC) vs **Microsoft account** (signs in online, syncs settings).',
            '**Standard account** for daily work; **Administrator** for changes. **Guest** is disabled by default. **Power Users** is an old group kept for compatibility.',
            '**Sign-in options**: username and password, **PIN** (tied to that device), **fingerprint**, **facial recognition**, **SSO**, and **passwordless / Windows Hello**.',
            '**Run as administrator** gives one program admin rights. **UAC** (User Account Control) asks for permission before changes that need admin rights.',
          ],
        },
        {
          title: 'Permissions',
          list: [
            '**NTFS permissions** apply locally and over the network. **Share permissions** apply only over the network. When both apply, the **more restrictive** wins.',
            '**Inheritance**: folders pass their permissions down to what\'s inside unless it\'s turned off. Moving a file within the same volume usually keeps its permissions; copying it takes the new folder\'s.',
            '**File and folder attributes**: read-only, hidden, system, archive.',
          ],
        },
        {
          title: 'Encryption',
          list: [
            '**BitLocker**: encrypts a whole drive, using the TPM. Keep the recovery key safe. **BitLocker To Go**: encrypts removable drives.',
            '**EFS** (Encrypting File System): encrypts individual files and folders for one user on NTFS.',
          ],
        },
        {
          title: 'Active Directory tasks',
          list: [
            '**Joining a domain**, **assigning a log-in script**, **moving objects between organizational units (OUs)**, **assigning home folders**, **applying Group Policy**, **selecting security groups** and **configuring folder redirection** (Documents and Desktop stored on a server).',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.2-a', type: 'single',
          stem: 'A folder\'s share permission gives Everyone Full Control, but the NTFS permission gives the Sales group Read only. What can a Sales user do over the network?',
          options: ['Read only', 'Full Control', 'Modify', 'Nothing'],
          answer: 'A',
          explanation: 'When share and NTFS permissions combine, the more restrictive applies.',
          whyWrong: {
            B: 'NTFS limits them to Read.',
            C: 'Neither permission gives Modify to Sales.',
            D: 'They do have Read.',
          },
        },
        {
          id: 'a2-2.2-b', type: 'single',
          stem: 'A company wants laptops\' whole drives encrypted, with keys protected by the TPM. What should be enabled?',
          options: ['UAC', 'BitLocker To Go', 'EFS', 'BitLocker'],
          answer: 'D',
          explanation: 'BitLocker encrypts the entire drive and uses the TPM.',
          whyWrong: {
            A: 'UAC prompts for elevation.',
            B: 'BitLocker To Go is for removable drives.',
            C: 'EFS encrypts individual files.',
          },
        },
        {
          id: 'a2-2.2-c', type: 'single',
          stem: 'Staff work in standard accounts. One needs to run a single installer that requires admin rights. What is the **BEST** approach?',
          options: ['Turn off UAC', 'Enable the Guest account', 'A technician uses Run as administrator with admin credentials at the UAC prompt', 'Make the user a permanent administrator'],
          answer: 'C',
          explanation: 'Elevating just that program keeps the user on a standard account.',
          whyWrong: {
            A: 'Disabling UAC weakens security for every program.',
            B: 'Guest has fewer rights.',
            D: 'Permanent admin breaks least privilege.',
          },
        },
        {
          id: 'a2-2.2-d', type: 'single',
          stem: 'An admin wants users\' Documents folders stored on the file server so they are backed up and follow users to any PC. Which AD feature does this?',
          options: ['Moving users to a new OU only', 'Folder redirection', 'BitLocker To Go', 'A log-in script that runs ipconfig'],
          answer: 'B',
          explanation: 'Folder redirection points known folders like Documents to a network location.',
          whyWrong: {
            A: 'Moving OUs alone doesn\'t redirect folders, though a policy linked to the OU can.',
            C: 'BitLocker To Go encrypts USB drives.',
            D: 'ipconfig doesn\'t move folders.',
          },
        },
        {
          id: 'a2-2.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each Windows security feature to its purpose.',
          items: ['Encrypt a USB stick', 'Encrypt one user\'s confidential folder', 'Prompt before a program makes system changes', 'Sign in with a face instead of a password', 'An account that exists only on that PC'],
          choices: ['BitLocker To Go', 'EFS', 'UAC', 'Windows Hello', 'Local account'],
          answer: ['BitLocker To Go', 'EFS', 'UAC', 'Windows Hello', 'Local account'],
          explanation: 'Each feature is from the Windows security list.',
        },
      ],
    },

    '2.3': {
      notes: [
        {
          title: 'Wireless protocols and encryption',
          list: [
            '**WPA2**: uses **AES** encryption (via CCMP). Still common and acceptable with a strong passphrase.',
            '**WPA3**: the current standard. SAE replaces the pre-shared key handshake, which resists offline password guessing, and protected management frames are required.',
            '**TKIP**: the older encryption from WPA, now considered insecure. Don\'t use it.',
            '**AES**: the strong block cipher used by WPA2 and WPA3.',
          ],
        },
        {
          title: 'Authentication',
          list: [
            '**RADIUS**: central authentication for Wi-Fi (WPA2/WPA3-Enterprise) and VPNs. Runs over UDP and encrypts only the password.',
            '**TACACS+**: central authentication mainly for admin sign-in to network devices. Runs over TCP, encrypts the whole session and separates authentication, authorization and accounting.',
            '**Kerberos**: Active Directory\'s ticket-based sign-in. Needs clocks in sync.',
            '**Multifactor**: something you know, have and are.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.3-a', type: 'single',
          stem: 'A company wants each employee to join Wi-Fi with their own domain credentials rather than a shared password. What should be set up?',
          options: ['WPA2-Personal with a long passphrase', 'WPA3-Enterprise with a RADIUS server', 'An open network with a captive portal', 'TKIP encryption'],
          answer: 'B',
          explanation: 'Enterprise mode authenticates each user through RADIUS.',
          whyWrong: {
            A: 'Personal mode uses one shared passphrase.',
            C: 'An open network has no encryption.',
            D: 'TKIP is old and insecure.',
          },
        },
        {
          id: 'a2-2.3-b', type: 'single',
          stem: 'An old access point offers WPA with TKIP. Why should it be replaced?',
          options: ['TKIP is too fast', 'TKIP only works on 6 GHz', 'TKIP needs RADIUS', 'TKIP is considered insecure'],
          answer: 'D',
          explanation: 'TKIP has known weaknesses. WPA2 or WPA3 with AES should be used.',
          whyWrong: {
            A: 'Speed isn\'t the problem.',
            B: 'TKIP predates 6 GHz Wi-Fi.',
            C: 'TKIP doesn\'t require RADIUS.',
          },
        },
        {
          id: 'a2-2.3-c', type: 'single',
          stem: 'Network admins sign in to switches and routers, and the company wants each command they run logged and the whole session encrypted. Which protocol fits **BEST**?',
          options: ['TACACS+', 'TKIP', 'RADIUS', 'WPA2-Personal'],
          answer: 'A',
          explanation: 'TACACS+ encrypts the whole session and can authorize and log individual commands.',
          whyWrong: {
            B: 'TKIP is wireless encryption.',
            C: 'RADIUS encrypts only the password and is used more for network access.',
            D: 'WPA2-Personal is a Wi-Fi mode.',
          },
        },
        {
          id: 'a2-2.3-d', type: 'single',
          stem: 'Domain sign-ins start failing on one PC after its clock drifts by 15 minutes. Which authentication protocol is affected?',
          options: ['AES', 'TKIP', 'Kerberos', 'WPA3'],
          answer: 'C',
          explanation: 'Kerberos tickets are time-stamped; too much clock difference (five minutes by default in AD) makes them invalid.',
          whyWrong: {
            A: 'AES is a cipher.',
            B: 'TKIP is wireless encryption.',
            D: 'WPA3 is a Wi-Fi security standard.',
          },
        },
        {
          id: 'a2-2.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each term to its description.',
          items: ['The current Wi-Fi security standard', 'Strong cipher used by WPA2 and WPA3', 'Legacy, insecure Wi-Fi encryption', 'Central sign-in for Wi-Fi users over UDP', 'Ticket-based Active Directory sign-in'],
          choices: ['WPA3', 'AES', 'TKIP', 'RADIUS', 'Kerberos'],
          answer: ['WPA3', 'AES', 'TKIP', 'RADIUS', 'Kerberos'],
          explanation: 'Each term is from the wireless security list.',
        },
      ],
    },

    '2.4': {
      notes: [
        {
          title: 'Malware types',
          list: [
            '**Virus**: attaches to files and spreads when they run. **Boot sector virus**: infects the boot code, so it loads before the OS.',
            '**Trojan**: looks like useful software but carries something harmful.',
            '**Rootkit**: hides itself deep in the OS (or firmware) and gives an attacker hidden control.',
            '**Spyware**: watches what the user does. **Keylogger**: records keystrokes. **Stalkerware**: secretly tracks a person\'s phone, messages and location.',
            '**Ransomware**: encrypts files and demands payment.',
            '**Cryptominer**: uses the victim\'s CPU or GPU to mine cryptocurrency, causing slowness and heat.',
            '**Fileless malware**: runs in memory using built-in tools like PowerShell, leaving little on disk.',
            '**Adware**: floods the user with ads. **PUP** (potentially unwanted program): bundled software the user didn\'t really want, like toolbars.',
          ],
        },
        {
          title: 'Tools and methods',
          list: [
            '**Antivirus** and **anti-malware** scanners. **Software firewalls**.',
            '**EDR** (endpoint detection and response): watches behaviour on each device and can isolate it. **MDR**: EDR run by an outside security team. **XDR**: combines data from endpoints, network, email and cloud.',
            '**Email security gateway**: filters phishing and malicious attachments.',
            '**Recovery console** / Windows Recovery Environment, and **OS reinstallation** when nothing else works.',
            '**User education**, especially **anti-phishing training**.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.4-a', type: 'single',
          stem: 'A PC\'s fans run at full speed all the time, and Task Manager shows an unknown process using 95% of the CPU and GPU. Which malware is **MOST** likely?',
          options: ['Adware', 'Keylogger', 'Cryptominer', 'Boot sector virus'],
          answer: 'C',
          explanation: 'Constant heavy CPU and GPU use by a hidden process is typical of a cryptominer.',
          whyWrong: {
            A: 'Adware shows ads.',
            B: 'Keyloggers are quiet and use little CPU.',
            D: 'A boot sector virus infects startup code; heavy GPU use isn\'t its sign.',
          },
        },
        {
          id: 'a2-2.4-b', type: 'single',
          stem: 'Antivirus scans find nothing, but suspicious PowerShell commands keep running from memory after each restart. What type of malware fits?',
          options: ['Fileless', 'Trojan in a downloaded installer', 'PUP', 'Adware'],
          answer: 'A',
          explanation: 'Fileless malware uses built-in tools and runs in memory, so file-based scans miss it.',
          whyWrong: {
            B: 'A trojan usually leaves a file to find.',
            C: 'A PUP is installed software and would be visible.',
            D: 'Adware shows ads.',
          },
        },
        {
          id: 'a2-2.4-c', type: 'single',
          stem: 'A company wants a tool that watches each laptop\'s behaviour, detects attacks and can cut an infected laptop off from the network. What should it deploy?',
          options: ['A PUP', 'A recovery console', 'An email security gateway', 'EDR'],
          answer: 'D',
          explanation: 'Endpoint detection and response monitors devices and can isolate them.',
          whyWrong: {
            A: 'A PUP is unwanted software.',
            B: 'A recovery console repairs a broken OS.',
            C: 'An email gateway filters mail only.',
          },
        },
        {
          id: 'a2-2.4-d', type: 'single',
          stem: 'A user downloaded a free PDF converter. Since then, a browser toolbar has appeared and the search engine has changed. What is this?',
          options: ['Ransomware', 'A PUP', 'A boot sector virus', 'A rootkit'],
          answer: 'B',
          explanation: 'Bundled toolbars and changed search settings from free software are classic PUPs.',
          whyWrong: {
            A: 'Ransomware encrypts files.',
            C: 'Boot sector viruses infect startup code.',
            D: 'Rootkits hide; they don\'t add visible toolbars.',
          },
        },
        {
          id: 'a2-2.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each malware type to its behaviour.',
          items: ['Encrypts files and demands payment', 'Records every key pressed', 'Hides deep in the OS to keep an attacker\'s access', 'Pretends to be a useful game', 'Secretly tracks a partner\'s phone location'],
          choices: ['Ransomware', 'Keylogger', 'Rootkit', 'Trojan', 'Stalkerware'],
          answer: ['Ransomware', 'Keylogger', 'Rootkit', 'Trojan', 'Stalkerware'],
          explanation: 'Each type is from the malware list in the objectives.',
        },
      ],
    },

    '2.5': {
      notes: [
        {
          title: 'Social engineering',
          list: [
            '**Phishing**: fake messages to steal credentials or deliver malware. **Vishing**: by voice call. **Smishing**: by text message. **QR code phishing**: a QR code leading to a fake site. **Spear phishing**: aimed at a specific person. **Whaling**: aimed at executives.',
            '**Shoulder surfing**: watching someone type a PIN or password. **Tailgating**: following someone through a secure door. **Impersonation**: pretending to be IT, a vendor or a boss. **Dumpster diving**: searching rubbish for useful information.',
          ],
        },
        {
          title: 'Threats',
          list: [
            '**DoS / DDoS**: flooding a service until it stops working; DDoS uses many machines.',
            '**Evil twin**: a fake access point with a real network\'s name.',
            '**Zero-day**: an attack on a flaw with no patch yet.',
            '**Spoofing**: faking an address, caller ID or sender. **On-path attack**: secretly sitting between two parties and reading or changing traffic.',
            '**Brute-force**: trying every combination. **Dictionary attack**: trying common words and leaked passwords.',
            '**Insider threat**: harm from someone with legitimate access.',
            '**SQL injection**: database commands slipped into a web form. **XSS** (cross-site scripting): a malicious script injected into a site and run in visitors\' browsers.',
            '**BEC** (business email compromise): a hijacked or spoofed executive or supplier email asking for payment. **Supply chain / pipeline attack**: compromising a vendor or software update to reach its customers.',
          ],
        },
        {
          title: 'Vulnerabilities',
          list: [
            '**Non-compliant systems** (not meeting policy), **unpatched systems**, **unprotected systems** (no antivirus or firewall), **EOL** systems, and **BYOD** devices the company doesn\'t fully control.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.5-a', type: 'single',
          stem: 'The finance team gets an email that appears to come from the CEO, asking for an urgent wire transfer to a new supplier account. What is this?',
          options: ['Business email compromise', 'Dumpster diving', 'An evil twin', 'A DDoS attack'],
          answer: 'A',
          explanation: 'BEC uses a spoofed or hijacked executive or supplier email to trick staff into sending money.',
          whyWrong: {
            B: 'Dumpster diving means searching rubbish.',
            C: 'An evil twin is a fake access point.',
            D: 'DDoS floods a service.',
          },
        },
        {
          id: 'a2-2.5-b', type: 'single',
          stem: 'A parking ticket on a car windscreen has a QR code to "pay online", which leads to a fake payment site. What is this?',
          options: ['Vishing', 'QR code phishing', 'SQL injection', 'Shoulder surfing'],
          answer: 'B',
          explanation: 'A malicious QR code leading to a fake site is QR code phishing.',
          whyWrong: {
            A: 'Vishing uses phone calls.',
            C: 'SQL injection targets a database.',
            D: 'Shoulder surfing is watching someone.',
          },
        },
        {
          id: 'a2-2.5-c', type: 'single',
          stem: 'In a coffee shop, a laptop connects to "CoffeeShop_WiFi", but this one is run by an attacker sitting nearby. What is this?',
          options: ['A zero-day', 'Whaling', 'An evil twin', 'A dictionary attack'],
          answer: 'C',
          explanation: 'A fake access point copying a real network\'s name is an evil twin.',
          whyWrong: {
            A: 'A zero-day targets an unpatched flaw.',
            B: 'Whaling targets executives by message.',
            D: 'A dictionary attack guesses passwords.',
          },
        },
        {
          id: 'a2-2.5-d', type: 'single',
          stem: 'A caller claims to be from the bank\'s fraud team and asks the user to read out a code just sent to their phone. What is this?',
          options: ['Tailgating', 'XSS', 'Smishing', 'Vishing'],
          answer: 'D',
          explanation: 'Phishing over a voice call is vishing.',
          whyWrong: {
            A: 'Tailgating is physical.',
            B: 'XSS is a web attack.',
            C: 'Smishing uses text messages.',
          },
        },
        {
          id: 'a2-2.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each scenario to the attack or threat.',
          items: ['A web form accepts \' OR 1=1 -- and lists every customer', 'A vendor\'s software update was tampered with to include malware', 'Thousands of hijacked devices flood a website', 'An attacker tries every password in a leaked list', 'A recently fired admin deletes backups using an old account'],
          choices: ['SQL injection', 'Supply chain attack', 'DDoS', 'Dictionary attack', 'Insider threat'],
          answer: ['SQL injection', 'Supply chain attack', 'DDoS', 'Dictionary attack', 'Insider threat'],
          explanation: 'Each scenario fits one threat from the objectives.',
        },
      ],
    },

    '2.6': {
      notes: [
        {
          title: 'CompTIA\'s malware removal steps',
          list: [
            '**1. Investigate and verify** malware symptoms.',
            '**2. Quarantine** the infected system: disconnect it from the network.',
            '**3. Disable System Restore** (in Windows Home), so infected restore points aren\'t used later.',
            '**4. Remediate** the infected systems: **5. update** the anti-malware software, then **6. scan and remove**, using safe mode or a preinstallation environment if needed. **7. Reimage/reinstall** if it can\'t be cleaned.',
            '**8. Schedule scans and run updates.**',
            '**9. Enable System Restore** and create a new restore point (in Windows Home).',
            '**10. Educate the end user.**',
          ],
        },
      ],
      caveats: ['The order matters on the exam. Disabling System Restore comes before remediation, and re-enabling it comes after scans are scheduled.'],
      questions: [
        {
          id: 'a2-2.6-a', type: 'pbq', kind: 'order',
          stem: 'Put CompTIA\'s malware removal steps in order.',
          items: ['Investigate and verify malware symptoms', 'Quarantine the infected system', 'Disable System Restore in Windows Home', 'Update the anti-malware software', 'Scan and remove the malware', 'Schedule scans and run updates', 'Enable System Restore and create a restore point', 'Educate the end user'],
          explanation: 'This follows the objectives\' order (remediation covers updating, scanning and, if needed, reimaging).',
        },
        {
          id: 'a2-2.6-b', type: 'single',
          stem: 'A technician confirms a PC has malware. What should be done **NEXT**?',
          options: ['Educate the user', 'Create a restore point', 'Quarantine it by disconnecting it from the network', 'Schedule weekly scans'],
          answer: 'C',
          explanation: 'After verifying, the system is quarantined to stop the malware spreading.',
          whyWrong: {
            A: 'Education is the last step.',
            B: 'A restore point now would save the infection.',
            D: 'Scheduling comes after removal.',
          },
        },
        {
          id: 'a2-2.6-c', type: 'single',
          stem: 'Why is System Restore disabled during malware removal on Windows Home?',
          options: ['So infected restore points can\'t be used to bring the malware back', 'Because antivirus can\'t run with it on', 'To free up RAM', 'To speed up the PC'],
          answer: 'A',
          explanation: 'Restore points made while infected may contain the malware.',
          whyWrong: {
            B: 'Antivirus runs fine with it on.',
            C: 'System Restore uses disk, not RAM.',
            D: 'Speed isn\'t the reason.',
          },
        },
        {
          id: 'a2-2.6-d', type: 'single',
          stem: 'Malware keeps restarting itself and blocks the scanner in normal Windows. What should the technician try?',
          options: ['Re-enable System Restore', 'Educate the user first', 'Reconnect the PC to the network', 'Scan from safe mode or a preinstallation environment'],
          answer: 'D',
          explanation: 'Safe mode or WinPE loads fewer programs, so the malware may not run and can be removed.',
          whyWrong: {
            A: 'System Restore is re-enabled only after cleaning.',
            B: 'Education comes last.',
            C: 'Reconnecting risks spreading it.',
          },
        },
        {
          id: 'a2-2.6-e', type: 'single',
          stem: 'After several attempts, a rootkit can\'t be removed. What should be done?',
          options: ['Disable the antivirus', 'Reimage or reinstall the OS', 'Re-enable System Restore', 'Leave it, since the scanner found it'],
          answer: 'B',
          explanation: 'If a system can\'t be trusted after cleaning, reimaging is the reliable fix.',
          whyWrong: {
            A: 'Disabling protection makes it worse.',
            C: 'That step comes after the system is clean.',
            D: 'Leaving it infected isn\'t acceptable.',
          },
        },
      ],
    },

    '2.7': {
      notes: [
        {
          title: 'Hardening a workstation',
          list: [
            '**Data-at-rest encryption** (BitLocker, FileVault).',
            '**Passwords**: **length** matters most, plus **character types**, **uniqueness** (not reused) and **complexity**. **Expiration** is set by policy, though many now prefer long passwords without forced changes.',
            '**BIOS/UEFI passwords** stop people changing boot settings.',
            '**End-user best practices**: lock the screen, log off, physically secure laptops, protect **PII** and passwords, and use **password managers**.',
          ],
        },
        {
          title: 'Account management',
          list: [
            '**Restrict user permissions** and **log-in times**. **Disable the guest account**. **Lock out** after failed attempts. **Time out** to a screen lock. **Expire accounts** for contractors and temps.',
            '**Change the default administrator\'s** username and password.',
            '**Disable AutoRun** so inserted media can\'t start programs by itself. **Disable unused services**.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.7-a', type: 'single',
          stem: 'A contractor has a six-month engagement. What should be set on their account?',
          options: ['Guest access', 'A password that never expires', 'Admin rights', 'An account expiration date at the end of the contract'],
          answer: 'D',
          explanation: 'An expiry date disables the account automatically when the work ends.',
          whyWrong: {
            A: 'Guest accounts should be disabled.',
            B: 'Never-expiring credentials linger after they leave.',
            C: 'Admin rights break least privilege.',
          },
        },
        {
          id: 'a2-2.7-b', type: 'single',
          stem: 'An attacker is guessing passwords against a workstation\'s local accounts. Which setting slows this down **MOST**?',
          options: ['Turning on the screensaver', 'Account lockout after a few failed attempts', 'Restricting log-in times', 'Disabling AutoRun'],
          answer: 'B',
          explanation: 'Lockout stops repeated guessing.',
          whyWrong: {
            A: 'A screensaver doesn\'t limit guesses.',
            C: 'Log-in hours limit when, not how many times.',
            D: 'AutoRun is about removable media.',
          },
        },
        {
          id: 'a2-2.7-c', type: 'single',
          stem: 'A USB stick found in the car park launches a program as soon as it\'s plugged in. Which setting would have prevented that?',
          options: ['Turn off the firewall', 'Enable the guest account', 'Disable AutoRun/AutoPlay', 'Set a BIOS password'],
          answer: 'C',
          explanation: 'Disabling AutoRun stops media launching programs automatically.',
          whyWrong: {
            A: 'Turning off the firewall weakens security.',
            B: 'The guest account should be disabled.',
            D: 'A BIOS password protects firmware settings, not USB AutoRun.',
          },
        },
        {
          id: 'a2-2.7-d', type: 'single',
          stem: 'Which password is the strongest?',
          options: ['correct-Lantern-orbit-47-spoon', 'P@ssw0rd!', 'Summer2026', 'Admin123!'],
          answer: 'A',
          explanation: 'Length matters most. A long passphrase with mixed characters is much harder to crack.',
          whyWrong: {
            B: 'Common substitutions are in every cracking list.',
            C: 'Season and year is a common pattern.',
            D: 'Short and predictable.',
          },
        },
        {
          id: 'a2-2.7-e', type: 'pbq', kind: 'match',
          stem: 'Match each risk to the hardening step.',
          items: ['Someone boots the PC from their own USB stick', 'A user walks away from an unlocked PC', 'Attackers try the well-known admin account name', 'Users reuse passwords across sites', 'A laptop is stolen from a car'],
          choices: ['Set a BIOS/UEFI password', 'Use a timeout screen lock', 'Rename the default administrator account', 'Use a password manager', 'Encrypt data at rest'],
          answer: ['Set a BIOS/UEFI password', 'Use a timeout screen lock', 'Rename the default administrator account', 'Use a password manager', 'Encrypt data at rest'],
          explanation: 'Each step closes one gap from the hardening list.',
        },
      ],
    },

    '2.8': {
      notes: [
        {
          title: 'Securing phones and tablets',
          list: [
            '**Device encryption**: on by default when a passcode is set on modern iOS and Android.',
            '**Screen locks**: facial recognition, fingerprint, PIN, pattern, swipe (swipe gives no security).',
            '**Configuration profiles** push Wi-Fi, VPN and security settings.',
            '**Patch management**: OS and app updates.',
            '**Endpoint security software**: antivirus, anti-malware and content filtering.',
            '**Locator apps** find a lost device. **Remote wipe** erases it. **Remote backup** saves its data.',
            '**Failed log-in restrictions**: delays or wipes after too many wrong passcodes.',
          ],
        },
        {
          title: 'Policies',
          list: [
            '**MDM** enforces all of the above. **BYOD vs corporate-owned**: on BYOD, the company usually manages only a work profile. **Profile security requirements** set the minimums, like passcode length.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.8-a', type: 'single',
          stem: 'A salesperson leaves a company phone in a taxi. It holds client data. What should IT do **FIRST**?',
          options: ['Wait a week', 'Change the Wi-Fi password', 'Try to locate it, and remotely wipe it if it can\'t be recovered', 'Order a new phone'],
          answer: 'C',
          explanation: 'Locating and, if needed, wiping protects the data.',
          whyWrong: {
            A: 'Waiting leaves the data exposed.',
            B: 'The Wi-Fi password isn\'t the main risk.',
            D: 'Replacing the phone doesn\'t protect the lost data.',
          },
        },
        {
          id: 'a2-2.8-b', type: 'single',
          stem: 'Which screen lock gives no real security?',
          options: ['Fingerprint', 'Facial recognition', 'PIN', 'Swipe'],
          answer: 'D',
          explanation: 'Swipe unlocks for anyone.',
          whyWrong: {
            A: 'A fingerprint must match.',
            B: 'A face must match.',
            C: 'A PIN must be known.',
          },
        },
        {
          id: 'a2-2.8-c', type: 'single',
          stem: 'A company wants every phone to get the same Wi-Fi, VPN and passcode settings automatically. What should be used?',
          options: ['Remote wipe', 'Configuration profiles pushed through MDM', 'A locator app', 'Swipe lock'],
          answer: 'B',
          explanation: 'MDM pushes configuration profiles with these settings.',
          whyWrong: {
            A: 'Remote wipe erases devices.',
            C: 'A locator app finds devices.',
            D: 'Swipe gives no security.',
          },
        },
        {
          id: 'a2-2.8-d', type: 'single',
          stem: 'A company wants to block gambling and malware sites on its tablets, even on home Wi-Fi. Which feature fits?',
          options: ['Content filtering in the endpoint security software', 'BitLocker', 'A pattern lock', 'Turning off app updates'],
          answer: 'A',
          explanation: 'On-device content filtering works on any network.',
          whyWrong: {
            B: 'BitLocker is Windows encryption.',
            C: 'A screen lock doesn\'t filter sites.',
            D: 'Stopping updates weakens security.',
          },
        },
        {
          id: 'a2-2.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each need to the mobile security method.',
          items: ['Find a missing phone on a map', 'Protect data if the phone is stolen and taken apart', 'Close a security hole found last week', 'Stop someone guessing the passcode forever'],
          choices: ['Locator app', 'Device encryption', 'OS update', 'Failed log-in attempt restrictions'],
          answer: ['Locator app', 'Device encryption', 'OS update', 'Failed log-in attempt restrictions'],
          explanation: 'Each method is from the mobile security list.',
        },
      ],
    },

    '2.9': {
      notes: [
        {
          title: 'Physical destruction',
          list: [
            '**Drilling** holes through platters or chips, **shredding** (industrial shredders), **incineration** and **degaussing**.',
            '**Degaussing** uses a strong magnetic field and only works on magnetic media (hard drives, tapes). It does **not** erase SSDs or flash.',
          ],
        },
        {
          title: 'Reusing drives',
          list: [
            '**Erasing/wiping**: overwriting all data with tools built for it; for SSDs, the drive\'s own secure erase command.',
            '**Low-level formatting**: today means a full wipe or the manufacturer\'s zero-fill tool.',
            '**Standard formatting**: a quick format only removes the file table; data can still be recovered. Not enough for disposal.',
          ],
        },
        {
          title: 'Outsourcing and rules',
          list: [
            '**Third-party vendor**: a disposal company, which should provide a **certificate of destruction or recycling** as proof.',
            '**Regulatory and environmental requirements**: some data (health, financial) must be destroyed in specific ways, and electronics must be recycled rather than dumped.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.9-a', type: 'single',
          stem: 'A company wants to destroy old SSDs so data can never be recovered. Which method does **NOT** work?',
          options: ['Incineration', 'Shredding', 'Drilling through the memory chips', 'Degaussing'],
          answer: 'D',
          explanation: 'Degaussing affects magnetic media only; SSDs store data in flash memory.',
          whyWrong: {
            A: 'Incineration destroys them.',
            B: 'Shredding physically destroys the chips.',
            C: 'Drilling through every chip destroys the data.',
          },
        },
        {
          id: 'a2-2.9-b', type: 'single',
          stem: 'Old PCs will be donated to a school. The drives will stay in them. What should be done to the drives?',
          options: ['A quick format', 'Delete the user folders', 'Securely wipe them by overwriting or a secure erase', 'Degauss them and send them as they are'],
          answer: 'C',
          explanation: 'A full wipe removes data while leaving the drive usable.',
          whyWrong: {
            A: 'A quick format leaves the data recoverable.',
            B: 'Deleted files can be recovered.',
            D: 'Degaussing a hard drive makes it unusable.',
          },
        },
        {
          id: 'a2-2.9-c', type: 'single',
          stem: 'A hospital hires a company to destroy old hard drives. What should it get back as proof?',
          options: ['A purchase order', 'A certificate of destruction', 'An EULA', 'A restore point'],
          answer: 'B',
          explanation: 'A certificate of destruction records what was destroyed, how and when, for compliance.',
          whyWrong: {
            A: 'A purchase order shows payment, not destruction.',
            C: 'An EULA is a software licence.',
            D: 'A restore point is a Windows feature.',
          },
        },
        {
          id: 'a2-2.9-d', type: 'single',
          stem: 'Why isn\'t a standard (quick) format enough before selling a used hard drive?',
          options: ['It only removes the file table, so the data can be recovered', 'It takes too long', 'It encrypts the data', 'It damages the drive'],
          answer: 'A',
          explanation: 'Recovery tools can rebuild files after a quick format.',
          whyWrong: {
            B: 'A quick format is fast.',
            C: 'Formatting doesn\'t encrypt.',
            D: 'Formatting doesn\'t damage drives.',
          },
        },
        {
          id: 'a2-2.9-e', type: 'pbq', kind: 'match',
          stem: 'Match each situation to the best method.',
          items: ['Hard drives with top-secret data that will never be reused', 'Hard drives going to another department', 'A box of old backup tapes', 'A large batch of drives handled by an outside company'],
          choices: ['Shredding', 'Secure wipe', 'Degaussing', 'Third-party vendor with a certificate of destruction'],
          answer: ['Shredding', 'Secure wipe', 'Degaussing', 'Third-party vendor with a certificate of destruction'],
          explanation: 'Destroy what won\'t be reused, wipe what will, degauss magnetic tape, and get proof from vendors.',
        },
      ],
    },

    '2.10': {
      notes: [
        {
          title: 'Router settings',
          list: [
            '**Change default passwords** on the router\'s admin page.',
            '**Firmware updates** fix security holes.',
            '**IP filtering**: allow or block specific addresses. **Content filtering**: block categories of sites.',
            '**Physical placement**: keep the router somewhere secure so nobody can reset it or plug in.',
            '**UPnP**: lets devices open ports on the router by themselves. Turn it off unless needed; malware can use it.',
            '**Screened subnet** (formerly DMZ): a separate zone for anything that must be reachable from the internet.',
            '**Configure secure management access**: HTTPS only, and no remote admin from the internet.',
          ],
        },
        {
          title: 'Wireless and firewall',
          list: [
            '**Change the SSID** from the default (which reveals the router model). **Disabling SSID broadcast** hides the name casually, but it\'s still easy to find, so it isn\'t real security.',
            '**Encryption settings**: WPA3, or WPA2 with AES. **Guest access** on a separate network.',
            '**Firewall**: **disable unused ports** and use **port forwarding/mapping** only for services that must be reachable.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.10-a', type: 'single',
          stem: 'A user sets up a new home router. What should be changed **FIRST**?',
          options: ['The channel width', 'The DHCP lease time', 'The LED brightness', 'The default admin password'],
          answer: 'D',
          explanation: 'Default admin passwords are published online; anyone could reconfigure the router.',
          whyWrong: {
            A: 'Channel width is about performance.',
            B: 'Lease time isn\'t a security priority.',
            C: 'LEDs don\'t affect security.',
          },
        },
        {
          id: 'a2-2.10-b', type: 'single',
          stem: 'A security scan shows ports open on a home router that nobody configured, and they appeared after a smart TV was added. Which setting is **MOST** likely responsible?',
          options: ['Content filtering', 'WPA3', 'UPnP', 'IP filtering'],
          answer: 'C',
          explanation: 'UPnP lets devices open ports on the router without the owner doing anything.',
          whyWrong: {
            A: 'Content filtering blocks websites.',
            B: 'WPA3 secures Wi-Fi.',
            D: 'IP filtering blocks addresses.',
          },
        },
        {
          id: 'a2-2.10-c', type: 'single',
          stem: 'A small office hosts a web server that must be reachable from the internet. Where should it be placed?',
          options: ['In a screened subnet with port forwarding for HTTPS only', 'On the internal LAN with every port forwarded', 'Behind a disabled firewall', 'On the guest Wi-Fi'],
          answer: 'A',
          explanation: 'A screened subnet keeps public servers separate from the internal network, and only the needed port is opened.',
          whyWrong: {
            B: 'Forwarding every port exposes the LAN.',
            C: 'Disabling the firewall removes protection.',
            D: 'Guest Wi-Fi isn\'t meant for servers.',
          },
        },
        {
          id: 'a2-2.10-d', type: 'single',
          stem: 'A user hides their SSID and believes the Wi-Fi is now secure. What should the technician explain?',
          options: ['Hidden SSIDs block all attackers', 'Hidden SSIDs are easy to find; strong encryption like WPA3 is what secures it', 'It means a password isn\'t needed', 'Hiding the SSID encrypts the traffic'],
          answer: 'B',
          explanation: 'The SSID still appears in connection traffic. Encryption and a strong passphrase provide the security.',
          whyWrong: {
            A: 'Tools reveal hidden SSIDs quickly.',
            C: 'A password is still essential.',
            D: 'Hiding the name doesn\'t encrypt anything.',
          },
        },
        {
          id: 'a2-2.10-e', type: 'pbq', kind: 'match',
          stem: 'Match each risk to the SOHO setting that addresses it.',
          items: ['Visitors could reach the NAS', 'A known router flaw lets attackers in', 'The SSID reveals the router model', 'The router is in a public hallway'],
          choices: ['Separate guest access', 'Firmware update', 'Change the SSID', 'Move it to a secure location'],
          answer: ['Separate guest access', 'Firmware update', 'Change the SSID', 'Move it to a secure location'],
          explanation: 'Each setting is from the SOHO security list.',
        },
      ],
    },

    '2.11': {
      notes: [
        {
          title: 'Getting and keeping browsers safe',
          list: [
            '**Download and install** browsers only from **trusted sources** (the vendor\'s site or an app store). Installers from **untrusted sources** may be bundled with malware. Check the published **hash** if one is given.',
            '**Browser patching**: keep auto-update on; browsers are a top target.',
            '**Extensions and plug-ins**: install only from trusted stores and remove what isn\'t used. Malicious extensions can read every page.',
            '**Password managers**: the built-in one or a dedicated app, with a strong main password.',
            '**Secure connections**: the padlock means a valid certificate. Certificate warnings mean something is wrong.',
          ],
        },
        {
          title: 'Settings',
          list: [
            '**Pop-up blocker**, **ad blockers**, **proxy** and **secure DNS** (DNS over HTTPS).',
            '**Clearing browsing data** and **clearing cache**: fixes stale pages and removes traces.',
            '**Private-browsing mode**: doesn\'t save history or cookies after the window closes. It doesn\'t hide activity from the network or the sites visited.',
            '**Sign-in / browser data sync**: bookmarks and passwords follow the user. Avoid on shared PCs.',
            '**Browser feature management**: enable or disable **plug-ins**, **extensions** and **features**, often by policy.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-2.11-a', type: 'single',
          stem: 'A website shows an old version of a page even though it was updated hours ago. What should the user try **FIRST**?',
          options: ['Install a new extension', 'Disable the pop-up blocker', 'Clear the browser cache', 'Turn off secure DNS'],
          answer: 'C',
          explanation: 'Cached copies of pages cause stale content; clearing the cache fetches fresh copies.',
          whyWrong: {
            A: 'An extension won\'t fix stale pages.',
            B: 'Pop-ups aren\'t involved.',
            D: 'DNS doesn\'t control cached page content.',
          },
        },
        {
          id: 'a2-2.11-b', type: 'single',
          stem: 'A user thinks private-browsing mode stops their employer seeing which sites they visit on the office network. Is that right?',
          options: ['Yes. It hides the user\'s IP address', 'No. It only stops history and cookies being saved on the device', 'Yes. It encrypts all traffic', 'No. It deletes the user\'s bookmarks'],
          answer: 'B',
          explanation: 'Private mode is about local traces; the network and sites can still see the activity.',
          whyWrong: {
            A: 'It doesn\'t hide the IP address.',
            C: 'It doesn\'t add encryption.',
            D: 'It doesn\'t delete bookmarks.',
          },
        },
        {
          id: 'a2-2.11-c', type: 'single',
          stem: 'A browser extension called "PDF Helper Pro" from an unknown website has started injecting ads into every page. What should be done?',
          options: ['Disable the firewall', 'Turn on private browsing', 'Clear the cache only', 'Remove the extension and allow only extensions from trusted stores'],
          answer: 'D',
          explanation: 'The malicious extension must be removed, and policy should limit extensions to trusted sources.',
          whyWrong: {
            A: 'Disabling the firewall weakens security.',
            B: 'Extensions can still run in private mode.',
            C: 'Clearing the cache leaves the extension in place.',
          },
        },
        {
          id: 'a2-2.11-d', type: 'single',
          stem: 'A user downloads a browser installer from a mirror site. How can they check it hasn\'t been altered?',
          options: ['Compare its hash with the one the vendor publishes', 'Check the file size only', 'Rename the file', 'Run it in private mode'],
          answer: 'A',
          explanation: 'Any change to the file changes its hash.',
          whyWrong: {
            B: 'A tampered file can keep the same size.',
            C: 'Renaming changes nothing.',
            D: 'Private mode doesn\'t verify files.',
          },
        },
        {
          id: 'a2-2.11-e', type: 'pbq', kind: 'match',
          stem: 'Match each browser need to the setting or feature.',
          items: ['Stop new windows opening with ads', 'Encrypt DNS lookups', 'Keep bookmarks the same on home and work PCs', 'Browse without saving history on a shared PC', 'Route web traffic through the company filter'],
          choices: ['Pop-up blocker', 'Secure DNS', 'Browser data sync', 'Private-browsing mode', 'Proxy'],
          answer: ['Pop-up blocker', 'Secure DNS', 'Browser data sync', 'Private-browsing mode', 'Proxy'],
          explanation: 'Each feature is from the browser security list.',
        },
      ],
    },

    // ---------- 3.0 Software Troubleshooting ----------

    '3.1': {
      notes: [
        {
          title: 'Windows symptoms and fixes',
          list: [
            '**BSOD**: note the stop code. Recent drivers or updates, failing RAM or disk. Try Safe Mode, roll back the driver, run a memory test and `sfc /scannow`.',
            '**Degraded performance**: check Task Manager for what\'s using CPU, memory or disk; disable startup apps; check for malware and free disk space.',
            '**Boot issues** and **no OS found**: boot order, a failed drive, or damaged boot files. Use Startup Repair from the Windows Recovery Environment.',
            '**Frequent shutdowns**: overheating or power problems; check Event Viewer.',
            '**Services not starting**: check the service\'s startup type, the account it runs as, and services it depends on.',
            '**Applications crashing**: update or repair the app, check Event Viewer\'s Application log, and reinstall if needed.',
            '**Low memory warnings**: close apps, increase the page file, or add RAM.',
            '**USB controller resource warnings**: too many devices on one controller; move some to ports on a different controller or use a powered hub.',
            '**System instability**: random freezes and errors; test RAM and the disk, and check drivers.',
            '**Slow profile load**: a large roaming profile, network problems reaching the profile server, or a corrupt profile.',
            '**Time drift**: the clock is wrong. Check the time sync service and the CMOS battery. Kerberos sign-in fails if the clock is off by more than five minutes.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-3.1-a', type: 'single',
          stem: 'A PC started getting blue screens right after a new network driver was installed. What should the technician do **FIRST**?',
          options: ['Boot into Safe Mode and roll back the driver', 'Replace the motherboard', 'Replace the RAM', 'Reinstall Windows'],
          answer: 'A',
          explanation: 'The timing points to the new driver. Rolling it back is quick and least disruptive.',
          whyWrong: {
            B: 'Hardware replacement isn\'t justified yet.',
            C: 'Nothing points to RAM.',
            D: 'Reinstalling is a last resort.',
          },
        },
        {
          id: 'a2-3.1-b', type: 'single',
          stem: 'A user\'s USB headset and webcam stop working when an external drive is plugged into the same front-panel ports, and Windows warns about USB controller resources. What should be done?',
          options: ['Replace the headset', 'Increase the page file', 'Disable Windows Update', 'Move some devices to ports on a different USB controller'],
          answer: 'D',
          explanation: 'The controller has run out of resources; spreading devices across controllers fixes it.',
          whyWrong: {
            A: 'The headset works on its own.',
            B: 'The page file is about memory.',
            C: 'Updates aren\'t involved.',
          },
        },
        {
          id: 'a2-3.1-c', type: 'single',
          stem: 'A domain user\'s PC keeps failing sign-in with errors about the time. Other PCs are fine. What should be checked?',
          options: ['The printer queue', 'The PC\'s clock, time sync service and CMOS battery', 'The user\'s home folder', 'The screen resolution'],
          answer: 'B',
          explanation: 'Kerberos needs clocks within five minutes of the domain controller.',
          whyWrong: {
            A: 'Printing isn\'t related.',
            C: 'The home folder doesn\'t affect sign-in time checks.',
            D: 'Display settings aren\'t related.',
          },
        },
        {
          id: 'a2-3.1-d', type: 'single',
          stem: 'A PC shows "No operating system found" after a power cut. The drive appears in the firmware. What should the technician try?',
          options: ['Clear the browser cache', 'Replace the monitor', 'Startup Repair from the Windows Recovery Environment', 'Run gpupdate'],
          answer: 'C',
          explanation: 'The drive is detected, so the boot files are the likely problem. Startup Repair can fix them.',
          whyWrong: {
            A: 'The browser isn\'t involved.',
            B: 'The display works.',
            D: 'Group Policy can\'t run without Windows loading.',
          },
        },
        {
          id: 'a2-3.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each Windows symptom to the first tool to check.',
          items: ['A service fails to start after a reboot', 'The PC is slow and the disk shows 100% use', 'An app crashes on launch with no message', 'Sign-in takes five minutes for one roaming user'],
          choices: ['Services console (startup type and dependencies)', 'Task Manager', 'Event Viewer Application log', 'The user\'s profile and its network path'],
          answer: ['Services console (startup type and dependencies)', 'Task Manager', 'Event Viewer Application log', 'The user\'s profile and its network path'],
          explanation: 'Each symptom has a natural first place to look.',
        },
        {
          id: 'a2-3.1-f', type: 'single',
          stem: 'A PC with 4 GB of RAM shows low memory warnings whenever the user has a browser and a spreadsheet open. Task Manager shows memory at 97%. What is the **BEST** long-term fix?',
          options: ['Turn off the page file', 'Run Disk Cleanup', 'Add more RAM', 'Roll back the display driver'],
          answer: 'C',
          explanation: 'The PC is simply running out of memory for normal work; more RAM fixes that for good.',
          whyWrong: {
            A: 'Turning off the page file makes low memory worse.',
            B: 'Disk Cleanup frees disk space, not memory.',
            D: 'Nothing points to the display driver.',
          },
        },
      ],
    },

    '3.2': {
      notes: [
        {
          title: 'App problems',
          list: [
            '**Fails to launch**, **fails to close/crashes** or is **slow to respond**: force close it, clear its cache, update it, restart the device, then reinstall.',
            '**Fails to update** or **fails to install**: check storage space, the network, OS compatibility and the app store account.',
            '**OS fails to update**: needs free storage, enough battery (often 50% or charging) and Wi-Fi.',
          ],
        },
        {
          title: 'Device problems',
          list: [
            '**Battery life issues**: check which apps use the most battery, lower brightness, and check battery health.',
            '**Random reboots**: a failing battery, overheating, or a bad app or update.',
            '**Connectivity issues**: for **Bluetooth**, **Wi-Fi** and **NFC**, toggle the radio, forget and re-pair or rejoin, check airplane mode, and reset network settings.',
            '**Screen does not autorotate**: rotation lock is on, or the app only supports one orientation.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-3.2-a', type: 'single',
          stem: 'An iPhone won\'t install an OS update and says there isn\'t enough space. What should be done?',
          options: ['Turn on rotation lock', 'Pair a Bluetooth device', 'Turn off Wi-Fi', 'Free up storage by removing unused apps or media'],
          answer: 'D',
          explanation: 'OS updates need free space to download and install.',
          whyWrong: {
            A: 'Rotation lock has nothing to do with updates.',
            B: 'Bluetooth doesn\'t affect storage.',
            C: 'Updates usually need Wi-Fi.',
          },
        },
        {
          id: 'a2-3.2-b', type: 'single',
          stem: 'A tablet\'s screen won\'t rotate in any app. What should be checked **FIRST**?',
          options: ['Whether rotation lock is on', 'The app store account', 'Whether the battery is swollen', 'The NFC setting'],
          answer: 'A',
          explanation: 'Rotation lock stops the screen rotating everywhere.',
          whyWrong: {
            B: 'The account isn\'t related.',
            C: 'A swollen battery doesn\'t stop rotation.',
            D: 'NFC isn\'t related.',
          },
        },
        {
          id: 'a2-3.2-c', type: 'single',
          stem: 'A phone\'s banking app freezes on its splash screen. Restarting the phone didn\'t help. What should be tried next?',
          options: ['Turn off NFC', 'Replace the screen', 'Clear the app\'s cache or update it, then reinstall if needed', 'Factory reset the phone'],
          answer: 'C',
          explanation: 'App-level fixes come before resetting the whole device.',
          whyWrong: {
            A: 'NFC isn\'t related.',
            B: 'The screen works.',
            D: 'A factory reset is a last resort.',
          },
        },
        {
          id: 'a2-3.2-d', type: 'single',
          stem: 'A phone won\'t connect to a car\'s Bluetooth it used to pair with. What should be tried **FIRST**?',
          options: ['Factory reset the phone', 'Forget the car on the phone and pair again', 'Install a new launcher app', 'Replace the battery'],
          answer: 'B',
          explanation: 'Re-pairing clears a bad saved pairing.',
          whyWrong: {
            A: 'A factory reset is far more than needed.',
            C: 'A launcher doesn\'t affect Bluetooth.',
            D: 'The battery doesn\'t affect pairing.',
          },
        },
        {
          id: 'a2-3.2-e', type: 'pbq', kind: 'match',
          stem: 'Match each mobile symptom to the first thing to check.',
          items: ['Battery dies by lunchtime since yesterday', 'Phone reboots randomly and feels hot', 'Tap-to-pay stopped working', 'An app won\'t update from the store'],
          choices: ['Battery usage by app', 'Battery health and overheating', 'Whether NFC is on', 'Free storage and the store account'],
          answer: ['Battery usage by app', 'Battery health and overheating', 'Whether NFC is on', 'Free storage and the store account'],
          explanation: 'Start with the most likely and least disruptive check for each.',
        },
      ],
    },

    '3.3': {
      notes: [
        {
          title: 'Security concerns',
          list: [
            '**Unofficial app stores** and sideloaded apps skip store review.',
            '**Developer mode** and **root access / jailbreak** remove the OS\'s protections. Many companies block such devices through MDM.',
            '**Unauthorized or malicious apps**, including **application spoofing**: fake apps copying a real brand\'s name and icon.',
          ],
        },
        {
          title: 'Symptoms',
          list: [
            '**High network traffic** and **data-usage limit notifications** without the user doing more: an app sending data out.',
            '**Degraded response time**: malware using resources.',
            '**Limited or no internet connectivity**: malicious VPN or proxy profiles, or changed DNS settings.',
            '**High number of ads**: adware.',
            '**Fake security warnings** pushing the user to install something, **unexpected application behaviour**, and **leaked personal files or data**.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-3.3-a', type: 'single',
          stem: 'A user installed a "free" version of a paid game from a website instead of the app store. Since then the phone shows full-screen ads and hits its data cap. What is the **MOST** likely cause?',
          options: ['Rotation lock', 'A failing battery', 'A weak Wi-Fi signal', 'A malicious app installed from an unofficial source'],
          answer: 'D',
          explanation: 'Sideloaded apps from untrusted sources often carry adware or data-stealing malware.',
          whyWrong: {
            A: 'Rotation lock is a display setting.',
            B: 'A battery doesn\'t cause ads.',
            C: 'Weak Wi-Fi doesn\'t cause ads.',
          },
        },
        {
          id: 'a2-3.3-b', type: 'single',
          stem: 'MDM reports that a company phone has been jailbroken. Why is this a concern?',
          options: ['It removes the OS\'s built-in security protections', 'It speeds up updates', 'It makes the battery last longer', 'It enables encryption'],
          answer: 'A',
          explanation: 'Jailbreaking bypasses sandboxing and app restrictions, letting malware do far more.',
          whyWrong: {
            B: 'Jailbroken phones often can\'t update safely.',
            C: 'Battery life isn\'t the concern.',
            D: 'It doesn\'t add encryption.',
          },
        },
        {
          id: 'a2-3.3-c', type: 'single',
          stem: 'A user found an app in a store with their bank\'s logo but a slightly different name, and it asked for their full login. What is this?',
          options: ['A rotation issue', 'A data cap warning', 'Application spoofing', 'Developer mode'],
          answer: 'C',
          explanation: 'Fake apps copying a real brand to steal credentials are application spoofing.',
          whyWrong: {
            A: 'Rotation isn\'t related.',
            B: 'Data cap warnings are about usage.',
            D: 'Developer mode is a device setting.',
          },
        },
        {
          id: 'a2-3.3-d', type: 'single',
          stem: 'A phone shows "No internet connection" on every network. A VPN profile the user doesn\'t recognise is installed. What should be done?',
          options: ['Turn on developer mode', 'Remove the unknown VPN profile and scan the device', 'Buy a new SIM', 'Increase the data plan'],
          answer: 'B',
          explanation: 'An unknown VPN or proxy profile can redirect or block traffic and is a sign of compromise.',
          whyWrong: {
            A: 'Developer mode reduces security.',
            C: 'The SIM isn\'t the issue on Wi-Fi.',
            D: 'The data plan isn\'t the cause.',
          },
        },
        {
          id: 'a2-3.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each mobile symptom to the likely security cause.',
          items: ['A pop-up says the phone has 13 viruses and to install a cleaner now', 'Personal photos appear on a website', 'Data use triples overnight', 'Ads appear on the home screen'],
          choices: ['Fake security warning', 'Leaked personal data', 'High network traffic from a malicious app', 'Adware'],
          answer: ['Fake security warning', 'Leaked personal data', 'High network traffic from a malicious app', 'Adware'],
          explanation: 'Each symptom is from the mobile security list.',
        },
      ],
    },

    '3.4': {
      notes: [
        {
          title: 'PC symptoms',
          list: [
            '**Unable to access the network**: malware may change proxy or DNS settings or disable the network.',
            '**Desktop alerts** and **false alerts about antivirus**: fake security messages urging a purchase or download.',
            '**Altered system or personal files**: **missing or renamed files** and **inability to access files** (often ransomware).',
            '**Unwanted notifications** within the OS: websites that were allowed to send notifications, pushing scams.',
            '**OS update failures**: some malware blocks updates to stay hidden.',
          ],
        },
        {
          title: 'Browser symptoms',
          list: [
            '**Random or frequent pop-ups**: adware or a malicious extension.',
            '**Certificate warnings**: an expired or fake certificate, a wrong system clock, or an on-path attack.',
            '**Redirection**: searches or sites go somewhere else; changed DNS, a hosts file entry, or a hijacked extension.',
            '**Degraded browser performance**: too many or malicious extensions, or a cryptominer script.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-3.4-a', type: 'single',
          stem: 'Every time a user types bank.example.com, the browser shows a different site. Other PCs are fine. Which file should be checked?',
          options: ['The hosts file', 'The boot.ini file', 'The page file', 'The printer spool folder'],
          answer: 'A',
          explanation: 'A malicious entry in the hosts file can redirect a name to another address.',
          whyWrong: {
            B: 'boot.ini isn\'t used by modern Windows.',
            C: 'The page file is virtual memory.',
            D: 'The spool folder holds print jobs.',
          },
        },
        {
          id: 'a2-3.4-b', type: 'single',
          stem: 'A user\'s files have all been renamed with a strange extension and won\'t open, and a note demands payment. What should be done **FIRST**?',
          options: ['Pay the ransom', 'Email the note to all staff', 'Disconnect the PC from the network', 'Restart the PC repeatedly'],
          answer: 'C',
          explanation: 'This is ransomware. Isolating the PC stops it spreading to shares and other machines.',
          whyWrong: {
            A: 'Paying doesn\'t guarantee recovery and funds attackers.',
            B: 'Emailing the note spreads confusion; follow the incident process.',
            D: 'Restarting doesn\'t contain it.',
          },
        },
        {
          id: 'a2-3.4-c', type: 'single',
          stem: 'A user gets certificate warnings on every HTTPS site. The PC\'s date shows 2009. What is the **MOST** likely cause?',
          options: ['Every website has an expired certificate', 'The system clock is wrong, so certificates look invalid', 'The browser cache is full', 'The firewall is off'],
          answer: 'B',
          explanation: 'Certificates are checked against the current date; a wrong clock makes valid ones fail.',
          whyWrong: {
            A: 'All sites wouldn\'t fail at once.',
            C: 'The cache doesn\'t cause certificate warnings.',
            D: 'The firewall doesn\'t affect certificate checks.',
          },
        },
        {
          id: 'a2-3.4-d', type: 'single',
          stem: 'A user\'s Windows desktop keeps showing pop-up "virus alerts" from a website they visited, even with the browser closed. What is the cause?',
          options: ['Defender has found real viruses', 'The monitor is faulty', 'The PC is out of memory', 'The site was given permission to send notifications'],
          answer: 'D',
          explanation: 'Scam sites trick users into allowing notifications, then push fake alerts.',
          whyWrong: {
            A: 'Defender alerts come from Windows Security, not a website.',
            B: 'The monitor doesn\'t create alerts.',
            C: 'Memory doesn\'t cause alerts.',
          },
        },
        {
          id: 'a2-3.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each symptom to the likely cause.',
          items: ['Browser is slow and CPU spikes on one site', 'Search results go to an unknown search engine', 'Windows Update fails repeatedly with security tools disabled', 'Pop-ups appear on every site'],
          choices: ['A cryptomining script', 'A hijacked extension or settings', 'Malware blocking updates', 'Adware'],
          answer: ['A cryptomining script', 'A hijacked extension or settings', 'Malware blocking updates', 'Adware'],
          explanation: 'Each symptom is from the PC security list.',
        },
        {
          id: 'a2-3.4-f', type: 'single',
          stem: 'A user says the antivirus icon disappeared, and Windows Security shows real-time protection turned off and greyed out. Nobody in IT changed it. What should the technician suspect?',
          options: ['A low battery', 'A full browser cache', 'Malware that disabled the protection', 'A wrong screen resolution'],
          answer: 'C',
          explanation: 'Malware often turns off security tools so it can run unnoticed. Treat it as a possible infection.',
          whyWrong: {
            A: 'Battery level doesn\'t disable antivirus.',
            B: 'The cache doesn\'t affect antivirus.',
            D: 'Display settings don\'t affect protection.',
          },
        },
      ],
    },

    // ---------- 4.0 Operational Procedures ----------

    '4.1': {
      notes: [
        {
          title: 'Tickets',
          list: [
            'A good ticket records **user information**, **device information**, a **description of the issue**, a **category** and a **severity**, and its **escalation level**.',
            'Write **clear, concise** notes: the **issue description**, **progress notes** as work happens, and the **issue resolution**.',
          ],
        },
        {
          title: 'Documents',
          list: [
            '**Incident reports**: what happened, when, and what was done.',
            '**SOPs** (standard operating procedures), for example a custom software installation procedure.',
            '**New user / onboarding checklist** and **user off-boarding checklist**, so nothing is missed when people join or leave.',
            '**SLAs** (service-level agreements): agreed response and fix times, **internal** or with **external/third-party** providers.',
            '**Knowledge base articles**: written fixes others can reuse.',
          ],
        },
        {
          title: 'Asset management',
          list: [
            '**Inventory lists**, a **CMDB** (configuration management database: assets and how they relate), **asset tags and IDs**, the **procurement life cycle** (buy, deploy, maintain, retire), **warranty and licensing**, and **assigned users**.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.1-a', type: 'single',
          stem: 'An employee leaves the company. What should IT follow to make sure their accounts, devices and access are all dealt with?',
          options: ['The off-boarding checklist', 'The SLA', 'An incident report', 'The onboarding checklist'],
          answer: 'A',
          explanation: 'An off-boarding checklist covers disabling accounts, collecting devices and removing access.',
          whyWrong: {
            B: 'An SLA sets service times.',
            C: 'An incident report documents an incident.',
            D: 'Onboarding is for new starters.',
          },
        },
        {
          id: 'a2-4.1-b', type: 'single',
          stem: 'A technician fixes an unusual printer error that took two hours to solve. How should the fix be shared with the team?',
          options: ['Keep it in personal notes', 'Tell one colleague verbally', 'Write a knowledge base article', 'Add it to the CMDB as an asset'],
          answer: 'C',
          explanation: 'A KB article lets anyone find and reuse the fix.',
          whyWrong: {
            A: 'Personal notes aren\'t shared.',
            B: 'Verbal knowledge gets lost.',
            D: 'The CMDB records assets, not fixes.',
          },
        },
        {
          id: 'a2-4.1-c', type: 'single',
          stem: 'A contract says the provider must respond to critical outages within one hour. Which document is this?',
          options: ['SOP', 'AUP', 'Asset tag', 'SLA'],
          answer: 'D',
          explanation: 'Service-level agreements set response and resolution times.',
          whyWrong: {
            A: 'An SOP describes how to do a task.',
            B: 'An AUP covers acceptable use.',
            C: 'An asset tag identifies equipment.',
          },
        },
        {
          id: 'a2-4.1-d', type: 'single',
          stem: 'Which ticket note is written **BEST**?',
          options: ['"See previous ticket."', '"User reports Outlook crashes when opening attachments. Repaired Office install; tested three attachments; resolved."', '"Outlook broken again, user annoyed."', '"Fixed it."'],
          answer: 'B',
          explanation: 'It records the problem, the action and the result clearly.',
          whyWrong: {
            A: 'It doesn\'t stand on its own.',
            C: 'It\'s vague and unprofessional.',
            D: 'It gives no detail.',
          },
        },
        {
          id: 'a2-4.1-e', type: 'pbq', kind: 'match',
          stem: 'Match each item to the documentation or asset term.',
          items: ['A barcode sticker on a laptop', 'A database of assets and their relationships', 'Step-by-step instructions for installing the accounting app', 'A record of a ransomware outbreak and the response'],
          choices: ['Asset tag', 'CMDB', 'SOP', 'Incident report'],
          answer: ['Asset tag', 'CMDB', 'SOP', 'Incident report'],
          explanation: 'Each term is from the documentation list.',
        },
      ],
    },

    '4.2': {
      notes: [
        {
          title: 'Planning a change',
          list: [
            '**Documented business processes**: a **rollback plan** (how to undo it), a **backup plan**, **sandbox testing** first, and **responsible staff members**.',
            '**Request forms** record the **purpose** of the change, its **scope**, **date and time**, **affected systems and impact**, and a **risk analysis** with a **risk level**.',
            '**Change types**: **standard** (pre-approved, routine, low risk), **normal** (goes through the change board), **emergency** (urgent, approved quickly, documented afterwards).',
            '**Change freeze**: no changes during critical periods. **Maintenance windows**: agreed times when changes are allowed.',
          ],
        },
        {
          title: 'Carrying it out',
          list: [
            '**Change board approvals**, then **implementation**, **peer review**, and **end-user acceptance** that it works for the people affected.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.2-a', type: 'single',
          stem: 'A firewall update will be applied on Saturday night. What must be ready in case it causes problems?',
          options: ['A knowledge base article', 'An AUP', 'A new SLA', 'A rollback plan'],
          answer: 'D',
          explanation: 'A rollback plan explains how to undo the change quickly.',
          whyWrong: {
            A: 'A KB article shares fixes; it isn\'t an undo plan.',
            B: 'An AUP covers acceptable use.',
            C: 'An SLA sets service times.',
          },
        },
        {
          id: 'a2-4.2-b', type: 'single',
          stem: 'A critical vulnerability is being exploited right now, and a patch must go on immediately. Which change type is this?',
          options: ['Change freeze', 'Emergency', 'Normal', 'Standard'],
          answer: 'B',
          explanation: 'Emergency changes are approved quickly and documented afterwards.',
          whyWrong: {
            A: 'A freeze stops changes.',
            C: 'Normal changes wait for the board.',
            D: 'Standard changes are routine and pre-approved.',
          },
        },
        {
          id: 'a2-4.2-c', type: 'single',
          stem: 'A retailer bans all non-emergency IT changes from late November to early January. What is this?',
          options: ['A change freeze', 'A maintenance window', 'Sandbox testing', 'Peer review'],
          answer: 'A',
          explanation: 'A change freeze blocks changes during critical business periods.',
          whyWrong: {
            B: 'A maintenance window is when changes are allowed.',
            C: 'Sandbox testing tries changes safely.',
            D: 'Peer review checks work.',
          },
        },
        {
          id: 'a2-4.2-d', type: 'single',
          stem: 'Before deploying a new Group Policy to 500 PCs, a technician applies it to a few test machines first. What is this?',
          options: ['End-user acceptance', 'A change freeze', 'Sandbox testing', 'A rollback'],
          answer: 'C',
          explanation: 'Testing in an isolated or limited environment first finds problems early.',
          whyWrong: {
            A: 'End-user acceptance comes after implementation.',
            B: 'A freeze prevents changes.',
            D: 'A rollback undoes a change.',
          },
        },
        {
          id: 'a2-4.2-e', type: 'pbq', kind: 'order',
          stem: 'Put these change management steps in order.',
          items: ['Submit a request form with purpose, scope and risk', 'Test the change in a sandbox', 'Get change board approval', 'Implement during the maintenance window', 'Peer review the result', 'Confirm end-user acceptance'],
          explanation: 'Request, test, approve, implement, review, then confirm with users.',
        },
      ],
    },

    '4.3': {
      notes: [
        {
          title: 'Backup types',
          list: [
            '**Full**: everything. Slowest to back up, simplest to restore.',
            '**Incremental**: only what changed since the **last backup of any kind**. Fast to back up; a restore needs the full plus **every** incremental since.',
            '**Differential**: everything changed since the **last full**. Grows each day; a restore needs the full plus **only the latest** differential.',
            '**Synthetic full**: a new full built on the backup server from the last full and the incrementals, without reading the source again.',
          ],
        },
        {
          title: 'Recovery and testing',
          list: [
            '**In-place/overwrite**: restore over the original. **Alternative location**: restore elsewhere, to compare or avoid overwriting.',
            '**Backup testing**: restore regularly to prove backups work; set a **frequency**.',
          ],
        },
        {
          title: 'Rotation schemes',
          list: [
            '**Onsite vs offsite**: onsite is quick to restore; offsite survives fire or theft.',
            '**Grandfather-father-son (GFS)**: daily (son), weekly (father) and monthly (grandfather) sets, kept for different lengths of time.',
            '**3-2-1 rule**: 3 copies of the data, on 2 different types of media, with 1 offsite.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.3-a', type: 'single',
          stem: 'A full backup runs on Sunday, and differentials run Monday to Saturday. The server fails on Thursday. Which backups are needed to restore it?',
          options: ['Sunday\'s full and Wednesday\'s differential', 'Sunday\'s full and every differential', 'Only Wednesday\'s differential', 'Monday\'s to Wednesday\'s differentials'],
          answer: 'A',
          explanation: 'Each differential contains everything since the last full, so only the latest one is needed.',
          whyWrong: {
            B: 'The earlier differentials are already included in Wednesday\'s.',
            C: 'A differential needs the full to build on.',
            D: 'Without the full, the restore is incomplete.',
          },
        },
        {
          id: 'a2-4.3-b', type: 'single',
          stem: 'Which statement follows the 3-2-1 backup rule?',
          options: ['Three backups a day, two days a week, one month kept', 'Three servers, two sites, one cloud provider', 'Three full backups, two incrementals, one differential', 'Three copies, on two types of media, one of them offsite'],
          answer: 'D',
          explanation: '3-2-1 means three copies, two media types, one offsite.',
          whyWrong: {
            A: 'That\'s a schedule, not 3-2-1.',
            B: 'That isn\'t the rule.',
            C: 'That mixes backup types.',
          },
        },
        {
          id: 'a2-4.3-c', type: 'single',
          stem: 'A user wants yesterday\'s version of a spreadsheet but doesn\'t want to lose today\'s. How should it be restored?',
          options: ['Run a new full backup', 'Restore to an alternative location', 'Delete today\'s copy first', 'Restore in place, overwriting it'],
          answer: 'B',
          explanation: 'Restoring elsewhere keeps both versions.',
          whyWrong: {
            A: 'A new backup doesn\'t bring back the old version.',
            C: 'Deleting loses today\'s work.',
            D: 'Overwriting loses today\'s version.',
          },
        },
        {
          id: 'a2-4.3-d', type: 'single',
          stem: 'A company has run backups nightly for two years but never restored from them. What is the risk?',
          options: ['The licences will expire', 'Backups will fill the network', 'The backups may not actually work when needed', 'There is no risk'],
          answer: 'C',
          explanation: 'Untested backups may be incomplete or corrupt. Regular restore tests prove they work.',
          whyWrong: {
            A: 'Licensing isn\'t the issue.',
            B: 'That\'s not the main risk.',
            D: 'Untested backups are a real risk.',
          },
        },
        {
          id: 'a2-4.3-e', type: 'pbq', kind: 'match',
          stem: 'Match each backup term to its description.',
          items: ['Everything changed since the last backup of any kind', 'Everything changed since the last full', 'A full assembled from earlier backups on the backup server', 'Daily, weekly and monthly sets kept for different periods'],
          choices: ['Incremental', 'Differential', 'Synthetic full', 'Grandfather-father-son'],
          answer: ['Incremental', 'Differential', 'Synthetic full', 'Grandfather-father-son'],
          explanation: 'These are the backup and rotation terms in the objectives.',
        },
      ],
    },

    '4.4': {
      notes: [
        {
          title: 'Protecting equipment',
          list: [
            '**ESD straps** and **ESD mats** keep you and the part at the same potential so static doesn\'t jump.',
            '**Antistatic bags** for storing and moving parts. **Proper component handling and storage**: hold cards by the edges, not the contacts.',
            '**Cable management**: tidy cables prevent trips and keep airflow clear.',
          ],
        },
        {
          title: 'Protecting people',
          list: [
            '**Electrical safety**: **equipment grounding**, and **disconnect power before repairing a PC**. Don\'t open power supplies or CRT monitors; they hold dangerous charges.',
            '**Lifting techniques**: lift with the legs, keep the back straight, and get help with heavy items.',
            '**Fire safety**: use a Class C (US) or CO2 extinguisher on electrical fires, never water.',
            '**Safety goggles** when cutting or near chemicals; an **air filter mask** for dust and toner.',
            '**Compliance with government regulations**: follow local workplace safety rules (OSHA in the US, for example).',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.4-a', type: 'single',
          stem: 'A technician is about to install RAM in a desktop. What should be done to prevent static damage?',
          options: ['Wear an ESD strap attached to the case or a grounded mat', 'Wear rubber gloves only', 'Keep the PC plugged in and switched on', 'Work on a carpeted floor'],
          answer: 'A',
          explanation: 'An ESD strap keeps the technician at the same potential as the PC.',
          whyWrong: {
            B: 'Gloves alone don\'t equalise charge.',
            C: 'The PC must be off and unplugged.',
            D: 'Carpet builds up static.',
          },
        },
        {
          id: 'a2-4.4-b', type: 'single',
          stem: 'A small fire starts in a server\'s power supply. Which extinguisher should be used?',
          options: ['Water', 'Foam (Class B only)', 'A wet towel', 'CO2 (Class C electrical)'],
          answer: 'D',
          explanation: 'CO2 doesn\'t conduct electricity and leaves no residue.',
          whyWrong: {
            A: 'Water conducts electricity.',
            B: 'Foam isn\'t suited to live electrical fires.',
            C: 'A wet towel risks electric shock.',
          },
        },
        {
          id: 'a2-4.4-c', type: 'single',
          stem: 'A technician needs to move a 30 kg UPS. What is the safest approach?',
          options: ['Lift it alone by bending at the waist', 'Get help or a cart, and lift with the legs', 'Drag it by its power cord', 'Lift quickly to reduce strain'],
          answer: 'B',
          explanation: 'Heavy items should be moved with help or equipment, using the legs.',
          whyWrong: {
            A: 'Bending at the waist strains the back.',
            C: 'Pulling the cord damages it and is unsafe.',
            D: 'Fast lifting increases injury risk.',
          },
        },
        {
          id: 'a2-4.4-d', type: 'single',
          stem: 'A technician is cleaning toner out of a printer. What protective equipment should they wear?',
          options: ['An ESD strap only', 'Hearing protection', 'An air filter mask', 'Nothing'],
          answer: 'C',
          explanation: 'Toner particles are very fine and shouldn\'t be breathed in.',
          whyWrong: {
            A: 'ESD straps protect parts, not lungs.',
            B: 'Toner isn\'t loud.',
            D: 'Toner dust is a breathing hazard.',
          },
        },
        {
          id: 'a2-4.4-e', type: 'pbq', kind: 'match',
          stem: 'Match each task to the safety measure.',
          items: ['Storing a spare graphics card', 'Cutting cable ties near your face', 'Replacing a PC\'s motherboard', 'Running cables across a walkway'],
          choices: ['Antistatic bag', 'Safety goggles', 'Disconnect power and use an ESD strap', 'Cable management'],
          answer: ['Antistatic bag', 'Safety goggles', 'Disconnect power and use an ESD strap', 'Cable management'],
          explanation: 'Each measure is from the safety list.',
        },
      ],
    },

    '4.5': {
      notes: [
        {
          title: 'Handling and disposal',
          list: [
            'An **MSDS** (material safety data sheet; now usually called an SDS) explains how to handle, store and dispose of a product safely.',
            '**Batteries**: recycle them; never put lithium batteries in general rubbish.',
            '**Toner**: return or recycle cartridges; don\'t burn them.',
            '**Other devices and assets**: use certified e-waste recyclers.',
          ],
        },
        {
          title: 'The room',
          list: [
            '**Temperature**, **humidity** and **ventilation**: too dry increases static, too humid causes condensation and corrosion. Keep equipment where air can flow.',
            '**Location / equipment placement**: away from heat, water and direct sunlight.',
            '**Dust cleanup** with **compressed air or vacuums** made for electronics.',
          ],
        },
        {
          title: 'Power problems',
          list: [
            '**Surges**: brief high voltage. **Brownouts**: voltage dips. **Blackouts**: total loss.',
            '**Surge suppressor**: protects against spikes only.',
            '**UPS** (uninterruptible power supply): a battery that keeps equipment running through brownouts and blackouts long enough to shut down safely, and usually includes surge protection.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.5-a', type: 'single',
          stem: 'A server must keep running through short power cuts and shut down cleanly in longer ones. What should be installed?',
          options: ['A power strip', 'A surge suppressor', 'A higher-wattage PSU', 'A UPS'],
          answer: 'D',
          explanation: 'A UPS supplies battery power during outages.',
          whyWrong: {
            A: 'A power strip offers no protection.',
            B: 'A surge suppressor doesn\'t supply power in a blackout.',
            C: 'A bigger PSU still needs mains power.',
          },
        },
        {
          id: 'a2-4.5-b', type: 'single',
          stem: 'A technician needs to know how to clean up a spilled cleaning chemical. Where should they look?',
          options: ['The product\'s MSDS', 'The SLA', 'The EULA', 'The AUP'],
          answer: 'A',
          explanation: 'The MSDS describes safe handling, spills and disposal.',
          whyWrong: {
            B: 'An SLA covers service times.',
            C: 'A EULA is a software licence.',
            D: 'An AUP covers acceptable use.',
          },
        },
        {
          id: 'a2-4.5-c', type: 'single',
          stem: 'A server room\'s air is very dry in winter, and technicians keep getting static shocks. What should be adjusted?',
          options: ['Open the windows', 'Raise the humidity', 'Lower the humidity further', 'Raise the temperature to 35°C'],
          answer: 'B',
          explanation: 'Dry air allows static to build; moderate humidity reduces it.',
          whyWrong: {
            A: 'Open windows let in dust and moisture.',
            C: 'Drier air makes static worse.',
            D: 'High heat harms equipment.',
          },
        },
        {
          id: 'a2-4.5-d', type: 'single',
          stem: 'An office has a box of old laptop batteries. How should they be disposed of?',
          options: ['By burning them', 'In the general rubbish', 'Through a battery recycling programme', 'By puncturing them first'],
          answer: 'C',
          explanation: 'Lithium batteries must be recycled; they are a fire and environmental hazard.',
          whyWrong: {
            A: 'Burning is dangerous and toxic.',
            B: 'They can start fires in rubbish trucks.',
            D: 'Puncturing can cause a fire.',
          },
        },
        {
          id: 'a2-4.5-e', type: 'pbq', kind: 'match',
          stem: 'Match each power event to the description.',
          items: ['A brief spike in voltage', 'A temporary dip in voltage', 'A complete loss of power', 'Protects only against spikes'],
          choices: ['Surge', 'Brownout', 'Blackout', 'Surge suppressor'],
          answer: ['Surge', 'Brownout', 'Blackout', 'Surge suppressor'],
          explanation: 'These are the power terms in the objectives.',
        },
      ],
    },

    '4.6': {
      notes: [
        {
          title: 'Incident response',
          list: [
            '**Chain of custody**: a record of everyone who handled the evidence and when, so it holds up later.',
            '**Inform management and law enforcement** as needed.',
            '**Copy of drive**: work on a forensic copy, not the original, to preserve data integrity.',
            '**Incident documentation**: what was found and done.',
            '**Order of volatility**: collect the most short-lived data first: CPU registers and cache, then RAM, then temporary files and swap, then disk, then logs and backups.',
          ],
        },
        {
          title: 'Licensing',
          list: [
            '**Valid licences** for all software. **DRM** (digital rights management) enforces them technically. A **EULA** is the agreement accepted at install.',
            '**Perpetual** licences are paid once; **subscriptions** are paid over time.',
            '**Personal-use** licences often forbid business use; a **corporate-use** licence is needed at work.',
            '**Open-source** licences allow use and changes under their terms.',
          ],
        },
        {
          title: 'Data and policies',
          list: [
            '**Regulated data**: **credit card payment information** (PCI DSS), **government-issued personal information**, **PII**, **healthcare data**, and **data retention requirements**.',
            '**NDA / MNDA**: agreements to keep information confidential (mutual when both sides share).',
            '**AUP** (acceptable use policy): what users may and may not do with company systems.',
            '**Splash screens**: a sign-in banner reminding users of monitoring and policy, which supports compliance.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.6-a', type: 'single',
          stem: 'A technician finds illegal content on a work laptop while fixing it. What should they do?',
          options: ['Delete the files', 'Stop, don\'t alter anything, and report it to management following policy', 'Copy the files to a USB stick to show a colleague', 'Return the laptop to the user'],
          answer: 'B',
          explanation: 'The evidence must be preserved and reported through the proper channels.',
          whyWrong: {
            A: 'Deleting destroys evidence.',
            C: 'Copying it around breaks the chain of custody.',
            D: 'Returning it lets evidence be destroyed.',
          },
        },
        {
          id: 'a2-4.6-b', type: 'single',
          stem: 'During an investigation, which should be collected **FIRST**?',
          options: ['Contents of RAM', 'Files on the hard drive', 'Archived backups', 'Printed reports'],
          answer: 'A',
          explanation: 'RAM is lost at power-off, so it comes before disk and backups in the order of volatility.',
          whyWrong: {
            B: 'Disk data lasts longer than RAM.',
            C: 'Backups are the least volatile.',
            D: 'Paper doesn\'t change.',
          },
        },
        {
          id: 'a2-4.6-c', type: 'single',
          stem: 'An employee installs a "free for personal use" app on their work PC. What is the issue?',
          options: ['It has a perpetual licence', 'It needs DRM', 'It\'s open source', 'The licence doesn\'t allow business use'],
          answer: 'D',
          explanation: 'Personal-use licences usually forbid commercial use; the company needs a corporate licence.',
          whyWrong: {
            A: 'The licence type is personal use.',
            B: 'DRM isn\'t the issue.',
            C: 'The scenario doesn\'t say it\'s open source.',
          },
        },
        {
          id: 'a2-4.6-d', type: 'single',
          stem: 'A company that takes card payments must protect cardholder data. Which category of regulated data is this?',
          options: ['Healthcare data', 'Public data', 'Credit card payment information', 'Open-source data'],
          answer: 'C',
          explanation: 'Card data is regulated (by PCI DSS).',
          whyWrong: {
            A: 'Healthcare data is medical.',
            B: 'Card data is not public.',
            D: 'Open source refers to software licences.',
          },
        },
        {
          id: 'a2-4.6-e', type: 'pbq', kind: 'match',
          stem: 'Match each item to the term.',
          items: ['A record of who handled a seized drive and when', 'A sign-in banner stating systems are monitored', 'Rules on what staff may do with company systems', 'An agreement not to share a partner\'s secrets'],
          choices: ['Chain of custody', 'Splash screen', 'AUP', 'NDA'],
          answer: ['Chain of custody', 'Splash screen', 'AUP', 'NDA'],
          explanation: 'Each term is from the policy and incident response list.',
        },
      ],
    },

    '4.7': {
      notes: [
        {
          title: 'How to come across',
          list: [
            '**Professional appearance**: match the attire to the setting, **formal** or **business casual**.',
            '**Proper language**: avoid jargon, acronyms and slang with non-technical users.',
            '**Positive attitude** and confidence. **Actively listen** without interrupting. Be **culturally sensitive** and use proper titles where appropriate.',
            '**Be on time**; if late, contact the customer.',
            '**Avoid distractions**: personal calls, texting, social media and personal interruptions.',
          ],
        },
        {
          title: 'Difficult situations',
          list: [
            'Don\'t argue or get defensive. Don\'t dismiss the issue. Don\'t be judgmental.',
            '**Clarify**: ask open-ended questions to narrow the problem, restate it, and confirm you understood.',
            'Use discretion; don\'t talk about other customers\' problems.',
            '**Set and meet expectations**: give a timeline and status updates, offer **repair or replacement options**, provide **documentation** of the work, and **follow up** later to check the user is satisfied.',
            '**Handle confidential materials** properly: don\'t read documents on a desk, printer or screen that aren\'t yours to read.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.7-a', type: 'single',
          stem: 'A user is angry that their laptop has failed twice this month and starts shouting. What should the technician do?',
          options: ['Walk away until the user calms down', 'Stay calm, listen, acknowledge the frustration and focus on fixing it', 'Argue that it\'s not their fault', 'Tell the user they must have broken it'],
          answer: 'B',
          explanation: 'Listening without arguing or judging calms the situation and moves toward a fix.',
          whyWrong: {
            A: 'Walking away dismisses the user.',
            C: 'Being defensive escalates it.',
            D: 'Being judgmental makes it worse.',
          },
        },
        {
          id: 'a2-4.7-b', type: 'single',
          stem: 'A technician will be 20 minutes late for an on-site appointment. What should they do?',
          options: ['Arrive late without mentioning it', 'Cancel without notice', 'Send someone else without telling the customer', 'Contact the customer before the appointment time to let them know'],
          answer: 'D',
          explanation: 'If you\'ll be late, tell the customer.',
          whyWrong: {
            A: 'Ignoring it is unprofessional.',
            B: 'Cancelling without notice is worse.',
            C: 'The customer should know who\'s coming.',
          },
        },
        {
          id: 'a2-4.7-c', type: 'single',
          stem: 'A user says "the internet is broken". Which question helps narrow the problem **BEST**?',
          options: ['"What happens when you try to open a website?"', '"Did you break it?"', '"Is it plugged in, yes or no?"', '"Have you tried turning it off?"'],
          answer: 'A',
          explanation: 'An open-ended question gets the user to describe what they see.',
          whyWrong: {
            B: 'It\'s accusatory.',
            C: 'A yes/no question gives little information.',
            D: 'It jumps to a fix before understanding the problem.',
          },
        },
        {
          id: 'a2-4.7-d', type: 'single',
          stem: 'While fixing a printer in the HR office, a technician notices salary documents in the output tray. What should they do?',
          options: ['Read them to check the print quality', 'Take them back to the IT office', 'Leave them alone and not read them', 'Mention the salaries to colleagues'],
          answer: 'C',
          explanation: 'Confidential materials should be left untouched and unread.',
          whyWrong: {
            A: 'A test page checks quality.',
            B: 'Removing them isn\'t the technician\'s job.',
            D: 'Sharing them breaches confidentiality.',
          },
        },
        {
          id: 'a2-4.7-e', type: 'pbq', kind: 'order',
          stem: 'Put these customer service steps in order for a repair visit.',
          items: ['Arrive on time in appropriate attire', 'Listen to the user describe the problem without interrupting', 'Restate the issue to confirm understanding', 'Set expectations for the timeline and options', 'Document the work done', 'Follow up later to confirm satisfaction'],
          explanation: 'Arrive, listen, confirm, set expectations, document, then follow up.',
        },
      ],
    },

    '4.8': {
      notes: [
        {
          title: 'Script file types',
          list: [
            '**.bat**: Windows batch files (cmd). **.ps1**: PowerShell. **.vbs**: VBScript (legacy Windows scripting).',
            '**.sh**: shell scripts on Linux and macOS. **.js**: JavaScript. **.py**: Python.',
          ],
        },
        {
          title: 'What scripts are for',
          list: [
            '**Basic automation**, **restarting machines**, **remapping network drives**, **installing applications**, **automated backups**, **gathering information or data**, and **initiating updates**.',
          ],
        },
        {
          title: 'Risks',
          list: [
            '**Unintentionally introducing malware**: running scripts from untrusted sources.',
            '**Inadvertently changing system settings**: test scripts before running them widely.',
            '**Browser or system crashes from mishandling resources**: a loop that never ends or uses up memory.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.8-a', type: 'single',
          stem: 'An admin wants a script to remap network drives on Windows 11 using the modern built-in scripting language. Which file type should they create?',
          options: ['.py', '.vbs', '.sh', '.ps1'],
          answer: 'D',
          explanation: 'PowerShell (.ps1) is Windows\' modern scripting language.',
          whyWrong: {
            A: 'Python isn\'t installed on Windows by default.',
            B: 'VBScript is legacy and being removed from Windows.',
            C: '.sh is for Linux and macOS shells.',
          },
        },
        {
          id: 'a2-4.8-b', type: 'single',
          stem: 'A technician runs a cleanup script copied from a forum on 50 PCs, and it turns off the firewall on all of them. Which risk does this show?',
          options: ['Restarting machines', 'Automated backups', 'Inadvertently changing system settings', 'Gathering data'],
          answer: 'C',
          explanation: 'Untested scripts can change settings nobody intended.',
          whyWrong: {
            A: 'That\'s a use case, not a risk.',
            B: 'That\'s a use case.',
            D: 'That\'s a use case.',
          },
        },
        {
          id: 'a2-4.8-c', type: 'single',
          stem: 'A Linux admin wants a script that runs nightly to back up a folder. Which file type fits?',
          options: ['.vbs', '.sh', '.ps1', '.bat'],
          answer: 'B',
          explanation: 'Shell scripts (.sh) run natively on Linux.',
          whyWrong: {
            A: 'VBScript is Windows-only.',
            C: 'PowerShell is mainly Windows (though it can be installed on Linux).',
            D: 'Batch files are for Windows cmd.',
          },
        },
        {
          id: 'a2-4.8-d', type: 'single',
          stem: 'A script meant to gather disk sizes runs a loop that never ends and the PC becomes unresponsive. What is the risk shown?',
          options: ['Crashes from mishandling resources', 'Initiating updates', 'Remapping drives', 'Introducing malware'],
          answer: 'A',
          explanation: 'Runaway loops use up CPU and memory and can freeze the system.',
          whyWrong: {
            B: 'That\'s a use case.',
            C: 'That\'s a use case.',
            D: 'The script isn\'t malicious.',
          },
        },
        {
          id: 'a2-4.8-e', type: 'pbq', kind: 'match',
          stem: 'Match each file extension to its scripting language.',
          items: ['.bat', '.ps1', '.vbs', '.sh', '.py'],
          choices: ['Windows batch (cmd)', 'PowerShell', 'VBScript', 'Unix shell', 'Python'],
          answer: ['Windows batch (cmd)', 'PowerShell', 'VBScript', 'Unix shell', 'Python'],
          explanation: 'These are the script types in the objectives.',
        },
      ],
    },

    '4.9': {
      notes: [
        {
          title: 'Methods and tools',
          list: [
            '**RDP**: full Windows desktop, TCP 3389. Don\'t expose it directly to the internet; put it behind a VPN or gateway.',
            '**VPN**: an encrypted tunnel into the network.',
            '**VNC**: screen sharing that works across operating systems (port 5900). Some versions send traffic unencrypted, so tunnel it.',
            '**SSH**: encrypted command line (port 22), mainly for Linux and network devices.',
            '**RMM** (remote monitoring and management): tools managed service providers use to monitor, patch and control many clients\' machines.',
            '**SPICE**: a remote display protocol for virtual machines (used with KVM/QEMU).',
            '**WinRM** (Windows Remote Management): runs PowerShell commands on remote Windows machines (5985 HTTP, 5986 HTTPS).',
            '**Third-party tools**: **screen-sharing software**, **videoconferencing software**, **file transfer software** and **desktop management software**.',
          ],
        },
        {
          title: 'Security',
          list: [
            'Each method needs strong authentication (ideally MFA), encryption, limited exposure to the internet, and logging. Remote access tools are a favourite of scammers, so users should only accept sessions they expect.',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.9-a', type: 'single',
          stem: 'An admin needs to run a PowerShell command on 30 Windows servers without signing in to each desktop. Which technology fits?',
          options: ['WinRM', 'SPICE', 'VNC', 'Videoconferencing'],
          answer: 'A',
          explanation: 'WinRM runs PowerShell commands on remote Windows machines.',
          whyWrong: {
            B: 'SPICE is for viewing VM displays.',
            C: 'VNC shares one screen at a time.',
            D: 'Videoconferencing is for meetings.',
          },
        },
        {
          id: 'a2-4.9-b', type: 'single',
          stem: 'A company\'s RDP port is open to the internet and logs show thousands of failed sign-ins. What should be done?',
          options: ['Turn off logging', 'Disable passwords', 'Change RDP to port 3390', 'Close it to the internet and require a VPN (with MFA) for remote access'],
          answer: 'D',
          explanation: 'RDP shouldn\'t be exposed directly; a VPN with MFA reduces the attack surface.',
          whyWrong: {
            A: 'Logging helps detection.',
            B: 'Removing passwords makes it worse.',
            C: 'Changing the port only slows scanners slightly.',
          },
        },
        {
          id: 'a2-4.9-c', type: 'single',
          stem: 'An MSP wants to monitor, patch and remotely control 400 client PCs from one console. What should it use?',
          options: ['SSH to each PC', 'An RMM tool', 'A personal VPN', 'SPICE'],
          answer: 'B',
          explanation: 'RMM platforms are made for managing many clients\' devices.',
          whyWrong: {
            A: 'SSH to each machine doesn\'t scale.',
            C: 'A VPN gives network access only.',
            D: 'SPICE is for VM displays.',
          },
        },
        {
          id: 'a2-4.9-d', type: 'single',
          stem: 'An admin needs encrypted command-line access to a Linux server. Which method is used?',
          options: ['Telnet', 'RDP', 'SSH', 'VNC without a tunnel'],
          answer: 'C',
          explanation: 'SSH gives an encrypted command line.',
          whyWrong: {
            A: 'Telnet is unencrypted.',
            B: 'RDP is for Windows desktops.',
            D: 'Untunnelled VNC may not be encrypted and gives a desktop, not a command line.',
          },
        },
        {
          id: 'a2-4.9-e', type: 'pbq', kind: 'match',
          stem: 'Match each remote access need to the method.',
          items: ['View a Linux desktop from a Mac', 'Connect a home laptop securely into the office network', 'Take over a Windows 11 Pro desktop', 'See a KVM virtual machine\'s console'],
          choices: ['VNC', 'VPN', 'RDP', 'SPICE'],
          answer: ['VNC', 'VPN', 'RDP', 'SPICE'],
          explanation: 'Each method is from the remote access list.',
        },
      ],
    },

    '4.10': {
      notes: [
        {
          title: 'Using AI at work',
          list: [
            '**Application integration**: AI assistants built into email, office apps, browsers and help desk tools.',
            '**Policy**: what counts as **appropriate use**, and avoiding **plagiarism** by passing off AI output as your own work where that isn\'t allowed.',
          ],
        },
        {
          title: 'Limitations',
          list: [
            '**Bias**: outputs reflect biases in the training data.',
            '**Hallucinations**: confident answers that are simply wrong or made up.',
            '**Accuracy**: check facts, commands and code before using them.',
          ],
        },
        {
          title: 'Private vs public AI',
          list: [
            '**Public** AI tools may store or learn from what\'s entered. **Private** (enterprise) tools keep data within the company\'s agreement.',
            'Think about **data security** (who can see it), the **data source** (where answers come from) and **data privacy** (never paste customer data, passwords or confidential files into a public tool).',
          ],
        },
      ],
      questions: [
        {
          id: 'a2-4.10-a', type: 'single',
          stem: 'A technician asks an AI chatbot for a command, and it gives a PowerShell cmdlet that doesn\'t exist. What is this called?',
          options: ['Plagiarism', 'Bias', 'A hallucination', 'Application integration'],
          answer: 'C',
          explanation: 'A confident but invented answer is a hallucination.',
          whyWrong: {
            A: 'Plagiarism is about passing off work.',
            B: 'Bias is a skew in outputs, not an invented fact.',
            D: 'Integration is about where AI is built in.',
          },
        },
        {
          id: 'a2-4.10-b', type: 'single',
          stem: 'An employee wants to paste a customer database into a free public AI tool to summarise it. What is the main concern?',
          options: ['The tool will be too slow', 'Data privacy: the tool may store or use the customer data', 'The tool needs a GPU', 'The summary will be too short'],
          answer: 'B',
          explanation: 'Confidential and personal data shouldn\'t go into public AI tools.',
          whyWrong: {
            A: 'Speed isn\'t the concern.',
            C: 'Hardware isn\'t the concern.',
            D: 'Length isn\'t the concern.',
          },
        },
        {
          id: 'a2-4.10-c', type: 'single',
          stem: 'A company wants staff to use AI for drafting emails but not for anything involving customer data. Where should this be written?',
          options: ['An MSDS', 'A rollback plan', 'A CMDB', 'An AI acceptable use policy'],
          answer: 'D',
          explanation: 'A policy defines appropriate use of AI tools.',
          whyWrong: {
            A: 'An MSDS covers chemicals.',
            B: 'A rollback plan undoes changes.',
            C: 'A CMDB tracks assets.',
          },
        },
        {
          id: 'a2-4.10-d', type: 'single',
          stem: 'An AI hiring tool rates applicants from certain backgrounds lower for no job-related reason. Which limitation is this?',
          options: ['Bias', 'Hallucination', 'Accuracy of dates', 'Integration'],
          answer: 'A',
          explanation: 'Unfair skew from training data is bias.',
          whyWrong: {
            B: 'Hallucination is invented content.',
            C: 'That\'s about factual errors.',
            D: 'Integration is about where AI is used.',
          },
        },
        {
          id: 'a2-4.10-e', type: 'pbq', kind: 'match',
          stem: 'Match each AI concern to the term.',
          items: ['Submitting an AI-written essay as your own', 'The AI invents a source that doesn\'t exist', 'Using an enterprise AI tool that keeps data inside the company', 'Checking AI output against documentation before using it'],
          choices: ['Plagiarism', 'Hallucination', 'Private AI', 'Checking accuracy'],
          answer: ['Plagiarism', 'Hallucination', 'Private AI', 'Checking accuracy'],
          explanation: 'Each term is from the AI concepts list.',
        },
      ],
    },
  },
});
