/*
 * Foundations Ch 13 — Abstract Data Types
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Covered in the book: ADT background/model, stacks, queues, general linear lists, trees, binary trees
 * (traversals, expression trees), binary search trees, graphs. NOT covered: AVL trees, heaps, tree height
 * formulas, adjacency matrix/list, graph DFS/BFS, MST — these appear only as distractors marked (not in the textbook).
 */
QuizBank.register({
  id: "f13",
  title: "Foundations Ch 13 — Abstract Data Types",
  pdfOffset: 320,
  questions: [
    // ---------------- 13.1 Background ----------------
    {
      id: "F13-01",
      section: "13.1 Background",
      q: "According to the textbook, an abstract data type (ADT) consists of which of the following?",
      options: [
        { t: "Definition of data", c: true, p: 323,
          e: "Correct. The first part of an ADT is the definition of the data type." },
        { t: "Definition of operations", c: true, p: 323,
          e: "Correct. The ADT is packaged with the operations that are meaningful for the data type." },
        { t: "Encapsulation of data and operations", c: true, p: 323,
          e: "Correct. Data and operations are encapsulated and hidden from the user." },
        { t: "A description of how each operation is implemented, visible to the user", c: false, p: 323,
          e: "Incorrect. The whole point of abstraction is that how an operation is done is hidden; only what it can do is known." },
        { t: "Inheritance from a base class", c: false, p: 323,
          e: "Incorrect. Inheritance is an object-oriented concept, not part of the book's ADT definition (not in the textbook)." }
      ]
    },
    {
      id: "F13-02",
      section: "13.1 Background",
      q: "Which of the following statements about abstraction and the ADT model are true?",
      options: [
        { t: "The user knows what the data type can do, but how it is done is hidden.", c: true, p: 323,
          e: "Correct. This is the textbook's two-point meaning of abstraction." },
        { t: "The application program can access only the public operations, through the interface.", c: true, p: 323,
          e: "Correct. The interface lists the public operations and the data passed to or returned from them." },
        { t: "Private operations are for internal use by the ADT and depend on the chosen data structure.", c: true, p: 323,
          e: "Correct. Private operations depend on the data structures (array, linked list, ...) chosen in the implementation." },
        { t: "The public operations and the interface should be independent of the implementation.", c: true, p: 323,
          e: "Correct. Changing the internal data structure should not change the interface seen by the application." },
        { t: "Most computer languages provide complete ADT packages such as stack and queue as built-in parts of the language.", c: false, p: 324,
          e: "Incorrect. The book says computer languages do not provide ADT packages; an ADT is first implemented and kept in a library." }
      ]
    },
    {
      id: "F13-03",
      section: "13.1 Background",
      q: "Which of the following does the textbook list as simple ADTs that are already implemented in most programming languages?",
      options: [
        { t: "Integer", c: true, p: 322,
          e: "Correct. C defines an integer ADT with predefined range and operations (addition, subtraction, ...)." },
        { t: "Real", c: true, p: 322,
          e: "Correct. Real is listed among the simple ADTs available in most languages." },
        { t: "Character", c: true, p: 322,
          e: "Correct. Character is listed among the simple ADTs." },
        { t: "Pointer", c: true, p: 322,
          e: "Correct. Pointer is listed among the simple ADTs." },
        { t: "All of the above", c: true, p: 322,
          e: "Correct. Integer, real, character and pointer are all simple ADTs; complex ADTs such as lists, stacks and queues are usually not built in." }
      ]
    },
    // ---------------- 13.2 Stacks ----------------
    {
      id: "F13-04",
      section: "13.2 Stacks",
      q: "Which of the following statements about stacks are true?",
      options: [
        { t: "All additions and deletions are made at one end, called the top.", c: true, p: 324,
          e: "Correct. A stack is a restricted linear list accessed only at the top." },
        { t: "Data pushed in the order 5, 10, 15, 20 are popped in the order 20, 15, 10, 5.", c: true, p: 324,
          e: "Correct. The order is reversed: last in, first out (LIFO)." },
        { t: "The four basic stack operations are stack, push, pop and dequeue.", c: false, p: 324,
          e: "Incorrect. The four basic stack operations are stack, push, pop and empty; dequeue is a queue operation." },
        { t: "The pop operation returns a copy of the top element and leaves the element in the stack.", c: false, p: 325,
          e: "Incorrect. pop deletes the top element; the element below it becomes the new top." },
        { t: "A stack is a first in, first out (FIFO) structure.", c: false, p: 324,
          e: "Incorrect. A stack is LIFO; a queue is FIFO." }
      ]
    },
    {
      id: "F13-05",
      section: "13.2 Stacks",
      q: "Which of the following are the broad categories of stack applications given in the textbook?",
      options: [
        { t: "Reversing data items", c: true, p: 326,
          e: "Correct. e.g. (2, 4, 7, 1, 6, 8) becomes (8, 6, 1, 7, 4, 2); also used to print binary digits in the right order." },
        { t: "Pairing data items", c: true, p: 326,
          e: "Correct. e.g. a compiler checks that every opening parenthesis is paired with a closing one." },
        { t: "Postponing data usage", c: true, p: 326,
          e: "Correct. Listed as the third category (e.g. postponing operators when evaluating postfix expressions)." },
        { t: "Backtracking steps", c: true, p: 326,
          e: "Correct. Listed as the fourth category." },
        { t: "Spooling print jobs between a fast CPU and a slow printer", c: false, p: 334,
          e: "Incorrect. A spool queue is a queue (FIFO) application, not a stack application." }
      ]
    },
    {
      id: "F13-06",
      section: "13.2 Stacks",
      q: "After the following algorithm segment is executed, which of the following statements are true?",
      code: "stack (S)\npush (S, 4)\npush (S, 9)\npush (S, 7)\npop (S, x)\npush (S, 1)\npop (S, y)\npop (S, z)\npush (S, x)\npush (S, y)",
      options: [
        { t: "x = 7", c: true, p: 325,
          e: "Correct. After pushing 4, 9, 7 the top is 7, so the first pop gives x = 7 (S = 4, 9)." },
        { t: "y = 9", c: false, p: 325,
          e: "Incorrect. 1 is pushed after the first pop, so y = 1 (S = 4, 9)." },
        { t: "z = 9", c: true, p: 325,
          e: "Correct. After y is popped the top is 9, so z = 9 (S = 4)." },
        { t: "Final S (bottom → top): 4, 7, 1", c: true, p: 325,
          e: "Correct. S = 4, then push x = 7 → 4, 7, then push y = 1 → 4, 7, 1." },
        { t: "S contains 4 elements at the end.", c: false, p: 325,
          e: "Incorrect. S contains 3 elements: 4, 7, 1." }
      ]
    },
    {
      id: "F13-07",
      section: "13.2 Stacks",
      q: "The values 1, 2, 3, 4, 5 are pushed onto an initially empty stack in this order, but a pop may be done at any time between pushes. Which of the following pop (output) sequences are possible?",
      options: [
        { t: "3 2 1 5 4", c: true, p: 324,
          e: "Possible: push 1, 2, 3, pop 3, 2, 1, push 4, 5, pop 5, 4." },
        { t: "4 3 5 1 2", c: false, p: 324,
          e: "Impossible: after popping 4, 3, 5 the stack holds 1, 2 with 2 on top, so 1 cannot come out before 2." },
        { t: "1 2 3 4 5", c: true, p: 324,
          e: "Possible: push each value and pop it immediately." },
        { t: "2 4 3 5 1", c: true, p: 324,
          e: "Possible: push 1, 2, pop 2; push 3, 4, pop 4, pop 3; push 5, pop 5; pop 1." },
        { t: "5 4 1 2 3", c: false, p: 324,
          e: "Impossible: after popping 5, 4 the stack holds 1, 2, 3 with 3 on top, so 1 cannot be popped next." }
      ]
    },
    {
      id: "F13-08",
      section: "13.2 Stacks",
      q: "Algorithm 13.1 (DecimalToBinary) pushes each remainder (number mod 2) onto a stack, then pops and prints. For number = 44, which of the following statements are true?",
      options: [
        { t: "The first remainder pushed is 0.", c: true, p: 327,
          e: "Correct. 44 mod 2 = 0. The remainders pushed are 0, 0, 1, 1, 0, 1 (44, 22, 11, 5, 2, 1)." },
        { t: "Exactly 6 push operations are performed.", c: true, p: 327,
          e: "Correct. number goes 44 → 22 → 11 → 5 → 2 → 1 → 0, giving 6 remainders." },
        { t: "The first value popped and printed is 1.", c: true, p: 327,
          e: "Correct. The last remainder pushed (from 1 mod 2) is 1 and is on top (LIFO)." },
        { t: "The printed output is 101100.", c: true, p: 327,
          e: "Correct. Popping gives 1, 0, 1, 1, 0, 0 = 101100₂ = 32 + 8 + 4 = 44." },
        { t: "Printing the remainders as they are created (without the stack) would also print 101100.", c: false, p: 327,
          e: "Incorrect. Without the stack the digits come out reversed: 001101. That is why the stack's reversing property is used." }
      ]
    },
    {
      id: "F13-09",
      section: "13.2 Stacks",
      q: "Algorithm 13.2 pushes every '(' onto a stack, pops on every ')' (printing a message if the stack is empty), and prints a message if the stack is not empty at the end. Which of the following expressions finish with NO error message?",
      options: [
        { t: "((a+b)*c)", c: true, p: 328,
          e: "Correct. push, push, pop, pop; the stack is empty at the end and never underflows." },
        { t: "(a+b))*(c", c: false, p: 328,
          e: "Incorrect. The second ')' finds an empty stack (message), and the final '(' remains on the stack (another message)." },
        { t: "a*(b+(c-d)", c: false, p: 329,
          e: "Incorrect. Two '(' are pushed but only one is popped; the stack is not empty at the end." },
        { t: "(a)(b)((c))", c: true, p: 328,
          e: "Correct. Every ')' pops a matching '('; maximum stack depth is 2 and the stack ends empty." },
        { t: ")a+b(", c: false, p: 328,
          e: "Incorrect. The first ')' finds an empty stack, and the last '(' is left on the stack." }
      ]
    },
    {
      id: "F13-10",
      section: "13.2 Stacks",
      q: "Stack S1 holds (bottom → top) 3, 8, 5, 1 and S2 is empty. A while loop repeatedly pops S1 and pushes the value onto S2 until S1 is empty. What is S2 (bottom → top) afterwards?",
      options: [
        { t: "3, 8, 5, 1", c: false, p: 325,
          e: "Incorrect. Moving one stack to another element by element reverses the order." },
        { t: "1, 5, 8, 3", c: true, p: 325,
          e: "Correct. Pops come out 1, 5, 8, 3 and are pushed in that order, so 1 is at the bottom and 3 on top." },
        { t: "1, 3, 5, 8", c: false, p: 325,
          e: "Incorrect. Stacks do not sort their contents." },
        { t: "8, 3, 1, 5", c: false, p: 325,
          e: "Incorrect. The correct order is 1, 5, 8, 3." },
        { t: "S2 is empty", c: false, p: 325,
          e: "Incorrect. All four elements are moved into S2; it is S1 that becomes empty." }
      ]
    },
    {
      id: "F13-11",
      section: "13.2 Stacks",
      q: "The postfix expression 8 2 5 * + 1 3 2 * + 4 - / is evaluated with a stack (push operands; for an operator pop two operands, apply, push the result). Which of the following statements are true?",
      options: [
        { t: "The final value is 6.", c: true, p: 345,
          e: "Correct. 8 + 2×5 = 18; 1 + 3×2 − 4 = 3; 18 / 3 = 6." },
        { t: "The first operator actually applied is *.", c: true, p: 345,
          e: "Correct. 2 * 5 = 10 is the first operation; the operator is used only after both operands are available (postponement)." },
        { t: "The stack never holds more than 4 values.", c: true, p: 326,
          e: "Correct. The maximum is 18, 1, 3, 2 (4 values) just before the second *." },
        { t: "Right after the operand 4 is pushed, the stack holds 3 values.", c: true, p: 326,
          e: "Correct. At that point the stack is 18, 7, 4." },
        { t: "Six operators are applied in total.", c: true, p: 345,
          e: "Correct. The operators are *, +, *, +, −, / — six in all." }
      ]
    },
    // ---------------- 13.3 Queues ----------------
    {
      id: "F13-12",
      section: "13.3 Queues",
      q: "After the following algorithm segment is executed, which of the following statements are true?",
      code: "queue (Q)\nenqueue (Q, 6)\nenqueue (Q, 14)\nenqueue (Q, 3)\ndequeue (Q, a)\nenqueue (Q, 8)\ndequeue (Q, b)\nenqueue (Q, a)\nenqueue (Q, b)",
      options: [
        { t: "a = 6", c: true, p: 331,
          e: "Correct. Q = 6, 14, 3 (front → rear); dequeue removes the front element 6." },
        { t: "b = 14", c: true, p: 331,
          e: "Correct. Q = 14, 3, 8; the next dequeue removes 14." },
        { t: "The front element at the end is 3.", c: true, p: 331,
          e: "Correct. Q = 3, 8 before re-enqueuing a and b at the rear." },
        { t: "The rear element at the end is 14.", c: true, p: 331,
          e: "Correct. b = 14 is enqueued last, so it is at the rear." },
        { t: "Final Q (front → rear): 3, 8, 6, 14", c: true, p: 331,
          e: "Correct. 3, 8 then enqueue 6 then enqueue 14 → 3, 8, 6, 14." }
      ]
    },
    {
      id: "F13-13",
      section: "13.3 Queues",
      q: "Which of the following problems does the textbook solve using a queue (rather than a stack)?",
      options: [
        { t: "A spool queue between a fast CPU and a slow printer", c: true, p: 334,
          e: "Correct. Example 13.6: the CPU sends chunks to the queue and the printer dequeues them slowly." },
        { t: "Separating data into two categories (< 1000 and ≥ 1000) while keeping the original order inside each category", c: true, p: 333,
          e: "Correct. Example 13.5 (Algorithm 13.3) uses two queues; FIFO preserves the order." },
        { t: "Printing the binary digits of a decimal integer in the correct order", c: false, p: 327,
          e: "Incorrect. Algorithm 13.1 uses a stack because the digits must be reversed." },
        { t: "Checking that parentheses in an expression are paired", c: false, p: 328,
          e: "Incorrect. Algorithm 13.2 uses a stack (pairing data items)." },
        { t: "Backtracking steps", c: false, p: 326,
          e: "Incorrect. Backtracking is listed as a stack application category." }
      ]
    },
    {
      id: "F13-14",
      section: "13.3 Queues",
      q: "Algorithm 13.3 (Categorizer) enqueues each value < 1000 into Q1 and each value ≥ 1000 into Q2, then prints all of Q1 followed by all of Q2. What is printed for the list 1500, 320, 1000, 47, 999, 2048, 615?",
      options: [
        { t: "320 47 999 615 1500 1000 2048", c: true, p: 333,
          e: "Correct. Q1 = 320, 47, 999, 615 and Q2 = 1500, 1000, 2048, each in arrival (FIFO) order; Q1 is printed first." },
        { t: "47 320 615 999 1000 1500 2048", c: false, p: 333,
          e: "Incorrect. Queues do not sort; each category keeps the order of arrival." },
        { t: "1500 1000 2048 320 47 999 615", c: false, p: 334,
          e: "Incorrect. Q1 (values < 1000) is printed before Q2." },
        { t: "320 47 999 615 1000 1500 2048", c: false, p: 333,
          e: "Incorrect. Q2 keeps arrival order 1500, 1000, 2048." },
        { t: "320 47 999 1000 615 1500 2048", c: false, p: 333,
          e: "Incorrect. 1000 is not < 1000, so it goes to Q2." }
      ]
    },
    {
      id: "F13-15",
      section: "13.3 Queues",
      q: "Which of the following statements about the textbook's implementations of stacks, queues and lists are true?",
      options: [
        { t: "The array implementation of a stack uses a record with a count field and the index of the top element.", c: true, p: 329,
          e: "Correct. The record has two fields: count and top." },
        { t: "The array implementation of a queue uses a record with count, the index of the front, and the index of the rear.", c: true, p: 335,
          e: "Correct. A queue needs three fields because it is accessed at both ends." },
        { t: "The head node of a linked-list queue needs only a pointer to the front element.", c: false, p: 335,
          e: "Incorrect. It has three fields: count, a pointer to the front and a pointer to the rear." },
        { t: "A stack ADT can be implemented only with an array.", c: false, p: 329,
          e: "Incorrect. A stack can be implemented with either an array or a linked list." },
        { t: "The array implementation of a general linear list stores count and the index of the last element.", c: false, p: 340,
          e: "Incorrect. It stores count and the index of the first element." }
      ]
    },
    // ---------------- 13.4 General Linear Lists ----------------
    {
      id: "F13-16",
      section: "13.4 General Linear Lists",
      q: "Which of the following are restricted linear lists according to the textbook?",
      options: [
        { t: "Stack", c: true, p: 335,
          e: "Correct. Insertion and deletion are restricted to the top." },
        { t: "Queue", c: true, p: 335,
          e: "Correct. Insertion only at the rear and deletion only at the front." },
        { t: "General linear list", c: false, p: 335,
          e: "Incorrect. In a general linear list insertion and deletion can be done anywhere (beginning, middle or end)." },
        { t: "Binary search tree", c: false, p: 345,
          e: "Incorrect. A BST is a (non-linear) binary tree, not a linear list." },
        { t: "Graph", c: false, p: 347,
          e: "Incorrect. A graph is a non-linear structure in which a node may have several parents." }
      ]
    },
    {
      id: "F13-17",
      section: "13.4 General Linear Lists",
      q: "Which of the following is **NOT** one of the properties of a general linear list as defined in the textbook?",
      options: [
        { t: "The elements are of the same type.", c: false, p: 335,
          e: "This IS a listed property, so it is not an answer." },
        { t: "There is a first element and a last element.", c: false, p: 335,
          e: "This IS a listed property (elements are arranged sequentially), so it is not an answer." },
        { t: "Each element except the first has a unique predecessor; each except the last has a unique successor.", c: false, p: 335,
          e: "This IS a listed property, so it is not an answer." },
        { t: "Each element is a record with a key field, and elements are sorted by key.", c: false, p: 335,
          e: "This IS a listed property, so it is not an answer." },
        { t: "Insertion and deletion are allowed only at the two ends of the list.", c: true, p: 335,
          e: "Answer (NOT a property). In a general linear list insertion and deletion can be done anywhere, including the middle." }
      ]
    },
    {
      id: "F13-18",
      section: "13.4 General Linear Lists",
      q: "Which of the following statements about the general linear list operations are true?",
      options: [
        { t: "retrieve copies the element with the target key, but the element remains in the list.", c: true, p: 337,
          e: "Correct. Retrieval gives a copy; the list is unchanged." },
        { t: "delete returns the deleted element, so the program can modify it and reinsert it.", c: true, p: 337,
          e: "Correct. Example 13.8 changes a student's grade this way (delete, change field, insert)." },
        { t: "traverse accesses the elements sequentially and applies an action to each.", c: true, p: 337,
          e: "Correct. Unlike insert/delete/retrieve (random access), traversal is sequential access." },
        { t: "list creates an empty list.", c: true, p: 336,
          e: "Correct. The six operations are list, insert, delete, retrieve, traverse and empty." },
        { t: "The search for the insertion position is done at the ADT level by the application program.", c: false, p: 336,
          e: "Incorrect. Searching is done at the implementation level, not the ADT level." }
      ]
    },
    {
      id: "F13-19",
      section: "13.4 General Linear Lists",
      q: "The general linear list L keeps its elements sorted by key. What is L (first → last) after the following segment?",
      code: "list (L)\ninsert (L, 40)\ninsert (L, 15)\ninsert (L, 27)\nif (not empty (L)) delete (L, 20, e)\ndelete (L, 15, e)\ninsert (L, 33)\nretrieve (L, 27, e)",
      options: [
        { t: "15, 27, 33, 40", c: false, p: 338,
          e: "Incorrect. 15 is deleted by delete (L, 15, e)." },
        { t: "27, 33, 40", c: true, p: 338,
          e: "Correct. 15, 27, 40 → delete 20 finds nothing (list unchanged) → delete 15 → 27, 40 → insert 33 → 27, 33, 40; retrieve does not remove 27." },
        { t: "40, 27, 33", c: false, p: 336,
          e: "Incorrect. Insert keeps the list sorted by key, not in insertion order." },
        { t: "33, 40", c: false, p: 337,
          e: "Incorrect. retrieve only copies 27; it stays in the list." },
        { t: "15, 27, 40", c: false, p: 339,
          e: "Incorrect. Deleting the missing key 20 leaves the list unchanged, but 15 is then deleted and 33 inserted." }
      ]
    },
    // ---------------- 13.5 Trees ----------------
    {
      id: "F13-20",
      section: "13.5 Trees",
      q: "Which of the following statements about the arcs of tree nodes are **NOT** true?",
      options: [
        { t: "The root has no incoming arc.", c: false, p: 341,
          e: "True statement (Table 13.1), so not an answer." },
        { t: "A leaf has exactly one incoming arc and no outgoing arc.", c: false, p: 341,
          e: "True statement (Table 13.1), so not an answer." },
        { t: "An internal node has exactly one incoming arc and one or more outgoing arcs.", c: false, p: 341,
          e: "True statement (Table 13.1), so not an answer." },
        { t: "The root must have at least one outgoing arc.", c: true, p: 341,
          e: "Answer (NOT true). Table 13.1 allows the root 0 or more outgoing arcs (a one-node tree)." },
        { t: "A leaf may have two incoming arcs.", c: true, p: 341,
          e: "Answer (NOT true). Every non-root node has exactly one incoming arc (one parent), reached by a unique path." }
      ]
    },
    {
      id: "F13-21",
      section: "13.5 Trees",
      q: "For the tree shown, which of the following statements are true (using the textbook's terminology)?",
      code: "          A\n        / | \\\n       B  C  D\n      / \\     \\\n     E   F     G\n              / \\\n             H   I",
      options: [
        { t: "The leaves are C, E, F, H and I.", c: true, p: 341,
          e: "Correct. These nodes have one incoming arc and no outgoing arc." },
        { t: "The internal nodes are A, B, D and G.", c: false, p: 341,
          e: "Incorrect. A is the root, which the book treats as its own category; the internal nodes are B, D and G." },
        { t: "G and C are siblings.", c: false, p: 341,
          e: "Incorrect. Siblings share a parent; G's parent is D, C's parent is A." },
        { t: "The root A has three incoming arcs.", c: false, p: 341,
          e: "Incorrect. The root has no incoming arc; A has three outgoing arcs." },
        { t: "The descendants of D are G, H and I.", c: true, p: 341,
          e: "Correct. All nodes reachable from D; the subtree of A containing D has 4 nodes (D, G, H, I)." }
      ]
    },
    {
      id: "F13-22",
      section: "13.5 Trees",
      q: "Which of the following statements about binary trees are true?",
      options: [
        { t: "No node can have more than two subtrees.", c: true, p: 342,
          e: "Correct. A node can have zero, one or two subtrees, designated left and right." },
        { t: "A binary tree is either empty or a root with two subtrees, each of which is also a binary tree.", c: true, p: 342,
          e: "Correct. This is the recursive definition." },
        { t: "An empty (null) binary tree is a binary tree.", c: true, p: 342,
          e: "Correct. Figure 13.23 includes an empty binary tree." },
        { t: "Each subtree of a binary tree is itself a binary tree.", c: true, p: 342,
          e: "Correct. Stated with Figure 13.22." },
        { t: "Linked-list implementation of binary trees is more efficient for insertion and deletion and more prevalent than array implementation.", c: true, p: 345,
          e: "Correct. Binary trees can use arrays or linked lists; linked lists are more efficient and more common." }
      ]
    },
    {
      id: "F13-23",
      section: "13.5 Trees",
      q: "Which of the following statements about binary tree traversals are true?",
      options: [
        { t: "There are six possible depth-first sequences, and three of them have standard names.", c: true, p: 343,
          e: "Correct. Root/left/right can be ordered 3! = 6 ways; preorder, inorder and postorder are the named ones." },
        { t: "Breadth-first traversal processes all children of a node before proceeding with the next generation.", c: true, p: 344,
          e: "Correct. It goes level by level." },
        { t: "Inorder traversal processes the root before its left subtree.", c: false, p: 344,
          e: "Incorrect. Inorder is left subtree, root, right subtree; root first is preorder." },
        { t: "Preorder traversal processes the root after both subtrees.", c: false, p: 343,
          e: "Incorrect. That is postorder; 'pre' means the root is processed before the subtrees." },
        { t: "In postorder traversal the left subtree is processed after the root.", c: false, p: 344,
          e: "Incorrect. Postorder processes left subtree, right subtree, then the root." }
      ]
    },
    {
      id: "F13-24",
      section: "13.5 Trees",
      q: "For the binary tree shown, which of the following traversal results are correct?",
      code: "            M\n          /   \\\n         F     T\n        / \\     \\\n       C   J     W\n          / \\   /\n         H   K R",
      options: [
        { t: "Preorder: M F C J H K T W R", c: true, p: 343,
          e: "Correct. Root, then left subtree (F C J H K), then right subtree (T W R)." },
        { t: "Inorder: C F H J K M T R W", c: true, p: 344,
          e: "Correct. Left subtree (C F H J K), root M, right subtree (T R W; R is W's left child)." },
        { t: "Postorder: C H K J F R W T M", c: true, p: 344,
          e: "Correct. Left subtree (C H K J F), right subtree (R W T), then root M." },
        { t: "Breadth-first: M F T C J W H K R", c: true, p: 344,
          e: "Correct. Level by level, left to right: M | F T | C J W | H K R." },
        { t: "All of the above", c: true, p: 343,
          e: "Correct, since all four traversals listed are correct." }
      ]
    },
    {
      id: "F13-25",
      section: "13.5 Trees",
      q: "Which of the following root identifications for a binary tree are correct?",
      options: [
        { t: "Postorder K B D M A F → the root is F", c: true, p: 344,
          e: "Correct. In postorder the root is processed last." },
        { t: "Preorder R P T Q S → the root is R", c: true, p: 343,
          e: "Correct. In preorder the root is processed first." },
        { t: "Postorder X W Z Y → the root is Y", c: true, p: 344,
          e: "Correct. Last node of postorder." },
        { t: "Inorder J K L M N → the root must be L", c: false, p: 344,
          e: "Incorrect. Inorder alone does not determine the root; any node could be the root with the others split left/right." },
        { t: "Preorder B D A E C → the root is C", c: false, p: 343,
          e: "Incorrect. The root is the first node of preorder, B." }
      ]
    },
    {
      id: "F13-26",
      section: "13.5 Trees",
      q: "A binary tree with 10 nodes has Preorder: P D B A G E S Q R V and Inorder: A B D E G P Q R S V. Which of the following statements are true?",
      options: [
        { t: "Its postorder traversal is A B E G D R Q V S P.", c: true, p: 344,
          e: "Correct. Tree: P(D(B(A, −), G(E, −)), S(Q(−, R), V)); postorder = A B E G D R Q V S P." },
        { t: "The root is P.", c: true, p: 343,
          e: "Correct. The first node in preorder is the root." },
        { t: "The left subtree of the root contains 5 nodes.", c: true, p: 344,
          e: "Correct. In inorder, A B D E G lie to the left of P." },
        { t: "R is the left child of Q.", c: false, p: 344,
          e: "Incorrect. In inorder Q comes before R and S, and R follows Q in preorder, so R is Q's right child." },
        { t: "Its breadth-first traversal is P D S B G Q V A E R.", c: true, p: 344,
          e: "Correct. Levels: P | D S | B G Q V | A E R." }
      ]
    },
    {
      id: "F13-27",
      section: "13.5 Trees",
      q: "A binary tree has Inorder: D B G E A C H F I and Postorder: D G E B H I F C A. What is its preorder traversal?",
      options: [
        { t: "A B D E G C F H I", c: true, p: 343,
          e: "Correct. Root A (last in postorder); left {D B G E}: root B, left D, right E with left child G; right {C H F I}: root C, right child F with children H, I." },
        { t: "A B C D E F G H I", c: false, p: 344,
          e: "Incorrect. That is the breadth-first order of this tree." },
        { t: "A B D G E C H F I", c: false, p: 343,
          e: "Incorrect. G is the left child of E, so E is visited before G in preorder." },
        { t: "A C F I H B E G D", c: false, p: 343,
          e: "Incorrect. This visits right subtrees first; preorder is root, left, right." },
        { t: "A B D E G C H F I", c: false, p: 343,
          e: "Incorrect. F is C's right child and the root of {H, F, I}, so F comes before H." }
      ]
    },
    {
      id: "F13-28",
      section: "13.5 Trees",
      q: "Which of the following statements about expression trees are true?",
      options: [
        { t: "The root and internal nodes are operators, and the leaves are operands.", c: true, p: 345,
          e: "Correct. This is how the book defines an expression tree." },
        { t: "Inorder traversal produces the infix expression.", c: true, p: 345,
          e: "Correct." },
        { t: "Postorder traversal produces the postfix expression.", c: true, p: 345,
          e: "Correct. Preorder produces the prefix expression." },
        { t: "Compilers often change infix expressions to postfix before evaluating them.", c: true, p: 345,
          e: "Correct. One way to do this conversion is to build an expression tree." },
        { t: "Only the postfix notation needs parentheses.", c: false, p: 345,
          e: "Incorrect. Only the infix notation needs parentheses; prefix and postfix are unambiguous without them." }
      ]
    },
    {
      id: "F13-29",
      section: "13.5 Trees",
      q: "For the expression tree shown, which of the following are correct?",
      code: "          *\n        /   \\\n       -     +\n      / \\   / \\\n     a   b c   /\n              / \\\n             d   e",
      options: [
        { t: "Postfix: a b - c d e / + *", c: true, p: 345,
          e: "Correct. Postorder: left subtree (a b -), right subtree (c d e / +), then *." },
        { t: "Prefix: * - a b + c / d e", c: true, p: 345,
          e: "Correct. Preorder: *, then - a b, then + c / d e." },
        { t: "Infix: (a - b) * (c + d / e)", c: true, p: 345,
          e: "Correct. Inorder with the needed parentheses." },
        { t: "Postfix: a b - c d / e + *", c: false, p: 345,
          e: "Incorrect. This means (a - b) * (c / d + e); the / applies to d and e." },
        { t: "Prefix: * - a b / + c d e", c: false, p: 345,
          e: "Incorrect. This means (a - b) * ((c + d) / e)." }
      ]
    },
    {
      id: "F13-30",
      section: "13.5 Trees",
      q: "Which of the following infix expressions have the same value as the postfix expression A C - B D + * A + A B D + - / for all values of the variables?",
      options: [
        { t: "((A - C) * (B + D) + A) / (A - (B + D))", c: true, p: 345,
          e: "Correct. A C - → (A − C); B D + → (B + D); * → (A−C)*(B+D); A + → ... + A; A B D + - → A − (B + D); / divides them." },
        { t: "((A - C) * (B + D) + A) / (A - B + D)", c: false, p: 345,
          e: "Incorrect. A − B + D = (A − B) + D, but the postfix gives A − (B + D)." },
        { t: "(A - C) * (B + D) + A / (A - (B + D))", c: false, p: 345,
          e: "Incorrect. The / is the last operator applied (root of the tree), so it divides the whole numerator." },
        { t: "((C - A) * (B + D) + A) / (A - (B + D))", c: false, p: 345,
          e: "Incorrect. A C - means A − C, not C − A (the first popped value is the right operand)." },
        { t: "(A + (A - C) * (B + D)) / (A - B - D)", c: true, p: 345,
          e: "Correct. Addition is commutative and A − B − D = A − (B + D), so the value is the same." }
      ]
    },
    {
      id: "F13-31",
      section: "13.5 Trees",
      q: "For the infix expression A * (B + C) - D / E, which of the following are correct?",
      options: [
        { t: "Postfix: A B C + * D E / -", c: true, p: 345,
          e: "Correct. Tree root is −, left subtree A * (B + C) → A B C + *, right subtree D / E → D E /." },
        { t: "Prefix: - * A + B C / D E", c: true, p: 345,
          e: "Correct. Preorder of the same expression tree." },
        { t: "The root of the expression tree is the operator -.", c: true, p: 345,
          e: "Correct. − is evaluated last (lowest precedence, outside the parentheses)." },
        { t: "Postfix: A B + C * D E / -", c: false, p: 345,
          e: "Incorrect. This means (A + B) * C − D / E." },
        { t: "Prefix: * A + B C - / D E", c: false, p: 345,
          e: "Incorrect. The prefix form starts with the root operator −." }
      ]
    },
    {
      id: "F13-32",
      section: "13.5 Trees",
      q: "Which of the following statements are true?",
      options: [
        { t: "An inorder traversal of a binary search tree lists the keys in ascending order.", c: true, p: 346,
          e: "Correct. Stated as a key property of BSTs." },
        { t: "In a BST, the key of each node is greater than all keys in its left subtree and smaller than all keys in its right subtree.", c: true, p: 345,
          e: "Correct. This is the BST property." },
        { t: "A postorder traversal of a BST lists the keys in descending order.", c: false, p: 344,
          e: "Incorrect. Postorder visits the root last, so it is not sorted (right–root–left would give descending order)." },
        { t: "Every binary search tree is an AVL tree.", c: false, p: 345,
          e: "Incorrect (not in the textbook). An AVL tree is a BST whose balance factors are −1, 0 or +1; an unbalanced BST is not AVL." },
        { t: "A heap is a binary search tree.", c: false, p: 345,
          e: "Incorrect (not in the textbook). A heap orders each parent relative to its children, not left subtree < root < right subtree." }
      ]
    },
    {
      id: "F13-33",
      section: "13.5 Trees",
      q: "The keys 31, 12, 45, 7, 20, 38, 50, 16, 25 are inserted in this order into an empty binary search tree. What is the preorder traversal of the result?",
      options: [
        { t: "31 12 7 20 16 25 45 38 50", c: true, p: 343,
          e: "Correct. 31 root; 12 left, 45 right; 7 and 20 under 12; 38 and 50 under 45; 16 and 25 under 20. Preorder: 31, (12 7 20 16 25), (45 38 50)." },
        { t: "31 12 45 7 20 38 50 16 25", c: false, p: 344,
          e: "Incorrect. That is the breadth-first order (which here equals the insertion order)." },
        { t: "7 12 16 20 25 31 38 45 50", c: false, p: 346,
          e: "Incorrect. That is the inorder (sorted) traversal." },
        { t: "31 12 7 16 20 25 45 38 50", c: false, p: 343,
          e: "Incorrect. 16 is the left child of 20, so 20 is visited before 16." },
        { t: "31 7 12 16 20 25 38 45 50", c: false, p: 343,
          e: "Incorrect. 12 is the left child of the root and must follow 31 directly." }
      ]
    },
    {
      id: "F13-34",
      section: "13.5 Trees",
      q: "For the BST built by inserting 31, 12, 45, 7, 20, 38, 50, 16, 25 (in this order) into an empty tree, which of the following statements are true?",
      options: [
        { t: "Inorder: 7 12 16 20 25 31 38 45 50", c: true, p: 346,
          e: "Correct. The inorder traversal of a BST is sorted in ascending order." },
        { t: "Postorder: 7 16 25 20 12 38 50 45 31", c: true, p: 344,
          e: "Correct. Left subtree (7 16 25 20 12), right subtree (38 50 45), root 31." },
        { t: "The leaves are 7, 16, 25, 38 and 50.", c: true, p: 341,
          e: "Correct. These nodes have no children." },
        { t: "The longest path from the root to a leaf has 3 arcs.", c: true, p: 341,
          e: "Correct. 31 → 12 → 20 → 16 (or 25) uses 3 arcs." },
        { t: "16 is the left child of 12.", c: false, p: 345,
          e: "Incorrect. 16 > 12 goes right to 20, then 16 < 20 goes left: 16 is the left child of 20." }
      ]
    },
    {
      id: "F13-35",
      section: "13.5 Trees",
      q: "Which of the following binary trees are binary search trees?",
      code: "(a)      17          (b)      20          (c)      15\n        /  \\                /    \\               /\n       6    19            10      30           8\n      / \\                   \\                 /\n     3   14                  25              4\n\n(d)      50          (e)       9\n        /  \\                 /   \\\n      30    70              5     12\n           /  \\                  /\n         60    80               8",
      options: [
        { t: "(a)", c: true, p: 346,
          e: "Correct. 3 < 6 < 14 < 17 < 19; every subtree satisfies the BST property (inorder 3 6 14 17 19)." },
        { t: "(b)", c: false, p: 346,
          e: "Not a BST. 25 is in the left subtree of 20 but 25 > 20 (inorder 10 25 20 30 is not sorted)." },
        { t: "(c)", c: true, p: 346,
          e: "Correct. A left-only chain 15 > 8 > 4 is a valid BST." },
        { t: "(d)", c: true, p: 346,
          e: "Correct. Inorder 30 50 60 70 80 is sorted." },
        { t: "(e)", c: false, p: 346,
          e: "Not a BST. 8 lies in the right subtree of 9 but 8 < 9 (inorder 5 9 8 12 is not sorted)." }
      ]
    },
    {
      id: "F13-36",
      section: "13.5 Trees",
      q: "A BST holds integer keys between 1 and 100. Which of the following could be the sequence of keys examined when searching for 50 (Figure 13.30's search: go left if target < key, right if target > key)?",
      options: [
        { t: "90, 20, 80, 30, 70, 50", c: true, p: 346,
          e: "Possible. Range after each step: (<90), (20,90), (20,80), (30,80), (30,70); 50 is reached." },
        { t: "10, 75, 64, 43, 60, 57, 50", c: true, p: 346,
          e: "Possible. Ranges narrow to (10,75), (10,64), (43,64), (43,60), (43,57); each key lies inside its range." },
        { t: "70, 25, 60, 35, 65, 50", c: false, p: 346,
          e: "Impossible. After 60 we went left, so all later keys must be < 60; 65 violates this." },
        { t: "45, 80, 48, 75, 55, 49, 50", c: true, p: 346,
          e: "Possible. Ranges: (45,∞), (45,80), (48,80), (48,75), (48,55), (49,55); all keys fit." },
        { t: "20, 55, 30, 60, 50", c: false, p: 346,
          e: "Impossible. After 55 we went left, so later keys must be < 55; 60 violates this." }
      ]
    },
    {
      id: "F13-37",
      section: "13.5 Trees",
      q: "Which of the following insertion orders produce the same BST as inserting 40, 20, 60, 10, 30, 50, 70 into an empty tree?",
      options: [
        { t: "40, 60, 20, 70, 50, 30, 10", c: true, p: 345,
          e: "Same tree. 40 is the root, 20 and 60 its children, and each of 10, 30, 50, 70 is inserted after its parent." },
        { t: "40, 20, 10, 30, 60, 50, 70", c: true, p: 345,
          e: "Same tree. Every node still arrives after its parent." },
        { t: "20, 40, 10, 30, 60, 50, 70", c: false, p: 345,
          e: "Different. The first key inserted (20) becomes the root." },
        { t: "40, 30, 20, 10, 60, 50, 70", c: false, p: 345,
          e: "Different. 30 becomes the left child of 40 and 20 becomes the left child of 30." },
        { t: "40, 60, 50, 70, 20, 10, 30", c: true, p: 345,
          e: "Same tree. The right subtree is built first, but each node still follows its parent." }
      ]
    },
    {
      id: "F13-38",
      section: "13.5 Trees",
      q: "Which of the following statements about the BST ADT and its implementation are true?",
      options: [
        { t: "Each node in the linked implementation has two pointers, left and right.", c: true, p: 347,
          e: "Correct. left points to the left subtree, right to the right subtree." },
        { t: "If a subtree is empty, the corresponding pointer is null.", c: true, p: 347,
          e: "Correct." },
        { t: "A dummy node with the BST's name can hold information such as the number of nodes and points to the root.", c: true, p: 347,
          e: "Correct. Figure 13.31 shows count and root fields." },
        { t: "Searching a BST is more efficient than searching a general linear list because it uses a version of binary search.", c: true, p: 347,
          e: "Correct. A general linear list uses sequential search." },
        { t: "BSTs can be implemented only with arrays.", c: false, p: 347,
          e: "Incorrect. Arrays or linked lists can be used; linked structures are more common and more efficient." }
      ]
    },
    // ---------------- 13.6 Graphs ----------------
    {
      id: "F13-39",
      section: "13.6 Graphs",
      q: "Which of the following statements about graphs are true?",
      options: [
        { t: "A graph is made of a set of vertices and a set of edges (arcs) connecting them.", c: true, p: 347,
          e: "Correct. This is the book's definition." },
        { t: "Unlike a tree, a node in a graph can have one or more parents.", c: true, p: 347,
          e: "Correct. A tree is hierarchical with one parent per node." },
        { t: "In a directed graph (digraph), each edge has a direction from one vertex to the other.", c: true, p: 347,
          e: "Correct. Relations are one-way." },
        { t: "In an undirected graph, the relation represented by an edge is two-way.", c: true, p: 347,
          e: "Correct." },
        { t: "In a weighted graph each edge has a weight, e.g. the distance between two cities or the cost between two routers.", c: true, p: 348,
          e: "Correct. Examples 13.13 and 13.14; a router can use graph algorithms to find the shortest path." }
      ]
    },
    {
      id: "F13-40",
      section: "13.6 Graphs",
      q: "A directed graph has vertices A–F and the edges listed below. Which of the following statements are true?",
      code: "A → B    A → C    B → D    C → D\nC → E    D → E    E → F",
      options: [
        { t: "Vertex D has two parents (B and C).", c: true, p: 347,
          e: "Correct. Edges B → D and C → D both enter D." },
        { t: "Vertex E has two parents (C and D).", c: true, p: 347,
          e: "Correct. Edges C → E and D → E both enter E." },
        { t: "The graph has 7 edges.", c: true, p: 347,
          e: "Correct. Count the listed arcs: 7." },
        { t: "The graph is a tree, because A has no incoming arc.", c: false, p: 341,
          e: "Incorrect. In a tree every non-root node has exactly one incoming arc; D and E have two, so it is a graph but not a tree." },
        { t: "Row A of its adjacency matrix contains three 1s.", c: false, p: 347,
          e: "Incorrect (not in the textbook). A has only two outgoing edges (to B and C), so row A has two 1s." }
      ]
    }
  ]
});
