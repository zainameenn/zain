import { BIO_PLATFORMS, bioPage } from "./families/bio";
import { isToolIndexable } from "./indexable";
import { CAPTION_PLATFORMS, captionPage } from "./families/caption";
import { TITLE_PLATFORMS, titlePage } from "./families/title";
import { ETSY_TITLE, PRODUCT_DESCRIPTION } from "./pages/ecommerce";
import { ABOUT, COMMENT, HEADLINE, POST } from "./pages/linkedin";
import { CALENDAR, MARKETING_PLAN } from "./pages/planning";
import { META_DESCRIPTION, SEO_TITLE, UTM_BUILDER } from "./pages/seo";
import { TOOL_META } from "./meta";
import { copyOf, splitH1 } from "./copy";
import { KIT, KIT_SLUGS, type KitSlug } from "./kit/content";
import type { ToolGroup, ToolPage } from "./types";
import { V3_PAGES } from "./v3/pages";
import { metaDescriptionPage, seoTitlePage } from "./families/writers";
import { contentCalendarPage, linkedinCommentPage, marketingPlanPage, utmBuilderPage } from "./families/writers-final";
import { etsyTitlePage, linkedinAboutPage, linkedinHeadlinePage, linkedinPostPage, productDescriptionPage } from "./families/writers-more";

// Every tool page, keyed by slug. Family pages are built from one family config plus a platform override.
const PAGES: ToolPage[] = [
  ...BIO_PLATFORMS.map(bioPage),
  ...CAPTION_PLATFORMS.map(captionPage),
  ...TITLE_PLATFORMS.map(titlePage),
  contentCalendarPage(CALENDAR),
  marketingPlanPage(MARKETING_PLAN),
  seoTitlePage(SEO_TITLE),
  metaDescriptionPage(META_DESCRIPTION),
  utmBuilderPage(UTM_BUILDER),
  etsyTitlePage(ETSY_TITLE),
  productDescriptionPage(PRODUCT_DESCRIPTION),
  linkedinHeadlinePage(HEADLINE),
  linkedinAboutPage(ABOUT),
  linkedinPostPage(POST),
  linkedinCommentPage(COMMENT),
  ...V3_PAGES,
  // November 2026: two new LinkedIn tools. Their own folders render the page (app/tools/_linkedin); these
  // entries only list them in the hub, menu, sitemap and related links, so they borrow the headline page's shape.
  linkedinStub("linkedin-experience-description-generator", "LinkedIn Experience Description Generator", "LinkedIn experience description generator"),
  linkedinStub("linkedin-skills-generator", "LinkedIn Skills Generator", "free LinkedIn skills generator"),
  // November 2026 batch: own pages in app/tools/<slug>, copy in lib/tools/kit/content.ts.
  ...KIT_SLUGS.map(kitStub),
];

/** Registry entry for a page built on the shared kit template, so the hub, sitemap and related links see it. */
function kitStub(slug: KitSlug): ToolPage {
  const c = KIT[slug];
  const group: ToolGroup = c.category.id === "reddit-writing" ? "RedditWriting" : c.category.id === "reddit-calculators" ? "RedditNumbers" : "Startup";
  return { ...linkedinHeadlinePage(HEADLINE), slug, name: c.name, keyword: c.keyword, group, metaTitle: c.title, metaDescription: c.description, h1: { regular: c.name, accent: "(100% FREE)" }, api: null, studio: undefined };
}

function linkedinStub(slug: string, name: string, keyword: string): ToolPage {
  return { ...linkedinHeadlinePage(HEADLINE), slug, name, keyword, metaTitle: name, metaDescription: name, h1: { regular: "Free LinkedIn", accent: name.replace("LinkedIn ", "") }, api: null, studio: undefined };
}

/**
 * Pages rebuilt to the Instagram bio standard and approved to go live. Add a slug here when its batch is approved.
 * In local dev every page renders, so unfinished batches can still be reviewed on localhost.
 */
