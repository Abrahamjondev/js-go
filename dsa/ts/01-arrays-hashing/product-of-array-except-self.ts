/**
 * W01D4 · #238 Product of Array Except Self · Medium · Arrays & Hashing
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/product-of-array-except-self.ts   (yoki: npm run lc product-of-array-except-self)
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

// Shart: bo'lish (/) ishlatmang, O(n) vaqt
export function productExceptSelf(nums: number[]): number[] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
test("with zero", () => productExceptSelf([-1, 1, 0, -3, 3]).map((x) => x + 0), [0, 0, 9, 0, 0]);
