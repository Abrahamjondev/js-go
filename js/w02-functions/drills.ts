/**
 * JS · 2-hafta · Funksiyalar, this, prototip, iterator, ma'lumotlar tuzilmalari
 * npm run js w02   |   npm run js w02 d6
 */
import { test, throws } from "../_lib/test.ts";

// ───────────── D1: this, call/apply/bind ─────────────
// Function.prototype.bind ishlatmasdan. Qisman argumentlarni ham qo'llang.
export function myBind(fn: Function, ctx: unknown, ...preset: unknown[]): (...args: unknown[]) => unknown {
  // TODO (fn.apply yoki fn.call bilan)
  return () => undefined;
}

// ───────────── D2: closure pattern'lari ─────────────
// Bir xil argumentlar (JSON.stringify kaliti) uchun fn qayta chaqirilmaydi
export function memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  // TODO
  return fn;
}

// Timer tashqaridan beriladi (testlash uchun dependency injection!)
type Timer = { set: (cb: () => void, ms: number) => number; clear: (id: number) => void };
const realTimer: Timer = { set: (cb, ms) => setTimeout(cb, ms) as unknown as number, clear: (id) => clearTimeout(id) };

// Oxirgi chaqiruvdan `ms` o'tgach, faqat bir marta, oxirgi argumentlar bilan chaqiradi
export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number, timer: Timer = realTimer): (...args: A) => void {
  // TODO
  return () => {};
}

// curry(f)(1)(2)(3) === curry(f)(1, 2)(3) === f(1, 2, 3)   (fn.length dan foydalaning)
export function curry(fn: (...args: any[]) => any): any {
  // TODO
  return fn;
}

// ───────────── D3: prototip va class ─────────────
// `new` operatorini qo'lda: Object.create + apply + qaytgan qiymat obyekt bo'lsa — o'shani qaytaring
export function myNew(Ctor: Function, ...args: unknown[]): any {
  // TODO
  return {};
}
// instanceof ishlatmasdan: Object.getPrototypeOf zanjiri bo'ylab yuring
export function myInstanceOf(obj: unknown, Ctor: Function): boolean {
  // TODO
  return false;
}

export class BankAccount {
  // TODO: #balance private field; deposit(n) (n <= 0 → RangeError); withdraw(n) (yetmasa → Error); get balance
  deposit(n: number): void {}
  withdraw(n: number): void {}
  get balance(): number {
    return -1;
  }
}

// ───────────── D4: iterator va generator ─────────────
export function* range(start: number, end: number, step = 1): Generator<number> {
  // TODO (manfiy step ham ishlasin)
}
export function take<T>(iter: Iterable<T>, n: number): T[] {
  // TODO (cheksiz iterator bilan ham ishlasin!)
  return [];
}
export function* naturals(): Generator<number> {
  // TODO: 1, 2, 3, ... cheksiz
}

// ───────────── D5: Stack, Queue (LeetCode'da kerak bo'ladi) ─────────────
export class Stack<T> {
  push(x: T): void {}
  pop(): T | undefined {
    return undefined;
  }
  peek(): T | undefined {
    return undefined;
  }
  get size(): number {
    return 0; // TODO
  }
}

// dequeue O(1) bo'lsin: arr.shift() EMAS (u O(n)). head indeks bilan.
export class Queue<T> {
  enqueue(x: T): void {}
  dequeue(): T | undefined {
    return undefined;
  }
  peek(): T | undefined {
    return undefined;
  }
  get size(): number {
    return 0; // TODO
  }
}

// ───────────── D6: MinHeap / PriorityQueue (LC 6-hafta uchun ⭐) ─────────────
// cmp(a, b) < 0 → a yuqoriroq. push/pop O(log n), peek O(1)
export class Heap<T> {
  constructor(cmp: (a: T, b: T) => number) {}
  push(x: T): void {}
  pop(): T | undefined {
    return undefined;
  }
  peek(): T | undefined {
    return undefined;
  }
  get size(): number {
    return 0; // TODO
  }
}

// ═════════════ testlar ═════════════
test("d1: myBind context", () => {
  const user = { name: "Ali" };
  function greet(this: { name: string }, g: string, p: string) {
    return `${g}, ${this.name}${p}`;
  }
  return myBind(greet, user, "Salom")("!");
}, "Salom, Ali!");

