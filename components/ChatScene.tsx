"use client";

import { useEffect, useRef, useState } from "react";
import { convert, formatMoney, type Currency } from "@/lib/money";
import type { Person } from "@/lib/people";
import { Avatar } from "./Avatar";
import { ZMark } from "./ZMark";

export type Msg = {
  from: "them" | "me";
  text?: string;
  /** A payment in the thread: sent in `currency`, shown to them in `shownIn`. */
  pay?: { amount: number; currency: Currency; shownIn: Currency; note: string };
  /** The other person hearts this one. */
  heart?: boolean;
};

type State = { count: number; typing: boolean; reacted: boolean; tap: boolean };

const EMPTY: State = { count: 0, typing: false, reacted: false, tap: false };

/** How the thread plays out: each step changes the scene, then waits. */
function script(thread: Msg[]): [Partial<State>, number][] {
  return thread.flatMap((m, i): [Partial<State>, number][] => {
    const last = i === thread.length - 1;
    const after = last ? 0 : 900;
    const steps: [Partial<State>, number][] =
      m.from === "them"
        ? [
            [{ typing: true }, 950],
            [{ typing: false, count: i + 1 }, after],
          ]
        : m.pay
          ? [
              [{ tap: true }, 320],
              [{ tap: false, count: i + 1 }, 1400],
            ]
          : [[{ count: i + 1 }, after]];
    if (m.heart) steps.push([{ reacted: true }, after]);
    return steps;
  });
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** A conversation that plays out when it scrolls into view. */
export function ChatScene({ person, thread }: { person: Person; thread: Msg[] }) {
  // The finished conversation: what shows without JS, with reduced motion, and on the server.
  const FULL: State = { count: thread.length, typing: false, reacted: true, tap: false };
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(FULL);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0;
    let playing = false;

    const play = async () => {
      const id = ++run;
      let st = EMPTY;
      setLive(true);
      setS(st);
      await sleep(350);
      for (const [patch, ms] of script(thread)) {
        if (id !== run) return;
        st = { ...st, ...patch };
        setS(st);
        await sleep(ms);
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.45) {
          if (!playing) {
            playing = true;
            void play();
          }
        } else if (!e.isIntersecting) {
          // Out of sight: stop, and start clean next time it comes back.
          run++;
          playing = false;
          setS(EMPTY);
        }
      },
      { threshold: [0, 0.45] },
    );
    io.observe(el);
    return () => {
      run++;
      io.disconnect();
    };
  }, [thread]);

  const shown = thread.slice(0, s.count);
  const lastFrom = shown[shown.length - 1]?.from;

  return (
    <div className={live ? "chat is-live" : "chat"} ref={ref}>
      <div className="chat-head">
        <Avatar person={person} size={38} />
        <div>
          <p className="chat-name">{person.name}</p>
          <p className="chat-status">
            <span className="chat-online" />
            {s.typing ? "typing…" : `${person.city} · online`}
          </p>
        </div>
      </div>

      <div className="chat-body">
        {shown.map((m, i) => {
          const prev = shown[i - 1]?.from;
          const next = i < shown.length - 1 ? shown[i + 1].from : s.typing ? "them" : undefined;
          const cls = [
            "msg",
            m.from === "me" ? "msg-me" : "msg-them",
            prev !== m.from ? "is-first" : "",
            next !== m.from ? "is-last" : "",
          ].join(" ");
          return (
            <div key={i} className={cls}>
              {m.pay ? (
                <div className="bubble bubble-pay">
                  <span className="pay-label">↑ sent</span>
                  <span className="pay-amount" suppressHydrationWarning>
                    {formatMoney(m.pay.amount, m.pay.currency)}
                  </span>
                  <span className="pay-note">{m.pay.note}</span>
                  <span className="pay-meta" suppressHydrationWarning>
                    shows as {formatMoney(convert(m.pay.amount, m.pay.currency, m.pay.shownIn), m.pay.shownIn)} · 21:04{" "}
                    <span className={s.reacted ? "ticks ticks-read" : "ticks"}>✓✓</span>
                  </span>
                  {m.heart && s.reacted && <span className="bubble-reaction">❤️</span>}
                </div>
              ) : (
                <div className="bubble">
                  {m.text}
                  {m.heart && s.reacted && <span className="bubble-reaction">❤️</span>}
                </div>
              )}
            </div>
          );
        })}
        {s.typing && (
          <div className={lastFrom === "them" ? "msg msg-them is-last" : "msg msg-them is-first is-last"}>
            <div className="bubble bubble-typing" aria-label="typing">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>

      <div className="chat-compose">
        <span className="compose-field">Message</span>
        <span className={s.tap ? "compose-z is-tap" : "compose-z"}>
          <ZMark className="compose-z-mark" />
        </span>
      </div>
    </div>
  );
}
