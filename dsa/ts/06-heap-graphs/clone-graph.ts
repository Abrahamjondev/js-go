/**
 * W06D5 · #133 Clone Graph · Medium · Heap / Graphs
 * https://leetcode.com/problems/clone-graph/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/clone-graph.ts   (yoki: npm run lc clone-graph)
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
import { GraphNode, buildGraph, serializeGraph } from "../_lib/graph.ts";

export function cloneGraph(node: GraphNode | null): GraphNode | null {
  // TODO (hash map: eski → yangi)
  return null;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => (() => {
    const g = buildGraph([[2, 4], [1, 3], [2, 4], [1, 3]]);
    const c = cloneGraph(g);
    return [serializeGraph(c), c !== g];
  })(), [[[2, 4], [1, 3], [2, 4], [1, 3]], true]);
test("single node", () => serializeGraph(cloneGraph(buildGraph([[]]))), [[]]);
test("empty", () => cloneGraph(null), null);
