/*
 * Foundations Ch 1 — Introduction
 */
QuizBank.register({
  id: "f1",
  title: "Foundations Ch 1 — Introduction",
  pdfOffset: 1,
  questions: [
    {
      id: "F1-01",
      section: "1.1 Turing Model",
      q: "Which of the following statements about the Turing model are true?",
      options: [
        { t: "Alan Turing first described a universal computational device in 1937.", c: true, p: 2, e: "The idea of a universal computational device was given by Turing in 1937." },
        { t: "The output data depends on both the input data and the program.", c: true, p: 2, e: "In the Turing model the output is determined by the combination of input data and program." },
        { t: "With the same program, different input data can produce different outputs.", c: true, p: 3, e: "E.g. the same sort program applied to different lists gives different sorted lists." },
        { t: "Turing proposed the model mainly as an engineering blueprint for building ENIAC.", c: false, p: 2, e: "Turing gave a mathematical description and was more interested in the philosophical definition of computation than in building a machine." },
        { t: "If both the program and the input data stay the same, the output should be the same.", c: true, p: 4, e: "Same program + same input data gives the same result every time." }
      ]
    },
    {
      id: "F1-02",
      section: "1.1 Turing Model",
      q: "A computer is defined simply as a data processor (a black box that accepts input data and produces output data). Which of the following statements about this model are true?",
      options: [
        { t: "It is too general: a pocket calculator also fits the definition.", c: true, p: 2, e: "The book notes that under this model a pocket calculator is also a computer." },
        { t: "It does not specify the type of processing or how many types are possible.", c: true, p: 2, e: "It is unclear how many sets of operations a machine based on this model can perform." },
        { t: "It can represent a specific-purpose machine, such as a controller for a building's temperature.", c: true, p: 2, e: "A single-purpose computing machine (temperature or fuel-usage control) fits this model." },
        { t: "It adds the program as an extra element besides input data.", c: false, p: 2, e: "Adding the program is exactly what the Turing (programmable data processor) model does." },
        { t: "It is the same as the von Neumann model with four subsystems.", c: false, p: 4, e: "The von Neumann model divides hardware into memory, ALU, control unit and I/O; the black-box model has no such structure." }
      ]
    },
    {
      id: "F1-03",
      section: "1.1 Turing Model",
      q: "In a programmable data processor, the same input data 14, 6, 8, 12 is processed by different programs. Which of the following program/output pairs are correct?",
      options: [
        { t: "Sort (ascending) → 6, 8, 12, 14", c: true, p: 3, e: "Sorting 14, 6, 8, 12 in ascending order gives 6, 8, 12, 14." },
        { t: "Add → 40", c: true, p: 3, e: "14 + 6 + 8 + 12 = 40." },
        { t: "Find smallest → 8", c: false, p: 3, e: "The smallest of 14, 6, 8, 12 is 6, not 8." },
        { t: "Find largest → 14", c: true, p: 3, e: "The largest value is 14 (find-largest is not in the textbook but works the same way)." },
        { t: "Average → 9", c: false, p: 3, e: "40 / 4 = 10, not 9 (average program not in the textbook)." }
      ]
    },
    {
      id: "F1-04",
      section: "1.1 Turing Model",
      q: "Which of the following statements about the universal Turing machine are **NOT** true?",
      options: [
        { t: "It can do any computation if the appropriate program is provided.", c: false, p: 4, e: "True statement (so not selected): this is the book's definition of a universal Turing machine." },
        { t: "It was the first description of a modern computer.", c: false, p: 4, e: "True statement (so not selected)." },
        { t: "A very powerful modern computer can compute things that a universal Turing machine cannot.", c: true, p: 4, e: "NOT true, so selected: a very powerful computer and a universal Turing machine can compute the same things." },
        { t: "To make it compute, we need only provide the data and the program.", c: false, p: 4, e: "True statement (so not selected): the program describes how to do the computation." },
        { t: "It has a fixed built-in program and cannot be given a different one.", c: true, p: 4, e: "NOT true, so selected: its universality comes precisely from accepting any appropriate program." }
      ]
    },
    {
      id: "F1-05",
      section: "1.2 Von Neumann Model",
      q: "Which of the following belong to the four subsystems of a computer in the von Neumann model?",
      options: [
        { t: "Memory", c: true, p: 4, e: "Memory is one of the four subsystems." },
        { t: "Arithmetic logic unit (ALU)", c: true, p: 4, e: "The ALU is one of the four subsystems." },
        { t: "Control unit", c: true, p: 4, e: "The control unit is one of the four subsystems." },
        { t: "Input/output", c: true, p: 4, e: "Input/output is one of the four subsystems." },
        { t: "All of the above", c: true, p: 4, e: "All four listed items (memory, ALU, control unit, I/O) are exactly the four subsystems." }
      ]
    },
    {
      id: "F1-06",
      section: "1.2 Von Neumann Model",
      q: "Which of the following statements about the von Neumann subsystems are true?",
      options: [
        { t: "Memory is where programs and data are stored during processing.", c: true, p: 5, e: "Memory is the storage area for both programs and data." },
        { t: "The ALU performs arithmetic and logical operations on data.", c: true, p: 5, e: "Calculation and logical operations take place in the ALU." },
        { t: "The control unit controls the operations of memory, the ALU and the I/O subsystem.", c: true, p: 5, e: "That is the control unit's role." },
        { t: "A disk that stores results of processing is acting as an output device.", c: true, p: 5, e: "Writing results to disk = output; reading from disk = input." },
        { t: "The input subsystem accepts both input data and the program from outside the computer.", c: true, p: 5, e: "Input brings in data and the program; output sends results to the outside world." }
      ]
    },
    {
      id: "F1-07",
      section: "1.2 Von Neumann Model",
      q: "Under the broad definition used in the von Neumann model, which of the following belong to the input/output subsystem?",
      options: [
        { t: "Magnetic disk storing data and programs", c: true, p: 5, e: "Secondary storage such as disk is included in the I/O subsystem." },
        { t: "Magnetic tape", c: true, p: 5, e: "Tape is secondary storage, which is part of the I/O subsystem." },
        { t: "Keyboard", c: true, p: 5, e: "A keyboard accepts data from outside the computer: input (example not in the textbook)." },
        { t: "Arithmetic logic unit", c: false, p: 5, e: "The ALU is a separate subsystem." },
        { t: "Main memory", c: false, p: 5, e: "Memory is a separate subsystem, not part of I/O." }
      ]
    },
    {
      id: "F1-08",
      section: "1.2 Von Neumann Model",
      q: "Which of the following follow from the stored-program concept of the von Neumann model?",
      options: [
        { t: "Programs and data must have the same format (binary patterns) in memory.", c: true, p: 5, e: "Because both are stored in memory, they are both stored as sequences of 0s and 1s." },
        { t: "A new task needs only a new program instead of rewiring the machine.", c: true, p: 10, e: "That was the advantage von Neumann's proposal brought over externally programmed machines." },
        { t: "The memory holds both a program and its corresponding data.", c: true, p: 5, e: "Modern memory hosts both program and data." },
        { t: "Programs are implemented by setting switches or changing the wiring.", c: false, p: 5, e: "That describes early computers, where only data was stored in memory." },
        { t: "Program memory and data memory must be physically separate.", c: false, p: 5, e: "That is the Harvard architecture (not in the textbook); von Neumann stores both in the same memory." }
      ]
    },
    {
      id: "F1-09",
      section: "1.2 Von Neumann Model",
      q: "Which of the following statements about instruction execution in the von Neumann model are **NOT** true?",
      options: [
        { t: "The control unit fetches an instruction from memory, decodes it, then executes it.", c: false, p: 6, e: "True statement (so not selected)." },
        { t: "A program is made of a finite number of instructions.", c: false, p: 6, e: "True statement (so not selected)." },
        { t: "A jump instruction means the instructions are no longer executed sequentially.", c: true, p: 6, e: "NOT true, so selected: jumping to a previous or following instruction does not mean execution is not sequential." },
        { t: "Sequential execution was the initial requirement of a von Neumann computer.", c: false, p: 6, e: "True statement (so not selected)." },
        { t: "Today's computers must execute instructions strictly in the order they are written.", c: true, p: 6, e: "NOT true, so selected: today's computers execute programs in the most efficient order." }
      ]
    },
    {
      id: "F1-10",
      section: "1.2 Von Neumann Model",
      q: "In the von Neumann model, in which order does the control unit handle each instruction?",
      options: [
        { t: "Fetch → decode → execute", c: true, p: 6, e: "The control unit fetches one instruction from memory, decodes it, then executes it." },
        { t: "Decode → fetch → execute", c: false, p: 6, e: "An instruction cannot be decoded before it is fetched." },
        { t: "Execute → fetch → decode", c: false, p: 6, e: "Execution comes last." },
        { t: "Fetch → execute → decode", c: false, p: 6, e: "Decoding must come before execution." },
        { t: "None of the above", c: false, p: 6, e: "Option (a) is correct." }
      ]
    },
    {
      id: "F1-11",
      section: "1.3 Computer Components",
      q: "A computer can be thought of as being made up of three components. Which of the following is/are **NOT** one of these three components?",
      options: [
        { t: "Computer hardware", c: false, p: 6, e: "Hardware is one of the three components (so not selected)." },
        { t: "Data", c: false, p: 6, e: "Data is one of the three components (so not selected)." },
        { t: "Computer software", c: false, p: 6, e: "Software is one of the three components (so not selected)." },
        { t: "Computer network", c: true, p: 6, e: "Selected: networks are not one of the three components (hardware, data, software)." },
        { t: "Human operator", c: true, p: 6, e: "Selected: the operator is not one of the three components." }
      ]
    },
    {
      id: "F1-12",
      section: "1.3 Computer Components",
      q: "Which of the following statements about data in a computer is **NOT** true?",
      options: [
        { t: "The von Neumann model does not define how data must be stored.", c: false, p: 6, e: "True statement (so not selected)." },
        { t: "An electronic computer stores data as the presence or absence of an electrical signal.", c: false, p: 6, e: "True statement (so not selected): this gives two states." },
        { t: "Modern computers store decimal digits directly in ten-state memory cells.", c: true, p: 6, e: "NOT true, so selected: decimal data must be changed to a two-state (0/1) system before storage." },
        { t: "Text, images, audio and video must be converted to binary patterns before being stored.", c: false, p: 6, e: "True statement (so not selected)." },
        { t: "Data is organized into small units, which are organized into larger units.", c: false, p: 7, e: "True statement (so not selected): this is the field of data organization." }
      ]
    },
    {
      id: "F1-13",
      section: "1.3 Computer Components",
      q: "A decimal digit can take one of ten states (0–9). What is the minimum number of two-state cells (bits) needed to store one decimal digit?",
      options: [
        { t: "2", c: false, p: 6, e: "2 bits give 2² = 4 patterns < 10." },
        { t: "3", c: false, p: 6, e: "3 bits give 2³ = 8 patterns < 10." },
        { t: "4", c: true, p: 6, e: "4 bits give 2⁴ = 16 ≥ 10 patterns, and 3 bits are not enough; ⌈log₂10⌉ = 4." },
        { t: "5", c: false, p: 6, e: "5 bits work but are not the minimum." },
        { t: "10", c: false, p: 6, e: "One bit per digit value is wasteful; 4 bits suffice." }
      ]
    },
    {
      id: "F1-14",
      section: "1.3 Computer Components",
      q: "How many different binary patterns can be stored in a group of 8 two-state cells?",
      options: [
        { t: "8", c: false, p: 6, e: "8 is the number of cells, not the number of patterns." },
        { t: "16", c: false, p: 6, e: "16 = 2⁴, the count for 4 cells." },
        { t: "256", c: true, p: 6, e: "Each cell has 2 states: 2⁸ = 256 patterns." },
        { t: "2⁸", c: true, p: 6, e: "2⁸ = 256, the same answer written as a power." },
        { t: "255", c: false, p: 6, e: "255 is the largest unsigned value (11111111), but there are 256 patterns including 00000000." }
      ]
    },
    {
      id: "F1-15",
      section: "1.3 Computer Components",
      q: "Consider the following program (inputs two numbers, adds them, outputs the result). Which of the following statements are true?",
      code: "1. Input the first number into memory.\n2. Input the second number into memory.\n3. Add the two numbers and store the result in memory.\n4. Output the result.",
      options: [
        { t: "Steps 1 and 2 use the input subsystem and memory.", c: true, p: 5, e: "Data comes in through the input subsystem and is stored in memory." },
        { t: "Step 3 uses the ALU.", c: true, p: 5, e: "Addition is an arithmetic operation performed in the ALU." },
        { t: "Step 4 uses the output subsystem.", c: true, p: 5, e: "The output subsystem sends the result to the outside world." },
        { t: "The control unit is involved only in step 3.", c: false, p: 6, e: "The control unit fetches, decodes and executes every instruction and controls all subsystems." },
        { t: "The program consists of four individual instructions.", c: true, p: 8, e: "It is a sequence of four instructions." }
      ]
    },
    {
      id: "F1-16",
      section: "1.3 Computer Components",
      q: "Which of the following statements about algorithms and computer languages are true?",
      options: [
        { t: "An algorithm is a step-by-step solution to a problem.", c: true, p: 8, e: "The programmer first solves the problem step by step, then maps the steps to instructions." },
        { t: "At the beginning of the computer age, machine language was the only computer language.", c: true, p: 8, e: "Correct: programmers wrote instructions as binary patterns." },
        { t: "Symbols were introduced to represent binary patterns because long binary programs were tedious.", c: true, p: 8, e: "This gave birth to the concept of computer languages." },
        { t: "A computer language has more symbols and words than a natural language such as English.", c: false, p: 8, e: "A computer language has a more limited number of symbols and words." },
        { t: "A program must be composed of instructions mainly for the sake of reusability.", c: true, p: 8, e: "A defined set of instructions can be combined into any number of programs." }
      ]
    },
    {
      id: "F1-17",
      section: "1.3 Computer Components",
      q: "Which of the following statements about computer software are true?",
      options: [
        { t: "Software engineering was not defined in the von Neumann model.", c: true, p: 9, e: "The book states software engineering was something the von Neumann model did not define." },
        { t: "Software engineering concerns the design and writing of structured programs.", c: true, p: 9, e: "Programs must follow strict rules and principles, collectively called software engineering." },
        { t: "The operating system emerged because some instructions are common to almost all programs.", c: true, p: 9, e: "E.g. instructions for where to receive/send data; writing them once is more efficient." },
        { t: "An operating system originally acted as a manager that facilitates a program's access to the computer's components.", c: true, p: 9, e: "Today operating systems do much more." },
        { t: "Early computers used the concept of a program even though they did not store it in memory.", c: true, p: 7, e: "They were programmed by changing wiring or switches before data processing began." }
      ]
    },
    {
      id: "F1-18",
      section: "1.4 History",
      q: "Babbage's Analytical Engine had four components. Which of the following correspondences to modern (von Neumann) subsystems are correct?",
      options: [
        { t: "Mill → ALU", c: true, p: 9, e: "The mill corresponds to the arithmetic logic unit." },
        { t: "Store → memory", c: true, p: 9, e: "The store corresponds to memory." },
        { t: "Operator → control unit", c: true, p: 9, e: "The operator corresponds to the control unit." },
        { t: "Output → input/output", c: true, p: 9, e: "The output corresponds to the I/O subsystem." },
        { t: "Store → control unit", c: false, p: 9, e: "The store is memory; the operator is the control unit." }
      ]
    },
    {
      id: "F1-19",
      section: "1.4 History",
      q: "Which of the following statements about the mechanical machines (before 1930) is **NOT** true?",
      options: [
        { t: "Pascal's Pascaline (17th century) performed addition and subtraction.", c: false, p: 9, e: "True statement (so not selected)." },
        { t: "The Leibnitz Wheel could also multiply and divide.", c: false, p: 9, e: "True statement (so not selected)." },
        { t: "The Jacquard loom used punched cards, like a stored program, to control the warp threads.", c: false, p: 9, e: "True statement (so not selected): it was the first machine using the idea of storage and programming." },
        { t: "The Difference Engine (1823) was invented by Herman Hollerith.", c: true, p: 9, e: "NOT true, so selected: Charles Babbage invented the Difference Engine." },
        { t: "Hollerith's 1890 machine could read, tally and sort data stored on punched cards.", c: false, p: 9, e: "True statement (so not selected): built at the US Census Bureau." }
      ]
    },
    {
      id: "F1-20",
      section: "1.4 History",
      q: "Which of the following computers stored the program in memory (i.e., were based on von Neumann's ideas)?",
      options: [
        { t: "ABC (Atanasoff–Berry Computer)", c: false, p: 10, e: "Programmed externally; a special-purpose machine for systems of linear equations." },
        { t: "ENIAC", c: false, p: 10, e: "First general-purpose totally electronic computer, but programmed externally with wires/switches." },
        { t: "Colossus", c: false, p: 10, e: "Built to break the Enigma code; programmed externally." },
        { t: "EDVAC", c: true, p: 10, e: "The first computer based on von Neumann's ideas (1950, University of Pennsylvania)." },
        { t: "EDSAC", c: true, p: 10, e: "A similar stored-program computer built by Maurice Wilkes at Cambridge." }
      ]
    },
    {
      id: "F1-21",
      section: "1.4 History",
      q: "Which of the following computer generations are correctly matched with a characteristic?",
      options: [
        { t: "First generation — vacuum tubes; emergence of commercial computers", c: true, p: 10, e: "Roughly 1950–1959; bulky, affordable only to big organizations." },
        { t: "Second generation — transistors; FORTRAN and COBOL", c: true, p: 11, e: "Roughly 1959–1965; high-level languages separated programming from computer operation." },
        { t: "Third generation — integrated circuits; minicomputers", c: true, p: 11, e: "Roughly 1965–1975; software packages also appeared." },
        { t: "Fourth generation — microcomputers; computer networks", c: true, p: 11, e: "Roughly 1975–1985; whole subsystems fit on a single circuit board." },
        { t: "Fifth generation — laptops, CD-ROM/DVD, multimedia, virtual reality", c: true, p: 11, e: "Open-ended generation starting in 1985." }
      ]
    },
    {
      id: "F1-22",
      section: "1.4 History",
      q: "Which of the following appeared in the third computer generation (roughly 1965–1975)?",
      options: [
        { t: "Integrated circuits", c: true, p: 11, e: "Transistors, wiring and other components on a single chip." },
        { t: "Minicomputers", c: true, p: 11, e: "Minicomputers appeared on the market in this generation." },
        { t: "Software packages and the birth of the software industry", c: true, p: 11, e: "Canned programs (e.g. for accounting) could be bought instead of written." },
        { t: "The Altair 8800", c: false, p: 11, e: "Became available in 1975: fourth generation." },
        { t: "Emergence of computer networks", c: false, p: 11, e: "Fourth generation." }
      ]
    },
    {
      id: "F1-23",
      section: "1.4 History",
      q: "Which of the following statements about computer generations are **NOT** true?",
      options: [
        { t: "Each new generation changed the von Neumann model itself.", c: true, p: 10, e: "NOT true, so selected: each generation saw major changes in hardware or software, but not in the model." },
        { t: "Computers built after 1950 more or less follow the von Neumann model.", c: false, p: 10, e: "True statement (so not selected)." },
        { t: "Second-generation computers used transistors instead of vacuum tubes.", c: false, p: 11, e: "True statement (so not selected)." },
        { t: "First-generation computers were affordable only by big organizations.", c: false, p: 10, e: "True statement (so not selected)." },
        { t: "The fifth generation ended in 1995.", c: true, p: 11, e: "NOT true, so selected: the fifth generation is open-ended, starting in 1985." }
      ]
    },
    {
      id: "F1-24",
      section: "1.5 Social and Ethical Issues",
      q: "Which of the following are classified as **ethical** issues (rather than social issues) created by computers?",
      options: [
        { t: "Privacy", c: true, p: 12, e: "Ethical issue: making electronic communication private is costly." },
        { t: "Copyright", c: true, p: 12, e: "Ethical issue: who owns data? (electronic copyright)." },
        { t: "Computer crime", c: true, p: 12, e: "Ethical issue: hacking, viruses." },
        { t: "Digital divide", c: false, p: 12, e: "Social issue: it covers both dependency and social justice." },
        { t: "Dependency", c: false, p: 11, e: "Social issue." }
      ]
    },
    {
      id: "F1-25",
      section: "1.6 Computer Science as a Discipline",
      q: "Computer science areas can be divided into systems areas and applications areas. Which of the following belong to the **systems** areas?",
      options: [
        { t: "Computer architecture", c: true, p: 13, e: "Systems area: directly related to creating hardware/software." },
        { t: "Computer networking", c: true, p: 13, e: "Systems area." },
        { t: "Operating systems", c: true, p: 13, e: "Systems area." },
        { t: "Programming languages", c: true, p: 13, e: "Systems area (as are algorithms, security and software engineering)." },
        { t: "Databases", c: false, p: 13, e: "Applications area (related to the use of computers), like artificial intelligence." }
      ]
    }
  ]
});
