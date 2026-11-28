// Which tool pages search engines should index (Zain's decision, Nov 29, 2026: off-topic tools stay live and
// linked for visitors, but are kept out of the index so the site's index stays about SaaS growth marketing).
// This one list drives both the robots meta (lib/seo.ts) and the XML sitemap (lib/sitemap-data.ts), so the two
// can never disagree. Every tool not listed here is indexable.
export const NOT_INDEXABLE_TOOLS: ReadonlySet<string> = new Set([
  // Naming
  "etsy-shop-name-generator",
  "shopify-store-name-generator",
  "youtube-channel-name-generator",
  "newsletter-name-generator",
  "podcast-name-generator",
  "domain-name-ideas-generator",
  "instagram-username-generator",
  "tiktok-username-generator",
  "business-name-generator",
  "business-slogan-generator",
  "blog-name-generator",
  "saas-product-name-generator",
  // YouTube
  "youtube-shorts-script-generator",
  "youtube-video-script-generator",
  "youtube-chapters-generator",
  "youtube-thumbnail-text-generator",
  // Ecommerce
  "shopify-product-title-generator",
  "shopify-collection-description-generator",
  "shopify-sku-generator",
  "shopify-abandoned-checkout-email-generator",
  "shopify-profit-margin-calculator",
  "etsy-shop-announcement-generator",
  "etsy-shop-about-section-generator",
  "product-description-generator",
  // Copywriting
  "email-preheader-generator",
  "changelog-entry-generator",
  "website-hero-headline-generator",
  // November 11 batch
  "elevator-pitch-generator",
  "startup-runway-calculator",
  "startup-launch-checklist-generator",
]);

export const isToolIndexable = (slug: string) => !NOT_INDEXABLE_TOOLS.has(slug);

/** True for /tools/<slug> paths whose tool is not indexable. */
export const isNoindexToolPath = (path: string) => {
  const m = path.match(/^\/tools\/([a-z0-9-]+)\/?$/);
  return !!m && NOT_INDEXABLE_TOOLS.has(m[1]);
};
