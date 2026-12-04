import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  FlashSwoosh,
  PalmScan,
  PalmSeal,
  Principles,
  SealedBallot,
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

// ZendID isn't live. It describes how it works: the person gives their @name and their palm is
// checked 1:1 against that one person (as Ziro's tag check, ziro/enclave/src/matching.rs). Apps
// learn the @name and a yes, never the palm or money. Three failed palms against one @name pause
// its checks and tell the person (src/ziro/enclave_link.rs). "One person, one account" is gated
// and only ever "later".
// Copy follows .kiro/steering/user-facing-language.md.

const title = "ZendID by Zend · Your @name, proven by your palm";
const description =
  "Give an app your @name and your palm proves it's yours. The app learns it's really you, never your palm, your balance or your money. Coming soon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/zendid" },
  openGraph: { title, description, url: `${site.url}/zendid`, siteName: "Zend", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const STATEMENT =
  "Online, nobody can tell a person from a bot. Bots vote, bots queue for tickets, bots sign up a thousand times. The old fix was to hand over your name, your ID card, your face. ZendID asks for none of it. Your @name says who you are, your palm proves it, and nothing else changes hands.";

const STEPS = [
  { title: "An app asks.", body: "A vote, a ticket drop, a sign-up. It sends you to Zend to check it's really you." },
  { title: "You give your @name.", body: "In your own Zend app you see exactly what they'll learn: your @name, and that it's really you." },
  { title: "You hold up your palm.", body: "A quick flash of colour on your palm, then your Ziro PIN. That's you saying yes." },
  { title: "They get a yes.", body: "The app knows it's really you. It never sees your palm, your balance or your money." },
];

const PLACES: { phrase: string; body: string; art: ReactNode; link?: { href: string; label: string } }[] = [
  {
    phrase: "the counter.",
    body: "Ziro is ZendID at the till. Hold up your hand and it's paid from your Zend. Type your @name first and your palm only has to match you, not everyone. No phone, no card, no cash.",
    art: <SealedReceipt />,
    link: { href: "/ziro", label: "See Ziro →" },
  },
  {
    phrase: "the door.",
    body: "A concert gate, a gym, a campus hall. Give your @name, hold up your hand, and it knows the ticket or the membership is really yours. Nobody can walk in as you.",
    art: <SealedTicket />,
  },
  {
    phrase: "any app.",
    body: "Sign up, vote, get the drop. Apps know the @name in front of them belongs to the person using it, not a bot and not someone pretending.",
    art: (
      <div className="zid-pair">
        <SealedWelcome />
        <SealedBallot />
      </div>
    ),
  },
  {
    phrase: "the next thing someone builds.",
    body: "Builders on Zend will be able to ask the question the internet never could: is this really @them? One answer, backed by a palm.",
    art: <VerifySheet app="Your app" tag="you" />,
    link: { href: site.developersUrl, label: "Build on Zend →" },
  },
];

const CARE = [
  { big: "Its own switch", body: "Off until you turn it on, separate from paying with your palm. Turn it off and every check is declined." },
  { big: "The wrong palm gets nowhere", body: "If a palm doesn't match your @name three times, checks with your @name pause for half an hour and you're told." },
  { big: "Later: counted once", body: "Once it's proven at scale, ZendID will also be able to say a person hasn't been counted twice. Not before." },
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
              <p className="kicker">ZendID by Zend · Coming soon</p>
              <h1 id="hero-title" className="hero-title zid-hero-title">
                <span className="hero-line">Your @name.</span>
                <span className="hero-line hero-line-soft">
                  Proven by your{" "}
                  <span className="hero-any">
                    palm.
                    <FlashSwoosh id="zid-hero-ink" />
                  </span>
                </span>
              </h1>
              <p className="hero-lede">
                Online, anyone can claim to be anyone. Give an app your @name and your palm proves it&rsquo;s
                yours. The app learns it&rsquo;s really you. Never your palm, your balance or your money.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <a href="#how" className="text-link">
                  See how it works
                </a>
              </div>
              <p className="hero-note">Free for people. You choose who checks, every time.</p>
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
              <PalmSeal id="seal-statement" tag="you" className="zid-seal-big" />
            </Reveal>
          </div>
        </section>

        {/* ── How ── */}
        <section id="how" className="promises" aria-labelledby="zid-how-title">
          <div className="shell">
            <Reveal as="h2" className="section-title">
              <span id="zid-how-title">Four steps. Your @name, then your hand.</span>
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
              <p className="anywhere-hint">…anywhere you need to prove it&rsquo;s you.</p>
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
              Apps get the @name you gave and a yes. Not your palm, your face, your balance or your money. Photos
              of your palm never leave your phone, and the pattern is only read inside sealed hardware.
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
              Before it switches on
            </Reveal>
            <Reveal as="h2" className="section-title">
              <span id="zid-care-title">Prove it&rsquo;s you, without giving yourself away.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              ZendID uses the same palm, the same sealed vault and the same bar as Ziro: it has to work equally
              well for every skin tone, in every kind of light, on every kind of phone, before it takes a single
              real check.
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
              <span id="final-title">The internet, with people in it.</span>
            </Reveal>
            <Reveal as="p" className="final-lede zid-final-lede" delay={80}>
              ZendID is coming to Zend. Get Zend now, and when it switches on, setting up your palm takes a couple
              of minutes. The same palm pays with Ziro.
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
