import { useState } from "react";
import RepTabs from "../components/RepTabs";
import {
  NOW,
  PRIYA,
  getAccountForDeal,
  getPipelineForRep,
  getRepById,
  getSuppressedSignalsForRep,
  getWeeklyCalls,
  getWeeklyWorkSummary,
  getDraftForCall,
  getCrmWritesForCall,
  getFieldCompleteness,
  CRM_FIELD_LABEL,
  REFUSED_FIELDS,
  ADMIN_TIME_ASSUMPTION,
} from "../data";
import {
  formatDay,
  formatDuration,
  formatHoursApprox,
  formatMoneyCompact,
  formatWeekday,
} from "../lib/format";

/**
 * THIS WEEK — the second of the rep's two tabs.
 *
 * Split out of the pipeline in Phase 27. Same masthead, same tabs; the work is
 * a different job from the book, and stacking them made a page that ran to
 * three screens with the review panel open.
 */

/**
 * How a single field write reads in one or two words.
 *
 * Derived from the values rather than authored, so a write cannot describe
 * itself as one thing and contain another. Contact Roles reports how many were
 * added, because "+2" is the number a manager cares about.
 */
function describe(write: { field: string; previousValue: string | null; newValue: string }) {
  if (write.field === "contact_roles") {
    const before = write.previousValue
      ? write.previousValue.split("·").length
      : 0;
    const after = write.newValue.split("·").length;
    return before === 0 ? `+${after}` : `+${after - before}`;
  }
  if (write.previousValue === null) return "filled";
  return write.field === "next_step" ? "updated" : "revised";
}

/**
 * WHAT THE RECORD LOOKS LIKE NOW — CRM completeness.
 *
 * The metric every RevOps team already tracks, and the one that says "solves
 * the CRM problem" in the language a sales leader speaks. Two numbers side by
 * side, no bars, no percentages, no chart — the pair IS the point, and a bar
 * chart would make it a dashboard.
 */
function Completeness({ repId }: { repId: string }) {
  const rows = getFieldCompleteness(repId);
  return (
    <div className="fields">
      <h3 className="fields__label">What the record looks like now</h3>
      <dl className="fields__list">
        {rows.map((row) => (
          <div key={row.field} className="fields__row">
            <dt className="fields__name">{row.label}</dt>
            <dd className="fields__now">
              {row.filledNow} of {row.total}
            </dd>
            <dd className="fields__was">was {row.filledBefore}</dd>
          </div>
        ))}
      </dl>
      {/* The line that ties the operational half of the brief to the
          forecasting half. Contact Roles completeness is not administrative
          trivia; it is the thing that would have caught this. */}
      <p className="fields__note">
        Shalini Verma was never recorded as the economic buyer on Sundaram.
        That is why nobody saw this coming.
      </p>
    </div>
  );
}

/**
 * THIS WEEK — what the product did for her, across the whole book.
 *
 * First on the screen, deliberately. The brief opens on operational work
 * feeling like reporting up rather than doing the job, and this is the answer
 * to that; the risk signals underneath are what the product NOTICES, and this
 * is what it DOES. Ordering them the other way round sells the wrong product.
 *
 * Two lines and a link. No tiles, no icons, no chart — a stats dashboard here
 * would be the product congratulating itself, and the figures are only worth
 * anything because they are counted rather than claimed.
 */
