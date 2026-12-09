/**
 * W07D6 · #322 Coin Change · Medium · Backtracking / 1D DP
 * https://leetcode.com/problems/coin-change/
 *
 * Ishga tushirish:  node dsa/07-backtracking-dp/coin-change.ts   (yoki: npm run lc coin-change)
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

export function coinChange(coins: number[], amount: number): number {
  // TODO (bottom-up DP)
  return -1;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => coinChange([1, 2, 5], 11), 3);
test("example 2", () => coinChange([2], 3), -1);
test("example 3", () => coinChange([1], 0), 0);
