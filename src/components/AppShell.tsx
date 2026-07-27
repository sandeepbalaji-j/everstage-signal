import type { ReactNode } from "react";
import TopBar from "./TopBar";

/**
 * The app shell — Ledger Phase 19, revised by Phase 34.
 *
 * A conventional left sidebar, which is what a dense multi-product application
 * has. Products, then the sections within Signal nested under it, then the
 * account block — help, the guided tour and the persona switch — pinned to the
 * foot.
 *
 * PHASE 34 ADDS A TOP BAR, which reverses this file's original claim that there
 * is no top bar at all. The reversal is narrower than it looks and the original
 * reasoning survives intact: the sidebar was rebuilt in Phase 19 because it was
 * 232px of near-empty chrome, and the fix was to put the whole of the
 * NAVIGATION into it. Navigation is still all down the left.
 *
 * What Phase 19 did not account for is that an application has a second class
 * of chrome that is not navigation — who you are signed in as, what has changed
 * since you last looked, where the settings are, and search that crosses the
 * whole book rather than filtering one table. None of that is a section, none
 * of it belongs in a section list, and its absence was the single loudest tell
 * that this was a prototype: the top right corner of the screen was empty.
 *
 * So the two edges split by KIND. The sidebar answers "where can I go"; the
 * top bar answers "who am I and what changed". See TopBar.tsx.
 *
 * PHASE 39 REMOVED THE SIGNAL LEDGER. It was a three-row count of signals
 * shown, useful and dismissed, sitting under Signal's sections since Phase 19.
 * Two things went with it, and they were only ever there to serve it: the
 * `weekOne` flag, which zeroed the counts on `/rep/coldstart` so the sidebar
 * did not read 24 / 21 / 3 beside a screen saying there is no history yet, and
 * this file's dependency on the store. The shell no longer reads app state at
 * all — it takes a persona and a route and renders chrome.
 *
 * It sits on --canvas rather than near-black. Dark chrome made it the loudest
 * thing on screen, and the loudest thing on screen should be the deal that
 * needs a decision. A warm surface one step off the sheet with a rule down its
 * right edge separates it perfectly well.
 *
 * The other three products are visible because they establish the positioning,
 * and visibly inert because faking destinations for them would be worse than
 * admitting the prototype stops here.
 *
 * There is still no clock control. NOW is a constant and every countdown
 * computes from it against dates that already exist in the data — a button
 * that fast-forwards time tells a reviewer the timer is a prop.
 */

export type Persona = "priya" | "daniel";

const PRODUCTS = ["Incentives", "CPQ", "Planning"] as const;

/**
 * Sections within Signal, per persona.
 *
 * These are the only routes the navigation knows about, and none of them names
 * an entity. "Deals needing you" used to sit under Priya pointing at
 * `/rep/deal/deal-sundaram` — a hardcoded deep link to one deal, left over from
 * before the routes were parameterised, and the last entity id anywhere in the
 * chrome. A nav item that only works because a particular fixture exists is a
 * slide pretending to be an application.
 *
 * Priya is left with one section, so no sub-nav renders at all — see the
 * comment on `sections` below.
 */
const NAV: Record<Persona, { path: string; label: string }[]> = {
  priya: [{ path: "/rep/pipeline", label: "Pipeline" }],
  daniel: [
    { path: "/manager/queue", label: "Queue" },
    { path: "/manager/team", label: "Team" },
  ],
};

export default function AppShell({
  persona,
  onPersona,
  presenting,
  onTogglePresenting,
  route,
  tour,
  onStartTour,
  children,
}: {
  persona: Persona;
  onPersona: (persona: Persona) => void;
  presenting: boolean;
  onTogglePresenting: () => void;
  /** Current hash path, so the sub-nav can mark itself. */
  route: string;
  /** Rendered pinned to the bottom when the guided tour is running. */
  tour?: ReactNode;
  onStartTour: () => void;
  children: ReactNode;
}) {
  /*
   * A sub-nav exists to let you choose between sections. One section is not a
   * choice, so below two the row does not render at all and Signal itself
   * becomes the destination — a link, carrying the active state that would
   * otherwise sit on the orphan tab underneath it.
   *
   * Written as a threshold rather than a persona check so it stays true if
   * either persona's sections change.
   */
  const sections = NAV[persona];
  const hasSubNav = sections.length > 1;
  const productPath = sections[0]?.path ?? "/rep/pipeline";

  return (
    <div className={`shell${presenting ? " shell--presenting" : ""}`}>
      {presenting ? null : (
        <nav className="sidebar" aria-label="Navigation">
          <span className="sidebar__wordmark">Everstage</span>

          <div className="sidebar__products">
            {PRODUCTS.map((product) => (
              <span
                key={product}
                className="nav-item nav-item--inert"
                aria-disabled="true"
                title="Not part of this prototype"
              >
                {product}
              </span>
            ))}

            <a
              href={`#${productPath}`}
              className={`nav-item nav-item--product${
                hasSubNav ? "" : " nav-item--destination"
              }`}
              aria-current="page"
            >
              Signal
            </a>

            {/* Sections nested under their product, on a guide rule. The
                indent is what says these belong to Signal rather than sitting
                beside it. */}
            {hasSubNav ? (
              <div className="sidebar__sections">
                {sections.map((item) => (
                  <a
                    key={item.path}
                    href={`#${item.path}`}
                    className="nav-item nav-item--section"
                    aria-current={
                      route.startsWith(item.path) ? "page" : undefined
                    }
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Pinned to the foot: help, the tour, and who you are looking as.
              The persona switch stays HERE rather than moving into the top
              bar's profile menu, where it would read as more conventional. It
              is the one control a reviewer has to find in under a second, and
              a control worth burying is a control worth deleting. */}
          <div className="sidebar__foot">
            <span
              className="nav-item nav-item--inert nav-item--quiet"
              aria-disabled="true"
              title="Not part of this prototype"
            >
              Help and docs
            </span>

            {/* The way back in. The opening card is the primary entry point
                now, but it is answered once and never returns, so a reviewer
                who chose to explore first needs somewhere to change their mind.
                It reads as a control rather than as the underlined text link it
                was, because that link is the reason the tour went unfound. */}
            <button type="button" className="tour-entry" onClick={onStartTour}>
              Guided tour
              <span className="tour-entry__count">7 steps</span>
            </button>

            <div className="persona" role="group" aria-label="Viewing as">
              <button
                type="button"
                className="persona__option"
                aria-pressed={persona === "priya"}
                onClick={() => onPersona("priya")}
              >
                Priya · rep
              </button>
              <button
                type="button"
                className="persona__option"
                aria-pressed={persona === "daniel"}
                onClick={() => onPersona("daniel")}
              >
                Rohit · manager
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="shell__main">
        {presenting ? null : (
          <TopBar
            persona={persona}
            route={route}
            presenting={presenting}
            onTogglePresenting={onTogglePresenting}
            onStartTour={onStartTour}
          />
        )}
        <div className="shell__screen">{children}</div>
      </div>

      {tour}
    </div>
  );
}
