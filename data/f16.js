/*
 * Foundations Ch 16 — Data Compression
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "f16",
  title: "Foundations Ch 16 — Data Compression",
  pdfOffset: 394,
  questions: [
    // ---------------- 16.1 Introduction ----------------
    {
      id: "F16-01",
      section: "16.1 Introduction",
      q: "Which of the following compression methods are lossy?",
      options: [
        { t: "Lempel Ziv Welch (LZW) encoding", c: false, p: 406, e: "Lossless. LZW is a version of Lempel Ziv dictionary encoding; the original data is recovered exactly." },
        { t: "JPEG", c: true, p: 406, e: "Correct. JPEG compresses pictures lossily; its quantization phase discards information." },
        { t: "Run-length encoding", c: false, p: 396, e: "Lossless. Runs are replaced by a symbol and a count, which can be expanded back exactly." },
        { t: "Huffman coding", c: false, p: 396, e: "Lossless. Each symbol gets a variable-length prefix code; decoding restores the exact text." },
        { t: "MP3", c: true, p: 406, e: "Correct. MP3 (MPEG audio layer 3) uses perceptual encoding and drops masked sound components." }
      ]
    },
    {
      id: "F16-02",
      section: "16.1 Introduction",
      q: "Which of the following statements about lossless and lossy compression are **NOT** true?",
      options: [
        { t: "In lossless compression, the compression and decompression algorithms are exact inverses of each other.", c: false, p: 396, e: "This statement is true (so not selected): no part of the data is lost." },
        { t: "Lossless methods are mainly used for images, video and audio.", c: true, p: 396, e: "NOT true, so selected. Lossless methods are used for text and programs; images, video and audio use lossy methods (Figure 16.1)." },
        { t: "Lossy compression is acceptable for images because our eyes cannot distinguish subtle changes.", c: false, p: 406, e: "This statement is true (so not selected)." },
        { t: "After lossy decompression, the data is an exact replica of the original.", c: true, p: 414, e: "NOT true, so selected. In lossy methods the received data need not be an exact replica." },
        { t: "Lossy methods are cheaper: they take less time and space for sending images and video.", c: false, p: 406, e: "This statement is true (so not selected)." }
      ]
    },
    // ---------------- 16.2.1 Run-length encoding ----------------
    {
      id: "F16-03",
      section: "16.2.1 Run-length encoding",
      q: "Using run-length encoding in which each run is replaced by the symbol followed by a two-digit count (as in Figure 16.2), what is the compressed form of CCCCCCCAAAAAAAAAAAAZBBBB?",
      options: [
        { t: "C07A12Z01B04", c: true, p: 397, e: "Correct. Runs: 7 C, 12 A, 1 Z, 4 B; each count written with two digits. 24 characters become 12." },
        { t: "C7A12Z1B4", c: false, p: 396, e: "The book uses a fixed number of digits (two) for every count, so 7 must be written 07." },
        { t: "07C12A01Z04B", c: false, p: 396, e: "The symbol comes first, followed by its count (e.g., AAAAAAAA becomes A08)." },
        { t: "C07A12ZB04", c: false, p: 397, e: "A single Z still needs its count: Z01 (compare N01 in Figure 16.2)." },
        { t: "C07A13B04", c: false, p: 397, e: "The Z cannot be merged into the A run; there are exactly 12 A's, then one Z." }
      ]
    },
    {
      id: "F16-04",
      section: "16.2.1 Run-length encoding",
      q: "A bit pattern consists of nine 0s, then 11, then five 0s, then 1, then eleven 0s. Using the two-symbol run-length method with 4-bit counts (number of 0s before each 1, as in Figure 16.3), what is the compressed data?",
      options: [
        { t: "1001 0000 0101 1011", c: true, p: 397, e: "Correct. 9 zeros → 1001; the second 1 follows immediately → 0000; 5 zeros → 0101; trailing 11 zeros → 1011. 28 bits become 16." },
        { t: "1001 0101 1011", c: false, p: 397, e: "Missing the 0000 for the two consecutive 1s (zero 0s before the second 1)." },
        { t: "1001 0001 0101 1011", c: false, p: 397, e: "Each code counts 0s, not 1s; the run of zero 0s between the two 1s is 0000." },
        { t: "1000 0000 0100 1010", c: false, p: 397, e: "Off by one: the codes must equal the run lengths 9, 0, 5 and 11." },
        { t: "1001 0000 0101 1011 0000", c: false, p: 397, e: "The data ends with eleven 0s (no final 1), so the last code is 1011 with nothing after it." }
      ]
    },
    {
      id: "F16-05",
      section: "16.2.1 Run-length encoding",
      q: "A bit pattern has twenty 0s, 1, three 0s, 1, fifteen 0s, 1, six 0s. It is compressed with the two-symbol run-length method using 4-bit counts and the book's rule for long runs. Which statements are true?",
      options: [
        { t: "The output is 1111 0101 0011 1111 0000 0110.", c: true, p: 397, e: "Correct. 20 = 15 + 5 → 1111 0101; 3 → 0011; exactly 15 → 1111 0000; trailing 6 → 0110." },
        { t: "The run of twenty 0s is encoded as 1111 0101.", c: true, p: 397, e: "Correct. 1111 means 15 zeros and 'continue'; 0101 adds 5 more, followed by the 1 (like 25 zeros → 1111 1010)." },
        { t: "Fifteen 0s followed by a 1 is encoded simply as 1111.", c: false, p: 397, e: "1111 tells the decoder the 0s continue, so exactly fifteen 0s must be sent as 1111 0000." },
        { t: "The compressed data is 20 bits long.", c: false, p: 397, e: "There are six 4-bit codes = 24 bits (the original has 47 bits)." },
        { t: "A code of 1111 tells the decoder that a 1 follows immediately.", c: false, p: 397, e: "1111 means the next 4-bit pattern is a continuation of 0s; no 1 is inserted after it." }
      ]
    },
    {
      id: "F16-06",
      section: "16.2.1 Run-length encoding",
      q: "The pattern \"20 zeros, 11, 40 zeros, 1, 9 zeros\" is encoded with the two-symbol run-length method using 5-bit counts. Which statements are true?",
      options: [
        { t: "The output is 10100 00000 11111 01001 01001.", c: true, p: 397, e: "Correct. 20 → 10100; second 1 right away → 00000; 40 = 31 + 9 → 11111 01001; trailing 9 → 01001." },
        { t: "The run of 40 zeros needs two 5-bit codes.", c: true, p: 397, e: "Correct. With 5 bits the largest count is 31 (11111 = continue), so 40 → 11111 01001." },
        { t: "The compressed data is 25 bits long.", c: true, p: 397, e: "Correct. Five codes × 5 bits = 25 bits." },
        { t: "The compression ratio (original : compressed) is 2.88 : 1.", c: true, p: 397, e: "Correct. Original = 20+2+40+1+9 = 72 bits; 72 / 25 = 2.88." },
        { t: "With 5-bit counts, exactly 31 zeros followed by a 1 is encoded as 11111 alone.", c: false, p: 397, e: "11111 means 'continue', so exactly 31 zeros then a 1 must be 11111 00000 (like 1111 0000 for 15 with 4 bits)." }
      ]
    },
    {
      id: "F16-07",
      section: "16.2.1 Run-length encoding",
      q: "The 4-bit run-length codes 0011 0000 0110 0010 were produced by the two-symbol method of Figure 16.3 (the last code counts trailing 0s that are not followed by a 1). Which statements about the original data are true?",
      options: [
        { t: "The original data is 00011000000100.", c: true, p: 397, e: "Correct. 0011 → 0001; 0000 → 1; 0110 → 0000001; 0010 → 00 (trailing)." },
        { t: "The original data contains three 1s.", c: true, p: 397, e: "Correct. Each of the first three codes ends with a 1; the last one does not." },
        { t: "The original data is 14 bits long.", c: true, p: 397, e: "Correct. 4 + 1 + 7 + 2 = 14 bits." },
        { t: "The code 0000 means that the data contains no 0s at all.", c: false, p: 397, e: "0000 only means no 0s occur before the next 1, i.e., two 1s are adjacent." },
        { t: "The original data contains four 1s.", c: false, p: 397, e: "Only three 1s; the final code describes trailing 0s." }
      ]
    },
    {
      id: "F16-08",
      section: "16.2.1 Run-length encoding",
      q: "Which of the following statements about run-length encoding are true?",
      options: [
        { t: "Consecutive repeated occurrences of a symbol are replaced by one occurrence and the number of occurrences.", c: true, p: 396, e: "Correct. This is the general idea (e.g., AAAAAAAA → A08)." },
        { t: "It can compress data made of any combination of symbols.", c: true, p: 396, e: "Correct, as the book states." },
        { t: "It does not need to know the frequency of occurrence of symbols.", c: true, p: 396, e: "Correct. Unlike Huffman coding, no frequency table is required." },
        { t: "It is especially efficient when the data uses only two symbols and one is much more frequent.", c: true, p: 397, e: "Correct. Then only the counts of the frequent symbol between the rare ones are sent." },
        { t: "JPEG usually uses run-length encoding in its final compression phase.", c: true, p: 409, e: "Correct. After zigzag reading, the long runs of 0s are compressed with run-length encoding." }
      ]
    },
    // ---------------- 16.2.2 Huffman coding ----------------
    {
      id: "F16-09",
      section: "16.2.2 Huffman coding",
      q: "Which of the following statements about Huffman coding are true?",
      options: [
        { t: "More frequent symbols receive shorter codes.", c: true, p: 398, e: "Correct. Code length depends on frequency: frequent symbols get short codes." },
        { t: "No code is a prefix of another code.", c: true, p: 399, e: "Correct. This is the prefix property of Huffman codes." },
        { t: "No delimiters are needed between the codes in the encoded bit stream.", c: true, p: 400, e: "Correct. Because no code is a prefix of another, the codes can be written back to back." },
        { t: "It is called an instantaneous code: a symbol is decoded as soon as its last bit arrives.", c: true, p: 400, e: "Correct. The decoder never needs to look ahead past the end of a code." },
        { t: "It is a lossless compression method.", c: true, p: 396, e: "Correct. Huffman coding is one of the three lossless methods in the chapter." }
      ]
    },
    {
      id: "F16-10",
      section: "16.2.2 Huffman coding",
      q: "Which of the following statements about building a Huffman tree (as described in the textbook) are **NOT** true?",
      options: [
        { t: "Initially every character is a leaf node at the lowest level of the tree.", c: false, p: 398, e: "This statement is true (so not selected): step 1 puts the whole character set in a row." },
        { t: "The weight of a new node is the sum of the weights of the two nodes it joins.", c: false, p: 398, e: "This statement is true (so not selected)." },
        { t: "At each step the two nodes with the largest weights are joined.", c: true, p: 398, e: "NOT true, so selected. The two nodes with the smallest weights are joined." },
        { t: "A newly created internal node may not be combined again until all leaves have been used.", c: true, p: 398, e: "NOT true, so selected. The new node is immediately eligible for combination with other nodes." },
        { t: "Starting from the root, 1 is assigned to each left branch and 0 to each right branch.", c: true, p: 399, e: "NOT true, so selected. The book assigns 0 to the left branch and 1 to the right branch." }
      ]
    },
    {
      id: "F16-11",
      section: "16.2.2 Huffman coding",
      q: "Huffman coding is applied to six symbols with frequencies P(5), Q(9), R(12), S(13), T(16), U(45). Which statements are true?",
      options: [
        { t: "U receives a 1-bit code.", c: true, p: 398, e: "Correct. Merges: 5+9=14, 12+13=25, 14+16=30, 25+30=55, 45+55=100; U joins only at the root." },
        { t: "P and Q receive 4-bit codes.", c: true, p: 398, e: "Correct. P and Q sit under 14 → 30 → 55 → root: depth 4." },
        { t: "R, S and T each receive 3-bit codes.", c: true, p: 398, e: "Correct. R and S are under 25 → 55; T is under 30 → 55; all at depth 3." },
        { t: "Encoding 100 symbols with these frequencies takes 224 bits (2.24 bits per symbol on average).", c: true, p: 400, e: "Correct. 5·4 + 9·4 + 12·3 + 13·3 + 16·3 + 45·1 = 224." },
        { t: "Compared with a fixed 3-bit code, Huffman coding saves 76 bits per 100 symbols.", c: true, p: 400, e: "Correct. Fixed length needs 3 × 100 = 300 bits; 300 − 224 = 76." }
      ]
    },
    {
      id: "F16-12",
      section: "16.2.2 Huffman coding",
      q: "Huffman coding is applied to A(10), B(6), C(25), D(15), E(4), F(40). Allowing any assignment of 0/1 to left/right branches, which of the following codewords can **NOT** be produced?",
      options: [
        { t: "A: 110", c: true, p: 398, e: "Cannot (selected). Merges: 4+6=10, 10+10=20, 15+20=35, 25+35=60, 40+60=100, so A has length 4, not 3." },
        { t: "B: 1111", c: true, p: 398, e: "Cannot (selected). B (with E) is at depth 5, so its code has 5 bits." },
        { t: "C: 10", c: false, p: 399, e: "Possible (not selected). C has length 2; e.g., F gets 0 and C is the left child of the 60 node: 10." },
        { t: "D: 011", c: false, p: 399, e: "Possible (not selected). D has length 3; with F = 1 and suitable 0/1 choices D can be 011." },
        { t: "E: 0000", c: true, p: 398, e: "Cannot (selected). E has length 5 (lengths: F1, C2, D3, A4, B5, E5)." }
      ]
    },
    {
      id: "F16-13",
      section: "16.2.2 Huffman coding",
      q: "Which of the following code sets could be a complete Huffman code (for some set of frequencies)?",
      options: [
        { t: "{0, 10, 11}", c: true, p: 399, e: "Correct. Prefix-free, and every branch of the tree is used (full binary tree)." },
        { t: "{0, 1, 00, 01}", c: false, p: 399, e: "Not prefix-free: 0 is a prefix of 00 and 01, so decoding would be ambiguous." },
        { t: "{00, 01, 10, 110, 111}", c: true, p: 399, e: "Correct. Prefix-free and full (1/4+1/4+1/4+1/8+1/8 = 1)." },
        { t: "{0, 10, 110}", c: false, p: 399, e: "Prefix-free, but the branch 111 is unused. A Huffman tree always joins two nodes, so every internal node has two children; here the third symbol would get 11." },
        { t: "{1, 01, 001, 000}", c: true, p: 399, e: "Correct. Prefix-free and full (e.g., frequencies 8, 4, 2, 1)." }
      ]
    },
    {
      id: "F16-14",
      section: "16.2.2 Huffman coding",
      q: "Using the textbook's code A: 00, B: 010, C: 011, D: 10, E: 11, decode the bit string 1011011001110010.",
      options: [
        { t: "DECAEDB", c: true, p: 401, e: "Correct. 10|11|011|00|11|10|010 = D E C A E D B." },
        { t: "DEBAEDB", c: false, p: 401, e: "The third code is 011 = C, not 010 = B." },
        { t: "EDCAEDB", c: false, p: 401, e: "The string starts with 10 = D, then 11 = E." },
        { t: "DECADEB", c: false, p: 401, e: "After A (00) comes 11 = E, then 10 = D." },
        { t: "The string cannot be decoded uniquely.", c: false, p: 400, e: "The code is prefix-free, so decoding is unique." }
      ]
    },
    {
      id: "F16-15",
      section: "16.2.2 Huffman coding",
      q: "Consider the Huffman code A: 0, B: 10, C: 11. Which statements are true?",
      options: [
        { t: "CABBACAA is encoded as 110101001100.", c: true, p: 400, e: "Correct. 11 0 10 10 0 11 0 0." },
        { t: "The encoding of CABBACAA is 13 bits long.", c: false, p: 400, e: "It is 12 bits: A uses 1 bit (×4), B and C use 2 bits (×4) → 4 + 8 = 12." },
        { t: "110100111110 decodes to CABBCCB.", c: false, p: 401, e: "11|0|10|0|11|11|10 = CABACCB." },
        { t: "A fixed-length 2-bit code would need 16 bits for CABBACAA.", c: true, p: 400, e: "Correct. 8 characters × 2 bits = 16 bits." },
        { t: "The bit string 0110 is ambiguous: it can be read as ACA or as ABA.", c: false, p: 400, e: "0110 = 0|11|0 = ACA only; ABA would be 0100." }
      ]
    },
    {
      id: "F16-16",
      section: "16.2.2 Huffman coding",
      q: "Six symbols A–F each have frequency 1 and are Huffman coded. Which statements are true no matter how ties are broken?",
      options: [
        { t: "Exactly two symbols get 2-bit codes and four symbols get 3-bit codes.", c: true, p: 398, e: "Correct. Merges: 1+1, 1+1, 1+1 give three 2s; two 2s join into 4; then 2+4 = 6. The lone 2-node's symbols are at depth 2." },
        { t: "Encoding one occurrence of each symbol takes 16 bits.", c: true, p: 400, e: "Correct. 2·2 + 4·3 = 16 bits." },
        { t: "The average code length is 2.5 bits per symbol.", c: false, p: 400, e: "The average is 16/6 ≈ 2.67 bits." },
        { t: "All six symbols get 3-bit codes.", c: false, p: 398, e: "That happens with 8 equal frequencies; with 6, two symbols get 2-bit codes." },
        { t: "The longest code is 4 bits.", c: false, p: 398, e: "The tree has depth 3, so the longest code is 3 bits." }
      ]
    },
    {
      id: "F16-17",
      section: "16.2.2 Huffman coding",
      q: "Huffman coding is applied to A(1), B(1), C(2), D(2). Ties may be broken in any way. Which statements are true for **every** valid Huffman tree?",
      options: [
        { t: "A and B are joined first.", c: true, p: 398, e: "Correct. 1 + 1 = 2 is the unique smallest sum." },
        { t: "D always gets a 1-bit code.", c: false, p: 398, e: "After AB (2), three nodes weigh 2. If C and D are joined, all codes are 2 bits; D gets 1 bit only in one tie-break." },
        { t: "Encoding a text with these frequencies (6 symbols) always takes 12 bits.", c: true, p: 400, e: "Correct. Lengths (2,2,2,2) give 12; lengths (3,3,1,2) or (3,3,2,1) give 3+3+2+4 = 12 too." },
        { t: "All four symbols always get 2-bit codes.", c: false, p: 398, e: "Only if C and D are joined in the tie; otherwise A and B get 3 bits." },
        { t: "A and B always have codes of the same length.", c: true, p: 398, e: "Correct. They are siblings under the same node in every tree." }
      ]
    },
    {
      id: "F16-18",
      section: "16.2.2 Huffman coding",
      q: "A file uses only A, B, C, D with frequencies A(4), B(3), C(2), D(1). Using Huffman coding, how many bits are needed to encode the text AAAABBBCCD?",
      options: [
        { t: "19", c: true, p: 401, e: "Correct. Merges 1+2=3, 3+3=6, 4+6=10 give lengths A1, B2, C3, D3: 4·1 + 3·2 + 2·3 + 1·3 = 19." },
        { t: "20", c: false, p: 401, e: "20 bits would be a fixed 2-bit code for 10 characters." },
        { t: "18", c: false, p: 401, e: "Recompute: 4 + 6 + 6 + 3 = 19." },
        { t: "21", c: false, p: 401, e: "Recompute: 4 + 6 + 6 + 3 = 19." },
        { t: "80", c: false, p: 401, e: "80 bits is 8-bit ASCII (10 × 8), as compared in Example 16.3." }
      ]
    },
    // ---------------- 16.2.3 Lempel Ziv encoding ----------------
    {
      id: "F16-19",
      section: "16.2.3 Lempel Ziv encoding",
      q: "Which of the following statements about Lempel Ziv (LZ) encoding are true?",
      options: [
        { t: "It is a dictionary-based encoding method.", c: true, p: 402, e: "Correct. Previously seen strings are replaced by their index in a dictionary." },
        { t: "The dictionary built by the encoder is sent to the receiver with the data.", c: false, p: 404, e: "The dictionary is not sent; the recipient builds its own copy while decoding." },
        { t: "The receiver builds the dictionary gradually while decompressing.", c: true, p: 404, e: "Correct. It starts empty; each received index already has a corresponding entry." },
        { t: "LZ leaves the last character of each substring uncompressed; LZW compresses even this character.", c: true, p: 406, e: "Correct, as noted at the end of the LZ discussion." },
        { t: "It is adaptive: the dictionary grows as the string is processed.", c: true, p: 402, e: "Correct. LZ uses adaptive dictionary-based encoding." }
      ]
    },
    {
      id: "F16-20",
      section: "16.2.3 Lempel Ziv encoding",
      q: "The string AABBABBBAABA is compressed with the Lempel Ziv procedure of Figure 16.10 (dictionary initially empty, indices start at 1, a new single-character entry is output as the character alone). Which statements are true?",
      options: [
        { t: "The compressed output is A, 1B, B, 2B, 3A, 2A.", c: true, p: 403, e: "Correct. Parsing: A | AB | B | ABB | BA | ABA; each substring → index of its prefix + last character." },
        { t: "The final dictionary has 6 entries.", c: true, p: 403, e: "Correct. A, AB, B, ABB, BA, ABA." },
        { t: "Dictionary entry 4 is ABB.", c: true, p: 404, e: "Correct. A and AB are already present, so ABB is the smallest new substring; output 2B." },
        { t: "Dictionary entry 5 is BA.", c: true, p: 404, e: "Correct. B is entry 3, so BA → 3A." },
        { t: "Dictionary entry 6 is ABAB.", c: false, p: 404, e: "The remaining string is ABA; AB is in the dictionary, ABA is not, so entry 6 is ABA (output 2A)." }
      ]
    },
    {
      id: "F16-21",
      section: "16.2.3 Lempel Ziv encoding",
      q: "The string CACCACBCCB is compressed with the Lempel Ziv procedure of Figure 16.10 (dictionary initially empty). Which strings are entries of the final dictionary?",
      options: [
        { t: "CC", c: true, p: 403, e: "Correct. Parsing: C | A | CC | AC | B | CCB, output C, A, 1C, 2C, B, 3B." },
        { t: "AC", c: true, p: 403, e: "Correct. Entry 4 (output 2C)." },
        { t: "CCB", c: true, p: 403, e: "Correct. Entry 6 (output 3B)." },
        { t: "B", c: true, p: 403, e: "Correct. Entry 5: B had not appeared before, so it is output alone." },
        { t: "CA", c: false, p: 403, e: "After C (entry 1) the next substring starts at A, so CA is never extracted." }
      ]
    },
    {
      id: "F16-22",
      section: "16.2.3 Lempel Ziv encoding",
      q: "A receiver gets the Lempel Ziv compressed string A, B, 1B, 3A, 2A, 4B (format of Figure 16.11). Which statements are true?",
      options: [
        { t: "The decompressed string is ABABABABAABAB.", c: true, p: 405, e: "Correct. A | B | AB (1B) | ABA (3A) | BA (2A) | ABAB (4B)." },
        { t: "Dictionary entry 5 is BA.", c: true, p: 406, e: "Correct. 2A = entry 2 (B) + A = BA." },
        { t: "The decompressed string has 12 characters.", c: false, p: 405, e: "1 + 1 + 2 + 3 + 2 + 4 = 13 characters." },
        { t: "Dictionary entry 4 is ABB.", c: false, p: 406, e: "3A = entry 3 (AB) + A = ABA." },
        { t: "The receiver must first receive the sender's dictionary.", c: false, p: 404, e: "The dictionary is not sent; the receiver builds it as it decodes." }
      ]
    },
    // ---------------- 16.3.1 Image compression — JPEG ----------------
    {
      id: "F16-23",
      section: "16.3.1 Image compression — JPEG",
      q: "Which of the following are steps of the JPEG compression process described in the textbook?",
      options: [
        { t: "Dividing the image into 8 × 8 pixel blocks", c: true, p: 407, e: "Correct. Blocking reduces the number of calculations." },
        { t: "Discrete cosine transform (DCT)", c: true, p: 407, e: "Correct. Each 64-pixel block is transformed to reveal redundancies." },
        { t: "Quantization", c: true, p: 409, e: "Correct. Values are divided and the fractions dropped." },
        { t: "Lossless compression (usually run-length encoding)", c: true, p: 409, e: "Correct. The zigzag-read values are compressed losslessly." },
        { t: "Classifying frames into I-, P- and B-frames", c: false, p: 411, e: "That is MPEG temporal compression of video, not JPEG still-image compression." }
      ]
    },
    {
      id: "F16-24",
      section: "16.3.1 Image compression — JPEG",
      q: "Which of the following statements about the DCT phase of JPEG are **NOT** true?",
      options: [
        { t: "For a block of uniform gray, only T(0,0) is nonzero.", c: false, p: 408, e: "This statement is true (so not selected): with no changes all AC values are 0." },
        { t: "The DC value gives the average value of the pixels.", c: false, p: 409, e: "This statement is true (so not selected)." },
        { t: "A block with a sharp edge between two uniform regions makes all AC values nonzero.", c: true, p: 408, e: "NOT true, so selected. Only a few nonzero values cluster around the DC value; most are 0." },
        { t: "The DCT is the phase that makes JPEG irreversible.", c: true, p: 409, e: "NOT true, so selected. The DCT is reversible; quantization is the only irreversible phase." },
        { t: "The AC values represent changes in the pixel values.", c: false, p: 409, e: "This statement is true (so not selected)." }
      ]
    },
    {
      id: "F16-25",
      section: "16.3.1 Image compression — JPEG",
      q: "Which of the following statements about JPEG quantization and the final compression phase are true?",
      options: [
        { t: "Quantization is the only phase of JPEG that is not reversible.", c: true, p: 409, e: "Correct. This phase is the only reason JPEG is lossy." },
        { t: "Quantization divides each value by a constant and drops the fraction.", c: true, p: 409, e: "Correct, as the book describes it." },
        { t: "The same divisor is always used for every position in the T table.", c: false, p: 409, e: "In most implementations an 8 × 8 quantizing table gives a divisor that depends on the position." },
        { t: "The quantized table is read row by row to cluster the 0s.", c: false, p: 409, e: "It is read diagonally in a zigzag fashion, not row by row." },
        { t: "Zigzag reading is used because the bottom-right corner of the table is usually all 0s.", c: true, p: 409, e: "Correct. If the picture lacks fine changes, high-frequency values there become 0." }
      ]
    },
    {
      id: "F16-26",
      section: "16.3.1 Image compression — JPEG",
      q: "A 320 × 240 grayscale image (8 bits per pixel) is compressed with JPEG. Using the textbook's reasoning (the number of operations is the square of the number of units), which statements are true?",
      options: [
        { t: "The image is divided into 1200 blocks of 8 × 8 pixels.", c: true, p: 407, e: "Correct. (320/8) × (240/8) = 40 × 30 = 1200." },
        { t: "The uncompressed image is 614,400 bits.", c: true, p: 407, e: "Correct. 320 × 240 = 76,800 pixels × 8 bits = 614,400." },
        { t: "Transforming the whole image at once would need 5,898,240,000 operations.", c: true, p: 407, e: "Correct. 76,800² = 5,898,240,000." },
        { t: "Using blocks needs 4,915,200 operations.", c: true, p: 407, e: "Correct. 64² × 1200 = 4096 × 1200 = 4,915,200." },
        { t: "Blocking reduces the number of operations by a factor of 1200.", c: true, p: 407, e: "Correct. 5,898,240,000 / 4,915,200 = 1200 (the number of blocks; 4800 for 640 × 480)." }
      ]
    },
    {
      id: "F16-27",
      section: "16.3.1 Image compression — JPEG",
      q: "The values 90, 40, 25, 13, 8, 5 of a T table are quantized with divisor 6 (divide, then drop the fraction). What is the result?",
      options: [
        { t: "15, 6, 4, 2, 1, 0", c: true, p: 409, e: "Correct. 90/6 = 15, 40/6 = 6.67 → 6, 25/6 = 4.17 → 4, 13/6 = 2.17 → 2, 8/6 = 1.33 → 1, 5/6 = 0.83 → 0." },
        { t: "15, 7, 4, 2, 1, 1", c: false, p: 409, e: "This rounds to the nearest integer; the book drops the fraction." },
        { t: "540, 240, 150, 78, 48, 30", c: false, p: 409, e: "This multiplies by 6 instead of dividing." },
        { t: "15, 6, 4, 2, 1, 0.83", c: false, p: 409, e: "The fraction of 5/6 is dropped too, giving 0." },
        { t: "15, 6.67, 4.17, 2.17, 1.33, 0.83", c: false, p: 409, e: "Fractions are dropped; keeping them would not reduce the number of bits." }
      ]
    },
    {
      id: "F16-28",
      section: "16.3.1 Image compression — JPEG",
      q: "A quantized 4 × 4 table (shown below) is read in the zigzag order of Figure 16.17 (start at the top left, go right, then diagonally down-left, and so on). Which statements are true?",
      code: "31  9  4  0\n 7  5  0  0\n 2  0  0  0\n 0  0  0  0",
      options: [
        { t: "The values are read as 31, 9, 7, 2, 5, 4, 0, 0, …", c: true, p: 410, e: "Correct. Order (0,0), (0,1), (1,0), (2,0), (1,1), (0,2), … as in Figure 16.17 (20, 15, 15, 12, 17, 12, …)." },
        { t: "The values are read as 31, 9, 4, 0, 7, 5, …", c: false, p: 409, e: "That is row-by-row reading, which JPEG avoids." },
        { t: "The last ten values read are all 0.", c: true, p: 410, e: "Correct. The six nonzero values lie on the first three diagonals, so the remaining 10 values are 0s." },
        { t: "Zigzag reading clusters the 0s together so run-length encoding can compress them.", c: true, p: 409, e: "Correct. That is the purpose of zigzag linearization." },
        { t: "The values are read as 31, 7, 2, 0, 9, 5, …", c: false, p: 409, e: "That is column-by-column reading." }
      ]
    },
    {
      id: "F16-29",
      section: "16.3.1 Image compression — JPEG",
      q: "Instead of the real DCT, a simplified rule (shown below, as in Problem P16-11) transforms a 2 × 2 block with P(0,0) = 16, P(0,1) = 48, P(1,0) = 80, P(1,1) = 112. Which results are correct?",
      code: "T(0,0) = (1/16) [P(0,0) + P(0,1) + P(1,0) + P(1,1)]\nT(0,1) = (1/16) [0.95P(0,0) + 0.90P(0,1) + 0.85P(1,0) + 0.80P(1,1)]\nT(1,0) = (1/16) [0.90P(0,0) + 0.85P(0,1) + 0.80P(1,0) + 0.75P(1,1)]\nT(1,1) = (1/16) [0.85P(0,0) + 0.80P(0,1) + 0.75P(1,0) + 0.70P(1,1)]",
      options: [
        { t: "T(0,0) = 16", c: true, p: 416, e: "Correct. (16 + 48 + 80 + 112)/16 = 256/16 = 16." },
        { t: "T(0,1) = 13.5", c: true, p: 416, e: "Correct. (15.2 + 43.2 + 68 + 89.6)/16 = 216/16 = 13.5." },
        { t: "T(1,0) = 12.7", c: true, p: 416, e: "Correct. (14.4 + 40.8 + 64 + 84)/16 = 203.2/16 = 12.7." },
        { t: "T(1,1) = 11.9", c: true, p: 416, e: "Correct. (13.6 + 38.4 + 60 + 78.4)/16 = 190.4/16 = 11.9." },
        { t: "T(0,0) = 64", c: false, p: 416, e: "64 is the plain average of the four pixels; this rule divides the sum by 16, giving 16." }
      ]
    },
    // ---------------- 16.3.2 Video compression — MPEG ----------------
    {
      id: "F16-30",
      section: "16.3.2 Video compression — MPEG",
      q: "Which of the following statements about MPEG frame types are true?",
      options: [
        { t: "An I-frame is independent and is not related to any other frame.", c: true, p: 411, e: "Correct. An intracoded frame cannot be constructed from other frames." },
        { t: "A P-frame contains only the changes from the preceding I- or P-frame.", c: true, p: 411, e: "Correct. P-frames are constructed only from previous I- or P-frames." },
        { t: "A B-frame is relative to the preceding and following I- or P-frames.", c: true, p: 411, e: "Correct. B-frames are bidirectional." },
        { t: "A B-frame may be predicted from another B-frame.", c: false, p: 411, e: "A B-frame is never related to another B-frame." },
        { t: "P-frames carry more information than I-frames.", c: false, p: 411, e: "P-frames carry much less information than other frame types." }
      ]
    },
    {
      id: "F16-31",
      section: "16.3.2 Video compression — MPEG",
      q: "A video uses 800 × 600 frames with 24-bit color at 25 frames per second, and each frame is spatially compressed 20 : 1. Which statements are true?",
      options: [
        { t: "An uncompressed frame has 11,520,000 bits.", c: true, p: 407, e: "Correct. 800 × 600 = 480,000 pixels × 24 bits = 11,520,000." },
        { t: "After 20 : 1 compression a frame has 576,000 bits.", c: true, p: 411, e: "Correct. 11,520,000 / 20 = 576,000." },
        { t: "Without temporal compression the stream needs 14,400,000 bits per second.", c: true, p: 411, e: "Correct. 576,000 × 25 = 14,400,000 bps — which is why temporal compression is needed." },
        { t: "Spatial compression of each frame is done with JPEG or a modification of it.", c: true, p: 410, e: "Correct. Each frame is a picture that can be compressed independently." },
        { t: "Temporal compression removes redundant frames.", c: true, p: 410, e: "Correct. Consecutive frames are often almost the same." }
      ]
    },
    // ---------------- 16.3.3 Audio compression ----------------
    {
      id: "F16-32",
      section: "16.3.3 Audio compression",
      q: "Which of the following statements about audio compression are **NOT** true?",
      options: [
        { t: "Perceptual encoding is based on psychoacoustics, the study of how people perceive sound.", c: false, p: 412, e: "This statement is true (so not selected)." },
        { t: "In frequency masking, a loud sound in one frequency range can mask a softer sound in another range.", c: false, p: 412, e: "This statement is true (so not selected)." },
        { t: "In temporal masking, a loud sound reduces hearing sensitivity for a short time even after it stops.", c: false, p: 412, e: "This statement is true (so not selected)." },
        { t: "Predictive encoding is mainly used for CD-quality music.", c: true, p: 412, e: "NOT true, so selected. Predictive encoding (encoding differences between samples) is normally used for speech; MP3 uses perceptual encoding for music." },
        { t: "MP3 allocates the largest number of bits to frequency ranges that are totally masked.", c: true, p: 412, e: "NOT true, so selected. Totally masked ranges get zero bits; unmasked ranges get the most bits." }
      ]
    }
  ]
});
