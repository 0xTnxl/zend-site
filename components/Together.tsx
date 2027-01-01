"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { convert, formatMoney } from "@/lib/money";
import { people } from "@/lib/people";
import { site } from "@/lib/site";
import { PhoneChat, type Thread } from "./PhoneChat";

// Plans with Kemi in Lagos. No money in this one.
const PLANS: Thread = {
  person: people.kemi,
  clock: "20:58",
  history: [
    { from: "them", at: "Tue 22:14", day: "Tuesday", text: "that song has been stuck in my head all day" },
    { from: "me", at: "Tue 22:16", text: "you’re welcome 😌" },
    { from: "them", at: "Tue 22:16", text: "never send me anything again" },
    { from: "me", at: "Tue 22:17", text: "sending the sequel tomorrow" },
    { from: "them", at: "Tue 22:18", text: "i’m blocking you (i’m not)" },
  ],
  live: [
    { from: "them", at: "20:55", day: "Today", text: "are you still coming in August? 👀" },
    { from: "me", at: "20:56", text: "booked it this morning ✈️", heart: true },
    { from: "them", at: "20:56", text: "STOP. for real??" },
    { from: "me", at: "20:57", text: "for real. clear your Saturday" },
    { from: "them", at: "20:58", text: "already cleared 😌" },
  ],
};

// A Saturday with Asha in London: a plan she answered in Gist, then Coin Flip to settle the ice.
const SATURDAY: Thread = {
  person: people.asha,
  clock: "18:24",
  history: [
    { from: "me", at: "Mon 13:02", day: "Monday", text: "rooftop on Saturday. don’t be late" },
    { from: "them", at: "Mon 13:05", text: "me? late?" },
    { from: "me", at: "Mon 13:05", text: "you, specifically" },
  ],
  live: [
    {
      from: "them",
      at: "18:20",
      day: "Today",
      card: { app: "Gist", title: "🌇 I’m bringing the speaker", subtitle: "Re: Rooftop on Saturday · Sat 19:00 · Peckham", button: "Open" },
    },
    { from: "me", at: "18:21", text: "love that. who’s getting ice though" },
    { from: "them", at: "18:22", text: "flip for it" },
    { from: "me", at: "18:23", card: { app: "Coin Flip", title: "🪙 Léa won the coin flip", checked: true, button: "Flip again" } },
    { from: "them", at: "18:24", text: "not again 😭" },
  ],
};

// A cake with Rafa in São Paulo. You're in Lisbon, so your share leaves in euros and he sees reais.
const CAKE: Thread = {
  person: people.rafa,
  clock: "21:04",
  history: [
    { from: "them", at: "Wed 19:41", day: "Wednesday", text: "did you see the group photo 😂" },
    { from: "me", at: "Wed 19:44", text: "deleting it from the internet" },
    { from: "them", at: "Wed 19:44", text: "too late, it’s my wallpaper" },
  ],
  live: [
    { from: "them", at: "21:02", day: "Today", text: "getting Kemi a cake for Friday 🎂 you in?" },
    { from: "me", at: "21:03", text: "obviously. here’s mine" },
    { from: "me", at: "21:04", pay: { amount: 10, currency: "EUR", note: "for the cake 🎂" }, heart: true },
    { from: "them", at: "21:04", text: `got it, ${formatMoney(convert(10, "EUR", "BRL"), "BRL")} on my side 🙌` },
    { from: "them", at: "21:04", text: "she’s going to cry" },
  ],
};

// The three things in the hero line, in the same order.
const ITEMS: { phrase: string; body: ReactNode; thread: Thread }[] = [
  {
    phrase: "Chat.",
    body: "Plans, jokes and catching up, with your people wherever they are.",
    thread: PLANS,
  },
  {
    phrase: "Hang out.",
    body: (
      <>
        Apps open right in the chat. Answer an invite, flip a coin for who gets the ice, or start a game.{" "}
        <a href={site.discoverUrl} className="text-link">
          Find more on Discover <span aria-hidden="true">→</span>
        </a>
      </>
    ),
    thread: SATURDAY,
  },
  {
    phrase: "Chip in.",
    body: (
      <>
        Send your share right in the chat, and it shows up in their currency. Not on Zend yet? Send it
        as a link.
        <span className="together-note">Example amounts at an example rate.</span>
      </>
    ),
    thread: CAKE,
  },
];

/** "Chat, hang out, chip in": the hero's promise, shown one at a time. */
export function Together() {
  const [active, setActive] = useState<number | null>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of rows.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="anywhere together" aria-labelledby="together-title">
      <div className="shell">
        <h2 id="together-title" className="sr-only">
          Chat, hang out, chip in.
        </h2>
        <ol className="anywhere-list">
          {ITEMS.map((it, i) => (
            <li
              key={it.phrase}
              ref={(el) => {
                rows.current[i] = el;
              }}
              data-index={i}
              className={
                active === null ? "anywhere-item" : active === i ? "anywhere-item is-active" : "anywhere-item is-dim"
              }
            >
              <div className="anywhere-copy">
                <h3 className="anywhere-phrase">{it.phrase}</h3>
                <p className="anywhere-body">{it.body}</p>
              </div>
              {/* The phones are illustrations; the words beside them say what they show. */}
              <div className="anywhere-scene" aria-hidden="true">
                <PhoneChat thread={it.thread} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
