import { FlashSwoosh } from "./IdentityArt";
import { DiscoverArt } from "./DiscoverArt";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

/**
 * Discover on the home page: the apps that live in Zend, to use with your people. It sits in the
 * same frame as the ZendID section above it (same type, same swoosh, one text link) so it reads as
 * part of the page and not an advert. Copy follows .kiro/steering/user-facing-language.md.
 */
export function DiscoverSection() {
  return (
    <section id="discover" className="zid dsc" aria-labelledby="dsc-title">
      <div className="shell zid-grid dsc-grid">
        <div className="zid-copy">
          <Reveal as="p" className="kicker">
            Discover · New
          </Reveal>
          <Reveal as="h2" className="zid-title">
            <span id="dsc-title">
              Apps for{" "}
              <span className="zid-soft-line">
                <span className="zid-soft">
                  the group chat.
                  <FlashSwoosh id="dsc-ink" />
                </span>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="lede" delay={80}>
            Games, plans and little tools that open right inside Zend, next to the people you were just talking
            to. See how many of your people use each one, never who. A person at Zend checks every app before
            it&rsquo;s listed.
          </Reveal>
          <Reveal className="zid-actions" delay={140}>
            <a href={site.discoverUrl} className="text-link">
              Browse Discover <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
        <Reveal className="zid-visual" delay={100}>
          <DiscoverArt />
        </Reveal>
      </div>
    </section>
  );
}
