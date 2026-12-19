/*
 * Foundations Ch 11 — Software Engineering
 */
QuizBank.register({
  id: "f11",
  title: "Foundations Ch 11 — Software Engineering",
  pdfOffset: 276,
  questions: [
    {
      id: "F11-01",
      section: "11.1 The Software Life Cycle",
      q: "Which of the following statements about the software life cycle are true?",
      options: [
        { t: "After development, software goes through repeated use and modification until it becomes obsolete.", c: true, p: 278, e: "Use and modify continue in a cycle until the software becomes obsolete (Figure 11.1)." },
        { t: "Modification may be needed because of errors, changes in laws/rules, or changes in the company.", c: true, p: 278, e: "The book lists exactly these reasons for modification." },
        { t: "The development process has four phases: analysis, design, implementation and testing.", c: true, p: 278, e: "These are the four phases of the development process." },
        { t: "The development process is repeated inside every use–modify cycle.", c: false, p: 278, e: "Development is shown outside the use–modify cycle in Figure 11.1; it happens once at the start." },
        { t: "Software is considered obsolete only when the hardware it runs on fails.", c: false, p: 278, e: "Obsolete means the software loses validity due to inefficiency, language obsolescence, major requirement changes, etc." }
      ]
    },
    {
      id: "F11-02",
      section: "11.1 The Software Life Cycle",
      q: "Which of the following statements about the **waterfall model** are true?",
      options: [
        { t: "The development process flows in only one direction.", c: true, p: 278, e: "In the waterfall model the process flows one way, phase after phase." },
        { t: "A phase cannot be started until the previous phase is completed.", c: true, p: 278, e: "E.g. the whole design phase must finish before implementation starts." },
        { t: "It is easy to locate a problem because only the faulty phase needs to be rechecked.", c: false, p: 279, e: "The disadvantage is the opposite: if there is a problem, the entire process must be checked." },
        { t: "Developers first build a simplified version of the whole system without details.", c: false, p: 279, e: "That describes the incremental model." },
        { t: "The system is tested again after each small piece of functionality is added.", c: false, p: 279, e: "Repeated testing after each increment is the incremental model; waterfall tests the whole system once it is ready." }
      ]
    },
    {
      id: "F11-03",
      section: "11.1 The Software Life Cycle",
      q: "Which of the following statements about the **incremental model** are true?",
      options: [
        { t: "The first version represents the entire system but does not include the details.", c: true, p: 279, e: "Developers first complete a simplified version of the whole system." },
        { t: "Each increment goes through analysis, design, implementation and testing.", c: true, p: 279, e: "Figure 11.3 shows A, D, I, T repeated for increments 1 … n." },
        { t: "If a problem appears after a new version, developers know it lies in the newly added functionality.", c: true, p: 279, e: "Since the earlier version already worked, the problem is with the new functionality." },
        { t: "New functionality is added even if the existing system does not yet work properly.", c: false, p: 279, e: "They do not add more functionality until the existing system works properly." },
        { t: "Testing is performed only once, after all functionality has been added.", c: false, p: 279, e: "The system is tested again in every increment." }
      ]
    },
    {
      id: "F11-04",
      section: "11.2 Analysis Phase",
      q: "Which of the following statements about the analysis phase are true?",
      options: [
        { t: "It results in a specification document.", c: true, p: 280, e: "The analysis phase produces a specification document." },
        { t: "It shows what the software will do without specifying how it will be done.", c: true, p: 280, e: "The 'what', not the 'how', is defined in analysis." },
        { t: "It defines how the system will accomplish its functions.", c: false, p: 283, e: "Defining 'how' is the job of the design phase." },
        { t: "The approach used depends on whether implementation will use a procedural or an object-oriented language.", c: true, p: 280, e: "Procedure-oriented analysis vs object-oriented analysis." },
        { t: "Procedure-oriented analysis is also called structured analysis or classical analysis.", c: true, p: 280, e: "The book gives both alternative names." }
      ]
    },
    {
      id: "F11-05",
      section: "11.2 Analysis Phase",
      q: "Which of the following statements about **data flow diagrams (DFDs)** are true?",
      options: [
        { t: "A DFD shows the movement of data in the system.", c: true, p: 280, e: "That is the purpose of a data flow diagram." },
        { t: "A square box shows a source or destination of data.", c: true, p: 280, e: "E.g. the potential guest and reception desk in Figure 11.4." },
        { t: "A rectangle with rounded corners shows a process.", c: true, p: 280, e: "A process is the action performed on the data, e.g. 'Handle reservation'." },
        { t: "An open-ended rectangle shows where data is stored.", c: true, p: 280, e: "Data storage, e.g. the reservation file." },
        { t: "Arrows show the flow of data.", c: true, p: 280, e: "Arrows are labelled with the data that flows (request, response, …)." }
      ]
    },
    {
      id: "F11-06",
      section: "11.2 Analysis Phase",
      q: "Which of the following modeling tools does the textbook present for **procedure-oriented** (structured) analysis?",
      options: [
        { t: "Data flow diagram", c: true, p: 280, e: "DFDs are a procedure-oriented analysis tool." },
        { t: "State diagram", c: true, p: 281, e: "State diagrams are used when an entity's state changes in response to events." },
        { t: "Use-case diagram", c: false, p: 281, e: "Use-case diagrams belong to object-oriented analysis." },
        { t: "Class diagram", c: false, p: 282, e: "Class diagrams belong to object-oriented analysis." },
        { t: "Structure chart", c: false, p: 283, e: "Structure charts are a procedure-oriented DESIGN tool, not an analysis tool." }
      ]
    },
    {
      id: "F11-07",
      section: "11.2 Analysis Phase",
      q: "Which of the following statements about **use-case diagrams** are true?",
      options: [
        { t: "A use-case diagram gives the user's view of a system.", c: true, p: 281, e: "It shows how users communicate with the system." },
        { t: "Its four components are system, use cases, actors and relationships.", c: true, p: 281, e: "These are the four components named in the book." },
        { t: "An actor, drawn as a stick figure, must always be a human being.", c: false, p: 281, e: "An actor is someone or something that uses the system; it need not be human." },
        { t: "The system is drawn as a rectangle and use cases as rounded rectangles.", c: true, p: 281, e: "Rectangle = system; rounded rectangles = use cases (actions in the system)." },
        { t: "It shows how data moves between processes and data stores.", c: false, p: 280, e: "That is a data flow diagram." }
      ]
    },
    {
      id: "F11-08",
      section: "11.2 Analysis Phase",
      q: "Consider the state diagram of the one-passenger old-style elevator (RF = requested floor, CF = current floor). Which of the following statements are true?",
      options: [
        { t: "Parked at CF = 3 with a request RF = 3, the elevator stays in the Parked state.", c: true, p: 281, e: "If RF = CF the request is ignored and the elevator remains parked." },
        { t: "Parked at CF = 3 with a request RF = 5, it enters the Moving up state.", c: true, p: 281, e: "RF > CF leads to Moving up." },
        { t: "Parked at CF = 3 with a request RF = 1, it enters the Moving down state.", c: true, p: 281, e: "RF < CF leads to Moving down." },
        { t: "While moving up, it accepts a new request for a lower floor and reverses direction.", c: false, p: 281, e: "Once moving it does not respond to any other request until it reaches the requested floor." },
        { t: "The diagram has three states: moving up, moving down and parked.", c: true, p: 281, e: "Each of the three states is drawn as a rounded rectangle." }
      ]
    },
    {
      id: "F11-09",
      section: "11.2 Analysis Phase",
      q: "Regarding the elevator class diagram and state charts in object-oriented analysis, which of the following statements are true?",
      options: [
        { t: "Elevator button and floor button are subclasses that inherit from a button class.", c: true, p: 282, e: "Figure 11.7 shows both button types inheriting from Button." },
        { t: "The relationship between the elevator class and each button class is one-to-one.", c: false, p: 282, e: "It is a one-to-many (has-a) relation: one elevator, many buttons." },
        { t: "A state chart is prepared for each class in the class diagram.", c: true, p: 283, e: "After the class diagram is finalized, a state chart is prepared per class (four for Figure 11.7)." },
        { t: "A state chart in OO analysis plays a different role from a state diagram in procedure-oriented analysis.", c: false, p: 283, e: "It plays the same role." },
        { t: "The class diagram is drawn before the use-case diagram is created.", c: false, p: 282, e: "The class diagram is described as the next step after the use-case diagram." }
      ]
    },
    {
      id: "F11-10",
      section: "11.2 Analysis Phase",
      q: "During object-oriented analysis of an ATM, an analyst wants to show how customers and bank staff interact with the system (withdraw cash, check balance, refill cash). Which diagram is most suitable?",
      options: [
        { t: "Use-case diagram", c: true, p: 281, e: "A use-case diagram shows how actors (users) communicate with the system through use cases." },
        { t: "Data flow diagram", c: false, p: 280, e: "A DFD shows movement of data and belongs to procedure-oriented analysis." },
        { t: "Structure chart", c: false, p: 283, e: "A structure chart shows module relations in procedure-oriented design." },
        { t: "State chart", c: false, p: 283, e: "A state chart models the states of one class, not user interaction." },
        { t: "Entity–relationship diagram", c: false, p: 280, e: "An ER diagram models entities and their relationships (database design)." }
      ]
    },
    {
      id: "F11-11",
      section: "11.2 Analysis Phase",
      q: "Which of the following task–tool pairings are appropriate?",
      options: [
        { t: "Showing how a reservation request travels from a guest through a process to a reservation file — data flow diagram", c: true, p: 280, e: "Exactly the hotel booking DFD example (Figure 11.4)." },
        { t: "Modeling entities such as Book and Member and their relationships for a library database — entity–relationship diagram", c: true, p: 280, e: "ER diagrams are an analysis tool also used in database design." },
        { t: "Showing the hierarchy of modules (Turn on, Move, Turn off) of the elevator program — structure chart", c: true, p: 283, e: "Figure 11.8 is a structure chart of these modules." },
        { t: "Showing how an actor communicates with the system — class diagram", c: false, p: 281, e: "That is a use-case diagram." },
        { t: "Listing the attributes and methods of each class — use-case diagram", c: false, p: 284, e: "Attributes and methods are detailed in class diagrams during object-oriented design." }
      ]
    },
    {
      id: "F11-12",
      section: "11.3 Design Phase",
      q: "Which of the following are tools/products of the **design** phase (rather than the analysis phase) in the textbook?",
      options: [
        { t: "Structure chart", c: true, p: 283, e: "A common tool for showing module relations in procedure-oriented design." },
        { t: "Classes detailed with their attributes and methods", c: true, p: 284, e: "Object-oriented design elaborates the attributes and methods of each class (Figure 11.9)." },
        { t: "Data flow diagram", c: false, p: 280, e: "An analysis tool (procedure-oriented analysis)." },
        { t: "Use-case diagram", c: false, p: 281, e: "An analysis tool (object-oriented analysis)." },
        { t: "State diagram", c: false, p: 281, e: "An analysis tool (procedure-oriented analysis)." }
      ]
    },
    {
      id: "F11-13",
      section: "11.3 Design Phase",
      q: "Which of the following statements about modularity, coupling and cohesion are **NOT** true?",
      options: [
        { t: "Coupling is a measure of how tightly two modules are bound to each other.", c: false, p: 284, e: "True statement (so not an answer): this is the book's definition of coupling." },
        { t: "Loosely coupled modules are more likely to be reusable.", c: false, p: 284, e: "True statement (not an answer): reusability is one reason loose coupling is desirable." },
        { t: "The more tightly two modules are coupled, the more independent they are.", c: true, p: 284, e: "NOT true, so it is an answer: tighter coupling means LESS independence." },
        { t: "Loosely coupled modules are less likely to create errors in related modules.", c: false, p: 284, e: "True statement (not an answer)." },
        { t: "Cohesion between modules in a software system should be minimized.", c: true, p: 284, e: "NOT true, so it is an answer: cohesion must be maximized; coupling is what is minimized." }
      ]
    },
    {
      id: "F11-14",
      section: "11.3 Design Phase",
      q: "Coupling is often classified into types. Which of the following example–type pairings are correct?",
      options: [
        { t: "Modules exchange only the simple values each needs as parameters — data coupling", c: true, p: 284, e: "Data coupling is the loosest, most desirable type (classification not in this edition's text; standard SE terminology)." },
        { t: "A whole record is passed when the callee needs only one field — stamp coupling", c: true, p: 284, e: "Passing a composite structure of which only part is used is stamp coupling (not in this edition's text)." },
        { t: "A flag is passed that tells the called module which branch of its logic to execute — control coupling", c: true, p: 284, e: "Passing control information is control coupling (not in this edition's text)." },
        { t: "Two modules communicate through shared global variables — global coupling", c: true, p: 284, e: "Global (common) coupling; it is tighter than data/stamp/control (not in this edition's text)." },
        { t: "One module directly modifies the internal data of another module — data coupling", c: false, p: 284, e: "That is content coupling, the tightest and worst type (not in this edition's text)." }
      ]
    },
    {
      id: "F11-15",
      section: "11.3 Design Phase",
      q: "Two modules communicate through parameters. Which of the following statements are true?",
      options: [
        { t: "Pass-by-value gives looser coupling than pass-by-reference.", c: true, p: 284, e: "With pass-by-value the callee cannot change the caller's variable, so the modules are more independent (see Problem P11-2)." },
        { t: "Pass-by-reference lets the called module change the caller's data, which tightens coupling.", c: true, p: 284, e: "Shared access to the caller's variable binds the modules more tightly." },
        { t: "Replacing all parameters with global variables reduces coupling.", c: false, p: 284, e: "Global variables make modules depend on shared data, increasing coupling (not in the textbook)." },
        { t: "With loose coupling, a change can often be made in one module without modifying modules that do not need to change.", c: true, p: 284, e: "One of the three reasons the book gives for loose coupling." },
        { t: "Putting several unrelated jobs into one module increases its cohesion.", c: false, p: 284, e: "Unrelated elements in one module mean LOW cohesion (coincidental cohesion, not in the textbook)." }
      ]
    },
    {
      id: "F11-16",
      section: "11.3 Design Phase",
      q: "A module named Initialize opens all files, clears all counters and reads the system date. These actions are grouped only because they all happen at program start-up. Which type of cohesion does this module have?",
      options: [
        { t: "Functional cohesion", c: false, p: 284, e: "Functional cohesion means the module performs one single well-defined task (classification not in this edition's text)." },
        { t: "Sequential cohesion", c: false, p: 284, e: "Sequential: output of one action is the input of the next — not the case here (not in this edition's text)." },
        { t: "Temporal cohesion", c: true, p: 284, e: "Actions grouped because they occur at the same time (start-up) give temporal cohesion, a fairly weak type (not in this edition's text)." },
        { t: "Logical cohesion", c: false, p: 284, e: "Logical: similar kinds of actions selected by a flag — not the case here (not in this edition's text)." },
        { t: "Communicational cohesion", c: false, p: 284, e: "Communicational: actions operate on the same data — not the case here (not in this edition's text)." }
      ]
    },
    {
      id: "F11-17",
      section: "11.3 Design Phase",
      q: "In the object-oriented design of the old-style elevator (Figure 11.9), which of the following statements are true?",
      options: [
        { t: "A class is made of a set of attributes (variables) and a set of methods (functions).", c: true, p: 284, e: "OO design lists the details of these attributes and methods." },
        { t: "The Button class has an attribute status whose value is on or off.", c: true, p: 284, e: "Figure 11.9: Button — status: (on, off); methods turnOn, turnOff." },
        { t: "The Elevator class is a subclass of the Button class.", c: false, p: 282, e: "Only elevator button and floor button inherit from Button; Elevator has-a buttons." },
        { t: "The Elevator class has the methods turnOn and turnOff.", c: false, p: 284, e: "Elevator's methods are moveUp and moveDown; turnOn/turnOff belong to the button classes." },
        { t: "Object-oriented design produces a data flow diagram for each class.", c: false, p: 284, e: "OO design elaborates class details; DFDs are a procedure-oriented analysis tool." }
      ]
    },
    {
      id: "F11-18",
      section: "11.4 Implementation Phase",
      q: "Which of the following statements about the implementation phase are true?",
      options: [
        { t: "In the waterfall model, implementation starts after the design phase is completed.", c: true, p: 284, e: "Stated at the start of Section 11.4." },
        { t: "Programmers write code for modules in procedure-oriented design, or program units for classes in OO design.", c: true, p: 284, e: "These are the two cases of implementation." },
        { t: "A procedure-oriented implementation normally uses a purely procedural language such as C.", c: true, p: 285, e: "Choice of language section." },
        { t: "C++ is considered both a procedural and an object-oriented language.", c: true, p: 285, e: "The book mentions C++ as an example of both." },
        { t: "For object-oriented implementations, C++ and Java are common.", c: true, p: 285, e: "Both are named as common OO choices." }
      ]
    },
    {
      id: "F11-19",
      section: "11.4 Implementation Phase",
      q: "Which of the following are sub-factors of **operability** in the textbook's software quality model?",
      options: [
        { t: "Accuracy", c: true, p: 285, e: "Operability: accuracy, efficiency, reliability, security, timeliness, usability." },
        { t: "Efficiency", c: true, p: 285, e: "Listed under operability (Figure 11.10)." },
        { t: "Reliability", c: true, p: 285, e: "Listed under operability; the book calls it the sum of the other factors." },
        { t: "Security", c: true, p: 285, e: "Listed under operability: how easy it is for unauthorized people to access data." },
        { t: "Usability", c: true, p: 285, e: "Listed under operability; best measured by watching users." }
      ]
    },
    {
      id: "F11-20",
      section: "11.4 Implementation Phase",
      q: "Which of the following belong to **maintainability** in the textbook's software quality model?",
      options: [
        { t: "Changeability", c: true, p: 286, e: "Maintainability: changeability, correctability, flexibility, testability." },
        { t: "Correctability", c: true, p: 286, e: "Measured e.g. by mean time to recovery." },
        { t: "Flexibility", c: true, p: 286, e: "How easy it is to make the changes users request." },
        { t: "Testability", c: true, p: 286, e: "Test engineers use checklists to assess it." },
        { t: "Reusability", c: false, p: 286, e: "Reusability belongs to transferability (with interoperability and portability)." }
      ]
    },
    {
      id: "F11-21",
      section: "11.4 Implementation Phase",
      q: "Which of the following scenario–quality factor pairings are correct?",
      options: [
        { t: "The time needed to get a program back into operation after it fails — correctability", c: true, p: 286, e: "Mean time to recovery is the book's measure of correctability." },
        { t: "Moving a program from one hardware platform to another without rewriting it — portability", c: true, p: 287, e: "Portability is the ability to move software between hardware platforms." },
        { t: "Copying a table from a word processor into a spreadsheet — interoperability", c: true, p: 287, e: "Interoperability is the capability of sending data to other systems." },
        { t: "A response must arrive within 1 second 95% of the time — reusability", c: false, p: 286, e: "That is the book's example of a measurable efficiency (performance) standard." },
        { t: "Checking whether the system requires passwords to identify users — usability", c: false, p: 286, e: "That is the book's security checklist example." }
      ]
    },
    {
      id: "F11-22",
      section: "11.4 Implementation Phase",
      q: "The metric \"mean time between failures\" is mentioned in the textbook as a measure related to which quality factors?",
      options: [
        { t: "Accuracy", c: true, p: 285, e: "Accuracy can be measured by MTBF, bugs per thousand lines of code, and user change requests." },
        { t: "Reliability", c: true, p: 286, e: "MTBF is named as the measure that speaks most directly to reliability." },
        { t: "Portability", c: false, p: 287, e: "Portability concerns moving software between hardware platforms." },
        { t: "Flexibility", c: false, p: 286, e: "Flexibility measures how easy it is to make requested changes." },
        { t: "Usability", c: false, p: 286, e: "Usability is best measured by watching users and interviewing them." }
      ]
    },
    {
      id: "F11-23",
      section: "11.5 Testing Phase",
      q: "Which methods are used in **black-box** testing?",
      options: [
        { t: "Exhaustive testing", c: true, p: 289, e: "Testing all possible input values; the best but often impractical black-box method." },
        { t: "Condition testing", c: false, p: 288, e: "Condition testing is part of control structure testing, a glass-box method." },
        { t: "Random testing", c: true, p: 289, e: "A subset of input values, distributed over the input domain, is tested." },
        { t: "Loop testing", c: false, p: 289, e: "Loop testing is part of control structure testing, a glass-box method." },
        { t: "Boundary-value testing", c: true, p: 289, e: "Errors often occur at boundary values, so these are tested (Figure 11.11: boundary value analysis)." }
      ]
    },
    {
      id: "F11-24",
      section: "11.5 Testing Phase",
      q: "Which of the following statements about **glass-box** testing are true?",
      options: [
        { t: "It is also called white-box testing and is based on knowing the internal structure of the software.", c: true, p: 287, e: "The tester knows everything inside the 'glass box'." },
        { t: "Basis path testing creates test cases that execute every statement at least once.", c: true, p: 287, e: "Proposed by Tom McCabe; uses graph theory and cyclomatic complexity." },
        { t: "Control structure testing is more comprehensive than basis path testing and includes it.", c: true, p: 288, e: "Stated directly in the book." },
        { t: "Condition testing, data flow testing and loop testing are categories of control structure testing.", c: true, p: 288, e: "These are the three categories described." },
        { t: "It tests only inputs and outputs without knowing how the software works.", c: false, p: 289, e: "That describes black-box testing." }
      ]
    },
    {
      id: "F11-25",
      section: "11.5 Testing Phase",
      q: "Basis path testing uses cyclomatic complexity to find the number of independent paths. A module's flow graph is given below (9 nodes; 2 is a while-loop test, 3 an if-else, 7 an if). Using V(G) = E − N + 2, how many independent paths are in the basis path set?",
      code: "Edges:\n1->2   2->3   2->7\n3->4   3->5   4->6\n5->6   6->2   7->8\n7->9   8->9",
      options: [
        { t: "2", c: false, p: 288, e: "E = 11, N = 9, so V(G) = 11 − 9 + 2 = 4, not 2." },
        { t: "3", c: false, p: 288, e: "3 is the answer for the book's Figure 11.12 (10 edges, 9 nodes); this graph has an extra decision." },
        { t: "4", c: true, p: 288, e: "E = 11, N = 9: V(G) = 11 − 9 + 2 = 4 (equivalently 3 decision nodes + 1). The formula itself is not given in the textbook." },
        { t: "5", c: false, p: 288, e: "There are only 3 decision nodes (2, 3, 7), giving 4 independent paths." },
        { t: "11", c: false, p: 288, e: "11 is the number of edges, not the number of independent paths." }
      ]
    },
    {
      id: "F11-26",
      section: "11.5 Testing Phase",
      q: "A module requires an input x ≥ 100, but the programmer mistakenly wrote the condition as x > 100. Which single test input reveals this bug?",
      options: [
        { t: "x = 99", c: false, p: 289, e: "99 ≥ 100 and 99 > 100 are both false, so both versions behave the same." },
        { t: "x = 100", c: true, p: 289, e: "100 ≥ 100 is true but 100 > 100 is false; testing the boundary value exposes the bug, as the book's example explains." },
        { t: "x = 101", c: false, p: 289, e: "Both conditions are true for 101." },
        { t: "x = 150", c: false, p: 289, e: "Both conditions are true for 150." },
        { t: "x = 1000", c: false, p: 289, e: "Both conditions are true for 1000." }
      ]
    },
    {
      id: "F11-27",
      section: "11.5 Testing Phase",
      q: "The input to a program is two integers, each in the range 0 to 999 (inclusive), plus a one-bit flag. Which of the following statements are true?",
      options: [
        { t: "Exhaustive testing of all input combinations requires 2,000,000 test cases.", c: true, p: 289, e: "1000 × 1000 × 2 = 2,000,000." },
        { t: "Exhaustive testing requires 1000 + 1000 + 2 = 2,002 test cases.", c: false, p: 289, e: "Combinations multiply: 1000 × 1000 × 2 = 2,000,000." },
        { t: "Exhaustive testing is the best black-box method but is often impractical when the input domain is huge.", c: true, p: 289, e: "Stated in the exhaustive testing section." },
        { t: "In random testing, the chosen subset should be distributed over the input domain.", c: true, p: 289, e: "The book stresses distributing the subset over the domain." },
        { t: "Random number generators can be very helpful for selecting random test values.", c: true, p: 289, e: "Stated in the random testing section." }
      ]
    },
    {
      id: "F11-28",
      section: "11.6 Documentation",
      q: "Which of the following statements about software documentation are true?",
      options: [
        { t: "Documentation is an ongoing process that stops only when the package becomes obsolete.", c: true, p: 289, e: "Problems after release and all modifications must also be documented." },
        { t: "Three separate sets are usually prepared: user, system and technical documentation.", c: true, p: 289, e: "These are the three sets named in the book." },
        { t: "System documentation should exist for all four phases of system development.", c: true, p: 290, e: "Analysis, design, implementation and testing are all documented, including unfavorable test results." },
        { t: "Technical documentation describes the installation and servicing of the software system.", c: true, p: 290, e: "Installation documentation and service documentation." },
        { t: "A good user guide can be a powerful marketing tool.", c: true, p: 290, e: "The book says good user documentation will definitely increase sales." }
      ]
    }
  ]
});
