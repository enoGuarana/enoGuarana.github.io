// Smoke test for the static site: no build, no dependencies. Run: node tests/smoke.mjs
import { readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

let failures = 0;
const ok = (c, msg) => { if (!c) { failures++; console.error("FAIL  " + msg); } else console.log("ok    " + msg); };
const read = (f) => readFileSync(f, "utf8");

// 1. JavaScript syntax
for (const f of ["app.js", "data.js", "graph.js", "wumpus.js", "analytics.js", "fx.js"]) {
  try { execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); ok(true, `${f} parses`); }
  catch (e) { ok(false, `${f} parses: ${e.stderr}`); }
}

// 2. Data integrity
const win = {}; vm.runInNewContext(read("data.js"), { window: win });
const ids = new Set(win.PROJECTS.map((p) => p.id));
ok(ids.size === win.PROJECTS.length, `project ids are unique (${ids.size})`);
ok(win.EXPERIENCE.every((e) => (e.projects || []).every((p) => ids.has(p))), "experience -> project references resolve");
ok(win.CASES.every((c) => !c.project || ids.has(c.project)), "case studies -> project references resolve");
ok(win.CASES.every((c) => ["s", "t", "a", "r"].every((k) => c[k]?.pt && c[k]?.en)), "case studies have PT and EN for S/T/A/R");
ok(win.EXPERIENCE.every((e) => /^\d{4}-\d{2}$/.test(e.start) && (!e.end || /^\d{4}-\d{2}$/.test(e.end))), "experience dates are YYYY-MM");

// 3. HTML structure and links
const html = read("index.html");
for (const id of ["work", "cases", "graph", "playground", "about", "timeline", "recs", "writing", "contact"])
  ok(html.includes(`id="${id}"`), `index.html has #${id}`);
const local = [...html.matchAll(/(?:src|href)="(?!https?:|#|mailto:|data:)([^"?#]+)/g)].map((m) => m[1]);
for (const f of new Set(local)) ok(existsSync(f), `local file exists: ${f}`);

// 4. i18n: every data-i18n key is defined for both languages
const app = read("app.js");
for (const k of new Set([...html.matchAll(/data-i18n(?:-html|-placeholder)?="([^"]+)"/g)].map((m) => m[1]))) {
  const n = (app.match(new RegExp("(?:^|[^A-Za-z0-9_])" + k + ":", "g")) || []).length;
  ok(n >= 2, `i18n key "${k}" defined in PT and EN`);
}

// 5. Structured data and SEO files
try { const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1]); ok(ld["@type"] === "Person", "JSON-LD Person is valid JSON"); }
catch { ok(false, "JSON-LD parses"); }
ok(existsSync("sitemap.xml") && existsSync("robots.txt"), "sitemap.xml and robots.txt exist");
ok(statSync("assets/og.png").size > 20000, "og.png exists");

// 6. Resumes are one page
for (const f of ["assets/joao-enomoto-curriculo-pt.pdf", "assets/joao-enomoto-resume-en.pdf"]) {
  const pages = (readFileSync(f).toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  ok(pages === 1, `${f} has exactly 1 page (found ${pages})`);
}

// 7. Analytics never ships a placeholder and never tracks localhost
const an = read("analytics.js");
ok(/GC_CODE = "[a-z0-9-]+"/.test(an), "analytics GC_CODE is set");
ok(/localhost/.test(an), "analytics skips localhost");

if (failures) { console.error(`\n${failures} check(s) failed`); process.exit(1); }
console.log("\nall checks passed");
