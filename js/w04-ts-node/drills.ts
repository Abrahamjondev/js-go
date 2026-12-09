/**
 * JS · 4-hafta · TypeScript + Node.js (framework'siz)
 * npm run js w04   |   npm run js w04 d3
 * D1–D2 type'lar: alohida fayl `types.types.ts`, `npm run typecheck` bilan tekshiriladi
 */
import { test, testAsync } from "../_lib/test.ts";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Server } from "node:http";

// ───────────── D1–D2: TypeScript type'lari → types.types.ts ─────────────
// Discriminated union + narrowing (runtime ham)
export type Shape = { kind: "circle"; r: number } | { kind: "rect"; w: number; h: number } | { kind: "tri"; a: number; h: number };
export function area(s: Shape): number {
  // TODO: switch (s.kind) + default'da `const _never: never = s` (exhaustiveness check)
  return 0;
}

// ───────────── D3: Node fs ─────────────
// Papka ichidagi barcha fayllar (rekursiv), dir'ga nisbatan yo'l, saralangan. fs/promises bilan
export async function walk(dir: string): Promise<string[]> {
  // TODO (readdir withFileTypes)
  return [];
}
// Fayldagi qatorlar soni (oxirgi bo'sh qator hisobga olinmaydi)
export async function countLines(path: string): Promise<number> {
  // TODO
  return 0;
}

// ───────────── D4: framework'siz HTTP server ─────────────
// GET /health → 200 {"status":"ok"}
// POST /echo  → 200, kelgan JSON'ning o'zini qaytaradi; JSON noto'g'ri → 400 {"error":"bad json"}
// boshqa      → 404 {"error":"not found"}
// Har javobda Content-Type: application/json
export function createApp(): Server {
  // TODO: import { createServer } from "node:http"
  throw new Error("TODO");
}

// ───────────── D5: deepEqual va deepClone ─────────────
export function deepEqual(a: unknown, b: unknown): boolean {
  // TODO: primitivlar, NaN, massiv, oddiy obyekt, Date
  return false;
}
// Date, Map, Set, ichma-ich obyekt/massiv va SIKLIK havolalar (WeakMap)
export function deepClone<T>(x: T): T {
  // TODO (structuredClone ishlatmang)
  return x;
}

// ───────────── D6: obyekt bilan ishlash ─────────────
// get({a:{b:[{c:5}]}}, "a.b[0].c") → 5; topilmasa → def
export function get(obj: unknown, path: string, def?: unknown): unknown {
  // TODO
  return def;
}
// depth chuqurlikkacha tekislash (Array.prototype.flat ishlatmang)
export function flatten(arr: unknown[], depth = 1): unknown[] {
  // TODO
  return [];
}
// {a:{b:1,c:{d:2}},e:3} → {"a.b":1,"a.c.d":2,"e":3}
export function flattenObject(obj: Record<string, unknown>, prefix = ""): Record<string, unknown> {
  // TODO
  return {};
}

// ═════════════ testlar ═════════════
test("d1: area", () => [area({ kind: "circle", r: 1 }).toFixed(2), area({ kind: "rect", w: 2, h: 3 }), area({ kind: "tri", a: 4, h: 5 })], ["3.14", 6, 10]);

testAsync("d3: walk + countLines", async () => {
  const d = await mkdtemp(join(tmpdir(), "drill-"));
  try {
    await mkdir(join(d, "src/lib"), { recursive: true });
    await writeFile(join(d, "a.txt"), "1\n2\n3\n");
    await writeFile(join(d, "src/b.ts"), "x");
    await writeFile(join(d, "src/lib/c.ts"), "1\n2");
    return [await walk(d), await countLines(join(d, "a.txt")), await countLines(join(d, "src/lib/c.ts"))];
  } finally {
    await rm(d, { recursive: true, force: true });
  }
}, [["a.txt", "src/b.ts", "src/lib/c.ts"], 3, 2]);

testAsync("d4: HTTP server", async () => {
  const srv = createApp();
  await new Promise<void>((r) => srv.listen(0, r));
  const base = `http://127.0.0.1:${(srv.address() as { port: number }).port}`;
  try {
    const h = await fetch(`${base}/health`);
    const e = await fetch(`${base}/echo`, { method: "POST", body: JSON.stringify({ a: [1, 2] }) });
    const bad = await fetch(`${base}/echo`, { method: "POST", body: "{oops" });
    const nf = await fetch(`${base}/nope`);
    return [h.status, h.headers.get("content-type"), await h.json(), await e.json(), bad.status, await bad.json(), nf.status];
  } finally {
    srv.close();
  }
}, [200, "application/json", { status: "ok" }, { a: [1, 2] }, 400, { error: "bad json" }, 404]);

test("d5: deepEqual", () => [
  deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }),
  deepEqual({ a: 1 }, { a: 1, b: undefined }),
  deepEqual([1, 2], { 0: 1, 1: 2 }),
  deepEqual(NaN, NaN),
  deepEqual(new Date(5), new Date(5)),
  deepEqual(null, {}),
], [true, false, false, true, true, false]);
test("d5: deepClone", () => {
  const src: any = { d: new Date(7), m: new Map([["k", { v: 1 }]]), s: new Set([1, 2]), arr: [{ x: 1 }] };
  src.self = src;
  const c = deepClone(src);
  return [c !== src, c.self === c, c.d instanceof Date && c.d.getTime(), c.m.get("k").v, c.m.get("k") !== src.m.get("k"), [...c.s], c.arr[0] !== src.arr[0]];
}, [true, true, 7, 1, true, [1, 2], true]);

test("d6: get", () => {
  const o = { a: { b: [{ c: 5 }, { c: 6 }] }, z: 0 };
  return [get(o, "a.b[1].c"), get(o, "a.x.y", "def"), get(o, "z", 9), get(null, "a", "n")];
}, [6, "def", 0, "n"]);
test("d6: flatten", () => [flatten([1, [2, [3, [4]]]]), flatten([1, [2, [3, [4]]]], 2), flatten([1, [2, [3, [4]]]], Infinity)], [[1, 2, [3, [4]]], [1, 2, 3, [4]], [1, 2, 3, 4]]);
test("d6: flattenObject", () => flattenObject({ a: { b: 1, c: { d: 2 } }, e: 3, f: [1, 2] }), { "a.b": 1, "a.c.d": 2, e: 3, f: [1, 2] });
