import type {
  ActivityLog,
  Announcement,
  EngineeringProject,
  QuestionItem,
  SitePage,
  SiteSettings,
  StudyMaterial,
  StudyPlanTask,
  ToolConfig,
} from '../types/models';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  websiteName: 'StudentSolve',
  tagline: 'B.Tech Learning Platform',
  description:
    'StudentSolve provides study materials, question banks, student tools, engineering projects, and academic resources for all B.Tech branches.',
  allowRegistration: true,
  emailNotifications: true,
  commentApproval: false,
  maintenanceMode: false,
  primaryColor: '#2563EB',
};

export const SEED_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat_dsa_complete_notes',
    title: 'Data Structures – Complete Notes',
    subtitle: 'Unit 1 – 5 | CSE | Semester 3',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    materialType: 'PDF',
    fileSize: '4.2 MB',
    views: 12460,
    downloads: 6420,
    status: 'Active',
    createdBy: 'system',
    content: `# Data Structures – Complete Notes (Units 1 to 5)
Branch: Computer Science (CSE) | Semester 3

## Unit 1: Introduction & Complexity Analysis
- **Data Structure**: A systematic way to organize, process, retrieve, and store data efficiently.
- **Asymptotic Notations**:
  - Big-O O(f(n)): Upper bound (worst-case growth rate).
  - Big-Omega Ω(f(n)): Lower bound (best-case growth rate).
  - Big-Theta Θ(f(n)): Tight bound (average/exact growth rate).
- **Arrays vs Linked Lists**:
  - Arrays offer O(1) random access via contiguous memory, but O(n) insertion/deletion in the middle.
  - Linked Lists offer O(1) insertion/deletion at the head with dynamic sizing, but O(n) sequential search.

## Unit 2: Stacks, Queues & Recursion
- **Stack (LIFO)**: Operations push(), pop(), peek() run in O(1). Used in function call stacks, expression evaluation (Infix to Postfix), and DFS.
- **Queue (FIFO)**: Operations enqueue(), dequeue() run in O(1). Circular queues avoid wasted slots in array implementations.
- **Priority Queue**: Implemented using Binary Heaps with O(log n) insertion and extraction.

## Unit 3: Linked Lists
- **Singly Linked List**: Each node stores \`data\` and \`next\` pointer. Inserting at beginning requires updating only \`newNode->next = head; head = newNode;\` in O(1).
- **Doubly Linked List**: Stores \`prev\`, \`data\`, \`next\` enabling O(1) backward traversal and deletion given a node reference.
- **Circular Linked List**: Last node points back to head; ideal for round-robin CPU scheduling.

## Unit 4: Trees & Graphs
- **Binary Search Tree (BST)**: Left subtree < root < right subtree. Average search O(log n), worst case O(n) when skewed.
- **AVL Trees**: Self-balancing BST keeping balance factor in {-1, 0, +1} using LL, RR, LR, RL rotations.
- **Graph Traversals**: BFS uses a Queue (shortest path in unweighted graphs); DFS uses a Stack/Recursion (cycle detection, topological sort).
- **Minimum Spanning Tree**: Kruskal's Algorithm (Union-Find, O(E log E)) and Prim's Algorithm (Priority Queue).

## Unit 5: Sorting, Searching & Hashing
- **Merge Sort**: Divide-and-conquer, stable, guaranteed O(n log n) time, O(n) auxiliary space.
- **Quick Sort**: In-place, average O(n log n), worst O(n²) with poor pivot choice.
- **Hashing**: Maps keys to bucket indices using hash functions. Collision resolution via Chaining or Open Addressing (Linear/Quadratic Probing, Double Hashing).`,
  },
  {
    id: 'mat_dsa_imp_questions',
    title: 'Important Questions with Solutions',
    subtitle: 'Unit-wise | CSE | Semester 3',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    materialType: 'PDF',
    fileSize: '2.8 MB',
    views: 9840,
    downloads: 4920,
    status: 'Active',
    createdBy: 'system',
    content: `# Data Structures – Important Questions with Solutions
Branch: Computer Science (CSE) | Semester 3

## Q1. Compare Singly Linked List and Doubly Linked List.
1. **Memory per Node**: Singly uses 1 pointer (\`next\`); Doubly uses 2 pointers (\`prev\`, \`next\`).
2. **Traversal**: Singly allows forward traversal only; Doubly supports bidirectional traversal.
3. **Deletion Complexity**: Deleting a given node pointer is O(1) in a doubly linked list without searching for predecessor.

## Q2. Convert Infix Expression \`A + B * (C - D)\` to Postfix.
- Step 1: Scan A -> Output: \`A\`
- Step 2: Push \`+\`, Scan B -> Output: \`A B\`
- Step 3: Push \`*\` (higher precedence than \`+\`), Push \`(\`
- Step 4: Scan C, Push \`-\`, Scan D -> Output: \`A B C D\`
- Step 5: Encounter \`)\` -> Pop \`-\` -> Output: \`A B C D -\`
- Step 6: End of input -> Pop \`*\`, then \`+\` -> **Final Postfix: \`A B C D - * +\`**

## Q3. Explain Dijkstra's Shortest Path Algorithm.
- Greedy algorithm for non-negative edge weights.
- Initialize \`dist[src] = 0\` and all others to \`∞\`.
- Repeatedly extract the unvisited vertex \`u\` with minimum distance and relax all outgoing edges \`(u, v)\`: if \`dist[u] + w(u,v) < dist[v]\`, update \`dist[v]\`.
- Time Complexity with Min-Heap: **O((V + E) log V)**.`,
  },
  {
    id: 'mat_dsa_pyq_2019_2024',
    title: 'Previous Year Question Papers (2019 – 2024)',
    subtitle: '5 Years | CSE | Semester 3',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    materialType: 'PYQ',
    fileSize: '6.1 MB',
    views: 11200,
    downloads: 5830,
    status: 'Active',
    createdBy: 'system',
    content: `# Data Structures – Previous Year University Question Papers (2019 – 2024)
Branch: Computer Science (CSE) | Semester 3

## 2024 University Paper Highlights
1. Write a C function to reverse a singly linked list iteratively and recursively. (10 Marks)
2. Construct an AVL tree by inserting keys: 30, 20, 40, 10, 25, 35, 50, 5. Show every rotation. (10 Marks)
3. Trace Quick Sort on the array [45, 12, 78, 34, 23, 89, 10] with first element as pivot. (10 Marks)

## 2023 University Paper Highlights
1. Implement a Circular Queue using an array with overflow and underflow checks. (10 Marks)
2. Derive the time complexity of Merge Sort using the Master Theorem. (8 Marks)
3. Differentiate between BFS and DFS with adjacency list representation. (8 Marks)

## 2022 University Paper Highlights
1. Explain B-Trees and construct a B-Tree of order 3 for keys: 10, 20, 30, 40, 50, 60. (10 Marks)
2. What is collision in hashing? Compare Separate Chaining and Linear Probing. (10 Marks)`,
  },
  {
    id: 'mat_dsa_quick_summary',
    title: 'Unit-wise Summary (Quick Revision)',
    subtitle: 'Unit 1 – 5 | CSE | Semester 3',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    materialType: 'Summary',
    fileSize: '1.5 MB',
    views: 8740,
    downloads: 4310,
    status: 'Active',
    createdBy: 'system',
    content: `# Data Structures – Quick Revision Cheat Sheet
Branch: Computer Science (CSE) | Semester 3

## Complexity Summary Table
- **Array Access**: O(1) | Search: O(n) | Insert/Delete: O(n)
- **Linked List Head Insert/Delete**: O(1) | Search: O(n)
- **Stack Push/Pop**: O(1) | **Queue Enqueue/Dequeue**: O(1)
- **BST Average Search/Insert**: O(log n) | Worst: O(n)
- **AVL / Red-Black Tree**: Guaranteed O(log n)
- **Hash Table Average Lookup**: O(1)

## Tree Traversal Orders
- **Inorder (L-Root-R)**: Gives sorted sequence for BST.
- **Preorder (Root-L-R)**: Used to copy/serialize trees.
- **Postorder (L-R-Root)**: Used to delete trees and evaluate expression trees.`,
  },
  {
    id: 'mat_c_programming_sem1',
    title: 'C Programming Notes (Unit 1–5)',
    subtitle: 'Unit 1 – 5 | All Branches | Semester 1',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 1',
    subject: 'C Programming',
    materialType: 'Notes',
    fileSize: '3.6 MB',
    views: 15240,
    downloads: 12460,
    status: 'Active',
    createdBy: 'system',
    content: `# C Programming – Complete Semester 1 Notes
Units 1 to 5 | B.Tech 1st Year

## Unit 1: Fundamentals of C
- Structure of a C program: Preprocessor directives (\`#include <stdio.h>\`), \`main()\` function, variable declarations, statements.
- Data types: \`int\`, \`float\`, \`double\`, \`char\`, modifiers (\`short\`, \`long\`, \`unsigned\`).

## Unit 2: Control Flow & Loops
- Decision statements: \`if-else\`, nested \`if\`, \`switch-case\`.
- Looping constructs: \`for\`, \`while\`, \`do-while\`, \`break\`, \`continue\`.

## Unit 3: Functions & Recursion
- Call by Value vs Call by Reference (using pointers).
- Storage classes: \`auto\`, \`static\`, \`extern\`, \`register\`.

## Unit 4: Arrays, Strings & Pointers
- Pointer arithmetic: incrementing an \`int *\` advances by \`sizeof(int)\` bytes.
- Dynamic memory allocation: \`malloc()\`, \`calloc()\`, \`realloc()\`, \`free()\`.

## Unit 5: Structures, Unions & File Handling
- \`struct\` allocates sum of member sizes (with padding); \`union\` shares memory equal to largest member.
- File I/O: \`fopen()\`, \`fprintf()\`, \`fscanf()\`, \`fgets()\`, \`fclose()\`.`,
  },
  {
    id: 'mat_egd_sem1',
    title: 'Engineering Drawing (EGD) Complete Guide',
    subtitle: 'Projection & Solids | All Branches | Semester 1',
    branch: 'Mechanical (ME)',
    semester: 'Semester 1',
    subject: 'Engineering Drawing',
    materialType: 'PDF',
    fileSize: '5.4 MB',
    views: 10980,
    downloads: 7850,
    status: 'Active',
    createdBy: 'system',
    content: `# Engineering Graphics & Drawing (EGD)
Semester 1 | Core Engineering Subject

## 1. Orthographic Projections
- **First-Angle Projection (BIS Standard)**: Object placed between observer and plane of projection. Front View above XY line, Top View below XY line.
- **Third-Angle Projection**: Plane of projection between observer and object. Top View above XY line.

## 2. Projection of Points & Straight Lines
- Traces of a line: Horizontal Trace (HT) and Vertical Trace (VT).
- True length determination using Rotation Method and Trapezoid Method.

## 3. Projection of Solids
- Prisms, Pyramids, Cylinders, and Cones inclined to HP and VP.
- Section planes & true shape of sections.

## 4. Isometric Views
- Isometric axes are inclined at 120° to each other.
- Isometric length = 0.816 × True length.`,
  },
  {
    id: 'mat_math_calculus_sem1',
    title: 'Engineering Mathematics I – Matrices & Calculus',
    subtitle: 'Unit 1 – 5 | All Branches | Semester 1',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 1',
    subject: 'Mathematics',
    materialType: 'Notes',
    fileSize: '4.0 MB',
    views: 9320,
    downloads: 6150,
    status: 'Active',
    createdBy: 'system',
    content: `# Engineering Mathematics I – Matrices & Differential Calculus
Semester 1

## Matrices
- **Rank of a Matrix**: Number of non-zero rows in Row Echelon Form.
- **Cayley-Hamilton Theorem**: Every square matrix satisfies its own characteristic equation \`|A - λI| = 0\`.
- **Eigenvalues & Eigenvectors**: Solve \`(A - λI)X = 0\`.

## Differential Calculus
- **Rolle's Theorem & Lagrange's Mean Value Theorem (LMVT)**.
- **Taylor & Maclaurin Series** expansions for \`e^x\`, \`sin x\`, \`cos x\`, \`ln(1+x)\`.
- **Partial Differentiation & Euler's Theorem** for homogeneous functions.`,
  },
  {
    id: 'mat_dbms_sem4',
    title: 'Database Management Systems (DBMS) Notes',
    subtitle: 'ER Model, SQL & Normalization | CSE | Semester 4',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 4',
    subject: 'DBMS',
    materialType: 'PDF',
    fileSize: '3.9 MB',
    views: 8120,
    downloads: 4980,
    status: 'Active',
    createdBy: 'system',
    content: `# Database Management Systems (DBMS)
Branch: CSE / IT | Semester 4

## 1. Three-Schema Architecture
- External Level (User Views), Conceptual Level (Logical Schema), Internal Level (Physical Storage).
- Logical & Physical Data Independence.

## 2. Normalization Forms
- **1NF**: Atomic attribute values, no repeating groups.
- **2NF**: 1NF + no partial dependency on composite primary key.
- **3NF**: 2NF + no transitive dependency of non-prime attributes.
- **BCNF**: For every non-trivial FD \`X -> Y\`, \`X\` must be a superkey.

## 3. Transactions & ACID Properties
- **Atomicity**, **Consistency**, **Isolation**, **Durability**.
- Concurrency control: Two-Phase Locking (2PL), Timestamp Ordering, Deadlock prevention (Wait-Die, Wound-Wait).`,
  },
  {
    id: 'mat_os_sem5',
    title: 'Operating Systems – Process & Memory Management',
    subtitle: 'Unit 1 – 5 | CSE | Semester 5',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 5',
    subject: 'Operating Systems',
    materialType: 'PDF',
    fileSize: '4.5 MB',
    views: 7450,
    downloads: 4120,
    status: 'Active',
    createdBy: 'system',
    content: `# Operating Systems Complete Notes
Branch: CSE | Semester 5

## CPU Scheduling Algorithms
- **FCFS**: Simple, suffers from Convoy Effect.
- **SJF / SRTF**: Optimal average waiting time, risk of starvation.
- **Round Robin**: Preemptive with fixed time quantum \`q\`.

## Deadlocks
- Four Necessary Conditions (Coffman): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.
- Banker's Algorithm for deadlock avoidance using Safe Sequence detection.

## Virtual Memory & Paging
- Demand Paging, Page Fault handling, Page Replacement (FIFO, Optimal, LRU).
- Thrashing prevention via Working Set model.`,
  },
  {
    id: 'mat_ece_digital_sem3',
    title: 'Digital Electronics & Logic Design',
    subtitle: 'Boolean Algebra & Flip-Flops | ECE | Semester 3',
    branch: 'Electronics (ECE)',
    semester: 'Semester 3',
    subject: 'Digital Electronics',
    materialType: 'Notes',
    fileSize: '3.1 MB',
    views: 5890,
    downloads: 3210,
    status: 'Active',
    createdBy: 'system',
    content: `# Digital Electronics & Logic Design
Branch: ECE / EE | Semester 3

## Combinational Circuits
- K-Map minimization (2, 3, 4 variables), Don't Care conditions.
- Half/Full Adders, Multiplexers (MUX), Demultiplexers, Decoders, Encoders.

## Sequential Circuits
- Latches vs Flip-Flops (SR, JK, D, T) and race-around condition elimination via Master-Slave JK.
- Synchronous & Asynchronous Counters, Shift Registers (SISO, SIPO, PISO, PIPO).`,
  },
  {
    id: 'mat_cn_sem6',
    title: 'Computer Networks – TCP/IP & Routing Protocols',
    subtitle: 'OSI Model & Security | CSE | Semester 6',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 6',
    subject: 'Computer Networks',
    materialType: 'Syllabus',
    fileSize: '2.4 MB',
    views: 6410,
    downloads: 3560,
    status: 'Active',
    createdBy: 'system',
    content: `# Computer Networks – Study Guide
Branch: CSE / IT | Semester 6

## OSI 7-Layer Model
1. Physical -> 2. Data Link (MAC, Framing, CRC) -> 3. Network (IPv4/IPv6, Routing) -> 4. Transport (TCP/UDP) -> 5. Session -> 6. Presentation -> 7. Application (HTTP, DNS, SMTP).

## TCP Congestion Control
- Slow Start, Congestion Avoidance (AIMD), Fast Retransmit, and Fast Recovery.
- Three-Way Handshake: SYN -> SYN-ACK -> ACK.`,
  },
];

