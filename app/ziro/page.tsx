import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LaunchVideo } from "@/components/LaunchVideo";
import { LitWords } from "@/components/LitWords";
import { Reveal } from "@/components/Reveal";
import { ZMark } from "@/components/ZMark";
import {
  DayReceipt,
  Hand,
  LimitsNote,
  PaidNotice,
  PatternScene,
  PinNote,
  Shredded,
  TillDemo,
  Vault,
} from "@/components/ZiroArt";
import { PalmScan, PLACES as ZENDID_PLACES } from "@/components/IdentityArt";
import { site } from "@/lib/site";
import "./ziro.css";

// Ziro is ZendID at the counter, in EARLY ACCESS ("at shops that take Ziro"; never "coming soon"
// or "rolling out"). Two ways to pay, as the app does it (ziro_till.dart, pay_with_palm_screen.dart,
// ziro/enclave): at the till, the shop types the amount, the customer holds up either palm to any
// camera (back or front), the till may greet them by first name, and the ZendID PIN says yes. Or
// the customer scans the till's code with Zend and holds one palm to their own phone, then the
// ZendID PIN (no PIN for small amounts is COMING). No typed @name, no colour flash.
// Copy follows docs/marketing/zendid-truth-2026-12.md and .kiro/steering/user-facing-language.md.
// Same design language as the home page: paper, type, drawn objects, no boxes.

