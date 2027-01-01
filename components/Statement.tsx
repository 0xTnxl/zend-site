"use client";

import { useEffect, useRef, useState } from "react";

const TEXT =
  "Zend is a social app for you and your people. Make plans, trade jokes, flip for who gets the ice, send your share of the cake. Next door or three timezones away, it all happens in one place.";
const WORDS = TEXT.split(" ");

/** A paragraph that lights up word by word as it scrolls through the screen. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(WORDS.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the paragraph's top reaches 80% of the screen, done once it's centred.
      const start = vh * 0.8;
      const end = vh * 0.5 - r.height * 0.5;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      setLit(Math.round(p * WORDS.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="statement" aria-label="What Zend is">
      <div className="shell statement-grid">
        <p ref={ref} className="statement-text">
          <span className="sr-only">{TEXT}</span>
          <span aria-hidden="true">
            {WORDS.map((w, i) => (
              <span key={i} className={i < lit ? "word word-lit" : "word"}>
                {w}{" "}
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
