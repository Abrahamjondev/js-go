/**
 * W06D7 · #207 Course Schedule · Medium · Heap / Graphs
 * https://leetcode.com/problems/course-schedule/
 *
 * Ishga tushirish:  node dsa/06-heap-graphs/course-schedule.ts   (yoki: npm run lc course-schedule)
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

// Bu aslida dependency graph — k8s/helm/npm ham shunday ishlaydi
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  // TODO (topological sort / cycle detection)
  return false;
}

// ---------- testlar (o'zgartirmang, lekin o'zingiz edge case qo'shishingiz mumkin) ----------
test("example 1", () => canFinish(2, [[1, 0]]), true);
test("example 2", () => canFinish(2, [[1, 0], [0, 1]]), false);