export const SEED_QUESTIONS: QuestionItem[] = [
  {
    id: 'q_linked_list_insert_head',
    title: 'What is the time complexity of inserting a node at the beginning of a linked list?',
    type: 'MCQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Linked List',
    difficulty: 'Easy',
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
    correctOptionIndex: 2,
    solution:
      'Inserting a node at the beginning of a linked list takes O(1) time because it involves only a few pointer updates (creating a new node, pointing its next to the current head, and updating head). No traversal is needed.',
    marks: 1,
    year: '2024',
    uses: 4520,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_singly_vs_doubly',
    title: 'Explain the difference between a singly and doubly linked list.',
    type: 'Important',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Linked List',
    difficulty: 'Easy',
    options: [],
    correctOptionIndex: -1,
    solution:
      '1. Pointer Count: A singly linked list node has one pointer (next), while a doubly linked list node has two pointers (prev and next).\n2. Traversal: Singly linked lists allow traversal in only one direction (head to tail), whereas doubly linked lists support bidirectional traversal.\n3. Deletion: Deleting a specific node given only its pointer is O(1) in a doubly linked list, whereas a singly linked list requires O(n) traversal to locate the predecessor.\n4. Memory Overhead: Singly linked lists require less memory per node.',
    marks: 5,
    year: '2024',
    uses: 3280,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_reverse_linked_list',
    title: 'Write an algorithm to reverse a singly linked list iteratively.',
    type: 'Important',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Linked List',
    difficulty: 'Medium',
    options: [],
    correctOptionIndex: -1,
    solution:
      'Algorithm ReverseList(head):\n1. Initialize three pointers: prev = NULL, curr = head, next = NULL.\n2. While curr != NULL:\n   a) next = curr->next  // save next node\n   b) curr->next = prev  // reverse link\n   c) prev = curr        // move prev forward\n   d) curr = next        // move curr forward\n3. Return prev as the new head.\nTime Complexity: O(n) | Auxiliary Space: O(1).',
    marks: 8,
    year: '2023',
    uses: 2940,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_linked_list_apps',
    title: 'Discuss the applications of linked lists in computer science.',
    type: 'Theory',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Linked List',
    difficulty: 'Easy',
    options: [],
    correctOptionIndex: -1,
    solution:
      'Key applications of Linked Lists:\n• Implementation of Stacks, Queues, and Deques with dynamic capacity.\n• Adjacency list representation of sparse graphs.\n• Dynamic memory allocation free-lists in operating systems.\n• Browser back/forward navigation history and music playlists (doubly linked lists).\n• Separate chaining collision resolution in Hash Tables.\n• Polynomial arithmetic representation.',
    marks: 5,
    year: '2023',
    uses: 2150,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_pyq_linked_list_ops',
    title: '(PYQ) Implement a linked list for insertion and deletion operations.',
    type: 'PYQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Linked List',
    difficulty: 'Medium',
    options: [],
    correctOptionIndex: -1,
    solution:
      'struct Node { int data; struct Node* next; };\n\n// Insert at beginning - O(1)\nvoid insertFront(struct Node** head, int val) {\n  struct Node* n = (struct Node*)malloc(sizeof(struct Node));\n  n->data = val;\n  n->next = *head;\n  *head = n;\n}\n\n// Delete first occurrence of key - O(n)\nvoid deleteKey(struct Node** head, int key) {\n  struct Node *temp = *head, *prev = NULL;\n  if (temp && temp->data == key) { *head = temp->next; free(temp); return; }\n  while (temp && temp->data != key) { prev = temp; temp = temp->next; }\n  if (!temp) return;\n  prev->next = temp->next;\n  free(temp);\n}',
    marks: 10,
    year: '2022',
    uses: 3110,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_pointer_in_c',
    title: 'What is a pointer in C programming?',
    type: 'MCQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 1',
    subject: 'C Programming',
    chapter: 'Pointers',
    difficulty: 'Easy',
    options: [
      'A variable that stores a floating-point constant',
      'A variable that stores the memory address of another variable',
      'A keyword used to allocate static arrays',
      'A preprocessor directive for header files',
    ],
    correctOptionIndex: 1,
    solution:
      'A pointer in C is a variable that holds the memory address of another variable. Using the dereference operator (*), you can read or modify the value stored at that address.',
    marks: 1,
    year: '2024',
    uses: 4520,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_bst_inorder_mcq',
    title: 'Which traversal of a Binary Search Tree produces elements in ascending sorted order?',
    type: 'MCQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 3',
    subject: 'Data Structures',
    chapter: 'Trees',
    difficulty: 'Easy',
    options: ['Preorder Traversal', 'Postorder Traversal', 'Inorder Traversal', 'Level-order Traversal'],
    correctOptionIndex: 2,
    solution:
      'Inorder traversal visits the Left subtree first, then the Root, and finally the Right subtree. Because every BST satisfies Left < Root < Right, inorder traversal always outputs keys in non-decreasing sorted order.',
    marks: 1,
    year: '2024',
    uses: 3680,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_dbms_bcnf_mcq',
    title: 'Which normal form eliminates all redundancy caused by functional dependencies where the determinant is not a superkey?',
    type: 'MCQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 4',
    subject: 'DBMS',
    chapter: 'Normalization',
    difficulty: 'Medium',
    options: ['1NF', '2NF', '3NF', 'BCNF'],
    correctOptionIndex: 3,
    solution:
      'Boyce-Codd Normal Form (BCNF) is a stronger version of 3NF requiring that for every non-trivial functional dependency X -> Y, X must be a superkey of the relation.',
    marks: 1,
    year: '2023',
    uses: 2790,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_os_deadlock_pyq',
    title: '(PYQ) Explain Coffman’s four necessary conditions for a deadlock and how Banker’s algorithm avoids it.',
    type: 'PYQ',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 5',
    subject: 'Operating Systems',
    chapter: 'Deadlocks',
    difficulty: 'Hard',
    options: [],
    correctOptionIndex: -1,
    solution:
      'Coffman’s 4 Necessary Conditions:\n1. Mutual Exclusion: At least one resource is non-shareable.\n2. Hold and Wait: A process holds at least one resource while waiting for additional ones.\n3. No Preemption: Resources cannot be forcibly taken away.\n4. Circular Wait: A closed chain of processes each waiting for a resource held by the next.\n\nBanker’s Algorithm checks before granting a request whether the resulting system state remains "Safe" (i.e., there exists a sequence in which all processes can finish using Available + Allocation matrices).',
    marks: 10,
    year: '2024',
    uses: 2410,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'q_ece_kmap_mcq',
    title: 'In a 4-variable Karnaugh Map (K-Map), grouping 4 adjacent 1s eliminates how many variables?',
    type: 'MCQ',
    branch: 'Electronics (ECE)',
    semester: 'Semester 3',
    subject: 'Digital Electronics',
    chapter: 'Boolean Minimization',
    difficulty: 'Easy',
    options: ['1 variable', '2 variables', '3 variables', '4 variables'],
    correctOptionIndex: 1,
    solution:
      'A group of 2^k adjacent cells in a K-Map eliminates k variables. For a quad (4 cells = 2^2), exactly 2 variables are eliminated from the resulting product term.',
    marks: 1,
    year: '2023',
    uses: 1860,
    status: 'Active',
    createdBy: 'system',
  },
];

