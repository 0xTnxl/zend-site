import { site } from "@/lib/site";
import { PalmSeal } from "./IdentityArt";

// What's inside the header's Explore menu. On wide screens it's the full-width panel with art,
// descriptions and links; on small ones only each column's name and one line show (explore.css).
// Every link here must be a real page: check it when you add one.

const dev = (path: string) => `${site.developersUrl}${path}`;
const store = (path: string) => `${site.discoverUrl}${path}`;

const ZENDID_LINKS = [
  ["How it works", "/zendid#how"],
  ["Pay at shops with Ziro", "/ziro"],
  ["For shop owners", "/ziro#z-sides-title"],
  ["Your privacy and choices", "/zendid#zid-care-title"],
  ["In other apps, soon", "/zendid#zid-learn-title"],
];

const DISCOVER_LINKS = [
  ["Browse every app", store("/browse")],
  ["Games", store("/c/games")],
  ["With friends", store("/c/friends")],
  ["How apps are checked", store("/safety")],
];

const BUILD_LINKS = [
  ["Quickstart", dev("/quickstart")],
  ["Build an app", dev("/concepts")],
  ["Payments on your site", dev("/pay-with-zend")],
  ["Bots and agents", dev("/bots")],
  ["Devices", dev("/devices")],
  ["Command line", dev("/cli/overview")],
  ["Build with AI", dev("/build-with-ai")],
  ["Get listed on Discover", dev("/ship/discover")],
];

// Real listed apps, with their own icons (public/apps).
const APPS = [
  ["coinflip", "Coin Flip"],
  ["owambe", "Owambe Rooms"],
  ["accident", "Accident"],
  ["gist", "Gist"],
];

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

function Head({ href, name, short }: { href: string; name: string; short: string }) {
  return (
    <a className="mega-head" href={href}>
      <strong>
        {name} <Arrow />
      </strong>
      <span className="mega-short">{short}</span>
    </a>
  );
}

function Links({ items, columns }: { items: string[][]; columns?: boolean }) {
  return (
    <ul className={columns ? "mega-links mega-links-two" : "mega-links"}>
      {items.map(([name, href]) => (
        <li key={name}>
          <a href={href}>
            {name} <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ExplorePanel() {
  return (
    <div className="mega-inner shell">
      <section className="mega-col">
        <Head href="/zendid" name="ZendID" short="Pay with your palm. Early access at shops." />
        <p className="mega-about">
          Set it up once in Zend, in about two minutes. Pay at shops with your palm, in early access, and
          show you&rsquo;re a real person without handing over who you are.
        </p>
        <div className="mega-art mega-art-id" aria-hidden="true">
          <PalmSeal id="nav-seal" />
          <span className="mega-chip">
            <i>✓</i> It&rsquo;s really you
          </span>
        </div>
        <Links items={ZENDID_LINKS} />
      </section>

      <section className="mega-col">
        <Head href={site.discoverUrl} name="Discover" short="Apps for you and your people." />
        <p className="mega-about">
          Apps that open right inside Zend, next to the people you&rsquo;re talking to. A person at Zend
          checks every app before it&rsquo;s listed.
        </p>
        <ul className="mega-art mega-apps">
          {APPS.map(([slug, name]) => (
            <li key={slug}>
              <a href={store(`/apps/${slug}`)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/apps/${slug}.png`} alt="" width={64} height={64} loading="lazy" />
                <span>{name}</span>
              </a>
            </li>
          ))}
        </ul>
        <Links items={DISCOVER_LINKS} />
      </section>

      <section className="mega-col">
        <Head href={site.developersUrl} name="Build on Zend" short="For developers." />
        <p className="mega-about">
          Put your app in people&rsquo;s chats, or take payments on your own site and devices. Free to
          start.
        </p>
        <div className="mega-art mega-term" aria-hidden="true">
          <p>
            <b>$</b>
            {' zend apps create hello "Hello"'}
          </p>
          <p className="mega-out">Created hello</p>
          <p>
            <b>$</b>
            {' zend apps deploy'}
          </p>
          <p className="mega-out">
            Deployed hello v1
            <span className="mega-caret" />
          </p>
        </div>
        <Links items={BUILD_LINKS} columns />
      </section>
    </div>
  );
}
