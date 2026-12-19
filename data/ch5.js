/*
 * Chapter 5 — Algorithms
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch5",
  title: "Chapter 5 — Algorithms",
  pdfOffset: 257, // 課本頁碼 258 = PDF 第 1 頁
  questions: [
    // ---------------- 5.1 The Concept of an Algorithm ----------------
    {
      id: "5-01",
      section: "5.1 The Concept of an Algorithm",
      q: "According to the formal definition of an algorithm (Figure 5.1), which of the following are required properties of an algorithm?",
      options: [
        { t: "Its steps are ordered.", c: true, p: 261,
          e: "Correct. The definition requires an ordered set of steps, i.e., a well-established order of execution." },
        { t: "Its steps are executable (effective).", c: true, p: 261,
          e: "Correct. Each step must be doable; computer scientists use the term effective for this." },
        { t: "Its steps are unambiguous.", c: true, p: 261,
          e: "Correct. The state of the process must uniquely and completely determine the action of each step." },
        { t: "It defines a terminating process.", c: true, p: 262,
          e: "Correct. Execution of an algorithm must lead to an end." },
        { t: "It is expressed in a formal programming language.", c: false, p: 262,
          e: "Incorrect. An algorithm is abstract and distinct from its representation; it can be written as a formula, in English, as a circuit, etc." }
      ]
    },
    {
      id: "5-02",
      section: "5.1 The Concept of an Algorithm",
      q: "Which of the following sets of instructions fail to be an algorithm in the strict (formal) sense?",
      options: [
        { t: "Make a list of all the positive integers.", c: true, p: 261,
          e: "Fails: there are infinitely many positive integers, so the step is not executable (not effective)." },
        { t: "Step 1: Put a coin from your pocket on the table. Step 2: Return to Step 1.", c: true, p: 263,
          e: "Fails: the process never terminates (Section 5.1 Questions & Exercises)." },
        { t: "Divide 1 by 3 with long division until the remainder becomes zero.", c: true, p: 262,
          e: "Fails: long division of 1 by 3 never terminates (0.333...), so calling it an algorithm is technically a misuse of the term." },
        { t: "Count = 0; while (Count != 6): Count = Count + 2", c: false, p: 283,
          e: "This IS an algorithm: Count takes 0, 2, 4, 6, so the termination condition Count == 6 is reached after 3 iterations." },
        { t: "Multiply the Celsius reading by 9/5 and then add 32.", c: false, p: 262,
          e: "This IS an algorithm (Celsius-to-Fahrenheit conversion): ordered, executable, unambiguous and terminating." }
      ]
    },
    {
      id: "5-03",
      section: "5.1 The Concept of an Algorithm",
      q: "Which of the following statements about the terms in the formal definition of an algorithm are true?",
      options: [
        { t: "Saying a step is \"effective\" means that the step is doable.", c: true, p: 261,
          e: "True. Effective is the term computer scientists use for executable." },
        { t: "Unambiguous steps may require creative skills from the person executing them.", c: false, p: 262,
          e: "False. Unambiguous means executing each step requires only the ability to follow directions, not creative skills." },
        { t: "Parallel algorithms are not algorithms, because they violate the requirement that steps be ordered.", c: false, p: 261,
          e: "False. Parallel algorithms are still ordered; they simply have multiple threads of steps executed by different processors." },
        { t: "In a circuit such as a flip-flop, the steps are ordered by cause and effect.", c: true, p: 261,
          e: "True. Each gate performs one step, and the action propagates through the circuit by cause and effect." },
        { t: "Nondeterministic algorithms conform to the unambiguity requirement of Figure 5.1.", c: false, p: 262,
          e: "False. Nondeterministic \"algorithms\" are exactly those that do NOT conform to this restriction (studied in Chapter 12)." }
      ]
    },
    {
      id: "5-04",
      section: "5.1 The Concept of an Algorithm",
      q: "Which of the following statements about algorithms, programs, and processes are true?",
      options: [
        { t: "A program is a representation of an algorithm.", c: true, p: 263,
          e: "True. In computing, a program usually means a formal representation of an algorithm designed for a computer to execute." },
        { t: "A process is the activity of executing an algorithm (program).", c: true, p: 263,
          e: "True. A process was defined in Chapter 3 as the activity of executing a program, which is the same as executing the algorithm it represents." },
        { t: "F = (9/5)C + 32 and an electronic circuit doing the same conversion represent the same algorithm.", c: true, p: 262,
          e: "True. The underlying algorithm is the same; only the representations differ." },
        { t: "Translating a program into another language changes the underlying algorithm.", c: false, p: 262,
          e: "False. Like translating a book does not change the story, changing the representation does not change the algorithm." },
        { t: "Program, algorithm, and process are three names for exactly the same entity.", c: false, p: 263,
          e: "False. They are distinct yet related: the program represents the algorithm, the process executes it." }
      ]
    },
    // ---------------- 5.2 Algorithm Representation ----------------
    {
      id: "5-05",
      section: "5.2 Algorithm Representation",
      q: "Which of the following statements about primitives are true?",
      options: [
        { t: "A primitive is a well-defined building block from which algorithm representations are constructed.", c: true, p: 265,
          e: "True. This is the textbook's definition of a primitive." },
        { t: "Primitives plus rules for combining them constitute a programming language.", c: true, p: 265,
          e: "True. A collection of primitives with combination rules constitutes a programming language." },
        { t: "Requiring algorithms to be described in terms of primitives establishes a uniform level of detail.", c: true, p: 265,
          e: "True. Precise primitives remove ambiguity and fix the level of detail." },
        { t: "Higher-level primitives can be constructed as abstract tools from lower-level primitives.", c: true, p: 266,
          e: "True. High-level language primitives are built from the machine's lower-level instructions." },
        { t: "A primitive in one context (e.g., the while statement) may be a composite of primitives in another (machine instructions).", c: true, p: 272,
          e: "True. The while statement is a primitive in pseudocode but is implemented as several machine-language instructions (Section 5.2 Q&E)." }
      ]
    },
    {
      id: "5-06",
      section: "5.2 Algorithm Representation",
      q: "Which of the following describe the **semantics** (rather than the syntax) of a primitive?",
      options: [
        { t: "The word \"air\" consists of three symbols.", c: false, p: 265,
          e: "Syntax: this is the symbolic representation of the primitive." },
        { t: "\"Air\" means a gaseous substance that surrounds the world.", c: true, p: 265,
          e: "Semantics: the meaning of the primitive." },
        { t: "A function header is written as def name(): with the keyword def.", c: false, p: 270,
          e: "Syntax: it describes how the structure is written." },
        { t: "A while statement checks its condition and, if true, performs the activity and checks again.", c: true, p: 269,
          e: "Semantics: it describes what the structure means/does." },
        { t: "The condition of an if statement is followed by a colon and the activity is indented.", c: false, p: 268,
          e: "Syntax: colons and indentation are the notation, not the meaning." }
      ]
    },
    {
      id: "5-07",
      section: "5.2 Algorithm Representation",
      q: "Which of the following statements about pseudocode are true?",
      options: [
        { t: "Pseudocode is a notational system in which ideas can be expressed informally during algorithm development.", c: true, p: 266,
          e: "True. This is the textbook's definition of pseudocode." },
        { t: "Pseudocode is easier for humans to understand than a programming language but more precise than natural language.", c: true, p: 266,
          e: "True. This is stated as pseudocode's advantage." },
        { t: "A pseudocode must have a consistent, concise notation for recurring semantic structures.", c: true, p: 266,
          e: "True. This is the one essential property required of any pseudocode." },
        { t: "Pseudocode must be compiled into machine language before it is a valid algorithm representation.", c: false, p: 266,
          e: "False. Pseudocode is an informal notation for humans; it is not meant to be compiled." },
        { t: "Every algorithm can be constructed using only sequencing, selection, and iteration.", c: true, p: 269,
          e: "True. These three are the building blocks of algorithms (Essential Knowledge statement)." }
      ]
    },
    {
      id: "5-08",
      section: "5.2 Algorithm Representation",
      q: "Consider the following pseudocode. Which of the following statements are true?",
      code: "if (not raining):\n  if (temperature == hot):\n    go swimming\n  else:\n    play golf\nelse:\n  watch television",
      options: [
        { t: "If it is raining and hot, the result is \"watch television\".", c: true, p: 269,
          e: "True. raining makes the outer condition false, so the outer else runs." },
        { t: "If it is not raining and not hot, the result is \"play golf\".", c: true, p: 269,
          e: "True. Outer condition true, inner condition false, so the inner else runs." },
        { t: "If it is raining and not hot, the result is \"play golf\".", c: false, p: 269,
          e: "False. When raining, only the outer else (watch television) is executed." },
        { t: "When it is raining, the temperature is never tested.", c: true, p: 269,
          e: "True. The temperature test is nested inside the outer if and is only asked when it is not raining." },
        { t: "The line \"else: play golf\" belongs to the inner if-statement.", c: true, p: 269,
          e: "True. Indentation shows that this else belongs to the inner if." }
      ]
    },
    {
      id: "5-09",
      section: "5.2 Algorithm Representation",
      q: "How many times is \"Hello\" printed when the following function is called?",
      code: "def Greetings():\n  Count = 5\n  while (Count > 1):\n    print the message \"Hello\"\n    Count = Count - 2",
      options: [
        { t: "1", c: false, p: 270,
          e: "Incorrect. Count = 5 > 1 prints once, then Count = 3 > 1 prints again." },
        { t: "2", c: true, p: 270,
          e: "Correct. Count = 5 (print), Count = 3 (print), Count = 1 (1 > 1 is false, stop): 2 times. Compare Figure 5.4." },
        { t: "3", c: false, p: 270,
          e: "Incorrect. Count takes 5, 3, 1; the body runs only for 5 and 3." },
        { t: "5", c: false, p: 270,
          e: "Incorrect. Count decreases by 2, not 1, and stops when it is no longer greater than 1." },
        { t: "Infinitely many times (the loop never terminates)", c: false, p: 270,
          e: "Incorrect. Count reaches 1 and the condition Count > 1 becomes false." }
      ]
    },
    {
      id: "5-10",
      section: "5.2 Algorithm Representation",
      q: "Which of the following statements about functions and naming in the textbook's pseudocode are true?",
      options: [
        { t: "The keyword def announces the name of a function.", c: true, p: 270,
          e: "True. Following Python, a pseudocode unit begins with def name():." },
        { t: "Parameters are generic names listed in parentheses after the function name.", c: true, p: 271,
          e: "True. E.g., def Sort(List): where List is a parameter." },
        { t: "EstimatedArrivalTime is an example of camel casing.", c: false, p: 271,
          e: "False. That is Pascal casing; camel casing keeps the first letter lowercase (estimatedArrivalTime)." },
        { t: "Pascal casing was popularized by users of the C language.", c: false, p: 271,
          e: "False. It was popularized by users of the Pascal programming language (hence the name)." },
        { t: "A sorting function should name the specific list to be sorted inside its body.", c: false, p: 271,
          e: "False. Functions should be generic; the list is referred to through a parameter." }
      ]
    },
    // ---------------- 5.3 Algorithm Discovery ----------------
    {
      id: "5-11",
      section: "5.3 Algorithm Discovery",
      q: "Which of the following is/are **NOT** among G. Polya's problem-solving phases?",
      options: [
        { t: "Understand the problem.", c: false, p: 273,
          e: "This IS Polya's Phase 1, so it is not an answer." },
        { t: "Devise a plan for solving the problem.", c: false, p: 273,
          e: "This IS Polya's Phase 2, so it is not an answer." },
        { t: "Prove that the problem has a unique solution before planning.", c: true, p: 273,
          e: "Answer (NOT a phase). Polya's four phases contain no such step (not in the textbook)." },
        { t: "Carry out the plan.", c: false, p: 273,
          e: "This IS Polya's Phase 3, so it is not an answer." },
        { t: "Draw a flowchart of the solution.", c: true, p: 273,
          e: "Answer (NOT a phase). Phase 4 is evaluating the solution for accuracy and its potential as a tool for other problems." }
      ]
    },
    {
      id: "5-12",
      section: "5.3 Algorithm Discovery",
      q: "Which of the following statements about the problem-solving process are true?",
      options: [
        { t: "Polya's phases are steps that must be followed strictly in order.", c: false, p: 273,
          e: "False. They are phases completed sometime during the solution process, not steps to be followed." },
        { t: "Successful problem solvers often start Phase 2 before Phase 1 is completely finished.", c: true, p: 273,
          e: "True. Strategies are often formulated before the problem is fully understood." },
        { t: "Problem solving itself has been reduced to an algorithm.", c: false, p: 272,
          e: "False. This has been shown to be impossible; some problems have no algorithmic solution (Chapter 12)." },
        { t: "The time between conscious work on a problem and sudden inspiration is called an incubation period.", c: true, p: 275,
          e: "True. The phenomenon was identified by Helmholtz and discussed by Poincare." },
        { t: "Discovering an algorithm is usually more challenging than representing it as a program.", c: true, p: 272,
          e: "True. Algorithm discovery is usually the more challenging step in software development." }
      ]
    },
    {
      id: "5-13",
      section: "5.3 Algorithm Discovery",
      q: "Person A must find the ages of B's three children. Clue 1: the product of the ages is 36. Clue 2: B tells the sum, but A still cannot decide. Clue 3: the oldest child plays the piano. Which of the following are true?",
      options: [
        { t: "There are 8 triples of positive integers whose product is 36.", c: true, p: 274,
          e: "True. (1,1,36), (1,2,18), (1,3,12), (1,4,9), (1,6,6), (2,2,9), (2,3,6), (3,3,4)." },
        { t: "(1,6,6) and (2,2,9) are the only triples sharing the same sum.", c: true, p: 274,
          e: "True. Both sum to 13; all other sums (38, 21, 16, 14, 11, 10) are unique." },
        { t: "The children's ages are 2, 2, and 9.", c: true, p: 274,
          e: "True. \"There is an oldest child\" rules out (1,6,6), which has two oldest children." },
        { t: "The children's ages are 1, 6, and 6.", c: false, p: 274,
          e: "False. With two 6-year-olds there would be no single oldest child." },
        { t: "The sum that B told A was 14.", c: false, p: 274,
          e: "False. A sum of 14 occurs only for (1,4,9), so A could have answered immediately; the sum must be 13." }
      ]
    },
    {
      id: "5-14",
      section: "5.3 Algorithm Discovery",
      q: "Which of the following statements about top-down and bottom-up methodologies are true?",
      options: [
        { t: "Stepwise refinement is a top-down methodology.", c: true, p: 276,
          e: "True. It progresses from the general to the specific by decomposing problems into subproblems." },
        { t: "A bottom-up methodology progresses from the general to the specific.", c: false, p: 277,
          e: "False. Bottom-up progresses from the specific to the general." },
        { t: "Building software by combining prefabricated components is inherently top-down.", c: false, p: 277,
          e: "False. The textbook says this approach is inherently bottom-up." },
        { t: "Top-down and bottom-up approaches often complement each other in creative problem solving.", c: true, p: 277,
          e: "True. Top-down decomposition is often guided by intuition working in bottom-up mode." },
        { t: "Stepwise refinement tries to conquer the entire task in all its detail at once.", c: false, p: 276,
          e: "False. Stepwise refinement explicitly avoids that, breaking the problem into easier subproblems." }
      ]
    },
    {
      id: "5-15",
      section: "5.3 Algorithm Discovery",
      q: "Before a race, A predicted B would win; B predicted D would be last; C predicted A would be third; D predicted A's prediction would be correct. Only one prediction was true, and it was made by the winner. Which of the following are true?",
      options: [
        { t: "C won the race.", c: true, p: 275,
          e: "True. A and D made equivalent predictions, so both are false; A and D did not win, B did not win (A false), so C won." },
        { t: "D finished second.", c: true, p: 275,
          e: "True. The finishing order is C, D, A, B." },
        { t: "A finished third.", c: true, p: 275,
          e: "True. C (the winner) made the true prediction that A would be third." },
        { t: "B finished last.", c: true, p: 275,
          e: "True. Order CBAD is ruled out because B's prediction (D last) must be false, leaving CDAB." },
        { t: "Both A's and D's predictions were false.", c: true, p: 275,
          e: "True. Their predictions are equivalent, and only one prediction can be true, so both must be false (the \"foot in the door\")." }
      ]
    },
    // ---------------- 5.4 Iterative Structures ----------------
    {
      id: "5-16",
      section: "5.4 Iterative Structures",
      q: "Which of the following statements about the sequential search algorithm of Figure 5.6 are true?",
      options: [
        { t: "It is also called linear search.", c: true, p: 280,
          e: "True. Entries are considered in sequential order, hence sequential (linear) search." },
        { t: "It assumes the list is sorted.", c: true, p: 279,
          e: "True. The textbook assumes the list is ordered (e.g., alphabetical or increasing)." },
        { t: "It stops as a failure when it reaches an entry greater than the target.", c: true, p: 279,
          e: "True. Since the list is sorted, an entry greater than the target means the target is not present." },
        { t: "It first checks whether the list is empty.", c: true, p: 280,
          e: "True. The routine is placed in the else branch of if (List is empty)." },
        { t: "For long lists, it is more efficient than the binary search.", c: false, p: 300,
          e: "False. For long lists, sequential search is much slower (average n/2 entries vs. at most about log2 n)." }
      ]
    },
    {
      id: "5-17",
      section: "5.4 Iterative Structures",
      q: "The sequential search of Figure 5.6 is applied to the list 3, 8, 12, 17, 25, 31, 40, 52 with target value 26. Which of the following are true?",
      code: "def Search(List, TargetValue):\n  if (List is empty):\n    Declare search a failure.\n  else:\n    Select the first entry in List to be TestEntry.\n    while (TargetValue > TestEntry and\n        there remain entries to be considered):\n      Select the next entry in List as TestEntry.\n    if (TargetValue == TestEntry):\n      Declare search a success.\n    else:\n      Declare search a failure.",
      options: [
        { t: "Exactly 6 entries are interrogated.", c: true, p: 280,
          e: "True. TestEntry becomes 3, 8, 12, 17, 25, 31; at 31, 26 > 31 is false, so the loop stops." },
        { t: "The search is declared a failure.", c: true, p: 280,
          e: "True. The final TestEntry is 31, which is not equal to 26." },
        { t: "The last entry interrogated is 31.", c: true, p: 280,
          e: "True. 31 is the first entry not less than the target 26." },
        { t: "All 8 entries are interrogated.", c: false, p: 279,
          e: "False. The search stops early at 31 because the list is sorted." },
        { t: "The body of the while loop is executed 6 times.", c: false, p: 281,
          e: "False. The first entry is selected before the loop (initialization); the body selects 8, 12, 17, 25, 31, i.e., 5 times." }
      ]
    },
    {
      id: "5-18",
      section: "5.4 Iterative Structures",
      q: "Which of the following statements about loop control are true?",
      options: [
        { t: "Loop control consists of three activities: initialize, test, and modify.", c: true, p: 282,
          e: "True. See Figure 5.7, Components of repetitive control." },
        { t: "For while (pH level > 4), the termination condition is \"pH level is not greater than 4\".", c: true, p: 282,
          e: "True. The termination condition of a while loop is the negation of the condition in the while statement." },
        { t: "The control of a loop is the more error-prone part of a loop structure.", c: true, p: 282,
          e: "True. Experience shows loop control deserves more attention than the body." },
        { t: "Initialization and modification must lead to the termination condition.", c: true, p: 282,
          e: "True. Otherwise the loop may never terminate, so this should always be double-checked." },
        { t: "In Figure 5.6, the modification step is performed inside the loop body.", c: true, p: 282,
          e: "True. Selecting the next entry (moving toward the end of the list) is done in the body." }
      ]
    },
    {
      id: "5-19",
      section: "5.4 Iterative Structures",
      q: "Which of the following loops will **never** terminate?",
      options: [
        { t: "N = 1; while (N != 6): N = N + 2", c: true, p: 283,
          e: "Never terminates: N takes 1, 3, 5, 7, 9, ... and never equals 6 (the textbook's example)." },
        { t: "N = 0; while (N != 6): N = N + 2", c: false, p: 283,
          e: "Terminates: N takes 0, 2, 4, 6 and the loop stops." },
        { t: "N = 1; while (N != 7): N = N + 3", c: false, p: 313,
          e: "Terminates: N takes 1, 4, 7 and the loop stops." },
        { t: "N = 1; while (N != 6): N = N + 3", c: true, p: 313,
          e: "Never terminates: N takes 1, 4, 7, 10, ... and skips over 6." },
        { t: "N = 10; while (N > 0): N = N - 3", c: false, p: 282,
          e: "Terminates: N takes 10, 7, 4, 1, -2; at -2 the condition N > 0 is false." }
      ]
    },
    {
      id: "5-20",
      section: "5.4 Iterative Structures",
      q: "Consider the following loop. Which of the following statements are true?",
      code: "Count = 1\nwhile (Count != 7):\n  print(Count)\n  Count = Count + 3",
      options: [
        { t: "The body of the loop is executed exactly 2 times.", c: true, p: 313,
          e: "True. Count = 1 (body), Count = 4 (body), Count = 7 (stop)." },
        { t: "The values printed are 1 and 4.", c: true, p: 313,
          e: "True. 7 is never printed because the test fails before the body." },
        { t: "The value 7 is printed.", c: false, p: 283,
          e: "False. A while loop tests before executing the body; when Count = 7 the body is skipped." },
        { t: "If the test is changed to (Count != 6), the loop never terminates.", c: true, p: 313,
          e: "True. Count takes 1, 4, 7, 10, ... and never equals 6." },
        { t: "The termination condition is Count == 7.", c: true, p: 282,
          e: "True. It is the negation of the while condition Count != 7." }
      ]
    },
    {
      id: "5-21",
      section: "5.4 Iterative Structures",
      q: "Which of the following statements about pretest and posttest loops are true?",
      options: [
        { t: "The while loop structure is a pretest loop.", c: true, p: 284,
          e: "True. The test for termination is performed before the body is executed." },
        { t: "In a posttest (repeat...until) loop, the body is always executed at least once.", c: true, p: 283,
          e: "True. The body is executed before the test for termination (Figure 5.9)." },
        { t: "Python has a built-in repeat...until statement.", c: false, p: 284,
          e: "False. Python has no built-in posttest loop; one can be built with while, if, and break." },
        { t: "The for-each loop (for Item in List) is a special case of the posttest loop.", c: false, p: 285,
          e: "False. The textbook says the for-each loop is a special case of the pretest loop." },
        { t: "In a while structure, the body is always executed at least once.", c: false, p: 283,
          e: "False. If the termination condition holds the first time it is tested, the body is never executed." }
      ]
    },
    {
      id: "5-22",
      section: "5.4 Iterative Structures",
      q: "The following segment tries to compute the integer quotient Dividend / Divisor of two positive integers. Which of the following statements are true?",
      code: "Count = 0\nRemainder = Dividend\nrepeat:\n  Remainder = Remainder - Divisor\n  Count = Count + 1\n  until (Remainder < Divisor)\nQuotient = Count",
      options: [
        { t: "With Dividend = 7 and Divisor = 3, Quotient = 2.", c: true, p: 309,
          e: "True. Remainder 7 -> 4 (Count 1, 4 < 3 false) -> 1 (Count 2, 1 < 3 true). Quotient = 2." },
        { t: "With Dividend = 9 and Divisor = 3, Quotient = 3.", c: true, p: 309,
          e: "True. Remainder 9 -> 6 -> 3 -> 0; the loop stops when Remainder = 0 < 3 with Count = 3." },
        { t: "With Dividend = 2 and Divisor = 3, Quotient = 0.", c: false, p: 309,
          e: "False. The body runs once before testing: Remainder = -1, Count = 1, so Quotient = 1 (wrong)." },
        { t: "The segment is correct for all positive integer inputs.", c: false, p: 309,
          e: "False. It fails whenever Dividend < Divisor (it returns 1 instead of 0)." },
        { t: "The error arises because a posttest loop always executes its body at least once.", c: true, p: 284,
          e: "True. Using a pretest loop (while Remainder >= Divisor) would fix the case Dividend < Divisor." }
      ]
    },
    {
      id: "5-23",
      section: "5.4 Iterative Structures",
      q: "The insertion sort of Figure 5.11 is applied to the list 5, 2, 9, 1, 6 (ascending). Which of the following lists appear as the state of the list at the end of some execution of the outer loop's body?",
      options: [
        { t: "2, 5, 9, 1, 6", c: true, p: 288,
          e: "Appears. Pivot 2 (N = 2) is inserted before 5. (Pivot 9 at N = 3 does not move, so this state appears twice.)" },
        { t: "1, 2, 5, 9, 6", c: true, p: 288,
          e: "Appears. Pivot 1 (N = 4): 9, 5, 2 slide down and 1 goes to the top." },
        { t: "2, 5, 1, 9, 6", c: false, p: 288,
          e: "Does not appear. The inner loop keeps sliding until the name above the hole is not greater than the pivot, so 1 goes all the way to the top." },
        { t: "1, 2, 5, 6, 9", c: true, p: 288,
          e: "Appears. Pivot 6 (N = 5): 9 slides down and 6 is inserted; the list is sorted." },
        { t: "5, 2, 1, 9, 6", c: false, p: 288,
          e: "Does not appear. After the first pass the top two entries (2, 5) are already sorted." }
      ]
    },
    {
      id: "5-24",
      section: "5.4 Iterative Structures",
      q: "Using the insertion sort of Figure 5.11, how many comparisons between a pivot and a list entry are made when sorting the list 2, 4, 1, 3?",
      options: [
        { t: "3", c: false, p: 301,
          e: "Incorrect. 3 = n - 1 is the best case (an already sorted list)." },
        { t: "4", c: false, p: 301,
          e: "Incorrect. See the working in the correct option." },
        { t: "5", c: true, p: 301,
          e: "Correct. Pivot 4: compare 2 (1). Pivot 1: compare 4, 2 and reach the top (2). Pivot 3: compare 4 (move), compare 2 (stop) (2). Total 1 + 2 + 2 = 5." },
        { t: "6", c: false, p: 302,
          e: "Incorrect. 6 = (1/2)(4^2 - 4) is the worst case (a reversed list)." },
        { t: "None of the above", c: false, p: 301,
          e: "Incorrect. 5 is listed." }
      ]
    },
    {
      id: "5-25",
      section: "5.4 Iterative Structures",
      q: "Consider the following algorithm. Which of the following statements are true?",
      code: "Last = 0\nCurrent = 1\nwhile (Current < 100):\n  print(Current)\n  Temp = Last\n  Last = Current\n  Current = Last + Temp",
      options: [
        { t: "Exactly 10 values are printed.", c: false, p: 312,
          e: "False. It prints 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89: 11 values." },
        { t: "The last value printed is 89.", c: true, p: 312,
          e: "True. The next value, 144, fails the test Current < 100." },
        { t: "The value 144 is printed.", c: false, p: 282,
          e: "False. Current becomes 144, but the test occurs before the body, so it is not printed." },
        { t: "The value 1 is printed exactly once.", c: false, p: 312,
          e: "False. 1 is printed twice (Current = 1, then Current = 1 + 0 = 1)." },
        { t: "The test step of the loop control is the condition Current < 100.", c: true, p: 282,
          e: "True. Initialization is Last = 0, Current = 1; modification is the update of Current in the body." }
      ]
    },
    {
      id: "5-26",
      section: "5.4 Iterative Structures",
      q: "Which of the following statements about sorting algorithms mentioned in Chapter 5 are true?",
      options: [
        { t: "Selection sort repeatedly selects the smallest remaining entry and moves it forward.", c: true, p: 290,
          e: "True. The sorted part grows from the front (Section 5.4 Q&E 6)." },
        { t: "Bubble sort repeatedly compares adjacent entries and interchanges them if out of order.", c: true, p: 290,
          e: "True. Small entries \"bubble\" to the top of the list (Q&E 7)." },
        { t: "Bubble sort on a list of n entries makes a total of n - 1 passes.", c: true, p: 290,
          e: "True. Each pass pulls the next smallest entry forward, so n - 1 passes sort the list." },
        { t: "Quick sort applies a divide-and-conquer approach.", c: true, p: 293,
          e: "True. Stated in the sidebar \"Searching and Sorting\"." },
        { t: "Insertion sort sorts the list within itself instead of moving it to another location.", c: true, p: 285,
          e: "True. It shuffles entries within the list to use storage efficiently (in-place)." }
      ]
    },
    // ---------------- 5.5 Recursive Structures ----------------
    {
      id: "5-27",
      section: "5.5 Recursive Structures",
      q: "The binary search of Figure 5.14 is applied to the sorted list 3, 7, 11, 15, 19, 24, 30, 36, 41, 47, 52, 58 with target 58. Which of the following entries are compared with the target?",
      options: [
        { t: "24", c: false, p: 291,
          e: "Not compared. With 12 entries the \"middle\" is the first entry of the second half, i.e., 30 (7th entry), not 24." },
        { t: "30", c: true, p: 291,
          e: "Compared (1st probe). 58 > 30, so search 36, 41, 47, 52, 58." },
        { t: "41", c: false, p: 293,
          e: "Not compared. The middle of 36, 41, 47, 52, 58 is 47." },
        { t: "47", c: true, p: 293,
          e: "Compared (2nd probe). 58 > 47, so search 52, 58, whose \"middle\" is 58 (3rd probe, found)." },
        { t: "52", c: false, p: 291,
          e: "Not compared. In the two-entry list 52, 58 the middle is the first entry of the second half, 58." }
      ]
    },
    {
      id: "5-28",
      section: "5.5 Recursive Structures",
      q: "The binary search of Figure 5.14 searches the list 2, 4, 6, 8, 10, 12, 14 for the value 5. How many activations of the function Search are created in total (including the original one)?",
      options: [
        { t: "2", c: false, p: 296,
          e: "Incorrect. See the trace in the correct option." },
        { t: "3", c: false, p: 296,
          e: "Incorrect. This forgets the final activation that searches the empty list." },
        { t: "4", c: true, p: 296,
          e: "Correct. #1 tests 8 (5 < 8) -> #2 on 2, 4, 6 tests 4 (5 > 4) -> #3 on 6 tests 6 (5 < 6) -> #4 on the empty list reports failure. Compare Figures 5.16-5.17." },
        { t: "5", c: false, p: 296,
          e: "Incorrect. Only 3 entries are tested, plus one activation for the empty list." },
        { t: "7", c: false, p: 296,
          e: "Incorrect. 7 is the list length; binary search halves the list each time." }
      ]
    },
    {
      id: "5-29",
      section: "5.5 Recursive Structures",
      q: "Using the binary search of Figure 5.14, which of the following give the correct maximum number of entries that must be interrogated for a list of the given size?",
      options: [
        { t: "200 entries: 8", c: true, p: 299,
          e: "Correct. Maximum = floor(log2 n) + 1; floor(log2 200) = 7, so 8 (200 -> 100 -> 50 -> 25 -> 12 -> 6 -> 3 -> 1)." },
        { t: "4,000 entries: 12", c: true, p: 315,
          e: "Correct. 2^11 = 2048 <= 4000 < 4096, so floor(log2 4000) + 1 = 12." },
        { t: "100,000 entries: 17", c: true, p: 299,
          e: "Correct. 2^16 = 65,536 <= 100,000 < 131,072, so 16 + 1 = 17." },
        { t: "30,000 entries: 15", c: true, p: 300,
          e: "Correct. The textbook's registrar example: at most 15 retrievals (2^14 = 16,384 <= 30,000 < 32,768)." },
        { t: "1,000,000 entries: 30", c: false, p: 301,
          e: "Incorrect. 2^19 = 524,288 <= 1,000,000 < 2^20, so the maximum is 20." }
      ]
    },
    {
      id: "5-30",
      section: "5.5 Recursive Structures",
      q: "What sequence of numbers is printed by the following function when it is called as Exercise(2)?",
      code: "def Exercise(N):\n  print(N)\n  if (N < 4):\n    Exercise(N + 1)\n  print(N)",
      options: [
        { t: "2 3 4", c: false, p: 299,
          e: "Incorrect. This ignores the second print(N), executed after each inner activation returns." },
        { t: "2 3 4 4 3 2", c: true, p: 299,
          e: "Correct. Each activation prints N, calls Exercise(N+1) while N < 4, then prints N again as the activations unwind: 2 3 4 | 4 3 2." },
        { t: "2 3 4 3 2", c: false, p: 299,
          e: "Incorrect. The activation with N = 4 prints 4 twice (before and after its if statement)." },
        { t: "4 3 2 2 3 4", c: false, p: 299,
          e: "Incorrect. The first prints happen on the way in (2, 3, 4), not on the way out." },
        { t: "2 2 3 3 4 4", c: false, p: 299,
          e: "Incorrect. The second print of an activation waits until all inner activations finish." }
      ]
    },
    {
      id: "5-31",
      section: "5.5 Recursive Structures",
      q: "What is printed when the following function is called as Mystery(3)?",
      code: "def Mystery(N):\n  if (N > 0):\n    print(N)\n    Mystery(N - 2)\n  else:\n    print(N)\n    if (N > -1):\n      Mystery(N + 1)",
      options: [
        { t: "3 1 -1", c: true, p: 313,
          e: "Correct. Mystery(3) prints 3 -> Mystery(1) prints 1 -> Mystery(-1): else branch prints -1; -1 > -1 is false, so it stops." },
        { t: "3 1 -1 0", c: false, p: 313,
          e: "Incorrect. Mystery(N + 1) is only called when N > -1, which is false for N = -1." },
        { t: "3 1", c: false, p: 313,
          e: "Incorrect. Mystery(1) calls Mystery(-1), which also prints its value in the else branch." },
        { t: "3 2 1 0", c: false, p: 313,
          e: "Incorrect. N decreases by 2, not 1, in the recursive call." },
        { t: "It never terminates.", c: false, p: 297,
          e: "Incorrect. The base case (N <= 0 and N <= -1) is reached at N = -1." }
      ]
    },
    {
      id: "5-32",
      section: "5.5 Recursive Structures",
      q: "Which of the following statements about recursion are true?",
      options: [
        { t: "Recursion repeats a set of instructions as a subtask of itself.", c: true, p: 290,
          e: "True. A loop completes the set and then repeats it; recursion repeats it within itself." },
        { t: "Each copy of a recursive function being executed is called an activation.", c: true, p: 297,
          e: "True. Activations are created dynamically in a telescoping manner." },
        { t: "Of the activations existing at any time, only one is actively progressing.", c: true, p: 297,
          e: "True. The others are in limbo, waiting for another activation to terminate." },
        { t: "The termination condition of a recursive function is often called the base case or degenerative case.", c: true, p: 297,
          e: "True. The function tests for it before requesting further activations." },
        { t: "Recursive control involves initialization, modification, and test for termination, just like loop control.", c: true, p: 297,
          e: "True. Proper recursive control needs the same three ingredients." }
      ]
    },
    {
      id: "5-33",
      section: "5.5 Recursive Structures",
      q: "Which of the following statements about the binary search algorithm are **NOT** true?",
      options: [
        { t: "Binary search works correctly on unsorted lists.", c: true, p: 291,
          e: "NOT true (select it). It relies on the list being sorted to discard half of the list." },
        { t: "For a list with an even number of entries, the \"middle\" entry is the first entry of the second half.", c: false, p: 291,
          e: "This is true (the textbook's convention), so it is not an answer." },
        { t: "If the target is absent, the list is divided until an empty segment is searched.", c: false, p: 292,
          e: "This is true; searching the empty list reports failure. Not an answer." },
        { t: "It is called binary search because it repeatedly divides the list into two pieces.", c: false, p: 297,
          e: "This is true (the divide-by-two approach). Not an answer." },
        { t: "Binary search always interrogates fewer entries than sequential search.", c: true, p: 313,
          e: "NOT true (select it). E.g., when the target is the first entry, sequential search needs 1 probe but binary search needs several." }
      ]
    },
    // ---------------- 5.6 Efficiency and Correctness ----------------
    {
      id: "5-34",
      section: "5.6 Efficiency and Correctness",
      q: "A sorted list holds 60,000 records, and retrieving and checking one record takes 5 milliseconds. Which of the following are true?",
      options: [
        { t: "On average, a sequential search interrogates about 30,000 records.", c: true, p: 301,
          e: "True. Sequential search interrogates an average of n/2 = 60,000 / 2 = 30,000 entries." },
        { t: "The average sequential search takes about 150 seconds.", c: true, p: 300,
          e: "True. 30,000 x 5 ms = 150,000 ms = 150 s (2.5 minutes)." },
        { t: "A binary search interrogates at most 16 records.", c: true, p: 300,
          e: "True. 2^15 = 32,768 <= 60,000 < 65,536, so floor(log2 60,000) + 1 = 16." },
        { t: "The average sequential search takes about 300 seconds.", c: false, p: 300,
          e: "False. That would be the time to examine all 60,000 records; the average is half of that, 150 s." },
        { t: "The worst-case binary search takes about 2.5 minutes.", c: false, p: 301,
          e: "False. 16 x 5 ms = 80 ms = 0.08 s, which appears instantaneous." }
      ]
    },
    {
      id: "5-35",
      section: "5.6 Efficiency and Correctness",
      q: "In the worst case, how many comparisons does the insertion sort make to sort a list of 20 entries?",
      options: [
        { t: "19", c: false, p: 302,
          e: "Incorrect. n - 1 = 19 is the best case (each pivot compared to only one entry)." },
        { t: "95", c: false, p: 302,
          e: "Incorrect. (1/4)(n^2 - n) = 95 is the average case." },
        { t: "190", c: true, p: 302,
          e: "Correct. Worst case (reverse order): 1 + 2 + ... + 19 = (1/2)(20^2 - 20) = 190." },
        { t: "380", c: false, p: 302,
          e: "Incorrect. 380 = n^2 - n; the formula has a factor of 1/2." },
        { t: "400", c: false, p: 302,
          e: "Incorrect. 400 = n^2 is only the dominant term, not the exact count." }
      ]
    },
    {
      id: "5-36",
      section: "5.6 Efficiency and Correctness",
      q: "Which of the following classifications in big-theta notation are correct?",
      options: [
        { t: "Insertion sort (worst case): Θ(n²)", c: true, p: 303,
          e: "Correct. Its worst-case graph is a parabola: (1/2)(n^2 - n) comparisons." },
        { t: "Binary search: Θ(lg n)", c: true, p: 303,
          e: "Correct. At most about log2 n entries are interrogated; logarithmic shape." },
        { t: "Sequential search: Θ(n)", c: true, p: 309,
          e: "Correct. It interrogates about n/2 entries on average and n in the worst case, a linear expression." },
        { t: "Algorithms are normally classified by their worst-case analysis.", c: true, p: 303,
          e: "Correct. The class is normally based on the algorithm's worst-case analysis." },
        { t: "Merge sort: Θ(n²)", c: false, p: 293,
          e: "Incorrect. Merge sort is Θ(n lg n) (not in this chapter; merge sort is discussed in Chapter 12)." }
      ]
    },
    {
      id: "5-37",
      section: "5.6 Efficiency and Correctness",
      q: "Which of the following statements about growth rates are true (for large n)?",
      options: [
        { t: "An algorithm in Θ(lg n) is more efficient than one in Θ(n).", c: true, p: 309,
          e: "True. Efficiency order (best to worst): Θ(lg n), Θ(n), Θ(n²), Θ(n³) (Section 5.6 Q&E 3)." },
        { t: "An algorithm in Θ(n²) is more efficient than one in Θ(n³).", c: true, p: 309,
          e: "True. n^2 grows more slowly than n^3." },
        { t: "Θ(n lg n) grows more slowly than Θ(n²).", c: true, p: 303,
          e: "True (not in the textbook). lg n < n for large n, so n lg n < n^2." },
        { t: "Θ(n²) grows more slowly than Θ(n lg n).", c: false, p: 303,
          e: "False. It is the other way around." },
        { t: "For n = 1024, a Θ(n²) algorithm takes about 100 times as many steps as a Θ(n) algorithm.", c: false, p: 303,
          e: "False. n^2 / n = n = 1024, so about 1024 times as many steps." }
      ]
    },
    {
      id: "5-38",
      section: "5.6 Efficiency and Correctness",
      q: "A traveler with a 7-link gold chain must pay one link per night for 7 nights, without paying in advance. Which of the following statements are true?",
      options: [
        { t: "Cutting only one link (the third) is enough.", c: true, p: 305,
          e: "True. One cut of the third link gives pieces of 1, 2, and 4 links, which can be exchanged each morning." },
        { t: "The pieces obtained after one cut have lengths 1, 2, and 4.", c: true, p: 305,
          e: "True. 1 + 2 + 4 = 7, and any amount from 1 to 7 can be formed." },
        { t: "Cutting the 2nd, 4th, and 6th links releases every link with three cuts.", c: true, p: 304,
          e: "True. This was the first (non-optimal) answer in the textbook." },
        { t: "Three cuts is the minimum number of cuts needed.", c: false, p: 305,
          e: "False. One cut suffices, and at least one cut is necessary, so one is optimal." },
        { t: "The example shows that a solution believed to be correct is not necessarily correct.", c: true, p: 305,
          e: "True. This motivates software verification." }
      ]
    },
    {
      id: "5-39",
      section: "5.6 Efficiency and Correctness",
      q: "Which of the following statements about program verification are true?",
      options: [
        { t: "Preconditions are conditions assumed to be satisfied at the beginning of the program's execution.", c: true, p: 306,
          e: "True. A proof of correctness starts from the preconditions (based on the specifications)." },
        { t: "Assertions are statements that can be established at various points in the program.", c: true, p: 307,
          e: "True. Each assertion is a consequence of the preconditions and the instructions leading to that point." },
        { t: "Postconditions are the desired output specifications of the program.", c: true, p: 307,
          e: "True. If the final assertion matches the postconditions, the program is correct." },
        { t: "A loop invariant is an assertion that is true every time that point in the loop is reached.", c: true, p: 307,
          e: "True. This is the textbook's definition." },
        { t: "When a while loop terminates, both the loop invariant and the termination condition hold.", c: true, p: 307,
          e: "True. At point C of Figure 5.23 both hold; the test does not change values." }
      ]
    },
    {
      id: "5-40",
      section: "5.6 Efficiency and Correctness",
      q: "Assume N is a positive integer. Which of the following assertions are loop invariants, i.e., true every time the test (K < N) is performed?",
      code: "Sum = 0\nK = 0\nwhile (K < N):\n  K = K + 1\n  Sum = Sum + K",
      options: [
        { t: "Sum = 0 + 1 + ... + K, i.e., Sum = K(K + 1)/2", c: true, p: 310,
          e: "Invariant. Initially K = 0, Sum = 0; each iteration adds the new K to Sum, preserving the relation." },
        { t: "K <= N", c: true, p: 310,
          e: "Invariant. K starts at 0 < N and is incremented only while K < N, so it never exceeds N." },
        { t: "Sum >= K", c: true, p: 307,
          e: "Invariant. Since Sum = K(K + 1)/2 and K >= 0, Sum >= K always holds (0>=0, 1>=1, 3>=2, ...)." },
        { t: "Sum = N(N + 1)/2", c: false, p: 307,
          e: "Not an invariant. It holds only at termination (invariant K(K+1)/2 combined with K = N), not at the first test (Sum = 0)." },
        { t: "K < N", c: false, p: 307,
          e: "Not an invariant. It is false at the last test (K = N), which is exactly when the loop terminates." }
      ]
    }
  ]
});
