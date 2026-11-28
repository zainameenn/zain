// Technical SEO regression checks. Read only: it fetches pages and never changes anything.
//
// Usage:
//   node scripts/seo-regression.mjs <baseUrl> [--prod]
//
// <baseUrl> is where pages are fetched (a preview URL, http://localhost:3000 or the live site). Every check
// compares against the canonical host in lib/site.ts. --prod adds the host variant checks (http/https,
// www/bare), which only make sense on the real domain.

import { readFileSync } from "node:fs";

const SITE_HOST = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8").match(/SITE_HOST = "([^"]+)"/)[1];
const SITE = `https://${SITE_HOST}`;
const BARE = SITE_HOST.replace(/^www\./, "");
const args = process.argv.slice(2);
const BASE = (args.find((a) => !a.startsWith("--")) ?? "http://localhost:3000").replace(/\/$/, "");
const PROD = args.includes("--prod");
// The Vercel protection bypass token comes only from the environment, so it never appears in a command or log.
const BYPASS = process.env.VERCEL_AUTOMATION_BYPASS_SECRET ?? "";
const HEADERS = { "user-agent": "Mozilla/5.0 (compatible; zainameen-seo-regression/1.0)", ...(BYPASS ? { "x-vercel-protection-bypass": BYPASS } : {}) };

const fails = [];
let passes = 0;
const check = (ok, label) => (ok ? passes++ : fails.push(label));
const get = (url, opts = {}) => fetch(url, { redirect: "manual", headers: HEADERS, ...opts });
const pick = (h, re) => (h.match(re) || [])[1] ?? "";
const pathOf = (loc) => loc.slice(SITE.length) || "/";
// Same URL: "https://host" equals "https://host/", and query parameters may come in any order.
const norm = (u) => { try { const x = new URL(u); x.searchParams.sort(); return x.href; } catch { return u; } };
const same = (a, b) => !!a && norm(a) === norm(b);

// 1. Sitemap
const sitemapRes = await get(`${BASE}/sitemap.xml`);
check(sitemapRes.status === 200, `sitemap.xml returns ${sitemapRes.status}`);
const xml = await sitemapRes.text();
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].slice(0, 10));
console.log(`sitemap: ${locs.length} URLs`);
for (const l of locs) check(l.startsWith(`${SITE}/`) || l === SITE, `sitemap loc not on ${SITE}: ${l}`);

// 2. Every sitemap URL: direct 200, self canonical, og:url, JSON-LD host, no noindex, one H1
async function page(loc) {
  const path = pathOf(loc);
  const r = await get(BASE + path);
  if (r.status !== 200) return check(false, `${path}: status ${r.status}${r.headers.get("location") ? " -> " + r.headers.get("location") : ""}`);
  check(true);
  const h = await r.text();
  const canonical = pick(h, /<link rel="canonical" href="([^"]+)"/);
  const og = pick(h, /<meta property="og:url" content="([^"]+)"/);
  const robots = pick(h, /<meta name="robots" content="([^"]+)"/) + " " + (r.headers.get("x-robots-tag") ?? "");
  check(same(canonical, loc), `${path}: canonical ${canonical || "(none)"} != ${loc}`);
  check(same(og, loc),`${path}: og:url ${og || "(none)"} != ${loc}`);
  check(!/noindex/i.test(robots), `${path}: noindex in sitemap URL (${robots.trim()})`);
  check((h.match(/<h1[\s>]/g) || []).length === 1, `${path}: H1 count is not 1`);
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const hosts = [...m[1].matchAll(/"(?:@id|url)":"(https?:\/\/[^/"]+)/g)].map((x) => x[1]).filter((x) => x.includes(BARE));
    for (const x of hosts) check(x === SITE, `${path}: JSON-LD uses ${x}`);
  }
}
for (let i = 0; i < locs.length; i += 8) await Promise.all(locs.slice(i, i + 8).map(page));

