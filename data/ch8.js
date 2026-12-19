/*
 * Chapter 8 — Data Abstractions
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch8",
  title: "Chapter 8 — Data Abstractions",
  pdfOffset: 435, // 課本頁碼 436 = PDF 第 1 頁
  questions: [
    // ---------------- 8.1 Basic Data Structures ----------------
    {
      id: "8-01",
      section: "8.1 Basic Data Structures",
      q: "Which of the following statements about arrays and aggregate types are true?",
      options: [
        { t: "All entries of an array are of the same type.", c: true, p: 438,
          e: "Correct. An array is a \"rectangular\" block of data whose entries are of the same type." },
        { t: "The items (fields) of an aggregate may be of different types and sizes.", c: true, p: 438,
          e: "Correct. E.g., an employee record with a character-array name, an integer age and a float skill rating." },
        { t: "Fields of an aggregate are usually accessed by field name rather than by a numeric index.", c: true, p: 439,
          e: "Correct. E.g., Employee.Age rather than Employee[2]." },
        { t: "In a two-dimensional array, the first index identifies the column.", c: false, p: 438,
          e: "Incorrect. The first index identifies the row and the second identifies the column." },
        { t: "A Python list may hold items of different types, yet its items are still accessed by index.", c: true, p: 440,
          e: "Correct. E.g., [42, 'blue', 3.14592]; unlike a true aggregate, such a list is still indexed by position." }
      ]
    },
    {
      id: "8-02",
      section: "8.1 Basic Data Structures",
      q: "Which of the following statements about stacks are true?",
      options: [
        { t: "A stack is a last-in, first-out (LIFO) structure.", c: true, p: 440,
          e: "Correct. The last entry pushed is always the first entry popped." },
        { t: "Entries are inserted at the tail and removed at the head.", c: false, p: 441,
          e: "Incorrect. That describes a queue. In a stack, entries are inserted and removed only at the head (top)." },
        { t: "The head of a stack is called its top; inserting an entry there is called pushing.", c: true, p: 440,
          e: "Correct. Removing the top entry is called popping; the tail is the bottom (base)." },
        { t: "A stack is the usual underlying structure of a buffer.", c: false, p: 441,
          e: "Incorrect. Buffers forward data in arrival order, so they are built on queues (FIFO)." },
        { t: "The first entry pushed is the first entry popped.", c: false, p: 440,
          e: "Incorrect. That is FIFO behavior; in a stack the first entry pushed is the last one popped." }
      ]
    },
    {
      id: "8-03",
      section: "8.1 Basic Data Structures",
      q: "Which of the following are naturally implemented with a queue (FIFO)?",
      options: [
        { t: "The job queue of a batch processing operating system", c: true, p: 441,
          e: "Correct. Jobs waiting to execute are stored in a FIFO job queue (Chapter 3)." },
        { t: "A buffer that forwards data in the order it arrived", c: true, p: 441,
          e: "Correct. Arriving items are placed at the tail and forwarded from the head." },
        { t: "Storing the set-aside activations of a recursive procedure", c: false, p: 441,
          e: "Incorrect. The most recently set-aside activation must be resumed first, so a stack is used." },
        { t: "Backtracking: retracing one's steps to get out of a forest", c: false, p: 440,
          e: "Incorrect. Backtracking undoes steps in reverse order, which is the LIFO behavior of a stack." },
        { t: "An editor's undo feature (most recent edit undone first)", c: false, p: 440,
          e: "Incorrect (not in the textbook). Undoing the most recent action first is LIFO, i.e., a stack." }
      ]
    },
    {
      id: "8-04",
      section: "8.1 Basic Data Structures",
      q: "Starting with an empty stack, the operations below are performed. Which option lists the stack contents from **top to bottom** afterwards?",
      code: "push 5\npush 8\npush 3\npop\npush 7\npush 2\npop\npop\npush 9",
      options: [
        { t: "9, 8, 5", c: true, p: 440,
          e: "Correct. [5] -> [5,8] -> [5,8,3] -> pop 3 -> [5,8,7] -> [5,8,7,2] -> pop 2 -> pop 7 -> [5,8] -> push 9 -> bottom-to-top 5,8,9, so top-to-bottom 9,8,5." },
        { t: "5, 8, 9", c: false, p: 440,
          e: "Incorrect. This is the order from bottom to top, not top to bottom." },
        { t: "9, 7, 8, 5", c: false, p: 440,
          e: "Incorrect. 7 was popped by the second of the two consecutive pops." },
        { t: "9, 2, 7, 5", c: false, p: 440,
          e: "Incorrect. Both 2 and 7 were popped, and 8 is still on the stack." },
        { t: "7, 8, 5", c: false, p: 440,
          e: "Incorrect. 7 was popped and 9 was pushed last, so 9 is on top." }
      ]
    },
    {
      id: "8-05",
      section: "8.1 Basic Data Structures",
      q: "Starting with an empty queue, the operations below are performed. Which statements are true?",
      code: "insert P\ninsert Q\ninsert R\nremove\ninsert S\nremove\ninsert T\ninsert U\nremove",
      options: [
        { t: "The entries removed, in order, are P, Q, R.", c: true, p: 441,
          e: "Correct. FIFO: removals always take the oldest entry at the head: P, then Q, then R." },
        { t: "Afterwards, the entry at the head of the queue is S.", c: true, p: 441,
          e: "Correct. Final queue head-to-tail: S, T, U." },
        { t: "Afterwards, the entry at the tail of the queue is U.", c: true, p: 441,
          e: "Correct. U was the last entry inserted." },
        { t: "Afterwards, the queue holds 4 entries.", c: false, p: 441,
          e: "Incorrect. 6 insertions - 3 removals = 3 entries (S, T, U)." },
        { t: "The next removal returns U.", c: false, p: 441,
          e: "Incorrect. The next removal returns the head entry, S." }
      ]
    },
    {
      id: "8-06",
      section: "8.1 Basic Data Structures",
      q: "The postfix expression below is evaluated with a stack: an operand is pushed; an operator pops two values, applies the operation, and pushes the result. Which statements are true?",
      code: "5 3 2 * + 4 -",
      options: [
        { t: "The final result is 7.", c: true, p: 440,
          e: "Correct. Push 5,3,2; * gives 3*2=6 -> [5,6]; + gives 5+6=11 -> [11]; push 4; - gives 11-4=7. (Postfix evaluation itself is not in the textbook.)" },
        { t: "The stack holds at most 3 entries at any time.", c: true, p: 440,
          e: "Correct. The maximum is reached after pushing 5, 3, 2." },
        { t: "After the * is processed, the stack holds (bottom to top) 6, 5.", c: false, p: 440,
          e: "Incorrect. 5 was pushed first and stays at the bottom: bottom-to-top is 5, 6." },
        { t: "The first operator applied is +.", c: false, p: 440,
          e: "Incorrect. Operators are applied in the order they appear in postfix: * first, then +, then -." },
        { t: "The equivalent infix expression is (5 + 3) * 2 - 4.", c: false, p: 440,
          e: "Incorrect. (5+3)*2-4 = 12. The postfix string corresponds to 5 + 3 * 2 - 4 = 7." }
      ]
    },
    {
      id: "8-07",
      section: "8.1 Basic Data Structures",
      q: "For the tree below, which statements are true? (Depth = number of nodes on the longest path from the root to a leaf.)",
      code: "        A\n      / | \\\n     B  C  D\n    / \\     \\\n   E   F     G\n            /\n           H",
      options: [
        { t: "The depth of the tree is 4.", c: true, p: 442,
          e: "Correct. The longest root-to-leaf path is A-D-G-H, which has 4 nodes (4 horizontal layers)." },
        { t: "The terminal (leaf) nodes are C, E, F and H.", c: true, p: 442,
          e: "Correct. These four nodes have no children." },
        { t: "B and D are siblings.", c: true, p: 442,
          e: "Correct. Both have the same parent, A." },
        { t: "G is the parent of D.", c: false, p: 442,
          e: "Incorrect. D is the parent of G; G is D's child." },
        { t: "The tree is a binary tree.", c: false, p: 442,
          e: "Incorrect. A has three children, but in a binary tree each parent has no more than two." }
      ]
    },
    {
      id: "8-08",
      section: "8.1 Basic Data Structures",
      q: "Which of the following statements about trees are **NOT** true?",
      options: [
        { t: "A node may have two different parents.", c: true, p: 442,
          e: "NOT true, so it is an answer. In a tree no node reports to two different superiors; branches never merge at a lower level." },
        { t: "A tree in which each parent has no more than two children is a binary tree.", c: false, p: 442,
          e: "This statement is true (the textbook's definition), so it is not an answer." },
        { t: "Each child node is the root of a subtree, called a branch from its parent.", c: false, p: 442,
          e: "This statement is true, so it is not an answer." },
        { t: "A terminal (leaf) node has exactly one child.", c: true, p: 442,
          e: "NOT true, so it is an answer. Terminal (leaf) nodes have no children." },
        { t: "The depth of a tree equals the number of horizontal layers in it.", c: false, p: 442,
          e: "This statement is true (the textbook's definition of depth), so it is not an answer." }
      ]
    },

    // ---------------- 8.2 Related Concepts ----------------
    {
      id: "8-09",
      section: "8.2 Related Concepts",
      q: "Which of the following statements about static and dynamic data structures are true?",
      options: [
        { t: "A static structure's shape and size do not change over time.", c: true, p: 444,
          e: "Correct. That is the textbook's distinction between static and dynamic structures." },
        { t: "As a general rule, static structures are more easily managed than dynamic ones.", c: true, p: 444,
          e: "Correct. A static structure only needs access to items and perhaps changes to values at given locations." },
        { t: "Static structures must deal with adding/deleting entries and finding memory space for growth.", c: false, p: 444,
          e: "Incorrect. Those are the extra problems of dynamic structures." },
        { t: "A structure is dynamic whenever the values stored in it can change.", c: false, p: 444,
          e: "Incorrect. Dynamic refers to changes in shape or size; a static array's values can still be updated." },
        { t: "A contiguous list is the preferred storage system for a highly dynamic list.", c: false, p: 451,
          e: "Incorrect. Contiguous lists suit static lists; insertions and deletions in dynamic lists cause time-consuming shuffling." }
      ]
    },
    {
      id: "8-10",
      section: "8.2 Related Concepts",
      q: "Which of the following statements about pointers are true?",
      options: [
        { t: "A pointer is a storage area that contains an encoded memory address.", c: true, p: 445,
          e: "Correct. Addresses are numeric, so they can be stored in memory cells; such a cell is a pointer." },
        { t: "The program counter plays the role of a pointer; it is also called the instruction pointer.", c: true, p: 445,
          e: "Correct. It holds the address of the next instruction to be executed." },
        { t: "Novels stored alphabetically by title can be linked by author using an extra pointer cell in each block.", c: true, p: 445,
          e: "Correct. Figure 8.4 links novels with a common author in a loop of pointers." },
        { t: "Java allows only a restricted form of pointers, called references, that cannot be modified by arithmetic.", c: true, p: 453,
          e: "Correct. A C programmer can write Next + 1, which may point outside the list; Java references prevent this." },
        { t: "If garbage collection fails to reclaim unused storage, available space slowly dwindles (a memory leak).", c: true, p: 444,
          e: "Correct. This is the textbook's definition of a memory leak in linked structures." }
      ]
    },
    {
      id: "8-11",
      section: "8.2 Related Concepts",
      q: "Which of the following statements are true?",
      options: [
        { t: "Main memory is physically organized as arrays, lists, stacks, queues and trees.", c: false, p: 443,
          e: "Incorrect. Main memory is a sequence of addressable cells; all other structures must be simulated." },
        { t: "Arrays, stacks and trees are abstract tools that shield users from the details of actual storage.", c: true, p: 443,
          e: "Correct. They let the data's user access information as though it were stored in a more convenient form." },
        { t: "The \"user\" of an abstract data structure may be a client or another program module, not only a human.", c: true, p: 444,
          e: "Correct. The meaning of user depends on perspective: a person, a client of a server, or another module." },
        { t: "Garbage collection is the process of reclaiming unused storage space for future use.", c: true, p: 444,
          e: "Correct. It is performed by the memory manager, the file manager, and possibly by processes themselves." },
        { t: "A memory leak occurs when the garbage collector reclaims space that is still in use.", c: false, p: 444,
          e: "Incorrect. Reclaiming space still in use causes loss of data; a memory leak is failing to reclaim unused space." }
      ]
    },

    // ---------------- 8.3 Implementing Data Structures ----------------
    {
      id: "8-12",
      section: "8.3 Implementing Data Structures",
      q: "A two-dimensional array with 5 rows and 7 columns is stored in row major order starting at address 100; each entry occupies 4 memory cells. Using the chapter's 1-based indexing, what is the address of the entry in row 4, column 6?",
      options: [
        { t: "204", c: true, p: 448,
          e: "Correct. 100 + 4 x (c x (i-1) + (j-1)) = 100 + 4 x (7 x 3 + 5) = 100 + 4 x 26 = 204." },
        { t: "212", c: false, p: 448,
          e: "Incorrect. This is the column major address: 100 + 4 x (5 x 5 + 3) = 100 + 4 x 28 = 212." },
        { t: "208", c: false, p: 448,
          e: "Incorrect. This forgets to subtract 1 from the column: 100 + 4 x (21 + 6) = 208." },
        { t: "126", c: false, p: 448,
          e: "Incorrect. This ignores the entry size: 100 + 26 = 126 would be right only if each entry used one cell." },
        { t: "None of the above", c: false, p: 448,
          e: "Incorrect. 204 is the correct address." }
      ]
    },
    {
      id: "8-13",
      section: "8.3 Implementing Data Structures",
      q: "An array with 4 rows and 5 columns (one cell per entry) is stored starting at address x. Using 1-based row i and column j, which statements are true?",
      options: [
        { t: "In row major order, entry [3,4] is at x + 13.", c: true, p: 449,
          e: "Correct. x + 5 x (3-1) + (4-1) = x + 13 (the textbook's own example)." },
        { t: "In column major order, entry [3,4] is at x + 14.", c: true, p: 448,
          e: "Correct. Column major: x + r x (j-1) + (i-1) = x + 4 x 3 + 2 = x + 14." },
        { t: "In row major order, entry [4,5] is at x + 19.", c: true, p: 448,
          e: "Correct. x + 5 x 3 + 4 = x + 19, the last cell of the 20-cell block." },
        { t: "In column major order, entry [2,1] is at x + 5.", c: false, p: 448,
          e: "Incorrect. x + 4 x 0 + 1 = x + 1; in column major order the first column is stored first." },
        { t: "The array occupies 20 consecutive memory cells.", c: true, p: 449,
          e: "Correct. 4 rows x 5 columns = 20 cells (just as Sales[8,5] needs 40 cells)." }
      ]
    },
    {
      id: "8-14",
      section: "8.3 Implementing Data Structures",
      q: "In C, int A[6][10]; is stored in row major order starting at address x, one cell per entry (indices start at 0). Which of the following addresses are correct?",
      options: [
        { t: "A[0][3] is at x + 3", c: true, p: 447,
          e: "Correct. With 0-based indices the address polynomial is x + 10i + j: 10 x 0 + 3 = 3." },
        { t: "A[2][5] is at x + 25", c: true, p: 460,
          e: "Correct. 10 x 2 + 5 = 25." },
        { t: "A[5][9] is at x + 59", c: true, p: 460,
          e: "Correct. 10 x 5 + 9 = 59, the last of the 60 cells." },
        { t: "A[3][0] is at x + 30", c: true, p: 460,
          e: "Correct. 10 x 3 + 0 = 30." },
        { t: "A[1][1] is at x + 11", c: true, p: 460,
          e: "Correct. 10 x 1 + 1 = 11." }
      ]
    },
    {
      id: "8-15",
      section: "8.3 Implementing Data Structures",
      q: "An aggregate has fields Name (20 cells), ID (2 cells) and Salary (4 cells), in that order, stored in a contiguous block starting at address 200. Which statements are true?",
      options: [
        { t: "The aggregate occupies 26 cells.", c: true, p: 449,
          e: "Correct. 20 + 2 + 4 = 26." },
        { t: "The ID field begins at address 220.", c: true, p: 450,
          e: "Correct. Offset of ID = 20, so 200 + 20 = 220 (like Employee.Age at x + 25)." },
        { t: "The Salary field begins at address 222.", c: true, p: 450,
          e: "Correct. Offset of Salary = 20 + 2 = 22, so 222." },
        { t: "The Salary field begins at address 221.", c: false, p: 450,
          e: "Incorrect. ID occupies two cells (220 and 221), so Salary starts at 222." },
        { t: "The Name field occupies addresses 200 through 220.", c: false, p: 450,
          e: "Incorrect. 20 cells starting at 200 occupy 200 through 219." }
      ]
    },
    {
      id: "8-16",
      section: "8.3 Implementing Data Structures",
      q: "Which of the following statements about storing lists are **NOT** true?",
      options: [
        { t: "A contiguous list is a convenient storage structure for static lists.", c: false, p: 451,
          e: "This statement is true, so it is not an answer." },
        { t: "Deleting an entry from a linked list requires shifting all following entries forward.", c: true, p: 452,
          e: "NOT true, so it is an answer. In a linked list, deletion only changes a single pointer; shifting is needed in a contiguous list." },
        { t: "The head pointer holds the address of the first entry of a linked list.", c: false, p: 452,
          e: "This statement is true, so it is not an answer." },
        { t: "A null (NIL) pointer marks the end of a linked list; e.g., 0 if no entry is ever stored at address 0.", c: false, p: 452,
          e: "This statement is true, so it is not an answer." },
        { t: "Inserting entries into a contiguous list never requires moving existing entries.", c: true, p: 451,
          e: "NOT true, so it is an answer. Insertions cause shuffling and may even force the whole list to move to a larger block." }
      ]
    },
    {
      id: "8-17",
      section: "8.3 Implementing Data Structures",
      q: "Which of the following routines correctly inserts NewEntry immediately after PreviousEntry in a linked list?",
      options: [
        { t: "Copy PreviousEntry's pointer field into NewEntry's pointer field; then set PreviousEntry's pointer field to the address of NewEntry.", c: true, p: 476,
          e: "Correct. NewEntry first points to the old successor, then PreviousEntry is redirected to NewEntry (Figure 8.11)." },
        { t: "Set PreviousEntry's pointer field to the address of NewEntry; then copy PreviousEntry's pointer field into NewEntry's pointer field.", c: false, p: 476,
          e: "Incorrect. After step 1 the old successor's address is lost, and NewEntry ends up pointing to itself." },
        { t: "Set NewEntry's pointer field to null; then set PreviousEntry's pointer field to the address of NewEntry.", c: false, p: 452,
          e: "Incorrect. Every entry after PreviousEntry would be cut off (unless PreviousEntry was the last entry)." },
        { t: "Copy NewEntry's pointer field into PreviousEntry's pointer field.", c: false, p: 452,
          e: "Incorrect. NewEntry is never linked into the chain, and the rest of the list may be lost." },
        { t: "None of the above", c: false, p: 452,
          e: "Incorrect. The first routine is correct." }
      ]
    },
    {
      id: "8-18",
      section: "8.3 Implementing Data Structures",
      q: "Each list entry uses two cells: a letter followed by a pointer to the next entry (0x00 = null). The head pointer contains 0x34. Which statements are true?",
      code: "Address  Contents\n0x30     'G'\n0x31     0x36\n0x32     'C'\n0x33     0x00\n0x34     'L'\n0x35     0x38\n0x36     'I'\n0x37     0x32\n0x38     'O'\n0x39     0x30\n0x3A     'X'\n0x3B     0x36",
      options: [
        { t: "The list spells LOGIC.", c: true, p: 452,
          e: "Correct. 0x34 'L' -> 0x38 'O' -> 0x30 'G' -> 0x36 'I' -> 0x32 'C' -> null." },
        { t: "The entry 'X' at 0x3A is not part of the list.", c: true, p: 452,
          e: "Correct. No pointer reachable from the head points to 0x3A." },
        { t: "To delete 'G', change the contents of 0x39 from 0x30 to 0x36.", c: true, p: 452,
          e: "Correct. 'O' would then point to 'I', bypassing 'G' (list becomes LOIC), as in Figure 8.10." },
        { t: "To insert 'X' between 'O' and 'G', set 0x3B to 0x30 and then set 0x39 to 0x3A.", c: true, p: 453,
          e: "Correct. X first points to G, then O is redirected to X: the list becomes LOXGIC." },
        { t: "The last entry of the list is stored at address 0x3A.", c: false, p: 452,
          e: "Incorrect. The last entry is 'C' at 0x32, whose pointer cell 0x33 holds the null value 0x00." }
      ]
    },
    {
      id: "8-19",
      section: "8.3 Implementing Data Structures",
      q: "A stack is stored as in Figure 8.12: its base is at address 0x20 and the stack pointer (which points to the top entry) contains 0x23. Which statements are true?",
      code: "Address  Contents\n0x20     'K'\n0x21     'M'\n0x22     'Q'\n0x23     'T'\n0x24     'Z'",
      options: [
        { t: "A pop retrieves 'T'.", c: true, p: 454,
          e: "Correct. Pop reads the data the stack pointer points to (0x23 holds 'T')." },
        { t: "After that pop, the stack pointer contains 0x22.", c: true, p: 454,
          e: "Correct. After reading, the stack pointer is adjusted to the next entry down." },
        { t: "If 'D' were pushed instead, it would be stored at 0x24 and the stack pointer would become 0x24.", c: true, p: 454,
          e: "Correct. Push first moves the stack pointer to the vacancy beyond the top (0x24), then stores the entry there, overwriting 'Z'." },
        { t: "'Z' at 0x24 is currently part of the stack.", c: false, p: 454,
          e: "Incorrect. The top is at 0x23; 0x24 is in the space for growth, so 'Z' is just leftover data." },
        { t: "The stack currently holds 4 entries.", c: true, p: 454,
          e: "Correct. Addresses 0x20 through 0x23: K, M, Q, T." }
      ]
    },
    {
      id: "8-20",
      section: "8.3 Implementing Data Structures",
      q: "Queue entries need one cell each. The head pointer contains 30 and the tail pointer (first vacancy at the tail) contains 36. After two entries are inserted and then three are removed, what are the pointer values? (No wrap-around occurs.)",
      options: [
        { t: "Head = 33, Tail = 38", c: true, p: 455,
          e: "Correct. Each insertion advances the tail: 36 -> 38. Each removal advances the head: 30 -> 33. (5 entries remain.)" },
        { t: "Head = 27, Tail = 34", c: false, p: 455,
          e: "Incorrect. Both pointers only move forward through the block as the queue \"crawls\" through memory." },
        { t: "Head = 33, Tail = 36", c: false, p: 455,
          e: "Incorrect. The two insertions also move the tail pointer forward by 2." },
        { t: "Head = 30, Tail = 38", c: false, p: 455,
          e: "Incorrect. The three removals move the head pointer forward by 3." },
        { t: "Head = 32, Tail = 39", c: false, p: 455,
          e: "Incorrect. Insertions change only the tail (+2) and removals change only the head (+3)." }
      ]
    },
    {
      id: "8-21",
      section: "8.3 Implementing Data Structures",
      q: "A circular queue occupies cells 0 to 7 (one cell per entry). The head pointer is 5 and the tail pointer (first vacancy) is 7. Four entries are inserted, then three are removed. Which statements are true?",
      options: [
        { t: "Initially the queue holds 2 entries.", c: true, p: 455,
          e: "Correct. The entries are in cells 5 and 6; cell 7 is the first vacancy." },
        { t: "The tail pointer wraps from 7 back to 0 when the first new entry is stored in cell 7.", c: true, p: 456,
          e: "Correct. In a circular queue the last cell of the block is treated as adjacent to the first." },
        { t: "Finally, the tail pointer is 3.", c: true, p: 456,
          e: "Correct. New entries go into cells 7, 0, 1, 2, so the tail moves 7 -> 0 -> 1 -> 2 -> 3." },
        { t: "Finally, the head pointer is 0.", c: true, p: 456,
          e: "Correct. Removing three entries moves the head 5 -> 6 -> 7 -> 0." },
        { t: "Finally, the queue holds 3 entries.", c: true, p: 456,
          e: "Correct. 2 + 4 - 3 = 3 entries, in cells 0, 1, 2 ((3 - 0) mod 8 = 3)." }
      ]
    },
    {
      id: "8-22",
      section: "8.3 Implementing Data Structures",
      q: "Which of the following statements about storing a binary tree as a linked structure are true?",
      options: [
        { t: "Each node holds the data, a left child pointer and a right child pointer.", c: true, p: 456,
          e: "Correct. This is the node format of Figure 8.15." },
        { t: "A terminal node has both of its child pointers set to null.", c: true, p: 456,
          e: "Correct. Null means there are no more nodes in that direction." },
        { t: "A root pointer stores the address of the root node and gives initial access to the tree.", c: true, p: 456,
          e: "Correct. All paths are traced from the root pointer downward." },
        { t: "The nodes must be placed in memory in the same order as in the conceptual tree.", c: false, p: 457,
          e: "Incorrect. The actual arrangement of nodes in memory can be quite different from the conceptual one." },
        { t: "Finding a node's parent is more efficient than in the contiguous (pointer-free) storage system.", c: false, p: 458,
          e: "Incorrect. The contiguous system finds a parent by dividing the position by 2; linked nodes have no parent pointer." }
      ]
    },
    {
      id: "8-23",
      section: "8.3 Implementing Data Structures",
      q: "The binary tree below is stored without pointers: the root is in cell 1, and the left and right children of the node in cell n are in cells 2n and 2n+1. Which statements are true?",
      code: "        A\n       / \\\n      B   C\n       \\  / \\\n        D E  F\n           \\\n            G",
      options: [
        { t: "D is stored in cell 5.", c: true, p: 457,
          e: "Correct. B is in cell 2, and D is B's right child: 2 x 2 + 1 = 5." },
        { t: "G is stored in cell 13.", c: true, p: 457,
          e: "Correct. C = 3, E = 2 x 3 = 6 (left child of C), G = 2 x 6 + 1 = 13 (right child of E)." },
        { t: "Cell 4 is marked as unused.", c: true, p: 457,
          e: "Correct. Cell 4 would be B's left child, which does not exist, so it holds the \"no data\" bit pattern." },
        { t: "F is stored in cell 7.", c: true, p: 457,
          e: "Correct. F is C's right child: 2 x 3 + 1 = 7." },
        { t: "The block must contain at least 13 cells.", c: true, p: 458,
          e: "Correct. The highest occupied position is 13 (node G)." }
      ]
    },
    {
      id: "8-24",
      section: "8.3 Implementing Data Structures",
      q: "In the pointer-free (contiguous) storage of a binary tree described in the chapter, a node is in position 23. Which statement is correct?",
      options: [
        { t: "Its parent is in position 11 and its sibling is in position 22.", c: true, p: 458,
          e: "Correct. Parent = 23 / 2 discarding the remainder = 11. 23 is odd, so the sibling is 23 - 1 = 22." },
        { t: "Its parent is in position 11 and its sibling is in position 24.", c: false, p: 458,
          e: "Incorrect. Add 1 only for even positions; for an odd position subtract 1." },
        { t: "Its parent is in position 12 and its sibling is in position 22.", c: false, p: 458,
          e: "Incorrect. The remainder is discarded (11.5 -> 11), not rounded up." },
        { t: "Its parent is in position 11 and its left child is in position 47.", c: false, p: 457,
          e: "Incorrect. The left child is at 2 x 23 = 46; 47 is the right child." },
        { t: "Its parent is in position 46 and its sibling is in position 22.", c: false, p: 457,
          e: "Incorrect. 46 is its left child, not its parent." }
      ]
    },
    {
      id: "8-25",
      section: "8.3 Implementing Data Structures",
      q: "A binary tree has 5 nodes, and every node except the root is the right child of the previous node (a long, thin branch). If it is stored without pointers (root in cell 1, children of cell n in 2n and 2n+1), how many cells must the block contain?",
      options: [
        { t: "5", c: false, p: 458,
          e: "Incorrect. Only a full, balanced tree packs its nodes densely; this chain leaves many unused cells." },
        { t: "15", c: false, p: 459,
          e: "Incorrect. 15 is the position of the 4th node; the 5th node is deeper." },
        { t: "16", c: false, p: 459,
          e: "Incorrect. Positions follow n -> 2n + 1 for right children, not n + 1." },
        { t: "31", c: true, p: 459,
          e: "Correct. Positions are 1, 3, 7, 15, 31, so 31 cells are needed for only 5 nodes (compare Figure 8.18)." },
        { t: "32", c: false, p: 459,
          e: "Incorrect. The last node is at position 2 x 15 + 1 = 31." }
      ]
    },
    {
      id: "8-26",
      section: "8.3 Implementing Data Structures",
      q: "Each tree node uses three cells: data, left child pointer, right child pointer (0x00 = null). The root pointer contains 0x50. Which statements are true?",
      code: "Address  Contents     Address  Contents\n0x50     'M'          0x59     'P'\n0x51     0x56         0x5A     0x00\n0x52     0x5C         0x5B     0x00\n0x53     'T'          0x5C     'R'\n0x54     0x00         0x5D     0x59\n0x55     0x00         0x5E     0x53\n0x56     'D'          0x5F     'H'\n0x57     0x00         0x60     0x00\n0x58     0x5F         0x61     0x00",
      options: [
        { t: "The root node is M.", c: true, p: 456,
          e: "Correct. The root pointer 0x50 points to the node containing 'M'." },
        { t: "H is the right child of D.", c: true, p: 456,
          e: "Correct. D (0x56) has left pointer 0x00 and right pointer 0x5F, which holds 'H'." },
        { t: "The leaf nodes are H, P and T.", c: true, p: 456,
          e: "Correct. These three nodes have both child pointers equal to 0x00." },
        { t: "The recursive printing algorithm (left subtree, root, right subtree) prints D, H, M, P, R, T.", c: true, p: 463,
          e: "Correct. M's left subtree is D-H, its right subtree is R with children P and T: D, H, M, P, R, T." },
        { t: "The depth of the tree is 4.", c: false, p: 442,
          e: "Incorrect. The longest paths (M-D-H, M-R-P, M-R-T) have 3 nodes, so the depth is 3." }
      ]
    },

    // ---------------- 8.4 A Short Case Study ----------------
    {
      id: "8-27",
      section: "8.4 A Short Case Study",
      q: "For the binary tree below, which traversal results are correct?",
      code: "          F\n        /   \\\n       B     G\n      / \\     \\\n     A   D     I\n        / \\   /\n       C   E H",
      options: [
        { t: "Preorder (root, left, right): F, B, A, D, C, E, G, I, H", c: true, p: 463,
          e: "Correct. F; then left subtree B, A, D, C, E; then right subtree G, I, H. (Pre/postorder names are not in the textbook.)" },
        { t: "Inorder (left, root, right): A, B, C, D, E, F, G, H, I", c: true, p: 463,
          e: "Correct. This is the order produced by the chapter's recursive printing algorithm; the tree is a search tree, so it is alphabetical." },
        { t: "Postorder (left, right, root): A, C, E, D, B, H, I, G, F", c: true, p: 463,
          e: "Correct. Left subtree A, C, E, D, B; right subtree H, I, G; root F last." },
        { t: "Postorder (left, right, root): A, C, E, D, B, I, H, G, F", c: false, p: 463,
          e: "Incorrect. H is I's left child, so H must be visited before I in postorder." },
        { t: "Preorder (root, left, right): F, B, G, A, D, I, C, E, H", c: false, p: 463,
          e: "Incorrect. This is level-by-level (breadth-first) order, not preorder." }
      ]
    },
    {
      id: "8-28",
      section: "8.4 A Short Case Study",
      q: "In the chapter's case study, an alphabetical list is stored as a binary tree to support binary search. Which statements are true?",
      options: [
        { t: "The middle entry of the list becomes the root node.", c: true, p: 461,
          e: "Correct. The middles of the remaining halves become its children, and so on." },
        { t: "When a part of the list has an even number of entries, the larger of the two middle entries is used.", c: true, p: 462,
          e: "Correct. E.g., A through M gives root G (Figure 8.20)." },
        { t: "If the target is less than the current node, the search moves to the left child.", c: true, p: 462,
          e: "Correct. Greater moves to the right child; equal means success." },
        { t: "The search fails when a null pointer (None) is reached without finding the target.", c: true, p: 462,
          e: "Correct. This is the failure condition of the recursive Search function (Figure 8.21)." },
        { t: "Inserting a new entry generally requires cutting the tree open to make room inside it.", c: false, p: 464,
          e: "Incorrect. A new node can always be attached as a new leaf where the search for it ends." }
      ]
    },
    {
      id: "8-29",
      section: "8.4 A Short Case Study",
      q: "The list 1, 2, 3, ..., 10 is stored as a binary tree using the chapter's method (middle entry as root; for an even count, the larger of the two middle entries). Which statements are true?",
      options: [
        { t: "The root is 6.", c: true, p: 462,
          e: "Correct. The middle two of 1..10 are 5 and 6; the larger, 6, is used." },
        { t: "The root's right child is 9.", c: true, p: 462,
          e: "Correct. The right part 7..10 has middle entries 8 and 9; the larger is 9. (The left child is 3, the middle of 1..5.)" },
        { t: "Searching for 7 compares the target with 6, 9, 8, 7 in that order.", c: true, p: 462,
          e: "Correct. 7 > 6 go right to 9; 7 < 9 go left to 8 (middle of 7..8); 7 < 8 go left to 7: found." },
        { t: "Searching for 11 fails after comparisons with 6, 9 and 10.", c: true, p: 462,
          e: "Correct. 11 > 6, 11 > 9, 11 > 10, then the right pointer of 10 is null." },
        { t: "The depth of the tree is 4.", c: true, p: 442,
          e: "Correct. Levels: 6 / 3, 9 / 2, 5, 8, 10 / 1, 4, 7." }
      ]
    },
    {
      id: "8-30",
      section: "8.4 A Short Case Study",
      q: "Using the Insert function of Figure 8.26, the values 50, 30, 70, 20, 40, 60, 80, 35, 65 are inserted in that order into an empty tree. Which statements are true?",
      options: [
        { t: "35 becomes the left child of 40.", c: true, p: 465,
          e: "Correct. 35 < 50 go left to 30; 35 > 30 go right to 40; 35 < 40 and the left pointer is null, so it is attached there." },
        { t: "65 becomes the right child of 60.", c: true, p: 465,
          e: "Correct. 65 > 50 go to 70; 65 < 70 go to 60; 65 > 60, so it becomes 60's right child." },
        { t: "65 becomes the left child of 70.", c: false, p: 465,
          e: "Incorrect. 60 is already 70's left child, so 65 is placed further down, as 60's right child." },
        { t: "Inserting 40 a second time adds a new node to the tree.", c: false, p: 465,
          e: "Incorrect. If the value is found (neither less nor greater), no change is made." },
        { t: "The depth of the resulting tree is 4.", c: true, p: 442,
          e: "Correct. The longest paths, e.g., 50-30-40-35 and 50-70-60-65, have 4 nodes." }
      ]
    },
    {
      id: "8-31",
      section: "8.4 A Short Case Study",
      q: "Which of the following statements about the case study's recursive tree functions are true?",
      options: [
        { t: "To print a search tree alphabetically, print the left subtree, then the root, then the right subtree.", c: true, p: 463,
          e: "Correct. The left subtree holds all smaller entries and the right subtree all larger ones (Figure 8.23)." },
        { t: "The recursive printing process is guaranteed to terminate because each activation works on a smaller tree.", c: true, p: 464,
          e: "Correct. Eventually an empty subtree (None) is reached." },
        { t: "A new entry is always attached to the tree as a new leaf.", c: true, p: 464,
          e: "Correct. The search for the new value ends at a null pointer, which is where the new leaf goes." },
        { t: "The printing function prints the root before printing either subtree.", c: false, p: 464,
          e: "Incorrect. The root is printed between the left and right subtrees; root-first would not give alphabetical order." },
        { t: "If NewValue is already in the tree, Insert adds a duplicate node as a left child.", c: false, p: 465,
          e: "Incorrect. If the value is already present, no change is made." }
      ]
    },
    {
      id: "8-32",
      section: "8.4 A Short Case Study",
      q: "Which of the trees below would be printed in alphabetical order by the recursive printing algorithm of Figure 8.24 (left subtree, root, right subtree)?",
      code: "Tree 1:    M          Tree 2:    M\n          / \\                   / \\\n         F   S                 F   S\n        / \\                   / \\   \\\n       C   H                 C   P   T\n\nTree 3:    K          Tree 4:  A\n          / \\                   \\\n         D   P                   B\n          \\  /                    \\\n           G M                     C",
      options: [
        { t: "Tree 1", c: true, p: 463,
          e: "Correct. Inorder: C, F, H, M, S (alphabetical)." },
        { t: "Tree 2", c: false, p: 463,
          e: "Incorrect. P is in M's left subtree but P > M. Inorder: C, F, P, M, S, T." },
        { t: "Tree 3", c: true, p: 463,
          e: "Correct. Inorder: D, G, K, M, P (alphabetical)." },
        { t: "Tree 4", c: true, p: 463,
          e: "Correct. Inorder: A, B, C. A thin, unbalanced tree can still be a valid search tree." },
        { t: "None of the above", c: false, p: 479,
          e: "Incorrect. Trees 1, 3 and 4 are printed in alphabetical order." }
      ]
    },

    // ---------------- 8.5 Customized Data Types ----------------
    {
      id: "8-33",
      section: "8.5 Customized Data Types",
      q: "Which of the following statements about user-defined data types and abstract data types are true?",
      options: [
        { t: "A user-defined data type is a template; an actual item of that type is called an instance.", c: true, p: 467,
          e: "Correct. Like a cookie-cutter versus the cookies made from it." },
        { t: "In C, struct EmployeeType { ... }; defines a new type rather than a variable.", c: true, p: 467,
          e: "Correct. Variables are then declared with struct EmployeeType Employee1;." },
        { t: "Traditional user-defined types (C structs, Pascal records) also define the operations on the data.", c: false, p: 468,
          e: "Incorrect. They only define new storage systems; they provide no operations." },
        { t: "An abstract data type (ADT) includes both data (representation) and functions (behavior).", c: true, p: 468,
          e: "Correct. This is the textbook's definition of an ADT." },
        { t: "Languages supporting ADTs provide a mechanism to hide the ADT's internal structure from the rest of the program.", c: true, p: 468,
          e: "Correct. This gives reliability: outside code must go through the provided functions." }
      ]
    },
    {
      id: "8-34",
      section: "8.5 Customized Data Types",
      q: "Programming languages that support the creation of abstract data types generally provide which of the following features?",
      options: [
        { t: "Syntax for defining the ADT as a single unit", c: true, p: 468,
          e: "Correct. Keeping data and functions together simplifies maintenance and debugging." },
        { t: "A mechanism for hiding the ADT's internal structure", c: true, p: 468,
          e: "Correct. It prevents outside code from accessing the data without using the provided functions." },
        { t: "Automatic garbage collection of every ADT instance", c: false, p: 444,
          e: "Incorrect. Garbage collection is a separate memory-management issue, not one of the two ADT features." },
        { t: "Automatic row major storage of all fields", c: false, p: 448,
          e: "Incorrect. Row major order concerns how arrays are stored, not ADT support." },
        { t: "A requirement that all fields be of the same type", c: false, p: 468,
          e: "Incorrect. ADTs, like aggregates, may combine data of different types." }
      ]
    },
    {
      id: "8-35",
      section: "8.5 Customized Data Types",
      q: "Consider the chapter's Java interface StackType (declaring pop(), push(), isEmpty(), isFull()). Which statements are true?",
      options: [
        { t: "The interface specifies how the stack is stored and which algorithms push() and pop() use.", c: false, p: 469,
          e: "Incorrect. Those details are abstracted away and supplied by other Java code (e.g., a class)." },
        { t: "StackOne.push(25); executes the push() function associated with StackOne, with 25 as the actual parameter.", c: true, p: 470,
          e: "Correct. This is how operations are invoked on an ADT variable." },
        { t: "The interface fixes the stack's capacity at 20 entries.", c: false, p: 469,
          e: "Incorrect. An interface declares only operations; the 20-entry array appears in the struct and in the implementing class." },
        { t: "With the earlier struct StackType, any function could change StackPointer directly and break the LIFO behavior.", c: true, p: 469,
          e: "Correct. That is why a mechanism to restrict operations and protect internal variables is needed." },
        { t: "The declaration StackType StackOne; immediately creates a usable stack object.", c: false, p: 470,
          e: "Incorrect. Such variables start as null references and must be instantiated with a concrete class before use." }
      ]
    },

    // ---------------- 8.6 Classes and Objects ----------------
    {
      id: "8-36",
      section: "8.6 Classes and Objects",
      q: "According to the chapter, which of the following are features of classes that go **beyond** traditional abstract data types?",
      options: [
        { t: "Inheriting properties from other classes", c: true, p: 472,
          e: "Correct. Object-oriented languages allow classes to inherit properties from other classes." },
        { t: "Constructors that customize individual objects when they are created", c: true, p: 472,
          e: "Correct. Constructors are special methods of classes." },
        { t: "Combining data and the functions on it into a single unit", c: false, p: 468,
          e: "Incorrect. ADTs already provide this; it is not an extension." },
        { t: "Pointers as a primitive data type", c: false, p: 445,
          e: "Incorrect. Pointer primitives are a language feature unrelated to the class-versus-ADT distinction." },
        { t: "Storing member arrays in row major order", c: false, p: 448,
          e: "Incorrect. Row major order is an array storage technique, not a class feature." }
      ]
    },
    {
      id: "8-37",
      section: "8.6 Classes and Objects",
      q: "Using the StackOfIntegers class of Figure 8.27 (push stores at StackEntries[StackPointer++]; pop returns StackEntries[--StackPointer], or 0 if the stack is empty), the code below is executed. Which statements are true?",
      code: "StackType S = new StackOfIntegers();\nS.push(4); S.push(9); S.push(2);\nint a = S.pop();\nS.push(7);\nint b = S.pop();\nint c = S.pop();",
      options: [
        { t: "a == 2", c: true, p: 471,
          e: "Correct. Stack [4,9,2]; pop returns the top, 2. StackPointer: 3 -> 2." },
        { t: "b == 7", c: true, p: 471,
          e: "Correct. After push(7) the stack is [4,9,7]; pop returns 7." },
        { t: "c == 9", c: true, p: 471,
          e: "Correct. The stack is [4,9]; pop returns 9, leaving [4]." },
        { t: "At the end StackPointer is 1, and StackEntries[0] holds 4.", c: true, p: 471,
          e: "Correct. Pushes: 4 (+1); pops: 3 (-1 each); 4 - 3 = 1 entry, the 4 at index 0." },
        { t: "Two further calls to S.pop() would return 4 and then 0.", c: true, p: 471,
          e: "Correct. The first returns 4 and empties the stack; the second finds StackPointer == 0 and returns 0." }
      ]
    },

    // ---------------- 8.7 Pointers in Machine Language ----------------
    {
      id: "8-38",
      section: "8.7 Pointers in Machine Language",
      q: "Using the chapter's terminology, which of the following Vole instructions use **indirect** addressing?",
      options: [
        { t: "0x2RXY: load register R with the bit pattern XY", c: false, p: 474,
          e: "Incorrect. The operand is the data itself: immediate addressing." },
        { t: "0x1RXY: load register R with the contents of the cell at address XY", c: false, p: 474,
          e: "Incorrect. The operand is the address of the data: direct addressing." },
        { t: "0x3RXY: store the contents of register R in the cell at address XY", c: false, p: 474,
          e: "Incorrect. The operand is the address of the data: direct addressing." },
        { t: "0xDRXY: load register R with the contents of the cell whose address is found at address XY", c: true, p: 473,
          e: "Correct. The operand gives the address of the address of the data: indirect addressing." },
        { t: "0xER0S: store the contents of register R in the cell pointed to by register S", c: true, p: 474,
          e: "Correct. The textbook classifies the new op-codes 0xD and 0xE as indirect addressing." }
      ]
    },
    {
      id: "8-39",
      section: "8.7 Pointers in Machine Language",
      q: "The Vole machine is extended with 0xDR0S (load register R with the contents of the cell pointed to by register S). Register 6 contains 0x3C, and memory holds [0x3C] = 0x7E, [0x7E] = 0x12, [0x12] = 0x3C. Each instruction is executed separately. Which statements about register 5 are true?",
      options: [
        { t: "After 0x253C, register 5 contains 0x3C.", c: true, p: 474,
          e: "Correct. Op-code 2 is immediate: the pattern 3C itself is loaded." },
        { t: "After 0x153C, register 5 contains 0x7E.", c: true, p: 474,
          e: "Correct. Op-code 1 is direct: load the contents of cell 0x3C, which is 0x7E." },
        { t: "After 0xD506, register 5 contains 0x3C.", c: false, p: 473,
          e: "Incorrect. Register 6 holds 0x3C, so the cell at 0x3C is read: register 5 gets 0x7E." },
        { t: "After 0x157E, register 5 contains 0x12.", c: true, p: 474,
          e: "Correct. Direct: the contents of cell 0x7E are 0x12." },
        { t: "After 0x2512, register 5 contains 0x3C.", c: false, p: 474,
          e: "Incorrect. Immediate: register 5 gets the pattern 0x12 itself, not the contents of cell 0x12." }
      ]
    },
    {
      id: "8-40",
      section: "8.7 Pointers in Machine Language",
      q: "When popping the top of a stack (Figure 8.12) into a register in Vole, which statements are true?",
      options: [
        { t: "Op-code 0x2 cannot be used, because the data on top of the stack is not known when the program is written.", c: true, p: 472,
          e: "Correct. Immediate addressing needs the data itself in the instruction." },
        { t: "Op-code 0x1 cannot be used, because the address of the top of the stack varies as the program runs.", c: true, p: 472,
          e: "Correct. Direct addressing needs a fixed address in the instruction." },
        { t: "If the stack pointer is in the cell at 0xAA, then 0xD5AA (0xDRXY form) loads the top-of-stack data into register 5.", c: true, p: 473,
          e: "Correct. The cell at 0xAA holds the pointer; the data it points to is loaded (Figure 8.28)." },
        { t: "Keeping the stack pointer in a register (0xDR0S form) reduces moving it back and forth between registers and memory.", c: true, p: 473,
          e: "Correct. The pop is then completed by subtracting one from register S." },
        { t: "0xD5AA loads the value 0xAA into register 5.", c: false, p: 473,
          e: "Incorrect. 0xAA is the address of the pointer; register 5 receives the data the pointer points to." }
      ]
    }
  ]
});
