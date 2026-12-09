/**
 * W05D1 · #226 Invert Binary Tree · Easy · Trees
 * https://leetcode.com/problems/invert-binary-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/invert-binary-tree.ts   (yoki: npm run lc invert-binary-tree)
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
import { TreeNode, fromLevel, toLevel } from "../_lib/tree.ts";

export function invertTree(root: TreeNode | null): TreeNode | null {
  // TODO
  return root;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => toLevel(invertTree(fromLevel([4, 2, 7, 1, 3, 6, 9]))), [4, 7, 2, 9, 6, 3, 1]);
test("example 2", () => toLevel(invertTree(fromLevel([2, 1, 3]))), [2, 3, 1]);
test("empty", () => toLevel(invertTree(fromLevel([]))), []);
