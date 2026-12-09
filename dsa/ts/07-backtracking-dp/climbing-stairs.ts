/**
 * W07D4 · #70 Climbing Stairs · Easy · Backtracking / 1D DP
 * https://leetcode.com/problems/climbing-stairs/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/climbing-stairs.ts   (yoki: npm run lc climbing-stairs)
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

// Avval memo bilan, keyin O(1) xotira bilan
export function climbStairs(n: number): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => climbStairs(2), 2);
test("example 2", () => climbStairs(3), 3);
test("n=5", () => climbStairs(5), 8);
