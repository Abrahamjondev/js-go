/**
 * W04D2 · #21 Merge Two Sorted Lists · Easy · Linked List
 * https://leetcode.com/problems/merge-two-sorted-lists/
 *
 * Ishga tushirish:  node dsa/04-linked-list/merge-two-sorted-lists.ts   (yoki: npm run lc merge-two-sorted-lists)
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

export function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  // TODO (dummy node)
  return null;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => toArray(mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]))), [1, 1, 2, 3, 4, 4]);
test("both empty", () => toArray(mergeTwoLists(fromArray([]), fromArray([]))), []);
test("one empty", () => toArray(mergeTwoLists(fromArray([]), fromArray([0]))), [0]);
