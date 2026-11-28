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

// Files that belong to one tool but aren't named after its slug. Every visible change in them dates that tool only.
const FILE_OWNERS = {
  "lib/tools/families/bio-facebook.ts": "facebook-bio-generator",
  "lib/tools/families/bio-instagram.ts": "instagram-bio-generator",
  "lib/tools/families/bio-threads.ts": "threads-bio-generator",
  "lib/tools/families/bio-tiktok.ts": "tiktok-bio-generator",
  "lib/tools/families/bio-x.ts": "twitter-bio-generator",
  "lib/tools/families/caption-facebook.ts": "facebook-caption-generator",
  "lib/tools/families/caption-instagram.ts": "instagram-caption-generator",
  "lib/tools/families/caption-instagram-examples.ts": "instagram-caption-generator",
  "lib/tools/families/caption-tiktok.ts": "tiktok-caption-generator",
  "lib/tools/families/title-youtube.ts": "youtube-title-generator",
  "lib/tools/families/etsy-title-choices.ts": "etsy-title-generator",
  "lib/tools/families/facebook-bio-choices.ts": "facebook-bio-generator",
  "lib/tools/families/facebook-caption-choices.ts": "facebook-caption-generator",
  "lib/tools/families/tiktok-bio-choices.ts": "tiktok-bio-generator",
  "lib/tools/families/x-bio-choices.ts": "twitter-bio-generator",
  "lib/tools/families/youtube-channel-name-choices.ts": "youtube-channel-name-generator",
  "app/tools/_kit/ElevatorPitch.tsx": "elevator-pitch-generator",
  "app/tools/_kit/LaunchChecklist.tsx": "startup-launch-checklist-generator",
  "app/tools/_kit/MarketingRoi.tsx": "marketing-roi-calculator",
  "app/tools/_kit/PricingAnalyzer.tsx": "pricing-page-analyzer",
  "app/tools/_kit/RedditAdCost.tsx": "reddit-ad-cost-calculator",
  "app/tools/_kit/RedditAppeal.tsx": "reddit-ban-appeal-generator",
  "app/tools/_kit/RedditEngagement.tsx": "reddit-engagement-calculator",
  "app/tools/_kit/RedditFormatter.tsx": "reddit-post-formatter",
  "app/tools/_kit/RedditTitle.tsx": "reddit-title-analyzer",
  "app/tools/_kit/StartupRunway.tsx": "startup-runway-calculator",
};

