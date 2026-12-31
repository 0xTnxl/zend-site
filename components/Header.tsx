"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { WatchVideo } from "./LaunchVideo";

/** Everything Zend has beyond the home page's one idea. */
const EXPLORE = [
  { href: "/zendid", name: "ZendID", line: "Pay with your palm. Early access at shops." },
  { href: site.discoverUrl, name: "Discover", line: "Apps for you and your people." },
  { href: site.developersUrl, name: "Build on Zend", line: "For developers." },
];

/** `home` is where the logo goes: the top of this page on the home page, the home page elsewhere. */
export function Header({ home = "#top" }: { home?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname()?.replace(/\/$/, "") ?? "";
  // Ziro is a ZendID application, so its page lights up the ZendID link too.
  const onZendID = path.endsWith("/zendid") || path.endsWith("/ziro");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // <details> opens and closes by itself. This adds Escape and a click elsewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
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
          <details
            ref={menu}
            className="explore"
            // Tabbing out closes it.
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
            }}
          >
            <summary className={onZendID ? "header-link explore-button is-current" : "header-link explore-button"}>
              Explore
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 L6 8 L9.5 4.5" />
              </svg>
            </summary>
            <ul className="explore-panel">
              {EXPLORE.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    aria-current={l.href === "/zendid" && onZendID ? "page" : undefined}
                    onClick={() => {
                      if (menu.current) menu.current.open = false;
                    }}
                  >
                    <strong>{l.name}</strong>
                    <span>{l.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <a href={site.appUrl} className="pill pill-ink pill-sm">
            Open Zend
          </a>
        </nav>
      </div>
    </header>
  );
}
