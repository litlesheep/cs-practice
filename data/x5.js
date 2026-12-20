/*
 * Extra 5 — AIMA: Logic, Probability & Machine Learning
 */
QuizBank.register({
  id: "x5",
  title: "Extra 5 — AIMA: Logic, Probability & Machine Learning",
  pdfOffset: 0,
  questions: [
    {
      id: "X5-01",
      section: "Propositional logic",
      q: "Which of the following propositional sentences are **valid** (true in every model)?",
      options: [
        { t: "P ∨ ¬P", c: true, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "Law of the excluded middle: whichever value P takes, one disjunct is true, so it is a tautology." },
        { t: "(P ⇒ Q) ⇒ (¬Q ⇒ ¬P)", c: true, p: "AIMA 4e Ch7 · Logical equivalence", e: "An implication is equivalent to its contrapositive, so this holds in all 4 models." },
        { t: "(P ⇒ Q) ⇒ (Q ⇒ P)", c: false, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "Fails for P = false, Q = true: P ⇒ Q is true but the converse Q ⇒ P is false." },
        { t: "((P ⇒ Q) ∧ P) ⇒ Q", c: true, p: "AIMA 4e Ch7 · Inference rules", e: "This is Modus Ponens written as a sentence; it is true in every model." },
        { t: "(P ⇒ Q) ⇒ (¬P ⇒ ¬Q)", c: false, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "The 'inverse' fallacy: with P = false, Q = true, P ⇒ Q is true but ¬P ⇒ ¬Q is false." }
      ]
    },
    {
      id: "X5-02",
      section: "Propositional logic",
      q: "Which of the following statements about validity, satisfiability and entailment are true?",
      options: [
        { t: "α is valid if and only if ¬α is unsatisfiable.", c: true, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "α true in all models ⇔ ¬α true in no model." },
        { t: "KB ⊨ α if and only if KB ∧ ¬α is unsatisfiable.", c: true, p: "AIMA 4e Ch7 · Entailment", e: "This is the basis of proof by contradiction (refutation), used by resolution." },
        { t: "Every satisfiable sentence is valid.", c: false, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "Reversed: every valid sentence is satisfiable, but e.g. P is satisfiable and not valid." },
        { t: "If α is satisfiable, then ¬α is unsatisfiable.", c: false, p: "AIMA 4e Ch7 · Validity and satisfiability", e: "P and ¬P are both satisfiable. ¬α is unsatisfiable only when α is valid." },
        { t: "An unsatisfiable KB entails every sentence.", c: true, p: "AIMA 4e Ch7 · Entailment", e: "KB has no models, so 'α is true in every model of KB' holds vacuously for any α." }
      ]
    },
    {
      id: "X5-03",
      section: "Propositional logic",
      q: "Let KB = { P ⇒ Q, Q ⇒ R, P ∨ R }. Which of the following sentences are entailed by KB?",
      options: [
        { t: "R", c: true, p: "AIMA 4e Ch7 · Model checking (truth tables)", e: "Models of KB (P,Q,R) are TTT, FTT, FFT. R is true in all three, so KB ⊨ R." },
        { t: "P ⇒ R", c: true, p: "AIMA 4e Ch7 · Model checking (truth tables)", e: "True in TTT, FTT and FFT (chaining P ⇒ Q and Q ⇒ R gives P ⇒ R)." },
        { t: "Q", c: false, p: "AIMA 4e Ch7 · Model checking (truth tables)", e: "Q is false in the model FFT, so it is not entailed." },
        { t: "P ∨ Q", c: false, p: "AIMA 4e Ch7 · Model checking (truth tables)", e: "In the model FFT both P and Q are false." },
        { t: "¬P", c: false, p: "AIMA 4e Ch7 · Model checking (truth tables)", e: "In the model TTT, P is true, so ¬P is not entailed." }
      ]
    },
    {
      id: "X5-04",
      section: "Propositional logic",
      q: "Which of the following sentences are logically equivalent to P ⇒ Q?",
      options: [
        { t: "¬P ∨ Q", c: true, p: "AIMA 4e Ch7 · Logical equivalence", e: "Implication elimination: P ⇒ Q ≡ ¬P ∨ Q." },
        { t: "¬Q ⇒ ¬P", c: true, p: "AIMA 4e Ch7 · Logical equivalence", e: "Contraposition: ¬Q ⇒ ¬P ≡ Q ∨ ¬P." },
        { t: "¬(P ∧ ¬Q)", c: true, p: "AIMA 4e Ch7 · Logical equivalence", e: "De Morgan: ¬(P ∧ ¬Q) ≡ ¬P ∨ Q." },
        { t: "Q ⇒ P", c: false, p: "AIMA 4e Ch7 · Logical equivalence", e: "The converse; differs at P = false, Q = true." },
        { t: "(P ∧ Q) ∨ ¬P", c: true, p: "AIMA 4e Ch7 · Logical equivalence", e: "Distribute: (P ∨ ¬P) ∧ (Q ∨ ¬P) ≡ ¬P ∨ Q. Checked over all 4 models." }
      ]
    },
    {
      id: "X5-05",
      section: "Propositional logic",
      q: "Which of the following is a sentence in **conjunctive normal form (CNF)** that is logically equivalent to (A ∨ B) ⇒ C?",
      options: [
        { t: "(¬A ∨ C) ∧ (¬B ∨ C)", c: true, p: "AIMA 4e Ch7 · Conversion to CNF", e: "¬(A ∨ B) ∨ C ≡ (¬A ∧ ¬B) ∨ C, then distribute ∨ over ∧ to get (¬A ∨ C) ∧ (¬B ∨ C)." },
        { t: "(¬A ∧ ¬B) ∨ C", c: false, p: "AIMA 4e Ch7 · Conversion to CNF", e: "Equivalent, but not CNF: it is a disjunction that contains a conjunction (not yet distributed)." },
        { t: "A ∨ B ∨ C", c: false, p: "AIMA 4e Ch7 · Conversion to CNF", e: "Not equivalent: false when A = B = C = false, but the original is true there." },
        { t: "¬A ∨ ¬B ∨ C", c: false, p: "AIMA 4e Ch7 · Conversion to CNF", e: "This is (A ∧ B) ⇒ C, not (A ∨ B) ⇒ C; differs at A = T, B = F, C = F." },
        { t: "(A ∨ C) ∧ (B ∨ C)", c: false, p: "AIMA 4e Ch7 · Conversion to CNF", e: "Not equivalent: false when A = B = C = false, although the original is true." }
      ]
    },
    {
      id: "X5-06",
      section: "Propositional logic",
      q: "Which of the following clauses are **Horn clauses**?",
      options: [
        { t: "¬A ∨ ¬B ∨ C", c: true, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "Exactly one positive literal (C): a definite clause, equivalent to A ∧ B ⇒ C." },
        { t: "¬A ∨ B ∨ C", c: false, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "Two positive literals (B, C); a Horn clause has at most one." },
        { t: "A", c: true, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "A single positive literal is a fact, a definite (hence Horn) clause." },
        { t: "¬A ∨ ¬B", c: true, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "Zero positive literals: a goal clause, which is still Horn (at most one positive literal)." },
        { t: "A ∨ B", c: false, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "Two positive literals, so not Horn." }
      ]
    },
    {
      id: "X5-07",
      section: "Propositional logic",
      q: "Given the clauses C1 = A ∨ B, C2 = ¬A ∨ C, C3 = ¬B ∨ D, which clauses can be derived by a **single** resolution step applied to two of C1–C3?",
      options: [
        { t: "B ∨ C", c: true, p: "AIMA 4e Ch7 · Resolution", e: "Resolve C1 and C2 on A / ¬A: (A ∨ B), (¬A ∨ C) ⊢ B ∨ C." },
        { t: "A ∨ D", c: true, p: "AIMA 4e Ch7 · Resolution", e: "Resolve C1 and C3 on B / ¬B: (A ∨ B), (¬B ∨ D) ⊢ A ∨ D." },
        { t: "C ∨ D", c: false, p: "AIMA 4e Ch7 · Resolution", e: "Derivable, but only in two steps (e.g. B ∨ C, then resolve with C3). C2 and C3 have no complementary pair." },
        { t: "¬A ∨ ¬B ∨ C ∨ D", c: false, p: "AIMA 4e Ch7 · Resolution", e: "C2 and C3 cannot be resolved (no complementary literals); merging clauses is not resolution." },
        { t: "B ∨ C ∨ D", c: false, p: "AIMA 4e Ch7 · Resolution", e: "No single resolution step produces this; each step removes exactly one complementary pair from two clauses." }
      ]
    },
    {
      id: "X5-08",
      section: "Propositional logic",
      q: "Which of the following statements about inference in propositional logic are true?",
      options: [
        { t: "Forward chaining is data-driven: it starts from known facts and fires rules whose premises are satisfied.", c: true, p: "AIMA 4e Ch7 · Forward and backward chaining", e: "It adds conclusions to the KB until the query is added or nothing new can be inferred." },
        { t: "Backward chaining is goal-directed: it works back from the query to the facts that would support it.", c: true, p: "AIMA 4e Ch7 · Forward and backward chaining", e: "It only touches relevant facts, so it is often much cheaper than forward chaining." },
        { t: "Forward chaining is sound and complete for knowledge bases of definite clauses.", c: true, p: "AIMA 4e Ch7 · Forward and backward chaining", e: "Every atomic sentence entailed by a definite-clause KB is eventually derived." },
        { t: "For Horn (definite-clause) knowledge bases, entailment can be decided in time linear in the size of the KB.", c: true, p: "AIMA 4e Ch7 · Horn clauses and definite clauses", e: "Forward chaining with premise counters runs in linear time." },
        { t: "Resolution is refutation-complete for propositional logic.", c: true, p: "AIMA 4e Ch7 · Resolution", e: "If KB ∧ ¬α is unsatisfiable, resolution will derive the empty clause." }
      ]
    },
    {
      id: "X5-09",
      section: "First-order logic",
      q: "Which of the following are correct first-order translations of \"Every student who takes AI is smart\"? (∧ binds tighter than ⇒.)",
      options: [
        { t: "∀x (Student(x) ∧ Takes(x, AI) ⇒ Smart(x))", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "The natural pattern: ∀ goes with ⇒." },
        { t: "∀x (Student(x) ∧ Takes(x, AI) ∧ Smart(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Classic mistake: ∀ with ∧ says everything is a student, takes AI and is smart." },
        { t: "∃x (Student(x) ∧ Takes(x, AI) ⇒ Smart(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Too weak: satisfied by any x that is not an AI student (false premise)." },
        { t: "¬∃x (Student(x) ∧ Takes(x, AI) ∧ ¬Smart(x))", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "No AI student is not smart; equivalent to the ∀/⇒ form via ¬∃ ≡ ∀¬." },
        { t: "∀x (Student(x) ∧ (Takes(x, AI) ∨ Smart(x)))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Claims everything is a student, and wrongly uses ∨." }
      ]
    },
    {
      id: "X5-10",
      section: "First-order logic",
      q: "Which of the following are **NOT** correct translations of \"Some student failed\"?",
      options: [
        { t: "∃x (Student(x) ∧ Failed(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Correct translation (∃ goes with ∧), so it is not an answer." },
        { t: "∃x (Student(x) ⇒ Failed(x))", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "NOT correct: true as soon as some x is not a student. ∃ with ⇒ is the classic pitfall." },
        { t: "¬∀x (Student(x) ⇒ ¬Failed(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Correct: 'not every student passed (did not fail)' ≡ ∃x (Student(x) ∧ Failed(x))." },
        { t: "(∃x Student(x)) ∧ (∃y Failed(y))", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "NOT correct: the student and the one who failed may be different individuals." },
        { t: "¬∀x ¬(Student(x) ∧ Failed(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Correct: ¬∀x ¬φ ≡ ∃x φ." }
      ]
    },
    {
      id: "X5-11",
      section: "First-order logic",
      q: "Which of the following first-order sentences are **valid** (true in every interpretation)?",
      options: [
        { t: "¬∀x P(x) ⇔ ∃x ¬P(x)", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "De Morgan's rule for quantifiers." },
        { t: "∃y ∀x Loves(x, y) ⇒ ∀x ∃y Loves(x, y)", c: true, p: "AIMA 4e Ch8 · Nested quantifiers", e: "If one y is loved by everyone, then everyone loves someone (that y)." },
        { t: "∀x ∃y Loves(x, y) ⇒ ∃y ∀x Loves(x, y)", c: false, p: "AIMA 4e Ch8 · Nested quantifiers", e: "Everyone loving someone does not mean there is one person everyone loves; order of quantifiers matters." },
        { t: "∃x (P(x) ∧ Q(x)) ⇔ (∃x P(x) ∧ ∃x Q(x))", c: false, p: "AIMA 4e Ch8 · Quantifiers", e: "Only ⇒ holds; the P-witness and Q-witness may differ, so ⇐ fails." },
        { t: "∀x (P(x) ∧ Q(x)) ⇔ (∀x P(x) ∧ ∀x Q(x))", c: true, p: "AIMA 4e Ch8 · Quantifiers", e: "∀ distributes over ∧ in both directions." }
      ]
    },
    {
      id: "X5-12",
      section: "Probability",
      q: "A disease affects 1% of a population. A test detects it with probability 0.90 when present (sensitivity) and gives a false positive with probability 0.05 when absent. Which of the following are true? (D = has disease, + / − = test result.)",
      options: [
        { t: "P(+) = 0.0585", c: true, p: "AIMA 4e Ch12 · Marginalization", e: "0.01 × 0.90 + 0.99 × 0.05 = 0.009 + 0.0495 = 0.0585." },
        { t: "P(D | +) ≈ 0.154", c: true, p: "AIMA 4e Ch12 · Bayes' rule", e: "0.009 / 0.0585 ≈ 0.1538. The low base rate keeps it small." },
        { t: "P(D | +) = 0.90, the same as the sensitivity", c: false, p: "AIMA 4e Ch12 · Bayes' rule", e: "Confuses P(+ | D) with P(D | +) (base-rate fallacy); the true value is ≈ 0.154." },
        { t: "P(D | −) ≈ 0.0011", c: true, p: "AIMA 4e Ch12 · Bayes' rule", e: "0.01 × 0.10 / (1 − 0.0585) = 0.001 / 0.9415 ≈ 0.00106." },
        { t: "P(¬D | +) ≈ 0.846", c: true, p: "AIMA 4e Ch12 · Bayes' rule", e: "1 − 0.1538 ≈ 0.846: most positives are false positives." }
      ]
    },
    {
      id: "X5-13",
      section: "Probability",
      q: "Prior P(D) = 0.02. A test has sensitivity 0.95 and specificity 0.90. A patient takes the test twice and both results are positive. Assuming the two results are conditionally independent given the disease status, what is P(D | +, +)?",
      options: [
        { t: "≈ 0.162", c: false, p: "AIMA 4e Ch12 · Bayes' rule", e: "This is P(D | +) after only ONE positive: 0.019 / (0.019 + 0.098) ≈ 0.162." },
        { t: "≈ 0.648", c: true, p: "AIMA 4e Ch12 · Conditional independence", e: "0.02 × 0.95² = 0.01805; 0.98 × 0.10² = 0.0098; 0.01805 / 0.02785 ≈ 0.648." },
        { t: "≈ 0.903", c: false, p: "AIMA 4e Ch12 · Bayes' rule", e: "0.95² = 0.9025 is P(+, + | D), not the posterior." },
        { t: "0.95", c: false, p: "AIMA 4e Ch12 · Bayes' rule", e: "The sensitivity P(+ | D); ignores the prior and false positives." },
        { t: "≈ 0.018", c: false, p: "AIMA 4e Ch12 · Bayes' rule", e: "0.01805 is the unnormalized numerator P(D, +, +); it still has to be divided by P(+, +)." }
      ]
    },
    {
      id: "X5-14",
      section: "Probability",
      q: "Given the full joint distribution below over Boolean variables Toothache, Catch and Cavity, which of the following are true?",
      code: "                 toothache          ¬toothache\n               catch   ¬catch     catch   ¬catch\ncavity          0.12    0.03       0.06    0.04\n¬cavity         0.02    0.08       0.10    0.55",
      options: [
        { t: "P(cavity) = 0.25", c: true, p: "AIMA 4e Ch12 · Marginalization", e: "Sum the cavity row: 0.12 + 0.03 + 0.06 + 0.04 = 0.25." },
        { t: "P(toothache) = 0.25", c: true, p: "AIMA 4e Ch12 · Marginalization", e: "0.12 + 0.03 + 0.02 + 0.08 = 0.25." },
        { t: "P(cavity | toothache) = 0.6", c: true, p: "AIMA 4e Ch12 · Conditional probability", e: "P(cavity ∧ toothache) / P(toothache) = 0.15 / 0.25 = 0.6." },
        { t: "P(cavity ∨ toothache) = 0.40", c: false, p: "AIMA 4e Ch12 · Marginalization", e: "Inclusion–exclusion: 0.25 + 0.25 − P(cavity ∧ toothache) = 0.50 − 0.15 = 0.35. Equivalently 1 − P(¬cavity ∧ ¬toothache) = 1 − 0.65 = 0.35." },
        { t: "P(catch) = 0.30", c: true, p: "AIMA 4e Ch12 · Marginalization", e: "0.12 + 0.06 + 0.02 + 0.10 = 0.30." }
      ]
    },
    {
      id: "X5-15",
      section: "Bayesian networks",
      q: "Which of the following conditional-independence statements are guaranteed by the network structure alone (no particular CPT values assumed)?",
      options: [
        { t: "Chain A → B → C: A ⊥ C | B", c: true, p: "AIMA 4e Ch13 · Conditional independence in Bayesian networks", e: "Observing the middle node of a chain blocks the path." },
        { t: "Common cause A ← B → C: A ⊥ C | B", c: true, p: "AIMA 4e Ch13 · Conditional independence in Bayesian networks", e: "Observing the common cause blocks the path between its children." },
        { t: "Common effect A → B ← C: A ⊥ C (no evidence)", c: true, p: "AIMA 4e Ch13 · Conditional independence in Bayesian networks", e: "An unobserved collider (with no observed descendants) blocks the path, so the two causes are independent." },
        { t: "Common effect A → B ← C: A ⊥ C | B", c: false, p: "AIMA 4e Ch13 · Conditional independence in Bayesian networks", e: "Observing the collider makes the causes dependent ('explaining away')." },
        { t: "Chain A → B → C: A ⊥ C (no evidence)", c: false, p: "AIMA 4e Ch13 · Conditional independence in Bayesian networks", e: "With B unobserved, information flows along the chain; A and C are in general dependent." }
      ]
    },
    {
      id: "X5-16",
      section: "Bayesian networks",
      q: "A Bayesian network has five Boolean variables. A and B have no parents; C has parents {A, B}; D has parent {C}; E has parents {B, C}. How many independent parameters are needed to specify all the CPTs?",
      options: [
        { t: "10", c: false, p: "AIMA 4e Ch13 · Bayesian network semantics", e: "Would be correct only if E had one parent; E has two parents so its CPT needs 4 numbers." },
        { t: "12", c: true, p: "AIMA 4e Ch13 · Bayesian network semantics", e: "A: 1, B: 1, C: 2² = 4, D: 2, E: 2² = 4 → 1 + 1 + 4 + 2 + 4 = 12." },
        { t: "14", c: false, p: "AIMA 4e Ch13 · Bayesian network semantics", e: "Over-counts; each Boolean node needs 2^(#parents) independent numbers." },
        { t: "31", c: false, p: "AIMA 4e Ch13 · Bayesian network semantics", e: "That is the full joint over 5 Boolean variables: 2⁵ − 1 = 31." },
        { t: "32", c: false, p: "AIMA 4e Ch13 · Bayesian network semantics", e: "2⁵ entries in the full joint table, one of which is fixed by summing to 1." }
      ]
    },
    {
      id: "X5-17",
      section: "Naive Bayes",
      q: "A naive Bayes spam filter uses P(spam) = 0.4, P(ham) = 0.6, P(\"free\" | spam) = 0.5, P(\"free\" | ham) = 0.1, P(\"meeting\" | spam) = 0.1, P(\"meeting\" | ham) = 0.4. An email contains both \"free\" and \"meeting\" (consider only these two word features). Which of the following are true?",
      options: [
        { t: "The email is classified as ham.", c: true, p: "AIMA 4e Ch12 · Naive Bayes models", e: "spam: 0.4 × 0.5 × 0.1 = 0.020; ham: 0.6 × 0.1 × 0.4 = 0.024; ham is larger." },
        { t: "P(spam | email) ≈ 0.455", c: true, p: "AIMA 4e Ch12 · Naive Bayes models", e: "Normalize: 0.020 / (0.020 + 0.024) ≈ 0.4545." },
        { t: "The unnormalized score for spam is 0.024.", c: false, p: "AIMA 4e Ch12 · Naive Bayes models", e: "0.024 is the ham score; the spam score is 0.4 × 0.5 × 0.1 = 0.020." },
        { t: "It is classified as spam because P(\"free\" | spam) is 5 times P(\"free\" | ham).", c: false, p: "AIMA 4e Ch12 · Naive Bayes models", e: "All features and the prior combine; \"meeting\" and the higher ham prior outweigh \"free\"." },
        { t: "P(spam | email) = 0.4, equal to the prior.", c: false, p: "AIMA 4e Ch12 · Naive Bayes models", e: "The evidence changes the posterior to ≈ 0.455." }
      ]
    },
    {
      id: "X5-18",
      section: "Learning paradigms",
      q: "Which of the following task–paradigm pairings are correct?",
      options: [
        { t: "Grouping customers by purchase behaviour with k-means — unsupervised learning", c: true, p: "AIMA 4e Ch19 · Forms of learning", e: "No labels are given; the algorithm discovers structure (clusters)." },
        { t: "A game-playing agent learning from wins and losses — reinforcement learning", c: true, p: "AIMA 4e Ch22 · Reinforcement learning", e: "Feedback is a reward signal, not a labelled correct action." },
        { t: "Training on a few labelled images plus many unlabelled ones — semi-supervised learning", c: true, p: "AIMA 4e Ch19 · Forms of learning", e: "Semi-supervised learning uses a small labelled set and a large unlabelled set." },
        { t: "Predicting tomorrow's temperature from labelled historical data — supervised regression", c: true, p: "AIMA 4e Ch19 · Supervised learning", e: "Labelled examples, numeric output → regression." },
        { t: "Detecting spam from emails labelled spam/ham — supervised classification", c: true, p: "AIMA 4e Ch19 · Supervised learning", e: "Labelled examples, discrete output → classification." }
      ]
    },
    {
      id: "X5-19",
      section: "Learning paradigms",
      q: "Which of the following are **regression** (rather than classification) problems?",
      options: [
        { t: "Predicting a house's sale price", c: true, p: "AIMA 4e Ch19 · Supervised learning", e: "The output is a continuous number." },
        { t: "Predicting whether a tumour is malignant or benign", c: false, p: "AIMA 4e Ch19 · Supervised learning", e: "Two discrete classes → binary classification." },
        { t: "Predicting tomorrow's rainfall in millimetres", c: true, p: "AIMA 4e Ch19 · Supervised learning", e: "Continuous numeric output." },
        { t: "Recognising which digit (0–9) a handwritten image shows", c: false, p: "AIMA 4e Ch19 · Supervised learning", e: "Ten categories; the digits are labels, not quantities → classification." },
        { t: "Assigning news articles to one of five topics", c: false, p: "AIMA 4e Ch19 · Supervised learning", e: "Multi-class classification." }
      ]
    },
    {
      id: "X5-20",
      section: "Model evaluation",
      q: "Which of the following statements about training, validation and test sets are true?",
      options: [
        { t: "Hyperparameters (e.g. k in k-NN, learning rate) should be chosen using the validation set.", c: true, p: "AIMA 4e Ch19 · Model selection", e: "The validation set estimates performance of each candidate setting." },
        { t: "The test set should be used only for the final evaluation, not for model selection.", c: true, p: "AIMA 4e Ch19 · Model selection", e: "Tuning on the test set makes its error an optimistic (biased) estimate." },
        { t: "Training error is an unbiased estimate of the generalization error.", c: false, p: "AIMA 4e Ch19 · Model selection", e: "Training error is usually optimistic, especially for complex models that overfit." },
        { t: "In k-fold cross-validation, every example is used for validation exactly once.", c: true, p: "AIMA 4e Ch19 · Cross-validation", e: "The data are split into k folds; each fold serves once as the validation fold." },
        { t: "10-fold cross-validation trains the model 10 times.", c: true, p: "AIMA 4e Ch19 · Cross-validation", e: "Once per fold, each time on the other 9 folds." }
      ]
    },
    {
      id: "X5-21",
      section: "Overfitting",
      q: "Which of the following techniques can help reduce overfitting?",
      options: [
        { t: "Collecting more training data", c: true, p: "AIMA 4e Ch19 · Overfitting", e: "More data makes it harder to fit noise and lowers variance." },
        { t: "L2 regularization (weight decay)", c: true, p: "AIMA 4e Ch19 · Regularization", e: "Penalizing large weights favours simpler hypotheses." },
        { t: "Dropout", c: true, p: "AIMA 4e Ch21 · Dropout", e: "Randomly dropping units during training prevents co-adaptation; acts like averaging many networks." },
        { t: "Early stopping based on validation loss", c: true, p: "AIMA 4e Ch21 · Generalization", e: "Training stops when validation error starts to rise." },
        { t: "Data augmentation (e.g. random crops and flips of images)", c: true, p: "AIMA 4e Ch21 · Generalization", e: "Creates more varied training examples, effectively enlarging the training set." }
      ]
    },
    {
      id: "X5-22",
      section: "Overfitting",
      q: "Which of the following would typically **NOT** help reduce overfitting (and may make it worse)?",
      options: [
        { t: "Training for many more epochs after validation loss has started to rise", c: true, p: "AIMA 4e Ch21 · Generalization", e: "Is an answer: training longer fits the training noise even more." },
        { t: "Adding many new input features without collecting more data", c: true, p: "AIMA 4e Ch19 · Overfitting", e: "Is an answer: more features = more capacity to fit spurious patterns." },
        { t: "Pruning a decision tree", c: false, p: "AIMA 4e Ch19 · Decision tree pruning", e: "Not an answer: pruning removes irrelevant splits and does reduce overfitting." },
        { t: "Increasing the maximum depth allowed for a decision tree", c: true, p: "AIMA 4e Ch19 · Decision trees", e: "Is an answer: deeper trees can memorize the training data." },
        { t: "Increasing the L1 regularization strength λ", c: false, p: "AIMA 4e Ch19 · Regularization", e: "Not an answer: a larger λ pushes weights toward zero (sparsity), reducing complexity." }
      ]
    },
    {
      id: "X5-23",
      section: "Overfitting",
      q: "Three classifiers on the same task give the errors below (assume the best achievable error is about 3%). Which of the following conclusions are reasonable?",
      code: "Model   Training error   Validation error\n  A          2%               25%\n  B         30%               31%\n  C          5%                6%",
      options: [
        { t: "Model A is overfitting (high variance).", c: true, p: "AIMA 4e Ch19 · Overfitting", e: "Very low training error but a large gap to validation error." },
        { t: "Model B is underfitting (high bias).", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "Both errors are high and close together." },
        { t: "Collecting more training data is more likely to help A than B.", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "More data reduces variance; it does little for a model that cannot even fit the training set." },
        { t: "Using a more expressive model is a reasonable fix for B.", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "Underfitting is addressed by increasing capacity (more features, deeper model)." },
        { t: "Model C shows severe overfitting.", c: false, p: "AIMA 4e Ch19 · Overfitting", e: "A 1% gap with errors near the best achievable level is a good fit." }
      ]
    },
    {
      id: "X5-24",
      section: "Bias–variance",
      q: "Which of the following statements about the bias–variance trade-off are true?",
      options: [
        { t: "Increasing model complexity typically lowers bias and raises variance.", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "Flexible models fit the data better but are more sensitive to the particular sample." },
        { t: "1-nearest-neighbour has low bias and high variance.", c: true, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "It fits every training point exactly; its boundary changes a lot with the sample." },
        { t: "Expected squared error = bias² + variance + irreducible noise.", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "The standard bias–variance decomposition for squared loss." },
        { t: "Making L2 regularization stronger (larger λ) usually increases variance.", c: false, p: "AIMA 4e Ch19 · Regularization", e: "Stronger regularization lowers variance and raises bias." },
        { t: "A linear model fit to strongly nonlinear data tends to have high bias.", c: true, p: "AIMA 4e Ch19 · Bias and variance", e: "The hypothesis space cannot represent the true function → systematic error." }
      ]
    },
    {
      id: "X5-25",
      section: "k-nearest neighbours",
      q: "Using Euclidean distance and majority vote, classify the query point Q = (3, 3) with k-NN on the training data below. Which of the following are true?",
      code: "Class +: (1,1) (2,1) (3,1) (1,3)\nClass −: (2,4) (4,3) (6,1) (6,5)",
      options: [
        { t: "With k = 1, Q is classified as −.", c: true, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "Nearest point is (4,3) at distance 1, class −." },
        { t: "With k = 3, Q is classified as −.", c: true, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "Distances: (4,3) 1, (2,4) √2, then (1,3) and (3,1) tied at 2, both +. The 3 nearest are −, −, + → −." },
        { t: "With k = 5, Q is classified as −.", c: false, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "5 nearest: (4,3)−, (2,4)−, (1,3)+, (3,1)+, (2,1)+ at √5 ≈ 2.24 → 3 + vs 2 − → +." },
        { t: "The second nearest neighbour of Q is (1,3).", c: false, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "The second nearest is (2,4) at √2 ≈ 1.41; (1,3) is at distance 2." },
        { t: "Larger k gives a more complex, more irregular decision boundary.", c: false, p: "AIMA 4e Ch19 · Nearest-neighbour models", e: "Larger k averages over more points → smoother boundary (higher bias, lower variance)." }
      ]
    },
    {
      id: "X5-26",
      section: "Decision trees",
      q: "A data set S has 8 positive and 8 negative examples. Attribute A splits it into A=yes: (6+, 2−) and A=no: (2+, 6−). Attribute B splits it into B=yes: (4+, 0−) and B=no: (4+, 8−). Entropy uses log₂. Which of the following are true?",
      options: [
        { t: "H(S) = 1 bit", c: true, p: "AIMA 4e Ch19 · Entropy", e: "A 50/50 split: −0.5 log₂ 0.5 − 0.5 log₂ 0.5 = 1." },
        { t: "H(S | A = yes) ≈ 0.811", c: true, p: "AIMA 4e Ch19 · Entropy", e: "−0.75 log₂ 0.75 − 0.25 log₂ 0.25 ≈ 0.311 + 0.5 = 0.811." },
        { t: "Gain(A) ≈ 0.189", c: true, p: "AIMA 4e Ch19 · Information gain", e: "Both branches have entropy 0.811 and weight 1/2: 1 − 0.811 = 0.189." },
        { t: "Gain(B) ≈ 0.311", c: true, p: "AIMA 4e Ch19 · Information gain", e: "B=yes is pure (H = 0); B=no: H(1/3) ≈ 0.918, weighted 12/16 → 0.689. 1 − 0.689 = 0.311." },
        { t: "A greedy information-gain learner (ID3) splits on B first.", c: true, p: "AIMA 4e Ch19 · Decision tree learning", e: "Gain(B) ≈ 0.311 > Gain(A) ≈ 0.189." }
      ]
    },
    {
      id: "X5-27",
      section: "k-means clustering",
      q: "Run k-means (k = 2) on the 1-D points {1, 3, 4, 9, 10, 12, 20} with initial centroids c1 = 1 and c2 = 4. Each iteration assigns every point to the nearest centroid, then recomputes centroids as cluster means. Which of the following are true?",
      options: [
        { t: "After the first assignment step, cluster 1 is {1} only.", c: true, p: "Machine learning · k-means", e: "3 is closer to 4 (distance 1) than to 1 (distance 2); everything ≥ 3 goes to c2." },
        { t: "After the first update, c2 = 58/6 ≈ 9.67.", c: true, p: "Machine learning · k-means", e: "Cluster 2 = {3, 4, 9, 10, 12, 20}, sum 58, mean ≈ 9.67." },
        { t: "The algorithm converges with centroids 8/3 ≈ 2.67 and 12.75.", c: true, p: "Machine learning · k-means", e: "Iteration 2 moves 3 and 4 to cluster 1: {1,3,4} mean 8/3, {9,10,12,20} mean 12.75; iteration 3 changes nothing." },
        { t: "The elbow method chooses the k that gives the smallest total SSE.", c: false, p: "Machine learning · k-means", e: "SSE always decreases as k grows (0 at k = n). The elbow method picks the k where the decrease levels off." },
        { t: "k-means reaches the global minimum of SSE from any initialization.", c: false, p: "Machine learning · k-means", e: "It only reaches a local minimum; results depend on the initial centroids (hence k-means++ / multiple restarts)." }
      ]
    },
    {
      id: "X5-28",
      section: "Linear regression",
      q: "Fit y = w₀ + w₁x by least squares to the points (1, 2), (2, 3), (3, 5), (4, 6). Which of the following are true?",
      options: [
        { t: "w₁ = 1.4", c: true, p: "AIMA 4e Ch19 · Linear regression", e: "x̄ = 2.5, ȳ = 4. Σ(x−x̄)(y−ȳ) = 7, Σ(x−x̄)² = 5 → w₁ = 7/5 = 1.4." },
        { t: "w₀ = 0.5", c: true, p: "AIMA 4e Ch19 · Linear regression", e: "w₀ = ȳ − w₁x̄ = 4 − 1.4 × 2.5 = 0.5." },
        { t: "The predicted y at x = 5 is 7.0.", c: false, p: "AIMA 4e Ch19 · Linear regression", e: "0.5 + 1.4 × 5 = 7.5." },
        { t: "The sum of squared errors of the fitted line is 0.2.", c: true, p: "AIMA 4e Ch19 · Linear regression", e: "Predictions 1.9, 3.3, 4.7, 6.1; residuals 0.1, −0.3, 0.3, −0.1; squares sum to 0.2." },
        { t: "w₁ = 1.75", c: false, p: "AIMA 4e Ch19 · Linear regression", e: "The least-squares slope is Σ(x−x̄)(y−ȳ) / Σ(x−x̄)² = 7/5 = 1.4, not 1.75." }
      ]
    },
    {
      id: "X5-29",
      section: "Perceptron",
      q: "A perceptron has weights w = (w₀, w₁, w₂) = (0, 1, −1), where w₀ is the bias weight with fixed input x₀ = 1. It outputs h = 1 if w·x ≥ 0, else 0. It sees the example (x₁, x₂) = (2, 3) with label y = 1 and applies wᵢ ← wᵢ + α(y − h)xᵢ with α = 0.5. What are the new weights?",
      options: [
        { t: "(0.5, 2, 0.5)", c: true, p: "AIMA 4e Ch19 · Perceptron learning rule", e: "w·x = 0 + 2 − 3 = −1 < 0 → h = 0, error y − h = 1. w ← (0,1,−1) + 0.5·(1,2,3) = (0.5, 2, 0.5)." },
        { t: "(0, 1, −1) (unchanged)", c: false, p: "AIMA 4e Ch19 · Perceptron learning rule", e: "Weights change only when the example is misclassified; here h = 0 ≠ y = 1." },
        { t: "(1, 3, 2)", c: false, p: "AIMA 4e Ch19 · Perceptron learning rule", e: "That is the update with α = 1, not 0.5." },
        { t: "(−0.5, 0, −2.5)", c: false, p: "AIMA 4e Ch19 · Perceptron learning rule", e: "Wrong sign: subtracts the input although y − h = +1." },
        { t: "(0, 2, 0.5)", c: false, p: "AIMA 4e Ch19 · Perceptron learning rule", e: "Forgets to update the bias weight; x₀ = 1 so w₀ also increases by 0.5." }
      ]
    },
    {
      id: "X5-30",
      section: "Perceptron",
      q: "Which of the following Boolean functions of two inputs can **NOT** be represented by a single perceptron (one linear threshold unit)?",
      options: [
        { t: "XOR", c: true, p: "AIMA 4e Ch21 · Single-layer networks", e: "Not linearly separable: no single line separates (0,1),(1,0) from (0,0),(1,1)." },
        { t: "XNOR (equivalence)", c: true, p: "AIMA 4e Ch21 · Single-layer networks", e: "The complement of XOR; equally not linearly separable." },
        { t: "AND", c: false, p: "AIMA 4e Ch21 · Single-layer networks", e: "Linearly separable, e.g. x₁ + x₂ − 1.5 ≥ 0." },
        { t: "OR", c: false, p: "AIMA 4e Ch21 · Single-layer networks", e: "Linearly separable, e.g. x₁ + x₂ − 0.5 ≥ 0." },
        { t: "NAND", c: false, p: "AIMA 4e Ch21 · Single-layer networks", e: "Linearly separable, e.g. −x₁ − x₂ + 1.5 ≥ 0." }
      ]
    },
    {
      id: "X5-31",
      section: "Neural networks",
      q: "Which of the following statements about activation functions are **NOT** true?",
      options: [
        { t: "ReLU saturates (its gradient approaches 0) for large positive inputs.", c: true, p: "AIMA 4e Ch21 · Activation functions", e: "NOT true, so select it: ReLU's gradient is 1 for all positive inputs; it is 0 only for negative inputs." },
        { t: "The maximum value of the sigmoid's derivative is 0.5.", c: true, p: "AIMA 4e Ch21 · Activation functions", e: "NOT true, so select it: σ'(x) = σ(x)(1 − σ(x)) ≤ 0.25, reached at x = 0." },
        { t: "tanh outputs values in (−1, 1) and is zero-centred.", c: false, p: "AIMA 4e Ch21 · Activation functions", e: "True statement, so not selected." },
        { t: "Softmax outputs are non-negative and sum to 1.", c: false, p: "AIMA 4e Ch21 · Output layers", e: "True statement, so not selected." },
        { t: "Without nonlinear activations, a stack of linear layers is equivalent to a single linear layer.", c: false, p: "AIMA 4e Ch21 · Activation functions", e: "True statement (composition of linear maps is linear), so not selected." }
      ]
    },
    {
      id: "X5-32",
      section: "Neural networks",
      q: "Which of the following statements about training deep networks are true?",
      options: [
        { t: "Backpropagation applies the chain rule to compute the loss gradient for every weight, layer by layer from output to input.", c: true, p: "AIMA 4e Ch21 · Back-propagation", e: "Errors are propagated backward and reused, so all gradients cost about one forward pass." },
        { t: "With sigmoid activations, gradients can shrink exponentially toward the early layers of a deep network.", c: true, p: "AIMA 4e Ch21 · Vanishing gradients", e: "Each layer multiplies by σ' ≤ 0.25 — the vanishing-gradient problem." },
        { t: "ReLU activations and residual (skip) connections help mitigate vanishing gradients.", c: true, p: "AIMA 4e Ch21 · Residual networks", e: "ReLU has gradient 1 when active; skip connections give gradients a direct path." },
        { t: "LSTM gates were designed to ease vanishing gradients in recurrent networks.", c: true, p: "AIMA 4e Ch21 · Recurrent neural networks", e: "The memory cell lets information and gradients flow across many time steps." },
        { t: "RNNs share the same weights at every time step and are trained with backpropagation through time.", c: true, p: "AIMA 4e Ch21 · Recurrent neural networks", e: "The network is unrolled over time and gradients from all steps are summed." }
      ]
    },
    {
      id: "X5-33",
      section: "Convolutional networks",
      q: "A convolutional layer takes a 64×64×3 input and applies 16 filters of size 3×3 with stride 2 and zero-padding 1. Which of the following are true? (Parameter counts include one bias per filter.)",
      options: [
        { t: "The output volume is 32×32×16.", c: true, p: "AIMA 4e Ch21 · Convolutional networks", e: "⌊(64 + 2·1 − 3)/2⌋ + 1 = ⌊63/2⌋ + 1 = 32; depth = number of filters = 16." },
        { t: "The output volume is 31×31×16.", c: false, p: "AIMA 4e Ch21 · Convolutional networks", e: "That ignores the padding: ⌊(64 − 3)/2⌋ + 1 = 31." },
        { t: "The layer has 448 learnable parameters.", c: true, p: "AIMA 4e Ch21 · Convolutional networks", e: "Each filter: 3·3·3 = 27 weights + 1 bias = 28; × 16 = 448." },
        { t: "The layer has 432 learnable parameters.", c: false, p: "AIMA 4e Ch21 · Convolutional networks", e: "432 = 27 × 16 forgets the biases." },
        { t: "A fully connected layer from this output to 10 units would have 163,850 parameters.", c: true, p: "AIMA 4e Ch21 · Convolutional networks", e: "32·32·16 = 16,384 inputs × 10 + 10 biases = 163,850 — shows why weight sharing matters." }
      ]
    },
    {
      id: "X5-34",
      section: "Evaluation metrics",
      q: "A binary classifier is tested on 200 examples: TP = 40, FP = 10, FN = 20, TN = 130. Which of the following are true?",
      options: [
        { t: "Accuracy = 0.85", c: true, p: "Machine learning · Confusion matrix", e: "(TP + TN) / total = (40 + 130) / 200 = 0.85." },
        { t: "Precision = 0.80", c: true, p: "Machine learning · Precision and recall", e: "TP / (TP + FP) = 40 / 50 = 0.80." },
        { t: "Recall ≈ 0.667", c: true, p: "Machine learning · Precision and recall", e: "TP / (TP + FN) = 40 / 60 ≈ 0.667." },
        { t: "F1 ≈ 0.727", c: true, p: "Machine learning · F1 score", e: "2PR/(P + R) = 2·0.8·0.667 / 1.467 ≈ 0.727 (= 2TP / (2TP + FP + FN) = 80/110)." },
        { t: "False-positive rate = 0.20", c: false, p: "Machine learning · Confusion matrix", e: "FPR = FP / (FP + TN) = 10 / 140 ≈ 0.071. 0.20 = 1 − precision (the false discovery rate)." }
      ]
    },
    {
      id: "X5-35",
      section: "Reinforcement learning",
      q: "Which of the following statements about reinforcement learning are true?",
      options: [
        { t: "Q-learning is off-policy: it learns the value of the greedy policy while following an exploratory one.", c: true, p: "AIMA 4e Ch22 · Q-learning", e: "Its target uses max over next actions, regardless of the action actually taken." },
        { t: "SARSA is on-policy: its update uses the action actually taken in the next state.", c: true, p: "AIMA 4e Ch22 · Q-learning", e: "The name is the tuple (s, a, r, s′, a′) used in the update." },
        { t: "ε-greedy picks a random action with probability ε and the best-known action otherwise.", c: true, p: "AIMA 4e Ch22 · Exploration", e: "A simple balance between exploration and exploitation." },
        { t: "A discount factor γ close to 0 makes the agent care mostly about immediate rewards.", c: true, p: "AIMA 4e Ch22 · Reinforcement learning", e: "Future rewards are multiplied by γᵗ, so they vanish quickly when γ ≈ 0." },
        { t: "A policy is a mapping from states to actions.", c: true, p: "AIMA 4e Ch22 · Reinforcement learning", e: "π(s) gives the action (or a distribution over actions) to take in state s." }
      ]
    },
    {
      id: "X5-36",
      section: "Reinforcement learning",
      q: "Q-learning with α = 0.5 and γ = 0.9. Currently Q(s, a) = 2. The agent takes a in s, receives reward r = 1 and reaches s′, where Q(s′, a₁) = 4 and Q(s′, a₂) = 1. What is Q(s, a) after the update Q(s,a) ← Q(s,a) + α[r + γ·maxₐ′ Q(s′,a′) − Q(s,a)]?",
      options: [
        { t: "3.3", c: true, p: "AIMA 4e Ch22 · Q-learning", e: "Target = 1 + 0.9 × 4 = 4.6; TD error = 4.6 − 2 = 2.6; 2 + 0.5 × 2.6 = 3.3." },
        { t: "4.6", c: false, p: "AIMA 4e Ch22 · Q-learning", e: "That is the TD target, i.e. the result only when α = 1." },
        { t: "1.95", c: false, p: "AIMA 4e Ch22 · Q-learning", e: "That is the SARSA-style result using Q(s′, a₂) = 1: 2 + 0.5(1 + 0.9 − 2)." },
        { t: "2.6", c: false, p: "AIMA 4e Ch22 · Q-learning", e: "That is the TD error, not the new Q-value." },
        { t: "3.8", c: false, p: "AIMA 4e Ch22 · Q-learning", e: "Not produced by the rule; the correct value is 2 + 0.5 × (4.6 − 2) = 3.3. (Forgetting γ would give 3.5.)" }
      ]
    }
  ]
});
