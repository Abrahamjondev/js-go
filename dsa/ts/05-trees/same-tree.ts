/**
 * W05D4 · #100 Same Tree · Easy · Trees
 * https://leetcode.com/problems/same-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/same-tree.ts   (yoki: npm run lc same-tree)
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

export function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  // TODO
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => isSameTree(fromLevel([1, 2, 3]), fromLevel([1, 2, 3])), true);
test("example 2", () => isSameTree(fromLevel([1, 2]), fromLevel([1, null, 2])), false);
test("example 3", () => isSameTree(fromLevel([1, 2, 1]), fromLevel([1, 1, 2])), false);
