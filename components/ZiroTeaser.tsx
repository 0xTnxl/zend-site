import { Reveal } from "./Reveal";
import { DEMO, Hand } from "./ZiroArt";

/** The home page's pointer to /ziro: what's coming, in the /ziro colours. */
export function ZiroTeaser() {
  return (
    <section className="ziro-teaser" aria-labelledby="ziro-teaser-title">
      <div className="shell ziro-teaser-grid">
        <div>
          <Reveal as="p" className="kicker">
            Coming soon · Ziro by Zend
          </Reveal>
          <Reveal as="h2" className="ziro-teaser-title">
            <span id="ziro-teaser-title">
              Pay with{" "}
              <span className="ziro-teaser-soft">
                your palm.
                <svg className="ziro-teaser-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="ziro-teaser-ink" x1="0" x2="1">
                      <stop offset="0" stopColor="#ff3d7f" />
                      <stop offset="0.35" stopColor="#ffb020" />
                      <stop offset="0.7" stopColor="#22b8d6" />
                      <stop offset="1" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <path d="M4 18 C 70 6, 190 2, 296 12" />
                </svg>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="lede" delay={80}>
            No phone, no card, no cash. Hold up your hand at the canteen, the market or the taxi, and
            it&rsquo;s paid from your Zend. Any phone becomes a till.
          </Reveal>
          <Reveal className="ziro-teaser-actions" delay={140}>
            <a href="/ziro" className="text-link">
              See Ziro →
            </a>
          </Reveal>
        </div>
        <Reveal className="ziro-teaser-art" delay={100}>
          <Hand className="ziro-teaser-hand" />
          <p className="ziro-teaser-paid" aria-hidden="true">
            <span className="ziro-teaser-tick">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5 L10 17 L19 7.5" />
              </svg>
            </span>
            <span>
              <strong>Paid</strong> {DEMO.amount} · {DEMO.business}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
