"use client";

import { useState } from "react";
import { BgImage } from "./Img";
import { useInView } from "./useInView";

const MED = "clamp(300px,26vw,380px)";
const BIG = "clamp(340px,34vw,500px)";

const REVIEWS = [
  {
    name: "Khalid Bashir",
    role: "Founder, Blainy",
    src: "LinkedIn",
    img: "/assets/avatars/khalid.png",
    link: "/assets/reviews/linkedin-khalid-mirza.png",
    w: BIG,
    fs: "19px",
    q: "I can confidently say he played a key role in driving our product Blainy from 0 to 80,000 users organically. His ability to craft smart growth strategies and execute them effectively made a real difference in our journey.",
  },
  {
    name: "Cam",
    role: "Everdry Waterproofing",
    src: "Upwork",
    initials: "C",
    link: "/assets/reviews/upwork-virtarix-everdry.webp",
    w: BIG,
    fs: "17.5px",
    q: "He came in, got up to speed quick, and delivered what we needed without me having to micromanage. His communication is clean, turnaround time is solid, and he takes feedback well. Critically, he suggested how to approach things I didn't know that we needed to approach and the results were phenomenal.",
  },
  {
    name: "Peter French",
    role: "Virtarix",
    src: "Upwork",
    initials: "PF",
    link: "/assets/reviews/upwork-virtarix-everdry.webp",
    w: MED,
    fs: "16.5px",
    q: "Zain is an exceptionally skilled and professional freelancer. We hired him to optimize our online and social media presence, and his work directly addressed our goal of turning our growth plateau into predictable, scalable momentum.",
  },
  {
    name: "Muhammad Usman Bashir",
    role: "Marketing Manager, StartFleet.io",
    src: "LinkedIn",
    img: "/assets/avatars/usman.png",
    link: "/assets/reviews/linkedin-usman-faique.png",
    w: MED,
    fs: "16.5px",
    q: "He's completely changed how I think about social media marketing — especially Reddit marketing, which I honestly never saw as a marketing channel before!",
  },
  {
    name: "Muhammad Dawood Ahmad",
    role: "Founder & CEO, Elixs Bikes",
    src: "LinkedIn",
    img: "/assets/avatars/dawood.png",
    link: "/assets/reviews/linkedin-dawood-fahad.png",
    w: MED,
    fs: "16.5px",
    q: "He shared some of the smartest ideas I've ever come across after just hearing about my idea, with quick strategies and clear advice.",
  },
  {
    name: "Mirza Zain Ali Nasir",
    role: "AI Product Development, AEC Automations",
    src: "LinkedIn",
    img: "/assets/avatars/mirza.png",
    link: "/assets/reviews/linkedin-khalid-mirza.png",
    w: MED,
    fs: "16.5px",
    q: "Great Experience while Working with Zain ul Abidin, strong grasp on business flows, attention to details.",
  },
  {
    name: "Muhammad Faique Arshad",
    role: "GTME, managed Zain directly",
    src: "LinkedIn",
    img: "/assets/avatars/faique.png",
    link: "/assets/reviews/linkedin-usman-faique.png",
    w: MED,
    fs: "16.5px",
    q: "He consistently delivers high-quality work, driving tangible business growth. An outstanding professional with a strategic mindset.",
  },
];

