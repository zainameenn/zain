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
import c from "./fbc.module.css";
import { FacebookCaptionTool } from "./FacebookCaptionTool";
import { relatedCards } from "@/lib/tools/copy/relatedCards";
import { copyOf, splitH1 } from "@/lib/tools/copy";
import { ToolArticle, ToolSources, plainText, richText } from "../_components/ToolArticle";

const COPY = copyOf("facebook-caption-generator")!;
const H1 = splitH1(COPY.h1);
const ARTICLE_LOOK = { band: (n: number) => (n % 2 ? t.sec : t.band), inner: e.container, heading: e.h2 };

// The Facebook Caption Generator on its own route (it overrides app/tools/[slug] for this slug), built
// from the October 31, 2026 brief and page copy. Captions come from /api/tools/fb-caption.

const PATH = "/tools/facebook-caption-generator";
const TITLE = "Free Facebook Caption Generator (AI) | Photo & Post Captions";
const DESCRIPTION = "Write Facebook captions for photos, Reels, business Pages and personal posts. Upload a photo or describe your post, choose a style and copy editable ideas.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ART = "/assets/tools/facebook-caption";

// The same profiles the site footer links to (app/HomeComponents/Footer.tsx).
const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zain-ameen/", icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21h-4V9.5Z" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61560222560607", icon: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.2 0-3.8 1.35-3.8 3.84v2.36H8v3h2.5V21h3Z" },
  { name: "Instagram", href: "https://www.instagram.com/zainn.ms/", icon: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.13c-.13 2.76-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06-.01-4.14-.06c-2.78-.13-4.07-1.44-4.2-4.2C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6Z" },
  { name: "X", href: "https://x.com/zainnameen", icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.57l11.1 14.44Z" },
];

const FAQS: [string, string][] = (copyOf("facebook-caption-generator")?.faqs ?? []).map((x) => [x.q, plainText(x.a)]);

const EXAMPLES: [string, string[]][] = [
  ["Short captions for Facebook photos", ["One of those afternoons I wish came with a replay button.", "The coffee was average. The company was not.", "Still finding sand in my shoes. Worth it.", "Nothing on the calendar, which was exactly the plan.", "An ordinary Tuesday that turned out pretty well."]],
  ["Funny Facebook captions", ["Went out for one thing. Returned with five things and no explanation.", "I have a plan. Whether I follow it is a separate issue.", "The camera roll says I had a good weekend. My laundry says otherwise.", "Trying to be spontaneous, but I'd like three days' notice.", "My most consistent hobby is starting another hobby."]],
  ["Facebook captions for small businesses", ["We added two new appointment times this week. If evenings work better for you, check the updated schedule on our Page.", "A new batch is on the counter today. Same recipe, just a little more cinnamon.", "We moved the fitting area to the front of the shop so there's more room to see what works.", "This week's workshop is about getting started with the basics, not buying another pile of equipment.", "A quick reminder: our hours change next Monday. The updated times are listed on the Page."]],
  ["Facebook captions for creators", ["This is the part of the project you don't usually see: the messy middle where nothing lines up yet.", "I tried the simpler version first. It turned out to be the one I liked most.", "Three things I learned making this, including one I probably should have known already.", "Behind this 30 second video was a very long afternoon.", "A small change to my process made the biggest difference this week."]],
  ["Facebook Group and community captions", ["The weekly discussion is open. Share one thing you're working on and one thing you've figured out.", "A reminder for new members: the resource list is pinned at the top of the Group.", "We've added a beginner thread so questions don't get lost between the longer discussions.", "Next week's topic is up for discussion. Tell us what would be genuinely helpful to cover.", "Thanks to everyone who shared examples this week. They made the guide much more practical."]],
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
  <img className={wide ? c.wideFig : f.figure} src={`${ART}/${name}.svg`} alt={alt} width={1200} height={680} loading="lazy" decoding="async" />
);

export default function FacebookCaptionGeneratorPage() {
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
              { name: "Facebook Caption Generator", url },
            ]),
            { "@type": "WebApplication", name: "Facebook Caption Generator", url, description: DESCRIPTION, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@type": "Person", name: "Zain Ul Abdin", url: SITE_URL } },
          ],
        }}
      />

      <section className={f.hero} id="top">
        <div className={e.container}>
          <nav aria-label="Breadcrumb">
            <ol className={t.crumbs}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tools">Free Tools</Link></li>
              <li aria-current="page">Facebook Caption Generator</li>
            </ol>
          </nav>
          <p className={e.eyebrow}>Free social media tools</p>
          <h1 className={`${e.h1} ${t.h1}`} style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
            {H1.regular} <span className={t.accent}>{H1.accent}</span>
          </h1>
          <p className={e.lede} style={{ marginTop: 20 }}>{richText(COPY.intro)}</p>
          <FacebookCaptionTool />
        </div>
      </section>

      <SECTION id="how-to-use" band>
        <div className={f.split}>
          <div>
            <p className={e.eyebrow}>Three simple steps</p>
            <h2 className={e.h2}>How to use the <em className={e.emGreen}>Facebook Caption Generator</em></h2>
            <p style={{ marginTop: 16 }}>You don&apos;t need to know exactly what to write before you start.</p>
            <ol className={f.steps}>
              <li><strong>Show us the post.</strong> Upload a photo or choose what you&apos;re posting about. A picture of your new products is a useful start. A sentence like &ldquo;we&apos;re opening one hour earlier this Friday&rdquo; is even better because it gives the caption a real detail.</li>
              <li><strong>Pick your style.</strong> Choose where you&apos;re posting, who will read it, and the kind of message you want. Keep it simple, funny, informative or somewhere in between. You can ask for a short line or a longer story.</li>
              <li><strong>Edit and copy your favorite.</strong> Compare five approaches. Edit anything that doesn&apos;t sound like you. Check the facts, copy the one you like and paste it into your Facebook post.</li>
            </ol>
          </div>
          <Figure name="01-photo-to-caption" alt="A photo and the owner's details turning into a caption ready to copy" />
        </div>
      </SECTION>
      <ToolArticle slug="facebook-caption-generator" look={ARTICLE_LOOK} />
      <SECTION id="figures">
        <div style={{ display: "grid", gap: 32, justifyItems: "center" }}>
          <ArtImage art={SECTION_ART.facebookCaption} />
          <Figure name="02-first-line-preview" alt="A Facebook style post where the first line carries the point before See more" />
          <Figure name="09-caption-framework" alt="A useful caption in four parts: the point, a useful detail, a natural voice and an optional next action" />
          <Figure name="03-caption-lengths" alt="Short, medium and story length caption examples side by side" />
          <Figure name="06-photo-facts-check" alt="What a photo shows, like two mugs on a wooden table, compared with facts the owner must confirm, like price and shipping" />
          <Figure name="05-genuine-conversation" alt="Engagement bait like LIKE if you agree, compared with a specific post that asks a relevant question" />
          <Figure name="08-caption-vs-subtitles" alt="A written post caption compared with timed video subtitles" />
        </div>
      </SECTION>




      <SECTION id="examples" band>
        <Head kicker="Copy and paste ideas" title={<>Facebook caption examples <em className={e.emGreen}>you can actually use</em></>} intro="These are original sample captions. The businesses and updates are hypothetical. Change the details before posting." />
        <ul className={c.examples}>
          {EXAMPLES.map(([h, list]) => (
            <li key={h}>
              <h3>{h}</h3>
              <ol>
                {list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </li>
          ))}
          <li>
            <h3>Captions for products, events and announcements</h3>
            <p><strong>Product:</strong> The new notebook cover is here. Same simple layout inside, with a softer cover and two additional colors.</p>
            <p><strong>Event:</strong> The neighborhood craft session is happening Saturday afternoon. We&apos;ll cover the basics, and you can bring questions.</p>
            <p><strong>Offer:</strong> There&apos;s a weekend promotion on selected items. Check the product pages for the exact prices and terms before ordering.</p>
            <p><strong>Announcement:</strong> We&apos;re testing a new opening schedule next month. We&apos;ll share the confirmed hours once they&apos;re finalized.</p>
            <p><strong>Reel:</strong> Three small fixes that made the workspace feel twice as usable.</p>
          </li>
        </ul>
        <p className={e.small} style={{ textAlign: "center", marginTop: 16 }}>The generator never invents specific dates, prices or other claims you haven&apos;t given it.</p>
        <Figure wide name="07-caption-types" alt="Different post types, personal, business, creator, group and event, each with its own example caption" />
      </SECTION>

      <SECTION id="before-after">
        <div className={f.split}>
          <div>
            <p className={e.eyebrow}>Before and after</p>
            <h2 className={e.h2}>Fixing a generic <em className={e.emGreen}>Facebook caption</em></h2>
            <p style={{ marginTop: 16 }}><strong>Before:</strong></p>
            <p className={c.quoteBox}>We&apos;re so excited to share some amazing news with you! Stay tuned for more updates. Don&apos;t forget to like and share!</p>
            <p><strong>After, when the real detail is known:</strong></p>
            <p className={c.quoteBox}>The second studio room opens on Monday. More space for evening classes, and a little less waiting for everyone who asked about them.</p>
            <p>The second caption says what changed and why people might care. There&apos;s no need to pretend every post is a major announcement.</p>
          </div>
          <Figure name="04-before-after-caption" alt="A vague promotional caption rewritten as a specific, useful update" />
        </div>
      </SECTION>







      <section id="faq" className={t.sec}>
        <div className={`${e.container} ${e.faq}`}>
          <div>
            <p className={e.eyebrow}>Questions, answered</p>
            <h2 className={e.h2}>Frequently asked <em className={e.emGreen}>questions</em></h2>
          </div>
          <FAQAccordion faqs={FAQS.map(([q, a]) => [q, [a]] as [string, string[]])} />
        </div>
      </section>
      <ToolSources slug="facebook-caption-generator" look={{ band: t.sec, inner: e.container, heading: e.h2 }} />

      <SECTION id="related-tools" band>
        <Head kicker="Keep creating" title={<>More free tools <em className={e.emGreen}>for your next post</em></>} />
        <ul className={`${f.cards} ${f.cards2}`}>
          {relatedCards("facebook-caption-generator", [
            { slug: "instagram-caption-generator", text: "Write a caption that matches an Instagram post or carousel." },
            { slug: "tiktok-caption-generator", text: "Add context to a short video without filling it with generic hashtags." },
            { slug: "facebook-bio-generator", text: "Introduce yourself or your Page in a few words." },
            { slug: "social-media-content-calendar-generator", text: "Turn several post ideas into a plan." },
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
          <h2 id="social-h" className={e.h2}>Want more practical <em className={e.emGreen}>marketing tips?</em></h2>
          <p className={e.body} style={{ margin: "14px auto 0" }}>
            I share simple, useful ideas about SEO, social media, content and growing businesses online. Follow along if you&apos;re working on any of those things.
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
