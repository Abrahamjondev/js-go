/**
 * W07D2 · #39 Combination Sum · Medium · Backtracking / 1D DP
 * https://leetcode.com/problems/combination-sum/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/combination-sum.ts   (yoki: npm run lc combination-sum)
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

export function combinationSum(candidates: number[], target: number): number[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => combinationSum([2, 3, 6, 7], 7), [[2, 2, 3], [7]], { unordered: true });
test("example 2", () => combinationSum([2, 3, 5], 8), [[2, 2, 2, 2], [2, 3, 3], [3, 5]], { unordered: true });
test("none", () => combinationSum([2], 1), [], { unordered: true });
