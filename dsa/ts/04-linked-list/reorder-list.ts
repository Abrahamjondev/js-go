/**
 * W04D4 · #143 Reorder List · Medium · Linked List
 * https://leetcode.com/problems/reorder-list/
 *
 * Ishga tushirish:  node dsa/04-linked-list/reorder-list.ts   (yoki: npm run lc reorder-list)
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
import { ListNode, fromArray, toArray } from "../_lib/list.ts";

// L0→Ln→L1→Ln-1→...  Joyida (in-place) o'zgartiring
export function reorderList(head: ListNode | null): void {
  // TODO (middle + reverse + merge)
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const h = fromArray([1, 2, 3, 4]);
    reorderList(h);
    return toArray(h);
  })(), [1, 4, 2, 3]);
test("example 2", () => (() => {
    const h = fromArray([1, 2, 3, 4, 5]);
    reorderList(h);
    return toArray(h);
  })(), [1, 5, 2, 4, 3]);
