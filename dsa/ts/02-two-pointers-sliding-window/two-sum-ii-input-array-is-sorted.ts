/**
 * W02D2 · #167 Two Sum II - Input Array Is Sorted · Medium · Two Pointers / Sliding Window
 * https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/two-sum-ii-input-array-is-sorted.ts   (yoki: npm run lc two-sum-ii-input-array-is-sorted)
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

// Javob 1-indeksli. O(1) qo'shimcha xotira
export function twoSum(numbers: number[], target: number): number[] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => twoSum([2, 7, 11, 15], 9), [1, 2]);
test("example 2", () => twoSum([2, 3, 4], 6), [1, 3]);
test("example 3", () => twoSum([-1, 0], -1), [1, 2]);
