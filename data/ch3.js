/*
 * Chapter 3 — Operating Systems
 */
QuizBank.register({
  id: "ch3",
  title: "Chapter 3 — Operating Systems",
  pdfOffset: 162,
  questions: [
    // ---------------- 3.1 The History of Operating Systems ----------------
    {
      id: "3-01",
      section: "3.1 The History of Operating Systems",
      q: "Which of the following statements about batch processing are true?",
      options: [
        { t: "Jobs residing in mass storage wait for execution in a job queue.", c: true, p: 165,
          e: "Correct. In batch processing systems, jobs wait in a job queue (Figure 3.1)." },
        { t: "The user can interact with the job while it is being executed.", c: false, p: 165,
          e: "Incorrect. Batch processing executes jobs without further interaction with the user; this lack of interaction is its major drawback." },
        { t: "Real job queues always follow a strict FIFO order.", c: false, p: 165,
          e: "Incorrect. Most job queues do not rigorously follow FIFO because operating systems consider job priorities; a job can be bumped by a higher-priority job." },
        { t: "A job control language (JCL) was used to encode the steps needed to prepare the machine for a job.", c: true, p: 165,
          e: "Correct. JCL-encoded instructions were stored with the job and printed for the computer operator to follow." },
        { t: "Batch processing is well suited to word processing, where documents are written and rewritten dynamically.", c: false, p: 165,
          e: "Incorrect. Word processing needs interaction during execution; batch processing suits jobs like payroll where data and decisions are fixed in advance." }
      ]
    },
    {
      id: "3-02",
      section: "3.1 The History of Operating Systems",
      q: "Items R, S, T are placed in an initially empty queue in that order. One item is removed, then X is inserted. One item is removed, then Y and Z are inserted, and finally the queue is emptied one item at a time. Which of the following are true?",
      options: [
        { t: "The first item removed is R.", c: true, p: 165,
          e: "Correct. A queue is FIFO, so the oldest item R leaves first. Full removal order: R, S, T, X, Y, Z." },
        { t: "The second item removed is T.", c: false, p: 165,
          e: "Incorrect. After R leaves and X is inserted, the queue is S, T, X, so S is removed second." },
        { t: "The fourth item removed is X.", c: true, p: 165,
          e: "Correct. Removal order is R, S, T, X, Y, Z; X is fourth." },
        { t: "Y is removed before X.", c: false, p: 165,
          e: "Incorrect. X entered the queue before Y, so in FIFO order X leaves first." },
        { t: "The last item removed is Z.", c: true, p: 165,
          e: "Correct. Z was the last item inserted, so it is the last one removed." }
      ]
    },
    {
      id: "3-03",
      section: "3.1 The History of Operating Systems",
      q: "Which of the following activities require real-time processing?",
      options: [
        { t: "Printing mailing labels", c: false, p: 166,
          e: "Incorrect. Like payroll, label printing can be scheduled to fit the computer's timetable; no external deadline must be met." },
        { t: "Playing a computer game", c: true, p: 166,
          e: "Correct. The computer must respond in accordance with deadlines in its external environment (the player's actions)." },
        { t: "Displaying numbers on a smartphone screen as they are dialed", c: true, p: 166,
          e: "Correct. Each digit must appear promptly as it is pressed, i.e., under a real-world deadline." },
        { t: "Running a program that predicts next year's economy", c: false, p: 166,
          e: "Incorrect. A long-running prediction has no external real-time deadline; it can run on the computer's schedule." },
        { t: "Processing a company's monthly payroll", c: false, p: 165,
          e: "Incorrect. The text gives payroll as an example where all data and decisions are set in advance, so it can be batch processed." }
      ]
    },
    {
      id: "3-04",
      section: "3.1 The History of Operating Systems",
      q: "Which of the following statements about time-sharing, multiprogramming and multitasking are true?",
      options: [
        { t: "Multiprogramming divides time into intervals and restricts each job to one interval at a time.", c: true, p: 166,
          e: "Correct. At the end of each interval the current job is set aside and another runs in the next interval." },
        { t: "By rapidly shuffling jobs back and forth, multiprogramming creates the illusion of several jobs executing simultaneously.", c: true, p: 166,
          e: "Correct. This is exactly how multiprogramming implements time-sharing." },
        { t: "Time-sharing refers to multiple users sharing access to a common computer.", c: true, p: 167,
          e: "Correct. This is the textbook's distinction: time-sharing = many users." },
        { t: "Multitasking refers to one user executing numerous tasks simultaneously.", c: true, p: 167,
          e: "Correct. Multiprogramming used in a single-user system is usually called multitasking." },
        { t: "Today, multiprogramming techniques are used in single-user as well as multiuser systems.", c: true, p: 167,
          e: "Correct. The text states this explicitly; in single-user systems the result is called multitasking." }
      ]
    },
    {
      id: "3-05",
      section: "3.1 The History of Operating Systems",
      q: "In a multiprocessor operating system, dynamically allocating tasks to the various processors so that all processors are used efficiently is called:",
      options: [
        { t: "Load balancing", c: true, p: 167,
          e: "Correct. This is the textbook definition of load balancing." },
        { t: "Scaling", c: false, p: 167,
          e: "Incorrect. Scaling means breaking tasks into a number of subtasks compatible with the number of processors available." },
        { t: "Spooling", c: false, p: 184,
          e: "Incorrect. Spooling holds data for output at a later, more convenient time (e.g., printing)." },
        { t: "Paging", c: false, p: 174,
          e: "Incorrect. Paging moves pages between main memory and mass storage to create virtual memory." },
        { t: "Thrashing", c: false, p: 174,
          e: "Incorrect (not in the textbook). Thrashing is excessive paging activity that degrades performance." }
      ]
    },

    // ---------------- 3.2 Operating System Architecture ----------------
    {
      id: "3-06",
      section: "3.2 Operating System Architecture",
      q: "According to the textbook's classification, which of the following are examples of utility software (part of system software)?",
      options: [
        { t: "Software to compress and decompress data", c: true, p: 170,
          e: "Correct. Listed as an instance of utility software that extends the capabilities of the OS." },
        { t: "Software to format a disk", c: true, p: 170,
          e: "Correct. Formatting a disk or copying a file to a flash drive is often provided by a utility program, not the OS itself." },
        { t: "A spreadsheet program", c: false, p: 170,
          e: "Incorrect. Spreadsheets are application software: they perform tasks particular to the machine's utilization." },
        { t: "Software for handling network communication", c: true, p: 170,
          e: "Correct. Network communication software is given as utility software; once application software, it became a fundamental tool." },
        { t: "A desktop publishing system", c: false, p: 170,
          e: "Incorrect. Desktop publishing is listed as application software." }
      ]
    },
    {
      id: "3-07",
      section: "3.2 Operating System Architecture",
      q: "Which of the following is **NOT** a component of an operating system's kernel as described in the textbook?",
      options: [
        { t: "File manager", c: false, p: 172,
          e: "It IS a kernel component (coordinates use of mass storage), so it is not the answer." },
        { t: "Device drivers", c: false, p: 173,
          e: "They ARE kernel components (communicate with controllers of peripheral devices), so not the answer." },
        { t: "Memory manager", c: false, p: 173,
          e: "It IS a kernel component (coordinates use of main memory), so not the answer." },
        { t: "Scheduler and dispatcher", c: false, p: 174,
          e: "They ARE kernel components (process administration), so not the answer." },
        { t: "Window manager", c: true, p: 171,
          e: "Correct answer (NOT a kernel component). The window manager is part of the GUI shell, i.e., the user interface, not the kernel." }
      ]
    },
    {
      id: "3-08",
      section: "3.2 Operating System Architecture",
      q: "Which of the following statements about the operating system's user interface are true?",
      options: [
        { t: "Older user interfaces, called shells, communicate with users through textual messages using a keyboard and monitor.", c: true, p: 171,
          e: "Correct. This is the textbook's description of shells." },
        { t: "The Bourne shell, the C shell and the Korn shell are shells available to UNIX users.", c: true, p: 171,
          e: "Correct. UNIX users can select among these shells." },
        { t: "X11 is a GUI that UNIX users may choose.", c: true, p: 171,
          e: "Correct. X11 is listed as a GUI choice for UNIX." },
        { t: "When a mouse button is clicked, the window manager computes the mouse's location and notifies the appropriate application.", c: true, p: 172,
          e: "Correct. The window manager also allocates windows and tracks which application owns each window." },
        { t: "KDE and Gnome are popular window manager choices for Linux users.", c: true, p: 172,
          e: "Correct. Window managers determine the 'style' of a GUI; KDE and Gnome are named as Linux choices." }
      ]
    },
    {
      id: "3-09",
      section: "3.2 Operating System Architecture",
      q: "Which of the following statements about the file manager are true?",
      options: [
        { t: "Records about the files are kept on the same storage medium that contains those files.", c: true, p: 172,
          e: "Correct. So each time the medium is placed on-line, the file manager can retrieve the records and know what is stored there." },
        { t: "In the path animals/prehistoric/dinosaurs, dinosaurs is a sub-subdirectory of animals.", c: true, p: 173,
          e: "Correct. The path starts at animals, passes through its subdirectory prehistoric, and ends at the sub-subdirectory dinosaurs." },
        { t: "Other software units may access a file directly without involving the file manager.", c: false, p: 173,
          e: "Incorrect. Any access to a file is at the discretion of the file manager, starting with a request to open the file." },
        { t: "Windows writes directory paths with forward slashes, e.g., animals/prehistoric/dinosaurs.", c: false, p: 173,
          e: "Incorrect. For Windows the slashes are reversed: animals\\prehistoric\\dinosaurs." },
        { t: "The file manager allocates time slices to processes.", c: false, p: 180,
          e: "Incorrect. The dispatcher allocates time slices; the file manager allocates access to files and mass storage space." }
      ]
    },
    {
      id: "3-10",
      section: "3.2 Operating System Architecture",
      q: "Which of the following statements about device drivers are **NOT** true?",
      options: [
        { t: "Each device driver is uniquely designed for its particular type of device.", c: false, p: 173,
          e: "This statement is true, so it is not selected." },
        { t: "A device driver translates generic requests into the technical steps required by its device.", c: false, p: 173,
          e: "This statement is true, so it is not selected." },
        { t: "Device drivers are part of the operating system's user interface.", c: true, p: 173,
          e: "NOT true, so it is selected. Device drivers are a component of the kernel." },
        { t: "To print a file, other software components must decode the particular printer's status word themselves.", c: true, p: 173,
          e: "NOT true, so it is selected. The printer's driver handles its status word and handshaking, so other components need not deal with those details." },
        { t: "A generic operating system can be customized for particular peripherals by installing the appropriate device drivers.", c: false, p: 173,
          e: "This statement is true, so it is not selected." }
      ]
    },
    {
      id: "3-11",
      section: "3.2 Operating System Architecture",
      q: "A computer has 4 GB of main memory, but 8 GB is required. The memory manager creates an 8 GB virtual memory using paging with 4 KB pages. Which of the following are true?",
      options: [
        { t: "The memory manager reserves 4 GB of space on mass storage (disk) for the extra pages.", c: true, p: 174,
          e: "Correct. This is the textbook's own example: 4 GB of disk space holds the bit patterns that do not fit in the 4 GB of main memory." },
        { t: "The virtual memory consists of 2^21 = 2,097,152 pages.", c: true, p: 174,
          e: "Correct. 8 GB / 4 KB = 2^33 / 2^12 = 2^21 = 2,097,152 pages." },
        { t: "At most 2^20 pages can be in main memory at the same time (ignoring space used by the OS).", c: true, p: 174,
          e: "Correct. 4 GB / 4 KB = 2^32 / 2^12 = 2^20 = 1,048,576 page frames." },
        { t: "A virtual byte address needs 32 bits.", c: false, p: 174,
          e: "Incorrect. 8 GB = 2^33 bytes, so 33 bits are needed (32 bits only address 4 GB)." },
        { t: "The offset of a byte within one page needs 12 bits.", c: true, p: 174,
          e: "Correct. A page is 4 KB = 2^12 bytes, so 12 bits select a byte within a page (address split itself is not in the textbook)." }
      ]
    },
    {
      id: "3-12",
      section: "3.2 Operating System Architecture",
      q: "A computer has 512 MiB of main memory. The operating system creates a virtual memory twice that size using pages of 2 KiB. How many pages are required?",
      options: [
        { t: "262,144", c: false, p: 174,
          e: "Incorrect. This is 2^18 = 512 MiB / 2 KiB, i.e., you forgot to double the memory." },
        { t: "524,288", c: true, p: 174,
          e: "Correct. Virtual memory = 2 × 512 MiB = 1 GiB = 2^30 bytes; 2^30 / 2^11 = 2^19 = 524,288 pages (Review Problem 14)." },
        { t: "1,048,576", c: false, p: 174,
          e: "Incorrect. This is 2^20, which would correspond to 1 KiB pages." },
        { t: "1,024", c: false, p: 174,
          e: "Incorrect. 2^10 is far too few; 1,024 pages of 2 KiB is only 2 MiB." },
        { t: "None of the above", c: false, p: 174,
          e: "Incorrect. 524,288 is listed and is correct." }
      ]
    },
    {
      id: "3-13",
      section: "3.2 Operating System Architecture",
      q: "Which of the following statements about booting (bootstrapping) are true?",
      options: [
        { t: "Each time the CPU is turned on, its program counter starts with a particular predetermined address.", c: true, p: 175,
          e: "Correct. The CPU expects to find the beginning of its initial program at that location." },
        { t: "The boot loader is permanently stored in the machine's ROM.", c: true, p: 175,
          e: "Correct. Because ROM is nonvolatile, the boot loader is present when the machine is turned on." },
        { t: "The boot loader is kept in volatile main memory and survives power-off.", c: false, p: 175,
          e: "Incorrect. Volatile memory loses its contents when power is off; that is exactly why the boot loader must be in ROM." },
        { t: "After copying the operating system into main memory, the boot loader directs the CPU to execute a jump instruction to it.", c: true, p: 176,
          e: "Correct. At that point the operating system takes over control of the machine." },
        { t: "General-purpose desktop computers normally keep the entire operating system in ROM.", c: false, p: 176,
          e: "Incorrect. Devoting large blocks of memory to nonvolatile storage is inefficient and OSs are updated often, so mass storage is used; full ROM storage is feasible only for small embedded systems." }
      ]
    },
    {
      id: "3-14",
      section: "3.2 Operating System Architecture",
      q: "Which of the following statements about ROM and firmware are true?",
      options: [
        { t: "Most ROM in today's PCs is built with flash memory, so it is not strictly read-only.", c: true, p: 175,
          e: "Correct. Flash-based ROM can be altered under special circumstances." },
        { t: "The term firmware describes the middle ground between hardware and software.", c: true, p: 174,
          e: "Correct. Firmware is not etched into silicon like hardware, yet not as easily changed as software in mass storage." },
        { t: "BIOS and EFI are examples of firmware systems.", c: true, p: 174,
          e: "Correct. BIOS, EFI, Open Firmware and CFE are listed as widely used firmware systems." },
        { t: "Firmware routines can be used by the boot loader to perform I/O before the operating system is functional.", c: true, p: 174,
          e: "Correct. E.g., to communicate with the user before booting begins and to report errors during booting." },
        { t: "Updating an operating system or boot loader stored in ROM is called a firmware update.", c: true, p: 176,
          e: "Correct. This is the textbook's definition of a firmware update." }
      ]
    },
    {
      id: "3-15",
      section: "3.2 Operating System Architecture",
      q: "In a multiprogramming system, which kernel component controls the allocation of time slices to the activities that have been scheduled?",
      options: [
        { t: "Scheduler", c: false, p: 174,
          e: "Incorrect. The scheduler determines which activities are considered for execution (adds/removes processes in the process table)." },
        { t: "Dispatcher", c: true, p: 174,
          e: "Correct. The dispatcher controls the allocation of time to activities, awarding time slices (see also p.178)." },
        { t: "Memory manager", c: false, p: 173,
          e: "Incorrect. The memory manager coordinates the use of main memory." },
        { t: "File manager", c: false, p: 172,
          e: "Incorrect. The file manager coordinates the use of mass storage." },
        { t: "Boot loader", c: false, p: 175,
          e: "Incorrect. The boot loader is a ROM program that loads the OS at power-on; it is not part of the kernel." }
      ]
    },

    // ---------------- 3.3 Coordinating the Machine's Activities ----------------
    {
      id: "3-16",
      section: "3.3 Coordinating the Machine's Activities",
      q: "Which of the following statements about programs and processes are true?",
      options: [
        { t: "A program is a static set of directions, whereas a process is a dynamic activity.", c: true, p: 177,
          e: "Correct. Like sheet music (program) versus a musician performing it (process)." },
        { t: "The process state includes the current value of the program counter.", c: true, p: 177,
          e: "Correct. The program counter gives the current position in the program being executed." },
        { t: "The process state includes the values in other CPU registers and the associated memory cells.", c: true, p: 177,
          e: "Correct. The process state is roughly a snapshot of the machine at a particular time." },
        { t: "A process has the same process state throughout its whole execution.", c: false, p: 177,
          e: "Incorrect. At different times during a process, different snapshots (process states) are observed." },
        { t: "A process is the activity of executing a program under the control of the operating system.", c: true, p: 177,
          e: "Correct. This is the textbook's definition of a process." }
      ]
    },
    {
      id: "3-17",
      section: "3.3 Coordinating the Machine's Activities",
      q: "Which of the following statements about the process table and process states are true?",
      options: [
        { t: "Each time the execution of a program is requested, the scheduler creates a new entry in the process table.", c: true, p: 177,
          e: "Correct. The scheduler maintains the process table to keep track of all processes." },
        { t: "A process-table entry contains information such as the process's memory area, its priority, and whether it is ready or waiting.", c: true, p: 178,
          e: "Correct. The memory area is obtained from the memory manager." },
        { t: "The process table is maintained by the dispatcher in mass storage.", c: false, p: 177,
          e: "Incorrect. The scheduler maintains it as a block of information in main memory." },
        { t: "A process waiting for a mass storage operation to complete is in the ready state.", c: false, p: 178,
          e: "Incorrect. Its progress is delayed until an external event occurs, so it is waiting." },
        { t: "A process waiting for a key to be pressed at the keyboard is in the waiting state.", c: true, p: 178,
          e: "Correct. Pressing a key is an external event the process must wait for." }
      ]
    },
    {
      id: "3-18",
      section: "3.3 Coordinating the Machine's Activities",
      q: "When the CPU receives an interrupt signal (e.g., the end of a time slice), which of the following happen?",
      options: [
        { t: "The CPU completes its current machine cycle.", c: true, p: 178,
          e: "Correct. The CPU always finishes the current cycle/instruction before responding to the interrupt." },
        { t: "The CPU saves its position in the current process and begins executing an interrupt handler.", c: true, p: 178,
          e: "Correct. The interrupt handler is stored at a predetermined location in main memory." },
        { t: "The CPU aborts the current instruction in the middle of its execution.", c: false, p: 182,
          e: "Incorrect. The CPU always completes an instruction before recognizing an interrupt (which is why test-and-set works)." },
        { t: "The interrupt handler for the time-slice timer is part of the scheduler.", c: false, p: 178,
          e: "Incorrect. That interrupt handler is part of the dispatcher." },
        { t: "The interrupted process will later restart from the beginning of its program.", c: false, p: 179,
          e: "Incorrect. Its saved state (program counter, registers, memory cells) is restored so it continues where it left off." }
      ]
    },
    {
      id: "3-19",
      section: "3.3 Coordinating the Machine's Activities",
      q: "Which of the following statements about interrupts and multiprogramming are true?",
      options: [
        { t: "The highest-priority interrupt is usually associated with a power failure.", c: true, p: 179,
          e: "Correct. Its routine performs housekeeping chores before the voltage drops below an operational level." },
        { t: "Clicking a mouse and pressing a key on the keyboard both generate interrupt signals.", c: true, p: 179,
          e: "Correct. Interrupts coordinate the computer's actions with its environment." },
        { t: "Multiprogramming lowers the overall efficiency of a machine because of process-switching overhead.", c: false, p: 179,
          e: "Incorrect. Although switching introduces overhead, multiprogramming increases overall efficiency because time spent waiting for I/O is given to other processes." },
        { t: "When a process issues an I/O request, the dispatcher stops giving it time slices until the scheduler marks it ready again.", c: true, p: 179,
          e: "Correct. The scheduler marks it waiting; after the I/O completes it is marked ready and competes for time slices again." },
        { t: "The procedure of changing from one process to another is called a process switch or context switch.", c: true, p: 178,
          e: "Correct. Both names are given in the textbook." }
      ]
    },
    {
      id: "3-20",
      section: "3.3 Coordinating the Machine's Activities",
      q: "In a multiprogramming system each time slice is 50 milliseconds and each context switch takes at most 1 microsecond. Which of the following are true?",
      options: [
        { t: "The machine can service about 20 processes (time slices) per second.", c: true, p: 178,
          e: "Correct. 1 s / (50 ms + 1 µs) = 1,000,000 µs / 50,001 µs ≈ 19.9996 ≈ 20." },
        { t: "If every process uses its complete time slice, about 99.998% of the machine's time is spent performing processes.", c: true, p: 178,
          e: "Correct. 50,000 µs / 50,001 µs ≈ 0.99998." },
        { t: "If every process issues an I/O request after only 1 µs of its time slice, about 50% of the machine's time is spent performing processes.", c: true, p: 179,
          e: "Correct. Each cycle is 1 µs of work + 1 µs of switching, so 1/2 = 50%." },
        { t: "If every process uses its complete time slice, about 2% of the time is spent on context switches.", c: false, p: 178,
          e: "Incorrect. Overhead is 1 / 50,001 ≈ 0.002%, not 2%." },
        { t: "Context switches cost no time because the CPU saves process states in hardware.", c: false, p: 179,
          e: "Incorrect. CPU support simplifies the switch, but the text notes that shuffling processes still introduces overhead." }
      ]
    },
    {
      id: "3-21",
      section: "3.3 Coordinating the Machine's Activities",
      q: "A multiprogramming OS allocates time slices of 10 milliseconds, and the machine executes an average of five instructions per nanosecond. How many instructions can be executed in a single time slice?",
      options: [
        { t: "5,000,000", c: false, p: 178,
          e: "Incorrect. This would be a 1 ms slice." },
        { t: "50,000,000", c: true, p: 178,
          e: "Correct. 10 ms = 10 × 10^6 ns = 10^7 ns; 10^7 × 5 = 5 × 10^7 = 50,000,000 instructions (Review Problem 21)." },
        { t: "500,000,000", c: false, p: 178,
          e: "Incorrect. This would be a 100 ms slice." },
        { t: "2,000,000", c: false, p: 178,
          e: "Incorrect. This results from dividing 10^7 ns by 5 instead of multiplying." },
        { t: "None of the above", c: false, p: 178,
          e: "Incorrect. 50,000,000 is listed and is correct." }
      ]
    },
    {
      id: "3-22",
      section: "3.3 Coordinating the Machine's Activities",
      q: "A typist types 60 words per minute, where a word is 5 characters. A multiprogramming OS allocates 10 ms time slices (ignore switching time). Which of the following are true?",
      options: [
        { t: "The typist produces 300 characters per minute.", c: true, p: 178,
          e: "Correct. 60 words × 5 characters = 300 characters/minute." },
        { t: "The typist produces 5 characters per second.", c: true, p: 178,
          e: "Correct. 300 / 60 s = 5 characters per second." },
        { t: "About 200 ms pass between successive characters.", c: true, p: 178,
          e: "Correct. 1 s / 5 = 0.2 s = 200 ms." },
        { t: "20 time slices could be allocated between two typed characters.", c: true, p: 178,
          e: "Correct. 200 ms / 10 ms = 20 time slices (Review Problem 22)." },
        { t: "Only 2 time slices could be allocated between two typed characters.", c: false, p: 178,
          e: "Incorrect. 200 ms / 10 ms = 20, not 2." }
      ]
    },
    {
      id: "3-23",
      section: "3.3 Coordinating the Machine's Activities",
      q: "Processes A, B and C all arrive at time 0. Each needs 25 ms of CPU time and does no I/O. The dispatcher gives 10 ms time slices in the rotating order A, B, C, A, B, C, ... (ignore switching time). Which of the following are true?",
      options: [
        { t: "A finishes at time 65 ms.", c: true, p: 178,
          e: "Correct. A:0–10, B:10–20, C:20–30, A:30–40, B:40–50, C:50–60, A:60–65 (done), B:65–70, C:70–75." },
        { t: "B finishes at time 70 ms.", c: true, p: 178,
          e: "Correct. B's final 5 ms runs from 65 to 70 ms." },
        { t: "C finishes at time 75 ms.", c: true, p: 178,
          e: "Correct. C's final 5 ms runs from 70 to 75 ms." },
        { t: "A finishes at time 25 ms.", c: false, p: 178,
          e: "Incorrect. That would be true only without time-slicing (run to completion); A is preempted after each 10 ms slice." },
        { t: "A total of 9 time slices (including the final partial ones) are used.", c: true, p: 178,
          e: "Correct. Each process needs 10 + 10 + 5 ms = 3 slices; 3 × 3 = 9. (A process that finishes early does not use its whole slice.)" }
      ]
    },

    // ---------------- 3.4 Handling Competition Among Processes ----------------
    {
      id: "3-24",
      section: "3.4 Handling Competition Among Processes",
      q: "Consider controlling access to a single printer with a simple flag (clear = available, set = allocated). Which of the following statements are true?",
      options: [
        { t: "Testing and possibly setting the flag may require several machine instructions.", c: true, p: 181,
          e: "Correct. The flag must be retrieved from memory, examined in the CPU, and stored back." },
        { t: "A process may be interrupted after it finds the flag clear but before the flag is set.", c: true, p: 181,
          e: "Correct. This is the flaw of the simple flag system." },
        { t: "As a result, two processes may both be granted the printer at the same time.", c: true, p: 182,
          e: "Correct. The second process also sees a clear flag, so both end up using the printer." },
        { t: "One fix is to disable interrupts before testing the flag and re-enable them afterward.", c: true, p: 182,
          e: "Correct. With interrupts disabled, no other activity can interrupt the flag-testing routine." },
        { t: "Another fix is a test-and-set instruction, which retrieves the flag's value and sets it within a single machine instruction.", c: true, p: 182,
          e: "Correct. Since the CPU completes an instruction before recognizing an interrupt, the test and set cannot be split." }
      ]
    },
    {
      id: "3-25",
      section: "3.4 Handling Competition Among Processes",
      q: "Which of the following statements about semaphores, critical regions and mutual exclusion are true?",
      options: [
        { t: "A critical region is a sequence of instructions that should be executed by only one process at a time.", c: true, p: 182,
          e: "Correct. It corresponds to a section of railroad track that can hold only one train." },
        { t: "Mutual exclusion is the requirement that only one process at a time be allowed to execute a critical region.", c: true, p: 182,
          e: "Correct. A common way to obtain it is to guard the critical region with a semaphore." },
        { t: "To enter a critical region, a process must find the semaphore set and then clear it.", c: false, p: 182,
          e: "Incorrect. It is the reverse: the process must find the semaphore clear and then set it before entering." },
        { t: "Upon exiting the critical region, a process must set the semaphore.", c: false, p: 182,
          e: "Incorrect. On exit the process must clear the semaphore so another process can enter." },
        { t: "On a multi-core machine, disabling interrupts on all cores whenever one core enters a critical region is an efficient solution.", c: false, p: 184,
          e: "Incorrect. The text says this would be highly inefficient." }
      ]
    },
    {
      id: "3-26",
      section: "3.4 Handling Competition Among Processes",
      q: "Which of the following is/are **NOT** among the three conditions that the textbook says must all hold for deadlock to occur?",
      options: [
        { t: "There is competition for nonshareable resources.", c: false, p: 183,
          e: "This IS condition 1, so it is not selected." },
        { t: "Resources are requested on a partial basis.", c: false, p: 183,
          e: "This IS condition 2 (having received some resources, a process later requests more), so it is not selected." },
        { t: "Once a resource has been allocated, it cannot be forcibly retrieved.", c: false, p: 183,
          e: "This IS condition 3, so it is not selected." },
        { t: "Starvation", c: true, p: 193,
          e: "Selected: NOT a deadlock condition. Starvation means a waiting process is never given a time slice (Review Problem 40); it is a different problem." },
        { t: "Each process has a fixed priority", c: true, p: 183,
          e: "Selected: NOT a deadlock condition. Fixed priorities can cause starvation but are not one of the three deadlock conditions." }
      ]
    },
    {
      id: "3-27",
      section: "3.4 Handling Competition Among Processes",
      q: "Deadlock occurs on a single-lane bridge when two cars meet. Which of the following correctly match a proposed solution with the deadlock condition it removes?",
      options: [
        { t: "\"Do not let a car onto the bridge until the bridge is empty\" removes the condition that resources are requested on a partial basis.", c: true, p: 183,
          e: "Correct. A car is given the whole bridge when it enters instead of acquiring it piece by piece." },
        { t: "\"If cars meet, make one of them back up\" removes the condition that allocated resources cannot be forcibly retrieved.", c: true, p: 183,
          e: "Correct. Backing up forcibly takes the resource (bridge space) away from one car." },
        { t: "\"Add a second lane to the bridge\" removes the competition for nonshareable resources.", c: true, p: 183,
          e: "Correct. With two lanes the bridge becomes effectively shareable." },
        { t: "\"If cars meet, make one of them back up\" removes the competition for nonshareable resources.", c: false, p: 183,
          e: "Incorrect. The bridge is still nonshareable; what changes is that the resource can be forcibly retrieved (condition 3)." },
        { t: "\"Add a second lane to the bridge\" is a deadlock detection and correction scheme.", c: false, p: 184,
          e: "Incorrect. It attacks condition 1, so it is a deadlock avoidance scheme; detection and correction attacks condition 3." }
      ]
    },
    {
      id: "3-28",
      section: "3.4 Handling Competition Among Processes",
      q: "Which of the following statements about deadlock handling and spooling are true?",
      options: [
        { t: "Spooling is the technique of holding data for output at a later but more convenient time.", c: true, p: 184,
          e: "Correct. Print data is stored in mass storage and sent to the printer when it becomes available." },
        { t: "Spooling attacks the first deadlock condition by making a nonshareable resource appear shareable.", c: true, p: 184,
          e: "Correct. It creates the illusion of more than one printer." },
        { t: "Requiring each process to request all its resources at one time attacks the partial-basis condition.", c: true, p: 184,
          e: "Correct. This is a deadlock avoidance scheme aimed at condition 2." },
        { t: "Killing some processes to free space in a full process table is a deadlock detection and correction technique.", c: true, p: 184,
          e: "Correct. It forcibly retrieves resources (condition 3), which is how detection and correction schemes work." },
        { t: "Deadlock avoidance schemes work by attacking the third condition (no forcible retrieval).", c: false, p: 183,
          e: "Incorrect. Attacking the third condition is deadlock detection and correction; avoidance schemes attack the first two conditions." }
      ]
    },

    // ---------------- 3.5 Security ----------------
    {
      id: "3-29",
      section: "3.5 Security",
      q: "Which of the following statements about auditing software and sniffing software are true?",
      options: [
        { t: "Auditing software records and then analyzes the activities taking place within the computer system.", c: true, p: 186,
          e: "Correct. It helps the administrator detect destructive behavior." },
        { t: "Auditing software may expose a flood of login attempts using incorrect passwords.", c: true, p: 186,
          e: "Correct. This may indicate an unauthorized user trying to gain access." },
        { t: "Auditing software may flag a user who suddenly tries to run utility packages outside that user's privileges.", c: true, p: 187,
          e: "Correct. Activity not conforming to a user's past behavior may indicate an intruder." },
        { t: "Sniffing software records activities and later reports them to a would-be intruder.", c: true, p: 187,
          e: "Correct. Detecting sniffing software is one goal of auditing systems." },
        { t: "A program that simulates the operating system's login procedure to capture names and passwords is an example of sniffing software.", c: true, p: 187,
          e: "Correct. This is the textbook's old, well-known example." }
      ]
    },
    {
      id: "3-30",
      section: "3.5 Security",
      q: "Which of the following instructions should be privileged instructions (executable only in privileged mode)?",
      options: [
        { t: "An instruction that changes the contents of the memory limit registers", c: true, p: 189,
          e: "Correct. Given as a typical privileged instruction; otherwise a process could enlarge its own memory area." },
        { t: "An instruction that changes the current privilege mode of the CPU", c: true, p: 189,
          e: "Correct. Given as a typical privileged instruction." },
        { t: "An ADD instruction that adds two registers", c: false, p: 188,
          e: "Incorrect. Ordinary arithmetic cannot harm system security and is available in nonprivileged mode." },
        { t: "An instruction that alters the timer controlling the multiprogramming time slices", c: true, p: 189,
          e: "Correct. If a process could alter the timer, it could extend its time slice and dominate the machine." },
        { t: "A jump instruction to another location inside the process's own program", c: false, p: 188,
          e: "Incorrect. Branching within its own allotted area is normal program execution in nonprivileged mode." }
      ]
    },
    {
      id: "3-31",
      section: "3.5 Security",
      q: "Which of the following statements about privilege levels are **NOT** true?",
      options: [
        { t: "When first turned on, the CPU is in privileged mode.", c: false, p: 189,
          e: "True statement, so not selected. Thus all instructions are executable when the OS starts at the end of booting." },
        { t: "The OS switches the CPU to nonprivileged mode each time it lets a process start a time slice.", c: false, p: 189,
          e: "True statement, so not selected. It executes a 'change privilege mode' instruction." },
        { t: "Executing a privileged instruction in nonprivileged mode causes an interrupt that puts the CPU in privileged mode and transfers control to the OS.", c: false, p: 189,
          e: "True statement, so not selected." },
        { t: "In nonprivileged mode, the CPU can execute every instruction in its machine language.", c: true, p: 188,
          e: "NOT true, so selected. Only in privileged mode can all instructions be executed; in nonprivileged mode the list is limited." },
        { t: "Memory limit registers alone keep a process inside its area, even if the process is allowed to modify those registers.", c: true, p: 188,
          e: "NOT true, so selected. A process could simply raise its upper limit; privilege levels are needed to protect the registers." }
      ]
    },
    {
      id: "3-32",
      section: "3.5 Security",
      q: "A password is a string of nine characters drawn from the 26-letter English alphabet. If each possible password can be tested in one millisecond, which of the following are true?",
      options: [
        { t: "There are 26^9 ≈ 5.43 × 10^12 possible passwords.", c: true, p: 187,
          e: "Correct. 26^9 = 5,429,503,678,976." },
        { t: "There are 9^26 possible passwords.", c: false, p: 187,
          e: "Incorrect. 9 positions, each with 26 choices, gives 26^9, not 9^26." },
        { t: "Testing all passwords takes about 5.43 × 10^9 seconds.", c: true, p: 187,
          e: "Correct. 5.43 × 10^12 tests × 10^-3 s = 5.43 × 10^9 s." },
        { t: "Testing all passwords takes roughly 172 years.", c: true, p: 187,
          e: "Correct. 5.43 × 10^9 s / (3.15 × 10^7 s/year) ≈ 172 years (Review Problem 47)." },
        { t: "Testing all passwords takes about 63 days.", c: false, p: 187,
          e: "Incorrect. 63 days ≈ 5.4 × 10^6 s, a thousand times too short; the correct time is about 172 years." }
      ]
    }
  ]
});
