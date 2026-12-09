/**
 * W05D3 · #543 Diameter of Binary Tree · Easy · Trees
 * https://leetcode.com/problems/diameter-of-binary-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/diameter-of-binary-tree.ts   (yoki: npm run lc diameter-of-binary-tree)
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

export function diameterOfBinaryTree(root: TreeNode | null): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => diameterOfBinaryTree(fromLevel([1, 2, 3, 4, 5])), 3);
test("example 2", () => diameterOfBinaryTree(fromLevel([1, 2])), 1);
