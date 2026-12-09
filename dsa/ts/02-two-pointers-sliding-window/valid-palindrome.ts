/**
 * W02D1 · #125 Valid Palindrome · Easy · Two Pointers / Sliding Window
 * https://leetcode.com/problems/valid-palindrome/
 *
 * Ishga tushirish:  node dsa/02-two-pointers-sliding-window/valid-palindrome.ts   (yoki: npm run lc valid-palindrome)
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

export function isPalindrome(s: string): boolean {
  // TODO
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => isPalindrome("A man, a plan, a canal: Panama"), true);
test("example 2", () => isPalindrome("race a car"), false);
test("space only", () => isPalindrome(" "), true);
