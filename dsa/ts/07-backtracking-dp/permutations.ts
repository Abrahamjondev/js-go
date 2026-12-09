/**
 * W07D3 · #46 Permutations · Medium · Backtracking / 1D DP
 * https://leetcode.com/problems/permutations/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/permutations.ts   (yoki: npm run lc permutations)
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

export function permute(nums: number[]): number[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => permute([1, 2, 3]), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], { unordered: true });
test("example 2", () => permute([0, 1]), [[0, 1], [1, 0]], { unordered: true });
test("example 3", () => permute([1]), [[1]], { unordered: true });
