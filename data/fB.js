/*
 * Foundations Appendix B — Unified Modeling Language (UML)
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Views (Figure B.1): user (use-case), structural (class), behavioral (collaboration, state, sequence, activity),
 * implementation (component, deployment).
 */
QuizBank.register({
  id: "fB",
  title: "Foundations Appendix B — Unified Modeling Language (UML)",
  pdfOffset: 546,
  questions: [
    // ---------------- Introduction: UML views ----------------
    {
      id: "FB-01",
      section: "B Introduction — UML Views",
      q: "According to the textbook, which of the following are views (levels of abstraction) provided by UML?",
      options: [
        { t: "User view", c: true, p: 547,
          e: "Correct. The user view shows the interaction of the user with the system (use-case diagrams)." },
        { t: "Structural view", c: true, p: 547,
          e: "Correct. The structural view shows the static structure of the system (class diagrams)." },
        { t: "Behavioral view", c: true, p: 547,
          e: "Correct. The behavioral view shows how objects behave (collaboration, sequence, state and activity diagrams)." },
        { t: "Implementation view", c: true, p: 547,
          e: "Correct. The implementation view shows how the system is implemented (component and deployment diagrams)." },
        { t: "Network view", c: false, p: 547,
          e: "Incorrect. Figure B.1 lists only four views; there is no network view (not in the textbook)." }
      ]
    },
    {
      id: "FB-02",
      section: "B Introduction — UML Views",
      q: "Which of the following diagram → view pairings are correct according to the textbook?",
      options: [
        { t: "Use-case diagram → user view", c: true, p: 547,
          e: "Correct. The user view is represented by use-case diagrams." },
        { t: "Class diagram → structural view", c: true, p: 547,
          e: "Correct. The structural view is represented by class diagrams." },
        { t: "Sequence diagram → implementation view", c: false, p: 547,
          e: "Incorrect. Sequence diagrams belong to the behavioral view." },
        { t: "Collaboration diagram → structural view", c: false, p: 547,
          e: "Incorrect. Although it resembles a class diagram, the collaboration diagram belongs to the behavioral view." },
        { t: "Component diagram → behavioral view", c: false, p: 547,
          e: "Incorrect. Component diagrams belong to the implementation view." }
      ]
    },
    {
      id: "FB-03",
      section: "B Introduction — UML Views",
      q: "Which of the following diagrams belong(s) to the implementation view?",
      options: [
        { t: "Component diagram", c: true, p: 558,
          e: "Correct. The implementation view uses component diagrams and deployment diagrams." },
        { t: "Deployment diagram", c: true, p: 559,
          e: "Correct. A deployment diagram shows nodes connected by communication links; it is part of the implementation view." },
        { t: "Activity diagram", c: false, p: 547,
          e: "Incorrect. Activity diagrams belong to the behavioral view." },
        { t: "Use-case diagram", c: false, p: 547,
          e: "Incorrect. Use-case diagrams are the only diagram of the user view." },
        { t: "Class diagram", c: false, p: 549,
          e: "Incorrect. Class diagrams are the only diagram of the structural view." }
      ]
    },
    // ---------------- B.1 The User View ----------------
    {
      id: "FB-04",
      section: "B.1 The User View",
      q: "Which of the following statements about use-case diagrams are true?",
      options: [
        { t: "An actor is always a human being.", c: false, p: 548,
          e: "Incorrect. Actors are drawn as stick figures but an actor is someone or something that uses the system; it need not be human." },
        { t: "A use case is drawn as a rectangle with rounded corners.", c: true, p: 548,
          e: "Correct. Each use case (one action users can take) is a rounded rectangle." },
        { t: "The system's name is written inside the box at its center.", c: false, p: 548,
          e: "Incorrect. The system is a rectangular box with its name written outside the box in the top-left corner." },
        { t: "An actor can relate to multiple use cases, and a use case can be used by multiple actors.", c: true, p: 548,
          e: "Correct. Relationships (lines between actors and use cases) are not limited to one-to-one." },
        { t: "The use-case diagram is the only type of diagram in the user view.", c: true, p: 548,
          e: "Correct. There is only one type of diagram in the user view: the use-case diagram." }
      ]
    },
    {
      id: "FB-05",
      section: "B.1 The User View",
      q: "A use-case diagram is described below. Which of the following statements are true?",
      code: "System box (name at top-left): Library system\nStick figures: Librarian, Member, PaymentGateway\nRounded rectangles: Borrow book, Return book, Pay fine\nLines: Member - Borrow book\n       Member - Return book\n       Member - Pay fine\n       Librarian - Borrow book\n       PaymentGateway - Pay fine",
      options: [
        { t: "PaymentGateway is an actor even though it is not a person.", c: true, p: 548,
          e: "Correct. An actor is someone or something that uses the system; stick figures do not necessarily represent humans." },
        { t: "The use case \"Pay fine\" is used by two actors.", c: true, p: 548,
          e: "Correct. Member and PaymentGateway are both connected to Pay fine; a use case can be used by multiple actors." },
        { t: "Member relates to three use cases.", c: true, p: 548,
          e: "Correct. Member is connected to Borrow book, Return book and Pay fine." },
        { t: "\"Library system\" is a use case.", c: false, p: 548,
          e: "Incorrect. Library system is the system (the rectangular box); use cases are the rounded rectangles inside it." },
        { t: "\"Librarian\" is a use case.", c: false, p: 548,
          e: "Incorrect. Librarian is drawn as a stick figure, so it is an actor." }
      ]
    },
    // ---------------- B.2 The Structural View ----------------
    {
      id: "FB-06",
      section: "B.2 The Structural View",
      q: "Which of the following statements about class diagrams are true?",
      options: [
        { t: "An attribute is a property of a class, and its type is the type of data used to represent it.", c: true, p: 549,
          e: "Correct. E.g. Person has attributes name: string and age: integer." },
        { t: "A class diagram shows how objects change state over time.", c: false, p: 549,
          e: "Incorrect. A class diagram shows the static structure of the system; state changes are shown in state diagrams (behavioral view)." },
        { t: "Attributes and methods are listed together in the same compartment.", c: false, p: 549,
          e: "Incorrect. Attributes and methods are listed in separate compartments (Figure B.5)." },
        { t: "A method is a procedure that can be used by an object or applied to an object.", c: true, p: 549,
          e: "Correct. In other words, an object is either a doer or a receiver." },
        { t: "The symbol for a class is a rectangle with rounded corners.", c: false, p: 549,
          e: "Incorrect. A class is a (plain) rectangle with the class name inside; rounded rectangles are used for use cases, states and activities." }
      ]
    },
    {
      id: "FB-07",
      section: "B.2 The Structural View",
      q: "A class diagram has the associations below (the multiplicity next to a class tells how many objects of that class relate to one object at the other end). Which of the following situations are allowed by the diagram?",
      code: "Library  1 ------ has ------ *     Book\nMember   0..1 --- borrows --- 0..3  Book\nLibrary  1 ------ has ------ 1..*  Librarian",
      options: [
        { t: "A member borrows 3 books at the same time.", c: true, p: 550,
          e: "Allowed. The Book end of 'borrows' is 0..3, so one member may hold 0 to 3 books." },
        { t: "A member borrows 4 books at the same time.", c: false, p: 550,
          e: "Not allowed. 4 exceeds the upper bound 3 of the range 0..3 (range notation like the book's 1...5)." },
        { t: "One book is borrowed by two members at the same time.", c: false, p: 550,
          e: "Not allowed. The Member end of 'borrows' is 0..1, so a book is borrowed by at most one member." },
        { t: "A library that currently has no books.", c: true, p: 550,
          e: "Allowed. The asterisk (*) means many, which includes zero." },
        { t: "A library with exactly one librarian.", c: true, p: 550,
          e: "Allowed. 1..* means at least one librarian per library, so one is enough (zero would not be)." }
      ]
    },
    {
      id: "FB-08",
      section: "B.2 The Structural View",
      q: "Figure B.7 shows Car and Truck inheriting from Vehicle, and Tank inheriting from both Weapon and Vehicle. Which of the following statements are true?",
      options: [
        { t: "Car and Truck inheriting from Vehicle is an example of single inheritance.", c: true, p: 551,
          e: "Correct. Two subclasses each inherit one superclass (Figure B.7a)." },
        { t: "Tank inheriting from Weapon and Vehicle is an example of multiple inheritance.", c: true, p: 551,
          e: "Correct. One subclass inherits two superclasses (Figure B.7b)." },
        { t: "A subclass normally has some attributes and methods of its own.", c: true, p: 550,
          e: "Correct. A subclass inherits from its superclasses but normally adds its own characteristics." },
        { t: "A superclass inherits the characteristics of its subclasses.", c: false, p: 550,
          e: "Incorrect. Inheritance goes the other way: the subclass inherits from its superclasses." },
        { t: "A subclass inherits only the attributes of its superclass, not its methods.", c: false, p: 550,
          e: "Incorrect. A subclass inherits both attributes and methods of all its superclasses." }
      ]
    },
    {
      id: "FB-09",
      section: "B.2 The Structural View",
      q: "Which of the following scenarios describe a generalization (an \"is-a\" relationship between a subclass and a superclass)?",
      options: [
        { t: "A Car is a kind of Vehicle.", c: true, p: 550,
          e: "Correct. Car is a subclass of the superclass Vehicle (Figure B.7)." },
        { t: "A Manager is a kind of Employee, with an extra bonus attribute.", c: true, p: 550,
          e: "Correct. Manager inherits Employee's attributes and methods and adds its own, which is generalization." },
        { t: "A University has many Professors.", c: false, p: 550,
          e: "Incorrect. This is an association (University 1 — * Professor in Figure B.6), not is-a." },
        { t: "A House is made of Rooms that are destroyed when the House is destroyed.", c: false, p: 550,
          e: "Incorrect. This is a composition, a strong whole-part relationship (not in the textbook), not generalization." },
        { t: "A Team groups Players who still exist if the Team is dissolved.", c: false, p: 550,
          e: "Incorrect. This is an aggregation, a weak whole-part relationship (not in the textbook), not generalization." }
      ]
    },
    {
      id: "FB-10",
      section: "B.2 The Structural View",
      q: "Which of the following UML notations are correctly matched with their meanings?",
      options: [
        { t: "Solid line between two classes → association", c: true, p: 550,
          e: "Correct. An association (conceptual relation between two classes) is shown by a solid line." },
        { t: "Dashed line with an arrow → dependency", c: true, p: 558,
          e: "Correct. The textbook uses a dashed arrowed line for dependencies between components (Figure B.19)." },
        { t: "+ before a member name → public visibility", c: true, p: 549,
          e: "Correct (not in the textbook). In UML class compartments + marks public members." },
        { t: "- before a member name → private visibility", c: true, p: 549,
          e: "Correct (not in the textbook). In UML class compartments - marks private members (# protected, ~ package)." },
        { t: "* at an association end → exactly one object", c: false, p: 550,
          e: "Incorrect. The asterisk means many (e.g. a university has many professors)." }
      ]
    },
    // ---------------- B.3.1 Collaboration diagrams ----------------
    {
      id: "FB-11",
      section: "B.3.1 Collaboration Diagrams",
      q: "Which of the following statements about collaboration diagrams are **NOT** true?",
      options: [
        { t: "A collaboration diagram shows relationships between classes rather than between objects.", c: true, p: 551,
          e: "NOT true, so select it. It is the reverse: a class diagram relates classes, a collaboration diagram relates objects (instances of classes)." },
        { t: "An anonymous object of class Person is written as :Person.", c: false, p: 551,
          e: "True, so not selected. For an anonymous object the object name before the colon is left out." },
        { t: "A link is an instance of an association in a class diagram.", c: false, p: 552,
          e: "True, so not selected. Objects are related to each other using links." },
        { t: "Object symbols in collaboration diagrams commonly include methods and operations.", c: true, p: 552,
          e: "NOT true, so select it. An object symbol can include methods, but that is not common in a collaboration diagram." },
        { t: "The two stereotype notations for links are local and parameter.", c: false, p: 552,
          e: "True, so not selected. Local: one object uses the other as a local variable; parameter: as a parameter." }
      ]
    },
    {
      id: "FB-12",
      section: "B.3.1 Collaboration Diagrams",
      q: "Using the textbook's notation, which symbol represents an anonymous object instantiated from the class Printer?",
      options: [
        { t: ":Printer", c: true, p: 551,
          e: "Correct. Object name, colon, class name; for an anonymous object the name is left out (like :Person in Figure B.8)." },
        { t: "Printer:", c: false, p: 551,
          e: "Incorrect. The class name comes after the colon, not before it." },
        { t: "Printer", c: false, p: 549,
          e: "Incorrect. A rectangle containing only the name is the symbol for the class itself." },
        { t: "<<Printer>>", c: false, p: 552,
          e: "Incorrect. Double angle brackets denote a stereotype, e.g. <<stereotype>> on a link." },
        { t: "anonymous:Printer", c: false, p: 551,
          e: "Incorrect. This would be an object whose name is 'anonymous'; anonymous objects simply omit the name." }
      ]
    },
    {
      id: "FB-13",
      section: "B.3.1 Collaboration Diagrams",
      q: "In a collaboration diagram, a message sent from one object to another can be used to:",
      options: [
        { t: "represent an event sent from the first object to the second", c: true, p: 552,
          e: "Correct. A message can represent an event." },
        { t: "invoke a method in the second object", c: true, p: 552,
          e: "Correct. E.g. an :Editor object sends print to a :Printer object (Figure B.11)." },
        { t: "create another object", c: true, p: 552,
          e: "Correct. An object can create another object using a message." },
        { t: "destroy another object", c: true, p: 552,
          e: "Correct. An object can also destroy another object using a message." },
        { t: "All of the above", c: true, p: 552,
          e: "Correct. All four uses are given in the textbook; messages are drawn as arrows over the link between objects." }
      ]
    },
    // ---------------- B.3.2 State diagrams ----------------
    {
      id: "FB-14",
      section: "B.3.2 State Diagrams",
      q: "Which of the following statements about state diagrams are true?",
      options: [
        { t: "The start state, a black circle, is allowed only once in the diagram.", c: true, p: 553,
          e: "Correct. Only one start state is allowed." },
        { t: "The stop state, a solid black circle inside another circle, can be repeated.", c: true, p: 553,
          e: "Correct. Unlike the start state, the stop state may appear more than once." },
        { t: "An intermediate state is a rounded rectangle with the state name inside.", c: true, p: 553,
          e: "Correct." },
        { t: "A decision point is drawn as a diamond.", c: true, p: 553,
          e: "Correct. A transition can take several paths based on data or conditions in the object." },
        { t: "Only one transition can leave a state, but several can arrive at it.", c: false, p: 553,
          e: "Incorrect. It is the reverse: one or more transitions can leave a state; only one transition can arrive at a state. (This follows the textbook p.555 wording. Standard UML actually allows several transitions to enter a state; the point tested here is the book's rule, which is the reverse of this statement.)" }
      ]
    },
    {
      id: "FB-15",
      section: "B.3.2 State Diagrams",
      q: "A transition in a state diagram is labelled as below. Which of the following statements are true?",
      code: "withdraw (amount) [amount < balance] / subtract (balance)",
      options: [
        { t: "withdraw is the event; it names the operation in the class that handles the event.", c: true, p: 553,
          e: "Correct. An event is a string defining the operation that handles it." },
        { t: "amount is a formal parameter passed to the operation.", c: true, p: 553,
          e: "Correct. Parentheses after the event contain the formal parameters." },
        { t: "[amount < balance] is a condition on the event.", c: true, p: 553,
          e: "Correct. An event can have a condition enclosed in brackets." },
        { t: "subtract (balance) is the action triggered by the event.", c: true, p: 554,
          e: "Correct. The action names an event to invoke on a target object, with parameters in parentheses." },
        { t: "The forward slash separates the event from the action.", c: true, p: 554,
          e: "Correct. Compare the book's example deposit (amount) / add (balance)." }
      ]
    },
    {
      id: "FB-16",
      section: "B.3.2 State Diagrams",
      q: "A designer wants to model how a single washing-machine object moves from wash to rinse to spin in response to triggers from a timer. Which UML diagram is the best fit?",
      options: [
        { t: "State diagram", c: true, p: 553,
          e: "Correct. A state diagram shows changes in the states of a single object in response to events (the book uses this exact washing-machine example)." },
        { t: "Use-case diagram", c: false, p: 548,
          e: "Incorrect. A use-case diagram shows how users communicate with the system, not one object's states." },
        { t: "Class diagram", c: false, p: 549,
          e: "Incorrect. A class diagram shows static structure, not state changes." },
        { t: "Component diagram", c: false, p: 558,
          e: "Incorrect. A component diagram shows software components and their dependencies." },
        { t: "Deployment diagram", c: false, p: 559,
          e: "Incorrect. A deployment diagram shows nodes connected by communication links." }
      ]
    },
    // ---------------- B.3.3 Sequence diagrams ----------------
    {
      id: "FB-17",
      section: "B.3.3 Sequence Diagrams",
      q: "Which of the following statements about sequence diagrams are true?",
      options: [
        { t: "Objects (or actors) are listed as columns and time flows notionally downwards.", c: true, p: 554,
          e: "Correct. Time is represented by a vertical broken line." },
        { t: "Messages are shown as horizontal arrowed lines.", c: true, p: 555,
          e: "Correct. They show the interaction between objects (or actors)." },
        { t: "An activation (a narrow solid rectangle) marks the time when the object is idle.", c: false, p: 555,
          e: "Incorrect. Activation shows when the object is involved in an activity, i.e. NOT idle (including while waiting for a response)." },
        { t: "A lifeline extends to the point where the object is no longer active.", c: true, p: 555,
          e: "Correct. The vertical line represents the lifespan of the participant." },
        { t: "Actors cannot appear in a sequence diagram; only objects can.", c: false, p: 555,
          e: "Incorrect. Actors can communicate with objects, so they can be part of a sequence diagram (same stick figure as in use-case diagrams)." }
      ]
    },
    // ---------------- B.3.4 Activity diagrams / B.3.5 Swimlanes ----------------
    {
      id: "FB-18",
      section: "B.3.4 Activity Diagrams",
      q: "Which of the following statements about activity diagrams are true?",
      options: [
        { t: "In object-oriented programming, an activity diagram replaces a traditional flowchart.", c: true, p: 556,
          e: "Correct. It breaks a complex operation or process into simpler ones." },
        { t: "It can show both sequential and concurrent (parallel) flow control.", c: true, p: 556,
          e: "Correct. A traditional flowchart shows only sequential flow control." },
        { t: "A thick line shows a fork or a join in parallel processing.", c: true, p: 557,
          e: "Correct. A fork starts two or more threads; a join ends them." },
        { t: "As a decision point, a diamond has one entry and two or more exits.", c: true, p: 557,
          e: "Correct. As a merge point it has two or more entries and only one exit." },
        { t: "Swimlanes can be added to show which object or actor performs each activity.", c: true, p: 557,
          e: "Correct. Swimlanes show that more than one object or actor is involved (Figure B.18)." }
      ]
    },
    // ---------------- B.4 The Implementation View ----------------
    {
      id: "FB-19",
      section: "B.4 The Implementation View",
      q: "Which of the following statements about the implementation view are **NOT** true?",
      options: [
        { t: "A component is drawn as a rectangle with two small rectangles on its left edge.", c: false, p: 558,
          e: "True, so not selected." },
        { t: "A dependency between components is a dashed line with an arrow, possibly stereotyped (e.g. <<report>>).", c: false, p: 558,
          e: "True, so not selected." },
        { t: "In a deployment diagram, a node is drawn as a cuboid.", c: false, p: 559,
          e: "True, so not selected. Communication links are lines connecting the nodes." },
        { t: "A node can include one or more components.", c: false, p: 559,
          e: "True, so not selected." },
        { t: "The deployment diagram belongs to the behavioral view.", c: true, p: 558,
          e: "NOT true, so select it. Component and deployment diagrams form the implementation view." }
      ]
    },
    {
      id: "FB-20",
      section: "B.4 The Implementation View",
      q: "Which of the following modelling tasks are correctly matched with a suitable UML diagram?",
      options: [
        { t: "Show the main office and regional offices (nodes) and the links between them → deployment diagram", c: true, p: 559,
          e: "Correct. Like Figure B.20 (Main office, Africa, Europe, Asia), a deployment diagram shows nodes and communication links." },
        { t: "Show software components (e.g. Mail list, ZIP sort) and the dependencies among them → component diagram", c: true, p: 558,
          e: "Correct. This is exactly what a component diagram shows (Figure B.19)." },
        { t: "Show the time-ordered messages exchanged between an actor and several objects → sequence diagram", c: true, p: 554,
          e: "Correct. A sequence diagram shows interaction between objects (or actors) over time." },
        { t: "Show which actions each kind of user can perform with the system → class diagram", c: false, p: 548,
          e: "Incorrect. This is the user view, shown by a use-case diagram." },
        { t: "Break a process into steps, some run in parallel, with the responsible object for each → activity diagram with swimlanes", c: true, p: 557,
          e: "Correct. Activity diagrams show concurrent flow, and swimlanes show which object or actor performs each activity." }
      ]
    }
  ]
});
