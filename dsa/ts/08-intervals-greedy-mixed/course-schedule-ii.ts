/**
 * W08D7 · #210 Course Schedule II · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/course-schedule-ii/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/course-schedule-ii.ts   (yoki: npm run lc course-schedule-ii)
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

export function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  // TODO (Kahn algoritmi)
  return [];
}

// Test yordamchisi: tartib to'g'rimi?
function isValidOrder(n: number, pre: number[][], order: number[]): boolean {
  if (order.length !== n) return false;
  const pos = new Map(order.map((c, i) => [c, i]));
  return pre.every(([a, b]) => pos.has(a) && pos.has(b) && pos.get(b)! < pos.get(a)!);
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => findOrder(2, [[1, 0]]), [0, 1]);
test("example 2", () => isValidOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]], findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]])), true);
test("cycle", () => findOrder(2, [[1, 0], [0, 1]]), []);
