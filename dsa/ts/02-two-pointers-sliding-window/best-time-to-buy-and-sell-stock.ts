/**
 * W02D5 · #121 Best Time to Buy and Sell Stock · Easy · Two Pointers / Sliding Window
 * https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/best-time-to-buy-and-sell-stock.ts   (yoki: npm run lc best-time-to-buy-and-sell-stock)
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

export function maxProfit(prices: number[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => maxProfit([7, 1, 5, 3, 6, 4]), 5);
test("example 2", () => maxProfit([7, 6, 4, 3, 1]), 0);
