import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { EmptyState } from "../components/primitives";
import {
  NOW,
  PRIYA,
  getAccountForDeal,
  getPipelineForRep,
  getRepById,
  getSuppressedSignalsForRep,
  getTimeToAct,
  getContactsForDeal,
  DANIEL,
} from "../data";
import type { Deal, Signal } from "../data";
import RepTabs from "../components/RepTabs";
import { useApp } from "../state/AppState";
import {
  daysBetween,
  formatDay,
  formatDayCount,
  formatMoney,
  formatMoneyCompact,
  formatWindow,
} from "../lib/format";

/**
 * The rep's pipeline — Priya's home.
 *
 * Nineteen deals in two groups, and the proportion between them is the whole
 * argument: three need her, sixteen do not. Most of a working book is fine. A
 * product willing to say so earns the right to be believed on the one deal it
 * says isn't — which is the only currency this product has.
 *
 * The "next meeting" column is the design decision on this screen. Nothing
 * booked is not missing data, it is the finding: it is the strongest single
 * predictor of a dead deal in B2B sales and no CRM asks a rep to record it. It
 * sits here as a plain fact in secondary grey, with no icon, no colour, and no
 * warning styling, next to sixteen rows where it is entirely normal.
 *
 * WHY THERE IS A "LAST TOUCH" COLUMN
 *
 * `thread_silent` and `close_date_stale` are signal types computed from
 * `lastActivityAt`. The product claims the AI watches what nobody has time to
 * watch; this column is that thing, made visible. Read together with NEXT
 * MEETING it answers "when did anything last happen, and when is anything next
 * going to happen" — which is a better read on deal health than any single
 * score, and it is a read the rep can check rather than a number she has to
 * take on faith.
 *
 * The pair only works if it reads AS a pair. Last touch carries the time hue
 * past seven days and nothing else — no rule, no fill. Next meeting keeps the
 * stronger treatment because "none booked" is the finding; give both columns
 * equal weight and they stop reading as two halves of one question and start
 * reading as two independent alarms.
 *
 * WHY FORECAST AND TYPE ARE HERE
 *
 * The disclosure screen's central promise is "your forecast category stays
 * Commit". A promise about a field the table never shows is not a promise
 * anyone can check, so Commit is now visible — and rendered heavier than the
 * other categories, because it is the heavier commitment. Deal type earns its
 * place more cheaply: a rep scanning nineteen rows expects it, and a book with
 * no renewals in it looks synthetic.
 *
 * Deliberately absent, and they must stay absent: probability, owner, lead
 * source, activity count, days-in-stage, next-step text, and a sort control.
 * Nineteen rows needs none of it, and that road ends at the Salesforce list
 * view.
 */

/** Past this, a gap in activity is worth the rep's eye. Below it, nothing. */
const STALE_AFTER_DAYS = 7;

/** Lower case in the table. These are classifications, not proper nouns. */
const FORECAST_LABEL: Record<Deal["forecastCategory"], string> = {
  commit: "commit",
  best_case: "best case",
  pipeline: "pipeline",
  closed: "closed",
};

const TYPE_LABEL: Record<Deal["dealType"], string> = {
  new_business: "new",
  expansion: "expansion",
  renewal: "renewal",
};

type SortKey =
  | "company"
  | "amount"
  | "stage"
  | "forecast"
  | "type"
  | "close"
  | "touch"
  | "meeting";

const COLUMNS: { key: SortKey; label: string; numeric?: boolean }[] = [
  { key: "company", label: "Company" },
  { key: "amount", label: "Amount", numeric: true },
  { key: "stage", label: "Stage" },
  { key: "forecast", label: "Forecast" },
  { key: "type", label: "Type" },
  { key: "close", label: "Close", numeric: true },
  { key: "touch", label: "Last touch", numeric: true },
  { key: "meeting", label: "Next meeting", numeric: true },
];

/** Ordering for a stage, so sorting it gives pipeline order not alphabet. */
const STAGE_RANK: Record<string, number> = {
  qualification: 0,
  discovery: 1,
  pilot: 2,
  proposal: 3,
  negotiation: 4,
  closed_won: 5,
  closed_lost: 6,
};

