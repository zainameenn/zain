import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbList } from "@/app/blog/_components/JsonLd";
import { FAQAccordion } from "@/app/HomeComponents/FAQAccordion";
import { EditorialPage, ed as e } from "@/app/_design/ui";
import { SITE_URL } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import { LINK_SOCIAL_MEDIA_SERVICE } from "@/lib/tools/links";
import t from "../_studio/edtool.module.css";
import { ART as SECTION_ART } from "@/lib/tools/art";
import { ArtImage } from "../_components/Explainer";
import f from "../facebook-bio-generator/fb.module.css";
import y from "./ytname.module.css";
import { ChannelNameTool } from "./ChannelNameTool";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("youtube-channel-name-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The YouTube Channel Name Generator on its own route (it overrides app/tools/[slug] for this slug), built
// from the November 1, 2026 brief and page copy. Names come from /api/tools/yt-channel-name.

const PATH = "/tools/youtube-channel-name-generator";
const TITLE = "Free YouTube Channel Name Generator | AI Name Ideas";
const DESCRIPTION = "Free YouTube channel name generator for gaming, lifestyle, education or business channels. Get 5 names with handle ideas, save favorites and check before using.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/youtube-channel-name";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("youtube-channel-name-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

const EXAMPLES: [string, string, string, string][] = [
  ["Gaming channel", "Retro console repairs and forgotten games", "Cartridge Club", "@cartridgeclub (check availability)"],
  ["Creator-led fitness", "Short home workouts with trainer Maya", "Maya Moves", "@mayamoves (check availability)"],
  ["Student cooking", "Budget recipes for small kitchens", "Pocket Kitchen", "@pocketkitchen (check availability)"],
];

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
  <img className={y.wide} src={`${ART}/${name}.svg`} alt={alt} width={1200} height={700} loading="lazy" decoding="async" />
);

export default function YouTubeChannelNameGeneratorPage() {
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
              { name: "YouTube Channel Name Generator", url },
            ]),
            { "@type": "SoftwareApplication", name: "YouTube Channel Name Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
          ],
        }}
      />

      <section className={f.hero} id="top">
        <div className={e.container}>
          <nav aria-label="Breadcrumb">
            <ol className={t.crumbs}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tools">Free Tools</Link></li>
              <li aria-current="page">YouTube Channel Name Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free YouTube tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <ChannelNameTool />
        </div>
      </section>

      <SECTION id="how-it-works" band>
        <Head kicker="Three steps" title={<>How the free YouTube <em className={e.emGreen}>channel name generator</em> works</>} />
        <ul className={`${f.cards} ${f.cards3}`}>
          {[
            ["Step 1", "Choose your channel topic", "Pick a niche, audience and naming style. You can leave personal details blank."],
            ["Step 2", "Explore five name ideas", "Review the names, their handle suggestions and why each one might work."],
            ["Step 3", "Check before you claim", "Search for similar channels and test your handle in YouTube Studio."],
          ].map(([i, h, p]) => (
            <li key={h} className={f.card}>
              <span className={t.num}>{i}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ul>
        <Figure name="01-workflow" alt="Name idea to channel identity: choose your niche, generate name ideas, check the YouTube handle, and choose a name you can grow with." />
      </SECTION>
      <ToolArticle slug="youtube-channel-name-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          <ArtImage art={SECTION_ART.youtubeChannelName} />
          <Figure name="02-rules" alt="Name vs handle: the channel name is the visible display name, and the @handle is your unique profile identifier." />
          <Figure name="04-checklist" alt="The decision checklist: easy to say and spell, relevant but not restrictive, not confusingly similar, handle and trademarks checked." />
        </div>
      </SECTION>

      <SECTION id="what-you-get">
        <Head kicker="Your results" title={<>What you get, and <em className={e.emGreen}>how to use it</em></>} />
        <ul className={`${f.cards} ${f.cards2}`}>
          {[
            ["Five distinct names", "Clear, personal, short, playful and broad. Each comes with a short reason, so you can see why it might fit."],
            ["Two handle ideas per name", "Each handle follows YouTube's format rules and is clearly marked as unverified. Nobody has checked whether it's taken."],
            ["A shortlist to compare", "Save the names you like, compare them side by side, edit them, copy them or download the list."],
            ["An availability checklist", "A short list of what to check on YouTube, on other social sites and in a trademark search before you commit."],
          ].map(([h, p]) => (
            <li key={h} className={f.card}>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ul>
      </SECTION>






      <SECTION id="examples">
        <Head kicker="Examples you can learn from" title={<>Three example <em className={e.emGreen}>channel names</em></>} intro="Illustrative samples. Any name or handle must be checked before real use." />
        <ul className={y.examples}>
          {EXAMPLES.map(([h, input, name, note]) => (
            <li key={h}>
              <h3>{h}</h3>
              <p><strong>Input:</strong> {input}</p>
              <p className={y.exName}>{name}</p>
              <p>{note}</p>
            </li>
          ))}
        </ul>
        <Figure name="03-examples" alt="Three naming approaches: a personal name like Maya Moves, a descriptive name like Pocket Kitchen and a brandable name like Cartridge Club, all needing availability checks." />
      </SECTION>



      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Frequently asked questions <em className={e.emGreen}>about channel names</em></h2>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="youtube-channel-name-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="Related free tools" title={<>Keep building <em className={e.emGreen}>your channel.</em></>} intro="Once you have a name, these help with the first videos." />
        <ul className={`${f.cards} ${f.cards3}`}>
          {relatedCards("youtube-channel-name-generator", [
            { slug: "youtube-title-generator", text: "Titles for your first uploads." },
            { slug: "youtube-description-generator", text: "Video and channel descriptions." },
            { slug: "youtube-video-script-generator", text: "A script to film your first video." },
          ]).map((r) => [r.label, r.name, r.text, r.href]).map(([l, h, p, href]) => (
            <li key={h} className={`${f.card} ${t.card}`} style={{ display: "block" }}>
              <span className={f.label}>{l}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <Link href={href} className={t.cardLink}>Open the tool <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ul>
        <p style={{ textAlign: "center", marginTop: 24 }}>
          <Link href="/tools" className={`${e.btn} ${e.btnSecondary}`}>Explore all free tools</Link>
        </p>
      </SECTION>

      <section className={t.sec}>
        <div className={e.container}>
          <div className={e.cta} style={{ textAlign: "center", gridTemplateColumns: "1fr" }}>
            <div>
              <p className={e.eyebrow} style={{ color: "#b9cbb8" }}>A name is a start</p>
              <h2 className={e.h2}>Want your channel to bring in customers?</h2>
              <p className={e.body} style={{ margin: "14px auto 0" }}>I help businesses turn social media and video into steady leads.</p>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Link href={LINK_SOCIAL_MEDIA_SERVICE ?? "/services"} className={`${e.btn} ${e.btnLight}`}>Explore social media marketing</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${f.social} ${t.last}`} aria-labelledby="social-h">
        <div className={e.container}>
          <h2 id="social-h" className={e.h2}>Want more practical <em className={e.emGreen}>marketing ideas?</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share what I learn about SEO, social media, Reddit and growing small businesses. Follow along if you are working on the same things.
          </p>
          <ul className={f.socialLinks}>
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={f.socialLink}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                    <path d={s.icon} />
                  </svg>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </EditorialPage>
  );
}
