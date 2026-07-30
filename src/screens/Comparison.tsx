import { SIGNAL_LEDGER, getAccountForDeal } from "../data";
import { daysBetween, formatDay } from "../lib/format";

/**
 * The before and after — desktop.
 *
 * Two rails, 8 January to 31 March, same scale, stacked so the eye can measure
 * one against the other without being told to.
 *
 * The argument is a distance: the gap between the moment a signal existed and
 * the moment anyone acted on it. Twenty-six days against five — five because the
 * competitor window is 120 hours from the call, not the flat seven days it used
 * to be. The figure is derived from the two span dates, so it tracks the rule
 * rather than restating it. Everything else
 * on both rails is identical, which is what makes the gap legible.
 *
 * The end state on the bottom rail is "Contested", not "Closed Won", and that
 * is not modesty — it is the only claim the design can actually support. A
 * prototype that promises to save the deal is making a promise about Shalini's
 * decision, which nothing in this product touches. What it changes is when the
 * conversation happens.
 */

const START = "2026-01-08";
const END = "2026-03-31";
const TOTAL_DAYS = daysBetween(START, END);

/** Position along the rail, 0–100. */
function at(date: string): number {
  return (daysBetween(START, date) / TOTAL_DAYS) * 100;
}

type Marker = {
  date: string;
  label?: string;
  /** Diamond rather than tick — a moment that matters. */
  moment?: boolean;
  /** Stagger row, so labels days apart do not collide. */
  row?: 0 | 1;
};

const MONTHS = [
  { date: "2026-01-08", label: "Jan" },
  { date: "2026-02-01", label: "Feb" },
  { date: "2026-03-01", label: "Mar" },
];

/** What happened. Every event is on the rail; the ones that carry the story
 *  are labelled, the rest are ticks. */
const BEFORE: Marker[] = [
  { date: "2026-01-08", label: "Opportunity created", row: 0 },
  { date: "2026-01-12" },
  { date: "2026-01-19", label: "Demo", row: 1 },
  { date: "2026-01-28" },
  { date: "2026-02-11" },
  { date: "2026-02-14", label: "Negotiation · Commit", row: 0 },
  { date: "2026-02-20", label: "The signal existed", moment: true, row: 1 },
  { date: "2026-02-24" },
  { date: "2026-03-02" },
  { date: "2026-03-05" },
  { date: "2026-03-09" },
  { date: "2026-03-10" },
  { date: "2026-03-18", label: "Rohit finds out", moment: true, row: 0 },
];

const AFTER: Marker[] = [
  { date: "2026-01-08", label: "Opportunity created", row: 0 },
  { date: "2026-01-12" },
  { date: "2026-01-19", label: "Demo", row: 1 },
  { date: "2026-01-28" },
  { date: "2026-02-11" },
  { date: "2026-02-14", label: "Negotiation · Commit", row: 0 },
  { date: "2026-02-20", label: "Surfaced · Priya takes it", moment: true, row: 1 },
  { date: "2026-02-24" },
  { date: "2026-02-25", label: "Escalates to Rohit", moment: true, row: 0 },
  { date: "2026-03-03", label: "Rohit meets Shalini", row: 1 },
  { date: "2026-03-20", label: "Close date", row: 0 },
];

function Rail({
  heading,
  caption,
  markers,
  spanFrom,
  spanTo,
  outcome,
  disclaimer,
}: {
  heading: string;
  caption: string;
  markers: Marker[];
  spanFrom: string;
  spanTo: string;
  outcome: string;
  disclaimer?: string;
}) {
  const left = at(spanFrom);
  const width = at(spanTo) - left;
  const days = daysBetween(spanFrom, spanTo);

  return (
    <section className="rail">
      <div>
        <h2 className="rail__heading">{heading}</h2>
        {/* The two span figures are the entire argument of this screen, so they
            are the biggest thing on it. */}
        <p className="rail__figure">{days} days</p>
        <span className="rail__caption">{caption}</span>
      </div>

      <div className="rail__plot">
        <div className="rail__track">
          <div className="rail__line" />
          {markers.map((marker) => (
            <div
              key={marker.date + (marker.label ?? "")}
              className={marker.moment ? "rail__moment" : "rail__tick"}
              style={{ left: `${at(marker.date)}%` }}
            />
          ))}
          <div
            className="rail__span"
            style={{ left: `${left}%`, width: `${width}%` }}
          >
            <span className="rail__span-label">{days}d</span>
          </div>
        </div>

        <div className="rail__labels">
          {markers
            .filter((marker) => marker.label)
            .map((marker) => (
              <div
                key={marker.date + marker.label}
                className="rail__label"
                data-row={marker.row ?? 0}
                style={{ left: `${at(marker.date)}%` }}
              >
                <span className="rail__label-date">{formatDay(marker.date)}</span>
                {marker.label}
              </div>
            ))}
        </div>

        <p className="rail__outcome">{outcome}</p>
        {disclaimer ? <p className="rail__disclaimer">{disclaimer}</p> : null}
      </div>
    </section>
  );
}

export default function Comparison() {
  const account = getAccountForDeal("deal-sundaram");

  return (
    <main className="compare">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">{account?.name}, twice</h1>
          <p className="band__sub">
            The same nine weeks, the same calls, the same people. The only
            difference is how long the gap runs between a signal existing and
            somebody acting on it.
          </p>
        </div>
      </header>

      <div className="compare__panel">
      <div className="compare__scale">
        {MONTHS.map((month) => (
          <span
            key={month.label}
            className="compare__month"
            style={{ left: `${at(month.date)}%` }}
          >
            {month.label}
          </span>
        ))}
      </div>

      <Rail
        heading="What happened"
        caption="No product. The record said Commit until the day it was lost."
        markers={BEFORE}
        spanFrom="2026-02-20"
        spanTo="2026-03-18"
        outcome="Closed Lost · 18 March"
      />

      <Rail
        heading="With Signal"
        caption="Same evidence, surfaced the afternoon it existed."
        markers={AFTER}
        spanFrom="2026-02-20"
        spanTo="2026-02-25"
        outcome="Contested · still open at the close date"
        disclaimer="This doesn't guarantee the deal. It guarantees the conversation happens while it can still change the outcome."
      />

      {/*
        THE PRECISION LINE, INSIDE THE PANEL.

        Two things were wrong with it where it was. It sat directly on
        --canvas, and the ground is never content in this system — every other
        sentence in the build is on paper. And it was preceded by an empty
        <p class="rail__disclaimer"> left behind when Phase 37 removed the
        sentence explaining that this screen is not a product surface: no text,
        a real margin, and a stray box in the accessibility tree.
      */}
      <p className="compare__ledger">
        Across Priya's book so far: {SIGNAL_LEDGER.shown} signals shown,{" "}
        {SIGNAL_LEDGER.confirmedUseful} she confirmed were worth reading.
      </p>
      </div>
    </main>
  );
}
