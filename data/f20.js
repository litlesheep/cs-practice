/*
 * Foundations Ch 20 — Artificial Intelligence
 */
QuizBank.register({
  id: "f20",
  title: "Foundations Ch 20 — Artificial Intelligence",
  pdfOffset: 470,
  questions: [
    {
      id: "F20-01",
      section: "20.1 Introduction",
      q: "Which of the following statements about the definition and history of artificial intelligence are true?",
      options: [
        { t: "AI is the study of programmed systems that can simulate, to some extent, human perceiving, thinking, learning and acting.", c: true, p: 482, e: "This is the working definition the textbook adopts." },
        { t: "Its roots go back to Aristotle, who invented the concept of logical reasoning.", c: true, p: 482, e: "The book traces AI's roots back about 2400 years to Aristotle's logical reasoning." },
        { t: "George Boole's algebra (19th century) laid the foundation of computer circuits.", c: true, p: 482, e: "Boolean algebra is mentioned as one of the historical roots." },
        { t: "The term 'artificial intelligence' was coined by John McCarthy in 1956.", c: true, p: 482, e: "McCarthy first used the term in 1956." },
        { t: "The main idea of a thinking machine came from Alan Turing.", c: true, p: 482, e: "Turing, who proposed the Turing test, gave the main idea of a thinking machine." }
      ]
    },
    {
      id: "F20-02",
      section: "20.1 Introduction",
      q: "Which of the following statements about the Turing test are true?",
      options: [
        { t: "It was proposed by Alan Turing in 1950 as a definition of intelligence in a machine.", c: true, p: 482, e: "Turing proposed the test in 1950." },
        { t: "An interrogator receives two sets of answers without knowing which came from the human and which from the computer.", c: true, p: 482, e: "Questions go to both a human and a computer; the source of each answer set is hidden from the interrogator." },
        { t: "The computer passes if the interrogator correctly identifies which answers came from the computer.", c: false, p: 482, e: "It is the opposite: the computer passes if the interrogator can NOT definitely tell which set came from the computer." },
        { t: "The test compares the processing speed of a computer with that of a human.", c: false, p: 482, e: "The test compares intelligent behavior, not speed." },
        { t: "The computer must control a humanoid robot body to take the test.", c: false, p: 482, e: "Only written question-and-answer exchanges are involved; no physical body is needed." }
      ]
    },
    {
      id: "F20-03",
      section: "20.1 Introduction",
      q: "Which of the following are examples of **physical** agents (rather than software agents)?",
      options: [
        { t: "A robot that welds or paints parts on a manufacturing line", c: true, p: 483, e: "Simple manufacturing robots (assembling, welding, painting) are physical agents." },
        { t: "A mobile robot used underwater to prospect for oil", c: true, p: 483, e: "Given as an example of a mobile physical agent." },
        { t: "A humanoid robot designed to behave like a human", c: true, p: 483, e: "A humanoid robot is an autonomous mobile robot, i.e., a physical agent." },
        { t: "A program that sorts received emails into junk, important, very important, ...", c: false, p: 483, e: "This is the textbook's example of a software agent." },
        { t: "A web search engine that finds sites about a requested subject", c: false, p: 483, e: "Also an example of a software agent (a set of programs)." }
      ]
    },
    {
      id: "F20-04",
      section: "20.1 Introduction",
      q: "An intelligent agent is a system that perceives its environment, learns from it and interacts with it intelligently. Into which two broad categories does the textbook divide intelligent agents?",
      options: [
        { t: "Software agents", c: true, p: 482, e: "One of the two broad categories: a set of programs designed to do particular tasks." },
        { t: "Physical agents", c: true, p: 482, e: "The other category: programmable systems (robots) that perform tasks." },
        { t: "Agency", c: false, p: 482, e: "Not a category of intelligent agents in the textbook (not in the textbook)." },
        { t: "AI ecosystem", c: false, p: 482, e: "Not used in the textbook to classify intelligent agents (not in the textbook)." },
        { t: "Autonomous system", c: false, p: 482, e: "Not one of the textbook's two categories; the book only calls a humanoid robot 'autonomous' (not in the textbook as a category)." }
      ]
    },
    {
      id: "F20-05",
      section: "20.1 Introduction",
      q: "Which of the following statements about LISP and Prolog are true?",
      options: [
        { t: "LISP was invented by John McCarthy in 1958.", c: true, p: 483, e: "LISP (LISt Programming) dates from 1958." },
        { t: "LISP treats both data and programs as lists, so a LISP program can change itself.", c: true, p: 483, e: "This self-modification matches the idea of an agent that learns and improves." },
        { t: "A Prolog program builds a database of facts and a knowledge base of rules and answers questions by logical reasoning.", c: true, p: 483, e: "Prolog = programming in logic." },
        { t: "Drawbacks of LISP include slowness on long lists and complex syntax.", c: true, p: 483, e: "The book names sluggishness and syntax complexity as LISP's drawbacks." },
        { t: "Prolog is more efficient than C, C++ or Java for all complex AI problems.", c: false, p: 483, e: "The book says Prolog is not very efficient; some complex problems are solved more efficiently in C, C++ or Java." }
      ]
    },
    {
      id: "F20-06",
      section: "20.2 Knowledge Representation",
      q: "Which of the following is **NOT** one of the four common knowledge-representation methods described in the textbook?",
      options: [
        { t: "Semantic networks", c: false, p: 483, e: "One of the four methods (directed graphs)." },
        { t: "Frames", c: false, p: 483, e: "One of the four methods (records with slots)." },
        { t: "Predicate logic", c: false, p: 483, e: "One of the four methods; the most common one." },
        { t: "Rule-based systems", c: false, p: 483, e: "One of the four methods (if…then rules)." },
        { t: "Decision tables", c: true, p: 483, e: "Correct answer: decision tables are not among the four methods (not in the textbook)." }
      ]
    },
    {
      id: "F20-07",
      section: "20.2 Knowledge Representation",
      q: "Which of the following statements about semantic networks are true?",
      options: [
        { t: "A semantic network represents knowledge with a directed graph.", c: true, p: 484, e: "Vertices and directed edges (arrows) form the network." },
        { t: "Vertices represent concepts; edges represent relations between concepts.", c: true, p: 484, e: "Concepts are vertices, relations are edges." },
        { t: "A subclass edge is directed from the subclass to its superclass.", c: true, p: 484, e: "E.g. Dog → Mammal." },
        { t: "An instance edge is directed from the set to the instance that belongs to it.", c: false, p: 484, e: "Reversed: an instance edge goes from the instance to the set it belongs to (e.g. Roxy → Dog)." },
        { t: "An inheritance relation means all attributes of a class are present in an inherited class.", c: true, p: 484, e: "Inheritance lets new knowledge be inferred from the graph." }
      ]
    },
    {
      id: "F20-08",
      section: "20.2 Knowledge Representation",
      q: "Which of the following statements about frames are true?",
      options: [
        { t: "Frames represent the same knowledge as semantic networks but use data structures (records).", c: true, p: 484, e: "Graphs in semantic networks vs. records in frames." },
        { t: "A node of a semantic network becomes an object in a set of frames.", c: true, p: 485, e: "An object can define a class, a subclass or an instance." },
        { t: "Edges of a semantic network are translated into slots (fields) of the records.", c: true, p: 485, e: "Slots are the fields of the data structure." },
        { t: "Programs can handle semantic networks more easily than frames.", c: false, p: 485, e: "The reverse: an advantage of frames is that programs handle them more easily." },
        { t: "The value of a slot defines the type of the relationship, and its name completes the relationship.", c: false, p: 485, e: "Swapped: the slot NAME defines the type of relationship and the slot VALUE completes it." }
      ]
    },
    {
      id: "F20-09",
      section: "20.2 Knowledge Representation",
      q: "Which of the following propositional-logic operators are binary (take two sentences)?",
      options: [
        { t: "¬ (not)", c: false, p: 486, e: "¬ is the only unary operator of the five." },
        { t: "∨ (or)", c: true, p: 486, e: "Binary." },
        { t: "∧ (and)", c: true, p: 486, e: "Binary." },
        { t: "→ (if … then)", c: true, p: 486, e: "Binary." },
        { t: "↔ (if and only if)", c: true, p: 486, e: "Binary." }
      ]
    },
    {
      id: "F20-10",
      section: "20.2 Knowledge Representation",
      q: "Let A = true, B = false and C = true. Which of the following propositional sentences evaluate to **true**?",
      options: [
        { t: "A → B", c: false, p: 486, e: "T → F is false (the only false case of →)." },
        { t: "¬A ∨ C", c: true, p: 486, e: "¬A = F; F ∨ T = T." },
        { t: "(A ∧ B) → C", c: true, p: 486, e: "A ∧ B = F; F → T = T (a false antecedent makes → true)." },
        { t: "A ↔ ¬B", c: true, p: 486, e: "¬B = T; T ↔ T = T." },
        { t: "¬(B ∨ C)", c: false, p: 486, e: "B ∨ C = T; ¬T = F." }
      ]
    },
    {
      id: "F20-11",
      section: "20.2 Knowledge Representation",
      q: "Using truth tables, which of the following deductive arguments are **valid**?",
      options: [
        { t: "{P → Q, ¬Q} |- ¬P", c: true, p: 487, e: "Only row with both premisses true is P=F, Q=F, where ¬P = T; no counterexample, so valid." },
        { t: "{P → Q, ¬P} |- ¬Q", c: false, p: 487, e: "Counterexample P=F, Q=T: both premisses true but ¬Q is false." },
        { t: "{P ∨ Q, ¬P} |- Q", c: true, p: 487, e: "Same form as {H ∨ O, ¬H} |- O; the only row with true premisses is P=F, Q=T, where Q is true." },
        { t: "{P ∨ Q, P} |- Q", c: false, p: 487, e: "Counterexample P=T, Q=F: P ∨ Q and P true, Q false." },
        { t: "{P → Q, Q} |- P", c: false, p: 488, e: "Same form as the book's {R → C, C} |- R; counterexample P=F, Q=T." }
      ]
    },
    {
      id: "F20-12",
      section: "20.2 Knowledge Representation",
      q: "Let R = 'It is raining' and S = 'It is sunny'. Which formulas correctly express \"It is not true that if it is not raining, then it is sunny\"?",
      options: [
        { t: "¬(¬R → S)", c: true, p: 486, e: "Direct translation: negation of (¬R → S)." },
        { t: "¬R ∧ ¬S", c: true, p: 486, e: "¬R → S is equivalent to R ∨ S, so its negation is ¬R ∧ ¬S (truth-table equal in all 4 rows)." },
        { t: "¬(R ∨ S)", c: true, p: 486, e: "By De Morgan, ¬(R ∨ S) = ¬R ∧ ¬S, the same as the target." },
        { t: "¬R → ¬S", c: false, p: 486, e: "Differs at R=T, S=T: ¬R → ¬S = T but the target is F." },
        { t: "¬(R ∧ S)", c: false, p: 486, e: "Differs at R=T, S=F: ¬(R ∧ S) = T but the target ¬(F → F) = F." }
      ]
    },
    {
      id: "F20-13",
      section: "20.2 Knowledge Representation",
      q: "Let Fl(x), Wh(x), Re(x) and Gr(x) mean 'x is a flower', 'x is white', 'x is red' and 'x is green'. Which translations into predicate logic are correct?",
      options: [
        { t: "Some flowers are white: ∃x [Fl(x) ∧ Wh(x)]", c: true, p: 489, e: "Existential statements use ∧ inside the bracket, like 'Some flowers are red'." },
        { t: "No flowers are green: ¬∃x [Fl(x) ∧ Gr(x)]", c: true, p: 489, e: "'It is not the case that there exists a green flower' (cf. 'No frog is yellow')." },
        { t: "All flowers are red: ∀x [Fl(x) ∧ Re(x)]", c: false, p: 489, e: "This says everything is a red flower. Universal statements need →: ∀x [Fl(x) → Re(x)]." },
        { t: "Not all flowers are red: ∃x [Fl(x) ∧ ¬Re(x)]", c: true, p: 489, e: "¬∀x [Fl(x) → Re(x)] is equivalent to ∃x [Fl(x) ∧ ¬Re(x)]." },
        { t: "No flowers are green: ∀x [Fl(x) → ¬Gr(x)]", c: true, p: 489, e: "Equivalent to ¬∃x [Fl(x) ∧ Gr(x)]; both forms are given for 'No frog is yellow'." }
      ]
    },
    {
      id: "F20-14",
      section: "20.2 Knowledge Representation",
      q: "Which of the following statements about predicate logic are true?",
      options: [
        { t: "In propositional logic, 'Linda is Mary's mother' and 'Mary is Anne's mother' are atomic, so grandmother(Linda, Anne) cannot be inferred.", c: true, p: 488, e: "Propositional symbols cannot be broken up; predicate logic is needed to relate the parts." },
        { t: "An argument of a predicate can be a constant, a variable, or a function.", c: true, p: 488, e: "E.g. John (constant), x (variable), mother(Anne) (function)." },
        { t: "'John works for Ann's sister' can be written works[John, sister(Ann)], where sister(Ann) is a function.", c: true, p: 489, e: "A function returns an object that takes the place of an argument." },
        { t: "∀ is the universal quantifier, read 'for all'.", c: true, p: 489, e: "It states something is true for every object its variable represents." },
        { t: "∃ is the existential quantifier, read 'there exists'.", c: true, p: 489, e: "It states something is true for one or more objects." }
      ]
    },
    {
      id: "F20-15",
      section: "20.2 Knowledge Representation",
      q: "Which of the following pairings of a logic beyond predicate logic with its description are correct?",
      options: [
        { t: "Modal logic — expressions such as 'could', 'should', 'may', 'might'", c: true, p: 490, e: "Modal logic expresses the grammatical mood, e.g. 'it is possible that'." },
        { t: "Temporal logic — the operator 'it is possible that'", c: false, p: 491, e: "'It is possible that' belongs to modal logic; temporal logic adds operators like 'from now on' or 'at some point in time'." },
        { t: "Default logic — assume all birds fly unless the knowledge base says otherwise", c: true, p: 491, e: "A default conclusion is accepted if consistent with the knowledge base." },
        { t: "High-order logic — adds the time factor to the validity of an argument", c: false, p: 490, e: "That is temporal logic. High-order logic lets quantifiers bind variables that stand for properties and relations." },
        { t: "Modal logic — quantifiers bind variables that are replaced by predicates", c: false, p: 490, e: "That describes high-order logic, e.g. ∀P (Pj ∧ Pa)." }
      ]
    },
    {
      id: "F20-16",
      section: "20.2 Knowledge Representation",
      q: "Which of the following are the components of a rule-based system?",
      options: [
        { t: "Interpreter (inference engine)", c: true, p: 491, e: "Combines rules and facts; works by forward or backward chaining." },
        { t: "Knowledge base", c: true, p: 491, e: "A repository of pre-established rules." },
        { t: "Fact database", c: true, p: 491, e: "Holds the conditions (facts) used by the rules." },
        { t: "Explanation system", c: false, p: 494, e: "This is an (optional) component of an expert system, not of the three-part rule-based system." },
        { t: "Compiler", c: false, p: 491, e: "Not a component of a rule-based system (not in the textbook)." }
      ]
    },
    {
      id: "F20-17",
      section: "20.2 Knowledge Representation",
      q: "A rule-based system starts with the fact database and rules below. Forward chaining is applied until no more rules can be satisfied. Which statements are true?",
      code: "Facts: A, B\nR1: A ∧ B → C\nR2: C → D\nR3: D ∧ E → F\nR4: B ∧ D → G\nR5: F → H",
      options: [
        { t: "C is added to the fact database.", c: true, p: 492, e: "R1 fires because A and B are facts." },
        { t: "D is added to the fact database.", c: true, p: 492, e: "R2 fires once C is known." },
        { t: "G is added to the fact database.", c: true, p: 492, e: "R4 fires because B and D are facts." },
        { t: "F is added to the fact database.", c: false, p: 492, e: "R3 needs E, which is never a fact, so F (and therefore H) is never derived." },
        { t: "When the process stops, the fact database holds exactly 5 facts.", c: true, p: 492, e: "Final facts: A, B, C, D, G = 5." }
      ]
    },
    {
      id: "F20-18",
      section: "20.2 Knowledge Representation",
      q: "Given the fact database and rules below, which goals can **NOT** be proved by backward chaining?",
      code: "Facts: P, Q, S\nR1: P ∧ Q → R\nR2: R ∧ S → T\nR3: T → U\nR4: V → W\nR5: U ∧ W → X",
      options: [
        { t: "U", c: false, p: 493, e: "Provable: U ← T (R3); T ← R, S (R2); R ← P, Q (R1); P, Q, S are facts." },
        { t: "W", c: true, p: 493, e: "Correct answer: W needs V (R4), which is not a fact and is not the conclusion of any rule." },
        { t: "X", c: true, p: 493, e: "Correct answer: X needs both U and W (R5); W cannot be proved." },
        { t: "R", c: false, p: 493, e: "Provable from facts P and Q via R1." },
        { t: "Q", c: false, p: 493, e: "Q is already in the fact database, so the process stops immediately: proved." }
      ]
    },
    {
      id: "F20-19",
      section: "20.3 Expert Systems",
      q: "Which of the following components of an expert system is **NOT** part of the expert system shell?",
      options: [
        { t: "User interface", c: false, p: 494, e: "Part of the shell; it does not depend on a particular knowledge base." },
        { t: "Inference engine", c: false, p: 494, e: "Part of the shell (the heart of the system)." },
        { t: "Explanation system", c: false, p: 494, e: "Part of the shell." },
        { t: "Knowledge base editor", c: false, p: 494, e: "Part of the shell." },
        { t: "Knowledge base", c: true, p: 494, e: "Correct answer: the knowledge base (and fact database) are application-specific, so they are outside the reusable shell." }
      ]
    },
    {
      id: "F20-20",
      section: "20.3 Expert Systems",
      q: "Which of the following statements about expert systems is **NOT** true?",
      options: [
        { t: "Expert systems are useful when human expertise is in short supply, expensive, or unavailable.", c: false, p: 493, e: "True statement (from the section introduction)." },
        { t: "An expert's knowledge is often heuristic: based on probability rather than certainty.", c: false, p: 493, e: "True; this is one reason knowledge extraction is difficult." },
        { t: "The knowledge engineer who extracts the knowledge must be an expert in the system's field.", c: true, p: 494, e: "Correct answer (NOT true): the knowledge engineer may not be a field expert; their expertise is in interviewing and interpreting answers." },
        { t: "The fact database of an expert system is case-based.", c: false, p: 494, e: "True: for each case the user enters measured or available data." },
        { t: "The inference engine communicates with the knowledge base, the fact database and the user interface.", c: false, p: 494, e: "True: the inference engine is the heart of the system." }
      ]
    },
    {
      id: "F20-21",
      section: "20.4 Perception",
      q: "Which of the following statements about the stages of image processing are true?",
      options: [
        { t: "Edge detection is the first stage.", c: true, p: 496, e: "The book calls edge detection the first stage." },
        { t: "Object recognition is the last stage.", c: true, p: 498, e: "The book calls object recognition the last step." },
        { t: "Finding depth is done before segmentation.", c: false, p: 497, e: "Order: edge detection → segmentation → finding depth → finding orientation → object recognition." },
        { t: "Image acquisition (photography, TV technology) is the main concern of AI in image processing.", c: false, p: 496, e: "AI is concerned with interpreting the images, not acquiring them." },
        { t: "Segmentation finds the boundaries between object and background; edge detection finds boundaries between areas inside the object.", c: false, p: 497, e: "Swapped: edge detection finds object/background boundaries; segmentation finds boundaries between areas inside the object." }
      ]
    },
    {
      id: "F20-22",
      section: "20.4 Perception",
      q: "Which of the following pairings of an image-processing task with its stage are correct?",
      options: [
        { t: "Locating object/background boundaries from adjacent pixels with large intensity differences — edge detection", c: true, p: 496, e: "Edges show where intensity changes sharply." },
        { t: "Dividing an object into homogeneous areas whose pixel intensity varies smoothly — segmentation", c: true, p: 497, e: "Segmentation divides the image into homogeneous segments." },
        { t: "Using images from two cameras to gauge whether an object is close or far away — finding depth", c: true, p: 497, e: "Stereo vision is a depth-finding method." },
        { t: "Using a regularly repeated pattern on a surface to find its curvature — finding depth", c: false, p: 498, e: "Texture is a technique for finding orientation (with shading), not depth." },
        { t: "Decomposing an object into blocks, cylinders and cones and matching a known class — object recognition", c: true, p: 498, e: "Objects are recognized as combinations of stored primitive shapes." }
      ]
    },
    {
      id: "F20-23",
      section: "20.4 Perception",
      q: "The pixel intensities of one image row are shown below (0 = black, 9 = white). An edge is detected between adjacent pixels whose intensities differ by 5 or more. Between which adjacent positions is an edge detected?",
      code: "position : 1 2 3 4 5 6 7 8 9 10\nintensity: 9 9 9 8 2 2 3 2 9 9",
      options: [
        { t: "Between positions 3 and 4", c: false, p: 496, e: "|9 − 8| = 1: consistent intensity, no edge." },
        { t: "Between positions 4 and 5", c: true, p: 496, e: "|8 − 2| = 6 ≥ 5: edge." },
        { t: "Between positions 6 and 7", c: false, p: 496, e: "|2 − 3| = 1: no edge." },
        { t: "Between positions 8 and 9", c: true, p: 496, e: "|2 − 9| = 7 ≥ 5: edge." },
        { t: "Between positions 9 and 10", c: false, p: 496, e: "|9 − 9| = 0: no edge." }
      ]
    },
    {
      id: "F20-24",
      section: "20.4 Perception",
      q: "Which segmentation method selects a pixel with a specific intensity and then finds all pixels with the same or very close intensity to form a segment?",
      options: [
        { t: "Thresholding", c: true, p: 497, e: "This is exactly the description of thresholding." },
        { t: "Splitting", c: false, p: 497, e: "Splitting divides a non-homogeneous area into several homogeneous areas." },
        { t: "Merging", c: false, p: 497, e: "Merging combines areas with the same pixel intensity." },
        { t: "Stereo vision", c: false, p: 497, e: "A depth-finding method, not segmentation." },
        { t: "Edge detection", c: false, p: 496, e: "A separate (earlier) stage that finds object/background boundaries." }
      ]
    },
    {
      id: "F20-25",
      section: "20.4 Perception",
      q: "Which of the following techniques does the textbook give for **finding depth** of objects in an image?",
      options: [
        { t: "Stereo vision", c: true, p: 497, e: "Two eyes or two cameras: images differ much for close objects, little for far ones." },
        { t: "Motion", c: true, p: 497, e: "Relative position changes of a moving object against other objects give distance clues." },
        { t: "Shading", c: false, p: 498, e: "Shading is used to find orientation." },
        { t: "Texture", c: false, p: 498, e: "Texture is used to find orientation or curvature." },
        { t: "Thresholding", c: false, p: 497, e: "Thresholding is a segmentation method." }
      ]
    },
    {
      id: "F20-26",
      section: "20.4 Perception",
      q: "Which of the following statements about natural-language understanding are true?",
      options: [
        { t: "It is divided into four consecutive steps: speech recognition, syntactic analysis, semantic analysis, pragmatic analysis.", c: true, p: 499, e: "These are the four steps in the textbook, in this order." },
        { t: "The input of speech recognition is a continuous (analog) signal and its output is a sequence of words.", c: true, p: 499, e: "As stated in the speech recognition step." },
        { t: "In speech recognition the signal is divided into sounds called phonemes, which are combined into words.", c: true, p: 499, e: "Phonemes are the units of sound." },
        { t: "Syntactic analysis is hard in English because a word's function is not determined by its position.", c: true, p: 499, e: "E.g. 'Mary rewarded John' vs 'John was rewarded by Mary'." },
        { t: "A parser builds a parse tree from the grammar rules to decide whether a sentence is valid.", c: true, p: 500, e: "The parser does not need to check all choices before rejecting a sentence." }
      ]
    },
    {
      id: "F20-27",
      section: "20.4 Perception",
      q: "Which of the following pairings of a language-processing task with its step are correct?",
      options: [
        { t: "Turning a recorded voice signal into a sequence of words — speech recognition", c: true, p: 499, e: "Speech recognition extracts the words from the speech signal." },
        { t: "Concluding that 'Mary rewarded John' and 'John was rewarded by Mary' have the same structure of roles — syntactic analysis", c: true, p: 499, e: "Syntactic analysis defines how words are grouped in a sentence." },
        { t: "Representing 'John has a dog' as ∃x dog(x) ∧ has(John, x) — semantic analysis", c: true, p: 501, e: "Semantic analysis builds a knowledge representation of objects, relations and attributes." },
        { t: "Recognizing that 'Can you pass the salt?' is a polite request — semantic analysis", c: false, p: 501, e: "Finding the purpose of a sentence is pragmatic analysis." },
        { t: "Building a parse tree with BNF grammar rules — pragmatic analysis", c: false, p: 500, e: "Parsing belongs to syntactic analysis." }
      ]
    },
    {
      id: "F20-28",
      section: "20.4 Perception",
      q: "Using the simplified grammar below (based on Table 20.1), which sentence is **NOT** grammatically valid?",
      code: "Sentence   → NounPhrase VerbPhrase\nNounPhrase → Noun | Article Noun | Article Adjective Noun\nVerbPhrase → Verb | Verb NounPhrase\nNoun       → home | cat | water | dog | John | Mary\nArticle    → a | the\nAdjective  → big | small | tall | short | white | black\nVerb       → goes | comes | eats | drinks | has | loves",
      options: [
        { t: "the big cat eats", c: false, p: 500, e: "Valid: NounPhrase = Article Adjective Noun; VerbPhrase = Verb." },
        { t: "John loves the white dog", c: false, p: 500, e: "Valid: Noun + (Verb + Article Adjective Noun)." },
        { t: "Mary drinks a water", c: false, p: 500, e: "Valid in this grammar: Noun + (Verb + Article Noun); the grammar has no rule about countable nouns." },
        { t: "Mary loves John", c: false, p: 500, e: "Valid: Noun + (Verb + Noun)." },
        { t: "the dog has a big black cat", c: true, p: 500, e: "Correct answer: a NounPhrase allows at most one Adjective, so 'a big black cat' cannot be parsed." }
      ]
    },
    {
      id: "F20-29",
      section: "20.4 Perception",
      q: "Which of the following are tasks of **pragmatic** analysis?",
      options: [
        { t: "Finding the purpose of a sentence (informing, requesting, promising, inquiring, ...)", c: true, p: 501, e: "Purpose cannot be found by the first three steps." },
        { t: "Removing ambiguities left after semantic analysis", c: true, p: 501, e: "E.g. a word with more than one function or meaning." },
        { t: "Dividing the speech signal into phonemes", c: false, p: 499, e: "This belongs to speech recognition." },
        { t: "Creating a parse tree for the sentence", c: false, p: 500, e: "This belongs to syntactic analysis." },
        { t: "Representing the sentence's objects and relations in predicate logic", c: false, p: 501, e: "This is semantic analysis." }
      ]
    },
    {
      id: "F20-30",
      section: "20.5 Searching",
      q: "Which of the following statements about searching in AI are true?",
      options: [
        { t: "A search goes from an initial state through intermediate states to a target state.", c: true, p: 502, e: "Searching solves a problem using a set of states." },
        { t: "The set of all states used by a search process is called the search space.", c: true, p: 502, e: "Definition of search space." },
        { t: "The two general search methods are brute-force and heuristic.", c: true, p: 502, e: "As stated in Section 20.5.1." },
        { t: "Brute-force search is either breadth-first or depth-first.", c: true, p: 502, e: "The two kinds of brute-force search." },
        { t: "Brute-force search is used when we have no prior knowledge about the search.", c: true, p: 503, e: "Heuristic search, by contrast, uses h values that estimate closeness to the goal." }
      ]
    },
    {
      id: "F20-31",
      section: "20.5 Searching",
      q: "Breadth-first search is applied to the tree below, starting at A, examining the nodes of each level from **left to right**, with goal node K. Which statements are true?",
      code: "          A\n       /  |  \\\n      B   C   D\n     / \\  |   |\n    E   F G   H\n    |  / \\    |\n    I J   K   L",
      options: [
        { t: "The full BFS order is A B C D E F G H I J K L.", c: true, p: 503, e: "Level by level, left to right: A | B C D | E F G H | I J K L." },
        { t: "BFS examines 11 nodes up to and including K.", c: true, p: 503, e: "K is the 11th node in A B C D E F G H I J K." },
        { t: "G is examined before E.", c: false, p: 503, e: "Level 3 is examined left to right: E, F, G, H." },
        { t: "H is examined immediately after G.", c: true, p: 503, e: "… E F G H …" },
        { t: "I is examined before D.", c: false, p: 503, e: "D is on level 2, I on level 4, so D comes first." }
      ]
    },
    {
      id: "F20-32",
      section: "20.5 Searching",
      q: "Depth-first search is applied to the tree below, starting at A, always taking the **leftmost** unexplored child first and backtracking at dead ends, with goal node K. Which statements are true?",
      code: "          A\n       /  |  \\\n      B   C   D\n     / \\  |   |\n    E   F G   H\n    |  / \\    |\n    I J   K   L",
      options: [
        { t: "The nodes examined are A B E I F J K.", c: true, p: 504, e: "A → B → E → I (dead end), back to B → F → J (dead end), back to F → K (goal)." },
        { t: "K is reached after examining 7 nodes.", c: true, p: 504, e: "A, B, E, I, F, J, K = 7 nodes (BFS needs 11)." },
        { t: "After the dead end at I, the search backtracks to the nearest branch (B) and continues with F.", c: true, p: 504, e: "E has no other child, so the nearest branch with an unexplored child is B." },
        { t: "D is never examined before K is reached.", c: true, p: 504, e: "The goal is found inside B's subtree, so C and D are never examined." },
        { t: "A right-to-left DFS would reach K after examining fewer nodes.", c: false, p: 504, e: "Right to left: A D H L C G B F K = 9 nodes, more than 7." }
      ]
    },
    {
      id: "F20-33",
      section: "20.5 Searching",
      q: "Which search method generally takes **less memory** when searching a large tree?",
      options: [
        { t: "Depth-first search (DFS)", c: true, p: 504, e: "DFS keeps only the current path (plus unexplored siblings), about b·d nodes, whereas BFS keeps a whole level (not in the textbook, which compares only the number of nodes searched)." },
        { t: "Breadth-first search (BFS)", c: false, p: 503, e: "BFS must store the whole frontier level, which grows like b^d (not in the textbook)." },
        { t: "Linear search", c: false, p: 503, e: "Linear search is a list-searching algorithm, not a tree-search strategy (not in the textbook for AI)." },
        { t: "Optimal search", c: false, p: 502, e: "Not a search method named in the textbook (not in the textbook)." },
        { t: "Random search", c: false, p: 502, e: "Not a search method named in the textbook (not in the textbook)." }
      ]
    },
    {
      id: "F20-34",
      section: "20.5 Searching",
      q: "A complete binary tree has 4 levels (15 nodes). The whole tree is searched (no goal). Which statements about the number of nodes that must be stored at once are true?",
      options: [
        { t: "A BFS queue must hold up to 8 nodes at one time.", c: true, p: 503, e: "When the last level-3 node is dequeued, all 8 leaves (level 4) are in the queue; peak = 8." },
        { t: "DFS needs to store at most 4 nodes at one time.", c: true, p: 504, e: "With a stack (pushing both children) the peak is 4; recursion keeps one root-to-leaf path of 4 nodes." },
        { t: "BFS needs less memory than DFS for this tree.", c: false, p: 503, e: "8 > 4: BFS needs more." },
        { t: "In general, BFS memory grows roughly like b^d while DFS memory grows roughly like b·d (b = branching factor, d = depth).", c: true, p: 503, e: "Standard complexity result (not in the textbook)." },
        { t: "Both methods must hold all 15 nodes in memory at once.", c: false, p: 503, e: "Neither does: peaks are 8 (BFS) and 4 (DFS)." }
      ]
    },
    {
      id: "F20-35",
      section: "20.5 Searching",
      q: "For the 8-puzzle below (_ = empty square), the heuristic value of a tile is the minimum number of moves it needs to reach its goal position, and h of a state is the sum over all tiles. Which statements are true?",
      code: "Initial state     Goal state\n  1 2 3             1 2 3\n  5 _ 6             4 5 6\n  4 7 8             7 8 _",
      options: [
        { t: "h(initial state) = 4", c: true, p: 505, e: "Tiles 5, 4, 7, 8 are each 1 move away; tiles 1, 2, 3, 6 are 0: total 4." },
        { t: "Tile 4 has heuristic value 1.", c: true, p: 505, e: "Tile 4 is at row 3, column 1; its goal is row 2, column 1: 1 move." },
        { t: "Sliding tile 5 into the empty square gives a state with h = 3.", c: true, p: 505, e: "5 moves to its goal position (center): h = 4 − 1 = 3." },
        { t: "Sliding tile 7 into the empty square gives a state with h = 3.", c: false, p: 505, e: "7 moves to the center, now 2 moves from its goal (row 3, col 1): h = 4 − 1 + 2 = 5." },
        { t: "Sliding tile 2 into the empty square gives a state with h = 5.", c: true, p: 505, e: "2 moves down to the center, 1 move from its goal: h = 4 + 1 = 5." }
      ]
    },
    {
      id: "F20-36",
      section: "20.6 Neural Networks",
      q: "Which of the following statements about biological neurons are true?",
      options: [
        { t: "The soma holds the nucleus and acts as the processor.", c: true, p: 507, e: "Soma = body = processor." },
        { t: "Dendrites act as input devices, receiving signals from other neurons.", c: true, p: 507, e: "Each dendrite receives input from another neuron." },
        { t: "The axon acts as the output device.", c: true, p: 507, e: "It sends the output to other neurons." },
        { t: "The synapse applies a weight to the signal, acting as a strong or weak connection.", c: true, p: 507, e: "Strength depends on the amount of chemical material it produces." },
        { t: "A neuron fires (is excited) when the sum of its received signals reaches a threshold; otherwise it stays inhibited.", c: true, p: 507, e: "Excited vs inhibited states." }
      ]
    },
    {
      id: "F20-37",
      section: "20.6 Neural Networks",
      q: "A perceptron has the weights and threshold below. For which input vectors (x1, x2, x3, x4) does it **fire** (y = 1)?",
      code: "w1 = 0.4   w2 = 0.3   w3 = -0.2   w4 = 0.5\nT = 0.5\nS = x1·w1 + x2·w2 + x3·w3 + x4·w4\ny = 1 if S > T, else y = 0",
      options: [
        { t: "(1, 1, 0, 0)", c: true, p: 507, e: "S = 0.4 + 0.3 = 0.7 > 0.5 → y = 1." },
        { t: "(1, 0, 1, 0)", c: false, p: 507, e: "S = 0.4 − 0.2 = 0.2 ≤ 0.5 → y = 0." },
        { t: "(0, 0, 0, 1)", c: false, p: 507, e: "S = 0.5, which is not greater than T = 0.5 → y = 0." },
        { t: "(0, 1, 1, 1)", c: true, p: 507, e: "S = 0.3 − 0.2 + 0.5 = 0.6 > 0.5 → y = 1." },
        { t: "(1, 0, 1, 1)", c: true, p: 507, e: "S = 0.4 − 0.2 + 0.5 = 0.7 > 0.5 → y = 1." }
      ]
    },
    {
      id: "F20-38",
      section: "20.6 Neural Networks",
      q: "A two-input perceptron outputs y = 1 if w1·x1 + w2·x2 > T, else 0. Which settings (w1, w2, T) make it behave as an **OR** gate?",
      options: [
        { t: "w1 = 1, w2 = 1, T = 1.5", c: false, p: 507, e: "Sums 0, 1, 1, 2: only 2 > 1.5, so this is AND." },
        { t: "w1 = 0.5, w2 = 0.5, T = 0.7", c: false, p: 507, e: "Sums 0, 0.5, 0.5, 1: only 1 > 0.7, so this is AND." },
        { t: "w1 = 1, w2 = 1, T = 0.5", c: true, p: 507, e: "Sums 0, 1, 1, 2: all except 0 exceed 0.5 → OR." },
        { t: "w1 = 1, w2 = 1, T = 1", c: false, p: 507, e: "Sums 0, 1, 1, 2: 1 is not > 1, so only (1,1) fires → AND." },
        { t: "w1 = 0.6, w2 = 0.6, T = 0.5", c: true, p: 507, e: "Sums 0, 0.6, 0.6, 1.2: all except 0 exceed 0.5 → OR." }
      ]
    },
    {
      id: "F20-39",
      section: "20.6 Neural Networks",
      q: "A two-input perceptron with equal weights is trained on the examples below, in order, once each (in the style of Example 20.7). Which statements are true?",
      code: "Initial weights: w1 = w2 = 0.3     Threshold T = 0.5\ny = 1 if w·x1 + w·x2 > T, else 0\nIf y < actual output: add 0.1 to each weight\nIf y > actual output: subtract 0.1 from each weight\n\nx1 x2 | actual output\n 1  1 | 1\n 1  0 | 1\n 0  1 | 1\n 0  0 | 0",
      options: [
        { t: "The first example (1, 1) causes no change in the weights.", c: true, p: 508, e: "S = 0.6 > 0.5 → y = 1 = actual: no change." },
        { t: "After the second example, each weight is 0.4.", c: true, p: 508, e: "(1, 0): S = 0.3 → y = 0 < 1, so weights increase to 0.4." },
        { t: "After all four examples, each weight is 0.5.", c: true, p: 508, e: "(0, 1): S = 0.4 → y = 0 < 1 → 0.5; (0, 0): S = 0 → y = 0 = actual." },
        { t: "After this training, input (1, 0) produces output 1.", c: false, p: 508, e: "S = 0.5, not > 0.5 → y = 0; one pass is not yet enough to learn OR." },
        { t: "The weights are decreased at least once during training.", c: false, p: 508, e: "The produced output is never greater than the actual output, so no decrease occurs." }
      ]
    },
    {
      id: "F20-40",
      section: "20.6 Neural Networks",
      q: "Which of the following statements about neural networks are true?",
      options: [
        { t: "Most AI learning methods use inductive learning (learning by example).", c: true, p: 506, e: "A large set of problems and solutions is given to the machine to learn from." },
        { t: "In a multi-layer network the output of each layer becomes the input of the next layer.", c: true, p: 508, e: "Layers: input layer, hidden layers, output layer." },
        { t: "The nodes of the input layer are not neurons; they only distribute the inputs.", c: true, p: 508, e: "Input nodes are only distributors." },
        { t: "The middle layers are called hidden layers.", c: true, p: 508, e: "Hidden nodes impose weights on the previous layer's output." },
        { t: "Optical character recognition and credit assignment are applications of neural networks.", c: true, p: 509, e: "Both need enough pre-established inputs and outputs to train the network." }
      ]
    }
  ]
});
