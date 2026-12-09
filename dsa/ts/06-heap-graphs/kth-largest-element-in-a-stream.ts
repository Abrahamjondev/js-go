/**
 * W06D1 · #703 Kth Largest Element in a Stream · Easy · Heap / Graphs
 * https://leetcode.com/problems/kth-largest-element-in-a-stream/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/kth-largest-element-in-a-stream.ts   (yoki: npm run lc kth-largest-element-in-a-stream)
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

// Min-heap'ni o'zingiz yozing (JS'da tayyor heap yo'q) — intervyuda ham shunday
export class KthLargest {
  constructor(k: number, nums: number[]) {
    // TODO
  }
  add(val: number): number {
    // TODO
    return 0;
  }
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const kl = new KthLargest(3, [4, 5, 8, 2]);
    return [kl.add(3), kl.add(5), kl.add(10), kl.add(9), kl.add(4)];
  })(), [4, 5, 5, 8, 8]);
