/**
 * W03D3 · #739 Daily Temperatures · Medium · Stack / Binary Search
 * https://leetcode.com/problems/daily-temperatures/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/daily-temperatures.ts   (yoki: npm run lc daily-temperatures)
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

export function dailyTemperatures(temperatures: number[]): number[] {
  // TODO (monotonic stack)
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
test("example 2", () => dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0]);
test("example 3", () => dailyTemperatures([30, 60, 90]), [1, 1, 0]);
