/*
 * Foundations Ch 5 — Computer Organization
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Simple computer op-codes (Table 5.4): 0 HALT, 1 LOAD RD MS, 2 STORE MD RS, 3 ADDI, 4 ADDF, 5 MOVE, 6 NOT,
 * 7 AND, 8 OR, 9 XOR, A INC, B DEC, C ROTATE R n (0 = right, 1 = left), D JUMP R n (if R0 != R then PC = n).
 * Keyboard = memory address FE, monitor = memory address FF (memory-mapped).
 */
QuizBank.register({
  id: "f5",
  title: "Foundations Ch 5 — Computer Organization",
  pdfOffset: 100,
  questions: [
    // ---------------- 5.1 Introduction ----------------
    {
      id: "F5-01",
      section: "5.1 Introduction",
      q: "According to the textbook, which of the following are the three subsystems that make up a stand-alone computer?",
      options: [
        { t: "Central processing unit (CPU)", c: true, p: 102,
          e: "Correct. The CPU is one of the three broad subsystems (Figure 5.1)." },
        { t: "Main memory", c: true, p: 102,
          e: "Correct. Main memory is the second major subsystem." },
        { t: "Input/output subsystem", c: true, p: 102,
          e: "Correct. The I/O subsystem is the third subsystem; it lets the computer talk to the outside world and store data when power is off." },
        { t: "Operating system", c: false, p: 102,
          e: "Incorrect. The operating system is software, not one of the hardware subsystems." },
        { t: "System bus", c: false, p: 114,
          e: "Incorrect. Buses interconnect the subsystems (Section 5.5); they are not counted as one of the three subsystems." }
      ]
    },
    // ---------------- 5.2 Central Processing Unit ----------------
    {
      id: "F5-02",
      section: "5.2 Central Processing Unit",
      q: "The arithmetic logic unit (ALU) performs which of the following operations on data?",
      options: [
        { t: "Logic operations such as AND, OR and XOR", c: true, p: 103,
          e: "Correct. The ALU performs logic, shift, and arithmetic operations; logic operations treat data as bit patterns." },
        { t: "Logical and arithmetic shift operations", c: true, p: 103,
          e: "Correct. Shift operations are one of the three groups of ALU operations." },
        { t: "Addition of two integers", c: true, p: 103,
          e: "Correct. Arithmetic operations on integers and reals are done by the ALU." },
        { t: "Decoding the instruction held in the instruction register", c: false, p: 120,
          e: "Incorrect. Decoding is done by the control unit, not the ALU." },
        { t: "Keeping the address of the next instruction to be executed", c: false, p: 103,
          e: "Incorrect. That is the job of the program counter (a register), not the ALU." }
      ]
    },
    {
      id: "F5-03",
      section: "5.2 Central Processing Unit",
      q: "Which CPU register keeps track of the instruction being executed and, after it executes, is incremented to point to the address of the next instruction?",
      options: [
        { t: "Instruction register (IR)", c: false, p: 103,
          e: "Incorrect. The IR holds the instruction itself (fetched from memory) for decoding, not its address." },
        { t: "Program counter (PC)", c: true, p: 103,
          e: "Correct. The PC holds the address of the instruction and is incremented to point to the next instruction in memory." },
        { t: "Data register R0", c: false, p: 103,
          e: "Incorrect. Data registers R0 to Rn hold input data and (intermediate) results." },
        { t: "Memory address register (MAR)", c: false, p: 103,
          e: "Incorrect. The MAR is a register in some real CPUs that holds a memory address for a bus transfer (not in the textbook); it is not the register that tracks the next instruction." },
        { t: "Accumulator", c: false, p: 103,
          e: "Incorrect. An accumulator is a data register that holds arithmetic results in some designs (not in the textbook)." }
      ]
    },
    // ---------------- 5.3 Main Memory ----------------
    {
      id: "F5-04",
      section: "5.3 Main Memory",
      q: "A computer has 32 MB of memory. How many bits are needed to address any single byte in memory?",
      options: [
        { t: "15", c: false, p: 105,
          e: "Incorrect. 2^15 = 32 KB, not 32 MB." },
        { t: "20", c: false, p: 105,
          e: "Incorrect. 20 bits address only 2^20 = 1 MB." },
        { t: "25", c: true, p: 105,
          e: "Correct. 32 MB = 2^5 × 2^20 = 2^25 bytes, so log2(2^25) = 25 bits are needed (Example 5.1)." },
        { t: "32", c: false, p: 105,
          e: "Incorrect. 32 bits would address 2^32 bytes = 4 GB." },
        { t: "35", c: false, p: 105,
          e: "Incorrect. 35 bits would address 2^35 bytes = 32 GB." }
      ]
    },
    {
      id: "F5-05",
      section: "5.3 Main Memory",
      q: "Which of the following give the correct number of bits needed to address each single word of the memory described?",
      options: [
        { t: "64 MB memory, 4-byte words: 24 bits", c: true, p: 105,
          e: "Correct. 64 MB = 2^26 bytes; 2^26 / 2^2 = 2^24 words, so 24 bits." },
        { t: "512 MB memory, 2-byte words: 28 bits", c: true, p: 105,
          e: "Correct. 512 MB = 2^29 bytes; 2^29 / 2^1 = 2^28 words, so 28 bits." },
        { t: "1 GB memory, 1-byte words: 30 bits", c: true, p: 105,
          e: "Correct. 1 GB = 2^30 bytes = 2^30 words, so 30 bits." },
        { t: "256 KB memory, 2-byte words: 17 bits", c: true, p: 105,
          e: "Correct. 256 KB = 2^18 bytes; 2^18 / 2 = 2^17 words, so 17 bits." },
        { t: "16 GB memory, 8-byte words: 34 bits", c: false, p: 105,
          e: "Incorrect. 16 GB = 2^34 bytes; 2^34 / 2^3 = 2^31 words, so 31 bits. 34 bits would address every byte, not every word." }
      ]
    },
    {
      id: "F5-06",
      section: "5.3 Main Memory",
      q: "Each address names one word. Which of the following memory sizes are computed correctly from the address length and word size?",
      options: [
        { t: "12-bit addresses, 2-byte words: 8 KB", c: true, p: 105,
          e: "Correct. 2^12 = 4096 words × 2 bytes = 8192 bytes = 8 KB." },
        { t: "20-bit addresses, 1-byte words: 1 MB", c: true, p: 104,
          e: "Correct. 2^20 bytes = 1 048 576 bytes = 1 MB (Table 5.1)." },
        { t: "24-bit addresses, 4-byte words: 64 MB", c: true, p: 105,
          e: "Correct. 2^24 words × 2^2 bytes = 2^26 bytes = 64 MB." },
        { t: "30-bit addresses, 1-byte words: 1 TB", c: false, p: 104,
          e: "Incorrect. 2^30 bytes = 1 GB; 1 TB would need 2^40 bytes (40 bits)." },
        { t: "32-bit addresses, 2-byte words: 4 GB", c: false, p: 105,
          e: "Incorrect. 2^32 words × 2 bytes = 2^33 bytes = 8 GB." }
      ]
    },
    {
      id: "F5-07",
      section: "5.3 Main Memory",
      q: "Which of the following statements about memory addresses are **NOT** true?",
      options: [
        { t: "Memory addresses are represented as unsigned binary integers.", c: false, p: 105,
          e: "This statement is true, so it is not an answer. There are no negative addresses." },
        { t: "The address space is the total number of uniquely identifiable locations in memory.", c: false, p: 104,
          e: "This statement is true, so it is not an answer." },
        { t: "A 64 KB byte-addressable memory has addresses ranging from 0 to 65 536.", c: true, p: 104,
          e: "This is NOT true, so it is an answer. 64 KB = 65 536 locations, so the addresses run from 0 to 65 535 (0000...0 to 1111...1 with 16 bits)." },
        { t: "If a computer has N words of memory, an address needs log2 N bits.", c: false, p: 105,
          e: "This statement is true, so it is not an answer." },
        { t: "In memory units, 1 kilobyte is exactly 10^3 = 1000 bytes.", c: true, p: 104,
          e: "This is NOT true, so it is an answer. 1 KB is exactly 2^10 = 1024 bytes; 10^3 is only the approximation (Table 5.1)." }
      ]
    },
    {
      id: "F5-08",
      section: "5.3 Main Memory",
      q: "Which of the following statements about memory types are **NOT** true?",
      options: [
        { t: "ROM is nonvolatile: its contents are not lost when the power is turned off.", c: false, p: 106,
          e: "This statement is true, so it is not an answer. ROM is used, for example, for the boot program." },
        { t: "DRAM stores bits in capacitors, so its cells must be refreshed periodically.", c: false, p: 106,
          e: "This statement is true, so it is not an answer. Capacitors lose charge over time." },
        { t: "SRAM uses flip-flops, needs no refresh, and is faster but more expensive than DRAM.", c: false, p: 105,
          e: "This statement is true, so it is not an answer." },
        { t: "EEPROM must be physically removed from the computer before it can be erased.", c: true, p: 106,
          e: "This is NOT true, so it is an answer. EEPROM is erased electrically without removal; it is EPROM that is removed and erased with ultraviolet light." },
        { t: "PROM is programmed by the manufacturer before the computer is shipped.", c: true, p: 106,
          e: "This is NOT true, so it is an answer. PROM is blank when shipped; the user programs it once with special equipment." }
      ]
    },
    {
      id: "F5-09",
      section: "5.3 Main Memory",
      q: "Which of the following statements about the memory hierarchy and cache memory are true?",
      options: [
        { t: "Registers inside the CPU are a very small amount of costly, high-speed memory.", c: true, p: 107,
          e: "Correct. Registers are at the top of the hierarchy: fastest and most costly (Figure 5.4)." },
        { t: "Cache memory is faster than main memory but slower than the CPU and its registers.", c: true, p: 107,
          e: "Correct. Cache sits between registers and main memory in speed." },
        { t: "Cache memory is placed between the CPU and main memory and holds a copy of a portion of main memory.", c: true, p: 107,
          e: "Correct (Figure 5.5)." },
        { t: "Cache works well because computers typically spend about 80% of their time accessing about 20% of the data.", c: true, p: 107,
          e: "Correct. This is the '80–20 rule'; the same data is accessed over and over." },
        { t: "On a cache miss, only the single requested word is copied from main memory into the cache.", c: false, p: 107,
          e: "Incorrect. On a miss the CPU copies a whole block starting with the desired word, because the following words will probably be needed next." }
      ]
    },
    // ---------------- 5.4 Input/Output Subsystem ----------------
    {
      id: "F5-10",
      section: "5.4 Input/Output Subsystem",
      q: "Which of the following statements about magnetic disks are true?",
      options: [
        { t: "Each surface is divided into tracks and each track into sectors, separated by intertrack and intersector gaps.", c: true, p: 109,
          e: "Correct (Figure 5.6)." },
        { t: "The smallest storage area that can be accessed at one time is a sector.", c: true, p: 109,
          e: "Correct. A block of data may occupy one or more sectors." },
        { t: "A magnetic disk is a sequential access device.", c: false, p: 109,
          e: "Incorrect. A disk is a random access device; magnetic tape is sequential." },
        { t: "Transfer time is the time to move the read/write head to the desired track.", c: false, p: 109,
          e: "Incorrect. That is the seek time; transfer time is the time to move data from the disk to the CPU/memory." },
        { t: "Rotational speed is the time needed to move data from the disk to memory.", c: false, p: 109,
          e: "Incorrect. Rotational speed defines how fast the disk spins." }
      ]
    },
    {
      id: "F5-11",
      section: "5.4 Input/Output Subsystem",
      q: "A disk has 4 recording surfaces, 1000 tracks per surface, 500 sectors per track and 512 bytes per sector, and spins at 7200 rpm. Which of the following are correct? (Average rotational delay = half a revolution; access time = seek time + rotational delay + transfer time.)",
      options: [
        { t: "The disk has 2 000 000 sectors in total.", c: true, p: 109,
          e: "Correct. 4 × 1000 × 500 = 2 000 000 sectors." },
        { t: "The capacity is 1 024 000 000 bytes.", c: true, p: 109,
          e: "Correct. 2 000 000 sectors × 512 bytes = 1 024 000 000 bytes." },
        { t: "One revolution takes about 8.33 ms.", c: true, p: 109,
          e: "Correct. 60 s / 7200 = 0.008333 s = 8.33 ms." },
        { t: "The average rotational delay is about 4.17 ms.", c: true, p: 109,
          e: "Correct. Half a revolution = 8.33 / 2 = 4.17 ms. (The rotational-delay formula is standard, not stated in the textbook.)" },
        { t: "With an average seek time of 8 ms and a transfer time of 0.1 ms, the average access time is about 12.27 ms.", c: true, p: 109,
          e: "Correct. 8 + 4.17 + 0.1 = 12.27 ms. Seek time and transfer time are the textbook's performance factors." }
      ]
    },
    {
      id: "F5-12",
      section: "5.4 Input/Output Subsystem",
      q: "Which of the following statements about magnetic tape are true?",
      options: [
        { t: "It is a sequential access device: to reach a block, all previous blocks must be passed.", c: true, p: 109,
          e: "Correct. There is no addressing mechanism for individual blocks." },
        { t: "It is slower than a magnetic disk but cheaper, and is used today to back up large amounts of data.", c: true, p: 109,
          e: "Correct." },
        { t: "Its nine tracks store nine data bits of each byte.", c: false, p: 109,
          e: "Incorrect. The nine vertical locations store 8 data bits of a byte plus 1 bit for error detection." },
        { t: "Each block has an address, so any block can be accessed directly.", c: false, p: 109,
          e: "Incorrect. Tape has no addressing mechanism for blocks." },
        { t: "It uses laser light to store and retrieve data.", c: false, p: 109,
          e: "Incorrect. Tape is magnetic; laser light is used by optical devices such as CDs and DVDs." }
      ]
    },
    {
      id: "F5-13",
      section: "5.4 Input/Output Subsystem",
      q: "Which of the following statements about CD-ROM, CD-R and CD-RW are true?",
      options: [
        { t: "A CD-ROM master disk is created with a high-power infrared laser that makes pits and lands.", c: true, p: 110,
          e: "Correct. A mold is then made from the master, and polycarbonate is injected into the mold." },
        { t: "CD-R is write once, read many (WORM).", c: true, p: 112,
          e: "Correct. A CD-R can be written only once but read many times." },
        { t: "A CD-R has a gold reflective layer and simulates pits with dark spots burned into a dye layer.", c: true, p: 112,
          e: "Correct. There are no physical pits; a high-power laser darkens the dye." },
        { t: "A CD-RW uses an alloy with two stable states, crystalline (transparent) and amorphous (nontransparent).", c: true, p: 113,
          e: "Correct. The alloy is silver, indium, antimony and tellurium." },
        { t: "A CD-RW is erased with a low-power laser that changes amorphous spots back to crystalline.", c: false, p: 113,
          e: "Incorrect. Erasing uses a medium-power laser; the low-power laser is used for reading." }
      ]
    },
    {
      id: "F5-14",
      section: "5.4 Input/Output Subsystem",
      q: "Which of the following correctly describe DVD technology as presented in the textbook?",
      options: [
        { t: "Its pits are smaller than those of a CD: 0.4 microns instead of 0.8 microns.", c: true, p: 113,
          e: "Correct." },
        { t: "Its tracks are closer to each other than on a CD.", c: true, p: 113,
          e: "Correct." },
        { t: "It uses a red laser instead of an infrared laser.", c: true, p: 113,
          e: "Correct. (Blu-ray, not in the textbook, goes further and uses a blue-violet laser.)" },
        { t: "It can have one or two recording layers and be single-sided or double-sided.", c: true, p: 113,
          e: "Correct." },
        { t: "A single-sided, single-layer DVD holds 4.7 GB.", c: true, p: 114,
          e: "Correct (Table 5.3). Dual-layer gives 8.5 GB, double-sided single-layer 9.4 GB, double-sided dual-layer 17 GB." }
      ]
    },
    {
      id: "F5-15",
      section: "5.4 Input/Output Subsystem",
      q: "A single-speed (1x) CD-ROM drive reads 153 600 bytes per second. Which of the following are correct?",
      options: [
        { t: "An 8x drive reads 12 288 000 bytes in 10 seconds.", c: true, p: 111,
          e: "Correct. 8 × 153 600 = 1 228 800 B/s; × 10 s = 12 288 000 bytes." },
        { t: "A 4x drive reads 6 144 000 bytes in 5 seconds.", c: false, p: 111,
          e: "Incorrect. 4 × 153 600 = 614 400 B/s; × 5 s = 3 072 000 bytes. (6 144 000 B/s is the 40x rate.)" },
        { t: "A 40x drive reads about 6 MB per second.", c: true, p: 111,
          e: "Correct. 40 × 153 600 = 6 144 000 B/s ≈ 6 MB/s (Table 5.2)." },
        { t: "A double-sided, dual-layer DVD holds 17 GB.", c: true, p: 114,
          e: "Correct (Table 5.3)." },
        { t: "A CD-ROM holds about 4.7 GB.", c: false, p: 113,
          e: "Incorrect. A CD-ROM holds about 650 MB; 4.7 GB is a single-sided, single-layer DVD." }
      ]
    },
    // ---------------- 5.5 Subsystem Interconnection ----------------
    {
      id: "F5-16",
      section: "5.5 Subsystem Interconnection",
      q: "What kinds of buses are used to connect the CPU and memory?",
      options: [
        { t: "Data bus", c: true, p: 114,
          e: "Correct. Its width depends on the word size (e.g. 32 lines for a 32-bit word)." },
        { t: "Address bus", c: true, p: 115,
          e: "Correct. With 2^n words of memory it needs n lines." },
        { t: "Control bus", c: true, p: 115,
          e: "Correct. It carries commands such as read/write; 2^m control actions need m lines." },
        { t: "Video bus", c: false, p: 114,
          e: "Incorrect. Not one of the three CPU–memory buses (not in the textbook)." },
        { t: "Instruction bus", c: false, p: 114,
          e: "Incorrect. Instructions travel over the data bus like any other word; there is no separate instruction bus in the textbook's model." }
      ]
    },
    {
      id: "F5-17",
      section: "5.5 Subsystem Interconnection",
      q: "An imaginary computer has 32 data registers, 4096 words of memory and 64 different instructions. An instruction has the format \"opcode M R\" (one memory address and one register). Data and instructions use the same word size. Which of the following are correct?",
      options: [
        { t: "The minimum instruction size is 23 bits.", c: true, p: 115,
          e: "Correct. Opcode: log2 64 = 6 bits; memory address: log2 4096 = 12 bits; register: log2 32 = 5 bits; 6 + 12 + 5 = 23 bits." },
        { t: "The program counter needs 12 bits.", c: true, p: 103,
          e: "Correct. The PC holds a memory address, and 4096 = 2^12 words need 12 bits." },
        { t: "The address bus needs 12 lines.", c: true, p: 115,
          e: "Correct. 2^12 words → 12 address lines." },
        { t: "The control bus needs at least 6 lines.", c: true, p: 115,
          e: "Correct. 64 = 2^6 different operations need m = 6 lines." },
        { t: "Each data register is 18 bits.", c: false, p: 114,
          e: "Incorrect. Data and instructions share the word size, which is 23 bits, so each data register (and the data bus) is 23 bits." }
      ]
    },
    {
      id: "F5-18",
      section: "5.5 Subsystem Interconnection",
      q: "Which of the following statements about I/O controllers are **NOT** true?",
      options: [
        { t: "SCSI is a parallel interface (8, 16 or 32 connections) using a daisy chain with a terminator at both ends.", c: false, p: 116,
          e: "This statement is true, so it is not an answer. Each SCSI device also needs a unique target ID." },
        { t: "FireWire (IEEE 1394) is a high-speed serial interface that sends packets and can connect up to 63 devices without termination.", c: false, p: 116,
          e: "This statement is true, so it is not an answer." },
        { t: "USB-2 can connect up to 127 devices in a tree with the controller (root hub) as the root, and devices are hot-swappable.", c: false, p: 117,
          e: "This statement is true, so it is not an answer." },
        { t: "USB is a parallel interface whose cable carries 32 data wires.", c: true, p: 117,
          e: "This is NOT true, so it is an answer. USB is serial; its cable has four wires: two for power (+5 V, ground) and two twisted data wires." },
        { t: "HDMI is an analog video standard.", c: true, p: 118,
          e: "This is NOT true, so it is an answer. HDMI is a digital replacement for analog video standards, carrying digital video and audio." }
      ]
    },
    {
      id: "F5-19",
      section: "5.5 Subsystem Interconnection",
      q: "Which of the following statements about isolated I/O and memory-mapped I/O are true?",
      options: [
        { t: "In isolated I/O, the instructions to read/write memory are different from those to read/write I/O devices.", c: true, p: 118,
          e: "Correct. E.g. 'Read 101' reads memory word 101 while 'Input 101' reads I/O device 101." },
        { t: "In isolated I/O, I/O addresses may overlap memory addresses without ambiguity.", c: true, p: 118,
          e: "Correct. The instruction itself tells which space is meant." },
        { t: "In memory-mapped I/O, the CPU treats each register in an I/O controller as a word in memory.", c: true, p: 119,
          e: "Correct. There is only one 'Read' instruction; the address decides whether memory or a controller register is read." },
        { t: "A disadvantage of memory-mapped I/O is that part of the memory address space is used by controller registers.", c: true, p: 119,
          e: "Correct. E.g. five controllers with four registers each use 20 addresses, reducing memory by 20 words." },
        { t: "Memory-mapped I/O needs more instructions than isolated I/O.", c: false, p: 119,
          e: "Incorrect. Its advantage is a smaller number of instructions, since all memory instructions also work for I/O." }
      ]
    },
    {
      id: "F5-20",
      section: "5.5 Subsystem Interconnection",
      q: "Which of the following I/O addressing calculations are correct?",
      options: [
        { t: "Isolated I/O with 12-bit I/O addresses and 8 registers per controller: 512 controllers can be accessed.", c: true, p: 118,
          e: "Correct. I/O has its own address space: 2^12 = 4096 addresses / 8 registers = 512 controllers." },
        { t: "Memory-mapped I/O with a 12-bit address bus and 4000 words of memory, 4 registers per controller: 24 controllers.", c: true, p: 119,
          e: "Correct. 4096 − 4000 = 96 free addresses; 96 / 4 = 24 controllers." },
        { t: "Memory-mapped I/O with five controllers of four registers each uses 20 memory addresses.", c: true, p: 119,
          e: "Correct. 5 × 4 = 20 addresses (the textbook's own example)." },
        { t: "Memory-mapped I/O with an 11-bit address bus and 2000 words of memory, 4 registers per controller: 48 controllers.", c: false, p: 119,
          e: "Incorrect. 2^11 = 2048; 2048 − 2000 = 48 free addresses; 48 / 4 = 12 controllers (48 is the number of addresses, not controllers)." },
        { t: "In isolated I/O, every controller added reduces the amount of usable memory.", c: false, p: 118,
          e: "Incorrect. That is the drawback of memory-mapped I/O; isolated I/O addresses do not take memory addresses." }
      ]
    },
    // ---------------- 5.6 Program Execution ----------------
    {
      id: "F5-21",
      section: "5.6 Program Execution",
      q: "Which of the following statements about the machine cycle are true?",
      options: [
        { t: "In the fetch phase, the next instruction is copied into the instruction register; its address is held in the program counter.", c: true, p: 120,
          e: "Correct." },
        { t: "The program counter is incremented in the fetch phase, right after the instruction is copied.", c: true, p: 120,
          e: "Correct. After copying, the PC is incremented to refer to the next instruction." },
        { t: "The instruction in the IR is decoded by the ALU.", c: false, p: 120,
          e: "Incorrect. Decoding is done by the control unit." },
        { t: "Every execute phase uses the ALU.", c: false, p: 120,
          e: "Incorrect. Some instructions, e.g. loading a data item from memory, do not need the ALU." },
        { t: "In the simple computer, one machine cycle can execute several instructions.", c: false, p: 132,
          e: "Incorrect. The simple computer uses one cycle per instruction; five instructions need five cycles." }
      ]
    },
    {
      id: "F5-22",
      section: "5.6 Program Execution",
      q: "Which is the correct order of the phases of a simplified machine cycle?",
      options: [
        { t: "Fetch → Decode → Execute", c: true, p: 119,
          e: "Correct (Figure 5.19). The cycle repeats until there are no more instructions." },
        { t: "Decode → Fetch → Execute", c: false, p: 119,
          e: "Incorrect. An instruction must be fetched into the IR before it can be decoded." },
        { t: "Fetch → Execute → Decode", c: false, p: 119,
          e: "Incorrect. The instruction must be decoded before it can be executed." },
        { t: "Execute → Fetch → Decode", c: false, p: 119,
          e: "Incorrect. Execution is the last phase." },
        { t: "None of the above", c: false, p: 119,
          e: "Incorrect. Fetch → Decode → Execute is correct." }
      ]
    },
    {
      id: "F5-23",
      section: "5.6 Program Execution",
      q: "Which of the following statements about synchronizing the CPU with I/O devices are true?",
      options: [
        { t: "In programmed I/O, the CPU keeps checking the device status until it is ready, wasting CPU time.", c: true, p: 121,
          e: "Correct. The CPU does nothing else until the transfer is complete." },
        { t: "In interrupt-driven I/O, the I/O device informs (interrupts) the CPU when it is ready.", c: true, p: 121,
          e: "Correct. Meanwhile the CPU can do other jobs." },
        { t: "In interrupt-driven I/O, data is still transferred between the device and the CPU.", c: true, p: 121,
          e: "Correct. Like programmed I/O, data goes through the CPU (to memory after input, from memory before output)." },
        { t: "DMA transfers a large block between a high-speed device (such as a disk) and memory without passing it through the CPU.", c: true, p: 122,
          e: "Correct. A DMA controller does the transfer." },
        { t: "With DMA, the CPU is never idle.", c: false, p: 123,
          e: "Incorrect. The CPU is idle for a short time while the DMA controller uses the buses to transfer data to memory." }
      ]
    },
    {
      id: "F5-24",
      section: "5.6 Program Execution",
      q: "To start a DMA input/output operation, the CPU sends a message to the DMA controller. Which of the following does that message contain?",
      options: [
        { t: "The type of transfer (input or output)", c: true, p: 123,
          e: "Correct." },
        { t: "The beginning address of the memory location", c: true, p: 123,
          e: "Correct." },
        { t: "The number of bytes to be transferred", c: true, p: 123,
          e: "Correct." },
        { t: "The data block itself", c: false, p: 123,
          e: "Incorrect. The data goes directly between the DMA controller and memory, not through the CPU's message." },
        { t: "The machine-language program the DMA controller should run", c: false, p: 123,
          e: "Incorrect. The DMA controller is not given a program; it only needs the transfer type, start address and byte count." }
      ]
    },
    {
      id: "F5-25",
      section: "5.6 Program Execution",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "The arithmetic logic unit (ALU) performs logic, shift, and arithmetic operations on data.", c: false, p: 103,
          e: "This statement is true, so it is not an answer." },
        { t: "SRAM stores bits in flip-flops, while DRAM stores bits in capacitors that must be refreshed.", c: false, p: 105,
          e: "This statement is true, so it is not an answer." },
        { t: "Cache memory is faster than the CPU registers.", c: true, p: 107,
          e: "This is NOT true, so it is an answer. Cache is faster than main memory but slower than the CPU and its registers." },
        { t: "SCSI, FireWire, USB and HDMI are interfaces used to connect devices to a computer.", c: false, p: 116,
          e: "This statement is true, so it is not an answer. They are discussed as controllers/interfaces in Section 5.5.2." },
        { t: "In DMA, each word of the block passes through a CPU register on its way to memory.", c: true, p: 122,
          e: "This is NOT true, so it is an answer. DMA transfers the block between the device and memory directly, without passing it through the CPU." }
      ]
    },
    // ---------------- 5.7 Different Architectures ----------------
    {
      id: "F5-26",
      section: "5.7 Different Architectures",
      q: "Which of the following processors have a fixed instruction length?",
      options: [
        { t: "RISC processors", c: true, p: 124,
          e: "Correct. RISC uses a small set of simple instructions, typically all of the same length so they can be fetched and decoded quickly (fixed length is not stated in the textbook)." },
        { t: "CISC processors", c: false, p: 123,
          e: "Incorrect. CISC has a large set of simple and complex instructions, normally of variable length." },
        { t: "Intel Pentium series", c: false, p: 124,
          e: "Incorrect. The Pentium is the textbook's example of a CISC architecture (x86, variable-length instructions)." },
        { t: "ARM processors", c: true, p: 124,
          e: "Correct. ARM is a RISC design with fixed-length instructions in its standard instruction set (not in the textbook)." },
        { t: "VAX", c: false, p: 123,
          e: "Incorrect. VAX is a classic CISC with very variable-length instructions (not in the textbook)." }
      ]
    },
    {
      id: "F5-27",
      section: "5.7 Different Architectures",
      q: "Which of the following statements about CISC and RISC are true?",
      options: [
        { t: "CISC has a large set of instructions, including complex ones.", c: true, p: 123,
          e: "Correct. A single instruction exists for both simple and complex tasks." },
        { t: "In CISC, a complex instruction is transformed into microoperations stored in a micromemory (microprogramming).", c: true, p: 124,
          e: "Correct. The CPU performs only simple microoperations." },
        { t: "Programming in RISC is easier than programming in CISC.", c: false, p: 124,
          e: "Incorrect. RISC programming is more difficult and time-consuming because complex instructions must be simulated with simple ones." },
        { t: "The Intel Pentium series is an example of CISC architecture.", c: true, p: 124,
          e: "Correct." },
        { t: "In RISC, complex instructions are simulated using a subset of simple instructions.", c: true, p: 124,
          e: "Correct." }
      ]
    },
    {
      id: "F5-28",
      section: "5.7 Different Architectures",
      q: "Each instruction has three phases (fetch, decode, execute), each taking 1 ns. There are no jumps, and ideal pipelining overlaps the phases of consecutive instructions. Which of the following are correct?",
      options: [
        { t: "Without pipelining, 6 instructions take 18 ns.", c: true, p: 124,
          e: "Correct. 6 × 3 × 1 ns = 18 ns." },
        { t: "With pipelining, 6 instructions take 8 ns.", c: true, p: 124,
          e: "Correct. The first instruction finishes at 3 ns, then one more finishes every 1 ns: 3 + 5 = 8 ns." },
        { t: "For these 6 instructions, the speedup is 2.25.", c: true, p: 124,
          e: "Correct. 18 / 8 = 2.25." },
        { t: "Pipelining reduces the time of each individual instruction to 1 ns.", c: false, p: 124,
          e: "Incorrect. Each instruction still takes 3 ns; pipelining raises throughput (instructions per unit of time)." },
        { t: "With pipelining, 100 instructions take 300 ns.", c: false, p: 124,
          e: "Incorrect. 3 + 99 = 102 ns; 300 ns is the time without pipelining." }
      ]
    },
    {
      id: "F5-29",
      section: "5.7 Different Architectures",
      q: "Which of the following statements about Flynn's taxonomy are true?",
      options: [
        { t: "SISD has one control unit and one arithmetic logic unit; the textbook's simple computer is an example.", c: true, p: 125,
          e: "Correct. Instructions are executed sequentially." },
        { t: "In SIMD, one control unit sends the same instruction to multiple processing units that operate on different data.", c: true, p: 126,
          e: "Correct." },
        { t: "MISD has never been implemented.", c: true, p: 126,
          e: "Correct. The textbook shows only the concept (Figure 5.28)." },
        { t: "Some experts consider MIMD a true parallel processing architecture.", c: true, p: 127,
          e: "Correct. Several tasks can be performed simultaneously." },
        { t: "MIMD may use a single shared memory or multiple memory sections.", c: true, p: 127,
          e: "Correct." }
      ]
    },
    {
      id: "F5-30",
      section: "5.7 Different Architectures",
      q: "An array processor that applies the same instruction to an entire array of data at the same time belongs to which category of Flynn's taxonomy?",
      options: [
        { t: "SISD", c: false, p: 125,
          e: "Incorrect. SISD has a single data stream." },
        { t: "SIMD", c: true, p: 126,
          e: "Correct. One instruction stream, multiple data streams; the textbook names the array processor as an example." },
        { t: "MISD", c: false, p: 126,
          e: "Incorrect. MISD has several instruction streams on one data stream and has never been implemented." },
        { t: "MIMD", c: false, p: 127,
          e: "Incorrect. In MIMD each processor follows its own instruction stream." },
        { t: "None of the above", c: false, p: 126,
          e: "Incorrect. It is SIMD." }
      ]
    },
    // ---------------- 5.8 A Simple Computer ----------------
    {
      id: "F5-31",
      section: "5.8 A Simple Computer",
      q: "Which of the following statements about the textbook's simple computer are true?",
      options: [
        { t: "It has sixteen 16-bit data registers, R0 to R15.", c: true, p: 128,
          e: "Correct. They have hexadecimal addresses 0 to F." },
        { t: "Its program counter holds 8 bits.", c: true, p: 128,
          e: "Correct. The PC holds a memory address, and memory addresses are two hexadecimal digits (8 bits)." },
        { t: "Its instruction register holds a 16-bit value.", c: true, p: 128,
          e: "Correct. Each instruction is 16 bits: four 4-bit fields." },
        { t: "The 4-bit opcode field allows up to 16 instructions (14 are used).", c: true, p: 129,
          e: "Correct. 2^4 = 16 possible opcodes." },
        { t: "Memory locations (00)16 to (3F)16, i.e. the first 64 locations, are for program instructions.", c: true, p: 129,
          e: "Correct. Locations (40)16 to (FD)16 store data; FE and FF are the keyboard and monitor." }
      ]
    },
    {
      id: "F5-32",
      section: "5.8 A Simple Computer",
      q: "Using the simple computer's instruction set (Table 5.4), which of the following encodings are correct?",
      code: "Op  Instr   d2 d3 d4\n0   HALT\n1   LOAD    RD MS(2 digits)\n2   STORE   MD(2 digits) RS\n3   ADDI    RD RS1 RS2\n4   ADDF    RD RS1 RS2\nA   INC     R\nB   DEC     R\nC   ROTATE  R  n  0=right/1=left\nKeyboard = FE, Monitor = FF",
      options: [
        { t: "R3 ← M4A is (134A)16", c: true, p: 130,
          e: "Correct. LOAD = 1, RD = 3, MS = 4A." },
        { t: "M50 ← R7 is (2507)16", c: true, p: 130,
          e: "Correct. STORE = 2, MD = 50, RS = 7." },
        { t: "R5 ← R1 + R2 (two's complement integers) is (4512)16", c: false, p: 130,
          e: "Incorrect. Opcode 4 is ADDF (floating-point); integer addition is ADDI: (3512)16." },
        { t: "Rotate R2 three places to the left is (C230)16", c: false, p: 130,
          e: "Incorrect. A third operand of 0 means rotate right; rotate left 3 is (C231)16." },
        { t: "Read a value from the keyboard into R2 is (12FF)16", c: false, p: 129,
          e: "Incorrect. The keyboard is address FE, so it is (12FE)16; FF is the monitor." }
      ]
    },
    {
      id: "F5-33",
      section: "5.8 A Simple Computer",
      q: "What does the simple-computer instruction (2FF3)16 do?",
      options: [
        { t: "Sends the contents of R3 to the monitor", c: true, p: 136,
          e: "Correct. 2 = STORE, MD = FF (monitor), RS = 3: MFF ← R3." },
        { t: "Loads a value from the keyboard into R3", c: false, p: 136,
          e: "Incorrect. That would be LOAD with address FE: (13FE)16." },
        { t: "Stores R15 into memory location F3", c: false, p: 130,
          e: "Incorrect. In STORE the memory address comes first (d2 d3 = FF) and the register last (d4 = 3)." },
        { t: "Jumps to address F3 if R0 ≠ RF", c: false, p: 130,
          e: "Incorrect. JUMP has opcode D, not 2." },
        { t: "Halts the program", c: false, p: 130,
          e: "Incorrect. HALT is (0000)16." }
      ]
    },
    {
      id: "F5-34",
      section: "5.8 A Simple Computer",
      q: "The following program is stored at addresses 00–04 of the simple computer, with M40 = (0123)16 and M41 = (00DD)16. Which of the following are true?",
      code: "Addr  Code\n00    1040\n01    1141\n02    3201\n03    2422\n04    0000",
      options: [
        { t: "When the program halts, M42 = (0200)16.", c: true, p: 131,
          e: "Correct. 0123 + 00DD = 0200 (291 + 221 = 512)." },
        { t: "Right after the fetch phase of the third cycle, PC = (03)16.", c: true, p: 133,
          e: "Correct. Cycle 3 fetches the instruction at 02 and then increments the PC to 03." },
        { t: "During the fourth cycle, IR = (2422)16.", c: true, p: 133,
          e: "Correct. The fourth instruction (address 03) is STORE M42 ← R2." },
        { t: "The program needs five machine cycles.", c: true, p: 132,
          e: "Correct. One cycle per instruction, including HALT." },
        { t: "When the program halts, R0 = (00DD)16.", c: false, p: 132,
          e: "Incorrect. R0 ← M40, so R0 = (0123)16; R1 holds (00DD)16." }
      ]
    },
    {
      id: "F5-35",
      section: "5.8 A Simple Computer",
      q: "With M40 = (0012)16 and M41 = (0034)16, what is in M42 after the following simple-computer program halts?",
      code: "Addr  Code\n00    1040\n01    1141\n02    3201\n03    A200\n04    2422\n05    0000",
      options: [
        { t: "(0046)16", c: false, p: 130,
          e: "Incorrect. 0012 + 0034 = 0046, but A200 then increments R2." },
        { t: "(0047)16", c: true, p: 130,
          e: "Correct. R0 = 0012, R1 = 0034, R2 = 0046, INC R2 → 0047, then M42 ← R2." },
        { t: "(0048)16", c: false, p: 130,
          e: "Incorrect. R2 is incremented only once." },
        { t: "(0035)16", c: false, p: 130,
          e: "Incorrect. That would be M41 + 1; the program adds both values first." },
        { t: "(0013)16", c: false, p: 130,
          e: "Incorrect. That would be M40 + 1." }
      ]
    },
    {
      id: "F5-36",
      section: "5.8 A Simple Computer",
      q: "With M40 = (00F0)16 and M41 = (0F3C)16, the following simple-computer program runs until HALT. Which of the following are true?",
      code: "Addr  Code\n00    1040\n01    1141\n02    7201\n03    8301\n04    9401\n05    6500\n06    2422\n07    2433\n08    2444\n09    2455\n0A    0000",
      options: [
        { t: "M42 = (0030)16", c: true, p: 130,
          e: "Correct. 7201: R2 ← R0 AND R1 = 00F0 AND 0F3C = 0030." },
        { t: "M43 = (0FFC)16", c: true, p: 130,
          e: "Correct. 8301: R3 ← R0 OR R1 = 00F0 OR 0F3C = 0FFC." },
        { t: "M44 = (0F0C)16", c: false, p: 130,
          e: "Incorrect. 9401: R4 ← R0 XOR R1 = 00F0 XOR 0F3C = 0FCC." },
        { t: "M45 = (FF0F)16", c: true, p: 130,
          e: "Correct. 6500: R5 ← NOT R0 = NOT 00F0 = FF0F." },
        { t: "The program takes 10 machine cycles.", c: false, p: 132,
          e: "Incorrect. There are 11 instructions (00 to 0A, including HALT), one cycle each: 11 cycles." }
      ]
    },
    {
      id: "F5-37",
      section: "5.8 A Simple Computer",
      q: "With M40 = (00F1)16, the following simple-computer program runs until HALT. (In ROTATE, a third operand of 0 rotates right, 1 rotates left.) Which of the following are true?",
      code: "Addr  Code\n00    1140\n01    C140\n02    2421\n03    1240\n04    C221\n05    2432\n06    0000",
      options: [
        { t: "M42 = (100F)16", c: true, p: 130,
          e: "Correct. C140 rotates R1 right 4 bits: 0000 0000 1111 0001 → 0001 0000 0000 1111 = 100F." },
        { t: "M43 = (03C4)16", c: true, p: 130,
          e: "Correct. C221 rotates R2 left 2 bits: 0000 0000 1111 0001 → 0000 0011 1100 0100 = 03C4." },
        { t: "M42 = (0F10)16", c: false, p: 130,
          e: "Incorrect. 0F10 is the result of rotating left 4; C140 rotates right." },
        { t: "M43 = (403C)16", c: false, p: 130,
          e: "Incorrect. 403C is the result of rotating right 2; C221 rotates left." },
        { t: "ROTATE discards the bits shifted out of the register.", c: false, p: 130,
          e: "Incorrect. ROTATE is circular: bits leaving one end re-enter at the other (unlike a logical shift)." }
      ]
    },
    {
      id: "F5-38",
      section: "5.8 A Simple Computer",
      q: "Assume all registers start at 0, and M40 = (0004)16, M41 = (0015)16, M42 = (0000)16. JUMP (D R n) sets PC to n if R0 ≠ R. Which of the following are true after the program halts?",
      code: "Addr  Code\n00    1140\n01    1241\n02    1342\n03    3332\n04    B100\n05    D103\n06    2433\n07    0000",
      options: [
        { t: "M43 = (0054)16", c: true, p: 130,
          e: "Correct. The loop adds 0015 to R3 four times: 4 × 21 = 84 = (0054)16." },
        { t: "For a positive value in M40, the program computes M40 × M41.", c: true, p: 130,
          e: "Correct. R1 counts down from M40, and each pass adds M41 to R3 (multiplication by repeated addition)." },
        { t: "The jump back to address 03 is taken 3 times.", c: true, p: 130,
          e: "Correct. After DEC, R1 = 3, 2, 1 (≠ R0 = 0, jump taken) and then 0 (not taken)." },
        { t: "The program takes 17 machine cycles, counting HALT.", c: true, p: 132,
          e: "Correct. 3 loads + 4 passes × 3 instructions + STORE + HALT = 3 + 12 + 2 = 17." },
        { t: "When the program halts, R1 = (0000)16.", c: true, p: 130,
          e: "Correct. The loop ends exactly when R1 equals R0 = 0." }
      ]
    },
    {
      id: "F5-39",
      section: "5.8 A Simple Computer",
      q: "The following simple-computer program is run and the user types (0025)16 and then (001B)16. Which of the following are true?",
      code: "Addr  Code\n00    1FFE\n01    240F\n02    1FFE\n03    241F\n04    1040\n05    1141\n06    3201\n07    2422\n08    1F42\n09    2FFF\n0A    0000",
      options: [
        { t: "(1FFE)16 copies the value typed on the keyboard into R15.", c: true, p: 136,
          e: "Correct. LOAD RF ← MFE, and FE is the keyboard's memory-mapped address." },
        { t: "(240F)16 stores R15 into memory location 40.", c: true, p: 136,
          e: "Correct. STORE M40 ← RF: input always goes from the device into memory first." },
        { t: "Instructions (1F42)16 and (2FFF)16 together write M42 to the monitor.", c: true, p: 136,
          e: "Correct. RF ← M42, then MFF ← RF; FF is the monitor." },
        { t: "The monitor shows (0040)16.", c: true, p: 136,
          e: "Correct. 0025 + 001B = 0040 (37 + 27 = 64)." },
        { t: "The program takes 11 machine cycles.", c: true, p: 132,
          e: "Correct. 11 instructions including HALT, one cycle each." }
      ]
    },
    {
      id: "F5-40",
      section: "5.8 A Simple Computer",
      q: "The following simple-computer program is run and the user types (0005)16. Values are 16-bit two's complement integers. Which of the following are true?",
      code: "Addr  Code\n00    11FE\n01    B100\n02    B100\n03    2FF1\n04    0000",
      options: [
        { t: "The monitor shows (0003)16.", c: true, p: 130,
          e: "Correct. R1 ← 5, DEC twice → 3, then MFF ← R1." },
        { t: "The program computes B ← A − 2.", c: true, p: 130,
          e: "Correct. Two DEC instructions subtract 2 from the input." },
        { t: "If the user types (0001)16, the monitor shows (FFFF)16, i.e. −1.", c: true, p: 130,
          e: "Correct. 1 − 2 = −1, which is FFFF in 16-bit two's complement." },
        { t: "The program uses the ADDI instruction.", c: false, p: 130,
          e: "Incorrect. Opcode B is DEC; there is no opcode 3 (ADDI) in the program." },
        { t: "The result is written to address FE.", c: false, p: 129,
          e: "Incorrect. 2FF1 stores to FF (the monitor); FE is the keyboard." }
      ]
    }
  ]
});
