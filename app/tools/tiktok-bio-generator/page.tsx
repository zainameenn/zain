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
import k from "./tiktok.module.css";
import { TikTokBioTool } from "./TikTokBioTool";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("tiktok-bio-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The TikTok Bio Generator on its own route (it overrides app/tools/[slug] for this slug), built from the
// October 31, 2026 brief and page copy. Bios come from /api/tools/tiktok-bio.

const PATH = "/tools/tiktok-bio-generator";
const TITLE = "Free TikTok Bio Generator (AI) | Funny, Aesthetic & Business Bios";
const DESCRIPTION = "Create a TikTok bio in a few clicks. Get 5 funny, aesthetic, personal, creator or business bios with a live preview and an 80-character counter.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/tiktok-bio";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("tiktok-bio-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

const EXAMPLES: [string, string[], string?][] = [
  ["Funny TikTok bios", ["I test terrible snacks so you don't have to.", "Horror games. Excellent screams. Questionable decisions.", "Cooking without setting off the alarm. Mostly.", "A professional overthinker with a camera.", "Here for the plot. Still waiting for one."], "Humor works best when it says something real about the account. \"I test terrible snacks\" tells people what you actually post."],
  ["Aesthetic TikTok bios", ["little moments, film photos, slow mornings", "coffee stains & unfinished sketches", "soft light, loud playlists, quiet weekends", "collecting ordinary days on camera", "books, rainy windows & city walks"], "Short phrases, a consistent mood and a little space often do more than ornate fonts."],
  ["Creator TikTok bios", ["Five-minute workouts for people with desk jobs.", "I explain money stuff without the finance jargon.", "One-pan dinners for very tired people.", "Beginner photo tips, no expensive gear needed.", "Testing budget tech so you can skip the bad buys."]],
  ["TikTok bio ideas for businesses", ["Handmade bookmarks for big reading moods.", "Fresh bread, baked every morning in Austin.", "Simple skincare tips from a small local studio.", "Thoughtful gifts for people who already have everything.", "Custom desk mats, made for your setup."], "Only use a location, schedule, material, service or product claim if it is actually true for the business."],
  ["Personal, gamer and fan account ideas", ["books, rainy days and too much iced coffee", "playing horror games and regretting every doorway", "cozy games and cozy chaos", "anime theories I should probably keep to myself", "trying new hobbies until one sticks"]],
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
  <img className={wide ? k.wide : f.figure} src={`${ART}/${name}.svg`} alt={alt} width={1120} height={630} loading="lazy" decoding="async" />
);

export default function TikTokBioGeneratorPage() {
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
              { name: "TikTok Bio Generator", url },
            ]),
            { "@type": "SoftwareApplication", name: "TikTok Bio Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
          ],
        }}
      />

      <section className={f.hero} id="top">
        <div className={e.container}>
          <nav aria-label="Breadcrumb">
            <ol className={t.crumbs}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tools">Free Tools</Link></li>
              <li aria-current="page">TikTok Bio Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free social media tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <TikTokBioTool />
        </div>
      </section>

      <SECTION id="how-to-use" band>
        <div className={f.split}>
          <div>
            <p className={e.eyebrow}>Four quick steps</p>
            <h2 className={e.h2}>How to use the free <em className={e.emGreen}>TikTok bio generator</em></h2>
            <p style={{ marginTop: 16 }}>You don&apos;t need to introduce your whole life. You&apos;re writing a short reason for someone to care about your account.</p>
            <ol className={f.steps}>
              <li><strong>Choose your account type.</strong> Pick personal, creator, business, or gaming and fan. Someone selling handmade jewelry needs a different introduction from someone posting chaotic gaming clips.</li>
              <li><strong>Answer a few questions.</strong> Choose your topic, audience, goal and tone. There&apos;s an Other option if your niche isn&apos;t listed. You can also add a short note about yourself, but you don&apos;t have to.</li>
              <li><strong>Generate five bios.</strong> Compare a straightforward one with a funny, punchier or more audience focused version. The generator is told to use only details you gave it, not make up achievements or promises.</li>
              <li><strong>Preview, edit and copy.</strong> Check the live character count, then copy the one you like. Open TikTok, go to your profile, choose Edit profile and paste it into Bio.</li>
            </ol>
          </div>
          <Figure name="01-answers-to-bio" alt="Four answers about account, content, audience and vibe turning into a short TikTok bio" />
        </div>
      </SECTION>
      <ToolArticle slug="tiktok-bio-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          <ArtImage art={SECTION_ART.tiktokBio} />
          <Figure name="02-character-limit" alt="A TikTok bio example with a character bar showing the 80 character maximum" />
          <Figure wide name="03-profile-fields" alt="Illustrative TikTok profile labelling the name, username, bio and website link fields" />
          <Figure name="06-website-link-rules" alt="Decision chart: use a short link CTA only if your profile can add a website, otherwise use follow, DM or content CTAs" />
          <Figure name="08-bio-vs-caption" alt="A profile bio describes what you post and why to follow, a video caption describes one video" />
        </div>
      </SECTION>





      <SECTION id="ideas">
        <Head kicker="Copy and paste ideas" title={<>Funny, aesthetic and simple <em className={e.emGreen}>TikTok bio ideas</em></>} intro="These are original examples written to be adapted. They are not quotes from real creators. Each fits the 80 character limit, but check the count after editing." />
        <ul className={k.examples}>
          {EXAMPLES.map(([h, list, note]) => (
            <li key={h}>
              <h3>{h}</h3>
              <ul>
                {list.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {note ? <p>{note}</p> : null}
            </li>
          ))}
        </ul>
        <Figure wide name="04-bio-styles" alt="The same budget recipe topic written in simple, funny, aesthetic and professional voices" />
        <Figure wide name="07-examples-by-account" alt="Example TikTok bios for a creator, a small business, a gamer and a personal account" />
      </SECTION>




      <SECTION id="before-after">
        <div className={f.split}>
          <Figure name="05-before-and-after" alt="A vague bio, Just vibing, rewritten as Five-minute desk workouts for people who sit all day" />
          <div>
            <p className={e.eyebrow}>Before and after</p>
            <h2 className={e.h2}>Fixing a generic <em className={e.emGreen}>TikTok bio</em></h2>
            <p style={{ marginTop: 16 }}><strong>Before:</strong> Just vibing ✨</p>
            <p>That may fit your personality, but it doesn&apos;t tell a first time visitor what they&apos;ll get from following.</p>
            <p><strong>After:</strong> Five-minute desk workouts for people who sit all day.</p>
            <p>Now there&apos;s a topic, a specific audience and a useful reason to follow. You don&apos;t need to add a sentence about being passionate, hardworking or obsessed with creating value.</p>
            <p>Not every account needs that kind of bio. If you&apos;re just posting for your friends, something funny or personal is perfectly fine. The goal is to match the writing to what the account is actually for.</p>
          </div>
        </div>
      </SECTION>



      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Frequently asked questions <em className={e.emGreen}>about TikTok bios</em></h2>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="tiktok-bio-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="More free tools for your social profiles" title={<>Fix the rest of your profile <em className={e.emGreen}>while you&apos;re here.</em></>} intro="A bio is one small part of the picture. If you're also updating other accounts, these can help." />
        <ul className={`${f.cards} ${f.cards3}`}>
          {relatedCards("tiktok-bio-generator", [
            { slug: "tiktok-caption-generator", text: "Captions for the videos your bio promises." },
            { slug: "instagram-bio-generator", text: "The same idea for your Instagram profile." },
            { slug: "facebook-bio-generator", text: "Bio ideas for a profile, Page, creator account or Group." },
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
          <Link href="/tools" className={`${e.btn} ${e.btnSecondary}`}>Explore free social media tools</Link>
        </p>
      </SECTION>

      <section className={t.sec}>
        <div className={e.container}>
          <div className={e.cta} style={{ textAlign: "center", gridTemplateColumns: "1fr" }}>
            <div>
              <p className={e.eyebrow} style={{ color: "#b9cbb8" }}>A better bio is a start</p>
              <h2 className={e.h2}>Let&apos;s fix the rest of your social presence.</h2>
              <p className={e.body} style={{ margin: "14px auto 0" }}>I help SaaS and service businesses turn content, profiles and organic social into real growth.</p>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Link href={LINK_SOCIAL_MEDIA_SERVICE ?? "/services"} className={`${e.btn} ${e.btnLight}`}>Explore social media marketing</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${f.social} ${t.last}`} aria-labelledby="social-h">
        <div className={e.container}>
          <h2 id="social-h" className={e.h2}>Want practical tips for <em className={e.emGreen}>growing on social media?</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share what I&apos;m testing in SEO, content, Reddit and organic social. No complicated frameworks. Just useful ideas you can actually try.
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
