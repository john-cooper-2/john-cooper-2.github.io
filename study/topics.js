// study/topics.js
// The units and topics shown in the sidebar, in order, plus the place topic data files register themselves.

// Units group the topics in the sidebar. Topics are numbered inside their unit, e.g. "3.4 Switch".
window.STUDY_UNITS = [
  { n: 1, name: 'Bits, Bytes & Speed' },
  { n: 2, name: 'How Data Gets Around' },
  { n: 3, name: 'Cables, Wi-Fi & Switches' },
  { n: 4, name: 'Finding Each Device' },
  { n: 5, name: 'Getting Between Networks' },
  { n: 6, name: 'Delivering the Data' },
  { n: 7, name: 'The Apps You Use' },
  { n: 8, name: 'Keeping Traffic Safe' },
  { n: 9, name: 'Fixing What Breaks' },
];

// Each topic:
//   id     the topic's id. It is also the data file's name (study/data/<id>.js) and the page link (study.html#<id>).
//   name   what the sidebar and the window title show.
//   unit   the unit it belongs to (a number from STUDY_UNITS). Its number inside the unit comes from its order here.
//   ready  true once study/data/<id>.js exists. Topics without it show as "Coming soon".
//   deep   true for the deep-dive modules (cabling and wireless, routing). Their units get a
//          "Deep Dive" badge in the sidebar, and the topic shows one in the window title.
window.STUDY_TOPICS = [
  // Unit 1: Bits, Bytes & Speed
  { id: 'bits-and-bytes', name: 'Bits & Bytes', unit: 1 },
  { id: 'binary', name: 'Binary', unit: 1 },
  { id: 'hexadecimal', name: 'Hexadecimal', unit: 1 },
  { id: 'data-units', name: 'Data Units', unit: 1 },
  { id: 'bandwidth-throughput-latency', name: 'Bandwidth, Throughput & Latency', unit: 1 },

  // Unit 2: How Data Gets Around
  { id: 'osi-model', name: 'OSI Model', unit: 2, ready: true },
  { id: 'tcp-ip-model', name: 'TCP/IP Model', unit: 2, ready: true },
  { id: 'encapsulation', name: 'Encapsulation & PDUs', unit: 2, ready: true },

  // Unit 3: Cables, Wi-Fi & Switches (the cabling and wireless deep dive, then switching)
  { id: 'copper-cabling', name: 'Copper Cabling', unit: 3, ready: true, deep: true },
  { id: 'fiber-optics', name: 'Fiber Optics', unit: 3, ready: true, deep: true },
  { id: 'transceivers', name: 'Transceivers & Ethernet Standards', unit: 3, ready: true, deep: true },
  { id: 'connectors-wiring', name: 'Connectors & Wiring Standards', unit: 3, ready: true, deep: true },
  { id: 'poe', name: 'Power over Ethernet (PoE)', unit: 3, ready: true, deep: true },
  { id: 'wifi-standards', name: '802.11 Wi-Fi Standards', unit: 3, ready: true, deep: true },
  { id: 'wireless-concepts', name: 'Wireless Concepts', unit: 3, ready: true, deep: true },
  { id: 'mac-address', name: 'MAC Address', unit: 3 },
  { id: 'switch', name: 'Switch', unit: 3 },

  // Unit 4: Finding Each Device
  { id: 'ip-address', name: 'IP Address', unit: 4 },
  { id: 'static-ip', name: 'Static IP', unit: 4 },
  { id: 'dhcp', name: 'DHCP', unit: 4 },
  { id: 'arp', name: 'ARP', unit: 4 },

  // Unit 5: Getting Between Networks (the routing deep dive)
  { id: 'router-gateway', name: 'Router & Default Gateway', unit: 5, ready: true, deep: true },
  { id: 'routing-table', name: 'Reading a Routing Table', unit: 5, ready: true, deep: true },
  { id: 'longest-prefix', name: 'Route Selection: Longest Prefix Match', unit: 5, ready: true, deep: true },
  { id: 'admin-distance', name: 'Administrative Distance & Metrics', unit: 5, ready: true, deep: true },
  { id: 'static-routes', name: 'Configuring Static Routes', unit: 5, ready: true, deep: true },
  { id: 'default-routes', name: 'Default Routes & the Gateway of Last Resort', unit: 5, ready: true, deep: true },
  { id: 'dynamic-routing', name: 'Dynamic Routing: OSPF & BGP', unit: 5, ready: true, deep: true },

  // Unit 6: Delivering the Data
  { id: 'tcp', name: 'TCP', unit: 6 },
  { id: 'udp', name: 'UDP', unit: 6 },
  { id: 'ports', name: 'Ports', unit: 6, ready: true },

  // Unit 7: The Apps You Use
  { id: 'dns', name: 'DNS', unit: 7 },
  { id: 'http', name: 'HTTP', unit: 7 },
  { id: 'https', name: 'HTTPS', unit: 7 },
  { id: 'load-balancer', name: 'Load Balancer', unit: 7 },

  // Unit 8: Keeping Traffic Safe
  { id: 'firewall', name: 'Firewall', unit: 8, ready: true },
  { id: 'tls-ssl', name: 'TLS/SSL', unit: 8 },
  { id: 'vpn', name: 'VPN', unit: 8 },

  // Unit 9: Fixing What Breaks
  { id: 'ping', name: 'Ping', unit: 9 },
  { id: 'icmp', name: 'ICMP', unit: 9 },
];

// Topic data files call StudyData.add({ id: '...', ... }) when they load.
// The page loads a topic's file the first time it's opened (see loadTopic in app.js).
window.STUDY_DATA = {};
window.StudyData = {
  add(topic) {
    window.STUDY_DATA[topic.id] = topic;
  },
};
