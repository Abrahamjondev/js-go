// Kichik test yordamchisi. Ishlatish: node dsa/<mavzu>/<masala>.ts
import { deepStrictEqual } from "node:assert";

type Opts = { unordered?: boolean };

let passed = 0;
let failed = 0;

// Ichki massivlarni ham saralab, tartibga bog'liq bo'lmagan taqqoslash
function normalize(v: unknown): unknown {
  if (!Array.isArray(v)) return v;
  const items = v.map(normalize);
  return items.sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
}

export function test(name: string, fn: () => unknown, expected: unknown, opts: Opts = {}): void {
  try {
    let actual = fn();
    let exp = expected;
    if (opts.unordered) {
      actual = normalize(actual);
      exp = normalize(expected);
    }
    deepStrictEqual(actual, exp);
    passed++;
    console.log(`  ✅ ${name}`);
  } catch (e) {
    failed++;
    const msg = e instanceof Error ? e.message.split("\n").slice(0, 6).join("\n     ") : String(e);
    console.log(`  ❌ ${name}\n     ${msg}`);
  }
}

process.on("beforeExit", () => {
  if (passed + failed === 0) return;
  console.log(`\n  ${failed === 0 ? "🎉" : "🔧"} ${passed}/${passed + failed} test o'tdi`);
  if (failed > 0) process.exitCode = 1;
});
