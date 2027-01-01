"use client";

import { useEffect, useRef, useState } from "react";
import { people, type Person } from "@/lib/people";
import { Disc, Icon, Phone, type IconName } from "./Phone";
import { Reveal } from "./Reveal";
import { ZMark } from "./ZMark";

// The app's Feed (zendapp: feed_content_screen.dart, zapp_feed_card.dart, zend_shell.dart).
// It mixes payments people chose to share, cards from apps, and posts from bots. Payment rows
// never show an amount, and neither do these.

const gist = { name: "Gist", tint: "#9ED9CC" };
const owambe = { name: "Owambe Rooms", tint: "#F5C3D2" };
const pulse = { name: "Pulse", tint: "#D7B4F3" };

type Row = {
  /** The day header above this row. */
  day?: string;
  from: Person;
  time: string;
  reactions: [string, number][];
  comments?: number;
} & (
  | { paid: Person; note: string }
  | { app: Person; title: string; subtitle?: string; buttons: string[] }
  | { post: string }
);

const ROWS: Row[] = [
  {
    day: "Today",
    from: people.asha,
    app: gist,
    time: "5m",
    title: "🌇 Rooftop on Saturday",
    subtitle: "Sat 19:00 · Peckham",
    buttons: ["I’m in", "Reply"],
    reactions: [["🔥", 3], ["🎉", 2]],
    comments: 4,
  },
  {
    from: people.kemi,
    app: owambe,
    time: "1h",
    title: "🎉 Kemi won, Rafa lost Owambe Rooms",
    subtitle: "Rafa was left holding 31B in play money. Funniest: Minji.",
    buttons: ["Play Owambe"],
    reactions: [["😭", 6], ["👑", 2]],
    comments: 9,
  },
  {
    from: people.priya,
    paid: people.mum,
    time: "3h",
    note: "thank you for the food parcel 🍲",
    reactions: [["🙏", 2]],
    comments: 1,
  },
  {
    from: pulse,
    time: "6h",
    post: "Rain from 4pm. If you’re heading out tonight, take a jacket.",
    reactions: [["👀", 5]],
  },
  {
    day: "Yesterday",
    from: people.jonas,
    app: gist,
    time: "Yesterday",
    title: "🎧 new mix is up, be honest",
    buttons: ["Reply"],
    reactions: [["🚀", 4], ["🔥", 2]],
    comments: 7,
  },
];

const TABS: IconName[] = ["feed", "people", "chats", "discover", "you"];

const handle = (p: Person) => `@${p.name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")}`;

function FeedRow({ row }: { row: Row }) {
  const second = "paid" in row ? row.paid : "app" in row ? row.app : null;
  return (
    <>
      {row.day && (
        <p className="ph-feed-day">
          <i /> {row.day}
        </p>
      )}
      <div className={row.day ? "ph-feed-row is-first" : "ph-feed-row"}>
        <span className="ph-faces">
          <Disc person={row.from} size={44} />
          {second && (
            <span className="ph-face-second">
              <Disc person={second} size={24} />
            </span>
          )}
        </span>
        <div className="ph-feed-main">
          <p className="ph-headline">
            {"paid" in row ? (
              <>
                <strong>{handle(row.from)}</strong> paid <strong>{handle(row.paid)}</strong>
              </>
            ) : "app" in row ? (
              <>
                <strong>{row.from.name}</strong> on <b>{row.app.name}</b>
              </>
            ) : (
              <>
                <strong>{row.from.name}</strong> <Icon name="robot" size={14} />
              </>
            )}
          </p>
          <p className="ph-time">{row.time}</p>
          {"paid" in row && <p className="ph-note">{row.note}</p>}
          {"post" in row && <p className="ph-app-title is-post">{row.post}</p>}
          {"app" in row && (
            <>
              <p className="ph-app-title">{row.title}</p>
              {row.subtitle && <p className="ph-app-sub">{row.subtitle}</p>}
              <p className="ph-buttons">
                {row.buttons.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </p>
            </>
          )}
          <p className="ph-reactions">
            {row.reactions.map(([emoji, n]) => (
              <span key={emoji}>
                {emoji} <small>{n}</small>
              </span>
            ))}
            {row.comments && (
              <span className="ph-comments">
                <Icon name="comment" size={15} /> <small>{row.comments}</small>
              </span>
            )}
          </p>
        </div>
      </div>
    </>
  );
}

/** The Feed, scrolling slowly while it's on screen. */
function FeedPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const phone = ref.current;
    const inner = list.current;
    if (!phone || !inner) return;
    // How far the list has to travel to show its last row.
    inner.style.setProperty("--travel", `${Math.max(0, inner.scrollHeight - inner.parentElement!.clientHeight)}px`);
    const io = new IntersectionObserver(([e]) => setScrolling(e.isIntersecting), { threshold: 0.45 });
    io.observe(phone);
    return () => io.disconnect();
  }, []);

  return (
    <Phone clock="19:12" screen="ph-page" ref={ref}>
      <div className="ph-topbar">
        <strong>Zend</strong>
        <span>
          <Icon name="wallet" size={20} />
        </span>
        <span>
          <Icon name="search" size={20} />
        </span>
      </div>
      <div className="ph-feed">
        <div ref={list} className={scrolling ? "ph-feed-list is-scrolling" : "ph-feed-list"}>
          {ROWS.map((row, i) => (
            <FeedRow key={i} row={row} />
          ))}
        </div>
        <span className="ph-fab">
          <ZMark />
        </span>
      </div>
      <div className="ph-tabs">
        {TABS.map((t, i) => (
          <span key={t} className={i === 0 ? "is-on" : undefined}>
            <Icon name={t} size={24} />
          </span>
        ))}
      </div>
    </Phone>
  );
}

export function FeedSection() {
  return (
    <section className="keepup" aria-labelledby="keepup-title">
      <div className="shell keepup-grid">
        <div>
          <Reveal as="p" className="kicker">
            The Feed
          </Reveal>
          <Reveal as="h2" className="section-title" delay={60}>
            <span id="keepup-title">See what your people are up to.</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            Plans, game results, updates from apps and the moments people choose to share, all in
            one place. React, comment or jump in.
          </Reveal>
          <Reveal as="p" className="lede" delay={180}>
            Your payments stay private unless you share them.
          </Reveal>
        </div>
        {/* The phone is an illustration; the words beside it say what it shows. */}
        <div className="keepup-visual" aria-hidden="true">
          <FeedPhone />
        </div>
      </div>
    </section>
  );
}
