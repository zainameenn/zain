// Writes lib/lastmod.json: the date each page's source files last changed on master, from git history.
// The XML sitemap uses these dates as <lastmod>. Pages with no known date get no <lastmod> at all,
// rather than a made up one. Redeploying never changes a date; only a real content commit does.
//
// Runs before every build (prebuild). If the checkout has no full git history (shallow clones on
// some build servers), it keeps the committed file instead of writing worse data.
// Run it yourself with: npm run lastmod

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const OUT = "lib/lastmod.json";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

try {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    // Vercel clones with shallow history. Fetch the rest so dates come from real commits, not the build.
    try {
      execFileSync("git", ["fetch", "--unshallow", "--quiet"], { stdio: "ignore", timeout: 120000 });
      console.log("lastmod: fetched full git history");
    } catch {}
    if (git("rev-parse", "--is-shallow-repository") === "true") {
      console.log("lastmod: shallow clone and history could not be fetched, keeping the committed lib/lastmod.json");
      process.exit(0);
    }
  }
} catch {
  console.log("lastmod: no git here, keeping the committed lib/lastmod.json");
  process.exit(0);
}

// The page list lives in TypeScript; read the paths and file lists out of it without a TS loader.
const src = readFileSync("lib/site-pages.ts", "utf8");
const pages = [...src.matchAll(/path: "([^"]+)"[^\n]*?files: \[([^\]]*)\]/g)].map((m) => ({ path: m[1], files: [...m[2].matchAll(/"([^"]+)"/g)].map((f) => f[1]) }));
const caseSlugs = [...readFileSync("app/case-studies/_data/index.ts", "utf8").matchAll(/import \{ (\w+) \} from "\.\/(\w+)"/g)].map((m) => m[2]).filter((s) => s !== "types");
const toolFiles = [...src.match(/TOOL_FILES = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map((f) => f[1]);

// With --staged (run by the pre-commit hook), files in the commit being made count as changed today, because
// that commit is not in git history yet. Vercel builds from a shallow clone and keeps the committed file, so the
// hook is what keeps the sitemap dates real.
const STAGED = process.argv.includes("--staged") ? git("diff", "--cached", "--name-only").split("\n").filter(Boolean) : [];
const TODAY = new Date().toLocaleDateString("en-CA");
const touched = (files) => {
  const hit = (f, s) => s === f || s.startsWith(f.replace(/\/$/, "") + "/");
  const inc = files.filter((f) => !f.startsWith("!"));
  const exc = files.filter((f) => f.startsWith("!")).map((f) => f.slice(1));
  return STAGED.some((s) => inc.some((f) => hit(f, s)) && !exc.some((f) => hit(f, s)));
};

const lastChange = (files) => {
  if (!files.length) return null;
  if (touched(files)) return TODAY;
  try {
    return git("log", "-1", "--format=%cs", "--", ...files.map((f) => (f.startsWith("!") ? `:(exclude,literal)${f.slice(1)}` : `:(literal)${f}`))) || null;
  } catch {
    return null;
  }
};

const out = {};
for (const p of pages) {
  const d = lastChange(p.files);
  if (d) out[p.path] = d;
}
for (const slug of caseSlugs) {
  const d = lastChange([`app/case-studies/${slug}`, `app/case-studies/_data/${slug}.ts`, "app/case-studies/_components"]);
  if (d) out[`/case-studies/${slug}`] = d;
}
const tools = lastChange(toolFiles);
if (tools) out["/tools/*"] = tools;

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
const next = JSON.stringify(sorted, null, 2) + "\n";
let prev = "";
try {
  prev = readFileSync(OUT, "utf8");
} catch {}
if (prev !== next) writeFileSync(OUT, next);
console.log(`lastmod: ${Object.keys(sorted).length} pages dated${prev === next ? " (unchanged)" : ""}`);