test("d2: memoize", () => {
  let calls = 0;
  const sq = memoize((x: number) => (calls++, x * x));
  return [sq(4), sq(4), sq(5), calls];
}, [16, 16, 25, 2]);

test("d2: debounce (soxta timer)", () => {
  let now = 0;
  const q: { at: number; cb: () => void; id: number }[] = [];
  let nextId = 1;
  const timer: Timer = {
    set: (cb, ms) => (q.push({ at: now + ms, cb, id: nextId }), nextId++),
    clear: (id) => { const i = q.findIndex((t) => t.id === id); if (i >= 0) q.splice(i, 1); },
  };
  const tick = (ms: number) => {
    now += ms;
    q.filter((t) => t.at <= now).forEach((t) => (q.splice(q.indexOf(t), 1), t.cb()));
  };
  const calls: string[] = [];
  const d = debounce((s: string) => calls.push(s), 100, timer);
  d("a"); tick(50); d("b"); tick(50); d("c"); tick(100); d("d"); tick(100);
  return calls;
}, ["c", "d"]);

test("d2: curry", () => {
  const add3 = curry((a: number, b: number, c: number) => a + b + c);
  return [add3(1)(2)(3), add3(1, 2)(3), add3(1)(2, 3), add3(1, 2, 3)];
}, [6, 6, 6, 6]);

test("d3: myNew", () => {
  function P(this: any, n: string) { this.n = n; }
  P.prototype.hi = function () { return "hi " + this.n; };
  const p = myNew(P, "Vali");
  return [p.hi(), Object.getPrototypeOf(p) === P.prototype];
}, ["hi Vali", true]);
test("d3: myNew obyekt qaytaruvchi konstruktor", () => myNew(function () { return { x: 1 }; }), { x: 1 });
test("d3: myInstanceOf", () => {
  class A {}
  class B extends A {}
  return [myInstanceOf(new B(), A), myInstanceOf(new A(), B), myInstanceOf([], Object), myInstanceOf(null, Object)];
}, [true, false, true, false]);
test("d3: BankAccount", () => {
  const a = new BankAccount();
  a.deposit(100);
  a.withdraw(30);
  return [a.balance, throws(() => a.withdraw(1000)), throws(() => a.deposit(-5)), (a as any)["#balance"], a.balance];
}, [70, "Error", "RangeError", undefined, 70]);

test("d4: range", () => [[...range(0, 5)], [...range(1, 10, 3)], [...range(5, 0, -2)]], [[0, 1, 2, 3, 4], [1, 4, 7], [5, 3, 1]]);
test("d4: take + cheksiz generator", () => take(naturals(), 5), [1, 2, 3, 4, 5]);

test("d5: Stack", () => {
  const s = new Stack<number>();
  s.push(1); s.push(2); s.push(3);
  return [s.pop(), s.peek(), s.size, new Stack().pop()];
}, [3, 2, 2, undefined]);
test("d5: Queue", () => {
  const q = new Queue<string>();
  q.enqueue("a"); q.enqueue("b"); q.enqueue("c");
  const first = q.dequeue();
  q.enqueue("d");
  return [first, q.dequeue(), q.peek(), q.size];
}, ["a", "b", "c", 2]);
test("d5: Queue 100k amal tez ishlaydi (O(1) dequeue)", () => {
  const q = new Queue<number>();
  const t = performance.now();
  for (let i = 0; i < 100_000; i++) q.enqueue(i);
  let sum = 0;
  while (q.size) sum += q.dequeue()!;
  return [sum, performance.now() - t < 200];
}, [4999950000, true]);

test("d6: min-heap heapsort", () => {
  const h = new Heap<number>((a, b) => a - b);
  [5, 3, 8, 1, 9, 2, 7].forEach((x) => h.push(x));
  const out: number[] = [];
  while (h.size) out.push(h.pop()!);
  return out;
}, [1, 2, 3, 5, 7, 8, 9]);
test("d6: max-heap obyektlar bilan", () => {
  const h = new Heap<{ n: string; p: number }>((a, b) => b.p - a.p);
  h.push({ n: "past", p: 1 }); h.push({ n: "yuqori", p: 9 }); h.push({ n: "o'rta", p: 5 });
  return [h.peek()?.n, h.pop()?.n, h.pop()?.n, h.size];
}, ["yuqori", "yuqori", "o'rta", 1]);
