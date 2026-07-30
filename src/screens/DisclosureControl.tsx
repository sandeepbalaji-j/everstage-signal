import { useState } from "react";
import { useApp } from "../state/AppState";
import type { ReactNode } from "react";
import { Button } from "../components/primitives";
import {
  DISMISSAL_REASONS,
  getAccountForDeal,
  getCommissionImpact,
  getContactsForDeal,
  getDealById,
  getManagerQueue,
  getRepById,
  getSignalById,
  getEscalatesAt,
  DANIEL,
} from "../data";
import type { DisclosureChoice, DismissalReason } from "../data";
import {
  formatDay,
  formatMoment,
  formatMoney,
  formatPercent,
  formatRemaining,
  formatWindow,
} from "../lib/format";

/**
 * Disclosure control — desktop, 1440.
 *
 * WHY THIS SCREEN EXISTS
 *
 * Today, "flag a risk" and "lower my forecast" are the same action. That is the
 * whole reason Priya said nothing on 20 February. Telling the truth would have
 * cost her a Commit, put Sundaram on the at-risk list with a 45-minute review
 * and a weekly check-in, changed her relationship with Ravi by putting Rohit
 * on her calls, and — because Everstage's Crystal already shows reps a live
 * pipeline-based payout — moved a number she can see, in rupees, today.
 *
 * She was not withholding information because updating the CRM is hard. She was
 * withholding it because updating the CRM is expensive to her.
 *
 * This screen decouples the two. Priya controls the FORM and the TIMING of
 * escalation. She does not control WHETHER the signal exists. That distinction
 * has to be legible in the UI, not merely true in the logic — which is why the
 * subtitle is at body size on the page and why Option A shows her Rohit's
 * actual screen.
 *
 * There is deliberately no fourth option. "Keep this to myself" would be the
 * one users asked for and the one that makes the product a lie.
 */

/** Shared with every other screen. See src/data/manager.ts. */
import { NOW } from "../data";

/*
 * Option A's window is no longer a constant. It is a function of the signal —
 * see ESCALATION_WINDOW_HOURS — and it runs from the moment the evidence
 * existed, not from the moment she gets round to deciding. She can shorten it
 * by escalating now. She cannot push it out by waiting.
 */

/** Option B holds the forecast for a fortnight while she works it. */
const FORECAST_HELD_UNTIL = "2026-03-06";

/** The attainment bar runs to 120%, so 100% sits inside the track. */
const SCALE_MAX = 1.2;

/* ----------------------------------------------------------------------------
   THE COMMISSION CURVE

   Payout as a function of attainment. Piecewise linear, and the kink at 100% is
   the entire reason it is on the screen: the attainment bar above says where she
   is, and this says what the ground under her is shaped like. Losing Sundaram is
   not a subtraction, it is a change of slope.

   Every number is read off `getCommissionImpact` — quota, both rates, the
   threshold, both attainments and both payouts. Nothing here restates a rate,
   so the curve cannot drift from the figures printed six inches above it.

   Deliberately absent: gridlines, a legend, axis titles, any fill under the
   curve, a gradient, a tooltip. It is static context under a live bar. Both
   markers render on load and neither moves when an option is selected, which is
   the same rule the bar follows and for the same reason — the whole argument is
   that this number does not respond to what she chooses.

   No hover layer, against the usual default for an interactive chart: both
   points are directly labelled, so a tooltip would gate nothing, and motion in
   this system either explains a state change or does not exist.
   -------------------------------------------------------------------------- */

/** Plot geometry. Fixed viewBox, scaled to the panel by CSS. */
const C = {
  /* Narrower than it looks. The panel renders ~360px wide, so the viewBox is
     sized so the plot lands at roughly 140px tall on screen rather than 140
     viewBox units, which would have scaled down to 119. */
  w: 400,
  /** Head-room for the marker label that sits above the curve. */
  top: 44,
  plotH: 155,
  /** Room for the x tick labels, so the axis band is inside the box. */
  axis: 20,
  left: 4,
  right: 4,
  /** Gutter for the y-axis labels. */
  axisW: 46,
  /** The x domain runs past the accelerator so the second slope has room. */
  maxAttainment: 1.3,
};

