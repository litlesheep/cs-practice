/*
 * Foundations Ch 14 — File Structure
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Covered in the book: access methods, sequential files and their update, indexed and inverted files,
 * hashed files (direct, modulo division, digit extraction), collisions and their resolution (open addressing,
 * linked list, bucket hashing), directories and pathnames, text vs binary files. Midsquare / fold shift /
 * fold boundary hashing appear only in the Practice Set (p.370). The ".." notation for the parent directory is
 * not in the textbook.
 */
QuizBank.register({
  id: "f14",
  title: "Foundations Ch 14 — File Structure",
  pdfOffset: 352,
  questions: [
    // ---------------- 14.1 Introduction ----------------
    {
      id: "F14-01",
      section: "14.1 Introduction",
      q: "Which of the following file structures allow(s) **random access**, i.e., retrieving a specific record without retrieving all records before it?",
      options: [
        { t: "Sequential file", c: false, p: 354,
          e: "Incorrect. A sequential file can only be accessed one record after another from beginning to end." },
        { t: "Indexed file", c: true, p: 354,
          e: "Correct. Figure 14.1 lists the indexed file under random access." },
        { t: "Hashed file", c: true, p: 354,
          e: "Correct. The hashed file is the second random-access structure in Figure 14.1." },
        { t: "Inverted file", c: true, p: 359,
          e: "Correct. An inverted file is an indexed file with more than one index, so it also supports random access." },
        { t: "None of the above", c: false, p: 354,
          e: "Incorrect. Indexed, hashed and inverted files all allow random access." }
      ]
    },
    // ---------------- 14.2 Sequential Files ----------------
    {
      id: "F14-02",
      section: "14.2 Sequential Files",
      q: "Which of the following statements about sequential files are true?",
      options: [
        { t: "An EOF (end-of-file) marker follows the last record.", c: true, p: 354,
          e: "Correct. Records are stored one after another and an EOF marker is placed after the last one." },
        { t: "The operating system knows the address of every individual record.", c: false, p: 355,
          e: "Incorrect. The OS only knows where the whole file is stored and that the records are sequential." },
        { t: "They suit jobs that process every record, such as printing monthly paychecks.", c: true, p: 355,
          e: "Correct. When every record must be processed, sequential access is more efficient and easier than random access." },
        { t: "To find one customer among 1 000 000 records, about 500 000 records are read on average.", c: true, p: 355,
          e: "Correct. On average half of the records must be retrieved, which is why sequential files are poor for random access (e.g., an ATM)." },
        { t: "They can be stored on tape or on disk.", c: true, p: 354,
          e: "Correct. Records are stored one after another in auxiliary storage such as tape or disk." }
      ]
    },
    {
      id: "F14-03",
      section: "14.2 Sequential Files",
      q: "Which of the following files are associated with a program that updates a sequential file?",
      options: [
        { t: "New master file", c: true, p: 356,
          e: "Correct. The new master file holds the most current data after the update." },
        { t: "Old master file", c: true, p: 356,
          e: "Correct. The old master file is the permanent file being updated; it is normally kept for reference." },
        { t: "Transaction file", c: true, p: 356,
          e: "Correct. The transaction file contains the changes (add, delete, change) to apply." },
        { t: "Error report file", c: true, p: 357,
          e: "Correct. It lists all errors discovered during the update for corrective action." },
        { t: "All of the above", c: true, p: 356,
          e: "Correct. The book names exactly these four files, so all four other options are correct." }
      ]
    },
    {
      id: "F14-04",
      section: "14.2 Sequential Files",
      q: "Which of the following are the basic types of changes (transactions) in a sequential file update?",
      options: [
        { t: "Add", c: true, p: 356,
          e: "Correct. An add transaction contains data about a new record to be added." },
        { t: "Delete", c: true, p: 356,
          e: "Correct. A delete transaction identifies a record to be removed." },
        { t: "Change", c: true, p: 356,
          e: "Correct. A change transaction contains revisions to a specific record." },
        { t: "Sort", c: false, p: 357,
          e: "Incorrect. Sorting is a precondition (all files are sorted on the same key), not a transaction type." },
        { t: "Merge", c: false, p: 370,
          e: "Incorrect. Merging two sorted files is a separate algorithm (Practice Set P14-9), not a transaction type." }
      ]
    },
    {
      id: "F14-05",
      section: "14.2 Sequential Files",
      q: "Which of the following statements about processing a sequential file update are **NOT** true?",
      options: [
        { t: "The old master file is destroyed as soon as the new master file is created.", c: true, p: 356,
          e: "This is the answer (NOT true): even after updating, the old master file is normally kept for reference." },
        { t: "The transaction file need not be sorted, because only the master file must be sorted.", c: true, p: 357,
          e: "This is the answer (NOT true): to make updating efficient, all files are sorted on the same key." },
        { t: "If the transaction key is greater than the master key, the old master record is written to the new master.", c: false, p: 357,
          e: "True statement (rule 3), so not selected." },
        { t: "If the keys are equal and the transaction is a change (C), the master record's data is revised.", c: false, p: 357,
          e: "True statement (rule 2a), so not selected." },
        { t: "The new master is kept in offline storage and becomes the old master at the next update.", c: false, p: 356,
          e: "True statement, so not selected: the new master goes to offline storage and is retrieved as the old master next time." }
      ]
    },
    {
      id: "F14-06",
      section: "14.2 Sequential Files",
      q: "Which of the following transactions should be written to the error report file during a sequential update?",
      options: [
        { t: "Add a record whose key already exists in the old master file", c: true, p: 357,
          e: "Correct. Adding a record with an existing key is error case 1." },
        { t: "Delete a record whose key does not exist in the old master file", c: true, p: 357,
          e: "Correct. Deleting a non-existent record is error case 2." },
        { t: "Change a record whose key does not exist in the old master file", c: true, p: 357,
          e: "Correct. Changing a non-existent record is also error case 2." },
        { t: "Add a record whose key does not exist in the old master file", c: false, p: 357,
          e: "Incorrect. This is a normal add: the transaction is written to the new master." },
        { t: "Change a record whose key exists in the old master file", c: false, p: 357,
          e: "Incorrect. This is a normal change: the master data is revised." }
      ]
    },
    {
      id: "F14-07",
      section: "14.2 Sequential Files",
      q: "The old master file and the transaction file below are both sorted by key (A = add, D = delete, C = change). After the update program runs, which of the following statements are true?",
      code: "Old master keys : 12  15  19  23  30  41\n\nTransaction file:\n  A 10\n  C 15\n  D 19\n  A 23\n  D 27\n  A 35\n  C 41",
      options: [
        { t: "The new master file contains 7 records.", c: true, p: 357,
          e: "Correct. New master = 10, 12, 15 (changed), 23, 30, 35, 41 (changed) → 7 records." },
        { t: "Record 19 appears in the new master file.", c: false, p: 357,
          e: "Incorrect. D 19 matches master key 19, so the record is removed." },
        { t: "The error report contains A 23 and D 27.", c: true, p: 357,
          e: "Correct. A 23: key 23 already exists (old 23 is kept unchanged). D 27: key 27 does not exist in the old master." },
        { t: "Record 30 is copied unchanged from the old master file.", c: true, p: 357,
          e: "Correct. When the next transaction key (35) is greater than master key 30, record 30 is written to the new master." },
        { t: "A 35 is reported as an error because key 35 is not in the old master file.", c: false, p: 357,
          e: "Incorrect. Adding a key that does not exist is a valid add; 35 goes into the new master." }
      ]
    },
    {
      id: "F14-08",
      section: "14.2 Sequential Files",
      q: "Given the sorted files below (A = add, D = delete, C = change), how many records are in the new master file, and how many entries are in the error report file?",
      code: "Old master keys : 5  8  13  21  34\n\nTransaction file:\n  A 3\n  D 8\n  C 9\n  A 13\n  D 34\n  A 40",
      options: [
        { t: "5 records; 2 errors", c: true, p: 357,
          e: "Correct. New master = 3, 5, 13, 21, 40. Errors: C 9 (key 9 not in old master) and A 13 (key 13 already exists)." },
        { t: "6 records; 1 error", c: false, p: 357,
          e: "Incorrect. 8 and 34 are deleted, 3 and 40 are added: 5 − 2 + 2 = 5 records, and there are two errors (C 9, A 13)." },
        { t: "5 records; 1 error", c: false, p: 357,
          e: "Incorrect. Both C 9 (change of a missing record) and A 13 (add of an existing key) are errors." },
        { t: "4 records; 2 errors", c: false, p: 357,
          e: "Incorrect. Record 13 is kept (the erroneous add does not remove it), giving 3, 5, 13, 21, 40 = 5 records." },
        { t: "6 records; 2 errors", c: false, p: 357,
          e: "Incorrect. C 9 is an error, so no record 9 is created; the new master has 5 records." }
      ]
    },
    // ---------------- 14.3 Indexed Files ----------------
    {
      id: "F14-09",
      section: "14.3 Indexed Files",
      q: "Which of the following statements about indexed files are true?",
      options: [
        { t: "The data file of an indexed file is a sequential file.", c: true, p: 358,
          e: "Correct. An indexed file is made of a data file, which is a sequential file, and an index." },
        { t: "The index has two fields: the key and the address of the corresponding record.", c: true, p: 358,
          e: "Correct. The index is a small file with only these two fields." },
        { t: "The index is sorted on the key values.", c: true, p: 358,
          e: "Correct. The index is sorted based on the key values of the data file." },
        { t: "To access a record, the whole index is loaded into memory and searched, e.g., by binary search.", c: true, p: 359,
          e: "Correct. Load index → search (binary search) → get address → retrieve the record." },
        { t: "The index is usually larger than the data file.", c: false, p: 358,
          e: "Incorrect. The index is a very small file (it uses little memory), which is why it can be loaded entirely." }
      ]
    },
    {
      id: "F14-10",
      section: "14.3 Indexed Files",
      q: "Which of the following statements about inverted files are true?",
      options: [
        { t: "An inverted file is an indexed file with more than one index, each using a different key.", c: true, p: 359,
          e: "Correct. Having several indexes with different keys is what the book calls an inverted file." },
        { t: "An employee file that can be searched either by social security number or by last name is an example.", c: true, p: 359,
          e: "Correct. This is the book's example of an inverted file." },
        { t: "An inverted file has no index at all.", c: false, p: 359,
          e: "Incorrect. It has multiple indexes." },
        { t: "An inverted file stores its records in reverse key order.", c: false, p: 359,
          e: "Incorrect. \"Inverted\" refers to multiple indexes, not reversed record order." },
        { t: "An inverted file is a kind of hashed file.", c: false, p: 359,
          e: "Incorrect. It is a kind of indexed file; hashed files need no index." }
      ]
    },
    // ---------------- 14.4 Hashed Files ----------------
    {
      id: "F14-11",
      section: "14.4 Hashed Files",
      q: "Which of the following statements comparing hashed files with indexed files are true?",
      options: [
        { t: "A hashed file eliminates the need for a separate index file.", c: true, p: 359,
          e: "Correct. The address is computed by a function, so there is no index and none of its overhead." },
        { t: "A hashed file maps a key to an address using a mathematical function.", c: true, p: 359,
          e: "Correct. Address = HashFunction(Key) (Figure 14.7)." },
        { t: "Hashed files have no drawbacks compared with indexed files.", c: false, p: 359,
          e: "Incorrect. The book notes hashed files have their own drawbacks, e.g., collisions." },
        { t: "In a hashed file, the index is searched by binary search.", c: false, p: 359,
          e: "Incorrect. Binary search of an index belongs to indexed files; hashed files have no index." },
        { t: "Both indexed and hashed files allow only sequential access.", c: false, p: 354,
          e: "Incorrect. Both are random-access file structures." }
      ]
    },
    {
      id: "F14-12",
      section: "14.4 Hashed Files",
      q: "Which of the following statements about direct hashing are true?",
      options: [
        { t: "The key is used as the address without any algorithmic manipulation.", c: true, p: 360,
          e: "Correct. That is the definition of direct hashing." },
        { t: "It guarantees that there are no synonyms or collisions.", c: true, p: 360,
          e: "Correct. Each key has its own address, so the mapping is one-to-one." },
        { t: "The file must contain a record position for every possible key.", c: true, p: 360,
          e: "Correct. Hence some of the space is usually wasted." },
        { t: "Some space in the file may be wasted.", c: true, p: 360,
          e: "Correct. Not every element of the file contains a record (Figure 14.8)." },
        { t: "It is efficient for nine-digit identifiers such as social security numbers.", c: false, p: 360,
          e: "Incorrect. A nine-digit key would need a file of 999 999 999 records even if only a few are used." }
      ]
    },
    {
      id: "F14-13",
      section: "14.4 Hashed Files",
      q: "Which of the following statements about modulo division hashing are **NOT** true?",
      options: [
        { t: "It is also known as division remainder hashing.", c: false, p: 360,
          e: "True statement, so not selected." },
        { t: "The address is the quotient of key ÷ list size, plus 1.", c: true, p: 360,
          e: "This is the answer (NOT true): the address is the remainder, address = key mod list_size + 1." },
        { t: "A prime list size generally produces fewer collisions.", c: false, p: 361,
          e: "True statement, so not selected; the book picks 307, the first prime greater than 300." },
        { t: "The list size should be a power of 10 to minimize collisions.", c: true, p: 361,
          e: "This is the answer (NOT true): the book recommends a prime list size, not a power of 10." },
        { t: "1 is added to the remainder because the list starts at address 1 instead of 0.", c: false, p: 360,
          e: "True statement, so not selected." }
      ]
    },
    {
      id: "F14-14",
      section: "14.4 Hashed Files",
      q: "A hashed file uses modulo division with list size 307: address = key mod 307 + 1. Which of the following key → address mappings are correct?",
      options: [
        { t: "100000 → 226", c: true, p: 360,
          e: "Correct. 100000 = 307 × 325 + 225, so address = 225 + 1 = 226." },
        { t: "307000 → 1", c: true, p: 360,
          e: "Correct. 307000 = 307 × 1000 + 0, so address = 0 + 1 = 1." },
        { t: "45128 → 306", c: false, p: 361,
          e: "Incorrect. 45128 = 307 × 146 + 306, so address = 306 + 1 = 307 (306 forgets the +1)." },
        { t: "250000 → 103", c: true, p: 360,
          e: "Correct. 250000 = 307 × 814 + 102, so address = 102 + 1 = 103." },
        { t: "614 → 0", c: false, p: 360,
          e: "Incorrect. 614 = 307 × 2 + 0, so address = 0 + 1 = 1; address 0 does not exist because the list starts at 1." }
      ]
    },
    {
      id: "F14-15",
      section: "14.4 Hashed Files",
      q: "A hashed file uses modulo division with divisor 41: address = key mod 41 + 1. Which of the following statements are true?",
      options: [
        { t: "Key 15234 hashes to address 24.", c: true, p: 360,
          e: "Correct. 15234 = 41 × 371 + 23 → 23 + 1 = 24." },
        { t: "Key 12650 hashes to address 22.", c: false, p: 360,
          e: "Incorrect. 12650 = 41 × 308 + 22 → 22 + 1 = 23." },
        { t: "Key 14350 hashes to address 1.", c: true, p: 360,
          e: "Correct. 14350 = 41 × 350 + 0 → 0 + 1 = 1." },
        { t: "Key 13541 hashes to address 12.", c: true, p: 360,
          e: "Correct. 13541 = 41 × 330 + 11 → 11 + 1 = 12." },
        { t: "Keys 14350 and 16400 are synonyms.", c: true, p: 362,
          e: "Correct. 16400 = 41 × 400 + 0 → address 1, the same as 14350, so they are synonyms." }
      ]
    },
    {
      id: "F14-16",
      section: "14.4 Hashed Files",
      q: "Digit extraction hashing maps a six-digit key to a three-digit address by taking the 1st, 3rd and 4th digits (from the left). Which of the following mappings are correct?",
      options: [
        { t: "482915 → 429", c: true, p: 361,
          e: "Correct. Digits 1, 3, 4 of 4-8-2-9-1-5 are 4, 2, 9 → 429." },
        { t: "730264 → 726", c: false, p: 361,
          e: "Incorrect. Digits 1, 3, 4 of 7-3-0-2-6-4 are 7, 0, 2 → 702." },
        { t: "109873 → 109", c: false, p: 361,
          e: "Incorrect. Digits 1, 3, 4 of 1-0-9-8-7-3 are 1, 9, 8 → 198 (109 is the first three digits)." },
        { t: "555012 → 550", c: true, p: 361,
          e: "Correct. Digits 1, 3, 4 of 5-5-5-0-1-2 are 5, 5, 0 → 550." },
        { t: "261749 → 274", c: false, p: 361,
          e: "Incorrect. Digits 1, 3, 4 of 2-6-1-7-4-9 are 2, 1, 7 → 217." }
      ]
    },
    {
      id: "F14-17",
      section: "14.4 Hashed Files",
      q: "The Practice Set describes midsquare (square the key, take digits 3 and 4 from the left), fold shift (split into two-digit parts and add) and fold boundary (split into three two-digit parts, reverse the first and third parts, then add). Which of the following results are correct?",
      options: [
        { t: "Midsquare: key 152 → 10", c: true, p: 370,
          e: "Correct. 152² = 23104; digits 3 and 4 are 1 and 0 → 10." },
        { t: "Fold shift: key 2741 → 68", c: true, p: 370,
          e: "Correct. 27 + 41 = 68." },
        { t: "Fold boundary: key 153213 → 116", c: false, p: 370,
          e: "Incorrect. Parts 15 | 32 | 13 → reverse outer parts: 51 + 32 + 31 = 114." },
        { t: "Midsquare: key 126 → 58", c: false, p: 370,
          e: "Incorrect. 126² = 15876; digits 3 and 4 are 8 and 7 → 87." },
        { t: "Fold shift: key 4386 → 129", c: true, p: 370,
          e: "Correct. 43 + 86 = 129." }
      ]
    },
    {
      id: "F14-18",
      section: "14.4 Hashed Files",
      q: "A file has 40 records for a class, and students are identified by the last four digits of their ID number. On average, how many possible keys map to each address in the file?",
      options: [
        { t: "40", c: false, p: 362,
          e: "Incorrect. 40 is the number of addresses, not keys per address." },
        { t: "250", c: true, p: 362,
          e: "Correct. Four digits give 10 000 possible keys; 10 000 / 40 = 250 keys per address." },
        { t: "400", c: false, p: 362,
          e: "Incorrect. 10 000 / 40 = 250, not 400." },
        { t: "2500", c: false, p: 362,
          e: "Incorrect. That would be 100 000 / 40 (five-digit keys)." },
        { t: "10 000", c: false, p: 362,
          e: "Incorrect. 10 000 is the total population of four-digit keys, not keys per address." }
      ]
    },
    {
      id: "F14-19",
      section: "14.4 Hashed Files",
      q: "Which of the following statements about collisions in hashed files are true?",
      options: [
        { t: "Synonyms are the set of keys that hash to the same address.", c: true, p: 362,
          e: "Correct. This is the book's definition of synonyms." },
        { t: "The address produced by the hashing algorithm is called the home address.", c: true, p: 362,
          e: "Correct." },
        { t: "The part of the file that contains all the home addresses is called the prime area.", c: true, p: 362,
          e: "Correct." },
        { t: "A collision occurs when the hashing algorithm produces an address for an insertion key but that address is already occupied.", c: true, p: 362,
          e: "Correct. This is the definition of a collision." },
        { t: "Generally, the population of possible keys is greater than the number of records in the file.", c: true, p: 362,
          e: "Correct. That is why several keys share each address and collisions become possible." }
      ]
    },
    {
      id: "F14-20",
      section: "14.4 Hashed Files",
      q: "A hashed file uses address = key mod 19 + 1. Which of the following keys are synonyms of key 57?",
      options: [
        { t: "95", c: true, p: 362,
          e: "Correct. 57 = 19 × 3 → address 1; 95 = 19 × 5 → address 1." },
        { t: "76", c: true, p: 362,
          e: "Correct. 76 = 19 × 4 → address 1, the same as 57." },
        { t: "134", c: false, p: 362,
          e: "Incorrect. 134 = 19 × 7 + 1 → address 2." },
        { t: "58", c: false, p: 362,
          e: "Incorrect. 58 = 19 × 3 + 1 → address 2." },
        { t: "40", c: false, p: 362,
          e: "Incorrect. 40 = 19 × 2 + 2 → address 3." }
      ]
    },
    {
      id: "F14-21",
      section: "14.4 Hashed Files",
      q: "Which of the following is/are **NOT** collision resolution methods?",
      options: [
        { t: "Open addressing", c: false, p: 362,
          e: "Not selected: open addressing is a collision resolution method (resolves within the prime area)." },
        { t: "Linked list resolution", c: false, p: 363,
          e: "Not selected: it is a collision resolution method using pointers to an overflow area." },
        { t: "Bucket hashing", c: false, p: 363,
          e: "Not selected: hashing to buckets that hold several records is a collision resolution method." },
        { t: "Digit extraction", c: true, p: 361,
          e: "This is the answer: digit extraction is a hashing method (key → address), not a collision resolution method." },
        { t: "Midsquare", c: true, p: 361,
          e: "This is the answer: midsquare is a hashing method, not a collision resolution method." }
      ]
    },
    {
      id: "F14-22",
      section: "14.4 Hashed Files",
      q: "Which of the following statements about collision resolution are true?",
      options: [
        { t: "Open addressing resolves collisions within the prime area.", c: true, p: 362,
          e: "Correct. The prime area is searched for an unoccupied address, e.g., home address + 1." },
        { t: "With open addressing, each collision resolution increases the probability of future collisions.", c: true, p: 363,
          e: "Correct. This is the major disadvantage of open addressing." },
        { t: "In linked list resolution, the record in the home address contains a pointer to the colliding record in an overflow area.", c: true, p: 363,
          e: "Correct (Figure 14.12)." },
        { t: "In bucket hashing, a bucket can hold more than one record, but many locations may be wasted.", c: true, p: 363,
          e: "Correct. Wasted unoccupied locations are its disadvantage." },
        { t: "Any hashing method can be used with any collision resolution method.", c: true, p: 362,
          e: "Correct. The collision resolution methods are independent of the hashing algorithm." }
      ]
    },
    {
      id: "F14-23",
      section: "14.4 Hashed Files",
      q: "A hashed file with addresses 1–13 uses address = key mod 13 + 1 and open addressing (if the home address is occupied, try the next address, then the next, ...). The keys below are inserted in the order shown into an empty file. Which of the following statements are true?",
      code: "Insertion order: 27, 40, 53, 18, 66, 31",
      options: [
        { t: "27 is stored at address 2.", c: true, p: 362,
          e: "Correct. 27 mod 13 = 1 → home address 2, which is empty." },
        { t: "40 is stored at address 3.", c: true, p: 362,
          e: "Correct. 40 mod 13 = 1 → home 2 is occupied by 27, so 40 goes to 3." },
        { t: "66 is stored at address 3.", c: false, p: 362,
          e: "Incorrect. 66 mod 13 = 1 → home 2; addresses 2 (27), 3 (40), 4 (53) are occupied, so 66 goes to 5." },
        { t: "18 is stored at address 6.", c: true, p: 362,
          e: "Correct. 18 mod 13 = 5 → home address 6, which is empty when 18 is inserted." },
        { t: "31 is stored at address 7.", c: true, p: 362,
          e: "Correct. 31 mod 13 = 5 → home 6 is occupied by 18, so 31 goes to 7." }
      ]
    },
    {
      id: "F14-24",
      section: "14.4 Hashed Files",
      q: "Which of the following hashing methods guarantee(s) that no collisions occur?",
      options: [
        { t: "Direct hashing", c: true, p: 360,
          e: "Correct. With the key used directly as the address, there are no synonyms or collisions." },
        { t: "Modulo division hashing", c: false, p: 362,
          e: "Incorrect. Many keys share the same remainder, so collisions can occur." },
        { t: "Digit extraction hashing", c: false, p: 362,
          e: "Incorrect. Different keys can have the same extracted digits; only the direct method is one-to-one." },
        { t: "Midsquare hashing", c: false, p: 370,
          e: "Incorrect. Different keys can produce the same middle digits of their squares." },
        { t: "None of the above", c: false, p: 360,
          e: "Incorrect. Direct hashing does guarantee no collisions." }
      ]
    },
    // ---------------- 14.5 Directories ----------------
    {
      id: "F14-25",
      section: "14.5 Directories",
      q: "Which of the following statements about directories are true?",
      options: [
        { t: "In most operating systems a directory is a special type of file that holds information about other files.", c: true, p: 364,
          e: "Correct." },
        { t: "A directory may record who has access to each file and when it was created, accessed or modified.", c: true, p: 364,
          e: "Correct. Besides locating files, a directory can hold such information." },
        { t: "Directories are usually organized like the tree ADT.", c: true, p: 364,
          e: "Correct. Directories in most operating systems form a tree." },
        { t: "Every directory except the root directory has a parent.", c: true, p: 364,
          e: "Correct. The root is the only directory without a parent." },
        { t: "A directory contained in another directory is called a subdirectory.", c: true, p: 364,
          e: "Correct." }
      ]
    },
    {
      id: "F14-26",
      section: "14.5 Directories",
      q: "Which of the following statements about special directories in UNIX are true?",
      options: [
        { t: "The root directory is typed as a single slash (/) in directory commands.", c: true, p: 365,
          e: "Correct." },
        { t: "Any user can change the root directory.", c: false, p: 365,
          e: "Incorrect. The root directory belongs to the system administrator and can be changed only by the administrator." },
        { t: "When a user first logs in, the working directory is the user's home directory.", c: true, p: 365,
          e: "Correct." },
        { t: "The parent directory is the directory immediately above the working directory.", c: true, p: 365,
          e: "Correct." },
        { t: "Each user has a home directory.", c: true, p: 365,
          e: "Correct. It is the beginning of the user's personal directory structure." }
      ]
    },
    {
      id: "F14-27",
      section: "14.5 Directories",
      q: "In the UNIX directory tree below, the working directory is /home/amy. Which of the following pathnames refer to **ben's** file hw1.c?",
      code: "/\n├── bin\n├── etc\n└── home\n    ├── amy\n    │   ├── notes.txt\n    │   └── hw\n    │       └── hw1.c\n    └── ben\n        └── hw\n            └── hw1.c",
      options: [
        { t: "/home/ben/hw/hw1.c", c: true, p: 365,
          e: "Correct. This absolute pathname lists every directory from the root (/) to the file." },
        { t: "../ben/hw/hw1.c", c: true, p: 365,
          e: "Correct. \"..\" denotes the parent directory (/home) in UNIX (notation not in the textbook), so this relative path reaches /home/ben/hw/hw1.c." },
        { t: "hw/hw1.c", c: false, p: 365,
          e: "Incorrect. Relative to /home/amy this is /home/amy/hw/hw1.c — amy's file with the same name." },
        { t: "ben/hw/hw1.c", c: false, p: 365,
          e: "Incorrect. Relative to /home/amy this means /home/amy/ben/hw/hw1.c, which does not exist." },
        { t: "/ben/hw/hw1.c", c: false, p: 365,
          e: "Incorrect. An absolute path starts at the root, and there is no directory ben directly under /." }
      ]
    },
    {
      id: "F14-28",
      section: "14.5 Directories",
      q: "Which of the following statements about pathnames are true?",
      options: [
        { t: "An absolute pathname specifies the path from the root directory to the file.", c: true, p: 365,
          e: "Correct." },
        { t: "A relative pathname is the path relative to the working directory.", c: true, p: 365,
          e: "Correct. It is usually shorter than the absolute pathname." },
        { t: "Files in different directories may have the same filename.", c: true, p: 365,
          e: "Correct. That is why a filename alone cannot uniquely identify a file." },
        { t: "In an absolute pathname, directory names are separated by a slash (/).", c: true, p: 365,
          e: "Correct." },
        { t: "If the working directory is /usr/staff, joan/file3 and /usr/staff/joan/file3 name the same file.", c: true, p: 366,
          e: "Correct. This is the book's example of a relative and an absolute pathname for the same file." }
      ]
    },
    // ---------------- 14.6 Text versus Binary ----------------
    {
      id: "F14-29",
      section: "14.6 Text versus Binary",
      q: "Which of the following statements about text and binary files is/are **NOT** true?",
      options: [
        { t: "A text file is a file of characters.", c: false, p: 366,
          e: "True statement, so not selected." },
        { t: "To store an integer in a text file, it must first be converted to its character form.", c: false, p: 366,
          e: "True statement, so not selected: a text file cannot contain integers in their internal memory format." },
        { t: "File streams for keyboards, monitors and printers use character data.", c: false, p: 366,
          e: "True statement, so not selected." },
        { t: "In a binary file, a numeric data item may occupy two or more bytes.", c: false, p: 366,
          e: "True statement, so not selected: e.g., two bytes may be interpreted as one integer." },
        { t: "A binary file can contain any structured data, including another file.", c: true, p: 366,
          e: "This is the answer (NOT true): binary file data can be any structured data except a file." }
      ]
    },
    {
      id: "F14-30",
      section: "14.6 Text versus Binary",
      q: "A file contains the two bytes shown below. Assume ASCII for text and a 2-byte unsigned integer for binary data. Which of the following statements are true?",
      code: "01000011 01000100",
      options: [
        { t: "Interpreted as a text file, the bytes are the two characters C and D.", c: true, p: 366,
          e: "Correct. 01000011 = 67 = 'C' and 01000100 = 68 = 'D' in ASCII." },
        { t: "Interpreted as a binary file, the bytes are the integer 17220.", c: true, p: 366,
          e: "Correct. 0100001101000100₂ = 0x4344 = 67 × 256 + 68 = 17220." },
        { t: "Interpreted as a binary file, the bytes are the integer 16706.", c: false, p: 366,
          e: "Incorrect. 16706 is 01000001 01000010 (the book's \"AB\" example); here the value is 17220." },
        { t: "Interpreted as a text file, the two bytes form a single character.", c: false, p: 366,
          e: "Incorrect. In a text file each byte is one character." },
        { t: "Whether the bytes are text or a number depends on how the application program interprets them.", c: true, p: 366,
          e: "Correct. A stored file is just a sequence of bits; the program decides whether it is text or binary (Figure 14.15)." }
      ]
    }
  ]
});
