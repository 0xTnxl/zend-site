import { Borderless } from "@/components/Borderless";
import { FeedSection } from "@/components/FeedSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LaunchVideo, WatchVideo } from "@/components/LaunchVideo";
import { Promises } from "@/components/Promises";
import { Together } from "@/components/Together";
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
                Zend is a social app where you chat, hang out and send money with your people,
                wherever they are.
              </p>
              <div className="hero-actions">
                <a href={site.appUrl} className="pill pill-ink">
                  Open Zend
                </a>
                <WatchVideo />
              </div>
              <p className="hero-note">Free between people. Sign in with Google.</p>
            </div>
          </div>
        </section>

        {/* One idea: do things with your people, wherever they are. Everything else Zend does is
            a click away in the header's Explore menu. */}
        <Together />
        <FeedSection />
        <Borderless />
        <Promises />
        <FinalCta />
      </main>
      <Footer />
      <LaunchVideo />
    </>
  );
}
