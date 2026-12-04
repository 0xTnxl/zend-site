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
  PaintChips,
  PatternScene,
  Shredded,
  TillDemo,
  Vault,
} from "@/components/ZiroArt";
import { PalmScan, PLACES as ZENDID_PLACES } from "@/components/IdentityArt";
import { site } from "@/lib/site";
import "./ziro.css";

// Ziro is ZendID at the counter: palm pay for merchants, the first ZendID application. It isn't
// live yet. This page sells the idea; every claim on it is how Ziro is built to work
// (.kiro/specs/ziro-palm-pay, ziro/enclave). Two ways to pay, as the till does them:
// - palm alone: matched inside the sealed vault among people with palm pay, only when they pay;
// - @name first (customer_tag, src/ziro/charges.rs): both palms checked 1:1 against that one
//   person (matching.rs `verify`). Needs the front-camera flash (routes.rs); repeated wrong palms
//   pause paying with that @name and tell its owner (src/ziro/enclave_link.rs).
// The colour flash only happens on the front camera; the back camera always asks for the PIN.
// Copy follows .kiro/steering/user-facing-language.md and docs/marketing/04-zendid.md.
// Same design language as the home page: paper, type, drawn objects, no boxes.

const title = "Ziro · ZendID at the counter · Pay with your palm";
const description =
  "Ziro is ZendID at the counter. No phone, no card, no cash: hold up your hand and it's paid, straight from your Zend. Any phone becomes a till. Coming soon.";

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
  { title: "They type the amount.", body: "On any phone with Zend. Then they turn it around to face you." },
  { title: "You show your palm.", body: "About a hand's length from the screen. No app to open, nothing to unlock." },
  { title: "The screen flashes colour.", body: "On the front camera, a quick burst of light that only a real, living hand can answer." },
  { title: "Paid.", body: "The money lands in their Zend. You get a notification, with a “Wasn’t me” button." },
];

// The two ways to pay at a Ziro till. Same palm, same vault; the @name narrows it to you.
const WAYS = [
  ["Just your palm.", "Hold it up and it's paid. It's matched inside the sealed vault, only at the moment you pay and only among people who turned on palm pay. The shop sees your first name."],
  ["Your @name, then both palms.", "Type your @name at the till and show both palms. Each has to match you, and only you, so the shop knows it's really you. They see the @name you typed."],
  ["The wrong palm gets nowhere.", "If someone else's palm keeps failing your @name, paying with your @name pauses and you're told."],
] as const;

// ZendID beyond the counter: the sealed objects from the ZendID page.
const BEYOND = ZENDID_PLACES.filter((p) => ["At the gate", "At the polls", "At sign-up"].includes(p.where));

const HOW: { phrase: ReactNode; body: string; art: ReactNode }[] = [
  {
    phrase: "a pattern, not a picture.",
    body: "The phone finds the lines and creases of your palm and turns them into numbers. The picture never leaves the phone, and it's thrown away the moment it's read.",
    art: <PatternScene />,
  },
  {
    phrase: "a flash only skin can answer.",
    body: "On the front camera, the till lights your palm with colours picked fresh for every payment. Living skin reflects them back in a way a photo, a screen or a recording can't fake in time.",
    art: <PaintChips />,
  },
  {
    phrase: "a vault nobody can open.",
    body: "Your pattern is locked twice and only ever unlocked inside sealed hardware that nobody can open, not even Zend. What runs inside is public, and it's checked before it's allowed to switch on.",
    art: <Vault />,
  },
  {
    phrase: "limits only you can change.",
    body: "You choose how much can go with just your palm, and the most per payment and per day. No shop, no hacker and no one at Zend can raise them. Above your limit, it asks for your Ziro PIN.",
    art: <LimitsNote />,
  },
  {
    phrase: "delete means gone.",
    body: "Every palm pattern has its own lock, and only one. Turn off palm pay and that lock is destroyed. Any copy left anywhere becomes unreadable noise.",
    art: <Shredded />,
  },
];

