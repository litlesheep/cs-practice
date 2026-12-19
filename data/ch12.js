/*
 * Chapter 12 — Theory of Computation
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch12",
  title: "Chapter 12 — Theory of Computation",
  pdfOffset: 627, // 課本頁碼 628 = PDF 第 1 頁
  questions: [
    // ---------------- 12.1 Functions and Their Computation ----------------
    {
      id: "12-01",
      section: "12.1 Functions and Their Computation",
      q: "Which of the following statements about functions and their computation are true?",
      options: [
        { t: "A function assigns each possible input value a single output value.", c: true, p: 630,
          e: "Correct. This is the mathematical definition of a function used in the chapter." },
        { t: "Computing a function means determining the output value that the function assigns to a given input.", c: true, p: 630,
          e: "Correct. The book defines 'computing the function' exactly this way." },
        { t: "Any function can be represented completely by a finite table of input/output pairs.", c: false, p: 631,
          e: "False. The yards-to-meters table (Figure 12.1) is destined to be incomplete because there is no limit to the possible inputs." },
        { t: "The sine function cannot be described by algebraic manipulation of its input, so calculators must approximate it.", c: true, p: 631,
          e: "Correct. Trigonometric functions are the book's example of functions too complex for algebraic formulas; a calculator obtains a very good approximation." },
        { t: "The yards-to-meters conversion is noncomputable because its input/output table is infinite.", c: false, p: 631,
          e: "False. An infinite table only shows that tables are a weak technique; the conversion is easily computed by a formula, so it is computable." }
      ]
    },
    {
      id: "12-02",
      section: "12.1 Functions and Their Computation",
      q: "Which of the following statements about computable functions and decision problems are true?",
      options: [
        { t: "A noncomputable function is one for which no well-defined step-by-step process can determine its outputs from its inputs.", c: true, p: 632,
          e: "Correct. Such functions lie beyond the abilities of any algorithmic system." },
        { t: "A decision problem is a function that outputs only 1 or 0 (yes or no).", c: true, p: 632,
          e: "Correct. The book restricts decision problems to functions with outputs 1/0." },
        { t: "\"Is the number even?\" is an example of a decidable problem.", c: true, p: 632,
          e: "Correct. It is the book's own example: an algorithm answers yes/no correctly for every input." },
        { t: "An undecidable problem is one for which no algorithm can be constructed that always returns a correct yes/no answer.", c: true, p: 632,
          e: "Correct. This is the textbook definition of an undecidable function/problem." },
        { t: "The study of computable functions is the study of the ultimate capabilities of machines.", c: true, p: 632,
          e: "Correct. Because machines can only perform tasks described by algorithms, computable functions mark the limit of what machines can do." }
      ]
    },
    {
      id: "12-03",
      section: "12.1 Functions and Their Computation",
      q: "According to the textbook, which of the following are **NOT** able to express (compute) every computable function?",
      options: [
        { t: "A table of input/output pairs", c: true, p: 631,
          e: "Answer (NOT able). Many functions cannot be represented completely in tabular form, e.g. yards to meters." },
        { t: "Algebraic formulas", c: true, p: 631,
          e: "Answer (NOT able). Some functions, such as sine and cosine, are too complex to be described by algebraic manipulations." },
        { t: "Turing machines", c: false, p: 636,
          e: "Not an answer. By the Church–Turing thesis, Turing machines can compute all computable functions." },
        { t: "Bare Bones programs", c: false, p: 642,
          e: "Not an answer. Bare Bones can compute all Turing-computable functions, so it is a universal programming language." },
        { t: "Python programs", c: false, p: 642,
          e: "Not an answer. Python contains the Bare Bones features as its core, which makes it universal; its extra features only add convenience." }
      ]
    },

    // ---------------- 12.2 Turing Machines ----------------
    {
      id: "12-04",
      section: "12.2 Turing Machines",
      q: "Which of the following are components or properties of a Turing machine as described in the textbook?",
      options: [
        { t: "A control unit", c: true, p: 633,
          e: "Correct. The control unit reads and writes symbols on the tape (Figure 12.2)." },
        { t: "A tape divided into cells that extends indefinitely at both ends", c: true, p: 633,
          e: "Correct. The tape is unbounded in both directions." },
        { t: "A read/write head", c: true, p: 633,
          e: "Correct. The control unit accesses the tape through the read/write head." },
        { t: "A finite number of states, including a start state and a halt state", c: true, p: 633,
          e: "Correct. Computation begins in the start state and ceases when the halt state is reached." },
        { t: "A finite set of symbols, called the machine's alphabet, that the cells may contain", c: true, p: 633,
          e: "Correct. Each cell holds one symbol from this finite alphabet." }
      ]
    },
    {
      id: "12-05",
      section: "12.2 Turing Machines",
      q: "Which of the following statements about a single step of a Turing machine's computation are true?",
      options: [
        { t: "The machine observes the symbol in the current cell under the head.", c: true, p: 634,
          e: "Correct. Each step begins by reading the current cell." },
        { t: "The action taken depends on both the current state and the symbol in the current cell.", c: true, p: 634,
          e: "Correct. The program (transition table) is indexed by state and current cell content." },
        { t: "The head moves at most one cell to the left or right (or does not move).", c: true, p: 634,
          e: "Correct. A step possibly moves the head one cell left or right, then changes state." },
        { t: "The machine may write symbols into several arbitrary cells of the tape in one step.", c: false, p: 634,
          e: "False. Only the current cell is written in a step." },
        { t: "The machine may jump directly to any cell by its address, like random-access memory.", c: false, p: 634,
          e: "False. Tape access is sequential, one cell at a time; random access by address is not part of the model (not in the textbook)." }
      ]
    },
    {
      id: "12-06",
      section: "12.2 Turing Machines",
      q: "The Turing machine below (Figure 12.3, the incrementer) starts in state START with the given tape. Which statements are true when it halts?",
      code: "State     Read  Write  Move     Next state\nSTART     *     *      Left     ADD\nADD       0     1      Right    RETURN\nADD       1     0      Left     CARRY\nADD       *     *      Right    HALT\nCARRY     0     1      Right    RETURN\nCARRY     1     0      Left     CARRY\nCARRY     *     1      Left     OVERFLOW\nOVERFLOW  (any) *      Right    RETURN\nRETURN    0     0      Right    RETURN\nRETURN    1     1      Right    RETURN\nRETURN    *     *      No move  HALT\n\nInitial tape:  * 0 1 1 *\n(head on the rightmost *, state = START)",
      options: [
        { t: "The tape reads * 1 0 0 *", c: true, p: 634,
          e: "Correct. 011 (3) is incremented to 100 (4): ADD turns the last 1 into 0, CARRY turns the next 1 into 0, then CARRY turns 0 into 1." },
        { t: "The machine enters the CARRY state exactly twice.", c: true, p: 634,
          e: "Correct. State sequence: START → ADD → CARRY → CARRY → RETURN → RETURN → RETURN → HALT." },
        { t: "The machine enters the OVERFLOW state.", c: false, p: 634,
          e: "False. CARRY meets a 0 (not *) before reaching the left asterisk, so no overflow occurs." },
        { t: "Including the final transition into HALT, the machine performs 7 steps.", c: true, p: 635,
          e: "Correct. START→ADD, ADD→CARRY, CARRY→CARRY, CARRY→RETURN, RETURN→RETURN twice, RETURN→HALT = 7 steps (verified by simulation)." },
        { t: "When the machine halts, the head is on the rightmost asterisk.", c: true, p: 635,
          e: "Correct. RETURN moves right until it reads the right *, then halts with no move." }
      ]
    },
    {
      id: "12-07",
      section: "12.2 Turing Machines",
      q: "The incrementer Turing machine of Figure 12.3 starts in state START with the head on the rightmost asterisk of the tape  * 1 1 1 *  . What does the tape contain when the machine halts?",
      code: "State     Read  Write  Move     Next state\nSTART     *     *      Left     ADD\nADD       0     1      Right    RETURN\nADD       1     0      Left     CARRY\nADD       *     *      Right    HALT\nCARRY     0     1      Right    RETURN\nCARRY     1     0      Left     CARRY\nCARRY     *     1      Left     OVERFLOW\nOVERFLOW  (any) *      Right    RETURN\nRETURN    0     0      Right    RETURN\nRETURN    1     1      Right    RETURN\nRETURN    *     *      No move  HALT",
      options: [
        { t: "* 1 0 0 0 *", c: true, p: 634,
          e: "Correct. 111 (7) becomes 1000 (8): the three 1s become 0s in CARRY, CARRY writes 1 over the left *, OVERFLOW writes a new * to its left, then RETURN goes back right and halts (11 steps, verified by simulation)." },
        { t: "* 0 0 0 *", c: false, p: 634,
          e: "False. This ignores the carry out of the leftmost bit; the CARRY/OVERFLOW states extend the pattern to 1000." },
        { t: "* 1 1 1 1 *", c: false, p: 634,
          e: "False. Incrementing 7 gives 8 (1000), not 15 (1111)." },
        { t: "* 0 1 1 1 *", c: false, p: 634,
          e: "False. The bits are not shifted; they are changed by carrying." },
        { t: "The machine never halts on this tape.", c: false, p: 634,
          e: "False. The OVERFLOW state handles a carry into the left asterisk, and the machine halts with 1000 on the tape." }
      ]
    },
    {
      id: "12-08",
      section: "12.2 Turing Machines",
      q: "The Turing machine below starts in state START with the head on the rightmost asterisk of the tape  * 1 0 1 1 *  . What does the tape contain when it halts?",
      code: "State   Read  Write  Move     Next state\nSTART   *     *      Left     FLIP\nFLIP    0     1      Left     FLIP\nFLIP    1     0      Left     FLIP\nFLIP    *     *      No move  HALT",
      options: [
        { t: "* 0 1 0 0 *", c: true, p: 634,
          e: "Correct. FLIP moves left, inverting each bit (1011 → 0100), and halts at the left asterisk after 6 steps (verified by simulation)." },
        { t: "* 1 1 0 0 *", c: false, p: 634,
          e: "False. 1100 would be the result of incrementing 1011 (the Figure 12.3 machine), not of this table." },
        { t: "* 0 1 0 1 *", c: false, p: 634,
          e: "False. 0101 is the two's complement of 1011 (invert and add 1); this machine only inverts." },
        { t: "* 1 0 1 1 *", c: false, p: 634,
          e: "False. Every 0/1 cell visited is rewritten with the opposite bit." },
        { t: "* 1 1 0 1 *", c: false, p: 634,
          e: "False. This is 1011 reversed; the machine does not reverse the pattern." }
      ]
    },
    {
      id: "12-09",
      section: "12.2 Turing Machines",
      q: "Which of the following statements about the Church–Turing thesis are true?",
      options: [
        { t: "It conjectures that the Turing-computable functions are exactly the computable functions.", c: true, p: 636,
          e: "Correct. Turing's conjecture, now called the Church–Turing thesis." },
        { t: "It has been formally proved as a mathematical theorem.", c: false, p: 636,
          e: "False. It is a conjecture supported by much evidence and widely accepted, not a proved theorem." },
        { t: "It states that every function is computable by some Turing machine.", c: false, p: 636,
          e: "False. It concerns computable functions only; noncomputable functions such as the halting function exist." },
        { t: "A system that can compute all Turing-computable functions is considered as powerful as any computational system can be.", c: true, p: 636,
          e: "Correct. The thesis makes Turing machines the standard against which other computational systems are compared." },
        { t: "It implies that a sufficiently large Turing machine can solve the halting problem.", c: false, p: 645,
          e: "False. The halting problem is unsolvable by any algorithmic system, Turing machines included." }
      ]
    },

    // ---------------- 12.3 Universal Programming Languages ----------------
    {
      id: "12-10",
      section: "12.3 Universal Programming Languages",
      q: "Which of the following are actual statements of the Bare Bones language (not shorthand)?",
      options: [
        { t: "clear name", c: true, p: 638,
          e: "Correct. Assigns zero to the variable." },
        { t: "incr name", c: true, p: 638,
          e: "Correct. Increments the variable by one." },
        { t: "decr name", c: true, p: 638,
          e: "Correct. Decrements by one, except that a variable already at zero stays zero." },
        { t: "while name not 0:", c: true, p: 639,
          e: "Correct. The only control structure of Bare Bones." },
        { t: "copy name1 to name2", c: false, p: 641,
          e: "False. copy is only a shorthand for a sequence of while structures using an auxiliary variable (Figure 12.5)." }
      ]
    },
    {
      id: "12-11",
      section: "12.3 Universal Programming Languages",
      q: "Which of the following statements about the Bare Bones language are true?",
      options: [
        { t: "If Y is 0, executing decr Y leaves Y equal to 0.", c: true, p: 638,
          e: "Correct. decr never produces a negative value." },
        { t: "All variables represent bit patterns interpreted as nonnegative integers.", c: true, p: 637,
          e: "Correct. Thus all variables are of the same type." },
        { t: "Variables must be declared with a type before they are used.", c: false, p: 638,
          e: "False. As in Python, a programmer simply begins using a new variable name; there are no declarative statements." },
        { t: "The body of a while loop is terminated by an end statement.", c: false, p: 638,
          e: "False. In this edition, Bare Bones follows Python-inspired syntax: one statement per line, with indentation marking the loop body." },
        { t: "Bare Bones provides a built-in multiplication statement.", c: false, p: 639,
          e: "False. Multiplication must be programmed with nested while loops (Figure 12.4)." }
      ]
    },
    {
      id: "12-12",
      section: "12.3 Universal Programming Languages",
      q: "The Bare Bones program below (Figure 12.4) is run with X = 3 and Y = 4. Which statements are true after it terminates?",
      code: "clear Z\nwhile X not 0:\n  clear W\n  while Y not 0:\n    incr Z\n    incr W\n    decr Y\n  while W not 0:\n    incr Y\n    decr W\n  decr X",
      options: [
        { t: "Z = 12", c: true, p: 640,
          e: "Correct. The program computes X × Y = 3 × 4 = 12 (verified by simulation)." },
        { t: "X = 0", c: true, p: 639,
          e: "Correct. The program destroys the nonzero value of X (side effect noted in the book)." },
        { t: "Y = 0", c: false, p: 639,
          e: "False. Y = 4: the loop controlled by W restores Y after each pass of the outer loop." },
        { t: "W = 4", c: false, p: 640,
          e: "False. W = 0: the restoring loop decrements W back to 0." },
        { t: "The loop controlled by W has the effect of restoring the original value of Y.", c: true, p: 639,
          e: "Correct. This is exactly how the book explains the W loop." }
      ]
    },
    {
      id: "12-13",
      section: "12.3 Universal Programming Languages",
      q: "The Bare Bones program below is run with X = 7. What is the value of Z when it terminates?",
      code: "clear Z\nwhile X not 0:\n  decr X\n  decr X\n  incr Z",
      options: [
        { t: "3", c: false, p: 638,
          e: "False. This would be floor(7/2); but when X is 1, one more pass runs (decr on 0 leaves 0) and Z is incremented again." },
        { t: "3.5", c: false, p: 637,
          e: "False. Bare Bones variables are nonnegative integers only." },
        { t: "4", c: true, p: 638,
          e: "Correct. X: 7→5→3→1→0 (the last decr X on 0 leaves 0), so the loop runs 4 times; Z = ceil(7/2) = 4 (verified by simulation)." },
        { t: "7", c: false, p: 639,
          e: "False. Each pass removes two from X but adds only one to Z." },
        { t: "14", c: false, p: 643,
          e: "False. 14 = 2X would be produced by incrementing Z twice per pass (exercise 6 of Section 12.3)." }
      ]
    },
    {
      id: "12-14",
      section: "12.3 Universal Programming Languages",
      q: "Consider the Bare Bones program below, where X and Y are inputs and Z is the output. Which statements are true?",
      code: "copy X to Z\ncopy Y to Aux\nwhile Aux not 0:\n  decr Z\n  decr Aux",
      options: [
        { t: "For X = 7 and Y = 3, Z = 4.", c: true, p: 664,
          e: "Correct. Z starts at 7 and is decremented 3 times: 7 − 3 = 4." },
        { t: "For X = 3 and Y = 7, Z = 0.", c: true, p: 664,
          e: "Correct. Z reaches 0 after 3 decrements and decr leaves it at 0 for the remaining 4 passes." },
        { t: "The program computes Z = X + Y.", c: false, p: 641,
          e: "False. The addition program increments Z; this one decrements Z." },
        { t: "The program computes Z = |X − Y|.", c: false, p: 664,
          e: "False. For X = 3, Y = 7 it gives 0, not 4." },
        { t: "When X ≥ Y, the program computes Z = X − Y.", c: true, p: 664,
          e: "Correct. In general it computes max(X − Y, 0) (review problem 6)." }
      ]
    },
    {
      id: "12-15",
      section: "12.3 Universal Programming Languages",
      q: "Consider the Bare Bones program below (X and Y are inputs, Z is the output). Which statements are true?",
      code: "clear Z\ncopy X to Aux1\ncopy Y to Aux2\nwhile Aux1 not 0:\n  while Aux2 not 0:\n    decr Z\n    decr Aux2\n  decr Aux1",
      options: [
        { t: "Z is 0 when the program terminates, for every X and Y.", c: true, p: 664,
          e: "Correct. Z starts at 0 and is only decremented, and decr on 0 leaves 0. The function is the constant 0." },
        { t: "The program computes Z = X × Y.", c: false, p: 664,
          e: "False. Z is never incremented, and Aux2 is never restored as Y is in Figure 12.4." },
        { t: "With X = 4 and Y = 3, the statement decr Z executes exactly 3 times.", c: true, p: 664,
          e: "Correct. The inner loop runs 3 times in the first outer pass; Aux2 is then 0 and is never refilled, so later passes skip it (verified by simulation)." },
        { t: "The program terminates for all inputs.", c: true, p: 639,
          e: "Correct. Both loop variables are decremented inside their loops and eventually reach 0." },
        { t: "X and Y still hold their original values when the program terminates.", c: true, p: 641,
          e: "Correct. copy preserves the source variable, and the loops only modify Aux1, Aux2 and Z." }
      ]
    },
    {
      id: "12-16",
      section: "12.3 Universal Programming Languages",
      q: "Consider the Bare Bones program below. Which statements are true?",
      code: "clear Z\nincr Z\nwhile X not 0:\n  clear Z\n  clear X",
      options: [
        { t: "If X = 0 initially, then Z = 1 at the end.", c: true, p: 642,
          e: "Correct. The loop is skipped, leaving Z = 1. The program simulates 'invert X' into Z (exercise 1 of Section 12.3)." },
        { t: "If X = 6 initially, then Z = 0 at the end.", c: true, p: 642,
          e: "Correct. The loop body runs once: Z becomes 0 and X becomes 0, ending the loop." },
        { t: "If X = 6 initially, then Z = 1 at the end.", c: false, p: 642,
          e: "False. The loop body clears Z." },
        { t: "The program loops forever whenever X is not 0.", c: false, p: 639,
          e: "False. clear X inside the body makes X zero, so the loop exits after one pass." },
        { t: "X keeps its original value when the program ends.", c: false, p: 638,
          e: "False. If X was nonzero, clear X sets it to 0." }
      ]
    },
    {
      id: "12-17",
      section: "12.3 Universal Programming Languages",
      q: "Which of the following statements about the universality of Bare Bones are true?",
      options: [
        { t: "Bare Bones can express algorithms for computing all Turing-computable functions.", c: true, p: 642,
          e: "Correct. Researchers have shown this." },
        { t: "Combined with the Church–Turing thesis, any computable function can be computed by a Bare Bones program.", c: true, p: 642,
          e: "Correct. This is why Bare Bones is called a universal programming language." },
        { t: "The features of high-level languages beyond the Bare Bones core are included mainly for convenience.", c: true, p: 642,
          e: "Correct. The core ensures universality; other features add convenience, not power." },
        { t: "The one-statement program  incr X  computes the successor function.", c: true, p: 641,
          e: "Correct. It computes the same function as the incrementing Turing machine of Section 12.2." },
        { t: "Bare Bones could theoretically serve as a general-purpose programming language.", c: true, p: 642,
          e: "Correct. 'Theoretically', because it is far less convenient than Python or other high-level languages." }
      ]
    },

    // ---------------- 12.4 A Noncomputable Function ----------------
    {
      id: "12-18",
      section: "12.4 A Noncomputable Function",
      q: "Which of the following Bare Bones programs are self-terminating? (\";\" separates lines; indentation shows loop bodies.)",
      options: [
        { t: "while X not 0:  (body: incr X)", c: false, p: 644,
          e: "Not self-terminating. X starts with the program's (nonzero) encoding, and incr X keeps it nonzero forever." },
        { t: "clear X;  while X not 0:  (body: incr X)", c: true, p: 644,
          e: "Self-terminating. X is 0 when the while is reached, so the loop is skipped regardless of the initial value." },
        { t: "incr X;  decr Y", c: true, p: 648,
          e: "Self-terminating. There is no loop, so the program always terminates (exercise 1 of Section 12.4)." },
        { t: "while X not 0:  (body: decr X)", c: true, p: 665,
          e: "Self-terminating. X is decremented to 0 and the loop ends (review problem 19)." },
        { t: "while X not 0:  (empty body)", c: false, p: 665,
          e: "Not self-terminating. X starts nonzero and is never changed, so the loop never ends (review problem 18)." }
      ]
    },
    {
      id: "12-19",
      section: "12.4 A Noncomputable Function",
      q: "Which of the following statements about the halting problem are true?",
      options: [
        { t: "Self-reference is achieved by initializing all of a program's variables to the program's own encoded representation.", c: true, p: 644,
          e: "Correct. A program is self-terminating if it terminates when started this way." },
        { t: "Each Bare Bones program can be encoded with ASCII as one long bit pattern and interpreted as a nonnegative integer.", c: true, p: 644,
          e: "Correct. This (rather large) integer is used as the initial value of the variables (Figure 12.6)." },
        { t: "The halting problem asks for a single algorithm that decides, for any Bare Bones program, whether it is self-terminating.", c: true, p: 645,
          e: "Correct. This is the precise statement used in the book." },
        { t: "Because we can decide self-termination for some particular programs, the halting problem is solvable.", c: false, p: 645,
          e: "False. Insights about isolated programs do not give a single generic algorithm for all programs." },
        { t: "The halting function outputs 1 for a self-terminating program and 0 otherwise.", c: true, p: 645,
          e: "Correct. Its inputs are encoded Bare Bones programs; its outputs are 0 or 1." }
      ]
    },
    {
      id: "12-20",
      section: "12.4 A Noncomputable Function",
      q: "Which of the following statements about the textbook's proof that the halting function is not computable are true?",
      options: [
        { t: "It is a proof by contradiction that starts by assuming some Bare Bones program computes the halting function.", c: true, p: 646,
          e: "Correct. Since Bare Bones is universal, a computable halting function would have a Bare Bones program." },
        { t: "A new program is formed by attaching the statement  while X not 0:  (with an empty body) to the end, where X is the output variable.", c: true, p: 647,
          e: "Correct. See Figure 12.7." },
        { t: "If the new program were self-terminating, X would be 1 at the added loop, and the program would loop forever.", c: true, p: 647,
          e: "Correct. So a self-terminating new program would not be self-terminating." },
        { t: "If the new program were not self-terminating, X would be 0 at the added loop, and the program would halt.", c: true, p: 647,
          e: "Correct. So a non-self-terminating new program would be self-terminating." },
        { t: "Because the new program can be neither self-terminating nor not self-terminating, the original assumption must be false.", c: true, p: 647,
          e: "Correct. Hence the halting function is not computable and the halting problem is unsolvable." }
      ]
    },
    {
      id: "12-21",
      section: "12.4 A Noncomputable Function",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "The halting function is Turing computable.", c: true, p: 643,
          e: "Answer (NOT true). Section 12.4 identifies it as a function that is not Turing computable." },
        { t: "Problems whose solutions lie beyond the capabilities of any algorithmic system are called unsolvable problems.", c: false, p: 647,
          e: "Not an answer: this statement is true." },
        { t: "An undecidable problem may have particular instances that can be solved by an algorithm.", c: false, p: 645,
          e: "Not an answer: this statement is true; there is just no algorithm that solves all instances." },
        { t: "Solving the halting problem would require computing a noncomputable function.", c: false, p: 645,
          e: "Not an answer: this statement is true; that is how the book shows the problem is unsolvable." },
        { t: "Faster future computers will eventually be able to solve the halting problem.", c: true, p: 630,
          e: "Answer (NOT true). The halting problem is beyond today's as well as tomorrow's computers; speed does not help." }
      ]
    },

    // ---------------- 12.5 Complexity of Problems ----------------
    {
      id: "12-22",
      section: "12.5 Complexity of Problems",
      q: "Which of the following statements about measuring the complexity of a problem are true?",
      options: [
        { t: "The complexity of a problem is the complexity of the best (simplest) algorithm that solves it.", c: true, p: 651,
          e: "Correct. The (time) complexity of a problem is that of its best solution." },
        { t: "Time complexity counts the steps executed, not the number of instructions in the written program.", c: true, p: 650,
          e: "Correct. It is concerned with execution time, not program size." },
        { t: "A loop whose single-statement body executes 100 times counts as fewer steps than 50 individually written statements.", c: false, p: 650,
          e: "False. The loop is equivalent to 100 statements when executed, so it is considered more complex." },
        { t: "An algorithm with more branching in its written representation always has a higher time complexity.", c: false, p: 650,
          e: "False. A machine executes tangled instructions as easily as sequential ones; more complicated algorithms can be more efficient." },
        { t: "Saying a problem is in O(f(n)) means it has a solution in Θ(f(n)), although a better solution might exist.", c: true, p: 651,
          e: "Correct. Big O is used when the best solution is not known." }
      ]
    },
    {
      id: "12-23",
      section: "12.5 Complexity of Problems",
      q: "According to the textbook, what is the time complexity of the problem of sorting a list of n entries when nothing is known about the original order?",
      options: [
        { t: "Θ(n²)", c: false, p: 651,
          e: "False. This is insertion sort's complexity; it only shows the problem is in O(n²)." },
        { t: "Θ(n log₂ n)", c: true, p: 651,
          e: "Correct. Researchers have shown the sorting problem is in Θ(n log₂ n); merge sort is an optimal solution." },
        { t: "Θ(log₂ n)", c: false, p: 651,
          e: "False. This is the complexity of searching a sorted list (binary search)." },
        { t: "Θ(n)", c: false, p: 649,
          e: "False. This is the sequential search algorithm's complexity." },
        { t: "Θ(2ⁿ)", c: false, p: 655,
          e: "False. Exponential time; sorting belongs to P." }
      ]
    },
    {
      id: "12-24",
      section: "12.5 Complexity of Problems",
      q: "Which of the following statements about the merge sort algorithm (Figures 12.8–12.10) are true?",
      options: [
        { t: "Merging a list of length r with a list of length s needs no more than r + s comparisons.", c: true, p: 652,
          e: "Correct. Each comparison places one entry in the output list." },
        { t: "For n = 1000, the bound n⌈log₂ n⌉ gives at most 10,000 comparisons.", c: true, p: 654,
          e: "Correct. ⌈log₂ 1000⌉ = 10 (2¹⁰ = 1024), so 1000 × 10 = 10,000." },
        { t: "Sorting the list Alice, Bob, Carol, David with merge sort makes 4 comparisons.", c: true, p: 667,
          e: "Correct. Merge [Alice]+[Bob]: 1; [Carol]+[David]: 1; then [Alice,Bob]+[Carol,David]: Alice<Carol, Bob<Carol, first list exhausted: 2. Total 4 (verified by simulation)." },
        { t: "Merge sort is an optimal solution to the sorting problem in terms of time complexity.", c: true, p: 654,
          e: "Correct. It is in O(n log₂ n), matching the Θ(n log₂ n) complexity of sorting." },
        { t: "The number of tree levels that involve comparisons is about n/2.", c: false, p: 653,
          e: "False. It is at most ⌈log₂ n⌉, since the list is halved repeatedly." }
      ]
    },
    {
      id: "12-25",
      section: "12.5 Complexity of Problems",
      q: "Which of the following statements about growth rates are true?",
      options: [
        { t: "log₂ n is bounded by n.", c: true, p: 654,
          e: "Correct. Figure 12.11a." },
        { t: "n log₂ n is bounded by n².", c: true, p: 654,
          e: "Correct. Figure 12.11b." },
        { t: "2ⁿ is bounded by n¹⁰.", c: false, p: 655,
          e: "False. 2ⁿ is not bounded by any polynomial; eventually it exceeds every polynomial." },
        { t: "For n = 3, an algorithm taking n⁴ steps needs more steps than one taking 4ⁿ steps.", c: true, p: 667,
          e: "Correct. 3⁴ = 81 > 4³ = 64." },
        { t: "An algorithm taking n⁴ steps needs fewer steps than one taking 4ⁿ steps for every n ≥ 1.", c: false, p: 667,
          e: "False. n = 2 and n = 4 give ties (16 = 16, 256 = 256) and n = 3 favors 4ⁿ; n⁴ is smaller only for n = 1 and n ≥ 5 (review problem 40)." }
      ]
    },
    {
      id: "12-26",
      section: "12.5 Complexity of Problems",
      q: "In the textbook's subcommittee problem, every nonempty subset of a group of n people is listed as a subcommittee. Which statements are true?",
      options: [
        { t: "A group of 4 people has 15 subcommittees.", c: true, p: 655,
          e: "Correct. 2⁴ − 1 = 15." },
        { t: "A group of 10 people has 100 subcommittees.", c: false, p: 655,
          e: "False. 2¹⁰ − 1 = 1023." },
        { t: "A group of 3 people has 8 subcommittees.", c: false, p: 655,
          e: "False. 2³ − 1 = 7; the empty set is not counted as a subcommittee." },
        { t: "The problem belongs to P because each subcommittee is easy to write down.", c: false, p: 655,
          e: "False. Any algorithm needs at least 2ⁿ − 1 steps, which is not bounded by any polynomial." },
        { t: "Its complexity is large merely because of the size of its output.", c: true, p: 655,
          e: "Correct. The book contrasts it with problems that are complex even though they output only yes or no." }
      ]
    },
    {
      id: "12-27",
      section: "12.5 Complexity of Problems",
      q: "Which of the following statements about the classes P and NP are true?",
      options: [
        { t: "Every problem in P is also in NP.", c: true, p: 657,
          e: "Correct. A nondeterministic instruction can be added to any deterministic algorithm without affecting its performance." },
        { t: "It has been proved that P ≠ NP.", c: false, p: 657,
          e: "False. Whether all NP problems are also in P is an open question, perhaps the best known unsolved problem in computer science." },
        { t: "A deterministic polynomial-time solution to any one NP-complete problem would give polynomial-time solutions to all NP problems.", c: true, p: 657,
          e: "Correct. This is the defining property of NP-complete problems; then NP would equal P." },
        { t: "The traveling salesperson problem is NP-complete.", c: true, p: 658,
          e: "Correct. The book uses it as its NP-complete example." },
        { t: "Every problem that is not in P is unsolvable.", c: false, p: 655,
          e: "False. Solvable problems that are not in P are called intractable; they are solvable in theory but impractical." }
      ]
    },
    {
      id: "12-28",
      section: "12.5 Complexity of Problems",
      q: "Which of the following problems are NP-complete?",
      options: [
        { t: "The traveling salesperson problem", c: true, p: 658,
          e: "Correct. An NP-complete problem (Section 12.5)." },
        { t: "The knapsack problem (find numbers in a list whose sum is a given value)", c: true, p: 667,
          e: "Correct. Review problem 45 states it is NP-complete." },
        { t: "Sorting a list of n numbers", c: false, p: 654,
          e: "False. Sorting is in P (Θ(n log₂ n)); proving a problem in P to be NP-complete would imply P = NP (not in the textbook)." },
        { t: "Searching a sorted list with binary search", c: false, p: 651,
          e: "False. Searching is in Θ(log₂ n), a polynomial problem." },
        { t: "The halting problem", c: false, p: 647,
          e: "False. It is unsolvable, so it is not in NP at all; NP problems can be solved by a nondeterministic algorithm in polynomial time." }
      ]
    },
    {
      id: "12-29",
      section: "12.5 Complexity of Problems",
      q: "Which of the following statements about deterministic and nondeterministic algorithms are true?",
      options: [
        { t: "\"Go to the next intersection and turn either right or left\" is a nondeterministic instruction.", c: true, p: 659,
          e: "Correct. The person following it must decide using his or her own judgment." },
        { t: "\"Turn right or left depending on what the person on the corner tells you\" is a nondeterministic instruction.", c: false, p: 659,
          e: "False. The follower is told what to do, so it is deterministic." },
        { t: "The nondeterministic TSP \"algorithm\" (pick a path, compare its length with the budget) takes exponential time as the number of cities grows.", c: false, p: 657,
          e: "False. Picking a path and summing its length are proportional to the number of cities, so it runs in polynomial time." },
        { t: "A deterministic algorithm executed repeatedly with the same input performs the same actions each time.", c: true, p: 659,
          e: "Correct. A nondeterministic one might act differently under identical conditions." },
        { t: "A nondeterministic \"algorithm\" is an algorithm in the strict technical sense.", c: false, p: 656,
          e: "False. Its first instruction is ambiguous, so it is not an algorithm in the technical sense." }
      ]
    },

    // ---------------- 12.6 Public-Key Cryptography ----------------
    {
      id: "12-30",
      section: "12.6 Public-Key Cryptography",
      q: "Which of the following modular arithmetic results are correct?",
      options: [
        { t: "24 % 7 = 3", c: true, p: 660,
          e: "Correct. 24 = 3 × 7 + 3." },
        { t: "14 % 7 = 0", c: true, p: 660,
          e: "Correct. 14 = 2 × 7 + 0." },
        { t: "4 % 9 = 4", c: true, p: 660,
          e: "Correct. x % m = x whenever 0 ≤ x ≤ m − 1." },
        { t: "2⁸ % 15 = 1", c: true, p: 661,
          e: "Correct. With p = 3, q = 5: (p − 1)(q − 1) = 8, and 256 = 17 × 15 + 1." },
        { t: "100 % 7 = 2", c: true, p: 660,
          e: "Correct. 100 = 14 × 7 + 2." }
      ]
    },
    {
      id: "12-31",
      section: "12.6 Public-Key Cryptography",
      q: "In an RSA public-key system, which of the following values must **NOT** be made public?",
      options: [
        { t: "p", c: true, p: 663,
          e: "Answer. p is kept private; it is used only to construct the system (Figure 12.14)." },
        { t: "q", c: true, p: 663,
          e: "Answer. q is kept private; knowing p and q would let an adversary compute d." },
        { t: "d", c: true, p: 662,
          e: "Answer. d is part of the private (decrypting) keys." },
        { t: "e", c: false, p: 662,
          e: "Not an answer. e is a public (encrypting) key." },
        { t: "n", c: false, p: 662,
          e: "Not an answer. n is distributed with e as part of the public encrypting keys (it is also used for decrypting)." }
      ]
    },
    {
      id: "12-32",
      section: "12.6 Public-Key Cryptography",
      q: "The textbook's RSA example uses p = 7, q = 13, n = 91, e = 5 and d = 29. Which statements are true?",
      options: [
        { t: "The message 10111 (23) encrypts to 100 (4).", c: true, p: 662,
          e: "Correct. 23⁵ = 6,436,343 and 6,436,343 % 91 = 4." },
        { t: "The message 101 (5) encrypts to 11111 (31).", c: true, p: 663,
          e: "Correct. 5⁵ = 3125 = 34 × 91 + 31 (verified with Python)." },
        { t: "The ciphertext 10 (2) decrypts to 100000 (32).", c: true, p: 663,
          e: "Correct. 2²⁹ % 91 = 32 (verified with Python)." },
        { t: "e × d = 145 = 2(p − 1)(q − 1) + 1", c: true, p: 662,
          e: "Correct. 5 × 29 = 145 = 2 × 6 × 12 + 1, so k = 2." },
        { t: "Anyone who knows n and e can recover m from c as easily as they can encrypt.", c: false, p: 662,
          e: "False. Knowing how to encrypt does not allow one to decrypt; that requires d." }
      ]
    },
    {
      id: "12-33",
      section: "12.6 Public-Key Cryptography",
      q: "An RSA system is built from the primes p = 7 and q = 19 with encrypting key e = 5. Which statements are true?",
      options: [
        { t: "n = 133", c: true, p: 661,
          e: "Correct. n = p × q = 7 × 19 = 133." },
        { t: "(p − 1)(q − 1) = 108", c: true, p: 661,
          e: "Correct. 6 × 18 = 108." },
        { t: "d = 65", c: true, p: 663,
          e: "Correct. We need 5d = 108k + 1: k = 1 gives 109, k = 2 gives 217 (not divisible by 5), k = 3 gives 325 = 5 × 65." },
        { t: "The message m = 2 encrypts to c = 32.", c: true, p: 662,
          e: "Correct. 2⁵ = 32 and 32 % 133 = 32." },
        { t: "Decrypting c = 32 with d = 65 gives back m = 2.", c: true, p: 662,
          e: "Correct. 32⁶⁵ % 133 = 2 (verified with Python)." }
      ]
    },
    {
      id: "12-34",
      section: "12.6 Public-Key Cryptography",
      q: "The public keys of an RSA system are n = 3233 and e = 17. Which statements are true?",
      options: [
        { t: "3233 = 61 × 53", c: true, p: 667,
          e: "Correct. Factoring n reveals p and q (review problem 50)." },
        { t: "The private key d is 2753.", c: true, p: 663,
          e: "Correct. (p − 1)(q − 1) = 60 × 52 = 3120, and 17 × 2753 = 46,801 = 15 × 3120 + 1 (verified with Python)." },
        { t: "(p − 1)(q − 1) = 3232", c: false, p: 661,
          e: "False. It is 60 × 52 = 3120; 3232 is just n − 1." },
        { t: "d = 17, because the private key always equals the public key e.", c: false, p: 661,
          e: "False. d is chosen so that e × d = k(p − 1)(q − 1) + 1; here d = 2753." },
        { t: "d can be obtained efficiently without factoring n by computing 3233 % 17.", c: false, p: 663,
          e: "False. 3233 % 17 = 3 is meaningless here; the known way is to factor n, which is slow for large n." }
      ]
    },
    {
      id: "12-35",
      section: "12.6 Public-Key Cryptography",
      q: "An RSA system uses p = 5, q = 11 (n = 55) and e = 3. What is the ciphertext c for the message m = 7?",
      options: [
        { t: "13", c: true, p: 662,
          e: "Correct. c = 7³ % 55 = 343 % 55 = 343 − 6 × 55 = 13. (Check: d = 27 since 3 × 27 = 81 = 2 × 40 + 1, and 13²⁷ % 55 = 7.)" },
        { t: "21", c: false, p: 662,
          e: "False. 21 = 7 × 3; encryption uses exponentiation mᵉ, not multiplication." },
        { t: "343", c: false, p: 662,
          e: "False. 343 = 7³ has not been reduced mod n = 55." },
        { t: "27", c: false, p: 661,
          e: "False. 27 is the decrypting key d, not the ciphertext." },
        { t: "7", c: false, p: 662,
          e: "False. Encryption changes the value: 7³ % 55 = 13." }
      ]
    },
    {
      id: "12-36",
      section: "12.6 Public-Key Cryptography",
      q: "Which of the following statements about the security of RSA are true?",
      options: [
        { t: "Its security relies on the difficulty of factoring n into p and q.", c: true, p: 663,
          e: "Correct. Factoring n would reveal p and q, from which d can be found." },
        { t: "If p and q need hundreds of binary digits, the best known factoring algorithms would take years.", c: true, p: 663,
          e: "Correct. So the message remains secure long after its significance has deteriorated." },
        { t: "A message whose value is not less than n is chopped into smaller segments that are encrypted individually.", c: true, p: 662,
          e: "Correct. RSA requires m < n." },
        { t: "Knowing the encrypting keys n and e directly lets anyone decrypt intercepted messages.", c: false, p: 662,
          e: "False. The encrypting keys can be widely distributed; only the holder of d can decrypt." },
        { t: "If efficient solutions to problems like the traveling salesperson problem were found, such encryption systems could be compromised.", c: true, p: 657,
          e: "Correct. The book notes that the integrity of these systems relies on the enormous time needed for such problems." }
      ]
    }
  ]
});
