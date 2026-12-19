/*
 * Chapter 4 — Networking and the Internet
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch4",
  title: "Chapter 4 — Networking and the Internet",
  pdfOffset: 195, // 課本頁碼 196 = PDF 第 1 頁
  questions: [
    {
      id: "4-01",
      section: "4.1 Network Fundamentals",
      q: "Which of the following correctly match a network classification with its typical scope?",
      options: [
        { t: "PAN — short-range communication, typically less than a few meters (e.g., wireless headset to smartphone)", c: true, p: 198,
          e: "Correct. A personal area network is used for short-range communication such as a headset and a smartphone or a wireless mouse and its PC." },
        { t: "LAN — computers in a single building or building complex", c: true, p: 198,
          e: "Correct. Examples given are the computers on a university campus or in a manufacturing plant." },
        { t: "MAN — a network of intermediate size, such as one spanning a local community", c: true, p: 198,
          e: "Correct. A metropolitan area network is of intermediate size." },
        { t: "WAN — links machines over greater distances, perhaps on opposite sides of the world", c: true, p: 198,
          e: "Correct. A wide area network may connect neighboring cities or machines on opposite sides of the world." },
        { t: "SAN — a network that links orbiting satellites to ground stations", c: false, p: 198,
          e: "Incorrect (not in the textbook). The book's classifications are PAN, LAN, MAN and WAN; 'SAN' usually means storage area network, not a satellite network." }
      ]
    },
    {
      id: "4-02",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about open and closed networks are true?",
      options: [
        { t: "An open network is based on designs that are in the public domain.", c: true, p: 198,
          e: "Correct. Open network designs are freely circulated; closed networks are based on innovations owned by a particular entity." },
        { t: "A closed network is sometimes called a proprietary network.", c: true, p: 198,
          e: "Correct. 'Closed' and 'proprietary' are used interchangeably in the text." },
        { t: "The Internet is a closed system because ICANN owns its address space.", c: false, p: 199,
          e: "Incorrect. The global Internet is an open system governed by the open TCP/IP standards." },
        { t: "Anyone may use the TCP/IP standards without paying fees or signing license agreements.", c: true, p: 199,
          e: "Correct. TCP/IP is an open collection of standards free for anyone to use." },
        { t: "Open designs usually lose out to proprietary approaches because they generate no license income.", c: false, p: 199,
          e: "Incorrect. Open designs often grow in popularity until they prevail over proprietary approaches restricted by license fees and contracts." }
      ]
    },
    {
      id: "4-03",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about network topologies are true?",
      options: [
        { t: "In a bus topology, all machines are connected to a common communication line.", c: true, p: 199,
          e: "Correct. This common line is called a bus (Figure 4.1a)." },
        { t: "The bus topology was popularized in the 1990s under the Ethernet standards.", c: true, p: 199,
          e: "Correct. Ethernet popularized the bus topology; faster Ethernet can behave logically like a bus while physically wired as a star." },
        { t: "In a wireless star network, the central machine is called the router.", c: false, p: 199,
          e: "Incorrect. In wireless star networks the central machine is called the access point (AP)." },
        { t: "A network whose computers are linked to a central hub looks like a star but operates like a bus.", c: true, p: 200,
          e: "Correct. A hub is little more than a very short bus that relays every signal to all connected machines." },
        { t: "Whether a network is a bus or a star is always obvious from the physical layout of its equipment.", c: false, p: 199,
          e: "Incorrect. The distinction is whether machines communicate directly over a common bus or indirectly through a central machine, not the physical arrangement." }
      ]
    },
    {
      id: "4-04",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about CSMA/CD are true?",
      options: [
        { t: "It controls the right to transmit messages in Ethernet bus networks.", c: true, p: 200,
          e: "Correct. Carrier Sense, Multiple Access with Collision Detection is the Ethernet protocol." },
        { t: "Each message is broadcast to all the machines on the bus.", c: true, p: 200,
          e: "Correct. Every machine monitors all messages (Figure 4.2)." },
        { t: "Each machine keeps only the messages addressed to itself.", c: true, p: 200,
          e: "Correct. Machines monitor all messages but keep only their own." },
        { t: "A machine waits until the bus is silent before it begins transmitting.", c: true, p: 200,
          e: "Correct. It then keeps monitoring the bus while transmitting." },
        { t: "When a collision is detected, both machines pause for an independently random period before retrying.", c: true, p: 200,
          e: "Correct. Both machines detect the clash, wait a brief random time, and try again." }
      ]
    },
    {
      id: "4-05",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about wireless networks and CSMA/CA are true?",
      options: [
        { t: "The hidden terminal problem arises when machines can each reach the AP but cannot hear one another.", c: true, p: 201,
          e: "Correct. Signals may be blocked by objects or distance even though every machine can communicate with the AP (Figure 4.3)." },
        { t: "Collision avoidance protocols completely eliminate collisions, so retransmission is never needed.", c: false, p: 201,
          e: "Incorrect. CSMA/CA is designed to avoid collisions but may not eliminate them; collided messages must be retransmitted." },
        { t: "A machine that first finds the channel silent waits a short period and transmits only if it stays silent.", c: true, p: 202,
          e: "Correct. This gives priority to machines that have already been waiting, so 'newcomers' do not collide with them." },
        { t: "The basic silent/busy waiting scheme of CSMA/CA by itself solves the hidden terminal problem.", c: false, p: 202,
          e: "Incorrect. Any scheme based on sensing a silent or busy channel requires every station to hear all others, so it does not solve the hidden terminal problem." },
        { t: "Some WiFi networks require a machine to send a short request to the AP and wait for an acknowledgment before transmitting.", c: true, p: 202,
          e: "Correct. This request/acknowledge approach is how some WiFi networks deal with hidden terminals." }
      ]
    },
    {
      id: "4-06",
      section: "4.1 Network Fundamentals",
      q: "Many CSMA/CA protocols used in wireless networks commonly referred to as WiFi are defined within which IEEE standard?",
      options: [
        { t: "IEEE 802.3", c: false, p: 201,
          e: "Incorrect (not in the textbook). IEEE 802.3 is the wired Ethernet standard." },
        { t: "IEEE 802.11", c: true, p: 201,
          e: "Correct. The textbook states that CSMA/CA protocols are standardized within IEEE 802.11, commonly referred to as WiFi." },
        { t: "IEEE 754", c: false, p: 201,
          e: "Incorrect (not in this chapter). IEEE 754 is the floating-point number standard." },
        { t: "IEEE 1394", c: false, p: 201,
          e: "Incorrect (not in the textbook). IEEE 1394 is FireWire, a serial bus for peripherals." },
        { t: "IEEE 802.15", c: false, p: 201,
          e: "Incorrect (not in the textbook). IEEE 802.15 covers wireless personal area networks (e.g., Bluetooth-like PANs)." }
      ]
    },
    {
      id: "4-07",
      section: "4.1 Network Fundamentals",
      q: "Which of the following devices examine the destination address of each message and forward it across a connection only when it is destined for the other side (or another spoke)?",
      options: [
        { t: "Repeater", c: false, p: 202,
          e: "Incorrect. A repeater passes signals back and forth between two buses without considering their meaning." },
        { t: "Bridge", c: true, p: 202,
          e: "Correct. A bridge forwards a message only when it is destined for a computer on the other side, producing a more efficient system than a repeater." },
        { t: "Switch", c: true, p: 202,
          e: "Correct. A switch is essentially a bridge with multiple connections and relays a message only into the appropriate spoke (p.202-203)." },
        { t: "Hub", c: false, p: 200,
          e: "Incorrect. A hub relays any signal it receives back out to all connected machines." },
        { t: "None of the above", c: false, p: 202,
          e: "Incorrect. Bridges and switches both behave this way." }
      ]
    },
    {
      id: "4-08",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about combining networks are **NOT** true?",
      options: [
        { t: "Networks joined by repeaters, bridges, and switches form a single large network that uses the same protocols throughout.", c: false, p: 203,
          e: "Not selected: this statement is true. The entire system operates in the same manner as each original network." },
        { t: "Routers link networks while allowing each network to keep its own internal characteristics.", c: false, p: 203,
          e: "Not selected: this statement is true. That is what distinguishes routers from repeaters, bridges, and switches." },
        { t: "'The Internet' (uppercase I) refers to one particular worldwide internet.", c: false, p: 203,
          e: "Not selected: this statement is true. The generic term 'internet' means any network of networks." },
        { t: "A WiFi network and an Ethernet network can be merged into one bus network simply by inserting a repeater.", c: true, p: 203,
          e: "Selected (statement is NOT true). WiFi and Ethernet have incompatible characteristics, so they must be connected by routers to form an internet." },
        { t: "In residential WiFi networks, the term 'gateway' refers only to the access point and never includes the router.", c: true, p: 204,
          e: "Selected (statement is NOT true). In most residential WiFi networks, 'gateway' refers collectively to the AP and the router packaged in a single unit." }
      ]
    },
    {
      id: "4-09",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about the client/server and peer-to-peer (P2P) models are true?",
      options: [
        { t: "A server must execute continuously so that it is prepared to serve its clients at any time.", c: true, p: 205,
          e: "Correct. This contrasts with P2P processes, which usually execute on a temporary basis." },
        { t: "In the P2P model, processes provide service to and receive service from each other.", c: true, p: 205,
          e: "Correct. Peers communicate as equals (Figure 4.6b)." },
        { t: "Instant messaging and competitive interactive games are given as applications of the P2P model.", c: true, p: 205,
          e: "Correct. Both are cited as P2P applications." },
        { t: "'Peer-to-peer' is a property of the network itself, so a P2P network cannot carry client/server traffic.", c: false, p: 206,
          e: "Incorrect. P2P describes how two processes communicate, not a property of the network; a process may use P2P and later client/server over the same network." },
        { t: "The collection of peers participating in a P2P file distribution is called a swarm.", c: true, p: 205,
          e: "Correct. One peer may receive a file from another and then provide it to other peers in the swarm." }
      ]
    },
    {
      id: "4-10",
      section: "4.1 Network Fundamentals",
      q: "Which of the following statements about distributed systems are true?",
      options: [
        { t: "In cluster computing, many independent computers work closely together to provide service comparable to a much larger machine.", c: true, p: 207,
          e: "Correct. Clusters can cost less than a supercomputer while offering higher reliability and lower maintenance costs." },
        { t: "Clusters are used to provide high availability and load balancing.", c: true, p: 207,
          e: "Correct. At least one member can likely answer a request, and work can shift from overloaded to idle members." },
        { t: "Grid computing systems are more loosely coupled than clusters but still cooperate on large tasks.", c: true, p: 207,
          e: "Correct. This is the textbook's description of grid computing." },
        { t: "HTCondor and BOINC are examples of grid computing systems.", c: true, p: 207,
          e: "Correct. Both let PCs volunteer computing power to the grid when otherwise idle." },
        { t: "Amazon's Elastic Compute Cloud allows clients to rent virtual computers by the hour.", c: true, p: 207,
          e: "Correct. It is given as an example of cloud computing, where pools of shared computers are allocated to clients as needed." }
      ]
    },
    {
      id: "4-11",
      section: "4.2 The Internet",
      q: "Which of the following statements about Internet Service Providers (ISPs) are true?",
      options: [
        { t: "Tier-1 ISPs consist of very high-speed, high-capacity international WANs and are thought of as the Internet's backbone.", c: true, p: 209,
          e: "Correct. They sit at the top of the hierarchy in Figure 4.7." },
        { t: "Tier-2 ISPs tend to be more regional in scope and less potent than tier-1 ISPs.", c: true, p: 209,
          e: "Correct. The text adds that the tier-1/tier-2 distinction is often a matter of opinion." },
        { t: "An access ISP is also called a tier-3 ISP.", c: true, p: 209,
          e: "Correct. Access (tier-3) ISPs provide access to the core of the Internet." },
        { t: "Redundant pathways between routers keep most of the network connected even when important tier-1 routers fail.", c: true, p: 209,
          e: "Correct. The many possible pathways give the Internet core redundancy." },
        { t: "An access ISP is essentially an independent internet, sometimes called an intranet.", c: true, p: 209,
          e: "Correct. It is operated by a single authority that supplies Internet access to homes and businesses (p.209-210)." }
      ]
    },
    {
      id: "4-12",
      section: "4.2 The Internet",
      q: "Which of the following statements about IP addresses is **NOT** true?",
      options: [
        { t: "Originally, each IP address was a pattern of 32 bits.", c: false, p: 211,
          e: "Not selected: true. IPv4 uses 32-bit addresses." },
        { t: "Blocks of consecutively numbered IP addresses are awarded to ISPs by ICANN.", c: false, p: 211,
          e: "Not selected: true. ICANN awards address blocks, and ISPs allocate smaller blocks within their region." },
        { t: "Machines throughout the Internet are hierarchically assigned unique IP addresses.", c: false, p: 212,
          e: "Not selected: true. Addresses flow from ICANN to ISPs to client organizations." },
        { t: "The IPv6 standard uses 128-bit addresses.", c: false, p: 236,
          e: "Not selected: true. IPv6 addresses consist of 128 bits." },
        { t: "IPv6 addresses are 64 bits long, exactly double the length of IPv4 addresses.", c: true, p: 236,
          e: "Selected (statement is NOT true). IPv6 addresses are 128 bits, four times the 32-bit IPv4 length." }
      ]
    },
    {
      id: "4-13",
      section: "4.2 The Internet",
      q: "Which of the following conversions between bit patterns and dotted decimal notation are correct?",
      options: [
        { t: "0001010100011100 = 21.28", c: true, p: 212,
          e: "Correct. 00010101 = 16+4+1 = 21; 00011100 = 16+8+4 = 28." },
        { t: "000001010001001000100011 = 5.18.35", c: true, p: 212,
          e: "Correct. 00000101 = 5; 00010010 = 16+2 = 18; 00100011 = 32+2+1 = 35." },
        { t: "1000000000100000 = 128.32", c: true, p: 212,
          e: "Correct. 10000000 = 128; 00100000 = 32." },
        { t: "0011000000011000 = 48.12", c: false, p: 212,
          e: "Incorrect. 00110000 = 32+16 = 48, but 00011000 = 16+8 = 24, so the result is 48.24." },
        { t: "26.19.1 = 00011010 00010011 00000001", c: true, p: 212,
          e: "Correct. 26 = 16+8+2 → 00011010; 19 = 16+2+1 → 00010011; 1 → 00000001." }
      ]
    },
    {
      id: "4-14",
      section: "4.2 The Internet",
      q: "The address of an end system on the Internet is quoted as 134.48.4.122. Which of the following represent the same 32-bit address?",
      options: [
        { t: "0x8630047A (hexadecimal)", c: true, p: 212,
          e: "Correct. 134 = 0x86, 48 = 0x30, 4 = 0x04, 122 = 0x7A → 8630047A." },
        { t: "10000110 00110000 00000100 01111010", c: true, p: 212,
          e: "Correct. 134 = 128+4+2, 48 = 32+16, 4 = 4, 122 = 64+32+16+8+2." },
        { t: "0x863004A7 (hexadecimal)", c: false, p: 212,
          e: "Incorrect. The last byte 122 is 0x7A, not 0xA7 (0xA7 = 167)." },
        { t: "2251293818 (as one unsigned decimal integer)", c: true, p: 212,
          e: "Correct. 134×2^24 + 48×2^16 + 4×2^8 + 122 = 2,251,293,818 (= 0x8630047A)." },
        { t: "86.30.4.7A", c: false, p: 212,
          e: "Incorrect. Dotted decimal notation writes each byte in base ten, not hexadecimal; mixing hex bytes into dotted form is not a valid notation." }
      ]
    },
    {
      id: "4-15",
      section: "4.2 The Internet",
      q: "Which of the following are country-code top-level domains (TLDs)?",
      options: [
        { t: ".au", c: true, p: 213,
          e: "Correct. .au is the two-letter country-code TLD for Australia." },
        { t: ".ca", c: true, p: 213,
          e: "Correct. .ca is the country-code TLD for Canada." },
        { t: ".biz", c: false, p: 213,
          e: "Incorrect. .biz is one of the newer generic TLDs (for businesses), not a country code." },
        { t: ".museum", c: false, p: 213,
          e: "Incorrect. .museum is a newer generic TLD for museums." },
        { t: ".mil", c: false, p: 212,
          e: "Incorrect. .mil is one of the original TLDs, for the military." }
      ]
    },
    {
      id: "4-16",
      section: "4.2 The Internet",
      q: "Consider the mnemonic host name overthruster.propulsion.yoyodyne.com. Which of the following statements are true?",
      options: [
        { t: ".com is the top-level domain.", c: true, p: 213,
          e: "Correct. The suffix after the last period is the TLD." },
        { t: "propulsion is a subdomain within the domain yoyodyne.", c: true, p: 213,
          e: "Correct. The computer overthruster is in subdomain propulsion within domain yoyodyne within TLD .com." },
        { t: "Each dot marks a byte boundary of the host's IP address in dotted decimal notation.", c: false, p: 213,
          e: "Incorrect. The dotted notation of mnemonic names is unrelated to dotted decimal notation of IP addresses." },
        { t: "Hierarchical domain names are extended to the right, so overthruster is the most general part.", c: false, p: 213,
          e: "Incorrect. Domain names are extended to the left; the leftmost part (overthruster) is the most specific." },
        { t: "The domain name determines the physical location of the host, so yoyodyne.com must be a single building.", c: false, p: 212,
          e: "Incorrect. A domain is a 'region' operated by a single authority, which may not correspond to a physical area of the Internet." }
      ]
    },
    {
      id: "4-17",
      section: "4.2 The Internet",
      q: "Which of the following statements about the domain name system (DNS) are true?",
      options: [
        { t: "Messages are always transferred over the Internet by means of IP addresses, so mnemonic names must be translated first.", c: true, p: 213,
          e: "Correct. Software must convert a mnemonic address into an IP address before transmitting the message." },
        { t: "Every host must store the complete worldwide mapping of domain names to IP addresses.", c: false, p: 214,
          e: "Incorrect. A host only needs to be configured to find its local DNS server, usually provided by its access ISP." },
        { t: "Caching DNS servers can answer many common lookups without contacting the authoritative server each time.", c: true, p: 214,
          e: "Correct. Caching saves time and reduces unnecessary network traffic." },
        { t: "The hierarchical nature of DNS has helped it scale as the number of domains and hosts grew.", c: true, p: 213,
          e: "Correct. Hierarchy is cited as an important factor in DNS scalability." },
        { t: "Domains are registered with ICANN through companies called registrars.", c: true, p: 212,
          e: "Correct. Registrars are assigned this role by ICANN." }
      ]
    },
    {
      id: "4-18",
      section: "4.2 The Internet",
      q: "A host is trying to locate the unfamiliar host lectroid.propulsion.yoyodyne.com. Which name server can **authoritatively** translate this host name into an IP address?",
      options: [
        { t: "A .com name server", c: false, p: 214,
          e: "Incorrect. The .com name server only refers the query on to the yoyodyne.com name server." },
        { t: "The yoyodyne.com name server", c: false, p: 214,
          e: "Incorrect. It refers the query to the propulsion.yoyodyne.com name server." },
        { t: "The propulsion.yoyodyne.com name server", c: true, p: 214,
          e: "Correct. The lookup proceeds .com → yoyodyne.com → propulsion.yoyodyne.com, which can authoritatively translate the name." },
        { t: "The ICANN registrar that registered yoyodyne.com", c: false, p: 212,
          e: "Incorrect. Registrars register domain names; they do not answer DNS lookups." },
        { t: "The host's default gateway router", c: false, p: 204,
          e: "Incorrect. A gateway/router forwards packets; it is not the authoritative name server for the domain." }
      ]
    },
    {
      id: "4-19",
      section: "4.2 The Internet",
      q: "Which of the following protocols are correctly matched with their purpose?",
      options: [
        { t: "NNTP — used by newsreader applications to contact news servers", c: true, p: 214,
          e: "Correct. Network News Transfer Protocol." },
        { t: "FTP — listing and copying files across the network", c: true, p: 215,
          e: "Correct. File Transfer Protocol." },
        { t: "SSH — accessing another computer from a distance (successor to Telnet)", c: true, p: 215,
          e: "Correct. Telnet and later Secure Shell (SSH) are used for remote access." },
        { t: "MIME — converting non-ASCII data into SMTP-compatible form", c: true, p: 217,
          e: "Correct. SMTP was designed for ASCII text, so MIME was developed for other data." },
        { t: "SNMP — the standard protocol for transferring email between mail servers", c: false, p: 215,
          e: "Incorrect (not in the textbook). Email is transferred with SMTP; SNMP is a network-management protocol." }
      ]
    },
    {
      id: "4-20",
      section: "4.2 The Internet",
      q: "Which of the following statements about email protocols are true?",
      options: [
        { t: "SMTP defines how two computers interact when transmitting an email message from one host to another.", c: true, p: 215,
          e: "Correct. SMTP = Simple Mail Transfer Protocol." },
        { t: "With POP3, a user downloads messages to the local computer and manipulates them using local mass storage.", c: true, p: 217,
          e: "Correct. POP3 is the simpler of the two mail-access protocols." },
        { t: "IMAP is simpler than POP3.", c: false, p: 217,
          e: "Incorrect. POP3 is described as the simpler of the two." },
        { t: "With POP3, messages stay on the mail server so they can be reached from any computer.", c: false, p: 217,
          e: "Incorrect. That describes IMAP, which stores and manipulates messages on the mail server." },
        { t: "MIME is the protocol a user's mail client uses to retrieve messages from the mail server.", c: false, p: 217,
          e: "Incorrect. Retrieval uses POP3 or IMAP; MIME converts non-ASCII data into SMTP-compatible form." }
      ]
    },
    {
      id: "4-21",
      section: "4.2 The Internet",
      q: "Based on the following SMTP exchange (S = receiving server, C = sending server), which of the following statements are true?",
      code: "S: 220 mail.tardis.edu SMTP Sendmail ...\nC: HELO mail.skaro.gov\nS: 250 mail.tardis.edu Hello mail.skaro.gov\nC: MAIL From: dalek@skaro.gov\nS: 250 ... Sender ok\nC: RCPT To: doctor@tardis.edu\nS: 250 ... Recipient ok\nC: DATA\nS: 354 Enter mail, end with \".\" on a line by itself\nC: (message text)\nC: .\nS: 250 ... Message accepted for delivery\nC: QUIT\nS: 221 ... closing connection",
      options: [
        { t: "In the 220 line, the remote server announces its name and the protocol it speaks.", c: true, p: 216,
          e: "Correct. Line 1 announces the server's name, protocol, and optional version/date information." },
        { t: "The RCPT command identifies the sending user.", c: false, p: 217,
          e: "Incorrect. MAIL From identifies the sender; RCPT To announces the recipient." },
        { t: "Response code 354 indicates the server is ready to receive the body of the message.", c: true, p: 217,
          e: "Correct. 354 acknowledges DATA and tells the sender how to end the message." },
        { t: "The message body ends with a line containing only a period.", c: true, p: 216,
          e: "Correct. The 354 response says to end with '.' on a line by itself." },
        { t: "Response code 250 indicates that the previous line was rejected.", c: false, p: 216,
          e: "Incorrect. The numeric response 250 means the previous line was accepted and the exchange may continue." }
      ]
    },
    {
      id: "4-22",
      section: "4.2 The Internet",
      q: "Which of the following statements about VoIP are true?",
      options: [
        { t: "Skype is a VoIP soft phone system whose proprietary design means much of its operation is not publicly known.", c: true, p: 218,
          e: "Correct. Users must trust Skype's software without third-party verification." },
        { t: "The 4G phone network is IP-based throughout, so a 4G phone is essentially another broadband-connected Internet host.", c: true, p: 218,
          e: "Correct. Smartphones use wireless VoIP technology." },
        { t: "Embedded VoIP phones require a PC with only a speaker and microphone.", c: false, p: 218,
          e: "Incorrect. That describes soft phones; embedded VoIP phones are handsets connected directly to a TCP/IP network." },
        { t: "In its simplest form, VoIP is two processes exchanging audio data via the client/server model.", c: false, p: 217,
          e: "Incorrect. In its simplest form VoIP uses the P2P model." },
        { t: "An analog telephone adapter replaces the traditional telephone with a handset connected directly to a TCP/IP network.", c: false, p: 218,
          e: "Incorrect. An analog telephone adapter lets a user connect a traditional telephone to phone service from an access ISP; the description given is an embedded VoIP phone." }
      ]
    },
    {
      id: "4-23",
      section: "4.2 The Internet",
      q: "Which of the following statements about Internet multimedia streaming are true?",
      options: [
        { t: "N-unicast refers to a single sender involved with multiple unicasts, placing a heavy burden on the server.", c: true, p: 219,
          e: "Correct. The server must send individual messages to each client in real time." },
        { t: "Multicast relies on Internet routers to produce and forward copies of a message sent to a single address.", c: true, p: 219,
          e: "Correct. Multicast transfers the distribution problem to the routers." },
        { t: "Multicast is widely available to end users throughout the global Internet.", c: false, p: 219,
          e: "Incorrect. Multicast has been implemented in small networks but has yet to expand to end users on the global Internet." },
        { t: "Anycast lets an end user automatically connect to the closest server in a defined group, helping make CDNs practical.", c: true, p: 219,
          e: "Correct. CDNs replicate content to servers near end users, and anycast connects users to the nearest one." },
        { t: "Multicast is the most effective technique for on-demand streaming because every user pauses and rewinds independently.", c: false, p: 219,
          e: "Incorrect. For on-demand streaming, N-unicast and multicast are of little help; each stream is effectively unicast from a media server." }
      ]
    },
    {
      id: "4-24",
      section: "4.3 The World Wide Web",
      q: "In the URL http://lifeforms.com/animals/moviestars/kermit.html, which part is the directory path?",
      options: [
        { t: "http", c: false, p: 221,
          e: "Incorrect. This is the protocol used to communicate with the server." },
        { t: "lifeforms.com", c: false, p: 221,
          e: "Incorrect. This is the mnemonic name of the host holding the document." },
        { t: "animals/moviestars", c: true, p: 221,
          e: "Correct. A URL has four segments: protocol, host name, directory path, and document name (Figure 4.8)." },
        { t: "kermit.html", c: false, p: 221,
          e: "Incorrect. This is the document name." },
        { t: "animals/moviestars/kermit.html", c: false, p: 221,
          e: "Incorrect. This combines the directory path with the document name." }
      ]
    },
    {
      id: "4-25",
      section: "4.3 The World Wide Web",
      q: "Which of the following statements about the World Wide Web are true?",
      options: [
        { t: "Apache, Microsoft IIS, and Nginx are webserver software packages.", c: true, p: 221,
          e: "Correct. These are listed as common webserver software." },
        { t: "A browser resides on the user's computer and obtains and presents requested materials.", c: true, p: 220,
          e: "Correct. Chrome, Firefox, Safari, and Internet Explorer are common browsers (p.221)." },
        { t: "Hypertext documents are normally transferred between browsers and webservers using HTTP.", c: true, p: 221,
          e: "Correct. HTTP = Hypertext Transfer Protocol." },
        { t: "A URL consisting of only a protocol and host name typically returns a predetermined home page.", c: true, p: 221,
          e: "Correct. For example, http://www.google.com leads to Google's home page." },
        { t: "Many browsers assume HTTP when no protocol is given, e.g., for www.google.com.", c: true, p: 222,
          e: "Correct. Such browsers correctly retrieve the page from the 'URL' www.google.com." }
      ]
    },
    {
      id: "4-26",
      section: "4.3 The World Wide Web",
      q: "Which of the following statements about HTML are **NOT** true?",
      options: [
        { t: "HTML tags are delineated by the symbols < and >.", c: false, p: 222,
          e: "Not selected: true statement." },
        { t: "The text inside the <title> tags is the main content displayed in the body of the page.", c: true, p: 223,
          e: "Selected (statement is NOT true). The title is in the head and is for documentation; it is not part of the displayed page (though some browsers show it on the window or tab)." },
        { t: "The <p> and </p> tags surround a paragraph of text.", c: false, p: 223,
          e: "Not selected: true statement." },
        { t: "The href parameter in an anchor tag gives the image file to be displayed at that point.", c: true, p: 224,
          e: "Selected (statement is NOT true). href is the hypertext reference (URL) of a linked document; images use <img src=...> (p.225)." },
        { t: "An HTML source document consists of a head section and a body section.", c: false, p: 222,
          e: "Not selected: true statement." }
      ]
    },
    {
      id: "4-27",
      section: "4.3 The World Wide Web",
      q: "Which of the following statements about XML are true?",
      options: [
        { t: "XML is a standardized style for designing notation systems that represent data as text files.", c: true, p: 226,
          e: "Correct. Markup languages for mathematics, multimedia presentations, and music have been developed following XML." },
        { t: "XML is a simplified derivative of an older set of standards called SGML.", c: true, p: 226,
          e: "Correct. SGML = Standard Generalized Markup Language." },
        { t: "XHTML is the dialect of HTML that rigorously adheres to XML.", c: true, p: 226,
          e: "Correct. The original HTML predates the solidified XML standard, so some HTML features do not strictly conform." },
        { t: "HTML is the markup language based on the XML standard that was developed for representing webpages.", c: true, p: 226,
          e: "Correct. This is how the textbook describes HTML's relationship to XML." },
        { t: "XML allows markup languages that emphasize semantics rather than appearance (e.g., <ingredient> tags).", c: true, p: 226,
          e: "Correct. Semantic tags would let search engines find, e.g., lasagna recipes without spinach (p.226-227)." }
      ]
    },
    {
      id: "4-28",
      section: "4.3 The World Wide Web",
      q: "Which of the following are used to implement **server-side** activities?",
      options: [
        { t: "CGI (Common Gateway Interface)", c: true, p: 228,
          e: "Correct. An early standard by which clients request execution of programs stored at a server." },
        { t: "JavaScript embedded in the HTML source document", c: false, p: 228,
          e: "Incorrect. JavaScript in the HTML document is extracted and run by the browser: a client-side approach." },
        { t: "ASP / ASP.NET (Active Server Pages)", c: true, p: 228,
          e: "Correct. Microsoft's templates from which customized webpages are built at the server." },
        { t: "Flash", c: false, p: 228,
          e: "Incorrect. Flash implements multimedia client-side presentations." },
        { t: "PHP", c: true, p: 228,
          e: "Correct. PHP is an open-source system for implementing server-side functionality." }
      ]
    },
    {
      id: "4-29",
      section: "4.4 Internet Protocols",
      q: "Which of the following terms belong to the four-layer Internet software hierarchy described in the textbook?",
      options: [
        { t: "Physical", c: false, p: 230,
          e: "Incorrect (not in the textbook's model). Physical is a layer of the 7-layer OSI model." },
        { t: "Session", c: false, p: 230,
          e: "Incorrect (not in the textbook's model). Session is an OSI layer." },
        { t: "Network", c: true, p: 230,
          e: "Correct. The four layers are application, transport, network, and link (Figure 4.13)." },
        { t: "Transport", c: true, p: 230,
          e: "Correct. Transport is one of the four layers." },
        { t: "Presentation", c: false, p: 230,
          e: "Incorrect (not in the textbook's model). Presentation is an OSI layer." }
      ]
    },
    {
      id: "4-30",
      section: "4.4 Internet Protocols",
      q: "Which of the following correctly match a task with the Internet layer that performs it?",
      options: [
        { t: "Dividing long messages into small segments and adding sequence numbers — transport layer", c: true, p: 232,
          e: "Correct. The transport layer chops messages into packets so they can be reassembled at the destination." },
        { t: "Maintaining a router's forwarding table and deciding which direction to send a packet — network layer", c: true, p: 232,
          e: "Correct. The network layer handles forwarding decisions." },
        { t: "Applying CSMA/CD on Ethernet or CSMA/CA on WiFi — link layer", c: true, p: 232,
          e: "Correct. The link layer deals with the communication details of the individual network." },
        { t: "Using name servers to translate mnemonic addresses into IP addresses — application layer", c: true, p: 231,
          e: "Correct. The application layer must provide an Internet-compatible address and may use name servers to do so." },
        { t: "Using port numbers to hand an incoming message to the correct application unit — transport layer", c: true, p: 233,
          e: "Correct. Determining which application-layer unit receives a message is a task of the transport layer." }
      ]
    },
    {
      id: "4-31",
      section: "4.4 Internet Protocols",
      q: "Which of the following layers are present on an Internet router (an intermediate stop on a packet's journey)?",
      options: [
        { t: "Application layer", c: false, p: 233,
          e: "Incorrect. Only the link and network layers are involved at intermediate stops." },
        { t: "Transport layer", c: false, p: 233,
          e: "Incorrect. Reassembly by the transport layer happens only at the final destination." },
        { t: "Network layer", c: true, p: 233,
          e: "Correct. The network layer determines the direction of the packet's next step." },
        { t: "Link layer", c: true, p: 233,
          e: "Correct. The link layer receives and transmits the packets." },
        { t: "All four layers", c: false, p: 233,
          e: "Incorrect. Routers contain only the network and link layers (Figure 4.14)." }
      ]
    },
    {
      id: "4-32",
      section: "4.4 Internet Protocols",
      q: "Which of the following statements about TCP and UDP are true?",
      options: [
        { t: "TCP establishes a connection with the destination's transport layer before sending a message.", c: true, p: 235,
          e: "Correct. It sends its own message and waits for an acknowledgment first." },
        { t: "UDP is called a connectionless protocol.", c: true, p: 235,
          e: "Correct. It merely sends the message and forgets about it." },
        { t: "TCP provides both flow control and congestion control.", c: true, p: 235,
          e: "Correct. Flow control avoids overwhelming the receiver; congestion control relieves congestion along the path." },
        { t: "UDP uses acknowledgments and retransmissions to guarantee delivery.", c: false, p: 235,
          e: "Incorrect. That is TCP, a reliable protocol; UDP is called unreliable." },
        { t: "TCP is more efficient but less reliable than UDP.", c: false, p: 235,
          e: "Incorrect. It is the reverse: TCP is more reliable but less efficient; UDP is more efficient but less reliable (Figure 4.15)." }
      ]
    },
    {
      id: "4-33",
      section: "4.4 Internet Protocols",
      q: "According to the textbook, which of the following typically use UDP as the transport protocol?",
      options: [
        { t: "DNS lookups", c: true, p: 235,
          e: "Correct. The efficiency of UDP makes it the protocol of choice for DNS lookups." },
        { t: "Many kinds of streaming", c: true, p: 235,
          e: "Correct. UDP is also the protocol of choice for many kinds of streaming." },
        { t: "Transferring email between mail servers", c: false, p: 235,
          e: "Incorrect. Email is less time sensitive, so mail servers use TCP." },
        { t: "The Python client/server example created with socket.SOCK_STREAM", c: false, p: 237,
          e: "Incorrect. SOCK_STREAM selects the TCP transport protocol." },
        { t: "None of the above", c: false, p: 235,
          e: "Incorrect. DNS lookups and many kinds of streaming use UDP." }
      ]
    },
    {
      id: "4-34",
      section: "4.4 Internet Protocols",
      q: "A packet leaves its origin with a hop count (time to live) of 64. Which of the following statements are true?",
      options: [
        { t: "After it has been forwarded 10 times, its hop count is 54.", c: true, p: 236,
          e: "Correct. The hop count is decremented by one per forward: 64 − 10 = 54." },
        { t: "Each time an IP network layer forwards the packet, it decrements the hop count by one.", c: true, p: 236,
          e: "Correct. This is how the hop count limits forwarding." },
        { t: "The hop count protects the Internet from packets circling endlessly.", c: true, p: 236,
          e: "Correct. It limits the number of times a packet is forwarded." },
        { t: "The transport layer at each router increments the hop count.", c: false, p: 236,
          e: "Incorrect. Routers have no transport layer, and the count is decremented by the IP network layer." },
        { t: "After being forwarded 64 times, the packet's hop count is still 1.", c: false, p: 236,
          e: "Incorrect. 64 − 64 = 0; the limit of 64 forwards has been used up." }
      ]
    },
    {
      id: "4-35",
      section: "4.5 Simple Client Server",
      q: "Consider the textbook's Python client script below. Which of the following statements are true?",
      code: "import socket\nsock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver_address = ('localhost', 1313)\nsock.connect(server_address)\nsock.sendall(b'To Infinity...')\nreply = sock.recv(11)\nsock.close()",
      options: [
        { t: "AF_INET specifies the IP version 4 Internet address family.", c: true, p: 237,
          e: "Correct. The socket uses the IPv4 network protocols." },
        { t: "SOCK_STREAM specifies the TCP transport protocol rather than UDP.", c: true, p: 237,
          e: "Correct. SOCK_STREAM selects TCP." },
        { t: "'localhost' refers to the host itself, so client and server run on the same machine.", c: true, p: 238,
          e: "Correct. The message does not actually travel across the network." },
        { t: "Because this is a reliable TCP connection, connect() causes an error if no server is listening.", c: true, p: 238,
          e: "Correct. The text notes this explicitly." },
        { t: "It is the client, not the server, that must call bind() and listen().", c: false, p: 239,
          e: "Incorrect. The server calls bind() and listen() (and accept()); the client calls connect()." }
      ]
    },
    {
      id: "4-36",
      section: "4.6 Cybersecurity",
      q: "Which of the following forms of attack are correctly described?",
      options: [
        { t: "Virus — infects a computer by inserting itself into programs already on the machine", c: true, p: 241,
          e: "Correct. When the host program runs, the virus runs too." },
        { t: "Worm — an autonomous program that transfers itself through a network, forwarding copies to other computers", c: true, p: 241,
          e: "Correct. An explosion of replicated copies can overload a network." },
        { t: "Trojan horse — disguised as a desirable program that the victim willingly imports", c: true, p: 241,
          e: "Correct. It often arrives as an attachment to an enticing email (p.242)." },
        { t: "Spyware (sniffing software) — collects information about activities on a computer and reports it to the attacker", c: true, p: 242,
          e: "Correct. It may record keystrokes in search of passwords or credit card numbers." },
        { t: "Phishing — secretly obtaining information by recording a victim's keystrokes", c: false, p: 242,
          e: "Incorrect. Phishing obtains information explicitly by asking for it (e.g., email posing as a bank); secret recording is sniffing/spyware." }
      ]
    },
    {
      id: "4-37",
      section: "4.6 Cybersecurity",
      q: "Which of the following statements about denial of service, spam, and protection tools are true?",
      options: [
        { t: "In a DDoS attack, the work of generating messages is distributed over many hosts, sometimes called a botnet.", c: true, p: 243,
          e: "Correct. Unsuspecting computers are used as accomplices." },
        { t: "Spam, like a DoS attack, usually generates enough volume to overwhelm the computer system.", c: false, p: 243,
          e: "Incorrect. Spam is rarely sufficient to overwhelm the computer; it overwhelms the person receiving it." },
        { t: "A gateway firewall may block incoming messages whose origin addresses are inside the region, since these indicate spoofing.", c: true, p: 244,
          e: "Correct. Such messages indicate an outsider pretending to be an insider (p.243-244)." },
        { t: "With a proxy server, the actual server learns a great deal about the intranet's internal structure.", c: false, p: 244,
          e: "Incorrect. The proxy hides the actual client; the server never learns of the actual client or the intranet's internal features." },
        { t: "Spam filters are firewalls designed to block unwanted email.", c: true, p: 244,
          e: "Correct. Some learn to distinguish spam through a training process." }
      ]
    },
    {
      id: "4-38",
      section: "4.6 Cybersecurity",
      q: "Which of the following statements about cryptography are true?",
      options: [
        { t: "In symmetric-key encryption, the same key is used for both encoding and decoding.", c: true, p: 246,
          e: "Correct. The shared secret key must be exchanged without revealing it to adversaries." },
        { t: "In public-key encryption, the public key encrypts and the private key decrypts.", c: true, p: 247,
          e: "Correct. Only the holder of the private key can decrypt the message." },
        { t: "HTTPS is based on TLS, a successor to SSL.", c: true, p: 246,
          e: "Correct. TLS (Transport Layer Security) succeeded Netscape's Secure Sockets Layer." },
        { t: "Public-key encryption is faster than symmetric-key encryption, so it is used for the bulk of HTTPS data.", c: false, p: 248,
          e: "Incorrect. Public-key systems are computationally expensive; they negotiate a session key, then fast symmetric-key cryptography encrypts the messages (p.249)." },
        { t: "A certificate is a package containing a party's name and that party's public key.", c: true, p: 248,
          e: "Correct. Certificates are provided by certificate authorities." }
      ]
    },
    {
      id: "4-39",
      section: "4.6 Cybersecurity",
      q: "Under ideal conditions, each bit added to a key doubles the number of possibilities an adversary must try. How many times as many keys must be tried for a 64-bit key as for a 56-bit key?",
      options: [
        { t: "8", c: false, p: 246,
          e: "Incorrect. 8 is the difference in key length, not the ratio of key counts." },
        { t: "256", c: true, p: 246,
          e: "Correct. 2^64 / 2^56 = 2^(64−56) = 2^8 = 256." },
        { t: "About 1.14", c: false, p: 246,
          e: "Incorrect. 64/56 ≈ 1.14 compares lengths linearly; key counts grow exponentially." },
        { t: "2^64", c: false, p: 246,
          e: "Incorrect. 2^64 is the total number of 64-bit keys, not the ratio." },
        { t: "128", c: false, p: 246,
          e: "Incorrect. 128 = 2^7, which would correspond to adding only 7 bits." }
      ]
    },
    {
      id: "4-40",
      section: "4.6 Cybersecurity",
      q: "In the United States, most cases involving the introduction of worms and viruses have been prosecuted under which law?",
      options: [
        { t: "Computer Fraud and Abuse Act", c: true, p: 249,
          e: "Correct. First passed in 1984 and amended several times; it also covers theft of information via unauthorized access (p.250)." },
        { t: "Electronic Communication Privacy Act (ECPA)", c: false, p: 250,
          e: "Incorrect. ECPA addresses the right to private communication and wiretapping." },
        { t: "Communications Assistance for Law Enforcement Act (CALEA)", c: false, p: 251,
          e: "Incorrect. CALEA requires carriers to modify equipment to accommodate law enforcement taps." },
        { t: "Anticybersquatting Consumer Protection Act", c: false, p: 252,
          e: "Incorrect. It targets domain names confusingly similar to another's trademark (cybersquatting)." },
        { t: "Digital Millennium Copyright Act (DMCA)", c: false, p: 249,
          e: "Incorrect (not in the textbook). The DMCA deals with copyright protection, not malware." }
      ]
    }
  ]
});
