/**
 * W02D6 · #3 Longest Substring Without Repeating Characters · Medium · Two Pointers / Sliding Window
 * https://leetcode.com/problems/longest-substring-without-repeating-characters/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/longest-substring-without-repeating-characters.ts   (yoki: npm run lc longest-substring-without-repeating-characters)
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

export function lengthOfLongestSubstring(s: string): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => lengthOfLongestSubstring("abcabcbb"), 3);
test("example 2", () => lengthOfLongestSubstring("bbbbb"), 1);
test("example 3", () => lengthOfLongestSubstring("pwwkew"), 3);
test("empty", () => lengthOfLongestSubstring(""), 0);
