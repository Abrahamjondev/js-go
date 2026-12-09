/**
 * W06D6 · #994 Rotting Oranges · Medium · Heap / Graphs
 * https://leetcode.com/problems/rotting-oranges/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/rotting-oranges.ts   (yoki: npm run lc rotting-oranges)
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

export function orangesRotting(grid: number[][]): number {
  // TODO (multi-source BFS)
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4);
test("example 2", () => orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1);
test("example 3", () => orangesRotting([[0, 2]]), 0);
