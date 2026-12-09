/**
 * W01D5 · #128 Longest Consecutive Sequence · Medium · Arrays & Hashing
 * https://leetcode.com/problems/longest-consecutive-sequence/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/longest-consecutive-sequence.ts   (yoki: npm run lc longest-consecutive-sequence)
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

// Shart: O(n) vaqt
export function longestConsecutive(nums: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
test("example 2", () => longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
test("empty", () => longestConsecutive([]), 0);
