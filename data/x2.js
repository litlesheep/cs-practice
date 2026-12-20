/*
 * Extra 2 — Graphs
 */
QuizBank.register({
  id: "x2",
  title: "Extra 2 — Graphs",
  pdfOffset: 0,
  questions: [
    {
      id: "X2-01",
      section: "Graph terminology",
      q: "Let G be an undirected graph with n vertices. Which of the following statements are true?",
      options: [
        { t: "If G is simple, it has at most n(n−1)/2 edges.", c: true, p: "Graphs · Terminology", e: "Each unordered pair of distinct vertices can contribute at most one edge: C(n,2) = n(n−1)/2." },
        { t: "If G has n vertices and n−1 edges, G must be connected.", c: false, p: "Graphs · Connectivity", e: "Counter-example: a triangle plus one isolated vertex has 4 vertices and 3 edges but is disconnected." },
        { t: "If G is a tree, it has exactly n−1 edges.", c: true, p: "Graphs · Trees", e: "A tree is a connected acyclic graph; every tree on n vertices has exactly n−1 edges." },
        { t: "A simple directed graph (no self-loops, no parallel arcs) on n vertices has at most n(n−1)/2 arcs.", c: false, p: "Graphs · Terminology", e: "Ordered pairs count: u→v and v→u are different arcs, so the maximum is n(n−1)." },
        { t: "If G is connected and has exactly n−1 edges, G is a tree.", c: true, p: "Graphs · Trees", e: "A connected graph with n−1 edges cannot contain a cycle (removing a cycle edge would leave a connected graph with n−2 edges, impossible), so it is a tree." }
      ]
    },
    {
      id: "X2-02",
      section: "Degrees and handshaking lemma",
      q: "Which of the following statements are true? (All graphs are finite.)",
      options: [
        { t: "In an undirected graph, the sum of all vertex degrees equals 2|E|.", c: true, p: "Graphs · Handshaking lemma", e: "Each edge contributes 1 to the degree of each of its two endpoints (handshaking lemma)." },
        { t: "In an undirected graph, the number of vertices of odd degree is even.", c: true, p: "Graphs · Handshaking lemma", e: "The degree sum 2|E| is even, so the odd degrees must occur an even number of times." },
        { t: "In a directed graph, the sum of in-degrees equals the sum of out-degrees, and both equal |E|.", c: true, p: "Graphs · Degrees", e: "Each arc adds exactly 1 out-degree at its tail and 1 in-degree at its head." },
        { t: "A simple graph with 10 edges in which every vertex has degree 4 has exactly 5 vertices.", c: true, p: "Graphs · Handshaking lemma", e: "4n = 2·10 = 20 gives n = 5 (it is K5)." },
        { t: "Every simple graph with at least 2 vertices has two vertices with the same degree.", c: true, p: "Graphs · Degrees", e: "Degrees lie in 0..n−1, but 0 and n−1 cannot both occur, so only n−1 values are available for n vertices (pigeonhole)." }
      ]
    },
    {
      id: "X2-03",
      section: "Degree sequences",
      q: "Which of the following degree sequences can be realized by a **simple** undirected graph?",
      options: [
        { t: "(3, 3, 3, 1)", c: false, p: "Graphs · Havel–Hakimi", e: "Havel–Hakimi: remove 3 → (2, 2, 0); remove 2 → (1, −1): impossible. (Two degree-3 vertices on 4 vertices must both touch the degree-1 vertex.)" },
        { t: "(3, 2, 2, 2, 1)", c: true, p: "Graphs · Havel–Hakimi", e: "Remove 3 → (1, 1, 1, 1) → two disjoint edges. Realizable, e.g. a triangle with a pendant path attached." },
        { t: "(4, 4, 4, 1, 1)", c: false, p: "Graphs · Havel–Hakimi", e: "Each degree-4 vertex must be adjacent to all 4 others, so each degree-1 vertex would get degree 3. Havel–Hakimi fails: (3, 3, 0, 0) → (2, −1, 0)." },
        { t: "(4, 3, 3, 2, 2)", c: true, p: "Graphs · Havel–Hakimi", e: "Remove 4 → (2, 2, 1, 1); remove 2 → (1, 0, 1) → (1, 1, 0) → (0, 0). Realizable." },
        { t: "(3, 3, 1, 1)", c: false, p: "Graphs · Havel–Hakimi", e: "Sum is even (8), but remove 3 → (2, 0, 0) → (−1, −1): impossible. Each degree-3 vertex would need to touch both degree-1 vertices." }
      ]
    },
    {
      id: "X2-04",
      section: "Complete and complete bipartite graphs",
      q: "Which of the following statements about K_n (complete graph) and K_{m,n} (complete bipartite graph) are true?",
      options: [
        { t: "K_6 has 15 edges.", c: true, p: "Graphs · Complete graphs", e: "6·5/2 = 15." },
        { t: "For n ≥ 3, K_n has an Euler circuit if and only if n is odd.", c: true, p: "Graphs · Euler circuits", e: "Every vertex has degree n−1, which is even exactly when n is odd; K_n is connected." },
        { t: "K_n is bipartite for every n ≥ 3.", c: false, p: "Graphs · Bipartite graphs", e: "K_n for n ≥ 3 contains a triangle (odd cycle), so it is not bipartite." },
        { t: "K_{m,n} has m·n edges.", c: true, p: "Graphs · Complete bipartite graphs", e: "Every one of the m vertices on one side is joined to every one of the n vertices on the other side." },
        { t: "K_{3,3} has a Hamiltonian cycle.", c: true, p: "Graphs · Hamiltonian cycles", e: "Sides {a1,a2,a3}, {b1,b2,b3}: a1-b1-a2-b2-a3-b3-a1 visits every vertex once." }
      ]
    },
    {
      id: "X2-05",
      section: "Bipartite graphs",
      q: "Which of the following graphs are bipartite?",
      code: "Graph G (undirected):\nA-B  B-C  C-D  D-E  E-F  F-A  A-D  B-E",
      options: [
        { t: "The cycle C_6", c: true, p: "Graphs · Bipartite graphs", e: "A graph is bipartite iff it has no odd cycle; C_6 is an even cycle." },
        { t: "The cycle C_7", c: false, p: "Graphs · Bipartite graphs", e: "C_7 is itself an odd cycle, so it cannot be 2-colored." },
        { t: "Every tree", c: true, p: "Graphs · Bipartite graphs", e: "Trees have no cycles at all; color vertices by the parity of their depth." },
        { t: "K_4", c: false, p: "Graphs · Bipartite graphs", e: "K_4 contains triangles (odd cycles)." },
        { t: "The graph G shown", c: true, p: "Graphs · Bipartite graphs", e: "Color {A, C, E} and {B, D, F}: every edge, including the chords A-D and B-E, joins the two classes." }
      ]
    },
    {
      id: "X2-06",
      section: "Trees and forests",
      q: "Which of the following statements about trees and forests (undirected) are true?",
      options: [
        { t: "A forest with n vertices and k connected components has n − k edges.", c: true, p: "Graphs · Trees", e: "Each component is a tree with (n_i − 1) edges; summing gives n − k." },
        { t: "Adding any new edge between two existing vertices of a tree creates exactly one cycle.", c: true, p: "Graphs · Trees", e: "There is exactly one path between the two endpoints; with the new edge it forms exactly one cycle." },
        { t: "Removing any edge of a tree disconnects it.", c: true, p: "Graphs · Trees", e: "Every edge of a tree is a bridge, since a tree with n vertices and n−2 edges cannot be connected." },
        { t: "Between any two vertices of a tree there is exactly one simple path.", c: true, p: "Graphs · Trees", e: "Two different simple paths would combine to form a cycle." },
        { t: "Every tree with at least 2 vertices has at least two leaves (degree-1 vertices).", c: true, p: "Graphs · Trees", e: "The two endpoints of a longest path must be leaves." }
      ]
    },
    {
      id: "X2-07",
      section: "Planar graphs",
      q: "Which of the following statements about planar graphs are true?",
      options: [
        { t: "For a connected planar graph drawn without crossings, V − E + F = 2 (F counts the outer face).", c: true, p: "Graphs · Euler's formula", e: "This is Euler's formula for connected plane graphs." },
        { t: "K_5 is planar.", c: false, p: "Graphs · Planar graphs", e: "K_5 has V = 5, E = 10 > 3V − 6 = 9, so it is non-planar (Kuratowski)." },
        { t: "A connected planar graph with 10 vertices and 15 edges has 7 faces (including the outer face).", c: true, p: "Graphs · Euler's formula", e: "F = 2 − V + E = 2 − 10 + 15 = 7." },
        { t: "K_4 is planar.", c: true, p: "Graphs · Planar graphs", e: "Draw a triangle with the fourth vertex inside, joined to all three corners: no crossings." },
        { t: "A simple planar graph with 8 vertices can have 20 edges.", c: false, p: "Graphs · Planar graphs", e: "For simple planar graphs with V ≥ 3, E ≤ 3V − 6 = 18." }
      ]
    },
    {
      id: "X2-08",
      section: "Graph representations",
      q: "A graph has n vertices and m edges. Which of the following statements are true?",
      options: [
        { t: "An adjacency matrix uses Θ(n²) space regardless of m.", c: true, p: "Graphs · Adjacency matrix", e: "It stores one entry for every ordered pair of vertices." },
        { t: "An adjacency list uses Θ(n + m) space.", c: true, p: "Graphs · Adjacency list", e: "One header per vertex plus one list node per edge (two per undirected edge)." },
        { t: "With an adjacency matrix, testing whether edge (u, v) exists takes O(1) time.", c: true, p: "Graphs · Adjacency matrix", e: "Just read entry M[u][v]." },
        { t: "BFS on an adjacency-matrix representation runs in Θ(n + m) time.", c: false, p: "Graphs · BFS", e: "Scanning a whole row to find the neighbors of each vertex costs Θ(n) per vertex, so BFS is Θ(n²) with a matrix." },
        { t: "With an adjacency list, enumerating all neighbors of u takes Θ(deg(u)) time.", c: true, p: "Graphs · Adjacency list", e: "Walk u's list, which has exactly deg(u) entries (out-degree for directed graphs)." }
      ]
    },
    {
      id: "X2-09",
      section: "Reading an adjacency matrix",
      q: "A directed graph is given by the adjacency matrix below (M[row][col] = 1 means an arc row → col). Which of the following statements are true?",
      code: "     A  B  C  D  E\nA    0  1  1  0  0\nB    0  0  1  1  0\nC    0  0  0  0  1\nD    1  0  0  0  1\nE    0  0  0  0  0",
      options: [
        { t: "The graph has 7 arcs.", c: true, p: "Graphs · Adjacency matrix", e: "Count the 1s: 2 + 2 + 1 + 2 + 0 = 7." },
        { t: "The out-degree of D is 1.", c: false, p: "Graphs · Adjacency matrix", e: "Row D has two 1s (D→A, D→E): out-degree 2." },
        { t: "The in-degree of E is 1.", c: false, p: "Graphs · Adjacency matrix", e: "Column E has two 1s (C→E, D→E): in-degree 2." },
        { t: "The graph is a DAG.", c: false, p: "Graphs · DAG", e: "A→B→D→A is a directed cycle." },
        { t: "The graph is strongly connected.", c: false, p: "Graphs · Strong connectivity", e: "E has out-degree 0, so E cannot reach any other vertex." }
      ]
    },
    {
      id: "X2-10",
      section: "Breadth-first search",
      q: "Run BFS on the undirected graph below starting from A. Neighbors are always examined in alphabetical order. Which of the following statements are true?",
      code: "Edges:\nA-B  A-C  A-E  B-D  B-F\nC-G  D-H  E-F  F-H  G-H",
      options: [
        { t: "The BFS visiting order is A, B, C, E, D, F, G, H.", c: true, p: "Graphs · BFS", e: "Level 1 from A: B, C, E. Then B adds D, F; C adds G; E adds nothing new; D adds H." },
        { t: "The BFS visiting order is A, B, C, E, D, F, H, G.", c: false, p: "Graphs · BFS", e: "G is discovered from C (level 2) before H is discovered from D (level 3), so G precedes H." },
        { t: "The BFS distance (number of edges) from A to H is 3.", c: true, p: "Graphs · BFS", e: "A-B-D-H; no vertex at distance 1 is adjacent to H." },
        { t: "The BFS distance from A to G is 3.", c: false, p: "Graphs · BFS", e: "A-C-G: distance 2." },
        { t: "In the BFS tree, the parent of H is F.", c: false, p: "Graphs · BFS", e: "D is dequeued before F and discovers H first, so parent(H) = D." }
      ]
    },
    {
      id: "X2-11",
      section: "Depth-first search",
      q: "Run recursive DFS on the same graph starting from A, always visiting unvisited neighbors in alphabetical order. Which of the following statements is/are true?",
      code: "Edges:\nA-B  A-C  A-E  B-D  B-F\nC-G  D-H  E-F  F-H  G-H",
      options: [
        { t: "The DFS visiting order is A, B, D, F, E, H, G, C.", c: false, p: "Graphs · DFS", e: "From D the only unvisited neighbor is H (D is not adjacent to F), so D is followed by H." },
        { t: "The DFS visiting order is A, B, D, H, G, C, F, E.", c: false, p: "Graphs · DFS", e: "H's neighbors in order are D, F, G; F is unvisited and comes before G." },
        { t: "The DFS visiting order is A, B, D, H, F, E, G, C.", c: true, p: "Graphs · DFS", e: "A→B→D→H→F→E (E's neighbors done), back to F, back to H→G→C." },
        { t: "C is visited last and its DFS-tree parent is A.", c: false, p: "Graphs · DFS", e: "C is visited last, but it is discovered from G, so parent(C) = G." },
        { t: "A–C is a DFS-tree edge.", c: false, p: "Graphs · DFS", e: "When A examines C, C has already been visited (via H→G→C), so A–C is a back edge." }
      ]
    },
    {
      id: "X2-12",
      section: "BFS and DFS properties",
      q: "Which of the following statements about BFS and DFS are true?",
      options: [
        { t: "In BFS of an undirected graph, every non-tree edge joins two vertices whose BFS levels differ by at most 1.", c: true, p: "Graphs · BFS", e: "If an edge spanned two or more levels, the deeper endpoint would have been discovered earlier through it." },
        { t: "DFS of an undirected graph produces only tree edges and back edges (no cross edges).", c: true, p: "Graphs · DFS", e: "Any edge (u, v) is explored while one endpoint is still active, so the other endpoint is its ancestor or descendant." },
        { t: "A directed graph contains a cycle if and only if a DFS of it finds a back edge.", c: true, p: "Graphs · Cycle detection", e: "A back edge u→v with v an ancestor closes a cycle; conversely the first vertex of a cycle discovered makes the cycle's closing edge a back edge." },
        { t: "An undirected graph has a cycle if BFS/DFS reaches an already-visited vertex that is not the current vertex's parent.", c: true, p: "Graphs · Cycle detection", e: "Such an edge plus the two tree paths forms a cycle (assuming a simple graph)." },
        { t: "DFS from s visits vertices in non-decreasing order of their shortest-path distance from s.", c: false, p: "Graphs · DFS", e: "That is the BFS property. DFS can go deep first, e.g. visiting a distance-3 vertex before a distance-1 vertex." }
      ]
    },
    {
      id: "X2-13",
      section: "DFS edge classification",
      q: "Run DFS on the directed graph below, starting at vertex 1; adjacency lists are in ascending order. Which of the following classifications are correct?",
      code: "Arcs:\n1->2  1->3  1->4  2->4  4->1\n3->4  3->5  5->6  6->5",
      options: [
        { t: "4→1 is a back edge.", c: true, p: "Graphs · DFS edge classification", e: "DFS goes 1→2→4; when 4 examines 1, vertex 1 is still on the stack (gray), so 4→1 is a back edge." },
        { t: "3→4 is a cross edge.", c: true, p: "Graphs · DFS edge classification", e: "4 was finished (in 1's first subtree via 2) before 3 was discovered, and 4 is neither ancestor nor descendant of 3." },
        { t: "1→4 is a forward edge.", c: true, p: "Graphs · DFS edge classification", e: "When 1 finally examines 4, 4 is already a finished descendant of 1 (via 2), so 1→4 is a forward edge." },
        { t: "6→5 is a tree edge.", c: false, p: "Graphs · DFS edge classification", e: "5→6 is the tree edge; when 6 examines 5, 5 is still gray, so 6→5 is a back edge." },
        { t: "The graph is a DAG.", c: false, p: "Graphs · DAG", e: "Back edges exist (e.g. 1→2→4→1 is a cycle), so the graph is not acyclic." }
      ]
    },
    {
      id: "X2-14",
      section: "DAGs and topological sort",
      q: "Which of the following statements about directed acyclic graphs (DAGs) and topological sorting are true?",
      options: [
        { t: "A directed graph has a topological ordering if and only if it is a DAG.", c: true, p: "Graphs · Topological sort", e: "A cycle makes an ordering impossible; every DAG can be ordered (e.g. by Kahn's algorithm)." },
        { t: "Every non-empty DAG has at least one vertex with in-degree 0.", c: true, p: "Graphs · DAG", e: "Otherwise, walking backwards along incoming arcs forever would revisit a vertex and form a cycle." },
        { t: "Listing vertices in decreasing order of DFS finishing time gives a topological order.", c: true, p: "Graphs · Topological sort", e: "In a DAG, for every arc u→v, finish(u) > finish(v), since there are no back edges." },
        { t: "The topological order of a DAG is always unique.", c: false, p: "Graphs · Topological sort", e: "It is unique only if consecutive vertices are joined by arcs (a Hamiltonian path); e.g. two isolated vertices have 2 orders." },
        { t: "A DAG with n vertices has at most n − 1 arcs.", c: false, p: "Graphs · DAG", e: "Orient every pair i < j as i→j: that DAG has n(n−1)/2 arcs." }
      ]
    },
    {
      id: "X2-15",
      section: "Topological sort",
      q: "Which of the following are valid topological orders of the DAG below?",
      code: "Arcs:\nA->B  A->C  B->D  C->D\nD->E  C->F  F->E",
      options: [
        { t: "A, C, F, B, D, E", c: true, p: "Graphs · Topological sort", e: "Every arc goes left to right: A before B, C; C before D, F; B before D; D, F before E." },
        { t: "A, B, C, D, F, E", c: true, p: "Graphs · Topological sort", e: "All 7 arcs point forward in this order." },
        { t: "A, B, D, C, F, E", c: false, p: "Graphs · Topological sort", e: "Arc C→D is violated: D appears before C." },
        { t: "C, A, B, D, F, E", c: false, p: "Graphs · Topological sort", e: "Arc A→C is violated: C appears before A." },
        { t: "This DAG has exactly 4 topological orders.", c: false, p: "Graphs · Topological sort", e: "Enumeration gives 5: ABCDFE, ABCFDE, ACBDFE, ACBFDE, ACFBDE." }
      ]
    },
    {
      id: "X2-16",
      section: "Kahn's algorithm",
      q: "Run Kahn's algorithm on the DAG below using a **min-priority queue** (whenever several vertices have in-degree 0, remove the smallest-numbered one first). What is the output order?",
      code: "Vertices 1..7\nArcs:\n3->1  3->5  1->2  5->2\n2->6  4->6  7->4  5->7",
      options: [
        { t: "3, 1, 5, 2, 7, 4, 6", c: true, p: "Graphs · Kahn's algorithm", e: "Start {3} → 3; ready {1,5} → 1; ready {5} → 5 (frees 2 and 7); ready {2,7} → 2; ready {7} → 7 (frees 4); → 4 (frees 6); → 6." },
        { t: "3, 1, 5, 7, 2, 4, 6", c: false, p: "Graphs · Kahn's algorithm", e: "A valid topological order, but after 5 the queue holds {2, 7} and the min-queue removes 2 first." },
        { t: "3, 1, 2, 5, 7, 4, 6", c: false, p: "Graphs · Kahn's algorithm", e: "Invalid: 2 still has in-degree 1 (arc 5→2) when only 3 and 1 have been removed." },
        { t: "3, 5, 1, 2, 7, 4, 6", c: false, p: "Graphs · Kahn's algorithm", e: "After removing 3 both 1 and 5 are ready; the min-queue picks 1 first." },
        { t: "3, 1, 5, 2, 4, 7, 6", c: false, p: "Graphs · Kahn's algorithm", e: "Invalid: 4 depends on 7 (arc 7→4), so 7 must come before 4." }
      ]
    },
    {
      id: "X2-17",
      section: "Strongly connected components",
      q: "Consider the directed graph below. Which of the following statements are true?",
      code: "Vertices 1..8\nArcs:\n1->2  2->3  3->1  3->4  4->5\n5->6  6->4  6->7  7->8",
      options: [
        { t: "The graph has exactly 4 strongly connected components.", c: true, p: "Graphs · Strongly connected components", e: "SCCs: {1,2,3}, {4,5,6}, {7}, {8}." },
        { t: "{4, 5, 6} is a strongly connected component.", c: true, p: "Graphs · Strongly connected components", e: "4→5→6→4 is a cycle, and none of them can reach back to 1–3 or be reached back from 7, 8." },
        { t: "Adding the arc 7→6 leaves the graph with 4 strongly connected components.", c: false, p: "Graphs · Strongly connected components", e: "7→6 puts 7 on the cycle 6→7→6, merging it into {4,5,6,7}; there are then 3 SCCs." },
        { t: "Adding the arc 4→1 makes the graph strongly connected.", c: false, p: "Graphs · Strong connectivity", e: "It merges {1..6} into one SCC, but 7 and 8 still cannot reach any other vertex." },
        { t: "The component graph (condensation) contains a directed cycle.", c: false, p: "Graphs · Strongly connected components", e: "The condensation of any directed graph is a DAG; here it is the path {1,2,3}→{4,5,6}→{7}→{8}." }
      ]
    },
    {
      id: "X2-18",
      section: "Connectivity in directed graphs",
      q: "Which of the following statements about directed graphs are true?",
      options: [
        { t: "Contracting each strongly connected component to a single vertex always yields a DAG.", c: true, p: "Graphs · Strongly connected components", e: "A cycle among components would make them mutually reachable, i.e. one component." },
        { t: "All strongly connected components can be found in O(V + E) time (e.g. Tarjan's or Kosaraju's algorithm).", c: true, p: "Graphs · Strongly connected components", e: "Both are based on a constant number of DFS passes." },
        { t: "A DAG with at least 2 vertices can be strongly connected.", c: false, p: "Graphs · DAG", e: "Strong connectivity with ≥ 2 vertices requires u→…→v→…→u, which is a cycle." },
        { t: "If a directed graph is weakly connected, it is strongly connected.", c: false, p: "Graphs · Strong connectivity", e: "The converse holds; e.g. the single arc 1→2 is weakly but not strongly connected." },
        { t: "Every strongly connected directed graph has a Hamiltonian cycle.", c: false, p: "Graphs · Hamiltonian cycles", e: "Counter-example: two directed triangles sharing one vertex are strongly connected, but any closed walk through all vertices revisits the shared vertex." }
      ]
    },
    {
      id: "X2-19",
      section: "Minimum spanning tree properties",
      q: "Let G be a connected, undirected, weighted graph. Which of the following statements are true?",
      options: [
        { t: "If all edge weights are distinct, G has a unique minimum spanning tree.", c: true, p: "Graphs · MST", e: "Standard result: with distinct weights, the cut property pins down every MST edge." },
        { t: "For any cut, if an edge is the unique lightest edge crossing the cut, it belongs to every MST.", c: true, p: "Graphs · MST cut property", e: "This is the cut property; swapping it in for any heavier crossing edge would lower the weight." },
        { t: "The heaviest edge of G is never in any MST.", c: false, p: "Graphs · MST", e: "If the heaviest edge is a bridge (e.g. the only edge to a leaf vertex), every spanning tree must contain it." },
        { t: "The path between u and v in an MST is always a shortest u–v path in G.", c: false, p: "Graphs · MST vs shortest paths", e: "Triangle with weights u–v 3, u–w 2, w–v 2: MST uses the two 2s, giving a u–v path of 4 instead of 3." },
        { t: "If an edge is the unique heaviest edge on some cycle, it is not in any MST.", c: true, p: "Graphs · MST cycle property", e: "Cycle property: replacing it by another edge of the cycle gives a lighter spanning tree." }
      ]
    },
    {
      id: "X2-20",
      section: "Kruskal's algorithm",
      q: "Run Kruskal's algorithm on the weighted undirected graph below. Which of the following statements are true?",
      code: "Edges (weight):\nA-B 4   A-C 1   B-C 3   B-D 2   C-D 5\nC-E 8   D-E 6   D-F 9   E-F 7   B-F 10",
      options: [
        { t: "The edges are added in the order A–C, B–D, B–C, D–E, E–F.", c: true, p: "Graphs · Kruskal", e: "Sorted: AC1 ✓, BD2 ✓, BC3 ✓, AB4 ✗ (cycle), CD5 ✗, DE6 ✓, EF7 ✓ — 5 edges for 6 vertices, done." },
        { t: "The total weight of the MST is 19.", c: true, p: "Graphs · Kruskal", e: "1 + 2 + 3 + 6 + 7 = 19." },
        { t: "A–B (4) is rejected because A and B are already in the same component.", c: true, p: "Graphs · Kruskal", e: "After A–C and B–C, A and B are connected via C, so A–B would form a cycle." },
        { t: "C–E (8) is in the MST.", c: false, p: "Graphs · Kruskal", e: "When C–E is examined, C and E are already connected (C–B–D–E), so it is rejected." },
        { t: "Prim's algorithm started from A produces a spanning tree of the same total weight.", c: true, p: "Graphs · Prim", e: "Both build an MST; weights are distinct, so the MST is unique (Prim from A adds AC, CB, BD, DE, EF)." }
      ]
    },
    {
      id: "X2-21",
      section: "Prim's algorithm",
      q: "Run Prim's algorithm from vertex A on the graph below. Which of the following statements are true?",
      code: "Edges (weight):\nA-B 6   A-C 3   B-C 5   B-D 4   C-D 7\nC-E 2   D-E 9   D-F 1   E-F 8",
      options: [
        { t: "Vertices join the tree in the order A, C, E, B, D, F.", c: true, p: "Graphs · Prim", e: "A–C(3); then C–E(2); then cheapest crossing is B–C(5); then B–D(4); then D–F(1)." },
        { t: "The last edge Prim adds is D–F (weight 1).", c: true, p: "Graphs · Prim", e: "Even though it is the lightest edge overall, F only becomes reachable cheaply after D joins." },
        { t: "The MST has total weight 16.", c: false, p: "Graphs · Prim", e: "3 + 2 + 5 + 4 + 1 = 15." },
        { t: "C–D (7) is in the MST.", c: false, p: "Graphs · Prim", e: "D joins via B–D(4), which is cheaper; C–D is never used." },
        { t: "Kruskal's algorithm adds D–F, C–E, B–D as its first three edges.", c: false, p: "Graphs · Kruskal", e: "Kruskal's order is D–F(1), C–E(2), A–C(3), B–D(4), B–C(5): the third edge is A–C." }
      ]
    },
    {
      id: "X2-22",
      section: "Dijkstra's algorithm",
      q: "Run Dijkstra's algorithm from S on the directed graph below. Which of the following statements are true?",
      code: "Arcs (weight):\nS->A 4   S->B 1   B->A 2   A->C 1\nB->C 5   C->D 3   B->D 8   A->D 6",
      options: [
        { t: "The shortest distance from S to A is 3.", c: true, p: "Graphs · Dijkstra", e: "S→B→A = 1 + 2 = 3 < 4 (direct)." },
        { t: "The shortest distance from S to D is 7.", c: true, p: "Graphs · Dijkstra", e: "S→B→A→C→D = 1 + 2 + 1 + 3 = 7; alternatives: via B→D 9, via A→D 9." },
        { t: "Vertices are finalized (extracted from the priority queue) in the order S, B, A, C, D.", c: true, p: "Graphs · Dijkstra", e: "Final distances S0, B1, A3, C4, D7 are extracted in increasing order." },
        { t: "The tentative distance of C is set once and never decreased.", c: false, p: "Graphs · Dijkstra", e: "Relaxing B gives C = 6; relaxing A later lowers it to 4." },
        { t: "The shortest path from S to D is S → B → A → C → D.", c: true, p: "Graphs · Dijkstra", e: "This is the unique path of length 7." }
      ]
    },
    {
      id: "X2-23",
      section: "Negative edge weights",
      q: "Standard Dijkstra (a vertex is never updated after it is extracted) is run from S on the graph below. Which of the following statements are true?",
      code: "Arcs (weight):\nS->A 2   S->B 5   B->A -4   A->C 1",
      options: [
        { t: "Dijkstra reports d(A) = 2.", c: true, p: "Graphs · Dijkstra", e: "A (2) is extracted before B (5); the later relaxation B→A cannot change a finalized vertex." },
        { t: "The true shortest distance from S to C is 2.", c: true, p: "Graphs · Shortest paths", e: "S→B→A→C = 5 − 4 + 1 = 2; Dijkstra reports 3." },
        { t: "The graph contains a negative-weight cycle.", c: false, p: "Graphs · Negative cycles", e: "There are no cycles at all; only one negative edge." },
        { t: "Bellman–Ford from S computes the correct distances for this graph.", c: true, p: "Graphs · Bellman–Ford", e: "Bellman–Ford handles negative edges when no negative cycle is reachable: S0, A1, B5, C2." },
        { t: "Adding 4 to every edge weight and running Dijkstra gives correct shortest paths for the original graph.", c: false, p: "Graphs · Shortest paths", e: "A constant shift penalises paths with more edges: with +4, S→A (6) beats S→B→A (9), yet originally S→B→A (1) is shorter than S→A (2)." }
      ]
    },
    {
      id: "X2-24",
      section: "Choosing a shortest-path algorithm",
      q: "A directed graph has some negative edge weights but no negative cycles. Which of the following algorithms correctly compute shortest-path distances from a source s?",
      options: [
        { t: "Bellman–Ford", c: true, p: "Graphs · Bellman–Ford", e: "Works with negative edges and detects negative cycles; O(VE)." },
        { t: "Dijkstra's algorithm", c: false, p: "Graphs · Dijkstra", e: "Its greedy finalization assumes non-negative weights; it can be wrong with a negative edge." },
        { t: "Floyd–Warshall (then read row s)", c: true, p: "Graphs · Floyd–Warshall", e: "All-pairs shortest paths, correct whenever there is no negative cycle." },
        { t: "Breadth-first search", c: false, p: "Graphs · BFS", e: "BFS minimizes the number of edges, which matches distance only when all weights are equal." },
        { t: "Prim's algorithm", c: false, p: "Graphs · Prim", e: "Prim builds a minimum spanning tree, not shortest paths." }
      ]
    },
    {
      id: "X2-25",
      section: "Bellman–Ford",
      q: "Bellman–Ford is run from S; in each pass the arcs are relaxed in exactly the order listed below. Which of the following statements is/are true?",
      code: "Relaxation order (weight):\n1) C->D -2   2) B->C 3   3) A->B -1   4) S->A 4\n5) S->B 6    6) A->C 5   7) B->D 4",
      options: [
        { t: "After pass 1, d(B) = 6 and d(C) = 9.", c: true, p: "Graphs · Bellman–Ford", e: "Pass 1: arcs 1–3 see ∞ tails; S→A gives A = 4; S→B gives B = 6; A→C gives C = 9; B→D gives D = 10." },
        { t: "After pass 1, d(D) = 4.", c: false, p: "Graphs · Bellman–Ford", e: "After pass 1 d(D) = 10 (via B→D). It drops to 7, then 4 in later passes." },
        { t: "The final distance d(D) is 7.", c: false, p: "Graphs · Bellman–Ford", e: "Final d(D) = 4 via S→A→B→C→D = 4 − 1 + 3 − 2; it is reached in pass 4." },
        { t: "The final distance d(C) is 9.", c: false, p: "Graphs · Bellman–Ford", e: "d(C) = 6 via S→A→B→C = 4 − 1 + 3." },
        { t: "The extra (|V|-th) check pass finds a negative cycle reachable from S.", c: false, p: "Graphs · Negative cycles", e: "No arc can still be relaxed after 4 passes; the graph has no cycles." }
      ]
    },
    {
      id: "X2-26",
      section: "Shortest-path concepts",
      q: "Which of the following statements about shortest paths are true?",
      options: [
        { t: "In an unweighted graph, BFS from s finds paths with the fewest edges to every reachable vertex.", c: true, p: "Graphs · BFS", e: "BFS discovers vertices level by level, i.e. in order of hop distance." },
        { t: "If a negative cycle is reachable from s, the shortest-path distance from s to any vertex on that cycle is not well-defined (−∞).", c: true, p: "Graphs · Negative cycles", e: "Going around the cycle again always decreases the length." },
        { t: "With no negative cycles, Bellman–Ford converges within |V| − 1 passes.", c: true, p: "Graphs · Bellman–Ford", e: "Shortest paths are simple, so they have at most |V| − 1 edges; pass i fixes paths of i edges." },
        { t: "After Floyd–Warshall finishes, a negative diagonal entry D[i][i] < 0 indicates a negative cycle through i.", c: true, p: "Graphs · Floyd–Warshall", e: "D[i][i] starts at 0 and only drops if some closed walk through i has negative weight." },
        { t: "In a DAG, single-source shortest paths can be found in O(V + E) even with negative weights, by relaxing arcs in topological order.", c: true, p: "Graphs · DAG shortest paths", e: "Each vertex's distance is final before its outgoing arcs are relaxed, since all predecessors come earlier." }
      ]
    },
    {
      id: "X2-27",
      section: "Floyd–Warshall",
      q: "Floyd–Warshall is run on the directed graph below (vertices 1–4, intermediate vertices allowed in the order k = 1, 2, 3, 4). Which of the following statements are true?",
      code: "Arcs (weight):\n1->2 3   1->4 7   2->1 8   2->3 2\n3->1 5   3->4 1   4->1 2",
      options: [
        { t: "The final distance d(2, 1) is 5.", c: true, p: "Graphs · Floyd–Warshall", e: "2→3→4→1 = 2 + 1 + 2 = 5 < 8 (direct)." },
        { t: "The final distance d(3, 2) is 6.", c: true, p: "Graphs · Floyd–Warshall", e: "3→4→1→2 = 1 + 2 + 3 = 6 (via 3→1→2 it is 8)." },
        { t: "The final distance d(1, 4) is 6.", c: true, p: "Graphs · Floyd–Warshall", e: "1→2→3→4 = 3 + 2 + 1 = 6 < 7 (direct)." },
        { t: "After the k = 1 iteration (only vertex 1 allowed as intermediate), D[4][2] = 5.", c: true, p: "Graphs · Floyd–Warshall", e: "D[4][2] = min(∞, D[4][1] + D[1][2]) = 2 + 3 = 5." },
        { t: "The final distance d(4, 3) is 8.", c: false, p: "Graphs · Floyd–Warshall", e: "4→1→2→3 = 2 + 3 + 2 = 7." }
      ]
    },
    {
      id: "X2-28",
      section: "Euler paths and circuits",
      q: "Which of the following statements are true? (G is the undirected graph shown.)",
      code: "Graph G:\nA-B  A-C  B-C  B-D  C-D  C-E  D-E",
      options: [
        { t: "G has an Euler circuit.", c: false, p: "Graphs · Euler circuits", e: "Degrees: A2, B3, C4, D3, E2. B and D have odd degree, so no Euler circuit." },
        { t: "G has an Euler path, and its two endpoints must be B and D.", c: true, p: "Graphs · Euler paths", e: "Connected with exactly two odd-degree vertices (B, D) ⇒ an Euler path exists from one to the other, e.g. B-A-C-B-D-C-E-D." },
        { t: "K_{2,4} has an Euler circuit.", c: true, p: "Graphs · Euler circuits", e: "It is connected; the 2 vertices have degree 4 and the 4 vertices have degree 2: all even." },
        { t: "K_4 has an Euler path.", c: false, p: "Graphs · Euler paths", e: "All 4 vertices have degree 3 (odd); an Euler path allows at most 2 odd vertices." },
        { t: "Adding a second (parallel) edge B–D to G gives a multigraph with an Euler circuit.", c: true, p: "Graphs · Euler circuits", e: "B and D become degree 4; every degree is even and the graph is connected." }
      ]
    },
    {
      id: "X2-29",
      section: "Hard graph problems",
      q: "Which of the following graph problems (decision versions) are NP-complete?",
      options: [
        { t: "Does G have a Hamiltonian cycle?", c: true, p: "Graphs · Hamiltonian cycles", e: "Hamiltonian cycle is a classic NP-complete problem (Karp)." },
        { t: "Does G have an Euler circuit?", c: false, p: "Graphs · Euler circuits", e: "In P: check connectivity and that all degrees are even, in O(V + E)." },
        { t: "Does G have a spanning tree of total weight ≤ k?", c: false, p: "Graphs · MST", e: "In P: compute an MST with Kruskal or Prim and compare to k." },
        { t: "Does a complete weighted graph have a tour visiting every city once with total cost ≤ k (TSP)?", c: true, p: "Graphs · Traveling salesman", e: "Decision TSP is NP-complete (it generalizes Hamiltonian cycle)." },
        { t: "Can the vertices of G be colored with 2 colors so that adjacent vertices differ?", c: false, p: "Graphs · Bipartite graphs", e: "2-coloring = bipartiteness test, solvable by BFS in O(V + E). (3-coloring is NP-complete.)" }
      ]
    },
    {
      id: "X2-30",
      section: "Time complexities",
      q: "Which of the following time bounds are correct for the standard implementations (V vertices, E edges, adjacency lists)?",
      options: [
        { t: "BFS and DFS: O(V + E)", c: true, p: "Graphs · BFS/DFS", e: "Every vertex is processed once and every adjacency-list entry scanned once." },
        { t: "Dijkstra with a binary heap: O((V + E) log V)", c: true, p: "Graphs · Dijkstra", e: "V extract-min and up to E decrease-key/insert operations, each O(log V)." },
        { t: "Bellman–Ford: O(VE)", c: true, p: "Graphs · Bellman–Ford", e: "|V| − 1 passes, each relaxing all E edges." },
        { t: "Floyd–Warshall: Θ(V³)", c: true, p: "Graphs · Floyd–Warshall", e: "Three nested loops over k, i, j." },
        { t: "Kruskal with sorting and union–find: O(E log E), i.e. O(E log V)", c: true, p: "Graphs · Kruskal", e: "Sorting dominates; union–find operations are nearly constant amortized. log E ≤ 2 log V." }
      ]
    }
  ]
});