const PAYING = [
  ["Leave your phone behind.", "At the gym, out on a run, hands full or battery dead. Your palm is always with you."],
  ["Your palm travels with you.", "Ramen in Tokyo comes out of your Zend in euros, if euros are what you use. No card abroad, no exchange counter, no maths."],
  ["Private at the counter.", "They see your first name, or the @name you chose to type. Never your balance or your money."],
  ["One tap to stop it.", "Pause it or delete it in seconds. Tap “Wasn't me” on any payment and palm pay pauses at once."],
] as const;

const SELLING = [
  ["Your phone is the till.", "No card machine to buy, rent or charge. Open Ziro in Zend, type the amount, turn it around."],
  ["Money lands in your Zend.", "The moment it says Paid, it's yours. No waiting days for a payout."],
  ["Customers from anywhere.", "A visitor from Lisbon pays your stall in Nairobi with their palm. They spend euros, you get shillings."],
  ["One small Ziro fee: 0.1%.", "That's 0.1% of each payment, and nothing monthly. Refunds are one tap from your Zend."],
] as const;

const BAR = [
  { big: "1 in 100,000", body: "The most often Ziro may mistake one person for another." },
  { big: "Every skin tone", body: "Measured group by group. If any falls short, Ziro waits." },
  { big: "Every light", body: "Bright sun, dim canteens, old phones and new ones." },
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
              <a href="/zendid" className="kicker z-parent">Ziro · ZendID at the counter · Coming soon</a>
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
                No phone, no card, no cash. Hold up your hand and it&rsquo;s paid, straight from your
                Zend. Any phone becomes a till.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <a href="#how" className="text-link">
                  See how it works
                </a>
              </div>
              <p className="hero-note">Free to set up. You choose your limits.</p>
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
              <span id="z-steps-title">Hold up your hand. That&rsquo;s the checkout.</span>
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
            <Reveal as="p" className="footnote z-steps-note">
              A bigger amount, a till using its back camera, or something looks unusual? It asks for
              your 4-digit Ziro PIN, on a number pad that shuffles every time.
            </Reveal>
          </div>
        </section>

        {/* ── Your @name (ZendID at the counter) ── */}
        <section className="z-name" aria-labelledby="z-name-title">
          <div className="shell z-name-grid">
            <div>
              <Reveal as="p" className="kicker">
                Ziro runs on ZendID
              </Reveal>
              <Reveal as="h2" className="section-title">
                <span id="z-name-title">Your @name, then your hand.</span>
              </Reveal>
              <Reveal as="p" className="lede z-name-lede" delay={80}>
                Pay with your palm on its own, or type your @name first. Then your palm only has to match
                you, not everyone on Zend.
              </Reveal>
              <dl className="z-side-list z-name-list">
                {WAYS.map(([t, b], i) => (
                  <Reveal key={t} delay={i * 70}>
                    <dt>{t}</dt>
                    <dd>{b}</dd>
                  </Reveal>
                ))}
              </dl>
              <Reveal as="p" className="footnote z-name-note" delay={120}>
                Paying with your @name uses the colour flash, so the till has to use its front camera.
              </Reveal>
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
              Before it switches on
            </Reveal>
            <Reveal as="h2" className="section-title">
              <span id="z-gate-title">Built for every hand, or not at all.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              Ziro won&rsquo;t take a single real payment until it clears the bar. It has to tell people
              apart, catch photos and screens, and work just as well for everyone. It&rsquo;s trained
              with people who chose to help, and nobody else.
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
                  Ziro is the first thing ZendID does. With your yes, the same palm proves your @name at a gate,
                  a ballot or a sign-up. They learn it&rsquo;s really you, never your palm, your balance or your
                  money.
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
              Get Zend now. The day Ziro switches on, setting up your palm takes a couple of minutes.
              Your phone is already a till, and the same palm will prove your @name with ZendID.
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
