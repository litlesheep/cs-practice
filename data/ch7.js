/*
 * Chapter 7 — Software Engineering
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch7",
  title: "Chapter 7 — Software Engineering",
  pdfOffset: 387, // 課本頁碼 388 = PDF 第 1 頁
  questions: [
    // ---------------- 7.1 The Software Engineering Discipline ----------------
    {
      id: "7-01",
      section: "7.1 The Software Engineering Discipline",
      q: "Which of the following are distinctions between software engineering and traditional engineering fields pointed out in the textbook?",
      options: [
        { t: "Software has historically lacked generic, prefabricated (off-the-shelf) components.", c: true, p: 390,
          e: "Correct. Earlier software components were domain specific, so complex systems were historically built from scratch." },
        { t: "Software engineering lacks quantitative metrics for measuring software properties.", c: true, p: 391,
          e: "Correct. Measuring properties such as complexity or quality of software quantitatively remains difficult." },
        { t: "Mean time between failures is less applicable because software does not wear out.", c: true, p: 391,
          e: "Correct. MTBF measures how a device endures wear; software does not wear out." },
        { t: "Software engineering rests on an established science (like physics) in the same way as electrical engineering.", c: false, p: 391,
          e: "Incorrect. Mechanical and electrical engineering are founded on physics, whereas software engineering is still searching for its roots." },
        { t: "Large software systems are normally developed by a single person, so team issues do not arise.", c: false, p: 390,
          e: "Incorrect. Large systems require the efforts of more than one person over an extended period, so personnel and project management matter." }
      ]
    },
    {
      id: "7-02",
      section: "7.1 The Software Engineering Discipline",
      q: "Which of the following belong to the computerized tools of computer-aided software engineering (CASE)?",
      options: [
        { t: "Project planning systems for cost estimation, scheduling and personnel allocation", c: true, p: 392,
          e: "Correct. Project planning systems are listed among the CASE tools." },
        { t: "Documentation tools for writing and organizing documentation", c: true, p: 392,
          e: "Correct. Documentation tools are CASE tools." },
        { t: "Prototyping and simulation systems", c: true, p: 392,
          e: "Correct. They assist in the development of prototypes." },
        { t: "Interface design systems for developing GUIs", c: true, p: 392,
          e: "Correct. Interface design systems are listed among CASE tools." },
        { t: "Integrated development environments (IDEs) combining editors, compilers and debuggers", c: true, p: 392,
          e: "Correct. IDEs combine software development tools into a single integrated package; smartphone IDEs even include simulators." }
      ]
    },
    {
      id: "7-03",
      section: "7.1 The Software Engineering Discipline",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "IDEs for smartphone applications often provide simulators that show how the software would perform on a phone.", c: false, p: 392,
          e: "This statement is true, so it is not an answer." },
        { t: "Practitioners search for underlying theories, while theoreticians develop techniques for immediate application.", c: true, p: 391,
          e: "NOT true (so select it): the roles are reversed. Practitioners develop techniques for immediate application; theoreticians search for underlying principles." },
        { t: "Software errors have contributed to disasters such as the loss of space probes and radiation overdoses.", c: false, p: 391,
          e: "This statement is true (examples in Section 7.1), so it is not an answer." },
        { t: "Generic word processors, spreadsheets and email systems adopted by software engineers can serve as CASE tools.", c: false, p: 392,
          e: "This statement is true: some CASE tools are little more than such generic software, so it is not an answer." },
        { t: "Collaboration on a large project increases the size and complexity of each individual programmer's task.", c: true, p: 393,
          e: "NOT true (so select it): collaboration can reduce the complexity of each individual's tasks, although it requires different skills." }
      ]
    },

    // ---------------- 7.2 The Software Life Cycle ----------------
    {
      id: "7-04",
      section: "7.2 The Software Life Cycle",
      q: "Which of the following statements about the software life cycle are true?",
      options: [
        { t: "Once developed, software enters a cycle of being used and maintained for the rest of its life.", c: true, p: 394,
          e: "Correct. Figure 7.1: Development, then a Use/Maintenance cycle." },
        { t: "Software maintenance tends to consist of correcting or updating rather than repairing wear.", c: true, p: 394,
          e: "Correct. For other products maintenance is a repair process; for software it is correcting or updating." },
        { t: "Most software engineering research focuses on the maintenance stage of the life cycle.", c: false, p: 394,
          e: "Incorrect. Most research focuses on the development stage, exploiting the effort-versus-benefit leverage for later modifications." },
        { t: "Maintenance often requires a person who is not the original author to study the program and its documentation first.", c: true, p: 394,
          e: "Correct. Otherwise any modification could introduce more problems than it solves." },
        { t: "Using named constants rather than literals is an example of development effort that simplifies later modification.", c: true, p: 394,
          e: "Correct. The textbook cites this (from Chapter 6) as a small development effort that pays off during maintenance." }
      ]
    },
    {
      id: "7-05",
      section: "7.2 The Software Life Cycle",
      q: "Which of the following statements about the software requirements specification are true?",
      options: [
        { t: "It records the features and services that the finished software system must have.", c: true, p: 395,
          e: "Correct. It is the product of requirements analysis." },
        { t: "It serves as a written agreement among the parties and a means of resolving later disputes.", c: true, p: 395,
          e: "Correct. It guides development and helps resolve disputes that arise later." },
        { t: "It is produced at the end of the implementation stage.", c: false, p: 395,
          e: "Incorrect. It is produced during requirements analysis, the first step of the development phase." },
        { t: "IEEE and the U.S. Department of Defense have adopted standards for its composition.", c: true, p: 395,
          e: "Correct. Its significance is shown by such standards." },
        { t: "Once approved, it reliably remains unchanged throughout development in practice.", c: false, p: 396,
          e: "Incorrect. Too often it fails to provide stability; changing requirements are a major cause of cost overruns and late delivery." }
      ]
    },
    {
      id: "7-06",
      section: "7.2 The Software Life Cycle",
      q: "Which of the following activities belong to the **requirements analysis** step of the traditional development phase?",
      options: [
        { t: "Conducting a market study for a commercial off-the-shelf (COTS) product", c: true, p: 395,
          e: "Correct. For COTS software, requirements analysis may begin with a market study by the developer." },
        { t: "Negotiating with stakeholders over trade-offs between wants, needs, costs and feasibility", c: true, p: 395,
          e: "Correct. This negotiation is part of requirements analysis." },
        { t: "Identifying conditions on the services, such as time constraints and security", c: true, p: 395,
          e: "Correct. Requirements analysis specifies the services, their conditions, and how the outside world interacts with the system." },
        { t: "Writing programs, creating data files and developing databases", c: false, p: 397,
          e: "Incorrect. That is the implementation step." },
        { t: "Establishing the internal structure of the software system", c: false, p: 396,
          e: "Incorrect. The internal structure is established in the design stage (deciding how rather than what)." }
      ]
    },

    // ---------------- 7.3 Software Engineering Methodologies ----------------
    {
      id: "7-07",
      section: "7.3 Software Engineering Methodologies",
      q: "A hospital patient-records system is first released with only the ability to view records from a small sample of the record system. After this version is tested and evaluated, the abilities to add and update records are added step by step. Which development model does this describe?",
      options: [
        { t: "Incremental model", c: true, p: 399,
          e: "Correct. This is the textbook's own example of the incremental model: a simplified first version, then features added and tested in increments." },
        { t: "Waterfall model", c: false, p: 399,
          e: "Incorrect. The waterfall model completes each step (requirements, design, implementation, testing) for the whole system in strict sequence." },
        { t: "Throwaway prototyping", c: false, p: 400,
          e: "Incorrect. Here the working versions are kept and extended, not discarded." },
        { t: "Rapid prototyping", c: false, p: 400,
          e: "Incorrect. A rapid prototype is a quick demonstration (e.g., a few screen images), not an operational system grown in increments." },
        { t: "None of the above", c: false, p: 399,
          e: "Incorrect, because the incremental model is listed." }
      ]
    },
    {
      id: "7-08",
      section: "7.3 Software Engineering Methodologies",
      q: "Which of the following statements about prototyping are true?",
      options: [
        { t: "In evolutionary prototyping, the prototypes evolve into the complete, final system.", c: true, p: 400,
          e: "Correct. This is typical of the incremental model." },
        { t: "In throwaway prototyping, prototypes may be discarded in favor of a fresh implementation of the final design.", c: true, p: 400,
          e: "Correct. This is more typical of an iterative situation." },
        { t: "Rapid prototyping normally falls within the throwaway category.", c: true, p: 400,
          e: "Correct. The textbook gives rapid prototyping as an example that normally is throwaway." },
        { t: "A rapid prototype may consist of only a few screen images used to clarify communication with clients.", c: true, p: 400,
          e: "Correct. It is a demonstration tool, useful in requirements analysis or sales presentations." },
        { t: "Incremental and iterative models sometimes make use of prototyping.", c: true, p: 400,
          e: "Correct. Prototypes (incomplete versions of the system) are built and evaluated in both models." }
      ]
    },
    {
      id: "7-09",
      section: "7.3 Software Engineering Methodologies",
      q: "Which of the following are characteristics of agile methods such as extreme programming (XP)?",
      options: [
        { t: "Early and quick implementation on an incremental basis", c: true, p: 400,
          e: "Correct. All agile methods propose this." },
        { t: "Responsiveness to changing requirements", c: true, p: 400,
          e: "Correct. Agile methods are characterized by flexibility." },
        { t: "Reduced emphasis on rigorous requirements analysis and design", c: true, p: 400,
          e: "Correct. This contrasts sharply with the waterfall model." },
        { t: "A team of fewer than a dozen people working in a communal work space", c: true, p: 400,
          e: "Correct. This is how XP organizes its team." },
        { t: "Repeated daily cycles of informal requirements analysis, design, implementation and testing", c: true, p: 400,
          e: "Correct. XP develops software incrementally through such daily cycles, producing new expanded versions regularly." }
      ]
    },
    {
      id: "7-10",
      section: "7.3 Software Engineering Methodologies",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "The waterfall model requires the complete requirements specification before design begins.", c: false, p: 398,
          e: "True statement (development flows in only one direction), so it is not an answer." },
        { t: "The incremental model extends each preliminary version, whereas the iterative model refines each version.", c: false, p: 399,
          e: "True statement, so it is not an answer." },
        { t: "The rational unified process (RUP) is an iterative paradigm created by Rational Software Corporation, now part of IBM.", c: false, p: 399,
          e: "True statement, so it is not an answer." },
        { t: "In open-source development, users report their changes to the original author, who incorporates them into the posted version.", c: false, p: 400,
          e: "True statement, so it is not an answer." },
        { t: "The unified process is a proprietary version of RUP sold commercially by IBM.", c: true, p: 399,
          e: "NOT true (so select it): the unified process is a nonproprietary version of RUP, available on a noncommercial basis." }
      ]
    },
    {
      id: "7-11",
      section: "7.3 Software Engineering Methodologies",
      q: "Which of the following pairings of a development situation with a methodology are correct?",
      options: [
        { t: "An author posts source code and documentation online; users fix and enhance it and send changes back — open-source development", c: true, p: 400,
          e: "Correct. This is exactly how open-source development (e.g., Linux) proceeds." },
        { t: "A few mock-up screen images are shown to clients before any real code exists — rapid prototyping", c: true, p: 400,
          e: "Correct. Rapid prototypes clarify requirements or aid sales presentations." },
        { t: "Each phase must be fully completed and approved before the next begins — incremental model", c: false, p: 399,
          e: "Incorrect. Strictly sequential phases describe the waterfall model." },
        { t: "A small team in one shared room produces a new expanded version every day — waterfall model", c: false, p: 400,
          e: "Incorrect. This describes extreme programming (an agile method), the opposite of the waterfall model." },
        { t: "A prototype is refined and gradually grows into the delivered product — throwaway prototyping", c: false, p: 400,
          e: "Incorrect. A prototype that evolves into the final system is evolutionary prototyping." }
      ]
    },

    // ---------------- 7.4 Modularity ----------------
    {
      id: "7-12",
      section: "7.4 Modularity",
      q: "Which of the following statements about modular implementation are true?",
      options: [
        { t: "In the imperative paradigm, modules typically appear as functions.", c: true, p: 401,
          e: "Correct. E.g., Serve(), ComputePath(), Return() in the tennis example." },
        { t: "In the object-oriented paradigm, the basic modular constituents are objects.", c: true, p: 401,
          e: "Correct. E.g., PlayerA, PlayerB, Judge and Score." },
        { t: "A structure chart shows how each function performs its task.", c: false, p: 402,
          e: "Incorrect. A structure chart only identifies the functions and their dependencies, not how each performs its task." },
        { t: "In a structure chart, functions are drawn as rectangles and dependencies (function calls) as arrows.", c: true, p: 402,
          e: "Correct. See Figure 7.3." },
        { t: "The structure chart is a tool specific to the imperative paradigm.", c: true, p: 410,
          e: "Correct. Section 7.5 notes that structure charts are specific to the imperative paradigm." }
      ]
    },
    {
      id: "7-13",
      section: "7.4 Modularity",
      q: "Consider the following program. Which of the following forms of intermodule coupling are present?",
      code: "int total = 0;              // global variable\n\nvoid addSale(int amt) { total = total + amt; }\nvoid report()         { print(total); }\n\nvoid main() {\n    addSale(50);\n    report();\n}",
      options: [
        { t: "Control coupling between main() and addSale()", c: true, p: 404,
          e: "Correct. main() passes control of execution to addSale() through a function call." },
        { t: "Data coupling between main() and addSale() through a parameter", c: true, p: 404,
          e: "Correct. main() explicitly passes the value 50 as parameter amt." },
        { t: "Implicit data coupling between addSale() and report() through global data", c: true, p: 405,
          e: "Correct. Both modules use the global variable total, so a change to one may affect the other; global data should be used with caution." },
        { t: "Explicit (parameter) data coupling between addSale() and report()", c: false, p: 404,
          e: "Incorrect. No parameter is passed between these two functions; their sharing is only implicit, via the global." },
        { t: "Control coupling between addSale() and report()", c: false, p: 404,
          e: "Incorrect. Neither function calls the other; both are called by main()." }
      ]
    },
    {
      id: "7-14",
      section: "7.4 Modularity",
      q: "Which of the following modules exhibit only **logical** cohesion (rather than functional cohesion)?",
      options: [
        { t: "A module that performs all of a system's communication with the outside world, both obtaining data and reporting results", c: true, p: 406,
          e: "Correct. Its parts are held together only because they all deal with communication; this is the textbook's example of logical cohesion." },
        { t: "A PlayerClass object containing both serve() and returnVolley() methods", c: true, p: 406,
          e: "Correct. Serving and returning are significantly different activities, so the object as a whole is only logically cohesive." },
        { t: "A function SquareRoot(x) whose every statement contributes to computing a square root", c: false, p: 406,
          e: "Incorrect. All parts focus on a single activity: functional cohesion." },
        { t: "ControlGame(), which delegates serving, returning and scoring to other modules and only oversees the game", c: false, p: 406,
          e: "Incorrect. Isolating subtasks in other modules lets ControlGame() concentrate on one activity, increasing functional cohesion." },
        { t: "A single method that performs only one well-defined task", c: false, p: 406,
          e: "Incorrect. That is the functional cohesion designers should strive for in each method." }
      ]
    },
    {
      id: "7-15",
      section: "7.4 Modularity",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "Intermodule coupling has been used as a metric for estimating the expense of maintaining software.", c: false, p: 404,
          e: "True statement, so it is not an answer." },
        { t: "Functional cohesion is a weaker form of cohesion than logical cohesion.", c: true, p: 406,
          e: "NOT true (so select it): logical cohesion is the weak form; functional cohesion is the stronger form." },
        { t: "An object as a whole is usually only logically cohesive, but each of its methods should be functionally cohesive.", c: false, p: 406,
          e: "True statement (Figure 7.7), so it is not an answer." },
        { t: "Information hiding applies only to data values, not to data structures or a module's internal structure.", c: true, p: 406,
          e: "NOT true (so select it): 'information' is meant broadly, including data structure types, encoding systems, internal composition and logical structure." },
        { t: "Using local variables and encapsulation are examples of information hiding as an implementation goal.", c: false, p: 407,
          e: "True statement, so it is not an answer. (Maximizing cohesion and minimizing coupling are its design-goal incarnation.)" }
      ]
    },
    {
      id: "7-16",
      section: "7.4 Modularity",
      q: "Which of the following statements about components are true?",
      options: [
        { t: "A component is, by definition, a reusable unit of software.", c: true, p: 408,
          e: "Correct. This is the textbook's definition." },
        { t: "An object is a special case of the more general concept of a component.", c: true, p: 408,
          e: "Correct. Most components are collections of one or more objects functioning as a self-contained unit." },
        { t: "In component architecture, a component assembler builds systems by connecting prefabricated components with minimal customization.", c: true, p: 408,
          e: "Correct. The traditional programmer role is replaced by a component assembler." },
        { t: "A well-designed component can be extended for a particular application without internal modifications.", c: true, p: 408,
          e: "Correct. This is stated as a property of well-designed components." },
        { t: "A smartphone application is typically a set of collaborating components that are individually started and stopped as needed.", c: true, p: 409,
          e: "Correct. E.g., each display screen is usually a separate component, with service components behind the scenes." }
      ]
    },

    // ---------------- 7.5 Tools of the Trade ----------------
    {
      id: "7-17",
      section: "7.5 Tools of the Trade",
      q: "Which of the following statements about dataflow diagrams, data dictionaries and use case diagrams are true?",
      options: [
        { t: "In a dataflow diagram, ovals represent points at which data manipulation occurs.", c: true, p: 410,
          e: "Correct. Arrows are data paths, ovals are processing points, rectangles are data sources and stores." },
        { t: "In a dataflow diagram, rectangles represent data sources and stores.", c: true, p: 410,
          e: "Correct. E.g., Patient and Hospital Files in Figure 7.8." },
        { t: "A data dictionary records each item's identifier, its valid entries, where it is stored and which modules reference it.", c: true, p: 411,
          e: "Correct. Building it also exposes redundancies and contradictions such as PartNumber vs. PartId." },
        { t: "A use case diagram shows actors as stick figures and use cases as ovals inside a rectangle representing the system.", c: true, p: 412,
          e: "Correct. An actor need not be a person." },
        { t: "Dataflow diagrams are no longer useful because the imperative paradigm has faded.", c: false, p: 411,
          e: "Incorrect. They still help analysis and improve communication between clients and software engineers." }
      ]
    },
    {
      id: "7-18",
      section: "7.5 Tools of the Trade",
      q: "Based on the following UML class diagram, which of the following statements are true?",
      code: "+---------+ 1       teaches >       * +--------+ *     < enrolls in     * +---------+\n| Teacher |-----------------------------| Course |---------------------------| Student |\n+---------+                             +--------+                           +---------+",
      options: [
        { t: "Each course is taught by exactly one teacher.", c: true, p: 413,
          e: "Correct. The multiplicity 1 is at the Teacher end of the teaches association." },
        { t: "A teacher may teach any number of courses, including zero.", c: true, p: 413,
          e: "Correct. An asterisk means an arbitrary nonnegative number." },
        { t: "Teacher–Course is a one-to-many relationship.", c: true, p: 413,
          e: "Correct. One teacher, many courses; each course has one teacher (like Physician–Patient in Figure 7.10)." },
        { t: "Course–Student is a many-to-many relationship.", c: true, p: 414,
          e: "Correct. Both ends carry *: a course has many students and a student takes many courses." },
        { t: "Each student must be enrolled in exactly one course.", c: false, p: 413,
          e: "Incorrect. The Course end of that association is *, so a student may be enrolled in any number of courses." }
      ]
    },
    {
      id: "7-19",
      section: "7.5 Tools of the Trade",
      q: "Which of the following are **many-to-many** relationships?",
      options: [
        { t: "Patients and their primary physician (each patient has one primary physician)", c: false, p: 413,
          e: "Incorrect. One physician has many patients, each patient one primary physician: one-to-many." },
        { t: "Patients and physicians when consulting physicians are included", c: true, p: 414,
          e: "Correct. Each physician can be associated with many patients and each patient with many physicians." },
        { t: "Patients and the occupied private rooms they are in", c: false, p: 413,
          e: "Incorrect. Each patient occupies one room and each occupied private room hosts one patient: one-to-one." },
        { t: "Students and the courses they take", c: true, p: 414,
          e: "Correct. A student takes many courses and a course has many students (example not in the textbook)." },
        { t: "Travelers and the hotels they have stayed in", c: true, p: 418,
          e: "Correct. A traveler stays at many hotels and a hotel hosts many travelers (based on Section 7.5 exercise 3)." }
      ]
    },
    {
      id: "7-20",
      section: "7.5 Tools of the Trade",
      q: "Based on the following UML class diagram (hollow arrowheads point to the more general class), which statements are true?",
      code: "              +------------------+\n              |     Account      |\n              +------------------+\n              | owner            |\n              | balance          |\n              +------------------+\n              | deposit()        |\n              | printStatement() |\n              +------------------+\n                 /_\\        /_\\\n                  |          |\n+------------------+        +------------------+\n| SavingsAccount   |        | CheckingAccount  |\n+------------------+        +------------------+\n| interestRate     |        | overdraftLimit   |\n+------------------+        +------------------+\n| addInterest()    |        | writeCheck()     |\n| printStatement() |        | printStatement() |\n+------------------+        +------------------+",
      options: [
        { t: "Account is a generalization of SavingsAccount.", c: true, p: 414,
          e: "Correct. A hollow-arrowhead association denotes generalization; SavingsAccount is a more specific version of Account." },
        { t: "A SavingsAccount object contains owner, balance and interestRate.", c: true, p: 414,
          e: "Correct. It has all the features of Account plus those listed in its own rectangle (compare SurgicalRecord in Figure 7.12)." },
        { t: "A CheckingAccount object contains interestRate.", c: false, p: 414,
          e: "Incorrect. interestRate belongs only to SavingsAccount; CheckingAccount gets owner, balance and overdraftLimit." },
        { t: "printStatement() in CheckingAccount is a specialization of printStatement() in Account.", c: true, p: 414,
          e: "Correct. Like printRecord() in Figure 7.12, each subclass version prints information specific to its class." },
        { t: "The hollow arrowheads denote ordinary one-to-many associations.", c: false, p: 414,
          e: "Incorrect. Hollow arrowheads are UML notation for generalizations, not multiplicities." }
      ]
    },
    {
      id: "7-21",
      section: "7.5 Tools of the Trade",
      q: "Which of the following statements about UML are true?",
      options: [
        { t: "Inheritance introduces strong coupling, so it should be used only when the generalization is immutable.", c: true, p: 415,
          e: "Correct. E.g., deriving RecreationMember from Employee breaks if the facility later admits dependents or retirees." },
        { t: "In a sequence diagram, each rectangle together with its dashed line extending downward is called a life line.", c: true, p: 416,
          e: "Correct. Labeled arrows between life lines represent requested actions, read chronologically from top to bottom." },
        { t: "Returning control to the requesting individual is shown by an unlabeled arrow back to the original life line.", c: true, p: 416,
          e: "Correct. This corresponds to the traditional return from a procedure." },
        { t: "The pentagon containing 'sd' in the upper left corner of a frame stands for 'sequence diagram'.", c: true, p: 416,
          e: "Correct. It is followed by an identifier, such as the name of the method that initiates the sequence." },
        { t: "The 'loop' and 'alt' interaction fragments essentially correspond to while and if-else structures.", c: true, p: 417,
          e: "Correct. They capture alternative sequences within one diagram." }
      ]
    },
    {
      id: "7-22",
      section: "7.5 Tools of the Trade",
      q: "Based on the following sequence diagram (each labeled arrow calls the named method in the object it points to), which statements are true?",
      code: "sd ww\n\n self : X            : Y             : Z\n    |                  |                |\n    |----- xx() ------>|                |\n    |<-----------------|                |\n    |--------------- yy() ------------->|\n    |                  |<---- zz() -----|\n    |                  |--------------->|\n    |<----------------------------------|",
      options: [
        { t: "Class X contains a method named ww().", c: true, p: 417,
          e: "Correct. The identifier after sd can be the method called to start the sequence; 'self' (of type X) is the object whose method is activated." },
        { t: "Class Y contains a method named xx().", c: true, p: 416,
          e: "Correct. The xx() arrow points to the Y life line, so X requests Y to perform xx()." },
        { t: "Class Z contains a method named yy().", c: true, p: 416,
          e: "Correct. The yy() arrow points to the Z life line." },
        { t: "The object of type Z communicates directly with the object of type Y.", c: true, p: 416,
          e: "Correct. Z calls zz() in Y, and Y returns control to Z by an unlabeled arrow." },
        { t: "Class X contains a method named zz().", c: false, p: 416,
          e: "Incorrect. The zz() arrow points to Y's life line, so zz() is a method of Y." }
      ]
    },
    {
      id: "7-23",
      section: "7.5 Tools of the Trade",
      q: "A prefabricated module has exactly the functionality an application needs, but its interface is incompatible with the application. The designers wrap it inside another module that translates between the module's interface and the outside world. Which design pattern is this?",
      options: [
        { t: "Adapter pattern", c: true, p: 417,
          e: "Correct. The Adapter pattern 'wraps' a prefabricated module to translate its interface." },
        { t: "Decorator pattern", c: false, p: 417,
          e: "Incorrect. Decorator handles systems performing different combinations of the same activities depending on the situation." },
        { t: "Singleton pattern", c: false, p: 417,
          e: "Incorrect. Singleton ensures a class has only one instance (not in the textbook)." },
        { t: "Observer pattern", c: false, p: 417,
          e: "Incorrect. Observer notifies dependent objects of state changes (not in the textbook)." },
        { t: "None of the above", c: false, p: 417,
          e: "Incorrect, because the Adapter pattern is listed." }
      ]
    },
    {
      id: "7-24",
      section: "7.5 Tools of the Trade",
      q: "Which of the following statements about design patterns and CRC cards are true?",
      options: [
        { t: "The Decorator pattern gives a manageable way to design a system that performs different combinations of the same activities depending on the situation.", c: true, p: 417,
          e: "Correct. Without careful design such systems can explode in complexity." },
        { t: "The idea of design patterns originated in Christopher Alexander's research in traditional architecture.", c: true, p: 418,
          e: "Correct. An example of diverse fields contributing to each other." },
        { t: "CRC (class-responsibility-collaboration) cards are one of the diagram types defined by UML.", c: false, p: 417,
          e: "Incorrect. CRC cards are explicitly not a part of UML, although they help validate object-oriented designs." },
        { t: "Simulations with CRC cards, often called structured walkthroughs, help find design flaws before implementation.", c: true, p: 417,
          e: "Correct. Each team member may hold a card and play the role of that object." },
        { t: "Minimizing coupling and maximizing cohesion play no role in developing design patterns.", c: false, p: 418,
          e: "Incorrect. Such good design principles play an important role, since the goal is high-quality, flexible solutions." }
      ]
    },

    // ---------------- 7.6 Quality Assurance ----------------
    {
      id: "7-25",
      section: "7.6 Quality Assurance",
      q: "Which of the following statements about software quality assurance are true?",
      options: [
        { t: "The ISO 9000-series of standards addresses industrial activities such as design, production, installation and servicing.", c: true, p: 419,
          e: "Correct." },
        { t: "ISO/IEC 33001 is a set of standards developed solely by the IEEE.", c: false, p: 419,
          e: "Incorrect. It was developed jointly by the ISO and the International Electrotechnical Commission (IEC). (It succeeds the older ISO/IEC 15504.)" },
        { t: "An SQA group's main job is writing most of the program code.", c: false, p: 419,
          e: "Incorrect. SQA groups oversee and enforce the organization's quality control systems, e.g., approving the requirements specification before design starts." },
        { t: "Software reviews (requirements, design, implementation) are addressed by the IEEE Standard for Software Reviews, IEEE 1028.", c: true, p: 420,
          e: "Correct." },
        { t: "CMMI (Capability Maturity Model Integration) is a UML diagram type for showing class multiplicities.", c: false, p: 419,
          e: "Incorrect. CMMI (not in the textbook) is a process-maturity model for rating software development organizations, not a UML diagram." }
      ]
    },
    {
      id: "7-26",
      section: "7.6 Quality Assurance",
      q: "Which of the following statements about software testing are true?",
      options: [
        { t: "Experience shows that errors in large software tend to be clumped in a small number of modules.", c: true, p: 420,
          e: "Correct. A small number of modules tend to be more problematic than the rest." },
        { t: "The Pareto principle suggests concentrating testing effort on those problematic modules.", c: true, p: 421,
          e: "Correct. Results can often be increased most rapidly by applying effort in a concentrated area." },
        { t: "Testing can guarantee correctness of a complex program because all its paths can be tested.", c: false, p: 420,
          e: "Incorrect. Even simple programs may have billions of paths; testing all paths of a complex program is impossible." },
        { t: "Beta testing gives a preliminary version to part of the intended audience; similar testing at the developer's site is alpha testing.", c: true, p: 421,
          e: "Correct." },
        { t: "The benefits of beta testing are limited to discovering errors.", c: false, p: 421,
          e: "Incorrect. It also yields customer feedback, helps others build compatible products, and generates market anticipation." }
      ]
    },
    {
      id: "7-27",
      section: "7.6 Quality Assurance",
      q: "Which of the following testing approaches are **black-box** testing?",
      options: [
        { t: "Boundary value analysis", c: true, p: 421,
          e: "Correct. It tests data at the edges of equivalence classes without relying on the software's interior composition." },
        { t: "Beta testing", c: true, p: 421,
          e: "Correct. It is performed from the user's point of view." },
        { t: "Basis path testing", c: false, p: 421,
          e: "Incorrect. It needs knowledge of the code to ensure each instruction executes at least once: glass-box testing." },
        { t: "Testing the error-prone modules more thoroughly according to the Pareto principle", c: false, p: 421,
          e: "Incorrect. It relies on knowledge of the internal composition (which modules are problematic): glass-box testing." },
        { t: "Checking only whether outputs are accurate and timely, without examining how the program works", c: true, p: 421,
          e: "Correct. That is the definition of black-box testing." }
      ]
    },
    {
      id: "7-28",
      section: "7.6 Quality Assurance",
      q: "A function is specified to accept an integer exam score from 0 to 100 inclusive and to reject every other integer. Using boundary value analysis, which test inputs lie at the edges of the equivalence classes (invalid < 0, valid 0–100, invalid > 100)?",
      options: [
        { t: "0", c: true, p: 421,
          e: "Correct. Lowest value of the valid range." },
        { t: "100", c: true, p: 421,
          e: "Correct. Highest value of the valid range." },
        { t: "-1", c: true, p: 421,
          e: "Correct. Edge of the invalid class just below the range." },
        { t: "101", c: true, p: 421,
          e: "Correct. Edge of the invalid class just above the range." },
        { t: "50", c: false, p: 421,
          e: "Incorrect. 50 is in the middle of the valid class; the best chance of finding an error is at the class edges." }
      ]
    },
    {
      id: "7-29",
      section: "7.6 Quality Assurance",
      q: "Consider the following function. Basis path testing (as described in the textbook) chooses test data so that every statement is executed at least once. Which of the following statements are true?",
      code: "def classify(x, y):\n    r = 0\n    if x > 0:\n        r = r + 1\n    if y > 0:\n        r = r + 2\n    return r",
      options: [
        { t: "The single test (x = 1, y = 1) executes every statement at least once.", c: true, p: 421,
          e: "Correct. Both conditions are true, so r = r + 1 and r = r + 2 both execute, plus the other statements." },
        { t: "There are 4 distinct execution paths through the function.", c: true, p: 420,
          e: "Correct. Two independent if statements give 2 × 2 = 4 paths (TT, TF, FT, FF)." },
        { t: "The test set {(1, 1)} exercises every path through the function.", c: false, p: 420,
          e: "Incorrect. It covers only the TT path; covering every statement does not mean covering every path." },
        { t: "The test set {(1, -1), (-1, -1)} executes every statement at least once.", c: false, p: 421,
          e: "Incorrect. y > 0 is never true, so r = r + 2 is never executed." },
        { t: "At least 4 test cases are required to execute every statement at least once.", c: false, p: 421,
          e: "Incorrect. One test, (1, 1), suffices for statement coverage; 4 would be needed only to cover every path." }
      ]
    },
    {
      id: "7-30",
      section: "7.6 Quality Assurance",
      q: "Before final testing, 100 errors are intentionally planted in a large software system. Final testing finds and corrects 200 errors, 50 of which are planted ones. The remaining 50 planted errors are then removed. Assuming testing found the same fraction of real errors as of planted ones, about how many unknown (real) errors remain?",
      options: [
        { t: "50", c: false, p: 433,
          e: "Incorrect. 50 is the number of planted errors that were not found (and are then removed)." },
        { t: "100", c: false, p: 433,
          e: "Incorrect. See the working in the correct option." },
        { t: "150", c: true, p: 433,
          e: "Correct. Testing found 50/100 = 50% of planted errors. Real errors found = 200 - 50 = 150, so total real ≈ 150 / 0.5 = 300; remaining ≈ 300 - 150 = 150 (review problem 48)." },
        { t: "300", c: false, p: 433,
          e: "Incorrect. 300 is the estimated total number of real errors, not the number remaining." },
        { t: "None of the above", c: false, p: 433,
          e: "Incorrect, because 150 is listed." }
      ]
    },

    // ---------------- 7.7 Documentation ----------------
    {
      id: "7-31",
      section: "7.7 Documentation",
      q: "Which of the following pairings of a document with its documentation category are correct?",
      options: [
        { t: "Help pages that appear on screen if the user dallies between commands — user documentation", c: true, p: 423,
          e: "Correct. Online help is a form of user documentation." },
        { t: "The source code of all programs, with comment statements — system documentation", c: true, p: 423,
          e: "Correct. Source code is a major component of system documentation." },
        { t: "Instructions for installing updates and adjusting operating parameters — technical documentation", c: true, p: 423,
          e: "Correct. Technical documentation explains how to install and service the software." },
        { t: "Design records including the software requirements specification — system documentation", c: true, p: 423,
          e: "Correct. They show why the software was implemented as it was." },
        { t: "Company naming and indentation conventions for writing programs — user documentation", c: false, p: 423,
          e: "Incorrect. Such conventions concern system documentation, which supports maintenance." }
      ]
    },
    {
      id: "7-32",
      section: "7.7 Documentation",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "User documentation is expressed in the terminology of the application.", c: false, p: 422,
          e: "True statement, so it is not an answer." },
        { t: "In multiuser environments, technical documentation is intended for the system administrator.", c: false, p: 424,
          e: "True statement, so it is not an answer." },
        { t: "User documentation is now recognized as an important marketing tool.", c: false, p: 422,
          e: "True statement, so it is not an answer." },
        { t: "System documentation mainly explains to end users how to use the software's features.", c: true, p: 423,
          e: "NOT true (so select it): system documentation describes the internal composition for maintenance; explaining features is user documentation." },
        { t: "Technical documentation is analogous to the part of a car manual explaining how to drive the car.", c: true, p: 423,
          e: "NOT true (so select it): it is analogous to documentation for mechanics on servicing components; how to drive is user documentation." }
      ]
    },

    // ---------------- 7.8 The Human-Machine Interface ----------------
    {
      id: "7-33",
      section: "7.8 The Human-Machine Interface",
      q: "Which of the following statements about human-machine interface design are true?",
      options: [
        { t: "Ergonomics deals with designing systems that harmonize with the physical abilities of humans.", c: true, p: 425,
          e: "Correct." },
        { t: "Cognetics deals with designing systems that harmonize with the mental abilities of humans.", c: true, p: 425,
          e: "Correct." },
        { t: "Cognetics is better understood than ergonomics because people have interacted mentally with machines for centuries.", c: false, p: 425,
          e: "Incorrect. Ergonomics is better understood; mental interaction with machines is relatively new, so cognetics has higher research potential." },
        { t: "The typewriter keyboard layout was arranged to maximize a typist's speed.", c: false, p: 425,
          e: "Incorrect. Keys were arranged to reduce typing speed so the mechanical levers would not jam (a counterintuitive use of ergonomics)." },
        { t: "A 'Do you really want to delete this file?' prompt fully eliminates accidental deletions.", c: false, p: 425,
          e: "Incorrect. Users form the habit of automatically answering 'yes', turning deletion into a one-step 'delete-yes' process." }
      ]
    },
    {
      id: "7-34",
      section: "7.8 The Human-Machine Interface",
      q: "In a GOMS analysis of deleting a word in a text editor, which of the following classifications or statements are correct?",
      options: [
        { t: "'Delete a word from the text' — a goal", c: true, p: 426,
          e: "Correct. G = goals." },
        { t: "'Click the mouse button' — an operator", c: true, p: 426,
          e: "Correct. O = operators, elementary actions." },
        { t: "'Double-click the word and press the Delete key' — a method", c: true, p: 426,
          e: "Correct. M = methods, sequences of operators that achieve a goal." },
        { t: "'Choose between double-click + Delete and pressing Backspace repeatedly' — a selection rule", c: true, p: 426,
          e: "Correct. S = selection rules, for choosing between methods for the same goal." },
        { t: "GOMS compares interfaces by adding up the times assigned to the elementary steps of a task.", c: true, p: 427,
          e: "Correct. Each elementary step is assigned a precise time, so total task times can be compared." }
      ]
    },

    // ---------------- 7.9 Software Ownership and Liability ----------------
    {
      id: "7-35",
      section: "7.9 Software Ownership and Liability",
      q: "A company releases a revolutionary spreadsheet program. A competitor independently writes a product with nearly identical function, copying none of the original code, and takes over the market. According to the textbook, which legal tool provides a path to prevent this?",
      options: [
        { t: "A copyright notice in all produced works", c: false, p: 428,
          e: "Incorrect. Copyrights inhibit outright copying but are generally insufficient against independent development of a nearly identical product." },
        { t: "A software license agreement", c: false, p: 428,
          e: "Incorrect. A license binds only its users; it cannot stop a competitor's independent development." },
        { t: "A patent", c: true, p: 428,
          e: "Correct. A patent gives the right to prevent others from making, using, selling or importing the invention for a limited period." },
        { t: "Trade secret protection", c: false, p: 428,
          e: "Incorrect. Trade secrets (not in the textbook) protect confidential information but not against independent development." },
        { t: "None of the above", c: false, p: 428,
          e: "Incorrect, because a patent is listed." }
      ]
    },
    {
      id: "7-36",
      section: "7.9 Software Ownership and Liability",
      q: "Which of the following statements are true?",
      options: [
        { t: "To obtain a patent, an inventor must show the invention is new, useful and not obvious to others with similar backgrounds.", c: true, p: 428,
          e: "Correct. The inventor must also disclose the invention's details." },
        { t: "A patent typically lasts twenty years from the date the patent application was filed.", c: true, p: 428,
          e: "Correct." },
        { t: "A software license transfers ownership of the intellectual property to the user.", c: false, p: 428,
          e: "Incorrect. A license grants permissions to use the product without transferring ownership rights." },
        { t: "Courts generally honor liability disclaimers even when the developer is shown to be negligent.", c: false, p: 429,
          e: "Incorrect. Courts rarely recognize a disclaimer if the plaintiff can show negligence." },
        { t: "Obtaining a patent is quick and inexpensive, so it suits fast-changing software products.", c: false, p: 429,
          e: "Incorrect. It is expensive and can take several years, during which the product may become obsolete." }
      ]
    }
  ]
});
