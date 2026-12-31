"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { people } from "@/lib/people";
import { site } from "@/lib/site";
import { ChatScene, type Msg } from "./ChatScene";
import { GameScene } from "./Scenes";

// Plans with Kemi in Lagos. No money in this one.
const PLANS: Msg[] = [
  { from: "them", text: "are you still coming in August? 👀" },
  { from: "me", text: "booked it this morning ✈️", heart: true },
  { from: "them", text: "STOP. for real??" },
  { from: "me", text: "for real. clear your Saturday" },
  { from: "them", text: "already cleared 😌" },
];

// A cake with Rafa in São Paulo. You're in Lisbon, so your share leaves in euros and he sees reais.
const CAKE: Msg[] = [
  { from: "them", text: "getting Kemi a cake for Friday 🎂 you in?" },
  { from: "me", text: "obviously. here’s mine" },
  { from: "me", pay: { amount: 10, currency: "EUR", shownIn: "BRL", note: "for the cake 🎂" }, heart: true },
  { from: "them", text: "legend 🙌" },
  { from: "them", text: "she’s going to cry" },
];

// The three things in the hero line, in the same order.
const ITEMS: { phrase: string; body: ReactNode; scene: ReactNode }[] = [
  {
    phrase: "Chat.",
    body: "Plans, jokes and catching up, with your people wherever they are.",
    scene: <ChatScene person={people.kemi} thread={PLANS} />,
  },
  {
    phrase: "Play.",
    body: (
      <>
        Open a game right in a chat. Play for bragging rights, or for a prize in a draw nobody can rig.{" "}
        <a href={site.discoverUrl} className="text-link">
          Find more on Discover <span aria-hidden="true">→</span>
        </a>
      </>
    ),
    scene: <GameScene />,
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
    scene: <ChatScene person={people.rafa} thread={CAKE} />,
  },
];

/** "Chat, play, chip in": the hero's promise, shown one at a time. */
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
          Chat, play, chip in.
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
              {/* The chats and dice are illustrations; the words beside them say what they show. */}
              <div className="anywhere-scene" aria-hidden="true">
                {it.scene}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
