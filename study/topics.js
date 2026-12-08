// study/topics.js
// The topic list shown in the sidebar, in order, plus the place topic data files register themselves.
//
// Each entry:
//   id     the topic's id. It is also the data file's name (study/data/<id>.js) and the page link (study.html#<id>).
//   name   what the sidebar and the window title show.
//   ready  true once study/data/<id>.js exists. Topics without it show as "Coming soon".
window.STUDY_TOPICS = [
  { id: 'osi-model', name: 'OSI Model', ready: true },
  { id: 'tcp-ip-model', name: 'TCP/IP Model', ready: true },
  { id: 'encapsulation', name: 'Encapsulation & PDUs', ready: true },
  { id: 'ethernet', name: 'Ethernet' },
  { id: 'wi-fi', name: 'Wi-Fi' },
  { id: 'mac-address', name: 'MAC Address' },
  { id: 'switch', name: 'Switch' },
  { id: 'ip-address', name: 'IP Address' },
  { id: 'static-ip', name: 'Static IP' },
  { id: 'dhcp', name: 'DHCP' },
  { id: 'router', name: 'Router' },
  { id: 'default-gateway', name: 'Default Gateway' },
  { id: 'routes', name: 'Routes' },
  { id: 'static-routing', name: 'Static Routing' },
  { id: 'ospf', name: 'OSPF' },
  { id: 'bgp', name: 'BGP' },
  { id: 'ping', name: 'Ping' },
  { id: 'icmp', name: 'ICMP' },
  { id: 'arp', name: 'ARP' },
  { id: 'tcp', name: 'TCP' },
  { id: 'udp', name: 'UDP' },
  { id: 'ports', name: 'Ports' },
  { id: 'firewall', name: 'Firewall', ready: true },
  { id: 'dns', name: 'DNS' },
  { id: 'http', name: 'HTTP' },
  { id: 'https', name: 'HTTPS' },
  { id: 'tls-ssl', name: 'TLS/SSL' },
  { id: 'vpn', name: 'VPN' },
  { id: 'load-balancer', name: 'Load Balancer' },
];

// Topic data files call StudyData.add({ id: '...', ... }) when they load.
// The page loads a topic's file the first time it's opened (see loadTopic in app.js).
window.STUDY_DATA = {};
window.StudyData = {
  add(topic) {
    window.STUDY_DATA[topic.id] = topic;
  },
};
