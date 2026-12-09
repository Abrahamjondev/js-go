// npm run lc two-sum        → LeetCode, TypeScript
// npm run lcgo two-sum      → LeetCode, Go
// npm run js w01 [d3]       → JS drill (hafta, ixtiyoriy kun)
// npm run go w01 [D3]       → Go drill (hafta, ixtiyoriy kun)
// npm run status            → hammasining holati
import { readdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = join(import.meta.dirname, "..");
const [mode, arg, sub] = process.argv.slice(2);

function walk(dir, pred, out = []) {
  if (!existsSync(dir)) return out;
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith("_") || d.name === "node_modules" || d.name === "ds") continue;
    const p = join(dir, d.name);
    if (d.isDirectory()) walk(p, pred, out);
    else if (pred(p)) out.push(relative(ROOT, p));
  }
  return out.sort();
}
const tsLC = () => walk(join(ROOT, "dsa/ts"), (p) => p.endsWith(".ts"));
const goLC = () => [...new Set(walk(join(ROOT, "dsa/go"), (p) => p.endsWith("_test.go")).map((p) => p.replace(/\/[^/]+$/, "")))];
const jsDrills = () => walk(join(ROOT, "js"), (p) => p.endsWith(".ts") && !p.endsWith(".types.ts"));
const goDrills = () => readdirSync(join(ROOT, "go"), { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "ds").map((d) => `go/${d.name}`).sort();

const run = (cmd, args, quiet = false, env = {}) => spawnSync(cmd, args, { cwd: ROOT, stdio: quiet ? "pipe" : "inherit", encoding: "utf8", env: { ...process.env, ...env } });
const pick = (list, q) => {
  const exact = list.find((f) => f.endsWith(`/${q}.ts`) || f.endsWith(`/${q}`));
  const m = exact ? [exact] : list.filter((f) => f.includes(q));
  if (m.length === 1) return m[0];
  console.log(m.length ? `Bir nechta topildi, aniqroq yozing:\n${m.join("\n")}` : `"${q}" topilmadi`);
  process.exit(1);
};
const need = () => { if (!arg) { console.log("Nomini yozing, masalan: npm run lc two-sum"); process.exit(1); } };

if (mode === "lc") { need(); const f = pick(tsLC(), arg); console.log(`▶ ${f}\n`); process.exit(run(process.execPath, [f]).status ?? 1); }
if (mode === "lcgo") { need(); const d = pick(goLC(), arg); console.log(`▶ ${d}\n`); process.exit(run("go", ["test", "-v", "-count=1", `./${d}/`]).status ?? 1); }
if (mode === "js") {
  need(); const f = pick(jsDrills(), arg); console.log(`▶ ${f}${sub ? `  (faqat ${sub})` : ""}\n`);
  process.exit(run(process.execPath, [f], false, sub ? { DAY: sub.toLowerCase() } : {}).status ?? 1);
}
if (mode === "go") {
  need(); const d = pick(goDrills(), arg); console.log(`▶ ${d}${sub ? `  (faqat ${sub})` : ""}\n`);
  process.exit(run("go", ["test", "-v", "-count=1", "-race", ...(sub ? ["-run", `^Test${sub.toUpperCase()}`] : []), `./${d}/`]).status ?? 1);
}
if (mode === "status") {
  const tsOk = tsLC().filter((f) => run(process.execPath, [f], true).status === 0).length;
  const goOk = goLC().filter((d) => run("go", ["test", "-count=1", `./${d}/`], true).status === 0).length;
  console.log(`LeetCode TS : ${tsOk}/${tsLC().length}`);
  console.log(`LeetCode Go : ${goOk}/${goLC().length}`);
  for (const f of jsDrills()) { const r = run(process.execPath, [f], true); const m = (r.stdout ?? "").match(/(\d+)\/(\d+) test/); console.log(`JS  ${f.padEnd(34)} ${m ? `${m[1]}/${m[2]}` : "?"}`); }
  for (const d of goDrills()) { const r = run("go", ["test", "-count=1", "-v", `./${d}/`], true); const out = r.stdout ?? ""; console.log(`Go  ${d.padEnd(34)} ${(out.match(/--- PASS/g) ?? []).length}/${(out.match(/--- (PASS|FAIL)/g) ?? []).length}`); }
  process.exit(0);
}
console.log("Ishlatish: npm run lc|lcgo|js|go <nom> [kun]   yoki   npm run status");
