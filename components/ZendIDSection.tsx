import { FlashSwoosh, PalmScan, PLACES, Principles } from "./IdentityArt";
import { Reveal } from "./Reveal";

/**
 * ZendID on the home page: your @name, proven by your palm. The seal lands on the things that
 * are yours: a receipt (Ziro, paying at the counter), a ticket, a ballot, an account, a pass, a
 * parcel. Nothing here is live; the copy says "coming soon".
 */
export function ZendIDSection() {
  return (
    <section id="zendid" className="zid" aria-labelledby="zid-title">
      <div className="shell zid-grid">
        <div className="zid-copy">
          <Reveal as="p" className="kicker">
            ZendID · Coming soon
          </Reveal>
          <Reveal as="h2" className="zid-title">
            <span id="zid-title">
              Your @name.{" "}
              <span className="zid-soft-line">
                Proven by your{" "}
                <span className="zid-soft">
                  palm.
                  <FlashSwoosh id="zid-home-ink" />
                </span>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="lede" delay={80}>
            Online, anyone can claim to be anyone. With ZendID, you give an app your @name and your palm
            proves it&rsquo;s yours. The app learns it&rsquo;s really you. Never your palm, your balance or
            your money.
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
            A ticket knows who&rsquo;s holding it. ZendID knows whose it is.
          </Reveal>
          <Reveal as="p" className="zid-places-sub" delay={60}>
            Anything that should only work for you, sealed with your palm. Ziro, paying at the counter, is the
            first.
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