// Shared files that pick each tool's content by a short key instead of the slug. A changed line counts for the
// tool whose entry encloses it: a one line entry ("post: ART.linkedinPost") or a block holding kind/platform.
const LINKEDIN = { post: "linkedin-post-generator", comment: "linkedin-comment-generator", headline: "linkedin-headline-generator", about: "linkedin-about-section-generator", experience: "linkedin-experience-description-generator", skills: "linkedin-skills-generator" };
const linkedinKey = {
  line: (l) => [...l.matchAll(/(?:^\s*|[{,]\s*)(post|comment|headline|about|experience|skills): /g)].map((m) => LINKEDIN[m[1]]),
  block: (t) => { const m = t.match(/kind: "(\w+)"/); return m ? LINKEDIN[m[1]] : null; },
};
const field = (t, k) => (t.match(new RegExp(`\\b${k}: "([^"]+)"`)) || [])[1];
const KEYED_FILES = {
  "app/tools/_linkedin/LinkedInPage.tsx": linkedinKey,
  "app/tools/_linkedin/LinkedInTool.tsx": linkedinKey,
  "app/tools/_linkedin/content.ts": linkedinKey,
  "lib/tools/families/linkedin-choices.ts": linkedinKey,
  "lib/tools/families/bio.ts": { line: () => [], block: (t) => { const p = field(t, "seoPlatform") ?? field(t, "platform"); return p ? `${p.toLowerCase()}-bio-generator` : null; } },
  "lib/tools/families/caption.ts": { line: () => [], block: (t) => { const p = field(t, "platform"), o = field(t, "output"); return p && o ? `${p}-${o}-generator`.toLowerCase() : null; } },
  "lib/tools/families/title.ts": { line: () => [], block: (t) => { const p = field(t, "platform"); return p ? `${p.toLowerCase()}-title-generator` : null; } },
};
for (const s of [...Object.values(FILE_OWNERS), ...Object.values(LINKEDIN)]) if (!slugs.has(s)) console.log(`lastmod: warning, unknown tool slug ${s}`);

// A file "belongs" to a tool when it is listed above or its folder or file name is the slug.
const pathSlug = (file) => FILE_OWNERS[file] ?? file.split("/").flatMap((part) => [part, part.replace(/\.[a-z]+$/i, "")]).find((p) => slugs.has(p));

// ---------- Read one stream of `git log -p` and record dates ----------
// Returns { date, file, lines[] } chunks per commit and file. Lines keep their diff prefix (" ", "+" or "-");
// context lines only appear when the log is run with full context (keyed files).
function* chunks(args, context = 0) {
  const text = git("log", "-p", `-U${context}`, "--no-renames", "--no-color", "--format=@@@%cs", ...args);
  let date = null, file = null, lines = [], body = false;
  const flush = function* () { if (date && file) yield { date, file, lines }; lines = []; };
  for (const line of text.split("\n")) {
    if (line.startsWith("@@@")) { yield* flush(); date = line.slice(3); file = null; body = false; }
    else if (line.startsWith("diff --git ")) { yield* flush(); file = line.split(" b/").pop(); body = false; }
    else if (line.startsWith("@@ ")) body = true;
    else if (body && (line[0] === "+" || line[0] === "-" || line[0] === " ")) lines.push(line);
  }
  yield* flush();
}
const changedLines = (lines) => lines.filter((l) => l[0] === "+" || l[0] === "-");

// For a keyed file seen with full context: which tools' entries do the changed lines sit in?
const keyedTools = (key, lines) => {
  const indent = (l) => l.slice(1).search(/\S/);
  const hit = new Set();
  lines.forEach((l, i) => {
    if (l[0] === " " || !l.slice(1).trim()) return;
    for (const s of key.line(l.slice(1))) hit.add(s);
    // Walk out through the enclosing blocks; the first one that names a tool wins.
    let level = indent(l);
    for (let j = i - 1; j >= 0 && level > 0; j--) {
      const t = lines[j].slice(1);
      if (!t.trim() || indent(lines[j]) >= level || !/[{[(]\s*$/.test(t)) continue;
      level = indent(lines[j]);
      let end = j + 1;
      while (end < lines.length && (!lines[end].slice(1).trim() || indent(lines[end]) > level)) end++;
      const s = key.block(lines.slice(j, end).map((x) => x.slice(1)).join("\n"));
      if (s) { hit.add(s); break; }
    }
  });
  return [...hit].filter((s) => slugs.has(s));
};

const touchedTools = ({ file, lines: all }) => {
  if (!isToolContent(file)) return [];
  if (KEYED_FILES[file]) return keyedTools(KEYED_FILES[file], all);
  const lines = changedLines(all);
  // A tool's own file dates only that tool: links to other tools inside it are part of this page.
  const own = pathSlug(file);
  if (own) return [own];
  // Shared files: only an entry's identifier counts (slug: "x" or a "x": key), not links or related lists.
  const hit = new Set();
  for (const l of lines) for (const m of l.matchAll(/(?:slug: "([a-z0-9-]+)"|"([a-z0-9-]+)"\s*:)/g)) { const s = m[1] ?? m[2]; if (slugs.has(s)) hit.add(s); }
  return [...hit];
};
const keyedExcludes = Object.keys(KEYED_FILES).map((f) => `:(exclude,literal)${f}`);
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
  for (const c of chunks(["-1", "HEAD", "--", "app", "lib", "content", ...keyedExcludes])) {
    for (const p of touchedPages(c.file)) out[p] = date;
    for (const s of touchedTools(c)) out[`/tools/${s}`] = date;
  }
  for (const c of chunks(["-1", "HEAD", "--", ...Object.keys(KEYED_FILES)], 100000)) for (const s of touchedTools(c)) out[`/tools/${s}`] = date;
} else {
  for (const p of pages) {
    if (!p.files.length) continue;
    const d = git("log", "-1", "--format=%cs", "--", ...p.files.map((f) => `:(literal)${f}`));
    if (d) out[p.path] = d;
  }
  for (const c of chunks(["--", "app/tools", "lib/tools", ...keyedExcludes])) for (const s of touchedTools(c)) bump(`/tools/${s}`, c.date);
  for (const c of chunks(["--", ...Object.keys(KEYED_FILES)], 100000)) for (const s of touchedTools(c)) bump(`/tools/${s}`, c.date);
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
const changed = Object.keys({ ...sorted, ...prev }).filter((k) => sorted[k] !== prev[k]);
const next = JSON.stringify(sorted, null, 2) + "\n";
if (JSON.stringify(prev) !== JSON.stringify(sorted) || HEAD_MODE) writeFileSync(OUT, next);
console.log(`lastmod: ${Object.keys(sorted).length} pages dated, ${changed.length} changed`);
for (const k of changed) console.log(`  ${k}: ${prev[k] ?? "(none)"} -> ${sorted[k] ?? "(none)"}`);
