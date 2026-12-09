/**
 * W03D2 · #155 Min Stack · Medium · Stack / Binary Search
 * https://leetcode.com/problems/min-stack/
 *
 * Ishga tushirish:  node dsa/03-stack-binary-search/min-stack.ts   (yoki: npm run lc min-stack)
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

// Barcha amallar O(1)
export class MinStack {
  push(val: number): void {
    // TODO
  }
  pop(): void {
    // TODO
  }
  top(): number {
    // TODO
    return 0;
  }
  getMin(): number {
    // TODO
    return 0;
  }
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const s = new MinStack();
    s.push(-2);
    s.push(0);
    s.push(-3);
    const a = s.getMin();
    s.pop();
    return [a, s.top(), s.getMin()];
  })(), [-3, 0, -2]);
