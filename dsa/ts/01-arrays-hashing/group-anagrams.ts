/**
 * W01D2 · #49 Group Anagrams · Medium · Arrays & Hashing
 * https://leetcode.com/problems/group-anagrams/
 *
 * Ishga tushirish:  node dsa/01-arrays-hashing/group-anagrams.ts   (yoki: npm run lc group-anagrams)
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

export function groupAnagrams(strs: string[]): string[][] {
  // TODO
  return [];
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]], { unordered: true });
test("empty string", () => groupAnagrams([""]), [[""]], { unordered: true });
test("single", () => groupAnagrams(["a"]), [["a"]], { unordered: true });
