/**
 * W05D2 · #104 Maximum Depth of Binary Tree · Easy · Trees
 * https://leetcode.com/problems/maximum-depth-of-binary-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/maximum-depth-of-binary-tree.ts   (yoki: npm run lc maximum-depth-of-binary-tree)
 *
 * 1) Savolni o'qing, edge case'larni yozing
 * 2) Brute force + Big-O ni og'zaki ayting
 * 3) Optimal g'oya → keyin kod
 * 4) Testlar o'tgach LeetCode'ga Submit qiling
 *
 * Time:   O(?)
 * Space:  O(?)
 * Signal (pattern qaysi belgidan bilinadi?):
 * Xato/o'rganganim:
 */
import { test } from "../_lib/test.ts";
import { TreeNode, fromLevel } from "../_lib/tree.ts";

// DFS (rekursiv) va BFS (iterativ) — ikkalasini yozing
export function maxDepth(root: TreeNode | null): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => maxDepth(fromLevel([3, 9, 20, null, null, 15, 7])), 3);
test("example 2", () => maxDepth(fromLevel([1, null, 2])), 2);
test("empty", () => maxDepth(fromLevel([])), 0);
