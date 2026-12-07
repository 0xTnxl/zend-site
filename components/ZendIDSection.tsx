import { FlashSwoosh, PalmScan, PLACES, Principles } from "./IdentityArt";
import { Reveal } from "./Reveal";

/**
 * ZendID on the home page: leave the cards at home. Set up once; pay at shops with either palm and
 * the ZendID PIN (Ziro, rolling out). The seal lands on things that are yours: the receipt is
 * live, the rest say "soon". Truth: docs/marketing/zendid-truth-2026-12.md.
 */
export function ZendIDSection() {
  return (
    <section id="zendid" className="zid" aria-labelledby="zid-title">
      <div className="shell zid-grid">
        <div className="zid-copy">
          <Reveal as="p" className="kicker">
            ZendID · Rolling out
          </Reveal>
          <Reveal as="h2" className="zid-title">
            <span id="zid-title">
              Leave the cards{" "}
              <span className="zid-soft-line">
                <span className="zid-soft">
                  at home.
                  <FlashSwoosh id="zid-home-ink" />
                </span>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="lede" delay={80}>
            Set up ZendID once in Zend. At the shop, hold up either palm and enter your ZendID PIN. It&rsquo;s
            paid from your Zend, in your currency. No card, no phone, no cash.
          </Reveal>
          <Reveal className="zid-actions" delay={140}>
            <a href="/zendid" className="text-link">
              See ZendID →
            </a>
          </Reveal>
        </div>
        <Reveal className="zid-visual" delay={100}>
          <PalmScan id="scan-home" />
        </Reveal>
      </div>

      <div className="shell">
        <div className="zid-places-head">
          <Reveal as="h3" className="zid-places-title">
            Your palm finds you. Your PIN says yes.
          </Reveal>
          <Reveal as="p" className="zid-places-sub" delay={60}>
            Ziro, paying at the counter, is live and rolling out. Your own phone and other apps are next, and they
            never see your palm, your balance or your money.
          </Reveal>
        </div>
        <ol className="zid-places">
          {PLACES.map((p, i) => (
            <Reveal key={p.where} as="li" className="zid-place-item" delay={(i % 3) * 90}>
              <div className="zid-place-obj">{p.obj}</div>
              <p className="zid-place-where">{p.where}</p>
              <p className="zid-place-line">{p.line}</p>
              {p.link && (
                <a href={p.link.href} className="text-link zid-place-link">
                  {p.link.label}
                </a>
              )}
            </Reveal>
          ))}
        </ol>
        <Reveal delay={80}>
          <Principles />
        </Reveal>
      </div>
    </section>
  );
}
