/**
 * W03D7 · #153 Find Minimum in Rotated Sorted Array · Medium · Stack / Binary Search
 * https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/find-minimum-in-rotated-sorted-array.ts   (yoki: npm run lc find-minimum-in-rotated-sorted-array)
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

// O(log n)
export function findMin(nums: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => findMin([3, 4, 5, 1, 2]), 1);
test("example 2", () => findMin([4, 5, 6, 7, 0, 1, 2]), 0);
test("example 3", () => findMin([11, 13, 15, 17]), 11);
