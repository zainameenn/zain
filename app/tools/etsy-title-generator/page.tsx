import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbList } from "@/app/blog/_components/JsonLd";
import { FAQAccordion } from "@/app/HomeComponents/FAQAccordion";
import { EditorialPage, ed as e } from "@/app/_design/ui";
import { SITE_URL } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import t from "../_studio/edtool.module.css";
import { ART as SECTION_ART } from "@/lib/tools/art";
import { ArtImage } from "../_components/Explainer";
import f from "../facebook-bio-generator/fb.module.css";
import { EtsyTitleTool } from "./EtsyTitleTool";
import s from "./etsy.module.css";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("etsy-title-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The Etsy Title Generator on its own route (it overrides app/tools/[slug] for this slug), built from the
// October 30, 2026 brief. Same page pattern as the Facebook Bio Generator; titles come from /api/tools/etsy-title.

const PATH = "/tools/etsy-title-generator";
const TITLE = "Free Etsy Title Generator (AI + Photo Upload) | Zain Ul Abdin";
const DESCRIPTION = "Upload a product photo or describe what you sell. Get three clear Etsy title ideas, edit the wording, and copy one in seconds. Free, with no sign in.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/etsy-title";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("etsy-title-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

const SECTION = ({ id, band, children }: { id?: string; band?: boolean; children: React.ReactNode }) => {
  const inner = (
    <section id={id} className={t.sec}>
      <div className={e.container}>{children}</div>
    </section>
  );
  return band ? <div className={t.band}>{inner}</div> : inner;
};

const Head = ({ kicker, title, intro }: { kicker: string; title: React.ReactNode; intro?: string }) => (
  <div className={t.center}>
    <p className={e.eyebrow}>{kicker}</p>
    <h2 className={e.h2} style={{ maxWidth: 820 }}>{title}</h2>
    {intro ? <p className={e.body} style={{ marginTop: 14 }}>{intro}</p> : null}
  </div>
);

const Figure = ({ name, alt }: { name: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className={f.figure} src={`${ART}/${name}.svg`} alt={alt} width={1200} height={650} loading="lazy" decoding="async" />
);

export default function EtsyTitleGeneratorPage() {
  const url = `${SITE_URL}${PATH}`;
  return (
    <EditorialPage>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList([
              { name: "Home", url: `${SITE_URL}/` },
              { name: "Free Tools", url: `${SITE_URL}/tools` },
              { name: "Etsy Title Generator", url },
            ]),
            { "@type": "WebApplication", name: "Etsy Title Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
            { "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />

      <section className={f.hero} id="top">
        <div className={e.container}>
          <nav aria-label="Breadcrumb">
            <ol className={t.crumbs}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tools">Free Tools</Link></li>
              <li aria-current="page">Etsy Title Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free ecommerce tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <EtsyTitleTool />
        </div>
      </section>

      <SECTION id="how-it-works" band>
        <div className={f.split}>
          <div>
            <p className={e.eyebrow}>Three simple steps</p>
            <h2 className={e.h2}>How to use the <em className={e.emGreen}>Etsy Title Generator</em></h2>
            <ol className={f.steps}>
              <li><strong>Add a photo or describe the item.</strong> Upload a product photo, type what the item is, or do both.</li>
              <li><strong>Add the details you know.</strong> Material, size, color and personalization only go into a title when you give them.</li>
              <li><strong>Edit and copy.</strong> Compare three titles, check the character count, tweak any word and copy your favorite into Etsy.</li>
            </ol>
          </div>
          <Figure name="01-photo-to-title" alt="A product photo and a few details turning into three Etsy title options" />
        </div>
      </SECTION>
      <ToolArticle slug="etsy-title-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          <ArtImage art={SECTION_ART.etsyTitle} />
          <Figure name="02-title-anatomy" alt="An Etsy title broken into parts: the item, key details, and optional extras, within 140 characters" />
          <Figure name="05-photo-vs-confirmed-facts" alt="What a product photo shows, such as color and shape, compared with facts the seller must confirm, such as material and size" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.wide} src={`${ART}/03-before-and-after.svg`} alt="A keyword stuffed Etsy title rewritten into a short, clear title" width={1200} height={650} loading="lazy" decoding="async" />
          <Figure name="04-search-result-preview" alt="An Etsy style search result where only the first words of a long title are visible" />
          <Figure name="06-title-tags-attributes" alt="How an Etsy title, 13 tags and listing attributes each do a different job" />
        </div>
      </SECTION>






      <SECTION id="examples" band>
        <Head kicker="Examples" title={<>Etsy title examples <em className={e.emGreen}>by product type</em></>} intro="Original examples to show the pattern. Use the details of your own product, not these." />
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Weak title</th>
                <th scope="col">Clearer title</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Jewelry", "Earrings Gold Earrings Hoop Earrings Gift for Her Earrings", "Small Gold Hoop Earrings, Lightweight Everyday Hoops"],
                ["Art print", "Beautiful Wall Art Print Poster Art Decor Print", "Botanical Line Art Print, Sage Green Wall Art, 8x10"],
                ["Digital download", "Planner Printable Planner Digital Planner PDF", "Printable Weekly Planner, Minimal Undated Planner PDF"],
                ["Home and living", "Candle Soy Candle Candles Gift Candle Best Candle", "Lavender Soy Candle in Amber Jar, 8 oz"],
                ["Personalized gift", "Custom Gift Personalized Gift Name Gift Mug", "Personalized Name Mug, Custom Coffee Mug for Teachers"],
              ].map(([p, bad, good]) => (
                <tr key={p}>
                  <td>{p}</td>
                  <td>{bad}</td>
                  <td><strong>{good}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={e.small} style={{ textAlign: "center", marginTop: 16 }}>Only add a size, material or occasion when it&apos;s true for your item.</p>
      </SECTION>



      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Etsy Title Generator <em className={e.emGreen}>FAQs</em></h2>
            <p className={e.body} style={{ marginTop: 14 }}>The questions sellers ask most often about Etsy titles and this tool.</p>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="etsy-title-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="Keep building your shop" title={<>More free tools <em className={e.emGreen}>for Etsy sellers</em></>} intro="Once your title is sorted, these can help with the rest of your listing and shop." />
        <ul className={`${f.cards} ${f.cards2}`}>
          {relatedCards("etsy-title-generator", [
            { slug: "etsy-shop-name-generator", text: "Find a shop name that fits what you make and is easy to remember." },
            { slug: "product-description-generator", text: "Write a clear description to go with your new title." },
            { slug: "etsy-fee-calculator", text: "See what Etsy fees take from each sale before you set a price." },
          ]).map((r) => [r.label, r.name, r.text, r.href]).map(([l, h, p, href]) => (
            <li key={h} className={`${f.card} ${t.card}`} style={{ display: "block" }}>
              <span className={f.label}>{l}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <Link href={href} className={t.cardLink}>Open the tool <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ul>
      </SECTION>

      <section className={`${f.social} ${t.last}`} aria-labelledby="social-h">
        <div className={e.container}>
          <h2 id="social-h" className={e.h2}>Want more practical tips <em className={e.emGreen}>for your Etsy shop?</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share simple ideas on SEO, product listings and organic marketing. Follow along if you&apos;re building a shop and figuring things out as you go.
          </p>
          <ul className={f.socialLinks}>
            {SOCIALS.map((x) => (
              <li key={x.name}>
                <a href={x.href} target="_blank" rel="noopener noreferrer" className={f.socialLink}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                    <path d={x.icon} />
                  </svg>
                  {x.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </EditorialPage>
  );
}
