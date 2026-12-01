"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { WatchVideo } from "./LaunchVideo";

/** `home` is where the logo goes: the top of this page on the home page, the home page elsewhere. */
export function Header({ home = "#top" }: { home?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const onZiro = usePathname()?.replace(/\/$/, "").endsWith("/ziro") ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "header header-scrolled" : "header"}>
      <div className="shell header-row">
        <a href={home} className="brand" aria-label={home === "#top" ? "Zend, back to top" : "Zend home"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zend-mark.png" alt="" width={28} height={28} />
          <span>Zend</span>
        </a>
        <nav className="header-nav" aria-label="Main">
          <WatchVideo className="header-link" />
          <a href="/ziro" className="header-link" aria-current={onZiro ? "page" : undefined}>
            Ziro
          </a>
          <a href={site.developersUrl} className="header-link">Build on Zend</a>
          <a href={site.appUrl} className="pill pill-ink pill-sm">
            Open Zend
          </a>
        </nav>
      </div>
    </header>
  );
}
