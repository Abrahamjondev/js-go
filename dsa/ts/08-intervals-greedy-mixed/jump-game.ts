/**
 * W08D4 · #55 Jump Game · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/jump-game/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/jump-game.ts   (yoki: npm run lc jump-game)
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

export function canJump(nums: number[]): boolean {
  // TODO (greedy)
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => canJump([2, 3, 1, 1, 4]), true);
test("example 2", () => canJump([3, 2, 1, 0, 4]), false);