/**
 * The hover readout.
 *
 * A line chart that cannot be interrogated is a picture. This is the
 * conventional affordance and it costs nothing the design cares about: a
 * hairline crosshair, the attainment under the pointer, and the payout there.
 * Both markers stay directly labelled, so the tooltip enhances and never gates
 * — every value on this chart is readable without touching it.
 */
function CommissionCurve({
  quota,
  baseRate,
  acceleratedRate,
  threshold,
  nowAttainment,
  nowPayout,
  slipAttainment,
  slipPayout,
  dealName,
}: {
  dealName: string;
  quota: number;
  baseRate: number;
  acceleratedRate: number;
  threshold: number;
  nowAttainment: number;
  nowPayout: number;
  slipAttainment: number;
  slipPayout: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const height = C.top + C.plotH + C.axis;
  const innerW = C.w - C.left - C.axisW - C.right;
  const bottom = C.top + C.plotH;

  const payoutAt = (a: number) =>
    a <= threshold
      ? a * quota * baseRate
      : threshold * quota * baseRate +
        (a - threshold) * quota * acceleratedRate;

  const maxPayout = payoutAt(C.maxAttainment);

  const x = (a: number) => C.left + C.axisW + (a / C.maxAttainment) * innerW;
  const y = (p: number) => bottom - (p / maxPayout) * C.plotH;

  const kinkX = x(threshold);
  const kinkY = y(payoutAt(threshold));
  const nowX = x(nowAttainment);
  const nowY = y(nowPayout);
  const slipX = x(slipAttainment);
  const slipY = y(slipPayout);

  const pct = (a: number) => `${Math.round(a * 100)}%`;
  const money = (p: number) => formatMoney(Math.round(p));
  /* "₹26L" — axis ticks are read at a glance, not reconciled. */
  const short = (p: number) => `₹${Math.round(p / 1_00_000)}L`;

  /*
   * A deal outside Commit is not in the forecast, so losing it changes nothing
   * and both markers resolve to the same point. Drawing them anyway would stack
   * two labels on one coordinate and invent a fall that does not exist. When
   * there is no gap, there is one marker.
   */
  const hasFall = Math.round(nowPayout) !== Math.round(slipPayout);

  return (
    <svg
      className="curve"
      viewBox={`0 0 ${C.w} ${height}`}
      role="img"
      aria-labelledby="curve-title"
      preserveAspectRatio="xMidYMid meet"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        const localX = ((e.clientX - box.left) / box.width) * C.w;
        const a =
          ((localX - C.left - C.axisW) / innerW) * C.maxAttainment;
        setHover(a >= 0 && a <= C.maxAttainment ? a : null);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <title id="curve-title">
        {`Commission curve. ${Math.round(baseRate * 100)}% of every rupee up to `}
        {`${formatMoney(quota)}, ${Math.round(acceleratedRate * 100)}% above it. `}
        {`At ${pct(nowAttainment)} attainment the payout is ${money(nowPayout)}; `}
        {`without this deal, at ${pct(slipAttainment)}, it is ${money(slipPayout)}.`}
      </title>

      {/* The baseline. An axis rule, not a gridline — solid hairline, one shade
          off the surface, so zero is legible without drawing a grid. */}
      <line
        className="curve__axis"
        x1={C.left + C.axisW}
        y1={bottom}
        x2={C.w - C.right}
        y2={bottom}
      />

      {/*
        A labelled y axis with hairline gridlines.
        Unlabelled ticks meant a reader could see the shape and not read a
        value off it, which is a chart asking to be taken on trust. The
        gridlines are one shade off the sheet and never dashed — dashing reads
        as a threshold when it is only a rule.
      */}
      {[0, 0.5, 1].map((f) => (
        <g key={f}>
          <line
            className="curve__grid"
            x1={C.left + C.axisW}
            y1={bottom - f * C.plotH}
            x2={C.w - C.right}
            y2={bottom - f * C.plotH}
          />
          <text
            className="curve__tick curve__tick--y"
            x={C.left + C.axisW - 6}
            y={bottom - f * C.plotH + 4}
            textAnchor="end"
          >
            {short(f * maxPayout)}
          </text>
        </g>
      ))}

      {/*
        The threshold. A 1.5x slope change is a genuinely gentle angle, and
        exaggerating it by cropping an axis would be the dishonest fix — so the
        kink is marked rather than inflated. Same device as the attainment bar
        directly above, which is the point: both say "this is where the ground
        changes", in the same place, the same way.
      */}
      <line
        className="curve__threshold"
        x1={kinkX}
        y1={kinkY}
        x2={kinkX}
        y2={bottom}
      />

      {/* Stroke one: base rate, below the accelerator. Subordinate ink. */}
      <polyline
        className="curve__base"
        points={`${x(0)},${y(0)} ${kinkX},${kinkY}`}
      />
      {/* Stroke two: accelerated. Full ink, because the kink is the point. */}
      <polyline
        className="curve__accel"
        points={`${kinkX},${kinkY} ${x(C.maxAttainment)},${y(maxPayout)}`}
      />

      {/*
        The fall, tying the two markers together. It traces the curve THROUGH
        the kink rather than cutting straight across it: the chord between these
        two points passes within about a pixel of the curve at this scale, so a
        straight line would render as a fuzzy doubled stroke rather than as a
        connection. Following the path says the same thing and says it cleanly —
        this is the stretch she slides back down.
      */}
      {hasFall ? (
        <polyline
          className="curve__fall"
          points={`${slipX},${slipY} ${kinkX},${kinkY} ${nowX},${nowY}`}
        />
      ) : null}

      {/* Hollow: the state she is not in. */}
      {hasFall ? (
        <circle className="curve__dot curve__dot--slip" cx={slipX} cy={slipY} r={4} />
      ) : null}
      {/* Filled: where she stands. The surface ring separates it from the
          stroke it sits on. */}
      <circle className="curve__dot curve__dot--now" cx={nowX} cy={nowY} r={4} />

      {/* Labels sit in the two empty regions the curve leaves — above it on the
          left, below it on the right — with the figures nearest their dot. */}
      {hasFall ? (
        <>
          <text
            className="curve__figure"
            x={slipX - 10}
            y={slipY - 14}
            textAnchor="end"
          >
            {pct(slipAttainment)} · {money(slipPayout)}
          </text>
          <text
            className="curve__name"
            x={slipX - 10}
            y={slipY - 28}
            textAnchor="end"
          >
            Without {dealName}
          </text>
        </>
      ) : null}

      {/*
        THE "YOU NOW" LABEL, AND WHY IT SITS WHERE IT DOES.

        It used to be one line at `nowY + 22`, right-anchored on the plot edge.
        The figure is about 112 user units wide, so its left end reached back
        past the threshold at x=316 and into the base stroke — the vertical
        threshold rule ran straight through "104%" and the base and fall
        strokes crossed the digits. A number with a line through it reads as a
        number that has been struck out, on the one screen whose whole argument
        is that this figure does not move.

        So it is two lines now, and each is placed against what is actually
        drawn there rather than against the dot. The name is short enough to
        stay entirely right of the threshold. The figure is not, so it drops
        below the base stroke and takes a knockout in the panel's own paper —
        the standard way a chart label survives a gridline, and the reason the
        width can be computed rather than measured is that this face is mono
        with tabular numerals, so every glyph is the same 0.6em advance.
      */}
      <text
        className="curve__name"
        x={C.w - C.right}
        y={nowY + 22}
        textAnchor="end"
      >
        You now
      </text>
      {(() => {
        const label = `${pct(nowAttainment)} · ${money(nowPayout)}`;
        const width = label.length * 6.6;
        return (
          <>
            <rect
              className="curve__knockout"
              x={C.w - C.right - width - 3}
              y={nowY + 38 - 11}
              width={width + 6}
              height={15}
            />
            <text
              className="curve__figure"
              x={C.w - C.right}
              y={nowY + 38}
              textAnchor="end"
            >
              {label}
            </text>
          </>
        );
      })()}

      <text
        className="curve__tick"
        x={C.left + C.axisW}
        y={height - 6}
        textAnchor="start"
      >
        0%
      </text>
      <text className="curve__tick" x={kinkX} y={height - 6} textAnchor="middle">
        {pct(threshold)}
      </text>

      {hover !== null ? (
        <g className="curve__hover">
          <line
            className="curve__crosshair"
            x1={x(hover)}
            y1={C.top}
            x2={x(hover)}
            y2={bottom}
          />
          <circle className="curve__hover-dot" cx={x(hover)} cy={y(payoutAt(hover))} r={3} />
          <text
            className="curve__readout"
            x={x(hover) + (hover > C.maxAttainment * 0.6 ? -8 : 8)}
            y={C.top + 12}
            textAnchor={hover > C.maxAttainment * 0.6 ? "end" : "start"}
          >
            {pct(hover)} · {money(payoutAt(hover))}
          </text>
        </g>
      ) : null}
      <text
        className="curve__tick"
        x={C.w - C.right}
        y={height - 6}
        textAnchor="end"
      >
        {pct(C.maxAttainment)}
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   THE ESCALATION CLOCK

   Now that windows vary by signal type, the timing is worth showing rather
   than stating. "2 days remaining" is a number; a 120-hour window sitting
   inside a 25-day close is a picture of how little room there is, and the two
   spans against each other say it in a way the sentence cannot.

   THE ESCALATION MARKER IS THE ONE MARKER IN THE PRODUCT ALLOWED TO MOVE. The
   attainment bar above it receives an impulse and then refuses to shift,
   because her forecast genuinely does not change with her choice. The timing
   genuinely does. A screen where nothing ever moves teaches people nothing
   moves; the point is that exactly one thing does, and it is the honest one.
   -------------------------------------------------------------------------- */

function EscalationClock({
  now,
  escalatesAt,
  closeDate,
  choice,
}: {
  now: string;
  escalatesAt: string;
  closeDate: string;
  choice: DisclosureChoice;
}) {
  const start = new Date(now).getTime();
  const end = new Date(closeDate).getTime();
  const at = new Date(escalatesAt).getTime();

  /* Clamped, because a window that has already run out would otherwise render
     off the left end of the track. */
  const fraction = Math.min(Math.max((at - start) / (end - start), 0), 1);

  /* Asking him in now IS the escalation, so the marker goes to today. */
  const escalated = choice === "escalated";
  const dismissed = choice === "dismissed";
  const position = escalated ? 0 : fraction * 100;

  return (
    <div className="clock" aria-hidden="true">
      <div className="clock__track">
        <div
          className="clock__span"
          style={{ width: `${dismissed ? 0 : position}%` }}
        />
        <span className="clock__edge clock__edge--today" />
        <span className="clock__edge clock__edge--close" />
        <span
          className={`clock__mark${dismissed ? " clock__mark--gone" : ""}`}
          style={{ left: `${position}%` }}
        />
      </div>

      <div className="clock__labels">
        <span className="clock__label">today · {formatDay(now)}</span>
        <span className="clock__label clock__label--end">
          close date · {formatDay(closeDate)}
        </span>
      </div>

      <p
        className={`clock__caption${dismissed ? " clock__caption--gone" : ""}`}
        style={{ left: `${position}%` }}
      >
        {dismissed
          ? "closes, no escalation"
          : escalated
            ? "escalates today"
            : `escalates ${formatMoment(escalatesAt)}`}
      </p>
    </div>
  );
}

function Consequence({
  children,
  meta,
  index = 0,
}: {
  children: ReactNode;
  meta?: string;
  index?: number;
}) {
  return (
    <p className="consequence" style={{ "--i": index } as React.CSSProperties}>
      <span className="consequence__mark" aria-hidden="true" />
      <span>
        {children}
        {meta ? <span className="consequence__meta">{meta}</span> : null}
      </span>
    </p>
  );
}

export default function DisclosureControl({
  signalId,
  onConfirm,
}: {
  signalId: string;
  onConfirm?: (dealId: string) => void;
}) {
  const { dispatch } = useApp();
  const [choice, setChoice] = useState<DisclosureChoice>("rep_handling");
  /*
   * Bumped on every selection so the bar can replay its impulse. The bar then
   * holds: nothing about the figure changes, which is the entire point.
   */
  const [impulse, setImpulse] = useState(0);
  const pick = (next: DisclosureChoice) => {
    setChoice(next);
    setImpulse((n) => n + 1);
  };
  const [reason, setReason] = useState<DismissalReason | null>(null);
  const [note, setNote] = useState("");

  const signal = getSignalById(signalId);
  const deal = signal ? getDealById(signal.dealId) : undefined;
  const account = signal ? getAccountForDeal(signal.dealId) : undefined;
  const rep = deal ? getRepById(deal.ownerId) : undefined;
  const crystal =
    deal && rep ? getCommissionImpact(rep.id, deal.id) : undefined;
  const intervention = getManagerQueue(DANIEL.id).find(
    (item) => item.dealId === deal?.id
  );
  const buyer = deal
    ? getContactsForDeal(deal.id).find((c) => c.role === "economic_buyer")
    : undefined;

  if (!account || !deal || !signal || !crystal || !rep) return null;

  const escalatesAt = getEscalatesAt(signal);
  const windowLabel = formatWindow(signal.escalationWindowHours);
  const managerFirst = DANIEL.name.split(" ")[0];
  const repFirst = rep.name.split(" ")[0];
  const buyerFirst = buyer?.name.split(" ")[0] ?? "";
  const withMeridian = crystal.attainmentWithDeal;
  const withoutMeridian = crystal.attainmentWithoutDeal;

  return (
    <main className="disclose">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">{account.name}</h1>
          <p className="band__lede">
            You choose how this travels. It travels either way.
          </p>
        </div>
      </header>

      <div className="disclose__columns">
        <div>
          <EscalationClock
            now={NOW}
            escalatesAt={escalatesAt}
            closeDate={deal.closeDate}
            choice={choice}
          />

          <div className="options">
            {/* ------------------------------------------------- Option A */}
            <div className="option">
              <label className="option__head">
                <input
                className="option__input"
                type="radio"
                name="disclosure"
                value="rep_handling"
                checked={choice === "rep_handling"}
                onChange={() => pick("rep_handling")}
              />
                <span className="option__title">I've got this</span>
                <span className="option__sub">
                You work it. {managerFirst} sees the signal and that you are on
                it.
                </span>
              </label>

              <div className="option__reveal">
                <div>
                  <div className="option__consequences">
                    <Consequence index={0}>
                      Your forecast category stays Commit.
                    </Consequence>
                    <Consequence index={1}>
                      {managerFirst} sees the finding and the evidence, marked
                      as yours to work.
                    </Consequence>
                    <Consequence index={2}
                      meta={`Resolves ${formatMoment(escalatesAt)} · ${formatRemaining(
                        NOW,
                        escalatesAt
                      )}`}
                    >
                      You have {windowLabel}, counted from the call, not from
                      now.
                    </Consequence>
                    <Consequence index={3}>
                      Then it moves to the top of his queue on its own.
                    </Consequence>
                  </div>

                  {/*
                    Showing her his screen is still the trust mechanism, and it
                    still matters — it is just previewing a different promise.
                    It used to prove what he could not see; it now proves how
                    the row is FRAMED and how long she has. Both are claims
                    about someone else's screen, and a claim about someone
                    else's screen is worth nothing unless it is checkable.
                  */}
                  <div className="preview">
                    <p className="preview__label">
                      What {managerFirst} sees under this option
                    </p>
                    <div className="preview__row">
                      <span className="preview__deal">{account.name}</span>
                      <span className="preview__meta">
                        {rep.name} ·{" "}
                        <span className="preview__figure">
                          {formatMoney(deal.amount)}
                        </span>
                      </span>
                    </div>
                    <p className="preview__status">
                      {repFirst} is working this.{" "}
                      <span className="preview__countdown">
                        {formatRemaining(NOW, escalatesAt)}
                      </span>
                      , then it moves to the top of your queue.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------- Option B */}
            <div className="option">
              <label className="option__head">
                <input
                className="option__input"
                type="radio"
                name="disclosure"
                value="escalated"
                checked={choice === "escalated"}
                onChange={() => pick("escalated")}
              />
                <span className="option__title">
                  Get {managerFirst} in front of {buyerFirst}
                </span>
                <span className="option__sub">
                A VP-to-VP conversation is a thing he can do and you cannot. This
                is how you ask for it.
                </span>
              </label>

              <div className="option__reveal">
                <div>
                  <div className="option__consequences">
                    <Consequence index={0}>
                      It goes to the top of his queue now, not in seven days.
                    </Consequence>
                    <Consequence index={1}>
                      He gets the recommended intervention, pre-written.
                    </Consequence>
                    <Consequence index={2}
                      meta={`Held until ${formatDay(FORECAST_HELD_UNTIL)}`}
                    >
                      Your forecast is held at Commit for fourteen days while
                      you work it, and it stays there even if the deal moves.
                    </Consequence>
                    <Consequence index={3}>
                      Framed as you asking for a VP-to-VP conversation, not as a
                      problem being reported.
                    </Consequence>
                  </div>

                  {intervention ? (
                    <div className="preview">
                      <p className="preview__label">What he is asked to do</p>
                      <p className="preview__row">
                        {intervention.recommendedIntervention}
                      </p>
                    </div>
                  ) : null}

                  {/*
                    The entire product thesis in one sentence. It gets its weight
                    from space and size — no colour, no badge, no border. It no
                    longer repeats the forecast bullet above it; it says the
                    thing the bullet cannot, which is why the hold exists.
                  */}
                  <p className="consequence--load-bearing">
                    Asking for help does not cost you your number.
                  </p>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------- Option C */}
            <div className="option">
              <label className="option__head">
                <input
                className="option__input"
                type="radio"
                name="disclosure"
                value="dismissed"
                checked={choice === "dismissed"}
                onChange={() => pick("dismissed")}
              />
                <span className="option__title">This isn't a risk</span>
                <span className="option__sub">
                Tell us why. It closes the signal and changes what we surface on
                this account.
                </span>
              </label>

              <div className="option__reveal">
                <div>
                  <div className="option__consequences">
                    <Consequence index={0}>
                      The signal closes and your reason goes on the record.
                    </Consequence>
                    <Consequence index={1}>
                      {managerFirst} sees the dismissal and the reason.
                    </Consequence>
                    <Consequence index={2}>
                      Detection narrows on this contact, on this deal.
                    </Consequence>
                  </div>

                  <div className="reasons">
                    {DISMISSAL_REASONS.map((preset) => (
                      <label key={preset.value} className="reason">
                        <input
                          type="radio"
                          name="dismissal-reason"
                          checked={reason === preset.value}
                          onChange={() => setReason(preset.value)}
                        />
                        <span>{preset.label}</span>
                      </label>
                    ))}
                    <textarea
                      className="reason-note"
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Anything else worth knowing. Optional, but it is the part that actually teaches us something."
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="disclose__confirm">
            <Button
              variant="primary"
              disabled={choice === "dismissed" && reason === null}
              onClick={() => {
                /* This is the moment the prototype stops being a slideshow.
                   What she picks here is what Rohit sees on his Monday. */
                dispatch({
                  type: "disclose",
                  signalId: signal.id,
                  disclosure: {
                    choice,
                    chosenAt: NOW,
                    chosenById: rep.id,
                    escalatesOn: choice === "rep_handling" ? escalatesAt : null,
                    forecastHeldUntil:
                      choice === "escalated" ? FORECAST_HELD_UNTIL : null,
                    openedByManagerAt: null,
                    managerSees:
                      choice === "rep_handling"
                        ? `${rep.name.split(" ")[0]} is working this.`
                        : choice === "escalated"
                          ? `${rep.name.split(" ")[0]} asked you in.`
                          : `${rep.name.split(" ")[0]} dismissed this.`,
                    dismissalReason: choice === "dismissed" ? reason : null,
                    dismissalNote: choice === "dismissed" ? note : null,
                  },
                });
                onConfirm?.(deal.id);
              }}
            >
              Confirm
            </Button>
            <p className="disclose__confirm-note">
              {choice === "dismissed" && reason === null
                ? "Pick a reason first."
                : "You can change this until it escalates."}
            </p>
          </div>
        </div>

        {/* ------------------------------------------------ Crystal panel */}
        <aside className="disclose__right">
          <h2 className="crystal__title">What this quarter is worth to you</h2>
          <p className="crystal__lede">
            Live from your pipeline, the same figures Crystal shows you.
          </p>

          <div className="crystal__figure">{formatPercent(withMeridian)}</div>
          <p className="crystal__caption">
            Projected attainment against {formatMoney(crystal.quota)}
          </p>

          <div className="attainment" key={impulse} data-impulse={impulse > 0}>
            <div
              className="attainment__fill"
              style={{ width: `${(withMeridian / SCALE_MAX) * 100}%` }}
            />
            <div
              className="attainment__threshold"
              style={{ left: `${(crystal.acceleratorThreshold / SCALE_MAX) * 100}%` }}
            >
              <span className="attainment__threshold-label">
                {formatPercent(crystal.acceleratorThreshold)} accelerator
              </span>
            </div>
          </div>
          <div className="attainment__scale">
            <span>0%</span>
            <span>{formatPercent(SCALE_MAX)}</span>
          </div>

          {/* The bar says where she is. The curve says what the ground is
              shaped like. The bar animates on selection and then refuses to
              move; the curve never moves at all. */}
          <CommissionCurve
            quota={crystal.quota}
            baseRate={crystal.baseRate}
            acceleratedRate={crystal.acceleratedRate}
            threshold={crystal.acceleratorThreshold}
            nowAttainment={withMeridian}
            nowPayout={crystal.payoutWithDeal}
            slipAttainment={withoutMeridian}
            slipPayout={crystal.payoutWithoutDeal}
            dealName={account.name}
          />
          {crystal.payoutDelta > 0 ? (
            <p className="curve__note">
              Losing {account.name} does not only cost you {account.name}. It
              drops you below the accelerator, where every remaining rupee
              earns less.
            </p>
          ) : (
            <p className="curve__note">
              {account.name} is not in your Commit, so losing it does not move
              this curve. The deal is still worth working; it is just not what
              your number is standing on.
            </p>
          )}

          <div className="crystal__block">
            <div className="crystal__figure">
              {formatMoney(crystal.payoutWithDeal)}
            </div>
            <p className="crystal__caption">Projected payout</p>
            <p
              key={impulse}
              className={`crystal__note${impulse > 0 ? " crystal__note--resolve" : ""}`}
            >
              This number is the same under all three options above. Flagging a
              risk does not change your forecast.
            </p>
          </div>

          <div className="crystal__block">
            <p className="crystal__note crystal__note--quiet">
              If Sundaram slips you land at {formatPercent(withoutMeridian)} and{" "}
              {formatMoney(crystal.payoutWithoutDeal)}, below the accelerator.
              That is what losing the deal costs. Saying so today costs nothing.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
