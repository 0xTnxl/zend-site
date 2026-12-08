import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  FlashSwoosh,
  PalmScan,
  PalmSeal,
  Principles,
  SealedReceipt,
  SealedTicket,
  SealedWelcome,
  VerifySheet,
} from "@/components/IdentityArt";
import { LaunchVideo } from "@/components/LaunchVideo";
import { LitWords } from "@/components/LitWords";
import { Reveal } from "@/components/Reveal";
import { ZMark } from "@/components/ZMark";
import { Hand } from "@/components/ZiroArt";
import { site } from "@/lib/site";
import "./zendid.css";

// ZendID as it works now (docs/marketing/zendid-truth-2026-12.md, .kiro/specs/zendid Revision 2):
// set up once in Zend (selfie check, palms, ZendID PIN, limits). LIVE: set-up and the real-person
// check. EARLY ACCESS: Ziro at the till (either palm + ZendID PIN) and paying a shop from your own
// phone (scan the till's code, one palm, ZendID PIN for now). COMING: no PIN for small amounts,
// "Continue with ZendID" for apps, "your ID was checked". No @names (an @name is public), no
// colour flash, no uniqueness claims. Copy follows .kiro/steering/user-facing-language.md.

const title = "ZendID by Zend · Leave the cards at home";
const description =
  "Set up ZendID once in Zend. Pay at shops with your palm and your ZendID PIN, and show you're a real person without handing over who you are.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/zendid" },
  openGraph: { title, description, url: `${site.url}/zendid`, siteName: "Zend", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const STATEMENT =
  "You carry a card to prove it's you at the till, and hand over your name and your ID to prove it's you online. ZendID needs neither. Your palm is always with you, it's checked live when you hold it up, and nothing else changes hands.";

// Setting up, once, in the Zend app (Settings → ZendID). LIVE.
const STEPS = [
  { title: "A quick selfie.", body: "A short check that you're a real person. No ID card needed." },
  { title: "Your palms.", body: "Left and right, held up to your phone's camera. After this, either one works." },
  { title: "A ZendID PIN.", body: "Four numbers only you know. At a shop, it's how you say yes." },
  { title: "Your limits.", body: "The most per payment and per day. Nobody else can raise them." },
];

const PLACES: { phrase: string; body: string; art: ReactNode; link?: { href: string; label: string } }[] = [
  {
    phrase: "the counter.",
    body: "Ziro is ZendID at the till. Hold up either palm, enter your ZendID PIN, and it's paid from your Zend. No card, no phone, no cash. In early access, at shops that take Ziro.",
    art: <SealedReceipt />,
    link: { href: "/ziro", label: "See Ziro →" },
  },
  {
    phrase: "the door. Soon.",
    body: "A concert gate, a gym, a campus hall. Hold up your hand and it knows the ticket or the membership is really yours.",
    art: <SealedTicket />,
  },
  {
    phrase: "your own phone.",
    body: "Scan the till's code with Zend and hold one palm to your phone's camera, then your ZendID PIN. In early access, at shops that take Ziro. Soon, small amounts won't need your PIN, because a stranger would need your phone too.",
    art: <SealedWelcome />,
    link: { href: "/ziro", label: "See Ziro →" },
  },
  {
    phrase: "the next thing someone builds. Soon.",
    body: "“Continue with ZendID.” An app asks, you hold up one palm on your own phone, and the app gets a yes and a code that only works for it.",
    art: <VerifySheet app="Your app" />,
    link: { href: site.developersUrl, label: "Build on Zend →" },
  },
];

const CARE = [
  { big: "Off means gone", body: "Turn ZendID off and your palm details are destroyed. Leftover copies can't be read." },
  { big: "Three wrong PINs and it pauses", body: "Three wrong ZendID PINs pause it, and so does “Wasn't me” on any payment." },
  { big: "Your ID, only if you choose", body: "Soon ZendID will be able to say your ID was checked, sharing only what you pick, like your country or that you're over 18." },
];

export default function ZendIDPage() {
  return (
    <>
      <Header home="/" />
      <main id="top">
        {/* ── Hero ── */}
        <section className="hero zid-hero" aria-labelledby="hero-title">
          <div className="hero-glow zid-glow" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="kicker">ZendID by Zend · New</p>
              <h1 id="hero-title" className="hero-title zid-hero-title">
                <span className="hero-line">Leave the cards</span>
                <span className="hero-line hero-line-soft">
                  <span className="hero-any">
                    at home.
                    <FlashSwoosh id="zid-hero-ink" />
                  </span>
                </span>
              </h1>
              <p className="hero-lede">
                Set up ZendID once in Zend. Then pay at shops with your palm and your ZendID PIN, and show
                you&rsquo;re a real person without handing over who you are.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <a href="#how" className="text-link">
                  See how it works
                </a>
              </div>
              <p className="hero-note">Set it up in about two minutes. You choose who checks, every time.</p>
            </div>
            <div className="hero-visual">
              <PalmScan id="scan-hero" />
            </div>
          </div>
        </section>

        {/* ── Why ── */}
        <section className="statement" aria-label="Why ZendID">
          <div className="shell statement-grid">
            <LitWords text={STATEMENT} />
            <Reveal className="zid-statement-art">
              <PalmSeal id="seal-statement" className="zid-seal-big" />
            </Reveal>
          </div>
        </section>

        {/* ── How ── */}
        <section id="how" className="promises" aria-labelledby="zid-how-title">
          <div className="shell">
            <Reveal as="h2" className="section-title">
              <span id="zid-how-title">Set it up once. Then just your hand.</span>
            </Reveal>
            <ol className="promise-list zid-steps">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} as="li" className="promise" delay={i * 70}>
                  <p className="zid-step-n">{i + 1}</p>
                  <p className="zid-step-title">{s.title}</p>
                  <p className="zid-step-body">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Where ── */}
        <section className="anywhere" aria-labelledby="zid-where-title">
          <div className="shell anywhere-grid">
            <div className="anywhere-head">
              <p className="kicker">Where it works</p>
              <h2 id="zid-where-title" className="anywhere-title">
                ZendID works at
              </h2>
              <p className="anywhere-hint">&hellip;shops today, in early access. More places soon.</p>
            </div>
            <ol className="anywhere-list">
              {PLACES.map((p) => (
                <li key={p.phrase} className="anywhere-item zid-place">
                  <Reveal>
                    <p className="anywhere-prefix">ZendID works at</p>
                    <h3 className="anywhere-phrase">{p.phrase}</h3>
                    <p className="anywhere-body">{p.body}</p>
                    {p.link && (
                      <a href={p.link.href} className="text-link zid-place-link">
                        {p.link.label}
                      </a>
                    )}
                  </Reveal>
                  <Reveal className="anywhere-scene zid-scene" delay={100}>
                    {p.art}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What they learn ── */}
        <section className="zid-learn" aria-labelledby="zid-learn-title">
          <div className="shell">
            <Reveal as="h2" className="zid-learn-line">
              <span id="zid-learn-title">
                It&rsquo;s really <span className="zid-yes">you.</span>{" "}
                <span className="zid-soft-line">Nothing else.</span>
              </span>
            </Reveal>
            <Reveal as="p" className="lede zid-learn-sub" delay={80}>
              When apps can use ZendID (soon), they get a yes and a code that only works for them. Not your
              palm, your name, your balance or your money. Pictures of your palm are only read on your phone or inside Zend&rsquo;s sealed matching
              system, and never kept.
            </Reveal>
            <Reveal delay={120}>
              <Principles />
            </Reveal>
          </div>
        </section>

        {/* ── Built with care ── */}
        <section className="zid-care" aria-labelledby="zid-care-title">
          <div className="shell">
            <Reveal as="p" className="kicker">
              Built to protect you
            </Reveal>
            <Reveal as="h2" className="section-title">
              <span id="zid-care-title">Prove it&rsquo;s you, without giving yourself away.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              Your palm finds you, and your ZendID PIN says yes, at the till and on your own phone. Every
              check needs you there, holding up your hand.
            </Reveal>
            <dl className="zid-care-list">
              {CARE.map((c, i) => (
                <Reveal key={c.big} delay={i * 90}>
                  <dt>{c.big}</dt>
                  <dd>{c.body}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Final ── */}
        <section className="final" aria-labelledby="final-title">
          <ZMark className="final-watermark" />
          <Hand className="zid-final-hand" lines={false} />
          <div className="shell final-inner">
            <Reveal as="h2" className="final-title zid-final-title">
              <span id="final-title">Your hand is already there.</span>
            </Reveal>
            <Reveal as="p" className="final-lede zid-final-lede" delay={80}>
              Open Zend, go to Settings &rarr; ZendID, and set it up in about two minutes. Then pay with your
              palm wherever you see Ziro.
            </Reveal>
            <Reveal className="final-actions" delay={140}>
              <a href={site.appUrl} className="pill pill-light">
                Open Zend
              </a>
              <a href="/ziro" className="pill pill-ghost">
                See Ziro
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <LaunchVideo />
    </>
  );
}
