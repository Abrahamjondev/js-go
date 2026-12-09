/**
 * W03D6 · #33 Search in Rotated Sorted Array · Medium · Stack / Binary Search
 * https://leetcode.com/problems/search-in-rotated-sorted-array/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/search-in-rotated-sorted-array.ts   (yoki: npm run lc search-in-rotated-sorted-array)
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
export function search(nums: number[], target: number): number {
  // TODO
  return -1;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => search([4, 5, 6, 7, 0, 1, 2], 0), 4);
test("example 2", () => search([4, 5, 6, 7, 0, 1, 2], 3), -1);
test("example 3", () => search([1], 0), -1);
