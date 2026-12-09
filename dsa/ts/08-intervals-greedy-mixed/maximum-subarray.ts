/**
 * W08D3 · #53 Maximum Subarray · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/maximum-subarray/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/maximum-subarray.ts   (yoki: npm run lc maximum-subarray)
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

export function maxSubArray(nums: number[]): number {
  // TODO (Kadane)
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
test("example 2", () => maxSubArray([1]), 1);
test("example 3", () => maxSubArray([5, 4, -1, 7, 8]), 23);
