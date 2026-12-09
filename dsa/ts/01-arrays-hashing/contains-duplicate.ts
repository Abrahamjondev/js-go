/**
 * W01D7 · #217 Contains Duplicate (takror — xotiradan) · Easy · Arrays & Hashing
 * https://leetcode.com/problems/contains-duplicate/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/contains-duplicate.ts   (yoki: npm run lc contains-duplicate)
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

export function containsDuplicate(nums: number[]): boolean {
  // TODO — 10 daqiqada xotiradan yozing
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => containsDuplicate([1, 2, 3, 1]), true);
test("example 2", () => containsDuplicate([1, 2, 3, 4]), false);