export const SEED_PROJECTS: EngineeringProject[] = [
  {
    id: 'proj_college_mgmt',
    title: 'College Management System',
    category: 'Web Development',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 5',
    projectType: 'Web',
    description: 'A web-based system to manage students, courses, attendance, and exam results.',
    abstract:
      'The College Management System streamlines institutional administration by centralizing student enrollment, faculty course allocation, semester attendance tracking, and automated GPA result generation into a role-based web portal.',
    techStack: ['React', 'TypeScript', 'Node.js', 'REST API', 'SQL / Firestore'],
    codeLanguage: 'javascript',
    sourceCode: `// College Management System - Grade & Attendance Engine
class CollegePortal {
  constructor() {
    this.students = [
      { id: "CS201", name: "Rahul Sharma", attended: 46, total: 50, cgpa: 8.75 },
      { id: "CS202", name: "Priya Singh", attended: 39, total: 50, cgpa: 9.10 }
    ];
  }

  getEligibilityReport() {
    return this.students.map((s) => {
      const pct = ((s.attended / s.total) * 100).toFixed(1);
      return {
        ...s,
        attendancePct: pct + "%",
        eligible: Number(pct) >= 75 ? "Eligible" : "Shortage"
      };
    });
  }
}

const portal = new CollegePortal();
console.table(portal.getEligibilityReport());`,
    reportSummary:
      'Chapter 1: Introduction & Problem Statement | Chapter 2: System Architecture & ER Diagram | Chapter 3: Role-Based Access Control Module | Chapter 4: Testing & Deployment Results (99.2% uptime, 65% reduction in manual record processing time).',
    downloads: 5420,
    views: 11240,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_ai_chatbot',
    title: 'AI Chatbot',
    category: 'AI / Machine Learning',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 6',
    projectType: 'AI/ML',
    description: 'An intelligent campus chatbot using NLP intent classification for student support.',
    abstract:
      'Built to answer recurring university queries regarding exam timetables, hostel policies, scholarship deadlines, and syllabus references using TF-IDF vectorization and cosine similarity matching.',
    techStack: ['Python', 'NLTK', 'Scikit-Learn', 'FastAPI', 'React'],
    codeLanguage: 'python',
    sourceCode: `# Campus FAQ Intent Matcher (NLP Core)
import math

INTENTS = {
    "exam_schedule": ["exam", "date", "timetable", "semester", "schedule"],
    "attendance": ["attendance", "75%", "shortage", "classes", "bunk"],
    "library": ["book", "library", "issue", "return", "fine"]
}

RESPONSES = {
    "exam_schedule": "Semester exams begin on 15 Dec. Download the hall ticket from the portal.",
    "attendance": "Minimum 75% attendance is mandatory for semester exam eligibility.",
    "library": "Students can issue up to 4 textbooks for 14 days without late fees."
}

def reply(query: str) -> str:
    tokens = set(query.lower().split())
    best_intent, best_score = None, 0
    for intent, keywords in INTENTS.items():
        score = len(tokens.intersection(keywords))
        if score > best_score:
            best_intent, best_score = intent, score
    return RESPONSES.get(best_intent, "Please contact the academic helpdesk.")

print(reply("When is the semester exam timetable released?"))`,
    reportSummary:
      'Includes intent dataset preparation (1,200 labeled student queries), TF-IDF + Logistic Regression benchmark (94.6% F1-score), latency optimization (<45ms per query), and web widget integration.',
    downloads: 4860,
    views: 9820,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_weather_app',
    title: 'Weather Forecast App',
    category: 'Mobile App',
    branch: 'Information Technology (IT)',
    semester: 'Semester 4',
    projectType: 'Mobile',
    description: 'A cross-platform mobile app delivering real-time weather updates and 7-day forecasts.',
    abstract:
      'Provides hyper-local hourly forecasts, UV index, humidity, wind velocity, and severe weather alerts with offline caching for low-connectivity regions.',
    techStack: ['React Native', 'TypeScript', 'Open-Meteo API', 'AsyncStorage'],
    codeLanguage: 'javascript',
    sourceCode: `// Weather Forecast Fetcher & Advisory Formatter
async function formatForecast(city, tempC, humidity, windKmh) {
  const advisory =
    tempC > 36 ? "Heat Advisory: Stay hydrated" :
    humidity > 80 ? "High Humidity: Chance of rain" :
    "Pleasant conditions";

  return {
    city,
    temperature: tempC + "°C",
    humidity: humidity + "%",
    wind: windKmh + " km/h",
    advisory
  };
}

formatForecast("Bengaluru", 28, 62, 14).then(console.log);`,
    reportSummary:
      'Covers mobile UI ergonomics, REST API polling efficiency, local state persistence, and battery-aware background refresh intervals.',
    downloads: 3940,
    views: 8410,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_face_recognition',
    title: 'Face Recognition System',
    category: 'AI / Machine Learning',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 7',
    projectType: 'AI/ML',
    description: 'Detect and recognize student faces in real time for automated attendance using OpenCV.',
    abstract:
      'Uses Haar Cascade / HOG face detection paired with 128-dimensional facial embeddings to log classroom attendance accurately within 2 seconds per frame while preventing duplicate entries.',
    techStack: ['Python', 'OpenCV', 'dlib', 'NumPy', 'CSV/SQLite'],
    codeLanguage: 'python',
    sourceCode: `# Face Embedding Distance Comparison (Attendance Matcher)
import math

def euclidean_distance(vec_a, vec_b):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(vec_a, vec_b)))

def match_student(captured_embedding, database, threshold=0.6):
    best_name, min_dist = "Unknown", float("inf")
    for name, ref_vec in database.items():
        dist = euclidean_distance(captured_embedding, ref_vec)
        if dist < min_dist:
            best_name, min_dist = name, dist
    return best_name if min_dist <= threshold else "Unknown"

db = {"Rahul": [0.12, 0.45, 0.31], "Priya": [0.85, 0.14, 0.62]}
print("Recognized:", match_student([0.14, 0.43, 0.29], db))`,
    reportSummary:
      'Evaluated across 450 test frames under varying illumination achieving 96.4% precision with <1.8% false acceptance rate.',
    downloads: 4320,
    views: 9120,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_smart_home_iot',
    title: 'Smart Home Automation',
    category: 'IoT & Embedded',
    branch: 'Electronics (ECE)',
    semester: 'Semester 6',
    projectType: 'IoT',
    description: 'Control home appliances remotely using ESP32 microcontroller, MQTT, and a web dashboard.',
    abstract:
      'An energy-conscious IoT node built around ESP32 and 4-channel relay modules with real-time current sensing, automated schedules, and encrypted MQTT telemetry.',
    techStack: ['ESP32', 'C++ (Arduino)', 'MQTT', 'Relay Module', 'React Dashboard'],
    codeLanguage: 'cpp',
    sourceCode: `// ESP32 Smart Home Relay Controller (C++)
#include <iostream>
using namespace std;

struct RelayChannel {
  int pin;
  string appliance;
  bool state;
};

int main() {
  RelayChannel channels[3] = {
    {12, "Study Lamp", true},
    {13, "Ceiling Fan", true},
    {14, "AC Unit", false}
  };
  for (int i = 0; i < 3; i++) {
    cout << channels[i].appliance << " (GPIO " << channels[i].pin
         << "): " << (channels[i].state ? "ON" : "OFF") << endl;
  }
  return 0;
}`,
    reportSummary:
      'Full PCB schematic, bill of materials (under ₹1,800), power consumption logs showing 18% reduction in standby waste.',
    downloads: 3680,
    views: 7650,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_student_perf_analysis',
    title: 'Student Performance Analysis',
    category: 'Data Science',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 6',
    projectType: 'Data',
    description: 'Analyze and visualize semester academic trends and predict at-risk subjects using Python.',
    abstract:
      'Processes multi-semester internal marks, lab scores, and attendance records using Pandas and regression models to highlight subjects needing early intervention.',
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Scikit-Learn', 'Jupyter'],
    codeLanguage: 'python',
    sourceCode: `# Student Subject Risk Analyzer
records = [
    {"subject": "DSA", "internal": 26, "attendance": 88},
    {"subject": "OS", "internal": 15, "attendance": 68},
    {"subject": "DBMS", "internal": 24, "attendance": 82}
]

for r in records:
    risk = "HIGH RISK" if (r["internal"] < 18 or r["attendance"] < 75) else "ON TRACK"
    print(f"{r['subject']}: Internal={r['internal']}/30, Att={r['attendance']}% -> {risk}")`,
    reportSummary:
      'Includes Exploratory Data Analysis (EDA), correlation heatmaps between attendance and SGPA (r = 0.74), and dashboard export.',
    downloads: 3420,
    views: 7190,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_digital_library',
    title: 'Digital Library',
    category: 'Web Development',
    branch: 'Information Technology (IT)',
    semester: 'Semester 4',
    projectType: 'Web',
    description: 'An online academic library to search, preview, and organize B.Tech books and lecture notes.',
    abstract:
      'Full-text searchable repository supporting branch/semester categorization, bookmarking, borrowing queues, and admin inventory management.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Firestore', 'Tailwind CSS'],
    codeLanguage: 'javascript',
    sourceCode: `// Digital Library Search & Filter Module
const books = [
  { title: "Introduction to Algorithms", branch: "CSE", sem: 3 },
  { title: "Operating System Concepts", branch: "CSE", sem: 5 },
  { title: "Digital Design", branch: "ECE", sem: 3 }
];

function searchBooks(query, branch = "ALL") {
  return books.filter(b =>
    (branch === "ALL" || b.branch === branch) &&
    b.title.toLowerCase().includes(query.toLowerCase())
  );
}

console.log(searchBooks("algorithm", "CSE"));`,
    reportSummary:
      'Complete SRS document, database normalization design, and usability study conducted with 60 undergraduate engineering students.',
    downloads: 4210,
    views: 8340,
    status: 'Active',
    createdBy: 'system',
  },
  {
    id: 'proj_helical_gear_cad',
    title: 'Design of Helical Gear',
    category: 'Engineering Projects',
    branch: 'Mechanical (ME)',
    semester: 'Semester 7',
    projectType: 'Engineering',
    description: 'A CAD-based mechanical design and Lewis bending stress analysis project with complete report.',
    abstract:
      'Parametric 3D modeling and structural stress analysis of a 20° involute helical gear pair transmitting 15 kW at 1,440 RPM, verified against AGMA standards.',
    techStack: ['SolidWorks', 'ANSYS FEA', 'MATLAB', 'AGMA Standards'],
    codeLanguage: 'python',
    sourceCode: `# Helical Gear Lewis Bending & Pitch Diameter Calculator
import math

def helical_gear_calc(module_n=4.0, teeth=24, helix_deg=20.0, power_kw=15.0, rpm=1440):
    beta = math.radians(helix_deg)
    transverse_module = module_n / math.cos(beta)
    pitch_diameter = transverse_module * teeth
    pitch_velocity = (math.pi * pitch_diameter * rpm) / 60000.0
    tangential_load = (power_kw * 1000.0) / pitch_velocity
    print(f"Pitch Diameter: {pitch_diameter:.2f} mm")
    print(f"Pitch Line Velocity: {pitch_velocity:.2f} m/s")
    print(f"Tangential Load (Ft): {tangential_load:.2f} N")

helical_gear_calc()`,
    reportSummary:
      'Contains material selection (40Ni2Cr1Mo28 steel), virtual number of teeth calculation, dynamic load verification, and Von Mises stress plots.',
    downloads: 2890,
    views: 6420,
    status: 'Active',
    createdBy: 'system',
  },
];

