import Link from "next/link";
import type { ReactNode } from "react";
import type { SectionBlock } from "@/lib/tools/types";
import { copyOf } from "@/lib/tools/copy";
import a from "./article.module.css";

// The written part of every tool page (lib/tools/copy): one section per question, then the sources.
// Each template passes its own band, container and heading classes so the copy sits in that page's design.

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/tools\/)[^)\s]+\))/g;

/** **bold**, [text](https://link) (opens in a new tab) and [text](/tools/slug) (a link to another tool). */
export function richText(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{richText(part.slice(2, -2))}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link && link[2].startsWith("/")) return <Link key={i} href={link[2]}>{link[1]}</Link>;
    if (link) {
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

/** Text without markup, for structured data. */
export const plainText = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function Blocks({ blocks }: { blocks: SectionBlock[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        "p" in b ? (
          <p key={i}>{richText(b.p)}</p>
        ) : "ol" in b ? (
          <ol key={i}>
            {b.ol.map((item, j) => (
              <li key={j}>{richText(item)}</li>
            ))}
          </ol>
        ) : "ul" in b ? (
          <ul key={i}>
            {b.ul.map((item, j) => (
              <li key={j}>{richText(item)}</li>
            ))}
          </ul>
        ) : "h3" in b ? (
          <h3 key={i}>{b.h3}</h3>
        ) : (
          <div key={i} className={a.tableWrap}>
            <table>
              <thead>
                <tr>
                  {b.table.head.map((h, j) => (
                    <th key={j} scope="col">
                      {richText(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((c, j) => (
                      <td key={j}>{richText(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ),
      )}
    </>
  );
}

type Look = {
  /** Class for each <section>; a function gets the section's index (for alternating bands). */
  band?: string | ((i: number) => string);
  /** Class for the container inside each section. */
  inner?: string;
  /** Class for each H2. */
  heading?: string;
  /** Number of bands already on the page before these, so alternating colours continue. */
  offset?: number;
};

const cls = (band: Look["band"], i: number) => (typeof band === "function" ? band(i) : (band ?? ""));

/** The question sections, in the master copy's order. */
export function ToolArticle({ slug, look = {} }: { slug: string; look?: Look }) {
  const copy = copyOf(slug);
  if (!copy) return null;
  return (
    <>
      {copy.sections.map((sec, i) => (
        <section key={sec.heading} className={cls(look.band, i + (look.offset ?? 0))}>
          <div className={`${look.inner ?? ""} ${a.article}`}>
            <h2 className={look.heading ?? a.h2}>{sec.heading}</h2>
            <Blocks blocks={sec.blocks} />
          </div>
        </section>
      ))}
    </>
  );
}

/** The Sources list, last on the page before the related tools. */
export function ToolSources({ slug, look = {} }: { slug: string; look?: Look }) {
  const copy = copyOf(slug);
  if (!copy?.sources.length) return null;
  return (
    <section className={cls(look.band, look.offset ?? 0)}>
      <div className={`${look.inner ?? ""} ${a.article} ${a.sources}`}>
        <h2 className={look.heading ?? a.h2}>Sources</h2>
        <ul>
          {copy.sources.map((x, i) => (
            <li key={i}>{richText(x)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Number of bands ToolArticle renders, for templates that alternate band colours. */
export const articleCount = (slug: string) => copyOf(slug)?.sections.length ?? 0;