// 3. lastmod: real dates, not one build date
const distinct = new Set(lastmods);
check(lastmods.length > 0 && distinct.size > 1, `lastmod has ${distinct.size} distinct value(s); looks like a build date`);
const today = new Date().toISOString().slice(0, 10);
check(lastmods.filter((d) => d === today).length < lastmods.length / 2, `more than half of lastmod values are today (${today})`);
console.log(`lastmod: ${distinct.size} distinct dates, newest ${[...distinct].sort().pop()}`);

// 4. Old paths: one hop to the canonical host, query string kept
const OLD = [["/work", "/case-studies"], ["/services/seo", "/services/seo-specialist-for-saas"], ["/insights/category/saas-growth", "/blog?category=saas-growth"]];
for (const [from, to] of OLD) {
  const q = to.includes("?") ? "&utm_source=x" : "?utm_source=x";
  const r = await get(`${BASE}${from}?utm_source=x`);
  const loc = r.headers.get("location") ?? "";
  check([301, 308].includes(r.status) && same(loc, `${SITE}${to}${q}`), `${from}?utm_source=x: ${r.status} -> ${loc} (expected ${SITE}${to}${q})`);
}

// 5. The six image redirects that used to end in 404
const IMAGES = { "/assets/v9/g04.png": "/assets/v9/g04-forest.webp", "/assets/v9/g08.png": "/assets/v9/g08-forest.webp", "/assets/v9/g09.png": null, "/assets/v9/g10.png": "/assets/v9/g10-forest.webp", "/assets/v12/art-a.png": "/assets/v12/art-a-forest.webp", "/assets/v12/art-b.png": "/assets/v12/art-b-forest.webp" };
for (const [from, to] of Object.entries(IMAGES)) {
  const r = await get(BASE + from);
  const loc = r.headers.get("location") ?? "";
  if (to === null) check(r.status === 404, `${from}: expected a clean 404, got ${r.status} ${loc}`);
  else {
    check([301, 308].includes(r.status) && loc === SITE + to, `${from}: ${r.status} -> ${loc} (expected ${SITE + to})`);
    check((await get(BASE + to)).status === 200, `${to}: target does not return 200`);
  }
}

// 6. robots.txt, RSS and IndexNow key file
const robotsTxt = await (await get(`${BASE}/robots.txt`)).text();
check(robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`), "robots.txt Sitemap line is not on the canonical host");
const rss = await (await get(`${BASE}/changelog/rss.xml`)).text();
const rssLinks = [...rss.matchAll(/<link>([^<]+)<\/link>/g)].map((m) => m[1]);
check(rssLinks.length > 0 && rssLinks.every((l) => l.startsWith(SITE)), "RSS links not all on the canonical host");
const KEY = readFileSync(new URL("./indexnow.mjs", import.meta.url), "utf8").match(/KEY = "([^"]+)"/)[1];
check((await get(`${BASE}/${KEY}.txt`)).status === 200, "IndexNow key file is not served");

// 7. Host variants (production only): every variant reaches the canonical URL in one hop. The one accepted
// exception (Zain, Nov 29, 2026): http://<bare> takes two, because Vercel upgrades to https before the domain
// redirect. That exact chain passes and is reported; any other shape fails.
const notes = [];
if (PROD) {
  const isRedirect = (r) => [301, 308].includes(r.status);
  for (const path of ["/", "/tools", "/services/seo-specialist-for-saas?utm_source=x"]) {
    const want = SITE + path;
    for (const variant of [`http://${BARE}`, `https://${BARE}`, `http://${SITE_HOST}`]) {
      const r = await get(variant + path);
      let loc = r.headers.get("location") ?? "";
      let hops = 1;
      if (variant === `http://${BARE}` && isRedirect(r) && loc === `https://${BARE}${path}`) {
        const r2 = await get(loc);
        loc = isRedirect(r2) ? r2.headers.get("location") ?? "" : "";
        hops = 2;
      }
      const ok = isRedirect(r) && loc === want;
      const final = ok ? (await get(loc)).status : 0;
      check(ok && final === 200, `${variant}${path}: ${r.status} -> ${loc} -> ${final} (expected ${want})`);
      if (ok && hops === 2) notes.push(`${variant}${path}: 2 hops (accepted)`);
    }
  }
}