export const SEED_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann_sem1_schedule',
    title: 'B.Tech 1st Semester Exam Schedule Released',
    content:
      'The official end-semester examination timetable for B.Tech 1st Semester (All Branches) is now available. Download the syllabus and start revising with our Exam Preparation roadmap.',
    category: 'Exam & Result',
    priority: 'High',
    status: 'Published',
    pinned: true,
    publishedDate: '27 Nov 2026',
    views: 8640,
    createdBy: 'system',
  },
  {
    id: 'ann_c_prog_unit3',
    title: 'C Programming Unit-3 Notes Uploaded',
    content:
      'Complete handwritten and typed PDF notes covering Functions, Recursion, Storage Classes, and Pointer Arithmetic have been added to Study Materials.',
    category: 'Academic',
    priority: 'Medium',
    status: 'Published',
    pinned: false,
    publishedDate: '26 Nov 2026',
    views: 5420,
    createdBy: 'system',
  },
  {
    id: 'ann_project_deadline',
    title: 'Mini Project Submission Last Date Extended',
    content:
      'The final submission window for Semester 5 & 7 engineering project reports and source code demonstrations has been extended by one week.',
    category: 'Academic',
    priority: 'High',
    status: 'Published',
    pinned: true,
    publishedDate: '25 Nov 2026',
    views: 4980,
    createdBy: 'system',
  },
  {
    id: 'ann_techverse_2026',
    title: 'Annual Technical Fest – TechVerse 2026 Registrations Open',
    content:
      'Register your team for the 24-hour Coding Hackathon, Robotics Arena, and CAD Modeling Challenge.',
    category: 'Events',
    priority: 'Medium',
    status: 'Published',
    pinned: false,
    publishedDate: '24 Nov 2026',
    views: 3860,
    createdBy: 'system',
  },
];

