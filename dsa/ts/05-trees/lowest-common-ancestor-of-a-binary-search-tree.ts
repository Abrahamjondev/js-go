/**
 * W05D7 · #235 Lowest Common Ancestor of a BST · Medium · Trees
 * https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
 *
 * Ishga tushirish:  node dsa/05-trees/lowest-common-ancestor-of-a-binary-search-tree.ts   (yoki: npm run lc lowest-common-ancestor-of-a-binary-search-tree)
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
import { TreeNode, fromLevel, find } from "../_lib/tree.ts";

export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
  // TODO (BST xossasidan foydalaning)
  return null;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const r = fromLevel([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
    return lowestCommonAncestor(r, find(r, 2)!, find(r, 8)!)?.val;
  })(), 6);
test("example 2", () => (() => {
    const r = fromLevel([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
    return lowestCommonAncestor(r, find(r, 2)!, find(r, 4)!)?.val;
  })(), 2);
