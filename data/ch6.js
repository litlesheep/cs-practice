/*
 * Chapter 6 — Programming Languages
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch6",
  title: "Chapter 6 — Programming Languages",
  pdfOffset: 317, // 課本頁碼 318 = PDF 第 1 頁
  questions: [
    // ---------------- 6.1 Historical Perspective ----------------
    {
      id: "6-01",
      section: "6.1 Historical Perspective",
      q: "Which of the following statements about the generations of programming languages are true?",
      options: [
        { t: "Machine languages are considered first-generation languages.", c: true, p: 321,
          e: "Correct. Assembly languages became known as second-generation languages, the first generation being the machine languages themselves." },
        { t: "Assembly languages are second-generation languages.", c: true, p: 321,
          e: "Correct. Mnemonic systems (assembly languages) were so revolutionary that they were called the second generation." },
        { t: "A program written in assembly language is inherently machine dependent.", c: true, p: 321,
          e: "Correct. Its primitives are essentially those of a particular machine language, so it must be rewritten for a different register configuration and instruction set." },
        { t: "Third-generation languages use higher-level primitives that are machine independent.", c: true, p: 322,
          e: "Correct. Their primitives express instructions in larger increments and do not rely on the characteristics of a particular machine." },
        { t: "FORTRAN and COBOL are well-known early third-generation languages.", c: true, p: 322,
          e: "Correct. FORTRAN was developed for scientific/engineering applications, COBOL for business applications." }
      ]
    },
    {
      id: "6-02",
      section: "6.1 Historical Perspective",
      q: "Which of the following statements about assemblers, compilers, and interpreters are true?",
      options: [
        { t: "An assembler converts mnemonic expressions into machine-language instructions.", c: true, p: 321,
          e: "Correct. Assemblers translate assembly-language (mnemonic) programs into machine language." },
        { t: "An interpreter executes the instructions as they are translated instead of recording the translated version for future use.", c: true, p: 322,
          e: "Correct. An interpreter executes a program directly from its high-level form." },
        { t: "A compiler often has to produce a sequence of several machine instructions for a single high-level primitive.", c: true, p: 322,
          e: "Correct. That is why these translators were called compilers: they compile several machine instructions into short sequences." },
        { t: "An interpreter produces a machine-language copy of the program that is executed later.", c: false, p: 322,
          e: "Incorrect. That describes a compiler (translator); an interpreter does not keep a translated copy for later." },
        { t: "Each assembly-language instruction usually corresponds to many machine-language instructions.", c: false, p: 321,
          e: "Incorrect. Assembly primitives are essentially the same as the machine's primitives; only the syntax differs (roughly one-to-one)." }
      ]
    },
    {
      id: "6-03",
      section: "6.1 Historical Perspective",
      q: "The Vole machine-language routine below adds the contents of memory cells 0x6C (Price) and 0x6D (ShippingCharge) and stores the result at 0x6E (TotalCost). Which of the following correctly pair a machine instruction with its mnemonic form?",
      code: "0x156C\n0x166D\n0x5056\n0x306E\n0xC000",
      options: [
        { t: "0x156C  <->  LD R5, Price", c: true, p: 320,
          e: "Correct. Op-code 1 = LOAD register 5 from memory cell 0x6C, which is named Price." },
        { t: "0x166D  <->  LD R6, TotalCost", c: false, p: 320,
          e: "Incorrect. 0x166D loads register 6 from cell 0x6D, which is ShippingCharge, so it is LD R6, ShippingCharge." },
        { t: "0x5056  <->  ADDI R0, R5, R6", c: true, p: 321,
          e: "Correct. Op-code 5 = add (two's complement) registers 5 and 6, result in register 0." },
        { t: "0x306E  <->  ST R0, TotalCost", c: true, p: 321,
          e: "Correct. Op-code 3 = STORE register 0 into cell 0x6E (TotalCost)." },
        { t: "0xC000  <->  HLT", c: true, p: 321,
          e: "Correct. Op-code C = HALT." }
      ]
    },
    {
      id: "6-04",
      section: "6.1 Historical Perspective",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "Natural languages such as English are precisely defined by formal grammars.", c: true, p: 323,
          e: "NOT true, so select it. Formal (programming) languages are defined by grammars; natural languages evolved without formal grammatical analysis." },
        { t: "Cross-platform software is independent of both the operating system's design and the machine's hardware design.", c: false, p: 323,
          e: "This is true (so not selected): cross-platform means OS independent as well as machine independent." },
        { t: "Using a compiler vendor's language extensions can make a program incompatible with other vendors' compilers.", c: false, p: 324,
          e: "This is true (so not selected): extensions are not part of the standard version of the language." },
        { t: "A third-generation-language program can always be moved to another machine with no modification at all.", c: true, p: 323,
          e: "NOT true, so select it. Machine characteristics (e.g., I/O handling) create dialects, so at least minor modifications are often needed." },
        { t: "ANSI and ISO have adopted and published standards for many popular programming languages.", c: false, p: 324,
          e: "This is true (so not selected): the American National Standards Institute and ISO publish language standards." }
      ]
    },
    {
      id: "6-05",
      section: "6.1 Historical Perspective",
      q: "According to the evolution of programming paradigms (Figure 6.2), which of the following language–paradigm pairs are correct?",
      options: [
        { t: "LISP — functional", c: true, p: 325,
          e: "Correct. LISP is a prominent functional programming language (with ML, Scheme, Racket)." },
        { t: "Prolog — declarative", c: true, p: 325,
          e: "Correct. Prolog is a logic programming language on the declarative track (with GPSS and SQL)." },
        { t: "Smalltalk — object-oriented", c: true, p: 325,
          e: "Correct. Smalltalk is on the object-oriented track (with C++, Java, C#, etc.)." },
        { t: "Scheme — declarative", c: false, p: 325,
          e: "Incorrect. Scheme is a functional language (a dialect of LISP)." },
        { t: "COBOL — object-oriented", c: false, p: 325,
          e: "Incorrect. COBOL is an early imperative (third-generation) language." }
      ]
    },
    {
      id: "6-06",
      section: "6.1 Historical Perspective",
      q: "Which of the following statements about programming paradigms are true?",
      options: [
        { t: "The imperative paradigm is also known as the procedural paradigm.", c: true, p: 326,
          e: "Correct. It defines programming as developing a sequence of commands that manipulate data." },
        { t: "The declarative paradigm asks the programmer to describe the problem rather than an algorithm to solve it.", c: true, p: 327,
          e: "Correct. A preestablished general-purpose problem-solving algorithm is applied to the stated problem." },
        { t: "In the functional paradigm, each computation's result is first stored in a variable and later used by the next computation.", c: false, p: 329,
          e: "Incorrect. That is the imperative style ('factories with warehouses'); a functional program channels each result immediately into the next function." },
        { t: "Early declarative languages tended to be general-purpose languages.", c: false, p: 327,
          e: "Incorrect. Because an underlying problem-solving algorithm was needed, early declarative languages were special-purpose (e.g., simulation)." },
        { t: "The object-oriented paradigm is the least used paradigm in today's software development.", c: false, p: 329,
          e: "Incorrect. The textbook calls it the most prominent paradigm in today's software development." }
      ]
    },
    {
      id: "6-07",
      section: "6.1 Historical Perspective",
      q: "Using the functional checkbook program below (Find_sum adds all its inputs; Find_diff subtracts its second input from its first), what is the result if Old_balance = 500, Credits = {100, 250} and Debits = {80, 20, 50}?",
      code: "(Find_diff (Find_sum Old_balance Credits) (Find_sum Debits))",
      options: [
        { t: "700", c: true, p: 328,
          e: "Correct. Find_sum(500,100,250) = 850; Find_sum(80,20,50) = 150; Find_diff(850,150) = 700." },
        { t: "850", c: false, p: 328,
          e: "Incorrect. 850 is only the inner result Find_sum Old_balance Credits; the debits have not been subtracted." },
        { t: "1000", c: false, p: 328,
          e: "Incorrect. 1000 = 850 + 150 adds the debits instead of subtracting them." },
        { t: "300", c: false, p: 328,
          e: "Incorrect. 300 = 500 - 350 + 150 treats credits as debits and vice versa." },
        { t: "None of the above", c: false, p: 328,
          e: "Incorrect. 700 is listed." }
      ]
    },
    {
      id: "6-08",
      section: "6.1 Historical Perspective",
      q: "Which of the following statements about the object-oriented paradigm are true?",
      options: [
        { t: "C++ was developed by adding object-oriented features to the imperative language C.", c: true, p: 330,
          e: "Correct. C++ is an object-oriented extension of C." },
        { t: "Java and C# are derivatives of C++ and inherit its imperative core.", c: true, p: 330,
          e: "Correct. Java and C# derive from C++." },
        { t: "An object that is based on a particular class is called an instance of that class.", c: true, p: 330,
          e: "Correct. Several distinct objects (instances) can be built from the same class template." },
        { t: "The methods within an object are essentially small imperative program units.", c: true, p: 330,
          e: "Correct. That is why OO languages contain many imperative features." },
        { t: "Instead of sorting a list itself, a program unit can ask a list object to sort itself.", c: true, p: 329,
          e: "Correct. The list object contains the methods for manipulating the list, including sorting." }
      ]
    },

    // ---------------- 6.2 Traditional Programming Concepts ----------------
    {
      id: "6-09",
      section: "6.2 Traditional Programming Concepts",
      q: "Which of the following statements about variables and data types are true?",
      options: [
        { t: "C, C++, Java and C# require a variable to be declared, with its type, before it is used.", c: true, p: 333,
          e: "Correct. Unlike Python, these languages require a declarative statement describing the variable's data type." },
        { t: "Dynamically typed languages such as Python allow variables to be assigned without declaring their type.", c: true, p: 333,
          e: "Correct. Such variables are checked for correct type later, when operations are performed on them." },
        { t: "In a type-inferring language such as Swift, the type need not be written when a variable is declared and initialized (unless ambiguous).", c: true, p: 334,
          e: "Correct. The type is inferred from the initial value." },
        { t: "A data type encompasses both how a data item is encoded and which operations can be performed on it.", c: true, p: 333,
          e: "Correct. E.g., integer: whole numbers probably in two's complement, with arithmetic and comparison operations." },
        { t: "int WeightLimit = 100; declares an integer variable and gives it the initial value 100.", c: true, p: 333,
          e: "Correct. Most languages allow a variable to be assigned an initial value in its declaration." }
      ]
    },
    {
      id: "6-10",
      section: "6.2 Traditional Programming Concepts",
      q: "An array is declared in C as shown below. Which of the following are true?",
      code: "int Scores[2][9];",
      options: [
        { t: "Scores[1][3] refers to the entry in the second row and fourth column.", c: true, p: 335,
          e: "Correct. In C (and C++, Java, C#) indices start at 0, so row 2 -> 1 and column 4 -> 3." },
        { t: "In FORTRAN (INTEGER Scores(2,9)), the same entry is Scores(2,4).", c: true, p: 336,
          e: "Correct. FORTRAN indices start at 1." },
        { t: "The array holds 18 integer elements.", c: true, p: 335,
          e: "Correct. 2 rows x 9 columns = 18 elements." },
        { t: "In C, Scores[2][4] refers to the entry in the second row and fourth column.", c: false, p: 335,
          e: "Incorrect. Scores[2][4] would be the third row (which does not exist; only rows 0 and 1)." },
        { t: "In FORTRAN, Scores(1,3) refers to the entry in the second row and fourth column.", c: false, p: 336,
          e: "Incorrect. FORTRAN indices start at 1, so Scores(1,3) is the first row, third column." }
      ]
    },
    {
      id: "6-11",
      section: "6.2 Traditional Programming Concepts",
      q: "Which of the following statements about data structures are true?",
      options: [
        { t: "An array is a block of elements that are all of the same type.", c: true, p: 335,
          e: "Correct. E.g., a one-dimensional list or a two-dimensional table of integers." },
        { t: "An aggregate type (struct/record) is a block of data whose elements can have different types.", c: true, p: 336,
          e: "Correct. E.g., Employee with Name (characters), Age (integer) and SkillRating (float)." },
        { t: "An aggregate type is also called a homogeneous array.", c: false, p: 336,
          e: "Incorrect. It is sometimes called a heterogeneous array, because its elements may differ in type." },
        { t: "In C, array indices start at 1.", c: false, p: 335,
          e: "Incorrect. In C and its derivatives indices start at 0; in FORTRAN they start at 1." },
        { t: "The actual arrangement of an array in storage is always the same as its conceptual arrangement.", c: false, p: 336,
          e: "Incorrect. Data structure is the conceptual shape; the data might actually be scattered over main memory or mass storage." }
      ]
    },
    {
      id: "6-12",
      section: "6.2 Traditional Programming Concepts",
      q: "Consider the statement EffectiveAlt = Altimeter + 645, where 645 is the airport's altitude. Which of the following are true?",
      options: [
        { t: "645 is a literal.", c: true, p: 337,
          e: "Correct. An explicit appearance of a value in a program is called a literal." },
        { t: "Altimeter + 645 is an expression.", c: true, p: 337,
          e: "Correct. A combination of variables, literals and constants via operators is an expression." },
        { t: "In C++ and C#, const int AirportAlt = 645; declares a constant.", c: true, p: 337,
          e: "Correct. A constant is a descriptive name for a fixed, nonchangeable value." },
        { t: "In Java, final int AirportAlt = 645; declares the same kind of constant.", c: true, p: 337,
          e: "Correct. Java uses the keyword final (Swift uses let)." },
        { t: "If AirportAlt is used instead of 645, moving the program to another airport requires changing only one declaration.", c: true, p: 338,
          e: "Correct. This is why constants are better style than literals." }
      ]
    },
    {
      id: "6-13",
      section: "6.2 Traditional Programming Concepts",
      q: "Which of the following statements about expressions are true?",
      options: [
        { t: "Under traditional operator precedence, 2 * 4 + 6 / 2 evaluates to 11.", c: true, p: 339,
          e: "Correct. Multiplication/division first: 8 + 3 = 11. (Left-to-right without precedence would give 7; right-to-left would give 14.)" },
        { t: "2 * (4 + 6) / 2 evaluates to 10.", c: true, p: 339,
          e: "Correct. Parentheses override precedence: 2 * 10 / 2 = 10." },
        { t: "In Python, 'abra' + 'cadabra' evaluates to 'abracadabra', an example of overloading.", c: true, p: 339,
          e: "Correct. + means concatenation for strings and addition for numbers; the operand types decide." },
        { t: "Under traditional operator precedence, 6 + 2 * 3 evaluates to 24.", c: false, p: 339,
          e: "Incorrect. 2 * 3 = 6 first, then 6 + 6 = 12. (24 would result from evaluating the addition first.)" },
        { t: "In C and Java, x ** 2 represents x squared.", c: false, p: 339,
          e: "Incorrect. ** denotes exponentiation in Ada and Python, but not in C or Java." }
      ]
    },
    {
      id: "6-14",
      section: "6.2 Traditional Programming Concepts",
      q: "Consider the following goto-based routine. Which of the following are true?",
      code: "    if X > 5 then goto 80\n    X = X + 1\n    goto 90\n80  X = X + 2\n90  stop",
      options: [
        { t: "If X is initially 5, the final value of X is 6.", c: true, p: 382,
          e: "Correct. 5 > 5 is false, so X = 5 + 1 = 6, then goto 90." },
        { t: "If X is initially 7, the final value of X is 9.", c: true, p: 382,
          e: "Correct. 7 > 5, so jump to 80: X = 7 + 2 = 9." },
        { t: "If X is initially 6, the final value of X is 7.", c: false, p: 382,
          e: "Incorrect. 6 > 5, so the routine jumps to 80: X = 6 + 2 = 8." },
        { t: "If X is initially 0, the final value of X is 2.", c: false, p: 382,
          e: "Incorrect. 0 > 5 is false, so X = 0 + 1 = 1." },
        { t: "The routine is equivalent to: if X > 5: X = X + 2  else: X = X + 1", c: true, p: 340,
          e: "Correct. A single if-else expresses the whole branching pattern; the goto version is a 'rat's nest'." }
      ]
    },
    {
      id: "6-15",
      section: "6.2 Traditional Programming Concepts",
      q: "Consider the following C-family code. Which of the following are true?",
      code: "int Sum = 0;\nfor (int i = 2; i < 8; i++)\n    if (i % 2 == 0)\n        Sum = Sum + i;",
      options: [
        { t: "After the loop, Sum is 12.", c: true, p: 342,
          e: "Correct. i takes 2..7; even values 2 + 4 + 6 = 12." },
        { t: "The loop body is executed 6 times.", c: true, p: 342,
          e: "Correct. i = 2, 3, 4, 5, 6, 7 -> 6 iterations." },
        { t: "The termination test i < 8 is evaluated 7 times.", c: true, p: 342,
          e: "Correct. It is true for i = 2..7 (6 times) and false once for i = 8." },
        { t: "After the loop, Sum is 20.", c: false, p: 342,
          e: "Incorrect. 20 would include i = 8, but the loop stops when i < 8 fails." },
        { t: "After the loop, Sum is 18.", c: false, p: 342,
          e: "Incorrect. 18 = 3 + 4 + 5 + 6 adds the wrong values; only even i (2, 4, 6) are added." }
      ]
    },
    {
      id: "6-16",
      section: "6.2 Traditional Programming Concepts",
      q: "Which of the following are valid comment statements in C++, C#, and Java?",
      options: [
        { t: "/* This is a comment. */", c: true, p: 344,
          e: "Correct. A comment may be bracketed by /* and */." },
        { t: "// This is a comment.", c: true, p: 344,
          e: "Correct. A comment may begin with // and extend through the remainder of the line." },
        { t: "# This is a comment.", c: false, p: 344,
          e: "Incorrect. # starts a comment in Python, not in C++, C#, or Java (not in the textbook)." },
        { t: "-- This is a comment.", c: false, p: 344,
          e: "Incorrect. -- is the comment marker of Ada and SQL, not of these languages (not in the textbook)." },
        { t: "<!-- This is a comment. -->", c: false, p: 344,
          e: "Incorrect. That is HTML comment syntax (not in the textbook)." }
      ]
    },

    // ---------------- 6.3 Procedural Units ----------------
    {
      id: "6-17",
      section: "6.3 Procedural Units",
      q: "Which of the following statements about functions, variables and parameters are true?",
      options: [
        { t: "A variable declared within a function is, as a general rule, a local variable that can be referenced only within that function.", c: true, p: 347,
          e: "Correct. This avoids confusion when independently written functions use the same variable names." },
        { t: "The portion of a program in which a variable can be referenced is called the scope of the variable.", c: true, p: 347,
          e: "Correct. A local variable's scope is the function in which it is declared; global variables are not so restricted." },
        { t: "Formal parameters are the generic terms used inside the function; actual parameters are the specific values supplied when it is called.", c: true, p: 348,
          e: "Correct. Formal parameters are slots into which actual parameters are plugged." },
        { t: "With header def PrintCheck(Payee, Amount):, the call PrintCheck(150, 'John Doe') associates Payee with 150.", c: true, p: 349,
          e: "Correct. Parameters are associated by position, so this call leads to erroneous results." },
        { t: "Actual parameters are matched with formal parameters by name rather than by position.", c: false, p: 349,
          e: "Incorrect. They are associated entry by entry: first actual with first formal, and so on." }
      ]
    },
    {
      id: "6-18",
      section: "6.3 Procedural Units",
      q: "Consider the C function below (Population is a global array). After the call ProjectPopulation(0.1); what is the value of Population[3]?",
      code: "void ProjectPopulation (float GrowthRate)\n{   int Year;\n    Population[0] = 100.0;\n    for (Year = 0; Year <= 10; Year++)\n        Population[Year+1] = Population[Year] + (Population[Year] * GrowthRate);\n}",
      options: [
        { t: "133.1", c: true, p: 349,
          e: "Correct. Each year multiplies by 1.1: 100 -> 110 -> 121 -> 133.1." },
        { t: "130.0", c: false, p: 349,
          e: "Incorrect. 130 assumes linear growth of 10 per year; the growth compounds on the previous year's value." },
        { t: "121.0", c: false, p: 349,
          e: "Incorrect. 121 is Population[2]." },
        { t: "146.41", c: false, p: 349,
          e: "Incorrect. 146.41 is Population[4]." },
        { t: "None of the above", c: false, p: 349,
          e: "Incorrect. 133.1 is listed." }
      ]
    },
    {
      id: "6-19",
      section: "6.3 Procedural Units",
      q: "Which of the following statements about parameter passing is **NOT** true?",
      options: [
        { t: "Passing by value gives the function a duplicate of the data of the actual parameter.", c: false, p: 350,
          e: "This is true (so not selected): alterations are made only to the duplicate." },
        { t: "Passing by value is inefficient when the parameters represent large blocks of data.", c: false, p: 350,
          e: "This is true (so not selected): the whole block must be copied." },
        { t: "Passing by reference gives the function the addresses of the actual parameters.", c: false, p: 350,
          e: "This is true (so not selected): the function gets direct access to the caller's data." },
        { t: "Passing by reference protects the caller's data from being altered by a poorly designed function.", c: true, p: 350,
          e: "NOT true, so select it. It is passing by VALUE that protects the caller's data; by reference lets the function modify it." },
        { t: "Passing by reference is appropriate for a function that sorts the caller's list.", c: false, p: 350,
          e: "This is true (so not selected): the purpose of calling such a function is to change the list." }
      ]
    },
    {
      id: "6-20",
      section: "6.3 Procedural Units",
      q: "Consider the following function and program segment, assuming the language uses the stated parameter-passing technique. Which of the following describe the output correctly?",
      code: "def Modify(Y):\n  Y = Y * 2 + 1\n  print(Y)\n\nX = 5\nModify(X)\nprint(X)",
      options: [
        { t: "Passed by value: prints 11, then 5", c: true, p: 350,
          e: "Correct. The function changes only its copy (Y = 11); X in the caller remains 5." },
        { t: "Passed by reference: prints 11, then 11", c: true, p: 350,
          e: "Correct. Y refers to X itself, so X becomes 5*2+1 = 11 and stays 11 after the function returns." },
        { t: "Passed by value: prints 11, then 11", c: false, p: 350,
          e: "Incorrect. By value, changes to Y are not reflected in X, so the second print shows 5." },
        { t: "Passed by reference: prints 5, then 11", c: false, p: 350,
          e: "Incorrect. Y is printed after the assignment, so the first output is 11." },
        { t: "Passed by reference: prints 11, then 5", c: false, p: 350,
          e: "Incorrect. By reference, the change to Y is made to X, so X is 11 afterward." }
      ]
    },
    {
      id: "6-21",
      section: "6.3 Procedural Units",
      q: "X is a global variable. (Pass by value-result: the function works on a copy, and the copy's final value is transferred back to the actual parameter when the function completes.) Which of the following outputs are correct?",
      code: "def Modify(Y):\n  Y = 9\n  print(X)\n  print(Y)\n\nX = 5\nModify(X)\nprint(X)",
      options: [
        { t: "Pass by value: 5, 9, 5", c: true, p: 383,
          e: "Correct. Y is a copy; X stays 5 throughout: print(X)=5, print(Y)=9, print(X)=5." },
        { t: "Pass by reference: 9, 9, 9", c: true, p: 383,
          e: "Correct. Y is another name for X, so Y = 9 sets X to 9 immediately; all three prints show 9." },
        { t: "Pass by value-result: 5, 9, 9", c: true, p: 383,
          e: "Correct. Inside the function X is still 5 (copy changed only); on return 9 is copied back into X, so the last print shows 9." },
        { t: "Pass by reference: 5, 9, 9", c: false, p: 383,
          e: "Incorrect. With reference passing, X already equals 9 when print(X) runs inside the function." },
        { t: "Pass by value: 5, 9, 9", c: false, p: 383,
          e: "Incorrect. With pass by value nothing is copied back, so X remains 5." }
      ]
    },
    {
      id: "6-22",
      section: "6.3 Procedural Units",
      q: "Which of the following statements about functions that return values are true?",
      options: [
        { t: "In Pascal, the term procedure refers to a subprogram that returns no value.", c: true, p: 351,
          e: "Correct. Pascal distinguishes procedures from functions." },
        { t: "C and Java use the keyword void to label functions or methods that return no value.", c: true, p: 351,
          e: "Correct. A fruitful function's header instead begins with the type of the returned value." },
        { t: "Calling a Python function that has no return statement causes a run-time error.", c: false, p: 351,
          e: "Incorrect. Such functions return the default value None." },
        { t: "A value returned by a function must be stored in a variable before it can be used.", c: false, p: 352,
          e: "Incorrect. It can be used immediately, e.g., if (LastJanSales < EstimatedSales(January)) ... never stores it." },
        { t: "In event-driven systems, functions are activated only by explicit calls from other program units.", c: false, p: 353,
          e: "Incorrect. In event-driven systems functions are activated by events (e.g., a button click), not by explicit calls." }
      ]
    },

    // ---------------- 6.4 Language Implementation ----------------
    {
      id: "6-23",
      section: "6.4 Language Implementation",
      q: "Which of the following statements about the translation process are true?",
      options: [
        { t: "The lexical analyzer recognizes the symbols 153 as a single token rather than as 1, 5 and 3.", c: true, p: 355,
          e: "Correct. Lexical analysis groups symbols into tokens and classifies them." },
        { t: "The lexical analyzer skips over comment statements.", c: true, p: 355,
          e: "Correct. Comments do not affect the object program." },
        { t: "As the parser recognizes declarative statements, it records the declared information in the symbol table.", c: true, p: 360,
          e: "Correct. The symbol table holds variable names with their data types and data structures." },
        { t: "The whole source program is lexically analyzed before parsing begins, and parsing finishes before code generation starts.", c: false, p: 361,
          e: "Incorrect. The three activities are intertwined: the parser requests tokens as needed and calls the code generator whenever a statement is recognized." },
        { t: "Code optimization is an important task of the code generator.", c: true, p: 361,
          e: "Correct. E.g., reusing values already in registers instead of reloading them from memory." }
      ]
    },
    {
      id: "6-24",
      section: "6.4 Language Implementation",
      q: "How many tokens does a lexical analyzer pass to the parser for the following line?",
      code: "Total = Price + 153 * Tax   /* sales total */",
      options: [
        { t: "7", c: true, p: 355,
          e: "Correct. Total, =, Price, +, 153, *, Tax -> 7 tokens; the comment is skipped." },
        { t: "8", c: false, p: 355,
          e: "Incorrect. 8 would count the comment as a token, but the lexical analyzer skips comments." },
        { t: "9", c: false, p: 355,
          e: "Incorrect. 9 would treat 1, 5, 3 as separate tokens; 153 is one numeric token." },
        { t: "4", c: false, p: 355,
          e: "Incorrect. Operators such as =, + and * are also tokens, not just words and numbers." },
        { t: "None of the above", c: false, p: 355,
          e: "Incorrect. 7 is listed." }
      ]
    },
    {
      id: "6-25",
      section: "6.4 Language Implementation",
      q: "Using the syntax diagrams of Figure 6.15 (Expression = Term, optionally followed by + or - and an Expression; Term = Factor, optionally followed by * or / and a Term; Factor = x, y or z), which of the following strings are valid Expressions?",
      options: [
        { t: "x + y * z", c: true, p: 358,
          e: "Correct. Term(x) + Expression(Term(y * z)); this is the parse tree of Figure 6.16." },
        { t: "x * y - z", c: true, p: 357,
          e: "Correct. Term(x * y) - Expression(Term(z))." },
        { t: "y / z / x", c: true, p: 357,
          e: "Correct. Term = Factor(y) / Term, where Term = Factor(z) / Term(Factor(x))." },
        { t: "x + * y", c: false, p: 357,
          e: "Incorrect. After + an Expression must start with a Term, i.e., a Factor (x, y or z), not *." },
        { t: "x * ( y + z )", c: false, p: 357,
          e: "Incorrect. The diagrams contain no parentheses; a Factor can only be x, y or z." }
      ]
    },
    {
      id: "6-26",
      section: "6.4 Language Implementation",
      q: "Consider the parse tree of the string x * y + x + z based on the syntax diagrams of Figure 6.15. Which of the following are true?",
      options: [
        { t: "The root of the tree is the nonterminal Expression.", c: true, p: 358,
          e: "Correct. A parse tree starts at the top with the nonterminal being recognized." },
        { t: "The tree contains exactly 3 Expression nodes.", c: true, p: 357,
          e: "Correct. Expression -> Term(x*y) + Expression; that Expression -> Term(x) + Expression; the last Expression -> Term(z)." },
        { t: "The tree contains exactly 4 Term nodes.", c: true, p: 357,
          e: "Correct. Term(x*y), its inner Term(y), Term(x), and Term(z)." },
        { t: "The tree contains exactly 4 Factor nodes.", c: true, p: 357,
          e: "Correct. One Factor for each of x, y, x, z." },
        { t: "The first + symbol is produced by the Term diagram.", c: false, p: 357,
          e: "Incorrect. + and - come from the Expression diagram; the Term diagram produces * and /." }
      ]
    },
    {
      id: "6-27",
      section: "6.4 Language Implementation",
      q: "Consider the following Python code (S1 and S2 are statements). Which of the following are true?",
      code: "if B1:\n  if B2:\n    S1\n  else:\n    S2",
      options: [
        { t: "If B1 is true and B2 is false, S2 is executed.", c: true, p: 360,
          e: "Correct. The else is indented to pair with the inner if B2." },
        { t: "If B1 is false, S2 is executed.", c: false, p: 360,
          e: "Incorrect. With this indentation nothing is executed when B1 is false; S2 would run only if the else were aligned with if B1." },
        { t: "If B1 and B2 are both true, both S1 and S2 are executed.", c: false, p: 360,
          e: "Incorrect. Only S1 is executed." },
        { t: "If B1 is false and B2 is true, S1 is executed.", c: false, p: 360,
          e: "Incorrect. The inner if is never reached when B1 is false." },
        { t: "Written on one line as if B1: if B2: S1 else: S2, the rule of Figure 6.14 allows two distinct parse trees.", c: true, p: 358,
          e: "Correct. That makes the grammar ambiguous; Python removes the ambiguity through indentation." }
      ]
    },
    {
      id: "6-28",
      section: "6.4 Language Implementation",
      q: "Consider the following Java statements. Which of the following are true?",
      code: "int a = 7;\ndouble b = a / 2;\ndouble c = a / 2.0;\nint d = (int) 3.9;",
      options: [
        { t: "b receives 3.0", c: true, p: 361,
          e: "Correct. a / 2 is integer division = 3; the int result is then promoted (coerced) to the double 3.0." },
        { t: "c receives 3.5", c: true, p: 361,
          e: "Correct. a is promoted to double (a type promotion, allowed by Java), so 7.0 / 2.0 = 3.5." },
        { t: "d receives 3, through an explicit type cast", c: true, p: 361,
          e: "Correct. (int) is an explicit type cast; converting 3.9 to int truncates it to 3." },
        { t: "The statement int e = 3.9; is accepted, with 3.9 implicitly coerced to 4.", c: false, p: 361,
          e: "Incorrect. Java only allows implicit coercion that is a promotion; a narrowing conversion that may alter the value is reported as an error." },
        { t: "A strongly typed language requires all activities in a program to involve data of agreeable types.", c: true, p: 360,
          e: "Correct. That is the definition of strongly typed; many designers frown on coercion." }
      ]
    },
    {
      id: "6-29",
      section: "6.4 Language Implementation",
      q: "Which of the following statements about implementing and developing programs are true?",
      options: [
        { t: "Java source programs are typically translated into bytecode, a 'universal machine language'.", c: true, p: 355,
          e: "Correct. Bytecode can be transferred over the Internet and executed efficiently on other machines." },
        { t: "C# programs are typically translated into .NET Common Intermediate Language.", c: true, p: 355,
          e: "Correct. This is Microsoft's counterpart to Java bytecode." },
        { t: "Just-in-time compilation translates such intermediate code quickly just before it is executed.", c: true, p: 355,
          e: "Correct. Otherwise the intermediate code may be executed by an interpreter." },
        { t: "An integrated software development package (editor, translator, debugging tools) is classified as application software.", c: true, p: 362,
          e: "Correct. In the classification of Section 3.2 it is application software." },
        { t: "A linker combines separately translated object programs (and library routines) into a single executable program.", c: true, p: 361,
          e: "Correct (not in the textbook). The linker produces a load module, which a loader places in memory for execution." }
      ]
    },

    // ---------------- 6.5 Object-Oriented Programming ----------------
    {
      id: "6-30",
      section: "6.5 Object-Oriented Programming",
      q: "Which of the following statements about classes and objects are true?",
      options: [
        { t: "A class is a template from which objects are constructed.", c: true, p: 366,
          e: "Correct. One class can be used to create numerous objects." },
        { t: "An object is referred to as an instance of the class from which it was constructed.", c: true, p: 366,
          e: "Correct. E.g., Laser1, Laser2, Laser3 hold instances of LaserClass." },
        { t: "A variable that resides within an object, such as RemainingPower, is called an instance variable.", c: true, p: 365,
          e: "Correct. Each object has its own instance variables." },
        { t: "The functions within an object are called methods (member functions in C++).", c: true, p: 365,
          e: "Correct. Methods describe how an object responds to messages." },
        { t: "The statement Laser1.fire(); sends a message to the object assigned to Laser1.", c: true, p: 366,
          e: "Correct. Activating an object's method is called sending a message; it is essentially a function call." }
      ]
    },
    {
      id: "6-31",
      section: "6.5 Object-Oriented Programming",
      q: "What is printed by the following Java code?",
      code: "class Counter\n{ private int count;\n  public Counter(int start) { count = start; }\n  public void inc() { count = count + 2; }\n  public int get() { return count; }\n}\n\n// in main:\nCounter a = new Counter(5);\nCounter b = new Counter(1);\na.inc(); b.inc(); a.inc();\nSystem.out.println(a.get() + b.get());",
      options: [
        { t: "12", c: true, p: 368,
          e: "Correct. The constructor initializes each object separately: a: 5 -> 7 -> 9; b: 1 -> 3; 9 + 3 = 12." },
        { t: "6", c: false, p: 368,
          e: "Incorrect. 6 = 5 + 1 ignores the three calls to inc()." },
        { t: "9", c: false, p: 368,
          e: "Incorrect. 9 is only a.get(); b.get() = 3 must be added." },
        { t: "14", c: false, p: 365,
          e: "Incorrect. 14 assumes a and b share one count (set to 1, then +6 = 7, printed twice); each instance has its own instance variable." },
        { t: "None of the above", c: false, p: 368,
          e: "Incorrect. 12 is listed." }
      ]
    },
    {
      id: "6-32",
      section: "6.5 Object-Oriented Programming",
      q: "Which of the following statements about inheritance, polymorphism and encapsulation are true?",
      options: [
        { t: "In Java, class RechargeableLaser extends LaserClass {...} makes RechargeableLaser inherit the features of LaserClass.", c: true, p: 369,
          e: "Correct. The new class contains LaserClass's features plus those in its braces (e.g., recharge)." },
        { t: "C++ and C# programmers replace the word extends with a colon.", c: true, p: 369,
          e: "Correct. E.g., class RechargeableLaser : LaserClass." },
        { t: "Polymorphism is the customized interpretation of a message, e.g., each shape object draws itself differently in response to 'draw yourself'.", c: true, p: 369,
          e: "Correct. The message is said to be polymorphic." },
        { t: "Encapsulation refers to restricting access to an object's internal properties.", c: true, p: 369,
          e: "Correct. Encapsulated features are private; features accessible from outside are public." },
        { t: "A private instance variable can be modified directly by any program unit that holds a reference to the object.", c: false, p: 370,
          e: "Incorrect. Only the object itself may access private features; outside access is reported as an error at translation time." }
      ]
    },
    {
      id: "6-33",
      section: "6.5 Object-Oriented Programming",
      q: "Consider the following Python program. Which of the following are true?",
      code: "class Shape:\n    def area(self): return 0\n    def describe(self): return self.area() * 2\n\nclass Square(Shape):\n    def __init__(self, s): self.s = s\n    def area(self): return self.s * self.s\n\nclass Circle(Shape):\n    def __init__(self, r): self.r = r\n\ntotal = 0\nfor sh in [Square(3), Circle(1), Square(2)]:\n    total = total + sh.describe()\nprint(total)",
      options: [
        { t: "The program prints 26.", c: true, p: 369,
          e: "Correct. Square(3): 9*2 = 18; Circle(1): inherited area() = 0 -> 0; Square(2): 4*2 = 8; 18 + 0 + 8 = 26." },
        { t: "Square and Circle both inherit the method describe() from Shape.", c: true, p: 368,
          e: "Correct. Neither subclass defines describe(), so they inherit it." },
        { t: "The call self.area() inside describe() is polymorphic: its meaning depends on the object receiving it.", c: true, p: 369,
          e: "Correct. A Square uses its own area(); a Circle uses Shape's area()." },
        { t: "Circle(1).describe() returns 0.", c: true, p: 368,
          e: "Correct. Circle does not override area(), so it inherits Shape.area(), which returns 0." },
        { t: "The program prints 18.", c: false, p: 369,
          e: "Incorrect. 18 is only the contribution of Square(3); Square(2) adds 8 more." }
      ]
    },

    // ---------------- 6.6 Programming Concurrent Activities ----------------
    {
      id: "6-34",
      section: "6.6 Programming Concurrent Activities",
      q: "Which of the following statements about programming concurrent activities are true?",
      options: [
        { t: "True parallel processing requires multiple CPU cores, one to execute each activation.", c: true, p: 371,
          e: "Correct. With a single CPU only the illusion of parallelism is obtained by time sharing." },
        { t: "A data item augmented with the ability to control access to itself is called a monitor.", c: true, p: 373,
          e: "Correct. Access control is concentrated at one point instead of being dispersed among many program units." },
        { t: "An activation is called a thread in Ada and a task in Java.", c: false, p: 372,
          e: "Incorrect. It is reversed: a task in Ada and a thread in Java." },
        { t: "After spawning a new thread, the requesting program unit waits until that thread terminates.", c: false, p: 372,
          e: "Incorrect. That is a traditional function call; when a thread is spawned, both units execute simultaneously." },
        { t: "The best way to guarantee mutual exclusion is to make every thread that accesses shared data responsible for blocking the others.", c: false, p: 373,
          e: "Incorrect. The textbook notes this distributes the responsibility, so one mistake can corrupt the whole system; a monitor is argued to be better." }
      ]
    },
    {
      id: "6-35",
      section: "6.6 Programming Concurrent Activities",
      q: "Two threads run concurrently and each executes X = X + 3 on a shared variable X (initially 10). Each update reads X, adds 3, and writes the result back. Without mutually exclusive access, which final values of X are possible?",
      options: [
        { t: "16", c: true, p: 373,
          e: "Possible. If one thread completes its read-add-write before the other reads, X = 10 + 3 + 3 = 16." },
        { t: "13", c: true, p: 373,
          e: "Possible. If both threads read 10 before either writes, both write 13; the result is incremented by only 3 instead of 6." },
        { t: "19", c: false, p: 373,
          e: "Not possible. Only two increments of 3 exist; the maximum is 16." },
        { t: "10", c: false, p: 373,
          e: "Not possible. Every interleaving ends with at least one write of 13 or 16." },
        { t: "6", c: false, p: 373,
          e: "Not possible. The threads only add, never subtract." }
      ]
    },

    // ---------------- 6.7 Declarative Programming ----------------
    {
      id: "6-36",
      section: "6.7 Declarative Programming",
      q: "Which of the following statements about logical deduction and Prolog are true?",
      options: [
        { t: "Resolution is one of the inference rules for deriving a consequence from a collection of statements.", c: true, p: 374,
          e: "Correct. E.g., 'Kermit is on stage or sick' and 'Kermit is not on stage' resolve to 'Kermit is sick'." },
        { t: "Resolution can be applied only to statements in clause form, i.e., components connected by OR.", c: true, p: 375,
          e: "Correct. Any first-order predicate logic statement can be expressed in clause form." },
        { t: "The statement P -> Q is already in clause form.", c: false, p: 375,
          e: "Incorrect. P -> Q is not in clause form; it is equivalent to the clause Q OR ¬P." },
        { t: "Unification is the process of assigning values to variables (e.g., X = home) so that resolution can be performed.", c: true, p: 377,
          e: "Correct. It lets general statements be applied to specific cases." },
        { t: "In Prolog, constants begin with lowercase letters and variables begin with uppercase letters.", c: true, p: 378,
          e: "Correct. So bill is a constant (literal) while Bill is a variable." }
      ]
    },
    {
      id: "6-37",
      section: "6.7 Declarative Programming",
      q: "What is the resolvent of the clauses (P OR ¬Q OR R) and (Q OR S)?",
      options: [
        { t: "P OR R OR S", c: true, p: 375,
          e: "Correct. Q and ¬Q are complementary and are removed; the remaining components are combined with OR." },
        { t: "P OR R", c: false, p: 375,
          e: "Incorrect. S from the second clause must remain in the resolvent." },
        { t: "P OR Q OR R OR S", c: false, p: 375,
          e: "Incorrect. The complementary pair Q / ¬Q is eliminated, so Q does not appear." },
        { t: "The empty clause", c: false, p: 376,
          e: "Incorrect. The empty clause results only from resolving P with ¬P (nothing left)." },
        { t: "The clauses cannot be resolved.", c: false, p: 375,
          e: "Incorrect. They contain the complementary components ¬Q and Q." }
      ]
    },
    {
      id: "6-38",
      section: "6.7 Declarative Programming",
      q: "Which of the following collections of statements are inconsistent (i.e., repeated resolution can produce the empty clause)?",
      options: [
        { t: "P OR Q,  R OR ¬Q,  ¬R,  ¬P", c: true, p: 376,
          e: "Inconsistent (Figure 6.25): (P OR Q)+(R OR ¬Q) -> P OR R; with ¬R -> P; with ¬P -> empty clause." },
        { t: "P OR Q OR R,  ¬R OR Q,  R OR ¬P,  ¬Q", c: true, p: 380,
          e: "Inconsistent: ¬Q forces R false (from ¬R OR Q), then P false (from R OR ¬P), so P OR Q OR R cannot hold." },
        { t: "¬R,  T OR R,  P OR ¬Q,  Q OR ¬T,  R OR ¬P", c: true, p: 385,
          e: "Inconsistent: ¬R gives T, then Q, then P, then R, contradicting ¬R." },
        { t: "P OR Q,  ¬P", c: false, p: 376,
          e: "Consistent: P false and Q true satisfies both; resolution yields Q, not the empty clause." },
        { t: "P OR ¬Q,  Q OR ¬P", c: false, p: 376,
          e: "Consistent: P = Q = true (or both false) satisfies both; they only resolve to tautologies." }
      ]
    },
    {
      id: "6-39",
      section: "6.7 Declarative Programming",
      q: "Which of the statements R, S, T, U, V are logical consequences of the collection (¬R OR T OR S), (¬S OR V), (¬V OR R), (U OR ¬S), (T OR U), (S OR V)?",
      options: [
        { t: "R", c: true, p: 380,
          e: "Consequence. Resolving (S OR V) with (¬S OR V) gives V; V with (¬V OR R) gives R." },
        { t: "S", c: false, p: 380,
          e: "Not a consequence: S = false, V = true, R = true, T = true, U = false satisfies every statement." },
        { t: "T", c: false, p: 380,
          e: "Not a consequence: S = true, V = true, R = true, U = true, T = false satisfies every statement." },
        { t: "U", c: false, p: 380,
          e: "Not a consequence: S = false, V = true, R = true, T = true, U = false satisfies every statement." },
        { t: "V", c: true, p: 380,
          e: "Consequence. (S OR V) and (¬S OR V) resolve to V." }
      ]
    },
    {
      id: "6-40",
      section: "6.7 Declarative Programming",
      q: "Based on the Prolog program below, which of the following can Prolog conclude that alice likes?",
      code: "likes(alice, sports).\nlikes(alice, music).\nlikes(carol, music).\nlikes(david, X) :- likes(X, sports).\nlikes(alice, X) :- likes(david, X).",
      options: [
        { t: "sports", c: true, p: 385,
          e: "Yes. It is a fact: likes(alice, sports)." },
        { t: "music", c: true, p: 385,
          e: "Yes. It is a fact: likes(alice, music)." },
        { t: "alice", c: true, p: 385,
          e: "Yes. alice likes sports, so likes(david, alice) by rule 1; then likes(alice, alice) by rule 2 (Alice likes whatever David likes)." },
        { t: "david", c: false, p: 385,
          e: "No. That would need likes(david, david), i.e., david likes sports, which cannot be derived." },
        { t: "carol", c: false, p: 385,
          e: "No. That would need likes(david, carol), i.e., carol likes sports, which is not stated or derivable." }
      ]
    }
  ]
});
