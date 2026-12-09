/**
 * W07D7 · #300 Longest Increasing Subsequence · Medium · Backtracking / 1D DP
 * https://leetcode.com/problems/longest-increasing-subsequence/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/longest-increasing-subsequence.ts   (yoki: npm run lc longest-increasing-subsequence)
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

// O(n^2) DP, follow-up: O(n log n)
export function lengthOfLIS(nums: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), 4);
test("example 2", () => lengthOfLIS([0, 1, 0, 3, 2, 3]), 4);
test("example 3", () => lengthOfLIS([7, 7, 7, 7, 7, 7, 7]), 1);