export const SEED_TOOL_CONFIGS: ToolConfig[] = [
  {
    id: 'tool_cgpa',
    toolKey: 'cgpa',
    name: 'CGPA Calculator',
    category: 'Calculators',
    description: 'Calculate your CGPA instantly across all semesters.',
    status: 'Active',
    totalUses: 34120,
  },
  {
    id: 'tool_sgpa',
    toolKey: 'sgpa',
    name: 'SGPA Calculator',
    category: 'Calculators',
    description: 'Find your semester SGPA easily using subject credits and grades.',
    status: 'Active',
    totalUses: 37420,
  },
  {
    id: 'tool_percentage',
    toolKey: 'percentage',
    name: 'Percentage Calculator',
    category: 'Calculators',
    description: 'Convert single/multiple subject marks or CGPA to percentage.',
    status: 'Active',
    totalUses: 33560,
  },
  {
    id: 'tool_attendance',
    toolKey: 'attendance',
    name: 'Attendance Calculator',
    category: 'Academic Tools',
    description: 'Track and calculate your class attendance eligibility.',
    status: 'Active',
    totalUses: 28910,
  },
  {
    id: 'tool_study_planner',
    toolKey: 'study-planner',
    name: 'Study Planner',
    category: 'Productivity Tools',
    description: 'Create your daily study schedule, tasks, and semester goals.',
    status: 'Active',
    totalUses: 26780,
  },
  {
    id: 'tool_exam_prep',
    toolKey: 'exam-prep',
    name: 'Exam Preparation',
    category: 'Academic Tools',
    description: 'Plan, track, and revise for semester and competitive exams.',
    status: 'Active',
    totalUses: 24360,
  },
  {
    id: 'tool_code_playground',
    toolKey: 'code-playground',
    name: 'Code Playground',
    category: 'Coding Tools',
    description: 'Write, run, and test your code online in multiple languages.',
    status: 'Active',
    totalUses: 35920,
  },
  {
    id: 'tool_unit_converter',
    toolKey: 'unit-converter',
    name: 'Unit Converter',
    category: 'Converters',
    description: 'Convert engineering units (length, weight, time, data, temperature).',
    status: 'Active',
    totalUses: 27630,
  },
];

