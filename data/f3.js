/*
 * Foundations Ch 3 — Data Storage
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "f3",
  title: "Foundations Ch 3 — Data Storage",
  pdfOffset: 42,
  questions: [
    // ---------------- 3.1 Data Types ----------------
    {
      id: "F3-01",
      section: "3.1 Data Types",
      q: "Which of the following belong to the data types that, together, the computer industry calls multimedia?",
      options: [
        { t: "Numbers", c: true, p: 44, e: "Correct. Multimedia covers numbers, text, audio, images and video (Figure 3.1)." },
        { t: "Text", c: true, p: 44, e: "Correct. Text is one of the five data types (e.g., processed by a word processor)." },
        { t: "Audio", c: true, p: 44, e: "Correct. A computer can play and record sound as data." },
        { t: "Images", c: true, p: 44, e: "Correct. Image-processing programs create, shrink, expand and rotate images." },
        { t: "Video", c: true, p: 44, e: "Correct. Video (movies, special effects) is the fifth data type." }
      ]
    },
    {
      id: "F3-02",
      section: "3.1 Data Types",
      q: "Which of the following statements about bits, bit patterns and bytes are true?",
      options: [
        { t: "A bit is the smallest unit of data that can be stored in a computer.", c: true, p: 44,
          e: "Correct. A bit (binary digit) has the value 0 or 1 and represents a two-state device." },
        { t: "A bit pattern of eight bits is traditionally called a byte.", c: true, p: 45,
          e: "Correct. A longer bit pattern is sometimes called a word." },
        { t: "The pattern 01000001 can be the character 'A' to a text editor and the number 65 to a math routine.", c: true, p: 45,
          e: "Correct. The same bit pattern can represent different data types (Figure 3.3)." },
        { t: "Memory stores a tag with every bit pattern that records which data type it represents.", c: false, p: 45,
          e: "Incorrect. Memory stores the patterns without recognizing what type of data they represent." },
        { t: "Storing 500 bit patterns of 16 bits each needs 8000 two-state devices (switches).", c: true, p: 45,
          e: "Correct. 500 × 16 = 8000 bits, one switch per bit." }
      ]
    },

    // ---------------- 3.2 Storing Numbers ----------------
    {
      id: "F3-03",
      section: "3.2 Storing Numbers",
      q: "What is the maximum unsigned integer that can be stored in a 10-bit memory location?",
      options: [
        { t: "511", c: false, p: 47, e: "Incorrect. 511 = 2^9 − 1 is the maximum for 9 bits." },
        { t: "512", c: false, p: 47, e: "Incorrect. 512 = 2^9 would need 10 bits but is not the maximum." },
        { t: "1023", c: true, p: 47, e: "Correct. Maximum unsigned integer = 2^n − 1 = 2^10 − 1 = 1023." },
        { t: "1024", c: false, p: 47, e: "Incorrect. 1024 = 2^10 needs 11 bits (10000000000)." },
        { t: "2047", c: false, p: 47, e: "Incorrect. 2047 = 2^11 − 1 is the maximum for 11 bits." }
      ]
    },
    {
      id: "F3-04",
      section: "3.2 Storing Numbers",
      q: "Which of the following unsigned-integer conversions are correct?",
      options: [
        { t: "300 stored in 16 bits → 0000000100101100", c: true, p: 47,
          e: "Correct. 300 = 256 + 32 + 8 + 4 = (100101100)2; pad with seven 0s on the left to 16 bits." },
        { t: "8-bit 10010100 → 148", c: true, p: 47, e: "Correct. 128 + 16 + 4 = 148." },
        { t: "8-bit 01010000 → 160", c: false, p: 47, e: "Incorrect. 01010000 = 64 + 16 = 80 (160 would be 10100000)." },
        { t: "342 stored in 8 bits → 01010110", c: false, p: 47,
          e: "Incorrect. 342 = (101010110)2 needs 9 bits > 8, so it cannot be stored (overflow); 01010110 is only the rightmost 8 bits (86)." },
        { t: "1234 stored in 16 bits → 0000010011010011", c: false, p: 47,
          e: "Incorrect. 1234 = 1024 + 128 + 64 + 16 + 2 = 0000010011010010; the given pattern is 1235." }
      ]
    },
    {
      id: "F3-05",
      section: "3.2 Storing Numbers",
      q: "A 4-bit memory location holds the unsigned integer 12. We then add 7 to it. Which of the following statements are true?",
      options: [
        { t: "An overflow occurs.", c: true, p: 48, e: "Correct. 12 + 7 = 19 > 2^4 − 1 = 15, the largest 4-bit unsigned integer." },
        { t: "The value printed is 3.", c: true, p: 48, e: "Correct. 19 = (10011)2; the leftmost bit is dropped, leaving (0011)2 = 3." },
        { t: "The bit pattern left in memory is 0011.", c: true, p: 48, e: "Correct. Only the rightmost four bits of 10011 are kept." },
        { t: "The value printed is 19.", c: false, p: 48, e: "Incorrect. 19 needs five bits and cannot be held in four bits." },
        { t: "The computer keeps the leftmost four bits and drops the rightmost bit.", c: false, p: 48,
          e: "Incorrect. It drops the leftmost bit(s) and keeps the rightmost four bits (like the book's 11 + 9 → 4)." }
      ]
    },
    {
      id: "F3-06",
      section: "3.2 Storing Numbers",
      q: "Which of the following are typical applications of unsigned integer representation?",
      options: [
        { t: "Counting", c: true, p: 48, e: "Correct. When counting we start from 0 or 1 and go up; no negatives are needed." },
        { t: "Addressing memory locations", c: true, p: 48, e: "Correct. Addresses run from 0 up to the memory capacity." },
        { t: "Bit patterns of other data types (text, images, audio, video)", c: true, p: 48,
          e: "Correct. These are stored as bit patterns that can be interpreted as unsigned integers." },
        { t: "A bank balance that may become negative", c: false, p: 48,
          e: "Incorrect. Unsigned integers can never be negative; a signed representation (two's complement) is needed." },
        { t: "The mantissa together with its sign in a floating-point number", c: false, p: 58,
          e: "Incorrect. The sign and mantissa together are treated like a sign-and-magnitude integer." }
      ]
    },
    {
      id: "F3-07",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about 8-bit sign-and-magnitude representation are true?",
      options: [
        { t: "The range is −127 to +127.", c: true, p: 49, e: "Correct. −(2^(n−1) − 1) to +(2^(n−1) − 1) with n = 8 gives −127 to +127." },
        { t: "It has two zeros: 00000000 (+0) and 10000000 (−0).", c: true, p: 49, e: "Correct. Sign-and-magnitude has positive zero and negative zero." },
        { t: "−128 can be represented as 10000000.", c: false, p: 49,
          e: "Incorrect. Only seven bits hold the magnitude (max 127); 10000000 is −0. (−128 = 10000000 in two's complement.)" },
        { t: "If the leftmost bit is 1, the integer is negative.", c: true, p: 49, e: "Correct. The leftmost bit is the sign: 0 positive, 1 negative." },
        { t: "It is the standard format almost all computers use to store signed integers.", c: false, p: 50,
          e: "Incorrect. It is not used to store integers; two's complement is the standard. It is used for part of reals and in audio quantization." }
      ]
    },
    {
      id: "F3-08",
      section: "3.2 Storing Numbers",
      q: "Which of the following 8-bit sign-and-magnitude conversions are correct?",
      options: [
        { t: "+53 → 00110101", c: true, p: 49, e: "Correct. 53 = (0110101)2 in seven bits; sign bit 0." },
        { t: "−107 → 11101011", c: true, p: 49, e: "Correct. 107 = (1101011)2 in seven bits; sign bit 1 gives 11101011." },
        { t: "−5 → 10000101", c: true, p: 49, e: "Correct. 5 = (0000101)2 in seven bits; sign bit 1." },
        { t: "11001110 → −78", c: true, p: 50, e: "Correct. Sign bit 1 (negative); 1001110 = 64 + 8 + 4 + 2 = 78." },
        { t: "−5 → 11111011", c: false, p: 52, e: "Incorrect. 11111011 is −5 in two's complement, not sign-and-magnitude." }
      ]
    },
    {
      id: "F3-09",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about the one's complement and two's complement operations are true?",
      options: [
        { t: "The one's complement of 00110101 is 11001010.", c: true, p: 51, e: "Correct. One's complementing simply flips every bit." },
        { t: "The two's complement of 00101000 is 11011000.", c: true, p: 52,
          e: "Correct. Copy bits from the right up to and including the first 1 (1000), then flip the rest (0010 → 1101): 11011000." },
        { t: "Applying the two's complement operation twice gives back the original integer.", c: true, p: 52, e: "Correct (Example 3.11)." },
        { t: "The two's complement can also be found by taking the one's complement and adding 1.", c: true, p: 52,
          e: "Correct. E.g., one's complement of 00101000 is 11010111; + 1 = 11011000." },
        { t: "To take the two's complement, copy bits from the right until a 1 is copied, then flip the remaining bits.", c: true, p: 52,
          e: "Correct. This is the book's two-step method." }
      ]
    },
    {
      id: "F3-10",
      section: "3.2 Storing Numbers",
      q: "Which of the following 8-bit two's complement conversions are correct?",
      options: [
        { t: "−12 → 11110100", c: true, p: 52, e: "Correct. 12 = 00001100; two's complement → 11110100." },
        { t: "−145 cannot be stored (overflow).", c: true, p: 54, e: "Correct. The 8-bit two's complement range is −128 to +127." },
        { t: "56 → 00111000", c: true, p: 52, e: "Correct. Nonnegative integers are stored as they are: 56 = 32 + 16 + 8." },
        { t: "−128 → 10000000", c: true, p: 52, e: "Correct. 128 = 10000000; its two's complement is 10000000 again, which is −128." },
        { t: "−1 → 10000001", c: false, p: 52, e: "Incorrect. 10000001 is −1 in sign-and-magnitude; in two's complement −1 is 11111111." }
      ]
    },
    {
      id: "F3-11",
      section: "3.2 Storing Numbers",
      q: "The bit pattern 11001110 is stored in an 8-bit location using two's complement representation. What integer is retrieved?",
      options: [
        { t: "−50", c: true, p: 53, e: "Correct. Leftmost bit 1 → negative; two's complement of 11001110 is 00110010 = 50, so −50." },
        { t: "−78", c: false, p: 50, e: "Incorrect. −78 is the sign-and-magnitude interpretation (1001110 = 78)." },
        { t: "−49", c: false, p: 74, e: "Incorrect. −49 is the one's complement interpretation (flip → 00110001 = 49)." },
        { t: "206", c: false, p: 47, e: "Incorrect. 206 is the unsigned interpretation." },
        { t: "+50", c: false, p: 53, e: "Incorrect. The leftmost bit is 1, so the integer is negative." }
      ]
    },
    {
      id: "F3-12",
      section: "3.2 Storing Numbers",
      q: "Which of the following integers can be stored in a 16-bit memory location using two's complement representation?",
      options: [
        { t: "−32 768", c: true, p: 54, e: "Correct. The n-bit range is −2^(n−1) to 2^(n−1) − 1, i.e., −32 768 to +32 767." },
        { t: "+32 767", c: true, p: 54, e: "Correct. 32 767 = 2^15 − 1 = 0111111111111111." },
        { t: "+32 768", c: false, p: 54, e: "Incorrect. 32 768 = 2^15 exceeds the maximum +32 767 (positive overflow)." },
        { t: "−32 769", c: false, p: 54, e: "Incorrect. Below the minimum −32 768 (negative overflow)." },
        { t: "+62 056", c: false, p: 54, e: "Incorrect. Fits 16-bit unsigned (≤ 65 535) but not 16-bit two's complement." }
      ]
    },
    {
      id: "F3-13",
      section: "3.2 Storing Numbers",
      q: "A 4-bit location holds +7 in two's complement. We then add 3. Which of the following statements are true?",
      options: [
        { t: "A positive overflow occurs.", c: true, p: 54, e: "Correct. 7 + 3 = 10 > +7, the largest 4-bit two's complement integer." },
        { t: "The resulting bit pattern is 1010.", c: true, p: 54, e: "Correct. 0111 + 0011 = 1010 (moving 3 units clockwise on the circle from 7)." },
        { t: "The computer's response is −6.", c: true, p: 54, e: "Correct. 1010 in two's complement: two's complement → 0110 = 6, so −6." },
        { t: "The computer's response is +10.", c: false, p: 54, e: "Incorrect. +10 cannot be represented in 4-bit two's complement (range −8 to +7)." },
        { t: "The computer's response is −2.", c: false, p: 55, e: "Incorrect. −2 is what 1010 means in sign-and-magnitude, not two's complement (Table 3.1)." }
      ]
    },
    {
      id: "F3-14",
      section: "3.2 Storing Numbers",
      q: "Using 4-bit two's complement integers, which of the following operations result in an overflow?",
      options: [
        { t: "5 + 2", c: false, p: 54, e: "No overflow: 7 is within −8 to +7." },
        { t: "(−8) + (−1)", c: true, p: 54, e: "Overflow: −9 < −8 (negative overflow; the result wraps to +7)." },
        { t: "4 + 4", c: true, p: 54, e: "Overflow: 8 > +7 (positive overflow; 1000 is read as −8)." },
        { t: "(−3) + (−5)", c: false, p: 54, e: "No overflow: −8 is representable (1000)." },
        { t: "7 + (−8)", c: false, p: 54, e: "No overflow: −1 is representable (1111)." }
      ]
    },
    {
      id: "F3-15",
      section: "3.2 Storing Numbers",
      q: "For integers stored in two's complement, in which of the following situations does an overflow **never** occur?",
      options: [
        { t: "Adding two positive integers", c: false, p: 54, e: "Can overflow, e.g., 4-bit 5 + 6 = 11 > 7 gives −5." },
        { t: "Adding two negative integers", c: false, p: 54, e: "Can overflow, e.g., 4-bit (−5) + (−6) = −11 < −8." },
        { t: "Adding a positive and a negative integer", c: true, p: 54,
          e: "Never overflows: the magnitude of the sum is no larger than the larger operand, so it stays in range." },
        { t: "Subtracting a negative integer from a positive integer", c: false, p: 54,
          e: "Can overflow: it equals adding two positives, e.g., 5 − (−6) = 11 in 4 bits." },
        { t: "Subtracting one integer from another integer of the same sign", c: true, p: 54,
          e: "Never overflows: a − b with a and b of the same sign is like adding numbers of opposite signs; the result stays in range." }
      ]
    },
    {
      id: "F3-16",
      section: "3.2 Storing Numbers",
      q: "The 4-bit pattern 1101 is stored in memory. Which of the following interpretations are correct?",
      options: [
        { t: "Unsigned: 13", c: true, p: 55, e: "Correct. 8 + 4 + 1 = 13 (Table 3.1)." },
        { t: "Sign-and-magnitude: −5", c: true, p: 55, e: "Correct. Sign bit 1; magnitude 101 = 5." },
        { t: "Two's complement: −3", c: true, p: 55, e: "Correct. Two's complement of 1101 is 0011 = 3, so −3." },
        { t: "One's complement: −2", c: true, p: 74, e: "Correct. Leftmost bit 1 → flip all bits: 0010 = 2, so −2 (one's complement, P3-23)." },
        { t: "Excess-7: +6", c: true, p: 59, e: "Correct. In Excess-7 the stored unsigned value minus the bias: 13 − 7 = 6." }
      ]
    },
    {
      id: "F3-17",
      section: "3.2 Storing Numbers",
      q: "Which of the following integer representations have two representations of zero (+0 and −0)?",
      options: [
        { t: "Sign-and-magnitude", c: true, p: 50, e: "Correct. E.g., 4-bit 0000 (+0) and 1000 (−0)." },
        { t: "One's complement", c: true, p: 74, e: "Correct. E.g., 8-bit 00000000 (+0) and 11111111 (−0)." },
        { t: "Two's complement", c: false, p: 53, e: "Incorrect. There is only one zero in two's complement notation." },
        { t: "Unsigned", c: false, p: 47, e: "Incorrect. Unsigned integers have no sign, so only one zero." },
        { t: "Excess (biased) representation", c: false, p: 59, e: "Incorrect. Each pattern maps to one integer; zero is the single pattern equal to the bias." }
      ]
    },
    {
      id: "F3-18",
      section: "3.2 Storing Numbers",
      q: "In 8-bit one's complement representation (positive numbers stored as is, negative numbers stored as the one's complement of the absolute value), which of the following are true?",
      options: [
        { t: "−107 is stored as 10010100.", c: true, p: 74, e: "Correct. 107 = 01101011; flipping every bit gives 10010100." },
        { t: "−5 is stored as 11111010.", c: true, p: 74, e: "Correct. 5 = 00000101; flipping gives 11111010." },
        { t: "11111100 represents −3.", c: true, p: 74, e: "Correct. Leftmost bit 1; flipping gives 00000011 = 3, so −3." },
        { t: "11001110 represents −50.", c: false, p: 74, e: "Incorrect. Flipping gives 00110001 = 49, so −49 (−50 is the two's complement reading)." },
        { t: "One's complement has a single representation of zero.", c: false, p: 74, e: "Incorrect. 00000000 is +0 and 11111111 is −0." }
      ]
    },
    {
      id: "F3-19",
      section: "3.2 Storing Numbers",
      q: "Which of the following pairings of representation and typical use is **NOT** correct?",
      options: [
        { t: "Two's complement — storing the exponent of an IEEE floating-point number", c: true, p: 59,
          e: "NOT correct (select it). Although two's complement could have been used, the exponent is stored in the Excess (biased) system." },
        { t: "Sign-and-magnitude — storing integers in almost all modern computers", c: true, p: 50,
          e: "NOT correct (select it). Sign-and-magnitude is not used to store integers; two's complement is the standard." },
        { t: "Sign-and-magnitude — encoding quantized audio samples", c: false, p: 50,
          e: "Correct pairing, so not selected. Sign-and-magnitude is often used when quantizing an analog signal such as audio." },
        { t: "Excess system — storing the exponent of a floating-point number", c: false, p: 59,
          e: "Correct pairing, so not selected. Excess_127 / Excess_1023 are used for exponents." },
        { t: "Unsigned — storing memory addresses", c: false, p: 48,
          e: "Correct pairing, so not selected. Addresses are nonnegative." }
      ]
    },
    {
      id: "F3-20",
      section: "3.2 Storing Numbers",
      q: "For an 8-bit memory location, which of the following ranges are correct?",
      options: [
        { t: "Unsigned: 0 to 255", c: true, p: 48, e: "Correct. 0 to 2^8 − 1." },
        { t: "Sign-and-magnitude: −127 to +127", c: true, p: 49, e: "Correct. −(2^7 − 1) to +(2^7 − 1)." },
        { t: "Two's complement: −128 to +127", c: true, p: 54, e: "Correct. −2^7 to 2^7 − 1." },
        { t: "One's complement: −127 to +127", c: true, p: 74, e: "Correct. Same as sign-and-magnitude, with two zeros." },
        { t: "Excess-127: −127 to +128", c: true, p: 59, e: "Correct. Stored values 0…255 minus the bias 127 give −127…+128." }
      ]
    },
    {
      id: "F3-21",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about fixed-point and floating-point representation are true?",
      options: [
        { t: "In fixed-point representation of an integer, the decimal point is assumed to the right of the least significant bit and is not stored.", c: true, p: 46,
          e: "Correct (Figure 3.4)." },
        { t: "A decimal fixed-point system with two digits right of the point stores 1.00234 as 1.00, losing precision.", c: true, p: 55,
          e: "Correct (Example 3.16): fixed-point may lose precision for small fractional parts." },
        { t: "A floating-point number is made up of a sign, a shifter (exponent) and a fixed-point number.", c: true, p: 56,
          e: "Correct. These are the three sections in Figure 3.10." },
        { t: "A normalized binary floating-point number has the form ±1.yyy…y.", c: true, p: 58,
          e: "Correct. Normalization leaves one nonzero digit, which in binary must be 1, left of the point." },
        { t: "After normalization, the leading 1 and the binary point are stored as part of the mantissa.", c: false, p: 58,
          e: "Incorrect. They are implicit and not stored; only the sign, exponent and mantissa (bits right of the point) are stored." }
      ]
    },
    {
      id: "F3-22",
      section: "3.2 Storing Numbers",
      q: "In the Excess system the bias is 2^(m−1) − 1, where m is the number of bits for the exponent. Which of the following bias values are correct?",
      options: [
        { t: "m = 8 → bias 127", c: true, p: 59, e: "Correct. 2^7 − 1 = 127 (IEEE single precision, Excess_127)." },
        { t: "m = 11 → bias 1023", c: true, p: 60, e: "Correct. 2^10 − 1 = 1023 (IEEE double precision, Excess_1023)." },
        { t: "m = 5 → bias 15", c: true, p: 59, e: "Correct. 2^4 − 1 = 15." },
        { t: "m = 4 → bias 8", c: false, p: 59, e: "Incorrect. 2^3 − 1 = 7 (the Excess-7 system of Example 3.22)." },
        { t: "m = 6 → bias 32", c: false, p: 59, e: "Incorrect. 2^5 − 1 = 31." }
      ]
    },
    {
      id: "F3-23",
      section: "3.2 Storing Numbers",
      q: "In an IEEE single-precision number, the 8-bit exponent field is 10000101. What is the actual exponent (shifter)?",
      options: [
        { t: "133", c: false, p: 62, e: "Incorrect. 133 is the stored (biased) value; the bias must be subtracted." },
        { t: "5", c: false, p: 62, e: "Incorrect. 10000101 = 133, and 133 − 127 = 6, not 5." },
        { t: "6", c: true, p: 62, e: "Correct. 10000101 = 128 + 4 + 1 = 133; shifter = E − 127 = 6." },
        { t: "7", c: false, p: 62, e: "Incorrect. 7 would be stored as 7 + 127 = 134 = 10000110." },
        { t: "−123", c: false, p: 59, e: "Incorrect. −123 is 10000101 read as two's complement; the exponent is stored in the Excess system (bias 127), not two's complement." }
      ]
    },
    {
      id: "F3-24",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about the IEEE floating-point standards are true?",
      options: [
        { t: "Single precision uses an 8-bit exponent field.", c: true, p: 60, e: "Correct. 1 sign bit + 8 exponent bits + 23 mantissa bits = 32 bits." },
        { t: "Single precision stores a 24-bit mantissa field.", c: false, p: 60, e: "Incorrect. The stored mantissa is 23 bits (the leading 1 is implicit)." },
        { t: "Double precision uses a bias of 1023.", c: true, p: 60, e: "Correct. It is sometimes called Excess_1023." },
        { t: "Double precision uses a 10-bit exponent field.", c: false, p: 60, e: "Incorrect. Double precision: 1 sign, 11 exponent and 52 mantissa bits = 64 bits." },
        { t: "Single precision is sometimes called Excess_127 because its bias is 127.", c: true, p: 60, e: "Correct (Table 3.2)." }
      ]
    },
    {
      id: "F3-25",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about the IEEE single-precision (Excess_127) representation of +6.625 are true?",
      options: [
        { t: "The sign bit S is 0.", c: true, p: 61, e: "Correct. The number is positive." },
        { t: "After normalization the number is (1.10101)2 × 2^2.", c: true, p: 61, e: "Correct. 6.625 = 4 + 2 + 0.5 + 0.125 = (110.101)2 = (1.10101)2 × 2^2." },
        { t: "The exponent field E is 10000001.", c: true, p: 61, e: "Correct. E = 2 + 127 = 129 = (10000001)2." },
        { t: "The mantissa field is 10101 followed by eighteen 0s.", c: true, p: 61,
          e: "Correct. M = 10101 padded to 23 bits. Whole pattern: 0 10000001 10101000000000000000000 (hex 40D40000)." },
        { t: "The exponent field E is 00000010.", c: false, p: 61, e: "Incorrect. The exponent is stored with bias 127, so 2 is stored as 129, not 2." }
      ]
    },
    {
      id: "F3-26",
      section: "3.2 Storing Numbers",
      q: "Which of the following is the IEEE single-precision representation of −10.375? (Fields shown as S E M.)",
      options: [
        { t: "1 10000010 01001100000000000000000", c: true, p: 61,
          e: "Correct. 10.375 = (1010.011)2 = (1.010011)2 × 2^3; S = 1, E = 3 + 127 = 130 = 10000010, M = 010011 padded (hex C1260000)." },
        { t: "0 10000010 01001100000000000000000", c: false, p: 61, e: "Incorrect. Sign bit 0 means positive; this is +10.375." },
        { t: "1 10000011 01001100000000000000000", c: false, p: 61, e: "Incorrect. E = 131 means shifter 4; this is −20.75." },
        { t: "1 10000010 10100110000000000000000", c: false, p: 61,
          e: "Incorrect. The implicit leading 1 was stored in the mantissa; this pattern decodes to −13.1875." },
        { t: "1 00000011 01001100000000000000000", c: false, p: 61, e: "Incorrect. The exponent 3 was stored without adding the bias 127." }
      ]
    },
    {
      id: "F3-27",
      section: "3.2 Storing Numbers",
      q: "The following 32-bit pattern is stored in IEEE single-precision (Excess_127) format. Which of the following equal its value?",
      code: "0 10000011 01100000000000000000000",
      options: [
        { t: "22", c: true, p: 62, e: "Correct. S = 0; E = 131, shifter = 131 − 127 = 4; (1.011)2 × 2^4 = (10110)2 = 22." },
        { t: "(1.011)2 × 2^4", c: true, p: 62, e: "Correct. Denormalize: implicit 1 + mantissa 011, shifter 4." },
        { t: "2.75 × 2^3", c: true, p: 62, e: "Correct. 2.75 × 8 = 22." },
        { t: "−22", c: false, p: 62, e: "Incorrect. The sign bit is 0, so the number is positive." },
        { t: "11", c: false, p: 62, e: "Incorrect. This uses shifter 3 (forgetting E = 131 − 127 = 4)." }
      ]
    },
    {
      id: "F3-28",
      section: "3.2 Storing Numbers",
      q: "What decimal value is represented by the following IEEE single-precision bit pattern?",
      code: "1 01111110 10000000000000000000000",
      options: [
        { t: "−0.75", c: true, p: 62, e: "Correct. S = 1; E = 126, shifter = −1; (1.1)2 × 2^−1 = (0.11)2 = 0.75, so −0.75 (hex BF400000)." },
        { t: "−1.5", c: false, p: 62, e: "Incorrect. −(1.1)2 = −1.5 ignores the shifter −1." },
        { t: "−0.375", c: false, p: 62, e: "Incorrect. That would need shifter −2 (E = 125)." },
        { t: "+0.75", c: false, p: 62, e: "Incorrect. The sign bit 1 means negative." },
        { t: "−3.0", c: false, p: 62, e: "Incorrect. That would need shifter +1 (E = 128)." }
      ]
    },
    {
      id: "F3-29",
      section: "3.2 Storing Numbers",
      q: "Which of the following statements about special cases and errors in floating-point representation are true?",
      options: [
        { t: "The real number 0.0 is stored by setting the sign, exponent and mantissa all to 0s.", c: true, p: 63,
          e: "Correct. 0.0 cannot be normalized, so this special case is agreed upon." },
        { t: "Trying to store a number with a very small absolute value causes underflow.", c: true, p: 62, e: "Correct (Figure 3.13)." },
        { t: "Trying to store a number with a very large absolute value causes overflow.", c: true, p: 62, e: "Correct (Figure 3.13)." },
        { t: "If a normalized number needs more than 23 mantissa bits in single precision, the extra bits are truncated, causing truncation error.", c: true, p: 63,
          e: "Correct. E.g., a 26-bit mantissa is cut to 23 bits; the difference is the truncation error." },
        { t: "Using a format with a larger mantissa (e.g., double precision) reduces truncation error.", c: true, p: 63,
          e: "Correct. The book notes IEEE defines formats with larger mantissas for such cases." }
      ]
    },
    {
      id: "F3-30",
      section: "3.2 Storing Numbers",
      q: "Which of the following decimal values can be stored **exactly** (without truncation error) in IEEE single precision?",
      options: [
        { t: "0.1", c: false, p: 63, e: "Not exact. 0.1 = (0.000110011001100…)2 repeats forever; the stored value is about 0.100000001." },
        { t: "0.5", c: true, p: 63, e: "Exact. 0.5 = (1.0)2 × 2^−1." },
        { t: "6.625", c: true, p: 63, e: "Exact. 6.625 = (1.10101)2 × 2^2 needs only 5 mantissa bits." },
        { t: "1/3", c: false, p: 63, e: "Not exact. 1/3 = (0.010101…)2 is an infinite binary fraction." },
        { t: "16 777 217", c: false, p: 63,
          e: "Not exact. 2^24 + 1 = (1.000…0001)2 × 2^24 needs 24 mantissa bits; with 23 bits it is stored as 16 777 216." }
      ]
    },
    {
      id: "F3-31",
      section: "3.2 Storing Numbers",
      q: "Which of the following binary normalizations are correct?",
      options: [
        { t: "2^4 × (11.0101)2 = (1.10101)2 × 2^5", c: true, p: 58, e: "Correct. (11.0101)2 = (1.10101)2 × 2^1; 2^1 × 2^4 = 2^5." },
        { t: "2^−3 × (1011.01)2 = (1.01101)2 × 2^0", c: true, p: 58, e: "Correct. (1011.01)2 = (1.01101)2 × 2^3; 2^3 × 2^−3 = 2^0." },
        { t: "(0.00011)2 = (1.1)2 × 2^−4", c: true, p: 58, e: "Correct. The point moves four places right." },
        { t: "2^2 × (0.0101)2 = (1.01)2 × 2^1", c: false, p: 58, e: "Incorrect. (0.0101)2 = (1.01)2 × 2^−2; 2^−2 × 2^2 = 2^0, so the exponent is 0." },
        { t: "(100110.1)2 = (1.001101)2 × 2^4", c: false, p: 58, e: "Incorrect. The point moves five places left, so the exponent is 5." }
      ]
    },

    // ---------------- 3.3 Storing Text ----------------
    {
      id: "F3-32",
      section: "3.3 Storing Text",
      q: "Which of the following minimum bit-pattern lengths are correct?",
      options: [
        { t: "26 uppercase letters → 5 bits", c: true, p: 64, e: "Correct. 2^4 = 16 < 26 ≤ 32 = 2^5." },
        { t: "900 employees, each with a unique pattern → 10 bits", c: true, p: 64, e: "Correct. 2^9 = 512 < 900 ≤ 1024 = 2^10 (124 patterns unassigned)." },
        { t: "7 grades (A, B, C, D, F, W, I) → 3 bits", c: true, p: 64, e: "Correct. 2^2 = 4 < 7 ≤ 8 = 2^3." },
        { t: "52 letters (upper and lower case) plus 10 digits → 6 bits", c: true, p: 64, e: "Correct. 62 symbols; 32 < 62 ≤ 64 = 2^6." },
        { t: "1200 employees → 11 bits", c: true, p: 64, e: "Correct. 1024 < 1200 ≤ 2048 = 2^11, so 10 bits are no longer enough." }
      ]
    },
    {
      id: "F3-33",
      section: "3.3 Storing Text",
      q: "Which of the following statements about text codes are true?",
      options: [
        { t: "ASCII uses 7 bits per symbol, so it can define 128 symbols.", c: true, p: 64, e: "Correct. 2^7 = 128." },
        { t: "ASCII was developed by the American National Standards Institute (ANSI).", c: true, p: 64, e: "Correct." },
        { t: "Today ASCII is part of Unicode.", c: true, p: 64, e: "Correct." },
        { t: "The textbook describes Unicode as a 32-bit code that can represent up to 2^32 = 4 294 967 296 symbols.", c: true, p: 64,
          e: "Correct. Different sections of the code are allocated to different languages and special symbols." },
        { t: "The character 'A' and the unsigned integer 65 must always have different bit patterns in memory.", c: false, p: 45,
          e: "Incorrect. Both can be the 8-bit pattern 01000001; the program decides how to interpret it." }
      ]
    },
    {
      id: "F3-34",
      section: "3.3 Storing Text",
      q: "Which of the following counts are correct?",
      options: [
        { t: "Number of distinct 5-bit patterns: 32", c: true, p: 64, e: "Correct. 2^5 = 32." },
        { t: "Bit patterns wasted when 4-bit patterns encode the digits 0 to 9: 4", c: false, p: 64, e: "Incorrect. 2^4 − 10 = 16 − 10 = 6 patterns are wasted." },
        { t: "Two-digit license plates when the digit 0 is not allowed: 90", c: false, p: 64, e: "Incorrect. Nine choices per position: 9 × 9 = 81." },
        { t: "Plates with two decimal digits followed by three uppercase letters: 1 757 600", c: true, p: 64, e: "Correct. 10^2 × 26^3 = 100 × 17 576 = 1 757 600." },
        { t: "Unassigned patterns when 900 employees get 10-bit patterns: 100", c: false, p: 64, e: "Incorrect. 2^10 − 900 = 1024 − 900 = 124." }
      ]
    },

    // ---------------- 3.4 Storing Audio ----------------
    {
      id: "F3-35",
      section: "3.4 Storing Audio",
      q: "Which of the following statements about storing audio are true?",
      options: [
        { t: "Audio is analog data: its intensity changes continuously with time.", c: true, p: 65,
          e: "Correct. We cannot store its infinitely many values, so we sample it." },
        { t: "Quantization rounds the value of each sample to the closest integer value.", c: true, p: 66, e: "Correct. E.g., 17.2 → 17 and 17.7 → 18." },
        { t: "The number of bits per sample is also called the bit depth.", c: true, p: 66, e: "Correct. Today 16, 24 or even 32 bits per sample are normal." },
        { t: "A sampling rate of 4000 samples per second is shown to be good enough to reproduce an audio signal.", c: false, p: 65,
          e: "Incorrect. The book gives 40 000 samples per second." },
        { t: "Signed audio samples must be encoded in two's complement.", c: false, p: 66,
          e: "Incorrect. Samples can be unsigned or signed, and signed samples are often sign-and-magnitude." }
      ]
    },
    {
      id: "F3-36",
      section: "3.4 Storing Audio",
      q: "Which of the following uncompressed (mono) audio bit-rate calculations are correct?",
      options: [
        { t: "8000 samples/s, each sample one of 256 levels → 64 000 bits per second", c: true, p: 66,
          e: "Correct. 256 levels need log2 256 = 8 bits; R = 8000 × 8 = 64 000 bps." },
        { t: "40 000 samples/s, 16 bits per sample → 640 kbps", c: true, p: 66, e: "Correct. R = S × B = 40 000 × 16 = 640 000 bps." },
        { t: "44 100 samples/s, 16 bits per sample → 1 411 200 bps", c: false, p: 66,
          e: "Incorrect. 44 100 × 16 = 705 600 bps (the MP3 figure before compression); 1 411 200 would be two channels." },
        { t: "48 000 samples/s, 24 bits per sample → 1 152 000 bytes per second", c: false, p: 66,
          e: "Incorrect. 48 000 × 24 = 1 152 000 bits per second (= 144 000 bytes per second)." },
        { t: "22 050 samples/s, each sample one of 65 536 levels → 176 400 bps", c: false, p: 66,
          e: "Incorrect. 65 536 levels need 16 bits; 22 050 × 16 = 352 800 bps." }
      ]
    },

    // ---------------- 3.5 Storing Images ----------------
    {
      id: "F3-37",
      section: "3.5 Storing Images",
      q: "Which of the following uncompressed raster image sizes are correct?",
      options: [
        { t: "1024 × 768 pixels in True-Color: 18 874 368 bits", c: true, p: 68, e: "Correct. 1024 × 768 = 786 432 pixels × 24 bits = 18 874 368 bits." },
        { t: "1024 × 768 pixels in True-Color: 2 359 296 bytes", c: true, p: 68, e: "Correct. 18 874 368 / 8 = 2 359 296 bytes." },
        { t: "1024 × 768 pixels with a 256-color indexed palette: 2 359 296 bytes", c: false, p: 68,
          e: "Incorrect. 8 bits = 1 byte per pixel → 786 432 bytes (one third of True-Color)." },
        { t: "800 × 600 pixels in True-Color: 480 000 bytes", c: false, p: 68, e: "Incorrect. 800 × 600 × 3 bytes = 1 440 000 bytes." },
        { t: "3 000 000 pixels with 256-color indexed color: 72 000 000 bits", c: false, p: 68,
          e: "Incorrect. 3 000 000 × 8 = 24 000 000 bits; 72 000 000 bits is the True-Color size." }
      ]
    },
    {
      id: "F3-38",
      section: "3.5 Storing Images",
      q: "Which of the following statements about color depth and color schemes are true?",
      options: [
        { t: "True-Color uses 24 bits per pixel, 8 bits for each of red, green and blue.", c: true, p: 67, e: "Correct. Each primary is a value from 0 to 255." },
        { t: "True-Color can encode 2^24 = 16 777 216 different colors.", c: true, p: 67, e: "Correct. 2^24 = 16 777 216." },
        { t: "An indexed (palette) scheme with 256 colors needs only 8 bits per pixel.", c: true, p: 68, e: "Correct. Indexes 0 to 255 fit in 8 bits." },
        { t: "In True-Color, yellow is (R, G, B) = (255, 255, 0).", c: true, p: 67, e: "Correct (Table 3.4); cyan is (0, 255, 255), magenta (255, 0, 255)." },
        { t: "GIF uses the True-Color scheme, while JPEG uses indexed color.", c: false, p: 68,
          e: "Incorrect. It is the reverse: JPEG uses True-Color (with compression), GIF uses indexed color." }
      ]
    },
    {
      id: "F3-39",
      section: "3.5 Storing Images",
      q: "Which of the following statements about raster and vector graphics are true?",
      options: [
        { t: "Raster graphics is also called bitmap graphics; the samples are called pixels.", c: true, p: 67,
          e: "Correct. The image is scanned (sampled) into picture elements." },
        { t: "Enlarging a raster image enlarges its pixels, so the image looks ragged.", c: true, p: 68,
          e: "Correct. Big file size and troublesome rescaling are raster graphics' two disadvantages." },
        { t: "Rescaling a vector image does not change the quality of the drawing.", c: true, p: 69,
          e: "Correct. The formulas are re-evaluated for the new size." },
        { t: "Vector graphics is best for storing the subtleties of photographs.", c: false, p: 69,
          e: "Incorrect. Raster formats such as JPEG or GIF give much better photographic pictures." },
        { t: "TrueType and PostScript fonts and CAD drawings use vector graphics.", c: true, p: 69,
          e: "Correct. Vector graphics suits images built from geometric primitives." }
      ]
    },

    // ---------------- 3.6 Storing Video ----------------
    {
      id: "F3-40",
      section: "3.6 Storing Video",
      q: "Video is a series of frames (images) over time. What is the uncompressed bit rate of a 640 × 480 True-Color video shown at 30 frames per second?",
      options: [
        { t: "7 372 800 bits per second", c: false, p: 69, e: "Incorrect. That is the size of one frame: 640 × 480 × 24 bits." },
        { t: "9 216 000 bits per second", c: false, p: 69, e: "Incorrect. 640 × 480 × 30 forgets the 24 bits per pixel." },
        { t: "27 648 000 bits per second", c: false, p: 69, e: "Incorrect. 27 648 000 is the rate in bytes per second, not bits." },
        { t: "73 728 000 bits per second", c: false, p: 69, e: "Incorrect. That uses 8 bits per pixel (indexed color), not 24." },
        { t: "221 184 000 bits per second", c: true, p: 69,
          e: "Correct. Each frame is stored as an image: 640 × 480 × 24 × 30 = 221 184 000 bps, which is why video is normally compressed (e.g., MPEG)." }
      ]
    }
  ]
});
