# DSA — har kuni 1 ta, jami 56 ta (TypeScript)

Har bir fayl ichida LeetCode havolasi, stub funksiya va testlar bor. Testlar boshida qizil bo'ladi, siz yechganingizda yashilga o'tadi.

```bash
npm run lc two-sum          # bitta masala (nomning bir qismi yetarli: npm run lc lru)
npm run lc:all              # umumiy holat: 12/56 ...
node dsa/01-arrays-hashing/two-sum.ts   # to'g'ridan-to'g'ri (Node 23.6+)
```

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

Mavzular backend intervyularda ko'p chiqadiganlari bo'yicha tanlangan. LRU Cache, Trie va Course Schedule (dependency graph) ayniqsa muhim.

## Qoida
- Easy ≤ 20 daq, Medium ≤ 35 daq. Oshsa, hint oling
- Yechgandan keyin fayl tepasiga **Time / Space / Signal** yozing
- Hint bilan yechilgan → 3 kundan keyin qayta yeching (`PROGRESS.md` → Takror sanasi)
- `_lib/` da `ListNode`, `TreeNode`, `GraphNode` yordamchilari bor
