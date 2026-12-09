/**
 * W08D1 · #56 Merge Intervals · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/merge-intervals/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/merge-intervals.ts   (yoki: npm run lc merge-intervals)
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

export function merge(intervals: number[][]): number[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
test("example 2", () => merge([[1, 4], [4, 5]]), [[1, 5]]);
test("unsorted", () => merge([[4, 7], [1, 4]]), [[1, 7]]);
