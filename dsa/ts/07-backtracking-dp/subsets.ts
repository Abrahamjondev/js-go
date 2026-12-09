/**
 * W07D1 · #78 Subsets · Medium · Backtracking / 1D DP
 * https://leetcode.com/problems/subsets/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/subsets.ts   (yoki: npm run lc subsets)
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

export function subsets(nums: number[]): number[][] {
  // TODO (backtracking shablon)
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => subsets([1, 2, 3]), [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]], { unordered: true });
test("example 2", () => subsets([0]), [[], [0]], { unordered: true });
