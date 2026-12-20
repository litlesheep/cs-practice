/*
 * Extra 1 — Trees, Heaps & Hashing
 */
QuizBank.register({
  id: "x1",
  title: "Extra 1 — Trees, Heaps & Hashing",
  pdfOffset: 0,
  questions: [
    {
      id: "X1-01",
      section: "Binary tree properties",
      q: "A binary tree has 9 nodes with two children and 5 nodes with exactly one child. Which of the following are true?",
      options: [
        { t: "It has 10 leaves", c: true, p: "Data Structures · Binary trees", e: "In any nonempty binary tree n0 = n2 + 1, so n0 = 9 + 1 = 10." },
        { t: "It has 24 nodes in total", c: true, p: "Data Structures · Binary trees", e: "n = n0 + n1 + n2 = 10 + 5 + 9 = 24." },
        { t: "It has 23 edges", c: true, p: "Data Structures · Binary trees", e: "Every node except the root has exactly one parent edge: 24 − 1 = 23 (also n1 + 2·n2 = 5 + 18 = 23)." },
        { t: "In a linked representation it has 25 null child pointers", c: true, p: "Data Structures · Binary trees", e: "2n pointers in total, n − 1 of them used: 48 − 23 = 25 = n + 1." },
        { t: "The number of leaves cannot be determined without knowing the tree's shape", c: false, p: "Data Structures · Binary trees", e: "False: n0 = n2 + 1 holds for every binary tree regardless of shape." }
      ]
    },
    {
      id: "X1-02",
      section: "Binary tree properties",
      q: "Convention: the root is at level 1 and the height of a tree is its number of levels. Which of the following statements are true?",
      options: [
        { t: "Level i holds at most 2^(i−1) nodes", c: true, p: "Data Structures · Binary trees", e: "Level 1 has 1 node and each level can at most double: 2^(i−1)." },
        { t: "A binary tree of height 6 has at most 64 nodes", c: false, p: "Data Structures · Binary trees", e: "Maximum is 2^h − 1 = 2^6 − 1 = 63." },
        { t: "The minimum height of a binary tree with 100 nodes is 7", c: true, p: "Data Structures · Binary trees", e: "Minimum height = ⌈log2(n + 1)⌉ = ⌈log2 101⌉ = 7 (height 6 holds at most 63 nodes)." },
        { t: "A binary tree with n nodes has height at most n − 1", c: false, p: "Data Structures · Binary trees", e: "Counting levels, a degenerate (chain) tree with n nodes has n levels, so the maximum is n." },
        { t: "Level 5 holds at most 32 nodes", c: false, p: "Data Structures · Binary trees", e: "2^(5−1) = 16." }
      ]
    },
    {
      id: "X1-03",
      section: "Binary tree properties",
      q: "Definitions: full = every node has 0 or 2 children; complete = every level except possibly the last is full and the last level is filled from the left; perfect = every internal node has 2 children and all leaves are on the same level. Root is at level 1. Which of the following are true?",
      options: [
        { t: "Every perfect binary tree is complete", c: true, p: "Data Structures · Binary trees", e: "A perfect tree has all levels completely filled, which satisfies the complete definition." },
        { t: "Every complete binary tree is full", c: false, p: "Data Structures · Binary trees", e: "A complete tree with an even number of nodes has one node with exactly one child, so it is not full." },
        { t: "A nonempty full binary tree with k internal nodes has k + 1 leaves", c: true, p: "Data Structures · Binary trees", e: "In a full tree every internal node has 2 children, so n1 = 0 and n0 = n2 + 1 = k + 1." },
        { t: "Every full binary tree is complete", c: false, p: "Data Structures · Binary trees", e: "Counter-example: root with children L and R, where L is a leaf and R has two children. It is full, but its last level is not filled from the left, so it is not complete." },
        { t: "A perfect binary tree of height h has 2^h leaves", c: false, p: "Data Structures · Binary trees", e: "With the root at level 1, the leaves are all on level h: 2^(h−1) leaves (2^h − 1 nodes in total)." }
      ]
    },
    {
      id: "X1-04",
      section: "Binary tree properties",
      q: "Consider the number of structurally distinct binary trees (shapes) with n nodes. Which of the following are true?",
      options: [
        { t: "There are 5 distinct binary trees with 3 nodes", c: true, p: "Data Structures · Counting binary trees", e: "Catalan number C3 = 5." },
        { t: "There are 14 distinct binary trees with 4 nodes", c: true, p: "Data Structures · Counting binary trees", e: "C4 = C(8,4)/5 = 70/5 = 14." },
        { t: "The count equals C(2n, n) / (n + 1)", c: true, p: "Data Structures · Counting binary trees", e: "This is the closed form of the n-th Catalan number." },
        { t: "The number of distinct BSTs that store the keys 1..n is the same number", c: true, p: "Data Structures · Counting binary trees", e: "Each shape admits exactly one valid BST labeling (keys placed in inorder), so the counts are equal." },
        { t: "There are 42 distinct binary trees with 5 nodes", c: true, p: "Data Structures · Counting binary trees", e: "C5 = C(10,5)/6 = 252/6 = 42." }
      ]
    },
    {
      id: "X1-05",
      section: "Binary tree properties",
      q: "A complete binary tree is stored in an array with the root at index 1 (children of i at 2i and 2i + 1). Consider the node at index 13. Which of the following are true?",
      options: [
        { t: "Its parent is at index 6", c: true, p: "Data Structures · Array representation of trees", e: "Parent = ⌊13/2⌋ = 6." },
        { t: "Its right child (if present) is at index 28", c: false, p: "Data Structures · Array representation of trees", e: "Right child = 2·13 + 1 = 27; 28 is the left child of 14." },
        { t: "Its sibling is at index 14", c: false, p: "Data Structures · Array representation of trees", e: "13 is odd, so it is a right child; its sibling is the left child at index 12 (14's sibling is 15)." },
        { t: "It is on level 5 (root at level 1)", c: false, p: "Data Structures · Array representation of trees", e: "Level = ⌊log2 13⌋ + 1 = 3 + 1 = 4 (indices 8–15 form level 4)." },
        { t: "If the root were stored at index 0 instead, the left child of index i would be at 2i", c: false, p: "Data Structures · Array representation of trees", e: "With 0-based indexing the children are at 2i + 1 and 2i + 2, and the parent at ⌊(i − 1)/2⌋." }
      ]
    },
    {
      id: "X1-06",
      section: "Traversals",
      q: "Which of the following traversal results for the binary tree below are correct?",
      code: "        A\n       / \\\n      B   C\n     / \\   \\\n    D   E   F\n       /   / \\\n      G   H   I",
      options: [
        { t: "Preorder: A B D E G C F H I", c: true, p: "Data Structures · Tree traversals", e: "Root, left subtree (B D E G), right subtree (C F H I)." },
        { t: "Inorder: D B G E A C H F I", c: true, p: "Data Structures · Tree traversals", e: "Left (D B G E), root A, right (C H F I); C has no left child so it comes before H F I." },
        { t: "Postorder: D E G B H I F C A", c: false, p: "Data Structures · Tree traversals", e: "G is E's left child, so G must precede E: correct postorder is D G E B H I F C A." },
        { t: "Level order: A B C D E G F H I", c: false, p: "Data Structures · Tree traversals", e: "Level 3 is D E F, level 4 is G H I: A B C D E F G H I." },
        { t: "The postorder sequence is the reverse of the preorder sequence", c: false, p: "Data Structures · Tree traversals", e: "Reverse of preorder is I H F C G E D B A, not the postorder. (Reverse postorder equals a root-right-left preorder, not the usual one.)" }
      ]
    },
    {
      id: "X1-07",
      section: "Traversals",
      q: "A binary tree with distinct keys has preorder M D B A H F T P R and inorder A B D F H M P R T. Which of the following are true? (Height counts edges.)",
      options: [
        { t: "Its postorder is A B F H D R P T M", c: true, p: "Data Structures · Tree reconstruction", e: "Reconstruction: M(D(B(A, −), H(F, −)), T(P(−, R), −)); postorder gives A B F H D R P T M." },
        { t: "The root's left subtree has 4 nodes", c: false, p: "Data Structures · Tree reconstruction", e: "In the inorder, M is preceded by A B D F H: 5 nodes." },
        { t: "The leaves are A, F and R", c: true, p: "Data Structures · Tree reconstruction", e: "B has only A, H has only F, P has only R, T has only P; leaves are A, F, R." },
        { t: "T has no right child", c: true, p: "Data Structures · Tree reconstruction", e: "T is last in the inorder, so nothing is to its right; P R form its left subtree." },
        { t: "The tree has height 4", c: false, p: "Data Structures · Tree reconstruction", e: "Longest root-to-leaf paths (M-D-B-A, M-D-H-F, M-T-P-R) have 3 edges." }
      ]
    },
    {
      id: "X1-08",
      section: "Traversals",
      q: "Assume all keys are distinct. Which of the following pairs of traversal sequences always determine a unique binary tree?",
      options: [
        { t: "Preorder and inorder", c: true, p: "Data Structures · Tree reconstruction", e: "Preorder gives the root; its position in inorder splits the left and right subtrees; recurse." },
        { t: "Postorder and inorder", c: true, p: "Data Structures · Tree reconstruction", e: "Postorder gives the root (last element); inorder splits the subtrees." },
        { t: "Level order and inorder", c: true, p: "Data Structures · Tree reconstruction", e: "The first level-order element is the root; inorder splits; the subsequences of level order give each subtree's level order." },
        { t: "Preorder and postorder, for arbitrary binary trees", c: false, p: "Data Structures · Tree reconstruction", e: "A root with only a left child X and a root with only a right child X both give preorder R X and postorder X R." },
        { t: "Preorder and postorder, when the tree is known to be full (every node has 0 or 2 children)", c: true, p: "Data Structures · Tree reconstruction", e: "With no single-child nodes, the element after the root in preorder must be the left child, which removes the ambiguity." }
      ]
    },
    {
      id: "X1-09",
      section: "Expression and threaded trees",
      q: "Consider the expression tree for (a + b) * c − d / e (usual precedence) and threaded binary trees. Which of the following are true?",
      options: [
        { t: "The prefix form is − * + a b c / d e", c: true, p: "Data Structures · Expression trees", e: "Root −; left subtree * (+ a b) c; right subtree / d e. Preorder: − * + a b c / d e." },
        { t: "The postfix form is a b c + * d e / −", c: false, p: "Data Structures · Expression trees", e: "Correct postfix is a b + c * d e / −; 'a b c + *' would mean a * (b + c)." },
        { t: "The root of the expression tree is −", c: true, p: "Data Structures · Expression trees", e: "− is the operator applied last (both * and / bind tighter), so it is the root." },
        { t: "A postorder traversal of the expression tree yields the infix expression", c: false, p: "Data Structures · Expression trees", e: "Postorder yields postfix; inorder (with parentheses added as needed) yields infix." },
        { t: "In an inorder-threaded binary tree, a null right link is replaced by a pointer to the node's inorder successor", c: true, p: "Data Structures · Threaded binary trees", e: "Threads reuse null links: right → inorder successor, left → inorder predecessor, allowing traversal without a stack." }
      ]
    },
    {
      id: "X1-10",
      section: "Binary search trees",
      q: "The keys 45, 30, 60, 20, 35, 50, 70, 33, 38, 65 are inserted in this order into an initially empty (unbalanced) BST. Which of the following are true? (Height counts edges.)",
      options: [
        { t: "The tree has height 3", c: true, p: "Data Structures · Binary search trees", e: "Deepest nodes 33, 38 (45-30-35-33) and 65 (45-60-70-65) are 3 edges below the root." },
        { t: "The leaves are 20, 33, 38, 50 and 65", c: true, p: "Data Structures · Binary search trees", e: "30 has 20, 35; 35 has 33, 38; 60 has 50, 70; 70 has only 65. Leaves: 20, 33, 38, 50, 65." },
        { t: "Its postorder is 20 33 38 35 30 50 65 70 60 45", c: true, p: "Data Structures · Binary search trees", e: "Left subtree postorder 20 33 38 35 30, right subtree 50 65 70 60, then 45." },
        { t: "65 is the left child of 70", c: true, p: "Data Structures · Binary search trees", e: "65 > 45, > 60, < 70, so it goes to 70's left." },
        { t: "A successful search for 38 visits 4 nodes", c: true, p: "Data Structures · Binary search trees", e: "Path 45 → 30 → 35 → 38: 4 nodes." }
      ]
    },
    {
      id: "X1-11",
      section: "Binary search trees",
      q: "In the BST built from 45, 30, 60, 20, 35, 50, 70, 33, 38, 65 (in that order), the root 45 is deleted. Which of the following are true?",
      options: [
        { t: "If the inorder successor is used as the replacement, the new root is 50", c: true, p: "Data Structures · BST deletion", e: "Successor = leftmost node of the right subtree: 60 → 50." },
        { t: "If the inorder predecessor is used as the replacement, the new root is 38", c: true, p: "Data Structures · BST deletion", e: "Predecessor = rightmost node of the left subtree: 30 → 35 → 38." },
        { t: "With successor replacement, 60 is left with a single child (70)", c: true, p: "Data Structures · BST deletion", e: "50 was 60's left child (a leaf); after it moves to the root, 60 keeps only 70." },
        { t: "With predecessor replacement, the inorder traversal is no longer sorted", c: false, p: "Data Structures · BST deletion", e: "Both replacement strategies preserve the BST property; inorder is still sorted (with 45 removed)." },
        { t: "With successor replacement, the height of the tree decreases", c: false, p: "Data Structures · BST deletion", e: "The path 50-30-35-33 still has 3 edges, so the height stays 3." }
      ]
    },
    {
      id: "X1-12",
      section: "Binary search trees",
      q: "Which of the following statements about (unbalanced) binary search trees with n distinct keys are true?",
      options: [
        { t: "An inorder traversal visits the keys in ascending order", c: true, p: "Data Structures · Binary search trees", e: "Left subtree < root < right subtree at every node." },
        { t: "Inserting the keys in sorted order produces a tree whose search cost is Θ(n) in the worst case", c: true, p: "Data Structures · Binary search trees", e: "Sorted insertion gives a chain of height n − 1, so a search can visit all n nodes." },
        { t: "Deleting a node that has two children always requires a rotation", c: false, p: "Data Structures · BST deletion", e: "Plain BST deletion copies the inorder successor/predecessor into the node; rotations belong to balanced trees." },
        { t: "The minimum key is always stored in a leaf", c: false, p: "Data Structures · Binary search trees", e: "The minimum is the leftmost node; it has no left child but may have a right child." },
        { t: "Search always takes O(log n) time", c: false, p: "Data Structures · Binary search trees", e: "Only if the tree is balanced; the worst case for an unbalanced BST is O(n)." }
      ]
    },
    {
      id: "X1-13",
      section: "AVL trees",
      q: "Each sequence is inserted into an initially empty AVL tree. Which sequences trigger a **double** rotation?",
      options: [
        { t: "30, 20, 10", c: false, p: "Data Structures · AVL trees", e: "LL case at 30: a single right rotation makes 20 the root." },
        { t: "10, 30, 20", c: true, p: "Data Structures · AVL trees", e: "RL case at 10: right rotation at 30, then left rotation at 10; 20 becomes the root." },
        { t: "30, 10, 20", c: true, p: "Data Structures · AVL trees", e: "LR case at 30: left rotation at 10, then right rotation at 30; 20 becomes the root." },
        { t: "10, 20, 30", c: false, p: "Data Structures · AVL trees", e: "RR case at 10: a single left rotation." },
        { t: "20, 10, 30", c: false, p: "Data Structures · AVL trees", e: "The tree stays balanced; no rotation at all." }
      ]
    },
    {
      id: "X1-14",
      section: "AVL trees",
      q: "The keys 40, 20, 10, 25, 30, 22, 50 are inserted in this order into an initially empty AVL tree. Which of the following are true about the final tree? (Height counts edges.)",
      options: [
        { t: "The root is 25", c: true, p: "Data Structures · AVL trees", e: "After 40,20,10 (LL) root 20; 25,30 trigger LR at 40 giving 20(10, 30(25,40)); 22 triggers RL at 20 giving 25(20(10,22), 30(−,40)); 50 triggers RR at 30." },
        { t: "The leaves are exactly 10, 22, 30 and 50", c: true, p: "Data Structures · AVL trees", e: "Final tree: 25(20(10, 22), 40(30, 50))." },
        { t: "The height is 2", c: true, p: "Data Structures · AVL trees", e: "7 nodes in a perfect tree: 2 edges from root to each leaf." },
        { t: "During the whole sequence one LL, one LR, one RL and one RR rebalancing occur", c: true, p: "Data Structures · AVL trees", e: "LL at 40 (insert 10), LR at 40 (insert 30), RL at 20 (insert 22), RR at 30 (insert 50)." },
        { t: "The preorder of the final tree is 25 20 10 22 40 30 50", c: true, p: "Data Structures · AVL trees", e: "Root 25, left subtree 20 10 22, right subtree 40 30 50." }
      ]
    },
    {
      id: "X1-15",
      section: "AVL trees",
      q: "The keys 1, 2, 3, …, 10 are inserted in increasing order into an initially empty AVL tree. Which of the following are true? (Height counts edges.)",
      options: [
        { t: "The root is 4", c: true, p: "Data Structures · AVL trees", e: "Final tree: 4(2(1,3), 8(6(5,7), 9(−,10)))." },
        { t: "The root is 5", c: false, p: "Data Structures · AVL trees", e: "The left rotations leave 4 at the root after key 6 is inserted (RR rotation at 2); later rotations occur only in the right subtree." },
        { t: "The leaves are 1, 3, 5, 7 and 10", c: true, p: "Data Structures · AVL trees", e: "See the final tree 4(2(1,3), 8(6(5,7), 9(−,10)))." },
        { t: "The tree has height 4", c: false, p: "Data Structures · AVL trees", e: "Deepest node 10 is on path 4-8-9-10: height 3." },
        { t: "Node 9 has only a right child (10)", c: true, p: "Data Structures · AVL trees", e: "9's balance factor is −1 with right child 10." }
      ]
    },
    {
      id: "X1-16",
      section: "AVL trees",
      q: "Let N(h) be the minimum number of nodes in an AVL tree of height h, where a single node has height 0. Which of the following are true?",
      options: [
        { t: "N(3) = 7", c: true, p: "Data Structures · AVL trees", e: "N(h) = N(h−1) + N(h−2) + 1 with N(0)=1, N(1)=2: N(2)=4, N(3)=7." },
        { t: "N(4) = 12", c: true, p: "Data Structures · AVL trees", e: "N(4) = 7 + 4 + 1 = 12." },
        { t: "N(5) = 19", c: false, p: "Data Structures · AVL trees", e: "N(5) = 12 + 7 + 1 = 20." },
        { t: "An AVL tree with 15 nodes can have height 5", c: false, p: "Data Structures · AVL trees", e: "Height 5 needs at least N(5) = 20 nodes, so with 15 nodes the maximum height is 4." },
        { t: "N(h) = F(h + 3) − 1, where F(1) = F(2) = 1 are Fibonacci numbers", c: true, p: "Data Structures · AVL trees", e: "F(6) − 1 = 7 = N(3); F(8) − 1 = 20 = N(5); the recurrences match." }
      ]
    },
    {
      id: "X1-17",
      section: "AVL trees",
      q: "Which of the following statements about AVL trees with n nodes are true?",
      options: [
        { t: "The height is O(log n)", c: true, p: "Data Structures · AVL trees", e: "N(h) grows like Fibonacci numbers, giving height < about 1.44 log2 n." },
        { t: "After an insertion, at most one single or one double rotation is needed to restore balance", c: true, p: "Data Structures · AVL trees", e: "The rotation at the lowest unbalanced ancestor restores that subtree's original height, so no ancestor above stays unbalanced." },
        { t: "After a deletion, rotations may be needed at several ancestors, up to O(log n) of them", c: true, p: "Data Structures · AVL trees", e: "A rotation after deletion can reduce subtree height, propagating imbalance upward." },
        { t: "Every node's balance factor (height(left) − height(right)) is −1, 0 or +1", c: true, p: "Data Structures · AVL trees", e: "That is the AVL invariant." },
        { t: "The worst-case search time is O(n)", c: false, p: "Data Structures · AVL trees", e: "Height is O(log n), so search is O(log n) in the worst case." }
      ]
    },
    {
      id: "X1-18",
      section: "Red-black trees",
      q: "Which of the following are properties of red-black trees (standard CLRS definition)?",
      options: [
        { t: "The root is black", c: true, p: "Data Structures · Red-black trees", e: "One of the defining properties." },
        { t: "A red node may have a red child if its sibling is black", c: false, p: "Data Structures · Red-black trees", e: "A red node's children are always black; no two reds in a row on any path." },
        { t: "For each node, every simple path to a descendant NIL leaf contains the same number of black nodes", c: true, p: "Data Structures · Red-black trees", e: "The equal black-height property; together with no red-red it bounds the height by 2 log2(n + 1)." },
        { t: "Every red-black tree is also an AVL tree", c: false, p: "Data Structures · Red-black trees", e: "The reverse holds (every AVL tree can be colored red-black); a red-black tree may have subtrees whose heights differ by more than 1." },
        { t: "A newly inserted node is colored black before fix-up", c: false, p: "Data Structures · Red-black trees", e: "New nodes are colored red so the black-height is not changed; fix-up handles red-red violations." }
      ]
    },
    {
      id: "X1-19",
      section: "B-trees",
      q: "Consider a B-tree of order 5 (each node has at most 5 children). Which of the following are true?",
      options: [
        { t: "Every non-root internal node has at least 3 children", c: true, p: "Data Structures · B-trees", e: "Minimum children = ⌈m/2⌉ = ⌈5/2⌉ = 3." },
        { t: "Every node holds at most 4 keys", c: true, p: "Data Structures · B-trees", e: "Max keys = m − 1 = 4." },
        { t: "Every non-root node holds at least 2 keys", c: true, p: "Data Structures · B-trees", e: "Min keys = ⌈m/2⌉ − 1 = 2." },
        { t: "All leaves are on the same level", c: true, p: "Data Structures · B-trees", e: "B-trees are perfectly height-balanced; they grow only at the root." },
        { t: "The root must always hold at least 2 keys", c: false, p: "Data Structures · B-trees", e: "The root is exempt: it may hold just 1 key (2 children if it is internal)." }
      ]
    },
    {
      id: "X1-20",
      section: "B-trees",
      q: "A B-tree of order 5 (at most 5 children per node) has exactly 3 levels. Which of the following are true?",
      options: [
        { t: "It can hold at most 124 keys", c: true, p: "Data Structures · B-trees", e: "Full tree: 1 + 5 + 25 = 31 nodes × 4 keys = 124 = 5^3 − 1." },
        { t: "It holds at least 17 keys", c: true, p: "Data Structures · B-trees", e: "Root 1 key (2 children); level 2: 2 nodes × 2 keys, each with 3 children; level 3: 6 nodes × 2 keys. 1 + 4 + 12 = 17 = 2·3^2 − 1." },
        { t: "It has at least 7 nodes", c: false, p: "Data Structures · B-trees", e: "Minimum nodes = 1 + 2 + 6 = 9." },
        { t: "The minimum number of keys it can hold is 15", c: false, p: "Data Structures · B-trees", e: "The minimum is 17 (see the count above); 15 would require non-root nodes with fewer than 2 keys." },
        { t: "The tree's height increases only when the root splits", c: true, p: "Data Structures · B-trees", e: "Splits push a median key up; only a root split creates a new level." }
      ]
    },
    {
      id: "X1-21",
      section: "Tries",
      q: "A trie stores n strings over a fixed alphabet; each node has an array of child pointers indexed by character. Which of the following are true?",
      options: [
        { t: "Searching for a key of length L takes O(L) time, independent of n", c: true, p: "Data Structures · Tries", e: "One node step per character with O(1) child access." },
        { t: "Keys that share a common prefix share the same path from the root for that prefix", c: true, p: "Data Structures · Tries", e: "Each node represents a prefix; this is what makes prefix queries cheap." },
        { t: "Search time grows as O(log n) because the trie is balanced like a BST", c: false, p: "Data Structures · Tries", e: "Trie depth depends on key length, not on n; tries are not comparison-based balanced trees." },
        { t: "A trie requires a hash function to locate children", c: false, p: "Data Structures · Tries", e: "Here children are indexed directly by character; hashing is only an optional space-saving implementation." },
        { t: "Each node stores the complete key it lies on", c: false, p: "Data Structures · Tries", e: "A node's key is implied by the path from the root; nodes store at most a character and an end-of-word flag." }
      ]
    },
    {
      id: "X1-22",
      section: "Heaps and priority queues",
      q: "Which of the following statements about binary max-heaps with n elements are true?",
      options: [
        { t: "A binary heap is a complete binary tree", c: true, p: "Data Structures · Heaps", e: "The shape property; it allows array storage without gaps." },
        { t: "As a priority queue, insert and extract-max each take O(log n)", c: true, p: "Data Structures · Priority queues", e: "Sift-up / sift-down move along one root-leaf path of height ⌊log2 n⌋." },
        { t: "Finding the maximum takes O(1)", c: true, p: "Data Structures · Heaps", e: "The maximum is always at the root." },
        { t: "Searching for an arbitrary key takes O(log n)", c: false, p: "Data Structures · Heaps", e: "The heap order gives no left/right guidance, so search is O(n)." },
        { t: "Heapsort is a stable sort", c: false, p: "Data Structures · Heapsort", e: "Swapping the root with the last element can reorder equal keys; heapsort is not stable." }
      ]
    },
    {
      id: "X1-23",
      section: "Heaps and priority queues",
      q: "The array [5, 3, 17, 10, 84, 19, 6, 22, 9] is turned into a max-heap with the bottom-up build-heap method (sift down nodes i = ⌊n/2⌋ down to 1, root at index 1). What is the resulting array?",
      options: [
        { t: "[84, 22, 19, 10, 3, 17, 6, 5, 9]", c: true, p: "Data Structures · Build-heap", e: "i=4: 10↔22. i=3: 17↔19. i=2: 3↔84. i=1: 5↔84, 5↔22, 5↔10. Result [84, 22, 19, 10, 3, 17, 6, 5, 9]." },
        { t: "[84, 22, 19, 17, 10, 5, 6, 3, 9]", c: false, p: "Data Structures · Build-heap", e: "This valid heap comes from inserting the keys one at a time (top-down), not from bottom-up build-heap." },
        { t: "[84, 22, 19, 17, 10, 9, 6, 5, 3]", c: false, p: "Data Structures · Build-heap", e: "The sorted descending array is a valid heap but not what build-heap produces." },
        { t: "[84, 22, 17, 10, 3, 19, 6, 5, 9]", c: false, p: "Data Structures · Build-heap", e: "Not even a heap: 19 at index 6 is larger than its parent 17 at index 3." },
        { t: "None of the above", c: false, p: "Data Structures · Build-heap", e: "Option (a) is the result." }
      ]
    },
    {
      id: "X1-24",
      section: "Heaps and priority queues",
      q: "85 is inserted into the max-heap stored (root at index 1) as [90, 70, 80, 40, 60, 75, 30, 20]. Which of the following are true?",
      options: [
        { t: "The resulting array is [90, 85, 80, 70, 60, 75, 30, 20, 40]", c: true, p: "Data Structures · Heaps", e: "85 placed at index 9; swap with parent 40 (index 4), then with 70 (index 2); stop below 90." },
        { t: "85 ends at index 2", c: true, p: "Data Structures · Heaps", e: "It rises from 9 → 4 → 2 and 90 > 85 stops it." },
        { t: "Sift-up performs exactly 2 swaps", c: true, p: "Data Structures · Heaps", e: "85↔40 and 85↔70." },
        { t: "40 moves to index 9", c: true, p: "Data Structures · Heaps", e: "40 was the parent of index 9 and is swapped down into it." },
        { t: "70 ends at index 4", c: true, p: "Data Structures · Heaps", e: "70 moves down from index 2 to index 4 in the second swap." }
      ]
    },
    {
      id: "X1-25",
      section: "Heaps and priority queues",
      q: "Delete-max is performed on the max-heap [95, 60, 88, 45, 52, 70, 80, 12, 30] (root at index 1; the last element replaces the root and is sifted down). Which of the following are true?",
      options: [
        { t: "The resulting array is [88, 60, 80, 45, 52, 70, 30, 12]", c: true, p: "Data Structures · Heaps", e: "30 moves to the root; larger child 88 → swap; at index 3 larger child 80 → swap; index 7 is a leaf." },
        { t: "30 ends at index 7", c: true, p: "Data Structures · Heaps", e: "Path 1 → 3 → 7." },
        { t: "Sift-down performs exactly 2 swaps", c: true, p: "Data Structures · Heaps", e: "30↔88 then 30↔80." },
        { t: "After a second delete-max, the root is 70", c: false, p: "Data Structures · Heaps", e: "Second delete-max removes 88; the new root is 80 ([80, 60, 70, 45, 52, 12, 30])." },
        { t: "30 is first swapped with 60", c: false, p: "Data Structures · Heaps", e: "Sift-down swaps with the larger child, 88, not 60." }
      ]
    },
    {
      id: "X1-26",
      section: "Heaps and priority queues",
      q: "Arrays are listed with the root at the first position (children of i at 2i and 2i + 1, 1-indexed). Which of the following are **NOT** valid max-heaps?",
      options: [
        { t: "[100, 19, 36, 17, 3, 25, 1, 2, 7]", c: false, p: "Data Structures · Heaps", e: "Valid: every parent ≥ its children (19 ≥ 17, 3; 36 ≥ 25, 1; 17 ≥ 2, 7). Not an answer." },
        { t: "[9, 8, 7, 6, 5, 4, 3, 2, 1]", c: false, p: "Data Structures · Heaps", e: "Any descending array is a valid max-heap. Not an answer." },
        { t: "[50, 30, 40, 35, 10, 20]", c: true, p: "Data Structures · Heaps", e: "NOT a heap: 35 at index 4 exceeds its parent 30 at index 2. Correct answer." },
        { t: "[10, 10, 10]", c: false, p: "Data Structures · Heaps", e: "Valid: the heap property uses ≥, so equal keys are fine. Not an answer." },
        { t: "[60, 40, 55, 41, 39, 54, 30, 42]", c: true, p: "Data Structures · Heaps", e: "NOT a heap: 41 at index 4 exceeds parent 40, and 42 at index 8 exceeds parent 41. Correct answer." }
      ]
    },
    {
      id: "X1-27",
      section: "Heapsort",
      q: "Heapsort sorts [12, 7, 25, 3, 18, 9] into ascending order using a max-heap (bottom-up build-heap, root at index 1; each step swaps the root with the last heap element, shrinks the heap and sifts down). Which of the following are true?",
      options: [
        { t: "After build-heap the array is [25, 18, 12, 3, 7, 9]", c: true, p: "Data Structures · Heapsort", e: "i=3: 25 ≥ its child 9, no swap; i=2: 7↔18; i=1: 12↔25, then 12 ≥ its child 9 → [25, 18, 12, 3, 7, 9]." },
        { t: "After the first extraction the array is [18, 9, 12, 3, 7, 25]", c: true, p: "Data Structures · Heapsort", e: "Swap 25↔9, heap size 5; sift 9: 9↔18; at index 2, 9 ≥ its children 3 and 7, so stop → [18, 9, 12, 3, 7 | 25]." },
        { t: "After the second extraction the array is [12, 9, 7, 3, 18, 25]", c: true, p: "Data Structures · Heapsort", e: "Swap 18↔7, size 4; sift 7: larger child 12 → swap → [12, 9, 7, 3 | 18, 25]." },
        { t: "Heapsort sorts in place with O(1) extra space", c: true, p: "Data Structures · Heapsort", e: "The heap and the sorted suffix share the same array." },
        { t: "Heapsort's worst-case time is O(n²)", c: false, p: "Data Structures · Heapsort", e: "Worst case is O(n log n): O(n) build plus n − 1 sift-downs of O(log n)." }
      ]
    },
    {
      id: "X1-28",
      section: "Heaps and priority queues",
      q: "A min-heap holds 15 distinct keys in array positions 1..15 (children of i at 2i and 2i + 1). Which of the following are true?",
      options: [
        { t: "The second-smallest key is at position 2 or 3", c: true, p: "Data Structures · Heaps", e: "Its only possible smaller ancestor is the root, so it must be a child of the root." },
        { t: "The largest key is at a leaf", c: true, p: "Data Structures · Heaps", e: "An internal node is smaller than its children, so the maximum cannot be internal." },
        { t: "The third-smallest key could be at position 4", c: true, p: "Data Structures · Heaps", e: "Possible if the second smallest is at 2 and the third smallest is its child at 4." },
        { t: "The third-smallest key could be at position 8", c: false, p: "Data Structures · Heaps", e: "Position 8 has 3 ancestors (4, 2, 1), all smaller, so its key is at least the 4th smallest." },
        { t: "The largest key could be at position 7", c: false, p: "Data Structures · Heaps", e: "With n = 15, position 7 has children 14 and 15; leaves are positions 8–15." }
      ]
    },
    {
      id: "X1-29",
      section: "Hashing",
      q: "Which of the following are desirable properties or good practices for a hash function used in a hash table?",
      options: [
        { t: "It distributes keys uniformly over the table slots", c: true, p: "Data Structures · Hash functions", e: "Uniformity minimises collisions and keeps chains/probe sequences short." },
        { t: "It is deterministic: the same key always maps to the same slot", c: true, p: "Data Structures · Hash functions", e: "Otherwise a stored key could not be found again." },
        { t: "It is cheap to compute", c: true, p: "Data Structures · Hash functions", e: "Hashing is done on every operation; a slow hash erodes the O(1) advantage." },
        { t: "Its value depends on all parts of the key", c: true, p: "Data Structures · Hash functions", e: "Ignoring part of the key causes many collisions for keys that differ only there." },
        { t: "For the division method h(k) = k mod m, m is chosen as a prime not close to a power of 2", c: true, p: "Data Structures · Hash functions", e: "A power of 2 would use only the low-order bits of k; a suitable prime avoids such patterns." }
      ]
    },
    {
      id: "X1-30",
      section: "Hashing",
      q: "Keys 22, 41, 53, 46, 30, 13, 1, 67 are inserted in this order into a hash table of size 11 using h(k) = k mod 11 and linear probing. Which of the following are true?",
      options: [
        { t: "30 ends up at index 10", c: true, p: "Data Structures · Open addressing", e: "h(30) = 8 (41 there), 9 (53), 10 free → 3 probes." },
        { t: "13 ends up at index 2", c: false, p: "Data Structures · Open addressing", e: "h(13) = 2 holds 46, so 13 goes to index 3." },
        { t: "67 ends up at index 4", c: true, p: "Data Structures · Open addressing", e: "h(67) = 1 (1 there), 2 (46), 3 (13), 4 free → 4 probes." },
        { t: "The final load factor is about 0.80", c: false, p: "Data Structures · Open addressing", e: "α = 8/11 ≈ 0.73." },
        { t: "The longest probe sequence was needed for 30", c: false, p: "Data Structures · Open addressing", e: "30 needed 3 probes, 67 needed 4. Final table: [22, 1, 46, 13, 67, −, −, −, 41, 53, 30]." }
      ]
    },
    {
      id: "X1-31",
      section: "Hashing",
      q: "Keys 14, 25, 36, 7, 47, 3 are inserted in this order into a table of size 11 with h(k) = k mod 11 and quadratic probing: probe i examines (h(k) + i²) mod 11 for i = 0, 1, 2, … Which of the following are true?",
      options: [
        { t: "36 ends up at index 7", c: true, p: "Data Structures · Open addressing", e: "h = 3 (14), 3+1 = 4 (25), 3+4 = 7 free." },
        { t: "47 ends up at index 1", c: true, p: "Data Structures · Open addressing", e: "h = 3: 3, 4, 7 occupied; 3+9 = 12 mod 11 = 1 free." },
        { t: "3 ends up at index 6 after 6 probes", c: true, p: "Data Structures · Open addressing", e: "Probes 3, 4, 7, 1, 19 mod 11 = 8 (7 is there), 28 mod 11 = 6 free → 6th probe." },
        { t: "7 ends up at index 8", c: true, p: "Data Structures · Open addressing", e: "h(7) = 7 (36 there), 7+1 = 8 free." },
        { t: "With a prime table size, quadratic probing finds an empty slot whenever any slot is empty", c: false, p: "Data Structures · Open addressing", e: "It only reaches about half of the slots; insertion is guaranteed only if the table is less than half full." }
      ]
    },
    {
      id: "X1-32",
      section: "Hashing",
      q: "Keys 18, 41, 22, 44, 59, 32, 31, 73 are inserted in this order into a table of size 13 with double hashing: probe i examines (h1(k) + i·h2(k)) mod 13, h1(k) = k mod 13, h2(k) = 7 − (k mod 7). Which of the following are true?",
      options: [
        { t: "44 ends up at index 11", c: false, p: "Data Structures · Double hashing", e: "h1(44) = 5 (18 there); h2(44) = 7 − 2 = 5; 5 + 5 = 10 free → index 10." },
        { t: "31 ends up at index 0", c: true, p: "Data Structures · Double hashing", e: "h1 = 5 (18), h2 = 7 − 3 = 4: 9 (22 there), 13 mod 13 = 0 free." },
        { t: "31 needs only 2 probes", c: false, p: "Data Structures · Double hashing", e: "Indices 5, 9, 0: 3 probes." },
        { t: "73 ends up at index 9", c: false, p: "Data Structures · Double hashing", e: "h1(73) = 8, which is free → index 8 (22 is at 9)." },
        { t: "h2 as defined can return 0 for some keys", c: false, p: "Data Structures · Double hashing", e: "k mod 7 ∈ {0..6}, so h2 ∈ {1..7}; it is never 0, as double hashing requires." }
      ]
    },
    {
      id: "X1-33",
      section: "Hashing",
      q: "2000 keys are stored in a hash table with 500 slots using separate chaining, under simple uniform hashing. Which of the following are true?",
      options: [
        { t: "The load factor is 0.25", c: false, p: "Data Structures · Chaining", e: "α = n/m = 2000/500 = 4." },
        { t: "The load factor is 4", c: true, p: "Data Structures · Chaining", e: "α = 2000/500 = 4; each chain has 4 keys on average." },
        { t: "Chaining requires the load factor to be at most 1", c: false, p: "Data Structures · Chaining", e: "Chains can grow arbitrarily; α > 1 is allowed (only open addressing needs α ≤ 1)." },
        { t: "The expected time of an unsuccessful search is Θ(1 + α)", c: true, p: "Data Structures · Chaining", e: "Hash once, then scan a chain of expected length α." },
        { t: "Deleting a key from a chain requires leaving a tombstone", c: false, p: "Data Structures · Chaining", e: "The node is simply unlinked from its list; tombstones are an open-addressing technique." }
      ]
    },
    {
      id: "X1-34",
      section: "Hashing",
      q: "Which of the following statements about collision resolution are true?",
      options: [
        { t: "Linear probing suffers from primary clustering", c: true, p: "Data Structures · Open addressing", e: "Runs of occupied slots grow, and any key hashing into a run lengthens it." },
        { t: "Quadratic probing avoids primary clustering but still has secondary clustering", c: true, p: "Data Structures · Open addressing", e: "Keys with the same home slot follow the identical probe sequence." },
        { t: "Double hashing reduces both primary and secondary clustering", c: true, p: "Data Structures · Double hashing", e: "The step size depends on the key, so colliding keys usually follow different sequences." },
        { t: "Separate chaining suffers from primary clustering", c: false, p: "Data Structures · Chaining", e: "Each slot has its own list; colliding keys never occupy other slots." },
        { t: "With quadratic probing, a prime table size and fewer than half the slots occupied, an insertion always finds an empty slot", c: true, p: "Data Structures · Open addressing", e: "For prime m the first ⌈m/2⌉ probe positions are distinct, so a free one exists when α < 1/2." }
      ]
    },
    {
      id: "X1-35",
      section: "Hashing",
      q: "The load factor is α = 0.75. Using the standard approximations, which of the following expected probe counts are correct?",
      options: [
        { t: "Open addressing, uniform hashing, unsuccessful search: 1/(1 − α) = 4", c: true, p: "Data Structures · Hashing analysis", e: "1/(1 − 0.75) = 4." },
        { t: "Open addressing, uniform hashing, successful search: (1/α)·ln(1/(1 − α)) ≈ 1.85", c: true, p: "Data Structures · Hashing analysis", e: "(1/0.75)·ln 4 = 1.333 × 1.386 ≈ 1.85." },
        { t: "Linear probing, unsuccessful search: ½(1 + 1/(1 − α)²) = 8.5", c: true, p: "Data Structures · Hashing analysis", e: "½(1 + 16) = 8.5 (Knuth's approximation)." },
        { t: "Linear probing, successful search: ½(1 + 1/(1 − α)) = 2.5", c: true, p: "Data Structures · Hashing analysis", e: "½(1 + 4) = 2.5." },
        { t: "Separate chaining, successful search: about 1 + α/2 ≈ 1.375", c: true, p: "Data Structures · Hashing analysis", e: "1 + 0.375 = 1.375 elements examined on average." }
      ]
    },
    {
      id: "X1-36",
      section: "Hashing",
      q: "Which of the following statements about deletion and rehashing in hash tables is/are true?",
      options: [
        { t: "With linear probing, simply marking a deleted slot as empty is always safe", c: false, p: "Data Structures · Open addressing", e: "An emptied slot can cut a probe sequence, so later keys of that cluster become unfindable." },
        { t: "A search stops when it reaches a tombstone, just as at an empty slot", c: false, p: "Data Structures · Open addressing", e: "A search must continue past tombstones; only a truly empty slot ends it." },
        { t: "A tombstone slot may be reused by a later insertion, while searches continue past it", c: true, p: "Data Structures · Open addressing", e: "That is exactly the 'deleted' marker semantics (lazy deletion)." },
        { t: "When rehashing into a larger table, each key keeps its old index", c: false, p: "Data Structures · Rehashing", e: "The index depends on m, so every key's slot must be recomputed with the new table size." },
        { t: "With separate chaining, deletion requires tombstones", c: false, p: "Data Structures · Chaining", e: "A chain node is simply removed from its list." }
      ]
    }
  ]
});
