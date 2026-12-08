import { HUB_CARDS } from "../hub";
import { TOOLS, toolPath } from "../registry";
import { relatedSlugs } from "./related";

export type RelatedCard = { slug: string; name: string; text: string; href: string; label: string };

/**
 * The related tools for a page (lib/tools/copy/related.ts), live tools only. Each card keeps the page's own
 * sentence for that tool when it already linked to it, otherwise it uses the tool's hub card sentence.
 */
export function relatedCards(slug: string, existing: { slug: string; text?: string }[] = []): RelatedCard[] {
  return relatedSlugs(slug, (s) => Boolean(TOOLS[s]), existing.map((x) => x.slug)).map((s) => ({
    slug: s,
    name: TOOLS[s].name,
    text: existing.find((x) => x.slug === s)?.text ?? HUB_CARDS[s]?.description ?? TOOLS[s].metaDescription,
    href: toolPath(s),
    label: TOOLS[s].name.split(" ")[0],
  }));
}
