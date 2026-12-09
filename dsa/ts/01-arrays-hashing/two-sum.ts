/**
 * W01D1 · #1 Two Sum · Easy · Arrays & Hashing
 * https://leetcode.com/problems/two-sum/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/two-sum.ts   (yoki: npm run lc two-sum)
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

export function twoSum(nums: number[], target: number): number[] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => twoSum([2, 7, 11, 15], 9), [0, 1], { unordered: true });
test("example 2", () => twoSum([3, 2, 4], 6), [1, 2], { unordered: true });
test("example 3", () => twoSum([3, 3], 6), [0, 1], { unordered: true });
