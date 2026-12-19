/*
 * Chapter 11 — Artificial Intelligence
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch11",
  title: "Chapter 11 — Artificial Intelligence",
  pdfOffset: 573, // 課本頁碼 574 = PDF 第 1 頁
  questions: [
    // ---------------- 11.1 Intelligence and Machines ----------------
    {
      id: "11-01",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following are **actuators** (rather than sensors) of an agent?",
      options: [
        { t: "Wheels", c: true, p: 576,
          e: "Correct. Actuators are how an agent affects its environment; wheels, legs, wings, grippers and speech synthesizers are the book's examples." },
        { t: "Microphone", c: false, p: 576,
          e: "Incorrect. A microphone receives data from the environment: it is a sensor." },
        { t: "Gripper", c: true, p: 576,
          e: "Correct. A gripper acts on the environment (e.g., the puzzle-solving machine's gripper holds the puzzle)." },
        { t: "Range sensor", c: false, p: 576,
          e: "Incorrect. Range sensors are listed among the sensors, which provide input data." },
        { t: "Video camera", c: false, p: 576,
          e: "Incorrect. Cameras are sensors; the puzzle-solving machine uses its camera to perceive the puzzle state." }
      ]
    },
    {
      id: "11-02",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following responses are best classified as **goal-directed** behavior (deliberately forming a plan or selecting the best action among options)?",
      options: [
        { t: "A chess program selecting the best move among the current options", c: true, p: 577,
          e: "Correct. Seeking a goal such as winning a chess game requires selecting the best action among the current options." },
        { t: "A thermostat turning on the furnace when the temperature drops below the setting", c: false, p: 576,
          e: "Incorrect. This is a predetermined response to the input data: a reflex action (cf. Chapter Review Problem 3b)." },
        { t: "A robot maneuvering through a crowded passageway to reach a destination", c: true, p: 577,
          e: "Correct. The book gives maneuvering through a crowded passageway as an example of goal-directed behavior." },
        { t: "A vending machine dispensing the product whose button was pressed", c: false, p: 576,
          e: "Incorrect. The output is a fixed, predetermined response to the stimulus (a reflex-level response)." },
        { t: "The puzzle-solving machine developing a sequence of tile moves that solves the eight-puzzle", c: true, p: 578,
          e: "Correct. The machine must develop and implement a plan for obtaining a goal (the solved configuration)." }
      ]
    },
    {
      id: "11-03",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following statements about levels of agent behavior are true?",
      options: [
        { t: "Learning procedural knowledge means learning \"how\"; learning declarative knowledge means learning \"what\".", c: true, p: 577,
          e: "Correct. Procedural knowledge = how to do something; declarative knowledge = facts." },
        { t: "Learning procedural knowledge usually involves trial and error, with poor actions punished and good ones rewarded.", c: true, p: 577,
          e: "Correct. This is how agents that improve at checkers and chess were developed." },
        { t: "A reflex action is a response that improves over time as the agent learns.", c: false, p: 576,
          e: "Incorrect. A reflex action is merely a predetermined response to the input data — the simplest level, with no learning." },
        { t: "Updating the fact \"runners are now on first and second\" is an example of learning declarative knowledge.", c: true, p: 577,
          e: "Correct. Expanding or altering the \"facts\" in the agent's store of knowledge is learning declarative knowledge." },
        { t: "Determining how and where to throw a baseball requires knowledge of the current environment.", c: true, p: 576,
          e: "Correct. Throwing is largely reflex, but deciding where to throw needs knowledge of the situation (one out, runners on first and third)." }
      ]
    },
    {
      id: "11-04",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following projects follow a **simulation-oriented** (rather than performance-oriented) methodology?",
      options: [
        { t: "A linguist builds a system to test a theory of how humans process language.", c: true, p: 579,
          e: "Correct. Linguists operate in simulation-oriented mode — building systems whose goal is to test theories." },
        { t: "A researcher builds a computer model to study the memorization capabilities of the human mind.", c: true, p: 579,
          e: "Correct. The goal is understanding a human process, so the emphasis is on the underlying process, not raw performance (cf. Review Problem 4)." },
        { t: "An engineer designs an automated shuttle system between airport terminals.", c: false, p: 579,
          e: "Incorrect. The goal is a product meeting performance goals: performance-oriented (engineering track)." },
        { t: "An OS shell recognizes the spoken commands copy, rename and delete by matching predetermined audio patterns.", c: false, p: 579,
          e: "Incorrect. This \"shortcut\" satisfies an engineer but not a theoretician: performance-oriented." },
        { t: "A company builds a document translator.", c: false, p: 579,
          e: "Incorrect. Natural language processing systems such as document translators are built in performance-oriented mode." }
      ]
    },
    {
      id: "11-05",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following statements about the **Turing test** are true?",
      options: [
        { t: "It was proposed by Alan Turing in 1950.", c: true, p: 579,
          e: "Correct. Turing proposed it in 1950 (the article \"Computing Machinery and Intelligence\")." },
        { t: "The interrogator communicates with the test subject by a typewriter system without being told whether it is a human or a machine.", c: true, p: 579,
          e: "Correct. That is the setup of the test." },
        { t: "A machine is declared to behave intelligently if the interrogator cannot distinguish it from a human.", c: true, p: 579,
          e: "Correct. Passing means being indistinguishable from a human to the interrogator." },
        { t: "Turing predicted that by 2000 machines would have a 30 percent chance of passing a five-minute Turing test.", c: true, p: 579,
          e: "Correct. The book notes this conjecture turned out to be surprisingly accurate." },
        { t: "Its significance has faded today, partly because an eerie appearance of intelligence can be produced with relative ease.", c: true, p: 580,
          e: "Correct. The test remains part of AI folklore, but programs like DOCTOR showed how easily intelligence can be faked." }
      ]
    },
    {
      id: "11-06",
      section: "11.1 Intelligence and Machines",
      q: "Which of the following statements are true?",
      options: [
        { t: "DOCTOR, a version of ELIZA, was developed by Joseph Weizenbaum and restructured the patient's statements by well-defined rules.", c: true, p: 580,
          e: "Correct. Internally DOCTOR only restructured statements and directed them back (\"Why do you think you're tired today?\")." },
        { t: "DOCTOR achieved its effect by performing deep semantic and contextual analysis of what the patient said.", c: false, p: 580,
          e: "Incorrect. It used simple rules; if it could not recognize the sentence structure it just said \"Go on\" or \"That's very interesting.\"" },
        { t: "The name \"artificial intelligence\" was coined in John McCarthy's proposal for a 1956 summer study at Dartmouth College.", c: true, p: 580,
          e: "Correct. (See the sidebar \"The Origins of Artificial Intelligence\".)" },
        { t: "Weak AI is the conjecture that machines can be programmed to possess intelligence and consciousness.", c: false, p: 583,
          e: "Incorrect. That is strong AI. Weak AI only claims machines can be programmed to exhibit intelligent behavior." },
        { t: "Weizenbaum was pleased that psychologists proposed using DOCTOR for actual psychotherapy.", c: false, p: 580,
          e: "Incorrect. It was to his dismay; he became an advocate for maintaining human dignity in a world of advancing technology." }
      ]
    },
    // ---------------- 11.2 Perception ----------------
    {
      id: "11-07",
      section: "11.2 Perception",
      q: "Which of the following statements about recognizing characters by **template matching** are true?",
      options: [
        { t: "Sections of the image are compared to prerecorded bit patterns produced by the known symbols.", c: true, p: 582,
          e: "Correct. The puzzle machine compares parts of the picture to templates of the digits 1–8." },
        { t: "It requires a certain degree of uniformity in the style, size and orientation of the symbols.", c: true, p: 582,
          e: "Correct. That is its main drawback." },
        { t: "A physically large character matches the template of a smaller version of the same symbol because the shapes are the same.", c: false, p: 582,
          e: "Incorrect. The bit pattern of a large character does not match the template for a smaller one, even though the shapes are the same." },
        { t: "It is one method used in optical character readers.", c: true, p: 582,
          e: "Correct. The book names optical character readers as a user of this technique." },
        { t: "It works better on handwritten material than on printed text.", c: false, p: 582,
          e: "Incorrect. Problems increase in difficulty with handwritten material because it lacks uniformity." }
      ]
    },
    {
      id: "11-08",
      section: "11.2 Perception",
      q: "Understanding a general image is a two-step process: image processing, then image analysis. Which of the following are steps toward **identifying the components/characteristics** of the image (i.e., the first step)?",
      options: [
        { t: "Edge enhancement", c: true, p: 583,
          e: "Correct. Mathematical techniques clarify boundaries between regions — an attempt to turn a photograph into a line drawing." },
        { t: "Smoothing", c: true, p: 583,
          e: "Correct. Removing flaws in the image is a step toward identifying its components." },
        { t: "Region finding", c: true, p: 583,
          e: "Correct. The book lists smoothing, edge enhancement and region finding as steps toward identifying the various components in an image (one sentence loosely calls region finding an \"activity in image analysis\", but it is grouped with these image-processing steps)." },
        { t: "Extracting the geometric features (lines, curves) of a symbol", c: true, p: 583,
          e: "Correct. In feature-based character recognition, identifying the geometric features represents image processing." },
        { t: "Determining what the components represent, e.g., recognizing a partially obstructed object", c: false, p: 583,
          e: "Incorrect. Determining what the components mean is image analysis, the second step." }
      ]
    },
    {
      id: "11-09",
      section: "11.2 Perception",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "Region finding identifies areas of an image that share properties such as brightness, color or texture.", c: false, p: 583,
          e: "This statement is true (so it is not an answer). Such a region probably belongs to a single object; it lets computers colorize black-and-white films." },
        { t: "The more smoothing is applied, the better, because smoothing never loses information.", c: true, p: 583,
          e: "Answer (statement is NOT true). Too much smoothing can cause the loss of important information." },
        { t: "Understanding general 3D scenes is harder than the puzzle case partly because objects may overlap or be partially hidden.", c: false, p: 582,
          e: "This statement is true (not an answer). The puzzle digits are isolated; general photographs contain overlapping and hidden objects." },
        { t: "Recognition by geometric features is foolproof, because minor errors in the image cannot change the extracted features.", c: true, p: 582,
          e: "Answer (statement is NOT true). Minor image errors can produce entirely different features, e.g., confusing O and C or 3 and 8." },
        { t: "One approach to image analysis starts with an assumption about what the image might be and associates components with the conjectured objects.", c: false, p: 583,
          e: "This statement is true (not an answer); it appears to be an approach applied by humans." }
      ]
    },
    {
      id: "11-10",
      section: "11.2 Perception",
      q: "Recognizing that \"Mary gave John a birthday card\" and \"John got a birthday card from Mary\" say the same thing is the job of which level of analysis?",
      options: [
        { t: "Syntactic analysis", c: false, p: 584,
          e: "Incorrect. Parsing identifies grammatical roles: it finds the subject is Mary in one sentence and John in the other, so they look different." },
        { t: "Semantic analysis", c: true, p: 585,
          e: "Correct. Semantic analysis identifies the action, its agent (Mary) and object, so both sentences are recognized as saying the same thing." },
        { t: "Contextual analysis", c: false, p: 585,
          e: "Incorrect. Contextual analysis brings in the context of the sentence (e.g., \"The bat fell to the ground\"); it is not needed here." },
        { t: "Lexical analysis", c: false, p: 584,
          e: "Incorrect. Lexical analysis (grouping characters into tokens) is a compiler term, not one of this chapter's levels (not in this chapter)." },
        { t: "Information retrieval", c: false, p: 585,
          e: "Incorrect. Information retrieval identifies documents relevant to a topic; it works on whole documents, not sentence meaning." }
      ]
    },
    {
      id: "11-11",
      section: "11.2 Perception",
      q: "Which of the following tasks require **contextual analysis** (not only syntactic or semantic analysis)?",
      options: [
        { t: "Deciding whether \"The bat fell to the ground\" is about baseball or cave exploration", c: true, p: 585,
          e: "Correct. Grammar and semantic roles are clear, but the meaning depends on the context." },
        { t: "Realizing that \"Do you know what time it is?\" means \"You are very late\"", c: true, p: 585,
          e: "Correct. The book says it is at the contextual level that the true meaning of this question is revealed." },
        { t: "Identifying Mary as the subject of \"Mary gave John a birthday card\"", c: false, p: 584,
          e: "Incorrect. Finding the subject is parsing, i.e., syntactic analysis." },
        { t: "Choosing the correct grammatical structure of \"Stampeding cattle can be dangerous\"", c: true, p: 585,
          e: "Correct. Whether the subject is \"cattle\" or the gerund \"stampeding\" depends on the context — the levels are not independent." },
        { t: "Identifying the action (hit), its agent and its object in \"Mary hit John\"", c: false, p: 585,
          e: "Incorrect. Identifying the action, agent and object is semantic analysis." }
      ]
    },
    {
      id: "11-12",
      section: "11.2 Perception",
      q: "Which of the following statements about language processing are true?",
      options: [
        { t: "Programming-language statements are designed to have only one grammatical structure and one meaning.", c: true, p: 584,
          e: "Correct. Natural-language statements, in contrast, can have multiple meanings depending on context." },
        { t: "Information retrieval is the task of identifying documents that relate to the topic at hand.", c: true, p: 585,
          e: "Correct. Example: finding Web sites related to a topic." },
        { t: "Information extraction is the task of extracting information from documents into a form useful in other applications.", c: true, p: 586,
          e: "Correct. E.g., answering a specific question or recording information in a frame or semantic net." },
        { t: "Keyword search may overlook a relevant site because it talks about \"automobiles\" instead of \"cars\".", c: true, p: 585,
          e: "Correct. Keyword search produces false leads and misses; what is needed is a mechanism that understands contents." },
        { t: "Techniques such as XML are being used to produce a semantic Web.", c: true, p: 585,
          e: "Correct. The difficulty of understanding site contents is why many turn to XML for a semantic Web (Section 4.3)." }
      ]
    },
    {
      id: "11-13",
      section: "11.2 Perception",
      q: "Which of the following statements about **frames** and **semantic nets** are true?",
      options: [
        { t: "A frame is essentially a template whose slots are filled in, e.g., a burglary frame with address, time and items taken.", c: true, p: 586,
          e: "Correct. A newspaper-reading system might keep one frame per type of article." },
        { t: "A semantic net is a large linked data structure in which pointers indicate associations among data items.", c: true, p: 586,
          e: "Correct. Figure 11.3 shows part of a semantic net." },
        { t: "In the semantic net for \"Mary hit John\", John is the agent and Mary is the object of the action.", c: false, p: 586,
          e: "Incorrect. Mary is the agent (she performs the hit) and John is the object." },
        { t: "The \"frame\" used in information extraction is the same thing as the \"frame problem\".", c: false, p: 603,
          e: "Incorrect. The frame problem is about keeping stored knowledge up to date in a changing environment — an unrelated concept." },
        { t: "Once knowledge is stored in a semantic net, extracting any fact (such as relative ages) requires no searching.", c: false, p: 601,
          e: "Incorrect. Extracting such information during contextual analysis could require a significant amount of searching through the net." }
      ]
    },
    // ---------------- 11.3 Reasoning ----------------
    {
      id: "11-14",
      section: "11.3 Reasoning",
      q: "Which of the following is **NOT** one of the main components of a production system?",
      options: [
        { t: "A collection of states", c: false, p: 588,
          e: "Not an answer: a collection of states (situations that might occur) is component 1." },
        { t: "A collection of productions (rules or moves), possibly with preconditions", c: false, p: 588,
          e: "Not an answer: productions are component 2." },
        { t: "A control system that decides which applicable production to apply next", c: false, p: 588,
          e: "Not an answer: the control system is component 3." },
        { t: "A training set of examples with correct responses", c: true, p: 604,
          e: "Answer. A training set belongs to supervised learning (Section 11.4), not to the definition of a production system." },
        { t: "A designated start (initial) state and goal state(s)", c: false, p: 588,
          e: "Not an answer: the start state and goal state(s) are part of the collection of states (component 1)." }
      ]
    },
    {
      id: "11-15",
      section: "11.3 Reasoning",
      q: "When drawing the conclusion \"Socrates is mortal\" is framed as a production system, which of the following are correct?",
      options: [
        { t: "The productions are the rules of logic (inference rules).", c: true, p: 590,
          e: "Correct. Inference rules form new statements from old ones." },
        { t: "The start state is the collection of basic statements (axioms).", c: true, p: 590,
          e: "Correct. States are collections of statements known to be true; the start state holds the axioms." },
        { t: "The goal state must consist of the single statement \"Socrates is mortal\" and nothing else.", c: false, p: 590,
          e: "Incorrect. A goal state is any collection of statements that contains the proposed conclusion." },
        { t: "The control system is the set of axioms.", c: false, p: 588,
          e: "Incorrect. The control system is the logic deciding which production to apply next; the axioms form the start state." },
        { t: "Such reasoning systems are the backbone of most compilers.", c: false, p: 590,
          e: "Incorrect. They are the backbone of most expert systems (e.g., medical diagnosis), often written in logic programming languages." }
      ]
    },
    {
      id: "11-16",
      section: "11.3 Reasoning",
      q: "Consider the eight-puzzle as a production system. Which of the following statements are true?",
      options: [
        { t: "A production is the movement of a tile, with the precondition that the vacancy is next to that tile.", c: true, p: 588,
          e: "Correct. That is exactly how the book defines productions for the eight-puzzle." },
        { t: "If the vacancy is in the center, 4 productions are applicable.", c: true, p: 588,
          e: "Correct. All four neighbors (up, down, left, right) can slide into the center." },
        { t: "If the vacancy is in a corner, 2 productions are applicable.", c: true, p: 588,
          e: "Correct. A corner has only 2 adjacent squares." },
        { t: "If the vacancy is in the middle of an edge, 3 productions are applicable.", c: true, p: 591,
          e: "Correct. E.g., the start state of Figure 11.6 has the vacancy at the right-middle square and the root of Figure 11.7 has 3 children." },
        { t: "The eight-puzzle has fewer than 100,000 configurations, so preprogramming every solution is practical.", c: false, p: 588,
          e: "Incorrect. The book says it has over 100,000 configurations (in fact 9! = 362,880 arrangements, half of them reachable — not in the textbook)." }
      ]
    },
    {
      id: "11-17",
      section: "11.3 Reasoning",
      q: "Which of the following statements about **state graphs** and **search trees** are true?",
      options: [
        { t: "A state graph is a directed graph whose nodes are states and whose arrows are productions.", c: true, p: 589,
          e: "Correct. Two nodes are connected iff a production transforms the origin state into the destination state." },
        { t: "The problem space is the collection of all states, productions and preconditions of a production system.", c: true, p: 589,
          e: "Correct. It is often conceptualized as a state graph." },
        { t: "The full state graph of the eight-puzzle is a way of conceptualizing the problem, not something drawn in its entirety.", c: true, p: 589,
          e: "Correct. The number of states makes explicit representation impractical." },
        { t: "A search tree is the part of the state graph investigated by the control system; its root is the start state.", c: true, p: 591,
          e: "Correct. Children of a node are states reachable by one production." },
        { t: "In a search tree, each child node holds a pointer to its parent so the control system can walk from the goal back to the root.", c: true, p: 593,
          e: "Correct. Unlike the trees of Chapter 8, search-tree pointers point up (sometimes both directions are kept)." }
      ]
    },
    {
      id: "11-18",
      section: "11.3 Reasoning",
      q: "From the start state below, the search found the path (root to goal): Move 4 left, Move 5 up, Move 8 left. The control system then walks up from the goal node, pushing each production onto a stack. Which of the following are true?",
      code: "Start state        Goal state\n1 2 3              1 2 3\n_ 4 6              4 5 6\n7 5 8              7 8 _\n\n(_ = vacancy)",
      options: [
        { t: "After the traversal, \"Move 4 left\" is on top of the stack.", c: true, p: 592,
          e: "Correct. Walking up from the goal pushes 8 left, then 5 up, then 4 left; the production nearest the root ends on top." },
        { t: "The first production pushed is \"Move 8 left\".", c: true, p: 592,
          e: "Correct. The arc directly above the goal node (8 left) is encountered first." },
        { t: "The first production executed in the real puzzle is \"Move 8 left\".", c: false, p: 592,
          e: "Incorrect. Productions are executed as they are popped: 4 left, 5 up, 8 left — the original order." },
        { t: "The sum-of-distances heuristic of the start state is 3.", c: true, p: 595,
          e: "Correct. Tiles 4, 5 and 8 are each one square from home: 1+1+1 = 3 (all others in place)." },
        { t: "The root of the search tree has 4 children.", c: false, p: 591,
          e: "Incorrect. The vacancy is in the middle of the left edge, so only tiles 1, 4 and 7 can move: 3 children." }
      ]
    },
    {
      id: "11-19",
      section: "11.3 Reasoning",
      q: "In a search tree every node has exactly 3 children, and the first goal node is at depth 4 (the root is at depth 0). If the tree is built **breadth-first**, what is the largest number of nodes the tree can contain when the goal is reached?",
      options: [
        { t: "81", c: false, p: 593,
          e: "Incorrect. 81 = 3^4 is only the number of nodes on level 4, not the whole tree." },
        { t: "121", c: true, p: 621,
          e: "Correct. Breadth-first builds layer by layer; in the worst case all of levels 0–4 exist: 1 + 3 + 9 + 27 + 81 = 121 (cf. Review Problem 23)." },
        { t: "40", c: false, p: 593,
          e: "Incorrect. 40 = 1 + 3 + 9 + 27 counts only levels 0–3, omitting the goal level." },
        { t: "243", c: false, p: 593,
          e: "Incorrect. 243 = 3^5 would be the size of level 5." },
        { t: "364", c: false, p: 593,
          e: "Incorrect. 364 = 1 + 3 + ... + 243 counts levels 0–5, one level too many." }
      ]
    },
    {
      id: "11-20",
      section: "11.3 Reasoning",
      q: "Which of the following statements about constructing search trees are true?",
      options: [
        { t: "Breadth-first construction builds the search tree layer by layer.", c: true, p: 593,
          e: "Correct. The search spreads out from the start state like a drop of dye in water." },
        { t: "Depth-first construction builds vertical paths rather than horizontal layers.", c: true, p: 593,
          e: "Correct. More promising paths are pursued to greater depths first." },
        { t: "Best-first construction is a depth-first approach that pursues the path appearing to offer the best potential.", c: true, p: 593,
          e: "Correct. It resembles how humans attack the eight-puzzle." },
        { t: "In chess the root of the search tree has 20 children, since there are 20 possible first moves.", c: true, p: 593,
          e: "Correct. Compare with only 3 children for the eight-puzzle example." },
        { t: "If the search tree is binary and the goal requires 8 productions, a breadth-first search can generate up to 511 nodes.", c: true, p: 621,
          e: "Correct. Levels 0–8 of a full binary tree: 2^9 − 1 = 511 (Review Problem 23a)." }
      ]
    },
    {
      id: "11-21",
      section: "11.3 Reasoning",
      q: "According to the textbook, which of the following characteristics should a **heuristic** have?",
      options: [
        { t: "It should be a reasonable estimate of the amount of work remaining if the associated state were reached.", c: true, p: 594,
          e: "Correct. The better the estimate, the better the decisions based on it." },
        { t: "It should be easy to compute.", c: true, p: 594,
          e: "Correct. Otherwise it becomes a burden; we might as well do a breadth-first search." },
        { t: "It must always give the exact number of remaining moves.", c: false, p: 594,
          e: "Incorrect. A heuristic is only an estimate (\"projected cost\"); we rarely know which option is truly best." },
        { t: "It should give larger values to states that are closer to the goal.", c: false, p: 594,
          e: "Incorrect. The state with the smaller heuristic value appears closer to (cheaper to reach) the goal." },
        { t: "It must be computed by first building the complete state graph.", c: false, p: 594,
          e: "Incorrect. That would defeat its purpose; it must be cheap to compute for each state." }
      ]
    },
    {
      id: "11-22",
      section: "11.3 Reasoning",
      q: "For the eight-puzzle state below (goal: 1 2 3 / 4 5 6 / 7 8 _), which of the following are true? (\"Sum-of-distances\" is the heuristic of Section 11.3: the sum of each tile's distance from its home position.)",
      code: "2 8 3\n1 6 4\n7 _ 5\n\n(_ = vacancy)",
      options: [
        { t: "Its sum-of-distances heuristic value is 9.", c: true, p: 595,
          e: "Correct. 2:1, 8:2, 3:0, 1:1, 6:1, 4:2, 7:0, 5:2 → 1+2+0+1+1+2+0+2 = 9." },
        { t: "The number of tiles out of place is 6.", c: true, p: 594,
          e: "Correct. Tiles 2, 8, 1, 6, 4, 5 are misplaced; 3 and 7 are home." },
        { t: "Exactly 3 productions are applicable.", c: true, p: 588,
          e: "Correct. The vacancy is in the middle of the bottom edge: tiles 6 (down), 7 (right) and 5 (left) can move." },
        { t: "Using sum-of-distances, the best-fit algorithm would next expand the child obtained by moving tile 5 left (value 8).", c: true, p: 595,
          e: "Correct. Children: 6 down → 10, 7 right → 10, 5 left → 8; the smallest is 8." },
        { t: "Moving tile 6 down produces a state whose sum-of-distances value is 8.", c: false, p: 595,
          e: "Incorrect. Tile 6 moves from distance 1 to distance 2 (bottom middle vs. home at right middle), so the value becomes 10." }
      ]
    },
    {
      id: "11-23",
      section: "11.3 Reasoning",
      q: "The best-fit algorithm of Figure 11.10 has built the search tree below (heuristic values in parentheses; S was expanded first, then B). Which node will it expand next?",
      code: "              S (6)\n      /         |         \\\n   A (5)      B (4)      C (4)\n             /    \\\n          D (4)   E (5)",
      options: [
        { t: "A", c: false, p: 595,
          e: "Incorrect. A's value 5 is not the smallest among the leaves." },
        { t: "C", c: false, p: 595,
          e: "Incorrect. C ties with D at 4, but the algorithm selects the **leftmost** leaf with the smallest value, and D lies to the left of C." },
        { t: "D", c: true, p: 595,
          e: "Correct. Leaves from left to right: A(5), D(4), E(5), C(4). The leftmost leaf with the smallest value (4) is D." },
        { t: "E", c: false, p: 595,
          e: "Incorrect. E's value 5 is larger than 4." },
        { t: "S again, since it is the root", c: false, p: 595,
          e: "Incorrect. Only leaf nodes are considered; S has already been expanded." }
      ]
    },
    {
      id: "11-24",
      section: "11.3 Reasoning",
      q: "A route search has three leaf nodes. g = cost already traveled to reach the node, h = heuristic (estimated remaining cost). P: g = 7, h = 3; Q: g = 2, h = 6; R: g = 4, h = 5. Which of the following are true?",
      options: [
        { t: "The best-fit algorithm expands P next.", c: true, p: 595,
          e: "Correct. Best-fit looks only at the heuristic: P has the smallest h (3)." },
        { t: "The A* algorithm expands Q next.", c: true, p: 597,
          e: "Correct. A* uses g + h: P = 10, Q = 8, R = 9; Q is smallest." },
        { t: "The A* algorithm expands R next.", c: false, p: 597,
          e: "Incorrect. R's g + h = 9 is larger than Q's 8." },
        { t: "A* bases its decisions on estimates of the cost of complete potential paths, not merely on projected remaining costs.", c: true, p: 597,
          e: "Correct. That is the major difference from the best-fit algorithm." },
        { t: "The best-fit algorithm is guaranteed to find the shortest path, as a GPS requires.", c: false, p: 597,
          e: "Incorrect. Best-fit is not guaranteed to find the best solution; A* is the modified version that finds an optimal one." }
      ]
    },
    // ---------------- 11.4 Additional Areas of Research ----------------
    {
      id: "11-25",
      section: "11.4 Additional Areas of Research",
      q: "Which of the following statements about representing and manipulating knowledge are true?",
      options: [
        { t: "Real-world knowledge is the warehouse of knowledge maintained by human minds and drawn on with remarkable efficiency.", c: true, p: 601,
          e: "Correct. Giving machines this capability is a major challenge." },
        { t: "Knowledge occurs in both declarative and procedural forms, so representing it is more than representing facts.", c: true, p: 601,
          e: "Correct. Whether a single scheme can represent all knowledge is therefore questionable." },
        { t: "A single scheme that represents all forms of knowledge has already been found.", c: false, p: 601,
          e: "Incorrect. The book says it is questionable whether such a scheme will ever be found." },
        { t: "A good system must distinguish related information from relevant information.", c: true, p: 602,
          e: "Correct. \"He was born in January\" is related but not a relevant answer to \"Did Arthur win the race?\"" },
        { t: "Meta-reasoning means reasoning about reasoning.", c: true, p: 602,
          e: "Correct. Inserting reasoning into the extraction process; the closed-world assumption is an example." }
      ]
    },
    {
      id: "11-26",
      section: "11.4 Additional Areas of Research",
      q: "A magazine's database lists only its subscribers: Alice and Bob. It has no record at all about Carol. Which of the following are true about applying the **closed-world assumption**?",
      options: [
        { t: "The database can conclude that Carol does not subscribe.", c: true, p: 602,
          e: "Correct. A statement is false unless it can be explicitly derived; Carol is not on the list, so she does not subscribe." },
        { t: "The database cannot conclude anything about Carol because it has no information about her.", c: false, p: 602,
          e: "Incorrect. This is exactly the case the closed-world assumption handles (the Nicole Smith example)." },
        { t: "If the only knowledge were \"Carol subscribes OR Dave subscribes\", the assumption would conclude both are false — a contradiction.", c: true, p: 603,
          e: "Correct. Neither disjunct can be derived alone, so both are judged false, although at least one must be true (cf. Mickey/Donald)." },
        { t: "The closed-world assumption states that a statement is true unless it can be explicitly proven false.", c: false, p: 602,
          e: "Incorrect. It is the opposite: a statement is false unless it can be explicitly derived from the available information." },
        { t: "It is an example of meta-reasoning originally used in the context of database searches.", c: true, p: 602,
          e: "Correct. The book introduces it this way." }
      ]
    },
    {
      id: "11-27",
      section: "11.4 Additional Areas of Research",
      q: "The problem of keeping stored knowledge up to date in a changing environment — including indirect consequences, such as no longer having water in a vase that was knocked over and broken — is called:",
      options: [
        { t: "The frame problem", c: true, p: 603,
          e: "Correct. Solving it needs efficient storage/retrieval of massive information and proper reaction to indirect consequences." },
        { t: "The closed-world assumption", c: false, p: 602,
          e: "Incorrect. That is a meta-reasoning rule: a statement is false unless it can be derived." },
        { t: "The halting problem", c: false, p: 603,
          e: "Incorrect. The halting problem concerns whether programs terminate (theory of computation), not knowledge maintenance (not in this chapter)." },
        { t: "Information extraction", c: false, p: 586,
          e: "Incorrect. Information extraction pulls information out of documents into a useful form such as a frame." },
        { t: "The Turing test", c: false, p: 579,
          e: "Incorrect. The Turing test is a benchmark of apparent intelligence." }
      ]
    },
    {
      id: "11-28",
      section: "11.4 Additional Areas of Research",
      q: "Which of the following pairings of an example and the type of learning are correct?",
      options: [
        { t: "A word processor records a frequently used command sequence and replays it on request — learning by imitation", c: true, p: 604,
          e: "Correct. The person demonstrates the steps and the computer simply records them; little responsibility on the agent." },
        { t: "Learning to tell junk from welcome email using examples labeled by a person — supervised training", c: true, p: 604,
          e: "Correct. A person identifies the correct response for the training set and the agent generalizes." },
        { t: "A checkers program judging for itself whether it won or lost and improving through trial and error — reinforcement", c: true, p: 604,
          e: "Correct. The agent is given a general rule to judge success or failure; games suit this because success is easy to define." },
        { t: "A clustering algorithm finding groups in data with minimal human intervention — unsupervised training", c: true, p: 604,
          e: "Correct. Clustering, principal component analysis and unsupervised neural networks are the book's examples." },
        { t: "ALVINN learning to steer by comparing its decisions with a human driver's — reinforcement", c: false, p: 604,
          e: "Incorrect. ALVINN used supervised training: the human driver's choices served as the correct responses." }
      ]
    },
    {
      id: "11-29",
      section: "11.4 Additional Areas of Research",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "Learning by imitation places little responsibility on the agent.", c: false, p: 604,
          e: "True statement, so not an answer." },
        { t: "In supervised training, the series of examples is called the training set.", c: false, p: 604,
          e: "True statement, so not an answer." },
        { t: "In learning by reinforcement, a person must identify the correct response for every example.", c: true, p: 604,
          e: "Answer (NOT true). That describes supervised training; reinforcement lets the agent judge success or failure itself and act autonomously." },
        { t: "Learning is \"target based\" whereas discovery is not.", c: false, p: 604,
          e: "True statement, so not an answer. Discovery carries a connotation of the unexpected." },
        { t: "AUTOCLASS rediscovered Ohm's law and Kepler's third law.", c: true, p: 605,
          e: "Answer (NOT true). That was Bacon; AUTOCLASS used infrared spectral data to discover new classes of stars." }
      ]
    },
    {
      id: "11-30",
      section: "11.4 Additional Areas of Research",
      q: "Which of the following statements about **genetic algorithms** are true?",
      options: [
        { t: "Each trial solution is called a chromosome, and each component of a chromosome is called a gene.", c: true, p: 606,
          e: "Correct. For the eight-puzzle, a chromosome can be a random sequence of tile moves and a gene a single move." },
        { t: "Parents are selected randomly but with a probabilistic preference for chromosomes that seem most promising.", c: true, p: 606,
          e: "Correct. This emulates survival of the fittest; choosing good parents is perhaps the most problematic step." },
        { t: "They can be used for problems too complex for search techniques such as A* (out of memory or time).", c: true, p: 605,
          e: "Correct. A solution can sometimes be discovered through an evolutionary process over many generations." },
        { t: "When applied to program development, the approach is called evolutionary programming, and has been used with functional programming languages.", c: true, p: 606,
          e: "Correct. Functions in the starting collection form the \"gene pool\"." },
        { t: "They have been used to train neural networks: each randomly generated set of weights serves as a chromosome.", c: true, p: 610,
          e: "Correct. Chromosomes producing the fewest errors get a greater chance of becoming parents." }
      ]
    },
    {
      id: "11-31",
      section: "11.4 Additional Areas of Research",
      q: "Two parent chromosomes are P1 = 10110010 and P2 = 01011101. Offspring are formed by taking the first 3 bits of one parent and the remaining 5 bits of the other. Which of the following are true?",
      options: [
        { t: "10111101 is one possible offspring.", c: true, p: 606,
          e: "Correct. 101 (from P1) + 11101 (from P2) = 10111101. (The term \"crossover\" is not in the textbook, which says each offspring is a combination of genes from the parents.)" },
        { t: "01010010 is one possible offspring.", c: true, p: 606,
          e: "Correct. 010 (from P2) + 10010 (from P1) = 01010010." },
        { t: "10011101 is one possible offspring.", c: false, p: 606,
          e: "Incorrect. 10011101 = 10 + 011101 comes from splitting after bit 2, not bit 3." },
        { t: "Mutating (flipping) the last bit of 10111101 gives 10111100.", c: true, p: 606,
          e: "Correct. 1 → 0 in the last position. The book's mutation example for the eight-puzzle is switching two moves." },
        { t: "Splitting after bit 4 instead of bit 3 would give different offspring for these two parents.", c: false, p: 606,
          e: "Incorrect. Bit 4 is 1 in both parents, so 1011+1101 = 10111101 and 0101+0010 = 01010010 — the same offspring." }
      ]
    },
    // ---------------- 11.5 Artificial Neural Networks ----------------
    {
      id: "11-32",
      section: "11.5 Artificial Neural Networks",
      q: "Which of the following statements about neurons are true?",
      options: [
        { t: "A biological neuron has input tentacles called dendrites and an output tentacle called the axon.", c: true, p: 607,
          e: "Correct. See Figure 11.15." },
        { t: "Dendrites pick up signals from other cells' axons across small gaps called synapses.", c: true, p: 607,
          e: "Correct. The chemical composition of a synapse is believed to determine whether an input excites or inhibits." },
        { t: "An artificial neuron outputs 1 if its effective input exceeds its threshold value, and 0 otherwise.", c: true, p: 607,
          e: "Correct. 1 simulates an excited state, 0 an inhibited state." },
        { t: "The effective input is the weighted sum v1w1 + v2w2 + ... of the actual inputs.", c: true, p: 608,
          e: "Correct. See Figure 11.16." },
        { t: "A negative weight gives the corresponding input an inhibiting effect.", c: true, p: 608,
          e: "Correct. A 1 on that input lowers the weighted sum, tending to keep it below the threshold; the weight's size controls the degree." }
      ]
    },
    {
      id: "11-33",
      section: "11.5 Artificial Neural Networks",
      q: "A neuron has threshold 1.5 and weights w1 = 2, w2 = −1, w3 = 1.5. Which input patterns (v1, v2, v3) make it output 1?",
      code: "        v1 --( 2  )--\\\n        v2 --( -1 )----> [ 1.5 ] --> output\n        v3 --( 1.5)--/",
      options: [
        { t: "(1, 0, 0)", c: true, p: 608,
          e: "Correct. Effective input = 2 > 1.5 → 1." },
        { t: "(1, 1, 0)", c: false, p: 608,
          e: "Incorrect. 2 − 1 = 1, not above 1.5 → 0." },
        { t: "(0, 0, 1)", c: false, p: 608,
          e: "Incorrect. Effective input = 1.5, which equals but does not **exceed** the threshold → 0." },
        { t: "(1, 1, 1)", c: true, p: 608,
          e: "Correct. 2 − 1 + 1.5 = 2.5 > 1.5 → 1." },
        { t: "(1, 0, 1)", c: true, p: 608,
          e: "Correct. 2 + 1.5 = 3.5 > 1.5 → 1." }
      ]
    },
    {
      id: "11-34",
      section: "11.5 Artificial Neural Networks",
      q: "Which of the following single threshold neurons (inputs are 0 or 1) behave as stated?",
      options: [
        { t: "Weights 1, 1 and threshold 0.5: computes OR.", c: true, p: 608,
          e: "Correct. Sums 0, 1, 1, 2 for inputs 00, 01, 10, 11; only 0 fails to exceed 0.5 → 0, 1, 1, 1." },
        { t: "Weights 1, 1 and threshold 1.5: computes AND.", c: true, p: 609,
          e: "Correct. Only input 11 gives 2 > 1.5 → 0, 0, 0, 1 (like Figure 11.18b's behavior)." },
        { t: "Weights 1, −1 and threshold 0.5: outputs 1 only for input (1, 0).", c: true, p: 611,
          e: "Correct. Sums: 00 → 0, 01 → −1, 10 → 1, 11 → 0; only 1 > 0.5 (cf. Exercise 1 of Section 11.5)." },
        { t: "One input with weight −1 and threshold −0.5: computes NOT.", c: true, p: 608,
          e: "Correct. Input 0 → 0 > −0.5 → 1; input 1 → −1 → 0." },
        { t: "Weights 1, 1 with a suitable threshold: computes XOR.", c: false, p: 609,
          e: "Incorrect. No single threshold works (XOR is not linearly separable — not in the textbook); Figure 11.18a needs a multi-layer network." }
      ]
    },
    {
      id: "11-35",
      section: "11.5 Artificial Neural Networks",
      q: "A three-input neuron should output 1 if and only if **at least two** of its inputs are 1. Which of the following settings do **NOT** achieve this?",
      options: [
        { t: "Weights 1, 1, 1; threshold 1.5", c: false, p: 608,
          e: "Works (not an answer): two 1s give 2 > 1.5, one 1 gives 1 ≤ 1.5." },
        { t: "Weights 1, 1, 1; threshold 2", c: true, p: 608,
          e: "Answer: two 1s give exactly 2, which does not exceed 2, so the output is 1 only when all three are 1." },
        { t: "Weights 0.5, 0.5, 0.5; threshold 0.75", c: false, p: 608,
          e: "Works (not an answer): two 1s give 1 > 0.75, one gives 0.5." },
        { t: "Weights 2, 2, 2; threshold 3", c: false, p: 608,
          e: "Works (not an answer): two 1s give 4 > 3, one gives 2." },
        { t: "Weights 1, 1, 1; threshold 2.5", c: true, p: 608,
          e: "Answer: two 1s give 2 < 2.5, so only (1,1,1) outputs 1." }
      ]
    },
    {
      id: "11-36",
      section: "11.5 Artificial Neural Networks",
      q: "Consider the network below (each neuron outputs 1 iff its weighted input sum exceeds its threshold). Which of the following are true?",
      code: "Hidden neuron H1: inputs x1, x2, weights 1, 1, threshold 0.5\nHidden neuron H2: inputs x1, x2, weights 1, 1, threshold 1.5\nOutput neuron  O: inputs H1, H2, weights 1, -1, threshold 0.5",
      options: [
        { t: "For input (x1, x2) = (0, 1), the output is 1.", c: true, p: 609,
          e: "Correct. H1 = 1 (1 > 0.5), H2 = 0 (1 ≤ 1.5); O: 1·1 + 0·(−1) = 1 > 0.5 → 1." },
        { t: "For input (1, 1), the output is 1.", c: false, p: 609,
          e: "Incorrect. H1 = 1, H2 = 1 (2 > 1.5); O: 1 − 1 = 0 ≤ 0.5 → 0." },
        { t: "Hidden neuron H2 by itself computes AND of x1 and x2.", c: true, p: 609,
          e: "Correct. Only (1,1) gives 2 > 1.5." },
        { t: "The network outputs 1 exactly when its two inputs differ (XOR), like Figure 11.18a.", c: true, p: 609,
          e: "Correct. Outputs for 00, 01, 10, 11 are 0, 1, 1, 0." },
        { t: "If the output threshold were raised to 1.5, the network would output 1 only for input (1, 1).", c: false, p: 609,
          e: "Incorrect. O's weighted sum is at most 1 (for 01 and 10), so with threshold 1.5 the output would always be 0." }
      ]
    },
    {
      id: "11-37",
      section: "11.5 Artificial Neural Networks",
      q: "ALVINN takes input from a 30 × 32 sensor array, every sensor connected to each of 4 hidden neurons, and every hidden neuron connected to each of 30 output neurons. Which of the following are true?",
      options: [
        { t: "Each hidden neuron has 960 inputs.", c: true, p: 610,
          e: "Correct. 30 × 32 = 960 sensors, each reporting to every hidden neuron." },
        { t: "There are 3,840 weighted connections between the sensors and the hidden layer.", c: true, p: 610,
          e: "Correct. 960 × 4 = 3,840." },
        { t: "The network has 3,960 weighted connections in total.", c: true, p: 610,
          e: "Correct. 3,840 + 4 × 30 = 3,840 + 120 = 3,960." },
        { t: "Its weights were set by the programmer and plugged in, rather than learned.", c: false, p: 609,
          e: "Incorrect. Neural networks are trained, not programmed; ALVINN watched a human drive and adjusted its weights (supervised training)." },
        { t: "Recovery from mistakes was learned automatically, with no need to enrich the training data.", c: false, p: 610,
          e: "Incorrect. ALVINN did not learn to recover from mistakes, so the human data had to be artificially enriched with recovery situations." }
      ]
    },
    // ---------------- 11.6 Robotics ----------------
    {
      id: "11-38",
      section: "11.6 Robotics",
      q: "Which of the following statements about robotics are true?",
      options: [
        { t: "Reactive robots maintain detailed records of their environment and construct detailed plans of action in advance.", c: false, p: 614,
          e: "Incorrect. That is the plan-based approach; reactive robots apply simple rules moment by moment." },
        { t: "Industrial robot arms are typically rigidly programmed and work without sensors, assuming parts arrive in exact positions.", c: true, p: 613,
          e: "Correct. Most robots are still not very autonomous." },
        { t: "The RoboCup competition aims at a robot team that can beat world-class human soccer teams by 2050.", c: true, p: 614,
          e: "Correct. Robots must reason about teammates' and opponents' actions — multilevel reasoning." },
        { t: "Evolutionary robotics has been applied both to control systems and to a robot's physical body (e.g., sensor placement).", c: true, p: 614,
          e: "Correct. A tadpole's control system was evolved into a crawling robot; sensor positions have also been evolved." },
        { t: "Wheeled robots are relatively easy to build but terrain-limited; legged robots offer greater mobility but are significantly more complex.", c: true, p: 612,
          e: "Correct. E.g., two-legged robots must constantly monitor and adjust their stance; Honda's Asimo can climb stairs and run." }
      ]
    },
    {
      id: "11-39",
      section: "11.6 Robotics",
      q: "A robot vacuum cleaner moves about a floor applying simple rules to avoid each obstacle as it is encountered, without remembering where the furniture is. Which approach does it follow?",
      options: [
        { t: "Reactive robotics", c: true, p: 614,
          e: "Correct. The book cites the iRobot Roomba as moving in a reactive mode — the family pet will not be in the same place next time anyway." },
        { t: "Plan-based robotics with a detailed inventory of objects and their locations", c: false, p: 614,
          e: "Incorrect. That approach keeps detailed records and builds precise plans, which this robot avoids." },
        { t: "Learning by imitation", c: false, p: 603,
          e: "Incorrect. Imitation means a person demonstrates steps that the computer records." },
        { t: "Evolutionary programming", c: false, p: 606,
          e: "Incorrect. Evolutionary programming evolves programs over generations; it does not describe moment-to-moment behavior." },
        { t: "Teleoperation by a human operator", c: false, p: 613,
          e: "Incorrect. Teleoperated robots (like Mars rovers, UAVs) rely on human operators for intelligence (the term is not in the textbook)." }
      ]
    },
    // ---------------- 11.7 Considering the Consequences ----------------
    {
      id: "11-40",
      section: "11.7 Considering the Consequences",
      q: "Which of the following statements reflect the textbook's discussion of the consequences of AI?",
      options: [
        { t: "Gandhi argued that India would be better served by spinning wheels in peasants' homes than by large textile mills.", c: true, p: 615,
          e: "Correct. Distributed production benefiting multitudes vs. centralized mass production employing few." },
        { t: "Weizenbaum argued that, since we cannot make computers wise, we ought not give them tasks that demand wisdom.", c: true, p: 618,
          e: "Correct. From Computer Power and Human Reason." },
        { t: "Weizenbaum concluded that the relevant issues about computers and mind are technological and mathematical.", c: false, p: 618,
          e: "Incorrect. He concluded they are neither technological nor mathematical — they are ethical." },
        { t: "The mid-twentieth-century use of IQ tests is cited to show that society treated all children equally regardless of score.", c: false, p: 617,
          e: "Incorrect. The example shows society tended to disregard the capabilities of those at the lower end of the scale." },
        { t: "The textbook presents advancing AI as purely beneficial, with no potential perils.", c: false, p: 615,
          e: "Incorrect. It stresses perils as well: one person's gain might be another's loss." }
      ]
    }
  ]
});
