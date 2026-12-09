/**
 * W08D5 · #208 Implement Trie (Prefix Tree) · Medium · Intervals / Greedy / Mixed
 * https://leetcode.com/problems/implement-trie-prefix-tree/
 *
 * Ishga tushirish:  node dsa/08-intervals-greedy-mixed/implement-trie-prefix-tree.ts   (yoki: npm run lc implement-trie-prefix-tree)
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

export class Trie {
  insert(word: string): void {
    // TODO
  }
  search(word: string): boolean {
    // TODO
    return false;
  }
  startsWith(prefix: string): boolean {
    // TODO
    return false;
  }
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const t = new Trie();
    t.insert("apple");
    const out = [t.search("apple"), t.search("app"), t.startsWith("app")];
    t.insert("app");
    out.push(t.search("app"));
    return out;
  })(), [true, false, true, true]);
