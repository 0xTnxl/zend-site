import { formatMoney } from "@/lib/money";
import { people } from "@/lib/people";

// ZendID: set up once in Zend; pay with your palm and show you're a real person, without handing
// over who you are. At shops (Ziro, EARLY ACCESS) either palm finds you and the ZendID PIN says
// yes; paying from your own phone is one palm then the PIN (EARLY ACCESS). For apps, one palm:
// coming. Apps get a yes and a per-app code, never the
// palm, the balance or the money. No @names: an @name is public. Never claim uniqueness.
// Source of truth: docs/marketing/zendid-truth-2026-12.md.
//
// The signature object is the palm seal: a stamp, like the "WORKS ANYWHERE" stamp on the Zend
// note, with palm lines inside and "IT'S REALLY YOU" around the rim, in the ZendID colours.
// Never draw light flashing on a hand. Everything reads in its resting state.

const ZENDID_COLOURS = ["#ff3d7f", "#ffb020", "#22b8d6", "#8b5cf6"];

/** The hand, palm towards you (same drawing as the Ziro hand). */
const HAND_SHAPES = (
  <>
    <rect x="18" y="122" width="28" height="82" rx="14" transform="rotate(-32 46 200)" />
    <rect x="48" y="44" width="25" height="100" rx="12.5" transform="rotate(-7 60 140)" />
    <rect x="77" y="22" width="25" height="118" rx="12.5" />
    <rect x="106" y="32" width="25" height="108" rx="12.5" />
    <rect x="133" y="62" width="23" height="84" rx="11.5" transform="rotate(8 144 140)" />
    <rect x="44" y="108" width="114" height="112" rx="42" />
  </>
);
const LINES = ["M150 142 C 128 130, 96 128, 62 144", "M54 164 C 84 152, 114 156, 142 172", "M74 132 C 58 160, 62 190, 88 214"];
const POINTS = [
  [150, 142],
  [104, 132],
  [62, 144],
  [54, 164],
  [98, 157],
  [142, 172],
  [66, 160],
  [70, 190],
  [88, 214],
];

