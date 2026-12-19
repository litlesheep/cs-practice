/*
 * Chapter 1 — Data Storage
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch1",
  title: "Chapter 1 — Data Storage",
  pdfOffset: 37, // 課本頁碼 38 = PDF 第 1 頁
  questions: [
    // ---------------- 1.1 Bits and Their Storage ----------------
    {
      id: "1-01",
      section: "1.1 Bits and Their Storage",
      q: "Let A = 1, B = 0 and C = 1. Which of the following Boolean expressions evaluate to 1?",
      options: [
        { t: "A AND B", c: false, p: 41, e: "1 AND 0 = 0. AND outputs 1 only when both inputs are 1 (Figure 1.1)." },
        { t: "A XOR C", c: false, p: 42, e: "1 XOR 1 = 0. XOR outputs 1 only when its inputs differ." },
        { t: "(A OR B) AND C", c: true, p: 41, e: "A OR B = 1 OR 0 = 1; then 1 AND C = 1 AND 1 = 1." },
        { t: "NOT (A AND B)", c: true, p: 42, e: "A AND B = 0, and NOT 0 = 1. (This is A NAND B.)" },
        { t: "NOT (B XOR C)", c: false, p: 42, e: "B XOR C = 0 XOR 1 = 1, and NOT 1 = 0." }
      ]
    },
    {
      id: "1-02",
      section: "1.1 Bits and Their Storage",
      q: "Which of the following statements about Boolean operations and gates are true?",
      options: [
        { t: "XOR produces an output of 1 exactly when its two inputs are different.", c: true, p: 42,
          e: "Correct. P XOR Q means \"either P or Q but not both\"; the output is 1 when the inputs differ." },
        { t: "AND produces an output of 1 when at least one of its inputs is 1.", c: false, p: 42,
          e: "Incorrect. That describes OR. AND outputs 1 only when both inputs are 1." },
        { t: "NAND (AND followed by NOT) outputs 0 only when both inputs are 1.", c: true, p: 47,
          e: "Correct. Exercise 4a of Section 1.1 defines NAND this way: output 0 only for inputs 1,1." },
        { t: "In today's computers, gates are usually built from transistors, and 0/1 are represented as voltage levels.", c: true, p: 42,
          e: "Correct. Gates are usually small electronic switching circuits called transistors; the digits are voltage levels." },
        { t: "Gates can only be constructed from electronic circuits.", c: false, p: 42,
          e: "Incorrect. The text notes gates can be built from gears, relays, optic devices, etc." }
      ]
    },
    {
      id: "1-03",
      section: "1.1 Bits and Their Storage",
      q: "Consider the simple flip-flop of Figure 1.3 (built from an OR gate, an AND gate and a NOT gate). Which of the following statements are true?",
      options: [
        { t: "As long as both inputs remain 0, the output (0 or 1) does not change.", c: true, p: 43,
          e: "Correct. With both inputs 0 the circuit holds (\"remembers\") its current output." },
        { t: "Temporarily placing a 1 on the upper input forces the output to 1.", c: true, p: 43,
          e: "Correct. The OR output becomes 1, the AND output becomes 1 and feeds back, so the output stays 1 (Figure 1.4)." },
        { t: "Temporarily placing a 1 on the lower input forces the output to 1.", c: false, p: 43,
          e: "Incorrect. A 1 on the lower input forces the output to 0 (the NOT gate makes the AND gate output 0)." },
        { t: "Once the pulse on the upper input returns to 0, the output also returns to 0.", c: false, p: 44,
          e: "Incorrect. The 1 fed back from the AND gate keeps the OR output at 1 after the upper input returns to 0." },
        { t: "The flip-flop of Figure 1.5 has a different internal structure but the same external properties, so an engineer need not know which circuit is used.", c: true, p: 45,
          e: "Correct. This is the textbook's example of abstraction: only the external properties matter." }
      ]
    },
    {
      id: "1-04",
      section: "1.1 Bits and Their Storage",
      q: "Which of the following conversions between bit patterns and hexadecimal notation are correct?",
      options: [
        { t: "10110101 = 0xB5", c: true, p: 46, e: "1011 = B, 0101 = 5, so 0xB5 (textbook example)." },
        { t: "0110101011110010 = 0x6AF2", c: true, p: 47, e: "0110 = 6, 1010 = A, 1111 = F, 0010 = 2 (Figure 1.6)." },
        { t: "111010000101010100010111 = 0xE85517", c: true, p: 47, e: "1110 1000 0101 0101 0001 0111 = E 8 5 5 1 7." },
        { t: "01001000 = 0x84", c: false, p: 47, e: "0100 = 4 and 1000 = 8, so the correct value is 0x48 (the digits are reversed)." },
        { t: "0xABCD = 1010101111001101", c: true, p: 47, e: "A = 1010, B = 1011, C = 1100, D = 1101." }
      ]
    },

    // ---------------- 1.2 Main Memory ----------------
    {
      id: "1-05",
      section: "1.2 Main Memory",
      q: "Which of the following statements about main memory are true?",
      options: [
        { t: "Main memory is organized into cells, with a typical cell size of eight bits (one byte).", c: true, p: 48,
          e: "Correct. A typical memory cell has a capacity of one byte." },
        { t: "The leftmost bit of a cell is called the low-order (least significant) bit.", c: false, p: 48,
          e: "Incorrect. The left end is the high-order end; the leftmost bit is the most significant bit." },
        { t: "A read operation places a bit pattern into the cell at a given address.", c: false, p: 50,
          e: "Incorrect. That is a write operation; a read operation retrieves the contents of a cell." },
        { t: "DRAM stores bits as tiny electric charges that dissipate, so it needs a refresh circuit.", c: true, p: 50,
          e: "Correct. The charges must be replenished many times a second, hence \"dynamic\" memory." },
        { t: "SDRAM stands for Static DRAM.", c: false, p: 50,
          e: "Incorrect. SDRAM means Synchronous DRAM, which uses extra techniques to reduce retrieval time." }
      ]
    },
    {
      id: "1-06",
      section: "1.2 Main Memory",
      q: "A computer has 4 MB of main memory (1 MB = 2^20 bytes), and each memory cell holds one byte. How many bits are needed to address any single byte in memory?",
      options: [
        { t: "20", c: false, p: 50, e: "20 bits address only 2^20 = 1 MB." },
        { t: "22", c: true, p: 50, e: "4 MB = 4 × 2^20 = 2^22 bytes, so 22 address bits (addresses 0x000000 to 0x3FFFFF)." },
        { t: "24", c: false, p: 50, e: "24 bits would address 2^24 = 16 MB." },
        { t: "32", c: false, p: 50, e: "32 bits would address 2^32 = 4 GB." },
        { t: "None of the above", c: false, p: 50, e: "Incorrect, because 22 is listed and correct." }
      ]
    },

    // ---------------- 1.3 Mass Storage ----------------
    {
      id: "1-07",
      section: "1.3 Mass Storage",
      q: "A hard disk spins at 6000 revolutions per minute and has an average seek time of 9 ms. Using the textbook's definitions, what is its average access time?",
      options: [
        { t: "5 ms", c: false, p: 53, e: "5 ms is only the rotational delay (half of a 10 ms rotation)." },
        { t: "9 ms", c: false, p: 53, e: "9 ms is only the seek time." },
        { t: "14 ms", c: true, p: 53, e: "6000 rpm = 100 rev/s, so one rotation = 10 ms; rotational delay = half = 5 ms; access time = seek + rotational delay = 9 + 5 = 14 ms." },
        { t: "19 ms", c: false, p: 53, e: "This wrongly uses a full rotation (10 ms) as the rotational delay; the textbook defines rotational delay as half a rotation." },
        { t: "10 ms", c: false, p: 53, e: "10 ms is the time for one complete rotation." }
      ]
    },
    {
      id: "1-08",
      section: "1.3 Mass Storage",
      q: "A disk storage system has 5 platters, data stored on both surfaces of each platter, 10 tracks per surface, 8 sectors per track and 512 bytes per sector. Which of the following are true?",
      options: [
        { t: "The system contains 800 sectors.", c: true, p: 104, e: "5 platters × 2 surfaces × 10 tracks × 8 sectors = 800 sectors." },
        { t: "The capacity is 409,600 bytes.", c: true, p: 104, e: "800 sectors × 512 bytes = 409,600 bytes." },
        { t: "The capacity is 400 KB (1 KB = 1024 bytes).", c: true, p: 50, e: "409,600 / 1024 = 400 KB." },
        { t: "The capacity is 204,800 bytes.", c: false, p: 52, e: "That counts only one surface per platter; data is stored on both surfaces." },
        { t: "The capacity is 3,276,800 bits.", c: true, p: 104, e: "409,600 bytes × 8 = 3,276,800 bits." }
      ]
    },
    {
      id: "1-09",
      section: "1.3 Mass Storage",
      q: "Which of the following statements about optical storage are true?",
      options: [
        { t: "The single track on a CD spirals from the outer edge toward the center.", c: false, p: 54,
          e: "Incorrect. Unlike a phonograph record, the CD track spirals from the inside out." },
        { t: "Each CD sector holds 2 KB of data, equal to 1/75 of a second of music.", c: true, p: 54,
          e: "Correct. This is the CD-DA sector size." },
        { t: "CD-DA players vary the rotation speed according to the laser's location to get a uniform data transfer rate.", c: true, p: 55,
          e: "Correct. Data is stored at uniform linear density, so the speed must vary for a uniform rate." },
        { t: "A single-layer Blu-ray disk holds about twice as much as a DVD.", c: false, p: 55,
          e: "Incorrect. Single-layer BDs provide over five times the capacity of a DVD (blue-violet laser)." },
        { t: "For random access to data, the CD spiral approach outperforms magnetic disks.", c: false, p: 55,
          e: "Incorrect. CDs work best for long continuous data; magnetic disks with concentric tracks are better for random access." }
      ]
    },
    {
      id: "1-10",
      section: "1.3 Mass Storage",
      q: "Which of the following statements about flash memory and SSDs are true?",
      options: [
        { t: "Flash memory stores bits by trapping electrons in tiny chambers of silicon dioxide.", c: true, p: 55,
          e: "Correct. The chambers hold their electrons for years without power (non-volatile)." },
        { t: "Data in flash memory must be erased in large blocks.", c: true, p: 55,
          e: "Correct. It can be accessed in byte-size units but must be erased in large blocks." },
        { t: "Flash memory is well suited as general main memory whose contents change many times a second.", c: false, p: 55,
          e: "Incorrect. Repeated erasing damages the chambers, so flash is not suitable for general main memory." },
        { t: "Wear-leveling relocates frequently altered data blocks to fresh locations on an SSD.", c: true, p: 56,
          e: "Correct. This reduces the impact of the limited lifetime of flash sectors." },
        { t: "SSDs are more sensitive to vibration and physical shock than magnetic hard disks.", c: false, p: 56,
          e: "Incorrect. SSDs have no moving parts and are more resilient to vibration and shock." }
      ]
    },
    {
      id: "1-11",
      section: "1.3 Mass Storage",
      q: "Which of the following are advantages of mass storage systems over main memory, according to the textbook?",
      options: [
        { t: "Less volatility", c: true, p: 51, e: "Correct. Listed as an advantage of mass storage." },
        { t: "Large storage capacities", c: true, p: 51, e: "Correct. Listed as an advantage of mass storage." },
        { t: "Low cost", c: true, p: 51, e: "Correct. Listed as an advantage of mass storage." },
        { t: "The ability (in many cases) to remove the storage medium for archival purposes", c: true, p: 51, e: "Correct. Listed as an advantage of mass storage." },
        { t: "All of the above", c: true, p: 51, e: "Correct, since (a)–(d) are all advantages. (A disadvantage is that mechanical motion makes many of them slower.)" }
      ]
    },

    // ---------------- 1.4 Representing Information as Bit Patterns ----------------
    {
      id: "1-12",
      section: "1.4 Representing Information as Bit Patterns",
      q: "Which of the following statements about representing text are true?",
      options: [
        { t: "ASCII originally uses bit patterns of length seven.", c: true, p: 57, e: "Correct. ASCII uses 7-bit patterns for letters, digits, punctuation and control information." },
        { t: "Eight-bit ASCII is formed by adding a 0 at the most significant end, leaving 128 additional patterns for other symbols.", c: true, p: 57,
          e: "Correct. Patterns whose extra bit is 1 give 128 more symbols." },
        { t: "Unicode uses a unique pattern of up to 21 bits to represent each symbol.", c: true, p: 58, e: "Correct, as stated in the text." },
        { t: "In UTF-8, ASCII characters use 8 bits, while many Chinese, Japanese and Hebrew characters use 16 bits.", c: true, p: 58,
          e: "Correct. More obscure symbols use 24 or 32 bits." },
        { t: "A text file contains only a character-by-character encoding, while a word-processor file also stores fonts, alignment, etc.", c: true, p: 58,
          e: "Correct. This is the textbook's distinction between text files and word-processor files." }
      ]
    },
    {
      id: "1-13",
      section: "1.4 Representing Information as Bit Patterns",
      q: "Which of the following statements about storing numeric values are true?",
      options: [
        { t: "Storing the value 25 as ASCII characters (one byte per symbol) requires 16 bits.", c: true, p: 59, e: "Correct. Two characters '2' and '5' × 8 bits = 16 bits." },
        { t: "Using two ASCII digit characters (16 bits), the largest number that can be stored is 99.", c: true, p: 59, e: "Correct. Two decimal digits give at most 99." },
        { t: "Using binary notation, 16 bits can store any integer from 0 to 65535.", c: true, p: 59, e: "Correct. 2^16 − 1 = 65535." },
        { t: "With three bytes and one ASCII digit per byte, the largest value is 999.", c: true, p: 64, e: "Correct. Three decimal digits: 999 (Exercise 7 of Section 1.4)." },
        { t: "With three bytes in binary notation, the largest value is 16,777,215.", c: true, p: 64, e: "Correct. 24 bits: 2^24 − 1 = 16,777,215." }
      ]
    },
    {
      id: "1-14",
      section: "1.4 Representing Information as Bit Patterns",
      q: "Which of the following statements about representing images are true?",
      options: [
        { t: "A bit map is a collection of encoded pixels.", c: true, p: 60, e: "Correct. Each pixel (picture element) is encoded; the collection is a bit map." },
        { t: "In RGB encoding, one byte is normally used for each color component, so a pixel needs three bytes.", c: true, p: 61, e: "Correct. Red, green and blue components, one byte each." },
        { t: "A gray-scale version of an image can be produced using only the luminance components.", c: true, p: 61,
          e: "Correct. Luminance is the brightness; this is why the scheme is compatible with black-and-white TV." },
        { t: "A bit map image can be enlarged to any size without a grainy appearance.", c: false, p: 61,
          e: "Incorrect. Enlarging a bit map basically makes pixels bigger, giving a grainy look (\"digital zoom\")." },
        { t: "TrueType and PostScript describe characters/images as geometric structures, allowing easy scaling.", c: true, p: 62,
          e: "Correct. Geometric representations (lines, curves) avoid the scaling problem of bit maps." }
      ]
    },
    {
      id: "1-15",
      section: "1.4 Representing Information as Bit Patterns",
      q: "Which of the following image storage calculations are correct? (1 KB = 1024 bytes, 1 MB = 2^20 bytes)",
      options: [
        { t: "A 256 × 256 RGB image (3 bytes per pixel) requires 196,608 bytes.", c: true, p: 61, e: "256 × 256 = 65,536 pixels × 3 bytes = 196,608 bytes." },
        { t: "The 256 × 256 RGB image above occupies 192 KB.", c: true, p: 61, e: "196,608 / 1024 = 192 KB." },
        { t: "A 512 × 512 black-and-white image with 1 bit per pixel requires 32 KB.", c: true, p: 103, e: "512 × 512 = 262,144 bits = 32,768 bytes = 32 KB." },
        { t: "A camera with 500 MB of storage can hold 16,000 of these 512 × 512 black-and-white images.", c: true, p: 103, e: "500 × 2^20 bytes / 32,768 bytes = 16,000 (Review Problem 10)." },
        { t: "A 256 × 256 image using 3 bytes for color plus 8 bits for intensity per pixel needs 262,144 bytes.", c: true, p: 103, e: "Each pixel needs 3 + 1 = 4 bytes; 65,536 × 4 = 262,144 bytes (Review Problem 11)." }
      ]
    },
    {
      id: "1-16",
      section: "1.4 Representing Information as Bit Patterns",
      q: "Which of the following statements about representing sound are true?",
      options: [
        { t: "Long-distance telephone voice communication has used a sample rate of 16,000 samples per second.", c: false, p: 62,
          e: "Incorrect. The textbook says 8000 samples per second." },
        { t: "Musical CDs use 44,100 samples per second, with 16 bits per sample (32 bits for stereo).", c: true, p: 63,
          e: "Correct, as stated in the text." },
        { t: "MIDI records the amplitude of the sound wave at a higher sample rate than CDs.", c: false, p: 63,
          e: "Incorrect. MIDI encodes directions (which instrument plays which note for how long), not the sound itself." },
        { t: "A MIDI recording can sound significantly different on different synthesizers.", c: true, p: 63,
          e: "Correct. MIDI is like sheet music rather than the performance itself." },
        { t: "Encoding a clarinet playing note D for two seconds in MIDI requires over two million bits.", c: false, p: 63,
          e: "Incorrect. MIDI needs only three bytes; over two million bits is what sampling at 44,100 samples/s would need." }
      ]
    },
    {
      id: "1-17",
      section: "1.4 Representing Information as Bit Patterns",
      q: "A one-hour stereo recording is sampled at 44,100 samples per second with 32 bits per (stereo) sample. Which of the following are true?",
      options: [
        { t: "Each second of music requires 1,411,200 bits.", c: true, p: 63, e: "44,100 × 32 = 1,411,200 bits — more than a million bits, as the text says." },
        { t: "One hour of music requires 635,040,000 bytes.", c: true, p: 63, e: "1,411,200 × 3600 = 5,080,320,000 bits ÷ 8 = 635,040,000 bytes." },
        { t: "One hour of music is roughly the capacity of one traditional CD (600–700 MB).", c: true, p: 55,
          e: "Correct. 635,040,000 bytes ≈ 635 million bytes (≈ 606 MB with 1 MB = 2^20), in the 600–700 MB range." },
        { t: "One hour of music would need about 10 CDs.", c: false, p: 55, e: "Incorrect. It is about one CD's worth." },
        { t: "One second of mono audio (16 bits per sample) requires 88,200 bits.", c: false, p: 63,
          e: "Incorrect. 44,100 × 16 = 705,600 bits; 88,200 is the number of bytes, not bits." }
      ]
    },

    // ---------------- 1.5 The Binary System ----------------
    {
      id: "1-18",
      section: "1.5 The Binary System",
      q: "Which of the following conversions are correct?",
      options: [
        { t: "101010 (binary) = 42", c: true, p: 65, e: "32 + 8 + 2 = 42." },
        { t: "96 = 1100000 (binary)", c: true, p: 66, e: "96 = 64 + 32 → 1100000." },
        { t: "110.011 (binary) = 6 3/4", c: false, p: 68, e: "110 = 6 and .011 = 1/4 + 1/8 = 3/8, so the value is 6 3/8." },
        { t: "0.101 (binary) = 5/16", c: false, p: 68, e: ".101 = 1/2 + 1/8 = 5/8, not 5/16." },
        { t: "27 = 11101 (binary)", c: false, p: 66, e: "27 = 16 + 8 + 2 + 1 = 11011; 11101 is 29." }
      ]
    },
    {
      id: "1-19",
      section: "1.5 The Binary System",
      q: "Which of the following binary additions are correct?",
      options: [
        { t: "11011 + 1100 = 100111", c: true, p: 70, e: "27 + 12 = 39 = 100111." },
        { t: "1010.001 + 1.101 = 1011.110", c: true, p: 70, e: "10.125 + 1.625 = 11.75 = 1011.11." },
        { t: "11111 + 0001 = 100000", c: true, p: 70, e: "31 + 1 = 32 = 100000." },
        { t: "111.11 + 00.01 = 1000.00", c: true, p: 70, e: "7.75 + 0.25 = 8 = 1000.00." },
        { t: "111010 + 11011 = 1010101", c: true, p: 68, e: "58 + 27 = 85 = 1010101 (worked example in the text)." }
      ]
    },

    // ---------------- 1.6 Storing Integers ----------------
    {
      id: "1-20",
      section: "1.6 Storing Integers",
      q: "Which of the following two's complement bit patterns are decoded correctly?",
      options: [
        { t: "11100 (5 bits) = −4", c: true, p: 72, e: "Sign bit 1 → negative; copy-and-complement gives 00100 = 4, so −4." },
        { t: "11010 (5 bits) = −6", c: true, p: 72, e: "Copy-and-complement gives 00110 = 6, so −6." },
        { t: "10000 (5 bits) = +16", c: false, p: 72, e: "Sign bit 1 means negative; 10000 is −16, the most negative 5-bit value." },
        { t: "01111 (5 bits) = −1", c: false, p: 72, e: "Sign bit 0, so read as binary: 01111 = 15. (−1 is 11111.)" },
        { t: "1010 (4 bits) = −5", c: false, p: 72, e: "Copy-and-complement of 1010 gives 0110 = 6, so 1010 = −6 (textbook example)." }
      ]
    },
    {
      id: "1-21",
      section: "1.6 Storing Integers",
      q: "Which of the following are correct 8-bit two's complement representations?",
      options: [
        { t: "−6 = 11111010", c: true, p: 72, e: "6 = 00000110; copy up to the first 1 (10), complement the rest → 11111010." },
        { t: "−17 = 11101111", c: true, p: 72, e: "17 = 00010001 → 11101111." },
        { t: "−1 = 10000001", c: false, p: 72, e: "10000001 is −127 in two's complement; −1 is 11111111. (10000001 is −1 in sign-magnitude, not in the textbook.)" },
        { t: "−27 = 11100100", c: false, p: 72, e: "27 = 00011011 → 11100101. 11100100 is the one's complement (not in the textbook)." },
        { t: "−18 = 11101101", c: false, p: 72, e: "18 = 00010010 → 11101110. 11101101 is the one's complement, i.e. −19." }
      ]
    },
    {
      id: "1-22",
      section: "1.6 Storing Integers",
      q: "Which of the following statements about two's complement notation are true?",
      options: [
        { t: "The leftmost bit is the sign bit; patterns with sign bit 1 represent negative values.", c: true, p: 71, e: "Correct." },
        { t: "With 4-bit patterns, the representable range is −8 to 7.", c: true, p: 73, e: "Correct (Figure 1.19b)." },
        { t: "The patterns for x and −x are identical from right to left up to and including the first 1; the remaining bits are complemented.", c: true, p: 72,
          e: "Correct. This is the copy-and-complement algorithm of Figure 1.20." },
        { t: "Subtraction can be performed by negating the subtrahend and adding, so an addition circuit plus a negation circuit suffice.", c: true, p: 73,
          e: "Correct. E.g. 7 − 5 becomes 0111 + 1011 = 0010." },
        { t: "With 32-bit patterns, positive values up to 2,147,483,647 can be stored.", c: true, p: 74, e: "Correct. 2^31 − 1 = 2,147,483,647." }
      ]
    },
    {
      id: "1-23",
      section: "1.6 Storing Integers",
      q: "Using 4-bit two's complement notation, which of the following additions produce an overflow?",
      options: [
        { t: "0101 + 0100", c: true, p: 73, e: "5 + 4 = 9 > 7; the result 1001 reads as −7 (textbook example)." },
        { t: "0111 + 1011", c: false, p: 72, e: "7 + (−5) = 2 → 0010 (the final carry is discarded). No overflow." },
        { t: "1010 + 1010", c: true, p: 74, e: "−6 + (−6) = −12 < −8; the result 0100 reads as +4 (two negatives giving a positive)." },
        { t: "0100 + 0011", c: false, p: 74, e: "4 + 3 = 7 = 0111, which is in range." },
        { t: "0111 + 0001", c: true, p: 74, e: "7 + 1 = 8 > 7; the result 1000 reads as −8." }
      ]
    },
    {
      id: "1-24",
      section: "1.6 Storing Integers",
      q: "In two's complement notation, in which of the following situations can an overflow **never** occur?",
      options: [
        { t: "Adding two positive integers", c: false, p: 74, e: "Can overflow, e.g. 5 + 4 in 4 bits." },
        { t: "Adding two negative integers", c: false, p: 74, e: "Can overflow, e.g. −6 + (−6) in 4 bits." },
        { t: "Adding a positive integer and a negative integer", c: true, p: 77,
          e: "The sum lies between the two operands, so it is always representable (Exercise 8 of Section 1.6)." },
        { t: "Subtracting a negative integer from a positive integer", c: false, p: 73,
          e: "This becomes positive + positive, e.g. 7 − (−1) = 8 overflows in 4 bits." },
        { t: "None of the above", c: false, p: 74, e: "Incorrect, because (c) never overflows." }
      ]
    },
    {
      id: "1-25",
      section: "1.6 Storing Integers",
      q: "Which of the following excess notation conversions are correct?",
      options: [
        { t: "In excess eight notation, 1101 represents 5.", c: true, p: 75, e: "1101 = 13; 13 − 8 = 5 (Figure 1.22)." },
        { t: "In excess eight notation, 0011 represents −5.", c: true, p: 75, e: "0011 = 3; 3 − 8 = −5." },
        { t: "In excess four notation (3 bits), 101 represents 1.", c: true, p: 76, e: "101 = 5; 5 − 4 = 1 (Figure 1.23)." },
        { t: "In excess 16 notation (5 bits), 10110 represents 6.", c: true, p: 75, e: "10110 = 22; 22 − 16 = 6." },
        { t: "In excess 32 notation (6 bits), 111000 represents 56.", c: false, p: 104, e: "111000 = 56 in binary, but in excess 32 it represents 56 − 32 = 24." }
      ]
    },
    {
      id: "1-26",
      section: "1.6 Storing Integers",
      q: "One of the patterns 01011 and 11011 represents a value in excess 16 notation, and the other represents the same value in 5-bit two's complement. Which of the following are true?",
      options: [
        { t: "If 01011 is the excess 16 pattern, the common value is −5.", c: true, p: 105, e: "01011 in excess 16 = 11 − 16 = −5; 11011 in two's complement = −5. Consistent." },
        { t: "If 01011 is the two's complement pattern, the common value is 11.", c: true, p: 105, e: "01011 in two's complement = 11; 11011 in excess 16 = 27 − 16 = 11. Also consistent." },
        { t: "The common value must be −5; the value 11 is impossible.", c: false, p: 105, e: "Incorrect. Both assignments are consistent, so the value is either −5 or 11 (Review Problem 42)." },
        { t: "The two patterns differ only in the high-order (sign) bit.", c: true, p: 75,
          e: "Correct. With the same length, excess and two's complement patterns for a value differ only in the sign bit, which is reversed." },
        { t: "The value 9 can be represented in excess eight notation.", c: false, p: 77, e: "Incorrect. Excess eight (4 bits) covers −8 to 7 only (Exercise 11)." }
      ]
    },

    // ---------------- 1.7 Storing Fractions ----------------
    {
      id: "1-27",
      section: "1.7 Storing Fractions",
      q: "Using the textbook's 8-bit floating-point format (1 sign bit, 3-bit exponent in excess four, 4-bit mantissa), which of the following decodings are correct?",
      options: [
        { t: "01101011 = 2 3/4", c: true, p: 78, e: "Exponent 110 = +2, mantissa .1011 → 10.11 = 2 3/4 (textbook example)." },
        { t: "00111100 = 3/8", c: true, p: 79, e: "Exponent 011 = −1, mantissa .1100 → .01100 = 3/8." },
        { t: "01001010 = 5/8", c: true, p: 78, e: "Exponent 100 = 0, mantissa .1010 = 1/2 + 1/8 = 5/8." },
        { t: "11011100 = −1 1/2", c: true, p: 78, e: "Sign 1, exponent 101 = +1, mantissa .1100 → 1.100 = 1 1/2, so −1 1/2." },
        { t: "10101011 = −11/32", c: false, p: 78, e: "Exponent 010 = −2, mantissa .1011 → .001011 = 11/64, so the value is −11/64." }
      ]
    },
    {
      id: "1-28",
      section: "1.7 Storing Fractions",
      q: "Which of the following values are encoded correctly (in normalized form, without truncation error) in the textbook's 8-bit floating-point format?",
      options: [
        { t: "1 1/8 → 01011001", c: true, p: 79, e: "1 1/8 = 1.001; mantissa 1001, exponent +1 = 101, sign 0 → 01011001 (textbook example)." },
        { t: "3/8 → 01000110", c: false, p: 80, e: "01000110 does decode to 3/8 but is not normalized; the normalized form is 00111100 (mantissa must start with the leftmost 1)." },
        { t: "−3 1/2 → 11101110", c: true, p: 79, e: "3 1/2 = 11.1; mantissa 1110, exponent +2 = 110, sign 1 → 11101110." },
        { t: "2 3/4 → 01101011", c: true, p: 78, e: "2 3/4 = 10.11; mantissa 1011, exponent +2 = 110 → 01101011." },
        { t: "5 1/4 → 01111010 exactly", c: false, p: 80, e: "5 1/4 = 101.01 needs 5 mantissa bits; the last 1 is lost, so 01111010 represents 5 — a truncation error." }
      ]
    },
    {
      id: "1-29",
      section: "1.7 Storing Fractions",
      q: "Which of the following statements about truncation (round-off) errors are true?",
      options: [
        { t: "Storing 2 5/8 in the 8-bit format gives 01101010, which represents 2 1/2.", c: true, p: 80,
          e: "Correct. 10.101 needs 5 mantissa bits; the last 1 (1/8) is lost (Figure 1.25)." },
        { t: "The value one-tenth has a nonterminating expansion in binary.", c: true, p: 81,
          e: "Correct. So dollars-and-cents values are better stored as integer pennies." },
        { t: "When adding many floating-point values, the larger values should be added first.", c: false, p: 82,
          e: "Incorrect. The rule is to add the smaller values first so they accumulate to a significant value." },
        { t: "In the 8-bit format, computing 2 1/2 + 1/8 + 1/8 from left to right gives 2 1/2.", c: true, p: 82,
          e: "Correct. Each 1/8 is lost to truncation; adding 1/8 + 1/8 first gives the correct 2 3/4." },
        { t: "Single precision floating point uses 1 sign bit, 8 exponent bits and 23 mantissa bits.", c: true, p: 80,
          e: "Correct (32 bits, about 7 decimal digits of precision; double precision uses 64 bits)." }
      ]
    },
    {
      id: "1-30",
      section: "1.7 Storing Fractions",
      q: "What is the largest value that can be represented in the textbook's 8-bit floating-point format (1 sign bit, 3-bit excess-four exponent, 4-bit mantissa)?",
      options: [
        { t: "7", c: false, p: 83, e: "7 = 111.0 is representable but not the largest." },
        { t: "7 1/2", c: true, p: 83, e: "01111111: exponent 111 = +3, mantissa .1111 → 111.1 = 7 1/2." },
        { t: "8", c: false, p: 83, e: "8 = 1000 would need exponent +4, but the largest excess-four exponent is +3." },
        { t: "15", c: false, p: 83, e: "15 = 1111 would also need exponent +4." },
        { t: "15/16", c: false, p: 83, e: "15/16 = .1111 with exponent 0; much smaller than the maximum." }
      ]
    },

    // ---------------- 1.8 Data and Programming ----------------
    {
      id: "1-31",
      section: "1.8 Data and Programming",
      q: "In Python 3, which of the following statements produce the stated output?",
      options: [
        { t: "print(45 / 4) prints 11.25", c: true, p: 87, e: "Correct. / produces a floating-point result." },
        { t: "print(45 // 4) prints 11", c: true, p: 87, e: "Correct. // is integer floor division (45 % 4 would give the remainder 1)." },
        { t: "print(2 ^ 10) prints 1024", c: false, p: 87, e: "Incorrect. In Python ^ is a bitwise operator (XOR), so it prints 8; exponentiation is 2 ** 10." },
        { t: "print(0xFF) prints 255", c: true, p: 86, e: "Correct. print() shows the base-ten interpretation of hexadecimal 0xFF." },
        { t: "print('USD$' + 1000) prints USD$1000", c: false, p: 88, e: "Incorrect. It raises a TypeError; str(1000) is needed for concatenation." }
      ]
    },

    // ---------------- 1.9 Data Compression ----------------
    {
      id: "1-32",
      section: "1.9 Data Compression",
      q: "Which of the following compression methods are lossy?",
      options: [
        { t: "Huffman coding", c: false, p: 92, e: "Lossless: frequency-dependent variable-length codes." },
        { t: "Lempel-Ziv-Welsh (LZW) encoding", c: false, p: 93, e: "Lossless adaptive dictionary encoding; the original message is fully recovered." },
        { t: "JPEG baseline standard", c: true, p: 95, e: "Lossy (also called lossy sequential mode); it discards detail the eye cannot notice." },
        { t: "Run-length encoding", c: false, p: 91, e: "Lossless, as stated in the text." },
        { t: "MP3", c: true, p: 96, e: "Lossy: removes details the human ear cannot perceive (temporal and frequency masking)." }
      ]
    },
    {
      id: "1-33",
      section: "1.9 Data Compression",
      q: "Which of the following statements about generic data compression techniques are true?",
      options: [
        { t: "In frequency-dependent encoding, the length of an item's bit pattern is inversely related to its frequency.", c: true, p: 92,
          e: "Correct. Frequent items get short patterns." },
        { t: "Huffman codes are fixed-length codes.", c: false, p: 92, e: "Incorrect. They are variable-length codes." },
        { t: "Relative (differential) encoding records the differences between consecutive data units.", c: true, p: 92,
          e: "Correct, e.g. for consecutive frames of a motion picture." },
        { t: "Dictionary encoding is always lossless.", c: false, p: 92,
          e: "Incorrect. If dictionary entries only approximate the data (e.g. a GIF palette), it becomes lossy." },
        { t: "Run-length encoding works well when the data consist of long sequences of the same value.", c: true, p: 91,
          e: "Correct. E.g. 253 ones, 118 zeros, 87 ones can be described more briefly than by listing 458 bits." }
      ]
    },
    {
      id: "1-34",
      section: "1.9 Data Compression",
      q: "A Huffman code is built for a 100-character message with frequencies A(45), B(13), C(12), D(16), E(9), F(5). Which of the following are true?",
      options: [
        { t: "A receives a 1-bit codeword.", c: true, p: 92,
          e: "Merges: 5+9=14, 12+13=25, 14+16=30, 25+30=55, 45+55=100. A sits directly under the root, so its code has length 1 (e.g. A=0)." },
        { t: "E and F receive codewords of the same length.", c: true, p: 92, e: "E and F were merged first; both are at depth 4 (e.g. 1100 and 1101)." },
        { t: "D receives a 2-bit codeword.", c: false, p: 92, e: "D is at depth 3 (e.g. 111). Lengths: A1, B3, C3, D3, E4, F4." },
        { t: "Encoding the message takes 224 bits.", c: true, p: 92, e: "45×1 + 13×3 + 12×3 + 16×3 + 9×4 + 5×4 = 224 bits." },
        { t: "A fixed-length code would need 3 bits per character, i.e. 300 bits for the message.", c: true, p: 92,
          e: "6 symbols need ⌈log2 6⌉ = 3 bits; 100 × 3 = 300 bits, so Huffman saves 76 bits. (Huffman's algorithm details are not in the textbook.)" }
      ]
    },
    {
      id: "1-35",
      section: "1.9 Data Compression",
      q: "Using LZW as described in the textbook (initial dictionary: 1 = x, 2 = y, 3 = space; a word is added to the dictionary when a space is reached), what is the encoding of the message \"xxy yyx xxy xxy yyx\"?",
      options: [
        { t: "1123221343435", c: true, p: 93,
          e: "xxy→112, space→3, add xxy=4; yyx→221, space→3, add yyx=5; xxy→4, 3; xxy→4, 3; yyx→5. Result 112 3 221 3 4 3 4 3 5." },
        { t: "1123221343434", c: false, p: 93, e: "The last word yyx is dictionary entry 5, not 4 (4 is xxy)." },
        { t: "11232213434353", c: false, p: 93, e: "There is no space after the last word, so no trailing 3." },
        { t: "1123221443435", c: false, p: 93, e: "The space after the second word must be encoded (3) before using entry 4." },
        { t: "None of the above", c: false, p: 93, e: "Incorrect, because (a) is the correct encoding." }
      ]
    },
    {
      id: "1-36",
      section: "1.9 Data Compression",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "JPEG's lossless mode is the most commonly used JPEG option.", c: true, p: 95,
          e: "NOT true (so select it). The lossless mode gives little compression and is rarely used; the baseline (lossy sequential) standard is the choice." },
        { t: "GIF limits pixel colors to 256 stored in a palette, making it unsuitable for photography.", c: false, p: 94,
          e: "This statement is true, so it is not an answer." },
        { t: "JPEG baseline averages chrominance over 2×2 pixel squares because the eye is more sensitive to brightness than to color.", c: false, p: 95,
          e: "This statement is true, so it is not an answer." },
        { t: "In MPEG, I-frames are encoded only as differences from the previous picture.", c: true, p: 96,
          e: "NOT true (so select it). I-frames are encoded in their entirety (similar to JPEG); the frames between them use relative encoding." },
        { t: "MP3 exploits temporal masking and frequency masking of the human ear.", c: false, p: 96,
          e: "This statement is true, so it is not an answer." }
      ]
    },

    // ---------------- 1.10 Communication Errors ----------------
    {
      id: "1-37",
      section: "1.10 Communication Errors",
      q: "The following 5-bit strings were transmitted using odd parity. In which strings has an error definitely occurred?",
      options: [
        { t: "11011", c: true, p: 98, e: "Four 1s (even) — odd parity is violated, so an error occurred." },
        { t: "10110", c: false, p: 98, e: "Three 1s (odd) — no error detected." },
        { t: "00000", c: true, p: 98, e: "Zero 1s (even) — error." },
        { t: "11111", c: false, p: 98, e: "Five 1s (odd) — no error detected." },
        { t: "00100", c: false, p: 98, e: "One 1 (odd) — no error detected." }
      ]
    },
    {
      id: "1-38",
      section: "1.10 Communication Errors",
      q: "Which of the following statements about parity bits are true?",
      options: [
        { t: "With odd parity (parity bit at the high-order end), ASCII 'A' (01000001) becomes 101000001.", c: true, p: 98,
          e: "Correct. 01000001 has two 1s, so the parity bit is 1 to make the total odd (Figure 1.26)." },
        { t: "In an even parity system, a pattern with an odd number of 1s signals an error.", c: true, p: 99, e: "Correct." },
        { t: "A single parity bit detects any even number of bit errors.", c: false, p: 99,
          e: "Incorrect. Straightforward parity fails to detect any even number of errors." },
        { t: "A single parity bit can correct a single-bit error.", c: false, p: 99,
          e: "Incorrect. Parity detects an error but gives no information to correct it." },
        { t: "Checksums and cyclic redundancy checks (CRC) are variations of the checkbyte concept.", c: true, p: 99, e: "Correct." }
      ]
    },
    {
      id: "1-39",
      section: "1.10 Communication Errors",
      q: "Using the error-correcting code of Figure 1.27 (A=000000, B=001111, C=010011, D=011100, E=100110, F=101001, G=110101, H=111010), how is the received message 011010 110110 100000 011100 decoded?",
      options: [
        { t: "HEAD", c: true, p: 100,
          e: "011010 is distance 1 from H (111010); 110110 is distance 1 from E (100110); 100000 is distance 1 from A; 011100 is exactly D." },
        { t: "HGAD", c: false, p: 100, e: "110110 is distance 2 from G (110101) but distance 1 from E, so it decodes to E." },
        { t: "DEAD", c: false, p: 100, e: "011010 is distance 2 from D (011100) but distance 1 from H." },
        { t: "HEAB", c: false, p: 100, e: "011100 matches D exactly (distance 0); its distance from B is 3." },
        { t: "None of the above", c: false, p: 100, e: "Incorrect, because HEAD is listed." }
      ]
    },
    {
      id: "1-40",
      section: "1.10 Communication Errors",
      q: "Which of the following statements about Hamming distance and error-correcting codes are true?",
      options: [
        { t: "If any two codewords are at least Hamming distance 3 apart, up to 2 errors can be detected and 1 error corrected.", c: true, p: 100,
          e: "Correct. This is the property of the code in Figure 1.27." },
        { t: "If any two codewords are at least Hamming distance 5 apart, up to 4 errors can be detected and up to 2 corrected.", c: true, p: 100, e: "Correct, as stated in the text." },
        { t: "A code with minimum Hamming distance 3 can correct up to 2 errors per pattern.", c: false, p: 100,
          e: "Incorrect. With distance 3 a 2-bit error may land closer to another codeword; only 1 error can be corrected." },
        { t: "Representing each symbol by three copies of its 8-bit ASCII code (24 bits) can correct any single-bit error.", c: true, p: 106,
          e: "Correct. Two different ASCII codes differ in at least 1 bit, so the tripled codes differ in at least 3 bits (Review Problem 53)." },
        { t: "The Hamming distance between 10110 and 11011 is 3.", c: true, p: 99, e: "Correct. They differ in the 2nd, 3rd and 5th bits." }
      ]
    }
  ]
});
