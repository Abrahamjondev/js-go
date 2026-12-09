/**
 * W01D6 · #169 Majority Element · Easy · Arrays & Hashing
 * https://leetcode.com/problems/majority-element/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/majority-element.ts   (yoki: npm run lc majority-element)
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

// Follow-up: O(1) xotira (Boyer-Moore voting)
export function majorityElement(nums: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => majorityElement([3, 2, 3]), 3);
test("example 2", () => majorityElement([2, 2, 1, 1, 1, 2, 2]), 2);
