/**
 * W03D5 · #704 Binary Search · Easy · Stack / Binary Search
 * https://leetcode.com/problems/binary-search/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/binary-search.ts   (yoki: npm run lc binary-search)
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

export function search(nums: number[], target: number): number {
  // TODO
  return -1;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => search([-1, 0, 3, 5, 9, 12], 9), 4);
test("example 2", () => search([-1, 0, 3, 5, 9, 12], 2), -1);
test("single", () => search([5], 5), 0);
