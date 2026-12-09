/**
 * W04D7 · #146 LRU Cache · Medium · Linked List
 * https://leetcode.com/problems/lru-cache/
 *
 * Ishga tushirish:  node dsa/04-linked-list/lru-cache.ts   (yoki: npm run lc lru-cache)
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

// get va put — O(1). Bu masala backend intervyularda juda ko'p so'raladi!
export class LRUCache {
  constructor(capacity: number) {
    // TODO
  }
  get(key: number): number {
    // TODO
    return -1;
  }
  put(key: number, value: number): void {
    // TODO
  }
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const c = new LRUCache(2);
    const out: number[] = [];
    c.put(1, 1);
    c.put(2, 2);
    out.push(c.get(1));
    c.put(3, 3);
    out.push(c.get(2));
    c.put(4, 4);
    out.push(c.get(1), c.get(3), c.get(4));
    return out;
  })(), [1, -1, -1, 3, 4]);
