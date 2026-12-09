/**
 * W06D3 · #973 K Closest Points to Origin · Medium · Heap / Graphs
 * https://leetcode.com/problems/k-closest-points-to-origin/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/k-closest-points-to-origin.ts   (yoki: npm run lc k-closest-points-to-origin)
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

export function kClosest(points: number[][], k: number): number[][] {
  // TODO (size-k max-heap yoki quickselect)
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => kClosest([[1, 3], [-2, 2]], 1), [[-2, 2]], { unordered: true });
test("example 2", () => kClosest([[3, 3], [5, -1], [-2, 4]], 2), [[3, 3], [-2, 4]], { unordered: true });
