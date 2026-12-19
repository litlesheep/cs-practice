/*
 * Foundations Ch 8 — Algorithms
 */
QuizBank.register({
  id: "f8",
  title: "Foundations Ch 8 — Algorithms",
  pdfOffset: 210,
  questions: [
    {
      id: "F8-01",
      section: "8.1 Concept",
      q: "Which of the following statements about algorithms and the FindLargest example are true?",
      options: [
        { t: "Informally, an algorithm is a step-by-step method for solving a problem or doing a task.", c: true, p: 212, e: "This is the book's informal definition of an algorithm." },
        { t: "An algorithm, as defined, is independent of the computer system.", c: true, p: 212, e: "The book stresses that the algorithm does not depend on a particular computer system." },
        { t: "An algorithm used in a computer accepts input data and creates output data.", c: true, p: 212, e: "Figure 8.1: input data -> algorithm -> output data." },
        { t: "In the refined FindLargest, Largest is initialized to –∞ so that the first step can be identical to the others.", c: true, p: 214, e: "Step 0 sets Largest to minus infinity; then every step is 'if the current integer is greater than Largest, set Largest to it'." },
        { t: "The generalized FindLargest must be rewritten whenever the number of integers n changes.", c: false, p: 215, e: "False: the generalization simply tells the computer to repeat the same step n times, for any n." }
      ]
    },
    {
      id: "F8-02",
      section: "8.1 Concept",
      q: "The refined FindLargest algorithm (Largest ← –∞; for each integer: if current > Largest, set Largest ← current) processes the list 14 9 27 3 27 41 6. Which of the following are true?",
      options: [
        { t: "After the 2nd integer is processed, Largest = 9.", c: false, p: 214, e: "9 > 14 is false, so Largest stays 14. Trace: 14, 14, 27, 27, 27, 41, 41." },
        { t: "After the 3rd integer is processed, Largest = 27.", c: true, p: 214, e: "27 > 14, so Largest becomes 27." },
        { t: "When the second 27 (5th integer) is processed, Largest is not reassigned.", c: true, p: 214, e: "The test is strictly 'greater than'; 27 > 27 is false, so nothing changes." },
        { t: "The algorithm outputs 41.", c: true, p: 215, e: "41 is the largest value; 6 afterwards does not change it." },
        { t: "Inside the loop, Largest is assigned a new value exactly 5 times.", c: false, p: 214, e: "Only 3 assignments happen inside the loop: 14 (beats –∞), 27, and 41." }
      ]
    },
    {
      id: "F8-03",
      section: "8.2 Three Constructs",
      q: "Which of the following are **NOT** among the three constructs defined for a structured program or algorithm?",
      options: [
        { t: "Sequence", c: false, p: 216, e: "Sequence is one of the three constructs, so it is not an answer." },
        { t: "Recursion", c: true, p: 216, e: "Answer: recursion is a way of writing algorithms (Section 8.7), not one of the three constructs (sequence, decision, repetition)." },
        { t: "Selection (decision)", c: false, p: 216, e: "Decision, also called selection, is one of the three constructs." },
        { t: "Unconditional jump (goto)", c: true, p: 216, e: "Answer: goto is not one of the constructs; it is proven that only sequence, decision and repetition are needed (goto itself is not in the textbook)." },
        { t: "Loop (repetition)", c: false, p: 216, e: "Repetition, also called loop, is one of the three constructs." }
      ]
    },
    {
      id: "F8-04",
      section: "8.2 Three Constructs",
      q: "Which of the following statements about the three constructs are true?",
      options: [
        { t: "It has been proven that no constructs other than sequence, decision and repetition are needed.", c: true, p: 216, e: "The book states it has been proven there is no need for any other constructs." },
        { t: "An instruction in a sequence can itself be a decision or a repetition construct.", c: true, p: 216, e: "A sequence consists of instructions, each a simple instruction or either of the other two constructs." },
        { t: "Testing a condition and following one of two sequences of instructions is the decision construct.", c: true, p: 216, e: "True branch / false branch = decision (selection)." },
        { t: "Finding the largest integer among a set of integers can use the repetition construct.", c: true, p: 216, e: "The book gives FindLargest as an example that uses a loop." },
        { t: "Algorithm SumOfTwo (sum of two integers) needs the decision construct.", c: false, p: 218, e: "Example 8.1 is solved using only the sequence construct." }
      ]
    },
    {
      id: "F8-05",
      section: "8.3 Algorithm Representation",
      q: "Which of the following statements about UML and pseudocode are true?",
      options: [
        { t: "UML is a pictorial representation that hides details to show the 'big picture' of an algorithm's flow.", c: true, p: 217, e: "UML hides the details and shows how the algorithm flows from beginning to end." },
        { t: "Pseudocode follows a single international standard syntax.", c: false, p: 217, e: "There is no standard for pseudocode; some use a lot of detail, some less, some a Pascal-like syntax." },
        { t: "In UML, the decision construct can be simplified when there are no actions on the false part.", c: true, p: 217, e: "UML is flexible; the decision can be simplified if the false branch has no actions." },
        { t: "Pseudocode is an English-language-like representation of an algorithm.", c: true, p: 217, e: "That is the book's definition of pseudocode." },
        { t: "A structure chart is used mainly at the programming level rather than at the design level.", c: false, p: 231, e: "Reversed: a structure chart is a high-level design tool, used mainly at the design level." }
      ]
    },
    {
      id: "F8-06",
      section: "8.3 Algorithm Representation",
      q: "Using Algorithm 8.3 (LetterGrade) shown below, and Algorithm 8.2 (Pass/NoPass: 'pass' if score ≥ 70, otherwise 'nopass'), which of the following results are correct?",
      code: "Algorithm: LetterGrade (score)\n{\n  if (100 ≥ score ≥ 90)  grade ← 'A'\n  if (89 ≥ score ≥ 80)   grade ← 'B'\n  if (79 ≥ score ≥ 70)   grade ← 'C'\n  if (69 ≥ score ≥ 60)   grade ← 'D'\n  if (59 ≥ score ≥ 0)    grade ← 'F'\n  return grade\n}",
      options: [
        { t: "LetterGrade(90) returns 'A'", c: true, p: 219, e: "100 ≥ 90 ≥ 90 is true, and no later condition is true." },
        { t: "LetterGrade(80) returns 'C'", c: false, p: 219, e: "89 ≥ 80 ≥ 80 is true, so the grade is 'B'." },
        { t: "LetterGrade(69) returns 'D'", c: true, p: 219, e: "69 falls in 69 ≥ score ≥ 60, so 'D'." },
        { t: "LetterGrade(59) returns 'F'", c: true, p: 219, e: "59 falls in 59 ≥ score ≥ 0, so 'F'." },
        { t: "Pass/NoPass(70) returns 'pass'", c: true, p: 218, e: "The test is score ≥ 70; 70 ≥ 70 is true, so 'pass'." }
      ]
    },
    {
      id: "F8-07",
      section: "8.3 Algorithm Representation",
      q: "The following algorithm is applied to the input list 17 42 9 25 3 60 (read from left to right). Which of the following are true?",
      code: "Algorithm: Mystery (list)\n{\n  largest ← +∞\n  counter ← 1\n  while (counter ≤ 4)\n  {\n    current ← next integer\n    if (current < largest)\n      largest ← current\n    counter ← counter + 1\n  }\n  return largest\n}",
      options: [
        { t: "It returns 9.", c: true, p: 221, e: "Only the first 4 integers (17, 42, 9, 25) are read; with '<' and initial +∞ it keeps the smallest: 17 -> 17 -> 9 -> 9." },
        { t: "It returns 42.", c: false, p: 221, e: "Despite the variable name, the test is 'current < largest', so the code finds the smallest, not the largest." },
        { t: "It returns 3.", c: false, p: 221, e: "3 is the 5th integer; the loop stops after 4 integers (counter ≤ 4)." },
        { t: "The loop body is executed 4 times.", c: true, p: 220, e: "counter takes the values 1, 2, 3, 4 inside the loop." },
        { t: "After the loop terminates, counter = 5.", c: true, p: 220, e: "The loop exits when counter becomes 5 (5 ≤ 4 is false)." }
      ]
    },
    {
      id: "F8-08",
      section: "8.4 A More Formal Definition",
      q: "According to the formal definition of an algorithm, which of the following are required?",
      options: [
        { t: "It is a well-defined, ordered set of instructions.", c: true, p: 221, e: "Formal definition: an ordered set of unambiguous steps ..." },
        { t: "Each step is clearly and unambiguously defined.", c: true, p: 221, e: "Unambiguous steps: e.g. the same symbol cannot mean addition in one place and multiplication elsewhere." },
        { t: "It produces a result.", c: true, p: 221, e: "An algorithm must produce a result (returned data or another effect such as printing)." },
        { t: "It terminates in a finite time.", c: true, p: 221, e: "An algorithm must halt; with an infinite loop it is not an algorithm." },
        { t: "All of the above", c: true, p: 221, e: "All four other options are parts of the formal definition, so this is correct." }
      ]
    },
    {
      id: "F8-09",
      section: "8.4 A More Formal Definition",
      q: "Which of the following procedures would **NOT** qualify as an algorithm under the formal definition?",
      options: [
        { t: "A procedure that enters an infinite loop for some inputs and never halts.", c: true, p: 221, e: "Answer: an algorithm must terminate in a finite time; an infinite loop means it is not an algorithm." },
        { t: "A procedure in which '*' means addition in one step and multiplication in another.", c: true, p: 221, e: "Answer: steps must be unambiguous; the book uses exactly this kind of example." },
        { t: "A procedure that prints its answer instead of returning data to a caller.", c: false, p: 221, e: "Not an answer: the result can be data returned or some other effect such as printing." },
        { t: "A procedure that never produces any result or effect.", c: true, p: 221, e: "Answer: an algorithm must produce a result, otherwise it is useless." },
        { t: "A procedure that repeats a step one million times and then halts with an output.", c: false, p: 221, e: "Not an answer: a large but finite number of steps still terminates in finite time." }
      ]
    },
    {
      id: "F8-10",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about the summation, product, and smallest/largest algorithms are true?",
      options: [
        { t: "The summation algorithm initializes sum to 0 before the loop.", c: true, p: 222, e: "Figure 8.9: sum ← 0, then sum ← sum + current inside the loop." },
        { t: "The product algorithm initializes product to 0 before the loop.", c: false, p: 223, e: "Product starts at 1; starting at 0 would make every product 0." },
        { t: "FindSmallest initializes its variable to a very small value such as –∞.", c: false, p: 223, e: "FindSmallest initializes with a very large integer (e.g. +∞); FindLargest uses a very small one." },
        { t: "FindSmallest differs from FindLargest by using a decision that picks the smaller value and a very large initial value.", c: true, p: 223, e: "The book lists exactly these two minor differences." },
        { t: "Summation needs no loop because the add operator can add any number of integers at once.", c: false, p: 222, e: "Many integers are added by using the add operator inside a loop." }
      ]
    },
    {
      id: "F8-11",
      section: "8.5 Basic Algorithms",
      q: "The summation algorithm (sum ← 0; for each integer: sum ← sum + current) processes the list 15 7 40 22 9. Which of the following are true?",
      options: [
        { t: "After the 2nd integer, sum = 22.", c: true, p: 222, e: "0+15 = 15, 15+7 = 22." },
        { t: "After the 3rd integer, sum = 77.", c: false, p: 222, e: "22 + 40 = 62, not 77." },
        { t: "After the 4th integer, sum = 84.", c: true, p: 222, e: "62 + 22 = 84." },
        { t: "The returned sum is 94.", c: false, p: 222, e: "84 + 9 = 93. (94 would result only if sum were wrongly initialized to 1.)" },
        { t: "After the 1st integer, sum = 0.", c: false, p: 222, e: "sum is 0 only before the loop; after the 1st integer it is 15." }
      ]
    },
    {
      id: "F8-12",
      section: "8.5 Basic Algorithms",
      q: "The product algorithm (product ← 1; for each integer: product ← product × current) processes the list 3 5 2 4 6. Which of the following are true?",
      options: [
        { t: "After the 2nd integer, product = 15.", c: true, p: 223, e: "1×3 = 3, 3×5 = 15." },
        { t: "After the 3rd integer, product = 30.", c: true, p: 223, e: "15 × 2 = 30." },
        { t: "After the 4th integer, product = 120.", c: true, p: 223, e: "30 × 4 = 120." },
        { t: "The returned product is 720.", c: true, p: 223, e: "120 × 6 = 720." },
        { t: "If a 0 appeared anywhere in the list, the returned product would be 0.", c: true, p: 223, e: "Multiplying by 0 makes the product 0 and every later multiplication keeps it 0." }
      ]
    },
    {
      id: "F8-13",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about selection sort are **NOT** true?",
      options: [
        { t: "The smallest element of the unsorted sublist is swapped with the first element of the unsorted sublist.", c: false, p: 224, e: "True statement (so not an answer): this is how selection sort works." },
        { t: "A list of n elements requires n − 1 passes.", c: false, p: 224, e: "True statement: e.g. 6 elements are sorted after 5 passes." },
        { t: "After each pass the imaginary wall moves one element ahead.", c: false, p: 224, e: "True statement: the sorted sublist grows by one element per pass." },
        { t: "It is a practical choice for sorting a list of several million elements.", c: true, p: 227, e: "Answer (NOT true): the three primitive sorts are the least efficient and should not be used for more than a few hundred elements." },
        { t: "A flag can stop selection sort early when a pass makes no exchange; this is the main idea of selection sort.", c: true, p: 226, e: "Answer (NOT true): the no-exchange indicator is the book's improvement for bubble sort, not selection sort." }
      ]
    },
    {
      id: "F8-14",
      section: "8.5 Basic Algorithms",
      q: "The list 41 17 63 5 29 12 is sorted in ascending order with the book's selection sort. Which of the following are true?",
      options: [
        { t: "After pass 1: 5 17 63 41 29 12", c: true, p: 224, e: "Smallest 5 is swapped with the first element 41." },
        { t: "After pass 2: 5 12 63 41 29 17", c: true, p: 224, e: "Smallest of 17 63 41 29 12 is 12; swap with 17." },
        { t: "After pass 3: 5 12 17 63 41 29", c: false, p: 224, e: "Selection swaps, it does not shift: 17 is swapped with 63, giving 5 12 17 41 29 63." },
        { t: "After pass 4: 5 12 17 29 41 63", c: true, p: 224, e: "Smallest of 41 29 63 is 29; swap with 41 -> 5 12 17 29 41 63." },
        { t: "The algorithm needs 6 passes for this list.", c: false, p: 224, e: "n − 1 = 5 passes for 6 elements (pass 5 swaps 41 with itself)." }
      ]
    },
    {
      id: "F8-15",
      section: "8.5 Basic Algorithms",
      q: "A list is 3 9 47 21 15 38 26 52. The first two elements have been sorted using selection sort. What is the list after **three more** passes of selection sort?",
      options: [
        { t: "3 9 15 21 26 38 47 52", c: true, p: 224, e: "Pass 3: swap 15 with 47 -> 3 9 15 21 47 38 26 52. Pass 4: smallest is 21, already first (no change). Pass 5: swap 26 with 47 -> 3 9 15 21 26 38 47 52." },
        { t: "3 9 15 21 47 38 26 52", c: false, p: 224, e: "This is the list after only one or two more passes (pass 4 changes nothing)." },
        { t: "3 9 15 21 26 47 38 52", c: false, p: 224, e: "Selection sort swaps 26 directly with 47; it does not shift 47 and 38 to the right." },
        { t: "3 9 15 47 21 38 26 52", c: false, p: 224, e: "Not a valid state: 15 swaps with 47, which leaves 21 in its place." },
        { t: "3 9 15 21 26 38 52 47", c: false, p: 224, e: "52 and 47 are never exchanged; 47 ends at position 7 after pass 5." }
      ]
    },
    {
      id: "F8-16",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about the textbook's bubble sort are true?",
      options: [
        { t: "In each pass, the smallest element of the unsorted sublist is bubbled up to the wall (toward the start of the list).", c: true, p: 225, e: "The book's version moves the lowest value up in each pass." },
        { t: "Each pass starts at the end of the list and compares adjacent elements while stepping toward the wall.", c: true, p: 226, e: "Figure 8.15: start with 56 vs 32 at the end and step down toward the front." },
        { t: "A list of n elements needs up to n − 1 passes.", c: true, p: 225, e: "'Up to' because the sort can stop early." },
        { t: "An indicator can stop the passes if no exchange occurs in a pass.", c: true, p: 226, e: "This improves efficiency by reducing the number of steps." },
        { t: "Bubbling the highest element down (the original version) is much more efficient than bubbling the lowest up.", c: false, p: 226, e: "The book says it makes no difference in efficiency; the low-up version is chosen for consistency." }
      ]
    },
    {
      id: "F8-17",
      section: "8.5 Basic Algorithms",
      q: "The list 36 19 52 7 44 23 is sorted with the textbook's bubble sort (each pass compares adjacent elements from the end of the list toward the wall, exchanging when the later one is smaller). Which of the following are true?",
      options: [
        { t: "After pass 1: 7 36 19 52 23 44", c: true, p: 226, e: "23<44 swap; 7<23? no; 7<52 swap; 7<19 swap; 7<36 swap -> 7 36 19 52 23 44." },
        { t: "After pass 1: 7 36 19 52 44 23", c: false, p: 226, e: "The first comparison (44, 23) already exchanges them, so 23 is before 44." },
        { t: "After pass 2: 7 19 36 23 52 44", c: true, p: 226, e: "From 7 36 19 52 23 44: 44>23 no; 23<52 swap; 23>19 no; 19<36 swap -> 7 19 36 23 52 44." },
        { t: "Pass 1 makes 4 exchanges.", c: true, p: 226, e: "5 comparisons, of which (44,23), (52,7), (19,7), (36,7) exchange: 4." },
        { t: "After pass 3 the list is completely sorted.", c: true, p: 226, e: "Pass 3: 44<52 swap, 23<36 swap -> 7 19 23 36 44 52; pass 4 would make no exchanges." }
      ]
    },
    {
      id: "F8-18",
      section: "8.5 Basic Algorithms",
      q: "The 7-element list 15 42 8 33 4 27 19 is sorted with the textbook's bubble sort (smallest element bubbled from the end toward the wall). Which of the following are true?",
      options: [
        { t: "Pass 1 makes 6 comparisons.", c: true, p: 226, e: "Pass 1 compares all adjacent pairs of the 7-element unsorted sublist: 7 − 1 = 6." },
        { t: "Pass 1 makes 5 exchanges.", c: true, p: 226, e: "19<27 swap, 19>4 no, 4<33 swap, 4<8 swap, 4<42 swap, 4<15 swap -> 4 15 42 8 33 19 27: 5 exchanges." },
        { t: "Pass 2 makes 6 comparisons.", c: false, p: 226, e: "The wall moved one element, so pass 2 compares 6 − 1 = 5 pairs." },
        { t: "After pass 2: 4 8 15 19 42 27 33", c: false, p: 226, e: "After pass 2 the list is 4 8 15 42 19 33 27; the given list is the state after pass 3." },
        { t: "If all 6 passes are made, the total number of comparisons is 21.", c: true, p: 226, e: "6 + 5 + 4 + 3 + 2 + 1 = 21 = n(n − 1)/2 (pass 5 still exchanges, so pass 6 is made)." }
      ]
    },
    {
      id: "F8-19",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about insertion sort are true?",
      options: [
        { t: "In each pass, the first element of the unsorted sublist is inserted at the appropriate place in the sorted sublist.", c: true, p: 226, e: "That is the definition of an insertion sort pass." },
        { t: "It is the technique often used by card players arranging cards in their hand.", c: true, p: 226, e: "Each card picked up is inserted into its proper place." },
        { t: "A list of n elements takes n − 1 passes.", c: true, p: 226, e: "The first element alone is already a sorted sublist; each of the other n − 1 elements needs a pass." },
        { t: "The outer loop iterates once per pass and the inner loop finds the position of insertion.", c: true, p: 227, e: "Same two-loop pattern as selection and bubble sort." },
        { t: "After pass k, the first k + 1 elements are in order, but they need not be the k + 1 smallest of the whole list.", c: true, p: 227, e: "Only elements already seen are sorted; e.g. in Figure 8.17, 8 enters the front only in pass 3." }
      ]
    },
    {
      id: "F8-20",
      section: "8.5 Basic Algorithms",
      q: "The list 31 8 42 17 25 4 is sorted in ascending order with insertion sort. Which of the following are true?",
      options: [
        { t: "After pass 1: 8 31 42 17 25 4", c: true, p: 227, e: "8 is inserted before 31." },
        { t: "After pass 2 the list is unchanged from pass 1.", c: true, p: 227, e: "42 is already larger than 31, so it stays in place: 8 31 42 17 25 4." },
        { t: "After pass 3: 8 17 31 42 25 4", c: true, p: 227, e: "17 is inserted between 8 and 31." },
        { t: "After pass 4: 4 8 17 25 31 42", c: false, p: 227, e: "Pass 4 inserts 25: 8 17 25 31 42 4. Only pass 5 moves 4 to the front." },
        { t: "After pass 4, the smallest element 4 is already in the first position.", c: false, p: 227, e: "4 is the last element; insertion sort does not look at it until pass 5." }
      ]
    },
    {
      id: "F8-21",
      section: "8.5 Basic Algorithms",
      q: "The list 50 20 70 10 40 30 is to be sorted in ascending order. Which of the following pairs (algorithm, list after pass 1) are correct, using the textbook's versions of the algorithms?",
      options: [
        { t: "Selection sort: 10 20 70 50 40 30", c: true, p: 224, e: "Smallest 10 is swapped with 50." },
        { t: "Bubble sort: 10 50 20 70 30 40", c: true, p: 226, e: "From the end: 30<40 swap; 30>10 no; 10<70 swap; 10<20 swap; 10<50 swap -> 10 50 20 70 30 40." },
        { t: "Insertion sort: 10 20 50 70 40 30", c: false, p: 227, e: "Pass 1 of insertion sort only inserts 20 into the sorted sublist {50}: 20 50 70 10 40 30." },
        { t: "Bubble sort: 10 50 70 20 40 30", c: false, p: 226, e: "Bubbling 10 forward also exchanges 30 and 40 at the end, and 10 passes 70 and 20; the result is 10 50 20 70 30 40." },
        { t: "Selection sort: 10 50 20 70 40 30", c: false, p: 224, e: "Selection sort swaps 10 directly with 50; the elements between do not shift." }
      ]
    },
    {
      id: "F8-22",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about the three sorting algorithms in this chapter (selection, bubble, insertion) are true?",
      options: [
        { t: "They are the least efficient sorting algorithms and should not be used for lists of more than a few hundred elements.", c: true, p: 227, e: "The book says they are not practical for large lists." },
        { t: "They are the foundation of more efficient algorithms such as quicksort, heap sort, and merge sort.", c: true, p: 227, e: "Listed as one reason for teaching them." },
        { t: "They are the simplest sorting algorithms to understand and analyze.", c: true, p: 227, e: "The other reason the book gives for teaching them." },
        { t: "One algorithm may be more efficient for a partially sorted list and another for a completely unsorted list.", c: true, p: 228, e: "This is why so many sorting algorithms exist." },
        { t: "Choosing the best algorithm for an application requires a measurement called the complexity of algorithms.", c: true, p: 228, e: "Complexity is discussed in Chapter 18." }
      ]
    },
    {
      id: "F8-23",
      section: "8.5 Basic Algorithms",
      q: "Which of the following statements about searching are true?",
      options: [
        { t: "Binary search requires the list to be sorted first.", c: true, p: 228, e: "Binary search works only on an ordered list." },
        { t: "Sequential search can be used to locate an item in any list.", c: true, p: 228, e: "It does not require the list to be ordered." },
        { t: "Binary search can be applied to an unsorted list as long as the list is small.", c: false, p: 228, e: "Size does not matter: binary search always needs a sorted list." },
        { t: "Searching a list means finding the location of the last element that contains the given value.", c: false, p: 228, e: "The book defines it as finding the location of the first element containing the value." },
        { t: "Sequential search is the preferred method for large lists that are searched often.", c: false, p: 228, e: "Sequential search is used for small lists or lists not searched often; otherwise sort and use binary search." }
      ]
    },
    {
      id: "F8-24",
      section: "8.5 Basic Algorithms",
      q: "A sequential search (starting at position 1) is performed on the unsorted list below. Which of the following are true?",
      code: "position: 1  2  3  4  5  6  7  8  9  10 11 12\nvalue:    17 5  42 8  63 29 11 54 3  38 70 26",
      options: [
        { t: "Finding target 29 takes 6 comparisons.", c: true, p: 228, e: "29 is at position 6; it is compared with 17, 5, 42, 8, 63, 29." },
        { t: "Finding target 17 takes 1 comparison.", c: true, p: 228, e: "17 is the first element." },
        { t: "Searching for 40 (not in the list) takes 12 comparisons.", c: true, p: 228, e: "The search continues until the end of the list: all 12 elements are compared." },
        { t: "Finding target 26 takes 1 comparison, because the search also starts from the end.", c: false, p: 228, e: "Sequential search starts from the beginning; 26 is at position 12, so 12 comparisons." },
        { t: "Searching for 40 stops after 5 comparisons, because 63 > 40.", c: false, p: 228, e: "That early stop is valid only for a sorted list; this list is unsorted, so all 12 must be checked." }
      ]
    },
    {
      id: "F8-25",
      section: "8.5 Basic Algorithms",
      q: "Binary search (mid = (first + last) / 2 truncated; if target > data[mid], first ← mid + 1; if target < data[mid], last ← mid − 1) looks for target 60 in the sorted list below. Which of the following are true?",
      code: "position: 1  2  3  4  5  6  7  8  9  10 11 12\nvalue:    3  9  14 20 27 33 38 45 51 60 72 85",
      options: [
        { t: "Step 1: first = 1, last = 12, mid = 6", c: true, p: 229, e: "(1 + 12) / 2 = 6.5 -> 6; data[6] = 33 < 60, so first ← 7." },
        { t: "Step 2: first = 7, last = 12, mid = 9", c: true, p: 230, e: "(7 + 12) / 2 = 9.5 -> 9; data[9] = 51 < 60, so first ← 10." },
        { t: "Step 3: first = 10, last = 12, mid = 11", c: true, p: 230, e: "(10 + 12) / 2 = 11; data[11] = 72 > 60, so last ← 10." },
        { t: "Step 4: first = 10, last = 10, mid = 10", c: true, p: 230, e: "(10 + 10) / 2 = 10; data[10] = 60 = target." },
        { t: "The target is found at position 10 after 4 comparisons with list elements.", c: true, p: 230, e: "Compared with 33, 51, 72, 60: 4 comparisons." }
      ]
    },
    {
      id: "F8-26",
      section: "8.5 Basic Algorithms",
      q: "Using the same binary search and the same list (3 9 14 20 27 33 38 45 51 60 72 85, positions 1–12), we search for target 25, which is **not** in the list. Which of the following is true?",
      options: [
        { t: "The search ends when last (4) becomes smaller than first (5).", c: true, p: 230, e: "Trace: (1,12,mid 6: 33>25 -> last 5), (1,5,mid 3: 14<25 -> first 4), (4,5,mid 4: 20<25 -> first 5), (5,5,mid 5: 27>25 -> last 4). last < first, stop." },
        { t: "The mid values computed are 6, 3, 5.", c: false, p: 230, e: "The mid values are 6, 3, 4, 5." },
        { t: "Only 3 comparisons with list elements are made.", c: false, p: 230, e: "4 comparisons are made (33, 14, 20, 27)." },
        { t: "After the first comparison, first moves to 7.", c: false, p: 230, e: "25 < 33, so the second half is ignored: last moves to 5 and first stays 1." },
        { t: "The last mid computed is 4.", c: false, p: 230, e: "The last mid is (5 + 5) / 2 = 5, where 27 is compared with 25." }
      ]
    },
    {
      id: "F8-27",
      section: "8.5 Basic Algorithms",
      q: "A sorted list contains 1 000 000 elements. Which of the following worst-case numbers of comparisons (with list elements) are correct?",
      options: [
        { t: "Sequential search: 1 000 000 comparisons", c: true, p: 229, e: "The book: with a million elements, sequential search needs a million comparisons in the worst case." },
        { t: "Binary search: about 20 comparisons", c: true, p: 229, e: "Each comparison halves the list: floor(log2 1 000 000) + 1 = 19 + 1 = 20 (the exact count is not in the textbook)." },
        { t: "Binary search: about 500 000 comparisons", c: false, p: 229, e: "Binary search halves the range each time; it does not check half of all elements one by one." },
        { t: "Binary search: about 1000 comparisons", c: false, p: 229, e: "1000 would be the square root of n; binary search needs only about log2 n ≈ 20." },
        { t: "Sequential search: about 20 comparisons", c: false, p: 229, e: "That is the binary search figure; sequential search may need to check every element." }
      ]
    },
    {
      id: "F8-28",
      section: "8.6 Subalgorithms",
      q: "Which of the following statements about subalgorithms are true?",
      options: [
        { t: "Using subalgorithms makes an algorithm more understandable.", c: true, p: 231, e: "One of the two advantages listed (e.g. we see at once that FindSmallest is repeated)." },
        { t: "A subalgorithm can be called many times in different parts of the main algorithm without being rewritten.", c: true, p: 231, e: "The second advantage listed." },
        { t: "Structured programming forbids dividing a subalgorithm into smaller subalgorithms.", c: false, p: 230, e: "The opposite: each subalgorithm is in turn divided into smaller subalgorithms." },
        { t: "In SelectionSort, the subalgorithm FindSmallest is called only once, before the first pass.", c: false, p: 230, e: "SelectionSort calls FindSmallest in each iteration (each pass)." },
        { t: "A structure chart shows the flow of control inside a single loop.", c: false, p: 231, e: "A structure chart shows the relationship between algorithms and subalgorithms." }
      ]
    },
    {
      id: "F8-29",
      section: "8.7 Recursion",
      q: "Which of the following statements about recursion and iteration is true?",
      options: [
        { t: "An algorithm is iterative whenever its definition does not involve the algorithm itself.", c: true, p: 231, e: "This is the book's definition of an iterative algorithm." },
        { t: "The recursive factorial algorithm (Algorithm 8.7) needs a while loop.", c: false, p: 233, e: "It needs no loop; the recursion itself provides the repetition." },
        { t: "A recursive solution first solves the problem from bottom to top and then decomposes it from top to bottom.", c: false, p: 231, e: "Reversed: first decompose top to bottom, then solve bottom to top." },
        { t: "A recursive solution always uses fewer steps and less memory than the iterative one.", c: false, p: 232, e: "The book says only that recursion is often easier and more elegant; on paper it looks longer (claims about memory are not in the textbook)." },
        { t: "In the recursive definition, Factorial(0) is undefined.", c: false, p: 231, e: "Factorial(n) = 1 if n = 0; this base case stops the recursion." }
      ]
    },
    {
      id: "F8-30",
      section: "8.7 Recursion",
      q: "Algorithm 8.6 (iterative factorial) is called with n = 5. Which of the following is true?",
      code: "Algorithm: Factorial (n)\n{\n  F ← 1\n  i ← 1\n  while (i ≤ n)\n  {\n    F ← F × i\n    i ← i + 1\n  }\n  return F\n}",
      options: [
        { t: "After the loop, F = 120 and i = 6.", c: true, p: 232, e: "F after each iteration: 1, 2, 6, 24, 120; i goes 2, 3, 4, 5, 6 and the loop exits when i = 6." },
        { t: "After the loop, F = 120 and i = 5.", c: false, p: 232, e: "The loop exits only when i ≤ 5 is false, i.e. i = 6." },
        { t: "The returned value is 24.", c: false, p: 232, e: "24 is F after the 4th iteration; the 5th multiplies by 5: 120." },
        { t: "The loop body executes 6 times.", c: false, p: 232, e: "i = 1, 2, 3, 4, 5: the body runs 5 times." },
        { t: "After the 3rd iteration, F = 24.", c: false, p: 232, e: "After the 3rd iteration F = 1 × 1 × 2 × 3 = 6." }
      ]
    },
    {
      id: "F8-31",
      section: "8.7 Recursion",
      q: "What is printed when Show(3) is called?",
      code: "Algorithm: Show (n)\n{\n  if (n > 0)\n  {\n    print n\n    Show (n − 1)\n    print n\n  }\n}",
      options: [
        { t: "3 2 1 1 2 3", c: true, p: 231, e: "On the way down (decomposition) it prints 3, 2, 1; Show(0) prints nothing; on the way back up it prints 1, 2, 3." },
        { t: "3 2 1", c: false, p: 231, e: "This misses the second print, which runs after each recursive call returns." },
        { t: "1 2 3 3 2 1", c: false, p: 231, e: "The first print happens before the recursive call, so 3 is printed first." },
        { t: "3 2 1 0 0 1 2 3", c: false, p: 231, e: "Show(0) does nothing because the condition n > 0 is false; 0 is never printed." },
        { t: "3 3 2 2 1 1", c: false, p: 231, e: "The second 'print 3' waits until Show(2) and all its calls have finished." }
      ]
    },
    {
      id: "F8-32",
      section: "8.7 Recursion",
      q: "Using the recursive definitions below (from the end-of-chapter problems) and Algorithm 8.7, which of the following are true?",
      code: "gcd(x, y) = x                          if y = 0\n          = gcd(y, x mod y)            otherwise\n\nC(n, k)   = 1                          if k = 0 or n = k\n          = C(n−1, k) + C(n−1, k−1)    if n > k > 0\n\nFib(n)    = 0 if n = 0;  1 if n = 1\n          = Fib(n−1) + Fib(n−2)        if n > 1",
      options: [
        { t: "gcd(84, 36) = 12", c: true, p: 237, e: "gcd(84,36) -> gcd(36, 84 mod 36 = 12) -> gcd(12, 0) = 12." },
        { t: "C(6, 2) = 15", c: true, p: 237, e: "C(6,2) = C(5,2) + C(5,1) = 10 + 5 = 15." },
        { t: "Fib(7) = 8", c: false, p: 237, e: "Fib: 0, 1, 1, 2, 3, 5, 8, 13 -> Fib(6) = 8 and Fib(7) = 13." },
        { t: "gcd(17, 29) = 17", c: false, p: 237, e: "gcd(17,29) -> gcd(29,17) -> gcd(17,12) -> gcd(12,5) -> gcd(5,2) -> gcd(2,1) -> gcd(1,0) = 1." },
        { t: "Computing Factorial(4) with Algorithm 8.7 makes 4 calls to Factorial in total.", c: false, p: 233, e: "Calls: Factorial(4), (3), (2), (1), (0): 5 calls in total; Factorial(0) returns 1." }
      ]
    }
  ]
});
