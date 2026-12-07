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
import { BioExamples, FacebookBioTool } from "./FacebookBioTool";
import f from "./fb.module.css";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("facebook-bio-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The Facebook Bio Generator on its own route (it overrides app/tools/[slug] for this slug), built from
// the October 30, 2026 page design. Bios are written by the site's AI endpoint, like every bio tool.

const PATH = "/tools/facebook-bio-generator";
const TITLE = "Free Facebook Bio Generator (Copy & Paste Ideas) | Zain Ul Abdin";
const DESCRIPTION = "Free Facebook bio generator for a short profile, creator, business Page or group intro. Get editable bio ideas and copy your favorite.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/facebook-bio";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("facebook-bio-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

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

export default function FacebookBioGeneratorPage() {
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
              { name: "Facebook Bio Generator", url },
            ]),
            { "@type": "WebApplication", name: "Facebook Bio Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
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
              <li aria-current="page">Facebook Bio Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free social media tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <FacebookBioTool />
        </div>
      </section>

      <SECTION id="how-it-works" band>
        <Explainer art={SECTION_ART.facebookBio}>
          <p className={e.eyebrow}>Three simple steps</p>
          <h2 className={e.h2}>How to use the Facebook Bio Generator</h2>
          <p className={e.body} style={{ marginTop: 14 }}>You don&apos;t need to be a good writer. A few real details are enough to get started.</p>
          <FlowSteps
            steps={[
              { title: "Tell us about yourself", text: "Write what you do, what you're into, or what your Facebook Page is about. One or two sentences is plenty." },
              { title: "Choose how it should sound", text: "Pick a tone that feels right. Keep it natural, make it professional, or add a little personality." },
              { title: "Copy the one you like", text: "Go through your bio ideas, edit any wording, check the length, then paste your favorite into Facebook." },
            ]}
          />
        </Explainer>
      </SECTION>
      <ToolArticle slug="facebook-bio-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={f.figure} src={`${ART}/bio-question-map.svg`} alt="Facebook bio questions grouped into ideas, writing steps, examples and profile types" width={1380} height={610} loading="lazy" decoding="async" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={f.figure} src={`${ART}/bio-formula.svg`} alt="Three parts of a clear bio: who you are, what you do, and why people should follow" width={1200} height={440} loading="lazy" decoding="async" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={f.figure} src={`${ART}/bio-fields.svg`} alt="Side by side diagram of a short Facebook intro and the longer About section" width={1200} height={570} loading="lazy" decoding="async" />
        </div>
      </SECTION>



      <SECTION id="examples">
        <Head kicker="Copy and paste inspiration" title={<>Facebook bio examples <em className={e.emGreen}>for different styles</em></>} intro="Need ideas before you write anything? These are original examples you can borrow, change, and make your own." />
        <BioExamples />
        <p className={e.small} style={{ textAlign: "center", marginTop: 20 }}>These are examples, not claims about real people or businesses. Adjust any line to fit your actual life or work.</p>
      </SECTION>




      <SECTION id="copy-paste">
        <div className={f.split}>
          <div>
            <p className={e.eyebrow}>When you&apos;re ready</p>
            <h2 className={e.h2}>How to copy and paste <em className={e.emGreen}>your Facebook bio</em></h2>
            <p style={{ marginTop: 16 }}>Generate a few ideas at the top of this page and choose the one that feels closest to you. You can edit it directly in the results card before copying.</p>
            <ol className={f.steps}>
              <li>Copy your chosen bio.</li>
              <li>Open your Facebook profile or Page.</li>
              <li>Find the Intro or bio field and choose the edit option.</li>
              <li>Paste the line, check how it looks, and save.</li>
            </ol>
            <p>The exact menus can vary between mobile, desktop, personal profiles and Pages. If you&apos;re editing a Group, look for the Group description instead.</p>
          </div>
          <ul className={`${f.cards} ${f.compare}`} style={{ marginTop: 0 }}>
            <li className={f.card}>
              <span className={f.label}>Too generic</span>
              <blockquote>&ldquo;A person who loves life and wants to be successful.&rdquo;</blockquote>
              <p>It sounds nice, but tells visitors almost nothing.</p>
            </li>
            <li className={f.card}>
              <span className={f.label}>More personal</span>
              <blockquote>&ldquo;Learning photography, collecting stories, and taking the long way home.&rdquo;</blockquote>
              <p>Specific, natural, and easier to remember.</p>
            </li>
          </ul>
        </div>
      </SECTION>


      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Facebook Bio Generator <em className={e.emGreen}>FAQs</em></h2>
            <p className={e.body} style={{ marginTop: 14 }}>Still deciding what to write? These are some of the questions people ask most often about Facebook bios.</p>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="facebook-bio-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="Keep creating" title={<>More free tools <em className={e.emGreen}>you might like</em></>} intro="Once your bio is sorted, there are a few other things worth fixing on your profile." />
        <ul className={`${f.cards} ${f.cards3}`}>
          {relatedCards("facebook-bio-generator", [
            { slug: "facebook-caption-generator", text: "Find better wording for your next photo, announcement or business post." },
            { slug: "instagram-bio-generator", text: "Build a short introduction that suits your Instagram profile too." },
            { slug: "business-name-generator", text: "Need a new brand or Page name? Start with ideas that match what you do." },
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

      <section className={`${t.sec} ${t.last}`}>
        <div className={e.container}>
          <div className={e.cta} style={{ textAlign: "center", gridTemplateColumns: "1fr" }}>
            <div>
              <p className={e.eyebrow} style={{ color: "#b9cbb8" }}>One last thing</p>
              <h2 className={e.h2}>Your bio doesn&apos;t need to be perfect.</h2>
              <p className={e.body} style={{ margin: "14px auto 0" }}>It just needs to sound like you. Start with something simple. You can always change it later.</p>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <a href="#top" className={`${e.btn} ${e.btnLight}`}>Create my Facebook bio ↑</a>
            </div>
          </div>
        </div>
      </section>
      <section className={f.social} aria-labelledby="social-h">
        <div className={e.container}>
          <h2 id="social-h" className={e.h2}>Want more simple <em className={e.emGreen}>marketing tips?</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share practical tips on SEO, social media, content marketing, and growing your business online. Follow along if that&apos;s something you&apos;re working on.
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
