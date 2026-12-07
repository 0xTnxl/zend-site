import { convert, formatMoney } from "@/lib/money";
import { people } from "@/lib/people";
import { Avatar } from "./Avatar";

// Drawn objects for the Ziro page, in the same family as Illustrations.tsx: real things (a
// phone at the counter, paint chips, a safe, a receipt, a sticky note), flat warm colours,
// soft shadows. Everything reads in its resting state; motion only adds to it.
//
// Like the home page, Ziro has no home country: every scene is somewhere else, every amount
// is in that place's (or that person's) own currency, from lib/money's example rates.


/**
 * The hero scene: Léa, from Lisbon, pays for ramen in Tokyo with her palm. The shop is
 * priced in yen; it comes out of her Zend in euros.
 */
const RAMEN_JPY = 1200;
export const DEMO = {
  business: "Kenji's Ramen",
  city: "Tokyo",
  amount: formatMoney(RAMEN_JPY, "JPY"),
  /** What it cost Léa, in her own currency. */
  theirs: formatMoney(convert(RAMEN_JPY, "JPY", "EUR"), "EUR"),
};

/** An open hand, palm towards you, with the three main palm lines and the points read from them. */
export function Hand({ className = "", lines = true }: { className?: string; lines?: boolean }) {
  return (
    <svg className={`z-hand ${className}`} viewBox="0 0 200 260" aria-hidden="true">
      <defs>
        <linearGradient id="z-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c6a5" />
          <stop offset="1" stopColor="#c98b66" />
        </linearGradient>
        <linearGradient id="z-wrist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98b66" />
          <stop offset="1" stopColor="#c98b66" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#z-skin)">
        <rect x="64" y="196" width="72" height="64" fill="url(#z-wrist)" />
        <rect x="18" y="122" width="28" height="82" rx="14" transform="rotate(-32 46 200)" />
        <rect x="48" y="44" width="25" height="100" rx="12.5" transform="rotate(-7 60 140)" />
        <rect x="77" y="22" width="25" height="118" rx="12.5" />
        <rect x="106" y="32" width="25" height="108" rx="12.5" />
        <rect x="133" y="62" width="23" height="84" rx="11.5" transform="rotate(8 144 140)" />
        <rect x="44" y="108" width="114" height="112" rx="42" />
      </g>
      {lines && (
        <g className="z-hand-lines">
          <path d="M150 142 C 128 130, 96 128, 62 144" pathLength={1} />
          <path d="M54 164 C 84 152, 114 156, 142 172" pathLength={1} />
          <path d="M74 132 C 58 160, 62 190, 88 214" pathLength={1} />
          {[
            [150, 142],
            [104, 132],
            [62, 144],
            [54, 164],
            [98, 157],
            [142, 172],
            [66, 160],
            [70, 190],
            [88, 214],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.4" style={{ animationDelay: `${i * 90}ms` }} />
          ))}
        </g>
      )}
    </svg>
  );
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

/**
 * The merchant's phone taking one payment on a loop: the amount, either palm, the ZendID PIN,
 * Paid. It rests on the palm screen. (No colour flash: shops always ask for the PIN.)
 */
export function TillDemo() {
  const { business, amount } = DEMO;
  return (
    <div className="z-till" aria-hidden="true">
      <div className="z-phone">
        <div className="z-phone-notch" />

        <div className="z-scr z-scr-amount">
          <p className="z-scr-biz">{business}</p>
          <p className="z-scr-amount-big">{amount}</p>
          <div className="z-keys">
            {KEYS.map((k, i) => (
              <span key={i}>{k}</span>
            ))}
          </div>
          <span className="z-scr-charge">Charge {amount}</span>
        </div>

        <div className="z-scr z-scr-palm">
          <p className="z-scr-top">
            {business}
            <strong>{amount}</strong>
          </p>
          <div className="z-viewfinder">
            <Hand className="z-hand-rise" />
            <span className="z-scanline" />
          </div>
          <span className="z-progress">
            <span />
          </span>
          <p className="z-scr-guide">Hold up either palm</p>
        </div>

        <div className="z-scr z-scr-pin">
          <p className="z-pin-hi">Hi Léa?</p>
          <p className="z-pin-ask">Enter your ZendID PIN</p>
          <p className="z-pin-dots">
            <span />
            <span />
            <span />
            <span />
          </p>
          <div className="z-keys z-pin-keys">
            {KEYS.map((k, i) => (
              <span key={i}>{k}</span>
            ))}
          </div>
        </div>

        <div className="z-scr z-scr-paid">
          <span className="z-check">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5 L10 17 L19 7.5" />
            </svg>
          </span>
          <p className="z-paid-word">Paid</p>
          <p className="z-paid-meta">
            {amount} · {business}
          </p>
        </div>
      </div>
      <p className="z-till-landed">
        <Avatar person={people.lea} size={28} />
        <span>
          <strong>Léa</strong> paid {DEMO.theirs} with her palm and PIN
        </span>
      </p>
    </div>
  );
}

/** A palm read into numbers: the hand, and the strip of numbers that is all that's kept. */
export function PatternScene() {
  const nums = ["0.137", "−0.882", "0.405", "0.061", "−0.274", "0.719", "−0.033", "0.548", "−0.611", "0.290"];
  return (
    <div className="z-pattern" aria-hidden="true">
      <Hand className="z-pattern-hand" />
      <p className="z-pattern-strip">
        {nums.map((n, i) => (
          <span key={i} style={{ animationDelay: `${i * 120}ms` }}>
            {n}
          </span>
        ))}
      </p>
    </div>
  );
}

