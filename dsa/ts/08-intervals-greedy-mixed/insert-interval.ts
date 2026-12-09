/**
 * W08D2 · #57 Insert Interval · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/insert-interval/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/insert-interval.ts   (yoki: npm run lc insert-interval)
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

export function insert(intervals: number[][], newInterval: number[]): number[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => insert([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]]);
test("example 2", () => insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]]);
test("empty", () => insert([], [5, 7]), [[5, 7]]);
