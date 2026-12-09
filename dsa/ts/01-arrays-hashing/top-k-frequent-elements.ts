/**
 * W01D3 · #347 Top K Frequent Elements · Medium · Arrays & Hashing
 * https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/top-k-frequent-elements.ts   (yoki: npm run lc top-k-frequent-elements)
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

export function topKFrequent(nums: number[], k: number): number[] {
  // TODO  (follow-up: O(n log n) dan yaxshiroq — bucket sort)
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => topKFrequent([1, 1, 1, 2, 2, 3], 2), [1, 2], { unordered: true });
test("example 2", () => topKFrequent([1], 1), [1], { unordered: true });
