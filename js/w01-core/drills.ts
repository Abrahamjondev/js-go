/**
 * JS · 1-hafta · Core (AI'siz!)
 * Ishga tushirish:  npm run js w01       (hammasi)
 *                   npm run js w01 d3    (faqat 3-kun)
 *
 * Qoida: MDN ochish mumkin, AI va tayyor yechim — yo'q. Har funksiyadan keyin Big-O'ni yozing.
 */
import { test, throws } from "../_lib/test.ts";

// ───────────── D1: tiplar, coercion ─────────────
// Aniq tip nomi: "null" | "undefined" | "array" | "date" | "nan" | "number" | "string" | "boolean" | "function" | "bigint" | "symbol" | "object"
export function typeOf(v: unknown): string {
  // TODO (typeof null === "object" tuzog'iga e'tibor)
  return "";
}

// Faqat === ishlatmasdan, == natijasini oldindan ayting — keyin shu massivga yozing:
// [ 0 == "", null == undefined, null == 0, "1" == 1, NaN == NaN, [] == false ]
export const LOOSE_EQ_PREDICTION: boolean[] = [];

// ───────────── D2: massiv va satrlar ─────────────
export function chunk<T>(arr: T[], size: number): T[][] {
  // TODO
  return [];
}

// Takrorlarni olib tashlab, SON sifatida o'sish tartibida saralang ([10,1,2].sort() tuzog'i!)
export function uniqueSorted(nums: number[]): number[] {
  // TODO
  return [];
}

export function reverseWords(s: string): string {
  // "  salom   dunyo " → "dunyo salom"
  return "";
}

// ───────────── D3: obyekt, Map, Set ─────────────
export function groupBy<T>(arr: T[], key: (x: T) => string): Record<string, T[]> {
  // TODO
  return {};
}

// Har belgi necha marta uchraydi (Map tartibi — birinchi uchragan tartibida)
export function charFreq(s: string): Map<string, number> {
  // TODO
  return new Map();
}

export function invert(obj: Record<string, string>): Record<string, string> {
  // TODO
  return {};
}

// ───────────── D4: scope va closure ─────────────
export function makeCounter(start = 0): { inc: () => number; dec: () => number; value: () => number } {
  // TODO
  return { inc: () => 0, dec: () => 0, value: () => 0 };
}

// fn faqat birinchi chaqiruvda ishlaydi, keyin doim birinchi natijani qaytaradi
export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  // TODO
  return fn;
}

// ───────────── D5: DSA idiomlari ─────────────
// Faqat kichik lotin harflari. Map EMAS, 26 uzunlikdagi massiv + charCodeAt bilan
export function isAnagram(a: string, b: string): boolean {
  // TODO
  return false;
}

// Ikki saralangan massivni birlashtirish — two pointers, O(n+m), .sort() ishlatmang
export function mergeSorted(a: number[], b: number[]): number[] {
  // TODO
  return [];
}

// ───────────── D6: polyfill'lar (o'rnatilgan map/filter/reduce ishlatmang) ─────────────
export function myMap<T, U>(arr: T[], fn: (x: T, i: number, arr: T[]) => U): U[] {
  // TODO
  return [];
}
export function myFilter<T>(arr: T[], fn: (x: T, i: number, arr: T[]) => boolean): T[] {
  // TODO
  return [];
}
// initial berilmasa — birinchi element; bo'sh massiv + initial yo'q → TypeError
export function myReduce<T, A>(arr: T[], fn: (acc: A, x: T, i: number) => A, ...initial: [A?]): A {
  // TODO
  return undefined as A;
}

// ═════════════ testlar ═════════════
test("d1: typeOf", () => [null, undefined, [], new Date(0), NaN, 1, "s", true, () => 1, 1n, Symbol(), {}].map(typeOf),
  ["null", "undefined", "array", "date", "nan", "number", "string", "boolean", "function", "bigint", "symbol", "object"]);
test("d1: == bashorati", () => LOOSE_EQ_PREDICTION, [0 == ("" as any), null == undefined, null == (0 as any), "1" == (1 as any), (NaN as any) == (NaN as any), ([] as any) == false]);

test("d2: chunk", () => chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
test("d2: chunk bo'sh", () => chunk([], 3), []);
test("d2: uniqueSorted", () => uniqueSorted([10, 1, 2, 10, -3, 2]), [-3, 1, 2, 10]);
test("d2: reverseWords", () => reverseWords("  salom   dunyo "), "dunyo salom");

test("d3: groupBy", () => groupBy(["olma", "anor", "banan", "behi"], (s) => s[0]), { o: ["olma"], a: ["anor"], b: ["banan", "behi"] });
test("d3: charFreq", () => [...charFreq("hello")], [["h", 1], ["e", 1], ["l", 2], ["o", 1]]);
test("d3: invert", () => invert({ a: "1", b: "2" }), { "1": "a", "2": "b" });

test("d4: makeCounter", () => {
  const c = makeCounter(5);
  const c2 = makeCounter();
  c.inc();
  c.inc();
  c.dec();
  c2.inc();
  return [c.value(), c2.value()];
}, [6, 1]);
test("d4: once", () => {
  let calls = 0;
  const f = once((x: number) => (calls++, x * 2));
  return [f(2), f(10), calls];
}, [4, 4, 1]);

test("d5: isAnagram", () => [isAnagram("anagram", "nagaram"), isAnagram("rat", "car"), isAnagram("ab", "a")], [true, false, false]);
test("d5: mergeSorted", () => mergeSorted([1, 4, 9], [2, 3, 10, 11]), [1, 2, 3, 4, 9, 10, 11]);
test("d5: mergeSorted bo'sh", () => mergeSorted([], [1]), [1]);

test("d6: myMap index bilan", () => myMap([1, 2, 3], (x, i) => x * 10 + i), [10, 21, 32]);
test("d6: myFilter", () => myFilter([1, 2, 3, 4], (x) => x % 2 === 0), [2, 4]);
test("d6: myReduce initial bilan", () => myReduce([1, 2, 3], (a: number, x) => a + x, 10), 16);
test("d6: myReduce initial'siz", () => myReduce([[1], [2], [3]], (a: number[], x) => a.concat(x)), [1, 2, 3]);
test("d6: myReduce bo'sh → TypeError", () => throws(() => myReduce([], (a, x) => a)), "TypeError");