export default function Reviews() {
  const [running, setRunning] = useState(true);
  // Starts moving once the carousel is near the viewport, not during page load. Reduced motion stops it (globals.css).
  const [stripRef, inView] = useInView<HTMLDivElement>();
  const loop = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" style={{ marginTop: "clamp(80px,9vw,128px)", background: "#174B3A", color: "#F2EFEA" }}>
      <div
        style={{ maxWidth: 816, margin: "0 auto", padding: "clamp(80px,8vw,112px) clamp(20px,4vw,48px) 0", textAlign: "center" }}
      >
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#D3AE82" }}>Client Feedback</div>
          <h2 style={{ textWrap: "balance", margin: "12px 0 0", fontFamily: "var(--nf-general-sans)", fontWeight: 600, fontSize: "clamp(34px,3.8vw,52px)", lineHeight: 1.04, letterSpacing: "-0.035em" }}>
            What Clients Say About <em style={{ fontFamily: "var(--nf-serif),serif", fontStyle: "italic", fontWeight: 400, letterSpacing: "-0.01em", fontSize: "1.1em" }}>Working With Me</em>
          </h2>
        </div>
        <div>
          <p style={{ margin: "16px 0 0", fontFamily: "var(--nf-serif),serif", fontStyle: "italic", fontSize: "clamp(22px,2vw,28px)", lineHeight: 1.25, color: "#C9D6CF" }}>
            You don&apos;t have to take my word for it.
          </p>
          <p style={{ margin: "12px 0 0", fontSize: 16.5, lineHeight: 1.6, color: "#C9D6CF" }}>
            Here are recommendations from founders, managers and clients I&apos;ve worked with across SaaS, marketing and other businesses.
          </p>
        </div>
      </div>
      <div
        ref={stripRef}
        onMouseEnter={() => setRunning(false)}
        onMouseLeave={() => setRunning(true)}
        className="max-md:![-webkit-mask-image:linear-gradient(90deg,transparent,#000_16px,#000_calc(100%_-_16px),transparent)] max-md:![mask-image:linear-gradient(90deg,transparent,#000_16px,#000_calc(100%_-_16px),transparent)]"
        style={{
          marginTop: "clamp(40px,4vw,56px)",
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(90deg,transparent,#000 64px,#000 calc(100% - 64px),transparent)",
          maskImage: "linear-gradient(90deg,transparent,#000 64px,#000 calc(100% - 64px),transparent)",
        }}
      >
        <div style={{ display: "flex", alignItems: "stretch", width: "max-content", padding: "0 0 8px", animation: "zmarqR 58s linear infinite", animationPlayState: running && inView ? "running" : "paused" }}>
          {loop.map((r, i) => {
            // The second copy only exists to make the loop seamless: hidden from assistive tech and the tab order.
            const copy = i >= REVIEWS.length;
            return (
            <figure
              key={i}
              aria-hidden={copy || undefined}
              style={{
                flex: "0 0 auto",
                width: r.w,
                margin: "0 16px 0 0",
                borderRadius: 20,
                background: i % REVIEWS.length < 3 ? "#F2EFEA" : "#E6E2D9",
                color: "#202821",
                padding: "clamp(24px,2.2vw,32px)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "#7F5F26" }}>
                  {r.src === "Upwork" ? "Upwork ★ 5.0" : "LinkedIn recommendation"}
                </span>
                <a href={r.link} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined} aria-label={`View ${r.name}'s original ${r.src === "Upwork" ? "Upwork review" : "LinkedIn recommendation"}`} className="max-md:relative max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-3.5 max-md:after:content-['']" style={{ fontSize: 12.5, color: "#4A524B", borderBottom: "1px solid #CBC5B7" }}>
                  View original ↗
                </a>
              </div>
              <blockquote style={{ margin: 0, fontFamily: "var(--nf-general-sans)", fontWeight: 500, fontSize: r.fs, lineHeight: 1.4, letterSpacing: "-0.01em", flex: 1 }}>&quot;{r.q}&quot;</blockquote>
              <figcaption className="max-md:!justify-center" style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 16, borderTop: "1px solid #DAD6CC" }}>
                {r.img ? (
                  <BgImage src={r.img} alt={r.name} fit="cover" style={{ width: 44, height: 44, borderRadius: "50%", flex: "0 0 auto" }} />
                ) : (
                  <span style={{ width: 44, height: 44, borderRadius: "50%", flex: "0 0 auto", background: "#DDD7CB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{r.initials}</span>
                )}
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 600 }}>{r.name}</span>
                  <span style={{ display: "block", fontSize: 13, color: "#4A524B", lineHeight: 1.35 }}>{r.role}</span>
                </span>
              </figcaption>
            </figure>
            );
          })}
        </div>
      </div>
      <div style={{ height: "clamp(80px,8vw,112px)" }} />
    </section>
  );
}
