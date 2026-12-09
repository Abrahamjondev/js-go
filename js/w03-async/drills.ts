/**
 * JS · 3-hafta · Asinxronlik: event loop, Promise, async/await, concurrency
 * npm run js w03   |   npm run js w03 d3
 */
import { test, testAsync } from "../_lib/test.ts";

// ───────────── D1: event loop — bashorat ─────────────
// Pastdagi snippet() nima chiqarishini KODNI ISHGA TUSHIRMASDAN oldin yozing:
export const PREDICTION: string[] = [];

function snippet(): Promise<string[]> {
  const log: string[] = [];
  return new Promise((done) => {
    log.push("1");
    setTimeout(() => log.push("2"), 0);
    Promise.resolve().then(() => log.push("3")).then(() => log.push("4"));
    queueMicrotask(() => log.push("5"));
    (async () => {
      log.push("6");
      await null;
      log.push("7");
    })();
    log.push("8");
    setTimeout(() => done(log), 5);
  });
}

// ───────────── D2: Promise asoslari ─────────────
export function sleep(ms: number): Promise<void> {
  // TODO
  return Promise.resolve();
}

// Node uslubidagi callback (err, result) funksiyani Promise'ga aylantiring
export function promisify<A extends unknown[], R>(fn: (...args: [...A, (err: unknown, res?: R) => void]) => void): (...args: A) => Promise<R> {
  // TODO
  return () => Promise.reject(new Error("TODO"));
}

// ───────────── D3: Promise kombinatorlari (o'rnatilganlarini ishlatmang) ─────────────
export function promiseAll<T>(ps: (T | Promise<T>)[]): Promise<T[]> {
  // TODO: tartib saqlansin; bittasi reject bo'lsa — darhol reject
  return Promise.resolve([]);
}
export function promiseAllSettled<T>(ps: Promise<T>[]): Promise<({ status: "fulfilled"; value: T } | { status: "rejected"; reason: unknown })[]> {
  // TODO
  return Promise.resolve([]);
}
export function promiseRace<T>(ps: Promise<T>[]): Promise<T> {
  // TODO
  return new Promise(() => {});
}
// Birinchi fulfilled; hammasi reject bo'lsa → AggregateError
export function promiseAny<T>(ps: Promise<T>[]): Promise<T> {
  // TODO
  return new Promise(() => {});
}

// ───────────── D4: async/await, retry, timeout ─────────────
// fn'ni `times` martagacha chaqiradi; har urinish orasida delayMs * 2^i kutadi (exponential backoff)
export async function retry<T>(fn: () => Promise<T>, times: number, delayMs: number): Promise<T> {
  // TODO
  throw new Error("TODO");
}
// ms ichida tugamasa → Error("timeout") bilan reject
export function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  // TODO
  return p;
}

// ───────────── D5: concurrency limit va EventEmitter ─────────────
// Bir vaqtda eng ko'pi bilan `limit` ta fn ishlaydi. Natija tartibi = items tartibi
export async function mapLimit<T, R>(items: T[], limit: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  // TODO (backend'da: 1000 ta URL'ni 5 tadan yuklash)
  return [];
}

export class EventEmitter {
  on(event: string, fn: (...args: any[]) => void): this {
    return this;
  }
  off(event: string, fn: (...args: any[]) => void): this {
    return this;
  }
  once(event: string, fn: (...args: any[]) => void): this {
    return this;
  }
  emit(event: string, ...args: any[]): boolean {
    // tinglovchi bo'lsa true
    return false;
  }
}

// ───────────── D6: LinkedList va UnionFind ─────────────
export class LinkedList<T> {
  append(x: T): void {}
  prepend(x: T): void {}
  remove(x: T): boolean {
    return false;
  } // birinchi uchraganini
  reverse(): void {}
  toArray(): T[] {
    return [];
  }
  get size(): number {
    return -1;
  }
}

// path compression + union by rank/size. LeetCode graph masalalarida kerak
export class UnionFind {
  constructor(n: number) {}
  find(x: number): number {
    return -1;
  }
  union(a: number, b: number): boolean {
    return false;
  } // allaqachon bir to'plamda bo'lsa false
  connected(a: number, b: number): boolean {
    return false;
  }
  get count(): number {
    return -1;
  } // to'plamlar soni
}