// 8. Index hygiene (Release 2): noindexed URLs stay live and crawlable but carry noindex,follow and stay out of
// the sitemap. Indexable tools are in the sitemap. Query URLs canonicalize to the clean path. Tool counts agree.
const NOINDEX_TOOLS = [...readFileSync(new URL("../lib/tools/indexable.ts", import.meta.url), "utf8").match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
const changelogPaths = rssLinks.map((l) => l.slice(SITE.length)).filter((p) => /^\/changelog\/[^/]+$/.test(p));
check(changelogPaths.length > 0, "no changelog entries found in the RSS feed");
const noindexPaths = [...NOINDEX_TOOLS.map((s) => `/tools/${s}`), ...changelogPaths];
const disallows = [...robotsTxt.split(/\n(?=User-Agent:)/i)].filter((g) => /User-Agent:\s*\*/i.test(g)).flatMap((g) => [...g.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]));
const locSet = new Set(locs);
async function noindexed(path) {
  const r = await get(BASE + path);
  check(r.status === 200, `${path}: noindexed page returns ${r.status}`);
  if (r.status !== 200) return;
  const h = await r.text();
  const robots = pick(h, /<meta name="robots" content="([^"]+)"/);
  check(/noindex/i.test(robots) && /(^|,\s*)follow/i.test(robots), `${path}: robots meta is "${robots}", expected noindex, follow`);
  check(!locSet.has(SITE + path), `${path}: noindexed page is in the sitemap`);
  check(!disallows.some((d) => path.startsWith(d)), `${path}: blocked by robots.txt`);
}
for (let i = 0; i < noindexPaths.length; i += 8) await Promise.all(noindexPaths.slice(i, i + 8).map(noindexed));
console.log(`noindexed: ${noindexPaths.length} URLs (${NOINDEX_TOOLS.length} tools, ${changelogPaths.length} changelog entries)`);
check(locSet.has(`${SITE}/changelog`), "/changelog is missing from the sitemap");

for (const q of ["/blog?category=saas-growth", "/blog?page=2", "/tools?cat=seo"]) {
  const r = await get(BASE + q);
  if (r.status !== 200) continue;
  const canonical = pick(await r.text(), /<link rel="canonical" href="([^"]+)"/);
  check(same(canonical, SITE + q.split("?")[0]), `${q}: canonical ${canonical || "(none)"} is not the clean path`);
}

const hub = await (await get(`${BASE}/tools`)).text();
const footerCount = Number((hub.match(/Free Tools<span[^>]*>(\d+)/) || [])[1]);
const sitemapTools = locs.filter((l) => /\/tools\/[a-z0-9-]+$/.test(l) && !l.endsWith("/tools/seo")).length;
check(!/In development \(/.test(hub), "/tools still offers an In development filter");
check(footerCount === sitemapTools + NOINDEX_TOOLS.length, `footer tool count ${footerCount} != published tools ${sitemapTools + NOINDEX_TOOLS.length} (sitemap ${sitemapTools} + noindexed ${NOINDEX_TOOLS.length})`);
const hubLinks = new Set([...hub.matchAll(/href="\/tools\/([a-z0-9-]+)"/g)].map((m) => m[1]));
for (const s of NOINDEX_TOOLS) check(hubLinks.has(s), `/tools hub no longer links ${s}`);

for (const n of notes) console.log(`note: ${n}`);
console.log(`\n${passes} passed, ${fails.length} failed`);
for (const f of fails) console.log(`  FAIL ${f}`);
process.exit(fails.length ? 1 : 0);
