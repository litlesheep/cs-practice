/*
 * Chapter 2 — Data Manipulation
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Vole op-codes (Appendix C): 1 LOAD (memory), 2 LOAD (value), 3 STORE, 4 MOVE, 5 ADD (two's comp.),
 * 6 ADD (floating-point), 7 OR, 8 AND, 9 XOR, A ROTATE right, B JUMP, C HALT.
 */
QuizBank.register({
  id: "ch2",
  title: "Chapter 2 — Data Manipulation",
  pdfOffset: 109, // 課本頁碼 110 = PDF 第 1 頁
  questions: [
    // ---------------- 2.1 Computer Architecture ----------------
    {
      id: "2-01",
      section: "2.1 Computer Architecture",
      q: "According to the textbook, which of the following are the parts of a CPU?",
      options: [
        { t: "Arithmetic/logic unit", c: true, p: 112,
          e: "Correct. The ALU contains the circuitry that performs operations on data, such as addition and subtraction (Figure 2.1)." },
        { t: "Control unit", c: true, p: 112,
          e: "Correct. The control unit contains the circuitry that coordinates the machine's activities." },
        { t: "Register unit", c: true, p: 112,
          e: "Correct. The register unit contains registers, data storage cells used for temporary storage inside the CPU." },
        { t: "Main memory", c: false, p: 112,
          e: "Incorrect. Main memory is outside the CPU; the two are connected by a bus (Figure 2.1)." },
        { t: "DMA controller", c: false, p: 137,
          e: "Incorrect. Controllers (which may use DMA) are attached to the bus as separate units; they are not one of the CPU's three parts." }
      ]
    },
    {
      id: "2-02",
      section: "2.1 Computer Architecture",
      q: "Which of the following statements about the CPU and its connection to main memory are **NOT** true?",
      options: [
        { t: "General-purpose registers hold the inputs to the arithmetic/logic unit and store the results it produces.", c: false, p: 113,
          e: "This statement is true, so it is not an answer. General-purpose registers are temporary holding places for ALU inputs and results." },
        { t: "To read a memory cell, the CPU supplies the cell's address together with a signal telling memory to retrieve the data.", c: false, p: 113,
          e: "This statement is true, so it is not an answer. Reading is done over the bus by sending the address plus a read signal." },
        { t: "The ALU can add two values while they remain in main memory, without first transferring them into registers.", c: true, p: 113,
          e: "NOT true, so it is an answer. The data must first be transferred into registers; the result goes to a register and is then stored back (Figure 2.2)." },
        { t: "The program counter and the instruction register are general-purpose registers.", c: true, p: 122,
          e: "NOT true, so it is an answer. They are special-purpose registers used in program execution (Section 2.3)." },
        { t: "CPUs in smartphones and tablets are called microprocessors because of their small size.", c: false, p: 112,
          e: "This statement is true, so it is not an answer. The text says that because of their small size these processors are called microprocessors." }
      ]
    },
    {
      id: "2-03",
      section: "2.1 Computer Architecture",
      q: "Which of the following statements about the stored-program concept are true?",
      options: [
        { t: "A program, just like data, can be encoded as a sequence of bits and stored in main memory.", c: true, p: 114,
          e: "Correct. This is the key realization behind the stored-program concept." },
        { t: "The program a machine follows can be changed merely by changing the contents of memory instead of rewiring the CPU.", c: true, p: 114,
          e: "Correct. If the control unit fetches, decodes and executes instructions from memory, changing memory changes the program." },
        { t: "Originally it was hard to see because programs were thought of as part of the CPU while data were stored in memory.", c: true, p: 114,
          e: "Correct. Programs and data were considered different entities, which made the idea difficult at first." },
        { t: "The stored-program concept requires programs and data to be kept in separate memory units.", c: false, p: 114,
          e: "Incorrect. Programs are stored in the same main memory as data; a sequence of bits may represent instructions or data." },
        { t: "The concept is obsolete; modern computers build their programs into the control unit.", c: false, p: 114,
          e: "Incorrect. The text says it has become the standard approach used today." }
      ]
    },
    {
      id: "2-04",
      section: "2.1 Computer Architecture",
      q: "Which of the following statements about the memory levels of a computer and cache memory are true?",
      options: [
        { t: "Registers hold the data immediately applicable to the operation at hand.", c: true, p: 114,
          e: "Correct. Stated in the Cache Memory sidebar." },
        { t: "Main memory holds data that will be needed in the near future.", c: true, p: 114,
          e: "Correct. Stated in the Cache Memory sidebar." },
        { t: "Mass storage holds data that will likely not be needed in the immediate future.", c: true, p: 114,
          e: "Correct. Stated in the Cache Memory sidebar." },
        { t: "Cache memory is a portion of high-speed memory (perhaps several hundred KB) located within the CPU itself.", c: true, p: 114,
          e: "Correct. The machine keeps a copy of the part of main memory that is of current interest in the cache." },
        { t: "With cache, transfers that would normally be between registers and main memory are made between registers and cache.", c: true, p: 114,
          e: "Correct. Changes to cache are transferred collectively to main memory later, so the machine cycle is not delayed by main memory." }
      ]
    },

    // ---------------- 2.2 Machine Language ----------------
    {
      id: "2-05",
      section: "2.2 Machine Language",
      q: "Which of the following statements about RISC and CISC architectures are true?",
      options: [
        { t: "A RISC CPU is designed to execute a minimal set of machine instructions.", c: true, p: 115,
          e: "Correct. Supporters argue such a machine is efficient, fast and less expensive to manufacture." },
        { t: "Intel processors used in PCs are examples of CISC architecture.", c: true, p: 116,
          e: "Correct. The text names Intel processors as CISC examples." },
        { t: "PowerPC processors (Apple, IBM, Motorola) are examples of CISC architecture.", c: false, p: 116,
          e: "Incorrect. PowerPC processors are examples of RISC architecture." },
        { t: "ARM designed a RISC architecture specifically for low power consumption.", c: true, p: 116,
          e: "Correct. That is why ARM-based processors appear in smartphones and other consumer electronics." },
        { t: "CISC machines use fixed-length instructions, while RISC machines use variable-length instructions.", c: false, p: 117,
          e: "Incorrect. It is the reverse: fixed-size instructions are characteristic of RISC, and Intel (CISC) instructions vary in length (Variable-Length Instructions sidebar)." }
      ]
    },
    {
      id: "2-06",
      section: "2.2 Machine Language",
      q: "Which of the following statements about the categories of machine instructions are true?",
      options: [
        { t: "Data transfer instructions normally erase the data from its original location.", c: false, p: 117,
          e: "Incorrect. The data is rarely erased; the process is more like copying, so 'move' is a misnomer." },
        { t: "A LOAD fills a register with the contents of a memory cell; a STORE transfers register contents to a memory cell.", c: true, p: 117,
          e: "Correct. In Figure 2.2, Steps 1 and 2 are LOADs and Step 4 is a STORE." },
        { t: "The textbook treats I/O instructions as part of the data transfer group.", c: true, p: 117,
          e: "Correct. Since I/O can be handled by the same instructions used for CPU-memory transfers, I/O is considered part of data transfer." },
        { t: "SHIFT and ROTATE instructions belong to the control group.", c: false, p: 117,
          e: "Incorrect. SHIFT and ROTATE are operations of the arithmetic/logic unit, so they belong to the arithmetic/logic group." },
        { t: "A conditional jump always changes the flow of execution.", c: false, p: 118,
          e: "Incorrect. A conditional jump changes where execution continues only if its condition is satisfied." }
      ]
    },
    {
      id: "2-07",
      section: "2.2 Machine Language",
      q: "Which of the following Vole instructions belong to the arithmetic/logic group?",
      options: [
        { t: "0x7123", c: true, p: 132,
          e: "Correct. Op-code 0x7 = OR (register 1 = register 2 OR register 3)." },
        { t: "0xA304", c: true, p: 132,
          e: "Correct. Op-code 0xA = ROTATE register 3 right by 4 bits; rotate/shift are arithmetic/logic operations." },
        { t: "0x5056", c: true, p: 121,
          e: "Correct. Op-code 0x5 = ADD (two's complement) registers 5 and 6, result in register 0." },
        { t: "0x9045", c: true, p: 132,
          e: "Correct. Op-code 0x9 = XOR registers 4 and 5, result in register 0." },
        { t: "0xB100", c: false, p: 124,
          e: "Incorrect. Op-code 0xB = JUMP (to 0x00 if register 1 equals register 0), which is in the control group." }
      ]
    },
    {
      id: "2-08",
      section: "2.2 Machine Language",
      q: "Which of the following translations of Vole machine instructions are correct?",
      options: [
        { t: "0x368A: STORE the contents of register 6 in the memory cell at address 0x8A.", c: true, p: 120,
          e: "Correct. Op-code 3 = STORE; next digit = register (6); last two digits = destination address (0x8A), like 0x35A7 in Figure 2.6." },
        { t: "0xBADE: JUMP to address 0xDE if the contents of register A equal those of register 0.", c: true, p: 124,
          e: "Correct. Op-code B compares the named register (A) with register 0 and jumps to XY = 0xDE if equal." },
        { t: "0x803C: AND the contents of registers 3 and C and leave the result in register 0.", c: true, p: 132,
          e: "Correct. Op-code 8 = AND; format RST: result register R = 0, source registers 3 and C." },
        { t: "0x40F4: MOVE (copy) the contents of register F into register 4.", c: true, p: 119,
          e: "Correct. Op-code 4 in Appendix C is MOVE with operand 0RS: copy register R (F) into register S (4)." },
        { t: "0x2BCD: LOAD register B with the contents of the memory cell at address 0xCD.", c: false, p: 121,
          e: "Incorrect. Op-code 2 loads the value itself: register B gets the bit pattern 0xCD. Loading from memory cell 0xCD would be 0x1BCD." }
      ]
    },
    {
      id: "2-09",
      section: "2.2 Machine Language",
      q: "Which of the following English instructions are correctly encoded in Vole machine language?",
      options: [
        { t: "LOAD register 3 with the value 0x56 → 0x2356", c: true, p: 121,
          e: "Correct. Op-code 2 (load a value), register 3, bit pattern 56." },
        { t: "ROTATE register 5 three bits to the right → 0xA503", c: true, p: 132,
          e: "Correct. Format A R 0 X: register 5, rotate 3 bits." },
        { t: "AND the contents of registers A and 5, leaving the result in register 0 → 0x8A50", c: false, p: 132,
          e: "Incorrect. Format is 8 R S T with the result register first: 0x80A5. 0x8A50 would put (reg 5 AND reg 0) in register A." },
        { t: "JUMP to address 0x24 if register 0 equals register A → 0xB024", c: false, p: 125,
          e: "Incorrect. It must be 0xBA24. 0xB024 compares register 0 with itself, so it is an unconditional jump to 0x24." },
        { t: "LOAD register 7 with the contents of memory cell 0x77 → 0x2777", c: false, p: 121,
          e: "Incorrect. Loading from a memory cell uses op-code 1: 0x1777. 0x2777 loads the value 0x77 itself." }
      ]
    },
    {
      id: "2-10",
      section: "2.2 Machine Language",
      q: "Which of the following statements about instruction fields and addressing are true?",
      options: [
        { t: "A 4-bit op-code field can distinguish at most 16 different instruction types.", c: true, p: 119,
          e: "Correct. 2^4 = 16 bit patterns. (Vole uses only 0x1 through 0xC, i.e. twelve.)" },
        { t: "A 6-bit op-code field can distinguish at most 64 different instruction types.", c: true, p: 119,
          e: "Correct. 2^6 = 64." },
        { t: "Because the address part of 0x35A7 has 8 bits, the Vole can reference exactly 256 memory cells.", c: true, p: 120,
          e: "Correct. 8 bits give 2^8 = 256 addresses, 0x00 through 0xFF, so Vole memory is built with exactly 256 cells." },
        { t: "The instruction 0x2304 is the 16-bit pattern 0010001100000100.", c: true, p: 120,
          e: "Correct. 2 = 0010, 3 = 0011, 0 = 0000, 4 = 0100." },
        { t: "A block of data stored from address 0x98 to 0xA2 inclusive occupies 10 memory cells.", c: false, p: 153,
          e: "Incorrect. 0xA2 − 0x98 + 1 = 162 − 152 + 1 = 11 cells." }
      ]
    },

    // ---------------- 2.3 Program Execution ----------------
    {
      id: "2-11",
      section: "2.3 Program Execution",
      q: "Which of the following statements about the machine cycle are true?",
      options: [
        { t: "The machine cycle consists of three steps: fetch, decode, and execute.", c: true, p: 123,
          e: "Correct. See Figure 2.8." },
        { t: "The instruction register holds the address of the next instruction to be executed.", c: false, p: 123,
          e: "Incorrect. The program counter holds that address; the instruction register holds the instruction being executed." },
        { t: "In the Vole, the program counter is incremented by two during the fetch step.", c: true, p: 123,
          e: "Correct. Each instruction is two bytes long, so after fetching two cells the PC is increased by two." },
        { t: "Decoding involves breaking the operand field into its proper components based on the op-code.", c: true, p: 123,
          e: "Correct. This is how the text describes the decode step." },
        { t: "For the Figure 2.7 program stored from 0xA0, after the first fetch the PC is 0xA2 and the IR is 0x156C.", c: true, p: 126,
          e: "Correct. The first instruction 0x156C is fetched from 0xA0–0xA1, and the PC becomes 0xA2." }
      ]
    },
    {
      id: "2-12",
      section: "2.3 Program Execution",
      q: "Which of the following statements about the Vole JUMP instruction (op-code 0xB) are true?",
      options: [
        { t: "0xB258 means: jump to the instruction at address 0x58 if register 2 contains the same bit pattern as register 0.", c: true, p: 124,
          e: "Correct. See Figure 2.9." },
        { t: "Any instruction of the form 0xB0XY causes an unconditional jump to address XY.", c: true, p: 125,
          e: "Correct. It compares register 0 with itself, which is always equal." },
        { t: "If the two compared registers are different, the machine halts.", c: false, p: 124,
          e: "Incorrect. The execute step simply ends and the next machine cycle begins with the next instruction." },
        { t: "When the jump is taken, the target address is placed in the instruction register.", c: false, p: 124,
          e: "Incorrect. The target address (e.g. 0x58) is placed in the program counter, so the next fetch comes from there." },
        { t: "The comparison of the two registers takes place during the fetch step.", c: false, p: 124,
          e: "Incorrect. The comparison is made during the execute step of the machine cycle." }
      ]
    },
    {
      id: "2-13",
      section: "2.3 Program Execution",
      q: "Which of the following statements about programs versus data are true?",
      options: [
        { t: "Many programs can be in main memory at once; which one runs is decided by setting the program counter.", c: true, p: 127,
          e: "Correct. They just need to occupy different locations; the PC selects which is run (pp. 127–128)." },
        { t: "The CPU distinguishes instructions from data by a special tag bit stored in each memory cell.", c: false, p: 128,
          e: "Incorrect. Both are just 0s and 1s; the machine alone has no way of knowing which is data and which is program." },
        { t: "If the program counter is given the address of data, the CPU refuses to execute it and reports an error.", c: false, p: 128,
          e: "Incorrect. The CPU would fetch the data bit patterns as if they were instructions and execute them." },
        { t: "Because programs and data look the same in memory, a program can manipulate other programs (or itself) like data.", c: true, p: 128,
          e: "Correct. The text calls this a useful attribute, e.g. for programs that modify themselves or write other programs." },
        { t: "In the stored-program design described, instructions and data are kept in physically separate memories (Harvard architecture).", c: false, p: 128,
          e: "Incorrect. The textbook's model uses one main memory for both. Harvard architecture is not in the textbook." }
      ]
    },
    {
      id: "2-14",
      section: "2.3 Program Execution",
      q: "The following Vole program is stored starting at address 0x00, and the machine is started with the program counter at 0x00. Which statements are true when the machine halts?",
      code: "Address  Instruction\n0x00     0x2005\n0x02     0x2103\n0x04     0x5201\n0x06     0x3240\n0x08     0x8321\n0x0A     0xC000",
      options: [
        { t: "Register 0x2 contains 0x08.", c: true, p: 121,
          e: "Correct. R0 = 0x05, R1 = 0x03; 0x5201 adds R0 + R1 = 0x08 into R2." },
        { t: "The memory cell at address 0x40 contains 0x08.", c: true, p: 120,
          e: "Correct. 0x3240 stores R2 (0x08) into cell 0x40." },
        { t: "Register 0x3 contains 0x00.", c: true, p: 130,
          e: "Correct. 0x8321: R3 = R2 AND R1 = 00001000 AND 00000011 = 00000000." },
        { t: "Register 0x0 contains 0x05.", c: true, p: 121,
          e: "Correct. 0x2005 loads the value 0x05 into R0, and nothing changes it later." },
        { t: "The program counter contains 0x0A.", c: false, p: 127,
          e: "Incorrect. The HALT at 0x0A is fetched and the PC is incremented to 0x0C before the halt executes (as in the text, PC becomes 0xAA after fetching the halt at 0xA8)." }
      ]
    },
    {
      id: "2-15",
      section: "2.3 Program Execution",
      q: "The Vole program below is started with the program counter at 0x00. How many times is the instruction at address 0x06 executed before the machine halts?",
      code: "Address  Instruction\n0x00     0x2000\n0x02     0x2103\n0x04     0x220C\n0x06     0xB20C\n0x08     0x5001\n0x0A     0xB006\n0x0C     0xC000",
      options: [
        { t: "3", c: false, p: 124,
          e: "Incorrect. R0 starts at 0x00 and increases by 3 (R1) each loop: 0x00, 0x03, 0x06, 0x09, 0x0C." },
        { t: "4", c: false, p: 124,
          e: "Incorrect. The ADD at 0x08 runs 4 times, but the test at 0x06 runs once more: the fifth test (R0 = 0x0C = R2) jumps to the HALT." },
        { t: "5", c: true, p: 124,
          e: "Correct. 0xB20C is executed with R0 = 0x00, 0x03, 0x06, 0x09 (no jump) and 0x0C (jump to 0x0C, HALT). Total instructions executed = 3 + 5 + 4 + 4 + 1 = 17." },
        { t: "6", c: false, p: 124,
          e: "Incorrect. After the fifth comparison R0 equals R2 (0x0C) and control jumps to the HALT." },
        { t: "The machine never halts.", c: false, p: 125,
          e: "Incorrect. R0 reaches 0x0C after four additions, equal to R2, so 0xB20C jumps to the HALT at 0x0C." }
      ]
    },
    {
      id: "2-16",
      section: "2.3 Program Execution",
      q: "The Vole memory cells 0x00–0x0A contain the bit patterns below, and the machine is started with the program counter at 0x00. Which statements are true when the machine halts?",
      code: "Address  Contents\n0x00     0x23\n0x01     0xB0\n0x02     0xB0\n0x03     0x05\n0x04     0xC0\n0x05     0x21\n0x06     0x33\n0x07     0x31\n0x08     0x40\n0x09     0xC0\n0x0A     0x00",
      options: [
        { t: "The machine halts by executing the HALT instruction starting at address 0x04.", c: false, p: 128,
          e: "Incorrect. 0xB005 at 0x02 is an unconditional jump to 0x05, so 0x04 is never fetched as an instruction. Execution: 0x2133 (at 0x05), 0x3140 (at 0x07), 0xC000 (at 0x09)." },
        { t: "Register 0x1 contains 0x33.", c: true, p: 121,
          e: "Correct. Cells 0x05–0x06 form 0x2133: LOAD R1 with the value 0x33." },
        { t: "The memory cell at address 0x40 contains 0x33.", c: true, p: 120,
          e: "Correct. Cells 0x07–0x08 form 0x3140: STORE R1 (0x33) at 0x40." },
        { t: "Register 0x3 contains 0xB0.", c: true, p: 121,
          e: "Correct. The first instruction 0x23B0 loads the value 0xB0 into R3." },
        { t: "The program counter contains 0x0A.", c: false, p: 127,
          e: "Incorrect. The HALT is fetched from 0x09–0x0A, so the PC is incremented to 0x0B." }
      ]
    },
    {
      id: "2-17",
      section: "2.3 Program Execution",
      q: "The Vole program below is started with the program counter at 0x40. Which statements are true?",
      code: "Address  Instruction\n0x40     0x21C0\n0x42     0x3148\n0x44     0x2100\n0x46     0x3149\n0x48     0xFFFF",
      options: [
        { t: "When the machine reaches address 0x48, cells 0x48–0x49 contain 0xC000, so the machine halts.", c: true, p: 128,
          e: "Correct. 0xC0 is stored at 0x48 and 0x00 at 0x49 before they are fetched, so the instruction becomes 0xC000 (HALT)." },
        { t: "The machine reports an error at 0x48 because 0xF is not a valid op-code.", c: false, p: 128,
          e: "Incorrect. The original 0xFFFF has been overwritten by 0xC000 before it is fetched." },
        { t: "The program shows that instructions can be manipulated in memory just like data.", c: true, p: 128,
          e: "Correct. The program writes its own next instruction, an example of a program modifying itself." },
        { t: "Register 0x1 contains 0xC0 when the machine halts.", c: false, p: 121,
          e: "Incorrect. 0x2100 later loads 0x00 into R1, so R1 = 0x00 at the halt." },
        { t: "The program counter contains 0x48 when the machine halts.", c: false, p: 127,
          e: "Incorrect. Fetching the HALT from 0x48 increments the PC to 0x4A." }
      ]
    },

    // ---------------- 2.4 Arithmetic/Logic Instructions ----------------
    {
      id: "2-18",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "Which of the following mask/operation pairs achieve the stated goal on an 8-bit pattern?",
      options: [
        { t: "Put 1s in the upper 4 bits without disturbing the other bits: OR with 11110000", c: true, p: 131,
          e: "Correct. OR with 1 forces 1; OR with 0 copies the original bit." },
        { t: "Complement only the most significant bit: XOR with 10000000", c: true, p: 131,
          e: "Correct. XOR with 1 inverts a bit; XOR with 0 leaves it unchanged." },
        { t: "Put a 0 in the least significant bit without disturbing the others: AND with 11111110", c: true, p: 131,
          e: "Correct. AND with 0 forces 0; AND with 1 copies the original bit." },
        { t: "Test whether the third bit from the high-order end is 1: AND with 00100000", c: true, p: 131,
          e: "Correct. The result is all 0s if and only if that bit is 0; a conditional jump can then act on it." },
        { t: "Force the third bit from the high-order end to 1: AND with 11011111", c: false, p: 131,
          e: "Incorrect. AND with 11011111 forces that bit to 0. To force a 1, OR with 00100000." }
      ]
    },
    {
      id: "2-19",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "Vole registers 0x4 and 0x5 contain 0x3A and 0xC8. What bit pattern is in register 0x0 after the instruction 0x9045 is executed?",
      options: [
        { t: "0xF2", c: true, p: 132,
          e: "Correct. Op-code 9 = XOR: 00111010 XOR 11001000 = 11110010 = 0xF2." },
        { t: "0xFA", c: false, p: 132,
          e: "Incorrect. 0xFA = 11111010 is the OR result (what 0x7045 would give)." },
        { t: "0x08", c: false, p: 132,
          e: "Incorrect. 0x08 = 00001000 is the AND result (what 0x8045 would give)." },
        { t: "0x02", c: false, p: 121,
          e: "Incorrect. 0x02 is the two's complement ADD result (0x3A + 0xC8 = 0x102, carry dropped), what 0x5045 would give." },
        { t: "0x0D", c: false, p: 132,
          e: "Incorrect. No logic or arithmetic operation on these two values gives 0x0D." }
      ]
    },
    {
      id: "2-20",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "Which of the following circular shift (rotation) results on 8-bit patterns are correct?",
      options: [
        { t: "3-bit right circular shift of 01101010 → 01001101", c: true, p: 132,
          e: "Correct. The low 3 bits 010 move to the front: 010 + 01101 = 01001101 (0x4D)." },
        { t: "1-bit left circular shift of 0xAB → 0x57", c: true, p: 132,
          e: "Correct. 10101011 → 01010111 = 0x57 (the leading 1 wraps to the right end)." },
        { t: "1-bit left circular shift of 0xB7 → 0x6E", c: false, p: 132,
          e: "Incorrect. 10110111 → 01101111 = 0x6F. 0x6E would be a logical shift that drops the leading 1." },
        { t: "2-bit right circular shift of 0x3F → 0x0F", c: false, p: 132,
          e: "Incorrect. 00111111 → 11001111 = 0xCF. 0x0F is the result of a logical right shift, which discards the bits." },
        { t: "Executing 0xA501 when register 5 contains 0x65 leaves 0xB2 in register 5.", c: true, p: 133,
          e: "Correct. 01100101 rotated right 1 bit = 10110010 = 0xB2 (Figure 2.12)." }
      ]
    },
    {
      id: "2-21",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "Which single Vole instruction performs a 2-bit **left** circular shift of register 0xB?",
      options: [
        { t: "0xAB02", c: false, p: 132,
          e: "Incorrect. This rotates register B 2 bits to the right." },
        { t: "0xAB06", c: true, p: 133,
          e: "Correct. Vole rotates only to the right; for an 8-bit register, rotating right 6 bits = rotating left 8 − 6 = 2 bits." },
        { t: "0xA0B2", c: false, p: 132,
          e: "Incorrect. The format is A R 0 X, so the register digit here is 0, not B." },
        { t: "0xAB05", c: false, p: 133,
          e: "Incorrect. Right 5 bits = left 3 bits, not left 2." },
        { t: "0xB0B2", c: false, p: 125,
          e: "Incorrect. Op-code B is JUMP; 0xB0B2 is an unconditional jump to address 0xB2." }
      ]
    },
    {
      id: "2-22",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "Which of the following statements about shift and rotate operations are true?",
      options: [
        { t: "A logical shift discards the bit that falls off the end and fills the hole with 0.", c: true, p: 132,
          e: "Correct. This is the definition of a logical shift." },
        { t: "A logical left shift can be used to multiply a two's complement representation by two.", c: true, p: 132,
          e: "Correct. Shifting binary digits left multiplies by two, just as shifting decimal digits left multiplies by ten." },
        { t: "Shifts that leave the sign bit unchanged are sometimes called arithmetic shifts.", c: true, p: 132,
          e: "Correct. For example, a right shift that refills the sign bit position with its original value." },
        { t: "Of all the shift and rotate operations, the Vole provides only a right circular shift (op-code 0xA).", c: true, p: 132,
          e: "Correct. Other shifts must be made from combinations of Vole instructions." },
        { t: "For an 8-bit register, a 3-bit right circular shift gives the same result as a 5-bit left circular shift.", c: true, p: 133,
          e: "Correct. 3 + 5 = 8, the register length." }
      ]
    },
    {
      id: "2-23",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "The Vole has no SUBTRACT op-code. The program below is run from address 0x00. Which statements are true?",
      code: "Address  Instruction\n0x00     0x2115\n0x02     0x2208\n0x04     0x2FFF\n0x06     0x2E01\n0x08     0x932F\n0x0A     0x533E\n0x0C     0x5013\n0x0E     0xC000",
      options: [
        { t: "After the instruction at 0x08 is executed, register 3 contains 0xF7.", c: true, p: 131,
          e: "Correct. R3 = R2 XOR RF = 00001000 XOR 11111111 = 11110111 = 0xF7 (XOR with all 1s gives the complement)." },
        { t: "When the machine halts, register 3 contains 0xF8, the two's complement representation of −8.", c: true, p: 133,
          e: "Correct. 0x533E adds RE (0x01): 0xF7 + 0x01 = 0xF8 = −8 (complement and add one)." },
        { t: "When the machine halts, register 0 contains 0x0D.", c: true, p: 133,
          e: "Correct. R0 = R1 + R3 = 0x15 + 0xF8 = 0x10D → 0x0D, i.e. 21 − 8 = 13: subtraction by negation and addition." },
        { t: "When the machine halts, register 0 contains 0x1D.", c: false, p: 133,
          e: "Incorrect. 0x1D = 0x15 + 0x08 would be addition, not subtraction." },
        { t: "The instruction 0x533E adds registers 3 and E and leaves the result in register 5.", c: false, p: 121,
          e: "Incorrect. Format is 5 R S T: the result goes to R = register 3 (operands are registers 3 and E)." }
      ]
    },
    {
      id: "2-24",
      section: "2.4 Arithmetic/Logic Instructions",
      q: "The Figure 2.7 program below is run with memory cell 0x6C = 0x5A and 0x6D = 0xC3 (two's complement). Which statements are true?",
      code: "Address  Instruction\n0xA0     0x156C\n0xA2     0x166D\n0xA4     0x5056\n0xA6     0x306E\n0xA8     0xC000",
      options: [
        { t: "The memory cell at address 0x6E ends up containing 0x1D.", c: true, p: 121,
          e: "Correct. 01011010 + 11000011 = 1 00011101; the carry out of the 8-bit register is lost, leaving 0x1D." },
        { t: "The stored result represents +29, the correct value of 90 + (−61).", c: true, p: 121,
          e: "Correct. 0x5A = 90, 0xC3 = −61 (two's complement), and 0x1D = 29." },
        { t: "An overflow occurs because the full sum 0x11D does not fit in 8 bits.", c: false, p: 133,
          e: "Incorrect. Discarding the final carry is normal in two's complement addition; adding a positive and a negative value can never overflow." },
        { t: "If 0x6C held 0x64 and 0x6D held 0x32, cell 0x6E would get 0x96, an overflow (it represents −106, not 150).", c: true, p: 133,
          e: "Correct. 100 + 50 = 150 > 127; the pattern 10010110 = 0x96 is read as −106 in two's complement." },
        { t: "If the values were stored in floating-point notation, the same op-code 0x5 should still be used.", c: false, p: 121,
          e: "Incorrect. Floating-point addition needs different ALU activity, so the Vole uses op-code 0x6 (e.g. 0x6056)." }
      ]
    },

    // ---------------- 2.5 Communicating with Other Devices ----------------
    {
      id: "2-25",
      section: "2.5 Communicating with Other Devices",
      q: "Which of the following statements about controllers and ports are true?",
      options: [
        { t: "A controller may be circuitry on the motherboard or an expansion board plugged into a motherboard slot.", c: true, p: 135,
          e: "Correct. Both forms are described in the text." },
        { t: "A port is a connector, often on the back of the computer, where external devices can be attached.", c: true, p: 135,
          e: "Correct. This is the textbook's definition of a port." },
        { t: "Controllers are sometimes small computers themselves, with their own memory circuitry and simple CPU.", c: true, p: 135,
          e: "Correct. They run a program that directs the controller's activities." },
        { t: "A single USB controller can, in theory, serve as many as 127 devices at once (2^7 − 1).", c: true, p: 135,
          e: "Correct. The text gives this theoretical limit." },
        { t: "USB, HDMI and DisplayPort are widely adopted standards for connecting peripheral devices.", c: true, p: 135,
          e: "Correct. Such standards let one controller handle many kinds of devices." }
      ]
    },
    {
      id: "2-26",
      section: "2.5 Communicating with Other Devices",
      q: "Which of the following statements about memory-mapped I/O are true?",
      options: [
        { t: "Each controller responds to a unique set of addresses, which main memory is designed to ignore.", c: true, p: 136,
          e: "Correct. A STORE to such an address goes to the controller instead of main memory." },
        { t: "Memory-mapped I/O requires special I/O op-codes separate from LOAD and STORE.", c: false, p: 136,
          e: "Incorrect. It uses the same LOAD and STORE op-codes; special I/O op-codes are the alternative approach." },
        { t: "Controllers are attached to the same bus that connects the CPU and main memory.", c: true, p: 136,
          e: "Correct. See Figure 2.13. From there a controller can monitor and inject signals." },
        { t: "With memory-mapped I/O, the Vole would use an instruction such as 0xF5A3 to send register 5 to controller 0xA3.", c: false, p: 136,
          e: "Incorrect. 0xF5A3 is the text's example of a special I/O instruction, the alternative to memory-mapped I/O (the Vole has no op-code F)." },
        { t: "With memory-mapped I/O, a controller can only receive data from the CPU and never send any back.", c: false, p: 136,
          e: "Incorrect. A LOAD from a controller's address returns a bit pattern from the controller." }
      ]
    },
    {
      id: "2-27",
      section: "2.5 Communicating with Other Devices",
      q: "The Vole uses memory-mapped I/O, and address 0xB5 is the printer port. Register 0x7 contains the ASCII code for 'A'. Which instruction sends this letter to the printer?",
      options: [
        { t: "0x17B5", c: false, p: 136,
          e: "Incorrect. Op-code 1 is a LOAD: it would read from address 0xB5 into register 7." },
        { t: "0x27B5", c: false, p: 121,
          e: "Incorrect. Op-code 2 just puts the value 0xB5 into register 7." },
        { t: "0x37B5", c: true, p: 136,
          e: "Correct. With memory-mapped I/O, a STORE of register 7 to address 0xB5 sends the byte to the printer controller (Exercise 2.5 #1, p. 140)." },
        { t: "0x3B57", c: false, p: 120,
          e: "Incorrect. This stores register B in memory cell 0x57." },
        { t: "0xF7B5", c: false, p: 136,
          e: "Incorrect. Op-code F would be a special I/O instruction, not memory-mapped I/O, and the Vole has no op-code F." }
      ]
    },
    {
      id: "2-28",
      section: "2.5 Communicating with Other Devices",
      q: "Which of the following statements about DMA and handshaking are true?",
      options: [
        { t: "DMA lets a controller access main memory during times when the CPU is not using the bus.", c: true, p: 137,
          e: "Correct. This is the definition of direct memory access." },
        { t: "With DMA, the CPU must stay idle until the disk controller finishes moving the data into memory.", c: false, p: 137,
          e: "Incorrect. The CPU can do other work while the controller does the transfer; that is the benefit of DMA." },
        { t: "The bus becoming an impediment as the CPU and controllers compete for it is called the von Neumann bottleneck.", c: true, p: 137,
          e: "Correct. It results from the von Neumann architecture, where the CPU fetches instructions from memory over a central bus." },
        { t: "Handshaking is a two-way dialogue in which the computer and a peripheral exchange status information and coordinate their activities.", c: true, p: 137,
          e: "Correct. For example, a printer must tell the computer when it can accept more data." },
        { t: "A status word is a bit map generated by the CPU and sent to the peripheral device.", c: false, p: 138,
          e: "Incorrect. The status word is generated by the peripheral device and sent to the controller." }
      ]
    },
    {
      id: "2-29",
      section: "2.5 Communicating with Other Devices",
      q: "Which of the following are examples of serial communication described in the textbook?",
      options: [
        { t: "USB", c: true, p: 138,
          e: "Correct. USB is a serial system giving high speed over a few meters." },
        { t: "FireWire", c: true, p: 138,
          e: "Correct. It is named together with USB as a serial communication system." },
        { t: "Ethernet connections", c: true, p: 138,
          e: "Correct. They are serial communication over somewhat longer distances (home or office building)." },
        { t: "A computer's internal bus", c: false, p: 138,
          e: "Incorrect. The internal bus uses many wires to send signals at the same time, so it is parallel communication." },
        { t: "Modems over traditional voice telephone lines", c: true, p: 138,
          e: "Correct. Tones are sent one after the other over a single wire, which is serial." }
      ]
    },
    {
      id: "2-30",
      section: "2.5 Communicating with Other Devices",
      q: "Which of the following statements about communication media and rates are true?",
      options: [
        { t: "DSL uses frequencies above the audible range for data, leaving the lower spectrum for voice.", c: true, p: 138,
          e: "Correct. DSL takes advantage of the wider frequency range of existing telephone lines." },
        { t: "Multiplexing means compressing data so that fewer bits must be sent.", c: false, p: 139,
          e: "Incorrect. Multiplexing encodes or interweaves data so that a single path serves as multiple paths; compression is a separate technique." },
        { t: "8 Kbps is equivalent to 8 KB per second.", c: false, p: 139,
          e: "Incorrect. 8 Kbps = 8000 bits/s = 1 KB per second (lowercase b = bit, uppercase B = byte)." },
        { t: "Playing MP3 music recordings requires a transfer rate of about 64 Mbps.", c: false, p: 139,
          e: "Incorrect. The text says about 64 Kbps." },
        { t: "A high-bandwidth (broadband) path can transfer bits at a high rate and also carry large amounts of information at the same time.", c: true, p: 139,
          e: "Correct. Bandwidth also suggests capacity, not just transfer rate." }
      ]
    },
    {
      id: "2-31",
      section: "2.5 Communicating with Other Devices",
      q: "A hard disk rotates at 3000 revolutions per minute; each track has 16 sectors of 1024 bytes. If the controller receives the bits as they are read from the spinning disk, which statements are true?",
      options: [
        { t: "The disk makes 50 revolutions per second.", c: true, p: 140,
          e: "Correct. 3000 / 60 = 50 rev/s." },
        { t: "One revolution passes 16,384 bytes (16 KB) under the read/write head.", c: true, p: 140,
          e: "Correct. 16 sectors × 1024 bytes = 16,384 bytes." },
        { t: "Data arrives at 819,200 bytes per second.", c: true, p: 140,
          e: "Correct. 50 × 16,384 = 819,200 bytes/s." },
        { t: "The required communication rate is about 6.55 Mbps.", c: true, p: 139,
          e: "Correct. 819,200 × 8 = 6,553,600 bits per second ≈ 6.55 Mbps." },
        { t: "The required communication rate is about 0.82 Mbps.", c: false, p: 139,
          e: "Incorrect. 0.82 M is the rate in bytes per second; rates in bps must count bits (× 8)." }
      ]
    },

    // ---------------- 2.6 Programming Data Manipulation ----------------
    {
      id: "2-32",
      section: "2.6 Programming Data Manipulation",
      q: "Consider the following Python 3 code. Which statements about its output are true?",
      code: "x = 0b01101100\nmask = 0x0F\nprint(x & mask)       # line 1\nprint(x | mask)       # line 2\nprint(x ^ 0xFF)       # line 3\nprint(x >> 3)         # line 4\nprint(bin(x << 1))    # line 5",
      options: [
        { t: "Line 1 prints 12.", c: true, p: 142,
          e: "Correct. 01101100 AND 00001111 = 00001100 = 12 (print uses base 10)." },
        { t: "Line 2 prints 0x6F.", c: false, p: 142,
          e: "Incorrect. The value is 01101111 = 0x6F, but print() shows base-10 by default, so it prints 111." },
        { t: "Line 3 prints 147.", c: true, p: 142,
          e: "Correct. XOR with 11111111 complements: 10010011 = 147." },
        { t: "Line 4 prints 13.", c: true, p: 143,
          e: "Correct. 01101100 >> 3 = 00001101 = 13 (108 // 8)." },
        { t: "Line 5 prints 0b011011000.", c: false, p: 142,
          e: "Incorrect. x << 1 = 216 and bin() does not print leading zeros: it prints 0b11011000." }
      ]
    },
    {
      id: "2-33",
      section: "2.6 Programming Data Manipulation",
      q: "Based on the marathon training assistant, which statements are true after the following code runs?",
      code: "def total_seconds(min, sec):\n  return min * 60 + sec\n\ndef speed(time):\n  return 3600 / time\n\npace_minutes = 8\npace_seconds = 20\nmiles = 5\nmph = speed(total_seconds(pace_minutes, pace_seconds))\ntotal = miles * total_seconds(pace_minutes, pace_seconds)\nelapsed_minutes = total // 60\nelapsed_seconds = total % 60",
      options: [
        { t: "total_seconds(8, 20) returns 500.", c: true, p: 149,
          e: "Correct. 8 × 60 + 20 = 500." },
        { t: "mph is 7.2.", c: true, p: 149,
          e: "Correct. 3600 / 500 = 7.2 miles per hour." },
        { t: "total is 2500.", c: true, p: 149,
          e: "Correct. 5 × 500 = 2500 seconds." },
        { t: "elapsed_minutes is 41.", c: true, p: 149,
          e: "Correct. 2500 // 60 = 41 (integer division)." },
        { t: "elapsed_seconds is 40.", c: true, p: 149,
          e: "Correct. 2500 % 60 = 40. So the workout takes 41 minutes 40 seconds." }
      ]
    },
    {
      id: "2-34",
      section: "2.6 Programming Data Manipulation",
      q: "Which of the following statements about Python, as described in Section 2.6, are true?",
      options: [
        { t: "input() returns a character string, so int() is needed before integer arithmetic such as sideA**2.", c: true, p: 147,
          e: "Correct. Without the conversion, the hypotenuse script raises a TypeError." },
        { t: "A function that does not return a value, such as print(), is called a fruitful function.", c: false, p: 145,
          e: "Incorrect. Functions that return a value (max(), bin()) are fruitful; functions like print() that return none are void functions or procedures." },
        { t: "The keyword def comes before the definition of a user-defined function.", c: true, p: 149,
          e: "Correct. It is followed by the function name and its parameter list." },
        { t: "A Python programmer must know whether the script will run on a RISC or a CISC processor.", c: false, p: 141,
          e: "Incorrect. The interpreter and operating system handle the mapping to machine instructions, so the programmer does not need to know." },
        { t: "print(bin(0b10011010 ^ 0b11001001)) prints 0b01010011.", c: false, p: 142,
          e: "Incorrect. Leading zeros are not printed: it prints 0b1010011 (seven digits)." }
      ]
    },

    // ---------------- 2.7 Other Architectures ----------------
    {
      id: "2-35",
      section: "2.7 Other Architectures",
      q: "Which of the following statements about pipelining and throughput are true?",
      options: [
        { t: "Pipelining allows the steps of the machine cycle to overlap.", c: true, p: 151,
          e: "Correct. For example, the next instruction can be fetched while the current one is being executed." },
        { t: "Pipelining reduces the time needed to fetch and execute each individual instruction.", c: false, p: 152,
          e: "Incorrect. Throughput goes up, but the time for each individual instruction stays the same." },
        { t: "Throughput is the total amount of work a machine can do in a given amount of time.", c: true, p: 151,
          e: "Correct. This is the textbook's definition." },
        { t: "When a JUMP instruction is reached, the prefetched instructions in the pipe may not be the ones needed.", c: true, p: 152,
          e: "Correct. In that case the gain from prefetching is lost." },
        { t: "Because light travels about 1 foot per nanosecond, fetching an instruction from memory 1 foot away takes at least 1 nanosecond.", c: false, p: 151,
          e: "Incorrect. At least 2 ns: 1 ns to send the request and 1 ns for the instruction to come back." }
      ]
    },
    {
      id: "2-36",
      section: "2.7 Other Architectures",
      q: "Several processors execute the same sequence of instructions in unison, each on its own set of data. Which architecture is this?",
      options: [
        { t: "SISD", c: false, p: 152,
          e: "Incorrect. Single-instruction stream, single-data stream is the traditional single-processor architecture." },
        { t: "MIMD", c: false, p: 152,
          e: "Incorrect. In MIMD, different instruction sequences run on different sets of data." },
        { t: "SIMD", c: true, p: 152,
          e: "Correct. Single-instruction stream, multiple-data stream: the same task applied to each set of similar items in a large block of data." },
        { t: "MISD", c: false, p: 152,
          e: "Incorrect. Multiple-instruction, single-data is a term from Flynn's taxonomy and is not in the textbook." },
        { t: "NUMA", c: false, p: 152,
          e: "Incorrect. Non-uniform memory access describes memory organization, not this execution style (not in the textbook)." }
      ]
    },
    {
      id: "2-37",
      section: "2.7 Other Architectures",
      q: "Which of the following statements about parallel processing and multi-core CPUs are true?",
      options: [
        { t: "In a MIMD architecture, different instruction sequences are performed on different sets of data.", c: true, p: 152,
          e: "Correct. For example, processors sharing main memory and coordinating through common memory cells." },
        { t: "The traditional single-processor architecture is called SISD.", c: true, p: 152,
          e: "Correct. Single-instruction stream, single-data stream." },
        { t: "A multi-core CPU has two or more CPUs on the same chip along with shared cache memory.", c: true, p: 140,
          e: "Correct. See the Multi-Core CPU sidebar." },
        { t: "Multi-core CPUs simplify the construction of MIMD systems.", c: true, p: 140,
          e: "Correct. Stated in the Multi-Core CPU sidebar." },
        { t: "Pipelining can be viewed as a first step toward parallel processing.", c: true, p: 152,
          e: "Correct. True parallel processing, however, needs more than one processing unit." }
      ]
    },
    {
      id: "2-38",
      section: "2.7 Other Architectures",
      q: "You have 32 processors, and each can add two multidigit numbers in one microsecond. Using parallel processing, what is the minimum time needed to find the sum of 64 numbers?",
      options: [
        { t: "5 microseconds", c: false, p: 159,
          e: "Incorrect. Halving 64 partial sums down to 1 takes log2(64) = 6 rounds, not 5." },
        { t: "6 microseconds", c: true, p: 159,
          e: "Correct. Rounds: 32 additions → 16 → 8 → 4 → 2 → 1, so 6 rounds × 1 µs = 6 µs (Review Problem 53)." },
        { t: "32 microseconds", c: false, p: 159,
          e: "Incorrect. That is the number of processors, not the number of rounds." },
        { t: "63 microseconds", c: false, p: 159,
          e: "Incorrect. 63 additions × 1 µs = 63 µs is the time a single processor needs." },
        { t: "64 microseconds", c: false, p: 159,
          e: "Incorrect. Only 63 additions are needed even with one processor, and parallelism reduces this to 6 rounds." }
      ]
    }
  ]
});
