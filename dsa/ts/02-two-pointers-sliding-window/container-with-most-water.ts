/**
 * W02D4 · #11 Container With Most Water · Medium · Two Pointers / Sliding Window
 * https://leetcode.com/problems/container-with-most-water/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/container-with-most-water.ts   (yoki: npm run lc container-with-most-water)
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

export function maxArea(height: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
test("example 2", () => maxArea([1, 1]), 1);
