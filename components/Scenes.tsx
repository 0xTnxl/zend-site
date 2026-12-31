import { formatMoney } from "@/lib/money";
import { people } from "@/lib/people";
import { Avatar } from "./Avatar";

// Small illustrations for "Zend works in…". Their resting state is the finished picture;
// animations only play while their row is active, so nothing is hidden without JS.

export function LinkScene() {
  return (
    <div className="v-link">
      <p className="v-link-url">
        app.usezend.app/z/<span className="v-muted">k7Qm…</span>
      </p>
      <p className="v-link-amount" suppressHydrationWarning>
        {formatMoney(25, "USD")} <span className="v-muted">for whoever&rsquo;s first</span>
      </p>
      <div className="v-link-states">
        <p className="v-link-state v-link-waiting">
          <span className="signal-dot" /> Waiting to be collected
        </p>
        <p className="v-link-state v-link-done">
          <Avatar person={people.kenji} size={22} /> Collected by Kenji in Tokyo
        </p>
      </div>
    </div>
  );
}

const PIPS: Record<number, number[]> = { 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

function Die({ value, className }: { value: 5 | 6; className: string }) {
  return (
    <span className={`die ${className}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={PIPS[value].includes(i) ? "pip pip-on" : "pip"} />
      ))}
    </span>
  );
}

export function GameScene() {
  return (
    <div className="v-game">
      <div className="dice">
        <Die value={5} className="die-a" />
        <Die value={6} className="die-b" />
      </div>
      <p className="game-result">
        <Avatar person={people.asha} size={26} />
        <span>
          <strong>Asha</strong> rolled 11. Priya’s cooking.
        </span>
      </p>
      <p className="game-check">
        <span className="game-tick">✓</span> Just for bragging rights
      </p>
    </div>
  );
}
