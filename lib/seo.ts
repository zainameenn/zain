import type { Metadata } from "next";
import { isNoindexToolPath } from "./tools/indexable";

const SITE_NAME = "Zain Ul Abdin";
const TWITTER_HANDLE = "@zainnameen";
const OG_IMAGE = {
  url: "/assets/v9/g07-forest.png",
  width: 1448,
  height: 1086,
  alt: "Zain Ul Abdin, Growth Marketing Specialist",
};

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** Overrides the default share image. */
  image?: { url: string; width: number; height: number; alt: string };
  type?: "website" | "article";
  /** Blog posts are shared as articles, with their dates and author. */
  article?: { publishedTime: string; modifiedTime?: string; authors?: string[]; section?: string; tags?: string[] };
};

// Next.js replaces a parent's openGraph/twitter objects entirely when a page
// defines them, so every page gets the full set from here.
export function buildMetadata({ title, description, path, noindex: noindexInput, image = OG_IMAGE, type = "website", article }: BuildMetadataInput): Metadata {
  // Tools marked not indexable in lib/tools/indexable.ts are noindex,follow wherever their page is built.
  const noindex = noindexInput || isNoindexToolPath(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: article ? "article" : type,
      images: [image],
      ...article,
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title,
      description,
      images: [image],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
