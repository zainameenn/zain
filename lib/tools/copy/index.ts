import type { Rich, SectionBlock } from "../types";
import data from "./tools.json";

// Page copy for every free tool page, from the December 2026 master copy (tools-page-copy-master.md).
// tools.json is generated from that file: H1, intro, the question sections in order, the FAQ and the sources.
// Every page template (studio, editorial, kit, LinkedIn and the tools with their own route) reads from here,
// so the copy lives in one place whatever template renders it.
// Rich text: **bold**, [text](https://link) and [text](/tools/slug) for links to other tools.

export type ToolCopy = {
  slug: string;
  h1: string;
  intro: Rich;
  sections: { heading: string; blocks: SectionBlock[] }[];
  faqs: { q: string; a: Rich }[];
  faqHeading?: string;
  sources: Rich[];
};

export const TOOL_COPY = data as unknown as Record<string, ToolCopy>;

export function copyOf(slug: string): ToolCopy | undefined {
  return Object.prototype.hasOwnProperty.call(TOOL_COPY, slug) ? TOOL_COPY[slug] : undefined;
}

/** The H1 as the hero styles want it: a regular part and an italic accent (the last two words). */
export function splitH1(h1: string): { regular: string; accent: string } {
  const words = h1.split(" ");
  const n = words.length > 2 ? 2 : 1;
  return { regular: words.slice(0, -n).join(" "), accent: words.slice(-n).join(" ") };
}
