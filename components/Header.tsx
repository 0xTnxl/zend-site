"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { ExplorePanel } from "./ExplorePanel";
import { WatchVideo } from "./LaunchVideo";
import "./explore.css";

/** The width from which Explore is a full-width panel that opens on hover. Matches explore.css. */
const WIDE = "(min-width: 900px)";

/** `home` is where the logo goes: the top of this page on the home page, the home page elsewhere. */
export function Header({ home = "#top" }: { home?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  // Opened by pointing at it, so that the first click keeps it open instead of closing it.
  const byHover = useRef(false);
  const path = usePathname()?.replace(/\/$/, "") ?? "";
  // Ziro is a ZendID application, so its page lights up Explore too.
  const onZendID = path.endsWith("/zendid") || path.endsWith("/ziro");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    byHover.current = false;
    setOpen(false);
  }, []);

  // While it's open: Escape, a click elsewhere or scrolling the page closes it.
  useEffect(() => {
    if (!open) return;
    const from = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - from) > 24) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, close]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** A mouse on a wide screen: the only case where hovering opens or closes anything. */
  const hovering = (e: React.PointerEvent) => e.pointerType === "mouse" && window.matchMedia(WIDE).matches;

  const later = (ms: number, next: boolean) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      byHover.current = next;
      setOpen(next);
    }, ms);
  };

  return (
    <>
      <header
        ref={header}
        className={`header${scrolled ? " header-scrolled" : ""}${open ? " is-menu-open" : ""}`}
        // The panel is inside the header, so leaving the header means leaving both.
        onPointerEnter={() => window.clearTimeout(timer.current)}
        onPointerLeave={(e) => {
          if (hovering(e)) later(220, false);
        }}
      >
        <div className="shell header-row">
          <a href={home} className="brand" aria-label={home === "#top" ? "Zend, back to top" : "Zend home"} onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zend-mark.png" alt="" width={28} height={28} />
            <span>Zend</span>
          </a>
          <nav className="header-nav" aria-label="Main">
            <span className="header-watch" onClick={close}>
              <WatchVideo className="header-link" />
            </span>
            <div
              className="explore"
              // Tabbing out of the button and its panel closes it.
              onBlur={(e) => {
                if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
              }}
            >
              <button
                ref={button}
                type="button"
                className={`header-link explore-button${onZendID ? " is-current" : ""}`}
                aria-expanded={open}
                aria-controls="explore-panel"
                onPointerEnter={(e) => {
                  if (hovering(e) && !open) later(70, true);
                }}
                onPointerLeave={() => {
                  // Passing over the button on the way somewhere else doesn't open it.
                  if (!open) window.clearTimeout(timer.current);
                }}
                onClick={() => {
                  window.clearTimeout(timer.current);
                  if (open && byHover.current) {
                    byHover.current = false;
                    return;
                  }
                  byHover.current = false;
                  setOpen(!open);
                }}
              >
                Explore
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 L6 8 L9.5 4.5" />
                </svg>
              </button>
              <div
                id="explore-panel"
                className="mega"
                inert={!open}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) close();
                }}
              >
                <ExplorePanel />
              </div>
            </div>
            <a href={site.appUrl} className="pill pill-ink pill-sm" onClick={close}>
              Open Zend
            </a>
          </nav>
        </div>
      </header>
      <div className={open ? "mega-scrim is-open" : "mega-scrim"} aria-hidden="true" />
    </>
  );
}
