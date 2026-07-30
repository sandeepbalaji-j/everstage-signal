import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Persona } from "./AppShell";
import {
  formatAge,
  getNotifications,
} from "../data/notifications";
import {
  getAccountForDeal,
  getContactsForDeal,
  getPipelineForRep,
  getTeamForManager,
} from "../data";
import { DANIEL, PRIYA } from "../data/team";
import { formatMoney } from "../lib/format";
import { useApp } from "../state/AppState";

/**
 * The account bar — Phase 34.
 *
 * Phase 19 removed the top bar on purpose and the reasoning was sound at the
 * time: the sidebar was 232px of near-empty chrome, and the fix was to put the
 * whole of the navigation into it rather than to spread thin chrome across two
 * edges. That argument was about NAVIGATION, and it still holds — products and
 * sections stay down the left.
 *
 * What it did not account for is that a multi-tenant application has a second
 * class of chrome that is not navigation at all: who you are signed in as, what
 * has happened since you last looked, where the settings live, and how you
 * search across everything rather than filter one table. None of that belongs
 * in a section list, and its absence was the loudest single tell that this was
 * a prototype rather than a product — a reviewer's eye goes to the top right
 * corner of a SaaS application before it goes anywhere else, and there was
 * nothing there.
 *
 * So the split is by KIND, not by convenience:
 *
 *   sidebar    where you can go        products · sections · the ledger
 *   top bar    who you are and what    search · notifications · settings ·
 *              has changed             profile
 *
 * THE TWO RULES SURVIVE. The accent appears on this bar in exactly one place at
 * a time — the focused search field, or an open menu's active item — and the
 * unread mark on the bell is INK, not a red dot, because an unread count is not
 * a severity. A red badge here would be the traffic light this product spends
 * every other screen refusing.
 *
 * WHAT IS DELIBERATELY NOT HERE: the persona switch. It reads as an account
 * control and every instinct says to put it in the profile menu, but it is the
 * one control a reviewer must find in under a second, and it stays visible in
 * the sidebar foot where Phase 8 put it. A control worth burying is a control
 * worth deleting.
 */

/* -------------------------------------------------------------------------- */
/* Icons                                                                       */
/*                                                                             */
/* Hand-rolled, three of them, because an icon set is a dependency and this     */
/* needs three shapes. They are here because a bell, a gear and a magnifier     */
/* carry meaning at 16px that their labels cannot fit — which is the system's   */
/* stated bar for using an icon at all. Every one still has a text label for    */
/* assistive technology.                                                       */
/* -------------------------------------------------------------------------- */

const ICON = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const SearchIcon = () => (
  <svg {...ICON}>
    <circle cx="7.2" cy="7.2" r="4.2" />
    <path d="M10.4 10.4 13.5 13.5" />
  </svg>
);

const BellIcon = () => (
  <svg {...ICON}>
    <path d="M4 6.6a4 4 0 0 1 8 0c0 2.5.6 3.7 1.2 4.4H2.8C3.4 10.3 4 9.1 4 6.6Z" />
    <path d="M6.6 13.2a1.6 1.6 0 0 0 2.8 0" />
  </svg>
);

/**
 * Sliders rather than a cogwheel. A twelve-tooth gear at 16px with a 1.5px
 * stroke renders as a sunburst — the teeth are shorter than the stroke is wide,
 * so they read as rays. Three tracks with handles survive the size, and
 * "settings" is what the shape says in every application that uses it.
 */
