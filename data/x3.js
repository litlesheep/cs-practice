/*
 * Extra 3 — Algorithm Analysis & Design
 */
QuizBank.register({
  id: "x3",
  title: "Extra 3 — Algorithm Analysis & Design",
  pdfOffset: 0,
  questions: [
    {
      id: "X3-01",
      section: "Asymptotic notation",
      q: "Which of the following statements are true? (f, g are positive functions of n.)",
      options: [
        { t: "f(n) = O(g(n)) if and only if g(n) = Ω(f(n))", c: true, p: "Algorithms · Asymptotic notation", e: "Transpose symmetry: f ≤ c·g eventually ⇔ g ≥ (1/c)·f eventually." },
        { t: "n = o(n)", c: false, p: "Algorithms · Asymptotic notation", e: "Little-o requires f(n)/g(n) → 0; n/n = 1, so n is NOT o(n) (it is Θ(n))." },
        { t: "2^(n+1) = O(2^n)", c: true, p: "Algorithms · Asymptotic notation", e: "2^(n+1) = 2·2^n, a constant multiple of 2^n." },
        { t: "2^(2n) = O(2^n)", c: false, p: "Algorithms · Asymptotic notation", e: "2^(2n) = 4^n and 4^n / 2^n = 2^n → ∞, so no constant c works." },
        { t: "f(n) = Θ(g(n)) implies f(n) = o(g(n))", c: false, p: "Algorithms · Asymptotic notation", e: "Θ means f/g stays between positive constants, so f/g cannot tend to 0; Θ and o are mutually exclusive." }
      ]
    },
    {
      id: "X3-02",
      section: "Asymptotic notation",
      q: "Which of the following growth-rate relations are true?",
      options: [
        { t: "log(n!) = Θ(n log n)", c: true, p: "Algorithms · Growth of functions", e: "By Stirling, log n! = n log n − n log e + O(log n) = Θ(n log n)." },
        { t: "(log n)^k = o(n^(1/2)) for every constant k > 0", c: true, p: "Algorithms · Growth of functions", e: "Any polylogarithm grows slower than any positive power of n." },
        { t: "n! = O(2^n)", c: false, p: "Algorithms · Growth of functions", e: "n!/2^n = ∏(i/2) → ∞; in fact 2^n = o(n!)." },
        { t: "n! = Θ(n^n)", c: false, p: "Algorithms · Growth of functions", e: "n!/n^n ≈ √(2πn)·e^(−n) → 0, so n! = o(n^n), not Θ(n^n)." },
        { t: "2^n = Θ(3^n)", c: false, p: "Algorithms · Growth of functions", e: "2^n / 3^n = (2/3)^n → 0, so 2^n = o(3^n); different exponential bases are different classes." }
      ]
    },
    {
      id: "X3-03",
      section: "Asymptotic notation",
      q: "Which of the following functions are Θ(n²)?",
      options: [
        { t: "n² + 1000n", c: true, p: "Algorithms · Asymptotic notation", e: "Lower-order term 1000n is dominated: n² ≤ n² + 1000n ≤ 2n² for n ≥ 1000." },
        { t: "n(n − 1)/2", c: true, p: "Algorithms · Asymptotic notation", e: "= n²/2 − n/2, constant factor 1/2 of n²." },
        { t: "Σ_{i=1}^{n} i", c: true, p: "Algorithms · Summations", e: "Arithmetic series = n(n + 1)/2 = Θ(n²)." },
        { t: "n^(log₂ 4)", c: true, p: "Algorithms · Asymptotic notation", e: "log₂ 4 = 2, so this is exactly n²." },
        { t: "4^(log₂ n)", c: true, p: "Algorithms · Asymptotic notation", e: "4^(log₂ n) = (2^(log₂ n))² = n²." }
      ]
    },
    {
      id: "X3-04",
      section: "Loop counting",
      q: "Consider the code below (n is a power of 2). Which of the following statements are true?",
      code: "count = 0;\nfor (i = 1; i < n; i = i * 2)\n    for (j = 0; j < i; j++)\n        count++;",
      options: [
        { t: "For n = 64, count = 63 at the end", c: true, p: "Algorithms · Loop analysis", e: "i takes 1, 2, 4, 8, 16, 32: count = 1+2+4+8+16+32 = 63 (= n − 1)." },
        { t: "The running time is Θ(n)", c: true, p: "Algorithms · Loop analysis", e: "Total inner iterations = 1 + 2 + … + n/2 = n − 1 (geometric series), so Θ(n)." },
        { t: "The running time is Θ(n log n)", c: false, p: "Algorithms · Loop analysis", e: "The inner loop does not run n times per outer iteration; the geometric sum is only n − 1." },
        { t: "For n = 64 the outer loop body executes 6 times", c: true, p: "Algorithms · Loop analysis", e: "i = 1, 2, 4, 8, 16, 32 → log₂ 64 = 6 iterations." },
        { t: "The running time is Θ(log n)", c: false, p: "Algorithms · Loop analysis", e: "Only the outer loop runs log n times; the inner work dominates and sums to Θ(n)." }
      ]
    },
    {
      id: "X3-05",
      section: "Loop counting",
      q: "Consider the triple loop below. Which of the following statements are true?",
      code: "count = 0;\nfor (i = 0; i < n; i++)\n    for (j = 0; j < i; j++)\n        for (k = 0; k < j; k++)\n            count++;",
      options: [
        { t: "For n = 6, count = 20", c: true, p: "Algorithms · Loop analysis", e: "count = number of triples k < j < i < n = C(n, 3); C(6, 3) = 20." },
        { t: "The running time is Θ(n³)", c: true, p: "Algorithms · Loop analysis", e: "C(n, 3) = n(n − 1)(n − 2)/6 = Θ(n³)." },
        { t: "count equals exactly n³/6", c: false, p: "Algorithms · Loop analysis", e: "Exact value is n(n − 1)(n − 2)/6, e.g. 20 for n = 6, not 216/6 = 36." },
        { t: "For n = 8, count = 35", c: false, p: "Algorithms · Loop analysis", e: "C(8, 3) = 56; 35 is C(7, 3), the value for n = 7." },
        { t: "The running time is Θ(n² log n)", c: false, p: "Algorithms · Loop analysis", e: "No loop index changes geometrically; it is a cubic polynomial count." }
      ]
    },
    {
      id: "X3-06",
      section: "Recurrences · Master theorem",
      q: "Which of the following solutions obtained with the master theorem are correct?",
      options: [
        { t: "T(n) = 2T(n/2) + n² → Θ(n²)", c: true, p: "Algorithms · Master theorem", e: "n^(log₂2) = n; f = n² is polynomially larger and 2(n/2)² = n²/2 ≤ c·n² (regularity), case 3." },
        { t: "T(n) = 4T(n/2) + n → Θ(n²)", c: true, p: "Algorithms · Master theorem", e: "n^(log₂4) = n² dominates f = n, case 1." },
        { t: "T(n) = 3T(n/4) + n log n → Θ(n log n)", c: true, p: "Algorithms · Master theorem", e: "n^(log₄3) ≈ n^0.79; f = n log n is polynomially larger and 3(n/4)log(n/4) ≤ (3/4) n log n, case 3." },
        { t: "T(n) = T(n/2) + 1 → Θ(log n)", c: true, p: "Algorithms · Master theorem", e: "n^(log₂1) = 1 = Θ(f), case 2 → Θ(log n) (binary search)." },
        { t: "T(n) = 7T(n/2) + n² → Θ(n^(log₂ 7)) ≈ Θ(n^2.81)", c: true, p: "Algorithms · Master theorem", e: "n^(log₂7) ≈ n^2.807 is polynomially larger than n², case 1 (Strassen's recurrence)." }
      ]
    },
    {
      id: "X3-07",
      section: "Recurrences · Master theorem",
      q: "To which of the following recurrences can the standard three-case master theorem (T(n) = aT(n/b) + f(n), constants a ≥ 1, b > 1) **NOT** be applied?",
      options: [
        { t: "T(n) = 2T(n/2) + n / log n", c: true, p: "Algorithms · Master theorem", e: "Answer (cannot apply): n^(log₂2) = n and n/log n is smaller, but not by a polynomial factor n^ε — it falls into the gap between case 1 and case 2. (Solution is Θ(n log log n).)" },
        { t: "T(n) = T(n − 1) + n", c: true, p: "Algorithms · Master theorem", e: "Answer (cannot apply): the subproblem size is n − 1, not n/b. Solve by iteration: Θ(n²)." },
        { t: "T(n) = 16T(n/4) + n", c: false, p: "Algorithms · Master theorem", e: "Applicable: n^(log₄16) = n² dominates n, case 1 → Θ(n²)." },
        { t: "T(n) = 0.5T(n/2) + n", c: true, p: "Algorithms · Master theorem", e: "Answer (cannot apply): the theorem requires a ≥ 1 (at least one subproblem)." },
        { t: "T(n) = 3T(n/3) + √n", c: false, p: "Algorithms · Master theorem", e: "Applicable: n^(log₃3) = n, f = n^0.5 = O(n^(1−ε)), case 1 → Θ(n)." }
      ]
    },
    {
      id: "X3-08",
      section: "Recurrences",
      q: "Which of the following recurrence solutions are correct? (T(1) = Θ(1) in every case.)",
      options: [
        { t: "T(n) = T(n − 1) + n → Θ(n²)", c: true, p: "Algorithms · Recurrences", e: "Unrolling gives n + (n − 1) + … + 1 = n(n + 1)/2 (e.g. worst-case quicksort/insertion sort)." },
        { t: "T(n) = 2T(n − 1) + 1 → Θ(2^n)", c: true, p: "Algorithms · Recurrences", e: "Tower of Hanoi recurrence: T(n) = 2^n − 1 when T(1) = 1." },
        { t: "T(n) = T(n/2) + n → Θ(n log n)", c: false, p: "Algorithms · Recurrences", e: "n + n/2 + n/4 + … ≤ 2n, so T(n) = Θ(n) (master case 3)." },
        { t: "T(n) = T(√n) + 1 → Θ(log log n)", c: true, p: "Algorithms · Recurrences", e: "Let m = log n, S(m) = S(m/2) + 1 = Θ(log m) = Θ(log log n)." },
        { t: "T(n) = T(n/3) + T(2n/3) + n → Θ(n log n)", c: true, p: "Algorithms · Recursion tree", e: "Each full level of the recursion tree costs n and the depth is log_{3/2} n = Θ(log n); total Θ(n log n)." }
      ]
    },
    {
      id: "X3-09",
      section: "Recurrences · Recursion tree",
      q: "Using a recursion tree, what is the **tightest** bound for T(n) = 3T(n/2) + n?",
      options: [
        { t: "Θ(n)", c: false, p: "Algorithms · Recursion tree", e: "Level i costs (3/2)^i · n, which increases with depth, so the root does not dominate." },
        { t: "Θ(n log n)", c: false, p: "Algorithms · Recursion tree", e: "That would require equal cost per level (as in 2T(n/2) + n); here the per-level cost grows by 3/2 each level." },
        { t: "Θ(n^(log₂ 3)) ≈ Θ(n^1.585)", c: true, p: "Algorithms · Recursion tree", e: "Geometric series dominated by the leaves: 3^(log₂ n) = n^(log₂ 3) leaves; total Θ(n^(log₂ 3)). Same as Karatsuba." },
        { t: "Θ(n²)", c: false, p: "Algorithms · Recursion tree", e: "An upper bound but not tight; log₂ 3 ≈ 1.585 < 2." },
        { t: "Θ(n^(log₃ 2))", c: false, p: "Algorithms · Recursion tree", e: "Exponent inverted; log₃ 2 ≈ 0.63 < 1 would even be below the root cost n." }
      ]
    },
    {
      id: "X3-10",
      section: "Recurrences · Substitution",
      q: "Let T(1) = 1 and T(n) = 2T(n/2) + n for n a power of 2. Which of the following statements are true?",
      options: [
        { t: "T(16) = 80", c: true, p: "Algorithms · Substitution method", e: "T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 2·32 + 16 = 80." },
        { t: "T(n) = n log₂ n + n for every power of 2", c: true, p: "Algorithms · Substitution method", e: "Induction: 2[(n/2)log₂(n/2) + n/2] + n = n log₂ n − n + n + n = n log₂ n + n." },
        { t: "T(8) = 24", c: false, p: "Algorithms · Substitution method", e: "T(8) = 2·T(4) + 8 = 2·12 + 8 = 32 (= 8·3 + 8)." },
        { t: "T(n) = Θ(n log n)", c: true, p: "Algorithms · Master theorem", e: "Follows from the closed form, or master theorem case 2." },
        { t: "T(4) = 12", c: true, p: "Algorithms · Substitution method", e: "T(2) = 2·1 + 2 = 4; T(4) = 2·4 + 4 = 12 (= 4·2 + 4)." }
      ]
    },
    {
      id: "X3-11",
      section: "Sorting · Complexity",
      q: "Which of the following sorting algorithms have **worst-case** running time Θ(n log n)?",
      options: [
        { t: "Merge sort", c: true, p: "Algorithms · Merge sort", e: "T(n) = 2T(n/2) + Θ(n) regardless of input → Θ(n log n) in every case." },
        { t: "Heapsort", c: true, p: "Algorithms · Heapsort", e: "Build-heap O(n) + n extract-max operations of O(log n) each." },
        { t: "Quicksort (last element as pivot)", c: false, p: "Algorithms · Quicksort", e: "Worst case Θ(n²) when partitions are maximally unbalanced (e.g. already-sorted input)." },
        { t: "Insertion sort", c: false, p: "Algorithms · Insertion sort", e: "Worst case (reverse-sorted input) Θ(n²)." },
        { t: "Selection sort", c: false, p: "Algorithms · Selection sort", e: "Always Θ(n²) comparisons: (n − 1) + (n − 2) + … + 1." }
      ]
    },
    {
      id: "X3-12",
      section: "Sorting · Complexity",
      q: "The input array is **already sorted** in ascending order. Which of the following algorithms run in Θ(n) time on it?",
      options: [
        { t: "Insertion sort", c: true, p: "Algorithms · Insertion sort", e: "Each new key is compared once with its left neighbour and stays put: n − 1 comparisons." },
        { t: "Bubble sort with an early-exit flag (stop when a pass makes no swap)", c: true, p: "Algorithms · Bubble sort", e: "The first pass makes n − 1 comparisons and no swaps, so the algorithm stops." },
        { t: "Selection sort", c: false, p: "Algorithms · Selection sort", e: "Still scans the whole unsorted suffix every pass: n(n − 1)/2 comparisons, Θ(n²)." },
        { t: "Quicksort with Lomuto partition, last element as pivot", c: false, p: "Algorithms · Quicksort", e: "The pivot is always the maximum, so partitions are sizes n − 1 and 0: T(n) = T(n − 1) + Θ(n) = Θ(n²)." },
        { t: "Standard top-down merge sort", c: false, p: "Algorithms · Merge sort", e: "Still splits and merges at every level: Θ(n log n)." }
      ]
    },
    {
      id: "X3-13",
      section: "Sorting · Stability",
      q: "Which of the following sorting algorithms are **stable** in their standard textbook implementations?",
      options: [
        { t: "Insertion sort", c: true, p: "Algorithms · Stable sorting", e: "An element moves left only past strictly larger keys, so equal keys keep their order." },
        { t: "Merge sort", c: true, p: "Algorithms · Stable sorting", e: "When keys are equal the merge takes from the left run first, preserving order." },
        { t: "Counting sort", c: true, p: "Algorithms · Counting sort", e: "The standard version places elements scanning the input right-to-left into prefix-sum positions, which is stable; this is why it can serve radix sort." },
        { t: "Heapsort", c: false, p: "Algorithms · Stable sorting", e: "Swapping the root with the last heap element can reorder equal keys." },
        { t: "Quicksort (Lomuto or Hoare partition)", c: false, p: "Algorithms · Stable sorting", e: "Long-distance swaps during partition can reorder equal keys." }
      ]
    },
    {
      id: "X3-14",
      section: "Sorting · In-place",
      q: "Which of the following sorting algorithms are **in-place**, i.e. use only O(1) extra memory besides the input array?",
      options: [
        { t: "Insertion sort", c: true, p: "Algorithms · In-place sorting", e: "Only a key variable and indices are needed." },
        { t: "Heapsort", c: true, p: "Algorithms · Heapsort", e: "The heap is built inside the array; sift-down can be iterative, O(1) extra." },
        { t: "Standard array merge sort", c: false, p: "Algorithms · Merge sort", e: "Merging needs a Θ(n) auxiliary array." },
        { t: "Counting sort", c: false, p: "Algorithms · Counting sort", e: "Needs a count array of size k and an output array of size n: Θ(n + k) extra." },
        { t: "LSD radix sort using counting sort per digit", c: false, p: "Algorithms · Radix sort", e: "Inherits counting sort's Θ(n + k) extra memory per pass." }
      ]
    },
    {
      id: "X3-15",
      section: "Sorting · Lower bound",
      q: "Which of the following statements about the lower bound for comparison sorting are true?",
      options: [
        { t: "Every comparison sort needs Ω(n log n) comparisons in the worst case", c: true, p: "Algorithms · Sorting lower bound", e: "A decision tree of height h has ≤ 2^h leaves; it needs n! leaves, so h ≥ log₂ n! = Ω(n log n)." },
        { t: "The decision tree of a correct comparison sort on n distinct keys has at least n! leaves", c: true, p: "Algorithms · Sorting lower bound", e: "Each of the n! permutations must reach a different leaf." },
        { t: "The worst-case number of comparisons is at least ⌈log₂(n!)⌉", c: true, p: "Algorithms · Sorting lower bound", e: "Height of a binary tree with ≥ n! leaves is ≥ ⌈log₂ n!⌉." },
        { t: "Sorting 5 distinct keys needs at least 7 comparisons in the worst case", c: true, p: "Algorithms · Sorting lower bound", e: "5! = 120 and 2^6 = 64 < 120 ≤ 128 = 2^7, so ⌈log₂ 120⌉ = 7." },
        { t: "Counting sort and radix sort can run in linear time without contradicting this bound", c: true, p: "Algorithms · Linear-time sorting", e: "They do not compare keys (they use key values as indices), so the comparison-model bound does not apply." }
      ]
    },
    {
      id: "X3-16",
      section: "Sorting · Linear-time sorts",
      q: "Which of the following statements about non-comparison sorts are true?",
      options: [
        { t: "Counting sort on n integers in the range 0..k runs in Θ(n + k)", c: true, p: "Algorithms · Counting sort", e: "One pass to count, one prefix-sum pass over k counters, one pass to place." },
        { t: "LSD radix sort is correct only if the per-digit sort is stable", c: true, p: "Algorithms · Radix sort", e: "Stability preserves the order established by less significant digits when the current digits tie." },
        { t: "Bucket sort runs in Θ(n) average time when inputs are uniformly distributed over [0, 1)", c: true, p: "Algorithms · Bucket sort", e: "Expected bucket sizes are O(1), so sorting the buckets costs O(n) in expectation." },
        { t: "Radix sort is a comparison-based sort", c: false, p: "Algorithms · Radix sort", e: "It distributes keys by digit value; it never compares two keys." },
        { t: "Counting sort is a good choice for n = 100 arbitrary 64-bit integer keys", c: false, p: "Algorithms · Counting sort", e: "k ≈ 2^64 makes the Θ(n + k) time and space hopeless; use a comparison sort or radix sort." }
      ]
    },
    {
      id: "X3-17",
      section: "Sorting · Insertion sort trace",
      q: "Insertion sort (ascending) is run on A = [7, 3, 8, 1, 6, 2]. Pass i (i = 1..5) inserts A[i] into the sorted prefix A[0..i−1]. Which of the following statements are true?",
      options: [
        { t: "After pass 1: [3, 7, 8, 1, 6, 2]", c: true, p: "Algorithms · Insertion sort", e: "3 is inserted before 7 (1 shift)." },
        { t: "After pass 3: [1, 3, 7, 8, 6, 2]", c: true, p: "Algorithms · Insertion sort", e: "Pass 2 leaves 8 in place; pass 3 moves 1 to the front (3 shifts)." },
        { t: "After pass 4: [1, 3, 6, 7, 8, 2]", c: true, p: "Algorithms · Insertion sort", e: "6 shifts past 8 and 7 (2 shifts) and lands after 3." },
        { t: "The total number of element shifts over all passes is 10", c: true, p: "Algorithms · Insertion sort", e: "Shifts per pass 1, 0, 3, 2, 4 = 10, which equals the number of inversions of A." },
        { t: "Pass 2 shifts exactly one element", c: false, p: "Algorithms · Insertion sort", e: "8 > 7, so pass 2 does one comparison and zero shifts." }
      ]
    },
    {
      id: "X3-18",
      section: "Sorting · Quicksort partition trace",
      q: "Quicksort uses the **Lomuto** partition scheme with the **last element as pivot** (i starts at lo − 1; for j = lo..hi−1, if A[j] ≤ pivot then i++ and swap A[i], A[j]; finally swap A[i+1], A[hi]). What is the array after the **first** partition of A = [4, 8, 2, 7, 1, 5, 3, 6]?",
      options: [
        { t: "[4, 2, 1, 5, 3, 6, 8, 7]", c: true, p: "Algorithms · Quicksort", e: "Pivot 6. Swaps: 2↔8 → [4,2,8,7,1,5,3,6]; 1↔8 → [4,2,1,7,8,5,3,6]; 5↔7 → [4,2,1,5,8,7,3,6]; 3↔8 → [4,2,1,5,3,7,8,6]; final 6↔7 → [4,2,1,5,3,6,8,7], pivot at index 5." },
        { t: "[4, 2, 1, 5, 3, 6, 7, 8]", c: false, p: "Algorithms · Quicksort", e: "The right part is not sorted by partitioning; the final swap puts 7 (from index 5) at the end: …, 8, 7." },
        { t: "[2, 1, 3, 4, 5, 6, 8, 7]", c: false, p: "Algorithms · Quicksort", e: "Partition does not sort the left part; it only places elements ≤ 6 before the pivot in the order the swaps leave them." },
        { t: "[4, 2, 1, 3, 5, 6, 8, 7]", c: false, p: "Algorithms · Quicksort", e: "5 is swapped into index 3 before 3 is reached, so 5 precedes 3." },
        { t: "[3, 2, 4, 5, 1, 6, 7, 8]", c: false, p: "Algorithms · Quicksort", e: "Not produced by Lomuto partitioning; the correct result is [4, 2, 1, 5, 3, 6, 8, 7]." }
      ]
    },
    {
      id: "X3-19",
      section: "Sorting · Inversions",
      q: "Let A = [6, 2, 5, 1, 4, 3]. Which of the following statements are true?",
      options: [
        { t: "A has 10 inversions", c: true, p: "Algorithms · Inversions", e: "6 → 5 pairs, 2 → 1, 5 → 3, 1 → 0, 4 → 1: total 10." },
        { t: "Bubble sort (ascending) performs exactly 9 swaps on A", c: false, p: "Algorithms · Bubble sort", e: "Each adjacent swap removes exactly one inversion, so bubble sort makes 10 swaps." },
        { t: "Selection sort performs 15 key comparisons on A", c: true, p: "Algorithms · Selection sort", e: "Selection sort always makes n(n − 1)/2 = 6·5/2 = 15 comparisons." },
        { t: "Selection sort performs exactly 5 swaps on A (not counting swaps of an element with itself)", c: false, p: "Algorithms · Selection sort", e: "Swaps: 6↔1, (2 in place), 5↔3, 6↔4, 6↔5 → 4 swaps." },
        { t: "The maximum number of inversions in any array of 6 distinct keys is 30", c: false, p: "Algorithms · Inversions", e: "The maximum (reverse order) is C(6, 2) = 15." }
      ]
    },
    {
      id: "X3-20",
      section: "Binary search",
      q: "A sorted array holds 10, 20, 30, …, 150 at indices 0..14. Binary search uses mid = ⌊(lo + hi)/2⌋ and compares the key with A[mid] (three-way). Searching for the key 85 (not present), which sequence of array elements is probed?",
      options: [
        { t: "80, 120, 100, 90", c: true, p: "Algorithms · Binary search", e: "mid 7 → 80 (go right, lo=8); mid 11 → 120 (hi=10); mid 9 → 100 (hi=8); mid 8 → 90 (hi=7 < lo) → not found after 4 probes." },
        { t: "80, 120, 100, 90, 85", c: false, p: "Algorithms · Binary search", e: "85 is not in the array, so it can never be probed." },
        { t: "70, 110, 90", c: false, p: "Algorithms · Binary search", e: "The first mid is index ⌊(0+14)/2⌋ = 7, value 80, not 70." },
        { t: "80, 120, 90", c: false, p: "Algorithms · Binary search", e: "After 120 the range is indices 8..10, so the next probe is index 9 (100)." },
        { t: "80, 90", c: false, p: "Algorithms · Binary search", e: "After 80 the range is 8..14 and mid = 11 (120), not index 8." }
      ]
    },
    {
      id: "X3-21",
      section: "Divide and conquer",
      q: "Which of the following divide-and-conquer recurrences are stated correctly?",
      options: [
        { t: "Merge sort: T(n) = 2T(n/2) + Θ(n)", c: true, p: "Algorithms · Divide and conquer", e: "Two halves plus a linear merge → Θ(n log n)." },
        { t: "Strassen's matrix multiplication: T(n) = 7T(n/2) + Θ(n²)", c: true, p: "Algorithms · Strassen", e: "7 half-size products plus Θ(n²) additions → Θ(n^(log₂7)) ≈ Θ(n^2.81)." },
        { t: "Karatsuba multiplication: T(n) = 4T(n/2) + Θ(n)", c: false, p: "Algorithms · Karatsuba", e: "Karatsuba uses only 3 half-size products: T(n) = 3T(n/2) + Θ(n) = Θ(n^1.585). 4T(n/2) is the naive Θ(n²) split." },
        { t: "Binary search: T(n) = 2T(n/2) + Θ(1)", c: false, p: "Algorithms · Binary search", e: "Only one half is searched: T(n) = T(n/2) + Θ(1) = Θ(log n). 2T(n/2) + 1 would be Θ(n)." },
        { t: "Closest pair of points (with presorting): T(n) = 2T(n/2) + Θ(n²)", c: false, p: "Algorithms · Closest pair", e: "The strip check is linear: T(n) = 2T(n/2) + Θ(n) = Θ(n log n)." }
      ]
    },
    {
      id: "X3-22",
      section: "Algorithm design paradigms",
      q: "Which of the following algorithm–paradigm pairs are correctly matched?",
      options: [
        { t: "Dijkstra's shortest paths — greedy", c: true, p: "Algorithms · Greedy algorithms", e: "Repeatedly settles the unvisited vertex with the smallest tentative distance." },
        { t: "Floyd–Warshall all-pairs shortest paths — dynamic programming", c: true, p: "Algorithms · Dynamic programming", e: "d_k[i][j] = min(d_{k−1}[i][j], d_{k−1}[i][k] + d_{k−1}[k][j])." },
        { t: "Merge sort — divide and conquer", c: true, p: "Algorithms · Divide and conquer", e: "Divide into halves, conquer recursively, combine by merging." },
        { t: "Huffman coding — greedy", c: true, p: "Algorithms · Greedy algorithms", e: "Always merges the two lowest-frequency trees." },
        { t: "Kruskal's minimum spanning tree — dynamic programming", c: false, p: "Algorithms · Greedy algorithms", e: "Kruskal is greedy: add the cheapest edge that does not form a cycle." }
      ]
    },
    {
      id: "X3-23",
      section: "Dynamic programming",
      q: "Which of the following statements about dynamic programming are true?",
      options: [
        { t: "It requires optimal substructure: an optimal solution contains optimal solutions to subproblems", c: true, p: "Algorithms · Dynamic programming", e: "One of the two hallmarks of problems suited to DP." },
        { t: "It is useful when subproblems overlap, i.e. the same subproblem recurs many times", c: true, p: "Algorithms · Dynamic programming", e: "Storing each subproblem's answer once avoids exponential recomputation." },
        { t: "It requires the greedy-choice property", c: false, p: "Algorithms · Greedy algorithms", e: "The greedy-choice property is what greedy algorithms need; DP considers all choices." },
        { t: "Memoization is a top-down form of DP that caches the results of recursive calls", c: true, p: "Algorithms · Dynamic programming", e: "Top-down with a table vs. bottom-up tabulation; same asymptotic work." },
        { t: "Every DP algorithm runs in time polynomial in the input size", c: false, p: "Algorithms · Dynamic programming", e: "0/1 knapsack DP is O(nW), pseudo-polynomial: W is exponential in its bit length." }
      ]
    },
    {
      id: "X3-24",
      section: "Dynamic programming · LCS",
      q: "Let X = GTACGTA and Y = TCAGTAG. Which of the following statements about their longest common subsequence (LCS) are true?",
      options: [
        { t: "The LCS length is 4", c: false, p: "Algorithms · Longest common subsequence", e: "The DP table gives L[7][7] = 5 (e.g. TAGTA)." },
        { t: "The LCS length is 5", c: true, p: "Algorithms · Longest common subsequence", e: "Computed with L[i][j] = L[i−1][j−1] + 1 if x_i = y_j else max(L[i−1][j], L[i][j−1]); result 5." },
        { t: "TAGTA is a longest common subsequence", c: true, p: "Algorithms · Longest common subsequence", e: "GTACGTA: T(2) A(3) G(5) T(6) A(7); TCAGTAG: T(1) A(3) G(4) T(5) A(6); length 5 = optimum." },
        { t: "TACGT is a common subsequence", c: false, p: "Algorithms · Longest common subsequence", e: "It is a subsequence of X but not of Y: after T, A (pos 3) in Y there is no C left." },
        { t: "The LCS of these two strings is unique", c: false, p: "Algorithms · Longest common subsequence", e: "TCGTA is another common subsequence of length 5 (X: T,C,G,T,A; Y: T,C,G,T,A)." }
      ]
    },
    {
      id: "X3-25",
      section: "Dynamic programming · Knapsack",
      q: "Knapsack capacity W = 10. Items (weight, value): A (6, 30), B (5, 20), C (5, 20), D (2, 6). Which of the following statements are true?",
      options: [
        { t: "The optimal 0/1 knapsack value is 40", c: true, p: "Algorithms · 0/1 knapsack", e: "B + C: weight 10, value 40. A + D is only 36; A with B or C is overweight (11)." },
        { t: "The optimal fractional knapsack value is 46", c: true, p: "Algorithms · Fractional knapsack", e: "Ratios A 5, B 4, C 4, D 3. Take A (6, 30) then 4/5 of B (16) = 46." },
        { t: "Greedy by value/weight ratio gives the optimal 0/1 value 40 here", c: false, p: "Algorithms · Greedy algorithms", e: "Greedy takes A (cap 4 left), skips B and C, takes D: 36 < 40. Greedy by ratio is not optimal for 0/1." },
        { t: "The O(nW) DP for 0/1 knapsack is a polynomial-time algorithm in the input size", c: false, p: "Algorithms · 0/1 knapsack", e: "Pseudo-polynomial: W is encoded in log W bits; 0/1 knapsack (decision) is NP-complete." },
        { t: "Fractional knapsack is solved optimally by the ratio greedy algorithm", c: true, p: "Algorithms · Fractional knapsack", e: "Exchange argument; O(n log n) for sorting by ratio." }
      ]
    },
    {
      id: "X3-26",
      section: "Dynamic programming · Coin change",
      q: "Coin denominations are {1, 3, 4} (unlimited supply), target amount 10. Which of the following statements are true?",
      options: [
        { t: "The greedy (largest coin first) method uses 4 coins", c: true, p: "Algorithms · Greedy algorithms", e: "4 + 4 + 1 + 1 = 10: four coins." },
        { t: "The minimum number of coins is 3", c: true, p: "Algorithms · Coin change", e: "4 + 3 + 3 = 10; DP: C(a) = 1 + min(C(a−1), C(a−3), C(a−4)) gives C(10) = 3. Two coins cannot reach 10 (max 8)." },
        { t: "There are exactly 7 ways (order not mattering) to make 10", c: false, p: "Algorithms · Coin change", e: "Counting DP gives 8: {4,4,1,1}, {4,3,3}, {4,3,1,1,1}, {4,1×6}, {3,3,3,1}, {3,3,1×4}, {3,1×7}, {1×10}." },
        { t: "For this coin system greedy is optimal for every amount 1..10", c: false, p: "Algorithms · Greedy algorithms", e: "Fails at 6 (greedy 4+1+1 = 3 coins vs 3+3 = 2) and at 10." },
        { t: "The minimum-coin DP runs in O(k·A) time for k denominations and amount A", c: true, p: "Algorithms · Coin change", e: "A table entries, each taking the min over k coins." }
      ]
    },
    {
      id: "X3-27",
      section: "Dynamic programming · Edit distance",
      q: "Using edit distance with unit-cost insertion, deletion and substitution (Levenshtein distance), which of the following values are correct?",
      options: [
        { t: "BREAD → BEARD: 2", c: true, p: "Algorithms · Edit distance", e: "Delete R (BEAD), insert R after A (BEARD). Three substitutions would cost 3." },
        { t: "SUNDAY → SATURDAY: 3", c: true, p: "Algorithms · Edit distance", e: "Insert A, insert T, substitute N→R." },
        { t: "PLANE → PLANET: 1", c: true, p: "Algorithms · Edit distance", e: "A single insertion of T at the end." },
        { t: "HORSE → ROS: 3", c: true, p: "Algorithms · Edit distance", e: "H→R, delete R, delete E." },
        { t: "STONE → TONES: 1", c: false, p: "Algorithms · Edit distance", e: "Delete S at the front and insert S at the end: 2 (the lengths are equal but every position differs)." }
      ]
    },
    {
      id: "X3-28",
      section: "Dynamic programming · Matrix-chain",
      q: "Matrices A1 (5×10), A2 (10×3), A3 (3×12), A4 (12×5) are multiplied. Multiplying a p×q by a q×r matrix costs pqr scalar multiplications. What is the **minimum** total cost of computing A1A2A3A4?",
      options: [
        { t: "405", c: true, p: "Algorithms · Matrix-chain multiplication", e: "((A1A2)(A3A4)): 5·10·3 = 150, 3·12·5 = 180, 5·3·5 = 75 → 405, the DP minimum." },
        { t: "330", c: false, p: "Algorithms · Matrix-chain multiplication", e: "330 is the optimal cost of the sub-chain A2A3A4 only, m[2,4]." },
        { t: "580", c: false, p: "Algorithms · Matrix-chain multiplication", e: "Cost of (A1(A2(A3A4))): 180 + 150 + 250 = 580." },
        { t: "630", c: false, p: "Algorithms · Matrix-chain multiplication", e: "Cost of (((A1A2)A3)A4): 150 + 180 + 300 = 630." },
        { t: "1210", c: false, p: "Algorithms · Matrix-chain multiplication", e: "Cost of (A1((A2A3)A4)): 360 + 600 + 250 = 1210." }
      ]
    },
    {
      id: "X3-29",
      section: "Dynamic programming · Memoization",
      q: "fib(n) returns n for n ≤ 1 and fib(n − 1) + fib(n − 2) otherwise. Counting the initial call, which of the following statements are true?",
      options: [
        { t: "The naive recursive version takes exponential time", c: true, p: "Algorithms · Dynamic programming", e: "Number of calls = 2F(n+1) − 1 = Θ(φ^n), φ ≈ 1.618." },
        { t: "With memoization it takes Θ(n) time", c: true, p: "Algorithms · Dynamic programming", e: "Each fib(k), k = 0..n, is computed once." },
        { t: "The naive call fib(5) makes 15 calls in total", c: true, p: "Algorithms · Recursion", e: "calls(n) = 1 + calls(n−1) + calls(n−2), calls(0) = calls(1) = 1 → 1, 1, 3, 5, 9, 15." },
        { t: "A bottom-up version needs only O(1) extra space", c: true, p: "Algorithms · Dynamic programming", e: "Keep just the last two values." },
        { t: "The naive call fib(6) makes 25 calls in total", c: true, p: "Algorithms · Recursion", e: "calls(6) = 1 + calls(5) + calls(4) = 1 + 15 + 9 = 25." }
      ]
    },
    {
      id: "X3-30",
      section: "Greedy · Activity selection",
      q: "Activities (start, finish): A(1,3), B(2,5), C(4,7), D(1,8), E(5,9), F(8,10), G(9,11), H(11,14), I(13,16). Two activities are compatible if one finishes no later than the other starts. Which set does the **earliest-finish-time** greedy algorithm select?",
      options: [
        { t: "{A, C, F, H}", c: true, p: "Algorithms · Activity selection", e: "A (f=3) → first start ≥ 3 by finish order is C (4,7) → F (8,10) → H (11,14); I starts at 13 < 14. 4 activities, which is optimal." },
        { t: "{A, C, G, I}", c: false, p: "Algorithms · Activity selection", e: "Also a maximum-size compatible set, but the greedy picks F (finish 10) before G (finish 11), then H." },
        { t: "{A, B, F, H}", c: false, p: "Algorithms · Activity selection", e: "A (1,3) and B (2,5) overlap." },
        { t: "{A, C, F, H, I}", c: false, p: "Algorithms · Activity selection", e: "H (11,14) and I (13,16) overlap; the maximum is 4." },
        { t: "{D, G, I}", c: false, p: "Algorithms · Activity selection", e: "Compatible but only 3 activities; greedy never chooses D (finish 8) because A finishes first." }
      ]
    },
    {
      id: "X3-31",
      section: "Greedy algorithms",
      q: "For which of the following problems is the stated greedy strategy **guaranteed** to give an optimal solution?",
      options: [
        { t: "Fractional knapsack — take items in decreasing value/weight ratio", c: true, p: "Algorithms · Fractional knapsack", e: "Exchange argument: any optimal solution can be transformed to the greedy one." },
        { t: "0/1 knapsack — take items in decreasing value/weight ratio", c: false, p: "Algorithms · 0/1 knapsack", e: "Fails: e.g. W = 10, (6, 30), (5, 20), (5, 20): greedy 30, optimum 40." },
        { t: "Activity selection — choose the compatible activity that finishes earliest", c: true, p: "Algorithms · Activity selection", e: "Greedy-choice property holds: the earliest finisher can always be in some optimal schedule." },
        { t: "Optimal prefix code — Huffman's merge of the two least-frequent trees", c: true, p: "Algorithms · Huffman coding", e: "Huffman codes are provably optimal among prefix codes." },
        { t: "Single-source shortest paths with negative edge weights — Dijkstra's algorithm", c: false, p: "Algorithms · Shortest paths", e: "A settled vertex may later be improved via a negative edge; use Bellman–Ford." }
      ]
    },
    {
      id: "X3-32",
      section: "Backtracking & branch-and-bound",
      q: "Which of the following statements about backtracking and branch-and-bound are true?",
      options: [
        { t: "Backtracking abandons a partial solution as soon as it cannot be extended to a valid solution", c: true, p: "Algorithms · Backtracking", e: "This pruning of the state-space tree is the defining idea." },
        { t: "Backtracking usually explores the state-space tree depth-first", c: true, p: "Algorithms · Backtracking", e: "It extends one partial solution at a time and backs up on failure." },
        { t: "The 4-queens problem has exactly 2 solutions", c: true, p: "Algorithms · Backtracking", e: "Column positions per row (2,4,1,3) and (3,1,4,2); verified by exhaustive search." },
        { t: "Branch-and-bound prunes a node when its bound shows it cannot beat the best solution found so far", c: true, p: "Algorithms · Branch and bound", e: "Used for optimization problems (e.g. TSP, knapsack)." },
        { t: "In branch-and-bound for 0/1 knapsack, the fractional-knapsack value of the remaining items can serve as an upper bound", c: true, p: "Algorithms · Branch and bound", e: "The LP (fractional) relaxation is never worse than any 0/1 completion." }
      ]
    },
    {
      id: "X3-33",
      section: "P and NP",
      q: "Which of the following statements about complexity classes are true?",
      options: [
        { t: "NP-complete = NP ∩ NP-hard", c: true, p: "Algorithms · NP-completeness", e: "A problem is NP-complete iff it is in NP and every NP problem reduces to it." },
        { t: "If any NP-complete problem is solvable in polynomial time, then P = NP", c: true, p: "Algorithms · NP-completeness", e: "Every NP problem reduces to it in polynomial time, so all of NP would be in P." },
        { t: "The halting problem is NP-hard but not in NP", c: true, p: "Algorithms · NP-completeness", e: "SAT reduces to it (build a program that halts iff it finds a satisfying assignment), but it is undecidable, so not in NP." },
        { t: "P ⊆ NP", c: true, p: "Algorithms · Complexity classes", e: "A polynomial-time decider is also a polynomial-time verifier (ignore the certificate)." },
        { t: "It has been proven that P ≠ NP", c: false, p: "Algorithms · Complexity classes", e: "Still an open problem." }
      ]
    },
    {
      id: "X3-34",
      section: "P and NP · Reductions",
      q: "Let A ≤p B mean A is polynomial-time reducible to B. Which of the following statements are true?",
      options: [
        { t: "To prove a new problem B is NP-hard, reduce a known NP-complete problem A to B (A ≤p B)", c: true, p: "Algorithms · Reductions", e: "B is then at least as hard as A, hence as hard as all of NP." },
        { t: "If A ≤p B and B ∈ P, then A ∈ P", c: true, p: "Algorithms · Reductions", e: "Transform the instance in polynomial time and run B's polynomial algorithm." },
        { t: "If A ≤p B and A ∈ P, then B ∈ P", c: false, p: "Algorithms · Reductions", e: "Wrong direction: an easy problem can reduce to a hard one (e.g. anything in P reduces to SAT)." },
        { t: "≤p is symmetric: A ≤p B implies B ≤p A", c: false, p: "Algorithms · Reductions", e: "Not symmetric (e.g. 2-SAT ≤p halting problem, but not conversely); it is reflexive and transitive." },
        { t: "Hamiltonian cycle ≤p TSP (decision version), so TSP decision is NP-hard", c: true, p: "Algorithms · NP-complete problems", e: "Give graph edges cost 1 and non-edges cost 2; a tour of cost ≤ n exists iff a Hamiltonian cycle exists." }
      ]
    },
    {
      id: "X3-35",
      section: "P and NP · NP-complete problems",
      q: "Which of the following decision problems are NP-complete?",
      options: [
        { t: "3-SAT", c: true, p: "Algorithms · NP-complete problems", e: "SAT is NP-complete (Cook–Levin) and SAT ≤p 3-SAT." },
        { t: "Clique: does G have a clique of size ≥ k?", c: true, p: "Algorithms · NP-complete problems", e: "Classic reduction 3-SAT ≤p Clique." },
        { t: "Vertex cover: does G have a vertex cover of size ≤ k?", c: true, p: "Algorithms · NP-complete problems", e: "S is a vertex cover of G iff V − S is a clique in the complement graph." },
        { t: "Hamiltonian cycle: does G have a cycle visiting every vertex exactly once?", c: true, p: "Algorithms · NP-complete problems", e: "One of Karp's 21 NP-complete problems." },
        { t: "Subset sum: does some subset of the given integers sum exactly to t?", c: true, p: "Algorithms · NP-complete problems", e: "NP-complete (weakly; it has a pseudo-polynomial DP)." }
      ]
    },
    {
      id: "X3-36",
      section: "P and NP · Polynomial problems",
      q: "Which of the following problems are **known** to be solvable in polynomial time?",
      options: [
        { t: "2-SAT", c: true, p: "Algorithms · Polynomial-time problems", e: "Linear time via the implication graph and strongly connected components." },
        { t: "Single-source shortest paths with non-negative edge weights", c: true, p: "Algorithms · Shortest paths", e: "Dijkstra's algorithm, O((V + E) log V) with a binary heap." },
        { t: "Minimum spanning tree", c: true, p: "Algorithms · Minimum spanning trees", e: "Kruskal or Prim, O(E log V)." },
        { t: "2-coloring (is the graph bipartite?)", c: true, p: "Algorithms · Graph coloring", e: "BFS/DFS assigning alternating colours, O(V + E)." },
        { t: "3-coloring", c: false, p: "Algorithms · NP-complete problems", e: "NP-complete; no polynomial algorithm is known (one would imply P = NP)." }
      ]
    }
  ]
});
