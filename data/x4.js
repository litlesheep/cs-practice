/*
 * Extra 4 — AIMA: Agents, Search & Games
 * (AIMA 4e Ch2–Ch6: agents, uninformed/informed search, local search, adversarial search, CSP)
 */
QuizBank.register({
  id: "x4",
  title: "Extra 4 — AIMA: Agents, Search & Games",
  pdfOffset: 0,
  questions: [
    {
      id: "X4-01",
      section: "Rational agents",
      q: "Which of the following statements about rational agents are true?",
      options: [
        { t: "A rational agent selects the action expected to maximize its performance measure, given its percept sequence and built-in knowledge.", c: true, p: "AIMA 4e Ch2 · Rationality", e: "This is the standard definition of a rational agent: maximize EXPECTED performance given what it has perceived and knows." },
        { t: "Rationality requires omniscience, i.e. knowing the actual outcome of every action in advance.", c: false, p: "AIMA 4e Ch2 · Rationality", e: "Rationality is not omniscience; it maximizes expected performance, while omniscience would maximize actual performance (impossible in reality)." },
        { t: "An agent that performs information-gathering (exploratory) actions is irrational, because exploration can lower its immediate performance.", c: false, p: "AIMA 4e Ch2 · Rationality", e: "Information gathering and exploration are an important part of rationality (e.g. looking before crossing a road)." },
        { t: "The agent function maps percept sequences to actions; the agent program implements that function on a physical architecture.", c: true, p: "AIMA 4e Ch2 · Agent programs", e: "Agent = architecture + program; the program is a concrete implementation of the abstract agent function." },
        { t: "A rational agent is one whose actions always produce the best actual outcome.", c: false, p: "AIMA 4e Ch2 · Rationality", e: "Unforeseeable events can make a rational choice turn out badly; rationality is judged by expected, not actual, outcome." }
      ]
    },
    {
      id: "X4-02",
      section: "PEAS",
      q: "For the PEAS description of an automated taxi driver, which of the following are correctly categorized?",
      options: [
        { t: "Performance measure: safe, fast, legal, comfortable trip; maximize profits", c: true, p: "AIMA 4e Ch2 · PEAS", e: "These are the criteria by which the taxi's behaviour is evaluated." },
        { t: "Environment: roads, other traffic, pedestrians, customers, weather", c: true, p: "AIMA 4e Ch2 · PEAS", e: "These make up the task environment the taxi operates in." },
        { t: "Actuators: steering, accelerator, brake, signal, horn, display", c: true, p: "AIMA 4e Ch2 · PEAS", e: "Actuators are the means by which the agent acts on the environment." },
        { t: "Sensors: cameras, radar/LiDAR, speedometer, GPS, accelerometer", c: true, p: "AIMA 4e Ch2 · PEAS", e: "Sensors are the means by which the agent perceives the environment." },
        { t: "Actuators: odometer, accelerometer, engine sensors", c: false, p: "AIMA 4e Ch2 · PEAS", e: "These devices measure the state of the car — they are sensors, not actuators." }
      ]
    },
    {
      id: "X4-03",
      section: "Task environments",
      q: "Using the standard task-environment classification, which of the following are correct?",
      options: [
        { t: "Crossword puzzle: deterministic and static", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "The next state is determined by the action, and the puzzle does not change while the agent deliberates." },
        { t: "Poker: fully observable", c: false, p: "AIMA 4e Ch2 · Properties of task environments", e: "Opponents' cards are hidden, so poker is partially observable." },
        { t: "Backgammon: stochastic", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "Dice rolls make the outcome of the next state uncertain (stochastic), although the board is fully observable." },
        { t: "Taxi driving: fully observable and static", c: false, p: "AIMA 4e Ch2 · Properties of task environments", e: "Taxi driving is partially observable, stochastic, dynamic and continuous." },
        { t: "Chess without a clock: episodic", c: false, p: "AIMA 4e Ch2 · Properties of task environments", e: "Each move affects all future moves, so chess is sequential, not episodic." }
      ]
    },
    {
      id: "X4-04",
      section: "Task environments",
      q: "Which of the following statements about environment properties are true?",
      options: [
        { t: "In an episodic environment, the decision in one episode does not affect later episodes.", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "Episodic = experience divided into atomic episodes; the agent need not think ahead. Sequential = current decisions affect future ones." },
        { t: "A semidynamic environment does not change with the passage of time, but the agent's performance score does (e.g. chess with a clock).", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "That is the definition of semidynamic; chess played with a clock is the usual example." },
        { t: "An environment is fully observable if the sensors give access to all aspects relevant to the choice of action at each point in time.", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "Then the agent need not maintain internal state to track the world." },
        { t: "An environment is deterministic if the next state is completely determined by the current state and the agent's action.", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "Otherwise it is nondeterministic (or stochastic)." },
        { t: "A model that lists possible outcomes without probabilities is called nondeterministic; one that quantifies outcomes with probabilities is called stochastic.", c: true, p: "AIMA 4e Ch2 · Properties of task environments", e: "AIMA 4e uses exactly this distinction between nondeterministic and stochastic models." }
      ]
    },
    {
      id: "X4-05",
      section: "Agent types",
      q: "Which of the following statements about agent program types are true?",
      options: [
        { t: "A simple reflex agent works correctly only if the correct decision can be made from the current percept alone, i.e. the environment is fully observable.", c: true, p: "AIMA 4e Ch2 · Simple reflex agents", e: "It ignores percept history, so in partially observable environments it may fail or loop forever." },
        { t: "A model-based reflex agent maintains internal state that depends on the percept history, using a transition model and a sensor model.", c: true, p: "AIMA 4e Ch2 · Model-based reflex agents", e: "The internal state tracks the unobserved aspects of the current world." },
        { t: "A goal-based agent chooses actions only by matching condition–action rules and never considers the future.", c: false, p: "AIMA 4e Ch2 · Goal-based agents", e: "Goal-based agents explicitly consider 'what will happen if I do A' and whether it achieves the goal (search/planning)." },
        { t: "A utility-based agent cannot handle trade-offs between conflicting goals.", c: false, p: "AIMA 4e Ch2 · Utility-based agents", e: "The opposite: a utility function lets the agent trade off conflicting goals and weigh the likelihood of success." },
        { t: "In a learning agent, the critic is the component that selects external actions.", c: false, p: "AIMA 4e Ch2 · Learning agents", e: "The performance element selects external actions; the critic gives feedback on how well the agent is doing." }
      ]
    },
    {
      id: "X4-06",
      section: "Learning agents",
      q: "In the general learning-agent architecture, which component is responsible for suggesting exploratory actions that lead to new and informative experiences?",
      options: [
        { t: "Performance element", c: false, p: "AIMA 4e Ch2 · Learning agents", e: "The performance element selects the external actions the agent normally takes (the whole previous 'agent')." },
        { t: "Critic", c: false, p: "AIMA 4e Ch2 · Learning agents", e: "The critic tells the learning element how well the agent is doing with respect to a fixed performance standard." },
        { t: "Learning element", c: false, p: "AIMA 4e Ch2 · Learning agents", e: "The learning element makes improvements to the performance element using the critic's feedback." },
        { t: "Problem generator", c: true, p: "AIMA 4e Ch2 · Learning agents", e: "The problem generator proposes possibly suboptimal, exploratory actions so the agent can discover better ones in the long run." },
        { t: "Sensor model", c: false, p: "AIMA 4e Ch2 · Model-based reflex agents", e: "A sensor model describes how the world state is reflected in percepts; it is not one of the four learning-agent components." }
      ]
    },
    {
      id: "X4-07",
      section: "Problem formulation",
      q: "Which of the following are **NOT** part of the formal definition of a search problem?",
      options: [
        { t: "Heuristic function h(n)", c: true, p: "AIMA 4e Ch3 · Problem formulation", e: "NOT part of the problem: a heuristic is extra knowledge used by informed search algorithms." },
        { t: "Frontier (priority queue of nodes to expand)", c: true, p: "AIMA 4e Ch3 · Search data structures", e: "NOT part of the problem: the frontier is a data structure of the search algorithm." },
        { t: "Transition model RESULT(s, a)", c: false, p: "AIMA 4e Ch3 · Problem formulation", e: "Part of the problem definition (with state space, initial state, goal states, actions and action-cost function), so not an answer." },
        { t: "Initial state", c: false, p: "AIMA 4e Ch3 · Problem formulation", e: "Part of the problem definition, so not an answer." },
        { t: "Reached (explored) table", c: true, p: "AIMA 4e Ch3 · Search data structures", e: "NOT part of the problem: a lookup table of reached states belongs to the graph-search algorithm." }
      ]
    },
    {
      id: "X4-08",
      section: "Problem formulation",
      q: "How many distinct states of the 8-puzzle are reachable from any given start state?",
      options: [
        { t: "362,880", c: false, p: "AIMA 4e Ch3 · Example problems", e: "9! = 362,880 counts all arrangements, but the state space splits into two disjoint halves (parity)." },
        { t: "181,440", c: true, p: "AIMA 4e Ch3 · Example problems", e: "9!/2 = 181,440: only half of all arrangements are reachable from a given state." },
        { t: "40,320", c: false, p: "AIMA 4e Ch3 · Example problems", e: "8! = 40,320 ignores the blank's position." },
        { t: "387,420,489", c: false, p: "AIMA 4e Ch3 · Example problems", e: "9^9 would allow repeated tiles, which is impossible." },
        { t: "4,608", c: false, p: "AIMA 4e Ch3 · Example problems", e: "9·2^9 = 4,608 is an unrelated value (resembling the n·2^n vacuum-world formula)." }
      ]
    },
    {
      id: "X4-09",
      section: "Uninformed search",
      q: "Which of the following statements are **NOT** true? (Assume b is finite and every action cost ≥ ε > 0.)",
      options: [
        { t: "Breadth-first search has space complexity O(b^d).", c: false, p: "AIMA 4e Ch3 · Breadth-first search", e: "True statement (not an answer): BFS keeps every node of the last level in memory." },
        { t: "Depth-first search is complete even in infinite state spaces.", c: true, p: "AIMA 4e Ch3 · Depth-first search", e: "NOT true: DFS can go down an infinite path forever, so it is incomplete in infinite spaces." },
        { t: "Uniform-cost search expands nodes in order of their path cost g(n).", c: false, p: "AIMA 4e Ch3 · Uniform-cost search", e: "True statement (not an answer): UCS (Dijkstra) expands the lowest-g node first." },
        { t: "Breadth-first search is cost-optimal for arbitrary positive action costs.", c: true, p: "AIMA 4e Ch3 · Breadth-first search", e: "NOT true: BFS finds the shallowest goal, which is cost-optimal only when all action costs are equal." },
        { t: "When all action costs are equal, uniform-cost search behaves similarly to breadth-first search.", c: false, p: "AIMA 4e Ch3 · Uniform-cost search", e: "True statement (not an answer): with equal costs g(n) is proportional to depth." }
      ]
    },
    {
      id: "X4-10",
      section: "Uninformed search",
      q: "Which of the following statements are true? (b = branching factor, d = depth of the shallowest solution, ℓ = depth limit.)",
      options: [
        { t: "Iterative deepening search uses O(bd) memory.", c: true, p: "AIMA 4e Ch3 · Iterative deepening", e: "IDS is depth-first in each iteration, so it stores only one path plus siblings: O(bd)." },
        { t: "Iterative deepening search has time complexity O(b^(d+1)), asymptotically worse than BFS.", c: false, p: "AIMA 4e Ch3 · Iterative deepening", e: "Regenerating upper levels costs only a constant factor; IDS is O(b^d), the same as BFS." },
        { t: "Bidirectional search (BFS from both ends) has time complexity O(b^(d/2)).", c: true, p: "AIMA 4e Ch3 · Bidirectional search", e: "Two searches of depth d/2 meet in the middle: b^(d/2) + b^(d/2) ≪ b^d." },
        { t: "Depth-limited search is complete for every depth limit ℓ.", c: false, p: "AIMA 4e Ch3 · Depth-limited search", e: "If ℓ < d the shallowest goal is beyond the limit and is never found." },
        { t: "Iterative deepening is the preferred uninformed method when the search space is large and the solution depth is unknown.", c: true, p: "AIMA 4e Ch3 · Iterative deepening", e: "It combines BFS's completeness/optimality (unit costs) with DFS's linear memory." }
      ]
    },
    {
      id: "X4-11",
      section: "Uninformed search",
      q: "A tree has uniform branching factor b = 3 and the only goal is at depth d = 3. Count generated nodes (root excluded) in the worst case, where every search generates the whole tree down to depth d. Which statements are true?",
      options: [
        { t: "Iterative deepening generates 54 nodes.", c: true, p: "AIMA 4e Ch3 · Iterative deepening", e: "Depth-k nodes are generated in iterations ℓ = k..3, i.e. (d−k+1) times: 3·3 + 2·9 + 1·27 = 9 + 18 + 27 = 54." },
        { t: "Breadth-first search generates 39 nodes.", c: true, p: "AIMA 4e Ch3 · Breadth-first search", e: "3 + 9 + 27 = 39." },
        { t: "Iterative deepening generates more than twice as many nodes as BFS.", c: false, p: "AIMA 4e Ch3 · Iterative deepening", e: "54/39 ≈ 1.38 — the overhead is modest because most nodes are at the bottom level." },
        { t: "Iterative deepening generates 81 nodes.", c: false, p: "AIMA 4e Ch3 · Iterative deepening", e: "81 = 3·27 would assume every level is regenerated 3 times; the correct total is 54." },
        { t: "Iterative deepening generates the depth-3 nodes three times.", c: false, p: "AIMA 4e Ch3 · Iterative deepening", e: "Bottom-level nodes are generated only once (in the last iteration); depth-1 nodes are the ones generated 3 times." }
      ]
    },
    {
      id: "X4-12",
      section: "Uniform-cost search",
      q: "Run uniform-cost search (graph search) from S to G on the graph below. Which statements are true?",
      code: "Undirected graph, edge costs:\nS–A 1   S–B 4   S–E 2   A–B 2   A–C 5\nB–C 1   B–D 5   C–G 3   D–G 1   E–G 9\n\nHeuristic h(n):  S 6  A 5  B 3  C 2  D 1  E 8  G 0\n\nGoal test when a node is selected for expansion.\nTies broken alphabetically. A cheaper path found later\nreplaces the frontier entry of a not-yet-expanded node.",
      options: [
        { t: "UCS expands nodes in the order S, A, E, B, C, G.", c: true, p: "AIMA 4e Ch3 · Uniform-cost search", e: "g-values when expanded: S0, A1, E2, B3 (via A), C4 (via B), G7 (via C). D (g=8) and the path via E (g=11) are never needed." },
        { t: "UCS returns S–A–B–C–G with cost 7.", c: true, p: "AIMA 4e Ch3 · Uniform-cost search", e: "1 + 2 + 1 + 3 = 7, which is optimal (S–B–C–G = 8, S–B–D–G = 10, S–E–G = 11)." },
        { t: "UCS expands D before it expands G.", c: false, p: "AIMA 4e Ch3 · Uniform-cost search", e: "The best g(D) is 3 + 5 = 8 > 7, so G (g = 7) is expanded first and the search stops." },
        { t: "B first enters the frontier with g = 4 (via S) and is later improved to g = 3 (via A).", c: true, p: "AIMA 4e Ch3 · Uniform-cost search", e: "Expanding S adds B with g = 4; expanding A finds S–A–B with g = 3 < 4, so the entry is replaced." },
        { t: "UCS returns S–E–G because it has the fewest edges.", c: false, p: "AIMA 4e Ch3 · Uniform-cost search", e: "UCS minimizes path cost, not edge count; S–E–G costs 11." }
      ]
    },
    {
      id: "X4-13",
      section: "A* search",
      q: "Run A* (graph search) from S to G on the same graph and heuristic. Which statements are true?",
      code: "Undirected graph, edge costs:\nS–A 1   S–B 4   S–E 2   A–B 2   A–C 5\nB–C 1   B–D 5   C–G 3   D–G 1   E–G 9\n\nHeuristic h(n):  S 6  A 5  B 3  C 2  D 1  E 8  G 0\n\nf(n) = g(n) + h(n). Goal test on expansion.\nTies broken alphabetically. A cheaper path replaces\nthe frontier entry of a not-yet-expanded node.",
      options: [
        { t: "A* expands S, A, B, C, G in that order.", c: true, p: "AIMA 4e Ch3 · A* search", e: "f(S)=6; then A: 1+5=6; B via A: 3+3=6; C via B: 4+2=6; G: 7+0=7." },
        { t: "A* never expands E.", c: true, p: "AIMA 4e Ch3 · A* search", e: "f(E) = 10 > C* = 7, so E is still on the frontier when G is expanded." },
        { t: "When E is generated, f(E) = 10.", c: true, p: "AIMA 4e Ch3 · A* search", e: "g(E) = 2, h(E) = 8, so f(E) = 10." },
        { t: "Every node A* expands here has f(n) ≤ C* = 7.", c: true, p: "AIMA 4e Ch3 · A* search", e: "Expanded f-values are 6, 6, 6, 6, 7; with a consistent heuristic A* expands no node with f(n) > C*." },
        { t: "A* returns S–B–D–G with cost 10.", c: false, p: "AIMA 4e Ch3 · A* search", e: "h is consistent, so A* returns the optimal path S–A–B–C–G with cost 7." }
      ]
    },
    {
      id: "X4-14",
      section: "Greedy best-first search",
      q: "Run greedy best-first search (graph search) from S to G on the same graph and heuristic. Which statements are true?",
      code: "Undirected graph, edge costs:\nS–A 1   S–B 4   S–E 2   A–B 2   A–C 5\nB–C 1   B–D 5   C–G 3   D–G 1   E–G 9\n\nHeuristic h(n):  S 6  A 5  B 3  C 2  D 1  E 8  G 0\n\nGoal test on expansion. Ties broken alphabetically.",
      options: [
        { t: "Greedy best-first search returns the path S–B–D–G.", c: true, p: "AIMA 4e Ch3 · Greedy best-first search", e: "Expand S (frontier A5, B3, E8) → B (adds C2, D1) → D (adds G0) → G. Path S–B–D–G." },
        { t: "The returned path costs 10, which is 3 more than the optimal cost 7.", c: true, p: "AIMA 4e Ch3 · Greedy best-first search", e: "4 + 5 + 1 = 10 versus the optimal S–A–B–C–G = 7: greedy search is not cost-optimal." },
        { t: "Greedy search expands C before D because C has the smaller path cost g.", c: false, p: "AIMA 4e Ch3 · Greedy best-first search", e: "Greedy orders by h only: h(D) = 1 < h(C) = 2, so D is expanded and C never is." },
        { t: "Greedy best-first search is cost-optimal whenever h is consistent.", c: false, p: "AIMA 4e Ch3 · Greedy best-first search", e: "This h is consistent, yet greedy returned a cost-10 path; greedy ignores g(n)." },
        { t: "Greedy best-first search uses the evaluation function f(n) = g(n) + h(n).", c: false, p: "AIMA 4e Ch3 · Greedy best-first search", e: "Greedy uses f(n) = h(n); g(n) + h(n) is A*." }
      ]
    },
    {
      id: "X4-15",
      section: "Admissible & consistent heuristics",
      q: "On the graph below, the true optimal costs to G are h*(S..G) = 7, 6, 4, 3, 1, 9, 0. Three heuristics are proposed. Which statements are true?",
      code: "Undirected graph, edge costs:\nS–A 1   S–B 4   S–E 2   A–B 2   A–C 5\nB–C 1   B–D 5   C–G 3   D–G 1   E–G 9\n\n       S  A  B  C  D  E  G\nh*     7  6  4  3  1  9  0\nh1     7  6  4  3  1  9  0\nh2     6  7  3  2  1  8  0\nh3     5  4  4  1  1  3  0\n\nA* graph search does NOT re-open expanded nodes;\nties broken alphabetically.",
      options: [
        { t: "h1 is both admissible and consistent.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "h1 = h*, the exact cost-to-go, which never overestimates and satisfies h*(n) ≤ c(n,n') + h*(n') on every edge." },
        { t: "h2 is admissible.", c: false, p: "AIMA 4e Ch3 · Heuristic functions", e: "h2(A) = 7 > h*(A) = 6, so h2 overestimates at A." },
        { t: "h3 is admissible.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "Every h3 value ≤ h*: 5≤7, 4≤6, 4≤4, 1≤3, 1≤1, 3≤9, 0≤0." },
        { t: "h3 is consistent.", c: false, p: "AIMA 4e Ch3 · Heuristic functions", e: "Edge B–C: h3(B) = 4 > c(B,C) + h3(C) = 1 + 1 = 2, so the triangle inequality fails." },
        { t: "A* graph search with h2 returns S–B–C–G with cost 8, which is not optimal.", c: true, p: "AIMA 4e Ch3 · A* search", e: "f(A) = 1+7 = 8 > f(B) = 4+3 = 7, so B then C (f = 5+2 = 7) are expanded and closed; G gets g = 8 (f = 8). A (f = 8, alphabetically first) is expanded but cannot re-open B, so G is returned with cost 8." }
      ]
    },
    {
      id: "X4-16",
      section: "Admissible & consistent heuristics",
      q: "Which of the following statements about heuristics for A* are true?",
      options: [
        { t: "Every consistent heuristic (with h(goal) = 0) is admissible.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "Summing h(n) ≤ c(n,n') + h(n') along an optimal path to the goal gives h(n) ≤ h*(n)." },
        { t: "With a consistent heuristic, the first time A* graph search expands a state it has reached it along an optimal path, so no re-opening is needed.", c: true, p: "AIMA 4e Ch3 · A* search", e: "Consistency makes f non-decreasing along paths, so the first expansion of a state has minimal g." },
        { t: "h(n) = 0 for all n is admissible and consistent.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "0 never overestimates and 0 ≤ c(n,n') + 0 always holds (non-negative costs)." },
        { t: "A* with h(n) = 0 behaves like uniform-cost search.", c: true, p: "AIMA 4e Ch3 · A* search", e: "f(n) = g(n) + 0 = g(n), exactly UCS's ordering." },
        { t: "With a consistent heuristic, f(n) is non-decreasing along any path.", c: true, p: "AIMA 4e Ch3 · A* search", e: "f(n') = g(n) + c(n,n') + h(n') ≥ g(n) + h(n) = f(n)." }
      ]
    },
    {
      id: "X4-17",
      section: "A* search",
      q: "Which of the following statements about A* are true?",
      options: [
        { t: "A* tree search (no duplicate detection) with an admissible heuristic is cost-optimal.", c: true, p: "AIMA 4e Ch3 · A* search", e: "Admissibility suffices when every path is kept (or when nodes may be re-opened)." },
        { t: "A* graph search that never re-opens expanded states can return a suboptimal solution if h is admissible but inconsistent.", c: true, p: "AIMA 4e Ch3 · A* search", e: "A state may first be expanded via a suboptimal path; without re-opening, the better path is discarded." },
        { t: "A*'s main practical drawback is memory, since it keeps all generated nodes.", c: true, p: "AIMA 4e Ch3 · Memory-bounded search", e: "This motivates IDA*, RBFS, SMA* and beam search." },
        { t: "With an inadmissible heuristic, A* is guaranteed NOT to find an optimal solution.", c: false, p: "AIMA 4e Ch3 · A* search", e: "It may still find an optimal solution; optimality is just no longer guaranteed." },
        { t: "A* (with a consistent heuristic) expands every node with f(n) > C*.", c: false, p: "AIMA 4e Ch3 · A* search", e: "The opposite: it expands all nodes with f(n) < C* and none with f(n) > C* (they are pruned)." }
      ]
    },
    {
      id: "X4-18",
      section: "8-puzzle heuristics",
      q: "For the 8-puzzle state below, h1 = number of misplaced tiles (blank not counted) and h2 = sum of Manhattan distances of the tiles (blank not counted). Which statements are true?",
      code: "Current      Goal\n1 7 4        _ 1 2\n3 _ 8        3 4 5\n6 5 2        6 7 8",
      options: [
        { t: "h1 = 6", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "Tiles 3 and 6 are in place; 1, 7, 4, 8, 5, 2 are misplaced → 6." },
        { t: "h2 = 10", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "1:1, 7:2, 4:2, 3:0, 8:1, 6:0, 5:2, 2:2 → 1+2+2+0+1+0+2+2 = 10." },
        { t: "h1 = 8", c: false, p: "AIMA 4e Ch3 · Heuristic functions", e: "Two tiles (3 and 6) are already in their goal squares, so h1 = 6." },
        { t: "Tile 2 contributes 1 to h2.", c: false, p: "AIMA 4e Ch3 · Heuristic functions", e: "Tile 2 is at row 2, col 2 and belongs at row 0, col 2: distance 2." },
        { t: "The optimal solution takes 12 moves, so both h1 and h2 underestimate the true cost.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "A breadth-first search confirms 12 moves; 6 ≤ 10 ≤ 12, as expected for admissible heuristics (h2 dominates h1)." }
      ]
    },
    {
      id: "X4-19",
      section: "Heuristic design",
      q: "Which of the following statements about designing heuristics are true?",
      options: [
        { t: "If h1 and h2 are admissible and h2(n) ≥ h1(n) for all n, then h2 dominates h1, and A* with h2 never expands more nodes than with h1 (apart from ties).", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "Every node with f(n) < C* is surely expanded; a larger admissible h puts fewer nodes below C*." },
        { t: "The exact cost of an optimal solution to a relaxed problem is an admissible heuristic for the original problem.", c: true, p: "AIMA 4e Ch3 · Relaxed problems", e: "Relaxing adds edges to the state space, so the optimal original solution is also a relaxed solution — it cannot be cheaper." },
        { t: "For admissible h1 and h2, max(h1, h2) is admissible and dominates both.", c: true, p: "AIMA 4e Ch3 · Heuristic functions", e: "The max of underestimates is still an underestimate, and it is ≥ each component." },
        { t: "For admissible h1 and h2, h1 + h2 is always admissible.", c: false, p: "AIMA 4e Ch3 · Heuristic functions", e: "The sum can overestimate (e.g. h1 = h2 = h* gives 2h*)." },
        { t: "Manhattan distance is the exact solution cost of a relaxed 8-puzzle in which a tile may move to any adjacent square, even an occupied one.", c: true, p: "AIMA 4e Ch3 · Relaxed problems", e: "Each tile then moves independently along its shortest path; the total is the Manhattan distance." }
      ]
    },
    {
      id: "X4-20",
      section: "Effective branching factor",
      q: "A* finds a solution at depth d = 4 after generating N = 40 nodes (root excluded). Using N = b* + (b*)² + (b*)³ + (b*)⁴, what is the effective branching factor b*?",
      options: [
        { t: "≈ 1.92", c: false, p: "AIMA 4e Ch3 · Effective branching factor", e: "1.92 + 1.92² + 1.92³ + 1.92⁴ ≈ 26.3 < 40." },
        { t: "≈ 2.18", c: true, p: "AIMA 4e Ch3 · Effective branching factor", e: "2.18 + 4.75 + 10.36 + 22.59 ≈ 39.9 ≈ 40." },
        { t: "≈ 2.50", c: false, p: "AIMA 4e Ch3 · Effective branching factor", e: "2.5 + 6.25 + 15.6 + 39.1 ≈ 63.4 > 40." },
        { t: "≈ 3.16", c: false, p: "AIMA 4e Ch3 · Effective branching factor", e: "√10 ≈ 3.16 gives ≈ 144 nodes." },
        { t: "= 10", c: false, p: "AIMA 4e Ch3 · Effective branching factor", e: "N/d = 10 is not the effective branching factor; b = 10 would give 11,110 nodes." }
      ]
    },
    {
      id: "X4-21",
      section: "Hill climbing",
      q: "Which of the following statements about hill-climbing search are true?",
      options: [
        { t: "Hill climbing keeps only the current state; it does not maintain a search tree.", c: true, p: "AIMA 4e Ch4 · Local search", e: "Local search uses constant memory and does not record paths." },
        { t: "Random-restart hill climbing is complete with probability approaching 1.", c: true, p: "AIMA 4e Ch4 · Hill climbing", e: "Eventually some restart generates a goal (or a start state in the global maximum's basin)." },
        { t: "Steepest-ascent hill climbing always finds the global maximum.", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "It can get stuck at local maxima, ridges and plateaus." },
        { t: "Allowing an unlimited number of sideways moves guarantees escape from a flat local maximum.", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "Sideways moves help on shoulders, but on a flat local maximum the search wanders forever; hence a limit on sideways moves." },
        { t: "Stochastic hill climbing always chooses the steepest uphill neighbor.", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "It chooses at random among uphill moves (probability may depend on steepness); steepest-ascent picks the best." }
      ]
    },
    {
      id: "X4-22",
      section: "Simulated annealing",
      q: "Simulated annealing (maximizing). The current state has value 10 and a randomly chosen neighbor has value 7, so ΔE = −3. A worse move is accepted with probability e^(ΔE/T). Which statements are true?",
      options: [
        { t: "At T = 5 the move is accepted with probability ≈ 0.55.", c: true, p: "AIMA 4e Ch4 · Simulated annealing", e: "e^(−3/5) = e^(−0.6) ≈ 0.549." },
        { t: "At T = 1 the move is accepted with probability ≈ 0.05.", c: true, p: "AIMA 4e Ch4 · Simulated annealing", e: "e^(−3) ≈ 0.0498." },
        { t: "A neighbor with value 12 is accepted with probability e^(2/T).", c: false, p: "AIMA 4e Ch4 · Simulated annealing", e: "Improving moves (ΔE > 0) are always accepted (probability 1); e^(2/T) > 1 is not a probability." },
        { t: "As T → 0, the probability of accepting this worse move goes to 0.", c: true, p: "AIMA 4e Ch4 · Simulated annealing", e: "e^(−3/T) → 0, so the algorithm behaves like (first-choice) hill climbing at low temperature." },
        { t: "A neighbor with value 4 at T = 10 has the same acceptance probability as this move at T = 5.", c: true, p: "AIMA 4e Ch4 · Simulated annealing", e: "ΔE = −6, T = 10: e^(−0.6) ≈ 0.549, the same as e^(−3/5)." }
      ]
    },
    {
      id: "X4-23",
      section: "Local search variants",
      q: "Which of the following statements about local search variants are true?",
      options: [
        { t: "Local beam search with k states is equivalent to running k random restarts in parallel.", c: false, p: "AIMA 4e Ch4 · Local beam search", e: "In beam search the k states share information: the best k of all successors are kept, so effort concentrates where progress is made." },
        { t: "Stochastic beam search chooses successors with probability that increases with their value.", c: true, p: "AIMA 4e Ch4 · Local beam search", e: "This keeps diversity and avoids all k states crowding into one region." },
        { t: "If the temperature is lowered slowly enough, simulated annealing finds a global optimum with probability approaching 1.", c: true, p: "AIMA 4e Ch4 · Simulated annealing", e: "A standard convergence property of simulated annealing." },
        { t: "Local search needs memory proportional to the depth of the search tree.", c: false, p: "AIMA 4e Ch4 · Local search", e: "Local search typically uses constant memory (current state(s) only)." },
        { t: "First-choice hill climbing generates all successors and then picks the best one.", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "It generates successors randomly until one better than the current state is found — useful when there are many successors." }
      ]
    },
    {
      id: "X4-24",
      section: "Genetic algorithms",
      q: "8-queens genetic algorithm: digit i = row of the queen in column i. Fitness = number of NON-attacking pairs of queens (max 28). Parents P1 = 16257483 and P2 = 52813647 are crossed over after the 4th digit. Which statements are true?",
      options: [
        { t: "The offspring are 16253647 and 52817483.", c: true, p: "AIMA 4e Ch4 · Genetic algorithms", e: "1625|3647 (P1 prefix + P2 suffix) and 5281|7483 (P2 prefix + P1 suffix)." },
        { t: "Fitness(P1) = 27.", c: true, p: "AIMA 4e Ch4 · Genetic algorithms", e: "Only one attacking pair (columns 4 and 7: rows 5 and 8, a diagonal) → 28 − 1 = 27." },
        { t: "Fitness(52817483) = 24.", c: false, p: "AIMA 4e Ch4 · Genetic algorithms", e: "52817483 has 2 attacking pairs → fitness 26 (the other child 16253647 has fitness 24)." },
        { t: "Crossover always produces offspring at least as fit as both parents.", c: false, p: "AIMA 4e Ch4 · Genetic algorithms", e: "Here child 16253647 (24) is worse than both parents (27 and 25)." },
        { t: "Mutation means exchanging the halves of two parent strings.", c: false, p: "AIMA 4e Ch4 · Genetic algorithms", e: "That is crossover; mutation randomly changes a position (here, moves one queen) with small probability." }
      ]
    },
    {
      id: "X4-25",
      section: "Hill climbing",
      q: "For the 8-queens state 64215573 (digit i = row of the queen in column i), what is h = the number of pairs of queens attacking each other (directly or indirectly)?",
      options: [
        { t: "3", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "3 is the h of the best neighbor (e.g. moving the queen in column 5 to row 8), not of this state." },
        { t: "4", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "One pair is missed; the attacking pairs are (c3,c4), (c3,c6), (c5,c6), (c5,c7), (c6,c8)." },
        { t: "5", c: true, p: "AIMA 4e Ch4 · Hill climbing", e: "Rows 6,4,2,1,5,5,7,3: same row c5–c6; diagonals c3–c4 (2,1), c3–c6 (2,5), c5–c7 (5,7), c6–c8 (5,3) → 5." },
        { t: "6", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "Too many: only 5 pairs share a row or diagonal." },
        { t: "7", c: false, p: "AIMA 4e Ch4 · Hill climbing", e: "Too many: only 5 pairs share a row or diagonal." }
      ]
    },
    {
      id: "X4-26",
      section: "Minimax & alpha-beta",
      q: "In the game tree below, MAX moves at the root and the three MIN nodes have the leaf values shown. Alpha-beta search examines children left to right. Which statements are true?",
      code: "        MAX\n   /     |     \\\n  B1     B2     B3      (MIN nodes)\n 4 7 9  2 8 6  10 3 5   (leaves)",
      options: [
        { t: "The minimax value of the root is 4.", c: true, p: "AIMA 4e Ch5 · Minimax", e: "B1 = min(4,7,9) = 4, B2 = 2, B3 = 3; root = max(4,2,3) = 4." },
        { t: "MAX's best move is to B3, because it contains the largest leaf (10).", c: false, p: "AIMA 4e Ch5 · Minimax", e: "MIN would reply with 3; MAX's best move is B1 (value 4)." },
        { t: "Alpha-beta prunes leaves 8 and 6 under B2.", c: true, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "After B1, α = 4. B2's first leaf 2 ≤ α, so B2 ≤ 2 and its remaining leaves are skipped." },
        { t: "Alpha-beta prunes leaf 5 under B3.", c: true, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "B3 sees 10 then 3; 3 ≤ α = 4, so B3 ≤ 3 and leaf 5 is skipped." },
        { t: "If the root's children were ordered B3, B1, B2, alpha-beta would prune fewer leaves in total.", c: true, p: "AIMA 4e Ch5 · Move ordering", e: "With B3 first, α = 3 after B3 (all 3 leaves examined), B1 is fully examined (4, 7, 9 all > 3), only 8 and 6 under B2 are pruned: 2 pruned instead of 3." }
      ]
    },
    {
      id: "X4-27",
      section: "Minimax & alpha-beta",
      q: "Alpha-beta search (left-to-right) on the tree below. Which leaves are pruned, i.e. never evaluated?",
      code: "               MAX\n          /           \\\n        MIN            MIN\n       /   \\          /   \\\n    MAX     MAX     MAX     MAX\n    / \\     / \\     / \\     / \\\n   3   5   6   9   1   2   0  -1",
      options: [
        { t: "9", c: true, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "Left MIN gets 5 from its first MAX child (β = 5). Its second MAX child sees 6 ≥ β, so 9 is pruned." },
        { t: "6", c: false, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "6 must be evaluated: it is what proves the second MAX child is ≥ 6 > 5." },
        { t: "0", c: true, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "Root α = 5. Right MIN's first MAX child = max(1,2) = 2 ≤ α, so the right MIN is ≤ 2 and its second MAX child (0, −1) is pruned." },
        { t: "−1", c: true, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "Pruned together with 0 (the whole second MAX subtree of the right MIN node). Root value = 5." },
        { t: "2", c: false, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "After seeing 1 the MAX node has value ≥ 1, which is still < α = 5 but MAX nodes cut only when value ≥ β (= +∞ here), so 2 is evaluated." }
      ]
    },
    {
      id: "X4-28",
      section: "Minimax & alpha-beta",
      q: "Which of the following statements about alpha-beta pruning are true? (b = branching factor, m = maximum depth.)",
      options: [
        { t: "With perfect move ordering, alpha-beta examines O(b^(m/2)) nodes.", c: true, p: "AIMA 4e Ch5 · Move ordering", e: "Effective branching factor becomes √b, so it can search about twice as deep as minimax in the same time." },
        { t: "With random move ordering, alpha-beta examines roughly O(b^(3m/4)) nodes.", c: true, p: "AIMA 4e Ch5 · Move ordering", e: "This is the standard approximate result for random ordering." },
        { t: "Alpha-beta pruning can change the minimax value computed for the root.", c: false, p: "AIMA 4e Ch5 · Alpha-beta pruning", e: "Pruning only skips branches that cannot influence the decision; the root value is the same as minimax." },
        { t: "Alpha-beta removes the need for an evaluation function in games such as chess.", c: false, p: "AIMA 4e Ch5 · Heuristic alpha-beta", e: "Even O(b^(m/2)) is far too much for chess; search must still be cut off and evaluated heuristically." },
        { t: "The amount of pruning does not depend on the order in which successors are examined.", c: false, p: "AIMA 4e Ch5 · Move ordering", e: "Ordering matters greatly (best-first ordering gives the most pruning); hence killer moves, iterative deepening, etc." }
      ]
    },
    {
      id: "X4-29",
      section: "Expectiminimax",
      q: "In the tree below, MAX chooses between chance nodes C1 and C2; below each outcome MIN chooses a leaf. Which statements are true?",
      code: "MAX root\n ├─ C1 (chance): p=0.6 → MIN(5, 9)   p=0.4 → MIN(2, 8)\n └─ C2 (chance): p=0.5 → MIN(4, 6)   p=0.5 → MIN(3, 7)",
      options: [
        { t: "The value of C1 is 3.8.", c: true, p: "AIMA 4e Ch5 · Stochastic games", e: "MIN values 5 and 2: 0.6·5 + 0.4·2 = 3.0 + 0.8 = 3.8." },
        { t: "The value of C2 is 3.5.", c: true, p: "AIMA 4e Ch5 · Stochastic games", e: "MIN values 4 and 3: 0.5·4 + 0.5·3 = 3.5." },
        { t: "The expectiminimax value of the root is 3.8, so MAX chooses C1.", c: true, p: "AIMA 4e Ch5 · Stochastic games", e: "max(3.8, 3.5) = 3.8." },
        { t: "If MAX assumed the worst outcome at each chance node, it would choose C2 instead.", c: true, p: "AIMA 4e Ch5 · Stochastic games", e: "Worst cases: C1 → min(5,2) = 2, C2 → min(4,3) = 3, so a worst-case MAX picks C2 — expectation changes the decision." },
        { t: "Only positive linear transformations of the leaf values are guaranteed to preserve expectiminimax decisions; merely order-preserving transformations may change them.", c: true, p: "AIMA 4e Ch5 · Stochastic games", e: "Because chance nodes average values, the evaluation must be a positive linear function of expected utility, unlike deterministic minimax." }
      ]
    },
    {
      id: "X4-30",
      section: "Monte Carlo tree search",
      q: "MCTS selection with UCB1(n) = U(n)/N(n) + C·√(ln N(parent) / N(n)), C = √2, parent visit count N(parent) = 20 (ln 20 ≈ 3.00). Which statements are true?",
      code: "Child   wins U(n)   visits N(n)\n  A         6           10\n  B         4            6\n  C         1            4",
      options: [
        { t: "Selection chooses child B.", c: true, p: "AIMA 4e Ch5 · Monte Carlo tree search", e: "UCB1: A ≈ 0.600 + 0.774 = 1.374, B ≈ 0.667 + 0.999 = 1.666, C ≈ 0.250 + 1.224 = 1.474; B is largest." },
        { t: "C's UCB1 value is larger than A's even though C has the lowest win rate.", c: true, p: "AIMA 4e Ch5 · Monte Carlo tree search", e: "1.474 > 1.374: C's few visits give a large exploration bonus." },
        { t: "A has the largest exploitation term U(n)/N(n).", c: false, p: "AIMA 4e Ch5 · Monte Carlo tree search", e: "B's 4/6 ≈ 0.667 > A's 6/10 = 0.6." },
        { t: "UCB1(A) ≈ 1.37.", c: true, p: "AIMA 4e Ch5 · Monte Carlo tree search", e: "0.6 + √2·√(3.00/10) ≈ 0.6 + 0.774 = 1.374." },
        { t: "Increasing C makes selection favor nodes that have already been visited many times.", c: false, p: "AIMA 4e Ch5 · Monte Carlo tree search", e: "A larger C weights the exploration term more, favoring rarely visited nodes." }
      ]
    },
    {
      id: "X4-31",
      section: "Cutoff & evaluation functions",
      q: "Which of the following statements about imperfect real-time game search are true?",
      options: [
        { t: "The horizon effect occurs when an unavoidable bad outcome is pushed beyond the search depth by delaying moves.", c: true, p: "AIMA 4e Ch5 · Heuristic alpha-beta", e: "The program 'hides' the loss past the cutoff, making a doomed position look fine." },
        { t: "Quiescence search extends the search in volatile positions (e.g. pending captures) before applying the evaluation function.", c: true, p: "AIMA 4e Ch5 · Heuristic alpha-beta", e: "The evaluation function should only be applied to quiescent positions." },
        { t: "A weighted linear evaluation function w1·f1 + … + wn·fn assumes each feature contributes independently of the others.", c: true, p: "AIMA 4e Ch5 · Evaluation functions", e: "Linear sums cannot express feature interactions (e.g. bishops more valuable in the endgame)." },
        { t: "At terminal states, a good evaluation function should order states the same way as the true utility function.", c: true, p: "AIMA 4e Ch5 · Evaluation functions", e: "Wins should evaluate better than draws, draws better than losses." },
        { t: "Forward pruning (e.g. beam search over moves) discards moves that look poor and may therefore discard the best move.", c: true, p: "AIMA 4e Ch5 · Forward pruning", e: "Unlike alpha-beta, forward pruning is unsafe: it can prune the actual best move." }
      ]
    },
    {
      id: "X4-32",
      section: "Constraint satisfaction problems",
      q: "Which of the following statements about CSPs are true?",
      options: [
        { t: "A CSP is defined by a set of variables X, a set of domains D and a set of constraints C.", c: true, p: "AIMA 4e Ch6 · Defining CSPs", e: "Each variable Xi has domain Di; each constraint specifies allowable value combinations for some variables." },
        { t: "Alldiff (all variables must take different values) is a global constraint.", c: true, p: "AIMA 4e Ch6 · Constraint types", e: "A global constraint involves an arbitrary number of variables; Alldiff is the most common example (Sudoku rows)." },
        { t: "A unary constraint restricts the value of a single variable.", c: true, p: "AIMA 4e Ch6 · Constraint types", e: "E.g. SA ≠ green; it can be removed by node consistency (pruning the domain)." },
        { t: "Every finite-domain constraint can be converted to binary constraints by introducing auxiliary variables.", c: true, p: "AIMA 4e Ch6 · Constraint types", e: "Hence many algorithms only consider binary CSPs." },
        { t: "A solution to a CSP is a complete and consistent assignment.", c: true, p: "AIMA 4e Ch6 · Defining CSPs", e: "Every variable assigned (complete) with no constraint violated (consistent)." }
      ]
    },
    {
      id: "X4-33",
      section: "Forward checking",
      q: "Map-colouring CSP for Australia with colours {R, G, B}. After assigning WA = G and then V = R with forward checking, which statements are true?",
      code: "Adjacency:\nWA: NT, SA\nNT: WA, SA, Q\nSA: WA, NT, Q, NSW, V\nQ:  NT, SA, NSW\nNSW: Q, SA, V\nV:  SA, NSW\nT:  (none)",
      options: [
        { t: "SA's domain is reduced to {B}.", c: true, p: "AIMA 4e Ch6 · Forward checking", e: "SA neighbours both WA (G removed) and V (R removed) → {B}." },
        { t: "NSW's domain is reduced to {G, B}.", c: true, p: "AIMA 4e Ch6 · Forward checking", e: "NSW neighbours V = R, so R is removed." },
        { t: "No domain becomes empty, so forward checking alone does not yet detect a failure.", c: true, p: "AIMA 4e Ch6 · Forward checking", e: "Domains: NT {R,B}, SA {B}, Q {R,G,B}, NSW {G,B}, T {R,G,B} — all non-empty." },
        { t: "Maintaining arc consistency (MAC/AC-3) would detect that this partial assignment cannot be completed.", c: true, p: "AIMA 4e Ch6 · Arc consistency", e: "SA = B forces NT = R and NSW = G; then Q (adjacent to NT, SA, NSW) has no value left. (WA–NT–Q–NSW–V alternate around SA, so WA and V must share a colour.)" },
        { t: "Q's domain is reduced to {R, B}.", c: false, p: "AIMA 4e Ch6 · Forward checking", e: "Q is not adjacent to WA or V, so forward checking leaves it {R, G, B}." }
      ]
    },
    {
      id: "X4-34",
      section: "CSP heuristics",
      q: "Which of the following statements about variable/value ordering in backtracking search are true?",
      options: [
        { t: "On the Australia map with no variable assigned, the degree heuristic selects SA.", c: true, p: "AIMA 4e Ch6 · Variable ordering", e: "SA is involved in 5 constraints (WA, NT, Q, NSW, V), more than any other region." },
        { t: "Minimum-remaining-values (MRV) is a value-ordering heuristic.", c: false, p: "AIMA 4e Ch6 · Variable ordering", e: "MRV chooses the next VARIABLE (the one with fewest legal values, 'fail-first')." },
        { t: "Least-constraining-value prefers the value that rules out the fewest choices for neighbouring variables.", c: true, p: "AIMA 4e Ch6 · Value ordering", e: "It leaves maximum flexibility for later assignments ('fail-last')." },
        { t: "Least-constraining-value is used to choose which variable to assign next.", c: false, p: "AIMA 4e Ch6 · Value ordering", e: "LCV orders VALUES of the already chosen variable; MRV and degree choose variables." },
        { t: "Tasmania (T) is an independent subproblem, since it has no constraints with other regions.", c: true, p: "AIMA 4e Ch6 · Problem structure", e: "Its constraint-graph component is disconnected and can be solved separately." }
      ]
    },
    {
      id: "X4-35",
      section: "Arc consistency",
      q: "Variables X, Y, Z each have domain {1, 2, 3, 4}; constraints are X < Y and Y < Z. After running AC-3, which statements are true?",
      options: [
        { t: "X's domain becomes {1, 2}.", c: true, p: "AIMA 4e Ch6 · Arc consistency", e: "Y ≤ 3 after Y < Z, so X < Y ≤ 3 leaves X ∈ {1, 2}." },
        { t: "Y's domain becomes {2, 3}.", c: true, p: "AIMA 4e Ch6 · Arc consistency", e: "Y needs some X < Y (removes 1) and some Z > Y (removes 4)." },
        { t: "Z's domain becomes {3, 4}.", c: true, p: "AIMA 4e Ch6 · Arc consistency", e: "Z > Y ≥ 2 leaves Z ∈ {3, 4}." },
        { t: "After AC-3 every remaining combination of values is a solution.", c: false, p: "AIMA 4e Ch6 · Arc consistency", e: "E.g. X = 2, Y = 2 violates X < Y; arc consistency does not imply global consistency." },
        { t: "AC-3 removes the value 4 from X's domain.", c: true, p: "AIMA 4e Ch6 · Arc consistency", e: "X = 4 has no supporting Y with 4 < Y in {1..4}." }
      ]
    },
    {
      id: "X4-36",
      section: "CSP structure & local search",
      q: "Which of the following statements are true? (n variables, domain size d, c binary constraints.)",
      options: [
        { t: "A CSP whose constraint graph is a tree can be solved in O(n·d²) time.", c: true, p: "AIMA 4e Ch6 · Tree-structured CSPs", e: "Topologically sort, make arcs directed-arc-consistent from leaves to root, then assign from root down without backtracking." },
        { t: "A tree-structured CSP still requires exponential-time backtracking in the worst case.", c: false, p: "AIMA 4e Ch6 · Tree-structured CSPs", e: "Tree-structured CSPs are solvable in linear time in n (O(nd²))." },
        { t: "If AC-3 leaves every domain non-empty, a solution is guaranteed to exist.", c: false, p: "AIMA 4e Ch6 · Arc consistency", e: "Arc consistency is only a local property; e.g. three mutually-adjacent regions with 2 colours each are arc consistent but unsolvable." },
        { t: "Min-conflicts is a local search method for CSPs that can solve even million-queens problems quickly.", c: true, p: "AIMA 4e Ch6 · Local search for CSPs", e: "Starting from a complete assignment, it repeatedly reassigns a conflicted variable to the value with the fewest conflicts." },
        { t: "Backtracking search for CSPs must try variable assignments in all n! orders to be complete.", c: false, p: "AIMA 4e Ch6 · Backtracking search", e: "CSPs are commutative: assigning one variable per level in a fixed order suffices, giving d^n leaves." }
      ]
    }
  ]
});
