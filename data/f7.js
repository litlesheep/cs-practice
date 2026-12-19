/*
 * Foundations Ch 7 — Operating Systems
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "f7",
  title: "Foundations Ch 7 — Operating Systems",
  pdfOffset: 184,
  questions: [
    // ---------------- 7.1 Introduction ----------------
    {
      id: "F7-01",
      section: "7.1 Introduction",
      q: "Which of the following statements describe an operating system, according to the textbook?",
      options: [
        { t: "An interface between the computer hardware and the user (programs or humans)", c: true, p: 186,
          e: "Correct. This is the first of the common definitions the book gives." },
        { t: "A program (or set of programs) that facilitates the execution of other programs", c: true, p: 186,
          e: "Correct. The OS supports other programs, e.g. it loads them into memory for execution." },
        { t: "A general manager that supervises each component and mediates conflicts over resources", c: true, p: 186,
          e: "Correct. As a general manager, the OS checks that resources are used efficiently and resolves conflicts." },
        { t: "An application program that uses the hardware to solve users' problems", c: false, p: 186,
          e: "Incorrect. That describes application programs; the OS controls users' access to the hardware." },
        { t: "The physical equipment of a computer system", c: false, p: 186,
          e: "Incorrect. The physical equipment is hardware; the OS is software." }
      ]
    },
    {
      id: "F7-02",
      section: "7.1 Introduction",
      q: "Which of the following are the two major design goals of an operating system stated in the textbook?",
      options: [
        { t: "Efficient use of hardware", c: true, p: 186,
          e: "Correct. One of the two major design goals." },
        { t: "Easy use of resources", c: true, p: 186,
          e: "Correct. The other major design goal." },
        { t: "Guaranteed response within a fixed deadline", c: false, p: 188,
          e: "Incorrect. That is a requirement of real-time systems, not a general OS design goal." },
        { t: "Storing the entire operating system in ROM", c: false, p: 187,
          e: "Incorrect. The book says keeping the whole OS in ROM is inefficient; only the bootstrap program is in ROM." },
        { t: "Allowing only one user program in memory at a time", c: false, p: 189,
          e: "Incorrect. That is monoprogramming, an old and inefficient memory-management approach, not a design goal." }
      ]
    },
    {
      id: "F7-03",
      section: "7.1 Introduction",
      q: "Which of the following statements about the bootstrap process are true?",
      options: [
        { t: "Only a very small part of memory is ROM, holding the bootstrap program", c: true, p: 187,
          e: "Correct. Today's two-stage solution keeps just a small ROM section for the bootstrap program." },
        { t: "When the computer is turned on, the program counter is set to the first instruction of the bootstrap program", c: true, p: 187,
          e: "Correct. The CPU starts by executing the bootstrap program in ROM." },
        { t: "The bootstrap program loads the operating system (or the part needed to start up) from disk into RAM", c: true, p: 187,
          e: "Correct. Loading the OS into RAM is the bootstrap program's only responsibility." },
        { t: "Keeping the whole OS in ROM is inefficient because that ROM area could not be used by other programs", c: true, p: 187,
          e: "Correct. This is why the single-stage ROM solution was abandoned." },
        { t: "After loading the OS, the bootstrap program stays in control and schedules user processes", c: false, p: 187,
          e: "Incorrect. After loading, the PC is set to the first instruction of the OS in RAM and the OS runs; scheduling is done by the OS's process manager." }
      ]
    },
    {
      id: "F7-04",
      section: "7.1 Introduction",
      q: "Which of the following gives the correct order of events when a computer is turned on?",
      options: [
        { t: "Bootstrap program in ROM runs → OS is loaded from disk into RAM → PC is set to the OS in RAM and the OS runs", c: true, p: 187,
          e: "Correct. These are steps 1, 2, 3 of Figure 7.2." },
        { t: "OS is loaded from disk into RAM → bootstrap program runs → OS runs", c: false, p: 187,
          e: "Incorrect. Nothing can load the OS before the bootstrap program runs; loading the OS is the bootstrap program's job." },
        { t: "OS runs directly from ROM → OS loads the bootstrap program into RAM", c: false, p: 187,
          e: "Incorrect. The bootstrap program is in ROM and loads the OS, not the other way round." },
        { t: "PC is set to RAM address 0 → bootstrap program is copied from disk into ROM → OS runs", c: false, p: 187,
          e: "Incorrect. ROM is written by the manufacturer; the bootstrap program is already in ROM at power-on." },
        { t: "None of the above", c: false, p: 187,
          e: "Incorrect. The first option is the correct order." }
      ]
    },
    // ---------------- 7.2 Evolution ----------------
    {
      id: "F7-05",
      section: "7.2 Evolution",
      q: "Which of the following pairings of an operating-system type and its description are correct?",
      options: [
        { t: "Batch system — jobs on punched cards fed in by an operator; OS just passes resources from one job to the next", c: true, p: 187,
          e: "Correct. 1950s batch OSs for mainframes were very simple." },
        { t: "Time-sharing system — each job is allocated a portion of time to use a resource", c: true, p: 188,
          e: "Correct. Time sharing grew out of multiprogramming." },
        { t: "Personal system — single-user OS such as DOS", c: true, p: 188,
          e: "Correct. Single-user OSs were introduced with personal computers." },
        { t: "Parallel system — multiple CPUs on the same machine", c: true, p: 188,
          e: "Correct. Each CPU can serve a program or part of a program, so tasks run in parallel." },
        { t: "Distributed system — must finish each task within a specific time constraint", c: false, p: 188,
          e: "Incorrect. That describes a real-time system. A distributed system shares a job and resources among networked computers." }
      ]
    },
    {
      id: "F7-06",
      section: "7.2 Evolution",
      q: "Which of the following statements about multiprogramming and time-sharing systems are true?",
      options: [
        { t: "Multiprogramming holds several jobs in memory at the same time", c: true, p: 188,
          e: "Correct. A resource is assigned to a job that needs it when the resource is available." },
        { t: "While one program uses an I/O device, the CPU can be used by another program", c: true, p: 188,
          e: "Correct. This is the efficiency gain of multiprogramming." },
        { t: "With time sharing, each user has the impression that the whole system serves them exclusively", c: true, p: 188,
          e: "Correct. The computer is so much faster than a human that the sharing is hidden." },
        { t: "These systems required the OS to perform scheduling", c: true, p: 188,
          e: "Correct. The OS had to decide which program uses which resource, and when." },
        { t: "In this era the term \"process\" was coined, and users could interact directly with the system without an operator", c: true, p: 188,
          e: "Correct. Both changes appeared with time-sharing systems." }
      ]
    },
    {
      id: "F7-07",
      section: "7.2 Evolution",
      q: "The controller in a car's anti-lock braking system must react to wheel-sensor input within a few milliseconds. Which type of operating system does this application need?",
      options: [
        { t: "Batch system", c: false, p: 187,
          e: "Incorrect. Batch systems run submitted jobs one after another with no timing guarantees." },
        { t: "Time-sharing system", c: false, p: 188,
          e: "Incorrect. Time sharing gives users a fair share of resources, not a guaranteed deadline." },
        { t: "Distributed system", c: false, p: 188,
          e: "Incorrect. Distributed systems spread work over networked computers; the key need here is a deadline." },
        { t: "Real-time system", c: true, p: 188,
          e: "Correct. A real-time system must do a task within specific time constraints; the book cites the control system in an automobile as an embedded example." },
        { t: "Personal (single-user) system such as DOS", c: false, p: 188,
          e: "Incorrect. A general single-user OS does not guarantee time constraints." }
      ]
    },
    // ---------------- 7.3 Components ----------------
    {
      id: "F7-08",
      section: "7.3 Components",
      q: "Which of the following are components of a modern operating system shown in Figure 7.3?",
      options: [
        { t: "Memory manager", c: true, p: 189,
          e: "Correct. One of the four managers (duties) of a modern OS." },
        { t: "Process manager", c: true, p: 189,
          e: "Correct. One of the four managers." },
        { t: "Device manager", c: true, p: 189,
          e: "Correct. One of the four managers." },
        { t: "File manager", c: true, p: 189,
          e: "Correct. One of the four managers." },
        { t: "User interface (shell)", c: true, p: 189,
          e: "Correct. Besides the four managers, the OS has a user interface responsible for communication outside the OS." }
      ]
    },
    {
      id: "F7-09",
      section: "7.3.1 User Interface",
      q: "Which of the following statements about the user interface of an operating system are true?",
      options: [
        { t: "In UNIX, the user interface is called a shell", c: true, p: 189,
          e: "Correct. In other OSs it is called a window, denoting a menu-driven GUI." },
        { t: "It accepts requests from users (processes) and interprets them for the rest of the OS", c: true, p: 189,
          e: "Correct. This is the book's definition of the user interface." },
        { t: "It is the small program in ROM that loads the OS at power-on", c: false, p: 187,
          e: "Incorrect. That is the bootstrap program." },
        { t: "In UNIX, it is the kernel", c: false, p: 202,
          e: "Incorrect. The UNIX kernel holds memory, process, device and file management; the shell is a separate component." },
        { t: "It decides which free frame a page is loaded into", c: false, p: 192,
          e: "Incorrect. Allocating frames is memory management." }
      ]
    },
    {
      id: "F7-10",
      section: "7.3 Components",
      q: "Which of the following pairings of an OS task with the component responsible for it are correct?",
      options: [
        { t: "Loading a program's page into a free frame — memory manager", c: true, p: 192,
          e: "Correct. Paging and demand paging are memory-management techniques." },
        { t: "Moving a process from running to waiting when it requests I/O — process manager", c: true, p: 196,
          e: "Correct. The process manager's process scheduler makes this transition." },
        { t: "Keeping one queue for each of two fast printers — device manager", c: true, p: 200,
          e: "Correct. The device manager keeps a queue per I/O device or one queue for similar devices." },
        { t: "Checking whether a user may write to a file — file manager", c: true, p: 201,
          e: "Correct. The file manager controls access to files and the type of access." },
        { t: "Using FIFO for one I/O device and shortest-length-first for another — file manager", c: false, p: 200,
          e: "Incorrect. Controlling access policies for I/O devices is the device manager's job." }
      ]
    },
    // ---------------- 7.3.2 Memory Manager ----------------
    {
      id: "F7-11",
      section: "7.3.2 Memory Manager",
      q: "A computer with 128 MB of memory runs a monoprogramming OS whose memory-resident part needs 8 MB. Which of the following statements are true?",
      options: [
        { t: "The largest program that can run is 120 MB", c: true, p: 190,
          e: "Correct. 128 − 8 = 120 MB; in monoprogramming the whole program must fit in the remaining memory." },
        { t: "If the OS also reserves 16 MB for data, the largest program is 104 MB", c: true, p: 190,
          e: "Correct. 128 − 8 − 16 = 104 MB." },
        { t: "If the OS also reserves 16 MB for data, a 110 MB program can still run", c: false, p: 190,
          e: "Incorrect. 110 > 104 MB, and in monoprogramming a program that does not fit cannot be run." },
        { t: "The largest program that can run is 128 MB", c: false, p: 190,
          e: "Incorrect. Part of memory (8 MB) holds the operating system." },
        { t: "The largest program that can run is 112 MB", c: false, p: 190,
          e: "Incorrect. 112 = 128 − 16; the 8 MB OS part was ignored and the data area was subtracted instead. Correct value: 120 MB." }
      ]
    },
    {
      id: "F7-12",
      section: "7.3.2 Memory Manager",
      q: "In a monoprogramming system, programs on average need 15 µs of CPU time and 60 µs of I/O time. Which of the following statements are true?",
      options: [
        { t: "The CPU is idle 80% of the time", c: true, p: 190,
          e: "Correct. Idle = 60 / (15 + 60) = 60/75 = 80%." },
        { t: "The CPU is busy 20% of the time", c: true, p: 190,
          e: "Correct. Busy = 15/75 = 20%." },
        { t: "The CPU is idle 25% of the time", c: false, p: 190,
          e: "Incorrect. 25% = 15/60 is the CPU-to-I/O ratio, not the idle fraction." },
        { t: "The CPU is idle 75% of the time", c: false, p: 190,
          e: "Incorrect. 60/75 = 80%, not 75%." },
        { t: "The CPU cannot serve another program during the I/O because no other program is in memory", c: true, p: 190,
          e: "Correct. This is the main inefficiency of monoprogramming that multiprogramming removes." }
      ]
    },
    {
      id: "F7-13",
      section: "7.3.2 Memory Manager",
      q: "In the textbook's taxonomy of multiprogramming (Figure 7.6), which of the following techniques belong to the swapping category?",
      options: [
        { t: "Partitioning", c: false, p: 191,
          e: "Incorrect. Partitioning is nonswapping: the program stays in memory for the whole execution." },
        { t: "Paging", c: false, p: 191,
          e: "Incorrect. Simple paging is nonswapping: the whole program must be in memory." },
        { t: "Demand paging", c: true, p: 191,
          e: "Correct. Pages are loaded, executed and replaced, so the program is swapped between memory and disk." },
        { t: "Demand segmentation", c: true, p: 191,
          e: "Correct. Segments (modules) are loaded and replaced during execution." },
        { t: "Monoprogramming", c: false, p: 189,
          e: "Incorrect. Monoprogramming is not a multiprogramming technique at all." }
      ]
    },
    {
      id: "F7-14",
      section: "7.3.2 Memory Manager",
      q: "A multiprogramming OS uses partitioning. Its 80 MB of memory is divided into partitions of 8, 16, 24 and 32 MB. Programs needing 6, 15, 20 and 32 MB are loaded into the 8, 16, 24 and 32 MB partitions respectively. Which of the following are true?",
      options: [
        { t: "Total memory used by the programs is 73 MB", c: true, p: 191,
          e: "Correct. 6 + 15 + 20 + 32 = 73 MB." },
        { t: "Total memory wasted is 7 MB", c: true, p: 191,
          e: "Correct. Holes are 2 + 1 + 4 + 0 = 7 MB (= 80 − 73)." },
        { t: "8.75% of memory is wasted", c: true, p: 191,
          e: "Correct. 7 / 80 = 0.0875 = 8.75%." },
        { t: "7% of memory is wasted", c: false, p: 191,
          e: "Incorrect. 7 MB out of 80 MB is 8.75%, not 7%." },
        { t: "A new 5 MB program can be loaded into one of the existing holes without compaction", c: false, p: 192,
          e: "Incorrect. Each partition holds one program, and the holes (2, 1, 4 MB) are separate; even the largest is only 4 MB." }
      ]
    },
    {
      id: "F7-15",
      section: "7.3.2 Memory Manager",
      q: "Which of the following statements about (simple, non-demand) paging are **NOT** true?",
      options: [
        { t: "Memory is divided into equally sized frames", c: false, p: 192,
          e: "This statement is true, so it is not selected." },
        { t: "Page size usually equals frame size and the size of the block used to retrieve data from storage", c: false, p: 192,
          e: "This statement is true, so it is not selected." },
        { t: "Two consecutive pages of a program can occupy noncontiguous frames", c: false, p: 192,
          e: "This statement is true, so it is not selected." },
        { t: "A program can start executing when only some of its pages are in memory", c: true, p: 192,
          e: "NOT true, so selected. Simple paging needs the whole program in memory; only demand paging removes that restriction." },
        { t: "A program needing 6 frames must wait until 6 contiguous frames are free", c: true, p: 192,
          e: "NOT true, so selected. Pages need not be contiguous; any 6 free frames will do." }
      ]
    },
    {
      id: "F7-16",
      section: "7.3.2 Memory Manager",
      q: "A multiprogramming OS uses paging. The available memory is 48 MB divided into 4 MB frames. Programs need 9 MB, 14 MB and 6 MB. Which of the following are true?",
      options: [
        { t: "The first program (9 MB) uses 3 frames", c: true, p: 192,
          e: "Correct. ⌈9/4⌉ = 3 frames (12 MB, 3 MB unused in the last frame)." },
        { t: "The second program (14 MB) uses 4 frames", c: true, p: 192,
          e: "Correct. ⌈14/4⌉ = 4 frames (16 MB, 2 MB unused)." },
        { t: "The third program (6 MB) uses 2 frames", c: true, p: 192,
          e: "Correct. ⌈6/4⌉ = 2 frames (8 MB, 2 MB unused)." },
        { t: "3 frames remain unused", c: true, p: 192,
          e: "Correct. 48/4 = 12 frames; 12 − (3 + 4 + 2) = 3." },
        { t: "The unused space inside the allocated frames totals 5 MB", c: false, p: 192,
          e: "Incorrect. (12 − 9) + (16 − 14) + (8 − 6) = 3 + 2 + 2 = 7 MB." }
      ]
    },
    {
      id: "F7-17",
      section: "7.3.2 Memory Manager",
      q: "An 18 KB program runs on a system that uses 4 KB pages and frames. Only 3 frames are currently free. Which of the following are true?",
      options: [
        { t: "The program is divided into 5 pages", c: true, p: 192,
          e: "Correct. ⌈18/4⌉ = 5 pages." },
        { t: "2 KB of the frame holding the last page is unused", c: true, p: 192,
          e: "Correct. 5 × 4 = 20 KB; 20 − 18 = 2 KB." },
        { t: "With 2 KB pages instead, the program would need 9 pages", c: true, p: 192,
          e: "Correct. 18/2 = 9 pages exactly, with no unused space." },
        { t: "With simple paging, the program cannot be loaded until at least 5 frames are free", c: true, p: 192,
          e: "Correct. Simple paging requires the entire program in memory: 5 frames > 3 free frames." },
        { t: "With demand paging, the program can start running using the 3 free frames", c: true, p: 192,
          e: "Correct. Demand paging loads pages one by one, executes them and replaces them, so the whole program need not be in memory." }
      ]
    },
    {
      id: "F7-18",
      section: "7.3.2 Memory Manager",
      q: "Which of the following statements about demand paging and demand segmentation are true?",
      options: [
        { t: "Demand paging removes the requirement that the entire program be in memory during execution", c: true, p: 192,
          e: "Correct. Pages are loaded, executed and replaced one by one." },
        { t: "Demand segmentation divides a program into segments that match the programmer's view (main program and subprograms)", c: true, p: 193,
          e: "Correct. Programmers think in modules, not in equally sized pages." },
        { t: "In demand paging and segmentation combined, a module is divided into pages that are loaded one by one", c: true, p: 193,
          e: "Correct. This helps when a segment is too large to fit any free space." },
        { t: "Demand paging requires consecutive pages of a program to be loaded into consecutive frames", c: false, p: 192,
          e: "Incorrect. A page can be loaded into any free frame." },
        { t: "Demand segmentation divides a program into equally sized pieces regardless of its module structure", c: false, p: 193,
          e: "Incorrect. That describes paging; segmentation follows the program's modules." }
      ]
    },
    {
      id: "F7-19",
      section: "7.3.2 Memory Manager",
      q: "An OS loads the main program of program A, executes it, and then replaces it in memory with one of A's subprograms (or a module of another program) when that module is needed. Which memory-management scheme is this?",
      options: [
        { t: "Partitioning", c: false, p: 191,
          e: "Incorrect. In partitioning, the whole program stays in one contiguous partition throughout execution." },
        { t: "Paging", c: false, p: 192,
          e: "Incorrect. Simple paging uses equal-size pages and needs the whole program in memory." },
        { t: "Demand paging", c: false, p: 192,
          e: "Incorrect. Demand paging loads equally sized pages, not programmer-defined modules." },
        { t: "Demand segmentation", c: true, p: 193,
          e: "Correct. Segments match the programmer's modules and are loaded, executed and replaced on demand." },
        { t: "Monoprogramming", c: false, p: 189,
          e: "Incorrect. Monoprogramming keeps one whole program in memory and does not swap modules." }
      ]
    },
    {
      id: "F7-20",
      section: "7.3.2 Memory Manager",
      q: "An OS uses virtual memory but requires the whole program to be in physical memory while it executes (no paging or segmentation). Physical memory is 64 MB, virtual memory is 512 MB, and every program is 16 MB. Which of the following are true?",
      options: [
        { t: "32 programs can run concurrently", c: true, p: 194,
          e: "Correct. 512 / 16 = 32 programs fit in virtual memory." },
        { t: "At most 4 programs can be in physical memory at any time", c: true, p: 194,
          e: "Correct. 64 / 16 = 4." },
        { t: "When 32 programs are running, at least 28 of them are on disk", c: true, p: 194,
          e: "Correct. 32 − 4 = 28." },
        { t: "Only 8 programs can run concurrently", c: false, p: 194,
          e: "Incorrect. The concurrency limit comes from virtual memory: 512 / 16 = 32." },
        { t: "Only 4 programs can run concurrently", c: false, p: 194,
          e: "Incorrect. 4 is the number that fit in physical memory at once; with virtual memory 32 can run concurrently." }
      ]
    },
    // ---------------- 7.3.3 Process Manager ----------------
    {
      id: "F7-21",
      section: "7.3.3 Process Manager",
      q: "Which of the following statements about programs, jobs and processes are true?",
      options: [
        { t: "Every job is a program", c: true, p: 195,
          e: "Correct. A job is a program selected for execution." },
        { t: "Every process is a job", c: true, p: 195,
          e: "Correct. A process is a job that is being run in memory." },
        { t: "Every program is a job", c: false, p: 195,
          e: "Incorrect. A program becomes a job only when it is selected for execution; many programs never do." },
        { t: "Every job is a process", c: false, p: 195,
          e: "Incorrect. A job waiting on disk in the hold state is not yet a process." },
        { t: "A process that is waiting for CPU time is still a process", c: true, p: 195,
          e: "Correct. As long as the job is in memory it is a process, whether executing or waiting." }
      ]
    },
    {
      id: "F7-22",
      section: "7.3.3 Process Manager",
      q: "Which of the following pairings of a situation with the state of the job/process (Figure 7.12) are correct?",
      options: [
        { t: "The process is using the CPU — running", c: true, p: 195,
          e: "Correct. A process executed by the CPU is in the running state." },
        { t: "The process has finished printing and needs the CPU again — ready", c: true, p: 195,
          e: "Correct. When I/O is satisfied, the process goes from waiting to ready." },
        { t: "The process was stopped because its time slot is over — ready", c: true, p: 195,
          e: "Correct. Exhausting the time slot sends a running process directly to ready." },
        { t: "The process is reading data from the keyboard — waiting", c: true, p: 195,
          e: "Correct. A process that needs I/O goes to the waiting state until I/O is complete." },
        { t: "The program has been selected by the OS but there is no memory to load it yet — ready", c: false, p: 195,
          e: "Incorrect. It is a job in the hold state; it moves to ready (becomes a process) only when memory is available." }
      ]
    },
    {
      id: "F7-23",
      section: "7.3.3 Process Manager",
      q: "According to the state diagram in Figure 7.12, which of the following transitions are **NOT** possible directly?",
      options: [
        { t: "Waiting → Running", c: true, p: 195,
          e: "Selected (not possible). When I/O is satisfied the process goes to ready, not directly to running." },
        { t: "Hold → Running", c: true, p: 195,
          e: "Selected (not possible). A job must first enter memory and become ready." },
        { t: "Ready → Waiting", c: true, p: 195,
          e: "Selected (not possible). Only a running process can request I/O and go to waiting." },
        { t: "Running → Ready", c: false, p: 195,
          e: "Not selected: this transition exists (time slot exhausted)." },
        { t: "Hold → Ready", c: false, p: 195,
          e: "Not selected: this transition exists (the job enters memory and becomes a process)." }
      ]
    },
    {
      id: "F7-24",
      section: "7.3.3 Process Manager",
      q: "Which of the following state transitions are performed by the job scheduler?",
      options: [
        { t: "Hold → Ready", c: true, p: 196,
          e: "Correct. The job scheduler creates a process from a job." },
        { t: "Running → Terminated", c: true, p: 196,
          e: "Correct. The job scheduler also terminates a process." },
        { t: "Ready → Running", c: false, p: 196,
          e: "Incorrect. The process scheduler moves a process to running when the CPU is ready." },
        { t: "Running → Ready", c: false, p: 196,
          e: "Incorrect. The process scheduler does this when the time allotment expires." },
        { t: "Waiting → Ready", c: false, p: 196,
          e: "Incorrect. The process scheduler does this when the awaited event has occurred." }
      ]
    },
    {
      id: "F7-25",
      section: "7.3.3 Process Manager",
      q: "Which of the following statements about queuing in process management are true?",
      options: [
        { t: "Queues hold job/process control blocks rather than the jobs or processes themselves", c: true, p: 197,
          e: "Correct. The job or process is too big to duplicate; its control block represents it in the queue." },
        { t: "The ready queue holds processes in memory that are waiting for the CPU", c: true, p: 197,
          e: "Correct. See Figure 7.15." },
        { t: "The job queue holds processes waiting for an I/O device", c: false, p: 197,
          e: "Incorrect. The job queue holds jobs waiting for memory; processes waiting for a device are in an I/O queue." },
        { t: "A system can have only one I/O queue", c: false, p: 197,
          e: "Incorrect. There can be several I/O queues, one for each I/O device." },
        { t: "The next job or process is always selected first in, first out (FIFO)", c: false, p: 197,
          e: "Incorrect. Policies can also be shortest length first, highest priority first, and so on." }
      ]
    },
    {
      id: "F7-26",
      section: "7.3.3 Process Manager",
      q: "What is **NOT** a necessary condition for deadlock?",
      options: [
        { t: "Resource holding", c: false, p: 199,
          e: "Not selected: it is a necessary condition (a process holds a resource while waiting for others)." },
        { t: "Mutual exclusion", c: false, p: 199,
          e: "Not selected: it is a necessary condition (only one process can hold a resource)." },
        { t: "Circular waiting", c: false, p: 199,
          e: "Not selected: it is a necessary condition (processes and resources form a loop)." },
        { t: "Starvation", c: true, p: 199,
          e: "Selected. Starvation is a separate problem (the opposite of deadlock), not one of the four conditions." },
        { t: "No preemption", c: false, p: 199,
          e: "Not selected: it is a necessary condition (the OS cannot temporarily reallocate a resource)." }
      ]
    },
    {
      id: "F7-27",
      section: "7.3.3 Process Manager",
      q: "Which of the following statements about deadlock and starvation are true?",
      options: [
        { t: "The four conditions are necessary but not sufficient for deadlock", c: true, p: 199,
          e: "Correct. They must all be present, but they might not be enough to cause deadlock." },
        { t: "If any one of the four conditions is absent, deadlock cannot occur", c: true, p: 199,
          e: "Correct. Preventing one condition is a way to prevent or avoid deadlock." },
        { t: "Deadlock occurs when the OS puts too many resource restrictions on processes", c: false, p: 198,
          e: "Incorrect. Deadlock occurs when the OS does NOT put resource restrictions on processes; too many restrictions cause starvation." },
        { t: "Limiting the time a process can hold a resource is one way to prevent deadlock", c: true, p: 198,
          e: "Correct. This is the book's second proposed solution." },
        { t: "Requiring a process to hold all its resources before it runs can lead to starvation", c: true, p: 199,
          e: "Correct. This is the book's example of too many restrictions (Figure 7.18)." }
      ]
    },
    {
      id: "F7-28",
      section: "7.3.3 Process Manager",
      q: "Consider the two scenarios below (files are not sharable and cannot be preempted). Which of the following statements are true?",
      code: "Scenario 1: A holds File1, needs File2\n            B holds File2, needs File3\n            C holds File3, needs File1\n\nScenario 2: A holds File1 (needs nothing else)\n            B holds File2, needs File1\n            C holds File3, needs File2",
      options: [
        { t: "Scenario 1 is a deadlock", c: true, p: 198,
          e: "Correct. A→File2→B→File3→C→File1→A is a cycle; with mutual exclusion, holding and no preemption, no process can proceed." },
        { t: "Scenario 1 has circular waiting", c: true, p: 199,
          e: "Correct. The processes and resources form a loop." },
        { t: "Scenario 2 is a deadlock", c: false, p: 199,
          e: "Incorrect. There is no loop: A needs nothing more, so it can finish." },
        { t: "In scenario 2 the processes can finish in the order A, B, C", c: true, p: 199,
          e: "Correct. A finishes and releases File1 → B gets File1, finishes, releases File2 → C gets File2 and finishes." },
        { t: "Scenario 2 has circular waiting", c: false, p: 199,
          e: "Incorrect. C waits for B, B waits for A, but A waits for no one: a chain, not a loop." }
      ]
    },
    {
      id: "F7-29",
      section: "7.3.3 Process Manager",
      q: "Which of the following situations are examples of starvation rather than deadlock?",
      options: [
        { t: "Process A needs File1 and File2 at once, but each time one is released the OS gives it to another process, so A never runs", c: true, p: 199,
          e: "Correct. This is the book's starvation example (Figure 7.18): too many resource restrictions." },
        { t: "Two vehicles on a narrow bridge each hold half of it and wait for the other half", c: false, p: 198,
          e: "Incorrect. This is the book's deadlock analogy (Figure 7.17)." },
        { t: "A philosopher at the round table never gets both chopsticks at the same time while the neighbors keep eating", c: true, p: 200,
          e: "Correct. Dijkstra's dining philosophers is presented as a classic starvation problem." },
        { t: "A holds File1 and waits for File2, while B holds File2 and waits for File1", c: false, p: 198,
          e: "Incorrect. This is the book's deadlock example (Figure 7.16)." },
        { t: "Three processes each hold one tape drive and wait for the drive held by the next process in a ring", c: false, p: 199,
          e: "Incorrect. This is circular waiting, i.e. deadlock (not in the textbook)." }
      ]
    },
    // ---------------- 7.3.4 File Manager ----------------
    {
      id: "F7-30",
      section: "7.3.4 File Manager",
      q: "Which of the following are responsibilities of the file manager listed in the textbook?",
      options: [
        { t: "Controlling access to files, including the type of access allowed", c: true, p: 201,
          e: "Correct. E.g. a process may be allowed to read a file but not write it." },
        { t: "Supervising the creation, deletion and modification of files", c: true, p: 201,
          e: "Correct." },
        { t: "Controlling the naming of files", c: true, p: 201,
          e: "Correct." },
        { t: "Supervising how and where files are stored", c: true, p: 201,
          e: "Correct." },
        { t: "Archiving and backups", c: true, p: 201,
          e: "Correct. The file manager is responsible for archiving and backups." }
      ]
    },
    // ---------------- 7.4 A Survey of Operating Systems ----------------
    {
      id: "F7-31",
      section: "7.4 A Survey of Operating Systems",
      q: "Which of the following statements about UNIX and Linux are true?",
      options: [
        { t: "UNIX is portable mainly because it is written mostly in C", c: true, p: 201,
          e: "Correct. It is not written in a machine language specific to one computer." },
        { t: "UNIX consists of a kernel, a shell, a standard set of utilities, and application programs", c: true, p: 201,
          e: "Correct. These are the four major components (Figure 7.20)." },
        { t: "vi, emacs and pico are UNIX utilities", c: true, p: 202,
          e: "Correct. They are the three common UNIX text editors, considered utilities." },
        { t: "Linux was developed by Linus Torvalds in 1991, starting from a kernel similar to a small subset of UNIX", c: true, p: 203,
          e: "Correct." },
        { t: "Linux system libraries hold functions used by application programs, including the shell, to interact with the kernel", c: true, p: 203,
          e: "Correct. This is the role of the system libraries component." }
      ]
    },
    {
      id: "F7-32",
      section: "7.4 A Survey of Operating Systems",
      q: "Which of the following statements about Windows NT is true?",
      options: [
        { t: "The hardware abstraction layer (HAL) hides hardware differences from the upper layers", c: true, p: 204,
          e: "Correct. This is the role of the HAL (Figure 7.21)." },
        { t: "The NT executive runs in user (non-privileged) mode", c: false, p: 205,
          e: "Incorrect. The executive runs in kernel (privileged) mode." },
        { t: "The environmental subsystems run in kernel mode", c: false, p: 205,
          e: "Incorrect. The environment subsystems run in user mode." },
        { t: "Win32 is the name of NT's hardware abstraction layer", c: false, p: 205,
          e: "Incorrect. Win32 is the native environmental subsystem that runs applications designed for NT." },
        { t: "Portability was not one of NT's design goals", c: false, p: 203,
          e: "Incorrect. The design goals are extensibility, portability, reliability, compatibility and performance." }
      ]
    }
  ]
});