const title = "Ziro · ZendID at the counter · Pay with your palm";
const description =
  "Ziro is ZendID at the counter. Hold up either palm, enter your ZendID PIN, and it's paid straight from your Zend. No card, no phone, no cash. Any phone becomes a till.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ziro" },
  openGraph: { title, description, url: `${site.url}/ziro`, siteName: "Zend", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// Like the home page's ribbons: everyday moments, everywhere. No home country.
const PLACES = [
  "ramen in Tokyo",
  "a taxi in Lagos",
  "the market in Nairobi",
  "coffee in Lisbon",
  "a haircut in São Paulo",
  "the bus in Manila",
  "a gig in London",
  "tacos in Houston",
  "street food in Seoul",
  "the canteen in Accra",
];
const SELLERS = ["Canteens", "Market traders", "Drivers", "Salons", "Event gates", "Delivery riders", "Tutors", "Pop-ups", "Campus shops", "Night markets"];

const STATEMENT =
  "Every day you pay for something in person. Lunch, a ride, a haircut. And every time, you reach for something: a card, some cash, a phone that won’t unlock. With Ziro you reach for nothing. Your hand is already there.";

const STEPS = [
  { title: "They type the amount.", body: "On any phone with Zend, or in a browser." },
  { title: "You hold up either palm.", body: "They point the camera at your hand, or turn the screen to you. Nothing to open, nothing to unlock." },
  { title: "You enter your ZendID PIN.", body: "The till may greet you by first name. Four numbers, and that's you saying yes." },
  { title: "Paid.", body: "The money lands in their Zend. You get a notification, with a “Wasn’t me” button." },
];

// Ziro runs on ZendID: set up once, then either palm and the PIN.
const WAYS = [
  ["Set up once.", "In the Zend app, Settings → ZendID: a quick selfie, your palms, a ZendID PIN and your limits. About two minutes."],
  ["Either palm.", "Left or right, whichever hand is free. It's matched inside Zend's sealed matching system, only at the moment you pay."],
  ["Your PIN says yes.", "A palm alone never pays at a shop. Three wrong PINs and ZendID pauses."],
] as const;

// ZendID beyond the counter: the sealed objects from the ZendID page.
const BEYOND = ZENDID_PLACES.filter((p) => !p.where.startsWith("At the counter"));

const HOW: { phrase: ReactNode; body: string; art: ReactNode }[] = [
  {
    phrase: "a pattern, not a picture.",
    body: "The lines and creases of your palm become numbers. Pictures of your palm are only read on a phone or inside Zend's sealed matching system, and never kept.",
    art: <PatternScene />,
  },
  {
    phrase: "a yes only you can give.",
    body: "Your palm finds you; your ZendID PIN says yes. The number pad shuffles every time, and three wrong tries pause ZendID.",
    art: <PinNote />,
  },
  {
    phrase: "a vault nobody can open.",
    body: "Your palm details are locked and only ever unlocked inside Zend's sealed matching system, which nobody can open. Its code is checked before it's allowed to run.",
    art: <Vault />,
  },
  {
    phrase: "limits only you can change.",
    body: "You choose the most per payment and per day. No shop and no hacker can raise them, and nothing above them ever goes through.",
    art: <LimitsNote />,
  },
  {
    phrase: "delete means gone.",
    body: "Every palm pattern has its own lock, and only one. Turn off ZendID and that lock is destroyed. Any copy left anywhere becomes unreadable noise.",
    art: <Shredded />,
  },
];

const PAYING = [
  ["Leave your phone behind.", "At the gym, out on a run, hands full or battery dead. Your palm is always with you."],
  ["Your palm travels with you.", "Ramen in Tokyo comes out of your Zend in euros, if euros are what you use. No card abroad, no exchange counter, no maths."],
  ["Private at the counter.", "They see your first name. Never your balance or your money."],
  ["One tap to stop it.", "Pause it or delete it in seconds. Tap “Wasn't me” on any payment and ZendID pauses at once."],
] as const;

const SELLING = [
  ["Your phone is the till.", "No card machine to buy, rent or charge. Open Ziro in Zend, type the amount, point the camera at their palm."],
  ["Money lands in your Zend.", "The moment it says Paid, it's yours. No waiting days for a payout."],
  ["Customers from anywhere.", "A visitor from Lisbon pays your stall in Nairobi with their palm. They spend euros, you get shillings."],
  ["One small Ziro fee.", "A small fee on each payment, and nothing monthly. Refunds are one tap from your Zend."],
] as const;

const BAR = [
  { big: "Palm and PIN", body: "A palm alone never pays at a shop. Your ZendID PIN has to say yes too." },
  { big: "Either hand", body: "Left or right, whichever is free, held to any phone camera, back or front." },
  { big: "Your limits", body: "Nothing goes through above the most you set per payment and per day." },
];

function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={reverse ? "marquee-track marquee-track-reverse" : "marquee-track"}>
      {[...items, ...items].map((t, i) => (
        <span key={i} className="marquee-item">
          {t}
          <span className="marquee-star">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function ZiroPage() {
  return (
    <>
      <Header home="/" />
      <main id="top">
        {/* ── Hero ── */}
        <section className="hero z-hero" aria-labelledby="hero-title">
          <div className="hero-glow z-glow" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <a href="/zendid" className="kicker z-parent">Ziro · ZendID at the counter · Early access</a>
              <h1 id="hero-title" className="hero-title z-hero-title">
                <span className="hero-line">Pay with</span>
                <span className="hero-line hero-line-soft">
                  <span className="hero-any">
                    your palm.
                    <svg className="swoosh z-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="z-swoosh-ink" x1="0" x2="1">
                          <stop offset="0" stopColor="#ff3d7f" />
                          <stop offset="0.35" stopColor="#ffb020" />
                          <stop offset="0.7" stopColor="#22b8d6" />
                          <stop offset="1" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                      <path d="M4 18 C 70 6, 190 2, 296 12" pathLength={1} />
                    </svg>
                  </span>
                </span>
              </h1>
              <p className="hero-lede">
                Hold up either palm, enter your ZendID PIN, and it&rsquo;s paid straight from your Zend.
                No card, no phone, no cash. Any phone becomes a till.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <a href="#how" className="text-link">
                  See how it works
                </a>
              </div>
              <p className="hero-note">In early access, at shops that take Ziro. You choose your limits.</p>
            </div>
            <div className="hero-visual">
              <TillDemo />
            </div>
          </div>
        </section>

        {/* ── Everywhere in person ── */}
        <section className="ribbons" aria-label="Where Ziro works">
          <p className="sr-only">
            Pay with your palm at {PLACES.join(", ")}. Take payments as {SELLERS.join(", ")}.
          </p>
          <div className="marquee marquee-green" aria-hidden="true">
            <Track items={PLACES} />
          </div>
          <div className="marquee marquee-ink" aria-hidden="true">
            <Track items={SELLERS} reverse />
          </div>
        </section>

        {/* ── Why ── */}
        <section className="statement" aria-label="Why Ziro">
          <div className="shell statement-grid">
            <LitWords text={STATEMENT} />
            <Reveal className="z-statement-art">
              <Hand className="z-hand-big" />
            </Reveal>
          </div>
        </section>

        {/* ── The checkout ── */}
        <section className="promises" aria-labelledby="z-steps-title">
          <div className="shell">
            <Reveal as="h2" className="section-title">
              <span id="z-steps-title">Your palm. Your PIN. That&rsquo;s the checkout.</span>
            </Reveal>
            <ol className="promise-list z-steps">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} as="li" className="promise" delay={i * 70}>
                  <p className="z-step-n">{i + 1}</p>
                  <p className="z-step-title">{s.title}</p>
                  <p className="z-step-body">{s.body}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="z-own" delay={60}>
              <p className="z-step-title">Or pay from your own phone.</p>
              <p className="z-step-body">
                Scan the till&rsquo;s code with Zend, check the shop and the amount, and hold one palm to your
                phone&rsquo;s camera. Then your ZendID PIN, for now. The till turns to Paid by itself.
              </p>
            </Reveal>
            <Reveal as="p" className="footnote z-steps-note">
              The PIN pad shuffles every time, so nobody can learn your PIN from where you tap.
            </Reveal>
          </div>
        </section>

        {/* ── Runs on ZendID ── */}
        <section className="z-name" aria-labelledby="z-name-title">
          <div className="shell z-name-grid">
            <div>
              <Reveal as="p" className="kicker">
                Ziro runs on ZendID
              </Reveal>
              <Reveal as="h2" className="section-title">
                <span id="z-name-title">Your palm finds you. Your PIN says yes.</span>
              </Reveal>
              <Reveal as="p" className="lede z-name-lede" delay={80}>
                Set up ZendID once in Zend, and every Ziro till knows your hand. Nothing to carry, nothing to
                type but four numbers.
              </Reveal>
              <dl className="z-side-list z-name-list">
                {WAYS.map(([t, b], i) => (
                  <Reveal key={t} delay={i * 70}>
                    <dt>{t}</dt>
                    <dd>{b}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
            <Reveal className="z-name-art" delay={100}>
              <PalmScan id="scan-ziro" />
            </Reveal>
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="how" className="anywhere" aria-labelledby="z-how-title">
          <div className="shell anywhere-grid">
            <div className="anywhere-head">
              <h2 id="z-how-title" className="anywhere-title">
                Feels like magic. Built like a vault.
              </h2>
              <p className="anywhere-hint">Your palm becomes&hellip;</p>
            </div>
            <ol className="anywhere-list">
              {HOW.map((h, i) => (
                <li key={i} className="anywhere-item z-how-item">
                  <Reveal>
                    <p className="anywhere-prefix">Your palm becomes</p>
                    <h3 className="anywhere-phrase">{h.phrase}</h3>
                    <p className="anywhere-body">{h.body}</p>
                  </Reveal>
                  <Reveal className="anywhere-scene" delay={100}>
                    {h.art}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Nobody ── */}
        <section className="z-nobody" aria-label="Who can move your money">
          <div className="shell">
            <Reveal as="p" className="z-nobody-line">
              Not the shop. Not a hacker. <span className="z-nobody-zend">Not even Zend.</span>
            </Reveal>
            <Reveal as="p" className="lede z-nobody-sub" delay={80}>
              Nobody but you can link your palm to your money, or take more than you allowed.
            </Reveal>
          </div>
        </section>

        {/* ── Both sides of the counter ── */}
        <section className="borderless z-sides" aria-labelledby="z-sides-title">
          <div className="shell">
            <Reveal as="h2" className="section-title">
              <span id="z-sides-title">Made for both sides of the counter.</span>
            </Reveal>
            <div className="z-side">
              <div>
                <Reveal as="p" className="kicker">
                  If you&rsquo;re paying
                </Reveal>
                <dl className="z-side-list">
                  {PAYING.map(([t, b], i) => (
                    <Reveal key={t} delay={i * 70}>
                      <dt>{t}</dt>
                      <dd>{b}</dd>
                    </Reveal>
                  ))}
                </dl>
              </div>
              <Reveal className="z-side-art" delay={120}>
                <PaidNotice />
              </Reveal>
            </div>
            <div className="z-side z-side-flip">
              <div>
                <Reveal as="p" className="kicker">
                  If you&rsquo;re getting paid
                </Reveal>
                <dl className="z-side-list">
                  {SELLING.map(([t, b], i) => (
                    <Reveal key={t} delay={i * 70}>
                      <dt>{t}</dt>
                      <dd>{b}</dd>
                    </Reveal>
                  ))}
                </dl>
              </div>
              <Reveal className="z-side-art" delay={120}>
                <DayReceipt />
              </Reveal>
            </div>
            <p className="footnote">
              Example amounts at an example rate; Zend uses the day&rsquo;s. Everyone pays and gets
              paid in their own currency.
            </p>
          </div>
        </section>

        {/* ── The bar ── */}
        <section className="z-gate" aria-labelledby="z-gate-title">
          <div className="shell">
            <Reveal as="p" className="kicker">
              Built to protect you
            </Reveal>
            <Reveal as="h2" className="section-title">
              <span id="z-gate-title">Built for every hand, or not at all.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              Ziro has to tell people apart and work just as well for everyone. It&rsquo;s trained with
              people who chose to help, and nobody else.
            </Reveal>
            <dl className="z-bar">
              {BAR.map((b, i) => (
                <Reveal key={b.big} className="z-bar-item" delay={i * 90}>
                  <dt>{b.big}</dt>
                  <dd>{b.body}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Beyond the counter: the rest of ZendID ── */}
        <section className="z-parent-band" aria-labelledby="z-parent-title">
          <div className="shell">
            <div className="zid-places-head z-parent-head">
              <div>
                <Reveal as="p" className="kicker">
                  Part of ZendID
                </Reveal>
                <Reveal as="h2" className="zid-places-title">
                  <span id="z-parent-title">The counter is just the start.</span>
                </Reveal>
              </div>
              <div>
                <Reveal as="p" className="zid-places-sub" delay={60}>
                  Ziro is the first thing ZendID does. Soon the same palm will confirm it&rsquo;s you on your own
                  phone and in other apps. They&rsquo;ll get a yes, never your palm, your balance or your money.
                </Reveal>
                <Reveal delay={120}>
                  <a href="/zendid" className="text-link z-parent-link">
                    See ZendID →
                  </a>
                </Reveal>
              </div>
            </div>
            <ol className="zid-places">
              {BEYOND.map((p, i) => (
                <Reveal key={p.where} as="li" className="zid-place-item" delay={i * 90}>
                  <div className="zid-place-obj">{p.obj}</div>
                  <p className="zid-place-where">{p.where}</p>
                  <p className="zid-place-line">{p.line}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Final ── */}
        <section className="final" aria-labelledby="final-title">
          <ZMark className="final-watermark" />
          <Hand className="z-final-hand" lines={false} />
          <div className="shell final-inner">
            <Reveal as="h2" className="final-title z-final-title">
              <span id="final-title">The future of paying is in your hands.</span>
            </Reveal>
            <Reveal as="p" className="final-lede z-final-lede" delay={80}>
              Set up ZendID in Zend in about two minutes, and pay with your palm wherever you see Ziro.
              Selling? Your phone is already a till.
            </Reveal>
            <Reveal className="final-actions" delay={140}>
              <a href={site.appUrl} className="pill pill-light">
                Open Zend
              </a>
              <a href="/zendid" className="pill pill-ghost">
                See ZendID
              </a>
              {site.playStoreUrl && (
                <a href={site.playStoreUrl} className="pill pill-ghost">
                  Get it on Google Play
                </a>
              )}
              {site.appStoreUrl && (
                <a href={site.appStoreUrl} className="pill pill-ghost">
                  Download on the App Store
                </a>
              )}
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <LaunchVideo />
    </>
  );
}
