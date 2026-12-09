/**
 * W04D3 · #141 Linked List Cycle · Easy · Linked List
 * https://leetcode.com/problems/linked-list-cycle/
 *
 * Ishga tushirish:  node dsa/04-linked-list/linked-list-cycle.ts   (yoki: npm run lc linked-list-cycle)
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
import { ListNode, withCycle } from "../_lib/list.ts";

// Follow-up: O(1) xotira (Floyd: fast/slow)
export function hasCycle(head: ListNode | null): boolean {
  // TODO
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => hasCycle(withCycle([3, 2, 0, -4], 1)), true);
test("example 2", () => hasCycle(withCycle([1, 2], 0)), true);
test("no cycle", () => hasCycle(withCycle([1], -1)), false);
