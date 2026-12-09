/**
 * W05D6 · #98 Validate Binary Search Tree · Medium · Trees
 * https://leetcode.com/problems/validate-binary-search-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/validate-binary-search-tree.ts   (yoki: npm run lc validate-binary-search-tree)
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

export function isValidBST(root: TreeNode | null): boolean {
  // TODO (min/max chegaralar)
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => isValidBST(fromLevel([2, 1, 3])), true);
test("example 2", () => isValidBST(fromLevel([5, 1, 4, null, null, 3, 6])), false);
test("trap", () => isValidBST(fromLevel([5, 4, 6, null, null, 3, 7])), false);
