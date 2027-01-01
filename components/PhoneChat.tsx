"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Currency } from "@/lib/money";
import type { Person } from "@/lib/people";
import { Disc, Icon, Phone } from "./Phone";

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
    <Phone clock={clock} ref={ref}>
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
    </Phone>
  );
}
