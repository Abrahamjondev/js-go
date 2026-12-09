/**
 * W05D5 · #102 Binary Tree Level Order Traversal · Medium · Trees
 * https://leetcode.com/problems/binary-tree-level-order-traversal/
 *
 * Ishga tushirish:  node dsa/05-trees/binary-tree-level-order-traversal.ts   (yoki: npm run lc binary-tree-level-order-traversal)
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

export function levelOrder(root: TreeNode | null): number[][] {
  // TODO (BFS + queue)
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => levelOrder(fromLevel([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]);
test("example 2", () => levelOrder(fromLevel([1])), [[1]]);
test("empty", () => levelOrder(fromLevel([])), []);