const SettingsIcon = () => (
  <svg {...ICON}>
    <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    <circle cx="5.5" cy="4.5" r="1.6" fill="var(--paper)" />
    <circle cx="10.5" cy="8" r="1.6" fill="var(--paper)" />
    <circle cx="6.5" cy="11.5" r="1.6" fill="var(--paper)" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* Menu plumbing                                                               */
/* -------------------------------------------------------------------------- */

/**
 * One menu open at a time, Escape closes, a click anywhere else closes.
 *
 * `pointerdown` rather than `click`: a click fires after the target's own
 * handler, so a click on the bell while the profile menu is open would close
 * the profile menu and then immediately reopen nothing, which reads as the
 * first click being swallowed.
 */
function useDismissable(open: string | null, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function onDown(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) close();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return ref;
}

/* -------------------------------------------------------------------------- */
/* Breadcrumb                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Where you are, in the product's own vocabulary.
 *
 * Derived from the route rather than passed down, so a pasted URL cannot land
 * on a screen whose breadcrumb describes a different one. The trail stops at
 * the section — a third crumb naming the open deal would repeat the masthead
 * directly underneath it, which is the same fact twice in twenty pixels.
 */
function crumbsFor(route: string): string[] {
  if (route.startsWith("/manager/queue")) return ["Signal", "Queue"];
  if (route.startsWith("/manager/team")) return ["Signal", "Team"];
  if (route.startsWith("/manager/deal")) return ["Signal", "Team", "Deal"];
  if (route.startsWith("/rep/week")) return ["Signal", "This week"];
  if (route.startsWith("/rep/coldstart")) return ["Signal", "Getting started"];
  if (route.startsWith("/rep/deal")) return ["Signal", "Pipeline", "Deal"];
  if (route.startsWith("/rep/call")) return ["Signal", "Pipeline", "After the call"];
  if (route.startsWith("/rep/followup")) return ["Signal", "Pipeline", "Follow-up"];
  if (route.includes("/correct")) return ["Signal", "Pipeline", "Correction"];
  if (route.includes("/decide")) return ["Signal", "Pipeline", "Decision"];
  if (route.startsWith("/compare")) return ["Signal", "The same nine weeks, twice"];
  return ["Signal", "Pipeline"];
}

/* -------------------------------------------------------------------------- */
/* Global search                                                               */
/* -------------------------------------------------------------------------- */

interface Hit {
  dealId: string;
  account: string;
  detail: string;
  href: string;
}

/**
 * Search across the whole book, which is a different job from the pipeline's
 * Cmd+K — that one filters the table you are looking at, this one finds a deal
 * you are not. Both exist in every CRM for that reason.
 *
 * Matches the account name and any contact on it, because "the Shalini deal" is
 * how a rep refers to Sundaram and a search that only knows company names
 * fails the one query people actually type.
 */
function useSearchIndex(persona: Persona): Hit[] {
  return useMemo(() => {
    const repIds =
      persona === "daniel"
        ? getTeamForManager(DANIEL.id).map((rep) => rep.id)
        : [PRIYA.id];

    const hits: Hit[] = [];
    const seen = new Set<string>();

    for (const repId of repIds) {
      for (const deal of getPipelineForRep(repId)) {
        if (seen.has(deal.id)) continue;
        seen.add(deal.id);
        const account = getAccountForDeal(deal.id);
        const contacts = getContactsForDeal(deal.id).map((c) => c.name);
        hits.push({
          dealId: deal.id,
          account: account?.name ?? deal.name,
          detail: [formatMoney(deal.amount), deal.stage, ...contacts].join(" · "),
          href:
            persona === "daniel"
              ? `#/manager/deal/${deal.id}`
              : `#/rep/deal/${deal.id}`,
        });
      }
    }
    return hits;
  }, [persona]);
}

function GlobalSearch({ persona }: { persona: Persona }) {
  const index = useSearchIndex(persona);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter(
        (hit) =>
          hit.account.toLowerCase().includes(q) ||
          hit.detail.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [index, query]);

  useEffect(() => setActive(0), [query]);

  /* Cmd+K from anywhere focuses this field — except on the pipeline, which
     owns that chord for its own table filter and registered it first. Two
     controls answering one shortcut is worse than one control not having it. */
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (window.location.hash.replace(/^#/, "").startsWith("/rep/pipeline")) return;
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open]);

  function go(hit: Hit) {
    window.location.hash = hit.href;
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  }

  return (
    <div className="topbar__search" ref={wrapRef}>
      <span className="topbar__search-icon">
        <SearchIcon />
      </span>
      <input
        ref={inputRef}
        type="search"
        className="topbar__search-input"
        placeholder="Search deals and people"
        aria-label="Search deals and people"
        aria-expanded={open && results.length > 0}
        aria-controls={listId}
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setQuery("");
            setOpen(false);
            event.currentTarget.blur();
          }
          if (!results.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((i) => (i + 1) % results.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((i) => (i - 1 + results.length) % results.length);
          }
          if (event.key === "Enter") {
            event.preventDefault();
            const hit = results[active];
            if (hit) go(hit);
          }
        }}
      />
      <kbd className="topbar__key">⌘K</kbd>

      {open && query.trim() ? (
        <div className="topbar__results" id={listId} role="listbox">
          {results.length === 0 ? (
            <p className="topbar__results-empty">
              Nothing on your book matches “{query.trim()}”.
            </p>
          ) : (
            results.map((hit, i) => (
              <a
                key={hit.dealId}
                href={hit.href}
                role="option"
                aria-selected={i === active}
                className={`topbar__result${i === active ? " is-active" : ""}`}
                onPointerEnter={() => setActive(i)}
                onClick={() => {
                  setQuery("");
                  setOpen(false);
                }}
              >
                <span className="topbar__result-name">{hit.account}</span>
                <span className="topbar__result-detail">{hit.detail}</span>
              </a>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* The bar                                                                     */
/* -------------------------------------------------------------------------- */

export default function TopBar({
  persona,
  route,
  presenting,
  onTogglePresenting,
  onStartTour,
}: {
  persona: Persona;
  route: string;
  presenting: boolean;
  onTogglePresenting: () => void;
  onStartTour: () => void;
}) {
  const [menu, setMenu] = useState<null | "alerts" | "settings" | "profile">(null);
  const close = () => setMenu(null);
  const barRef = useDismissable(menu, close);

  const person = persona === "daniel" ? DANIEL : PRIYA;
  /* Live state, not the seed: triage a signal on its own screen and it leaves
     the bell, because they are the same fact read two ways. */
  const { resolveSignal } = useApp();
  const notifications = getNotifications(persona, resolveSignal);
  const unread = notifications.filter((n) => n.unread).length;
  const crumbs = crumbsFor(route);

  function toggle(which: "alerts" | "settings" | "profile") {
    setMenu((open) => (open === which ? null : which));
  }

  return (
    <header className="topbar" ref={barRef}>
      <nav className="topbar__crumbs" aria-label="Breadcrumb">
        {crumbs.map((crumb, i) => (
          <span key={crumb} className="topbar__crumb">
            {i > 0 ? (
              <span className="topbar__crumb-sep" aria-hidden="true">
                /
              </span>
            ) : null}
            <span
              className={
                i === crumbs.length - 1 ? "topbar__crumb-here" : undefined
              }
              aria-current={i === crumbs.length - 1 ? "page" : undefined}
            >
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      <div className="topbar__tools">
        <GlobalSearch persona={persona} />

        {/* ---- notifications ---- */}
        <div className="topbar__menu-wrap">
          <button
            type="button"
            className={`topbar__icon-btn${menu === "alerts" ? " is-open" : ""}`}
            aria-label={`Notifications, ${unread} needing a decision`}
            aria-expanded={menu === "alerts"}
            aria-haspopup="menu"
            onClick={() => toggle("alerts")}
          >
            <BellIcon />
            {/* Ink, not red. An unread count is not a severity, and this
                product does not own a colour that means "bad". */}
            {unread > 0 ? (
              <span className="topbar__badge" aria-hidden="true">
                {unread}
              </span>
            ) : null}
          </button>

          {menu === "alerts" ? (
            <div className="menu menu--wide" role="menu">
              <div className="menu__head">
                <span className="menu__title">Needs a decision</span>
                <span className="menu__count">{unread}</span>
              </div>

              {notifications.length === 0 ? (
                <p className="menu__empty">
                  Nothing is waiting on you. Most calls contain nothing worth
                  interrupting anyone for.
                </p>
              ) : (
                <div className="menu__list">
                  {notifications.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className="alert"
                      role="menuitem"
                      onClick={close}
                    >
                      <span className="alert__head">
                        <span className="alert__title">{item.title}</span>
                        <span className="alert__age">{formatAge(item.at)}</span>
                      </span>
                      <span className="alert__body">{item.body}</span>
                      {item.countdown ? (
                        <span className="alert__countdown">{item.countdown}</span>
                      ) : null}
                    </a>
                  ))}
                </div>
              )}

              <a
                className="menu__foot-link"
                href={persona === "daniel" ? "#/manager/queue" : "#/rep/pipeline"}
                onClick={close}
                role="menuitem"
              >
                {persona === "daniel" ? "Open the queue" : "Open the pipeline"}
              </a>
            </div>
          ) : null}
        </div>

        {/* ---- settings ---- */}
        <div className="topbar__menu-wrap">
          <button
            type="button"
            className={`topbar__icon-btn${menu === "settings" ? " is-open" : ""}`}
            aria-label="Settings"
            aria-expanded={menu === "settings"}
            aria-haspopup="menu"
            onClick={() => toggle("settings")}
          >
            <SettingsIcon />
          </button>

          {menu === "settings" ? (
            <div className="menu" role="menu">
              <div className="menu__head">
                <span className="menu__title">Settings</span>
              </div>

              {/* The four places every signal in this product comes from. This
                  is the one settings block that is not decoration: a reviewer
                  asking "where does it get this" is asking the right question
                  and the answer should be one click away. */}
              <span className="menu__label">Connected sources</span>
              <div className="menu__sources">
                {["Calls", "Email", "Calendar", "CRM"].map((source) => (
                  <span key={source} className="source">
                    <span className="source__name">{source}</span>
                    <span className="source__state">Connected</span>
                  </span>
                ))}
              </div>

              <div className="menu__rule" role="none" />

              {/* "Design tokens" used to sit here, and it is the same mistake
                  Phase 37 swept out of the screens: the product explaining its
                  own construction inside its own chrome. `/tokens` says so on
                  its own masthead — DEVELOPMENT TOOL · NOT A SCREEN IN THE
                  PROTOTYPE — so a settings menu that offers it to Priya is
                  offering her a page that opens by telling her she is not its
                  reader. The route still resolves at `#/tokens` for anyone
                  working on the system; it just stops being advertised to the
                  person using the product. */}
              <button
                type="button"
                className="menu__item"
                role="menuitem"
                onClick={() => {
                  onTogglePresenting();
                  close();
                }}
              >
                Presentation mode
                <kbd className="menu__key">P</kbd>
              </button>
              <span
                className="menu__item menu__item--inert"
                aria-disabled="true"
                title="Not part of this prototype"
              >
                Notification preferences
              </span>
              <span
                className="menu__item menu__item--inert"
                aria-disabled="true"
                title="Not part of this prototype"
              >
                Workspace and members
              </span>
            </div>
          ) : null}
        </div>

        <span className="topbar__divider" aria-hidden="true" />

        {/* ---- profile ---- */}
        <div className="topbar__menu-wrap">
          <button
            type="button"
            className={`topbar__profile${menu === "profile" ? " is-open" : ""}`}
            aria-expanded={menu === "profile"}
            aria-haspopup="menu"
            onClick={() => toggle("profile")}
          >
            <span className="avatar" aria-hidden="true">
              {person.initials}
            </span>
            <span className="topbar__profile-name">{person.name}</span>
          </button>

          {menu === "profile" ? (
            <div className="menu" role="menu">
              <div className="menu__identity">
                <span className="avatar avatar--lg" aria-hidden="true">
                  {person.initials}
                </span>
                <span className="menu__identity-text">
                  <span className="menu__identity-name">{person.name}</span>
                  <span className="menu__identity-role">
                    {person.role} · Anvaya Observe
                  </span>
                </span>
              </div>

              <div className="menu__rule" role="none" />

              <button
                type="button"
                className="menu__item"
                role="menuitem"
                onClick={() => {
                  onStartTour();
                  close();
                }}
              >
                Guided tour
              </button>
              <button
                type="button"
                className="menu__item"
                role="menuitem"
                onClick={() => {
                  onTogglePresenting();
                  close();
                }}
              >
                {presenting ? "Leave presentation mode" : "Presentation mode"}
                <kbd className="menu__key">P</kbd>
              </button>

              <div className="menu__rule" role="none" />

              {["Profile and preferences", "Sign out"].map((item) => (
                <span
                  key={item}
                  className="menu__item menu__item--inert"
                  aria-disabled="true"
                  title="Not part of this prototype"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
