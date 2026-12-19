/*
 * Foundations Ch 12 — Data Structure
 */
QuizBank.register({
  id: "f12",
  title: "Foundations Ch 12 — Data Structure",
  pdfOffset: 294,
  questions: [
    {
      id: "F12-01",
      section: "12.0 Introduction",
      q: "According to the textbook, which of the following statements about data structures are true?",
      options: [
        { t: "A data structure uses a collection of related variables that can be accessed individually or as a whole.", c: true, p: 295, e: "This is the textbook's definition: a set of data items that share a specific relationship." },
        { t: "Most programming languages have an implicit implementation of arrays and records.", c: true, p: 295, e: "Arrays and records are built into most languages; linked lists are not." },
        { t: "Most programming languages also have an implicit implementation of linked lists, just like arrays.", c: false, p: 295, e: "The linked list is simulated using pointers and records, not implicitly provided." },
        { t: "A data structure can hold only a single entity, like a simple variable.", c: false, p: 295, e: "Single variables store one entity; a data structure is a collection of related variables." },
        { t: "The three data structures discussed in the chapter are stacks, queues, and trees.", c: false, p: 295, e: "Chapter 12 covers arrays, records, and linked lists; stacks, queues, and trees are abstract data types for the next chapter." }
      ]
    },
    {
      id: "F12-02",
      section: "12.1 Arrays",
      q: "Which of the following statements about arrays are true?",
      options: [
        { t: "An array is a sequenced collection of elements of the same data type.", c: true, p: 296, e: "Textbook definition of an array." },
        { t: "The elements of one array may freely have different data types, e.g. an integer and a string.", c: false, p: 296, e: "All elements of an array have the same data type; mixing types needs a record." },
        { t: "In C, C++, and Java, array indexes start from 1.", c: false, p: 297, e: "The book uses indexes starting from 1, but C, C++, and Java start indexes from 0." },
        { t: "Each element of an array is individually addressed through its index.", c: true, p: 296, e: "E.g. scores[1], scores[2], ...; the index gives the ordinal position of the element." },
        { t: "In Java a string is an array of characters, exactly as in C.", c: false, p: 302, e: "In C a string is an array of characters; in Java a string is a type." }
      ]
    },
    {
      id: "F12-03",
      section: "12.1 Arrays",
      q: "A program must read, process, and write 250 scores; each operation on one score takes one instruction. Following the textbook's analysis (Example 12.1: three loops, each with 2 body instructions plus 1 initialization and 1 test), which statements are true?",
      options: [
        { t: "Using 250 separate variables needs 750 instructions.", c: true, p: 298, e: "250 read + 250 process + 250 write = 3 × 250 = 750." },
        { t: "Using an array with loops needs 12 instructions.", c: true, p: 298, e: "3 loops × 2 instructions = 6, plus 3 initializations and 3 tests = 12, independent of the number of scores." },
        { t: "Using an array with loops still needs 750 instructions.", c: false, p: 298, e: "The number of written instructions is 12; only the number of executed cycles stays large." },
        { t: "Using an array reduces the number of machine cycles (fetch, decode, execute) the computer performs.", c: false, p: 298, e: "The number of cycles actually increases (overhead of initializing, incrementing, testing the index); the gain is fewer program lines." },
        { t: "If the number of scores grows from 250 to 400, the separate-variable program needs 450 more instructions.", c: true, p: 298, e: "3 × (400 − 250) = 3 × 150 = 450; the array program only needs its loop conditions changed." }
      ]
    },
    {
      id: "F12-04",
      section: "12.1.2 Multi-dimensional arrays",
      q: "A teacher stores the quiz scores of 5 students (rows) for 4 quizzes (columns) in a two-dimensional array scores, with indexes starting from 1. Which statements are true?",
      options: [
        { t: "scores[2][3] is the score of the second student in the third quiz.", c: true, p: 299, e: "First index = row (student), second index = column (quiz)." },
        { t: "scores is the name of the whole structure, while scores[2][3] is the name of one element.", c: true, p: 298, e: "An array has two kinds of identifiers: the array name and the element names (array name + index)." },
        { t: "The average score of one student is computed over a row.", c: true, p: 299, e: "Each row holds all quiz scores of one student." },
        { t: "The array contains 20 elements.", c: true, p: 299, e: "5 rows × 4 columns = 20 elements." },
        { t: "The average of one quiz over all students is computed over a row.", c: false, p: 299, e: "A quiz corresponds to a column, so its average is computed over the column values." }
      ]
    },
    {
      id: "F12-05",
      section: "12.1.3 Memory layout",
      q: "Which of the following statements about the memory layout of two-dimensional arrays are **NOT** true?",
      options: [
        { t: "In row-major storage, an entire row is stored in memory before the next row.", c: false, p: 299, e: "True statement (so not selected): this is the definition of row-major storage." },
        { t: "Column-major storage is more common than row-major storage.", c: true, p: 299, e: "NOT true (selected): the textbook says row-major storage is more common." },
        { t: "How each element of a two-dimensional array is stored in memory depends on the computer.", c: false, p: 299, e: "True statement (so not selected): a computer may use row-major or column-major storage." },
        { t: "Memory itself is organized as a table of rows and columns, so a 2-D array needs no address calculation.", c: true, p: 299, e: "NOT true (selected): memory is linear; the row/column position must be mapped to an address (e.g. y = x + Cols × (i − 1) + (j − 1))." },
        { t: "The textbook formula y = x + Cols × (i − 1) + (j − 1) is for column-major storage.", c: true, p: 299, e: "NOT true (selected): that formula skips (i − 1) full rows, so it is for row-major storage." }
      ]
    },
    {
      id: "F12-06",
      section: "12.1.3 Memory layout",
      q: "A two-dimensional array students has 100 rows and 4 columns (indexes start from 1) and is stored in row-major order. students[1][1] is at address 1000 and each element occupies one memory location. Which of the following addresses are correct?",
      options: [
        { t: "students[7][2] is at address 1025", c: true, p: 299, e: "1000 + 4 × (7 − 1) + (2 − 1) = 1000 + 24 + 1 = 1025." },
        { t: "students[1][4] is at address 1003", c: true, p: 299, e: "1000 + 4 × 0 + 3 = 1003." },
        { t: "students[2][1] is at address 1005", c: false, p: 299, e: "1000 + 4 × 1 + 0 = 1004 (row 2 starts right after the 4 elements of row 1)." },
        { t: "students[100][4] is at address 1399", c: true, p: 299, e: "1000 + 4 × 99 + 3 = 1399, the last of the 400 locations 1000–1399." },
        { t: "students[5][3] is at address 1020", c: false, p: 300, e: "1000 + 4 × 4 + 2 = 1018 (textbook Example 12.3)." }
      ]
    },
    {
      id: "F12-07",
      section: "12.1.3 Memory layout",
      q: "Array A has 20 rows and 8 columns, indexes start from 1, and it is stored in row-major order in byte-addressable memory. A[1][1] starts at address 2000 and each element occupies 4 bytes. At what address does A[6][5] start?",
      options: [
        { t: "2044", c: false, p: 299, e: "This forgets the element size: 2000 + (5 × 8 + 4) = 2044; the offset 44 must be multiplied by 4." },
        { t: "2176", c: true, p: 299, e: "Elements before A[6][5]: 8 × (6 − 1) + (5 − 1) = 44; 2000 + 44 × 4 = 2176." },
        { t: "2212", c: false, p: 299, e: "This uses 0-based indexes: 2000 + 4 × (6 × 8 + 5) = 2212; the book's indexes start from 1." },
        { t: "2340", c: false, p: 299, e: "This is the column-major address: 2000 + 4 × (20 × 4 + 5) = 2340." },
        { t: "2180", c: false, p: 299, e: "This uses j instead of (j − 1): 2000 + 4 × (40 + 5) = 2180." }
      ]
    },
    {
      id: "F12-08",
      section: "12.1.3 Memory layout",
      q: "Array M has 10 rows and 6 columns (indexes start from 1). M[1][1] is at address 500 and each element occupies one memory location. Which statements are true?",
      options: [
        { t: "With column-major storage, M[4][3] is at address 523.", c: true, p: 299, e: "Column-major: 500 + Rows × (j − 1) + (i − 1) = 500 + 10 × 2 + 3 = 523." },
        { t: "With row-major storage, M[4][3] is at address 520.", c: true, p: 299, e: "Row-major: 500 + 6 × 3 + 2 = 520." },
        { t: "With column-major storage, M[10][1] is at address 554.", c: false, p: 299, e: "Column-major: 500 + 10 × 0 + 9 = 509 (still in column 1); 554 is the row-major address." },
        { t: "With row-major storage, M[1][6] is at address 550.", c: false, p: 299, e: "Row-major: 500 + 6 × 0 + 5 = 505; 550 is the column-major address." },
        { t: "With column-major storage, M[1][2] is at address 501.", c: false, p: 299, e: "Column-major: 500 + 10 × 1 + 0 = 510; 501 is where M[2][1] goes in column-major (and M[1][2] in row-major)." }
      ]
    },
    {
      id: "F12-09",
      section: "12.1.3 Memory layout",
      q: "The 3 × 3 array T below is stored in memory. Which statements are true?",
      code: "        [1]  [2]  [3]\n  [1]   'A'  'B'  'C'\n  [2]   'D'  'E'  'F'\n  [3]   'G'  'H'  'I'",
      options: [
        { t: "Row-major memory order: A B C D E F G H I", c: true, p: 299, e: "Row 1, then row 2, then row 3." },
        { t: "Column-major memory order: A D G B E H C F I", c: true, p: 299, e: "Column 1 (A D G), then column 2 (B E H), then column 3 (C F I)." },
        { t: "With column-major storage, the 6th stored element is 'F'.", c: false, p: 299, e: "Column-major order A D G B E H C F I: the 6th is 'H'. ('F' is 6th in row-major.)" },
        { t: "With row-major storage, the 4th stored element is 'B'.", c: false, p: 299, e: "Row-major: the 4th is 'D' (first of row 2). 'B' is 4th in column-major." },
        { t: "The 5th stored element is 'E' in both storage orders.", c: true, p: 299, e: "Row-major 5th: E; column-major 5th: E (the centre element of a square array)." }
      ]
    },
    {
      id: "F12-10",
      section: "12.1.3 Memory layout",
      q: "An array has 3 rows and 4 columns, indexes start from 1. Which statements about the position of elements in memory are true?",
      options: [
        { t: "With row-major storage, the 7th stored element is [2][3].", c: true, p: 299, e: "Row 1 fills positions 1–4; [2][1] is 5th, [2][2] 6th, [2][3] 7th." },
        { t: "With column-major storage, the 7th stored element is [1][3].", c: true, p: 299, e: "Each column has 3 elements: columns 1–2 fill positions 1–6, so [1][3] is 7th." },
        { t: "With row-major storage, the 7th stored element is [3][1].", c: false, p: 299, e: "[3][1] is 9th in row-major (after 8 elements of rows 1–2)." },
        { t: "With column-major storage, the 7th stored element is [3][2].", c: false, p: 299, e: "[3][2] is 6th in column-major (3 + 3)." },
        { t: "With column-major storage, the 10th stored element is [3][4].", c: false, p: 299, e: "Columns 1–3 fill positions 1–9, so the 10th is [1][4]; [3][4] is the 12th (last)." }
      ]
    },
    {
      id: "F12-11",
      section: "12.1.3 Memory layout",
      q: "A two-dimensional array of reals has 30 rows and 40 columns (indexes start from 1). Each real occupies 8 bytes, storage is row-major, and the first element starts at address 0. Which statements are true?",
      options: [
        { t: "The array contains 1200 elements.", c: true, p: 299, e: "30 × 40 = 1200." },
        { t: "The array occupies 9600 bytes.", c: true, p: 299, e: "1200 × 8 = 9600 bytes." },
        { t: "The last element [30][40] starts at address 9592.", c: true, p: 299, e: "8 × (40 × 29 + 39) = 8 × 1199 = 9592 (= 9600 − 8)." },
        { t: "Element [2][1] starts at address 320.", c: true, p: 299, e: "One full row (40 elements × 8 bytes = 320 bytes) precedes it." },
        { t: "Element [1][2] starts at address 240.", c: false, p: 299, e: "Row-major: [1][2] is the 2nd element, at 8. 240 (= 30 × 8) would be its column-major address." }
      ]
    },
    {
      id: "F12-12",
      section: "12.1.4 Operations on array",
      q: "Which of the following does the textbook list as common operations on arrays as structures?",
      options: [
        { t: "Searching", c: true, p: 300, e: "Finding the index of an element whose value is known." },
        { t: "Insertion", c: true, p: 300, e: "Inserting at the end, or at the beginning/middle with shifting." },
        { t: "Deletion", c: true, p: 300, e: "Deleting an element, shifting later elements towards the start." },
        { t: "Retrieval", c: true, p: 300, e: "Randomly accessing an element to inspect or copy its data." },
        { t: "Traversal", c: true, p: 300, e: "Applying an operation (read, write, compute) to all elements." }
      ]
    },
    {
      id: "F12-13",
      section: "12.1.4 Operations on array",
      q: "Which of the following statements about searching an array are true?",
      options: [
        { t: "Sequential search can be used on an unsorted array.", c: true, p: 300, e: "The textbook: sequential search for unsorted arrays." },
        { t: "Binary search is applied to sorted arrays.", c: true, p: 300, e: "The textbook: binary search on sorted arrays." },
        { t: "Binary search can be used on an unsorted array as long as the array is small.", c: false, p: 300, e: "Binary search relies on order to discard half of the array; size does not matter." },
        { t: "Sequential search works only if the array is sorted.", c: false, p: 300, e: "Sequential search examines elements one by one and works on unsorted arrays." },
        { t: "A sorted linked list can also be searched with binary search, just like a sorted array.", c: false, p: 307, e: "Linked-list nodes have no names/indexes, so the search can only be sequential." }
      ]
    },
    {
      id: "F12-14",
      section: "12.1.4 Operations on array",
      q: "An array holds 50 elements in positions 1–50, and there is room to grow at the end. How many existing elements must be shifted in each case?",
      options: [
        { t: "Inserting a new element as the 12th element: 39 elements shifted.", c: true, p: 300, e: "Elements 12 to 50 move one position towards the end: 50 − 12 + 1 = 39." },
        { t: "Deleting the 20th element: 30 elements shifted.", c: true, p: 301, e: "Elements 21 to 50 move one position towards the start: 50 − 21 + 1 = 30." },
        { t: "Inserting a new element as the 1st element: 49 elements shifted.", c: false, p: 300, e: "All 50 elements (1 to 50) must be shifted." },
        { t: "Inserting a new element at the end (as the 51st element): 0 elements shifted.", c: true, p: 300, e: "Insertion at the end only increases the size; nothing moves." },
        { t: "Deleting the 50th (last) element: 1 element shifted.", c: false, p: 301, e: "No element follows the last one, so 0 elements are shifted." }
      ]
    },
    {
      id: "F12-15",
      section: "12.1.4 Operations on array",
      q: "The textbook uses the following loop to open position 9 in an array of 30 elements before inserting a new value. Which statements are true?",
      code: "i ← 30\nwhile (i ≥ 9)\n{\n   array[i + 1] ← array[i]\n   i ← i − 1\n}",
      options: [
        { t: "The loop body executes 22 times.", c: true, p: 300, e: "i takes the values 30, 29, ..., 9: 30 − 9 + 1 = 22 iterations." },
        { t: "The first copy performed is array[31] ← array[30].", c: true, p: 301, e: "Shifting starts with the last element moved into the new 31st position." },
        { t: "Shifting is done from the end of the array to avoid losing the values of elements.", c: true, p: 301, e: "Starting from the front would overwrite element 10 before it is copied." },
        { t: "Shifting from the front (array[10] ← array[9] first) would give the same result.", c: false, p: 301, e: "array[10] would be overwritten by array[9] before being moved; all later copies would duplicate the old 9th value." },
        { t: "Deleting the 9th element instead requires elements 10 to 30 to be shifted one position towards the start.", c: true, p: 301, e: "Deletion is the reverse: 21 elements move towards the start." }
      ]
    },
    {
      id: "F12-16",
      section: "12.1.4 Operations on array",
      q: "Algorithm 12.1 (ArrayAverage) is applied to Array = [4, 7, 10, 3] with n = 4 (indexes start from 1). Which statements are true?",
      code: "sum ← 0.0\ni ← 1\nwhile (i ≤ n)\n{\n   sum ← sum + Array[i]\n   i ← i + 1\n}\naverage ← sum / n\nReturn (average)",
      options: [
        { t: "The algorithm returns 6.0.", c: true, p: 302, e: "sum = 4 + 7 + 10 + 3 = 24; 24 / 4 = 6.0." },
        { t: "sum must be set to 0.0 before the loop for a correct result.", c: true, p: 301, e: "Otherwise the sum would start from an unknown value." },
        { t: "The loop body executes 5 times.", c: false, p: 302, e: "i = 1, 2, 3, 4 → 4 iterations; the test fails when i = 5." },
        { t: "This is an example of retrieval, because it touches only one element.", c: false, p: 301, e: "It processes all elements, so it is an example of traversal." },
        { t: "When the loop ends, i equals 4.", c: false, p: 302, e: "The loop ends when i ≤ n fails, i.e. i = 5." }
      ]
    },
    {
      id: "F12-17",
      section: "12.1.6 Application",
      q: "Which of the following statements are true?",
      options: [
        { t: "For random access, an array is more efficient than a linked list.", c: true, p: 301, e: "An array is a random-access structure: array[9] is retrieved with a single instruction." },
        { t: "An array is a random-access structure: an element can be accessed without accessing the elements before or after it.", c: true, p: 301, e: "Its position is computed directly from the index." },
        { t: "An array is the best choice when many insertions and deletions are expected after the list is created.", c: false, p: 302, e: "Insertions and deletions need shifting; an array suits few insertions/deletions but much searching and retrieval." },
        { t: "An array is normally a static data structure and is more suitable when the number of data items is fixed.", c: true, p: 319, e: "From the chapter summary." },
        { t: "A doubly linked list is suitable for random access.", c: false, p: 317, e: "(not in the textbook) A doubly linked list still has to be walked node by node; extra back links do not give random access." }
      ]
    },
    {
      id: "F12-18",
      section: "12.1.6 Application",
      q: "Which of the following statements are true?",
      options: [
        { t: "A sparse matrix is a matrix in which most of the elements are zero.", c: true, p: 299, e: "(not in the textbook) Sparse matrices are 2-D arrays with many zero elements, often stored in compressed form." },
        { t: "In a circular linked list, the link of the last node points back to the first node.", c: true, p: 305, e: "(not in the textbook) Instead of a null pointer, the last node links to the first." },
        { t: "A node of a doubly linked list has a link to its predecessor and a link to its successor.", c: true, p: 305, e: "(not in the textbook) The textbook's singly linked node has only one link (to the next node)." },
        { t: "A singly linked list can be traversed backwards from the last node as easily as forwards.", c: false, p: 316, e: "Each node only stores the address of the next node; traversal starts at the head and follows links forward." },
        { t: "The same two-dimensional array may be stored row-major on one computer and column-major on another.", c: true, p: 299, e: "The storage order depends on the computer; row-major is more common." }
      ]
    },
    {
      id: "F12-19",
      section: "12.2 Records",
      q: "Which of the following statements about records are true?",
      options: [
        { t: "A record is a collection of related elements, possibly of different types, having a single name.", c: true, p: 302, e: "Textbook definition of a record." },
        { t: "Each element in a record is called a field.", c: true, p: 302, e: "E.g. student has fields id, name, and grade." },
        { t: "A field is the smallest element of named data that has meaning.", c: true, p: 302, e: "A field has a type and exists in memory." },
        { t: "All fields of a record must have the same data type.", c: false, p: 302, e: "Fields can be of the same or different types (e.g. integer id, string name, character grade)." },
        { t: "All the data in a record should be related to one object.", c: true, p: 303, e: "E.g. both integers of fraction belong to the same fraction." }
      ]
    },
    {
      id: "F12-20",
      section: "12.2 Records",
      q: "Which of the following statements is **NOT** true?",
      options: [
        { t: "An array defines a combination of elements, while a record defines the identifiable parts of an element.", c: false, p: 303, e: "True statement (not selected): this is the textbook's conceptual comparison." },
        { t: "Most programming languages use a period (.) to separate the record name from the field name, e.g. student.grade.", c: false, p: 303, e: "True statement (not selected)." },
        { t: "An array can be thought of as a special case of an array of records in which each record has a single field.", c: false, p: 305, e: "True statement (not selected)." },
        { t: "A field differs from a variable primarily in that it is part of a record.", c: false, p: 302, e: "True statement (not selected)." },
        { t: "A record is used to hold a class of 40 students, while an array holds the id, name, and grade of one student.", c: true, p: 303, e: "NOT true (selected): reversed. An array can define the class of students; a record defines the attributes of one student." }
      ]
    },
    {
      id: "F12-21",
      section: "12.2.3 Array of records",
      q: "students is an array of 30 records, each with fields id, name, and grade. Which of the following statements is **NOT** true?",
      options: [
        { t: "(students[3]).id is the id of the third student.", c: false, p: 304, e: "True statement (not selected): first select the element with the index, then the field with the dot." },
        { t: "The parentheses in (students[3]).id emphasize that the index operator has precedence over the dot operator.", c: false, p: 304, e: "True statement (not selected)." },
        { t: "students[3] refers to the whole record of the third student.", c: false, p: 304, e: "True statement (not selected): the index selects one element (a complete record)." },
        { t: "students.id refers to the ids of all 30 students at once.", c: true, p: 304, e: "NOT true (selected): students is an array, not a record; an element must be chosen with an index before a field can be selected." },
        { t: "The name students defines the whole structure, the group of students as a whole.", c: false, p: 304, e: "True statement (not selected)." }
      ]
    },
    {
      id: "F12-22",
      section: "12.2.3 Array of records",
      q: "Each student record has the fields id (4 bytes), name (20 bytes), and grade (1 byte), stored in this order with no padding. An array of 30 such records starts at address 3000 (students[1] first, records stored contiguously, byte-addressable memory). Which statements are true?",
      options: [
        { t: "Each record occupies 25 bytes.", c: true, p: 303, e: "4 + 20 + 1 = 25 bytes (layout assumption for this exercise; the book does not give field sizes)." },
        { t: "The whole array occupies 750 bytes.", c: true, p: 303, e: "30 × 25 = 750 bytes." },
        { t: "(students[5]).name starts at address 3104.", c: true, p: 304, e: "Four records precede it: 3000 + 4 × 25 = 3100; the name follows the 4-byte id: 3104." },
        { t: "(students[2]).id starts at address 3025.", c: true, p: 304, e: "3000 + 1 × 25 = 3025; id is the first field." },
        { t: "(students[30]).grade is at address 3749.", c: true, p: 304, e: "3000 + 29 × 25 = 3725; grade follows id and name: 3725 + 24 = 3749 (the last byte of the array, 3000 + 750 − 1)." }
      ]
    },
    {
      id: "F12-23",
      section: "12.3 Linked Lists",
      q: "Which of the following statements about linked lists are true?",
      options: [
        { t: "Each element (node) contains two parts: data and link.", c: true, p: 305, e: "The data part holds the value; the link chains the data together." },
        { t: "The link in the last node contains a null pointer.", c: true, p: 305, e: "The null pointer indicates the end of the list." },
        { t: "An empty linked list is defined to be only a null pointer.", c: true, p: 305, e: "The head pointer is null and there are no nodes." },
        { t: "The name of a linked list is the name of the head pointer that points to the first node.", c: true, p: 307, e: "E.g. the list scores is named after its head pointer scores." },
        { t: "A node is a record that has at least two fields.", c: true, p: 306, e: "One field holds the data, the other holds the address of the next node." }
      ]
    },
    {
      id: "F12-24",
      section: "12.3.2 Linked list names versus nodes names",
      q: "Using the textbook's C-style naming, p is a pointer to a node and scores is the head pointer of a list with several nodes. Which statements are true?",
      options: [
        { t: "The node pointed to by p is called *p.", c: true, p: 307, e: "The node's implicit name comes from the pointer that points to it." },
        { t: "The data field of that node is called (*p).data.", c: true, p: 307, e: "The node is a record, so its fields are selected with the dot: (*p).data and (*p).link." },
        { t: "Nodes in a linked list have explicit names, like the indexed elements of an array.", c: false, p: 307, e: "Nodes have only implicit names, derived from the pointers that point to them." },
        { t: "(*scores).data is the data of the last node in the list.", c: false, p: 307, e: "scores points to the first node, so (*scores).data is the data of the first node." },
        { t: "Each node can have only one name.", c: false, p: 307, e: "If several pointers point to the same node, it has several names (e.g. *cur and *scores)." }
      ]
    },
    {
      id: "F12-25",
      section: "12.3.1 Arrays versus linked lists",
      q: "Which of the following statements comparing arrays and linked lists are true?",
      options: [
        { t: "Array elements are stored contiguously, while linked-list nodes may be stored with gaps between them.", c: true, p: 307, e: "The link part 'glues' the nodes together wherever they are in memory." },
        { t: "In an array the linking tool is the index; in a linked list it is the pointer to the next element.", c: true, p: 306, e: "scores[3] is linked to scores[4] because 4 follows 3; a node is linked by the address it stores." },
        { t: "Inserting or deleting a node in a linked list only requires changing pointers, not shifting other nodes.", c: true, p: 307, e: "That is why insertion and deletion are much easier in a linked list." },
        { t: "Each node of a linked list has the overhead of an extra field holding the address of the next node.", c: true, p: 307, e: "This is the memory cost of the linked representation." },
        { t: "A linked list is a dynamic data structure: it can start with no nodes and grow as new nodes are needed.", c: true, p: 317, e: "It can grow and shrink to an empty list." }
      ]
    },
    {
      id: "F12-26",
      section: "12.3.1 Arrays versus linked lists",
      q: "A list of 500 integers is stored either as an array or as a singly linked list. An integer takes 4 bytes and a pointer takes 4 bytes. Ignoring the head pointer, which statements are true?",
      options: [
        { t: "The array needs 2000 bytes.", c: true, p: 307, e: "500 × 4 = 2000 bytes, stored contiguously." },
        { t: "The linked list needs 4000 bytes.", c: true, p: 307, e: "Each node = 4 (data) + 4 (link) = 8 bytes; 500 × 8 = 4000." },
        { t: "If pointers were 8 bytes, the linked list would need 8000 bytes.", c: false, p: 307, e: "Node = 4 + 8 = 12 bytes; 500 × 12 = 6000 bytes." },
        { t: "The linked list needs exactly as much memory as the array, since both hold the same 500 integers.", c: false, p: 307, e: "Each node carries an extra link field, so the linked list needs more memory." },
        { t: "With 4-byte pointers, the link fields take 50% of the linked list's memory.", c: true, p: 307, e: "Links: 500 × 4 = 2000 bytes out of 4000 bytes = 50%." }
      ]
    },
    {
      id: "F12-27",
      section: "12.3.3 Operations on linked lists",
      q: "The textbook's search algorithm (pointers pre and cur, and a flag) is applied to the sorted linked list below. Which results are correct?",
      code: "list → [15] → [27] → [40] → [52] → [68] → null",
      options: [
        { t: "Target 45: pre → 40, cur → 52, flag = false", c: true, p: 308, e: "The search stops at the first node with a value ≥ 45 (52); pre is the node before it. 45 is not found." },
        { t: "Target 10: pre = null, cur → 15, flag = false", c: true, p: 308, e: "10 is smaller than every value: the search stops at once with pre null and cur at the first node." },
        { t: "Target 68: pre → 52, cur → 68, flag = true", c: true, p: 308, e: "Found: cur points to the node holding the target and pre to its predecessor." },
        { t: "Target 80: pre → 68, cur = null, flag = false", c: true, p: 309, e: "80 is larger than all values: cur moves past the last node (null) and pre points to the last node (like Case 4 in Figure 12.14)." },
        { t: "Target 27: pre = null, cur → 27, flag = true", c: false, p: 308, e: "pre points to the previous node, 15; pre is null only when cur stops at the first node." }
      ]
    },
    {
      id: "F12-28",
      section: "12.3.3 Operations on linked lists",
      q: "Which of the following statements about searching a sorted linked list (as in the textbook) are true?",
      options: [
        { t: "The search in a linked list can only be sequential.", c: true, p: 307, e: "Nodes have no names/indexes that a binary search could jump to." },
        { t: "At the start of the search, pre is null and cur points to the first node.", c: true, p: 307, e: "The two pointers then move together towards the end of the list." },
        { t: "In each move the algorithm executes cur ← (*cur).link first and then pre ← cur.", c: false, p: 309, e: "The order is pre ← cur, then cur ← (*cur).link; the reversed order would make pre equal to the new cur." },
        { t: "Because the list is sorted, the search uses binary search to stop early.", c: false, p: 308, e: "It is sequential; sortedness only lets it stop once a larger value is reached." },
        { t: "Insertion of a new node is allowed only if the search returns flag = true.", c: false, p: 310, e: "Insertion needs flag = false; flag = true means a duplicate and the insertion is aborted." }
      ]
    },
    {
      id: "F12-29",
      section: "12.3.3 Operations on linked lists",
      q: "After the search, pre and cur are both non-null and the new node (pointed to by new) must be inserted between them. Which pair of statements does the textbook use?",
      options: [
        { t: "(*new).link ← cur   and   (*pre).link ← new", c: true, p: 312, e: "Insertion in the middle: connect the new node to its successor, then to its predecessor." },
        { t: "(*pre).link ← cur   and   (*new).link ← pre", c: false, p: 312, e: "This leaves the list unchanged and makes the new node point backwards to pre." },
        { t: "(*pre).link ← new   and   (*new).link ← null", c: false, p: 311, e: "This is insertion at the end (cur = null); in the middle it would cut off cur and all later nodes." },
        { t: "(*new).link ← cur   and   list ← new", c: false, p: 311, e: "This is insertion at the beginning (pre = null)." },
        { t: "(*pre).link ← (*cur).link", c: false, p: 314, e: "This deletes the node pointed to by cur." }
      ]
    },
    {
      id: "F12-30",
      section: "12.3.3 Operations on linked lists",
      q: "Which of the following statements about deleting a node from a linked list are **NOT** true?",
      options: [
        { t: "A node is deleted only if the search returns flag = true.", c: false, p: 313, e: "True statement (not selected): the node must be found first." },
        { t: "Like insertion, deletion has four separate cases.", c: true, p: 313, e: "NOT true (selected): deletion has only two cases, deleting the first node and deleting any other node." },
        { t: "If pre is null, the first node is deleted with list ← (*cur).link.", c: false, p: 313, e: "True statement (not selected)." },
        { t: "Deleting the last node needs its own extra statement (*pre).link ← null, different from deleting a middle node.", c: true, p: 314, e: "NOT true (selected): (*pre).link ← (*cur).link handles both; for the last node (*cur).link is already null." },
        { t: "Deleting a middle node connects its predecessor to its successor.", c: false, p: 314, e: "True statement (not selected): (*pre).link ← (*cur).link." }
      ]
    },
    {
      id: "F12-31",
      section: "12.3.3 Operations on linked lists",
      q: "A sorted linked list initially holds 20 → 35 → 50 → 75. The textbook's algorithms then perform, in order: insert 40, delete 20, insert 90, delete 50, insert 10. Which statements are true?",
      code: "Initial:  list → [20] → [35] → [50] → [75] → null\nOps:      insert 40; delete 20; insert 90; delete 50; insert 10",
      options: [
        { t: "The final list is 10 → 35 → 40 → 75 → 90.", c: true, p: 312, e: "20,35,40,50,75 → 35,40,50,75 → 35,40,50,75,90 → 35,40,75,90 → 10,35,40,75,90." },
        { t: "Inserting 40 is an insertion in the middle.", c: true, p: 312, e: "The search stops with pre → 35 and cur → 50, both non-null." },
        { t: "Deleting 20 is done with list ← (*cur).link.", c: true, p: 313, e: "20 is the first node (pre = null), so the head pointer is moved to the second node." },
        { t: "Inserting 90 is done with (*pre).link ← new and (*new).link ← null.", c: true, p: 311, e: "90 is larger than all values: cur = null, pre → 75, so it is an insertion at the end." },
        { t: "Afterwards, a request to insert 35 is aborted.", c: true, p: 310, e: "The search finds 35 (flag = true) and the algorithm does not allow duplicate values." }
      ]
    },
    {
      id: "F12-32",
      section: "12.3.3 Operations on linked lists",
      q: "Which of the following statements about retrieving and traversing linked lists are true?",
      options: [
        { t: "Retrieving a node uses only the cur pointer returned by the search algorithm.", c: true, p: 315, e: "If the flag is true, (*cur).data is returned; otherwise an error is returned." },
        { t: "Traversal uses a walking pointer that becomes null after the last node is processed.", c: true, p: 316, e: "walker ← (*walker).link until walker = null." },
        { t: "The data of the 9th node can be retrieved with a single instruction, as with array[9].", c: false, p: 301, e: "Only an array is random-access; in a linked list you must follow 8 links from the head to reach the 9th node." },
        { t: "On a non-empty list, scores ← (*scores).link makes the head point to the second node, so the first node is no longer reachable from the list.", c: true, p: 320, e: "This is exactly the statement used to delete the first node (Practice P12-18)." },
        { t: "Once a linked list has been created, it can never shrink back to an empty list.", c: false, p: 317, e: "A linked list can grow infinitely and can shrink to an empty list." }
      ]
    }
  ]
});
