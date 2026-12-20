/*
 * Extra 7 — Data Science & Social Computing
 */
QuizBank.register({
  id: "x7",
  title: "Extra 7 — Data Science & Social Computing",
  pdfOffset: 0,
  questions: [
    {
      id: "X7-01",
      section: "Differential privacy",
      q: "Which of the following statements about ε-differential privacy (ε-DP) are true? (Neighbouring datasets differ in one individual's record.)",
      options: [
        { t: "M is ε-DP if for all neighbouring D, D' and all output sets S: Pr[M(D) ∈ S] ≤ e^ε · Pr[M(D') ∈ S].", c: true, p: "Data Privacy · Differential privacy", e: "This is the standard definition (Dwork et al.): one person's presence or absence changes the probability of any outcome by at most a factor e^ε." },
        { t: "A smaller ε gives a stronger privacy guarantee but usually noisier (less accurate) answers.", c: true, p: "Data Privacy · Differential privacy", e: "Smaller ε forces the output distributions on neighbouring datasets to be closer, which requires more noise — the privacy/utility trade-off." },
        { t: "With ε = 0, the output distribution does not depend on any single individual's record at all.", c: true, p: "Data Privacy · Differential privacy", e: "e^0 = 1, so the probabilities on neighbouring datasets must be equal: perfect privacy, but (by chaining neighbours) the output is useless for analysis." },
        { t: "The ε-DP guarantee only holds if the attacker has no auxiliary (background) information.", c: false, p: "Data Privacy · Differential privacy", e: "False. A key strength of DP is that it holds regardless of the attacker's auxiliary knowledge, unlike k-anonymity-style syntactic definitions." },
        { t: "A deterministic query answered exactly (no randomness) can satisfy ε-DP for some finite ε as long as it is not constant.", c: false, p: "Data Privacy · Differential privacy", e: "False. A non-constant deterministic answer must differ on some neighbouring pair, giving probabilities 1 vs 0, and 1 ≤ e^ε · 0 fails for every finite ε. DP needs randomisation." }
      ]
    },
    {
      id: "X7-02",
      section: "Differential privacy",
      q: "A hospital answers the query \"How many patients have diabetes?\" with the Laplace mechanism using ε = 0.5. Which of the following are true?",
      code: "Laplace mechanism: release f(D) + Lap(b), with scale b = Δf / ε\nΔf = sensitivity = max |f(D) - f(D')| over neighbouring D, D'\nLap(b) has mean 0 and variance 2b²",
      options: [
        { t: "The sensitivity Δf of this counting query is 1.", c: true, p: "Data Privacy · Laplace mechanism", e: "Adding or removing one patient changes a count by at most 1, so Δf = 1." },
        { t: "The noise scale is b = 2.", c: true, p: "Data Privacy · Laplace mechanism", e: "b = Δf/ε = 1/0.5 = 2." },
        { t: "The variance of the added noise is 8.", c: true, p: "Data Privacy · Laplace mechanism", e: "Variance = 2b² = 2 · 2² = 8 (standard deviation ≈ 2.83)." },
        { t: "If ε is reduced to 0.1, the noise scale becomes b = 10.", c: true, p: "Data Privacy · Laplace mechanism", e: "b = 1/0.1 = 10: stronger privacy (smaller ε) means more noise." },
        { t: "A sum query over patients' ages, where each age is clipped to [0, 100], also has sensitivity 1.", c: false, p: "Data Privacy · Laplace mechanism", e: "False. One person can change the sum by up to 100, so Δf = 100 and b = 100/ε — much more noise than for a count." }
      ]
    },
    {
      id: "X7-03",
      section: "Differential privacy",
      q: "Consider the randomized-response survey below and the composition properties of DP. Which of the following are true?",
      code: "Question: \"Have you ever cheated on an exam?\"\n1. Flip a fair coin. Heads -> answer truthfully.\n2. Tails -> flip a second fair coin: heads -> answer \"Yes\", tails -> answer \"No\".",
      options: [
        { t: "P(answer \"Yes\" | true answer is Yes) = 3/4.", c: true, p: "Data Privacy · Randomized response", e: "1/2 (truthful) + 1/2 · 1/2 (forced Yes) = 3/4. Likewise P(Yes | true No) = 1/4." },
        { t: "This protocol satisfies ε-local differential privacy with ε = ln 2.", c: false, p: "Data Privacy · Randomized response", e: "False. The worst-case likelihood ratio is (3/4)/(1/4) = 3, so ε = ln 3 ≈ 1.10." },
        { t: "If 40% of all answers are \"Yes\", the estimated true fraction of cheaters is 30%.", c: true, p: "Data Privacy · Randomized response", e: "P(Yes) = 1/4 + p/2 (since 3/4·p + 1/4·(1−p)). 0.40 = 0.25 + 0.5p → p = 0.30." },
        { t: "Running an ε₁ = 0.3 analysis and then an ε₂ = 0.5 analysis on the same dataset gives total privacy loss ε = 0.15.", c: false, p: "Data Privacy · Composition", e: "False. Sequential composition adds budgets: ε = 0.3 + 0.5 = 0.8 (not the product)." },
        { t: "Running the same two analyses on disjoint sets of individuals gives total privacy loss ε = 0.8.", c: false, p: "Data Privacy · Composition", e: "False. Parallel composition over disjoint subsets costs only max(ε₁, ε₂) = 0.5, since each person is touched by only one analysis." }
      ]
    },
    {
      id: "X7-04",
      section: "Anonymization",
      q: "The table below is published with ZIP and Age as quasi-identifiers and Disease as the sensitive attribute (Age \"3*\" means 30–39). Which of the following are true?",
      code: "ZIP    Age    Disease\n130**  <30    Flu\n130**  <30    Cancer\n130**  <30    Flu\n148**  >=40   Heart\n148**  >=40   Heart\n148**  >=40   Heart\n148**  >=40   Flu\n130**  3*     Cancer\n130**  3*     Cancer\n130**  3*     Flu",
      options: [
        { t: "The table is 3-anonymous.", c: true, p: "Data Privacy · k-anonymity", e: "The equivalence classes on (ZIP, Age) have sizes 3, 4 and 3; the smallest is 3, so every record is indistinguishable from at least 2 others." },
        { t: "The table is 4-anonymous.", c: false, p: "Data Privacy · k-anonymity", e: "False. Two classes contain only 3 records, so k = 3, not 4." },
        { t: "The table satisfies distinct 2-diversity.", c: true, p: "Data Privacy · l-diversity", e: "Distinct diseases per class: {Flu, Cancer}, {Heart, Flu}, {Cancer, Flu} — each has 2 distinct values, so l = 2." },
        { t: "An attacker who knows Bob (ZIP 14853, age 45) is in the table learns with certainty that Bob has heart disease.", c: false, p: "Data Privacy · Attribute disclosure", e: "False. Bob's class (148**, >=40) has 3 Heart and 1 Flu, so the attacker infers Heart with probability 3/4, not certainty (still a serious skew-type leak)." },
        { t: "If the Flu record in the 148**/>=40 class were Heart, the table would still be 3-anonymous but Bob's disease would be revealed (homogeneity attack).", c: true, p: "Data Privacy · l-diversity", e: "k-anonymity only bounds class size; a class whose sensitive values are all equal leaks the value. l-diversity was proposed to block this homogeneity attack." }
      ]
    },
    {
      id: "X7-05",
      section: "Anonymization",
      q: "Which of the following statements about re-identification and \"anonymized\" data are true?",
      options: [
        { t: "Sweeney estimated that the combination {5-digit ZIP code, date of birth, sex} uniquely identifies about 87% of the US population.", c: true, p: "Data Privacy · Re-identification", e: "True; she famously re-identified the Massachusetts governor's medical record by linking hospital data with a voter list." },
        { t: "Users in the Netflix Prize dataset were re-identified by matching their ratings and dates with public IMDb reviews.", c: true, p: "Data Privacy · Re-identification", e: "True (Narayanan & Shmatikov, 2008): a few ratings with approximate dates are enough to single out most subscribers." },
        { t: "Removing direct identifiers such as names and ID numbers is sufficient to make a dataset anonymous.", c: false, p: "Data Privacy · Re-identification", e: "False. Quasi-identifiers (ZIP, birth date, behaviour patterns) remain and can be linked to external data." },
        { t: "A linkage attack joins a released dataset with auxiliary data on shared quasi-identifiers.", c: true, p: "Data Privacy · Linkage attacks", e: "True; this is exactly how the Sweeney and Netflix attacks worked." },
        { t: "In the 2006 AOL search-log release, user names were replaced by numbers, yet some users were identified from their queries.", c: true, p: "Data Privacy · Re-identification", e: "True; journalists identified a user from searches about her town, neighbours and interests." }
      ]
    },
    {
      id: "X7-06",
      section: "Social networks",
      q: "In social networks, the tendency of people to form ties with others who are already similar to themselves (as opposed to becoming similar after the tie forms) is called:",
      options: [
        { t: "Homophily", c: true, p: "Social Networks · Homophily", e: "Homophily (\"birds of a feather flock together\"): similarity drives tie formation (selection)." },
        { t: "Social influence (contagion)", c: false, p: "Social Networks · Homophily vs influence", e: "Influence is the reverse direction: connected people become more similar over time. In observational data the two are hard to tell apart." },
        { t: "Triadic closure", c: false, p: "Social Networks · Triadic closure", e: "Triadic closure is the tendency for two people with a common friend to become friends; it is about structure, not attribute similarity." },
        { t: "Preferential attachment", c: false, p: "Social Networks · Preferential attachment", e: "Preferential attachment means new nodes link to already high-degree nodes (\"rich get richer\")." },
        { t: "Heterophily", c: false, p: "Social Networks · Homophily", e: "Heterophily is the opposite: ties between dissimilar people are more common than chance." }
      ]
    },
    {
      id: "X7-07",
      section: "Social networks",
      q: "Which of the following statements about tie strength and network structure are true?",
      options: [
        { t: "Triadic closure: if B and C have a common friend A, an edge B–C is more likely to form.", c: true, p: "Social Networks · Triadic closure", e: "True; common friends create opportunity, trust and incentive for B and C to meet." },
        { t: "Granovetter's \"strength of weak ties\": novel information such as job leads often arrives through acquaintances rather than close friends.", c: true, p: "Social Networks · Weak ties", e: "True; weak ties tend to bridge different groups and so carry non-redundant information." },
        { t: "An edge A–B is a local bridge if A and B have no friends in common.", c: true, p: "Social Networks · Bridges", e: "True; removing it would raise the A–B distance above 2." },
        { t: "Strong triadic closure: if A has strong ties to both B and C, then B and C must be connected by at least a weak tie.", c: true, p: "Social Networks · Triadic closure", e: "True by definition; a consequence is that a local bridge (under this property) must be a weak tie." },
        { t: "A person who spans a structural hole between two otherwise disconnected groups has reduced brokerage opportunities.", c: false, p: "Social Networks · Structural holes", e: "False. Burt's theory says spanning structural holes gives brokerage advantages: early access to diverse information and control over its flow." }
      ]
    },
    {
      id: "X7-08",
      section: "Network models",
      q: "Which of the following statements about small-world and scale-free networks are true?",
      options: [
        { t: "Milgram's letter-forwarding experiment, whose completed chains needed about six steps, popularised \"six degrees of separation\".", c: true, p: "Social Networks · Small-world phenomenon", e: "True; completed chains averaged roughly 5–6 intermediaries." },
        { t: "In the Watts–Strogatz model, rewiring a small fraction of a ring lattice's edges yields high clustering and short average path length.", c: true, p: "Social Networks · Small-world model", e: "True; a few random shortcuts collapse path lengths while the local clustering of the lattice is mostly kept." },
        { t: "In the Barabási–Albert model, a new node links to existing node i with probability proportional to i's degree, giving a power-law degree distribution.", c: true, p: "Social Networks · Preferential attachment", e: "True; preferential attachment plus growth gives P(k) ∝ k^−3." },
        { t: "In a scale-free network, a few hubs have very high degree while most nodes have small degree.", c: true, p: "Social Networks · Scale-free networks", e: "True; the heavy-tailed power-law distribution produces hubs, unlike Erdős–Rényi random graphs whose degrees are Poisson-like." },
        { t: "Scale-free networks are robust to random node failures but fragile when hubs are deliberately attacked.", c: true, p: "Social Networks · Scale-free networks", e: "True (Albert, Jeong & Barabási): random removals mostly hit low-degree nodes, while removing a few hubs quickly fragments the network." }
      ]
    },
    {
      id: "X7-09",
      section: "Network models",
      q: "Which of the following calculations are correct?",
      code: "Power law: P(k) ∝ k^(-γ)\nStar graph K1,4: a centre node joined to 4 leaves (5 nodes, 4 edges)",
      options: [
        { t: "If γ = 2, nodes of degree 10 are 4 times as common as nodes of degree 20.", c: true, p: "Social Networks · Power laws", e: "P(10)/P(20) = (10/20)^−2 = 2² = 4." },
        { t: "If γ = 3, nodes of degree 10 are 8 times as common as nodes of degree 20.", c: true, p: "Social Networks · Power laws", e: "(10/20)^−3 = 2³ = 8." },
        { t: "The average degree of K1,4 is 1.6.", c: true, p: "Social Networks · Degree", e: "Sum of degrees = 2·edges = 8; 8/5 = 1.6." },
        { t: "In K1,4, the average over all nodes of \"mean degree of my neighbours\" is 3.4, larger than the average degree (friendship paradox).", c: true, p: "Social Networks · Friendship paradox", e: "Each leaf's only neighbour has degree 4; the centre's neighbours have degree 1. (4·4 + 1)/5 = 17/5 = 3.4 > 1.6: your friends have more friends than you, on average." },
        { t: "A power-law degree distribution appears as a straight line with slope −γ on a log–log plot.", c: true, p: "Social Networks · Power laws", e: "log P(k) = −γ log k + const, a straight line with slope −γ." }
      ]
    },
    {
      id: "X7-10",
      section: "Centrality",
      q: "For the undirected graph below, which of the following are true?",
      code: "Edges: A-B, A-C, B-C, C-D, D-E, D-F, E-F, F-G\n(triangle A-B-C, bridge C-D, triangle D-E-F, pendant G on F)\n\nCloseness(v) = (n - 1) / (sum of shortest-path distances from v)",
      options: [
        { t: "C, D and F share the highest degree, 3.", c: true, p: "Social Networks · Degree centrality", e: "Degrees: A2 B2 C3 D3 E2 F3 G1." },
        { t: "D has the highest closeness centrality, 6/9 ≈ 0.667.", c: true, p: "Social Networks · Closeness centrality", e: "Distances from D: C1 E1 F1 A2 B2 G2, sum 9 → 6/9. Others: C 6/10, F 6/11, E 6/12, A,B 6/14, G 6/16." },
        { t: "The closeness centrality of G is 6/16 = 0.375.", c: true, p: "Social Networks · Closeness centrality", e: "From G: F1 D2 E2 C3 A4 B4, sum 16 → 6/16 = 0.375 (the lowest)." },
        { t: "The closeness centrality of F is greater than that of C.", c: false, p: "Social Networks · Closeness centrality", e: "False. C's distance sum is 10 (0.6), F's is 11 (≈0.545), so C is more central by closeness." },
        { t: "The diameter of the graph is 3.", c: false, p: "Social Networks · Distance", e: "False. A–G (and B–G) need 4 hops: A-C-D-F-G, so the diameter is 4." }
      ]
    },
    {
      id: "X7-11",
      section: "Centrality",
      q: "For the same graph, which node has the highest betweenness centrality? (Betweenness of v = Σ over unordered pairs {s,t}, s,t ≠ v, of the fraction of shortest s–t paths passing through v.)",
      code: "Edges: A-B, A-C, B-C, C-D, D-E, D-F, E-F, F-G",
      options: [
        { t: "C", c: false, p: "Social Networks · Betweenness centrality", e: "C lies on every shortest path between {A,B} and {D,E,F,G}: 2·4 = 8 pairs, betweenness 8 — less than D's 9." },
        { t: "D", c: true, p: "Social Networks · Betweenness centrality", e: "D lies on the unique shortest path between every pair in {A,B,C} × {E,F,G}: 3·3 = 9 pairs, betweenness 9 — the maximum." },
        { t: "F", c: false, p: "Social Networks · Betweenness centrality", e: "F is only on paths from G to the other 5 nodes: betweenness 5." },
        { t: "E", c: false, p: "Social Networks · Betweenness centrality", e: "E's two neighbours D and F are directly connected, so no shortest path needs E: betweenness 0." },
        { t: "C and D tie for the highest value.", c: false, p: "Social Networks · Betweenness centrality", e: "False: C = 8, D = 9." }
      ]
    },
    {
      id: "X7-12",
      section: "Centrality",
      q: "For the same graph, which of the following clustering-coefficient values are correct? (Local C(v) = links among v's neighbours / (k(k−1)/2); nodes with degree < 2 have C = 0.)",
      code: "Edges: A-B, A-C, B-C, C-D, D-E, D-F, E-F, F-G",
      options: [
        { t: "C(A) = 1", c: true, p: "Social Networks · Clustering coefficient", e: "A's neighbours B and C are linked: 1/1 = 1." },
        { t: "C(D) = 2/3", c: false, p: "Social Networks · Clustering coefficient", e: "False. D's neighbours C, E, F have only one link among them (E–F): 1/3." },
        { t: "C(F) = 1/3", c: true, p: "Social Networks · Clustering coefficient", e: "F's neighbours D, E, G: only D–E is an edge, 1/3." },
        { t: "The average local clustering coefficient is 0.5.", c: false, p: "Social Networks · Clustering coefficient", e: "False. (1+1+1/3+1/3+1+1/3+0)/7 = 4/7 ≈ 0.571. The value 0.5 is the global transitivity (3·2 triangles / 12 connected triples), a different measure." },
        { t: "C(E) = 1/2", c: false, p: "Social Networks · Clustering coefficient", e: "False. E's neighbours D and F are linked: C(E) = 1." }
      ]
    },
    {
      id: "X7-13",
      section: "Link analysis",
      q: "Compute PageRank on the directed graph below. Which of the following are true?",
      code: "Links: A->B, A->C, B->C, C->A      N = 3, d = 0.85\nPR(p) = (1 - d)/N + d * Σ_{q -> p} PR(q) / outdeg(q)\nStart: PR(A) = PR(B) = PR(C) = 1/3; update all nodes simultaneously",
      options: [
        { t: "After iteration 1, PR(B) ≈ 0.192.", c: true, p: "Link Analysis · PageRank", e: "PR(B) = 0.05 + 0.85·(1/3)/2 = 0.05 + 0.1417 ≈ 0.1917." },
        { t: "After iteration 1, PR(C) = 0.475.", c: true, p: "Link Analysis · PageRank", e: "PR(C) = 0.05 + 0.85·((1/3)/2 + (1/3)/1) = 0.05 + 0.85·0.5 = 0.475." },
        { t: "After iteration 1, PR(A) = 1/3.", c: true, p: "Link Analysis · PageRank", e: "PR(A) = 0.05 + 0.85·(1/3) = 0.3333 (only C links to A, C has out-degree 1)." },
        { t: "After iteration 2, PR(A) ≈ 0.354.", c: false, p: "Link Analysis · PageRank", e: "False. PR(A) = 0.05 + 0.85·0.475 ≈ 0.454; 0.354 is PR(C) after iteration 2 (0.05 + 0.85·(0.1667 + 0.1917))." },
        { t: "At convergence, B has the highest PageRank.", c: false, p: "Link Analysis · PageRank", e: "False. B receives only half of A's rank; the stationary values are about C 0.397, A 0.388, B 0.215." }
      ]
    },
    {
      id: "X7-14",
      section: "Link analysis",
      q: "Which of the following statements about PageRank and HITS are true?",
      options: [
        { t: "In HITS, a good hub points to many good authorities, and a good authority is pointed to by many good hubs.", c: true, p: "Link Analysis · HITS", e: "True; the two scores are mutually reinforcing and computed by alternating updates (a = Aᵀh, h = Aa, then normalise)." },
        { t: "HITS assigns two scores to each page, whereas PageRank assigns one.", c: true, p: "Link Analysis · HITS", e: "True: hub and authority scores versus a single PageRank value." },
        { t: "With damping factor d = 0.85, the random surfer jumps to a random page with probability 0.85.", c: false, p: "Link Analysis · PageRank", e: "False. The surfer follows a link with probability d = 0.85 and teleports with probability 1 − d = 0.15." },
        { t: "A page's PageRank depends only on how many pages link to it, not on the importance of those pages.", c: false, p: "Link Analysis · PageRank", e: "False. Each in-link contributes PR(q)/outdeg(q), so links from important pages with few out-links count more." },
        { t: "PageRank is computed per query at search time, while HITS is computed once, query-independently, for the whole web.", c: false, p: "Link Analysis · PageRank", e: "False; it is the other way round. PageRank is query-independent and precomputed; HITS was designed to run on a query-specific subgraph." }
      ]
    },
    {
      id: "X7-15",
      section: "Community detection",
      q: "Which of the following statements about community detection are true?",
      options: [
        { t: "Modularity compares the fraction of edges inside communities with the fraction expected in a random graph with the same degree sequence.", c: true, p: "Social Networks · Modularity", e: "Q = Σ_c [ e_c/m − (d_c/2m)² ]: observed within-community edges minus the expected value under the configuration model." },
        { t: "The Girvan–Newman algorithm repeatedly removes the edge with the highest edge betweenness.", c: true, p: "Social Networks · Community detection", e: "True; edges between communities carry many shortest paths, so removing them splits the graph into communities." },
        { t: "The Louvain method greedily optimises modularity by moving nodes between communities and then aggregating communities into super-nodes.", c: true, p: "Social Networks · Community detection", e: "True; it is a fast, multi-level greedy modularity optimiser." },
        { t: "Putting all nodes into a single community gives modularity Q = 0.", c: true, p: "Social Networks · Modularity", e: "All edges are internal (1) and the expected fraction is (2m/2m)² = 1, so Q = 1 − 1 = 0." },
        { t: "Putting every node into its own singleton community maximises modularity.", c: false, p: "Social Networks · Modularity", e: "False. Singletons have no internal edges, so Q = −Σ(k_i/2m)² < 0. E.g. for the 7-node graph A-B, A-C, B-C, C-D, D-E, D-F, E-F, F-G singletons give Q ≈ −0.156, while {A,B,C},{D,E,F,G} gives Q ≈ 0.367." }
      ]
    },
    {
      id: "X7-16",
      section: "Link prediction",
      q: "Neighbour sets in a friendship graph are given below. Which of the following link-prediction scores are correct?",
      code: "N(U) = {A, B, C, D}\nN(V) = {B, C, D, E, F}\nN(W) = {A, E}\n\nCommon neighbours CN(x,y) = |N(x) ∩ N(y)|\nJaccard J(x,y) = |N(x) ∩ N(y)| / |N(x) ∪ N(y)|\nPreferential attachment PA(x,y) = |N(x)| · |N(y)|",
      options: [
        { t: "CN(U, V) = 3", c: true, p: "Social Networks · Link prediction", e: "N(U) ∩ N(V) = {B, C, D}." },
        { t: "J(U, V) = 0.5", c: true, p: "Social Networks · Link prediction", e: "Union = {A, B, C, D, E, F} has 6 elements; 3/6 = 0.5." },
        { t: "J(U, W) = 0.25", c: false, p: "Social Networks · Link prediction", e: "False. Intersection {A} (1), union {A, B, C, D, E} (5): J = 1/5 = 0.2." },
        { t: "By Jaccard, the pair (V, W) is ranked above (U, W).", c: false, p: "Social Networks · Link prediction", e: "False. J(V, W) = |{E}| / |{A,B,C,D,E,F}| = 1/6 ≈ 0.167 < J(U, W) = 0.2." },
        { t: "PA(U, V) = 9", c: false, p: "Social Networks · Link prediction", e: "False. PA = 4 · 5 = 20." }
      ]
    },
    {
      id: "X7-17",
      section: "Graph algorithms",
      q: "In an unweighted friendship graph with V users and E friendships, which algorithm, run once from user s, correctly finds the minimum number of hops (degrees of separation) from s to every other user in O(V + E) time?",
      options: [
        { t: "Breadth-first search (BFS)", c: true, p: "Algorithms · Breadth-first search", e: "BFS explores in order of distance, so each node's BFS level is its hop distance from s; it runs in O(V + E)." },
        { t: "Depth-first search, taking the first path found to each node", c: false, p: "Algorithms · Depth-first search", e: "DFS may reach a node via a long detour first, so its paths are not necessarily shortest." },
        { t: "Prim's algorithm, then reading distances along the spanning tree", c: false, p: "Algorithms · Minimum spanning trees", e: "Paths in a spanning tree need not be shortest paths in the graph (e.g. a cycle with one edge left out of the tree)." },
        { t: "Kruskal's algorithm", c: false, p: "Algorithms · Minimum spanning trees", e: "Kruskal builds a minimum spanning tree, which minimises total edge weight, not hop distances from s." },
        { t: "Topological sort", c: false, p: "Algorithms · Topological sort", e: "Topological sort only applies to DAGs and orders vertices; a friendship graph is undirected (and cyclic)." }
      ]
    },
    {
      id: "X7-18",
      section: "Sentiment analysis",
      q: "Using the lexicon-based scorer below, which of the following results are correct?",
      code: "Lexicon: love +3, great +3, good +2, bad -2, terrible -3, boring -1\nRules: score = sum of lexicon-word values; \"not\" or \"never\" flips the sign of\n       the NEXT lexicon word only; all other words score 0.\n       score > 0 positive, < 0 negative, = 0 neutral.\nS1: The plot was not bad but the ending was terrible\nS2: I love the actors and the story is not boring\nS3: Great visuals, bad dialogue, not great overall\nS4: The food was good but the service was never good",
      options: [
        { t: "S1 scores −1 (negative).", c: true, p: "Text Mining · Sentiment analysis", e: "not bad → +2; terrible → −3; total −1." },
        { t: "S2 scores +4 (positive).", c: true, p: "Text Mining · Sentiment analysis", e: "love +3; not boring → +1; total +4." },
        { t: "S3 scores +4 (positive).", c: false, p: "Text Mining · Sentiment analysis", e: "False. great +3, bad −2, not great −3: total −2 (negative). +4 is what you get if negation is ignored." },
        { t: "S4 scores 0 (neutral).", c: true, p: "Text Mining · Sentiment analysis", e: "good +2; never good −2; total 0." },
        { t: "If negation handling were removed, S4 would still score 0.", c: false, p: "Text Mining · Negation handling", e: "False. Without negation both \"good\"s count +2, giving +4 (positive) — showing why negation handling matters." }
      ]
    },
    {
      id: "X7-19",
      section: "Sentiment analysis",
      q: "Which of the following statements about sentiment analysis are true?",
      options: [
        { t: "Aspect-based sentiment analysis finds the sentiment toward specific features, e.g. positive about a phone's screen but negative about its battery.", c: true, p: "Text Mining · Sentiment analysis", e: "True; it outputs (aspect, polarity) pairs instead of one label per document." },
        { t: "Supervised approaches such as Naive Bayes, logistic regression, SVMs or neural networks learn sentiment from labelled examples.", c: true, p: "Text Mining · Sentiment analysis", e: "True; these are standard machine-learning text classifiers." },
        { t: "Lexicon-based methods cannot work without a large labelled training corpus.", c: false, p: "Text Mining · Sentiment analysis", e: "False. Lexicon-based methods use a hand-built or pre-built polarity dictionary and need no labelled training data — one of their main advantages." },
        { t: "Sarcasm and negation are well-known sources of errors.", c: true, p: "Text Mining · Sentiment analysis", e: "True; e.g. \"Great, it broke again\" uses a positive word with negative meaning." },
        { t: "Sentiment analysis is also called opinion mining.", c: true, p: "Text Mining · Sentiment analysis", e: "True; the two terms are used almost interchangeably." }
      ]
    },
    {
      id: "X7-20",
      section: "Text representation",
      q: "Compute TF-IDF for the three documents below. Which of the following are true?",
      code: "D1: data mining data privacy\nD2: social network data\nD3: network privacy data attack\n\ntf(t,d) = raw count of t in d;  idf(t) = log10(N / df(t)),  N = 3\ntfidf(t,d) = tf(t,d) * idf(t)      (log10 3 ≈ 0.477, log10 1.5 ≈ 0.176)",
      options: [
        { t: "\"data\" has TF-IDF 0 in every document, even though it occurs twice in D1.", c: true, p: "Text Mining · TF-IDF", e: "\"data\" appears in all 3 documents: idf = log10(3/3) = 0, so tf·idf = 0. Terms present everywhere carry no discriminating power." },
        { t: "tfidf(\"mining\", D1) ≈ 0.477", c: true, p: "Text Mining · TF-IDF", e: "tf = 1, df = 1: 1 · log10(3/1) ≈ 0.477." },
        { t: "tfidf(\"privacy\", D1) ≈ 0.176", c: true, p: "Text Mining · TF-IDF", e: "tf = 1, df = 2 (D1, D3): log10(3/2) ≈ 0.176." },
        { t: "tfidf(\"attack\", D3) is smaller than tfidf(\"privacy\", D3).", c: false, p: "Text Mining · TF-IDF", e: "False. \"attack\" is rarer (df = 1): 0.477 > 0.176 for \"privacy\" (df = 2)." },
        { t: "In a bag-of-words model, \"data mining\" and \"mining data\" get different vectors.", c: false, p: "Text Mining · Bag-of-words", e: "False. Bag-of-words ignores word order; both texts have the same word counts and hence the same vector." }
      ]
    },
    {
      id: "X7-21",
      section: "Text representation",
      q: "Which of the following statements about word embeddings are true?",
      options: [
        { t: "Methods such as word2vec learn dense vectors so that words appearing in similar contexts get similar vectors.", c: true, p: "Text Mining · Word embeddings", e: "True; this follows the distributional hypothesis (\"you shall know a word by the company it keeps\")." },
        { t: "Well-trained embeddings often satisfy analogies such as vec(king) − vec(man) + vec(woman) ≈ vec(queen).", c: true, p: "Text Mining · Word embeddings", e: "True; vector offsets capture some semantic and syntactic relations." },
        { t: "The one-hot vectors of \"good\" and \"great\" have cosine similarity close to 1.", c: false, p: "Text Mining · Word embeddings", e: "False. Different one-hot vectors are orthogonal (cosine 0); one-hot/bag-of-words representations capture no similarity between words, which is what embeddings fix." },
        { t: "The embedding dimension normally equals the vocabulary size.", c: false, p: "Text Mining · Word embeddings", e: "False. Embeddings are low-dimensional (typically ~50–1000), far smaller than the vocabulary; vocabulary-sized vectors are the sparse one-hot form." },
        { t: "A bag-of-words representation keeps the order of words in a sentence.", c: false, p: "Text Mining · Bag-of-words", e: "False; it keeps only counts (that is why it is called a bag)." }
      ]
    },
    {
      id: "X7-22",
      section: "Recommender systems",
      q: "Use the rating table below (0 = not rated, treated as 0 when computing cosine similarity over all 4 items). Which statement is true?",
      code: "         Item1  Item2  Item3  Item4\nAlice      5      3      0      4\nBob        4      0      0      5\nCarol      1      1      5      0\n\ncos(x, y) = (x · y) / (|x| |y|)",
      options: [
        { t: "cos(Alice, Bob) = 40/√2050 ≈ 0.883", c: true, p: "Recommender Systems · Cosine similarity", e: "Dot = 5·4 + 3·0 + 0·0 + 4·5 = 40; |Alice| = √50, |Bob| = √41; 40/√2050 ≈ 0.883." },
        { t: "cos(Alice, Carol) ≈ 0.50", c: false, p: "Recommender Systems · Cosine similarity", e: "False. Dot = 5 + 3 = 8; |Carol| = √27; 8/√1350 ≈ 0.218." },
        { t: "Bob's most similar user is Carol.", c: false, p: "Recommender Systems · User-based CF", e: "False. cos(Bob, Carol) = 4/√(41·27) ≈ 0.120, much less than cos(Bob, Alice) ≈ 0.883." },
        { t: "Predicting Bob's rating for Item2 as the cosine-weighted average of Alice's (3) and Carol's (1) ratings gives ≈ 2.0.", c: false, p: "Recommender Systems · User-based CF", e: "False. (0.883·3 + 0.120·1)/(0.883 + 0.120) ≈ 2.76; it is pulled toward Alice's 3 because she is far more similar. 2.0 is the unweighted mean." },
        { t: "Cosine similarity between two of these rating vectors can be negative.", c: false, p: "Recommender Systems · Cosine similarity", e: "False. All entries are ≥ 0, so every dot product is ≥ 0 and cosine lies in [0, 1]. (Mean-centred ratings, as in Pearson correlation, can give negative values.)" }
      ]
    },
    {
      id: "X7-23",
      section: "Recommender systems",
      q: "Which of the following statements about recommender systems are true?",
      options: [
        { t: "User-based collaborative filtering recommends items that users with similar rating histories liked.", c: true, p: "Recommender Systems · Collaborative filtering", e: "True; find nearest-neighbour users, then aggregate their ratings." },
        { t: "Item-based collaborative filtering computes item–item similarity from users' co-ratings (popularised by Amazon).", c: true, p: "Recommender Systems · Collaborative filtering", e: "True; item similarities are more stable than user similarities and can be precomputed." },
        { t: "The cold-start problem: new users or new items with few or no ratings are hard for collaborative filtering.", c: true, p: "Recommender Systems · Cold start", e: "True; CF relies entirely on interaction data." },
        { t: "Content-based filtering can recommend a brand-new item with no ratings, because it uses the item's own features.", c: true, p: "Recommender Systems · Content-based filtering", e: "True; it matches item attributes (genre, keywords, TF-IDF of text) against the user's profile, easing item cold start." },
        { t: "Matrix factorisation, which learns latent user and item factors from the rating matrix, is a collaborative-filtering technique.", c: true, p: "Recommender Systems · Matrix factorization", e: "True; it was central to the Netflix Prize solutions and uses only the rating matrix, not content features." }
      ]
    },
    {
      id: "X7-24",
      section: "Social impact",
      q: "Which of the following statements about filter bubbles and echo chambers are true?",
      options: [
        { t: "A filter bubble arises when personalisation algorithms mostly show content that matches a user's past behaviour, cutting them off from differing views.", c: true, p: "Social Computing · Filter bubbles", e: "True; the term was coined by Eli Pariser (2011)." },
        { t: "An echo chamber is a closed group in which like-minded members repeat and amplify each other's beliefs.", c: true, p: "Social Computing · Echo chambers", e: "True; repetition inside a homogeneous group reinforces existing views." },
        { t: "Filter bubbles can arise only from users' deliberate choices, never from algorithmic ranking.", c: false, p: "Social Computing · Filter bubbles", e: "False. The concern is precisely that algorithmic personalisation creates them, often without the user noticing." },
        { t: "Optimising a recommender purely for predicted click-through rate guarantees exposure to diverse viewpoints.", c: false, p: "Social Computing · Filter bubbles", e: "False. Pure engagement optimisation tends to repeat what users already click; diversity and serendipity must be added deliberately." },
        { t: "Homophily in who-follows-whom tends to weaken echo chambers.", c: false, p: "Social Computing · Echo chambers", e: "False. Homophily clusters like-minded people together, which strengthens echo chambers." }
      ]
    }
  ]
});
