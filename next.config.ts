import type { NextConfig } from "next";
import convertedImages from "./scripts/converted-images.json";
import { SITE_URL } from "./lib/site";

// Converted images whose .webp was later replaced by a recoloured "-forest" version (Nov 2026). Old URLs go
// straight to the replacement. null means there is no replacement, so the old URL is not redirected and 404s.
const REPLACED_IMAGES: Record<string, string | null> = {
  "/assets/v9/g04.png": "/assets/v9/g04-forest.webp",
  "/assets/v9/g08.png": "/assets/v9/g08-forest.webp",
  "/assets/v9/g09.png": null,
  "/assets/v9/g10.png": "/assets/v9/g10-forest.webp",
  "/assets/v12/art-a.png": "/assets/v12/art-a-forest.webp",
  "/assets/v12/art-b.png": "/assets/v12/art-b-forest.webp",
};

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Off: the site CSS is now about 240 KB, and inlining copied it into every prerendered page and its RSC
    // payload. That made each deployment about 246 MB of prerendered output instead of 56 MB (measured Nov 2, 2026).
    inlineCss: false,
    // Server source maps were about 67 MB of every deployment. Stack traces in logs are less readable without them.
    serverSourceMaps: false,
    // The default chunking merged tool, blog and hub CSS modules into a 111 KB stylesheet the homepage loaded too
    // (measured Nov 29, 2026). The graph strategy with a low request cost gives route specific CSS its own chunks.
    cssChunking: { type: "graph", requestCost: 4000 },
  },
  productionBrowserSourceMaps: false,
  // The sitemap and changelog pages read content/changelog/*.md at request time on the server.
  outputFileTracingIncludes: {
    "/sitemap.xml": ["./content/changelog/**/*"],
    "/sitemap": ["./content/changelog/**/*"],
    "/changelog/**": ["./content/changelog/**/*"],
  },
  // Old URLs permanently redirect to the new keyword URLs. Destinations are absolute on the canonical host so a
  // request on any host variant reaches the final URL in one hop. Next.js carries query strings over.
  async redirects() {
    const rules = [
      { source: "/services/seo", destination: "/services/seo-specialist-for-saas", permanent: true },
      { source: "/services/reddit-marketing", destination: "/services/reddit-marketing-specialist", permanent: true },
      { source: "/services/social-media-management", destination: "/services/social-media-marketing-specialist", permanent: true },
      { source: "/services/freelance-seo-expert-for-saas", destination: "/services/seo-specialist-for-saas", permanent: true },
      { source: "/services/reddit-marketing-for-saas", destination: "/services/reddit-marketing-specialist", permanent: true },
      { source: "/services/hire-a-social-media-manager", destination: "/services/social-media-marketing-specialist", permanent: true },
      { source: "/services/google-meta-ads", destination: "/services/google-and-meta-ads-specialist", permanent: true },
      { source: "/services/growth-strategy", destination: "/services/saas-growth-consultant", permanent: true },
      // Blog articles used to live under /insights. /insights itself stays as the Keybooks page.
      { source: "/insights/category/:slug", destination: "/blog?category=:slug", permanent: true },
      { source: "/insights/author/:slug", destination: "/blog/author/:slug", permanent: true },
      { source: "/insights/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/work", destination: "/case-studies", permanent: true },
      // Illustrations converted from PNG to WebP (Oct 2026). Old image URLs keep working.
      ...convertedImages
        .filter((p: string) => REPLACED_IMAGES[p] !== null)
        .map((p: string) => ({ source: p, destination: REPLACED_IMAGES[p] ?? p.replace(/\.png$/i, ".webp"), permanent: true })),
    ];
    return rules.map((r) => ({ ...r, destination: `${SITE_URL}${r.destination}` }));
  },
};

export default nextConfig;