export const SEED_SITE_PAGES: SitePage[] = [
  {
    id: 'page_about',
    title: 'About StudentSolve',
    pageType: 'Static Page',
    slug: '/about-us',
    status: 'Published',
    views: 8940,
    createdBy: 'system',
    content:
      'StudentSolve is an open, student-friendly B.Tech learning platform designed to bring semester-wise notes, previous year question papers, interactive calculators, a multi-language code playground, and engineering project source code into one distraction-free workspace.',
  },
  {
    id: 'page_contact',
    title: 'Contact & Support',
    pageType: 'Static Page',
    slug: '/contact-us',
    status: 'Published',
    views: 6320,
    createdBy: 'system',
    content:
      'Have a note request, syllabus update, or bug report? Sign in to StudentSolve and submit your query directly using the Feedback form from your Profile or footer. Our academic content team reviews every submission.',
  },
  {
    id: 'page_privacy',
    title: 'Privacy Policy',
    pageType: 'Legal Page',
    slug: '/privacy-policy',
    status: 'Published',
    views: 3480,
    createdBy: 'system',
    content:
      'StudentSolve uses Firebase Authentication (Google Sign-In) strictly to personalize your study plans, saved CGPA records, and feedback history. Your personal profile email is isolated and never shared with other students.',
  },
  {
    id: 'page_terms',
    title: 'Terms & Conditions',
    pageType: 'Legal Page',
    slug: '/terms',
    status: 'Published',
    views: 3120,
    createdBy: 'system',
    content:
      'All study notes, solved questions, and project templates hosted on StudentSolve are intended for educational reference and exam preparation. Students are encouraged to understand concepts deeply and cite references properly in project submissions.',
  },
  {
    id: 'page_how_to_use',
    title: 'How to Use StudentSolve',
    pageType: 'Guide Page',
    slug: '/how-to-use',
    status: 'Published',
    views: 5860,
    createdBy: 'system',
    content:
      '1. Browse Study Materials by selecting your Semester and Branch.\n2. Practice MCQs and Previous Year Questions in the Question Bank with instant solution verification.\n3. Use Student Tools to calculate CGPA/SGPA, check 75% attendance eligibility, organize daily Study Planner tasks, and test code snippets.\n4. Explore Engineering Projects with full abstracts, reports, and downloadable source code.',
  },
];

