/**
 * W08D6 · #1143 Longest Common Subsequence · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/longest-common-subsequence/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/longest-common-subsequence.ts   (yoki: npm run lc longest-common-subsequence)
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

export function longestCommonSubsequence(text1: string, text2: string): number {
  // TODO (2D DP)
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => longestCommonSubsequence("abcde", "ace"), 3);
test("example 2", () => longestCommonSubsequence("abc", "abc"), 3);
test("example 3", () => longestCommonSubsequence("abc", "def"), 0);