/** A card-machine-style PIN pad on a sticky note: four numbers only you know. */
export function PinNote() {
  return (
    <div className="z-note z-pin-note" aria-hidden="true">
      <span className="z-note-tape" />
      <p className="z-note-head">Your ZendID PIN</p>
      <p className="z-pin-dots z-pin-dots-ink">
        <span />
        <span />
        <span />
        <span />
      </p>
      <div className="z-keys z-pin-note-keys">
        {KEYS.map((k, i) => (
          <span key={i}>{k}</span>
        ))}
      </div>
      <p className="z-note-line">Three wrong tries and ZendID pauses.</p>
    </div>
  );
}

/** A small safe that opens for nobody. */
export function Vault() {
  return (
    <div className="z-vault" aria-hidden="true">
      <svg viewBox="0 0 240 220" className="z-vault-svg">
        <rect x="20" y="14" width="200" height="182" rx="22" fill="#d9d3c7" />
        <rect x="36" y="30" width="168" height="150" rx="14" fill="#e9e4da" />
        <rect x="36" y="30" width="168" height="150" rx="14" fill="none" stroke="#c7c0b2" strokeWidth="2" />
        <g className="z-vault-dial">
          <circle cx="120" cy="105" r="40" fill="#f6f3ed" stroke="#b9b2a4" strokeWidth="3" />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const r1 = i % 6 === 0 ? 27 : 31;
            return (
              <line
                key={i}
                x1={120 + Math.cos(a) * r1}
                y1={105 + Math.sin(a) * r1}
                x2={120 + Math.cos(a) * 35}
                y2={105 + Math.sin(a) * 35}
                stroke="#8f887b"
                strokeWidth={i % 6 === 0 ? 2.4 : 1.2}
              />
            );
          })}
          <circle cx="120" cy="105" r="12" fill="#0f0f0e" />
          <rect x="118" y="70" width="4" height="12" rx="2" fill="#ff4d1a" />
        </g>
        <rect x="186" y="84" width="10" height="42" rx="5" fill="#b9b2a4" />
        <rect x="44" y="196" width="26" height="12" rx="4" fill="#c7c0b2" />
        <rect x="170" y="196" width="26" height="12" rx="4" fill="#c7c0b2" />
      </svg>
      <p className="z-tag">Opens for no one</p>
    </div>
  );
}

/** The customer's own rules, on a sticky note. */
export function LimitsNote() {
  return (
    <div className="z-note" aria-hidden="true">
      <span className="z-note-tape" />
      <p className="z-note-head">Priya&rsquo;s ZendID limits</p>
      <p className="z-note-line">
        <strong>{formatMoney(80, "GBP")}</strong> a payment, tops
      </p>
      <p className="z-note-line">
        <strong>{formatMoney(200, "GBP")}</strong> a day
      </p>
      <svg className="z-note-scribble" viewBox="0 0 200 20" preserveAspectRatio="none">
        <path d="M4 14 C 50 4, 120 4, 196 10" pathLength={1} />
      </svg>
    </div>
  );
}

/** A palm pattern card, shredded: delete means gone. */
export function Shredded() {
  const strips = 9;
  return (
    <div className="z-shred" aria-hidden="true">
      <div className="z-shred-card">
        {Array.from({ length: strips }, (_, i) => (
          <span
            key={i}
            className="z-shred-strip"
            style={{
              ["--x" as string]: `${(i / strips) * 100}%`,
              ["--p" as string]: `${(i / (strips - 1)) * 100}%`,
              ["--w" as string]: `${100 / strips}%`,
              ["--d" as string]: `${(i % 2 ? 1 : -1) * (6 + (i * 7) % 12)}px`,
              ["--r" as string]: `${(i % 3) - 1}deg`,
            }}
          />
        ))}
      </div>
      <p className="z-tag">ZendID turned off · gone</p>
    </div>
  );
}

/**
 * A market stall's day in Nairobi: priced in shillings, paid by palms from all over. The
 * merchant sees their own currency; each customer paid in theirs.
 */
export function DayReceipt() {
  const kes = (n: number) => formatMoney(n, "KES");
  const rows: [string, string, number][] = [
    ["09:02", "Wanjiru K.", 450],
    ["09:04", "Kenji M. · Tokyo", 300],
    ["09:05", "Léa D. · Lisbon", 650],
    ["09:09", "Kwame A. · Accra", 450],
    ["09:11", "Amara N. · New York", 200],
  ];
  const total = 12000;
  return (
    <div className="z-receipt-wrap" aria-hidden="true">
      <div className="receipt z-receipt">
        <p className="receipt-head">WANJIRU&rsquo;S STALL</p>
        <p className="receipt-sub">Nairobi · today · paid by palm</p>
        <div className="receipt-rows">
          {rows.map(([t, who, amt]) => (
            <p key={t} className="receipt-row">
              <span>{t}</span>
              <span className="receipt-ref">{who}</span>
              <span>{kes(amt)}</span>
            </p>
          ))}
        </div>
        <p className="z-receipt-total">
          <span>Today</span>
          <span>{kes(total)}</span>
        </p>
        <p className="z-receipt-fee">
          <span>Ziro fee</span>
          <span>{kes(total * 0.001)}</span>
        </p>
      </div>
    </div>
  );
}

/** What lands on the customer's phone after a palm payment. */
export function PaidNotice() {
  const { business, city, amount, theirs } = DEMO;
  return (
    <div className="z-notice" aria-hidden="true">
      <p className="z-notice-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/zend-mark.png" alt="" width={20} height={20} />
        <span>Zend</span>
        <span className="z-notice-when">now</span>
      </p>
      <p className="z-notice-title">
        You paid {theirs} at {business}
      </p>
      <p className="z-notice-sub">
        {amount} in {city} · with your palm
      </p>
      <span className="z-notice-action">Wasn&rsquo;t me</span>
    </div>
  );
}
