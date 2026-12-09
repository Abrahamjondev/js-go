/**
 * W02D7 · #424 Longest Repeating Character Replacement · Medium · Two Pointers / Sliding Window
 * https://leetcode.com/problems/longest-repeating-character-replacement/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/longest-repeating-character-replacement.ts   (yoki: npm run lc longest-repeating-character-replacement)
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

export function characterReplacement(s: string, k: number): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => characterReplacement("ABAB", 2), 4);
test("example 2", () => characterReplacement("AABABBA", 1), 4);
