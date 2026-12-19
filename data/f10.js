/*
 * Foundations Ch 10 — Programming Languages
 */
QuizBank.register({
  id: "f10",
  title: "Foundations Ch 10 — Programming Languages",
  pdfOffset: 238,
  questions: [
    {
      id: "F10-01",
      section: "10.1 Evolution",
      q: "Which of the following statements about machine language are true?",
      options: [
        { t: "It is the only language understood directly by the computer hardware.", c: true, p: 248, e: "The hardware is made of two-state switches, so it understands only streams of 0s and 1s." },
        { t: "It is machine-dependent: computers with different hardware have different machine languages.", c: true, p: 248, e: "This is the first drawback of machine language given in the book." },
        { t: "The machine-language era is called the first generation of programming languages.", c: true, p: 249, e: "The book refers to the machine-language era as the first generation." },
        { t: "Machine-language programs are easy to debug because every bit is visible.", c: false, p: 249, e: "Writing machine language is tedious and it is very difficult to find errors." },
        { t: "A machine-language program can run unchanged on any CPU.", c: false, p: 248, e: "It is not portable; each computer has its own machine language." }
      ]
    },
    {
      id: "F10-02",
      section: "10.1 Evolution",
      q: "Which of the following statements about assembly languages are true?",
      options: [
        { t: "They replace binary codes for instructions and addresses with symbols (mnemonics).", c: true, p: 249, e: "Mnemonics such as LOAD, STORE, ADDI replace binary op-codes and addresses." },
        { t: "They were first known as symbolic languages.", c: true, p: 249, e: "Because they used symbols, they were first called symbolic languages." },
        { t: "A program called an assembler translates them into machine language.", c: true, p: 249, e: "The assembler translates assembly code into machine code." },
        { t: "They free the programmer from having to concentrate on the hardware.", c: false, p: 249, e: "Assembly still required programmers to concentrate on the hardware; each machine instruction had to be coded individually." },
        { t: "Like high-level languages, they must be converted to machine language before execution.", c: true, p: 250, e: "High-level languages share this characteristic with symbolic languages: both must be converted to machine language." }
      ]
    },
    {
      id: "F10-03",
      section: "10.1 Evolution",
      q: "A hypothetical computer uses 16-bit machine instructions written in hexadecimal. Which of the following hexadecimal-to-binary conversions are correct?",
      options: [
        { t: "(1FEF)16 = 0001 1111 1110 1111", c: true, p: 248, e: "1 = 0001, F = 1111, E = 1110, F = 1111." },
        { t: "(3201)16 = 0011 0010 0001 0000", c: false, p: 248, e: "The digits 0 and 1 are swapped: 3 2 0 1 = 0011 0010 0000 0001." },
        { t: "(240F)16 = 0010 0100 1111 0000", c: false, p: 248, e: "Each hex digit maps in order: 2 4 0 F = 0010 0100 0000 1111." },
        { t: "(2FFF)16 = 0010 1111 1111 1111", c: true, p: 248, e: "2 = 0010 followed by three F = 1111 groups." },
        { t: "(1141)16 = 0001 0001 0100 0100", c: false, p: 248, e: "The last digit 1 = 0001, so (1141)16 = 0001 0001 0100 0001." }
      ]
    },
    {
      id: "F10-04",
      section: "10.1 Evolution",
      q: "Which of the following statements about high-level languages are true?",
      options: [
        { t: "They are portable to many different computers.", c: true, p: 249, e: "Portability is a key benefit of high-level languages." },
        { t: "They let the programmer concentrate on the application rather than on the computer's organization.", c: true, p: 249, e: "They change the focus from the computer to the problem being solved." },
        { t: "They must be converted to machine language by compilation or interpretation.", c: true, p: 250, e: "Translation to machine language is required before running." },
        { t: "They relieve the programmer from the details of assembly language.", c: true, p: 249, e: "The book says they are designed to relieve the programmer from assembly-language details." },
        { t: "BASIC, COBOL, Pascal, Ada, C, C++ and Java are examples.", c: true, p: 250, e: "All of these are listed as notable high-level languages." }
      ]
    },
    {
      id: "F10-05",
      section: "10.2 Translation",
      q: "Which of the following statements about compilation and interpretation are true?",
      options: [
        { t: "The program written in a high-level language is called the source program.", c: true, p: 250, e: "Source program = high-level code." },
        { t: "The translated program in machine language is called the object program.", c: true, p: 250, e: "Object program = translated machine code." },
        { t: "A compiler normally translates the whole source program before it is executed.", c: true, p: 251, e: "Compilation translates the whole source code before executing it." },
        { t: "An interpreter translates and executes the source program one line at a time.", c: true, p: 251, e: "Interpretation translates each line and executes it." },
        { t: "Both compilation and interpretation follow the same translation process (lexical, syntax, semantic analysis and code generation).", c: true, p: 251, e: "Figure 10.1 shows the common translation process used by both methods." }
      ]
    },
    {
      id: "F10-06",
      section: "10.2 Translation",
      q: "Which of the following statements about the first approach to interpretation (used by languages such as BASIC and APL) are true?",
      options: [
        { t: "Each line is translated into the machine language of the computer and executed immediately.", c: true, p: 251, e: "That is the definition of the first approach." },
        { t: "If an error occurs, a message is displayed and the rest of the process is aborted.", c: true, p: 251, e: "On an error the process stops; the program must be corrected." },
        { t: "After an error is corrected, execution resumes from the line where the error occurred.", c: false, p: 251, e: "The program must be interpreted and executed again from the beginning." },
        { t: "It was considered faster than compilation, so most languages adopted it.", c: false, p: 251, e: "It was considered slow, which is why most languages use compilation instead." },
        { t: "The source is first compiled into bytecode for a virtual machine.", c: false, p: 251, e: "That describes the second (Java) approach, not the first." }
      ]
    },
    {
      id: "F10-07",
      section: "10.2 Translation",
      q: "Which of the following statements about Java's translation (the second approach to interpretation) are true?",
      options: [
        { t: "A Java source program is first compiled to create Java bytecode.", c: true, p: 251, e: "Translation is done in two steps: compilation to bytecode, then interpretation (or compilation) of the bytecode." },
        { t: "Bytecode is the object code of a specific real processor such as x86.", c: false, p: 251, e: "Bytecode looks like machine code but is not object code for any specific computer." },
        { t: "Bytecode is object code for a virtual machine, the Java Virtual Machine (JVM).", c: true, p: 251, e: "The JVM is the virtual machine whose 'machine language' is bytecode." },
        { t: "A computer that runs the bytecode must also have the Java compiler installed.", c: false, p: 251, e: "It needs only a JVM emulator, not the Java compiler." },
        { t: "The two-step design aims to make Java portable to any computer.", c: true, p: 251, e: "Portability is the reason for the compile-to-bytecode approach." }
      ]
    },
    {
      id: "F10-08",
      section: "10.2 Translation",
      q: "Which of the following gives the correct order of the stages in the source-code translation process?",
      options: [
        { t: "Lexical analyzer → syntax analyzer → semantic analyzer → code generator", c: true, p: 251, e: "Figure 10.1: source file → lexical → syntax → semantic → code generator → object file." },
        { t: "Syntax analyzer → lexical analyzer → semantic analyzer → code generator", c: false, p: 251, e: "Tokens must exist before parsing, so the lexical analyzer comes first." },
        { t: "Lexical analyzer → semantic analyzer → syntax analyzer → code generator", c: false, p: 252, e: "The semantic analyzer checks the sentences created by the syntax analyzer, so syntax comes first." },
        { t: "Code generator → lexical analyzer → syntax analyzer → semantic analyzer", c: false, p: 252, e: "Code generation is the final stage." },
        { t: "Lexical analyzer → syntax analyzer → code generator → semantic analyzer", c: false, p: 252, e: "Code is generated only after the semantic analyzer produces unambiguous instructions." }
      ]
    },
    {
      id: "F10-09",
      section: "10.2 Translation",
      q: "Which of the following input → output pairings for the translation stages are correct?",
      options: [
        { t: "Lexical analyzer: symbols → tokens", c: true, p: 251, e: "It reads the source symbol by symbol and creates a list of tokens." },
        { t: "Syntax analyzer: tokens → instructions", c: true, p: 252, e: "The parser groups tokens into instructions (statements)." },
        { t: "Semantic analyzer: instructions → codable (unambiguous) instructions", c: true, p: 252, e: "It checks the instructions for ambiguity." },
        { t: "Code generator: codable instructions → machine code", c: true, p: 252, e: "Each instruction becomes a set of machine-language instructions." },
        { t: "The source file enters the lexical analyzer and the object file leaves the code generator.", c: true, p: 251, e: "Figure 10.1 begins with the source file and ends with the object file." }
      ]
    },
    {
      id: "F10-10",
      section: "10.2 Translation",
      q: "Which of the following statements about the stages of translation are true?",
      options: [
        { t: "Grouping the symbols w, h, i, l, e into the token while is done by the lexical analyzer.", c: true, p: 251, e: "This is the book's example of the lexical analyzer." },
        { t: "Building the assignment statement x = 0 from the tokens x, =, 0 is done by the syntax analyzer.", c: true, p: 252, e: "The syntax analyzer (parser) finds instructions in a set of tokens." },
        { t: "Because computer languages are normally unambiguous, the semantic analysis stage is often omitted or minimal.", c: true, p: 252, e: "The book says this stage is either omitted or its duty is minimal." },
        { t: "The semantic analyzer is the stage that groups characters into tokens.", c: false, p: 252, e: "Grouping characters into tokens is the lexical analyzer's job." },
        { t: "The code generator is the stage that checks whether tokens form a legal statement.", c: false, p: 252, e: "Checking statement structure is the syntax analyzer's job; the code generator produces machine instructions." }
      ]
    },
    {
      id: "F10-11",
      section: "10.2 Translation",
      q: "Every symbol in the C statement below forms a legal token, but a closing parenthesis is missing. Which stage of translation detects this error?",
      code: "y = (a + b;",
      options: [
        { t: "Lexical analyzer", c: false, p: 251, e: "y, =, (, a, +, b, ; are all valid tokens, so the lexical analyzer finds no error." },
        { t: "Syntax analyzer (parser)", c: true, p: 252, e: "The parser cannot build a valid instruction from these tokens because the parentheses do not match." },
        { t: "Semantic analyzer", c: false, p: 252, e: "It checks the meaning of sentences already built by the parser; this sentence cannot be built." },
        { t: "Code generator", c: false, p: 252, e: "It only converts unambiguous instructions into machine code." },
        { t: "None of the above", c: false, p: 252, e: "The syntax analyzer detects it." }
      ]
    },
    {
      id: "F10-12",
      section: "10.3 Programming Paradigms",
      q: "Which of the following languages are object-oriented (according to the textbook's classification)?",
      options: [
        { t: "Smalltalk", c: true, p: 252, e: "Listed under object-oriented in Figure 10.2." },
        { t: "C#", c: true, p: 252, e: "Listed under object-oriented in Figure 10.2; it uses classes like C++ and Java." },
        { t: "Java", c: true, p: 258, e: "Java is a totally class-oriented language." },
        { t: "Pascal", c: false, p: 255, e: "Pascal is a procedural (imperative) language." },
        { t: "Visual Basic", c: true, p: 252, e: "Listed under object-oriented in Figure 10.2 (unlike plain BASIC, which is procedural)." }
      ]
    },
    {
      id: "F10-13",
      section: "10.3 Programming Paradigms",
      q: "Which of the following languages are procedural (imperative) languages according to the textbook?",
      options: [
        { t: "FORTRAN", c: true, p: 254, e: "FORTRAN, the first high-level language, is procedural." },
        { t: "COBOL", c: true, p: 255, e: "COBOL is a procedural language designed for business." },
        { t: "Prolog", c: false, p: 260, e: "Prolog is declarative (logic programming)." },
        { t: "Scheme", c: false, p: 259, e: "Scheme is functional." },
        { t: "C#", c: false, p: 256, e: "C# is object-oriented." }
      ]
    },
    {
      id: "F10-14",
      section: "10.3 Programming Paradigms",
      q: "Which of the following language–paradigm pairs are correct?",
      options: [
        { t: "LISP — functional", c: true, p: 259, e: "LISP is a functional list-processing language." },
        { t: "Prolog — declarative", c: true, p: 260, e: "Prolog is a well-known declarative (logic) language." },
        { t: "Scheme — functional", c: true, p: 259, e: "Scheme is the MIT standard dialect of LISP." },
        { t: "BASIC — procedural", c: true, p: 252, e: "BASIC appears under procedural in Figure 10.2." },
        { t: "C++ — object-oriented", c: true, p: 258, e: "C++ is an object-oriented extension of C." }
      ]
    },
    {
      id: "F10-15",
      section: "10.3 Programming Paradigms",
      q: "Which of the following statements about the procedural (imperative) paradigm are true?",
      options: [
        { t: "A program is an active agent that manipulates passive objects (data items).", c: true, p: 253, e: "This is the book's description of the procedural paradigm." },
        { t: "The object (e.g. a file) and the procedure (e.g. print) are completely separate entities.", c: true, p: 253, e: "The procedure is a separate entity that the program only triggers." },
        { t: "The expression A + B can be viewed as a shortcut for the procedure call add(A, B).", c: true, p: 254, e: "Even operators are calls to procedures already written by the language designer." },
        { t: "A procedural program consists of object creation, a set of procedure calls, and code for each procedure.", c: true, p: 254, e: "These are the three components in Figure 10.4." },
        { t: "Procedures belong to the territory of the object they act on.", c: false, p: 256, e: "That describes methods in the object-oriented paradigm; procedural procedures are independent entities." }
      ]
    },
    {
      id: "F10-16",
      section: "10.3 Programming Paradigms",
      q: "According to the textbook, three principles were used in the design of C++. Which of the following is/are **NOT** among them?",
      options: [
        { t: "Encapsulation", c: false, p: 258, e: "Encapsulation is one of the three principles, so it is not an answer." },
        { t: "Inheritance", c: false, p: 258, e: "Inheritance is one of the three principles, so it is not an answer." },
        { t: "Polymorphism", c: false, p: 258, e: "Polymorphism is one of the three principles, so it is not an answer." },
        { t: "Modularity", c: true, p: 258, e: "NOT one of the three principles (the book credits modular programming to the functional paradigm instead) — select it." },
        { t: "Multithreading", c: true, p: 258, e: "NOT a C++ principle; the book says C++ allows only single threading, while Java supports multithreading — select it." }
      ]
    },
    {
      id: "F10-17",
      section: "10.3 Programming Paradigms",
      q: "Which of the following statements about the object-oriented paradigm are true?",
      options: [
        { t: "It deals with active objects instead of passive objects.", c: true, p: 256, e: "Objects contain the actions to be performed on them." },
        { t: "The procedures packed with an object are called methods.", c: true, p: 256, e: "In the OO paradigm, procedures are called methods." },
        { t: "Each object holds its own private copy of the method code, never shared with other objects.", c: false, p: 256, e: "Methods are shared by all objects of the same type and by objects inherited from them." },
        { t: "Polymorphism lets several operations with the same name do different things in related classes.", c: true, p: 257, e: "E.g. area in Rectangles and area in Circles, both inherited from GeometricalShapes." },
        { t: "Inheritance means a class hides all of its data from every other class.", c: false, p: 257, e: "Inheritance means a more specific class inherits characteristics of a general class and adds new ones." }
      ]
    },
    {
      id: "F10-18",
      section: "10.3 Programming Paradigms",
      q: "Which of the following statements about C++ and Java are true?",
      options: [
        { t: "C++ was developed by Bjarne Stroustrup at Bell Laboratories as an improvement of C.", c: true, p: 258, e: "C++ is an object-oriented extension of C." },
        { t: "Java removed some C++ features, such as multiple inheritance, to make the language more robust.", c: true, p: 258, e: "Stated directly in the book." },
        { t: "In C++ every data item must belong to a class.", c: false, p: 258, e: "That is true of Java; in C++ one can solve a problem without ever defining a class." },
        { t: "According to the textbook, Java allows only single threading while C++ supports multithreading.", c: false, p: 258, e: "Reversed: C++ allows only single threading; Java supports multithreading." },
        { t: "Java was developed by Dennis Ritchie at Bell Laboratories.", c: false, p: 258, e: "Java was developed at Sun Microsystems; Ritchie developed C." }
      ]
    },
    {
      id: "F10-19",
      section: "10.3 Programming Paradigms",
      q: "In Scheme, car extracts the first element of a list and cdr returns the list without its first element. For the list L = (4 9 1 6 3 8), which of the following results are correct?",
      options: [
        { t: "(car L) → 4", c: true, p: 259, e: "car returns the first element, 4." },
        { t: "(cdr L) → 4 9 1 6 3", c: false, p: 259, e: "cdr removes the first element: 9 1 6 3 8." },
        { t: "(car (cdr L)) → 9", c: true, p: 260, e: "cdr gives 9 1 6 3 8; car of that is 9." },
        { t: "(car (cdr (cdr L))) → 6", c: false, p: 260, e: "cdr twice gives 1 6 3 8; car gives 1 (the third element)." },
        { t: "(cdr (cdr L)) → 9 1 6 3 8", c: false, p: 260, e: "Two cdrs remove two elements: 1 6 3 8." }
      ]
    },
    {
      id: "F10-20",
      section: "10.3 Programming Paradigms",
      q: "Which of the following statements about the functional paradigm are true?",
      options: [
        { t: "A program is considered a mathematical function that maps a list of inputs to a list of outputs.", c: true, p: 258, e: "The function is a black box from inputs to outputs." },
        { t: "The language predefines primitive (atomic) functions and lets programmers combine them into new functions.", c: true, p: 259, e: "E.g. third = first(rest(rest(list)))." },
        { t: "It encourages modular programming.", c: true, p: 259, e: "One of the two advantages over procedural languages listed by the book." },
        { t: "In LISP, everything is considered a list.", c: true, p: 259, e: "LISP (LISt Programming) is a list-processing language." },
        { t: "Scheme, developed at MIT, became the de facto standard version of LISP.", c: true, p: 259, e: "Scheme addressed LISP's lack of standardization." }
      ]
    },
    {
      id: "F10-21",
      section: "10.3 Programming Paradigms",
      q: "Which of the following statements about the declarative (logic) paradigm are true?",
      options: [
        { t: "It uses the principle of logical reasoning (deduction) to answer queries.", c: true, p: 260, e: "New facts are deduced from given facts using rules." },
        { t: "It is based on formal logic, later developed into first-order predicate calculus.", c: true, p: 260, e: "Stated in Section 10.3.4." },
        { t: "A Prolog program is made up of facts and rules.", c: true, p: 260, e: "E.g. human(John), mortal(human); the query ?-mortal(John) answers yes." },
        { t: "It is widely used for general-purpose system programming such as operating systems.", c: false, p: 260, e: "Programs are domain-specific, so declarative programming is limited to fields such as AI." },
        { t: "Programs tend to be domain-specific because collecting all the facts into one program makes it huge.", c: true, p: 260, e: "This is the problem the book associates with declarative languages." }
      ]
    },
    {
      id: "F10-22",
      section: "10.3 Programming Paradigms",
      q: "A logic program uses the rule \"If (A is B) and (B is C), then (A is C)\" with the facts below. Which of the following new facts can be deduced?",
      code: "Fact 1: Rex is a dog\nFact 2: A dog is a mammal\nFact 3: A mammal is an animal",
      options: [
        { t: "Rex is a mammal", c: true, p: 260, e: "Facts 1 and 2: A = Rex, B = dog, C = mammal." },
        { t: "Rex is an animal", c: true, p: 260, e: "Apply the rule again: Rex is a mammal (deduced) and a mammal is an animal." },
        { t: "A dog is an animal", c: true, p: 260, e: "Facts 2 and 3: A = dog, B = mammal, C = animal." },
        { t: "An animal is a dog", c: false, p: 260, e: "The rule works only in one direction; it cannot reverse 'is' relations." },
        { t: "A mammal is a dog", c: false, p: 260, e: "No combination of the facts with the rule gives this." }
      ]
    },
    {
      id: "F10-23",
      section: "10.4 Common Concepts",
      q: "Which of the following are composite data types according to the textbook?",
      options: [
        { t: "Integer", c: false, p: 261, e: "Integer is a simple (atomic) type." },
        { t: "Array", c: true, p: 261, e: "An array is a set of elements, each of the same type." },
        { t: "Boolean", c: false, p: 261, e: "Boolean is a simple type with only two values, true and false." },
        { t: "Record", c: true, p: 261, e: "A record is a set of elements that may be of different types." },
        { t: "Character", c: false, p: 261, e: "Character is a simple type (a symbol in ASCII or Unicode)." }
      ]
    },
    {
      id: "F10-24",
      section: "10.4 Common Concepts",
      q: "Which of the following are literals in the C code below?",
      code: "const float rate = 1.08;\nint count = 12;\nchar grade = 'A';\ntotal = count * 5 + rate;\nname = \"Anne\";",
      options: [
        { t: "12", c: true, p: 262, e: "An integer literal: a predetermined value written in the program." },
        { t: "rate", c: false, p: 263, e: "rate is the name of a constant, not a literal." },
        { t: "'A'", c: true, p: 262, e: "A character literal, enclosed in single quotes." },
        { t: "count", c: false, p: 262, e: "count is a variable (a name for a memory location)." },
        { t: "\"Anne\"", c: true, p: 262, e: "A string literal, enclosed in double quotes." }
      ]
    },
    {
      id: "F10-25",
      section: "10.4 Common Concepts",
      q: "Which of the following statements about identifiers, constants and input/output are true?",
      options: [
        { t: "Identifiers let us name data instead of using memory addresses directly.", c: true, p: 261, e: "The compiler keeps track of where named data is physically located." },
        { t: "Unlike a variable, a constant has no type.", c: false, p: 263, e: "A constant, like a variable, has a type that must be defined when it is declared." },
        { t: "In C, scanf(\"%d\", &num); reads a decimal integer from the keyboard and stores it in num.", c: true, p: 263, e: "%d tells the program to expect a decimal integer." },
        { t: "Using a literal such as 1.08 for a tax rate is good practice even if the rate may change next year.", c: false, p: 263, e: "A named constant should be used so only one line changes." },
        { t: "The value of a constant can be updated later with an assignment statement.", c: false, p: 263, e: "A constant's value cannot be changed after it has been defined." }
      ]
    },
    {
      id: "F10-26",
      section: "10.4 Common Concepts",
      q: "Assume C integer arithmetic. Which of the following expression values are correct?",
      options: [
        { t: "2 * 5 + 3 evaluates to 13", c: true, p: 264, e: "Multiplication first: 10 + 3 = 13 (the book's own example)." },
        { t: "17 / 5 evaluates to 3", c: true, p: 264, e: "For integers, / gives the quotient: 17 = 5·3 + 2." },
        { t: "17 % 5 evaluates to 2", c: true, p: 264, e: "% gives the remainder: 17 − 15 = 2." },
        { t: "2 + 3 * 4 evaluates to 20", c: false, p: 264, e: "* has higher precedence than +: 2 + 12 = 14." },
        { t: "-7 / 2 evaluates to -4", c: false, p: 264, e: "C truncates integer division toward zero, so -7 / 2 = -3 (Python's -7 // 2 would give -4). (Rounding rule not in the textbook.)" }
      ]
    },
    {
      id: "F10-27",
      section: "10.4 Common Concepts",
      q: "Given int Num1 = 4, Num2 = 12; in C, which of the following expressions are true?",
      options: [
        { t: "(Num1 < 5) && (Num2 > 10)", c: true, p: 265, e: "4 < 5 is true and 12 > 10 is true; true && true = true." },
        { t: "!(Num1 < Num2)", c: false, p: 265, e: "4 < 12 is true, so its negation is false." },
        { t: "(Num1 >= 5) || (Num2 != 12)", c: false, p: 265, e: "4 >= 5 is false and 12 != 12 is false; false || false = false." },
        { t: "Num1 * 3 == Num2", c: true, p: 264, e: "4 * 3 = 12, which equals Num2." },
        { t: "(Num1 % 3 == 1) && (Num2 / 5 > 2)", c: false, p: 264, e: "4 % 3 = 1 (true), but 12 / 5 = 2 and 2 > 2 is false; true && false = false." }
      ]
    },
    {
      id: "F10-28",
      section: "10.4 Common Concepts",
      q: "Which of the following operator–category pairs (as used in C, C++ and Java) are correct?",
      options: [
        { t: "% — arithmetic operator", c: true, p: 264, e: "Division whose result is the remainder (Table 10.3)." },
        { t: "!= — relational operator", c: true, p: 264, e: "Not equal to (Table 10.4)." },
        { t: "|| — logical operator", c: true, p: 265, e: "Or (Table 10.5)." },
        { t: "= — relational operator", c: false, p: 265, e: "= is assignment in C, C++ and Java; equality is ==." },
        { t: "++ — arithmetic operator", c: true, p: 264, e: "Increment is listed among the arithmetic operators in Table 10.3." }
      ]
    },
    {
      id: "F10-29",
      section: "10.4 Common Concepts",
      q: "What is the output of the following C program fragment?",
      code: "int a = 7, b = 3;\na++;\nb--;\nint q = a / b;\nint r = a % b;\nprintf(\"%d %d\", q, r);",
      options: [
        { t: "4 0", c: true, p: 264, e: "a++ → 8, b-- → 2; 8 / 2 = 4, 8 % 2 = 0." },
        { t: "2 1", c: false, p: 264, e: "That is 7 / 3 and 7 % 3, ignoring the increment and decrement." },
        { t: "3 1", c: false, p: 264, e: "Wrong: after a++ and b--, a = 8 and b = 2." },
        { t: "2 2", c: false, p: 264, e: "That is 8 / 3 and 8 % 3: it forgets b--." },
        { t: "None of the above", c: false, p: 264, e: "The output is 4 0." }
      ]
    },
    {
      id: "F10-30",
      section: "10.4 Common Concepts",
      q: "Which of the following statements about assignment, compound and control statements are true?",
      options: [
        { t: "C, C++ and Java use the symbol = for assignment.", c: true, p: 265, e: "Stated in the section on assignment statements." },
        { t: "Ada and Pascal use := for assignment.", c: true, p: 265, e: "Stated in the section on assignment statements." },
        { t: "A compound statement (block) is zero or more statements enclosed in braces, treated as a single unit.", c: true, p: 265, e: "E.g. { x = 1; y = 20; }." },
        { t: "Structured programming strongly encourages the use of go to statements.", c: false, p: 265, e: "It discourages go to and recommends sequence, selection and repetition." },
        { t: "Multi-way selection is done with the switch (or case) statement.", c: true, p: 266, e: "Two-way selection uses if-else; multi-way uses switch/case." }
      ]
    },
    {
      id: "F10-31",
      section: "10.4 Common Concepts",
      q: "How many times is statement executed in each C fragment below? Which of the following counts are correct?",
      code: "/* (1) */ A = 3;\nwhile (A < 10) { statement; A = A + 3; }\n\n/* (2) */ A = 10;\nwhile (A < 5) { statement; A = A + 1; }\n\n/* (3) */ A = 10;\ndo { statement; A = A + 1; } while (A < 5);\n\n/* (4) */\nfor (int i = 2; i < 15; i++) { statement; i = i + 2; }",
      options: [
        { t: "(1) executes it 3 times", c: true, p: 267, e: "A = 3, 6, 9 pass the test; A = 12 fails: 3 times." },
        { t: "(2) executes it 0 times", c: true, p: 267, e: "while is a pretest loop; 10 < 5 is false at once." },
        { t: "(3) executes it 0 times", c: false, p: 267, e: "do-while is a post-test loop, so the body runs once before 11 < 5 fails: 1 time." },
        { t: "(4) executes it 5 times", c: true, p: 267, e: "i = 2, 5, 8, 11, 14 enter the body (each pass adds 2 then i++ adds 1); i = 17 fails: 5 times." },
        { t: "(4) executes it 13 times", c: false, p: 267, e: "13 would ignore the i = i + 2 inside the body; the correct count is 5." }
      ]
    },
    {
      id: "F10-32",
      section: "10.4 Common Concepts",
      q: "Which of the following statements about the loop statements of C, C++ and Java are true?",
      options: [
        { t: "The while loop is a pretest, event-controlled loop.", c: true, p: 267, e: "It tests first and runs until an event makes the test false." },
        { t: "The for loop is a pretest, counter-controlled loop.", c: true, p: 267, e: "A counter is initialized and incremented/decremented each iteration." },
        { t: "The do-while loop is a post-test, event-controlled loop.", c: true, p: 267, e: "It does one iteration and then tests the expression." },
        { t: "The body of a do-while loop is always executed at least once.", c: true, p: 267, e: "Because the test comes after the first iteration." },
        { t: "All three loop statements can be simulated using the while loop.", c: true, p: 266, e: "Stated with Figure 10.10." }
      ]
    },
    {
      id: "F10-33",
      section: "10.4 Common Concepts",
      q: "What is the output of the following C++ program?",
      code: "void swap1(int a, int b)  { int t = a; a = b; b = t; }\nvoid swap2(int &a, int &b) { int t = a; a = b; b = t; }\n\nint main() {\n  int x = 5, y = 7;\n  swap1(x, y);\n  cout << x << \" \" << y << \" \";\n  swap2(x, y);\n  cout << x << \" \" << y;\n}",
      options: [
        { t: "5 7 7 5", c: true, p: 270, e: "swap1 uses pass by value, so x and y are unchanged (5 7); swap2 uses pass by reference, so they are exchanged (7 5)." },
        { t: "7 5 7 5", c: false, p: 269, e: "Pass by value cannot change the caller's variables, so the first pair stays 5 7." },
        { t: "5 7 5 7", c: false, p: 270, e: "Pass by reference shares the caller's variables, so swap2 does exchange them." },
        { t: "7 5 5 7", c: false, p: 270, e: "This reverses the roles of the two functions." },
        { t: "None of the above", c: false, p: 270, e: "The output is 5 7 7 5." }
      ]
    },
    {
      id: "F10-34",
      section: "10.4 Common Concepts",
      q: "Consider the following C++ program, where a is passed by value and b by reference. Which of the following statements are true?",
      code: "void f(int a, int &b) {\n  a = a + 10;\n  b = b + a;\n}\n\nint main() {\n  int x = 1, y = 2;\n  f(x, y);\n  f(y, x);\n  cout << x << \" \" << y;\n}",
      options: [
        { t: "After the first call f(x, y), y is 13.", c: true, p: 270, e: "a = 1 + 10 = 11; b refers to y: y = 2 + 11 = 13." },
        { t: "After the first call f(x, y), x is 11.", c: false, p: 269, e: "x is passed by value; only the copy a becomes 11, x stays 1." },
        { t: "The final output is 24 13.", c: true, p: 270, e: "Second call f(y, x): a = 13 + 10 = 23; b refers to x: x = 1 + 23 = 24; y stays 13." },
        { t: "The final output is 1 13.", c: false, p: 270, e: "In the second call x is passed by reference, so it changes to 24." },
        { t: "The final output is 24 23.", c: false, p: 269, e: "In the second call y is passed by value; 23 is only the local copy a." }
      ]
    },
    {
      id: "F10-35",
      section: "10.4 Common Concepts",
      q: "Which of the following statements about subprograms is **NOT** true?",
      options: [
        { t: "Parameters in the main program are actual parameters; those in the subprogram are formal parameters.", c: false, p: 268, e: "True statement, so not an answer." },
        { t: "In pass by value, communication is one-way, from the main program to the subprogram.", c: false, p: 268, e: "True statement, so not an answer." },
        { t: "With pass by value, the main program may pass a literal, e.g. print(5).", c: false, p: 269, e: "True (Example 10.2), so not an answer." },
        { t: "In pass by reference, the main program and the subprogram share the same memory location.", c: false, p: 270, e: "True: 'a box with two doors', so not an answer." },
        { t: "Local variables of a subprogram keep their values from one call to the next.", c: true, p: 268, e: "NOT true — select it: local variables are created on each call and destroyed when control returns." }
      ]
    },
    {
      id: "F10-36",
      section: "10.4 Common Concepts",
      q: "In which of the following situations should the parameter(s) named be passed **by reference**?",
      options: [
        { t: "cube(A) receives the value of A and returns A³ as its return value.", c: false, p: 271, e: "The subprogram only needs A's value; the result comes back as a returned value, so pass A by value." },
        { t: "A subprogram reads a value for A from the keyboard and must give it back to the main program through A.", c: true, p: 270, e: "The subprogram must change the caller's variable, so pass A by reference." },
        { t: "A subprogram only displays the value of A on the monitor.", c: false, p: 268, e: "Only the value is needed (like print(X) in Example 10.1): pass by value." },
        { t: "swap(A, B) must exchange the caller's two variables.", c: true, p: 270, e: "Pass by value does not work for swap (Figure 10.13); pass by reference does (Figure 10.14)." },
        { t: "calculate(A, B, S, P) receives A and B and stores their sum in S and product in P (the parameters S and P).", c: true, p: 270, e: "S and P carry results back to the main program, so they are passed by reference (A and B by value)." }
      ]
    }
  ]
});
