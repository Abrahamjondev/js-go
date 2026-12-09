# LeetCode — 56 masala × 2 til (avval TS, keyin Go)

```bash
npm run lc two-sum      # dsa/ts/...   (Node .ts'ni to'g'ridan-to'g'ri ishga tushiradi)
npm run lcgo two-sum    # dsa/go/.../two-sum/   (go test -v)
npm run status          # ikkala tilda nechtasi yashil
```
Go fayllari LeetCode formatida (`func twoSum`, `Constructor()`, `*ListNode`), shuning uchun yechimni LeetCode'ga ko'chirib Submit qila olasiz.

## Pattern signallari (qaysi belgidan qaysi pattern)
| Signal masalada | Pattern | Shablon g'oyasi |
|---|---|---|
| "takror bormi", "juftlikni top", "guruhla", O(n) talab | **Hash map / set** | ko'rganlarni map'ga yozib bor |
| Saralangan massiv, juftlik/uchlik, palindrom | **Two pointers** | `l=0, r=n-1`, shartga qarab siljit |
| "eng uzun/qisqa **ketma-ket** subarray/substring" | **Sliding window** | `r` kengaytiradi, shart buzilsa `l` qisqartiradi |
| Qavslar, "keyingi kattaroq", undo | **Stack / monotonic stack** | stack'da hali javob topilmaganlar |
| Saralangan + O(log n), "minimal maksimum" | **Binary search** | `lo, hi`, invariantni yozib qo'ying |
| Linked list: o'rta, sikl, n-chi oxiridan | **Fast/slow pointers** | slow +1, fast +2 |
| Daraxt: chuqurlik, yo'l, yig'indi | **DFS (rekursiya)** | "bolalardan nima kerak?" |
| Daraxt: daraja bo'yicha, eng qisqa yo'l | **BFS (queue)** | `for len(q) > 0 { size := len(q) ... }` |
| "Top K", "K-chi eng katta", oqim | **Heap** | size-K min-heap |
| Grid, orollar, bog'lanish | **Graph DFS/BFS** | visited + 4 yo'nalish |
| Bog'liqliklar, "tartib bormi" | **Topological sort** | in-degree + queue (Kahn) |
| "Barcha kombinatsiya/permutatsiya" | **Backtracking** | tanla → rekursiya → bekor qil |
| "Necha usul", "min/max narx", optimal sub-tuzilma | **DP** | holat → o'tish → boshlang'ich qiymat |
| Oraliqlar ustma-ust | **Intervals** | boshi bo'yicha saralash, birlashtirish |
| Prefiks bo'yicha qidiruv | **Trie** | 26 ta bola + `end` |

## Ro'yxat
| Hafta | Papka | Masalalar |
|---|---|---|
| W1 | `01-arrays-hashing` | Two Sum · Group Anagrams · Top K Frequent · Product Except Self · Longest Consecutive · Majority Element · Contains Duplicate |
| W2 | `02-two-pointers-sliding-window` | Valid Palindrome · Two Sum II · 3Sum · Container With Most Water · Best Time Buy/Sell · Longest Substring · Char Replacement |
| W3 | `03-stack-binary-search` | Valid Parentheses · Min Stack · Daily Temperatures · Eval RPN · Binary Search · Search Rotated · Find Min Rotated |
| W4 | `04-linked-list` | Reverse List · Merge Two Lists · List Cycle · Reorder List · Remove Nth · Add Two Numbers · **LRU Cache** |
| W5 | `05-trees` | Invert · Max Depth · Diameter · Same Tree · Level Order · Validate BST · LCA of BST |
| W6 | `06-heap-graphs` | Kth Largest Stream · Last Stone · K Closest · Number of Islands · Clone Graph · Rotting Oranges · Course Schedule |
| W7 | `07-backtracking-dp` | Subsets · Combination Sum · Permutations · Climbing Stairs · House Robber · Coin Change · LIS |
| W8 | `08-intervals-greedy-mixed` | Merge Intervals · Insert Interval · Max Subarray · Jump Game · Trie · LCS · Course Schedule II |

**Yordamchilar:** TS → `ts/_lib/` (`ListNode`, `TreeNode`, `GraphNode`) · Go → `go/ds/` (`ds.List(1,2,3)`, `ds.Tree(3,9,20,ds.Null,...)`, `ds.Graph`).

**Qo'shimcha (vaqt qolsa):** `~/Desktop/maang/dsa/` dagi ~250 masalalik reja. 8 haftadan keyin shu yerdan davom etasiz.
