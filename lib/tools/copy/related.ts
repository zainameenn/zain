// Related tools for every tool page (December 2026 arrangement). Each page gets 3 or 4 tools from its
// clusters, nearest job first. The page templates filter the list to live tools.

const BIO: Record<string, string> = {
  instagram: "instagram-bio-generator",
  tiktok: "tiktok-bio-generator",
  twitter: "twitter-bio-generator",
  threads: "threads-bio-generator",
  facebook: "facebook-bio-generator",
};
const CAPTION: Record<string, string> = {
  instagram: "instagram-caption-generator",
  tiktok: "tiktok-caption-generator",
  facebook: "facebook-caption-generator",
};
const YOUTUBE = [
  "youtube-title-generator",
  "youtube-description-generator",
  "youtube-chapters-generator",
  "youtube-thumbnail-text-generator",
  "youtube-shorts-script-generator",
  "youtube-video-script-generator",
];
const KEYWORD_FLOW = [
  "seo-search-intent-classifier",
  "seo-keyword-cluster-generator",
  "keyword-to-page-mapper",
  "seo-content-gap-planner",
  "seo-content-brief-generator",
  "internal-link-opportunity-finder",
];

/** Clusters where every tool links to the others, nearest in the list first. */
const LISTS: string[][] = [
  ["pinterest-title-generator", "pinterest-description-generator", "etsy-title-generator", "social-media-content-calendar-generator"],
  ["seo-title-generator", "meta-description-generator", "open-graph-tags-generator", "website-metadata-extractor"],
  ["robots-txt-generator", "robots-txt-tester", "llms-txt-generator", "xml-sitemap-generator"],
  ["xml-sitemap-generator", "xml-sitemap-validator", "sitemap-url-status-checker", "robots-txt-generator"],
  ["canonical-url-checker", "redirect-chain-checker", "broken-link-checker", "hreflang-tag-generator"],
  ["local-business-schema-generator", "product-schema-generator", "json-ld-schema-validator"],
  ["website-seo-checker", "website-audit-tool", "broken-link-checker", "website-metadata-extractor"],
  ["local-service-page-outline-generator", "local-seo-keyword-modifier-generator", "local-business-faq-generator", "local-business-schema-generator", "google-review-link-generator"],
  ["utm-link-builder", "google-ads-negative-keyword-generator", "marketing-roi-calculator", "break-even-roas-calculator"],
  ["marketing-plan-generator", "social-media-content-calendar-generator", "startup-launch-checklist-generator"],
  ["etsy-title-generator", "product-description-generator", "etsy-fee-calculator", "etsy-offsite-ads-calculator", "etsy-shop-announcement-generator", "etsy-shop-about-section-generator", "etsy-shop-name-generator"],
  ["shopify-product-title-generator", "shopify-collection-description-generator", "shopify-sku-generator", "shopify-abandoned-checkout-email-generator", "shopify-profit-margin-calculator", "shopify-store-name-generator"],
  ["linkedin-headline-generator", "linkedin-about-section-generator", "linkedin-experience-description-generator", "linkedin-skills-generator"],
  ["linkedin-post-generator", "linkedin-comment-generator", "linkedin-headline-generator"],
  ["business-name-generator", "business-slogan-generator", "domain-name-ideas-generator", "saas-product-name-generator"],
  ["etsy-shop-name-generator", "shopify-store-name-generator", "business-name-generator"],
  ["instagram-username-generator", "tiktok-username-generator", "instagram-bio-generator", "tiktok-bio-generator"],
  ["youtube-channel-name-generator", "podcast-name-generator", "newsletter-name-generator", "blog-name-generator"],
  ["website-hero-headline-generator", "saas-value-proposition-generator", "landing-page-copy-generator", "elevator-pitch-generator", "ab-test-sample-size-calculator"],
  ["product-hunt-launch-copy-generator", "startup-launch-checklist-generator", "changelog-entry-generator", "landing-page-copy-generator"],
  ["email-preheader-generator", "shopify-abandoned-checkout-email-generator"],
  ["reddit-post-formatter", "reddit-title-analyzer", "reddit-engagement-calculator", "reddit-ban-appeal-generator"],
  ["reddit-ad-cost-calculator", "marketing-roi-calculator", "customer-acquisition-cost-calculator"],
  ["customer-acquisition-cost-calculator", "ltv-cac-ratio-calculator", "mrr-calculator", "customer-retention-rate-calculator", "startup-runway-calculator", "pricing-page-analyzer"],
];

/** Candidates from the special clusters, already in order. */
function special(slug: string): string[] {
  const out: string[] = [];
  const bio = Object.entries(BIO).find(([, s]) => s === slug);
  if (bio) {
    const others = Object.values(BIO).filter((s) => s !== slug);
    const i = Object.values(BIO).indexOf(slug);
    const near = others.sort((a, b) => Math.abs(Object.values(BIO).indexOf(a) - i) - Math.abs(Object.values(BIO).indexOf(b) - i));
    // Two other platform bios and the same platform's caption tool; a third bio where there is no caption tool.
    out.push(...near.slice(0, CAPTION[bio[0]] ? 2 : 3));
    if (CAPTION[bio[0]]) out.push(CAPTION[bio[0]]);
  }
  const cap = Object.entries(CAPTION).find(([, s]) => s === slug);
  if (cap) out.push(BIO[cap[0]], ...Object.values(CAPTION).filter((s) => s !== slug), "social-media-content-calendar-generator");
  const y = YOUTUBE.indexOf(slug);
  if (y >= 0) out.push(...byDistance(YOUTUBE, y));
  const k = KEYWORD_FLOW.indexOf(slug);
  if (k >= 0) out.push(...byDistance(KEYWORD_FLOW, k)); // neighbors first, then the next steps out
  if (slug === "shopify-profit-margin-calculator") out.push("break-even-roas-calculator", "marketing-roi-calculator");
  if (slug === "break-even-roas-calculator") out.push("shopify-profit-margin-calculator", "marketing-roi-calculator");
  return out;
}

const byDistance = (list: string[], i: number) =>
  list
    .map((s, j) => [s, Math.abs(j - i)] as const)
    .filter(([, d]) => d > 0)
    .sort((a, b) => a[1] - b[1])
    .map(([s]) => s);

/** 3 or 4 related slugs for a tool page, nearest job first (special clusters, then list clusters). */
export function relatedSlugs(slug: string, isLive: (s: string) => boolean = () => true, fallback: string[] = []): string[] {
  const seen = new Set<string>([slug]);
  const out: string[] = [];
  const add = (s: string) => {
    if (out.length >= 4 || seen.has(s) || !isLive(s)) return;
    seen.add(s);
    out.push(s);
  };
  special(slug).forEach(add);
  // Interleave list clusters so a tool in two clusters takes the nearest job from each first.
  const lists = LISTS.filter((l) => l.includes(slug)).map((l) => byDistance(l, l.indexOf(slug)));
  for (let r = 0; lists.some((l) => r < l.length); r++) for (const l of lists) if (l[r]) add(l[r]);
  // A small cluster tops up from the page's previous related tools, so every page shows at least 3.
  for (const s of fallback) if (out.length < 3) add(s);
  return out;
}