// ═════════════ testlar ═════════════
testAsync("d1: event loop bashorati", async () => (PREDICTION.length ? (await snippet()).join(",") === PREDICTION.join(",") : "PREDICTION bo'sh"), true);

testAsync("d2: sleep", async () => {
  const t = Date.now();
  await sleep(30);
  return Date.now() - t >= 25;
}, true);
testAsync("d2: promisify", async () => {
  const add = (a: number, b: number, cb: (e: unknown, r?: number) => void) => setTimeout(() => (a < 0 ? cb(new Error("manfiy")) : cb(null, a + b)), 1);
  const p = promisify<[number, number], number>(add);
  return [await p(2, 3), await p(-1, 1).catch((e: Error) => e.message)];
}, [5, "manfiy"]);

const later = <T>(v: T, ms: number) => new Promise<T>((r) => setTimeout(() => r(v), ms));
const fail = (msg: string, ms: number) => new Promise<never>((_, j) => setTimeout(() => j(new Error(msg)), ms));

testAsync("d3: promiseAll tartib", () => promiseAll([later("a", 20), "b", later("c", 5)]), ["a", "b", "c"]);
testAsync("d3: promiseAll bo'sh", () => promiseAll([]), []);
testAsync("d3: promiseAll reject", () => promiseAll([later(1, 50), fail("x", 5)]).catch((e: Error) => "rej:" + e.message), "rej:x");
testAsync("d3: promiseAllSettled", () => promiseAllSettled([later(1, 5), fail("y", 1)]).then((r) => r.map((x) => x.status)), ["fulfilled", "rejected"]);
testAsync("d3: promiseRace", () => promiseRace([later("sekin", 30), later("tez", 5)]), "tez");
testAsync("d3: promiseAny", () => promiseAny([fail("a", 1), later("ok", 10)]), "ok");
testAsync("d3: promiseAny hammasi fail", () => promiseAny([fail("a", 1), fail("b", 2)]).catch((e) => e.constructor.name), "AggregateError");

testAsync("d4: retry 3-urinishda o'tadi", async () => {
  let n = 0;
  const r = await retry(async () => { if (++n < 3) throw new Error("x"); return "ok"; }, 5, 1);
  return [r, n];
}, ["ok", 3]);
testAsync("d4: retry tugasa — oxirgi xato", async () => {
  let n = 0;
  return retry(async () => { throw new Error("fail" + ++n); }, 3, 1).catch((e: Error) => e.message);
}, "fail3");
testAsync("d4: withTimeout", async () => [await withTimeout(later(1, 5), 50), await withTimeout(later(2, 100), 10).catch((e: Error) => e.message)], [1, "timeout"]);

testAsync("d5: mapLimit limit va tartib", async () => {
  let active = 0, max = 0;
  const out = await mapLimit([30, 10, 20, 5, 15], 2, async (ms) => {
    active++; max = Math.max(max, active);
    await later(null, ms);
    active--;
    return ms * 2;
  });
  return [out, max];
}, [[60, 20, 40, 10, 30], 2]);
test("d5: EventEmitter", () => {
  const e = new EventEmitter();
  const log: string[] = [];
  const h = (x: string) => log.push("h:" + x);
  e.on("msg", h).once("msg", (x: string) => log.push("once:" + x));
  e.emit("msg", "1");
  e.emit("msg", "2");
  e.off("msg", h);
  return [e.emit("msg", "3"), log];
}, [false, ["h:1", "once:1", "h:2"]]);

test("d6: LinkedList", () => {
  const l = new LinkedList<number>();
  l.append(2); l.append(3); l.prepend(1); l.append(4);
  const removed = [l.remove(3), l.remove(99)];
  l.reverse();
  return [l.toArray(), l.size, removed];
}, [[4, 2, 1], 3, [true, false]]);
test("d6: UnionFind", () => {
  const u = new UnionFind(5);
  const r = [u.union(0, 1), u.union(1, 2), u.union(0, 2)];
  return [r, u.connected(0, 2), u.connected(0, 3), u.count];
}, [[true, true, false], true, false, 3]);