const LIVE = new Set([
  "instagram-bio-generator",
  "tiktok-bio-generator",
  "twitter-bio-generator",
  "threads-bio-generator",
  "facebook-bio-generator",
  "instagram-caption-generator",
  "tiktok-caption-generator",
  "facebook-caption-generator",
  "youtube-title-generator",
  "youtube-description-generator",
  "pinterest-title-generator",
  "pinterest-description-generator",
  "seo-title-generator",
  "meta-description-generator",
  "etsy-title-generator",
  "product-description-generator",
  "linkedin-headline-generator",
  "linkedin-about-section-generator",
  "linkedin-post-generator",
  "linkedin-comment-generator",
  "social-media-content-calendar-generator",
  "marketing-plan-generator",
  "utm-link-builder",
  // October 2026: ten new tools (lib/tools/v3).
  "etsy-shop-name-generator",
  "shopify-store-name-generator",
  "youtube-channel-name-generator",
  "youtube-shorts-script-generator",
  "google-ads-negative-keyword-generator",
  "seo-search-intent-classifier",
  "llms-txt-generator",
  "etsy-offsite-ads-calculator",
  "shopify-profit-margin-calculator",
  "google-review-link-generator",
  // October 26, 2026: tools 11 to 20.
  "etsy-fee-calculator",
  "newsletter-name-generator",
  "shopify-product-title-generator",
  "customer-acquisition-cost-calculator",
  "podcast-name-generator",
  "seo-keyword-cluster-generator",
  "robots-txt-tester",
  "domain-name-ideas-generator",
  "youtube-video-script-generator",
  "local-business-faq-generator",
  // October 26, 2026: tools 21 to 40.
  "instagram-username-generator",
  "tiktok-username-generator",
  "business-name-generator",
  "business-slogan-generator",
  "blog-name-generator",
  "youtube-thumbnail-text-generator",
  "youtube-chapters-generator",
  "seo-content-brief-generator",
  "robots-txt-generator",
  "xml-sitemap-validator",
  "local-business-schema-generator",
  "shopify-collection-description-generator",
  "etsy-shop-announcement-generator",
  "etsy-shop-about-section-generator",
  "break-even-roas-calculator",
  "ltv-cac-ratio-calculator",
  "email-preheader-generator",
  "website-hero-headline-generator",
  "saas-value-proposition-generator",
  "changelog-entry-generator",
  // October 26, 2026: tools 41 to 60.
  "xml-sitemap-generator",
  "hreflang-tag-generator",
  "canonical-url-checker",
  "redirect-chain-checker",
  "json-ld-schema-validator",
  "open-graph-tags-generator",
  "product-schema-generator",
  "internal-link-opportunity-finder",
  "keyword-to-page-mapper",
  "seo-content-gap-planner",
  "saas-product-name-generator",
  "product-hunt-launch-copy-generator",
  "shopify-sku-generator",
  "shopify-abandoned-checkout-email-generator",
  "local-service-page-outline-generator",
  "local-seo-keyword-modifier-generator",
  "landing-page-copy-generator",
  "mrr-calculator",
  "customer-retention-rate-calculator",
  "ab-test-sample-size-calculator",
  // October 29, 2026: SEO tools that only need a safe page fetch. The Brave and CrUX tools stay
  // development only until a shared quota counter (Upstash) is connected in production.
  "website-metadata-extractor",
  "website-seo-checker",
  "broken-link-checker",
  "sitemap-url-status-checker",
  "website-audit-tool",
  // November 2026: LinkedIn package.
  "linkedin-experience-description-generator",
  "linkedin-skills-generator",
  // November 2026: Reddit and startup tools batch (lib/tools/kit).
  ...KIT_SLUGS,
]);
// SEO titles and descriptions from lib/tools/meta.ts override the page configs.
const WITH_META = PAGES.map((p) => (TOOL_META[p.slug] ? { ...p, metaTitle: TOOL_META[p.slug].title, metaDescription: TOOL_META[p.slug].description } : p)).map(withCopy);

/**
 * December 2026: page copy comes from lib/tools/copy (the master copy file). The H1, intro and FAQ are replaced,
 * the old written sections ("Best practices", "Good to know" and the template's prose sections) give way to the
 * master's question sections, which the templates render with ToolArticle. Tool UI, examples and art stay.
 */
