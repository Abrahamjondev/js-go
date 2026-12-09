/**
 * W03D4 · #150 Evaluate Reverse Polish Notation · Medium · Stack / Binary Search
 * https://leetcode.com/problems/evaluate-reverse-polish-notation/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/evaluate-reverse-polish-notation.ts   (yoki: npm run lc evaluate-reverse-polish-notation)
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

// Bo'lish nolga qarab kesiladi (truncate toward zero)
export function evalRPN(tokens: string[]): number {
  // TODO
  return 0;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => evalRPN(["2", "1", "+", "3", "*"]), 9);
test("example 2", () => evalRPN(["4", "13", "5", "/", "+"]), 6);
test("example 3", () => evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]), 22);
