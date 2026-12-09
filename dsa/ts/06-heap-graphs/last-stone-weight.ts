/**
 * W06D2 · #1046 Last Stone Weight · Easy · Heap / Graphs
 * https://leetcode.com/problems/last-stone-weight/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/last-stone-weight.ts   (yoki: npm run lc last-stone-weight)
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

export function lastStoneWeight(stones: number[]): number {
  // TODO (max-heap)
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => lastStoneWeight([2, 7, 4, 1, 8, 1]), 1);
test("example 2", () => lastStoneWeight([1]), 1);
