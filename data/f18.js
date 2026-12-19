/*
 * Foundations Ch 18 — Theory of Computation
 */
QuizBank.register({
  id: "f18",
  title: "Foundations Ch 18 — Theory of Computation",
  pdfOffset: 444,
  questions: [
    {
      id: "F18-01",
      section: "18.1 Simple Language",
      q: "Which of the following are the basic statements (not macros) of the book's Simple Language?",
      options: [
        { t: "Increment statement: incr (X)", c: true, p: 446, e: "One of the three basic statements; it adds 1 to a variable." },
        { t: "Decrement statement: decr (X)", c: true, p: 446, e: "One of the three basic statements; it subtracts 1 from a variable." },
        { t: "Loop statement: while (X) { ... }", c: true, p: 446, e: "The third basic statement; it repeats its body while X is not 0." },
        { t: "X ← 0", c: false, p: 447, e: "This is the first macro, built from a while loop and decr (X); it is not a basic statement." },
        { t: "if X then A", c: false, p: 449, e: "The decision statement is the seventh macro, simulated with a while loop; it is not basic." }
      ]
    },
    {
      id: "F18-02",
      section: "18.1 Simple Language",
      q: "Which of the following statements about Simple Language are true?",
      options: [
        { t: "Its only data type is nonnegative integers.", c: true, p: 446, e: "The book uses only nonnegative integers; no other data type is needed for its purposes." },
        { t: "It is as powerful as a sophisticated language such as C.", c: true, p: 447, e: "With only three statements it can be shown to be as powerful as any language in use today." },
        { t: "It is as efficient as C.", c: false, p: 447, e: "The book says it is as powerful as C, but not necessarily as efficient." },
        { t: "The loop statement repeats its body while the value of the variable is not 0.", c: true, p: 446, e: "while (X) { ... } keeps iterating as long as X ≠ 0." },
        { t: "A macro is an instruction equivalent to a specific set of one or more ordinary instructions of the same language.", c: true, p: 447, e: "This is the book's definition of a macro (macroinstruction)." }
      ]
    },
    {
      id: "F18-03",
      section: "18.1 Simple Language",
      q: "After the following Simple Language program runs, which of the following are true?",
      code: "X ← 2\nY ← 3\nwhile (X)\n{\n  decr (X)\n  incr (Y)\n  incr (Y)\n}",
      options: [
        { t: "Y = 7", c: true, p: 448, e: "Each of the 2 iterations adds 2 to Y: 3 + 2×2 = 7." },
        { t: "X = 0", c: true, p: 447, e: "The loop only stops when X reaches 0 (2 → 1 → 0)." },
        { t: "The loop body is executed exactly 2 times.", c: true, p: 447, e: "X starts at 2 and is decremented once per iteration, so 2 iterations." },
        { t: "Y = 5", c: false, p: 448, e: "5 would result from one incr per iteration (the Y ← Y + X macro); here there are two incr (Y) per iteration, so Y = 7." },
        { t: "X = 2", c: false, p: 448, e: "The loop destroys X; restoring it would need extra code." }
      ]
    },
    {
      id: "F18-04",
      section: "18.1 Simple Language",
      q: "The macro Y ← X (Algorithm 18.6, without extra restoring code) runs with X = 5 and Y = 9 initially. Which of the following are true afterwards?",
      code: "Y ← 0\nwhile (X)\n{\n  decr (X)\n  incr (Y)\n}",
      options: [
        { t: "Y = 5", c: true, p: 448, e: "Y is first cleared to 0, then incremented once for each of the 5 iterations." },
        { t: "X = 0", c: true, p: 448, e: "The loop decrements X down to 0; the book notes extra code is needed to restore X." },
        { t: "Y = 14", c: false, p: 448, e: "That would be Y ← Y + X; here Y ← 0 clears Y first, so the old 9 is lost." },
        { t: "X = 5", c: false, p: 448, e: "X is consumed by the loop and ends at 0." },
        { t: "incr (Y) is executed 9 times.", c: false, p: 448, e: "The loop runs X = 5 times, so incr (Y) executes 5 times." }
      ]
    },
    {
      id: "F18-05",
      section: "18.1 Simple Language",
      q: "The macro Y ← Y × X (Algorithm 18.8) runs with Y = 3 and X = 4. Assume the inner macro Y ← Y + TEMP preserves TEMP. Which of the following are true?",
      code: "TEMP ← Y\nY ← 0\nwhile (X)\n{\n  decr (X)\n  Y ← Y + TEMP\n}",
      options: [
        { t: "Finally Y = 12", c: true, p: 449, e: "Y starts at 0 and TEMP = 3 is added 4 times: 4 × 3 = 12." },
        { t: "Finally X = 0", c: true, p: 449, e: "The outer loop decrements X from 4 down to 0." },
        { t: "TEMP holds 3, the original value of Y.", c: true, p: 448, e: "TEMP ← Y saves the original Y, because each addition needs it." },
        { t: "The outer loop iterates 4 times.", c: true, p: 449, e: "Once per unit of X = 4: multiplication as repeated addition." },
        { t: "Finally Y = 7", c: false, p: 449, e: "3 + 4 = 7 would be addition; the macro computes 3 × 4 = 12." }
      ]
    },
    {
      id: "F18-06",
      section: "18.1 Simple Language",
      q: "Using the macro Y ← Y^X (Algorithm 18.9, with macros that preserve their operands), which of the following input → result pairs are correct?",
      code: "TEMP ← Y\nY ← 1\nwhile (X)\n{\n  decr (X)\n  Y ← Y × TEMP\n}",
      options: [
        { t: "Y = 2, X = 3 → Y = 8", c: true, p: 449, e: "Y: 1 → 2 → 4 → 8 (2³ = 8)." },
        { t: "Y = 3, X = 2 → Y = 9", c: true, p: 449, e: "Y: 1 → 3 → 9 (3² = 9)." },
        { t: "Y = 5, X = 0 → Y = 1", c: true, p: 449, e: "Y ← 1, and the loop is skipped because X = 0, so Y = 1." },
        { t: "Y = 0, X = 0 → Y = 0", c: false, p: 449, e: "Y ← 1 is executed and the loop is skipped, so the macro leaves Y = 1, not 0." },
        { t: "Y = 0, X = 2 → Y = 0", c: true, p: 449, e: "TEMP = 0; Y: 1 → 1×0 = 0 → 0." }
      ]
    },
    {
      id: "F18-07",
      section: "18.1 Simple Language",
      q: "In Algorithm 18.8, the addition macro is expanded **literally** as Algorithm 18.7 (no code to restore the added variable). Starting with Y = 3 and X = 4, which of the following are true when the program ends?",
      code: "TEMP ← Y\nY ← 0\nwhile (X)\n{\n  decr (X)\n  while (TEMP)      // Y ← Y + TEMP, literal Alg. 18.7\n  {\n    decr (TEMP)\n    incr (Y)\n  }\n}",
      options: [
        { t: "Y = 3", c: true, p: 448, e: "The first outer iteration adds 3 and empties TEMP; the other 3 iterations add 0, so Y = 3." },
        { t: "Y = 12", c: false, p: 449, e: "12 would require TEMP to be restored after each addition; the literal Algorithm 18.7 destroys it." },
        { t: "TEMP = 0", c: true, p: 448, e: "The inner loop decrements TEMP to 0 in the first outer iteration." },
        { t: "X = 0", c: true, p: 449, e: "The outer loop still runs 4 times and decrements X to 0." },
        { t: "incr (Y) is executed 12 times.", c: false, p: 448, e: "It runs only 3 times (all in the first outer iteration). This is why the book says extra lines are needed to restore the added value." }
      ]
    },
    {
      id: "F18-08",
      section: "18.1 Simple Language",
      q: "Consider the macro \"if X then A\" (Algorithm 18.10). Which of the following statements are true?",
      code: "while (X)\n{\n  decr (X)\n  A\n}",
      options: [
        { t: "If X = 1, A is executed exactly once.", c: true, p: 449, e: "After the first iteration decr (X) makes X = 0, so the loop exits." },
        { t: "If X = 0, A is skipped.", c: true, p: 449, e: "The while loop is not entered when X is 0." },
        { t: "When X is 0 or 1, X is 0 after the macro.", c: true, p: 449, e: "Either the loop is skipped (X already 0) or decr makes it 0." },
        { t: "The macro is built only from the loop and decrement statements (plus the action A).", c: true, p: 449, e: "The decision statement is simulated with while and decr." },
        { t: "If X were 2 (outside the intended 0/1 range), the code as written would execute A twice.", c: true, p: 449, e: "The loop runs once per unit of X, so X = 2 gives two iterations; that is why X must be 0 or 1." }
      ]
    },
    {
      id: "F18-09",
      section: "18.1 Simple Language",
      q: "The macro X ← 3 (Algorithm 18.5) runs when X = 5. Which of the following are true?",
      code: "X ← 0        // while (X) { decr (X) }\nincr (X)\nincr (X)\nincr (X)",
      options: [
        { t: "Finally X = 3", c: true, p: 448, e: "X is first cleared, then incremented n = 3 times." },
        { t: "decr (X) is executed 5 times while clearing X.", c: true, p: 447, e: "The clearing loop runs until X = 0: 5 → 4 → 3 → 2 → 1 → 0." },
        { t: "Finally X = 8", c: false, p: 448, e: "X is cleared first, so the old value 5 is not kept: X = 3." },
        { t: "incr (X) is executed 5 times.", c: false, p: 448, e: "incr (X) is repeated n = 3 times." },
        { t: "The clearing loop body runs 3 times.", c: false, p: 447, e: "It runs once per unit of the old value, i.e. 5 times." }
      ]
    },
    {
      id: "F18-10",
      section: "18.1 Simple Language",
      q: "Which of the following statements about Simple Language are **NOT** true?",
      options: [
        { t: "The statement read X can be simulated by X ← n.", c: false, p: 450, e: "True statement (so not selected): input is simulated by assigning a value with X ← n." },
        { t: "Output is simulated by assuming the last variable used holds the value to be printed.", c: false, p: 450, e: "True statement (so not selected): this is how the book simulates output." },
        { t: "Simple Language is designed as a practical language for writing applications.", c: true, p: 450, e: "NOT true, so selected: the book stresses it is not practical and only serves to prove theorems." },
        { t: "Simple Language needs extra data types (e.g. real numbers) to be as powerful as C.", c: true, p: 446, e: "NOT true, so selected: nonnegative integers alone suffice; it is already as powerful as C." },
        { t: "More macros can be created, although this is not trivial.", c: false, p: 450, e: "True statement (so not selected): the book says creating other macros is possible but not trivial." }
      ]
    },
    {
      id: "F18-11",
      section: "18.1 Simple Language",
      q: "Which of the following Simple Language programs never terminate?",
      options: [
        { t: "X ← 1; while (X) { }", c: true, p: 461, e: "This is the book's example: the empty body never decrements X, so X stays 1 forever." },
        { t: "X ← 2; while (X) { decr (X) }", c: false, p: 447, e: "X goes 2 → 1 → 0 and the loop exits." },
        { t: "X ← 0; while (X) { }", c: false, p: 447, e: "X = 0, so the loop body is never entered and the program halts." },
        { t: "X ← 1; Y ← 0; while (X) { incr (Y) }", c: true, p: 461, e: "X is never changed inside the loop, so it stays 1 and Y grows forever." },
        { t: "X ← 2; while (X) { decr (X) decr (X) }", c: false, p: 447, e: "One iteration takes X from 2 to 0, then the loop exits." }
      ]
    },
    {
      id: "F18-12",
      section: "18.1 Simple Language",
      q: "Which of the following code fragments correctly simulates the macro Y ← Y − X (assume Y ≥ X; X may be destroyed)?",
      options: [
        { t: "while (X) { decr (X) decr (Y) }", c: true, p: 448, e: "Each iteration removes 1 from X and 1 from Y, X times in total; e.g. Y = 7, X = 3 → Y = 4." },
        { t: "while (X) { decr (X) incr (Y) }", c: false, p: 448, e: "This is Algorithm 18.7, Y ← Y + X." },
        { t: "while (Y) { decr (Y) decr (X) }", c: false, p: 448, e: "The loop is controlled by Y, so it runs Y times and drives Y to 0 (and would try to decrement X below 0)." },
        { t: "while (X) { decr (Y) }", c: false, p: 447, e: "X is never decremented, so the loop never terminates (for X > 0)." },
        { t: "Y ← 0; while (X) { decr (X) incr (Y) }", c: false, p: 448, e: "This is Algorithm 18.6, Y ← X." }
      ]
    },
    {
      id: "F18-13",
      section: "18.2 The Turing Machine",
      q: "Which of the following are the components of a Turing machine as described in the textbook?",
      options: [
        { t: "Tape", c: true, p: 450, e: "The tape holds a sequence of symbols and is assumed to be infinite." },
        { t: "Controller", c: true, p: 450, e: "The controller is a finite state automaton, the theoretical counterpart of the CPU." },
        { t: "Read/write head", c: true, p: 450, e: "The head points to the current symbol, reads/writes it, then moves." },
        { t: "Arithmetic logic unit (ALU)", c: false, p: 451, e: "Not a Turing machine component; ALUs belong to real CPUs (Chapter 5)." },
        { t: "Finite random-access memory", c: false, p: 450, e: "Modern computers use finite random-access storage; the Turing machine's memory (tape) is assumed infinite." }
      ]
    },
    {
      id: "F18-14",
      section: "18.2 The Turing Machine",
      q: "Which of the following statements about the tape of the book's Turing machine are true?",
      options: [
        { t: "The integer 7 is stored as 1111111.", c: true, p: 451, e: "Integers are in unary: seven 1s represent 7." },
        { t: "The absence of 1s represents 0.", c: true, p: 451, e: "In this unary arithmetic, an empty string of 1s means 0." },
        { t: "Two integers on the tape are separated by at least one blank.", c: true, p: 451, e: "Multiple integers are separated by at least one blank character." },
        { t: "The tape (memory) is assumed to be infinite.", c: true, p: 450, e: "Unlike real finite storage, the Turing machine's memory is assumed infinite." },
        { t: "The tape symbols are 0 and 1, and integers are stored in binary.", c: false, p: 450, e: "The book's machine accepts only a blank (b) and the digit 1, and stores integers in unary." }
      ]
    },
    {
      id: "F18-15",
      section: "18.2 The Turing Machine",
      q: "Which of the following statements about the Turing machine's controller and read/write head are true?",
      options: [
        { t: "The controller is a finite state automaton.", c: true, p: 451, e: "It has a predetermined finite number of states and changes state based on the input." },
        { t: "The controller is the theoretical counterpart of the CPU.", c: true, p: 451, e: "The book calls it the counterpart of the CPU in modern computers." },
        { t: "After reading and writing, the head moves left (L), right (R) or does not move (N).", c: true, p: 451, e: "Transition labels x/y/L, x/y/R and x/y/N give the three options." },
        { t: "With only the symbols b and 1, each state of the diagram has two paths out of it.", c: true, p: 451, e: "One path for reading a blank and one for reading a 1." },
        { t: "A transition table row has five columns: current state, read, write, move, new state.", c: true, p: 452, e: "Each row (instruction) is a 5-tuple such as (A, b, b, R, A)." }
      ]
    },
    {
      id: "F18-16",
      section: "18.2 The Turing Machine",
      q: "A Turing machine has the instructions (A, b, b, L, A), (A, 1, 1, R, B), (B, b, b, L, A), (B, 1, b, R, A). It is in state B with the head on the second 1 of the tape below. Which configuration results after **one** step?",
      code: "tape:  b 1 1 1 b\nhead:      ^\nstate: B",
      options: [
        { t: "Tape b 1 b 1 b, head on the third 1, state A", c: true, p: 452, e: "Only (B, 1, b, R, A) matches state B and symbol 1: write b, move right, go to state A." },
        { t: "Tape b 1 1 1 b, head on the third 1, state B", c: false, p: 452, e: "The matching instruction writes b over the 1 and changes the state to A." },
        { t: "Tape b 1 b 1 b, head on the first 1, state A", c: false, p: 452, e: "The move is R, not L." },
        { t: "Tape b 1 1 1 b, head on the third 1, state A", c: false, p: 452, e: "The current 1 is overwritten by b." },
        { t: "Tape b 1 b 1 b, head on the cell just written, state A", c: false, p: 452, e: "The head moves right after writing (R), so it does not stay on the cell." }
      ]
    },
    {
      id: "F18-17",
      section: "18.2 The Turing Machine",
      q: "The machine of Table 18.1 starts in state A with the head on the blank just left of the integer 2. Which of the following are true?",
      code: "(A, b, b, R, A)   (A, 1, 1, R, B)\n(B, b, 1, R, B)   (B, 1, b, N, C)\n(C, b, b, L, A)   (C, 1, 1, L, B)\n\ntape:  b b 1 1 b b b ...\nhead:    ^\nstate: A",
      options: [
        { t: "After step 2 the machine is in state B with the head on the second 1.", c: true, p: 452, e: "Step 1 (A,b,b,R,A) moves onto the first 1; step 2 (A,1,1,R,B) moves to the second 1 in state B." },
        { t: "Step 3 executes (B, 1, b, N, C).", c: true, p: 452, e: "State B reading 1 matches instruction 4: write b, no move, go to C." },
        { t: "After step 3 the tape holds a single 1.", c: true, p: 452, e: "The second 1 was overwritten by b: b b 1 b b b." },
        { t: "After step 4 the machine is in state A with the head on the remaining 1.", c: true, p: 452, e: "(C, b, b, L, A) moves the head left onto the remaining 1." },
        { t: "The machine eventually halts.", c: false, p: 452, e: "Step 5 (A,1,1,R,B) reaches a blank in state B; then (B, b, 1, R, B) writes 1s and moves right forever." }
      ]
    },
    {
      id: "F18-18",
      section: "18.2 The Turing Machine",
      q: "The book's Turing machine for incr (X) starts on the blank left of X and returns the head there before halting. How many steps (instructions executed) does it take? Which of the following are correct?",
      code: "(S1, b, b, R, S2)\n(S2, 1, 1, R, S2)\n(S2, b, 1, L, S3)\n(S3, 1, 1, L, S3)\n(S3, b, b, N, S4)",
      options: [
        { t: "X = 5 → 13 steps", c: true, p: 453, e: "1 (S1) + 5 (S2 over 1s) + 1 (write 1) + 5 (S3 back over the old 1s) + 1 (halt) = 2×5 + 3 = 13." },
        { t: "X = 0 → 3 steps", c: true, p: 469, e: "S1 moves right, S2 writes 1 on the blank and moves left, S3 reads b and halts: 3 steps, X = 1." },
        { t: "X = 3 → 8 steps", c: false, p: 454, e: "2×3 + 3 = 9 steps (Example 18.2 has 7 steps for X = 2)." },
        { t: "X = 2 → 6 steps", c: false, p: 454, e: "Example 18.2: 7 steps for X = 2." },
        { t: "In general it takes 2X + 2 steps.", c: false, p: 454, e: "It takes 2X + 3 steps (7 for X = 2)." }
      ]
    },
    {
      id: "F18-19",
      section: "18.2 The Turing Machine",
      q: "Which of the following statements about the book's Turing machines for incr (X) and decr (X) are true?",
      options: [
        { t: "The incr (X) controller has 4 states (start, move right, move left, halt).", c: true, p: 453, e: "States S1–S4: S1 start, S2 moving right, S3 moving left, S4 halting." },
        { t: "The incr (X) program has 6 instructions.", c: false, p: 453, e: "It has only five instructions." },
        { t: "The decr (X) program has 3 instructions.", c: true, p: 454, e: "(S1,b,b,R,S2), (S2,b,b,N,S3), (S2,1,b,N,S3)." },
        { t: "decr (X) deletes the rightmost 1 of X.", c: false, p: 455, e: "It blanks the first (leftmost) 1; deleting the last 1 would need a much longer program." },
        { t: "decr (X) applied to X = 0 leaves X = 0.", c: true, p: 454, e: "S1 moves right onto a blank; (S2, b, b, N, S3) halts without change, so X stays 0." }
      ]
    },
    {
      id: "F18-20",
      section: "18.2 The Turing Machine",
      q: "Which of the following statements about the book's Turing machine for the while loop (Figure 18.10) are true?",
      options: [
        { t: "Apart from the loop body, the program has 8 instructions.", c: true, p: 456, e: "Two for S1/S2 entry, one exit (S2→S3), two for MR, two for ML, and (BH, b, b, L, ML)." },
        { t: "States S1, S2 and S3 test X and exit the loop when X = 0, like the decr machine.", c: true, p: 455, e: "The book compares them to the three states of the decrement statement." },
        { t: "(S2, 1, b, R, MR) decrements X by blanking its leftmost 1.", c: true, p: 456, e: "This is the decrement part of each iteration." },
        { t: "After the body halts (BH), ML moves the head left over X's 1s back to state S1.", c: true, p: 455, e: "(BH, b, b, L, ML), (ML, 1, 1, L, ML), (ML, b, b, N, S1)." },
        { t: "X and the data processed by the body are separated by a single blank.", c: true, p: 455, e: "The book assumes this layout: b X b Data b." }
      ]
    },
    {
      id: "F18-21",
      section: "18.2 The Turing Machine",
      q: "The loop machine of Figure 18.10 is used for Y ← Y + X, with the incr machine (5 instructions) as its body (BS = its start state, BH = its halt state). The head starts on the blank left of X. Counting every executed instruction until S3, which totals are correct?",
      code: "Tape layout: b [X in unary] b [Y in unary] b b b ...\nLoop: (S1,b,b,R,S2) (S2,b,b,N,S3) (S2,1,b,R,MR) (MR,1,1,R,MR)\n      (MR,b,b,N,BS) (ML,1,1,L,ML) (ML,b,b,N,S1) (BH,b,b,L,ML)",
      options: [
        { t: "X = 1, Y = 2 → 14 steps", c: true, p: 456, e: "Iteration: S1, S2, MR(b) = 3; body incr on Y = 2: 7; BH, ML(b) = 2; then S1, S2 exit = 2. Total 3 + 7 + 2 + 2 = 14." },
        { t: "X = 2, Y = 3 → 34 steps", c: true, p: 457, e: "Iteration 1: 4 + 9 (incr Y = 3) + 3 = 16; iteration 2: 3 + 11 (incr Y = 4) + 2 = 16; exit 2. Total 34 (verified by simulation)." },
        { t: "X = 0, Y = 3 → 2 steps", c: true, p: 456, e: "(S1,b,b,R,S2) then (S2,b,b,N,S3): the loop exits immediately." },
        { t: "X = 2, Y = 1 → 30 steps", c: false, p: 457, e: "Iteration 1: 4 + 5 + 3 = 12; iteration 2: 3 + 7 + 2 = 12; exit 2. Total 26." },
        { t: "The body (incr on Y = k) takes 2k steps.", c: false, p: 454, e: "The incr machine takes 2k + 3 steps (9 for Y = 3, as in Figure 18.12 steps a–i)." }
      ]
    },
    {
      id: "F18-22",
      section: "18.2 The Turing Machine",
      q: "A Turing machine with instructions (A, b, b, R, B), (B, 1, b, R, B), (B, b, b, N, C) starts in state A on the leftmost blank of the tape below. What is the result?",
      code: "tape:  b 1 1 1 1 b\nhead:  ^\nstate: A",
      options: [
        { t: "All cells are blank; it halts in state C after 6 steps, with the head on the former right-hand delimiter.", c: true, p: 452, e: "1 step (A,b,b,R,B) + 4 steps erasing 1s + 1 step (B,b,b,N,C) = 6; the tape now holds 0 (this simulates X ← 0)." },
        { t: "All cells are blank; it halts in state C after 5 steps.", c: false, p: 452, e: "Erasing four 1s takes 4 steps, plus the first and the last step: 6 steps." },
        { t: "The tape is unchanged (b 1 1 1 1 b).", c: false, p: 452, e: "(B, 1, b, R, B) overwrites each 1 with b." },
        { t: "All cells are blank and the head is back on the leftmost blank.", c: false, p: 452, e: "No instruction moves left; the head stops on the right-hand blank (N move)." },
        { t: "The machine never halts.", c: false, p: 453, e: "State C has no instructions, so the machine halts on reaching it." }
      ]
    },
    {
      id: "F18-23",
      section: "18.2 The Turing Machine",
      q: "A Turing machine has instructions (A, 1, 1, R, A), (A, b, 1, R, B), (B, b, 1, L, C), (C, 1, 1, L, C), (C, b, b, R, D). It starts in state A on the first 1 of the tape below. Which of the following are true?",
      code: "tape:  b 1 1 b b b\nhead:    ^\nstate: A",
      options: [
        { t: "The final tape is b 1 1 1 1 b (the integer 4).", c: true, p: 451, e: "A moves over the two 1s, then A and B each write a 1 on the next two blanks: 2 + 2 = 4 in unary." },
        { t: "It halts in state D with the head on the first 1.", c: true, p: 452, e: "C moves left over all 1s to the left blank; (C, b, b, R, D) moves right onto the first 1, and D has no instructions." },
        { t: "It halts after 6 steps.", c: false, p: 452, e: "2 (A over 1s) + 1 + 1 (two writes) + 3 (C over 1s) + 1 (C, b) = 8 steps." },
        { t: "It computes X + 1.", c: false, p: 451, e: "It appends two 1s, so it computes X + 2." },
        { t: "It never halts.", c: false, p: 453, e: "State D has no instruction, so the machine halts." }
      ]
    },
    {
      id: "F18-24",
      section: "18.2 The Turing Machine",
      q: "Which of the following statements about the Church–Turing thesis are true?",
      options: [
        { t: "If an algorithm exists to do a symbol-manipulation task, then a Turing machine exists to do that task.", c: true, p: 459, e: "This is the statement of the thesis." },
        { t: "It is a thesis, not a theorem, so it cannot be proved mathematically.", c: true, p: 459, e: "A theorem can be proved; the book says this thesis probably never can be." },
        { t: "Turing proved it as a theorem in 1936.", c: false, p: 459, e: "It is only a thesis; 1936 is when Turing introduced the machine." },
        { t: "One argument for it: no algorithm has been found that cannot be simulated by a Turing machine.", c: true, p: 460, e: "This is the first supporting argument in the book (the second: all proved computing models are equivalent to the TM)." },
        { t: "It implies a Turing machine can solve the halting problem.", c: false, p: 462, e: "The halting problem has no algorithm, so the thesis gives no Turing machine for it." }
      ]
    },
    {
      id: "F18-25",
      section: "18.3 Gödel Numbers",
      q: "Using the book's code table (1–9 → 1–9, incr → A, decr → B, while → C, { → D, } → E, X → F), what is the Gödel number of the program \"incr (X4) incr (X4)\"?",
      options: [
        { t: "11487988", c: true, p: 460, e: "incr X 4 incr X 4 → (AF4AF4)16 = 11487988." },
        { t: "2804", c: false, p: 461, e: "(AF4)16 = 2804 is the Gödel number of a single incr (X4)." },
        { t: "5608", c: false, p: 461, e: "Gödel numbers are formed by concatenating hex codes, not by adding/multiplying: 2 × 2804 is meaningless." },
        { t: "(A4FA4F)16", c: false, p: 460, e: "Xn is coded as X then n, i.e. F then 4: AF4, not A4F." },
        { t: "3060", c: false, p: 461, e: "(BF4)16 = 3060 is decr (X4)." }
      ]
    },
    {
      id: "F18-26",
      section: "18.3 Gödel Numbers",
      q: "Interpret the following Gödel numbers using the book's scheme. Which interpretations are correct?",
      options: [
        { t: "191 → decr (X)", c: true, p: 461, e: "191 = (BF)16 → decr X." },
        { t: "2575 → incr (X)", c: true, p: 461, e: "2575 = (A0F)16; a hex digit 0 is ignored, giving A F → incr X." },
        { t: "3059 → decr (X3)", c: true, p: 461, e: "3059 = (BF3)16 → decr X 3." },
        { t: "250 does not represent a valid program.", c: true, p: 461, e: "250 = (FA)16 → \"X incr\", which does not follow the syntax, so it is not a valid program." },
        { t: "2802 → decr (X2)", c: false, p: 461, e: "2802 = (AF2)16 → incr (X2); decr (X2) is (BF2)16 = 3058." }
      ]
    },
    {
      id: "F18-27",
      section: "18.3 Gödel Numbers",
      q: "Which of the following is/are the Gödel number of the macro X3 ← 0, written as \"while (X3) { decr (X3) }\"?",
      options: [
        { t: "(CF3DBF3E)16", c: true, p: 460, e: "while → C, X3 → F3, { → D, decr → B, X3 → F3, } → E." },
        { t: "3476930366", c: true, p: 460, e: "(CF3DBF3E)16 converted to decimal = 3476930366." },
        { t: "(CFDBFE)16", c: false, p: 460, e: "That is \"while X { decr X }\", i.e. X ← 0 on the variable X, not X3." },
        { t: "(CF3DBF3)16", c: false, p: 460, e: "The closing brace } (E) is missing." },
        { t: "(C3FDB3FE)16", c: false, p: 460, e: "Xn is encoded as X followed by n: F3, not 3F." }
      ]
    },
    {
      id: "F18-28",
      section: "18.3 Gödel Numbers",
      q: "Which of the following statements about Gödel numbers are true?",
      options: [
        { t: "They let a program be used as a single data item input to another program.", c: true, p: 460, e: "First advantage listed: programs become input data." },
        { t: "They let programs be referred to by their integer representations.", c: true, p: 460, e: "Second advantage listed." },
        { t: "They can be used to show that some problems are unsolvable, since there are far more problems than programs.", c: true, p: 460, e: "Third advantage listed." },
        { t: "The book's Simple Language coding uses 15 symbols, each mapped to one hex digit.", c: true, p: 460, e: "Table 18.2: digits 1–9, incr, decr, while, {, }, X — 15 symbols coded 1–F." },
        { t: "A variable Xn is encoded as two symbols, X and n.", c: true, p: 460, e: "E.g. X3 is X and 3, coded F3." }
      ]
    },
    {
      id: "F18-29",
      section: "18.4 The Halting Problem",
      q: "Which of the following statements about the book's proof that the halting problem is unsolvable are true?",
      options: [
        { t: "It is a proof by contradiction: assume the testing program exists, then derive a contradiction.", c: true, p: 462, e: "The book assumes Test exists and shows this leads to a contradiction." },
        { t: "Strange consists of a copy of Test followed by an empty loop on Test's output X.", c: true, p: 462, e: "Step 2 builds Strange from Test plus while (X) { }." },
        { t: "If P terminates, Strange does not terminate.", c: true, p: 462, e: "Test outputs 1, so the empty loop while (X) { } runs forever." },
        { t: "Test outputs 1 when P does **not** terminate.", c: false, p: 462, e: "Test outputs 1 if P terminates and 0 if it does not." },
        { t: "The contradiction appears when Strange is given its own Gödel number as input.", c: true, p: 463, e: "Step 3: Strange terminates if and only if it does not terminate." }
      ]
    },
    {
      id: "F18-30",
      section: "18.5 The Complexity of Problems",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "If a problem is NP-complete, it has been proven that no polynomial-time algorithm exists for it. (not in the textbook)", c: true, p: 465, e: "NOT true, so selected: no such proof exists; whether NP-complete problems have polynomial algorithms (P = NP?) is an open question (not in the textbook)." },
        { t: "The halting problem is not solvable by a computer.", c: false, p: 462, e: "True statement (so not selected): the book proves the halting problem is unsolvable." },
        { t: "One way to prove a problem unsolvable is to show that solving it would make the halting problem solvable.", c: false, p: 464, e: "True statement (so not selected): this reduction method is given in the book." },
        { t: "The minimum number of states of a finite automaton recognizing octal numbers divisible by 3 is 8, one per octal digit. (not in the textbook)", c: true, p: 451, e: "NOT true, so selected: only the remainder mod 3 must be remembered, so 3 states suffice (not in the textbook)." },
        { t: "There are an infinite number of problems that cannot be solved by a computer.", c: false, p: 464, e: "True statement (so not selected): the halting problem is just one of them." }
      ]
    },
    {
      id: "F18-31",
      section: "18.5 The Complexity of Problems",
      q: "A computer executes one instruction per microsecond and the input size is n = 10 000. Which of the following run times is correct?",
      options: [
        { t: "O(n²) → 100 s", c: true, p: 465, e: "n² = 10⁸ instructions × 1 µs = 10⁸ µs = 100 s." },
        { t: "O(log₁₀ n) → 40 µs", c: false, p: 465, e: "log₁₀ 10 000 = 4, so 4 µs." },
        { t: "O(n) → 1 s", c: false, p: 465, e: "10⁴ instructions × 1 µs = 10 ms (1 s would need n = 10⁶)." },
        { t: "O(n³) → about 2.8 h", c: false, p: 465, e: "n³ = 10¹² µs = 10⁶ s ≈ 277.8 h (about 11.6 days)." },
        { t: "O(n³) → 10⁶ µs", c: false, p: 465, e: "10⁶ µs is 1 s; n³ = 10¹² µs." }
      ]
    },
    {
      id: "F18-32",
      section: "18.5 The Complexity of Problems",
      q: "According to the textbook, which of the following complexities are polynomial?",
      options: [
        { t: "O(n³)", c: true, p: 465, e: "O(n^k) with constant k is polynomial." },
        { t: "O(log n)", c: true, p: 465, e: "The book explicitly lists O(log n) among the polynomial complexities." },
        { t: "O(n^k), k a constant", c: true, p: 465, e: "This is the general polynomial form." },
        { t: "O(10ⁿ)", c: false, p: 465, e: "Given in the book as an example of non-polynomial complexity." },
        { t: "O(n!)", c: false, p: 465, e: "Non-polynomial: solvable only for very small inputs (fewer than about 100)." }
      ]
    }
  ]
});