const FORECAST_RANK: Record<string, number> = {
  pipeline: 0,
  best_case: 1,
  commit: 2,
  closed: 3,
};

function compare(a: Row, b: Row, key: SortKey): number {
  const x = a.deal;
  const y = b.deal;
  switch (key) {
    case "company":
      return (getAccountForDeal(x.id)?.name ?? "").localeCompare(
        getAccountForDeal(y.id)?.name ?? ""
      );
    case "amount":
      return x.amount - y.amount;
    /* Stage and forecast sort by pipeline order, not alphabetically —
       "discovery" before "negotiation" is an accident of the alphabet. */
    case "stage":
      return STAGE_RANK[x.stage]! - STAGE_RANK[y.stage]!;
    case "forecast":
      return FORECAST_RANK[x.forecastCategory]! - FORECAST_RANK[y.forecastCategory]!;
    case "type":
      return x.dealType.localeCompare(y.dealType);
    case "close":
      return x.closeDate.localeCompare(y.closeDate);
    case "touch":
      return x.lastActivityAt.localeCompare(y.lastActivityAt);
    /* Nothing booked sorts last on ascending: it is the absence of a date,
       not a date at the beginning of time. */
    case "meeting":
      if (!x.nextMeetingAt) return 1;
      if (!y.nextMeetingAt) return -1;
      return x.nextMeetingAt.localeCompare(y.nextMeetingAt);
  }
}

const CHIP_GROUPS = [
  {
    key: "forecast",
    label: "Forecast",
    options: [
      { value: "commit", label: "commit" },
      { value: "best_case", label: "best case" },
      { value: "pipeline", label: "pipeline" },
    ],
  },
  {
    key: "stage",
    label: "Stage",
    options: [
      { value: "negotiation", label: "negotiation" },
      { value: "proposal", label: "proposal" },
      { value: "pilot", label: "pilot" },
      { value: "discovery", label: "discovery" },
      { value: "qualification", label: "qualification" },
    ],
  },
  {
    key: "type",
    label: "Type",
    options: [
      { value: "new_business", label: "new" },
      { value: "expansion", label: "expansion" },
      { value: "renewal", label: "renewal" },
    ],
  },
] as const;

type Row = { deal: Deal; signal: Signal | null; alsoOn: number };

