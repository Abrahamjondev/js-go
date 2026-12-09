// JS drill testlari. Ishlatish: npm run js w01   yoki   npm run js w01 d3  (faqat 3-kun)
import { deepStrictEqual } from "node:assert";

type Opts = { unordered?: boolean };
const DAY = process.env.DAY; // "d3" → faqat "d3:" bilan boshlanadigan testlar

let passed = 0;
let failed = 0;
const pending: Promise<void>[] = [];

function normalize(v: unknown): unknown {
  if (!Array.isArray(v)) return v;
  return v.map(normalize).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
}

function skip(name: string): boolean {
  return !!DAY && !name.toLowerCase().startsWith(DAY + ":");
}

function check(name: string, actual: unknown, expected: unknown, opts: Opts): void {
  try {
    deepStrictEqual(opts.unordered ? normalize(actual) : actual, opts.unordered ? normalize(expected) : expected);
    passed++;
    console.log(`  ✅ ${name}`);
  } catch (e) {
    failed++;
    const msg = e instanceof Error ? e.message.split("\n").slice(0, 6).join("\n     ") : String(e);
    console.log(`  ❌ ${name}\n     ${msg}`);
  }
}

export function test(name: string, fn: () => unknown, expected: unknown, opts: Opts = {}): void {
  if (skip(name)) return;
  let actual: unknown;
  try {
    actual = fn();
  } catch (e) {
    actual = `THROW: ${e instanceof Error ? e.message : String(e)}`;
  }
  check(name, actual, expected, opts);
}

export function testAsync(name: string, fn: () => Promise<unknown>, expected: unknown, opts: Opts = {}): void {
  if (skip(name)) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise((r) => (timer = setTimeout(() => r("TIMEOUT (2s)"), 2000)));
  pending.push(
    Promise.race([Promise.resolve().then(fn), timeout])
      .catch((e) => `REJECT: ${e instanceof Error ? e.message : String(e)}`)
      .then((actual) => {
        clearTimeout(timer);
        check(name, actual, expected, opts);
      }),
  );
}

// Xato tashlanishini tekshirish uchun: throws(() => f()) → xato xabari yoki "no throw"
export function throws(fn: () => unknown): string {
  try {
    fn();
    return "no throw";
  } catch (e) {
    return e instanceof Error ? e.constructor.name : typeof e;
  }
}

// Stub berilgan promise'ni e'tiborsiz qoldirsa, Node butun faylni to'xtatmasin
process.on("unhandledRejection", () => {});

let reported = false;
process.on("beforeExit", async () => {
  if (reported) return;
  reported = true;
  await Promise.all(pending);
  if (passed + failed === 0) return;
  console.log(`\n  ${failed === 0 ? "🎉" : "🔧"} ${passed}/${passed + failed} test o'tdi`);
  if (failed > 0) process.exitCode = 1;
});
