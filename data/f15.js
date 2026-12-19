/*
 * Foundations Ch 15 — Databases
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Covered in the book: database definition/advantages, DBMS components, ANSI/SPARC three-level architecture,
 * hierarchical/network/relational models, relations (name, attribute, tuple, degree, cardinality), the nine
 * SQL-based operations, ERM/E-R diagrams and mapping to relations, 1NF and 2NF, distributed and object-oriented
 * databases. 3NF/BCNF are only named in the book (functional dependencies are "beyond the scope"); details
 * about them are marked (not in the textbook).
 */
QuizBank.register({
  id: "f15",
  title: "Foundations Ch 15 — Databases",
  pdfOffset: 372,
  questions: [
    // ---------------- 15.1 Introduction ----------------
    {
      id: "F15-01",
      section: "15.1 Introduction",
      q: "Compared with a flat-file system, which of the following are advantages of a database system?",
      options: [
        { t: "Less redundancy", c: true, p: 374,
          e: "Correct. In flat files the same data (e.g. student names) is stored in several files; a database stores it in fewer places." },
        { t: "Inconsistency avoidance", c: true, p: 374,
          e: "Correct. When data is stored in only one place, a change cannot be missed in another copy, so inconsistency is avoided." },
        { t: "Easier maintenance of data integrity", c: true, p: 374,
          e: "Correct. Data integrity is easier to maintain because each piece of data is stored in fewer locations." },
        { t: "Easier maintenance of confidentiality", c: true, p: 374,
          e: "Correct. Centralized storage makes confidentiality easier to maintain." },
        { t: "All of the above", c: true, p: 374,
          e: "Correct. All four listed items are advantages named by the textbook (along with efficiency)." }
      ]
    },
    {
      id: "F15-02",
      section: "15.1 Introduction",
      q: "Which of the following are components of a database management system (DBMS)?",
      options: [
        { t: "Hardware", c: true, p: 375,
          e: "Correct. Terminals, hard disks, the main computer and workstations form the hardware component." },
        { t: "Software", c: true, p: 375,
          e: "Correct. The software lets users access, maintain and update data, and controls who can access which parts." },
        { t: "Data", c: true, p: 375,
          e: "Correct. Data is stored physically on storage devices, separate from the software that accesses it." },
        { t: "Users", c: true, p: 375,
          e: "Correct. Users include end users (DBAs and normal users) and application programs." },
        { t: "Procedures", c: true, p: 376,
          e: "Correct. A set of clearly defined rules to be followed by the users is the fifth component." }
      ]
    },
    {
      id: "F15-03",
      section: "15.1 Introduction",
      q: "Which of the following statements about DBMS users and data are true?",
      options: [
        { t: "DBMS users are divided into end users and application programs.", c: true, p: 375,
          e: "Correct. The textbook gives the term 'users' a broad meaning: humans (end users) and application programs." },
        { t: "A database administrator (DBA) can grant some privileges to others and revoke them at any time.", c: true, p: 375,
          e: "Correct. DBAs have the maximum level of privileges, can grant privileges and retain the ability to revoke them." },
        { t: "A normal user can use only part of the database and has limited access.", c: true, p: 375,
          e: "Correct. Normal users, unlike DBAs, have limited access." },
        { t: "Application programs, such as a payroll program, are not considered users of a DBMS.", c: false, p: 375,
          e: "False. Application programs are the second category of users; a payroll program accesses data to create paychecks." },
        { t: "Changing the DBMS software always requires changing the physical data.", c: false, p: 375,
          e: "False. Data is a separate entity from the software, so the software can be changed without changing the physical data or how it is stored." }
      ]
    },
    // ---------------- 15.2 Database Architecture ----------------
    {
      id: "F15-04",
      section: "15.2 Database Architecture",
      q: "The ANSI/SPARC has established a three-level architecture for a DBMS: conceptual, external, and internal. Which of the following is true?",
      options: [
        { t: "The conceptual level defines the low-level access methods and how bytes are transferred to and from storage devices.", c: false, p: 376,
          e: "False. Low-level access methods and byte transfer are handled by the internal level." },
        { t: "The conceptual level interacts directly with the users.", c: false, p: 376,
          e: "False. The external level interacts directly with the users; the conceptual level defines the logical view of the data." },
        { t: "The internal level determines where data is actually stored on the storage devices.", c: true, p: 376,
          e: "Correct. This is exactly the role of the internal level, which interacts directly with the hardware." },
        { t: "The external level interacts directly with the hardware.", c: false, p: 376,
          e: "False. The internal level interacts directly with the hardware." },
        { t: "The external level is an intermediary that frees users from dealing with the internal level.", c: false, p: 376,
          e: "False. The conceptual level is the intermediary that frees users from dealing with the internal level." }
      ]
    },
    {
      id: "F15-05",
      section: "15.2 Database Architecture",
      q: "Which of the following statements about the **conceptual** level of the ANSI/SPARC architecture is true?",
      options: [
        { t: "It defines the logical view of the data, and the data model is defined on this level.", c: true, p: 376,
          e: "Correct. The conceptual level defines the logical view; the data model and main DBMS functions such as queries are on this level." },
        { t: "It interacts directly with the hardware.", c: false, p: 376,
          e: "False. That is the internal level." },
        { t: "It determines where data is actually stored on the storage devices.", c: false, p: 376,
          e: "False. That is the internal level." },
        { t: "It interacts directly with end users and application programs.", c: false, p: 376,
          e: "False. That is the external level." },
        { t: "None of the above", c: false, p: 376,
          e: "False. The first statement is true." }
      ]
    },
    {
      id: "F15-06",
      section: "15.2 Database Architecture",
      q: "Which of the following statements about the ANSI/SPARC three-level architecture are **NOT** true?",
      options: [
        { t: "The internal level interacts directly with the hardware.", c: false, p: 376,
          e: "This statement is true, so it is not an answer." },
        { t: "The external level changes the data coming from the conceptual level into a format and view familiar to the users.", c: false, p: 376,
          e: "This statement is true, so it is not an answer." },
        { t: "The internal level defines the logical view of the data.", c: true, p: 376,
          e: "NOT true (an answer). The logical view is defined by the conceptual level." },
        { t: "The external level determines where data is stored on the storage devices.", c: true, p: 376,
          e: "NOT true (an answer). Physical placement of data is decided by the internal level." },
        { t: "The conceptual level is an intermediary and frees users from dealing with the internal level.", c: false, p: 376,
          e: "This statement is true, so it is not an answer." }
      ]
    },
    {
      id: "F15-07",
      section: "15.2 Database Architecture",
      q: "In the ANSI/SPARC architecture, which level deals with low-level access methods and how bytes are transferred to and from storage devices?",
      options: [
        { t: "External level", c: false, p: 376,
          e: "False. The external level interacts with users and presents user views." },
        { t: "Conceptual level", c: false, p: 376,
          e: "False. The conceptual level defines the logical view and the data model." },
        { t: "Internal level", c: true, p: 376,
          e: "Correct. The internal level handles low-level access methods and byte transfer; it interacts directly with the hardware." },
        { t: "Application level", c: false, p: 376,
          e: "False. Not one of the three ANSI/SPARC levels (not in the textbook)." },
        { t: "None of the above", c: false, p: 376,
          e: "False. The internal level is the answer." }
      ]
    },
    // ---------------- 15.3 Database Models ----------------
    {
      id: "F15-08",
      section: "15.3 Database Models",
      q: "Of the three traditional database models, which one has survived and is the common model in use today?",
      options: [
        { t: "Hierarchical model", c: false, p: 377,
          e: "False. The hierarchical model is described as obsolete." },
        { t: "Network model", c: false, p: 377,
          e: "False. The network model is also obsolete." },
        { t: "Relational model", c: true, p: 391,
          e: "Correct. Of hierarchical, network and relational, only the relational model has survived." },
        { t: "Object-oriented model", c: false, p: 378,
          e: "False. Not one of the three traditional models; it is a later model derived from the relational model." },
        { t: "Flat-file model", c: false, p: 374,
          e: "False. Flat files are the pre-database way of storing data, not one of the three database models." }
      ]
    },
    {
      id: "F15-09",
      section: "15.3 Database Models",
      q: "Which of the following statements about database models are true?",
      options: [
        { t: "In the hierarchical model, each entity has only one parent but can have several children.", c: true, p: 377,
          e: "Correct. Data is organized as an inverted tree with a single root at the top." },
        { t: "In the network model, entities are organized in a graph, and some entities can be accessed through several paths.", c: true, p: 377,
          e: "Correct. The network model has no hierarchy." },
        { t: "The network model has a single entity at the top called the root.", c: false, p: 377,
          e: "False. The root belongs to the hierarchical model; the network model has no hierarchy." },
        { t: "The relational model imposes a hierarchical structure on the tables.", c: false, p: 377,
          e: "False. No hierarchical or network structure is imposed; data is in two-dimensional tables that are related to each other." },
        { t: "In the hierarchical model, each entity can have only one child.", c: false, p: 377,
          e: "False. An entity can have several children but only one parent." }
      ]
    },
    {
      id: "F15-10",
      section: "15.3 Database Models",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "A database model defines the logical design of data and the relationships between parts of the data.", c: false, p: 377,
          e: "This statement is true, so it is not an answer." },
        { t: "The distributed model and the object-oriented model are derived from the relational model.", c: false, p: 378,
          e: "This statement is true, so it is not an answer." },
        { t: "In the hierarchical model, an entity can have several parents.", c: true, p: 377,
          e: "NOT true (an answer). Each entity has only one parent; multiple access paths describe the network model." },
        { t: "In the relational model, the relations (tables) are not related to each other.", c: true, p: 377,
          e: "NOT true (an answer). The tables are related to each other, e.g. through common attributes." },
        { t: "In the relational model, data is organized in two-dimensional tables called relations.", c: false, p: 377,
          e: "This statement is true, so it is not an answer." }
      ]
    },
    // ---------------- 15.4 The Relational Database Model ----------------
    {
      id: "F15-11",
      section: "15.4 The Relational Database Model",
      q: "Which of the following statements about a relation in an RDBMS are true?",
      options: [
        { t: "Each relation should have a name that is unique among the other relations.", c: true, p: 379,
          e: "Correct. Name is the first feature of a relation." },
        { t: "Each column in a relation is called an attribute.", c: true, p: 379,
          e: "Correct. Attributes are the column headings; each must have a unique name within the relation." },
        { t: "The degree of a relation is the total number of tuples.", c: false, p: 379,
          e: "False. Degree = number of attributes (columns); the number of tuples is the cardinality." },
        { t: "The attribute names are stored in the database together with every tuple.", c: false, p: 379,
          e: "False. Attribute names are not stored in the database; the conceptual level uses them to give meaning to each column." },
        { t: "The cardinality of a relation changes when tuples are added or deleted.", c: true, p: 379,
          e: "Correct. This is what makes the database dynamic." }
      ]
    },
    {
      id: "F15-12",
      section: "15.4 The Relational Database Model",
      q: "For the relation EMPLOYEE below, which of the following are true?",
      code: "EMPLOYEE\nE-ID  Name   Dept  Salary\n101   Chen   CS    52000\n102   Lin    EE    48000\n103   Wang   CS    61000\n104   Huang  ME    45000\n105   Wu     EE    50000\n106   Tsai   CS    58000",
      options: [
        { t: "The degree of EMPLOYEE is 4.", c: true, p: 379,
          e: "Correct. There are 4 attributes (E-ID, Name, Dept, Salary)." },
        { t: "The cardinality of EMPLOYEE is 6.", c: true, p: 379,
          e: "Correct. There are 6 tuples (rows)." },
        { t: "The degree of EMPLOYEE is 6.", c: false, p: 379,
          e: "False. 6 is the number of rows (cardinality); the degree is 4." },
        { t: "The cardinality of EMPLOYEE is 24.", c: false, p: 379,
          e: "False. 24 = 4 × 6 is the number of values, not the number of tuples." },
        { t: "Inserting one new employee tuple changes the degree to 5.", c: false, p: 379,
          e: "False. An insert adds a tuple, so the cardinality becomes 7; the degree stays 4." }
      ]
    },
    {
      id: "F15-13",
      section: "15.4 The Relational Database Model",
      q: "Which of the following statements about SQL are true?",
      options: [
        { t: "SQL is a declarative language: users declare what they want without writing a step-by-step procedure.", c: true, p: 379,
          e: "Correct. The textbook contrasts declarative with procedural." },
        { t: "SQL is standardized by ANSI and ISO for use on relational databases.", c: true, p: 379,
          e: "Correct." },
        { t: "In SQL, string values are enclosed in quotation marks, but numeric values are not.", c: true, p: 379,
          e: "Correct. E.g. values (\"CIS52\", \"TCP/IP\", 6)." },
        { t: "In \"select * from COURSES\", the asterisk means that all attributes are chosen.", c: true, p: 381,
          e: "Correct. The asterisk signifies that all attributes are selected." },
        { t: "In the textbook's format, the difference operation is written with the keyword minus between two select statements.", c: true, p: 384,
          e: "Correct. select * from RELATION1 minus select * from RELATION2." }
      ]
    },
    {
      id: "F15-14",
      section: "15.4 The Relational Database Model",
      q: "Which of the following relational operations are unary operations (applied to a single relation)?",
      options: [
        { t: "Insert", c: true, p: 379,
          e: "Correct. Insert adds a new tuple to one relation." },
        { t: "Delete", c: true, p: 380,
          e: "Correct. Delete removes tuples matching a criterion from one relation." },
        { t: "Update", c: true, p: 380,
          e: "Correct. Update changes attribute values of tuples in one relation." },
        { t: "Select", c: true, p: 381,
          e: "Correct. Select creates a new relation whose tuples are a subset of one input relation." },
        { t: "Project", c: true, p: 381,
          e: "Correct. Project creates a new relation whose attributes are a subset of one input relation." }
      ]
    },
    {
      id: "F15-15",
      section: "15.4 The Relational Database Model",
      q: "Which of the following relational operations are binary operations (taking two relations)?",
      options: [
        { t: "Join", c: true, p: 382,
          e: "Correct. Join combines two relations based on common attributes." },
        { t: "Union", c: true, p: 383,
          e: "Correct. Union takes two relations with the same attributes." },
        { t: "Intersection", c: true, p: 383,
          e: "Correct. Intersection takes two relations with the same attributes." },
        { t: "Difference", c: true, p: 384,
          e: "Correct. Difference takes two relations with the same attributes." },
        { t: "Update", c: false, p: 380,
          e: "False. Update is a unary operation applied to a single relation." }
      ]
    },
    {
      id: "F15-16",
      section: "15.4 The Relational Database Model",
      q: "Given the relation COURSES below, which of the following are true about the result of the SQL statement?",
      code: "COURSES\nNo     Name             Unit\nCS101  Intro to C       4\nCS102  Data Structures  3\nCS201  Algorithms       3\nCS202  Networks         4\nCS301  Databases        3\nCS302  Compilers        5\n\nselect *\nfrom   COURSES\nwhere  Unit = 3",
      options: [
        { t: "The result has cardinality 3.", c: true, p: 381,
          e: "Correct. Tuples with Unit = 3: CS102, CS201, CS301 → 3 tuples." },
        { t: "The result has degree 3.", c: true, p: 381,
          e: "Correct. select * keeps all 3 attributes (No, Name, Unit)." },
        { t: "The result contains the tuple for CS202.", c: false, p: 381,
          e: "False. CS202 has Unit = 4." },
        { t: "The result contains the tuple for CS301.", c: true, p: 381,
          e: "Correct. CS301 (Databases) has Unit = 3." },
        { t: "The result has degree 1.", c: false, p: 381,
          e: "False. Select keeps all attributes; only the set of tuples shrinks." }
      ]
    },
    {
      id: "F15-17",
      section: "15.4 The Relational Database Model",
      q: "Using the same COURSES relation, which of the following are true about the result of the SQL statement?",
      code: "COURSES\nNo     Name             Unit\nCS101  Intro to C       4\nCS102  Data Structures  3\nCS201  Algorithms       3\nCS202  Networks         4\nCS301  Databases        3\nCS302  Compilers        5\n\nselect No, Unit\nfrom   COURSES",
      options: [
        { t: "The result has degree 2.", c: true, p: 381,
          e: "Correct. Only the two listed attributes No and Unit remain." },
        { t: "The result has cardinality 6.", c: true, p: 381,
          e: "Correct. In a project operation the number of tuples remains the same: 6." },
        { t: "The attribute Name does not appear in the result.", c: true, p: 382,
          e: "Correct. Only the explicitly listed columns appear." },
        { t: "This is a project operation, which is a unary operation.", c: true, p: 381,
          e: "Correct. Project is applied to one relation and keeps a subset of its attributes." },
        { t: "The result has fewer tuples than COURSES.", c: false, p: 381,
          e: "False. Project reduces the attributes, not the tuples; there are still 6 tuples." }
      ]
    },
    {
      id: "F15-18",
      section: "15.4 The Relational Database Model",
      q: "Given COURSES and TAUGHT-BY below, which of the following are true about the result of the join?",
      code: "COURSES\nNo     Name             Unit\nCS101  Intro to C       4\nCS102  Data Structures  3\nCS201  Algorithms       3\nCS202  Networks         4\nCS301  Databases        3\nCS302  Compilers        5\n\nTAUGHT-BY\nNo     Professor\nCS101  Wang\nCS102  Lin\nCS201  Wang\nCS301  Chang\nCS302  Lin\n\nselect No, Name, Professor\nfrom   COURSES, TAUGHT-BY\nwhere  COURSES.No = TAUGHT-BY.No",
      options: [
        { t: "The result has cardinality 5.", c: true, p: 382,
          e: "Correct. Only the 5 course numbers present in both relations match (CS101, CS102, CS201, CS301, CS302)." },
        { t: "The result has degree 3.", c: true, p: 382,
          e: "Correct. The attribute list is No, Name, Professor." },
        { t: "The result contains a tuple for CS202.", c: false, p: 382,
          e: "False. CS202 has no matching tuple in TAUGHT-BY, so it does not appear." },
        { t: "Professor Lin appears in exactly one tuple of the result.", c: false, p: 382,
          e: "False. Lin teaches CS102 and CS302, so Lin appears in 2 tuples." },
        { t: "The result contains the tuple (CS201, Algorithms, Lin).", c: false, p: 382,
          e: "False. CS201 is taught by Wang: (CS201, Algorithms, Wang)." }
      ]
    },
    {
      id: "F15-19",
      section: "15.4 The Relational Database Model",
      q: "Using the same COURSES and TAUGHT-BY relations, which course names are in the result of the following statement?",
      code: "COURSES\nNo     Name             Unit\nCS101  Intro to C       4\nCS102  Data Structures  3\nCS201  Algorithms       3\nCS202  Networks         4\nCS301  Databases        3\nCS302  Compilers        5\n\nTAUGHT-BY\nNo     Professor\nCS101  Wang\nCS102  Lin\nCS201  Wang\nCS301  Chang\nCS302  Lin\n\nselect Name\nfrom   COURSES, TAUGHT-BY\nwhere  COURSES.No = TAUGHT-BY.No and Professor = \"Lin\"",
      options: [
        { t: "Intro to C", c: false, p: 385,
          e: "False. CS101 is taught by Wang." },
        { t: "Data Structures", c: true, p: 385,
          e: "Correct. CS102 is taught by Lin. (Join combined with a select criterion and a projection on Name.)" },
        { t: "Compilers", c: true, p: 385,
          e: "Correct. CS302 is taught by Lin." },
        { t: "Algorithms", c: false, p: 385,
          e: "False. CS201 is taught by Wang." },
        { t: "Networks", c: false, p: 385,
          e: "False. CS202 has no tuple in TAUGHT-BY, so it cannot match." }
      ]
    },
    {
      id: "F15-20",
      section: "15.4 The Relational Database Model",
      q: "Given the two rosters R1 and R2 below (same attributes), which of the following are true?",
      code: "R1 (CS101-Roster)       R2 (CS102-Roster)\nStudent-ID  Name        Student-ID  Name\nS1          Amy         S2          Ben\nS2          Ben         S4          Dan\nS3          Cara        S6          Fay\nS4          Dan         S7          Gil\nS5          Eve",
      options: [
        { t: "R1 union R2 has cardinality 7.", c: true, p: 383,
          e: "Correct. {S1..S5} ∪ {S2,S4,S6,S7} = S1,S2,S3,S4,S5,S6,S7 → 7 tuples (S2, S4 counted once)." },
        { t: "R1 intersection R2 has cardinality 2.", c: true, p: 383,
          e: "Correct. Only S2 Ben and S4 Dan are in both → 2 tuples." },
        { t: "R1 minus R2 has cardinality 3.", c: true, p: 384,
          e: "Correct. In R1 but not R2: S1 Amy, S3 Cara, S5 Eve → 3 tuples." },
        { t: "R2 minus R1 has cardinality 3.", c: false, p: 384,
          e: "False. In R2 but not R1: S6 Fay, S7 Gil → 2 tuples." },
        { t: "R1 union R2 has degree 4.", c: false, p: 383,
          e: "False. Union keeps the same attributes (Student-ID, Name), so the degree is 2." }
      ]
    },
    {
      id: "F15-21",
      section: "15.4 The Relational Database Model",
      q: "Using the same rosters R1 and R2, which students are in the result of the following statement?",
      code: "R1 (CS101-Roster)       R2 (CS102-Roster)\nStudent-ID  Name        Student-ID  Name\nS1          Amy         S2          Ben\nS2          Ben         S4          Dan\nS3          Cara        S6          Fay\nS4          Dan         S7          Gil\nS5          Eve\n\nselect *\nfrom   R2\nminus\nselect *\nfrom   R1",
      options: [
        { t: "Ben", c: false, p: 384,
          e: "False. Ben (S2) is also in R1, so he is removed." },
        { t: "Dan", c: false, p: 384,
          e: "False. Dan (S4) is also in R1, so he is removed." },
        { t: "Fay", c: true, p: 384,
          e: "Correct. S6 Fay is in R2 but not in R1." },
        { t: "Gil", c: true, p: 384,
          e: "Correct. S7 Gil is in R2 but not in R1." },
        { t: "Amy", c: false, p: 384,
          e: "False. Amy is only in R1; difference keeps tuples of the FIRST relation (R2) that are not in the second." }
      ]
    },
    {
      id: "F15-22",
      section: "15.4 The Relational Database Model",
      q: "The four statements below are executed in order on the COURSES relation shown. Which of the following are true?",
      code: "COURSES\nNo     Name             Unit\nCS101  Intro to C       4\nCS102  Data Structures  3\nCS201  Algorithms       3\nCS202  Networks         4\nCS301  Databases        3\nCS302  Compilers        5\n\ninsert into COURSES values (\"CS401\", \"AI\", 4)\ndelete from COURSES where Unit = 3\nupdate COURSES set Unit = 5 where No = \"CS101\"\nselect * from COURSES where Unit = 4",
      options: [
        { t: "After the delete statement, COURSES has cardinality 4.", c: true, p: 380,
          e: "Correct. 6 + 1 (insert) = 7; deleting the three Unit = 3 courses (CS102, CS201, CS301) leaves 4." },
        { t: "The final select result contains CS101.", c: false, p: 381,
          e: "False. CS101 was updated to Unit = 5 before the select." },
        { t: "The final select result contains CS401.", c: true, p: 381,
          e: "Correct. CS401 was inserted with Unit = 4 and is never changed." },
        { t: "The final select result has cardinality 2.", c: true, p: 381,
          e: "Correct. Remaining Unit = 4 tuples: CS202 and CS401." },
        { t: "The insert statement increases the degree of COURSES to 4.", c: false, p: 379,
          e: "False. Insert adds a tuple (cardinality changes); the degree stays 3." }
      ]
    },
    {
      id: "F15-23",
      section: "15.4 The Relational Database Model",
      q: "Given relation R below, which of the following are true about the result of the SQL statement?",
      code: "R\nX  Y   Z\n1  20  300\n2  25  310\n3  20  320\n4  30  330\n5  20  340\n\nselect X, Z\nfrom   R\nwhere  Y = 20",
      options: [
        { t: "The tuple (1, 300) is in the result.", c: true, p: 381,
          e: "Correct. Row X=1 has Y=20; projecting X and Z gives (1, 300)." },
        { t: "The tuple (2, 310) is in the result.", c: false, p: 381,
          e: "False. Row X=2 has Y=25." },
        { t: "The tuple (5, 340) is in the result.", c: true, p: 381,
          e: "Correct. Row X=5 has Y=20." },
        { t: "The result has degree 3.", c: false, p: 382,
          e: "False. Only X and Z are listed, so the degree is 2." },
        { t: "The result has cardinality 3.", c: true, p: 381,
          e: "Correct. Rows with Y=20: X = 1, 3, 5 → 3 tuples: (1,300), (3,320), (5,340)." }
      ]
    },
    // ---------------- 15.5 Database Design ----------------
    {
      id: "F15-24",
      section: "15.5 Database Design",
      q: "Which of the following statements about the database design process are true?",
      options: [
        { t: "The first step normally involves interviewing potential users to collect the information to be stored and access requirements.", c: true, p: 385,
          e: "Correct." },
        { t: "The second step is to build an entity–relation model (ERM).", c: true, p: 385,
          e: "Correct." },
        { t: "In a relational database, the next step is to build relations based on the ERM and normalize them.", c: true, p: 385,
          e: "Correct." },
        { t: "The ERM defines the entities, their attributes, and the relationships between the entities.", c: true, p: 385,
          e: "Correct." },
        { t: "Database design is a single-step task done automatically by the DBMS.", c: false, p: 385,
          e: "False. It is a lengthy, involved, step-by-step process." }
      ]
    },
    {
      id: "F15-25",
      section: "15.5 Database Design",
      q: "Which of the following statements about entity–relationship (E-R) diagrams are true?",
      options: [
        { t: "Rectangles represent entity sets.", c: true, p: 385,
          e: "Correct." },
        { t: "Ellipses represent attributes.", c: true, p: 385,
          e: "Correct." },
        { t: "Diamonds represent relationship sets.", c: true, p: 385,
          e: "Correct." },
        { t: "Lines link attributes to entity sets and link entity sets to relationship sets.", c: true, p: 385,
          e: "Correct." },
        { t: "Relationships can be one-to-one, one-to-many, many-to-one, or many-to-many.", c: true, p: 386,
          e: "Correct. E.g. a student can take many courses (1-M)." }
      ]
    },
    {
      id: "F15-26",
      section: "15.5 Database Design",
      q: "An E-R diagram has entity sets BOOK(ISBN, Title, Year), MEMBER(M-ID, Name, Address, Phone), BRANCH(B-ID, City), a relationship set borrows between MEMBER and BOOK with one attribute Due-Date, and a relationship set holds between BRANCH and BOOK with no attributes. Using the textbook's mapping rules, which of the following are true?",
      options: [
        { t: "A total of 5 relations are created.", c: true, p: 386,
          e: "Correct. One relation per entity set (3) plus one per relationship set (2) = 5." },
        { t: "The BORROWS relation has 3 columns.", c: true, p: 386,
          e: "Correct. Key of each entity set involved (M-ID, ISBN) plus the relationship's own attribute Due-Date = 3." },
        { t: "The MEMBER relation has 4 columns.", c: true, p: 386,
          e: "Correct. n columns for the n attributes: M-ID, Name, Address, Phone." },
        { t: "The HOLDS relation has 2 columns.", c: true, p: 386,
          e: "Correct. Keys B-ID and ISBN; holds has no attributes of its own." },
        { t: "A total of 3 relations are created, because relationship sets do not become relations.", c: false, p: 386,
          e: "False. Each relationship set also becomes a relation, so there are 5." }
      ]
    },
    {
      id: "F15-27",
      section: "15.5 Database Design",
      q: "Which of the following statements about normalization are true?",
      options: [
        { t: "Normalization helps remove anomalies in insertion, deletion, and updating.", c: true, p: 387,
          e: "Correct. This is one of the stated reasons for normalization." },
        { t: "Normal forms are hierarchical: relations in 3NF must first have been in 2NF.", c: true, p: 387,
          e: "Correct." },
        { t: "A relation in 1NF has only one value in each row–column intersection.", c: true, p: 388,
          e: "Correct. Figure 15.19: 'only one value in each intersection'." },
        { t: "BCNF is a weaker normal form than 1NF.", c: false, p: 387,
          e: "False. BCNF comes after 3NF in the hierarchy, so it is stronger than 1NF." },
        { t: "Normalization increases the need to restructure the database when new data types are added.", c: false, p: 387,
          e: "False. Normalization is meant to reduce the need for restructuring." }
      ]
    },
    {
      id: "F15-28",
      section: "15.5 Database Design",
      q: "Consider the TEACHES relation below. Which of the following are true?",
      code: "TEACHES\nID    No.\n8256  CIS15, CIS18, CIS21\n8257  CIS19\n8258  CIS15, CIS52",
      options: [
        { t: "The relation is not in first normal form (1NF).", c: true, p: 387,
          e: "Correct. Some intersections hold more than one value (e.g. three course numbers for 8256)." },
        { t: "After normalizing to 1NF by repeating rows, the relation has 6 tuples.", c: true, p: 388,
          e: "Correct. 3 + 1 + 2 = 6 rows, one course number per row." },
        { t: "After normalizing to 1NF, the relation still has 3 tuples.", c: false, p: 388,
          e: "False. Rows are repeated for each value, giving 6 tuples." },
        { t: "The 1NF version still has degree 2.", c: true, p: 388,
          e: "Correct. The attributes are still ID and No.; only rows are repeated." },
        { t: "In the original table, removing CIS15 from professor 8256 would require deleting only part of a record.", c: true, p: 387,
          e: "Correct. This is the problem the textbook describes; a database should always delete a whole record." }
      ]
    },
    {
      id: "F15-29",
      section: "15.5 Database Design",
      q: "A relation GRADES(Student-ID, Course-No, Grade, Student-Name) has the composite key (Student-ID, Course-No), and every cell holds a single value. What is the **highest** normal form this relation satisfies?",
      options: [
        { t: "It is not even in 1NF", c: false, p: 388,
          e: "False. Each cell holds one value, so it is in 1NF." },
        { t: "1NF", c: true, p: 388,
          e: "Correct. Student-Name depends on only part of the composite key (Student-ID), so it is not in 2NF; the highest form is 1NF." },
        { t: "2NF", c: false, p: 388,
          e: "False. 2NF requires every non-key attribute to depend on the whole composite key; Student-Name depends only on Student-ID." },
        { t: "3NF", c: false, p: 387,
          e: "False. Normal forms are hierarchical; a relation not in 2NF cannot be in 3NF." },
        { t: "BCNF", c: false, p: 387,
          e: "False. BCNF is above 3NF in the hierarchy." }
      ]
    },
    {
      id: "F15-30",
      section: "15.5 Database Design",
      q: "A relation EMP(E-ID, Name, Dept-No, Dept-Name) has the single-attribute key E-ID, every cell holds one value, and Dept-Name is determined by Dept-No. Which of the following are true?",
      options: [
        { t: "EMP is in 1NF.", c: true, p: 388,
          e: "Correct. Each intersection holds only one value." },
        { t: "EMP is in 2NF.", c: true, p: 388,
          e: "Correct. With a single-attribute key there is no composite key, so no attribute can depend on only part of the key." },
        { t: "EMP is in 3NF.", c: false, p: 389,
          e: "False. Dept-Name depends on the non-key attribute Dept-No (a transitive dependency), which 3NF forbids (not in the textbook)." },
        { t: "EMP violates 3NF because a non-key attribute depends on another non-key attribute.", c: true, p: 389,
          e: "Correct. E-ID → Dept-No → Dept-Name is a transitive dependency; split into EMP(E-ID, Name, Dept-No) and DEPT(Dept-No, Dept-Name) (not in the textbook)." },
        { t: "EMP violates 2NF because Name depends on only part of the key.", c: false, p: 388,
          e: "False. The key E-ID is a single attribute, so a partial dependency is impossible." }
      ]
    },
    // ---------------- 15.6 Other Database Models ----------------
    {
      id: "F15-31",
      section: "15.6 Other Database Models",
      q: "Which of the following statements about distributed databases are true?",
      options: [
        { t: "In a fragmented distributed database, locally used data is stored at the corresponding site.", c: true, p: 389,
          e: "Correct. Data is localized; access is mostly local but occasionally global." },
        { t: "In a replicated distributed database, each site holds an exact replica of another site.", c: true, p: 389,
          e: "Correct. If one site fails, users can access data at another site." },
        { t: "The distributed database is a completely new model unrelated to the relational model.", c: false, p: 389,
          e: "False. It is not a new model; it is based on the relational model." },
        { t: "In a fragmented distributed database, a site can never access data stored at another site.", c: false, p: 389,
          e: "False. Access is mostly local but occasionally global, with global control through the internet or a WAN." },
        { t: "In a replicated distributed database, a modification at one site is applied only at that site.", c: false, p: 389,
          e: "False. Any modification is repeated exactly at every site." }
      ]
    },
    {
      id: "F15-32",
      section: "15.6 Other Database Models",
      q: "Which of the following statements about object-oriented databases are true?",
      options: [
        { t: "In a relational database, the smallest unit of data is the intersection of a tuple and an attribute.", c: true, p: 389,
          e: "Correct. This is the limitation that motivates object-oriented databases." },
        { t: "An object-oriented database allows applications to access structured data, such as a record composed of fields.", c: true, p: 389,
          e: "Correct." },
        { t: "In an object-oriented database, objects and their relations are defined, and each object can have attributes expressed as fields.", c: true, p: 389,
          e: "Correct." },
        { t: "According to the textbook, the query language normally used for object-oriented databases is XML.", c: true, p: 390,
          e: "Correct. XML can represent data with nested structure; SQL is the query language for relational databases." },
        { t: "An object-oriented database gives up all the advantages of the relational model.", c: false, p: 389,
          e: "False. It tries to keep the advantages of the relational model while allowing access to structured data." }
      ]
    }
  ]
});
