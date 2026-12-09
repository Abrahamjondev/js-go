/**
 * W03D1 · #20 Valid Parentheses · Easy · Stack / Binary Search
 * https://leetcode.com/problems/valid-parentheses/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/valid-parentheses.ts   (yoki: npm run lc valid-parentheses)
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

export function isValid(s: string): boolean {
  // TODO
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => isValid("()"), true);
test("example 2", () => isValid("()[]{}"), true);
test("example 3", () => isValid("(]"), false);
test("nested", () => isValid("([])"), true);
test("unclosed", () => isValid("(("), false);
