"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Currency } from "@/lib/money";
import type { Person } from "@/lib/people";
import "./phone.css";

// A phone running Zend's chat screen. Sizes, colours and icons are copied from the app
// (zendapp: dm_thread_screen.dart, dm_message_bubble.dart, dm_input_bar.dart, zapp_card.dart),
// so change them here when they change there.

export type Msg = {
  from: "them" | "me";
  at: string;
  /** Starts a new day: the date pill above this message. */
  day?: string;
  /** The other person hearts this one. */
  heart?: boolean;
} & (
  | { text: string }
  | { pay: { amount: number; currency: Currency; note: string } }
  | { card: { app: string; title: string; subtitle?: string; checked?: boolean; button: string } }
);

export interface Thread {
  person: Person;
  /** The status bar's time. */
  clock: string;
  /** Already on screen. */
  history: Msg[];
  /** Arrives one at a time once the phone scrolls into view. */
  live: Msg[];
}

// Phosphor icons, as in the app.
const ICONS = {
  back: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z",
  more: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM128,72a12,12,0,1,0-12-12A12,12,0,0,0,128,72Zm0,112a12,12,0,1,0,12,12A12,12,0,0,0,128,184Z",
  plus: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208Zm-32-80a8,8,0,0,1-8,8H136v32a8,8,0,0,1-16,0V136H88a8,8,0,0,1,0-16h32V88a8,8,0,0,1,16,0v32h32A8,8,0,0,1,176,128Z",
  apps: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z",
  check: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z",
  checks: "M152.41,88.56l-89.6,88a12,12,0,0,1-16.82,0L7.59,138.85a12,12,0,0,1,16.82-17.13l30,29.46,81.19-79.74a12,12,0,0,1,16.82,17.12Zm96.15-17a12,12,0,0,0-17-.15L150.4,151.18l-7.88-7.74a12,12,0,0,0-16.82,17.12l16.29,16a12,12,0,0,0,16.82,0l89.6-88A12,12,0,0,0,248.56,71.59Z",
  up: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z",
};

