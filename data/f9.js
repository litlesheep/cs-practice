/*
 * Foundations Ch 9 — Efficiency of Algorithms
 */
QuizBank.register({
  id: "f9",
  title: "Foundations Ch 9 — Efficiency of Algorithms",
  pdfOffset: 238,
  questions: [
    {
      id: "F9-01",
      section: "9.1 Definition",
      q: "Which of the following statements about how the textbook measures the efficiency of an algorithm are true?",
      options: [
        { t: "Efficiency is based on how many times an action is repeated.", c: true, p: 239, e: "Repetition (loops or recursion) is what consumes computer time, so efficiency is measured by the number of repetitions." },
        { t: "The sequence and decision constructs consume most of the running time.", c: false, p: 239, e: "The book says sequence and decision do not use much computer time; repetition does." },
        { t: "In f(n), n is the parameter that controls the loop (or recursion) and f(n) is how many times the loop repeats or the function is called.", c: true, p: 240, e: "This is exactly the book's definition of f(n)." },
        { t: "An algorithm with no loop and no recursion is not a concern for efficiency analysis.", c: true, p: 245, e: "Chapter summary: we need not worry about algorithms that use neither loops nor recursion (they run in constant time)." },
        { t: "Efficiency is measured by the number of lines in the program's source code.", c: false, p: 239, e: "Code length is irrelevant; a 3-line loop can repeat millions of times. Efficiency counts repetitions as a function of n." }
      ]
    },
    {
      id: "F9-02",
      section: "9.2.1 Logarithmic algorithm",
      q: "For the logarithmic loop below, which of the following (n, number of times body executes) pairs are correct?",
      code: "i = 1;\nwhile (i <= n)\n{\n    body;\n    i = i * 2;\n}",
      options: [
        { t: "n = 1: 1 time", c: true, p: 240, e: "i = 1 only (then i = 2 > 1). Count = floor(log2 n) + 1 = 1." },
        { t: "n = 3: 2 times", c: true, p: 240, e: "i = 1, 2 (then 4 > 3). floor(log2 3) + 1 = 2." },
        { t: "n = 8: 4 times", c: true, p: 240, e: "i = 1, 2, 4, 8. floor(log2 8) + 1 = 4." },
        { t: "n = 1000: 10 times", c: true, p: 240, e: "i = 1, 2, 4, ..., 512 (next 1024 > 1000): 10 values. floor(log2 1000) + 1 = 9 + 1 = 10." },
        { t: "n = 1024: 11 times", c: true, p: 240, e: "i = 1, 2, ..., 1024 = 2^10: 11 values. floor(log2 1024) + 1 = 11. The book simplifies this to f(n) = log2 n." }
      ]
    },
    {
      id: "F9-03",
      section: "9.2.1 Logarithmic algorithm",
      q: "For the loop below with n = 1000 (integer division), which of the following statements are true?",
      code: "i = n;\nwhile (i >= 1)\n{\n    body;\n    i = i / 2;\n}",
      options: [
        { t: "body executes 9 times.", c: false, p: 240, e: "i = 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1 → 10 values, not 9." },
        { t: "body executes 10 times.", c: true, p: 240, e: "i = 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1 (then 0 < 1): 10 iterations = floor(log2 1000) + 1." },
        { t: "body executes 500 times.", c: false, p: 240, e: "500 would be a linear loop with step 2 (n/2); halving the counter gives a logarithmic count." },
        { t: "Its **tightest** Big-O is O(log n), like the multiply-by-2 loop.", c: true, p: 244, e: "Dividing the counter by 2 each time is the mirror image of multiplying by 2: about log2 n iterations → O(log n)." },
        { t: "Its **tightest** Big-O is O(n).", c: false, p: 244, e: "O(n) is an upper bound but not the tightest; the counter halves each time, so the count is logarithmic." }
      ]
    },
    {
      id: "F9-04",
      section: "9.2.2 Linear algorithm",
      q: "With n = 1000, which of the following loops execute their body **exactly 1000** times?",
      options: [
        { t: "for (i = 1; i <= n; i++)", c: true, p: 241, e: "i = 1..1000: 1000 iterations (the book's linear loop, f(n) = n)." },
        { t: "for (i = 0; i < n; i++)", c: true, p: 241, e: "i = 0..999: 1000 iterations." },
        { t: "for (i = 0; i <= n; i++)", c: false, p: 241, e: "i = 0..1000: 1001 iterations (off by one)." },
        { t: "for (i = 1; i < n; i++)", c: false, p: 241, e: "i = 1..999: 999 iterations." },
        { t: "for (i = 1; i <= n; i += 2)", c: false, p: 241, e: "i = 1, 3, ..., 999: 500 iterations. Still linear O(n), but not 1000 times." }
      ]
    },
    {
      id: "F9-05",
      section: "9.2.3 Linear logarithmic algorithm",
      q: "The textbook presents the dependent nested loop below as its example of a 'linear logarithmic' algorithm. Counting the actual iterations, which of the following statements are true?",
      code: "for (int i = 1; i <= n; i++)\n{\n    for (int j = i; j <= n; j++)\n    {\n        body;\n    }\n}",
      options: [
        { t: "For n = 10, body executes 55 times.", c: true, p: 241, e: "Inner loop runs n − i + 1 times: 10 + 9 + ... + 1 = 55." },
        { t: "For n = 1000, body executes 500,500 times.", c: true, p: 241, e: "n(n+1)/2 = 1000 × 1001 / 2 = 500,500." },
        { t: "The exact count is n(n + 1)/2.", c: true, p: 242, e: "Sum of (n − i + 1) for i = 1..n = n + (n−1) + ... + 1 = n(n+1)/2." },
        { t: "Its **tightest** Big-O is O(n²), even though the book labels it n log2 n.", c: true, p: 242, e: "n(n+1)/2 = n²/2 + n/2; dropping the coefficient and lower-order term gives O(n²). The book's n log2 n label for this loop is inaccurate (standard analysis, e.g. selection sort's dependent loops, is O(n²))." },
        { t: "For n = 10, body executes 33 times (≈ 10 log2 10).", c: false, p: 242, e: "33 is the book's Figure 9.3 value for n log2 n at n = 10, but this loop actually runs 55 times." }
      ]
    },
    {
      id: "F9-06",
      section: "9.2.3 Linear logarithmic algorithm",
      q: "Which of the following loops have a **tightest** Big-O of O(n log n)?",
      code: "Loop A: for (i = 1; i <= n; i++)\n          for (j = 1; j <= n; j = j * 2)   body;\n\nLoop B: for (i = 1; i <= n; i = i * 2)\n          for (j = 1; j <= n; j++)   body;\n\nLoop C: for (i = 1; i <= n; i++)\n          for (j = i; j <= n; j++)   body;\n\nLoop D: for (i = 1; i <= n; i++)\n          for (j = 1; j <= i; j = j * 2)   body;\n\nLoop E: for (i = n; i >= 1; i = i / 2)\n          for (j = 1; j <= i; j++)   body;",
      options: [
        { t: "Loop A", c: true, p: 245, e: "n outer iterations × (floor(log2 n)+1) inner iterations → O(n log n). This matches the book's summary: one loop repeated n times, the other log2 n times." },
        { t: "Loop B", c: true, p: 245, e: "(floor(log2 n)+1) outer iterations × n inner iterations → O(n log n); the order of the two loops does not matter." },
        { t: "Loop C", c: false, p: 241, e: "Dependent loop j = i..n runs n(n+1)/2 times → O(n²) (for n = 1000: 500,500)." },
        { t: "Loop D", c: true, p: 245, e: "Inner loop runs floor(log2 i)+1 times; summing over i = 1..n gives about log2(n!) ≈ n log2 n → O(n log n) (n = 1000: 8,987 iterations)." },
        { t: "Loop E", c: false, p: 240, e: "Inner counts are n + n/2 + n/4 + ... < 2n → O(n), not O(n log n) (n = 1000: 1,994 iterations)." }
      ]
    },
    {
      id: "F9-07",
      section: "9.2.3 Linear logarithmic algorithm",
      q: "How many times is body executed when n = 1000?",
      code: "for (i = 1; i <= n; i++)\n{\n    for (j = 1; j <= n; j = j * 2)\n    {\n        body;\n    }\n}",
      options: [
        { t: "9,966", c: false, p: 242, e: "This is n·log2 n = 1000 × 9.966 rounded; the real count uses the integer number of inner iterations (10), not log2 1000." },
        { t: "10,000", c: true, p: 242, e: "Inner loop: j = 1, 2, 4, ..., 512 → 10 iterations; outer loop 1000 iterations; 1000 × 10 = 10,000." },
        { t: "11,000", c: false, p: 242, e: "Would require 11 inner iterations; that happens only when n ≥ 1024." },
        { t: "500,500", c: false, p: 241, e: "That is n(n+1)/2, the count of the dependent loop j = i..n." },
        { t: "1,000,000", c: false, p: 242, e: "That is n², the count of an independent quadratic double loop." }
      ]
    },
    {
      id: "F9-08",
      section: "9.2.4 Quadratic algorithm",
      q: "Consider the book's quadratic loop below. Which of the following statements are true?",
      code: "for (int i = 1; i <= n; i++)\n{\n    for (int j = 1; j <= m; j++)\n    {\n        body;\n    }\n}",
      options: [
        { t: "With n = 20 and m = 30, body executes 600 times.", c: true, p: 242, e: "The inner loop is independent of i: n × m = 20 × 30 = 600." },
        { t: "With n = m = 100, body executes 10,000 times.", c: true, p: 243, e: "f(n) = n·m = n² = 100² = 10,000." },
        { t: "With n = 20 and m = 30, body executes n + m = 50 times.", c: false, p: 242, e: "Nested loops multiply, they do not add: the inner loop runs completely for every outer iteration (600 times)." },
        { t: "When m = n, the efficiency is O(n²).", c: true, p: 244, e: "f(n) = n·n = n²; Table 9.1 lists quadratic as O(n²)." },
        { t: "If the inner condition is changed to j <= i (n = 20), body executes 400 times.", c: false, p: 241, e: "Then the inner loop runs i times: 1 + 2 + ... + 20 = 20 × 21 / 2 = 210 times (still O(n²))." }
      ]
    },
    {
      id: "F9-09",
      section: "9.2.5 Exponential",
      q: "Consider the textbook's recursive Fibonacci function. Counting every call (including the first one), which of the following statements are true?",
      code: "long fib (long num)\n{\n    if (num == 0 || num == 1)\n        return num;\n    return fib(num - 1) + fib(num - 2);\n}",
      options: [
        { t: "Computing fib(5) makes 15 calls in total.", c: true, p: 243, e: "Calls C(n) = C(n−1) + C(n−2) + 1 with C(0) = C(1) = 1: C(2)=3, C(3)=5, C(4)=9, C(5)=15." },
        { t: "fib(5) returns 5.", c: true, p: 243, e: "0, 1, 1, 2, 3, 5 → fib(5) = 5." },
        { t: "Computing fib(6) makes 25 calls in total.", c: true, p: 243, e: "C(6) = C(5) + C(4) + 1 = 15 + 9 + 1 = 25." },
        { t: "The book models its growth as f(n) = aⁿ with a ≈ 1.6.", c: true, p: 243, e: "The book writes f(n) = 1.6ⁿ for Fibonacci; the ratio C(n+1)/C(n) tends to the golden ratio ≈ 1.618." },
        { t: "It is a linear algorithm because each call does only a constant amount of work.", c: false, p: 243, e: "Each call spawns two more calls, so the number of calls grows exponentially (C(10) = 177), not linearly." }
      ]
    },
    {
      id: "F9-10",
      section: "9.3 Big-O Notation",
      q: "Which of the following (f(n), **tightest** Big-O) pairs are correct?",
      options: [
        { t: "f(n) = 3n² + 1000n + 7 → O(n²)", c: true, p: 244, e: "Drop coefficients and lower-order terms: the n² term dominates for large n." },
        { t: "f(n) = 100n + n log2 n → O(n)", c: false, p: 244, e: "n log n grows faster than n, so f(n) is O(n log n)." },
        { t: "f(n) = 2ⁿ + n¹⁰ → O(n¹⁰)", c: false, p: 244, e: "An exponential term eventually dominates any polynomial: f(n) is O(2ⁿ)." },
        { t: "f(n) = 50 log2 n + 3 → O(log n)", c: true, p: 244, e: "The coefficient 50 and constant 3 are dropped, leaving O(log n)." },
        { t: "f(n) = (n + 1)(n − 1)/2 → O(n)", c: false, p: 244, e: "(n² − 1)/2 → O(n²) after dropping the 1/2 and the constant." }
      ]
    },
    {
      id: "F9-11",
      section: "9.3 Big-O Notation",
      q: "Consider the functions log(n!), 1001^(log n), (n − 10)!, and n·2ⁿ. Which of the following statements are true for large n?",
      options: [
        { t: "(n − 10)! grows faster than n·2ⁿ.", c: true, p: 244, e: "(n−10)! contains ever-larger factors, so it eventually beats any c·aⁿ (n = 100: log2 ≈ 459 vs ≈ 107). Factorial growth is not in the textbook." },
        { t: "1001^(log2 n) equals n^(log2 1001) ≈ n^9.97, a polynomial.", c: true, p: 244, e: "a^(log b) = b^(log a). With log base 10 it would be ≈ n^3.0 — a polynomial either way." },
        { t: "log(n!) grows like n log n.", c: true, p: 244, e: "log(n!) = log 1 + log 2 + ... + log n, which is Θ(n log n) (Stirling; not in the textbook)." },
        { t: "n·2ⁿ grows slower than 1001^(log n).", c: false, p: 244, e: "n·2ⁿ is exponential; 1001^(log n) is only a polynomial (≈ n^9.97), so n·2ⁿ grows faster." },
        { t: "In descending order of growth rate: (n − 10)!, n·2ⁿ, 1001^(log n), log(n!).", c: true, p: 244, e: "Factorial > exponential > polynomial (n^9.97) > n log n." }
      ]
    },
    {
      id: "F9-12",
      section: "9.2.6 Summary",
      q: "Which of the following orderings of growth rates (from slowest to fastest, for large n) are correct?",
      options: [
        { t: "log n < n < n log n < n² < 2ⁿ", c: true, p: 244, e: "This is the order of the curves in Figure 9.6 and of Table 9.1 (logarithmic, linear, linear logarithmic, quadratic, exponential)." },
        { t: "n < log n < n log n", c: false, p: 244, e: "log n grows more slowly than n (e.g. n = 1024: log2 n = 10)." },
        { t: "n log n < n² < 2ⁿ < n!", c: true, p: 244, e: "n! grows faster than 2ⁿ (factorial is not in the textbook)." },
        { t: "n² < n log n", c: false, p: 244, e: "n log n / n² = log n / n → 0, so n log n is slower-growing than n²." },
        { t: "1 < log n < n", c: true, p: 244, e: "A constant-time algorithm (O(1), not in Table 9.1) is better than logarithmic, which is better than linear." }
      ]
    },
    {
      id: "F9-13",
      section: "9.3 Big-O Notation",
      q: "Which of the following statements are **NOT** true?",
      options: [
        { t: "O(aⁿ) (a > 1) is a polynomial growth rate.", c: true, p: 244, e: "NOT true → select it. aⁿ is exponential (n is in the exponent); Table 9.1 labels the row 'Polynomial', but the chapter itself calls aⁿ exponential." },
        { t: "For large n, a logarithmic algorithm is more efficient than a linear algorithm.", c: false, p: 245, e: "True (so not selected): the book says a logarithmic algorithm is much better than a linear one." },
        { t: "Replacing an O(n²) solution by an O(n log n) solution saves computer time for large n.", c: false, p: 245, e: "True (so not selected): finding a more efficient class saves computer time." },
        { t: "An O(n²) algorithm is faster than an O(2ⁿ) algorithm for every input size n.", c: true, p: 244, e: "NOT true → select it. Big-O ignores constants: e.g. 1000n² = 100,000 > 2ⁿ = 1,024 at n = 10; the O(n²) algorithm wins only for large n." },
        { t: "O(n log n) lies between O(n) and O(n²).", c: false, p: 244, e: "True (so not selected): see the order in Figure 9.6 / Table 9.1." }
      ]
    },
    {
      id: "F9-14",
      section: "9.3 Big-O Notation",
      q: "A recursive function's running time satisfies T(n) = T(n − 1) + 1 with T(1) = 1. What is the **tightest** Big-O of T(n)?",
      options: [
        { t: "O(1)", c: false, p: 244, e: "T(n) grows with n (T(100) = 100), so it is not constant." },
        { t: "O(log n)", c: false, p: 244, e: "O(log n) would be T(n) = T(n/2) + 1 (halving each step, like binary search)." },
        { t: "O(n)", c: true, p: 244, e: "Unrolling: T(n) = T(n−1) + 1 = T(n−2) + 2 = ... = T(1) + (n−1) = n → O(n), the same as a linear loop. (Recurrence solving is not in the textbook.)" },
        { t: "O(n log n)", c: false, p: 244, e: "O(n log n) would be e.g. T(n) = 2T(n/2) + n (merge sort; not in the textbook)." },
        { t: "O(2ⁿ)", c: false, p: 243, e: "Exponential growth needs two (or more) recursive calls per step, like Fibonacci's T(n) = T(n−1) + T(n−2) + 1." }
      ]
    },
    {
      id: "F9-15",
      section: "9.5 Practice Set",
      q: "For the Chapter 8 algorithms below, which of the following (algorithm, worst-case Big-O) pairs are correct?",
      options: [
        { t: "Summation of n numbers → O(n)", c: true, p: 246, e: "A single loop adds each of the n numbers once → linear." },
        { t: "Finding the largest of n numbers → O(n)", c: true, p: 246, e: "A single loop compares each number with the current largest once → linear." },
        { t: "Sequential search in a list of n items → O(n)", c: true, p: 246, e: "In the worst case every one of the n items is examined → linear." },
        { t: "Binary search in a sorted list of n items → O(log n)", c: true, p: 246, e: "Each comparison halves the search range, like the multiply/divide-by-2 loop → logarithmic." },
        { t: "Selection sort of n items → O(n²)", c: true, p: 246, e: "Dependent nested loops: (n−1) + (n−2) + ... + 1 = n(n−1)/2 comparisons → quadratic." }
      ]
    },
    {
      id: "F9-16",
      section: "9.2.1 Logarithmic algorithm",
      q: "With n = 1000 (integer arithmetic), which of the following statements about the loops below are true?",
      code: "Loop A: i = 1;  while (i < n)  i = i * 2;\nLoop B: i = n;  while (i > 0)  i = i / 2;\nLoop C: i = 1;  while (i <= n) i = i * 3;\nLoop D: i = 2;  while (i <= n) i = i * i;\nLoop E: for (i = 0; i < n; i = i + 5) ;",
      options: [
        { t: "Loop A repeats 10 times.", c: true, p: 240, e: "i = 1, 2, 4, ..., 512 are all < 1000 (next is 1024): 10 iterations." },
        { t: "Loop B repeats 9 times.", c: false, p: 240, e: "i = 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1 are all > 0: 10 iterations." },
        { t: "Loop C repeats 7 times.", c: true, p: 240, e: "i = 1, 3, 9, 27, 81, 243, 729 (next 2187 > 1000): 7 iterations = floor(log3 1000) + 1; still O(log n)." },
        { t: "Loop D repeats 3 times.", c: false, p: 240, e: "i = 2, 4, 16, 256 (next 65536 > 1000): 4 iterations. Squaring the counter gives O(log log n) (not in the textbook)." },
        { t: "Loop E repeats 200 times.", c: true, p: 241, e: "i = 0, 5, ..., 995: 1000/5 = 200 iterations; a step of 5 is still a linear loop, O(n)." }
      ]
    }
  ]
});
