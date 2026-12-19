/*
 * Foundations Ch 2 — Number Systems (Forouzan, Foundations of Computer Science, 5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。p = 課本印刷頁碼。
 */
QuizBank.register({
  id: "f2",
  title: "Foundations Ch 2 — Number Systems",
  pdfOffset: 16,
  questions: [
    {
      id: "F2-01",
      section: "2.2 Positional Number Systems",
      q: "Which of the following statements about positional number systems are true?",
      options: [
        { t: "The position a symbol occupies in the number determines the value it represents.", c: true, p: 18,
          e: "Correct. This is the definition of a positional number system." },
        { t: "The base (radix) equals the total number of symbols in the symbol set S.", c: true, p: 18,
          e: "Correct. b is the number of distinct symbols, e.g. 10 symbols for base 10." },
        { t: "Terms with negative powers of b form the fractional part of the number.", c: true, p: 18,
          e: "Correct. Non-negative powers give the integral part; powers -1 to -l give the fractional part." },
        { t: "The ± sign is stored inside the computer as an extra symbol along with the digits.", c: false, p: 18,
          e: "Incorrect. The ± sign is only a paper-and-pencil notation; computers handle the sign differently (Chapter 3)." },
        { t: "\"Radix\" is another name for the base of a positional system.", c: true, p: 18,
          e: "Correct. The book uses base and radix as synonyms." }
      ]
    },
    {
      id: "F2-02",
      section: "2.2 Positional Number Systems",
      q: "Which of the following equalities are true?",
      options: [
        { t: "(121)6 = 49", c: true, p: 18,
          e: "Correct. 1×36 + 2×6 + 1 = 49." },
        { t: "(100)b = b² for any base b ≥ 2", c: true, p: 18,
          e: "Correct. The 1 sits in position 2, whose place value is b²." },
        { t: "(10)16 = 16", c: true, p: 24,
          e: "Correct. 1×16 + 0 = 16." },
        { t: "(0.1)8 = 0.125", c: true, p: 18,
          e: "Correct. 1×8^-1 = 1/8 = 0.125." },
        { t: "(11)3 = 4", c: true, p: 18,
          e: "Correct. 1×3 + 1 = 4." }
      ]
    },
    {
      id: "F2-03",
      section: "2.2 Positional Number Systems",
      q: "Which of the following numbers are **NOT** valid in the base shown?",
      options: [
        { t: "(1021)2", c: true, p: 21,
          e: "Answer (not valid). Binary uses only the symbols 0 and 1; the digit 2 is not allowed." },
        { t: "(78)8", c: true, p: 25,
          e: "Answer (not valid). Octal symbols are 0–7; 8 is not an octal digit." },
        { t: "(FACE)16", c: false, p: 24,
          e: "Valid, so not an answer. F, A, C and E are all hexadecimal digits (15, 10, 12, 14)." },
        { t: "(G0)16", c: true, p: 24,
          e: "Answer (not valid). Hexadecimal digits stop at F (15); G is not a symbol in base 16." },
        { t: "(9.9)10", c: false, p: 20,
          e: "Valid, so not an answer. 9 is a decimal digit and reals may have a fractional part." }
      ]
    },
    {
      id: "F2-04",
      section: "2.2.2 The binary system (base 2)",
      q: "Which of the following statements about the binary system are true?",
      options: [
        { t: "The word \"bit\" is short for binary digit.", c: true, p: 21,
          e: "Correct. The symbols 0 and 1 are called binary digits, or bits." },
        { t: "Computers store data in binary because their electronic switches have only two states.", c: true, p: 21,
          e: "Correct. One state (on/off) is represented by 1 and the other by 0." },
        { t: "A number in binary is usually shorter than the same number in decimal.", c: false, p: 24,
          e: "Incorrect. A binary number is much longer than the corresponding decimal number, which is why hexadecimal and octal were devised." },
        { t: "There is a simple fixed relationship between the number of bits and the number of decimal digits.", c: false, p: 24,
          e: "Incorrect. The book notes there is no obvious relationship between the number of bits and of decimal digits." },
        { t: "The word binary comes from the Latin root bini (two by two).", c: true, p: 21,
          e: "Correct." }
      ]
    },
    {
      id: "F2-05",
      section: "2.2.2 The binary system (base 2)",
      q: "Which of the following binary-to-decimal conversions are correct?",
      options: [
        { t: "(1100101)2 = 101", c: true, p: 22,
          e: "Correct. 64 + 32 + 4 + 1 = 101." },
        { t: "(10110.101)2 = 22.625", c: true, p: 23,
          e: "Correct. 16 + 4 + 2 = 22; 0.5 + 0.125 = 0.625." },
        { t: "(111.011)2 = 7.75", c: false, p: 23,
          e: "Incorrect. 4 + 2 + 1 = 7 and 0.25 + 0.125 = 0.375, so the value is 7.375 (0.75 would be .11)." },
        { t: "(100000)2 = 64", c: false, p: 22,
          e: "Incorrect. The 1 is in position 5, so the value is 2^5 = 32; 64 = (1000000)2." },
        { t: "(0.0101)2 = 0.625", c: false, p: 23,
          e: "Incorrect. 0.25 + 0.0625 = 0.3125; 0.625 = (0.101)2." }
      ]
    },
    {
      id: "F2-06",
      section: "2.2.3 The hexadecimal system (base 16)",
      q: "Which of the following statements about the hexadecimal system are true?",
      options: [
        { t: "The symbols A–F represent the values 10–15.", c: true, p: 24,
          e: "Correct. A=10, B=11, C=12, D=13, E=14, F=15." },
        { t: "Lowercase a–f are equivalent to uppercase A–F.", c: true, p: 24,
          e: "Correct. The book says either case may be used." },
        { t: "The name comes from the Greek root hex (six) and the Latin root decem (ten).", c: true, p: 24,
          e: "Correct. Strictly it should have been \"sexadecimal\" to use Latin roots only." },
        { t: "One hexadecimal digit corresponds to exactly three bits.", c: false, p: 33,
          e: "Incorrect. One hexadecimal digit corresponds to four bits; three bits make one octal digit." },
        { t: "Of the two systems devised to show binary compactly, hexadecimal is the more common one.", c: true, p: 24,
          e: "Correct. Hexadecimal and octal were both devised for this; the book calls hexadecimal more common." }
      ]
    },
    {
      id: "F2-07",
      section: "2.2.3 The hexadecimal system (base 16)",
      q: "What is the decimal value of (3B.4)16?",
      options: [
        { t: "59.25", c: true, p: 28,
          e: "Correct. 3×16 + 11 = 59; 4×16^-1 = 4/16 = 0.25." },
        { t: "59.4", c: false, p: 28,
          e: "Incorrect. The fractional digit 4 means 4/16 = 0.25, not 0.4." },
        { t: "47.25", c: false, p: 28,
          e: "Incorrect. 47 = (2F)16; here (3B)16 = 3×16 + 11 = 59." },
        { t: "59.0625", c: false, p: 28,
          e: "Incorrect. 0.0625 = 1/16 would be (0.1)16; here the digit is 4, giving 0.25." },
        { t: "None of the above", c: false, p: 28,
          e: "Incorrect. (a) 59.25 is correct." }
      ]
    },
    {
      id: "F2-08",
      section: "2.2.4 The octal system (base 8)",
      q: "What is the decimal value of (3407.25)8?",
      options: [
        { t: "1799.328125", c: true, p: 26,
          e: "Correct. 3×512 + 4×64 + 0×8 + 7 = 1799; 2/8 + 5/64 = 0.25 + 0.078125 = 0.328125." },
        { t: "1799.25", c: false, p: 26,
          e: "Incorrect. This reads the fraction .25 as if it were decimal; (0.25)8 = 2/8 + 5/64 = 0.328125." },
        { t: "1799.3125", c: false, p: 26,
          e: "Incorrect. 0.3125 would need 5/64 to be 0.0625; actually 5×8^-2 = 0.078125." },
        { t: "1806.328125", c: false, p: 26,
          e: "Incorrect. The digit 0 is in the 8^1 place, so the integral part is 1536 + 256 + 0 + 7 = 1799." },
        { t: "None of the above", c: false, p: 26,
          e: "Incorrect. (a) is correct." }
      ]
    },
    {
      id: "F2-09",
      section: "2.2.4 The octal system (base 8)",
      q: "Which of the following are equal to (357.6)8?",
      options: [
        { t: "239.75 (decimal)", c: true, p: 28,
          e: "Correct. 3×64 + 5×8 + 7 = 239; 6/8 = 0.75." },
        { t: "239.6 (decimal)", c: false, p: 28,
          e: "Incorrect. The octal fraction .6 is 6/8 = 0.75, not 0.6." },
        { t: "(EF.C)16", c: true, p: 34,
          e: "Correct. Binary 011 101 111 . 110 regrouped in fours: 1110 1111 . 1100 = EF.C." },
        { t: "(11101111.11)2", c: true, p: 33,
          e: "Correct. 3→011, 5→101, 7→111, 6→110, giving 11101111.11 after dropping leading/trailing zeros." },
        { t: "175.75 (decimal)", c: false, p: 28,
          e: "Incorrect. 175.75 = (257.6)8; the leading digit 3 is worth 3×64 = 192, giving 239.75." }
      ]
    },
    {
      id: "F2-10",
      section: "2.2.5 Summary of the four positional systems",
      q: "Which of the following number-system / base pairs are correct?",
      options: [
        { t: "Octal — base 8", c: true, p: 25,
          e: "Correct. Symbols 0–7." },
        { t: "Hexadecimal — base 16", c: true, p: 24,
          e: "Correct. Symbols 0–9 and A–F." },
        { t: "Mayan (vigesimal) system — base 20", c: true, p: 41,
          e: "Correct. Problem P2-26 describes the Mayan system as positional base 20." },
        { t: "Babylonian (sexagesimal) system — base 60", c: true, p: 41,
          e: "Correct. Problem P2-27; base 60 survives in minutes and seconds." },
        { t: "Dotted decimal notation for internet addresses — base 256", c: true, p: 41,
          e: "Correct. Problem P2-21: each of the four symbols is 0–255, so the base is 256." }
      ]
    },
    {
      id: "F2-11",
      section: "2.2.5 Summary of the four positional systems",
      q: "Considering the values 0 to 15 (Table 2.2), which of the following statements are true?",
      options: [
        { t: "Each value can be written with a single hexadecimal digit.", c: true, p: 26,
          e: "Correct. 0–15 map to 0–F." },
        { t: "Each value needs at most four bits in binary.", c: true, p: 26,
          e: "Correct. 15 = (1111)2." },
        { t: "Each value needs at most two octal digits.", c: true, p: 26,
          e: "Correct. 15 = (17)8." },
        { t: "Decimal 8 is written (10)8 in octal.", c: true, p: 27,
          e: "Correct. 8 = 1×8 + 0." },
        { t: "Decimal 12 is written (C)16 in hexadecimal.", c: true, p: 27,
          e: "Correct. C = 12." }
      ]
    },
    {
      id: "F2-12",
      section: "2.2.5 Summary of the four positional systems",
      q: "What is the maximum value of an integer written with 7 hexadecimal digits?",
      options: [
        { t: "268,435,455", c: true, p: 25,
          e: "Correct. Nmax = 16^7 − 1 = 268,435,456 − 1 = 268,435,455." },
        { t: "268,435,456", c: false, p: 25,
          e: "Incorrect. That is 16^7 itself, which needs 8 hexadecimal digits (10000000)16." },
        { t: "16,777,215", c: false, p: 25,
          e: "Incorrect. That is 16^6 − 1, the maximum with 6 hexadecimal digits." },
        { t: "2,097,151", c: false, p: 26,
          e: "Incorrect. That is 8^7 − 1, the maximum 7-digit octal integer." },
        { t: "9,999,999", c: false, p: 20,
          e: "Incorrect. That is 10^7 − 1, the maximum 7-digit decimal integer." }
      ]
    },
    {
      id: "F2-13",
      section: "2.2.5 Summary of the four positional systems",
      q: "Using Nmax = b^k − 1, which of the following are the correct largest integers with six digits?",
      options: [
        { t: "Binary: 63", c: true, p: 23,
          e: "Correct. 2^6 − 1 = 63 = (111111)2." },
        { t: "Octal: 262,143", c: true, p: 26,
          e: "Correct. 8^6 − 1 = 262,144 − 1." },
        { t: "Hexadecimal: 16,777,215", c: true, p: 25,
          e: "Correct. 16^6 − 1 = 16,777,216 − 1." },
        { t: "Decimal: 999,999", c: true, p: 20,
          e: "Correct. 10^6 − 1." },
        { t: "Base 20: 63,999,999", c: true, p: 39,
          e: "Correct. 20^6 − 1 = 64,000,000 − 1 (the formula of P2-13 works for any base)." }
      ]
    },
    {
      id: "F2-14",
      section: "2.2.6 Conversion",
      q: "Which of the following statements about conversion procedures are true?",
      options: [
        { t: "The integral part of a decimal number is converted by repeated division by the target base.", c: true, p: 28,
          e: "Correct. Each remainder becomes a digit; the quotient becomes the new source." },
        { t: "The fractional part of a decimal number is converted by repeated multiplication by the target base.", c: true, p: 30,
          e: "Correct. The integral part of each product becomes the next digit; its fractional part becomes the new source." },
        { t: "Converting a decimal fraction may never terminate, so we stop when enough digits have been produced.", c: true, p: 31,
          e: "Correct. Figure 2.9 notes the fraction may never become zero." },
        { t: "To convert from any base to decimal, multiply each digit by its place value and add the results.", c: true, p: 27,
          e: "Correct. This is the method of Figure 2.5." },
        { t: "In repeated division, the first remainder obtained is the most significant (leftmost) digit.", c: false, p: 29,
          e: "Incorrect. Each remainder is inserted at the LEFT of the destination, so the first remainder is the least significant (rightmost) digit." }
      ]
    },
    {
      id: "F2-15",
      section: "2.2.6 Conversion",
      q: "Which of the following are equivalent to the decimal integer 213?",
      options: [
        { t: "(11010101)2", c: true, p: 29,
          e: "Correct. 128 + 64 + 16 + 4 + 1 = 213." },
        { t: "(325)8", c: true, p: 30,
          e: "Correct. 213 ÷ 8 = 26 r 5; 26 ÷ 8 = 3 r 2; 3 ÷ 8 = 0 r 3 → 325." },
        { t: "(D5)16", c: true, p: 30,
          e: "Correct. 213 ÷ 16 = 13 r 5; 13 = D → D5." },
        { t: "(11010110)2", c: false, p: 29,
          e: "Incorrect. This equals 214." },
        { t: "(5D)16", c: false, p: 30,
          e: "Incorrect. The remainders were written in the wrong order; (5D)16 = 93." }
      ]
    },
    {
      id: "F2-16",
      section: "2.2.6 Conversion",
      q: "Which of the following correctly represent the decimal integer 1000?",
      options: [
        { t: "(1750)8", c: true, p: 30,
          e: "Correct. 1000 = 1×512 + 7×64 + 5×8 + 0." },
        { t: "(3E8)16", c: true, p: 30,
          e: "Correct. 1000 = 3×256 + 14×16 + 8." },
        { t: "(1111100100)2", c: false, p: 29,
          e: "Incorrect. This equals 996; 1000 = (1111101000)2." },
        { t: "(1000)16", c: false, p: 25,
          e: "Incorrect. (1000)16 = 16^3 = 4096." },
        { t: "(1570)8", c: false, p: 30,
          e: "Incorrect. Digits are reordered; (1570)8 = 888." }
      ]
    },
    {
      id: "F2-17",
      section: "2.2.6 Conversion",
      q: "Which of the following are equivalent to the decimal integer 2989?",
      options: [
        { t: "(BAD)16", c: true, p: 30,
          e: "Correct. 11×256 + 10×16 + 13 = 2816 + 160 + 13 = 2989." },
        { t: "(5655)8", c: true, p: 30,
          e: "Correct. 5×512 + 6×64 + 5×8 + 5 = 2560 + 384 + 40 + 5 = 2989." },
        { t: "(101110101011)2", c: false, p: 29,
          e: "Incorrect. This is (BAB)16 = 2987; 2989 = (1011 1010 1101)2." },
        { t: "(DAB)16", c: false, p: 30,
          e: "Incorrect. Digits reversed; (DAB)16 = 3499." },
        { t: "(BAD)8", c: false, p: 25,
          e: "Incorrect. B, A and D are not octal digits, so this is not even a valid octal number." }
      ]
    },
    {
      id: "F2-18",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to the decimal fraction 0.8125?",
      options: [
        { t: "(0.1101)2", c: true, p: 31,
          e: "Correct. 0.8125×2 = 1.625 → 1; 0.625×2 = 1.25 → 1; 0.25×2 = 0.5 → 0; 0.5×2 = 1.0 → 1." },
        { t: "(0.D)16", c: true, p: 31,
          e: "Correct. 0.8125×16 = 13.0 → D, and the fraction becomes 0." },
        { t: "(0.64)8", c: true, p: 31,
          e: "Correct. 0.8125×8 = 6.5 → 6; 0.5×8 = 4.0 → 4." },
        { t: "(0.1011)2", c: false, p: 31,
          e: "Incorrect. (0.1011)2 = 0.5 + 0.125 + 0.0625 = 0.6875." },
        { t: "(0.65)8", c: false, p: 31,
          e: "Incorrect. (0.65)8 = 6/8 + 5/64 = 0.828125." }
      ]
    },
    {
      id: "F2-19",
      section: "2.2.6 Conversion",
      q: "Which of the following statements about converting the decimal fraction 0.1 to binary are true?",
      options: [
        { t: "The result is the repeating fraction 0.0001100110011…, which never terminates.", c: true, p: 31,
          e: "Correct. After 0.1→0.2→0.4→0.8→1.6→1.2→0.4 the source 0.4 repeats, so the pattern 0011 repeats forever." },
        { t: "The conversion terminates after exactly four bits.", c: false, p: 31,
          e: "Incorrect. The fractional part never becomes 0, so we must stop after a chosen number of bits." },
        { t: "The first six bits after the binary point are 000110.", c: true, p: 31,
          e: "Correct. Products: 0.2(0), 0.4(0), 0.8(0), 1.6(1), 1.2(1), 0.4(0)." },
        { t: "It is done by repeated division by 2, writing remainders to the left.", c: false, p: 30,
          e: "Incorrect. That is the procedure for the integral part; fractions use repeated multiplication." },
        { t: "0.1 can be written as a fraction whose denominator is a power of 2.", c: false, p: 32,
          e: "Incorrect. 0.1 = 1/10 and 10 has the factor 5; only such power-of-two fractions convert to finite binary." }
      ]
    },
    {
      id: "F2-20",
      section: "2.2.6 Conversion",
      q: "Convert the decimal fraction 0.2 to octal, keeping (truncating to) four octal digits.",
      options: [
        { t: "(0.1463)8", c: true, p: 31,
          e: "Correct. 0.2×8 = 1.6 → 1; 0.6×8 = 4.8 → 4; 0.8×8 = 6.4 → 6; 0.4×8 = 3.2 → 3." },
        { t: "(0.2)8", c: false, p: 31,
          e: "Incorrect. (0.2)8 = 2/8 = 0.25, not 0.2." },
        { t: "(0.1631)8", c: false, p: 31,
          e: "Incorrect. The digits are the integral parts 1, 4, 6, 3 in that order." },
        { t: "(0.1464)8", c: false, p: 31,
          e: "Incorrect. The fourth product is 0.4×8 = 3.2, so the fourth digit is 3, not 4." },
        { t: "(0.0011)8", c: false, p: 31,
          e: "Incorrect. This mixes up binary patterns; the first product 0.2×8 = 1.6 already gives the digit 1." }
      ]
    },
    {
      id: "F2-21",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to the decimal number 250.75?",
      options: [
        { t: "(FA.C)16", c: true, p: 31,
          e: "Correct. 250 = 15×16 + 10 → FA; 0.75×16 = 12 → C." },
        { t: "(11111010.11)2", c: true, p: 31,
          e: "Correct. 250 = 128+64+32+16+8+2; 0.75 = 0.5 + 0.25 → .11." },
        { t: "(372.6)8", c: true, p: 31,
          e: "Correct. 250 = 3×64 + 7×8 + 2; 0.75×8 = 6.0 → .6." },
        { t: "(FA.75)16", c: false, p: 31,
          e: "Incorrect. A decimal fraction cannot be copied digit by digit; 0.75 must be multiplied by 16 → C." },
        { t: "(AF.C)16", c: false, p: 31,
          e: "Incorrect. The remainders are in the wrong order; (AF)16 = 175." }
      ]
    },
    {
      id: "F2-22",
      section: "2.2.6 Conversion",
      q: "Which of the following decimal fractions can be represented **exactly** with a finite number of bits?",
      options: [
        { t: "0.375", c: true, p: 32,
          e: "Correct. 0.375 = 3/8 = 1/4 + 1/8 = (0.011)2." },
        { t: "0.1", c: false, p: 31,
          e: "Incorrect. 1/10 is not a power-of-two fraction; its binary form 0.0(0011) repeats forever." },
        { t: "0.2", c: false, p: 31,
          e: "Incorrect. 1/5 gives the repeating pattern (0.001100110011…)2." },
        { t: "0.59375", c: true, p: 32,
          e: "Correct. 0.59375 = 19/32 = (0.10011)2." },
        { t: "0.6", c: false, p: 31,
          e: "Incorrect. 3/5 gives the repeating pattern (0.100110011…)2." }
      ]
    },
    {
      id: "F2-23",
      section: "2.2.6 Conversion",
      q: "Using power-of-two fractions (Example 2.29), which of the following decimal-to-binary conversions are correct?",
      options: [
        { t: "5 3/8 = (101.011)2", c: true, p: 32,
          e: "Correct. 5 = 101; 3/8 = 1/4 + 1/8 = .011." },
        { t: "0.40625 = (0.01101)2", c: true, p: 32,
          e: "Correct. 0.40625 = 13/32 = 1/4 + 1/8 + 1/32 = .01101." },
        { t: "9 7/16 = (1001.1110)2", c: false, p: 32,
          e: "Incorrect. 7/16 = 1/4 + 1/8 + 1/16 = .0111, so 9 7/16 = (1001.0111)2." },
        { t: "0.703125 = (0.101101)2", c: true, p: 32,
          e: "Correct. 0.703125 = 45/64 = 1/2 + 1/8 + 1/16 + 1/64 = .101101." },
        { t: "12 3/32 = (1100.0011)2", c: false, p: 32,
          e: "Incorrect. 3/32 = 1/16 + 1/32 = .00011, so the result is (1100.00011)2; .0011 = 3/16." }
      ]
    },
    {
      id: "F2-24",
      section: "2.2.6 Conversion",
      q: "Using k = ⌈log_b N⌉, which of the following digit counts for the decimal integer 5000 are correct?",
      options: [
        { t: "Binary: 13 digits", c: true, p: 32,
          e: "Correct. log2 5000 ≈ 12.29 → 13; 5000 = (1001110001000)2." },
        { t: "Octal: 4 digits", c: false, p: 32,
          e: "Incorrect. log8 5000 ≈ 4.10 → 5; 5000 = (11610)8." },
        { t: "Hexadecimal: 3 digits", c: false, p: 32,
          e: "Incorrect. log16 5000 ≈ 3.07 → 4; 5000 = (1388)16." },
        { t: "Decimal: 4 digits", c: true, p: 32,
          e: "Correct. log10 5000 ≈ 3.70 → 4." },
        { t: "Binary: 12 digits", c: false, p: 32,
          e: "Incorrect. 12 bits reach only 4095 < 5000." }
      ]
    },
    {
      id: "F2-25",
      section: "2.2.6 Conversion",
      q: "What is the octal equivalent of (1011101.0111)2?",
      options: [
        { t: "(135.34)8", c: true, p: 33,
          e: "Correct. Integral part grouped from the point leftward: 001 011 101 → 135; fraction grouped rightward: 011 100 → 34." },
        { t: "(135.07)8", c: false, p: 33,
          e: "Incorrect. The fraction was grouped from the right (0 111); fractional bits must be grouped from the binary point and padded on the right." },
        { t: "(564.34)8", c: false, p: 33,
          e: "Incorrect. The integral part was grouped from the left (101 110 1→100); it must be grouped from the binary point and padded on the left." },
        { t: "(135.7)8", c: false, p: 33,
          e: "Incorrect. The leading 0 of the fraction was dropped; .0111 → .011 100 = .34." },
        { t: "None of the above", c: false, p: 33,
          e: "Incorrect. (a) is correct." }
      ]
    },
    {
      id: "F2-26",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to (1101011101.11)2?",
      options: [
        { t: "(35D.C)16", c: true, p: 33,
          e: "Correct. 0011 0101 1101 . 1100 → 3 5 D . C." },
        { t: "(D74.C)16", c: false, p: 33,
          e: "Incorrect. The integral bits were grouped from the left (1101 0111 01→0100); grouping must start at the binary point." },
        { t: "(35D.3)16", c: false, p: 33,
          e: "Incorrect. The fraction .11 must be padded on the right to 1100 = C, not on the left to 0011." },
        { t: "861.75 (decimal)", c: true, p: 28,
          e: "Correct. (35D)16 = 3×256 + 5×16 + 13 = 861; .11 = 0.5 + 0.25." },
        { t: "(1535.6)8", c: true, p: 33,
          e: "Correct. 001 101 011 101 . 110 → 1 5 3 5 . 6." }
      ]
    },
    {
      id: "F2-27",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to (A3.5C)16?",
      options: [
        { t: "(10100011.010111)2", c: true, p: 33,
          e: "Correct. A→1010, 3→0011, 5→0101, C→1100; trailing 00 of the fraction can be dropped." },
        { t: "(243.27)8", c: true, p: 34,
          e: "Correct. Regroup in threes from the point: 010 100 011 . 010 111 → 2 4 3 . 2 7." },
        { t: "163.359375 (decimal)", c: true, p: 28,
          e: "Correct. A3 = 163; 5/16 + 12/256 = 0.3125 + 0.046875 = 0.359375." },
        { t: "(10100011.01011100)2", c: true, p: 33,
          e: "Correct. This is the same pattern with the trailing zeros kept; they do not change the value." },
        { t: "(10100011.11000101)2", c: false, p: 33,
          e: "Incorrect. The fraction digits were swapped (C5 instead of 5C)." }
      ]
    },
    {
      id: "F2-28",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to (746)8?",
      options: [
        { t: "(1E6)16", c: true, p: 34,
          e: "Correct. 111 100 110 → regroup in fours from the right: 1 1110 0110 → 1E6." },
        { t: "486 (decimal)", c: true, p: 26,
          e: "Correct. 7×64 + 4×8 + 6 = 448 + 32 + 6 = 486." },
        { t: "(F3)16", c: false, p: 34,
          e: "Incorrect. This groups the 9 bits from the left (1111 0011 0) and drops a bit; (F3)16 = 243." },
        { t: "(1D6)16", c: false, p: 34,
          e: "Incorrect. The middle group 1110 is E, not D; (1D6)16 = 470." },
        { t: "(746)16", c: false, p: 34,
          e: "Incorrect. Digits cannot be copied between bases; (746)16 = 1862." }
      ]
    },
    {
      id: "F2-29",
      section: "2.2.6 Conversion",
      q: "Which of the following are equal to (B7.A)16?",
      options: [
        { t: "(267.5)8", c: true, p: 34,
          e: "Correct. 1011 0111 . 1010 → regroup in threes: 010 110 111 . 101 (0) → 267.5." },
        { t: "(267.50)8", c: true, p: 34,
          e: "Correct. A trailing zero in the fraction does not change the value." },
        { t: "183.625 (decimal)", c: true, p: 28,
          e: "Correct. 11×16 + 7 = 183; A/16 = 10/16 = 0.625." },
        { t: "(10110111.101)2", c: true, p: 33,
          e: "Correct. B→1011, 7→0111, A→1010 (trailing 0 dropped)." },
        { t: "(267.12)8", c: false, p: 34,
          e: "Incorrect. The fraction bits 1010 must be grouped from the point (101 000 → .50), not from the right (001 010 → .12)." }
      ]
    },
    {
      id: "F2-30",
      section: "2.2.6 Conversion",
      q: "Which of the following represent the value one hundred?",
      options: [
        { t: "(1100100)2", c: true, p: 32,
          e: "Correct. 64 + 32 + 4 = 100." },
        { t: "(144)8", c: true, p: 30,
          e: "Correct. 1×64 + 4×8 + 4 = 100." },
        { t: "(64)16", c: true, p: 30,
          e: "Correct. 6×16 + 4 = 100." },
        { t: "C (Roman numeral)", c: true, p: 35,
          e: "Correct. In the Roman system C = 100." },
        { t: "(1001100)2", c: false, p: 32,
          e: "Incorrect. 64 + 8 + 4 = 76." }
      ]
    },
    {
      id: "F2-31",
      section: "2.2.6 Conversion",
      q: "Using x = ⌈k × (log b1 / log b2)⌉, which of the following minimum digit counts in the destination system are correct?",
      options: [
        { t: "4-digit decimal → binary: 14 bits", c: true, p: 34,
          e: "Correct. 4 × 3.32 = 13.29 → 14; 9999 needs 14 bits (2^13 − 1 = 8191 is too small)." },
        { t: "3-digit decimal → binary: 10 bits", c: true, p: 34,
          e: "Correct. 3 × 3.32 = 9.97 → 10; 999 < 1023." },
        { t: "5-digit decimal → octal: 6 digits", c: true, p: 34,
          e: "Correct. 5 × 1.107 = 5.54 → 6; 99999 = (303237)8." },
        { t: "7-digit decimal → hexadecimal: 6 digits", c: true, p: 34,
          e: "Correct. 7 × 0.830 = 5.81 → 6; 9999999 = (98967F)16." },
        { t: "3-digit octal → decimal: 3 digits", c: true, p: 34,
          e: "Correct. 3 × 0.903 = 2.71 → 3; (777)8 = 511." }
      ]
    },
    {
      id: "F2-32",
      section: "2.2.6 Conversion",
      q: "Treating the internet address 192.168.1.10 as a number in base 256 (dotted decimal notation), which of the following statements are true?",
      options: [
        { t: "Its decimal value is 3,232,235,786.", c: true, p: 41,
          e: "Correct. 192×256^3 + 168×256^2 + 1×256 + 10 = 3,221,225,472 + 11,010,048 + 256 + 10." },
        { t: "Its bit pattern is 11000000 10101000 00000001 00001010.", c: true, p: 41,
          e: "Correct. Each symbol is written as 8 bits: 192, 168, 1, 10." },
        { t: "Its hexadecimal value is (C0A8010A)16.", c: true, p: 41,
          e: "Correct. Each 8-bit group is two hex digits: C0 A8 01 0A." },
        { t: "Each symbol in this system ranges from 0 to 256.", c: false, p: 41,
          e: "Incorrect. Base 256 has 256 symbols, 0 to 255." },
        { t: "Each symbol occupies 8 bits of the 32-bit address.", c: true, p: 41,
          e: "Correct. 256 = 2^8, so each symbol is one byte." }
      ]
    },
    {
      id: "F2-33",
      section: "2.3 Non-positional Number Systems",
      q: "Which of the following statements about non-positional number systems (such as Roman numerals) are true?",
      options: [
        { t: "The value of each symbol is normally fixed, regardless of its position.", c: true, p: 35,
          e: "Correct. This is what distinguishes it from a positional system." },
        { t: "Roman numerals include a symbol for zero.", c: false, p: 36,
          e: "Incorrect. Romans used the word nulla, but the numerals have no zero digit." },
        { t: "A bar above a symbol multiplies its value by 1000.", c: true, p: 36,
          e: "Correct. For example V with a bar = 5000." },
        { t: "The bar may be placed above any of the seven symbols, including I.", c: false, p: 36,
          e: "Incorrect. The bar is used on the six symbols other than I." },
        { t: "Non-positional systems are widely used to store numbers inside computers.", c: false, p: 35,
          e: "Incorrect. They are not used in computers; they are reviewed only for comparison." }
      ]
    },
    {
      id: "F2-34",
      section: "2.3 Non-positional Number Systems",
      q: "Which of the following Roman numerals have the stated value?",
      options: [
        { t: "XLIV = 44", c: true, p: 35,
          e: "Correct. XL = 50 − 10 = 40; IV = 5 − 1 = 4." },
        { t: "MCMXCIX = 1999", c: true, p: 35,
          e: "Correct. M = 1000, CM = 900, XC = 90, IX = 9." },
        { t: "CDXC = 490", c: true, p: 35,
          e: "Correct. CD = 400, XC = 90." },
        { t: "LXXIX = 81", c: false, p: 35,
          e: "Incorrect. L + X + X + IX = 50 + 10 + 10 + 9 = 79 (IX is subtracted, not 11)." },
        { t: "XCIV = 96", c: false, p: 35,
          e: "Incorrect. XC = 90 and IV = 4, so the value is 94." }
      ]
    },
    {
      id: "F2-35",
      section: "2.3 Non-positional Number Systems",
      q: "Which of the following Roman numerals are **NOT** valid?",
      options: [
        { t: "IC (intended as 99)", c: true, p: 36,
          e: "Answer (not valid). A smaller symbol cannot be placed before one more than ten times its value (I or V cannot come before C); 99 = XCIX." },
        { t: "XM (intended as 990)", c: true, p: 36,
          e: "Answer (not valid). X cannot precede M (1000 > 10×10); 990 = CMXC." },
        { t: "IL (intended as 49)", c: true, p: 36,
          e: "Answer (not valid). I cannot precede L (50 > 10×1); 49 = XLIX." },
        { t: "XC", c: false, p: 36,
          e: "Valid (90), so not an answer. C is exactly ten times X." },
        { t: "CM", c: false, p: 36,
          e: "Valid (900), so not an answer. M is exactly ten times C." }
      ]
    },
    {
      id: "F2-36",
      section: "2.3 Non-positional Number Systems",
      q: "Which of the following decimal-to-Roman conversions are correct?",
      options: [
        { t: "49 → IL", c: false, p: 36,
          e: "Incorrect. I cannot be placed before L; 49 = XL + IX = XLIX." },
        { t: "2024 → MMXXIV", c: true, p: 36,
          e: "Correct. MM = 2000, XX = 20, IV = 4." },
        { t: "99 → IC", c: false, p: 36,
          e: "Incorrect. I cannot come before C; 99 = XC + IX = XCIX." },
        { t: "444 → CDXLIV", c: true, p: 36,
          e: "Correct. CD = 400, XL = 40, IV = 4." },
        { t: "38 → XXXIIX", c: false, p: 36,
          e: "Incorrect. 38 = XXX + VIII = XXXVIII; only a single smaller symbol is subtracted." }
      ]
    }
  ]
});
