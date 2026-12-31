import { Borderless } from "@/components/Borderless";
import { DiscoverSection } from "@/components/DiscoverSection";
import { Feed } from "@/components/Feed";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LaunchVideo, WatchVideo } from "@/components/LaunchVideo";
import { Network } from "@/components/Network";
import { Promises } from "@/components/Promises";
import { Ribbons } from "@/components/Ribbons";
import { Statement } from "@/components/Statement";
import { WorksIn } from "@/components/WorksIn";
import { ZendNote } from "@/components/ZendNote";
import { ZendIDSection } from "@/components/ZendIDSection";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <a href="/zendid" className="hero-chip">
                <span className="hero-chip-tag">New</span>
                <span>
                  <strong>ZendID</strong>
                  <span className="hero-chip-long">: pay with your palm, leave the cards at home</span> →
                </span>
              </a>
              <h1 id="hero-title" className="hero-title">
                <span className="hero-line">Your people,</span>
                <span className="hero-line hero-line-soft">
                  <span className="hero-any">
                    any place.
                    <svg className="swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M4 18 C 70 6, 190 2, 296 12" pathLength={1} />
                    </svg>
                  </span>
                </span>
              </h1>
              <p className="hero-lede">
                Chat, play, chip in. When it&rsquo;s money, hand it to a name, drop it in a chat or
                leave it as a link, and it shows up in their currency.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <WatchVideo />
              </div>
              <p className="hero-note">Free between people. Sign in with Google.</p>
            </div>
            <div className="hero-visual">
              <ZendNote />
            </div>
          </div>
        </section>

        <Ribbons />
        {/* People doing things together come before money (copy guide §1). */}
        <DiscoverSection />
        <Network />
        <Feed />
        <Statement />
        <WorksIn />
        <Borderless />
        <ZendIDSection />
        <Promises />
        <FinalCta />
      </main>
      <Footer />
      <LaunchVideo />
    </>
  );
}
