/**
 * W04D5 · #19 Remove Nth Node From End of List · Medium · Linked List
 * https://leetcode.com/problems/remove-nth-node-from-end-of-list/
 *
 * Ishga tushirish:  node dsa/04-linked-list/remove-nth-node-from-end-of-list.ts   (yoki: npm run lc remove-nth-node-from-end-of-list)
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

// Follow-up: bitta o'tishda (one pass)
export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  // TODO
  return head;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => toArray(removeNthFromEnd(fromArray([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5]);
test("example 2", () => toArray(removeNthFromEnd(fromArray([1]), 1)), []);
test("example 3", () => toArray(removeNthFromEnd(fromArray([1, 2]), 1)), [1]);
