/*
 * Foundations Ch 4 — Operations on Data
 */
QuizBank.register({
  id: "f4",
  title: "Foundations Ch 4 — Operations on Data",
  pdfOffset: 76,
  questions: [
    {
      id: "F4-01",
      section: "4.1 Logic Operations",
      q: "Into which broad categories does the textbook divide operations on data?",
      options: [
        { t: "Logic operations", c: true, p: 77, e: "One of the three categories: the same basic operation applied to individual bits or pairs of bits." },
        { t: "Shift operations", c: true, p: 77, e: "One of the three categories: they move bits, changing their positions in the pattern." },
        { t: "Arithmetic operations", c: true, p: 77, e: "One of the three categories: adding, subtracting, multiplying and dividing." },
        { t: "Compression operations", c: false, p: 77, e: "Compression is a separate topic, not one of the three categories of operations on data." },
        { t: "Encryption operations", c: false, p: 77, e: "Not one of the three categories (logic, shift, arithmetic)." }
      ]
    },
    {
      id: "F4-02",
      section: "4.1 Logic Operations",
      q: "Which of the following logic operators is a **unary** operator?",
      options: [
        { t: "AND", c: false, p: 79, e: "AND is binary: it takes two inputs." },
        { t: "OR", c: false, p: 79, e: "OR is binary: it takes two inputs." },
        { t: "NOT", c: true, p: 79, e: "NOT takes only one input and outputs its complement, so it is unary." },
        { t: "XOR", c: false, p: 79, e: "XOR is binary: it takes two inputs." },
        { t: "None of the above", c: false, p: 79, e: "Wrong, because NOT is unary." }
      ]
    },
    {
      id: "F4-03",
      section: "4.1 Logic Operations",
      q: "For a single bit x (0 or 1), which of the following identities are true?",
      options: [
        { t: "x AND 0 → 0", c: true, p: 79, e: "If one input of AND is 0, the output is 0 whatever the other input is." },
        { t: "x OR 1 → 1", c: true, p: 79, e: "If one input of OR is 1, the output is 1 whatever the other input is." },
        { t: "x XOR 1 → NOT x", c: true, p: 80, e: "If one input of XOR is 1, the output is the complement of the other input." },
        { t: "x XOR x → 0", c: true, p: 79, e: "XOR outputs 0 when both inputs are the same, so x XOR x is always 0." },
        { t: "The truth table of a binary logic operator has four rows", c: true, p: 79, e: "Two inputs give 2 × 2 = 4 input combinations, so the table has four rows." }
      ]
    },
    {
      id: "F4-04",
      section: "4.1 Logic Operations",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "OR is sometimes called the inclusive-or operator", c: false, p: 79, e: "True statement, so do not select it: OR outputs 1 also when both inputs are 1." },
        { t: "XOR outputs 1 when both inputs are 1", c: true, p: 79, e: "NOT true, so select it: XOR outputs 0 when both inputs are 1 (the inputs are the same)." },
        { t: "The truth table of NOT has four rows", c: true, p: 79, e: "NOT true, so select it: NOT has a single input, so its table has only two rows." },
        { t: "x XOR y equals [x AND (NOT y)] OR [(NOT x) AND y]", c: false, p: 80, e: "True statement, so do not select it: XOR can be built from the other three operators." },
        { t: "The output of each logic operator is always one bit", c: false, p: 78, e: "True statement, so do not select it: the input can be one or two bits, but the output is one bit." }
      ]
    },
    {
      id: "F4-05",
      section: "4.1 Logic Operations",
      q: "Let A = 10110010 and B = 01100110. Which of the following results are correct?",
      code: "A = 1 0 1 1 0 0 1 0\nB = 0 1 1 0 0 1 1 0",
      options: [
        { t: "A AND B = 00100010", c: true, p: 81, e: "Output bit is 1 only where both inputs are 1 (bit positions 5 and 1): 00100010." },
        { t: "A OR B = 11110110", c: true, p: 81, e: "Output bit is 0 only where both are 0 (positions 3 and 0): 11110110." },
        { t: "A XOR B = 11010100", c: true, p: 81, e: "Output bit is 1 where the bits differ: 11010100." },
        { t: "NOT A = 01001101", c: true, p: 80, e: "Every bit of 10110010 is flipped: 01001101." },
        { t: "NOT B = 10011011", c: false, p: 80, e: "NOT 01100110 = 10011001, not 10011011." }
      ]
    },
    {
      id: "F4-06",
      section: "4.1 Logic Operations",
      q: "Which of the following 8-bit results (in hexadecimal) are correct?",
      options: [
        { t: "(5C)16 AND (A7)16 = (04)16", c: true, p: 81, e: "01011100 AND 10100111 = 00000100 = (04)16." },
        { t: "(5C)16 OR (A7)16 = (FF)16", c: true, p: 81, e: "01011100 OR 10100111 = 11111111 = (FF)16." },
        { t: "(5C)16 XOR (A7)16 = (FF)16", c: false, p: 81, e: "Bit 2 is 1 in both inputs, so XOR gives 11111011 = (FB)16." },
        { t: "NOT (5C)16 = (A3)16", c: true, p: 80, e: "NOT 01011100 = 10100011 = (A3)16." },
        { t: "NOT [(5C)16 XOR (A7)16] = (05)16", c: false, p: 80, e: "5C XOR A7 = FB = 11111011; NOT gives 00000100 = (04)16, not (05)16." }
      ]
    },
    {
      id: "F4-07",
      section: "4.1 Logic Operations",
      q: "X is any 8-bit pattern. Which of the following operations always return X unchanged?",
      options: [
        { t: "X AND 11111111", c: true, p: 82, e: "1-bits in an AND mask leave the corresponding bits unchanged." },
        { t: "X OR 00000000", c: true, p: 82, e: "0-bits in an OR mask leave the corresponding bits unchanged." },
        { t: "X XOR 11111111", c: false, p: 83, e: "1-bits in an XOR mask flip bits, so this gives NOT X." },
        { t: "X AND 00000000", c: false, p: 79, e: "x AND 0 → 0, so the result is always 00000000." },
        { t: "X OR 11111111", c: false, p: 79, e: "x OR 1 → 1, so the result is always 11111111." }
      ]
    },
    {
      id: "F4-08",
      section: "4.1 Logic Operations",
      q: "Which of the following unset (force to 0) the four leftmost bits of an 8-bit pattern and leave the other bits unchanged?",
      options: [
        { t: "AND with mask 00001111", c: true, p: 82, e: "0-bits in the AND mask unset the four leftmost bits; 1-bits keep the four rightmost." },
        { t: "AND with mask 11110000", c: false, p: 82, e: "This unsets the four rightmost bits instead." },
        { t: "OR with mask 00001111", c: false, p: 82, e: "OR sets bits; this forces the four rightmost bits to 1." },
        { t: "XOR with mask 11110000", c: false, p: 83, e: "XOR flips the four leftmost bits; it does not force them to 0." },
        { t: "AND with mask (0F)16", c: true, p: 82, e: "(0F)16 = 00001111, the correct AND mask." }
      ]
    },
    {
      id: "F4-09",
      section: "4.1 Logic Operations",
      q: "Which of the following set (force to 1) the two rightmost bits of an 8-bit pattern and leave the other bits unchanged?",
      options: [
        { t: "OR with mask 00000011", c: true, p: 82, e: "1-bits in an OR mask set the bits; 0-bits leave the others unchanged." },
        { t: "AND with mask 00000011", c: false, p: 82, e: "This unsets the six leftmost bits and keeps the two rightmost as they were." },
        { t: "XOR with mask 00000011", c: false, p: 83, e: "This flips the two rightmost bits; a bit that is already 1 would become 0." },
        { t: "OR with mask (03)16", c: true, p: 82, e: "(03)16 = 00000011, the correct OR mask." },
        { t: "AND with mask 11111100", c: false, p: 82, e: "This unsets (forces to 0) the two rightmost bits." }
      ]
    },
    {
      id: "F4-10",
      section: "4.1 Logic Operations",
      q: "We want to flip the three rightmost bits and the two leftmost bits of the pattern 11001010. Which of the following are correct?",
      options: [
        { t: "The operator to use is XOR", c: true, p: 82, e: "XOR with a mask flips exactly the bits where the mask has 1s." },
        { t: "The mask is 11000111", c: true, p: 83, e: "1s in the two leftmost and three rightmost positions." },
        { t: "The mask is 00111000", c: false, p: 83, e: "That mask would flip the three middle bits instead." },
        { t: "The result is 00001101", c: true, p: 83, e: "11001010 XOR 11000111 = 00001101." },
        { t: "NOT gives the same result", c: false, p: 83, e: "NOT flips all bits: NOT 11001010 = 00110101." }
      ]
    },
    {
      id: "F4-11",
      section: "4.1 Logic Operations",
      q: "We need to unset the three leftmost bits and set the two rightmost bits of the pattern 10110100. Which of the following are correct?",
      options: [
        { t: "Unsetting uses AND with mask 00011111", c: true, p: 82, e: "0-bits in the AND mask clear the three leftmost bits." },
        { t: "Setting uses OR with mask 00000011", c: true, p: 82, e: "1-bits in the OR mask set the two rightmost bits." },
        { t: "The final result is 00010111", c: true, p: 82, e: "10110100 AND 00011111 = 00010100; OR 00000011 = 00010111." },
        { t: "The final result is 10110111", c: false, p: 82, e: "This only sets the two rightmost bits; the three leftmost were not unset." },
        { t: "Doing the OR first and then the AND gives the same result", c: true, p: 82, e: "The two masks change different bit positions, so the order does not matter: both give 00010111." }
      ]
    },
    {
      id: "F4-12",
      section: "4.1 Logic Operations",
      q: "Which of the following operator–application pairs are correct?",
      options: [
        { t: "NOT — complement the whole pattern", c: true, p: 81, e: "The only application of NOT is to complement the whole pattern." },
        { t: "AND — unset specific bits", c: true, p: 81, e: "0-bits of the AND mask force the corresponding bits to 0." },
        { t: "OR — set specific bits", c: true, p: 82, e: "1-bits of the OR mask force the corresponding bits to 1." },
        { t: "XOR — flip specific bits", c: true, p: 82, e: "1-bits of the XOR mask complement the corresponding bits." },
        { t: "NOT — the one's complement operation", c: true, p: 81, e: "Applying NOT to a pattern is sometimes called a one's complement operation." }
      ]
    },
    {
      id: "F4-13",
      section: "4.1 Logic Operations",
      q: "Which of the following expressions evaluate to (99)16?",
      options: [
        { t: "(99)16 AND (FF)16", c: true, p: 82, e: "ANDing with all 1s leaves the pattern unchanged: 99." },
        { t: "(99)16 OR (00)16", c: true, p: 82, e: "ORing with all 0s leaves the pattern unchanged: 99." },
        { t: "(99)16 XOR (00)16", c: true, p: 83, e: "XORing with all 0s flips nothing: 99." },
        { t: "NOT (66)16", c: true, p: 80, e: "NOT 01100110 = 10011001 = (99)16." },
        { t: "(99)16 AND (99)16", c: true, p: 81, e: "x AND x = x for every bit: 99." }
      ]
    },
    {
      id: "F4-14",
      section: "4.2 Shift Operations",
      q: "Which of the following statements about shift operations are true?",
      options: [
        { t: "Logical shifts are applied to patterns that do not represent signed numbers", c: true, p: 83, e: "A logical shift may change the leftmost (sign) bit, so it is not used on signed numbers." },
        { t: "A logical right shift fills the leftmost bit with 0", c: true, p: 83, e: "The rightmost bit is lost and a 0 fills the leftmost bit." },
        { t: "A circular right shift loses the rightmost bit", c: false, p: 84, e: "No bit is lost in a rotate: the rightmost bit moves to the leftmost position." },
        { t: "Arithmetic shifts assume the pattern is a two's complement integer", c: true, p: 84, e: "Arithmetic shifts treat the pattern as a signed integer in two's complement format." },
        { t: "An arithmetic right shift fills the leftmost bit with 0", c: false, p: 85, e: "It keeps the sign bit and also copies it into the next bit to the right." }
      ]
    },
    {
      id: "F4-15",
      section: "4.2 Shift Operations",
      q: "The 8-bit pattern 10110011 is shifted **one** position. Which of the following results are correct?",
      options: [
        { t: "Logical left shift → 01100110", c: true, p: 83, e: "Leftmost 1 is lost, 0 enters on the right: 01100110." },
        { t: "Logical right shift → 01011001", c: true, p: 83, e: "Rightmost 1 is lost, 0 enters on the left: 01011001." },
        { t: "Circular left shift → 01100111", c: true, p: 84, e: "Leftmost 1 moves to the rightmost position: 01100111." },
        { t: "Circular right shift → 11011001", c: true, p: 84, e: "Rightmost 1 moves to the leftmost position: 11011001." },
        { t: "Arithmetic right shift → 11011001", c: true, p: 85, e: "Sign bit 1 is kept and copied to the right; the rightmost bit is lost: 11011001 (−77 → −39)." }
      ]
    },
    {
      id: "F4-16",
      section: "4.2 Shift Operations",
      q: "The pattern 11101100 is an 8-bit two's complement integer. Which of the following are correct?",
      options: [
        { t: "Its value is −20", c: true, p: 84, e: "Two's complement of 11101100 is 00010100 = 20, so the value is −20." },
        { t: "An arithmetic right shift gives 11110110 = −10", c: true, p: 85, e: "Sign bit is kept and copied: 11110110 = −10 = −20 / 2." },
        { t: "An arithmetic left shift gives 11011000 = −40", c: true, p: 85, e: "Shift left, 0 enters on the right: 11011000 = −40 = −20 × 2." },
        { t: "The arithmetic left shift causes an overflow", c: false, p: 85, e: "The new sign bit (1) equals the old one, so the result is valid." },
        { t: "A logical right shift gives the same result as the arithmetic right shift", c: false, p: 83, e: "A logical right shift inserts 0: 01110110 = +118, so the sign changes." }
      ]
    },
    {
      id: "F4-17",
      section: "4.2 Shift Operations",
      q: "Each pattern below is an 8-bit two's complement integer. Which of them give an invalid result (overflow) when shifted **left** arithmetically once?",
      options: [
        { t: "01111111", c: true, p: 86, e: "127 → 11111110 (−2): the sign bit changes, so it overflows (254 is out of range)." },
        { t: "01000000", c: true, p: 85, e: "64 → 10000000 (−128): the sign bit changes; 128 is out of range." },
        { t: "00111111", c: false, p: 85, e: "63 → 01111110 = 126: same sign bit, valid." },
        { t: "10111111", c: true, p: 85, e: "−65 → 01111110 (+126): the sign bit changes; −130 is out of range." },
        { t: "11000000", c: false, p: 85, e: "−64 → 10000000 = −128: same sign bit, valid." }
      ]
    },
    {
      id: "F4-18",
      section: "4.2 Shift Operations",
      q: "The 8-bit two's complement integer 10011011 is shifted right arithmetically once. What is the decimal value of the result?",
      options: [
        { t: "−50", c: false, p: 85, e: "The result rounds down: −101 / 2 = −50.5 becomes −51." },
        { t: "−51", c: true, p: 85, e: "10011011 = −101; the shift gives 11001101 = −51 = −101 / 2 rounded down." },
        { t: "+77", c: false, p: 83, e: "This is a logical right shift (01001101), which does not keep the sign." },
        { t: "−52", c: false, p: 85, e: "11001101 is −51, not −52." },
        { t: "−102", c: false, p: 85, e: "Doubling would need a left shift; a right shift divides by 2." }
      ]
    },
    {
      id: "F4-19",
      section: "4.2 Shift Operations",
      q: "Which of the following statements about arithmetic shifts are true?",
      options: [
        { t: "Two arithmetic right shifts divide a two's complement integer by 4 (rounding down)", c: true, p: 84, e: "Each arithmetic right shift divides by 2, so two shifts divide by 4." },
        { t: "Three arithmetic left shifts multiply an integer by 8 if no overflow occurs", c: true, p: 84, e: "Each arithmetic left shift multiplies by 2: 2³ = 8." },
        { t: "An arithmetic left shift is valid only if the new sign bit equals the old sign bit", c: true, p: 85, e: "If the sign bit changes, overflow or underflow has occurred and the result is invalid." },
        { t: "An arithmetic right shift can change the sign of the number", c: false, p: 85, e: "It keeps the sign bit and copies it to the right, so the sign is preserved." },
        { t: "Circular shifts are used to multiply integers by 2", c: false, p: 84, e: "Multiplying by 2 uses the arithmetic left shift; a rotate moves the lost bit to the other end." }
      ]
    },
    {
      id: "F4-20",
      section: "4.2 Shift Operations",
      q: "To test the third bit from the right of the pattern 01101100, we shift it right logically twice and then AND it with 00000001. Which of the following are correct?",
      options: [
        { t: "After the two shifts the pattern is 00011011", c: true, p: 86, e: "01101100 → 00110110 → 00011011." },
        { t: "The final result is 00000001", c: true, p: 86, e: "00011011 AND 00000001 = 00000001." },
        { t: "The tested bit is 1", c: true, p: 86, e: "The result is the unsigned integer 1, so the third bit from the right was 1." },
        { t: "ANDing the original pattern with 00000100 directly also gives a nonzero result only when that bit is 1", c: true, p: 86, e: "01101100 AND 00000100 = 00000100 (nonzero). This shortcut is not in the textbook but is correct." },
        { t: "The final result is 00000000", c: false, p: 86, e: "The target bit is 1, so the result is 00000001." }
      ]
    },
    {
      id: "F4-21",
      section: "4.2 Shift Operations",
      q: "The 8-bit pattern 10010110 is circular-shifted (rotated) **left** three times. What is the result?",
      options: [
        { t: "10110000", c: false, p: 83, e: "This is a logical left shift by 3: the three leftmost bits are lost and 0s enter." },
        { t: "10110100", c: true, p: 84, e: "10010110 → 00101101 → 01011010 → 10110100: the bits leaving on the left come back on the right." },
        { t: "11010010", c: false, p: 84, e: "This is a circular right shift by 3." },
        { t: "00010010", c: false, p: 83, e: "This is a logical right shift by 3." },
        { t: "11110010", c: false, p: 85, e: "This is an arithmetic right shift by 3." }
      ]
    },
    {
      id: "F4-22",
      section: "4.2 Shift Operations",
      q: "Which of the following shift operations never lose (discard) a bit?",
      options: [
        { t: "Circular left shift", c: true, p: 84, e: "In a rotate no bit is lost or added: the leftmost bit becomes the rightmost." },
        { t: "Circular right shift", c: true, p: 84, e: "The rightmost bit moves to the leftmost position; no bit is lost." },
        { t: "Logical left shift", c: false, p: 83, e: "The leftmost bit is lost." },
        { t: "Arithmetic right shift", c: false, p: 85, e: "The rightmost bit is lost." },
        { t: "Logical right shift", c: false, p: 83, e: "The rightmost bit is lost." }
      ]
    },
    {
      id: "F4-23",
      section: "4.3 Arithmetic Operations",
      q: "Which of the following statements about adding integers in two's complement are true?",
      options: [
        { t: "A − B is computed as A + (two's complement of B)", c: true, p: 87, e: "The computer turns subtraction into addition by taking the two's complement of the second number." },
        { t: "The carry out of the leftmost column is discarded", c: true, p: 87, e: "The carry produced from the last column is discarded." },
        { t: "A column can contain zero, one, two or three 1s", c: true, p: 87, e: "Two bits plus a possible carry from the previous column." },
        { t: "Three 1s in a column give sum 1 and carry 1", c: true, p: 87, e: "1 + 1 + 1 = 3 = (11)2." },
        { t: "Two 1s in a column give sum 0 and carry 1", c: true, p: 87, e: "1 + 1 = 2 = (10)2." }
      ]
    },
    {
      id: "F4-24",
      section: "4.3 Arithmetic Operations",
      q: "Which of the following 8-bit two's complement additions cause an overflow?",
      options: [
        { t: "01100100 + 00110010", c: true, p: 89, e: "100 + 50 = 150 > 127; the stored result 10010110 = −106 is wrong." },
        { t: "11000011 + 00111110", c: false, p: 89, e: "−61 + 62 = 1 = 00000001; the operands have different signs, so no overflow is possible." },
        { t: "10000001 + 11111110", c: true, p: 89, e: "−127 + (−2) = −129 < −128; the stored result 01111111 = +127 is wrong." },
        { t: "00000101 + 11111101", c: false, p: 89, e: "5 + (−3) = 2 = 00000010; no overflow." },
        { t: "11000000 + 11000000", c: false, p: 89, e: "−64 + (−64) = −128 = 10000000, which is still in range." }
      ]
    },
    {
      id: "F4-25",
      section: "4.3 Arithmetic Operations",
      q: "Integers are stored in two's complement. In which of the following situations does an overflow **never** occur?",
      options: [
        { t: "Adding two positive integers", c: false, p: 89, e: "The sum can go above the largest value (e.g. 127 + 3 in 8 bits)." },
        { t: "Adding a positive integer to a negative integer", c: true, p: 100, e: "The result lies between the two operands, so it is always in range." },
        { t: "Subtracting a positive integer from a negative integer", c: false, p: 100, e: "neg − pos = neg + neg, which can go below the smallest value (e.g. −100 − 100)." },
        { t: "Subtracting a negative integer from a negative integer", c: true, p: 100, e: "neg − neg = neg + pos: operands with different signs never overflow." },
        { t: "All of the above", c: false, p: 100, e: "Wrong, because situations (a) and (c) can overflow." }
      ]
    },
    {
      id: "F4-26",
      section: "4.3 Arithmetic Operations",
      q: "An 8-bit two's complement adder computes 01011010 + 01001011. What value does the stored 8-bit result represent?",
      options: [
        { t: "+165", c: false, p: 89, e: "90 + 75 = 165 is the expected answer, but it is outside −128…+127, so it cannot be stored." },
        { t: "−91", c: true, p: 89, e: "The stored sum is 10100101 = 165 − 256 = −91: an overflow." },
        { t: "−37", c: false, p: 89, e: "10100101 is not −37 (−37 would be 11011011)." },
        { t: "+91", c: false, p: 89, e: "The leftmost bit of 10100101 is 1, so the value is negative." },
        { t: "−165", c: false, p: 89, e: "−165 cannot be represented in 8 bits." }
      ]
    },
    {
      id: "F4-27",
      section: "4.3 Arithmetic Operations",
      q: "Using an 8-bit two's complement allocation, the computer computes 19 − 23. Which of the following are correct?",
      options: [
        { t: "19 is stored as 00010011", c: true, p: 88, e: "19 = 16 + 2 + 1 = 00010011." },
        { t: "The two's complement of 23 (00010111) is 11101001", c: true, p: 87, e: "One's complement 11101000, plus 1 = 11101001." },
        { t: "The sum 00010011 + 11101001 is 11111100", c: true, p: 88, e: "19 + 233 = 252 = 11111100; no carry out of the last column." },
        { t: "The result is −4", c: true, p: 88, e: "Two's complement of 11111100 is 00000100 = 4, so the value is −4." },
        { t: "An overflow occurs", c: false, p: 89, e: "−4 is within −128…+127, so there is no overflow." }
      ]
    },
    {
      id: "F4-28",
      section: "4.3 Arithmetic Operations",
      q: "The numbers are 16-bit two's complement integers in hexadecimal. Which of the following additions cause an overflow?",
      options: [
        { t: "(0F3A)16 + (1C27)16", c: false, p: 89, e: "Sum = (2B61)16 = 11105; two positives with a positive result, so no overflow." },
        { t: "(6A00)16 + (2B00)16", c: true, p: 89, e: "27136 + 11008 = 38144 > 32767; the stored (9500)16 is negative, so it overflows." },
        { t: "(8002)16 + (FFFF)16", c: false, p: 89, e: "−32766 + (−1) = −32767 = (8001)16, still in range." },
        { t: "(F000)16 + (8F00)16", c: true, p: 89, e: "−4096 + (−28928) = −33024 < −32768; the stored (7F00)16 is positive, so it overflows." },
        { t: "(7FFF)16 + (8000)16", c: false, p: 89, e: "32767 + (−32768) = −1 = (FFFF)16; different signs never overflow." }
      ]
    },
    {
      id: "F4-29",
      section: "4.3 Arithmetic Operations",
      q: "The numbers are 16-bit two's complement integers in hexadecimal. Which of the following results are both correct and valid (no overflow)?",
      options: [
        { t: "(1234)16 + (0FED)16 = (2221)16", c: true, p: 88, e: "4660 + 4077 = 8737 = (2221)16, in range." },
        { t: "(9000)16 + (F800)16 = (8800)16", c: true, p: 88, e: "−28672 + (−2048) = −30720 = (8800)16; the carry out of the last column is discarded." },
        { t: "(5555)16 + (2AAB)16 = (8000)16", c: false, p: 89, e: "The sum pattern is (8000)16, but 21845 + 10923 = 32768 > 32767: overflow, so the result is invalid." },
        { t: "(FFFE)16 + (0003)16 = (10001)16", c: false, p: 87, e: "The final carry is discarded, so the 16-bit result is (0001)16 = −2 + 3 = 1." },
        { t: "(A000)16 + (A000)16 = (4000)16", c: false, p: 89, e: "−24576 × 2 = −49152 < −32768; the stored (4000)16 is positive, so it overflows." }
      ]
    },
    {
      id: "F4-30",
      section: "4.3 Arithmetic Operations",
      q: "X is any 8-bit pattern (carry out of the leftmost column discarded). Which of the following are always true?",
      options: [
        { t: "X + (one's complement of X) = 11111111", c: true, p: 87, e: "Each column has exactly one 1 and no carry, so every bit is 1 (−1 in two's complement)." },
        { t: "X + (two's complement of X) = 00000000", c: true, p: 87, e: "The two's complement is −X, so the sum is 0 once the final carry is discarded." },
        { t: "X + (one's complement of X) = 00000000", c: false, p: 87, e: "The sum is 11111111, which is one less than X + (two's complement of X)." },
        { t: "X + (two's complement of X) = 11111111", c: false, p: 87, e: "The sum is 00000000; 11111111 comes from adding the one's complement." },
        { t: "X XOR (NOT X) = 11111111", c: true, p: 81, e: "Each pair of bits differs, so XOR gives 1 in every position." }
      ]
    },
    {
      id: "F4-31",
      section: "4.3 Arithmetic Operations",
      q: "Which of the following statements about adding and subtracting sign-and-magnitude integers are true?",
      options: [
        { t: "For subtraction, the sign of B is changed and the numbers are then added", c: true, p: 90, e: "Changing the sign of B reduces subtraction to addition of two signed integers." },
        { t: "XOR of the two sign bits tells whether the signs are the same or different", c: true, p: 91, e: "S = AS XOR BS; S = 0 means the signs are the same." },
        { t: "If the signs are the same, the magnitudes are added, the result takes the common sign, and an overflow must be reported", c: true, p: 91, e: "RM = AM + BM, RS = AS; an overflow in the magnitude addition must be reported and the process stopped." },
        { t: "If the signs differ and AM + (two's complement of BM) overflows, the overflow is discarded and the result takes the sign of A", c: true, p: 91, e: "Overflow here means AM > BM, so RM is final and the result takes the sign of A." },
        { t: "If the signs differ and there is no overflow, RM is final and the result takes the sign of A", c: false, p: 91, e: "No overflow means AM < BM: take the two's complement of RM and use the sign of B." }
      ]
    },
    {
      id: "F4-32",
      section: "4.3 Arithmetic Operations",
      q: "In 8-bit sign-and-magnitude (1-bit sign, 7-bit magnitude), A = 0 0010011 (+19) and B = 1 0010111 (−23). The computer computes A + B. Which of the following are correct?",
      code: "A:  0  0010011\nB:  1  0010111",
      options: [
        { t: "S = AS XOR BS = 1, so the signs are different", c: true, p: 91, e: "0 XOR 1 = 1, so the magnitudes are subtracted (by adding the two's complement of BM)." },
        { t: "AM + (two's complement of BM) = 1111010", c: false, p: 91, e: "The two's complement of 0010111 is 1101001; 0010011 + 1101001 = 1111100, not 1111010." },
        { t: "No overflow occurs, so the two's complement of RM is taken", c: true, p: 91, e: "19 + 105 = 124 < 128, no overflow (AM < BM); the two's complement of 1111100 is 0000100." },
        { t: "The result is 1 0000100 (−4)", c: true, p: 92, e: "Magnitude 0000100 = 4, sign = sign of B = 1, so the result is −4." },
        { t: "The result is 0 0000100 (+4)", c: false, p: 92, e: "With no overflow the sign of the result is the sign of B (negative)." }
      ]
    },
    {
      id: "F4-33",
      section: "4.3 Arithmetic Operations",
      q: "Which of the following steps belong to the textbook's simplified procedure for adding/subtracting floating-point reals?",
      options: [
        { t: "For subtraction, flip the sign of the second number", c: true, p: 94, e: "Subtraction is simulated as addition by changing the sign of B." },
        { t: "Denormalize by including the hidden 1 and decrementing the exponent", c: false, p: 94, e: "Denormalizing includes the hidden 1 and **increments** the exponent." },
        { t: "Align by incrementing the smaller exponent and shifting its mantissa right", c: true, p: 94, e: "The lower exponent is increased until both match, shifting its mantissa right each time." },
        { t: "Align by decrementing the larger exponent and shifting its mantissa left", c: false, p: 94, e: "The textbook aligns the smaller exponent upward; shifting the larger mantissa left could lose its leading bits." },
        { t: "Normalize the result and round the mantissa if needed", c: true, p: 93, e: "After the sign-and-magnitude addition, the result is normalized and rounded if needed." }
      ]
    },
    {
      id: "F4-34",
      section: "4.3 Arithmetic Operations",
      q: "A computer adds the reals (1.1011)2 × 2³ and (1.1)2 × 2¹. Which of the following are correct?",
      options: [
        { t: "After alignment the second operand becomes (0.011)2 × 2³", c: true, p: 94, e: "The smaller exponent goes from 1 to 3, so its mantissa shifts right 2 places: 1.1 → 0.011." },
        { t: "The sum before normalization is (10.0001)2 × 2³", c: true, p: 94, e: "1.1011 + 0.0110 = 10.0001." },
        { t: "The normalized result is (1.00001)2 × 2⁴", c: true, p: 94, e: "Shift the point one place left and increment the exponent: 1.00001 × 2⁴ = 16.5 (13.5 + 3)." },
        { t: "In IEEE single precision the result is 0 10000011 00001000000000000000000", c: true, p: 95, e: "E = 4 + 127 = 131 = 10000011; mantissa after the hidden 1 is 00001." },
        { t: "Alignment shifts the mantissa of the larger number to the left", c: false, p: 94, e: "The smaller number's mantissa is shifted right and its exponent incremented." }
      ]
    },
    {
      id: "F4-35",
      section: "4.3 Arithmetic Operations",
      q: "Two reals are stored in IEEE single precision (Excess_127) as shown. The computer computes A + B. Which of the following are correct?",
      code: "    S  E         M\nA:  0  10000010  00110000000000000000000\nB:  0  10000000  01100000000000000000000",
      options: [
        { t: "A = 9.5", c: true, p: 94, e: "E = 130 → 2³; 1.0011 × 2³ = 1001.1 = 9.5." },
        { t: "B = 2.75", c: true, p: 94, e: "E = 128 → 2¹; 1.011 × 2¹ = 10.11 = 2.75." },
        { t: "During alignment B's mantissa is shifted right by 2 positions", c: true, p: 95, e: "The exponents differ by 130 − 128 = 2, so B's exponent is incremented twice." },
        { t: "The result is 0 10000010 10001000000000000000000", c: true, p: 95, e: "9.5 + 2.75 = 12.25 = 1100.01 = 1.10001 × 2³; E = 130." },
        { t: "The exponent field of the result is 10000011", c: false, p: 95, e: "12.25 < 16, so the exponent stays 2³ and E = 130 = 10000010." }
      ]
    },
    {
      id: "F4-36",
      section: "4.3 Arithmetic Operations",
      q: "Two reals are stored in IEEE single precision (Excess_127) as shown. What is the stored result of A − B?",
      code: "    S  E         M\nA:  0  10000001  01000000000000000000000\nB:  0  10000001  00100000000000000000000",
      options: [
        { t: "0 01111110 00000000000000000000000", c: true, p: 96, e: "A = 1.01 × 2² = 5, B = 1.001 × 2² = 4.5; A − B = 0.5 = 1.0 × 2⁻¹, E = 126. Normalization shifts the mantissa left and decrements the exponent." },
        { t: "1 01111110 00000000000000000000000", c: false, p: 96, e: "This is −0.5; A > B, so the result is positive." },
        { t: "0 01111111 00000000000000000000000", c: false, p: 96, e: "This is 1.0, not 0.5." },
        { t: "0 10000010 00110000000000000000000", c: false, p: 95, e: "This is 9.5 = A + B; for subtraction the sign of B must be flipped first." },
        { t: "0 10000001 00000000000000000000000", c: false, p: 96, e: "This is 4.0; the result was not normalized correctly." }
      ]
    }
  ]
});
