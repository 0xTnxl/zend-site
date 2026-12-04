import { formatMoney } from "@/lib/money";
import { people } from "@/lib/people";

// ZendID: you give your @name, your palm proves it's yours (a 1:1 check against that one
// person, as Ziro's tag check does: ziro/enclave/src/matching.rs `verify`). Apps learn the @name
// and a yes, never the palm, balance or money. Ziro (palm pay at the counter) is one of its
// applications. None of it is live; every surface says "coming soon".
// Never claim "unique person" / "one person, one account": that claim is gated.
//
// The signature object is the palm seal: a stamp, like the "WORKS ANYWHERE" stamp on the Zend
// note, with palm lines inside and the @name around the rim, in the till's flash colours.
// Everything reads in its resting state; motion only adds to it.

const FLASH = ["#ff3d7f", "#ffb020", "#22b8d6", "#8b5cf6"];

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
      {FLASH.map((c, i) => (
        <stop key={c} offset={i / (FLASH.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
}

/** The ZendID stamp: palm lines inside, "IT'S REALLY @NAME" around the rim. */
export function PalmSeal({ tag = "lea", id, className = "" }: { tag?: string; id: string; className?: string }) {
  const rim = `IT\u2019S REALLY @${tag.toUpperCase()} \u2726 ZENDID \u2726 `;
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
 * A live palm check, looping: the screen lights the palm in flash colours, the lines are read,
 * the seal lands and the chip says it's really them. Rests on the finished state.
 */
export function PalmScan({ tag = "lea", id }: { tag?: string; id: string }) {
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
          {/* The screen's light on the palm, one colour after another. */}
          <g className="scan-light">{HAND_SHAPES}</g>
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
        <PalmSeal tag={tag} id={`${id}-seal`} className="scan-seal" />
      </div>
      <p className="scan-chip">
        <span className="tick-dot">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5 L10 17 L19 7.5" />
          </svg>
        </span>
        <span>
          <strong>Verified</strong> · it&rsquo;s really @{tag}
        </span>
      </p>
    </div>
  );
}

// ── Things the seal lands on ────────────────────────────────────────────────────────

function Seal({ tag, id }: { tag: string; id: string }) {
  return <PalmSeal tag={tag} id={id} className="obj-seal" />;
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
      <Seal tag="lea" id="seal-receipt" />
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
      <Seal tag="kenji" id="seal-ticket" />
    </div>
  );
}

export function SealedBallot() {
  return (
    <div className="obj obj-ballot">
      <p className="obj-ballot-head">Student union · ballot</p>
      {["Ada for president", "Tunde for president", "Mei for president"].map((o, i) => (
        <p key={o} className="obj-ballot-row">
          <span className="obj-box">
            {i === 1 && (
              <svg viewBox="0 0 24 24">
                <path d="M4 13 C 7 16, 8 18, 10 20 C 13 13, 17 7, 22 3" pathLength={1} />
              </svg>
            )}
          </span>
          {o}
        </p>
      ))}
      <Seal tag="minji" id="seal-ballot" />
    </div>
  );
}

export function SealedWelcome() {
  return (
    <div className="obj obj-welcome">
      <p className="obj-welcome-app">
        <span className="obj-welcome-icon">C</span> Chirp
      </p>
      <p className="obj-welcome-title">Welcome, @amara</p>
      <p className="obj-welcome-sub">A real person, really you. Your account is ready.</p>
      <span className="obj-welcome-btn">Get started</span>
      <Seal tag="amara" id="seal-welcome" />
    </div>
  );
}

export function SealedPass() {
  return (
    <div className="obj obj-pass">
      <p className="obj-pass-name">IRONHOUSE</p>
      <p className="obj-pass-meta">Member · all hours</p>
      <p className="obj-pass-tag">@nia</p>
      <Seal tag="nia" id="seal-pass" />
    </div>
  );
}

export function SealedParcel() {
  return (
    <div className="obj obj-parcel">
      <span className="obj-parcel-tape" />
      <p className="obj-parcel-label">Deliver to</p>
      <p className="obj-parcel-to">@kwame</p>
      <p className="obj-parcel-city">Accra</p>
      <span className="obj-barcode" />
      <Seal tag="kwame" id="seal-parcel" />
    </div>
  );
}

export const PLACES = [
  { where: "At the counter", line: "Pay with your palm. That’s Ziro.", obj: <SealedReceipt />, link: { href: "/ziro", label: "See Ziro →" } },
  { where: "At the gate", line: "The ticket only works in your hand.", obj: <SealedTicket /> },
  { where: "At the polls", line: "Only @minji can cast @minji’s vote.", obj: <SealedBallot /> },
  { where: "At sign-up", line: "The @name is really theirs, not a bot’s.", obj: <SealedWelcome /> },
  { where: "At the gym", line: "Your membership is your hand.", obj: <SealedPass /> },
  { where: "At the door", line: "The parcel goes to the right @name.", obj: <SealedParcel /> },
];

/** The check sheet a person sees in their own Zend app when an app asks. */
export function VerifySheet({ app = "Campus vote", tag = "lea" }: { app?: string; tag?: string }) {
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
          <li className="is-yes">Your @name, @{tag}</li>
          <li className="is-yes">That it&rsquo;s really you</li>
        </ul>
        <p className="vsheet-head">They won&rsquo;t learn</p>
        <ul className="vsheet-list">
          <li className="is-no">Your palm, your balance or your money</li>
        </ul>
        <span className="vsheet-btn">Continue as @{tag}</span>
      </div>
    </div>
  );
}

export const IDENTITY_PRINCIPLES = [
  { title: "Your choice, every time.", body: "Nothing checks your palm unless you say yes, right then. Off means off." },
  { title: "Your @name, proven.", body: "Apps learn the @name you give and that it's really you. Never your palm or your money." },
  { title: "Nobody looks you up.", body: "No one can search by palm. You give your @name, and your palm confirms it." },
  { title: "The wrong palm gets nowhere.", body: "If someone else's palm keeps failing your @name, checks pause and you're told." },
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

/** The flash-colour underline, shared by ZendID and Ziro headlines. */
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