function withCopy(p: ToolPage): ToolPage {
  const c = copyOf(p.slug);
  if (!c) return p;
  const studio = p.studio
    ? {
        ...p.studio,
        lede: c.intro,
        sub: "",
        sections: p.studio.sections
          .filter((x) => !(x.kind === "practices" && x.eyebrow !== "Examples"))
          .map((x) => (x.kind === "faq" ? { ...x, eyebrow: "FAQ", heading: c.faqHeading ?? "Questions, answered.", accent: undefined } : x)),
      }
    : undefined;
  return { ...p, h1: splitH1(c.h1), heroDescription: c.intro, faqs: c.faqs, sections: [], studio };
}
// Tools that spend a metered data allowance. They go live automatically once a shared usage counter
// (Upstash or Vercel KV) is configured, because without one the monthly caps can't be enforced.
export const METERED = new Set(["core-web-vitals-checker", "long-tail-keyword-generator", "seo-question-generator", "serp-checker", "keyword-rank-checker", "people-also-ask-tool", "serp-features-checker", "local-serp-checker", "keyword-search-volume-checker", "keyword-difficulty-checker", "keyword-research-tool", "organic-keywords-finder", "website-traffic-checker", "seo-competitor-finder", "competitor-keyword-gap", "ai-overview-checker", "keyword-trends-tool", "bulk-keyword-rank-checker", "domain-comparison-tool"]);
const SHARED_COUNTER = Boolean((process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) || (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN));
// TOOLS_PREVIEW=1 shows unreleased tools in a local production build. Never set it on Vercel.
const SHOWN = process.env.NODE_ENV === "development" || process.env.TOOLS_PREVIEW === "1" ? WITH_META : WITH_META.filter((p) => LIVE.has(p.slug) || (SHARED_COUNTER && METERED.has(p.slug)));

/** Every page that renders: the hub, sitemap, static params, related links and the API all read from this. */
export const TOOLS: Record<string, ToolPage> = Object.fromEntries(SHOWN.map((p) => [p.slug, p]));
/** The one tool count shown anywhere on the site: tools that are published (live and linked). */
export const PUBLISHED_TOOL_COUNT = Object.keys(TOOLS).length;

export const toolPath = (slug: string) => `/tools/${slug}`;

export function getTool(slug: string): ToolPage | undefined {
  return Object.prototype.hasOwnProperty.call(TOOLS, slug) ? TOOLS[slug] : undefined;
}

/** Hub groups, in display order. */
export const GROUPS: { group: ToolGroup; heading: string }[] = [
  { group: "Social", heading: "Free social media tools" },
  { group: "SEO", heading: "Free SEO and planning tools" },
  { group: "Ecommerce", heading: "Free ecommerce tools" },
  { group: "LinkedIn", heading: "Free LinkedIn tools" },
];

export const toolsIn = (group: ToolGroup) => SHOWN.filter((p) => p.group === group);

/**
 * Development status of every tool, the single source of truth for the hub and the progress doc.
 * published: live on zainameen.com. review: rebuilt on the studio layout, waiting for approval to merge.
 * development: page exists in the codebase but isn't rebuilt or approved, so the hub shows it without a link.
 */
export type ToolStatus = "published" | "review" | "development" | "not-started";
export const STATUS: Record<string, ToolStatus> = {
  "instagram-bio-generator": "published",
  "instagram-caption-generator": "published",
  "tiktok-caption-generator": "published",
  "facebook-caption-generator": "published",
  "youtube-title-generator": "published",
  "youtube-description-generator": "published",
  "pinterest-title-generator": "published",
  "pinterest-description-generator": "published",
  "seo-title-generator": "published",
  "meta-description-generator": "published",
  "etsy-title-generator": "published",
  "product-description-generator": "published",
  "linkedin-headline-generator": "published",
  "linkedin-about-section-generator": "published",
  "linkedin-post-generator": "published",
  "linkedin-comment-generator": "published",
  "social-media-content-calendar-generator": "published",
  "marketing-plan-generator": "published",
  "utm-link-builder": "published",
  "tiktok-bio-generator": "published",
  "twitter-bio-generator": "published",
  "threads-bio-generator": "published",
  "facebook-bio-generator": "published",
  "linkedin-experience-description-generator": "review",
  "linkedin-skills-generator": "review",
  ...Object.fromEntries(KIT_SLUGS.map((s) => [s, "published" as const])),
};
export const statusOf = (slug: string): ToolStatus => STATUS[slug] ?? "development";

/** Every tool in the collection, live or not, for the hub directory. Unshown tools carry no link. */
// indexable: whether search engines should index the page (lib/tools/indexable.ts drives the robots meta and the sitemap).
export const ALL_TOOLS = PAGES.map((p) => ({ slug: p.slug, name: p.name, group: p.group, linked: Boolean(TOOLS[p.slug]), indexable: isToolIndexable(p.slug) }));