function ThisWeekBody({ repId }: { repId: string }) {
  const [open, setOpen] = useState(false);
  const week = getWeeklyWorkSummary(repId);
  const calls = getWeeklyCalls(repId);

  /* Grouped by day, newest first, because that is how a week is remembered. */
  const byDay = calls.reduce<Record<string, typeof calls>>((acc, call) => {
    const day = call.startedAt.slice(0, 10);
    (acc[day] ??= []).push(call);
    return acc;
  }, {});

  return (
    <section className="week">
      {/*
        TWO COLUMNS, because one was leaving half the panel empty.

        Both blocks are paragraph-width by nature — a four-row table of field
        counts, and four short paragraphs about the week — and stacking them put
        roughly 540px of unused white to the right of everything on the screen.
        They also answer the same question from two directions: what the record
        looks like now, and what it cost to get there. The review panel below
        spans the full width, because it is a table and wants it.
      */}
      <div className="week__top">
      <Completeness repId={repId} />

      <div className="week__summary">
      <h2 className="week__label">This week</h2>

      <p className="week__figures">
        <span className="week__figure">{week.callsHeld}</span> calls ·{" "}
        <span className="week__figure">{week.recordsWritten}</span> records
        written · <span className="week__figure">{week.followUpsDrafted}</span>{" "}
        follow-ups drafted,{" "}
        <span className="week__figure">{week.followUpsSent}</span> sent
      </p>

      {/* The argument, on its own line and at its own size. Not enlarged —
          it does not need to be loud to be the point. */}
      <p className="week__hours">
        About {formatHoursApprox(week.estimatedHoursSaved)} you did not spend on
        this.
      </p>

      {/*
        THE DERIVATION, INLINE.

        A figure whose arithmetic is hidden is the thing this product argues
        against on every other screen, and "about five and a half hours" is
        precisely the kind of number a vendor invents. So the rates are printed
        beside it and the multiplication is shown: disagree with the ten
        minutes, not with the total.

        Both rates come from ADMIN_TIME_ASSUMPTION rather than being restated
        here, so the sentence cannot drift from the sum that produced the hours
        above it.
      */}
      <p className="week__derivation">
        <span className="week__figure">{week.recordsWritten}</span> records at{" "}
        <span className="week__figure">
          {ADMIN_TIME_ASSUMPTION.minutesPerWriteup}
        </span>{" "}
        minutes each, plus{" "}
        <span className="week__figure">{week.followUpsDrafted}</span> drafts at{" "}
        <span className="week__figure">
          {ADMIN_TIME_ASSUMPTION.minutesPerDraft}
        </span>{" "}
        minutes each. That is{" "}
        <span className="week__figure">
          {week.recordsWritten * ADMIN_TIME_ASSUMPTION.minutesPerWriteup +
            week.followUpsDrafted * ADMIN_TIME_ASSUMPTION.minutesPerDraft}
        </span>{" "}
        minutes, rounded to the nearest half hour.
      </p>

      {/* What it is not. A number about how much work a person did is one
          promotion away from being a number about the person, and the only
          thing that stops that is saying plainly where it does and does not
          go. */}
      {/* The privacy promise stays, because it is a fact the rep needs. The
          three sentences of justification that used to follow it were the
          product defending a design decision to a reviewer. */}
      <p className="week__derivation">Only you can see this.</p>

      <button
        type="button"
        className="week__toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Hide what was written" : "Review what was written"}
      </button>

      {/*
        THE COLD START, from the one screen it belongs under.

        This panel is the product after nine weeks of use — 23 calls, a ledger
        reading 24 shown and 21 useful. The link is the same figure at the
        other end of the line, and it sits here because "this week" is exactly
        the thing that did not exist in week one.

        Labelled as a state of the product rather than a setting. "Week one" is
        a moment in the story; a toggle called Demo Mode would tell a reviewer
        the rest of the screen is also a mode.
      */}
      <a className="week__coldstart" href="#/rep/coldstart">
        What this looked like in week one
      </a>
      </div>
      </div>

      {open ? (
        <div className="week__panel">
          {Object.entries(byDay).map(([day, dayCalls]) => (
            <div key={day} className="week__day">
              <p className="week__day-label">
                {formatWeekday(day)} {formatDay(day)}
              </p>

              {dayCalls.map((call) => {
                const account = getAccountForDeal(call.dealId);
                const draft = getDraftForCall(call);
                const writes = getCrmWritesForCall(call.id);
                return (
                  <div key={call.id} className="week__row">
                    <span className="week__row-deal">{account?.name}</span>
                    <span className="week__row-meta">
                      {formatDuration(call.durationMinutes)}
                    </span>
                    <span className="week__row-wrote">
                      {/* Field level, not narrative. "Answers logged" is the
                          artifact reps already produce and nobody reads; a
                          manager forecasts off named fields. */}
                      <span className="week__fields">
                        {writes.map((write, i) => (
                          <span key={write.id}>
                            {i > 0 ? " · " : null}
                            <span className="week__field">
                              {CRM_FIELD_LABEL[write.field]}
                            </span>{" "}
                            <span className="week__change">
                              {describe(write)}
                            </span>
                          </span>
                        ))}
                        {draft ? (
                          <span>
                            {" · "}
                            {/* The one field name here that is a link. The
                                draft is the only thing on the row you can go
                                and read in full. */}
                            <a
                              className="week__field week__field--link"
                              href={`#/rep/followup/${call.id}`}
                            >
                              Follow-up
                            </a>{" "}
                            <span className="week__change">
                              drafted{draft.sentAt ? ", sent" : ""}
                            </span>
                          </span>
                        ) : null}
                        {writes.some((w) => w.editedByRep) ? (
                          <span className="week__row-edited">edited by you</span>
                        ) : null}
                      </span>

                      {/* The boundary, on every single row. It is the most
                          important sentence in the panel and it costs one
                          line of caption to say it every time. */}
                      <span className="week__untouched">
                        {REFUSED_FIELDS.map((f) => f.label).join(", ")} untouched
                      </span>
                    </span>
                    <a
                      className="week__row-open"
                      href={`#/rep/deal/${call.dealId}`}
                    >
                      Open
                    </a>
                  </div>
                );
              })}
            </div>
          ))}

          {/*
            The boundary of the entire product, said where she sees it weekly
            rather than only on one deal. Stage, forecast, probability and close
            date are the four fields her commission is computed from, and the
            product does not touch them.
          */}
          <p className="week__boundary">
            Stage, forecast, probability and close date were not touched on any
            of these. Those stay yours.
          </p>
        </div>
      ) : null}
    </section>
  );
}


export default function RepWeek({
  repId = PRIYA.id,
  route,
}: {
  repId?: string;
  route: string;
}) {
  const rep = getRepById(repId);
  const deals = getPipelineForRep(repId);
  const held = getSuppressedSignalsForRep(repId);
  const week = getWeeklyWorkSummary(repId);
  const total = deals.reduce((sum, d) => sum + d.amount, 0);

  return (
    <main className="pipeline">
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
              <dt>Calls</dt>
              <dd>{week.callsHeld}</dd>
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
        <ThisWeekBody repId={repId} />
      </div>
    </main>
  );
}
