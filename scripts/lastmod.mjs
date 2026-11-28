// Writes lib/lastmod.json: the date each page's content last changed, from git history. The XML sitemap uses
// these dates as <lastmod>. Pages with no known date get no <lastmod> at all, rather than a made up one.
// Redeploying never changes a date; only a commit that changes what a page shows does.
//
// Modes:
//   node scripts/lastmod.mjs          Recompute every date from full history (npm run lastmod). Runs before each
//                                     build; on a shallow clone (Vercel) it keeps the committed file.
//   node scripts/lastmod.mjs --head   Used by .githooks/post-commit: dates only the pages the last commit changed,
//                                     using that commit's date, and lists them.
//
// What counts: fixed pages use their `files` in lib/site-pages.ts. Each tool is dated by files named after its
// slug, plus lines containing "<slug>" added or removed in shared tool content (TOOL_FILES). Non-visible code is
// excluded there, so prompt, API or fetch helper changes never move a date.

import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const OUT = "lib/lastmod.json";
const HEAD_MODE = process.argv.includes("--head");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 30 }).trim();

if (!HEAD_MODE) {
  try {
    if (git("rev-parse", "--is-shallow-repository") === "true") {
      console.log("lastmod: shallow clone, keeping the committed lib/lastmod.json");
      process.exit(0);
    }
  } catch {
    console.log("lastmod: no git here, keeping the committed lib/lastmod.json");
    process.exit(0);
  }
}

// ---------- What each page is made of ----------
const src = readFileSync("lib/site-pages.ts", "utf8");
const pages = [...src.matchAll(/path: "([^"]+)"[^\n]*?files: \[([^\]]*)\]/g)].map((m) => ({ path: m[1], files: [...m[2].matchAll(/"([^"]+)"/g)].map((f) => f[1]) }));
const caseSlugs = [...readFileSync("app/case-studies/_data/index.ts", "utf8").matchAll(/import \{ (\w+) \} from "\.\/(\w+)"/g)].map((m) => m[2]).filter((s) => s !== "types");
for (const slug of caseSlugs) pages.push({ path: `/case-studies/${slug}`, files: [`app/case-studies/${slug}`, `app/case-studies/_data/${slug}.ts`, "app/case-studies/_components"] });

const toolSpec = [...src.match(/TOOL_FILES = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map((f) => f[1]);
const toolInc = toolSpec.filter((f) => !f.startsWith("!"));
const toolExc = toolSpec.filter((f) => f.startsWith("!")).map((f) => f.slice(1));
const under = (f, s) => s === f || s.startsWith(f.replace(/\/$/, "") + "/");
const excluded = (s) => toolExc.some((e) => (e.startsWith("*") ? s.endsWith(e.slice(1)) : under(e, s)));
const isToolContent = (s) => toolInc.some((f) => under(f, s)) && !excluded(s);

// Tool slugs: folders under app/tools and every `slug: "..."` in tool content files.
const fixedPaths = new Set(pages.map((p) => p.path));
const slugs = new Set();
for (const d of readdirSync("app/tools", { withFileTypes: true })) if (d.isDirectory() && /^[a-z0-9-]+$/.test(d.name)) slugs.add(d.name);
for (const f of git("ls-files", "app/tools", "lib/tools").split("\n").filter(isToolContent)) {
  try {
    for (const m of readFileSync(f, "utf8").matchAll(/slug: "([a-z0-9-]+)"/g)) slugs.add(m[1]);
  } catch {}
}
for (const s of [...slugs]) if (fixedPaths.has(`/tools/${s}`)) slugs.delete(s);

// A file "belongs" to a tool when its folder or file name is the slug.
const pathSlug = (file) => file.split("/").flatMap((part) => [part, part.replace(/\.[a-z]+$/i, "")]).find((p) => slugs.has(p));

// ---------- Read one stream of `git log -p` and record dates ----------
// Returns { date, file, lines[] } chunks per commit and file.
function* chunks(args) {
  const text = git("log", "-p", "-U0", "--no-renames", "--no-color", "--format=@@@%cs", ...args);
  let date = null, file = null, lines = [];
  const flush = function* () { if (date && file) yield { date, file, lines }; lines = []; };
  for (const line of text.split("\n")) {
    if (line.startsWith("@@@")) { yield* flush(); date = line.slice(3); file = null; }
    else if (line.startsWith("diff --git ")) { yield* flush(); file = line.split(" b/").pop(); }
    else if ((line[0] === "+" || line[0] === "-") && !line.startsWith("+++") && !line.startsWith("---")) lines.push(line);
  }
  yield* flush();
}

const touchedTools = ({ file, lines }) => {
  if (!isToolContent(file)) return [];
  // A tool's own file dates only that tool: links to other tools inside it are part of this page.
  const own = pathSlug(file);
  if (own) return [own];
  // Shared files: only an entry's identifier counts (slug: "x" or a "x": key), not links or related lists.
  const hit = new Set();
  for (const l of lines) for (const m of l.matchAll(/(?:slug: "([a-z0-9-]+)"|"([a-z0-9-]+)"\s*:)/g)) { const s = m[1] ?? m[2]; if (slugs.has(s)) hit.add(s); }
  return [...hit];
};
const touchedPages = (file) => pages.filter((p) => p.files.length && p.files.some((f) => under(f, file))).map((p) => p.path);

let prev = {};
try { prev = JSON.parse(readFileSync(OUT, "utf8")); } catch {}
delete prev["/tools/*"];
const out = HEAD_MODE ? { ...prev } : {};
const bump = (path, date) => { if (!out[path] || out[path] < date) out[path] = date; };

if (HEAD_MODE) {
  // Only the last commit. Merge commits have no single diff and are skipped.
  if (git("rev-list", "--parents", "-n", "1", "HEAD").split(" ").length > 2) process.exit(0);
  const date = git("log", "-1", "--format=%cs");
  for (const c of chunks(["-1", "HEAD", "--", "app", "lib", "content"])) {
    for (const p of touchedPages(c.file)) out[p] = date;
    for (const s of touchedTools(c)) out[`/tools/${s}`] = date;
  }
} else {
  for (const p of pages) {
    if (!p.files.length) continue;
    const d = git("log", "-1", "--format=%cs", "--", ...p.files.map((f) => `:(literal)${f}`));
    if (d) out[p.path] = d;
  }
  for (const c of chunks(["--", "app/tools", "lib/tools"])) for (const s of touchedTools(c)) bump(`/tools/${s}`, c.date);
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
const changed = Object.keys({ ...sorted, ...prev }).filter((k) => sorted[k] !== prev[k]);
const next = JSON.stringify(sorted, null, 2) + "\n";
if (JSON.stringify(prev) !== JSON.stringify(sorted) || HEAD_MODE) writeFileSync(OUT, next);
console.log(`lastmod: ${Object.keys(sorted).length} pages dated, ${changed.length} changed`);
for (const k of changed) console.log(`  ${k}: ${prev[k] ?? "(none)"} -> ${sorted[k] ?? "(none)"}`);
