import { people } from "@/lib/people";
import { Avatar } from "./Avatar";

/**
 * Discover on the home page, as drawn objects: three app icons fanned out like cards you've just
 * been dealt, a "Checked by Zend" seal stamped on the corner, and a chip that says how many of
 * your people are in. The icons illustrate the kind of app on Discover; they aren't the apps' own.
 */
export function DiscoverArt() {
  return (
    <div className="dsc-art" role="img" aria-label="Three apps fanned out like cards, a Checked by Zend seal, and a note that three of your people use one of them.">
      <span className="dsc-tile dsc-tile-1" style={{ ["--r" as string]: "-9deg" }} aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="16" fill="#fff6d8" stroke="#0f0f0e" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="10" stroke="#0f0f0e" strokeWidth="2" strokeDasharray="2 3.4" />
        </svg>
      </span>
      <span className="dsc-tile dsc-tile-2" style={{ ["--r" as string]: "5deg" }} aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M10 38 L19 14 L34 29 Z" fill="#fff6ee" stroke="#0f0f0e" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 10c3 4 6 4 9 0M33 19c2 3 5 3 8 1" stroke="#0f0f0e" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="9" r="2.4" fill="#0f0f0e" />
          <circle cx="41" cy="28" r="2.4" fill="#0f0f0e" />
        </svg>
      </span>
      <span className="dsc-tile dsc-tile-3" style={{ ["--r" as string]: "13deg" }} aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={13 + i * 7.4} cy="24" r="3" fill={i === 2 ? "#ff4d1a" : "#f7f6f3"} />
          ))}
          <path d="M10 36h28" stroke="#f7f6f3" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </span>

      <span className="dsc-seal" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="64" height="64">
          <path
            d="M24 3l5 3.4 6-.6 2.4 5.5 5.5 2.4-.6 6 3.4 5-3.4 5 .6 6-5.5 2.4-2.4 5.5-6-.6-5 3.4-5-3.4-6 .6-2.4-5.5-5.5-2.4.6-6L3 25l3.4-5-.6-6 5.5-2.4L13.7 6l6 .6z"
            fill="#052f26"
          />
          <path d="M15.5 25l6 6 11-12.5" stroke="#f7f6f3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <span>Checked by Zend</span>
      </span>

      <span className="dsc-chip" aria-hidden="true">
        <span className="dsc-faces">
          <Avatar person={people.kemi} size={28} ring />
          <Avatar person={people.lea} size={28} ring />
          <Avatar person={people.kenji} size={28} ring />
        </span>
        <span>
          <strong>3 of your people</strong>
          <small>are on Coin Flip</small>
        </span>
      </span>
    </div>
  );
}
