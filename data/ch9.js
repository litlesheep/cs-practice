/*
 * Chapter 9 — Database Systems
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示應選)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch9",
  title: "Chapter 9 — Database Systems",
  pdfOffset: 483, // 課本頁碼 484 = PDF 第 1 頁
  questions: [
    // ---------------- 9.1 Database Fundamentals ----------------
    {
      id: "9-01",
      section: "9.1 Database Fundamentals",
      q: "Which of the following statements comparing databases with traditional file-oriented systems are true?",
      options: [
        { t: "A database is multidimensional: internal links let its information be accessed from a variety of perspectives.", c: true, p: 486,
          e: "Correct. This is how the textbook defines a database, in contrast to a flat file." },
        { t: "A flat file is a one-dimensional storage system that presents its information from a single point of view.", c: true, p: 486,
          e: "Correct. A traditional file (flat file) offers only one view, e.g. compositions listed by composer." },
        { t: "In a file-oriented information system, each department keeps its own files, so much information is duplicated.", c: true, p: 486,
          e: "Correct. Payroll, personnel and inventory each had separate files, duplicating data across the company (Figure 9.1a)." },
        { t: "Database systems emerged as a means of integrating the information maintained by an organization.", c: true, p: 486,
          e: "Correct. An integrated database serves all departments (Figure 9.1b)." },
        { t: "Once data is integrated into one database, controlling who may access which data is no longer necessary.", c: false, p: 489,
          e: "False. The book stresses that controlling access is as important as sharing; this is why schemas and subschemas are used." }
      ]
    },
    {
      id: "9-02",
      section: "9.1 Database Fundamentals",
      q: "Which of the following are examples of metadata?",
      options: [
        { t: "The location where a photograph was taken and the device used", c: true, p: 488,
          e: "Correct. Metadata is data about data; information about where/with what device a photo was taken is a textbook example." },
        { t: "The audio samples that make up a song", c: false, p: 488,
          e: "False. The samples are the data itself; the author, album and song title would be the metadata." },
        { t: "The pixel values of a photograph", c: false, p: 488,
          e: "False. Pixel values are the image data, not data about the image." },
        { t: "The phone numbers called and the duration of each call", c: true, p: 488,
          e: "Correct. The book's NSA example: call records (numbers, durations) are metadata about phone calls." },
        { t: "The spoken contents of a phone call", c: false, p: 488,
          e: "False. The contents are the data itself; the book notes the bulk collection recorded metadata, not call contents." }
      ]
    },
    {
      id: "9-03",
      section: "9.1 Database Fundamentals",
      q: "Which of the following statements about schemas and subschemas are true?",
      options: [
        { t: "A schema is a description of the entire database structure used by the database software to maintain the database.", c: true, p: 489,
          e: "Correct. This is the textbook definition of a schema." },
        { t: "A subschema describes only the portion of the database pertinent to a particular user's needs.", c: true, p: 489,
          e: "Correct. Subschemas are used to give different users access to different information." },
        { t: "In the university example, the registrar's subschema includes the employment history of faculty members.", c: false, p: 489,
          e: "False. The registrar's subschema omits faculty employment history, so the registrar can only see who a student's adviser is." },
        { t: "In the university example, the payroll department's subschema includes the linkage between students and advisers.", c: false, p: 489,
          e: "False. Payroll sees employment history but NOT the student-adviser linkage." },
        { t: "With subschemas, very large distributed databases are easy to secure completely.", c: false, p: 489,
          e: "False. The book says large, dynamic, distributed databases are difficult to secure (overlapping subschemas, security gaps, human error)." }
      ]
    },
    {
      id: "9-04",
      section: "9.1 Database Fundamentals",
      q: "Which of the following tasks are handled by the database management system (DBMS)?",
      options: [
        { t: "Ensuring that a user's access to the database is restricted to the appropriate subschema", c: true, p: 490,
          e: "Correct. Because all access goes through the DBMS, it can enforce subschema restrictions." },
        { t: "Translating commands stated in terms of the database model into actions on the actual data storage system", c: true, p: 491,
          e: "Correct. The DBMS contains routines that translate conceptual-view commands into storage actions." },
        { t: "Disguising the fact that the data is actually scattered among many computers in a network", c: true, p: 490,
          e: "Correct. The application need not know whether the database is centralized or distributed; the DBMS deals with it." },
        { t: "Actually altering the database when data is added or deleted", c: true, p: 490,
          e: "Correct. The application software does not manipulate the database directly; the DBMS does." },
        { t: "Performing the searches required to retrieve requested information", c: true, p: 490,
          e: "Correct. For a retrieval request, it is the DBMS that performs the searches." }
      ]
    },
    {
      id: "9-05",
      section: "9.1 Database Fundamentals",
      q: "Which of the following best describes **data independence**?",
      options: [
        { t: "The ability to change the organization of the database itself without changing the application software", c: true, p: 490,
          e: "Correct. This is the textbook definition; only the schema and the affected subschemas need to change." },
        { t: "The practice of each department keeping its own independent data file", c: false, p: 486,
          e: "False. That describes a file-oriented system, which databases replaced." },
        { t: "The property that no non-key attribute depends on another non-key attribute", c: false, p: 493,
          e: "False. This resembles a normalization rule (not in the textbook), not data independence." },
        { t: "Storing fragments of a database on independent machines in a network", c: false, p: 491,
          e: "False. That describes a (fragmented) distributed database." },
        { t: "Executing transactions independently so they never interfere with each other", c: false, p: 509,
          e: "False. This resembles transaction isolation (not in the textbook); the book handles interference with locking." }
      ]
    },
    {
      id: "9-06",
      section: "9.1 Database Fundamentals",
      q: "Which of the following are benefits of separating the application software from the DBMS?",
      options: [
        { t: "It allows the DBMS to be used as an abstract tool, simplifying the design of the application software.", c: true, p: 490,
          e: "Correct. Storage details are isolated within the DBMS, so application design is simplified." },
        { t: "It provides a means of controlling access to the database.", c: true, p: 490,
          e: "Correct. Since the DBMS performs all access, it can enforce subschema restrictions." },
        { t: "It achieves data independence.", c: true, p: 490,
          e: "Correct. The database organization can change without reprogramming applications based on unchanged subschemas." },
        { t: "It eliminates the need for the DBMS to keep a log.", c: false, p: 507,
          e: "False. The log is needed for commit/rollback, independent of this layering." },
        { t: "It guarantees that queries run faster than direct manipulation of the stored data.", c: false, p: 490,
          e: "False. Speed is not one of the benefits cited (not in the textbook)." }
      ]
    },

    // ---------------- 9.2 The Relational Model ----------------
    {
      id: "9-07",
      section: "9.2 The Relational Model",
      q: "In the relational model, which of the following term-meaning pairs are correct?",
      options: [
        { t: "Relation — a rectangular table", c: true, p: 492,
          e: "Correct. The relational model portrays data as stored in rectangular tables called relations." },
        { t: "Tuple — a row of a relation", c: true, p: 492,
          e: "Correct. In Figure 9.3 each tuple holds the information about one employee." },
        { t: "Attribute — a column of a relation", c: true, p: 493,
          e: "Correct. Each entry in a column describes some characteristic (attribute) of the entity." },
        { t: "Tuple — a column describing one characteristic of every entity", c: false, p: 493,
          e: "False. That is an attribute; a tuple is a row." },
        { t: "Database model — the actual physical organization of the data on disk", c: false, p: 491,
          e: "False. A database model is the conceptual view of the database, hidden from the physical storage." }
      ]
    },
    {
      id: "9-08",
      section: "9.2 The Relational Model",
      q: "Figure 9.4 stores employee data and job history in ONE relation (EmplId, Name, Address, SSN, JobId, JobTitle, SkillCode, Dept, StartDate, TermDate). Which of the following statements about this design are true?",
      options: [
        { t: "The personal information of an employee who has held several jobs is repeated in several tuples.", c: true, p: 493,
          e: "Correct. Baker's and Smith's personal data appear more than once (redundancy)." },
        { t: "The department and skill code of a job held by several employees is repeated.", c: true, p: 493,
          e: "Correct. The floor manager job description is duplicated." },
        { t: "Deleting the only employee who held a job loses all information about that job.", c: true, p: 494,
          e: "Correct. Deleting Joe E. Baker would lose the fact that job D7 requires skill K2." },
        { t: "The root cause is that more than one concept is combined in a single relation.", c: true, p: 494,
          e: "Correct. It mixes employee data, job data and employee-job relationship data." },
        { t: "The problems are solved by splitting it into EMPLOYEE, JOB and ASSIGNMENT relations.", c: true, p: 494,
          e: "Correct. Figure 9.5 uses three relations, one for each concept." }
      ]
    },
    {
      id: "9-09",
      section: "9.2 The Relational Model",
      q: "Relation R is decomposed into R1 = PROJECT EmplId, JobTitle from R and R2 = PROJECT JobTitle, Dept from R. Then R1 and R2 are JOINed where R1.JobTitle = R2.JobTitle (keeping one JobTitle column). Which statements are true?",
      code: "R:\nEmplId  JobTitle       Dept\nE1      Secretary      Personnel\nE2      Secretary      Accounting\nE3      Floor manager  Sales",
      options: [
        { t: "The JOIN result contains 5 tuples.", c: true, p: 495,
          e: "Correct. Secretary matches 2 departments for each of E1 and E2 (2 x 2 = 4), plus (E3, Floor manager, Sales) = 5." },
        { t: "The JOIN result contains the tuple (E1, Secretary, Accounting).", c: true, p: 495,
          e: "Correct. It is a spurious tuple: R1 has (E1, Secretary) and R2 has (Secretary, Accounting)." },
        { t: "This is a lossless decomposition.", c: false, p: 495,
          e: "False. The JOIN does not reproduce R (5 tuples instead of 3), so information is lost — exactly the Figure 9.7 situation." },
        { t: "From R1 and R2 alone we can still determine that E3 works in Sales.", c: true, p: 495,
          e: "Correct. Only one department (Sales) has a Floor manager job, so E3's department is unambiguous." },
        { t: "From R1 and R2 alone we can still determine E1's department.", c: false, p: 495,
          e: "False. Secretary jobs exist in Personnel and Accounting, so E1's department cannot be determined." }
      ]
    },
    {
      id: "9-10",
      section: "9.2 The Relational Model",
      q: "Relation R below is decomposed in several ways; each pair is re-JOINed on its common attribute. Which statements are true?",
      code: "R:\nEmplId  Name   Dept\n25X15   Baker  Sales\n34Y70   Clark  Sales\n23Y34   Smith  Personnel\n41K02   Clark  Accounting",
      options: [
        { t: "Decomposing into {EmplId, Name} and {EmplId, Dept} is lossless.", c: true, p: 495,
          e: "Correct. EmplId is unique, so joining on EmplId gives back exactly the 4 original tuples." },
        { t: "Decomposing into {EmplId, Name} and {Name, Dept}, then re-joining on Name, produces 6 tuples.", c: true, p: 495,
          e: "Correct. Name 'Clark' has 2 departments, and 2 Clark employees: Baker 1 + Clark 2x2 + Smith 1 = 6 (2 spurious)." },
        { t: "Decomposing into {EmplId, Dept} and {Dept, Name} is lossless.", c: false, p: 495,
          e: "False. Sales has 2 names, so 25X15 and 34Y70 each get 2 names: spurious tuples such as (34Y70, Baker, Sales) appear." },
        { t: "Re-joining {EmplId, Dept} and {Dept, Name} on Dept produces exactly 4 tuples.", c: false, p: 495,
          e: "False. It produces 2 + 2 + 1 + 1 = 6 tuples (Sales matches Baker and Clark for both Sales employees)." },
        { t: "Every decomposition of a relation into two smaller relations is lossless.", c: false, p: 495,
          e: "False. The book: sometimes dividing a relation causes loss of information and sometimes it does not." }
      ]
    },
    {
      id: "9-11",
      section: "9.2 The Relational Model",
      q: "Which of the following statements about relational operations are true?",
      options: [
        { t: "SELECT extracts rows (tuples) from a relation.", c: true, p: 497,
          e: "Correct. e.g. NEW <- SELECT from EMPLOYEE where EmplId = '34Y70'." },
        { t: "PROJECT extracts columns (attributes) from a relation.", c: true, p: 497,
          e: "Correct. e.g. MAIL <- PROJECT Name, Address from EMPLOYEE." },
        { t: "The result of SELECT, PROJECT or JOIN is itself a relation.", c: true, p: 497,
          e: "Correct. Each operation places its result in a new relation." },
        { t: "JOINing A(V, W) with B(X, Y, Z) gives a relation with attributes A.V, A.W, B.X, B.Y, B.Z.", c: true, p: 498,
          e: "Correct. Attribute names are prefixed by the relation of origin, giving 5 uniquely named attributes." },
        { t: "In an SQL statement, the select clause specifies which tuples to keep (the SELECT operation).", c: false, p: 502,
          e: "False. The select clause lists the attributes for the PROJECT operation; the where clause plays the SELECT role." }
      ]
    },
    {
      id: "9-12",
      section: "9.2 The Relational Model",
      q: "Given relations A and B below, consider C <- JOIN A and B where A.W = B.X. Which statements are true? (Tuples of C are written as (A.V, A.W, B.X, B.Y).)",
      code: "Relation A        Relation B\nV  W              X  Y\na  1              3  p\nb  3              1  q\nc  3              3  r\nd  5              4  s",
      options: [
        { t: "(a, 1, 1, q) is in C", c: true, p: 498,
          e: "Correct. A.W = 1 equals B.X = 1 in tuple (1, q)." },
        { t: "(b, 3, 3, r) is in C", c: true, p: 498,
          e: "Correct. A.W = 3 matches both (3, p) and (3, r)." },
        { t: "(d, 5, 4, s) is in C", c: false, p: 498,
          e: "False. 5 is not equal to 4; tuple (d, 5) matches no tuple of B." },
        { t: "(c, 3, 3, p) is in C", c: true, p: 498,
          e: "Correct. A.W = 3 = B.X." },
        { t: "C contains exactly 5 tuples.", c: true, p: 499,
          e: "Correct. a: 1 match, b: 2, c: 2, d: 0, total 1 + 2 + 2 + 0 = 5." }
      ]
    },
    {
      id: "9-13",
      section: "9.2 The Relational Model",
      q: "Given relations A and B below, consider C <- JOIN A and B where A.W < B.X. Which statements are true? (Tuples of C are written as (A.V, A.W, B.X, B.Y, B.Z).)",
      code: "Relation A        Relation B\nV  W              X  Y  Z\nr  2              3  g  p\nt  4              5  d  e\np  6              1  m  q\n                  7  t  f",
      options: [
        { t: "C contains 6 tuples.", c: true, p: 499,
          e: "Correct. W = 2 < 3, 5, 7 (3 tuples); W = 4 < 5, 7 (2); W = 6 < 7 (1); 3 + 2 + 1 = 6." },
        { t: "C has 5 attributes: A.V, A.W, B.X, B.Y, B.Z.", c: true, p: 498,
          e: "Correct. JOIN keeps all attributes of both relations, prefixed with the relation name (2 + 3 = 5)." },
        { t: "(p, 6, 7, t, f) is in C", c: true, p: 499,
          e: "Correct. 6 < 7." },
        { t: "(r, 2, 1, m, q) is in C", c: false, p: 499,
          e: "False. 2 < 1 is false." },
        { t: "(t, 4, 3, g, p) is in C", c: false, p: 499,
          e: "False. 4 < 3 is false." }
      ]
    },
    {
      id: "9-14",
      section: "9.2 The Relational Model",
      q: "Using the relations below, which rows appear in the result of the SQL query?",
      code: "EMPLOYEE (EmplId, Name)\n25X15  Joe E. Baker\n34Y70  Cheryl H. Clark\n23Y34  G. Jerry Smith\n\nJOB (JobId, JobTitle, SkillCode, Dept)\nS25X  Secretary      T5   Personnel\nS26Z  Secretary      T6   Accounting\nF5    Floor manager  FM3  Sales\nD7    Dept. head     K2   Sales\n\nASSIGNMENT (EmplId, JobId, StartDate, TermDate)\n25X15  F5    9-1-2009   9-30-2010\n25X15  D7    10-1-2010  *\n34Y70  F5    10-1-2009  *\n23Y34  S25X  3-1-1999   4-30-2010\n23Y34  S26Z  5-1-2010   *\n\nSELECT Employee.Name, Job.Dept\nFROM Employee, Assignment, Job\nWHERE Employee.EmplId = Assignment.EmplId\n  AND Assignment.JobId = Job.JobId\n  AND Assignment.TermDate = '*'",
      options: [
        { t: "(Joe E. Baker, Sales)", c: true, p: 502,
          e: "Correct. Baker's current assignment (TermDate *) is D7, which is in Sales." },
        { t: "(G. Jerry Smith, Personnel)", c: false, p: 502,
          e: "False. Smith's Personnel job S25X ended 4-30-2010, so its TermDate is not '*'." },
        { t: "(G. Jerry Smith, Accounting)", c: true, p: 502,
          e: "Correct. Smith currently holds S26Z, in Accounting." },
        { t: "(Cheryl H. Clark, Sales)", c: true, p: 502,
          e: "Correct. Clark currently holds F5, in Sales." },
        { t: "The result contains 5 rows.", c: false, p: 502,
          e: "False. Only 3 assignments have TermDate = '*', so 3 rows." }
      ]
    },
    {
      id: "9-15",
      section: "9.2 The Relational Model",
      q: "Using the same JOB and ASSIGNMENT relations, which of the following appear in / describe the result of this query?",
      code: "JOB (JobId, JobTitle, SkillCode, Dept)\nS25X  Secretary      T5   Personnel\nS26Z  Secretary      T6   Accounting\nF5    Floor manager  FM3  Sales\nD7    Dept. head     K2   Sales\n\nASSIGNMENT (EmplId, JobId, StartDate, TermDate)\n25X15  F5    9-1-2009   9-30-2010\n25X15  D7    10-1-2010  *\n34Y70  F5    10-1-2009  *\n23Y34  S25X  3-1-1999   4-30-2010\n23Y34  S26Z  5-1-2010   *\n\nSELECT Job.JobTitle\nFROM Assignment, Job\nWHERE Assignment.JobId = Job.JobId\n  AND Assignment.EmplId = '25X15'",
      options: [
        { t: "Floor manager", c: true, p: 502,
          e: "Correct. 25X15 held F5 = Floor manager." },
        { t: "Dept. head", c: true, p: 502,
          e: "Correct. 25X15 also held D7 = Dept. head." },
        { t: "Secretary", c: false, p: 502,
          e: "False. The Secretary jobs were held by 23Y34, not 25X15." },
        { t: "Sales", c: false, p: 502,
          e: "False. Only JobTitle is listed in the select clause, so Dept values are not projected." },
        { t: "The result contains 3 rows.", c: false, p: 502,
          e: "False. 25X15 has 2 assignments, so 2 rows." }
      ]
    },
    {
      id: "9-16",
      section: "9.2 The Relational Model",
      q: "With the 5-tuple ASSIGNMENT relation (EmplId, JobId, StartDate, TermDate) and the 4-tuple JOB relation (JobId, JobTitle, SkillCode, Dept) shown below, the sequence of operations is executed. Which statements are true?",
      code: "JOB:\nS25X  Secretary      T5   Personnel\nS26Z  Secretary      T6   Accounting\nF5    Floor manager  FM3  Sales\nD7    Dept. head     K2   Sales\n\nASSIGNMENT:\n25X15  F5    9-1-2009   9-30-2010\n25X15  D7    10-1-2010  *\n34Y70  F5    10-1-2009  *\n23Y34  S25X  3-1-1999   4-30-2010\n23Y34  S26Z  5-1-2010   *\n\nNEW1 <- JOIN ASSIGNMENT and JOB\n          where ASSIGNMENT.JobId = JOB.JobId\nNEW2 <- SELECT from NEW1 where ASSIGNMENT.TermDate = '*'\nLIST <- PROJECT ASSIGNMENT.EmplId, JOB.Dept from NEW2",
      options: [
        { t: "NEW1 contains 5 tuples.", c: true, p: 499,
          e: "Correct. Each assignment's JobId matches exactly one JOB tuple, so 5 tuples." },
        { t: "NEW1 has 7 attributes.", c: false, p: 498,
          e: "False. A JOIN keeps all attributes of both relations: 4 + 4 = 8 (ASSIGNMENT.JobId and JOB.JobId both remain)." },
        { t: "NEW2 contains 3 tuples.", c: true, p: 501,
          e: "Correct. Three assignments have TermDate = '*' (25X15/D7, 34Y70/F5, 23Y34/S26Z)." },
        { t: "LIST contains (23Y34, Personnel).", c: false, p: 501,
          e: "False. 23Y34's Personnel job has ended; LIST contains (23Y34, Accounting)." },
        { t: "A JOIN that concatenated every ASSIGNMENT tuple with every JOB tuple (no where condition) would give 20 tuples.", c: true, p: 525,
          e: "Correct. 5 x 4 = 20 (see Review Problem 11 on JOIN without a where clause)." }
      ]
    },
    {
      id: "9-17",
      section: "9.2 The Relational Model",
      q: "Which of the following statements about SQL are true?",
      options: [
        { t: "INSERT INTO Employee VALUES ('42Z12', 'Sue A. Burt', '33 Fair St.', '444661111') adds a tuple to Employee.", c: true, p: 503,
          e: "Correct. INSERT INTO adds a tuple containing the given values." },
        { t: "DELETE FROM Employee WHERE Name = 'G. Jerry Smith' removes Smith's tuple.", c: true, p: 503,
          e: "Correct. DELETE FROM removes the tuples satisfying the where condition." },
        { t: "UPDATE Employee SET Address = '1812 Napoleon Ave.' WHERE Name = 'Joe E. Baker' changes Baker's address.", c: true, p: 503,
          e: "Correct. UPDATE ... SET ... WHERE modifies the matching tuple." },
        { t: "SELECT Name, Address FROM Employee is merely a PROJECT operation.", c: true, p: 502,
          e: "Correct. With no where clause and one relation, it only extracts columns." },
        { t: "An SQL query is essentially declarative: it describes the information desired rather than an algorithm.", c: true, p: 501,
          e: "Correct. Although it sounds imperative, SQL describes what is wanted, relieving programmers of writing algorithms." }
      ]
    },
    {
      id: "9-18",
      section: "9.2 The Relational Model",
      q: "Which of the following SQL statements involve a JOIN of relations?",
      options: [
        { t: "SELECT Name, Address FROM Employee", c: false, p: 502,
          e: "False. One relation, no condition: merely a PROJECT." },
        { t: "SELECT Employee.Name, Assignment.StartDate FROM Employee, Assignment WHERE Employee.EmplId = Assignment.EmplId", c: true, p: 502,
          e: "Correct. Two relations in the from clause are JOINed, then SELECTed and PROJECTed." },
        { t: "SELECT EmplId, Dept FROM Assignment, Job WHERE Assignment.JobId = Job.JobId AND Assignment.TermDate = '*'", c: true, p: 502,
          e: "Correct. This single statement replaces the JOIN-SELECT-PROJECT sequence." },
        { t: "SELECT Name, Address FROM Employee WHERE Name = 'Cheryl H. Clark'", c: false, p: 502,
          e: "False. A combination of SELECT and PROJECT on one relation; no JOIN." },
        { t: "DELETE FROM Employee WHERE Name = 'G. Jerry Smith'", c: false, p: 503,
          e: "False. It removes a tuple from a single relation." }
      ]
    },
    {
      id: "9-19",
      section: "9.2 The Relational Model",
      q: "R is a relation with attributes A, B, C. For which of the following pairs does the left sequence produce the same result as the right sequence?",
      options: [
        { t: "SELECT where B = 5, then PROJECT A, B  vs.  PROJECT A, B, then SELECT where B = 5", c: true, p: 497,
          e: "Correct. B is kept by the projection, so the selection condition can be applied in either order." },
        { t: "SELECT where C = 1, then PROJECT A, B  vs.  PROJECT A, B, then SELECT where C = 1", c: false, p: 497,
          e: "False. After PROJECT A, B, attribute C no longer exists, so the right sequence cannot test C = 1." },
        { t: "SELECT where A > 2, then PROJECT A  vs.  PROJECT A, then SELECT where A > 2", c: true, p: 497,
          e: "Correct. The selection attribute A survives the projection, so both give the A values greater than 2." },
        { t: "The order of SELECT and PROJECT never matters.", c: false, p: 525,
          e: "False. It matters when the projection removes an attribute used in the selection condition (Review Problem 10)." },
        { t: "Any SELECT followed by PROJECT can be replaced by a single JOIN of R with itself.", c: false, p: 498,
          e: "False. JOIN combines relations and keeps all attributes; it does not remove columns." }
      ]
    },

    // ---------------- 9.3 Object-Oriented Databases ----------------
    {
      id: "9-20",
      section: "9.3 Object-Oriented Databases",
      q: "Which of the following statements about object-oriented databases are true?",
      options: [
        { t: "The database consists of objects linked to each other to reflect their relationships.", c: true, p: 503,
          e: "Correct. e.g. an Employee object is linked to its Assignment objects, each linked to a Job object (Figure 9.13)." },
        { t: "The links between objects are normally maintained by the DBMS.", c: true, p: 504,
          e: "Correct. The application only specifies which objects to link; the DBMS creates the linkage system." },
        { t: "Objects added to the database must be persistent, i.e. saved after the creating program terminates.", c: true, p: 505,
          e: "Correct. Unlike normal transient objects, database objects must persist." },
        { t: "The application programmer must implement the linked lists that connect related objects.", c: false, p: 504,
          e: "False. Such implementation details are not a concern of the application programmer; the DBMS handles them." },
        { t: "The entire system (application, DBMS, database) can be designed in the same paradigm.", c: true, p: 505,
          e: "Correct. This avoids the clash between imperative and relational paradigms." }
      ]
    },
    {
      id: "9-21",
      section: "9.3 Object-Oriented Databases",
      q: "Which of the following are cited by the textbook as advantages of object-oriented databases over relational databases?",
      options: [
        { t: "Avoiding the clash between an imperative application program and a relational database", c: true, p: 505,
          e: "Correct. An OO database with an OO application gives a homogeneous image of communicating objects." },
        { t: "Encapsulating data-format details, e.g. a name object that can report surnames, full names or nicknames", c: true, p: 505,
          e: "Correct. Name-structure issues are hidden within the object." },
        { t: "Being more compatible with multimedia databases (audio, video)", c: true, p: 506,
          e: "Correct. Type distinctions are hidden inside objects, so new types need not permeate the whole DBMS." },
        { t: "Storing intelligent objects containing methods, e.g. an Employee object that reports its job history", c: true, p: 506,
          e: "Correct. Objects can respond intelligently to inquiries." },
        { t: "All of the above", c: true, p: 506,
          e: "Correct, because all four preceding options are advantages cited in Section 9.3." }
      ]
    },

    // ---------------- 9.4 Maintaining Database Integrity ----------------
    {
      id: "9-22",
      section: "9.4 Maintaining Database Integrity",
      q: "Which of the following statements about the commit/rollback protocol are true?",
      options: [
        { t: "The log is kept in a nonvolatile storage system such as a magnetic disk.", c: true, p: 507,
          e: "Correct. The log must survive malfunctions." },
        { t: "Before a transaction alters the database, the alteration is first recorded in the log.", c: true, p: 507,
          e: "Correct. So the log holds a permanent record of each transaction's actions." },
        { t: "The commit point is the point at which all steps of a transaction have been recorded in the log.", c: true, p: 507,
          e: "Correct. At this point the DBMS can reconstruct the transaction on its own." },
        { t: "After an equipment malfunction, the DBMS rolls back the transactions that had reached their commit points.", c: false, p: 508,
          e: "False. Committed transactions are reconstructed from the log; it is the noncommitted ones that are rolled back." },
        { t: "Rollbacks happen only when recovering from equipment malfunctions.", c: false, p: 508,
          e: "False. Rollbacks are part of normal operation, e.g. for privileged-access attempts or deadlock." }
      ]
    },
    {
      id: "9-23",
      section: "9.4 Maintaining Database Integrity",
      q: "In which of the following situations might the DBMS roll back a transaction using its log?",
      options: [
        { t: "Equipment malfunctions before the transaction reaches its commit point.", c: true, p: 508,
          e: "Correct. Incomplete (noncommitted) transactions are rolled back during recovery." },
        { t: "The transaction attempts to access privileged information.", c: true, p: 508,
          e: "Correct. It may be terminated and rolled back." },
        { t: "The transaction is involved in a deadlock with competing transactions.", c: true, p: 508,
          e: "Correct. Rolling back one transaction breaks the deadlock." },
        { t: "Under wound-wait, an older transaction requests an item locked by this younger transaction.", c: true, p: 509,
          e: "Correct. The younger transaction releases its items and is rolled back based on the log." },
        { t: "Equipment malfunctions after the transaction has reached its commit point.", c: false, p: 508,
          e: "False. A committed transaction is guaranteed; the DBMS reconstructs it from the log rather than rolling it back." }
      ]
    },
    {
      id: "9-24",
      section: "9.4 Maintaining Database Integrity",
      q: "Rolling back one transaction may force other transactions that used its updated values to be rolled back as well, which may in turn affect still other transactions. What is this problem called?",
      options: [
        { t: "Cascading rollback", c: true, p: 508,
          e: "Correct. This is the textbook term." },
        { t: "Lost update problem", c: false, p: 508,
          e: "False. Lost update: two transactions base deductions on the same initial balance, so one deduction is lost." },
        { t: "Incorrect summary problem", c: false, p: 508,
          e: "False. Incorrect summary: a total is computed while a transfer is in progress." },
        { t: "Deadlock", c: false, p: 509,
          e: "False. Deadlock is transactions waiting for items held by each other." },
        { t: "Thrashing", c: false, p: 508,
          e: "False. Thrashing is excessive paging in virtual memory (not in this chapter)." }
      ]
    },
    {
      id: "9-25",
      section: "9.4 Maintaining Database Integrity",
      q: "An account holds $400. Transaction T1 deducts $100 and T2 deducts $200; each reads the balance, computes the new balance, and writes it back. Without locking, the steps may be interleaved arbitrarily. Which final balances are possible?",
      options: [
        { t: "$100", c: true, p: 508,
          e: "Correct. If one transaction finishes before the other reads: 400 - 100 - 200 = 100." },
        { t: "$200", c: true, p: 508,
          e: "Correct. Both read 400; T1 writes 300, then T2 writes 400 - 200 = 200 (T1's update is lost)." },
        { t: "$300", c: true, p: 508,
          e: "Correct. Both read 400; T2 writes 200, then T1 writes 400 - 100 = 300 (T2's update is lost)." },
        { t: "$0", c: false, p: 508,
          e: "False. Total deductions are only $300, and a lost update can only make the result larger, not smaller." },
        { t: "$400", c: false, p: 508,
          e: "False. Every write subtracts a positive deduction from a balance read at most $400, so the final balance is at most $300." }
      ]
    },
    {
      id: "9-26",
      section: "9.4 Maintaining Database Integrity",
      q: "Account A holds $500 and account B holds $300. T1 computes A + B. T1 reads A; then T2 transfers $100 from A to B completely; then T1 reads B and reports the sum. Which statements are true?",
      options: [
        { t: "T1 reports $900.", c: true, p: 508,
          e: "Correct. T1 read A = 500 (before the transfer) and B = 400 (after the transfer): 500 + 400 = 900." },
        { t: "This is an example of the incorrect summary problem.", c: true, p: 508,
          e: "Correct. A total is computed while a transfer is in progress." },
        { t: "T1 reports $800.", c: false, p: 508,
          e: "False. $800 is the true total, but T1 sees A before and B after the transfer." },
        { t: "This is an example of the lost update problem.", c: false, p: 508,
          e: "False. No update is lost here; T2's transfer is fully recorded." },
        { t: "The reported total is $100 too small.", c: false, p: 508,
          e: "False. It is $100 too large (900 vs 800). It would be too small if A were read after and B before the transfer." }
      ]
    },
    {
      id: "9-27",
      section: "9.4 Maintaining Database Integrity",
      q: "Item X carries a shared lock held by T1, and item Y carries an exclusive lock held by T2. Under the locking protocol described in the textbook, which of the following requests is granted immediately?",
      options: [
        { t: "T3 requests shared access to X.", c: true, p: 509,
          e: "Correct. A shared request on an item with only a shared lock is granted." },
        { t: "T3 requests exclusive access to X.", c: false, p: 509,
          e: "False. Exclusive access is granted only if the item has no lock at all." },
        { t: "T3 requests shared access to Y.", c: false, p: 509,
          e: "False. Any request on an exclusively locked item is denied." },
        { t: "T1 requests exclusive access to Y.", c: false, p: 509,
          e: "False. Y is exclusively locked by T2." },
        { t: "None of the above", c: false, p: 509,
          e: "False, because the first option is granted." }
      ]
    },
    {
      id: "9-28",
      section: "9.4 Maintaining Database Integrity",
      q: "Transactions T1, T2, T3 started at 9:00, 9:05 and 9:10 respectively (T1 is the oldest). The DBMS uses the wound-wait protocol. Which outcomes are correct?",
      options: [
        { t: "T1 requests an item locked by T3: T3 is rolled back and T1 gets the item.", c: true, p: 509,
          e: "Correct. Old transactions wound young ones: the younger T3 releases its items and is rolled back." },
        { t: "T3 requests an item locked by T1: T3 waits.", c: true, p: 510,
          e: "Correct. Young transactions wait for old ones." },
        { t: "T2 requests an item locked by T1: T1 is rolled back.", c: false, p: 510,
          e: "False. T2 is younger than T1, so T2 must wait." },
        { t: "T2 requests an item locked by T3: T3 is rolled back and T2 gets the item.", c: true, p: 509,
          e: "Correct. T2 (9:05) is older than T3 (9:10), so T2 wounds T3." },
        { t: "A transaction that is repeatedly preempted eventually becomes an older, high-priority transaction.", c: true, p: 510,
          e: "Correct. This is why wound-wait ensures every transaction eventually completes." }
      ]
    },
    {
      id: "9-29",
      section: "9.4 Maintaining Database Integrity",
      q: "Which of the following statements about locking and scheduling of transactions are true?",
      options: [
        { t: "A transaction that will alter an item requires exclusive access to it.", c: true, p: 509,
          e: "Correct. It must be the only transaction with access to the data." },
        { t: "Several transactions may hold shared locks on the same item at the same time.", c: true, p: 509,
          e: "Correct. Shared access lets several non-modifying transactions view the item." },
        { t: "Simply forcing a rejected transaction to wait can lead to deadlock.", c: true, p: 509,
          e: "Correct. Two transactions each holding one item and waiting for the other's item block each other." },
        { t: "Schedulers interweave transactions because a transaction often spends much time waiting for mass storage.", c: true, p: 509,
          e: "Correct. Like a multiprogramming OS, the scheduler uses one transaction's waiting time for another." },
        { t: "The wound-wait protocol ensures that every transaction will ultimately complete its task.", c: true, p: 510,
          e: "Correct. Repeatedly preempted transactions grow older and gain priority." }
      ]
    },

    // ---------------- 9.5 Traditional File Structures ----------------
    {
      id: "9-30",
      section: "9.5 Traditional File Structures",
      q: "A sequential employee file is a text file in which each logical record is 31 characters: a 25-character name field followed by a 6-character ID field. Records are numbered from #1 and character offsets from 0. Which statements are true?",
      options: [
        { t: "Record #10 begins at character offset 279.", c: true, p: 511,
          e: "Correct. 9 full records precede it: 9 x 31 = 279." },
        { t: "A file of 200 employees contains 6200 characters.", c: true, p: 511,
          e: "Correct. 200 x 31 = 6200." },
        { t: "The ID field of record #1 occupies offsets 25 through 30.", c: true, p: 511,
          e: "Correct. The name uses offsets 0-24 (25 characters), the ID uses the next 6: 25-30." },
        { t: "Each logical record occupies 32 characters.", c: false, p: 511,
          e: "False. 25 + 6 = 31 characters (Figure 9.14)." },
        { t: "Record #3 begins at character offset 93.", c: false, p: 511,
          e: "False. 2 x 31 = 62; offset 93 is where record #4 begins." }
      ]
    },
    {
      id: "9-31",
      section: "9.5 Traditional File Structures",
      q: "A sequential file contains 50,000 records, and 5 milliseconds are needed to interrogate one entry. Searching from the beginning, about how long should we expect to wait to retrieve a record in the middle of the file?",
      options: [
        { t: "125 seconds", c: true, p: 528,
          e: "Correct. The middle is about 25,000 records in: 25,000 x 5 ms = 125,000 ms = 125 s (Review Problem 49)." },
        { t: "250 seconds", c: false, p: 528,
          e: "False. 250 s is the time to scan all 50,000 records." },
        { t: "12.5 seconds", c: false, p: 528,
          e: "False. Off by a factor of 10." },
        { t: "25 seconds", c: false, p: 528,
          e: "False. 25,000 x 5 ms is 125 s, not 25 s." },
        { t: "1.25 seconds", c: false, p: 528,
          e: "False. Off by a factor of 100." }
      ]
    },
    {
      id: "9-32",
      section: "9.5 Traditional File Structures",
      q: "Which of the following statements about sequential and indexed files are true?",
      options: [
        { t: "The end of a sequential file can be marked by a special record called a sentinel.", c: true, p: 512,
          e: "Correct. Alternatively, the OS directory information can identify the EOF." },
        { t: "A file's index is normally stored inside the indexed file itself, at its beginning.", c: false, p: 513,
          e: "False. The index is normally stored as a separate file on the same mass storage device, and loaded into main memory when the file is opened." },
        { t: "Indexing avoids the overhead of maintaining an index.", c: false, p: 515,
          e: "False. Indexing has index-maintenance overhead; hashing is the technique that avoids it." },
        { t: "Sequential files are inefficient when records must be retrieved in an unpredictable order.", c: true, p: 513,
          e: "Correct. This is the motivation for indexed files." },
        { t: "In the classic update process, the master file is sorted to match the order of the transaction file.", c: false, p: 512,
          e: "False. It is the transaction file that is sorted to match the order of the master file." }
      ]
    },
    {
      id: "9-33",
      section: "9.5 Traditional File Structures",
      q: "The merge algorithm of Figure 9.15 is applied to one input file with keys B, E and another with keys A, C, D, F. Which statements are true?",
      options: [
        { t: "The output file is A, B, C, D, E, F.", c: true, p: 513,
          e: "Correct. Records with the smaller key are output first, keeping ascending order." },
        { t: "The file containing B, E reaches EOF first.", c: true, p: 513,
          e: "Correct. After A, B, C, D, E are output, the B-E file is at EOF while F remains in the other file." },
        { t: "The while loop executes 5 times; the remaining record F is then copied to the output.", c: true, p: 513,
          e: "Correct. Loop outputs A, B, C, D, E (5 iterations); then the remaining records (F) are copied." },
        { t: "The first record placed in the output is B.", c: false, p: 513,
          e: "False. A < B, so A is placed first." },
        { t: "The algorithm works correctly even if the input files are not sorted.", c: false, p: 512,
          e: "False. The input files are assumed to be in ascending order by the common key." }
      ]
    },
    {
      id: "9-34",
      section: "9.5 Traditional File Structures",
      q: "A hash file has 23 buckets (numbered 0-22), and the hash function is the remainder of key / 23. Which keys are placed in bucket 9?",
      options: [
        { t: "124", c: true, p: 516,
          e: "Correct. 124 = 5 x 23 + 9 (Review Problem 59)." },
        { t: "55", c: true, p: 516,
          e: "Correct. 55 = 2 x 23 + 9." },
        { t: "100", c: false, p: 516,
          e: "False. 100 = 4 x 23 + 8, bucket 8." },
        { t: "230", c: false, p: 516,
          e: "False. 230 = 10 x 23 + 0, bucket 0." },
        { t: "146", c: false, p: 516,
          e: "False. 146 = 6 x 23 + 8, bucket 8." }
      ]
    },
    {
      id: "9-35",
      section: "9.5 Traditional File Structures",
      q: "A hash file uses the division hash function with only 6 buckets (key mod 6). The keys 24, 30, 3, 18, 15, 21, 9, 39, 27, 0 are inserted. Which statements are true?",
      options: [
        { t: "All ten records land in bucket 0 or bucket 3.", c: true, p: 517,
          e: "Correct. Remainders: 0, 0, 3, 0, 3, 3, 3, 3, 3, 0." },
        { t: "Bucket 3 receives 6 records.", c: true, p: 517,
          e: "Correct. 3, 15, 21, 9, 39, 27 each give remainder 3." },
        { t: "Bucket 0 receives 4 records.", c: true, p: 517,
          e: "Correct. 24, 30, 18, 0 give remainder 0." },
        { t: "The clustering occurs because every key shares the factor 3 with the divisor 6.", c: true, p: 517,
          e: "Correct. A common factor of dividend and divisor appears in the remainder, so only multiples of 3 (0, 3) occur." },
        { t: "With 7 buckets (a prime), these ten keys would all land in different buckets.", c: false, p: 517,
          e: "False. Ten keys cannot fit in 7 distinct buckets; e.g. 24 mod 7 = 3 mod 7 = 3. A prime only reduces clustering." }
      ]
    },
    {
      id: "9-36",
      section: "9.5 Traditional File Structures",
      q: "A hash file has 10 buckets and the hash function gives no bucket priority over others. What is the probability that at least two of three arbitrary records hash to the same bucket?",
      options: [
        { t: "0.28", c: true, p: 518,
          e: "Correct. P(no collision) = (10/10)(9/10)(8/10) = 0.72, so P(collision) = 1 - 0.72 = 0.28 (Review Problem 57)." },
        { t: "0.72", c: false, p: 518,
          e: "False. 0.72 is the probability that all three land in different buckets." },
        { t: "0.30", c: false, p: 518,
          e: "False. 3/10 is not the correct computation." },
        { t: "0.27", c: false, p: 518,
          e: "False. 1 - (9/10)^3 = 0.271 treats the events incorrectly." },
        { t: "0.10", c: false, p: 518,
          e: "False. 1/10 is only the chance that the second record hits the first record's bucket." }
      ]
    },
    {
      id: "9-37",
      section: "9.5 Traditional File Structures",
      q: "Which of the following statements about hash files are true?",
      options: [
        { t: "A hash file with 50 buckets, each holding 4 records, that contains 120 records has a load factor of 60%.", c: true, p: 518,
          e: "Correct. Load factor = records / total capacity = 120 / (50 x 4) = 0.6." },
        { t: "With 41 buckets, the probability that the first 8 records all land in empty buckets is about 0.482.", c: true, p: 518,
          e: "Correct. (41/41)(40/41)...(34/41) = 0.482, so a collision is more likely than not by the 8th record." },
        { t: "With 10 buckets, 5 is the smallest number of records for which a collision is more likely than not.", c: true, p: 518,
          e: "Correct. 4 records: 1 - 0.504 = 0.496 < 0.5; 5 records: 1 - 0.3024 = 0.6976 > 0.5." },
        { t: "Choosing a prime number of buckets reduces clustering caused by common factors.", c: true, p: 517,
          e: "Correct. This is why 41 buckets were chosen instead of 40." },
        { t: "A well-designed hash function can completely eliminate collisions.", c: false, p: 517,
          e: "False. Clustering can never be completely eliminated; collisions are highly likely early on." }
      ]
    },

    // ---------------- 9.6 Data Mining ----------------
    {
      id: "9-38",
      section: "9.6 Data Mining",
      q: "Discovering that customers who buy potato chips also tend to buy beer and soda is an example of which form of data mining?",
      options: [
        { t: "Cluster analysis", c: false, p: 520,
          e: "False. Cluster analysis discovers classes (groupings), e.g. viewer age groups 4-10 and 25-40." },
        { t: "Association analysis", c: true, p: 520,
          e: "Correct. Association analysis looks for links between data groups." },
        { t: "Outlier analysis", c: false, p: 520,
          e: "False. Outlier analysis finds entries that do not comply with the norm, e.g. credit card theft." },
        { t: "Sequential pattern analysis", c: false, p: 521,
          e: "False. It identifies patterns of behavior over time, e.g. trends in equity markets." },
        { t: "Class discrimination", c: false, p: 520,
          e: "False. It identifies properties that divide two groups, e.g. used-car vs. new-car shoppers." }
      ]
    },
    {
      id: "9-39",
      section: "9.6 Data Mining",
      q: "Which of the following statements about data mining are true?",
      options: [
        { t: "Data mining seeks previously unknown patterns, whereas traditional database queries retrieve stored facts.", c: true, p: 519,
          e: "Correct. This is the key difference stated in the textbook." },
        { t: "Data mining is usually performed on static data warehouses rather than online operational databases.", c: true, p: 520,
          e: "Correct. Finding patterns in a static system (often a snapshot) is easier than in a dynamic one." },
        { t: "Data cubes present data from multiple perspectives (dimensions).", c: true, p: 521,
          e: "Correct. Database techniques give data warehouses the ability to present data as data cubes." },
        { t: "Cluster analysis seeks to discover classes, whereas class description characterizes members of classes already identified.", c: true, p: 520,
          e: "Correct. This is exactly how the book contrasts the two." },
        { t: "Class discrimination identifies properties that divide two groups, e.g. used-car shoppers vs. new-car shoppers.", c: true, p: 520,
          e: "Correct. This is the textbook's example of class discrimination." }
      ]
    },

    // ---------------- 9.7 Social Impact of Database Technology ----------------
    {
      id: "9-40",
      section: "9.7 Social Impact of Database Technology",
      q: "According to the textbook, which of the following statements about the social impact of database technology are true?",
      options: [
        { t: "The U.S. Privacy Act of 1974 aimed to protect citizens from abusive use of government databases.", c: true, p: 523,
          e: "Correct. It required agencies to publish notice of their databases, though agencies were slow to comply." },
        { t: "Passing a law against an abusive use of databases stops that use from occurring.", c: false, p: 523,
          e: "False. A law merely makes the action illegal; it does not stop it from occurring." },
        { t: "Public opinion stopped major credit bureaus from selling mailing lists for marketing in the early 1990s.", c: true, p: 524,
          e: "Correct. Public opinion can act faster than legal processes." },
        { t: "Privacy problems disappear as long as the information in the database is accurate.", c: false, p: 524,
          e: "False. There is always a loss of privacy; the problems become even larger when the information is erroneous." },
        { t: "In subtle forms of data collection, the subject is always informed that a database is being built.", c: false, p: 523,
          e: "False. In subtle cases (e.g. websites recording visitors) the subject may not even be aware of the collection." }
      ]
    }
  ]
});
