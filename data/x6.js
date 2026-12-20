/*
 * Extra 6 — Systems, Networks, Databases & Tools
 */
QuizBank.register({
  id: "x6",
  title: "Extra 6 — Systems, Networks, Databases & Tools",
  pdfOffset: 0,
  questions: [
    {
      id: "X6-01",
      section: "Number codes · BCD addition",
      q: "Add decimal 47 and 38 in packed BCD (one 4-bit group per decimal digit). Which of the following statements are true?",
      code: "  0100 0111   (47)\n+ 0011 1000   (38)\n-----------",
      options: [
        { t: "The plain binary sum of the two bytes is 0111 1111.", c: true, p: "Number codes · BCD", e: "0x47 + 0x38 = 0x7F = 0111 1111 (7+8 = 15 in the low nibble, 4+3 = 7 in the high nibble)." },
        { t: "The low nibble 1111 is not a valid BCD digit, so 0110 (6) must be added to it.", c: true, p: "Number codes · BCD", e: "Any nibble result > 1001 (9) is invalid in BCD; adding 6 skips the six unused codes 1010–1111." },
        { t: "The correct BCD result is 1000 0101.", c: true, p: "Number codes · BCD", e: "0111 1111 + 0000 0110 = 1000 0101, i.e. digits 8 and 5 = 85 = 47 + 38." },
        { t: "The correct BCD result is 0111 1111, because no carry left the low nibble.", c: false, p: "Number codes · BCD", e: "1111 is not a decimal digit; the +6 correction is required whenever a nibble exceeds 9, carry or not." },
        { t: "A +6 correction is also needed when a digit addition carries out of its nibble even if the remaining nibble is ≤ 1001 (e.g. 9 + 8).", c: true, p: "Number codes · BCD", e: "9 + 8 = 1 0001 in binary: the nibble 0001 looks valid but 16 was carried instead of 10, so add 6 to get 0111 with carry 1 (17)." }
      ]
    },
    {
      id: "X6-02",
      section: "Number codes · Excess-3, Gray, BCD",
      q: "Which of the following code conversions are correct?",
      options: [
        { t: "The excess-3 code of decimal 29 is 0101 1100.", c: true, p: "Number codes · Excess-3", e: "Excess-3 adds 3 to each decimal digit: 2+3 = 5 = 0101, 9+3 = 12 = 1100." },
        { t: "The Gray code of binary 1011 is 1110.", c: true, p: "Number codes · Gray code", e: "Gray = b XOR (b >> 1): 1011 XOR 0101 = 1110 (keep MSB, then XOR adjacent bits 1⊕0, 0⊕1, 1⊕1)." },
        { t: "Gray code 1101 corresponds to binary 1001 (decimal 9).", c: true, p: "Number codes · Gray code", e: "Binary bit = previous binary bit XOR current Gray bit: 1, 1⊕1=0, 0⊕0=0, 0⊕1=1 → 1001 = 9." },
        { t: "The BCD code of decimal 59 is 0101 1001.", c: true, p: "Number codes · BCD", e: "Each digit separately: 5 = 0101, 9 = 1001. (Pure binary 59 would be 0011 1011.)" },
        { t: "The Gray codes of 7 and 8 (0100 and 1100) differ in exactly one bit.", c: true, p: "Number codes · Gray code", e: "gray(7) = 0111 XOR 0011 = 0100, gray(8) = 1000 XOR 0100 = 1100; they differ only in the MSB, as for any consecutive Gray codes." }
      ]
    },
    {
      id: "X6-03",
      section: "Number codes · Ten's / nine's complement",
      q: "Using 4-digit decimal complement arithmetic, compute 3250 − 0721 and 0721 − 3250. Which of the following statements are true?",
      options: [
        { t: "The ten's complement of 0721 is 9279.", c: true, p: "Number codes · Radix complement", e: "10⁴ − 721 = 9279 (equivalently, nine's complement 9278 plus 1)." },
        { t: "3250 + 9279 = 12529; discarding the end carry gives 2529 = 3250 − 721.", c: true, p: "Number codes · Radix complement", e: "With ten's complement, an end carry means the result is positive and the carry is simply dropped." },
        { t: "The nine's complement of 0721 is 9279.", c: false, p: "Number codes · Diminished radix complement", e: "Nine's complement subtracts each digit from 9: 9999 − 0721 = 9278. 9279 is the ten's complement." },
        { t: "For 0721 − 3250, the sum 0721 + 6750 = 7471 has no end carry, so the answer is −7471.", c: false, p: "Number codes · Radix complement", e: "No end carry means the result is negative and in complement form: the answer is −(10⁴ − 7471) = −2529." },
        { t: "With nine's complement, the end carry is simply discarded with no further correction.", c: false, p: "Number codes · Diminished radix complement", e: "Nine's complement needs an end-around carry: 3250 + 9278 = 12528 → 2528 + 1 = 2529." }
      ]
    },
    {
      id: "X6-04",
      section: "Number codes · 8-bit overflow",
      q: "In 8-bit two's complement arithmetic (range −128 … 127), which of the following operations produce an overflow?",
      options: [
        { t: "127 − (−1)", c: true, p: "Number codes · Two's complement overflow", e: "True result 128 > 127 → overflow (the bit pattern wraps to 1000 0000 = −128)." },
        { t: "−100 − 50", c: true, p: "Number codes · Two's complement overflow", e: "True result −150 < −128 → overflow (wraps to +106)." },
        { t: "50 − (−77)", c: false, p: "Number codes · Two's complement overflow", e: "50 + 77 = 127, exactly the largest representable value; no overflow." },
        { t: "−64 − 64", c: false, p: "Number codes · Two's complement overflow", e: "−128 is representable in 8-bit two's complement (1000 0000); no overflow." },
        { t: "64 + 64", c: true, p: "Number codes · Two's complement overflow", e: "128 > 127. 0100 0000 + 0100 0000 = 1000 0000: two positives give a 'negative' result — overflow." }
      ]
    },
    {
      id: "X6-05",
      section: "Error correction · Hamming code construction",
      q: "Hamming(7,4) code with **even** parity. Bit positions are numbered 1–7 from the left; parity bits are at positions 1, 2, 4 and data bits d1 d2 d3 d4 at positions 3, 5, 6, 7. Encode the data 1011. Which of the following statements are true?",
      code: "pos : 1  2  3  4  5  6  7\nbit : p1 p2 d1 p4 d2 d3 d4\np1 checks 1,3,5,7   p2 checks 2,3,6,7   p4 checks 4,5,6,7",
      options: [
        { t: "p1 = 0", c: true, p: "Error correction · Hamming code", e: "Data at 3,5,7 = 1,0,1 → sum 2 (even), so p1 = 0." },
        { t: "p2 = 1", c: true, p: "Error correction · Hamming code", e: "Data at 3,6,7 = 1,1,1 → sum 3 (odd), so p2 = 1 to make it even." },
        { t: "p4 = 1", c: false, p: "Error correction · Hamming code", e: "Data at 5,6,7 = 0,1,1 → sum 2 (even), so p4 = 0." },
        { t: "The complete codeword is 0110011.", c: true, p: "Error correction · Hamming code", e: "p1 p2 d1 p4 d2 d3 d4 = 0 1 1 0 0 1 1." },
        { t: "This code has minimum Hamming distance 3, so it can correct any single-bit error.", c: true, p: "Error correction · Hamming distance", e: "Minimum distance d corrects ⌊(d−1)/2⌋ errors; d = 3 → 1 error corrected (or 2 detected)." }
      ]
    },
    {
      id: "X6-06",
      section: "Error correction · Hamming code correction",
      q: "Same Hamming(7,4) scheme as above (even parity, parity bits at positions 1, 2, 4, data at 3, 5, 6, 7, position 1 = leftmost). The word 1010111 is received and at most one bit is in error. Which of the following statements are true?",
      options: [
        { t: "The parity check over positions 1, 3, 5, 7 fails.", c: false, p: "Error correction · Hamming code", e: "Bits at 1,3,5,7 = 1,1,1,1 → sum 4, even → this check passes (syndrome bit 0)." },
        { t: "The syndrome is 110₂ = 6, so bit 6 is in error.", c: true, p: "Error correction · Hamming code", e: "Check 2,3,6,7 = 0,1,1,1 → odd (fail, worth 2); check 4,5,6,7 = 0,1,1,1 → odd (fail, worth 4); 2 + 4 = 6." },
        { t: "The corrected codeword is 1010101.", c: true, p: "Error correction · Hamming code", e: "Flip bit 6 of 1010111 → 1010101; all three checks are then even." },
        { t: "The original data bits d1 d2 d3 d4 are 1101.", c: true, p: "Error correction · Hamming code", e: "Positions 3,5,6,7 of 1010101 are 1,1,0,1." },
        { t: "If two bits had been flipped, this code could still locate and correct both.", c: false, p: "Error correction · Hamming distance", e: "With minimum distance 3 only single errors are correctable; a double error gives a wrong nonzero syndrome and is 'corrected' to the wrong word." }
      ]
    },
    {
      id: "X6-07",
      section: "OS · Fragmentation",
      q: "Which of the following statements about memory fragmentation are true?",
      options: [
        { t: "Paging (fixed-size frames) can suffer internal fragmentation in a process's last page, but no external fragmentation.", c: true, p: "OS · Memory management", e: "Any free frame can hold any page, so there are no unusable gaps between allocations; only the last page may be partly empty." },
        { t: "Variable-size (dynamic) partitioning suffers mainly from external fragmentation.", c: true, p: "OS · Memory management", e: "Partitions are exactly the requested size, but freed holes scatter so that total free space may be enough while no single hole is." },
        { t: "Fixed-size partitioning causes internal fragmentation when a process is smaller than its partition.", c: true, p: "OS · Memory management", e: "The unused remainder inside an allocated partition is wasted — that is internal fragmentation." },
        { t: "Compaction remedies external fragmentation, but requires that processes be relocatable at execution time.", c: true, p: "OS · Memory management", e: "Compaction moves allocated blocks together to merge holes; addresses must be rebound dynamically (e.g. base/relocation register)." },
        { t: "Pure segmentation eliminates external fragmentation.", c: false, p: "OS · Memory management", e: "Segments are variable-size, so segmentation has external fragmentation (just like dynamic partitioning)." }
      ]
    },
    {
      id: "X6-08",
      section: "OS · First / best / worst fit",
      q: "Free holes, in memory order, are 150K, 400K, 250K, 350K, 500K. Requests arrive in the order 230K, 380K, 120K, 450K; each is placed in a hole (the remainder stays as a smaller hole). Which of the following statements are true?",
      options: [
        { t: "Best fit is the only one of first, best and worst fit that satisfies all four requests.", c: true, p: "OS · Placement algorithms", e: "Best: 230→250, 380→400, 120→150, 450→500 (all placed). First: 230→400, 380→500, 120→150, 450 waits. Worst: 230→500, 380→400, 120→350, 450 waits." },
        { t: "First fit places the 120K request in the 250K hole.", c: false, p: "OS · Placement algorithms", e: "First fit scans from the start; the 150K hole is still free and large enough, so 120K goes there." },
        { t: "Worst fit places the 120K request in the 150K hole.", c: false, p: "OS · Placement algorithms", e: "At that moment the holes are 150, 20, 250, 350, 270; worst fit picks the largest, 350K." },
        { t: "Under first fit the 450K request fails although total free memory (920K) exceeds 450K — an example of external fragmentation.", c: true, p: "OS · Placement algorithms", e: "After first fit the holes are 30, 170, 250, 350, 120 = 920K, but none is ≥ 450K." },
        { t: "Best fit places the 230K request in the 400K hole.", c: false, p: "OS · Placement algorithms", e: "Best fit chooses the smallest hole that is large enough: 250K (leaving 20K)." }
      ]
    },
    {
      id: "X6-09",
      section: "OS · Page replacement",
      q: "Reference string 1 3 0 3 5 6 3 0 1 5 3 6. Frames start empty and the initial loads count as page faults. Which of the following statements are true?",
      options: [
        { t: "FIFO with 3 frames causes 11 page faults.", c: true, p: "OS · Page replacement", e: "Only the 4th reference (3) hits; every other reference faults: 12 − 1 = 11." },
        { t: "LRU with 3 frames causes 10 page faults.", c: true, p: "OS · Page replacement", e: "Hits at the 4th reference (3) and the 7th (3, still resident since it was used recently): 12 − 2 = 10." },
        { t: "OPT (optimal) with 3 frames causes 7 page faults.", c: true, p: "OS · Page replacement", e: "Faults on 1,3,0,5,6,1,5: at 5 evict 1 (used farthest in future), at 6 evict 5, at 1 evict 0 (never used again), at 5 evict 1 → 7 faults." },
        { t: "No replacement algorithm can produce fewer than OPT's faults on this string with 3 frames.", c: true, p: "OS · Page replacement", e: "OPT (evict the page used farthest in the future) is provably optimal; it is used as a benchmark." },
        { t: "FIFO with 4 frames causes 7 page faults.", c: true, p: "OS · Page replacement", e: "With 4 frames: faults on 1,3,0,5; 6 evicts 1; 3 and 0 hit; 1 evicts 3; 5 hits; 3 evicts 0; 6 hits → 7 faults." }
      ]
    },
    {
      id: "X6-10",
      section: "OS · Belady's anomaly",
      q: "Reference string 1 2 3 4 1 2 5 1 2 3 4 5, frames initially empty (initial loads count as faults). Which of the following statements are true?",
      options: [
        { t: "FIFO with 3 frames causes 9 page faults.", c: true, p: "OS · Page replacement", e: "Faults: 1,2,3,4,1,2,5, then hits on 1,2, then faults on 3,4, hit on 5 → 9." },
        { t: "FIFO with 4 frames causes 10 page faults.", c: true, p: "OS · Page replacement", e: "Faults: 1,2,3,4, hits 1,2, then 5,1,2,3,4,5 all fault → 10." },
        { t: "Getting more faults with more frames, as above, is called Belady's anomaly.", c: true, p: "OS · Page replacement", e: "FIFO is not a stack algorithm, so adding frames can increase faults." },
        { t: "LRU also shows Belady's anomaly on this string.", c: false, p: "OS · Page replacement", e: "LRU gives 10 faults with 3 frames and 8 with 4 — fewer with more frames." },
        { t: "LRU and OPT are stack algorithms, so they never exhibit Belady's anomaly.", c: true, p: "OS · Page replacement", e: "For stack algorithms the set of pages in k frames is always a subset of the set in k+1 frames." }
      ]
    },
    {
      id: "X6-11",
      section: "OS · TLB effective access time",
      q: "A paged system with a single-level page table has TLB lookup time 10 ns and memory access time 80 ns. The TLB hit ratio is 90%. Ignore page faults. Which of the following statements are true?",
      options: [
        { t: "A reference that hits in the TLB takes 10 + 80 = 90 ns.", c: true, p: "OS · Paging & TLB", e: "TLB lookup gives the frame number, then one memory access for the data." },
        { t: "A reference that misses in the TLB takes 10 + 80 = 90 ns.", c: false, p: "OS · Paging & TLB", e: "A miss needs an extra memory access to read the page-table entry: 10 + 80 + 80 = 170 ns." },
        { t: "The effective access time is 98 ns.", c: true, p: "OS · Paging & TLB", e: "EAT = 0.9 × 90 + 0.1 × 170 = 81 + 17 = 98 ns." },
        { t: "If the hit ratio rose to 95%, the effective access time would be 92 ns.", c: false, p: "OS · Paging & TLB", e: "0.95 × 90 + 0.05 × 170 = 85.5 + 8.5 = 94 ns." },
        { t: "Without any TLB, each memory reference under this paging scheme would cost 80 ns.", c: false, p: "OS · Paging & TLB", e: "Without a TLB every reference needs the page-table access plus the data access: 160 ns." }
      ]
    },
    {
      id: "X6-12",
      section: "OS · Disk scheduling",
      q: "A disk has cylinders 0–199. The head is at cylinder 60 and was last moving toward higher cylinder numbers. Pending requests (in arrival order): 95, 180, 34, 119, 11, 123, 62, 64. Which of the following total head movements are correct?",
      options: [
        { t: "FCFS: 634 cylinders", c: true, p: "OS · Disk scheduling", e: "35+85+146+85+108+112+61+2 = 634 (60→95→180→34→119→11→123→62→64)." },
        { t: "SSTF: 226 cylinders", c: true, p: "OS · Disk scheduling", e: "Order 62, 64, 34, 11, 95, 119, 123, 180: 2+2+30+23+84+24+4+57 = 226." },
        { t: "SCAN (go up to cylinder 199, then reverse): 327 cylinders", c: true, p: "OS · Disk scheduling", e: "60→199 = 139, then 199→11 = 188; total 327." },
        { t: "LOOK (reverse at the last request instead of the disk end): 327 cylinders", c: false, p: "OS · Disk scheduling", e: "LOOK turns at 180: (180 − 60) + (180 − 11) = 120 + 169 = 289." },
        { t: "SSTF services cylinder 95 immediately after cylinder 64.", c: false, p: "OS · Disk scheduling", e: "From 64, cylinder 34 is 30 away and 95 is 31 away, so SSTF goes to 34 first." }
      ]
    },
    {
      id: "X6-13",
      section: "OS · CPU scheduling",
      q: "Four processes arrive as shown (times in ms). Waiting time = completion − arrival − burst. When a process arrives at the same moment a quantum expires, the newly arrived process enters the ready queue first. Which of the following average waiting times are correct?",
      code: "Process  Arrival  Burst\nP1       0        8\nP2       1        4\nP3       2        9\nP4       3        5",
      options: [
        { t: "FCFS: 8.75 ms", c: true, p: "OS · CPU scheduling", e: "Waits: P1 0, P2 8−1 = 7, P3 12−2 = 10, P4 21−3 = 18; 35 / 4 = 8.75." },
        { t: "Non-preemptive SJF: 7.75 ms", c: true, p: "OS · CPU scheduling", e: "P1 runs 0–8 (only one ready at 0), then P2 8–12, P4 12–17, P3 17–26. Waits 0, 7, 15, 9 → 31/4 = 7.75." },
        { t: "Preemptive SJF (SRTF): 7.75 ms", c: false, p: "OS · CPU scheduling", e: "SRTF: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Waits P1 9, P2 0, P3 15, P4 2 → 26/4 = 6.5 ms." },
        { t: "Round robin, quantum 4: 11.75 ms", c: true, p: "OS · CPU scheduling", e: "P1 0–4, P2 4–8, P3 8–12, P4 12–16, P1 16–20, P3 20–24, P4 24–25, P3 25–26. Waits 12, 3, 15, 17 → 47/4 = 11.75." },
        { t: "Round robin with quantum 4 gives the lowest average waiting time of these four policies.", c: false, p: "OS · CPU scheduling", e: "RR has the highest here (11.75); SRTF is the lowest (6.5). RR improves response time, not average waiting time." }
      ]
    },
    {
      id: "X6-14",
      section: "Networking · Devices",
      q: "Which of the following devices forward(s) traffic based on IP (network-layer) addresses?",
      options: [
        { t: "Router", c: true, p: "Networking · Routers", e: "A router is a layer-3 device: it looks up the destination IP address in its routing/forwarding table." },
        { t: "Hub", c: false, p: "Networking · Hubs", e: "A hub is a physical-layer multiport repeater; it regenerates bits out every port without reading any address." },
        { t: "Repeater", c: false, p: "Networking · Repeaters", e: "Physical layer: amplifies/regenerates the signal only." },
        { t: "Layer-2 (Ethernet) switch", c: false, p: "Networking · Switches", e: "A layer-2 switch forwards frames using destination MAC addresses." },
        { t: "Bridge", c: false, p: "Networking · Bridges", e: "A bridge is a data-link-layer device that filters/forwards by MAC address (a switch is essentially a multiport bridge)." }
      ]
    },
    {
      id: "X6-15",
      section: "Networking · OSI model",
      q: "Which of the following statements about the OSI reference model are true?",
      options: [
        { t: "From bottom to top the layers are Physical, Data link, Network, Transport, Session, Presentation, Application.", c: true, p: "Networking · OSI model", e: "Mnemonic (bottom-up): 'Please Do Not Throw Sausage Pizza Away'." },
        { t: "The transport layer's data unit is a segment (TCP) or datagram (UDP).", c: true, p: "Networking · OSI model", e: "Transport-layer PDUs are called segments for TCP and user datagrams for UDP." },
        { t: "The network layer's data unit is a packet (IP datagram).", c: true, p: "Networking · OSI model", e: "IP encapsulates segments into packets/datagrams carrying source and destination IP addresses." },
        { t: "The data link layer's data unit is a frame.", c: true, p: "Networking · OSI model", e: "Frames carry MAC addresses and an error-detecting trailer (e.g. Ethernet CRC)." },
        { t: "The physical layer transmits raw bits over the medium.", c: true, p: "Networking · OSI model", e: "It deals with signals, encoding, connectors and bit timing." }
      ]
    },
    {
      id: "X6-16",
      section: "Networking · Applications and protocols",
      q: "Which of the following application-to-protocol mappings are typically correct?",
      options: [
        { t: "Web browsing → HTTP/HTTPS, carried over TCP (or QUIC over UDP for HTTP/3)", c: true, p: "Networking · Application layer", e: "HTTP/1.1 and HTTP/2 run over TCP (port 80/443); HTTP/3 uses QUIC over UDP." },
        { t: "Real-time voice/video calls (e.g. Skype media) → HTTP", c: false, p: "Networking · Application layer", e: "Real-time media is typically carried by RTP (or a proprietary protocol) over UDP to avoid retransmission delays; it is not HTTP." },
        { t: "YouTube video streaming → FTP", c: false, p: "Networking · Application layer", e: "YouTube streams over HTTPS (adaptive streaming such as DASH), often over QUIC — not FTP." },
        { t: "Sending email from a client to its mail server → SMTP", c: true, p: "Networking · Email", e: "SMTP (port 25/587) pushes mail from client to server and between servers; POP3/IMAP retrieve it." },
        { t: "Accessing a mailbox that stays on the server with folders synced across devices → IMAP", c: true, p: "Networking · Email", e: "IMAP (port 143/993) keeps mail and folders on the server; POP3 typically downloads and deletes." }
      ]
    },
    {
      id: "X6-17",
      section: "Networking · UDP",
      q: "Which of the following typically use UDP as the transport protocol?",
      options: [
        { t: "DNS queries", c: true, p: "Networking · UDP", e: "Ordinary DNS lookups use UDP port 53 (TCP is used for zone transfers and large responses)." },
        { t: "VoIP media streams (RTP)", c: true, p: "Networking · UDP", e: "Late audio packets are useless, so real-time media prefers UDP's low overhead and no retransmission." },
        { t: "FTP", c: false, p: "Networking · FTP", e: "FTP uses TCP for both its control (21) and data (20) connections." },
        { t: "SMTP", c: false, p: "Networking · Email", e: "SMTP runs over TCP because mail must be delivered reliably." },
        { t: "SSH", c: false, p: "Networking · Application layer", e: "SSH runs over TCP port 22." }
      ]
    },
    {
      id: "X6-18",
      section: "Networking · FTP out-of-band control",
      q: "Which of the following protocols is/are described as sending control information **out-of-band**?",
      options: [
        { t: "FTP", c: true, p: "Networking · FTP", e: "FTP uses a separate TCP control connection (port 21) for commands, distinct from the data connection (port 20 in active mode)." },
        { t: "HTTP", c: false, p: "Networking · Application layer", e: "HTTP sends request/response headers in-band on the same connection as the data." },
        { t: "SMTP", c: false, p: "Networking · Email", e: "SMTP commands and message data share one TCP connection (in-band)." },
        { t: "POP3", c: false, p: "Networking · Email", e: "POP3 commands and retrieved messages travel on the same connection (in-band)." },
        { t: "IMAP", c: false, p: "Networking · Email", e: "IMAP is in-band: commands and mail data use a single connection." }
      ]
    },
    {
      id: "X6-19",
      section: "Networking · Collision and broadcast domains",
      q: "In the network below (no VLANs; each switch port and each router interface counts as its own segment), which of the following statements are true?",
      code: "               Router R\n              /        \\\n        Switch S1      Switch S2\n        |  |  |  |     |   |   \\\n       P1 P2 P3 P4    P5  P6   Hub H\n                               / | \\\n                             P7 P8 P9",
      options: [
        { t: "There are 2 broadcast domains.", c: true, p: "Networking · Broadcast domains", e: "Only the router stops broadcasts: everything on R's left interface is one domain, everything on its right interface another." },
        { t: "There are 9 collision domains.", c: true, p: "Networking · Collision domains", e: "R–S1 (1) + R–S2 (1) + S1's four PC ports (4) + S2's ports to P5, P6 (2) + the hub segment (1) = 9." },
        { t: "P7, P8 and P9 share a single collision domain.", c: true, p: "Networking · Hubs", e: "A hub repeats every bit to all ports, so all devices on it (plus S2's port) form one collision domain." },
        { t: "A broadcast sent by P1 is received by P5.", c: false, p: "Networking · Routers", e: "Switches flood broadcasts, but the router does not forward layer-2 broadcasts to its other interface." },
        { t: "Replacing the hub with a switch would give 11 collision domains.", c: false, p: "Networking · Collision domains", e: "The hub's single domain becomes 4 (S2-link + 3 PC ports): 9 − 1 + 4 = 12." }
      ]
    },
    {
      id: "X6-20",
      section: "Networking · Learning switch",
      q: "A learning switch has an empty MAC table. Hosts A, B, C, D are attached to ports 1, 2, 3, 4 respectively. Five unicast frames are sent in order. Which of the following statements are true?",
      code: "Frame 1: A → B\nFrame 2: B → A\nFrame 3: C → A\nFrame 4: A → D\nFrame 5: D → C",
      options: [
        { t: "Frame 1 is flooded out ports 2, 3 and 4.", c: true, p: "Networking · Switches", e: "B is unknown, so the switch floods out every port except the incoming one; it learns A ↔ port 1." },
        { t: "Frame 3 is flooded because the switch has never seen C before.", c: false, p: "Networking · Switches", e: "Forwarding depends on the DESTINATION: A is already known (port 1), so frame 3 goes only to port 1. The source C is merely learned." },
        { t: "Frame 4 is sent only out port 4.", c: false, p: "Networking · Switches", e: "D has not sent anything yet, so its port is unknown; frame 4 is flooded out ports 2, 3, 4." },
        { t: "Frame 5 is sent only out port 3.", c: true, p: "Networking · Switches", e: "C was learned on port 3 from frame 3, so the frame is forwarded (filtered) to port 3 only." },
        { t: "After the five frames, the MAC table has entries for all four hosts.", c: true, p: "Networking · Switches", e: "A (frame 1), B (frame 2), C (frame 3), D (frame 5) were each learned from source addresses." }
      ]
    },
    {
      id: "X6-21",
      section: "Networking · CSMA/CD and CSMA/CA",
      q: "Which of the following statements about CSMA/CD and CSMA/CA are true?",
      options: [
        { t: "CSMA/CD is the access method of classic shared (half-duplex) Ethernet.", c: true, p: "Networking · Media access control", e: "Stations sense the bus, transmit, and abort with a jam signal if a collision is detected." },
        { t: "IEEE 802.11 wireless LANs use CSMA/CA because a station generally cannot detect a collision while it is transmitting.", c: true, p: "Networking · Media access control", e: "A radio's own transmission swamps its receiver and some collisions happen only at the receiver, so Wi-Fi avoids collisions (random backoff, ACKs) instead." },
        { t: "After a collision, CSMA/CD stations wait a random time chosen by binary exponential backoff.", c: true, p: "Networking · Media access control", e: "After the n-th collision a station waits K slot times, K random in 0 … 2^min(n,10) − 1." },
        { t: "CSMA/CA guarantees that collisions never occur.", c: false, p: "Networking · Media access control", e: "It only reduces their probability; collisions still occur and are inferred from missing ACKs." },
        { t: "Full-duplex switched Ethernet still needs CSMA/CD on each link.", c: false, p: "Networking · Media access control", e: "On a full-duplex point-to-point link each direction has its own channel, so there is no contention and CSMA/CD is disabled." }
      ]
    },
    {
      id: "X6-22",
      section: "Networking · Hidden and exposed terminals",
      q: "Which of the following statements about the hidden and exposed terminal problems are true?",
      options: [
        { t: "Hidden terminal: A and C are both in range of B but not of each other, so both may send to B at once and collide at B.", c: true, p: "Networking · Wireless LAN", e: "Carrier sensing fails because A cannot hear C's signal, yet the signals overlap at B." },
        { t: "An RTS/CTS handshake mitigates the hidden terminal problem.", c: true, p: "Networking · Wireless LAN", e: "B's CTS is heard by all stations in B's range (including the hidden one), which then defer for the announced duration." },
        { t: "Exposed terminal: two stations that cannot hear each other cause a collision at a common receiver.", c: false, p: "Networking · Wireless LAN", e: "That describes the hidden terminal. An exposed terminal needlessly defers because it hears a transmission that would not actually interfere at its own receiver." },
        { t: "The hidden terminal problem is solved by CSMA/CD's collision detection.", c: false, p: "Networking · Wireless LAN", e: "The collision happens at B, where the senders cannot observe it; wireless stations use CSMA/CA, not CSMA/CD." },
        { t: "The hidden terminal problem arises mainly on wired shared-bus Ethernet.", c: false, p: "Networking · Wireless LAN", e: "On a shared bus every station hears every other; the problem is characteristic of wireless networks with limited range." }
      ]
    },
    {
      id: "X6-23",
      section: "Networking · Circuit vs packet switching",
      q: "Which of the following statements about circuit switching and packet switching are true?",
      options: [
        { t: "Circuit switching reserves resources for the whole connection, giving a constant transmission rate and delay.", c: true, p: "Networking · Switching", e: "A dedicated path (e.g. a time slot or frequency band on every link) is set up before data flows." },
        { t: "Packet switching uses statistical multiplexing, so a link can be shared by more users than its capacity divided by peak rate.", c: true, p: "Networking · Switching", e: "Bandwidth is used on demand; idle users consume nothing, unlike reserved circuits." },
        { t: "In datagram packet switching, packets of one message may take different routes and arrive out of order.", c: true, p: "Networking · Switching", e: "Each packet is routed independently by destination address; TCP reorders them at the receiver." },
        { t: "Packet switching guarantees no queuing delay at routers.", c: false, p: "Networking · Switching", e: "Packets compete for output links, so queuing delay and even loss (buffer overflow) can occur." },
        { t: "The traditional telephone network is a classic example of circuit switching.", c: true, p: "Networking · Switching", e: "A phone call reserves an end-to-end circuit for its duration." }
      ]
    },
    {
      id: "X6-24",
      section: "Networking · Store-and-forward delay",
      q: "A source sends packets of 1,000 bytes to a destination through two store-and-forward routers (3 links). Every link is 2 Mbps. Ignore propagation, queuing and processing delays. Which of the following statements are true?",
      options: [
        { t: "The transmission delay of one packet on one link is 4 ms.", c: true, p: "Networking · Delay", e: "L / R = 8,000 bits / 2,000,000 bps = 0.004 s = 4 ms." },
        { t: "The end-to-end delay of a single packet is 12 ms.", c: true, p: "Networking · Delay", e: "Each router must receive the whole packet before forwarding: 3 links × 4 ms = 12 ms." },
        { t: "The end-to-end delay of a single packet is 4 ms, because routers forward bits as soon as they arrive.", c: false, p: "Networking · Delay", e: "That would be cut-through switching; store-and-forward waits for the full packet at each hop." },
        { t: "Sending 5 packets back-to-back takes 60 ms until the last one arrives.", c: false, p: "Networking · Delay", e: "Packets are pipelined across links: (N + P − 1) × L/R = (3 + 5 − 1) × 4 = 28 ms, not 5 × 12." },
        { t: "Sending 5 packets back-to-back takes 28 ms until the last one arrives.", c: true, p: "Networking · Delay", e: "The first arrives at 12 ms and each subsequent one 4 ms later: 12 + 4 × 4 = 28 ms." }
      ]
    },
    {
      id: "X6-25",
      section: "Networking · Subnetting",
      q: "A host has address 172.16.45.200/20. Which of the following statements are true?",
      options: [
        { t: "The subnet mask is 255.255.240.0.", c: true, p: "Networking · IPv4 addressing", e: "/20 = 8 + 8 + 4 one-bits → third octet 1111 0000 = 240." },
        { t: "The network address is 172.16.32.0.", c: true, p: "Networking · IPv4 addressing", e: "45 = 0010 1101; AND 1111 0000 → 0010 0000 = 32. Fourth octet becomes 0." },
        { t: "The broadcast address is 172.16.63.255.", c: false, p: "Networking · IPv4 addressing", e: "Block size in the third octet is 16: 32–47. Broadcast = 172.16.47.255." },
        { t: "The subnet has 4,096 usable host addresses.", c: false, p: "Networking · IPv4 addressing", e: "12 host bits → 2¹² = 4,096 addresses, minus network and broadcast = 4,094 usable." },
        { t: "172.16.48.1 is in the same subnet.", c: false, p: "Networking · IPv4 addressing", e: "48 falls in the next block (172.16.48.0/20)." }
      ]
    },
    {
      id: "X6-26",
      section: "Networking · Subnetting and CIDR",
      q: "The network 192.168.10.0/24 is divided into equal /27 subnets. Which of the following statements are true?",
      options: [
        { t: "There are 8 subnets.", c: true, p: "Networking · IPv4 addressing", e: "3 borrowed bits (27 − 24) → 2³ = 8 subnets." },
        { t: "Each subnet has 30 usable host addresses.", c: true, p: "Networking · IPv4 addressing", e: "5 host bits → 32 addresses − 2 (network, broadcast) = 30." },
        { t: "Host 192.168.10.100 belongs to subnet 192.168.10.96/27.", c: true, p: "Networking · IPv4 addressing", e: "Block size 32: subnets start at 0, 32, 64, 96, 128 …; 100 is in 96–127." },
        { t: "The broadcast address of subnet 192.168.10.96/27 is 192.168.10.127.", c: true, p: "Networking · IPv4 addressing", e: "96 + 32 − 1 = 127." },
        { t: "The eight networks 200.1.16.0/24 … 200.1.23.0/24 can be aggregated into the single route 200.1.16.0/21.", c: true, p: "Networking · CIDR", e: "16 = 0001 0000 and 23 = 0001 0111 share the first 5 bits of the third octet: 16 + 5 = 21 prefix bits, covering exactly 8 /24s." }
      ]
    },
    {
      id: "X6-27",
      section: "Databases · Performance factors",
      q: "Which of the following statements about factors affecting DBMS query performance are true?",
      options: [
        { t: "An index on attributes used in WHERE and JOIN conditions can avoid full table scans.", c: true, p: "Databases · Indexing", e: "The DBMS can locate matching rows through the index with far fewer disk I/Os than scanning every block." },
        { t: "The query optimizer's choice of join order and access paths can change execution time by orders of magnitude.", c: true, p: "Databases · Query optimization", e: "Equivalent relational-algebra plans differ hugely in cost; the optimizer estimates costs from statistics." },
        { t: "A larger buffer pool (page cache) can reduce disk I/O.", c: true, p: "Databases · Buffer management", e: "Frequently used pages stay in memory; disk I/O usually dominates query cost." },
        { t: "Lock contention among concurrent transactions can reduce throughput.", c: true, p: "Databases · Concurrency control", e: "Transactions blocked on locks (or aborted by deadlock) do no useful work while waiting." },
        { t: "Adding an index always speeds up every query and every update.", c: false, p: "Databases · Indexing", e: "Indexes must be maintained on INSERT/UPDATE/DELETE, slowing writes, and the optimizer may not use them for some queries." }
      ]
    },
    {
      id: "X6-28",
      section: "Databases · Indexes and normalization",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "In a B+-tree, all data entries are in the leaf nodes, which are linked to support range scans.", c: false, p: "Databases · B+-tree index", e: "True statement (so not selected): internal nodes hold only keys for navigation; linked leaves give efficient sequential/range access." },
        { t: "A hash index is better than a B+-tree for a range query such as salary BETWEEN 30000 AND 50000.", c: true, p: "Databases · Hash index", e: "NOT true (select it): hashing scatters adjacent keys, so it supports only equality lookups efficiently; B+-trees handle ranges." },
        { t: "Normalization always makes queries faster.", c: true, p: "Databases · Normalization", e: "NOT true (select it): normalization removes redundancy and update anomalies but often requires more joins, which can slow reads; denormalization is sometimes used for speed." },
        { t: "Each additional index adds overhead to INSERT, UPDATE and DELETE operations.", c: false, p: "Databases · Indexing", e: "True statement (so not selected): every index on the table must be updated when rows change." },
        { t: "The height of a B+-tree grows logarithmically with the number of keys, so lookups need few disk accesses.", c: false, p: "Databases · B+-tree index", e: "True statement (so not selected): with fan-out f the height is about log_f(N), typically 3–4 levels even for millions of keys." }
      ]
    },
    {
      id: "X6-29",
      section: "Databases · ACID",
      q: "Which of the following is/are **NOT** one of the ACID properties of database transactions?",
      options: [
        { t: "Atomicity", c: false, p: "Databases · Transactions", e: "An ACID property: all of a transaction's operations take effect, or none do." },
        { t: "Consistency", c: false, p: "Databases · Transactions", e: "An ACID property: a transaction takes the database from one valid state (all constraints satisfied) to another." },
        { t: "Isolation", c: false, p: "Databases · Transactions", e: "An ACID property: concurrent transactions behave as if executed serially." },
        { t: "Durability", c: false, p: "Databases · Transactions", e: "An ACID property: committed changes survive crashes (e.g. via write-ahead logging)." },
        { t: "Availability", c: true, p: "Databases · Transactions", e: "NOT an ACID property (select it); availability appears in the CAP theorem for distributed systems." }
      ]
    },
    {
      id: "X6-30",
      section: "Databases · Transactions and concurrency",
      q: "Which of the following statements about transactions and concurrency control are true?",
      options: [
        { t: "A lost update occurs when two transactions read the same item and both write it, so one write overwrites the other.", c: true, p: "Databases · Concurrency control", e: "E.g. both read balance 100, one adds 10, the other subtracts 20; the final value reflects only one change." },
        { t: "Two-phase locking (a growing phase, then a shrinking phase) guarantees conflict-serializable schedules.", c: true, p: "Databases · Concurrency control", e: "Once a transaction releases any lock it acquires no new ones; this ordering yields serializability." },
        { t: "Basic two-phase locking by itself prevents deadlock.", c: false, p: "Databases · Concurrency control", e: "2PL can deadlock (T1 holds A wants B, T2 holds B wants A); deadlock detection or prevention is still required." },
        { t: "On abort, the DBMS uses the log to undo the effects of the uncommitted transaction.", c: true, p: "Databases · Recovery", e: "Undo records in the log restore before-images; this provides atomicity." },
        { t: "A dirty read is reading a value written by a transaction that has not yet committed.", c: true, p: "Databases · Concurrency control", e: "If that writer later aborts, the reader has used a value that never officially existed." }
      ]
    },
    {
      id: "X6-31",
      section: "Security · SQL injection",
      q: "A login page builds its query by string concatenation as shown. Which of the following statements are true?",
      code: "query = \"SELECT * FROM users WHERE name='\" + u + \"' AND pw='\" + p + \"'\"",
      options: [
        { t: "Entering p = ' OR '1'='1 makes the WHERE clause true for every row, so all users are returned.", c: true, p: "Security · SQL injection", e: "The query becomes ... WHERE name='x' AND pw='' OR '1'='1'; AND binds tighter than OR, so the condition is (…) OR TRUE." },
        { t: "The attack works because user input is pasted into the SQL text and interpreted as SQL code rather than as data.", c: true, p: "Security · SQL injection", e: "The quote character in the input closes the string literal and lets the attacker add SQL syntax." },
        { t: "Entering u = alice' -- can log in as alice without her password (in SQL dialects where -- starts a comment).", c: true, p: "Security · SQL injection", e: "The query becomes ... WHERE name='alice' --' AND pw='…' and the password check is commented out." },
        { t: "The attack requires knowing the database administrator's password.", c: false, p: "Security · SQL injection", e: "The attacker only supplies crafted input through the normal form; the application's own DB connection runs it." },
        { t: "SQL injection is a client-side attack whose payload executes in the victim's browser.", c: false, p: "Security · SQL injection", e: "SQL injection executes in the server's database. Script running in a victim's browser is XSS." }
      ]
    },
    {
      id: "X6-32",
      section: "Security · SQL injection prevention",
      q: "For the login code in the previous question, which ONE of the following measures, applied by itself, reliably prevents SQL injection?",
      options: [
        { t: "Serving the site only over HTTPS", c: false, p: "Security · SQL injection", e: "TLS encrypts the traffic in transit but the server still receives and concatenates the malicious input unchanged." },
        { t: "Using parameterized queries (prepared statements) with placeholders for u and p", c: true, p: "Security · SQL injection", e: "The SQL text is fixed and the inputs are bound as data values, so they can never change the query's structure. (Server-side validation and a least-privilege DB account are good additional layers.)" },
        { t: "Validating input only with client-side JavaScript", c: false, p: "Security · SQL injection", e: "Attackers can bypass the browser entirely (e.g. send the HTTP request with curl); validation must be on the server." },
        { t: "Storing passwords as salted hashes", c: false, p: "Security · Password storage", e: "Good practice against database theft, but the ' OR '1'='1 payload still alters the query logic." },
        { t: "Moving the database to a non-standard TCP port", c: false, p: "Security · SQL injection", e: "The injected SQL arrives through the web application's own legitimate connection, whatever port it uses." }
      ]
    },
    {
      id: "X6-33",
      section: "Security · Common attacks",
      q: "Which of the following statements about common attacks are true?",
      options: [
        { t: "Cross-site scripting (XSS) injects malicious script into a web page so it runs in other users' browsers.", c: true, p: "Security · Web attacks", e: "Defenses: output encoding/escaping, input validation, Content-Security-Policy." },
        { t: "CSRF tricks a logged-in user's browser into sending an unwanted authenticated request; anti-CSRF tokens and SameSite cookies defend against it.", c: true, p: "Security · Web attacks", e: "The browser automatically attaches the session cookie, so the forged request looks legitimate unless a secret token is required." },
        { t: "Phishing uses fake messages or websites to trick people into revealing credentials.", c: true, p: "Security · Social engineering", e: "It is social engineering, often via email links to look-alike login pages." },
        { t: "A distributed denial-of-service (DDoS) attack uses many compromised hosts (a botnet) to exhaust a target's resources.", c: true, p: "Security · Denial of service", e: "Traffic from many sources is hard to filter and can saturate bandwidth, CPU or connection tables." },
        { t: "A SYN flood exploits the TCP three-way handshake by leaving many half-open connections.", c: true, p: "Security · Denial of service", e: "The attacker sends SYNs but never completes the handshake, filling the server's backlog; SYN cookies mitigate it." }
      ]
    },
    {
      id: "X6-34",
      section: "Tools · Git branches and HEAD",
      q: "Which of the following statements about Git are true?",
      options: [
        { t: "A branch is a lightweight movable pointer to a commit; it advances automatically when you commit on it.", c: true, p: "Tools · Git", e: "A branch is just a reference (a file holding a commit hash); history is reached by following parent links." },
        { t: "A branch can contain only one commit.", c: false, p: "Tools · Git", e: "A branch points to one commit (its tip), but all commits reachable from that tip through parents are 'on' the branch." },
        { t: "HEAD normally refers to the currently checked-out branch.", c: true, p: "Tools · Git", e: "HEAD is a symbolic reference (e.g. ref: refs/heads/main); in 'detached HEAD' state it points directly to a commit." },
        { t: "Creating a new branch copies every file of the repository.", c: false, p: "Tools · Git", e: "Creating a branch only writes a new pointer to an existing commit; that is why Git branching is cheap." },
        { t: "git branch feature both creates the branch feature and switches to it.", c: false, p: "Tools · Git", e: "git branch only creates it; use git switch -c feature (or git checkout -b feature) to create and switch." }
      ]
    },
    {
      id: "X6-35",
      section: "Tools · Git working tree, index and repository",
      q: "Which of the following statements about Git's working tree, staging area and repository are true?",
      options: [
        { t: "git add copies the current content of files from the working tree into the staging area (index).", c: true, p: "Tools · Git", e: "The index holds the snapshot that the next commit will record." },
        { t: "git commit records the staged snapshot in the repository as a new commit.", c: true, p: "Tools · Git", e: "The commit stores a tree of the indexed content, author/message, and a parent pointer." },
        { t: "The working tree is the set of checked-out files that you edit directly.", c: true, p: "Tools · Git", e: "Changes there are untracked or unstaged until git add." },
        { t: "git commit automatically includes all modified files, even those not staged.", c: false, p: "Tools · Git", e: "Only staged changes are committed (git commit -a stages modified tracked files first)." },
        { t: "Adding a file to .gitignore makes Git stop tracking it even if it has already been committed.", c: false, p: "Tools · Git", e: ".gitignore only affects untracked files; an already-tracked file must be removed from the index (git rm --cached)." }
      ]
    },
    {
      id: "X6-36",
      section: "Tools · Git remotes, merge and rebase",
      q: "Which of the following statements about Git are true?",
      options: [
        { t: "git clone copies a remote repository, including its full history, to a new local repository.", c: true, p: "Tools · Git", e: "It also sets up the remote named origin and remote-tracking branches." },
        { t: "git fetch downloads new commits from a remote but does not change your current branch or working tree.", c: true, p: "Tools · Git", e: "It updates remote-tracking branches such as origin/main only." },
        { t: "git pull is essentially git fetch followed by a merge (or a rebase, if configured).", c: true, p: "Tools · Git", e: "It integrates the fetched upstream commits into the current branch." },
        { t: "git rebase replays commits onto a new base, rewriting their history, so rebasing commits already pushed to a shared branch is discouraged.", c: true, p: "Tools · Git", e: "Rebased commits get new hashes; collaborators' copies would diverge. A merge instead preserves history and adds a merge commit." },
        { t: "git push downloads commits from the remote into the local repository.", c: false, p: "Tools · Git", e: "push uploads local commits to the remote; fetch/pull download." }
      ]
    }
  ]
});