export default function RepPipeline({
  repId = PRIYA.id,
  route,
  onOpenDeal,
  onOpenSignal,
}: {
  repId?: string;
  route: string;
  onOpenDeal: (dealId: string) => void;
  onOpenSignal: (signalId: string) => void;
}) {
  const { liveSignalsFor } = useApp();
  const listRef = useRef<HTMLDivElement>(null);

  const rep = getRepById(repId);
  const deals = getPipelineForRep(repId);
  const held = getSuppressedSignalsForRep(repId);

  /*
   * A deal needs her if it carries a live signal she has not yet decided about.
   *
   * WHERE THERE IS MORE THAN ONE, THE ROW SURFACES THE MOST URGENT — shortest
   * escalation window first, then earliest detection. Taking whichever happened
   * to sort first in the array meant the row could show a seven-day calendar
   * gap while a five-day competitor signal sat behind it on the same deal, and
   * the ordering rule above would then sort the deal on the wrong basis.
   */
  const rows: Row[] = deals.map((deal) => {
    const undecided = liveSignalsFor(deal.id, NOW)
      .filter((signal) => signal.disclosure === null)
      .sort(
        (a, b) =>
          a.escalationWindowHours - b.escalationWindowHours ||
          a.detectedAt.localeCompare(b.detectedAt)
      );
    return { deal, signal: undecided[0] ?? null, alsoOn: undecided.length - 1 };
  });

  /*
   * Ordered by time left to act, ascending — not by severity and not by
   * amount. Latency is the metric the whole product is built on, so the queue
   * is sorted by how little time is left to change anything. Konkan closes
   * in eleven days with nothing booked, which is a shorter window than
   * Sundaram's twenty-five with nothing booked, which is shorter than
   * Arka's eighteen with a meeting already in the diary.
   */
  const total = deals.reduce((sum, d) => sum + d.amount, 0);

  /* ---- search --------------------------------------------------------------
     Cmd+K opens an inline field at the head of the table rather than a modal.
     A modal would put a scrim over the very rows you are trying to narrow. */
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching(true);
        requestAnimationFrame(() => searchRef.current?.focus());
      }
      if (event.key === "Escape") {
        setQuery("");
        setSearching(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---- filters -------------------------------------------------------------
     Three chip groups, multi-select within a group, AND across groups. No
     dropdowns, no date range, no sort control — a row of six dropdowns is CRM
     furniture and it is the thing this table exists not to be. */
  /* ---- sorting -------------------------------------------------------------
     Null means the group's own rule applies: time-to-act for "Needs you",
     close date for "Everything else". A header click overrides it, and the
     rule line above the group says so, because a sorted table whose stated
     ordering no longer holds is worse than one that never claimed an order. */
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);

  /*
   * THE ROWS TRAVEL TO WHERE THEY NOW BELONG.
   *
   * Sorting a column used to re-run the entry stagger — nineteen rows fading
   * up from nothing, which says "this table just arrived" when what actually
   * happened is that rows you were already reading moved. Measured: 22 running
   * animations on a single header click. Moving a DOM node restarts its CSS
   * animation, so React reordering the list replayed every row's arrival.
   *
   * So: record where every row is before the sort, and on the frame after it,
   * hand each row the difference back as a transform and let it animate away.
   * A row you are watching slides to its new position and you can follow it,
   * which is the only reason to animate a sort at all.
   *
   * Rows are identified by deal id rather than by index, because index is the
   * thing that just changed.
   */
  const rowTops = useRef(new Map<string, number>());

  const measure = () => {
    const map = new Map<string, number>();
    document.querySelectorAll<HTMLElement>("[data-deal]").forEach((el) => {
      const id = el.dataset.deal;
      if (id) map.set(id, el.getBoundingClientRect().top);
    });
    rowTops.current = map;
  };

  useLayoutEffect(() => {
    const previous = rowTops.current;
    if (previous.size === 0) return;
    rowTops.current = new Map();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moved: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-deal]").forEach((el) => {
      const id = el.dataset.deal;
      const before = id ? previous.get(id) : undefined;
      if (before === undefined) return;
      const delta = before - el.getBoundingClientRect().top;
      /* Sub-pixel drift is not a move. Animating it would put a transition on
         every row of a table where two of them actually changed places. */
      if (Math.abs(delta) < 1) return;
      /* The entry stagger is suppressed for the whole gesture: a row cannot
         both be arriving and be moving from somewhere. */
      el.dataset.settling = "true";
      el.style.transform = `translateY(${delta}px)`;
      moved.push(el);
    });
    if (moved.length === 0) return;

    const frame = requestAnimationFrame(() => {
      moved.forEach((el) => {
        el.dataset.sliding = "true";
        el.style.transform = "";
      });
    });

    const done = window.setTimeout(() => {
      moved.forEach((el) => {
        delete el.dataset.sliding;
        delete el.dataset.settling;
      });
    }, 260);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(done);
      moved.forEach((el) => {
        el.style.transform = "";
        delete el.dataset.sliding;
        delete el.dataset.settling;
      });
    };
  }, [sort]);

  const onSort = (key: SortKey) => {
    measure();
    setSort((prev) =>
      prev?.key === key
        ? prev.dir === 1
          ? { key, dir: -1 }
          : null
        : { key, dir: 1 }
    );
  };

  const [active, setActive] = useState<Set<string>>(new Set());
  const toggle = (key: string) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = ["forecast", "stage", "type"] as const;
    return (row: Row) => {
      for (const group of groups) {
        const chosen = [...active]
          .filter((k) => k.startsWith(`${group}:`))
          .map((k) => k.slice(group.length + 1));
        if (chosen.length === 0) continue;
        const value =
          group === "forecast"
            ? row.deal.forecastCategory
            : group === "stage"
              ? row.deal.stage
              : row.deal.dealType;
        if (!chosen.includes(value)) return false;
      }
      if (!q) return true;
      const account = getAccountForDeal(row.deal.id);
      const contacts = getContactsForDeal(row.deal.id)
        .map((c) => c.name)
        .join(" ");
      return `${account?.name ?? ""} ${contacts}`.toLowerCase().includes(q);
    };
  }, [query, active]);

  const visible = rows.filter(matches);
  const hidden = rows.length - visible.length;

  const needsYou = visible
    .filter((r) => r.signal)
    .sort((a, b) =>
      sort
        ? compare(a, b, sort.key) * sort.dir
        : getTimeToAct(a.deal) - getTimeToAct(b.deal)
    );
  const rest = visible
    .filter((r) => !r.signal)
    .sort((a, b) =>
      sort
        ? compare(a, b, sort.key) * sort.dir
        : a.deal.closeDate.localeCompare(b.deal.closeDate)
    );


  /** Up and down move a focus ring through the rows; Enter opens, natively. */
  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("[data-row]") ?? []
    );
    const here = links.indexOf(document.activeElement as HTMLElement);
    const next = event.key === "ArrowDown" ? here + 1 : here - 1;
    if (next >= 0 && next < links.length) {
      event.preventDefault();
      links[next]!.focus();
    }
  }

  const filtering = hidden > 0;

  function Group({
    label,
    note,
    rule,
    items,
    empty,
    showHead = true,
  }: {
    label: string;
    note: string;
    /** Why these rows are in this order. Printed, not implied. */
    rule?: string;
    items: Row[];
    empty?: { title: string; body: string };
    showHead?: boolean;
  }) {
    /* The most important empty state in the product, and the one a rep reaches
       most often: everything triaged, nothing outstanding. It should sound like
       good news, because it is. */
    if (items.length === 0 && empty) {
      return (
        <section className="pipeline__group">
          <div className="pipeline__group-head">
            <h2 className="pipeline__group-label">{label}</h2>
          </div>
          <EmptyState title={empty.title}>{empty.body}</EmptyState>
        </section>
      );
    }

    return (
      <section className="pipeline__group">
        <div className="pipeline__group-head">
          <h2 className="pipeline__group-label">
            {label}
            {filtering ? (
              <span className="pipeline__group-count">{items.length}</span>
            ) : null}
          </h2>
          <p className="pipeline__group-note">{note}</p>
        </div>
        {rule ? (
          <p className="pipeline__group-rule">
            {sort ? "Sorted by the column you picked." : rule}
          </p>
        ) : null}

        {showHead ? (
          <div className="pipeline__head" role="row">
            {COLUMNS.map((col) => (
              <button
                key={col.key}
                type="button"
                role="columnheader"
                className={`th${col.numeric ? " th--numeric" : ""}`}
                aria-sort={
                  sort?.key === col.key
                    ? sort.dir === 1
                      ? "ascending"
                      : "descending"
                    : "none"
                }
                onClick={() => onSort(col.key)}
              >
                {col.label}
                {/* THE EMPTY SPAN WAS NOT FREE. `.th` is a flex row with a 4px
                    gap, so an always-rendered caret span cost its gap whether
                    it had a glyph in it or not — and on a right-aligned header
                    that gap pushed every numeric label 4px left of the digits
                    it labels. It renders only where it sorts now. */}
                {sort?.key === col.key ? (
                  <span className="th__caret" aria-hidden="true">
                    {sort.dir === 1 ? "▲" : "▼"}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}

        {items.map(({ deal, signal, alsoOn }, index) => {
          const account = getAccountForDeal(deal.id);
          return (
            /*
             * TWO DESTINATIONS, TWO VISIBLE TARGETS.
             *
             * This row used to be one anchor to the deal with a second,
             * unmarked `role="button"` wrapped around the WHOLE signal block —
             * the sentence, the countdown and the "+N more" line. So clicking
             * the sentence went to the decision screen and clicking eight
             * pixels above it went to the deal, with nothing on screen saying
             * which region was which. It was also invalid: a button inside an
             * anchor.
             *
             * Now the row is a plain element, the company name is a real link
             * to the deal, and Decide is a real link to the decision. The row
             * still opens the deal on click as a convenience, but only when
             * the click did not land on an anchor — so the two never fight,
             * and keyboard users get two labelled stops instead of one row
             * that does different things depending on where a mouse was.
             */
            <div
              key={deal.id}
              data-row
              data-deal={deal.id}
              className="pipeline__row"
              data-signal={signal ? "true" : undefined}
              style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) return;
                onOpenDeal(deal.id);
              }}
            >

              {/*
                THE NAME IS THE CELL. Nothing else.

                This cell used to stack five things — the name, the finding, the
                Decide control, the escalation window and the "+N more" line —
                which made the row 150px tall while the seven data cells beside
                it were single lines centred in that height. So the company name
                sat at the top of the row and its own amount, stage and close
                date sat fifty pixels below it, aligned with nothing. A table
                row whose subject and figures are not on the same line has
                stopped being a table row.
              */}
              <span className="pipeline__name">
                <a
                  href={`#/rep/deal/${deal.id}`}
                  className="pipeline__company"
                  title={account?.name}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDeal(deal.id);
                  }}
                >
                  {account?.name}
                </a>
              </span>
              <span className="pipeline__amount">{formatMoney(deal.amount)}</span>
              <span className="pipeline__stage">
                <span className="pill">{deal.stage.replace("_", " ")}</span>
              </span>
              {/* Commit is heavier than the rest because it IS heavier: it is
                  the category the disclosure screen exists to protect, and a
                  promise about something the table never shows is not a
                  promise a reviewer can check. No badge, no pill, no colour. */}
              <span className="pipeline__forecast">
                {/* Commit is the heavier commitment and reads heavier. Weight
                    and fill, never a hue — this is not a health score. */}
                <span
                  className={`pill${
                    deal.forecastCategory === "commit" ? " pill--strong" : ""
                  }`}
                >
                  {FORECAST_LABEL[deal.forecastCategory]}
                </span>
              </span>

              <span className="pipeline__type">{TYPE_LABEL[deal.dealType]}</span>

              <span className="pipeline__close">{formatDay(deal.closeDate)}</span>

              {/* Elapsed against the pinned NOW, so it can never go stale in a
                  fixture the way a hardcoded "11d" would. */}
              {(() => {
                const since = daysBetween(deal.lastActivityAt, NOW);
                return (
                  <span
                    className={`pipeline__touch${
                      since >= STALE_AFTER_DAYS ? " pipeline__touch--stale" : ""
                    }`}
                  >
                    {formatDayCount(since)}
                  </span>
                );
              })()}

              {deal.nextMeetingAt ? (
                <span className="pipeline__meeting">
                  {formatDay(deal.nextMeetingAt)}
                </span>
              ) : (
                /* The inner span is load-bearing: the cell is a flex box, so
                   an underline on the cell itself would run its full width
                   instead of sitting under the two words that earned it. */
                <span className="pipeline__meeting">
                  <span className="pipeline__meeting--none">none booked</span>
                </span>
              )}

              {/*
                THE FINDING, ON ITS OWN BAND UNDER THE ROW.

                It spans every column, so the sentence is not squeezed into the
                name's width and the row above it can be a row. Three levels
                instead of five: the deal and its figures, then what fired,
                then when it travels. Decide sits at the right of the band, in
                the same place on every row that has one, which is where a
                reader looks for the action on a table row.
              */}
              {signal ? (
                <span className="pipeline__signal">
                  {/* Only the sentence clamps. The window and the "+N more"
                      line are separate facts and must survive. */}
                  <span className="pipeline__why">{signal.whyItMatters}</span>

                  {/* The stakes, before she picks. A rep should not learn how
                      long she has by opening the screen that asks her to
                      choose. The "+N more" line joins it rather than starting
                      a fourth stacked row of its own: both are notes about the
                      same finding. */}
                  <span className="pipeline__meta">
                    <span className="pipeline__window">
                      goes to {DANIEL.name.split(" ")[0]} in{" "}
                      {formatWindow(signal.escalationWindowHours)} unless you
                      resolve it
                    </span>
                    {alsoOn > 0 ? (
                      <span className="pipeline__also">
                        +{alsoOn} more signal{alsoOn > 1 ? "s" : ""} on this
                        deal
                      </span>
                    ) : null}
                  </span>

                  <a
                    href={`#/rep/signal/${signal.id}/decide`}
                    className="pipeline__decide"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenSignal(signal.id);
                    }}
                  >
                    {/* The arrow is a ::after rather than a span, so it stays
                        out of the link's accessible name and out of the DOM
                        the accent budget is counted against. */}
                    Decide
                  </a>
                </span>
              ) : null}
            </div>
          );
        })}
      </section>
    );
  }

  return (
    <main className="pipeline">
      {/* The header band. Every screen gets one — it is what stops the page
          reading as one endless left-aligned scroll. */}
      {/* The masthead. Serif title on the left, a mono figure strip on the
          right — which is what fills the empty third of the canvas that the
          old centred header left sitting there. */}
      <header className="band">
        <div className="band__inner band__inner--split">
          <div>
            <h1 className="pipeline__count">{deals.length} deals</h1>
            <p className="band__sub">
              {rep?.name} · {formatDay(NOW)}
            </p>
          </div>

          <dl className="band__stats">
            <div className="band__stat">
              <dt>Open</dt>
              <dd>{formatMoneyCompact(total)}</dd>
            </div>
            <div className="band__stat">
              <dt>Need you</dt>
              <dd>{needsYou.length}</dd>
            </div>
            <div className="band__stat">
              <dt>Held back</dt>
              <dd>{held.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <RepTabs route={route} />

      <div className="pipeline__body">
      {/* Search and filters, one line each, above the table. No dropdowns and
          no sort control: nineteen rows needs neither, and both are the CRM
          furniture this screen exists not to be. */}
      <div className="sift">
        <div className="sift__chips">
          {CHIP_GROUPS.map((group) => (
            <div key={group.key} className="sift__group">
              <span className="sift__group-label">{group.label}</span>
              {group.options.map((option) => {
                const key = `${group.key}:${option.value}`;
                return (
                  <button
                    key={key}
                    type="button"
                    className="chip"
                    aria-pressed={active.has(key)}
                    onClick={() => toggle(key)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="sift__right">
          {searching ? (
            <input
              ref={searchRef}
              className="sift__input"
              value={query}
              placeholder="Company or contact"
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => {
                if (query.trim() === "") setSearching(false);
              }}
            />
          ) : (
            <button
              type="button"
              className="sift__open"
              onClick={() => {
                setSearching(true);
                requestAnimationFrame(() => searchRef.current?.focus());
              }}
            >
              {/* "Filter", not "Search". The top bar now carries a global
                  search that crosses the whole book, and two controls twenty
                  pixels apart both labelled Search is a reader having to
                  discover the difference by trying them. This one narrows the
                  rows in front of you; that one finds a deal that is not. */}
              Filter rows <span className="sift__key">⌘K</span>
            </button>
          )}

          {hidden > 0 ? (
            <span className="sift__hidden">
              {hidden} hidden{" "}
              <button
                type="button"
                className="sift__clear"
                onClick={() => {
                  setActive(new Set());
                  setQuery("");
                  setSearching(false);
                }}
              >
                clear
              </button>
            </span>
          ) : null}
        </div>
      </div>

      <div className="pipeline__panel" ref={listRef} onKeyDown={onKeyDown}>
        <Group
          label="Needs you"
          note="a signal fired and you have not decided yet"
          rule="Ordered by how little time is left to do something about it."
          items={needsYou}
          empty={{
            title: "Nothing needs you.",
            body: "Everything on your book has either been triaged or has not moved in a way worth your time.",
          }}
        />
        <Group
          label="Everything else"
          note="nothing here has fired a signal · by close date"
          items={rest}
          showHead={false}
        />
      </div>

      {/*
        The confidence floor, made checkable. Two silences detected and withheld
        for different reasons — one is somebody else's out-of-office, one is our
        own unanswered obligation. Naming them is the only way she can tell
        restraint from a product that simply missed things.
      */}
      {held.length > 0 ? (
        <section className="held">
          <h2 className="held__title">Held back this week · {held.length}</h2>
          <p className="held__note">
            Detected, and not worth interrupting you for. Shown so you can
            disagree.
          </p>

          {held.map((item) => (
            <div key={item.id} className="held__item">
              <span className="held__deal">
                {getAccountForDeal(item.dealId)?.name}
              </span>{" "}
              <span className="held__detected">{item.detected}</span>
              <p className="held__reason">{item.notShown}</p>
            </div>
          ))}

          <p className="held__rule">
            Below this confidence, we say nothing rather than guess.
          </p>
        </section>
      ) : null}
      </div>
    </main>
  );
}