function Ink({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      {ZENDID_COLOURS.map((c, i) => (
        <stop key={c} offset={i / (ZENDID_COLOURS.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
}

/** The ZendID stamp: palm lines inside, "IT'S REALLY YOU" around the rim. */
export function PalmSeal({ id, className = "" }: { id: string; className?: string }) {
  const rim = `IT\u2019S REALLY YOU \u2726 ZENDID \u2726 `;
  return (
    <svg className={`seal ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <Ink id={`${id}-ink`} />
        <path id={`${id}-rim`} d="M80 80 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0" />
      </defs>
      <g className="seal-body">
        <circle cx="80" cy="80" r="76" fill="none" stroke={`url(#${id}-ink)`} strokeWidth="3.5" />
        <circle cx="80" cy="80" r="50" fill="none" stroke={`url(#${id}-ink)`} strokeWidth="1.6" />
        <text className="seal-rim" fill={`url(#${id}-ink)`}>
          <textPath href={`#${id}-rim`} textLength="388" lengthAdjust="spacing">
            {rim}
            {rim}
          </textPath>
        </text>
        <g transform="translate(80 80) scale(0.42) translate(-102 -172)" stroke={`url(#${id}-ink)`} fill="none" strokeWidth="6" strokeLinecap="round">
          {LINES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g transform="translate(80 80) scale(0.42) translate(-102 -172)" fill={`url(#${id}-ink)`}>
          {POINTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" />
          ))}
        </g>
      </g>
    </svg>
  );
}

/**
 * A live palm check, looping: the lines are read, the seal lands and the chip says it's really
 * them. Rests on the finished state.
 */
export function PalmScan({ id, name = "Léa" }: { id: string; name?: string }) {
  return (
    <div className="scan" aria-hidden="true">
      <div className="scan-stage">
        <svg className="scan-hand" viewBox="0 0 200 260">
          <defs>
            <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2c6a5" />
              <stop offset="1" stopColor="#c98b66" />
            </linearGradient>
            <linearGradient id={`${id}-wrist`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c98b66" />
              <stop offset="1" stopColor="#c98b66" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="64" y="196" width="72" height="64" fill={`url(#${id}-wrist)`} />
          <g fill={`url(#${id}-skin)`}>{HAND_SHAPES}</g>
          <g className="scan-lines">
            {LINES.map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
            {POINTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.6" style={{ animationDelay: `${i * 40}ms` }} />
            ))}
          </g>
        </svg>
        <span className="scan-beam" />
        <PalmSeal id={`${id}-seal`} className="scan-seal" />
      </div>
      <p className="scan-chip">
        <span className="tick-dot">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5 L10 17 L19 7.5" />
          </svg>
        </span>
        <span>
          <strong>It&rsquo;s really you</strong> · thanks, {name}
        </span>
      </p>
    </div>
  );
}

// ── Things the seal lands on ────────────────────────────────────────────────────────

function Seal({ id }: { id: string }) {
  return <PalmSeal id={id} className="obj-seal" />;
}

export function SealedReceipt() {
  return (
    <div className="obj obj-receipt">
      <p className="obj-mono-head">KENJI&rsquo;S RAMEN</p>
      <p className="obj-mono-sub">Tokyo · table 4</p>
      <p className="obj-mono-row">
        <span>Shoyu ramen</span>
        <span>{formatMoney(1200, "JPY")}</span>
      </p>
      <p className="obj-mono-row is-total">
        <span>Paid with palm</span>
        <span>{formatMoney(1200, "JPY")}</span>
      </p>
      <Seal id="seal-receipt" />
    </div>
  );
}

export function SealedTicket() {
  return (
    <div className="obj obj-ticket">
      <div className="obj-ticket-main">
        <p className="obj-ticket-kicker">Lagos Live</p>
        <p className="obj-ticket-title">Saturday, 9 pm</p>
        <p className="obj-ticket-meta">Gate 2 · admit one</p>
      </div>
      <div className="obj-ticket-stub">
        <span>No. 0417</span>
      </div>
      <Seal id="seal-ticket" />
    </div>
  );
}

export function SealedWelcome() {
  return (
    <div className="obj obj-welcome">
      <p className="obj-welcome-app">
        <span className="obj-welcome-icon">C</span> Chirp
      </p>
      <p className="obj-welcome-title">Welcome, Amara</p>
      <p className="obj-welcome-sub">A real person, checked with ZendID. Your account is ready.</p>
      <span className="obj-welcome-btn">Get started</span>
      <Seal id="seal-welcome" />
    </div>
  );
}

export function SealedPass() {
  return (
    <div className="obj obj-pass">
      <p className="obj-pass-name">IRONHOUSE</p>
      <p className="obj-pass-meta">Member · all hours</p>
      <p className="obj-pass-tag">Nia</p>
      <Seal id="seal-pass" />
    </div>
  );
}

export const PLACES = [
  { where: "At the counter · early access", line: "Either palm, your PIN, paid. Or use your palm on your phone. That’s Ziro.", obj: <SealedReceipt />, link: { href: "/ziro", label: "See Ziro →" } },
  { where: "At sign-up · soon", line: "A real person, not a bot. Nothing else handed over.", obj: <SealedWelcome /> },
  { where: "At the gate · soon", line: "The ticket only works in your hand.", obj: <SealedTicket /> },
  { where: "At the gym · soon", line: "Your membership is your hand.", obj: <SealedPass /> },
];

/** The check sheet a person sees in their own Zend app when an app asks. */
export function VerifySheet({ app = "Campus vote" }: { app?: string }) {
  const tint = people.lea.tint;
  return (
    <div className="vsheet-wrap" aria-hidden="true">
      <div className="vsheet">
        <p className="vsheet-app">
          <span className="vsheet-icon" style={{ background: tint }}>
            {app.charAt(0)}
          </span>
          <span>
            <strong>{app}</strong>
            <small>wants to check it&rsquo;s really you</small>
          </span>
        </p>
        <p className="vsheet-head">They&rsquo;ll learn</p>
        <ul className="vsheet-list">
          <li className="is-yes">That you&rsquo;re a real person</li>
          <li className="is-yes">A code that only works for {app}</li>
        </ul>
        <p className="vsheet-head">They won&rsquo;t learn</p>
        <ul className="vsheet-list">
          <li className="is-no">Your name, your palm, your balance or your money</li>
        </ul>
        <span className="vsheet-btn">Hold up your palm</span>
      </div>
    </div>
  );
}

export const IDENTITY_PRINCIPLES = [
  { title: "Your choice, every time.", body: "Nothing checks your palm unless you hold it up, right then. Turn ZendID off and your palm details are destroyed." },
  { title: "A yes, nothing more.", body: "Apps get a yes and a code that only works for them. Never your palm, your balance or your money." },
  { title: "Nobody looks you up.", body: "No one can search for you by palm. Every check needs you, right then." },
  { title: "Your limits, your call.", body: "You set the most per payment and per day, and nobody else can raise them. “Wasn't me” pauses ZendID at once." },
];

/** The four promises, as a row. */
export function Principles({ className = "" }: { className?: string }) {
  return (
    <dl className={`id-principles ${className}`}>
      {IDENTITY_PRINCIPLES.map((p) => (
        <div key={p.title}>
          <dt>{p.title}</dt>
          <dd>{p.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The ZendID-colour underline, shared by ZendID and Ziro headlines. */
export function FlashSwoosh({ id }: { id: string }) {
  return (
    <svg className="flash-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#ff3d7f" />
          <stop offset="0.35" stopColor="#ffb020" />
          <stop offset="0.7" stopColor="#22b8d6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path d="M4 18 C 70 6, 190 2, 296 12" stroke={`url(#${id})`} />
    </svg>
  );
}