export const DEFAULT_STUDY_TASKS: StudyPlanTask[] = [
  {
    id: 'local_task_1',
    userId: 'guest',
    subject: 'Mathematics',
    taskTitle: 'Matrices – Unit 1 (Concepts + Qs)',
    durationHours: 1.5,
    semester: 'Semester 1',
    dueDate: '2026-11-27',
    completed: false,
    goalTag: 'Complete Syllabus',
  },
  {
    id: 'local_task_2',
    userId: 'guest',
    subject: 'C Programming',
    taskTitle: 'Decision Control Statements',
    durationHours: 1.5,
    semester: 'Semester 1',
    dueDate: '2026-11-27',
    completed: true,
    goalTag: 'Complete Syllabus',
  },
  {
    id: 'local_task_3',
    userId: 'guest',
    subject: 'Engineering Drawing',
    taskTitle: 'Projection of Solids – Revision',
    durationHours: 1,
    semester: 'Semester 1',
    dueDate: '2026-11-27',
    completed: true,
    goalTag: 'Prepare for Exams',
  },
  {
    id: 'local_task_4',
    userId: 'guest',
    subject: 'Data Structures',
    taskTitle: 'Linked List Insertion & Reversal Practice',
    durationHours: 1,
    semester: 'Semester 3',
    dueDate: '2026-11-27',
    completed: false,
    goalTag: 'Improve CGPA',
  },
  {
    id: 'local_task_5',
    userId: 'guest',
    subject: 'C Programming',
    taskTitle: 'Practice Questions (Unit 3)',
    durationHours: 1,
    semester: 'Semester 1',
    dueDate: '2026-11-27',
    completed: true,
    goalTag: 'Improve CGPA',
  },
];

export const SEED_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log_1',
    actorId: 'system',
    actorName: 'Admin',
    action: 'Study material published',
    target: 'Data Structures – Complete Notes',
    category: 'Material',
    timeLabel: '15 minutes ago',
  },
  {
    id: 'log_2',
    actorId: 'system',
    actorName: 'Admin',
    action: 'Question added to bank',
    target: 'Linked List Time Complexity (MCQ)',
    category: 'Question',
    timeLabel: '27 minutes ago',
  },
  {
    id: 'log_3',
    actorId: 'system',
    actorName: 'Admin',
    action: 'Announcement pinned',
    target: 'B.Tech 1st Semester Exam Schedule Released',
    category: 'Announcement',
    timeLabel: '1 hour ago',
  },
  {
    id: 'log_4',
    actorId: 'system',
    actorName: 'Admin',
    action: 'Project published',
    target: 'College Management System (Web)',
    category: 'Project',
    timeLabel: '2 hours ago',
  },
];
