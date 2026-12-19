/*
 * Foundations Ch 6 — Computer Networks and the Internet
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Note: classful/classless IPv4 addressing, well-known port numbers and circuit vs packet switching are
 * not covered in this chapter of the textbook; the few questions on them say so in the explanations.
 */
QuizBank.register({
  id: "f6",
  title: "Foundations Ch 6 — Computer Networks and the Internet",
  pdfOffset: 142,
  questions: [
    // ---------------- 6.1 Introduction ----------------
    {
      id: "F6-01",
      section: "6.1 Introduction",
      q: "According to the textbook, which of the following are the most important criteria that a network must meet?",
      options: [
        { t: "Performance", c: true, p: 144,
          e: "Correct. Performance (measured e.g. by transit time and response time) is one of the three most important criteria." },
        { t: "Reliability", c: true, p: 144,
          e: "Correct. Reliability is measured by the frequency of failure, the time to recover from a failure and robustness in a catastrophe." },
        { t: "Security", c: true, p: 144,
          e: "Correct. Security (protecting data from unauthorized access, damage and change, plus recovery policies) is the third criterion." },
        { t: "Physical topology", c: false, p: 145,
          e: "Incorrect. Topology is a physical-structure attribute of a network (6.1.2), not one of the network criteria." },
        { t: "Transit time", c: false, p: 144,
          e: "Incorrect. Transit time is one way of measuring performance, not a separate criterion." }
      ]
    },
    {
      id: "F6-02",
      section: "6.1 Introduction",
      q: "Which of the following statements about types of connection are true?",
      options: [
        { t: "A point-to-point connection provides a dedicated link whose entire capacity is reserved for the two devices.", c: true, p: 144,
          e: "Correct. This is the textbook's definition of a point-to-point connection." },
        { t: "A multipoint connection is also called a multidrop connection.", c: true, p: 144,
          e: "Correct. In a multipoint (multidrop) connection more than two specific devices share a single link." },
        { t: "In a multipoint connection, the capacity of the channel is shared either spatially or temporally.", c: true, p: 144,
          e: "Correct. Because several devices share one link, its capacity is shared in space or in time." },
        { t: "A bus topology connects every pair of devices with a dedicated point-to-point link.", c: false, p: 145,
          e: "Incorrect. A bus uses one multipoint link (the backbone cable); dedicated links between every pair describe a mesh." },
        { t: "A link can never connect more than two devices.", c: false, p: 144,
          e: "Incorrect. In a multipoint connection more than two devices share a single link." }
      ]
    },
    {
      id: "F6-03",
      section: "6.1 Introduction",
      q: "In which of the following physical topologies does each device use **dedicated point-to-point** link(s)?",
      options: [
        { t: "Mesh", c: true, p: 145,
          e: "Correct. In a mesh, every device has a dedicated point-to-point link to every other device." },
        { t: "Star", c: true, p: 145,
          e: "Correct. In a star, each device has a dedicated point-to-point link only to the central hub." },
        { t: "Bus", c: false, p: 145,
          e: "Incorrect. A bus uses a single multipoint link (the backbone); nodes attach via drop lines and taps." },
        { t: "Ring", c: true, p: 145,
          e: "Correct. In a ring, each device has a dedicated point-to-point connection with only the two devices on either side of it." },
        { t: "None of the above", c: false, p: 145,
          e: "Incorrect. Mesh, star and ring all use dedicated point-to-point links." }
      ]
    },
    {
      id: "F6-04",
      section: "6.1 Introduction",
      q: "A fully connected mesh network has 8 devices. Which of the following statements are true?",
      options: [
        { t: "28 links are needed.", c: true, p: 145,
          e: "Correct. Every pair needs one dedicated link: n(n−1)/2 = 8×7/2 = 28 (the formula itself is not written in the textbook)." },
        { t: "Each device needs 7 input/output ports.", c: true, p: 145,
          e: "Correct. Each device links to the other n−1 = 7 devices." },
        { t: "The network needs 56 input/output ports in total.", c: true, p: 146,
          e: "Correct. 8 devices × 7 ports = 56 = 2 × 28 links (each link uses two ports). Cabling and port count are the mesh's main disadvantages." },
        { t: "64 links are needed.", c: false, p: 145,
          e: "Incorrect. 8² = 64 counts a link from each device to itself and counts each link twice; the answer is 28." },
        { t: "If one link fails, the entire network is incapacitated.", c: false, p: 145,
          e: "Incorrect. A mesh is robust: if one link becomes unusable it does not incapacitate the entire network." }
      ]
    },
    {
      id: "F6-05",
      section: "6.1 Introduction",
      q: "Which of the following statements about physical topologies are **NOT** true?",
      options: [
        { t: "In a ring, each device incorporates a repeater that regenerates bits intended for another device.", c: false, p: 145,
          e: "This statement is true (so not selected): the repeater regenerates the bits and passes them along the ring." },
        { t: "A mesh eliminates traffic problems because each connection carries its own data load.", c: false, p: 145,
          e: "This statement is true (so not selected)." },
        { t: "In a bus, a break in the bus cable still lets devices on the same side of the break communicate.", c: true, p: 146,
          e: "NOT true, so selected. A fault in the bus cable stops all transmission, even between devices on the same side of the problem." },
        { t: "A star topology is more expensive than a mesh topology.", c: true, p: 146,
          e: "NOT true, so selected. A star is less expensive than a mesh but has most of its advantages." },
        { t: "Today the most common topology in high-speed LANs is the star.", c: false, p: 146,
          e: "This statement is true (so not selected)." }
      ]
    },
    {
      id: "F6-06",
      section: "6.1 Introduction",
      q: "A LAN has 150 stations and a small part of its cabling is damaged. Which of the following statements are true?",
      options: [
        { t: "Bus LAN with a break in the backbone cable: all 150 stations are affected.", c: true, p: 146,
          e: "Correct. A break in the bus cable stops all transmission, even between devices on the same side of the break." },
        { t: "Star LAN with a break in the cable between one station and the hub: only 1 station is affected.", c: true, p: 146,
          e: "Correct. Each station has its own dedicated link to the hub, so only that station loses its connection." },
        { t: "Single-ring LAN with a break in the ring: the whole network (150 stations) can be disabled.", c: true, p: 146,
          e: "Correct. A break in the ring (e.g. a disabled station) can disable the entire network." },
        { t: "Star LAN whose hub fails: only 1 station is affected.", c: false, p: 146,
          e: "Incorrect. The whole star depends on the hub; if the hub goes down, the whole system is dead (all 150 stations)." },
        { t: "The ring's weakness can be solved by a dual ring or a switch that closes off the break.", c: true, p: 146,
          e: "Correct. The textbook names exactly these two remedies." }
      ]
    },
    {
      id: "F6-07",
      section: "6.1 Introduction",
      q: "Four computers sit at the four corners of a square room whose side is 10 m. Ignoring drop lines and assuming straight cable runs, which of the following statements are true?",
      options: [
        { t: "A bus running along three walls needs 30 m of cable.", c: true, p: 183,
          e: "Correct. One backbone visiting all four corners along three sides: 3 × 10 = 30 m." },
        { t: "A ring running along all four walls needs 40 m of cable.", c: true, p: 183,
          e: "Correct. The ring must close the loop: 4 × 10 = 40 m." },
        { t: "A star with the hub at the centre of the room needs about 28.3 m of cable.", c: true, p: 183,
          e: "Correct. Each corner is half a diagonal from the centre: 10√2/2 ≈ 7.07 m; 4 × 7.07 ≈ 28.3 m." },
        { t: "Of these three, the star LAN needs the least cabling.", c: true, p: 183,
          e: "Correct. 28.3 m (star) < 30 m (bus) < 40 m (ring). (Textbook problem P6-5 asks this question.)" },
        { t: "The ring needs the least cabling because each computer connects only to its two neighbours.", c: false, p: 183,
          e: "Incorrect. The ring needs the most cable here (40 m)." }
      ]
    },
    {
      id: "F6-08",
      section: "6.1 Introduction",
      q: "Which of the following statements about categories of networks are true?",
      options: [
        { t: "The category of a network (LAN, MAN, WAN) is determined by its size.", c: true, p: 146,
          e: "Correct. The textbook says the category is determined by size." },
        { t: "A LAN is usually privately owned and links the devices in a single office, building or campus.", c: true, p: 146,
          e: "Correct. This is the textbook's definition of a LAN." },
        { t: "A MAN normally covers a whole continent.", c: false, p: 147,
          e: "Incorrect. A MAN normally covers a town or a city; a WAN can cover a continent or the whole world." },
        { t: "A WAN can never be as simple as a single dial-up line.", c: false, p: 147,
          e: "Incorrect. A WAN can be as simple as a dial-up line connecting a home computer to the internet (a point-to-point WAN)." },
        { t: "LANs today typically span hundreds of kilometres.", c: false, p: 146,
          e: "Incorrect. LAN size is currently limited to a few kilometres." }
      ]
    },
    {
      id: "F6-09",
      section: "6.1 Introduction",
      q: "Which of the following connections does **NOT** belong to wide area networks?",
      options: [
        { t: "WiFi", c: true, p: 146,
          e: "NOT a WAN, so selected. Wi-Fi (IEEE 802.11) is a wireless LAN covering a home or a building (not in the textbook)." },
        { t: "Point-to-point leased line", c: false, p: 148,
          e: "A WAN. The textbook says WANs are either point-to-point (a leased line, for example) or a backbone." },
        { t: "Dial-up line", c: false, p: 147,
          e: "A WAN. The textbook gives the dial-up line as an example of a point-to-point WAN." },
        { t: "Cable line (cable modem)", c: false, p: 147,
          e: "A WAN. The textbook lists a cable line as a point-to-point WAN connecting a home to an ISP (Figure 6.4)." },
        { t: "WiMAX", c: false, p: 147,
          e: "Not selected. WiMAX (IEEE 802.16) is broadband wireless access over metropolitan or wide areas, usually classed as wireless MAN/WAN, not LAN (not in the textbook)." }
      ]
    },
    {
      id: "F6-10",
      section: "6.1 Introduction",
      q: "Which of the following statements about an internet and the Internet are true?",
      options: [
        { t: "When two or more networks are connected, they form an internetwork (an internet, lowercase i).", c: true, p: 148,
          e: "Correct. A network is a group of connected devices; an internet is two or more networks that can communicate." },
        { t: "Routers are connecting devices that route packets travelling through an internet.", c: true, p: 148,
          e: "Correct. In Figure 6.5, routers connect the LANs and WANs." },
        { t: "Most end users who want an Internet connection use the services of an internet service provider (ISP).", c: true, p: 148,
          e: "Correct. Users connect to a local ISP's servers by a service contract and fee." },
        { t: "There are international, national, regional and local service providers, organized hierarchically.", c: true, p: 149,
          e: "Correct. Figure 6.6 shows the hierarchical organization of the Internet." },
        { t: "The Internet today is run by national governments.", c: false, p: 148,
          e: "Incorrect. The textbook says the Internet today is run by private companies, not the government." }
      ]
    },
    {
      id: "F6-11",
      section: "6.1 Introduction",
      q: "Which of the following statements about circuit switching and packet switching are true?",
      options: [
        { t: "In circuit switching, a dedicated path is reserved between the two ends for the whole session, as in the traditional telephone network.", c: true, p: 157,
          e: "Correct (not in the textbook). Resources along the path are reserved for the duration of the call." },
        { t: "The Internet is packet-switched: a routing decision is made for each packet at each router.", c: true, p: 157,
          e: "Correct. The textbook says each router consults its routing table and the routing decision is made at each router." },
        { t: "Packets belonging to the same message may follow different routes to the destination.", c: true, p: 157,
          e: "Correct. Like the letter re-routed via New York, a router may choose another route when a link is down or congested." },
        { t: "The source and destination IP addresses of a packet are rewritten at every router.", c: false, p: 157,
          e: "Incorrect. The source and destination addresses stay the same; only the route changes." },
        { t: "Circuit switching uses link capacity more efficiently than packet switching for bursty computer data.", c: false, p: 157,
          e: "Incorrect (not in the textbook). A reserved circuit sits idle between bursts; packet switching shares links among many flows." }
      ]
    },
    // ---------------- 6.2 TCP/IP Protocol Suite ----------------
    {
      id: "F6-12",
      section: "6.2 TCP/IP Protocol Suite",
      q: "Which of the following terms belong to the layers of the TCP/IP protocol suite as it is normally described today?",
      options: [
        { t: "Physical", c: true, p: 150,
          e: "Correct. Layer 1 of the five-layer model (Figure 6.7)." },
        { t: "Data link", c: true, p: 150,
          e: "Correct. Layer 2." },
        { t: "Network", c: true, p: 150,
          e: "Correct. Layer 3 (called 'internet' in the original four-layer suite)." },
        { t: "Transport", c: true, p: 150,
          e: "Correct. Layer 4." },
        { t: "Application", c: true, p: 150,
          e: "Correct. Layer 5. All five options are TCP/IP layers." }
      ]
    },
    {
      id: "F6-13",
      section: "6.2 TCP/IP Protocol Suite",
      q: "Which of the following statements about the TCP/IP protocol suite are true?",
      options: [
        { t: "The original TCP/IP suite had four layers: host-to-network, internet, transport and application.", c: true, p: 150,
          e: "Correct. Today it is normally considered a five-layer model." },
        { t: "Within one machine, each layer uses the services of the layer immediately below it; e.g. layer 3 uses layer 2.", c: true, p: 150,
          e: "Correct. Layer 3 uses the services of layer 2 and provides services to layer 4." },
        { t: "Routers use only the first three layers: physical, data link and network.", c: true, p: 150,
          e: "Correct. Routers do not need the transport layer, which is responsible for end-to-end delivery." },
        { t: "The five-layer TCP/IP model includes a presentation layer and a session layer.", c: false, p: 150,
          e: "Incorrect. Presentation and session are OSI-model layers (not in the textbook); TCP/IP has application, transport, network, data link, physical." },
        { t: "A router needs the transport layer to forward each packet.", c: false, p: 157,
          e: "Incorrect. Routers use only the first three layers." }
      ]
    },
    // ---------------- 6.3 Layers ----------------
    {
      id: "F6-14",
      section: "6.3 Layers",
      q: "Which of the following statements about client-server and peer-to-peer architectures are true?",
      options: [
        { t: "In client-server architecture, the server program must run all the time, while the client program runs only when needed.", c: true, p: 151,
          e: "Correct. So the server computer must be on all the time; the client computer can be on only when needed." },
        { t: "While a server process is running, many client processes can request services from it.", c: true, p: 152,
          e: "Correct. The textbook notes this explicitly." },
        { t: "The textbook describes peer-to-peer as the more common architecture.", c: false, p: 151,
          e: "Incorrect. Client-server is described as more common; peer-to-peer is 'becoming popular'." },
        { t: "A client must have its own application-layer address (such as a URL) so that servers can find it.", c: false, p: 152,
          e: "Incorrect. A client site needs no identification at the application layer because it only receives services." },
        { t: "In peer-to-peer architecture, every peer depends on one central always-on server.", c: false, p: 151,
          e: "Incorrect (P2P details not in the textbook). In P2P, peers act as both clients and servers to one another; that is the point of the design." }
      ]
    },
    {
      id: "F6-15",
      section: "6.3 Layers",
      q: "Which of the following pairings of a TCP/IP layer and the delivery it is responsible for are correct?",
      options: [
        { t: "Transport layer — process-to-process delivery of the entire message", c: true, p: 153,
          e: "Correct. The transport layer creates a logical connection between the client and server processes." },
        { t: "Network layer — node-to-node delivery of frames", c: false, p: 156,
          e: "Incorrect. The network layer does source-to-destination (host-to-host) delivery of packets; node-to-node frame delivery is the data-link layer's job." },
        { t: "Data-link layer — source-to-destination (host-to-host) delivery of a packet across multiple networks", c: false, p: 156,
          e: "Incorrect. That is the network layer." },
        { t: "Data-link layer — node-to-node (hop-to-hop) delivery of frames", c: true, p: 160,
          e: "Correct. A node can be a computer or a router." },
        { t: "Application layer — moving the individual bits of a frame to the next node", c: false, p: 161,
          e: "Incorrect. Moving individual bits is the physical layer's job." }
      ]
    },
    {
      id: "F6-16",
      section: "6.3 Layers",
      q: "Which of the following statements about addressing in the TCP/IP protocol suite are **NOT** true?",
      options: [
        { t: "No addressing is needed at the physical layer because propagation is broadcast.", c: false, p: 161,
          e: "True (so not selected). A signal is received by every device connected to the sender." },
        { t: "A client site needs no application-layer address, because it only receives services.", c: false, p: 152,
          e: "True (so not selected)." },
        { t: "Server port numbers are well-known, while client port numbers are temporary.", c: false, p: 153,
          e: "True (so not selected). Client ports are temporarily assigned by the transport layer." },
        { t: "Data-link layer addresses are universal: every data-link protocol uses the same address format and size.", c: true, p: 161,
          e: "NOT true, so selected. Unlike IP addresses, link addresses cannot be universal; each protocol may use a different format and size." },
        { t: "Routers deliver a message using the server's application-layer address (e.g. its URL).", c: true, p: 152,
          e: "NOT true, so selected. The application-layer address is not used for delivery; it only helps the client find the server's IP address via DNS." }
      ]
    },
    {
      id: "F6-17",
      section: "6.3 Layers",
      q: "According to the textbook, which of the following pairings of layer and unit of data are correct?",
      options: [
        { t: "Application layer — message", c: true, p: 162,
          e: "Correct. Processes at the application layer exchange messages." },
        { t: "Transport layer using TCP — segment", c: true, p: 162,
          e: "Correct." },
        { t: "Transport layer using UDP — user datagram", c: true, p: 162,
          e: "Correct. (With SCTP the unit is called a packet.)" },
        { t: "Network layer — datagram", c: true, p: 162,
          e: "Correct." },
        { t: "Data-link layer — frame", c: true, p: 162,
          e: "Correct. (The physical layer's unit is the bit.) All five pairings are correct." }
      ]
    },
    {
      id: "F6-18",
      section: "6.3 Layers",
      q: "Which of the following pairings of an activity and the **highest** TCP/IP layer responsible for it are correct?",
      options: [
        { t: "Sending a frame to the next node — data-link layer", c: true, p: 160,
          e: "Correct. The data-link layer is responsible for node-to-node delivery of frames." },
        { t: "Sending a packet from the source host to the destination host — network layer", c: true, p: 156,
          e: "Correct. Host-to-host delivery of individual packets is the network layer's job." },
        { t: "Delivering a long message from the source process to the destination process — transport layer", c: true, p: 153,
          e: "Correct. Process-to-process delivery of the entire message." },
        { t: "Logging in to a remote computer — transport layer", c: false, p: 168,
          e: "Incorrect. Remote login (TELNET) is a service of the application layer." },
        { t: "Choosing the next router from a routing table — data-link layer", c: false, p: 157,
          e: "Incorrect. Routing is the specific duty of the network layer; the data-link layer only finds the link address of the chosen next hop." }
      ]
    },
    {
      id: "F6-19",
      section: "6.3 Layers",
      q: "Which of the following duties are carried out by the transport layer, as described in the textbook?",
      options: [
        { t: "Multiplexing and demultiplexing", c: true, p: 154,
          e: "Correct. Using port numbers, like a concierge collecting and distributing tenants' mail." },
        { t: "Congestion control", c: true, p: 154,
          e: "Correct. If congestion is detected, the transport layer slows transmission." },
        { t: "Flow control", c: true, p: 154,
          e: "Correct. Acknowledgments let the sender check that the receiver is not overwhelmed." },
        { t: "Error control", c: true, p: 155,
          e: "Correct. Buffers, acknowledgments, sequence numbers and resending give end-to-end error control." },
        { t: "All of the above", c: true, p: 155,
          e: "Correct, because all four other options are transport-layer duties." }
      ]
    },
    {
      id: "F6-20",
      section: "6.3 Layers",
      q: "Which of the following uses UDP as the transport protocol, according to the textbook?",
      options: [
        { t: "HTTP", c: false, p: 171,
          e: "Incorrect. HTTP runs over TCP (the transport protocol is not stated in the textbook)." },
        { t: "DNS", c: true, p: 155,
          e: "Correct. The textbook gives the DNS server as an example of an application that uses UDP for fast, efficient responses." },
        { t: "SMTP", c: false, p: 164,
          e: "Incorrect. SMTP needs reliable delivery and runs over TCP (not stated in the textbook)." },
        { t: "TELNET", c: false, p: 169,
          e: "Incorrect. Figure 6.25 shows TELNET running over TCP." },
        { t: "None of the above", c: false, p: 155,
          e: "Incorrect, because DNS uses UDP." }
      ]
    },
    {
      id: "F6-21",
      section: "6.3 Layers",
      q: "Which of the following statements about UDP, TCP and SCTP are true?",
      options: [
        { t: "UDP is connectionless: each packet is an independent entity because UDP has no sequence numbers.", c: true, p: 155,
          e: "Correct. The textbook compares it to regular mail, where the post office does not keep packets in order." },
        { t: "When a UDP receiver detects a corrupted packet with the checksum, it asks the sender to resend it.", c: false, p: 155,
          e: "Incorrect. UDP silently drops the corrupted packet without warning the sender." },
        { t: "TCP is well suited to real-time audio and video because it resends lost packets.", c: false, p: 156,
          e: "Incorrect. Resending lost packets destroys synchronization, so TCP is not suitable for real-time audio/video." },
        { t: "SCTP is suitable for real-time audio/video and, like TCP, provides error and flow control.", c: true, p: 156,
          e: "Correct. SCTP combines advantages of UDP and TCP (e.g. for internet telephony and video streaming)." },
        { t: "UDP is slower than TCP because it carries more overhead.", c: false, p: 155,
          e: "Incorrect. UDP is simple, fast and efficient because it carries less overhead." }
      ]
    },
    {
      id: "F6-22",
      section: "6.3 Layers",
      q: "Which of the following protocol / well-known server port pairings are correct? (Specific port numbers are not listed in the textbook.)",
      options: [
        { t: "HTTP — port 80", c: true, p: 153,
          e: "Correct (not in the textbook). HTTPS uses 443." },
        { t: "SMTP — port 25", c: true, p: 153,
          e: "Correct (not in the textbook)." },
        { t: "DNS — port 21", c: false, p: 153,
          e: "Incorrect (not in the textbook). DNS uses port 53; port 21 is the FTP control connection (FTP data uses 20)." },
        { t: "TELNET — port 22", c: false, p: 153,
          e: "Incorrect (not in the textbook). TELNET uses port 23; port 22 is SSH." },
        { t: "POP3 — port 143", c: false, p: 153,
          e: "Incorrect (not in the textbook). POP3 uses port 110; port 143 is IMAP." }
      ]
    },
    {
      id: "F6-23",
      section: "6.3 Layers",
      q: "Which of the following statements about the network layer and IP are true?",
      options: [
        { t: "IP provides a best-effort service: it guarantees neither error-free nor in-order delivery, nor even delivery at all.", c: true, p: 159,
          e: "Correct. Like the post office's basic service." },
        { t: "An application can complement IP's unreliability by using a reliable transport protocol such as TCP.", c: true, p: 159,
          e: "Correct. Or the application can implement error control itself." },
        { t: "ICMP can report errors to the source, e.g. that a router dropped a packet because of congestion.", c: true, p: 159,
          e: "Correct. ICMP can also check the status of nodes in the internet." },
        { t: "IP itself is a unicast protocol; IGMP adds multicasting capability.", c: true, p: 159,
          e: "Correct. Unicast = one source, one destination; multicast = one source, many destinations." },
        { t: "ARP and RARP are auxiliary protocols that help IP at the network layer.", c: true, p: 159,
          e: "Correct. All five statements are true." }
      ]
    },
    {
      id: "F6-24",
      section: "6.3 Layers",
      q: "What is the binary notation of the IPv4 address 172.16.254.3?",
      options: [
        { t: "10101100 00010000 11111110 00000011", c: true, p: 158,
          e: "Correct. 172 = 128+32+8+4 = 10101100; 16 = 00010000; 254 = 11111110; 3 = 00000011." },
        { t: "10101100 00010000 11111110 00000110", c: false, p: 158,
          e: "Incorrect. 00000110 = 6, so this is 172.16.254.6." },
        { t: "10101101 00010000 11111110 00000011", c: false, p: 158,
          e: "Incorrect. 10101101 = 173, so this is 173.16.254.3." },
        { t: "10101100 00001000 11111110 00000011", c: false, p: 158,
          e: "Incorrect. 00001000 = 8, so this is 172.8.254.3." },
        { t: "10101100 00010000 11101111 00000011", c: false, p: 158,
          e: "Incorrect. 11101111 = 239, so this is 172.16.239.3." }
      ]
    },
    {
      id: "F6-25",
      section: "6.3 Layers",
      q: "Which of the following binary-to-dotted-decimal conversions of IPv4 addresses are correct?",
      options: [
        { t: "11000000 10101000 00001010 11111110 = 192.168.10.254", c: true, p: 158,
          e: "Correct. 11000000 = 192, 10101000 = 168, 00001010 = 10, 11111110 = 254." },
        { t: "01111111 00000000 00000000 00000001 = 127.0.0.1", c: true, p: 158,
          e: "Correct. 01111111 = 127." },
        { t: "10001100 01110000 00011111 10000000 = 140.112.31.1", c: false, p: 158,
          e: "Incorrect. The last byte 10000000 = 128, so the address is 140.112.31.128." },
        { t: "11100000 00000001 00000010 00000011 = 224.1.2.3", c: true, p: 158,
          e: "Correct. 11100000 = 224." },
        { t: "00001010 00011001 10101100 00001111 = 10.25.172.51", c: false, p: 158,
          e: "Incorrect. 00001111 = 15, so the address is 10.25.172.15 (the textbook's own example)." }
      ]
    },
    {
      id: "F6-26",
      section: "6.3 Layers",
      q: "Which of the following statements about address sizes are true?",
      options: [
        { t: "A 32-bit IPv4 address can define 2^32 = 4,294,967,296 different devices.", c: true, p: 159,
          e: "Correct. The textbook says 'more than 4 billion'; 2^32 = 4,294,967,296." },
        { t: "An IPv6 address is 128 bits long, giving 2^128 possible addresses.", c: true, p: 159,
          e: "Correct. IPv6 is the ultimate solution to IPv4 address depletion." },
        { t: "The IPv6 address space is 2^96 times as large as the IPv4 address space.", c: true, p: 159,
          e: "Correct. 2^128 / 2^32 = 2^(128−32) = 2^96 (not 4 times, even though 128 = 4 × 32)." },
        { t: "In dotted-decimal notation each of the four sections represents 8 bits, i.e. a value from 0 to 255.", c: true, p: 158,
          e: "Correct. 4 × 8 = 32 bits; 2^8 − 1 = 255." },
        { t: "A 48-bit Ethernet address space contains 2^48 = 281,474,976,710,656 addresses.", c: true, p: 161,
          e: "Correct. 2^48 = 281,474,976,710,656. All five statements are true." }
      ]
    },
    {
      id: "F6-27",
      section: "6.3 Layers",
      q: "Which of the following are **NOT** valid IPv4 addresses in dotted-decimal notation?",
      options: [
        { t: "192.168.1.256", c: true, p: 158,
          e: "Invalid, so selected. Each section is 8 bits, so it must be between 0 and 255; 256 needs 9 bits." },
        { t: "10.0.0.1", c: false, p: 158,
          e: "Valid (so not selected): four sections, each 0–255." },
        { t: "172.16.300.4", c: true, p: 158,
          e: "Invalid, so selected. 300 > 255." },
        { t: "8.8.8", c: true, p: 158,
          e: "Invalid, so selected. Dotted-decimal notation has four 8-bit sections (32 bits); this has only three." },
        { t: "255.255.255.255", c: false, p: 184,
          e: "Valid (so not selected): all 32 bits are 1 (textbook problem P6-9e converts it to binary)." }
      ]
    },
    {
      id: "F6-28",
      section: "6.3 Layers",
      q: "In classful IPv4 addressing (not covered in the textbook), which of the following statements are true?",
      options: [
        { t: "140.114.80.1 is a class B address.", c: true, p: 158,
          e: "Correct (not in the textbook). Class B first octets are 128–191 (leading bits 10)." },
        { t: "224.0.0.9 is a class D (multicast) address.", c: true, p: 159,
          e: "Correct (not in the textbook). Class D is 224–239 (leading bits 1110), used for multicasting." },
        { t: "191.255.0.1 is a class C address.", c: false, p: 158,
          e: "Incorrect (not in the textbook). 191 = 10111111 starts with 10, so it is class B; class C is 192–223." },
        { t: "A class C network (/24) contains 2^8 = 256 addresses.", c: true, p: 158,
          e: "Correct (not in the textbook). 32 − 24 = 8 host bits, 2^8 = 256." },
        { t: "The default mask of a class A network is 255.255.0.0.", c: false, p: 158,
          e: "Incorrect (not in the textbook). Class A uses /8, mask 255.0.0.0; 255.255.0.0 is the class B mask." }
      ]
    },
    {
      id: "F6-29",
      section: "6.3 Layers",
      q: "In classless addressing (not covered in the textbook), a host has address 200.7.64.129/26. What is the first (network) address of its block?",
      options: [
        { t: "200.7.64.0", c: false, p: 158,
          e: "Incorrect. That would be the first address of a /24 block." },
        { t: "200.7.64.64", c: false, p: 158,
          e: "Incorrect. 200.7.64.64/26 is the block 64–127, which does not contain .129." },
        { t: "200.7.64.128", c: true, p: 158,
          e: "Correct. /26 → mask 255.255.255.192; last byte 129 = 10000001 AND 11000000 = 10000000 = 128. The block has 2^6 = 64 addresses: .128 to .191." },
        { t: "200.7.64.129", c: false, p: 158,
          e: "Incorrect. That is the host's own address, not the first address of the block." },
        { t: "200.7.64.192", c: false, p: 158,
          e: "Incorrect. 200.7.64.192 starts the next /26 block (192–255)." }
      ]
    },
    {
      id: "F6-30",
      section: "6.3 Layers",
      q: "Which of the following statements about the data-link layer are true?",
      options: [
        { t: "Ethernet, the most prevalent LAN, uses a 48-bit link-layer address.", c: true, p: 161,
          e: "Correct. It is written as six two-digit hexadecimal sections, e.g. 07:01:02:11:2C:5B." },
        { t: "Data-link layer addresses are often called physical addresses or MAC addresses.", c: true, p: 161,
          e: "Correct. MAC = media access control." },
        { t: "Every device on a LAN receives a frame, but only the device that recognizes its own data-link address opens it.", c: true, p: 160,
          e: "Correct. In Figure 6.15 only R1 opens the frame sent by computer A." },
        { t: "A device can find the next hop's link address statically (a table) or dynamically (broadcasting a request containing the IP address).", c: true, p: 160,
          e: "Correct. Both methods are described in the textbook." },
        { t: "Because errors are checked at each hop, end-to-end error control at the transport layer is unnecessary.", c: false, p: 161,
          e: "Incorrect. Hop-by-hop checks do not cover errors that occur inside a router, so end-to-end error control is still needed at the transport layer." }
      ]
    },
    {
      id: "F6-31",
      section: "6.3 Layers",
      q: "Which of the following is a well-formed Ethernet address written in the textbook's hexadecimal notation?",
      options: [
        { t: "4A:30:10:21:10:1A", c: true, p: 161,
          e: "Correct. Six sections × 2 hex digits = 12 hex digits = 12 × 4 = 48 bits." },
        { t: "07:01:02:11:2C", c: false, p: 161,
          e: "Incorrect. Only five sections = 10 hex digits = 40 bits." },
        { t: "07:01:02:11:2G:5B", c: false, p: 161,
          e: "Incorrect. G is not a hexadecimal digit (0–9, A–F)." },
        { t: "4A:30:10:21:10:1A:07", c: false, p: 161,
          e: "Incorrect. Seven sections = 56 bits, not 48." },
        { t: "192.168.1.10", c: false, p: 158,
          e: "Incorrect. This is a 32-bit IPv4 address in dotted-decimal notation, a network-layer address." }
      ]
    },
    {
      id: "F6-32",
      section: "6.3 Layers",
      q: "Which of the following statements about encapsulation in the TCP/IP model are **NOT** true?",
      options: [
        { t: "Encapsulation starts at layer 5 and moves down; at each layer a header (or possibly a trailer) can be added.", c: false, p: 162,
          e: "True (so not selected)." },
        { t: "A trailer is commonly added only at layer 2 (data link).", c: false, p: 162,
          e: "True (so not selected)." },
        { t: "At the receiver, the headers and trailers are removed as the data moves up through the layers.", c: false, p: 163,
          e: "True (so not selected). This is decapsulation." },
        { t: "With UDP, a large application message is divided into several user datagrams.", c: true, p: 163,
          e: "NOT true, so selected. In UDP each message is encapsulated in one user datagram, so it must be small enough to fit; it is TCP that divides a message into several segments." },
        { t: "A network-layer datagram is always carried in exactly one data-link frame.", c: true, p: 163,
          e: "NOT true, so selected. A datagram may be split into several frames; the relationship between layers' data units is not one-to-one." }
      ]
    },
    // ---------------- 6.4 Internet Applications ----------------
    {
      id: "F6-33",
      section: "6.4 Internet Applications",
      q: "Which of the following statements about the email architecture are true?",
      options: [
        { t: "SMTP is the program that does the job of the MTA client and server.", c: true, p: 164,
          e: "Correct. MTA = message transfer agent; it carries mail from Alice to her server and between servers." },
        { t: "The MTA client is a push program, while the MAA client is a pull program.", c: true, p: 165,
          e: "Correct. The sender pushes (uploads) mail; the recipient pulls (downloads) it when ready." },
        { t: "Email is a store-and-retrieve activity: a message waits in the recipient's mailbox on the mail server.", c: true, p: 164,
          e: "Correct. Bob may check his email days later; meanwhile it stays in his mailbox." },
        { t: "In an address local-part@domain-name, the local part names the user's mailbox and the domain name comes from DNS.", c: true, p: 166,
          e: "Correct. See Figure 6.21." },
        { t: "Bob's own computer normally runs an MTA server all the time so that mail can be pushed directly to it.", c: false, p: 165,
          e: "Incorrect. That would require Bob's computer to be on all the time; instead mail waits on the server and Bob retrieves it with an MAA." }
      ]
    },
    {
      id: "F6-34",
      section: "6.4 Internet Applications",
      q: "Which of the following functions does IMAP provide that POP3 does **not**?",
      options: [
        { t: "Checking an email's header before downloading it", c: true, p: 165,
          e: "Correct. POP does not allow checking contents before downloading; IMAP does." },
        { t: "Searching the contents of email before downloading", c: true, p: 165,
          e: "Correct. An IMAP extra function." },
        { t: "Partially downloading an email", c: true, p: 165,
          e: "Correct. Useful when capacity is limited and the email is large." },
        { t: "Creating, deleting or renaming mailboxes on the mail server", c: true, p: 165,
          e: "Correct. POP does not let users organize mail or have folders on the server." },
        { t: "Sending a new message from the sender's user agent to the sender's mail server", c: false, p: 164,
          e: "Incorrect. That is done by SMTP (the MTA); POP and IMAP are only mail access protocols." }
      ]
    },
    {
      id: "F6-35",
      section: "6.4 Internet Applications",
      q: "Which of the following statements about MIME, FTP and TELNET are true?",
      options: [
        { t: "SMTP can carry only 7-bit NVT ASCII; MIME lets non-ASCII data (e.g. Chinese text, binary files) be sent through SMTP.", c: true, p: 166,
          e: "Correct. MIME transforms non-ASCII data into NVT ASCII at the sender and back at the receiver." },
        { t: "MIME is a complete email protocol that can replace SMTP.", c: false, p: 166,
          e: "Incorrect. MIME is only a supplementary extension to SMTP and cannot replace it." },
        { t: "FTP's control connection is opened and closed for each file transferred.", c: false, p: 167,
          e: "Incorrect. The control connection stays open for the whole session; it is the data connection that opens and closes for each file." },
        { t: "The TELNET client turns local characters into network virtual terminal (NVT) characters before sending them.", c: true, p: 169,
          e: "Correct. The TELNET server converts NVT back to ASCII and passes it to a pseudo-terminal driver." },
        { t: "TFTP uses two connections, one for control and one for data, just like FTP.", c: false, p: 168,
          e: "Incorrect. TFTP makes a single connection and quickly transfers a small file." }
      ]
    },
    {
      id: "F6-36",
      section: "6.4 Internet Applications",
      q: "Which of the following pairings of a scenario and the application-layer protocol used are correct?",
      options: [
        { t: "Alice's computer sends a new message to her organization's mail server — SMTP", c: true, p: 164,
          e: "Correct. The MTA client on Alice's computer uses SMTP." },
        { t: "Bob looks at message headers on the server before deciding what to download — IMAP", c: true, p: 165,
          e: "Correct. POP cannot do this; IMAP can." },
        { t: "A client finds the IP address of the server named in a URL — DNS", c: true, p: 152,
          e: "Correct. DNS servers map domain names to IP addresses." },
        { t: "A user copies a large file while commands and responses travel on a separate connection — FTP", c: true, p: 167,
          e: "Correct. FTP uses separate control and data connections." },
        { t: "A browser retrieves a hypertext web page — TELNET", c: false, p: 171,
          e: "Incorrect. Web pages are retrieved with HTTP; TELNET is for remote login." }
      ]
    },
    // ---------------- 6.5 The World Wide Web ----------------
    {
      id: "F6-37",
      section: "6.5 The World Wide Web",
      q: "Which of the following URLs correctly uses HTTP to access the file with path /user/general on the host www.hadb.com through port 8080?",
      options: [
        { t: "http://www.hadb.com:8080/user/general", c: true, p: 172,
          e: "Correct. Method://host:port/path — the optional port goes between the host and the path, separated from the host by a colon." },
        { t: "http://www.hadb.com/8080:user/general", c: false, p: 172,
          e: "Incorrect. The port must follow the host after a colon, before the path." },
        { t: "http://www.hadb.com/user/general:8080", c: false, p: 172,
          e: "Incorrect. The port is not appended after the path." },
        { t: "www.hadb.com://http:8080/user/general", c: false, p: 172,
          e: "Incorrect. The method (protocol) comes first, followed by :// and the host." },
        { t: "http:8080//www.hadb.com/user/general", c: false, p: 172,
          e: "Incorrect. The port is placed after the host, not after the method." }
      ]
    },
    {
      id: "F6-38",
      section: "6.5 The World Wide Web",
      q: "Which of the following are **active** documents?",
      options: [
        { t: "A Java applet fetched in byte-code form and run by the browser", c: true, p: 176,
          e: "Correct. An active document is run at the client site under control of the browser." },
        { t: "A JavaScript program embedded in a page and interpreted by the browser", c: true, p: 176,
          e: "Correct. JavaScript is sent as source code and run by the client." },
        { t: "A page produced by a CGI program on the server for each request", c: false, p: 175,
          e: "Incorrect. Created by the server at request time → dynamic document." },
        { t: "A PHP page whose script runs on the server to insert current prices", c: false, p: 176,
          e: "Incorrect. Server-side scripting creates a dynamic document." },
        { t: "A fixed HTML page whose contents are determined when the file is created", c: false, p: 173,
          e: "Incorrect. That is a static document." }
      ]
    },
    {
      id: "F6-39",
      section: "6.5 The World Wide Web",
      q: "Which of the following technologies are used to create **dynamic** documents (programs or scripts run by the web server), according to the textbook?",
      options: [
        { t: "Common Gateway Interface (CGI)", c: true, p: 175,
          e: "Correct. CGI is a set of standards for writing dynamic documents in languages such as C, C++ or Perl." },
        { t: "Hypertext Preprocessor (PHP)", c: true, p: 176,
          e: "Correct. A scripting technology for dynamic documents." },
        { t: "Java Server Pages (JSP)", c: true, p: 176,
          e: "Correct. Uses Java for server-side scripting." },
        { t: "Active Server Pages (ASP)", c: true, p: 176,
          e: "Correct. A Microsoft product using Visual Basic for scripting (despite 'Active' in the name, it creates dynamic documents)." },
        { t: "ColdFusion", c: true, p: 176,
          e: "Correct. It embeds SQL database queries in the HTML document. All five are dynamic-document technologies." }
      ]
    },
    {
      id: "F6-40",
      section: "6.5 The World Wide Web",
      q: "Which of the following statements about HTML and XML are true?",
      options: [
        { t: "In HTML the tags define the format; in XML the tags define the type of the data.", c: true, p: 174,
          e: "Correct. In both, the text between the tags gives the value." },
        { t: "XML tags such as <Course> are user-defined, while HTML tags such as <LI> are predefined.", c: true, p: 175,
          e: "Correct. Different XML documents can use different tags for the same type of data." },
        { t: "A web page consists of a head (containing e.g. the title) and a body (containing the text and tags).", c: true, p: 173,
          e: "Correct. See Figure 6.30." },
        { t: "A hyperlink is created with an anchor defined by the <A> and </A> tags.", c: true, p: 173,
          e: "Correct. The anchored item uses a URL to refer to another document." },
        { t: "Images are stored physically inside the HTML document as binary data.", c: false, p: 173,
          e: "Incorrect. An image is not a physical part of an HTML document; an image tag points to the image file's URL." }
      ]
    }
  ]
});
