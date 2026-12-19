/*
 * Chapter 0 — Introduction
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch0",
  title: "Chapter 0 — Introduction",
  pdfOffset: 16, // 課本頁碼 18 = PDF 第 2 頁
  questions: [
    {
      id: "0-01",
      section: "0.1 The Role of Algorithms",
      q: "According to the textbook, which of the following statements about the study of algorithms are correct?",
      options: [
        { t: "The study of algorithms began as a subject in mathematics.", c: true, p: 18,
          e: "Correct. The text says the study of algorithms began as a subject in mathematics; mathematicians searched for algorithms long before modern computers existed." },
        { t: "The study of algorithms only began after the first electronic computers were built.", c: false, p: 18,
          e: "Incorrect. The search for algorithms was a significant activity of mathematicians long before today's computers." },
        { t: "The long division algorithm is one of the best known examples of this early research.", c: true, p: 18,
          e: "Correct. Long division (finding the quotient of two multiple-digit numbers) is given as a best-known example." },
        { t: "The Euclidean algorithm is used for finding the square root of a positive integer.", c: false, p: 19,
          e: "Incorrect. The Euclidean algorithm finds the greatest common divisor (GCD) of two positive integers (Figure 0.2)." },
        { t: "Chapter 0 gives the precise, formal definition of an algorithm.", c: false, p: 18,
          e: "Incorrect. Chapter 0 only gives an informal definition; the text says it will be more precise later, in Chapter 5." }
      ]
    },
    {
      id: "0-02",
      section: "0.1 The Role of Algorithms",
      q: "Which of the following statements about algorithms, programs, and software are correct?",
      options: [
        { t: "Informally, an algorithm is a set of steps that defines how a task is performed.", c: true, p: 18,
          e: "Correct. This is the textbook's informal definition of an algorithm." },
        { t: "A representation of an algorithm is called a program.", c: true, p: 18,
          e: "Correct. The text defines a program as a representation of an algorithm." },
        { t: "Programs, and the algorithms they represent, are collectively referred to as hardware.", c: false, p: 18,
          e: "Incorrect. They are collectively called software; the machinery itself is the hardware." },
        { t: "Developing a program, encoding it in machine-compatible form, and inserting it into a machine is called programming, or sometimes coding.", c: true, p: 18,
          e: "Correct. This is exactly how the text defines programming (coding)." },
        { t: "Algorithms only exist for tasks that are executed by electronic computers.", c: false, p: 18,
          e: "Incorrect. The text lists everyday algorithms such as recipes, directions, washing-machine instructions, sheet music and magic tricks." }
      ]
    },
    {
      id: "0-03",
      section: "0.1 The Role of Algorithms",
      q: "The textbook gives several everyday examples of algorithms. Which of the following pairings are mentioned in the text?",
      options: [
        { t: "Cooking — recipes", c: true, p: 18, e: "Correct. Algorithms for cooking are called recipes." },
        { t: "Finding your way through a strange city — directions", c: true, p: 18, e: "Correct. These algorithms are more commonly called directions." },
        { t: "Operating washing machines — instructions usually displayed on the inside of the washer's lid", c: true, p: 18,
          e: "Correct. The text says they are usually displayed on the inside of the washer's lid or on the wall of a laundromat." },
        { t: "Playing music — sheet music", c: true, p: 18, e: "Correct. Algorithms for playing music are expressed in the form of sheet music." },
        { t: "Performing magic tricks — shown in Figure 0.1", c: true, p: 19, e: "Correct. Figure 0.1 shows an algorithm for a magic trick (red and black cards)." }
      ]
    },
    {
      id: "0-04",
      section: "0.1 The Role of Algorithms (Figure 0.2)",
      q: "Which of the following statements about the Euclidean algorithm (Figure 0.2) are correct?",
      options: [
        { t: "It was discovered by the Ancient Greek mathematician Euclid.", c: true, p: 18, e: "Correct. The text attributes it to the Ancient Greek mathematician Euclid." },
        { t: "It finds the greatest common divisor of two positive integers.", c: true, p: 19, e: "Correct. Figure 0.2: finding the GCD of two positive integers." },
        { t: "It finds the least common multiple of two positive integers.", c: false, p: 19, e: "Incorrect. It computes the greatest common divisor, not the least common multiple." },
        { t: "In Step 1, M is assigned the larger input value and N the smaller input value.", c: true, p: 19, e: "Correct. Step 1 assigns M and N the larger and smaller of the two inputs, respectively." },
        { t: "When the remainder R becomes 0, the greatest common divisor is the value currently assigned to M.", c: false, p: 19,
          e: "Incorrect. When R is 0, the GCD is the value currently assigned to N (Step 3)." }
      ]
    },
    {
      id: "0-05",
      section: "0.1 The Role of Algorithms",
      q: "According to the textbook, which statements about intelligence, algorithms, and machines are correct?",
      options: [
        { t: "Once an algorithm for a task has been found, performing the task still requires a deep understanding of the principles behind the algorithm.", c: false, p: 19,
          e: "Incorrect. Once an algorithm is found, performing the task is reduced to merely following directions; no understanding of the underlying principles is needed." },
        { t: "In a sense, the intelligence required to solve the problem is encoded in the algorithm.", c: true, p: 20, e: "Correct. The text states this directly." },
        { t: "We can construct a machine to perform a task only if an algorithm exists for performing that task.", c: true, p: 20, e: "Correct." },
        { t: "If no algorithm exists for solving a problem, then the solution of that problem lies beyond the capabilities of machines.", c: true, p: 20, e: "Correct." },
        { t: "With enough processing power, the intelligence displayed by machines becomes unlimited, regardless of algorithms.", c: false, p: 20,
          e: "Incorrect. The level of intelligence displayed by machines is limited by the intelligence that can be conveyed through algorithms." }
      ]
    },
    {
      id: "0-06",
      section: "0.1 The Role of Algorithms",
      q: "Which of the following statements about Kurt Gödel's incompleteness theorem are correct?",
      options: [
        { t: "It was published in the 1930s.", c: true, p: 20, e: "Correct. The limitations of algorithmic capabilities were solidified in the 1930s with Gödel's theorem." },
        { t: "It states that in any mathematical theory encompassing our traditional arithmetic system, there are statements whose truth or falseness cannot be established by algorithmic means.", c: true, p: 20,
          e: "Correct. This is the textbook's summary of the theorem." },
        { t: "It proved that every statement in arithmetic can eventually be decided by an algorithm.", c: false, p: 20,
          e: "Incorrect. It proved the opposite: a complete study of our arithmetic system lies beyond the capabilities of algorithmic activities." },
        { t: "The study of algorithmic capabilities that followed it was the beginning of the field known today as computer science.", c: true, p: 20, e: "Correct." },
        { t: "Gödel used the theorem to design the first vacuum tube computer.", c: false, p: 22,
          e: "Incorrect (not in the textbook). The first vacuum tube machine was apparently the Atanasoff-Berry machine, built by John Atanasoff and Clifford Berry." }
      ]
    },
    {
      id: "0-07",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about the abacus are correct?",
      options: [
        { t: "It probably had its roots in ancient China.", c: true, p: 20, e: "Correct." },
        { t: "It was used in the early Greek and Roman civilizations.", c: true, p: 20, e: "Correct." },
        { t: "It represents and stores data through the positions of beads strung on rods.", c: true, p: 21, e: "Correct. It is in the positions of the beads that the abacus represents and stores data." },
        { t: "It represents data through the positions of gears.", c: false, p: 21, e: "Incorrect. Gear positioning describes the machines of Pascal, Leibniz, and Babbage, not the abacus." },
        { t: "It was invented by Blaise Pascal in France.", c: false, p: 20, e: "Incorrect. Pascal built a gear-based adding machine much later; the abacus probably originated in ancient China." }
      ]
    },
    {
      id: "0-08",
      section: "0.2 The History of Computing",
      q: "According to the textbook, which ONE of the following best describes the abacus by itself?",
      options: [
        { t: "A complete computational machine that controls the execution of algorithms on its own.", c: false, p: 21, e: "Incorrect. For control of an algorithm's execution, the abacus relies on a human operator." },
        { t: "Merely a data storage system that must be combined with a human to create a complete computational machine.", c: true, p: 21, e: "Correct. This is the textbook's description." },
        { t: "A programmable machine that reads instructions from punched cards.", c: false, p: 21, e: "Incorrect. Reading instructions from holes in cards describes Babbage's Analytical Engine design." },
        { t: "An electromechanical machine that uses relays.", c: false, p: 22, e: "Incorrect. Relays were used by machines such as Stibitz's machine and the Mark I." },
        { t: "The first totally electronic computer.", c: false, p: 22, e: "Incorrect. The first vacuum tube (electronic) machine was apparently the Atanasoff-Berry machine." }
      ]
    },
    {
      id: "0-09",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about the gear-based machines of Pascal, Leibniz, and Babbage are correct?",
      options: [
        { t: "The inventors were Blaise Pascal of France, Gottfried Wilhelm Leibniz of Germany, and Charles Babbage of England.", c: true, p: 21, e: "Correct." },
        { t: "Pascal's machine was built to perform only addition.", c: true, p: 21, e: "Correct. The sequence of steps was embedded in the structure of the machine itself." },
        { t: "With Leibniz's machine, the operator could select from a variety of arithmetic operations.", c: true, p: 21, e: "Correct, although its algorithms were still firmly embedded in its architecture." },
        { t: "The output of Pascal's and Leibniz's machines was printed on paper to eliminate transcription errors.", c: false, p: 21,
          e: "Incorrect. Their output was achieved by observing the final gear positions. It was Babbage who envisioned printing results on paper." },
        { t: "These machines represented data through gear positioning, with data entered by establishing initial gear positions.", c: true, p: 21, e: "Correct." }
      ]
    },
    {
      id: "0-10",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about Charles Babbage and his machines are correct?",
      options: [
        { t: "Only a demonstration model of his Difference Engine was constructed.", c: true, p: 21, e: "Correct (also repeated in the Difference Engine box on p. 23)." },
        { t: "His Analytical Engine was completed and widely used by governments in the 1800s.", c: false, p: 21, e: "Incorrect. The Analytical Engine was never funded for construction." },
        { t: "His Analytical Engine was designed to read instructions in the form of holes in paper cards, so it was programmable.", c: true, p: 21, e: "Correct." },
        { t: "He envisioned machines that would print results on paper so that transcription errors would be eliminated.", c: true, p: 21, e: "Correct." },
        { t: "He originated the idea of communicating an algorithm via holes in paper.", c: false, p: 21, e: "Incorrect. Babbage got the idea from Joseph Jacquard's weaving loom (1801)." }
      ]
    },
    {
      id: "0-11",
      section: "0.2 The History of Computing (Babbage's Difference Engine box)",
      q: "The Difference Engine computed values using \"successive differences.\" Using the squares of integers as in the textbook example, which statements are correct?",
      options: [
        { t: "The technique is called computing \"successive differences.\"", c: true, p: 23, e: "Correct." },
        { t: "For the squares 0, 1, 4, 9, the second differences are all equal to 2.", c: true, p: 23, e: "Correct. First differences are 1, 3, 5; second differences are 3−1 = 2 and 5−3 = 2." },
        { t: "The first difference between 4² and 3² is 7, so 4² = 9 + 7 = 16.", c: true, p: 23, e: "Correct. (3² − 2²) = 5, add the constant second difference 2 → 7, so 4² = 16." },
        { t: "Continuing the procedure, the next first difference is 8, so 5² = 16 + 8 = 24.", c: false, p: 23,
          e: "Incorrect. The next first difference is 7 + 2 = 9, so 5² = 16 + 9 = 25." },
        { t: "The example is based on the fact that the derivative of y = x² is a straight line with a slope of 2.", c: true, p: 23, e: "Correct. The text mentions this note for calculus students." }
      ]
    },
    {
      id: "0-12",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about punched cards are correct?",
      options: [
        { t: "Joseph Jacquard developed, in 1801, a weaving loom whose steps were determined by patterns of holes in cards.", c: true, p: 21, e: "Correct." },
        { t: "Jacquard's cards were large, thick cards made of wood (or cardboard).", c: true, p: 21, e: "Correct." },
        { t: "Herman Hollerith used holes in paper cards to speed up the tabulation of the 1890 U.S. census.", c: true, p: 21, e: "Correct." },
        { t: "Hollerith's census work led to the creation of Microsoft.", c: false, p: 21, e: "Incorrect. Hollerith's work led to the creation of IBM." },
        { t: "Punched cards survived as a popular means of communicating with computers well into the 1970s.", c: true, p: 21, e: "Correct." }
      ]
    },
    {
      id: "0-13",
      section: "0.2 The History of Computing",
      q: "Babbage got the idea of communicating an algorithm via holes in paper from which ONE person?",
      options: [
        { t: "Joseph Jacquard", c: true, p: 21, e: "Correct. Jacquard's 1801 weaving loom used patterns of holes in cards." },
        { t: "Herman Hollerith", c: false, p: 21, e: "Incorrect. Hollerith (1860–1929) was another beneficiary of Jacquard's idea, later than Babbage." },
        { t: "Blaise Pascal", c: false, p: 21, e: "Incorrect. Pascal built a gear-based adding machine." },
        { t: "Gottfried Wilhelm Leibniz", c: false, p: 21, e: "Incorrect. Leibniz built a gear-based machine with embedded algorithms." },
        { t: "John von Neumann", c: false, p: 21, e: "Incorrect (not in the textbook's account). The text credits Joseph Jacquard." }
      ]
    },
    {
      id: "0-14",
      section: "0.2 The History of Computing (Augusta Ada Byron box)",
      q: "Which of the following statements about Augusta Ada Byron (Ada Lovelace) are correct?",
      options: [
        { t: "She is often identified today as the world's first programmer.", c: true, p: 21, e: "Correct (also stated in the box on p. 24)." },
        { t: "She translated a paper about Babbage's Analytical Engine from French into English and attached an addendum with examples of how the engine could be programmed.", c: true, p: 24,
          e: "Correct. Her addendum is considered to contain the first examples of computer programs." },
        { t: "She designed the Analytical Engine herself, and Babbage only translated her work.", c: false, p: 24, e: "Incorrect. Babbage designed the Analytical Engine; Ada Byron translated a paper about it." },
        { t: "She became fascinated by Babbage's machines at a demonstration of a prototype of his Difference Engine in 1833.", c: true, p: 24, e: "Correct." },
        { t: "IBM named a prominent programming language (Ada) in her honor.", c: false, p: 24, e: "Incorrect. It was the U.S. Department of Defense that named the language Ada in her honor." }
      ]
    },
    {
      id: "0-15",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about electromechanical machines of the early 1900s are correct?",
      options: [
        { t: "George Stibitz's electromechanical machine was completed in 1940 at Bell Laboratories.", c: true, p: 21, e: "Correct." },
        { t: "The Mark I was completed in 1944 at Harvard University by Howard Aiken and a group of IBM engineers.", c: true, p: 21, e: "Correct." },
        { t: "Stibitz's machine and the Mark I made heavy use of vacuum tubes.", c: false, p: 22, e: "Incorrect. They made heavy use of electronically controlled mechanical relays." },
        { t: "These relay machines were obsolete almost as soon as they were built.", c: true, p: 22, e: "Correct, because other researchers were already building totally electronic computers with vacuum tubes." },
        { t: "The Mark I was built at MIT under the direction of Alan Turing.", c: false, p: 21, e: "Incorrect (Alan Turing is not mentioned). The Mark I was built at Harvard by Howard Aiken and IBM engineers." }
      ]
    },
    {
      id: "0-16",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about early vacuum tube computers are correct?",
      options: [
        { t: "The Atanasoff-Berry machine was constructed from 1937 to 1941 at Iowa State College by John Atanasoff and Clifford Berry.", c: true, p: 22, e: "Correct." },
        { t: "Colossus was built under the direction of Tommy Flowers in England to decode German messages during World War II.", c: true, p: 22, e: "Correct." },
        { t: "Only a single Colossus was built, and its existence was widely publicized right after the war.", c: false, p: 22,
          e: "Incorrect. As many as ten were apparently built, and military secrecy kept them out of the \"computer family tree.\"" },
        { t: "ENIAC was developed by John Mauchly and J. Presper Eckert at the Moore School of Electrical Engineering, University of Pennsylvania.", c: true, p: 22, e: "Correct." },
        { t: "ENIAC stands for Electronic Numerical Integrator and Computer.", c: true, p: 22, e: "Correct." }
      ]
    },
    {
      id: "0-17",
      section: "0.2 The History of Computing",
      q: "According to the textbook, which ONE machine was apparently the first of the vacuum tube (totally electronic) machines?",
      options: [
        { t: "The Atanasoff-Berry machine", c: true, p: 22, e: "Correct. The text says the first was apparently the Atanasoff-Berry machine (1937–1941)." },
        { t: "ENIAC", c: false, p: 22, e: "Incorrect. ENIAC is described as a more flexible machine that soon followed." },
        { t: "Colossus", c: false, p: 22, e: "Incorrect. Colossus is described as \"another\" vacuum tube machine." },
        { t: "Harvard Mark I", c: false, p: 21, e: "Incorrect. The Mark I used electromechanical relays." },
        { t: "UNIVAC I", c: false, p: 22, e: "Incorrect (not mentioned in the textbook)." }
      ]
    },
    {
      id: "0-18",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about transistors, integrated circuits, and chips are correct?",
      options: [
        { t: "William Shockley, John Bardeen, and Walter Brattain were awarded a Nobel Prize for the invention of the transistor.", c: true, p: 22, e: "Correct." },
        { t: "Jack Kilby won a Nobel Prize in physics for integrated circuits.", c: true, p: 22, e: "Correct." },
        { t: "Gordon Moore won the Nobel Prize in physics for inventing the integrated circuit.", c: false, p: 22, e: "Incorrect (not in the textbook). The text credits Jack Kilby for integrated circuits." },
        { t: "The processing power of computing machines began to double every six months.", c: false, p: 22, e: "Incorrect. The text says processing power began to double every two years." },
        { t: "Integrated circuits encased in toy-sized blocks of plastic are called chips.", c: true, p: 22, e: "Correct." }
      ]
    },
    {
      id: "0-19",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about early computer pioneers are correct according to the textbook?",
      options: [
        { t: "Tommy Flowers directed the construction of Colossus in England.", c: true, p: 22, e: "Correct." },
        { t: "Tim Berners-Lee is described as a British scientist.", c: true, p: 24, e: "Correct. He proposed the World Wide Web." },
        { t: "John Atanasoff developed ENIAC at the University of Pennsylvania.", c: false, p: 22, e: "Incorrect. Atanasoff built the Atanasoff-Berry machine at Iowa State; ENIAC was by Mauchly and Eckert." },
        { t: "Howard Aiken completed the Mark I at Bell Laboratories.", c: false, p: 21, e: "Incorrect. The Mark I was completed at Harvard; Bell Laboratories is where Stibitz's machine was completed." },
        { t: "Clifford Berry was Charles Babbage's assistant.", c: false, p: 22, e: "Incorrect. Clifford Berry was John Atanasoff's assistant." }
      ]
    },
    {
      id: "0-20",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about the rise of desktop computers are correct?",
      options: [
        { t: "Steve Jobs and Stephen Wozniak established Apple Computer, Inc. in 1976.", c: true, p: 23, e: "Correct." },
        { t: "Commodore, Heathkit, and Radio Shack also marketed similar home computer products.", c: true, p: 23, e: "Correct." },
        { t: "Early home computers were immediately embraced by the business community, which abandoned IBM mainframes.", c: false, p: 23,
          e: "Incorrect. They were popular among hobbyists but not widely accepted by business, which kept looking to IBM's mainframes." },
        { t: "In 1981, IBM introduced its first desktop computer, the PC, whose underlying software was developed by Microsoft.", c: true, p: 24, e: "Correct." },
        { t: "Today the term PC refers strictly to machines manufactured by IBM only.", c: false, p: 24,
          e: "Incorrect. PC is widely used for all machines (from various manufacturers) whose design evolved from IBM's desktop, and sometimes for desktops/laptops in general." }
      ]
    },
    {
      id: "0-21",
      section: "0.2 The History of Computing",
      q: "Which ONE company developed the underlying software for IBM's first desktop computer (the PC) in 1981?",
      options: [
        { t: "Apple Computer, Inc.", c: false, p: 23, e: "Incorrect. Apple was a competitor in the home computer market." },
        { t: "Microsoft", c: true, p: 24, e: "Correct. The PC's underlying software was developed by a newly-formed company known as Microsoft." },
        { t: "Commodore", c: false, p: 23, e: "Incorrect. Commodore marketed its own home computers." },
        { t: "Intel", c: false, p: 24, e: "Incorrect (not mentioned in the textbook)." },
        { t: "Google", c: false, p: 25, e: "Incorrect. Google was founded in 1998." }
      ]
    },
    {
      id: "0-22",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about the Internet and the World Wide Web are correct?",
      options: [
        { t: "Tim Berners-Lee proposed a system linking documents stored on computers throughout the Internet, called the World Wide Web.", c: true, p: 24, e: "Correct." },
        { t: "The Internet and the World Wide Web are two names for exactly the same thing.", c: false, p: 24,
          e: "Incorrect. The Internet is the world-wide system connecting computers; the Web is a maze of linked documents stored on computers throughout the Internet." },
        { t: "Search engines were developed to \"sift through\" the Web, \"categorize\" their findings, and help users research topics.", c: true, p: 24, e: "Correct." },
        { t: "The textbook names Google, Yahoo, and Microsoft as major players in the search engine field.", c: true, p: 24, e: "Correct." },
        { t: "Tim Berners-Lee founded Google in 1998.", c: false, p: 25, e: "Incorrect. The textbook does not link Berners-Lee to Google's founding." }
      ]
    },
    {
      id: "0-23",
      section: "0.2 The History of Computing",
      q: "Which of the following statements about computer miniaturization and smartphones are correct?",
      options: [
        { t: "Automobiles may now contain dozens of small computers, e.g., running GPS and monitoring the engine.", c: true, p: 25, e: "Correct." },
        { t: "Smartphones are hand-held general-purpose computers on which telephony is only one of many applications.", c: true, p: 25, e: "Correct." },
        { t: "Smartphones are less powerful than the supercomputers of prior decades.", c: false, p: 25, e: "Incorrect. They are described as more powerful than the supercomputers of prior decades." },
        { t: "Accelerometers are used to detect the phone's orientation and motion.", c: true, p: 25, e: "Correct." },
        { t: "Many argue that the smartphone is having a greater effect on global society than the PC revolution.", c: true, p: 25, e: "Correct." }
      ]
    },
    {
      id: "0-24",
      section: "0.2 The History of Computing (Google box)",
      q: "Which of the following statements about Google, as described in the textbook, are correct?",
      options: [
        { t: "Google was founded in 1998.", c: true, p: 25, e: "Correct." },
        { t: "YouTube raised questions about how far a company should be liable for information others distribute through its services.", c: true, p: 25, e: "Correct." },
        { t: "Google Books generated concerns regarding the scope and limitations of intellectual property rights.", c: true, p: 25, e: "Correct." },
        { t: "Google Maps has been accused of violating privacy rights.", c: true, p: 25, e: "Correct." },
        { t: "Gmail was Google's very first service and remains its core service.", c: false, p: 25, e: "Incorrect. Google's core service is the Google search engine." }
      ]
    },
    {
      id: "0-25",
      section: "0.3 An Outline of Our Study",
      q: "Which of the following statements describe the approach taken by the textbook?",
      options: [
        { t: "It follows a bottom-up approach to the study of computer science.", c: true, p: 25, e: "Correct." },
        { t: "It begins with hands-on topics such as computer hardware.", c: true, p: 25, e: "Correct." },
        { t: "It leads to more abstract topics such as algorithm complexity and computability.", c: true, p: 25, e: "Correct." },
        { t: "It follows a top-down approach, starting with the theory of computation.", c: false, p: 25, e: "Incorrect. The approach is bottom-up; Theory of Computation is the last chapter (Ch. 12)." },
        { t: "The study builds larger and larger abstract tools as understanding expands.", c: true, p: 25, e: "Correct." }
      ]
    },
    {
      id: "0-26",
      section: "0.3 An Outline of Our Study",
      q: "Which of the following chapter number / title pairings are correct for this textbook?",
      options: [
        { t: "Chapter 1 — Data Storage", c: true, p: 26, e: "Correct." },
        { t: "Chapter 3 — Operating Systems", c: true, p: 26, e: "Correct." },
        { t: "Chapter 5 — Programming Languages", c: false, p: 26, e: "Incorrect. Chapter 5 is Algorithms; Programming Languages is Chapter 6." },
        { t: "Chapter 9 — Database Systems", c: true, p: 27, e: "Correct." },
        { t: "Chapter 12 — Artificial Intelligence", c: false, p: 27, e: "Incorrect. Chapter 11 is Artificial Intelligence; Chapter 12 is Theory of Computation." }
      ]
    },
    {
      id: "0-27",
      section: "0.3 An Outline of Our Study",
      q: "According to the description of Chapter 3, which of the following are functions of an operating system?",
      options: [
        { t: "Controlling the interface between the machine and its outside world.", c: true, p: 26, e: "Correct." },
        { t: "Protecting the machine and the data stored within from unauthorized access.", c: true, p: 26, e: "Correct." },
        { t: "Allowing a computer user to request the execution of various programs.", c: true, p: 26, e: "Correct." },
        { t: "Coordinating the internal activities required to fulfill the user's requests.", c: true, p: 26, e: "Correct." },
        { t: "Translating high-level programming languages into machine language.", c: false, p: 26,
          e: "Incorrect (not listed for the OS). Language translation is mentioned under Chapter 6, Programming Languages." }
      ]
    },
    {
      id: "0-28",
      section: "0.3 An Outline of Our Study",
      q: "Which of the following statements about the later chapters of the textbook are correct?",
      options: [
        { t: "Software engineering deals with the problems encountered when developing large software systems.", c: true, p: 26, e: "Correct (Chapter 7)." },
        { t: "Software engineering draws from fields such as engineering, project management, personnel management, programming language design, and even architecture.", c: true, p: 26, e: "Correct." },
        { t: "Artificial intelligence leans heavily on research in economics, chemistry, and astronomy.", c: false, p: 27, e: "Incorrect. AI leans heavily on psychology, biology, and linguistics." },
        { t: "Computer graphics combines computer science with disciplines such as physics, art, and photography.", c: true, p: 27, e: "Correct (Chapter 10)." },
        { t: "Data Abstractions (Chapter 8) focuses on organizing data in a computer's mass storage.", c: false, p: 27,
          e: "Incorrect. Chapter 8 deals with organizing data in main memory; mass storage organization is Chapter 9, Database Systems." }
      ]
    },
    {
      id: "0-29",
      section: "0.3 An Outline of Our Study",
      q: "Which of the following statements about the Theory of Computation (Chapter 12) are correct?",
      options: [
        { t: "It identifies some problems that cannot be solved algorithmically.", c: true, p: 27, e: "Correct." },
        { t: "It shows that solutions to many problems require such enormous time or space that they are unsolvable from a practical perspective.", c: true, p: 27, e: "Correct." },
        { t: "It allows us to understand the limitations of algorithms (and thus machines).", c: true, p: 27, e: "Correct." },
        { t: "It is the first topic studied in the textbook.", c: false, p: 27, e: "Incorrect. The study closes with Chapter 12." },
        { t: "It proves that faster hardware will eventually remove all practical limitations of algorithms.", c: false, p: 27, e: "Incorrect. Nothing in the text supports this; it emphasizes the scope and limitations of algorithmic systems." }
      ]
    },
    {
      id: "0-30",
      section: "0.4 The Overarching Themes of Computer Science",
      q: "Which of the following are among the \"Seven Big Ideas of Computer Science\" listed in the textbook?",
      options: [
        { t: "Abstraction", c: true, p: 28, e: "Correct." },
        { t: "Creativity", c: true, p: 28, e: "Correct." },
        { t: "Impact", c: true, p: 28, e: "Correct." },
        { t: "Hardware", c: false, p: 28, e: "Incorrect. The seven are: Algorithms, Abstraction, Creativity, Data, Programming, Internet, and Impact." },
        { t: "Security", c: false, p: 28, e: "Incorrect. Security is discussed under the Internet idea but is not one of the seven." }
      ]
    },
    {
      id: "0-31",
      section: "0.4 The Overarching Themes of Computer Science — Algorithms",
      q: "Which of the following statements about the \"Algorithms\" theme are correct?",
      options: [
        { t: "Today, computer science has established itself as the science of algorithms.", c: true, p: 28, e: "Correct." },
        { t: "A researcher in computer architecture may view computer science as the advancement and application of technology.", c: true, p: 29, e: "Correct." },
        { t: "A researcher in database systems may see computer science as seeking ways to make information systems more useful.", c: true, p: 29, e: "Correct." },
        { t: "A researcher in artificial intelligence may regard computer science as the study of intelligence and intelligent behavior.", c: true, p: 29, e: "Correct." },
        { t: "All researchers in computer science share one identical definition of the science.", c: false, p: 28,
          e: "Incorrect. Researchers in different branches may have very distinct definitions, though all involve aspects of the science of algorithms." }
      ]
    },
    {
      id: "0-32",
      section: "0.4 The Overarching Themes of Computer Science (Figure 0.5)",
      q: "Figure 0.5 shows the central role of algorithms in computer science. Which of the following labels appear in that figure?",
      options: [
        { t: "Discovery of (algorithms)", c: true, p: 29, e: "Correct." },
        { t: "Analysis of (algorithms)", c: true, p: 29, e: "Correct." },
        { t: "Manufacturing of (algorithms)", c: false, p: 29,
          e: "Incorrect. The labels are Limitations, Application, Analysis, Execution, Representation, Discovery, and Communication of algorithms." },
        { t: "Communication of (algorithms)", c: true, p: 29, e: "Correct." },
        { t: "Encryption of (algorithms)", c: false, p: 29, e: "Incorrect. Not one of the labels in Figure 0.5." }
      ]
    },
    {
      id: "0-33",
      section: "0.4 The Overarching Themes of Computer Science — Abstraction",
      q: "Which of the following statements about abstraction are correct?",
      options: [
        { t: "Abstraction refers to the distinction between the external properties of an entity and the details of its internal composition.", c: true, p: 29, e: "Correct. This is the textbook's definition." },
        { t: "Abstraction allows us to ignore the internal details of a complex device and use it as a single, comprehensible unit.", c: true, p: 29, e: "Correct." },
        { t: "At each level of abstraction, the components whose internal composition we ignore are called abstract tools.", c: true, p: 30, e: "Correct." },
        { t: "Abstraction is limited to science and technology.", c: false, p: 30, e: "Incorrect. The text emphasizes that abstraction is not limited to science and technology; society relies on it every day." },
        { t: "Large software systems are developed in a modular fashion, where each module is used as an abstract tool in larger modules.", c: true, p: 30, e: "Correct." }
      ]
    },
    {
      id: "0-34",
      section: "0.4 The Overarching Themes of Computer Science — Creativity & Data",
      q: "Which of the following statements about the \"Creativity\" and \"Data\" themes are correct?",
      options: [
        { t: "Creating large software systems is more like following a cookbook recipe than conceiving of a grand new sculpture.", c: false, p: 30, e: "Incorrect. It is the reverse: much less like following a recipe and more like conceiving a grand new sculpture." },
        { t: "Computers are capable of representing any information that can be discretized and digitized.", c: true, p: 31, e: "Correct." },
        { t: "Examples of data-driven discovery include simulating protein folding, analyzing the evolution of language in digitized books, and rendering 3D images from medical scans.", c: true, p: 31, e: "Correct." },
        { t: "Discovering and applying new algorithms is a human activity that depends on our desire to solve problems.", c: true, p: 30, e: "Correct." },
        { t: "Computers store data about analog artifacts exactly, without any approximation.", c: false, p: 31,
          e: "Incorrect. One of the listed questions is how computers approximate data about analog artifacts in the real world." }
      ]
    },
    {
      id: "0-35",
      section: "0.4 The Overarching Themes of Computer Science — Programming & Internet",
      q: "Which of the following statements about the \"Programming\" and \"Internet\" themes are correct?",
      options: [
        { t: "Computer hardware is capable of executing only relatively simple algorithmic steps.", c: true, p: 31, e: "Correct." },
        { t: "Computer science consists of nothing more than computer programming.", c: false, p: 31, e: "Incorrect. Computer science consists of much more than programming, though programming is a foundational skill." },
        { t: "The abstractions provided by programming languages allow humans to reason about and encode solutions for far more complex problems.", c: true, p: 31, e: "Correct." },
        { t: "Cryptography and cybersecurity are of growing importance in our connected world.", c: true, p: 32, e: "Correct." },
        { t: "The Internet has had little effect on privacy or the security of personal information.", c: false, p: 32, e: "Incorrect. The Internet has profound implications for privacy and security." }
      ]
    },
    {
      id: "0-36",
      section: "0.4 The Overarching Themes of Computer Science — Internet",
      q: "Under the \"Internet\" big idea, which topics does the textbook specifically say are of growing importance?",
      options: [
        { t: "Cryptography", c: true, p: 32, e: "Correct." },
        { t: "Cybersecurity", c: true, p: 32, e: "Correct." },
        { t: "Quantum computing", c: false, p: 32, e: "Incorrect (not mentioned in Chapter 0)." },
        { t: "Blockchain", c: false, p: 32, e: "Incorrect (not mentioned in Chapter 0)." },
        { t: "Virtual reality", c: false, p: 32, e: "Incorrect (not mentioned in Chapter 0)." }
      ]
    },
    {
      id: "0-37",
      section: "0.4 The Overarching Themes of Computer Science — Impact",
      q: "According to the \"Impact\" theme, which of the following questions/debates does progress in computer science generate?",
      options: [
        { t: "In law: the degree to which intellectual property can be owned, and the rights and liabilities that accompany ownership.", c: true, p: 32, e: "Correct." },
        { t: "In government: debates on the extent to which computer technology and its applications should be regulated.", c: true, p: 32, e: "Correct." },
        { t: "In philosophy: contention between the presence of intelligent behavior and the presence of intelligence itself.", c: true, p: 32, e: "Correct." },
        { t: "In ethics: numerous options that challenge the traditional principles on which social behavior is based.", c: true, p: 32, e: "Correct." },
        { t: "Throughout society: disputes over whether new applications represent new freedoms or new controls.", c: true, p: 32, e: "Correct." }
      ]
    },
    {
      id: "0-38",
      section: "0.4 The Overarching Themes of Computer Science — Ethics",
      q: "Which of the following statements about the ethical approaches described in the textbook are correct?",
      options: [
        { t: "Character-based ethics is sometimes called virtue ethics.", c: true, p: 33, e: "Correct." },
        { t: "Character-based ethics was promoted by Plato and Aristotle.", c: true, p: 33, e: "Correct." },
        { t: "Character-based ethics resolves dilemmas by asking \"What are the consequences?\"", c: false, p: 33,
          e: "Incorrect. That is consequence-based ethics. Character-based ethics asks \"Who do I want to be?\"" },
        { t: "Duty-based ethics resolves dilemmas by asking \"What are my duties?\"", c: true, p: 33, e: "Correct." },
        { t: "Character-based ethics underlies the case-study approach normally used when teaching ethics to professionals.", c: true, p: 33, e: "Correct." }
      ]
    },
    {
      id: "0-39",
      section: "0.4 The Overarching Themes of Computer Science — Ethics",
      q: "Which ONE question does contract-based ethics propose for resolving an ethical dilemma?",
      options: [
        { t: "\"What contracts do I have?\"", c: true, p: 33, e: "Correct." },
        { t: "\"Who do I want to be?\"", c: false, p: 33, e: "Incorrect. This is character-based (virtue) ethics." },
        { t: "\"What are my duties?\"", c: false, p: 33, e: "Incorrect. This is duty-based ethics." },
        { t: "\"What are the consequences?\"", c: false, p: 33, e: "Incorrect. This is consequence-based ethics." },
        { t: "\"What would maximize my own profit?\"", c: false, p: 33, e: "Incorrect (not one of the approaches in the textbook)." }
      ]
    },
    {
      id: "0-40",
      section: "Social Issues",
      q: "According to the textbook, what is the main purpose of the \"Social Issues\" questions at the end of each chapter? (Choose ONE)",
      options: [
        { t: "To lead you to a single \"correct\" answer.", c: false, p: 33, e: "Incorrect. The purpose is explicitly NOT to lead you to a \"correct\" answer." },
        { t: "To increase your awareness of stakeholders, alternatives, and both short- and long-term consequences.", c: true, p: 33, e: "Correct." },
        { t: "To be graded against an official answer key.", c: false, p: 33, e: "Incorrect. They are questions to be considered, not necessarily answered." },
        { t: "To concern only people pursuing careers in computing.", c: false, p: 32,
          e: "Incorrect. Dealing with these dilemmas is also important for those outside computing, since few are independent of technology's effects." },
        { t: "To replace the need for technical knowledge of computer science.", c: false, p: 33,
          e: "Incorrect. The text provides technical background, while noting that technical knowledge alone does not solve every question." }
      ]
    }
  ]
});
