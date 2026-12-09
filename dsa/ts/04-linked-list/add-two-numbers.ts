/**
 * W04D6 · #2 Add Two Numbers · Medium · Linked List
 * https://leetcode.com/problems/add-two-numbers/
 *
 * Ishga tushirish:  node dsa/04-linked-list/add-two-numbers.ts   (yoki: npm run lc add-two-numbers)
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

export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  // TODO (carry)
  return null;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => toArray(addTwoNumbers(fromArray([2, 4, 3]), fromArray([5, 6, 4]))), [7, 0, 8]);
test("example 2", () => toArray(addTwoNumbers(fromArray([0]), fromArray([0]))), [0]);
test("example 3", () => toArray(addTwoNumbers(fromArray([9, 9, 9, 9, 9, 9, 9]), fromArray([9, 9, 9, 9]))), [8, 9, 9, 9, 0, 0, 0, 1]);