function Icon({ name, size }: { name: keyof typeof ICONS; size: number }) {
  return (
    <svg className="ph-icon" width={size} height={size} viewBox="0 0 256 256" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Disc({ person, size }: { person: Person; size: number }) {
  return (
    <span className="ph-disc" style={{ width: size, height: size, background: person.tint, fontSize: size * 0.42 }}>
      {person.name.charAt(0)}
    </span>
  );
}

/** The payment card's amount: the digits lead, the sign, symbol and cents sit small and raised. */
function Amount({ value, currency }: { value: number; currency: Currency }) {
  const parts = new Intl.NumberFormat("en-GB", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).formatToParts(value);
  const pick = (...types: string[]) => parts.filter((p) => types.includes(p.type)).map((p) => p.value).join("");
  return (
    <span className="ph-amount">
      <small>−{pick("currency")}</small>
      {pick("integer", "group")}
      <small>{pick("decimal", "fraction")}</small>
    </span>
  );
}

type State = { count: number; typing: boolean };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function PhoneChat({ thread }: { thread: Thread }) {
  const { person, clock, history, live } = thread;
  // The finished conversation: what shows without JS, with reduced motion, and on the server.
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>({ count: live.length, typing: false });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0;
    let on = false;
    const play = async () => {
      const id = ++run;
      setPlaying(true);
      setS({ count: 0, typing: false });
      await sleep(500);
      for (const [i, m] of live.entries()) {
        if (id !== run) return;
        if (m.from === "them") {
          setS({ count: i, typing: true });
          await sleep(1100);
          if (id !== run) return;
        }
        setS({ count: i + 1, typing: false });
        await sleep(1100);
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.45) {
          if (!on) {
            on = true;
            void play();
          }
        } else if (!e.isIntersecting) {
          // Out of sight: stop, and start clean next time it comes back.
          run++;
          on = false;
          setS({ count: 0, typing: false });
        }
      },
      { threshold: [0, 0.45] },
    );
    io.observe(el);
    return () => {
      run++;
      io.disconnect();
    };
  }, [live]);

  const shown = [...history, ...live.slice(0, s.count)];

  return (
    <div className="phone" ref={ref}>
      <div className="ph-screen">
        <div className="ph-status">
          <span className="ph-clock">{clock}</span>
          <span className="ph-island" />
          <svg className="ph-signals" width="72" height="13" viewBox="0 0 72 13">
            <path d="M0 9h3v4H0zM5 6.5h3V13H5zM10 3.5h3V13h-3zM15 0h3v13h-3z" />
            <path d="M33 2.2c3 0 5.800 1.15 7.9 3.1l-1.5 1.55A9.2 9.2 0 0 0 33 4.35a9.2 9.2 0 0 0-6.4 2.5L25.1 5.300A11.4 11.4 0 0 1 33 2.2Zm0 4.300c1.8 0 3.5.7 4.75 1.85l-1.55 1.55A4.6 4.6 0 0 0 33 8.65a4.6 4.6 0 0 0-3.2 1.25l-1.55-1.55A6.800 6.800 0 0 1 33 6.500Zm0 4.250c.6 0 1.2.22 1.65.6L33 13l-1.65-1.65c.45-.38 1.05-.6 1.650-.6Z" />
            <rect x="46.500" y="0.500" width="22" height="12" rx="3.800" fill="none" stroke="currentColor" strokeOpacity=".4" />
            <rect x="48.500" y="2.500" width="16" height="8" rx="2" />
            <path d="M70 4.500c1 .35 1.6 1.100 1.6 2s-.6 1.650-1.600 2z" fillOpacity=".45" />
          </svg>
        </div>

        <div className="ph-header">
          <span className="ph-back">
            <Icon name="back" size={26} />
          </span>
          <span className="ph-who">
            <Disc person={person} size={40} />
            <i />
          </span>
          <span className="ph-names">
            <strong>{person.name}</strong>
            <small className={s.typing ? "is-typing" : ""}>
              <i />
              {s.typing ? "typing…" : "online"}
            </small>
          </span>
          <span className="ph-more">
            <Icon name="more" size={24} />
          </span>
        </div>

        <div className="ph-thread">
          {shown.map((m, i) => {
            const older = shown[i - 1];
            const newer = shown[i + 1];
            const joinsOlder = !!older && older.from === m.from && !m.day;
            const joinsNewer = (!!newer && newer.from === m.from && !newer.day) || (!newer && s.typing && m.from === "them");
            const mine = m.from === "me";
            const fresh = playing && i >= history.length;
            // A message has been read once the other person answers it.
            const read = shown.slice(i + 1).some((n) => n.from === "them");
            // Reactions land with that reply.
            const hearted = m.heart && read;
            const shape = [
              "ph-bubble",
              mine ? "is-mine" : "is-theirs",
              joinsOlder ? "joins-older" : "",
              joinsNewer ? "joins-newer" : "",
            ].join(" ");
            let body: ReactNode;
            if ("pay" in m) {
              body = (
                <div className={`${shape} ph-pay`}>
                  <span className="ph-pay-label">
                    <Icon name="up" size={11} /> sent
                  </span>
                  <Amount value={m.pay.amount} currency={m.pay.currency} />
                  <span className="ph-pay-note">{m.pay.note}</span>
                  <span className="ph-pay-time">{m.at}</span>
                </div>
              );
            } else if ("card" in m) {
              body = (
                <div className={`${shape} ph-card`}>
                  <span className="ph-card-app">
                    <Icon name="apps" size={13} /> {m.card.app}
                  </span>
                  <span className="ph-card-title">{m.card.title}</span>
                  {m.card.subtitle && <span className="ph-card-sub">{m.card.subtitle}</span>}
                  {m.card.checked && <span className="ph-card-checked">Result checked ✓</span>}
                  <span className="ph-card-button">{m.card.button}</span>
                </div>
              );
            } else {
              body = (
                <div className={`${shape} ph-text`}>
                  {m.text}
                  <span className="ph-meta">
                    {m.at}
                    {mine && <Icon name={read ? "checks" : "check"} size={read ? 13 : 12} />}
                  </span>
                </div>
              );
            }
            return (
              <div key={i} className="ph-item">
                {m.day && <span className="ph-day">{m.day}</span>}
                <div className={`ph-row ${mine ? "is-mine" : "is-theirs"}${joinsOlder ? " is-close" : ""}${hearted ? " has-heart" : ""}`}>
                  {!mine && <span className="ph-slot">{!joinsNewer && <Disc person={person} size={26} />}</span>}
                  <div className={fresh ? "ph-wrap is-fresh" : "ph-wrap"}>
                    {body}
                    {hearted && <span className="ph-heart">❤️</span>}
                  </div>
                </div>
              </div>
            );
          })}
          {s.typing && (
            <div className="ph-row is-theirs">
              <span className="ph-slot">
                <Disc person={person} size={26} />
              </span>
              <div className="ph-typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="ph-composer">
          <span className="ph-plus">
            <Icon name="plus" size={22} />
          </span>
          <span className="ph-field">Message</span>
        </div>
        <div className="ph-home">
          <i />
        </div>
      </div>
    </div>
  );
}
