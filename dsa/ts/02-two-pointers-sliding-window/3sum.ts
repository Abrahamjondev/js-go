/**
 * W02D3 · #15 3Sum · Medium · Two Pointers / Sliding Window
 * https://leetcode.com/problems/3sum/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/3sum.ts   (yoki: npm run lc 3sum)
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

export function threeSum(nums: number[]): number[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]], { unordered: true });
test("no triplet", () => threeSum([0, 1, 1]), [], { unordered: true });
test("zeros", () => threeSum([0, 0, 0]), [[0, 0, 0]], { unordered: true });
