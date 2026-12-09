/**
 * W04D1 · #206 Reverse Linked List · Easy · Linked List
 * https://leetcode.com/problems/reverse-linked-list/
 *
 * Ishga tushirish:  node dsa/04-linked-list/reverse-linked-list.ts   (yoki: npm run lc reverse-linked-list)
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

// Ikkala usulda: iterativ va rekursiv
export function reverseList(head: ListNode | null): ListNode | null {
  // TODO
  return head;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => toArray(reverseList(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
test("example 2", () => toArray(reverseList(fromArray([1, 2]))), [2, 1]);
test("empty", () => toArray(reverseList(fromArray([]))), []);
