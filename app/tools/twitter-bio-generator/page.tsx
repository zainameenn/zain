import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbList } from "@/app/blog/_components/JsonLd";
import { FAQAccordion } from "@/app/HomeComponents/FAQAccordion";
import { EditorialPage, ed as e } from "@/app/_design/ui";
import { SITE_URL } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import t from "../_studio/edtool.module.css";
import { ART as SECTION_ART } from "@/lib/tools/art";
import { Explainer, FlowSteps } from "../_components/Explainer";
import f from "../facebook-bio-generator/fb.module.css";
import x from "./x.module.css";
import { XBioTool } from "./XBioTool";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("twitter-bio-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The Twitter (X) Bio Generator on its own route (it overrides app/tools/[slug] for this slug), built from
// the October 30, 2026 brief and page copy. Bios come from /api/tools/x-bio.

const PATH = "/tools/twitter-bio-generator";
const TITLE = "Free Twitter Bio Generator (AI) | 160-Character X Bios";
const DESCRIPTION = "Generate a Twitter (X) bio in seconds. Choose your style, add optional details, and get 5 editable bios under 160 characters. Free to copy and paste.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/twitter-bio";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("twitter-bio-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

const EXAMPLES: [string, string[]][] = [
  ["Professional Twitter bios", ["SEO writer for SaaS teams. I share useful research, clearer copy and the occasional spreadsheet.", "Product designer working on simpler apps. Sharing prototypes, lessons and small wins.", "Freelance photographer capturing people as they are, not as a pose tells them to be."]],
  ["Twitter bios for founders and businesses", ["Building a scheduling app for small studios. Sharing product decisions and the mistakes along the way.", "Independent bookshop. New reads, old favorites and very strong opinions about endings.", "Local bakery making good bread and keeping the weekends interesting. Check our latest posts for specials."]],
  ["Funny Twitter bio ideas", ["Here for the football opinions. My own are usually worse.", "I make lists for fun. This is apparently the one about me.", "Learning to cook one questionable dinner at a time."]],
  ["Short and aesthetic X bios", ["Late nights. Good books. Better questions.", "Little projects, quiet mornings, big playlists.", "Making things, changing my mind, making them again."]],
  ["Gaming, fandom and creator bios", ["Games, lore and boss fights. Currently pretending I don't need another playthrough.", "Anime, playlists and long conversations about fictional characters.", "Sharing gaming clips, useful guides and the occasional terrible decision.", "Artist drawing strange little worlds. New sketches whenever I finish one."]],
  ["Cute and friendly Twitter bios", ["Mostly here to share things that made my day better.", "Books, coffee and being excited about small wins.", "Trying new things and telling you how they went."]],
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

const Figure = ({ name, alt, wide }: { name: string; alt: string; wide?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className={wide ? x.wide : f.figure} src={`${ART}/${name}.svg`} alt={alt} width={1200} height={680} loading="lazy" decoding="async" />
);

export default function TwitterBioGeneratorPage() {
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
              { name: "Twitter Bio Generator", url },
            ]),
            { "@type": "WebApplication", name: "Twitter (X) Bio Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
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
              <li aria-current="page">Twitter Bio Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free social media tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <XBioTool />
        </div>
      </section>

      <SECTION id="how-it-works" band>
        <Explainer art={SECTION_ART.twitterBio}>
          <p className={e.eyebrow}>Four quick steps</p>
          <h2 className={e.h2}>How to use our free <em className={e.emGreen}>Twitter Bio Generator</em></h2>
          <p className={e.body} style={{ marginTop: 14 }}>You don&apos;t need a personal brand statement. Or a collection of buzzwords. Just a few details about what makes your account yours.</p>
          <FlowSteps
            steps={[
              { title: "Choose your account type", text: "Personal, creator, founder, professional, business, or fan account. Each needs a different kind of introduction." },
              { title: "Choose your topic and your goal", text: "Tell us what you post about and what you want people to do when they find you." },
              { title: "Add context if you want", text: "One sentence about yourself, your business, or an achievement can turn an okay bio into one that actually sounds like you." },
              { title: "Generate and edit", text: "Browse five styles, check the character counts, preview each bio, and copy your favorite into X." },
            ]}
          />
        </Explainer>
      </SECTION>
      <ToolArticle slug="twitter-bio-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          <Figure name="01-x-bio-profile-anatomy" alt="Annotated X profile bio showing identity, topic and reason to follow" />
          <Figure wide name="02-x-character-limits" alt="X bio 160, display name 50, username 15 and post 280 character limits" />
          <Figure name="03-x-bio-formula" alt="Identity plus what you share plus why follow, with an example" />
          <Figure name="04-x-bio-before-after" alt="Vague bio compared with specific useful bio" />
          <Figure name="06-x-bio-keywords-clarity" alt="Clear descriptive bio compared with keyword and hashtag stuffing" />
          <Figure name="07-x-bio-update-steps" alt="Generate, copy, update X profile in three steps" />
        </div>
      </SECTION>





      <SECTION id="examples">
        <Head kicker="Copy and paste ideas" title={<>Twitter bio ideas you can copy <em className={e.emGreen}>and make your own</em></>} intro="These are original, illustrative ideas. Replace anything that doesn't match your life or work. The generator can write more specific versions from your selections." />
        <ul className={x.examples}>
          {EXAMPLES.map(([h, list]) => (
            <li key={h}>
              <h3>{h}</h3>
              <ul>
                {list.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div style={{ maxWidth: 760, margin: "28px auto 0", textAlign: "center" }}>
          <h3 style={{ fontSize: 18, margin: 0 }}>Bios for women and men</h3>
          <p className={e.body} style={{ marginTop: 8 }}>You don&apos;t need a different formula because of gender. Start with what actually defines your account: your interests, personality, work, fandoms, or sense of humor. Choose a style that fits you, not a stereotype.</p>
        </div>
        <Figure wide name="05-x-bio-tone-examples" alt="Six styles of Twitter bio for the same profile" />
      </SECTION>






      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Questions people ask about <em className={e.emGreen}>Twitter bios</em></h2>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="twitter-bio-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="Keep creating" title={<>Related <em className={e.emGreen}>free tools</em></>} />
        <ul className={`${f.cards} ${f.cards3}`}>
          {relatedCards("twitter-bio-generator", [
            { slug: "instagram-bio-generator", text: "Write a short bio that suits your Instagram profile too." },
            { slug: "facebook-bio-generator", text: "Get bio ideas for a profile, Page, creator account or Group." },
            { slug: "threads-bio-generator", text: "A matching introduction for your Threads profile." },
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
          <h2 id="social-h" className={e.h2}>Your bio introduces you. <em className={e.emGreen}>Your posts make people stay.</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share practical ideas on SEO, content and organic growth for people building things online. If you&apos;re working on your own audience, you&apos;ll probably find something useful. Follow me for more marketing tips.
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
