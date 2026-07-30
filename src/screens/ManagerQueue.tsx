import { useEffect, useState } from "react";
import { Button, EmptyState, Receipt } from "../components/primitives";
import { useApp } from "../state/AppState";
import {
  NOW,
  DANIEL,
  TEAM_FORECAST,
  getAccountForDeal,
  getDealById,
  getManagerQueue,
  getRepById,
  getSignalById,
  getTimeToAct,
  getForecastAtRisk,
} from "../data";
import type { Disclosure, QueueItem } from "../data";
import {
  formatRemaining,
  formatWindow,
  formatClock,
  formatDay,
  formatMoney,
  formatWeekday,
} from "../lib/format";

/**
 * Manager queue — desktop, 1440.
 *
 * 8:50am on Monday 23 February. Rohit's pipeline review starts at nine. He has
 * eight reps, around 150 deals, and seventy-five minutes — thirty seconds each.
 * Last quarter Sundaram got eleven of them, and he was not being lazy: the only
 * information he had was what Priya typed and what Priya said, and both said
 * the same thing, and both were wrong.
 *
 * So this is four decisions, not a dashboard. Deliberately absent: KPI tiles,
 * any chart or sparkline, a sortable deal table, health scores, risk
 * percentages, and colour-coded rows. Every one of those shows him more, and
 * more is what he already has too much of.
 *
 * The accent colour does not appear on this screen at all. Four rows with four
 * blue buttons would be the product ranking his morning for him past the point
 * where it knows anything — the queue is ordered, and then it stops.
 */

/**
 * ON ACCESS
 *
 * Rohit can open every recording, every thread, every field history. That is
 * what Gong, Chorus and Clari do, and a product in this category that withheld
 * evidence from a manager would be describing a world its buyer does not live
 * in — and would lose the argument the first time an admin pointed out they can
 * flip the permission themselves.
 *
 * So there is no locked receipt on this screen. Receipts here render exactly as
 * they do on the rep's side: verbatim, timestamp, speaker, and the expansion
 * into the surrounding conversation.
 *
 * What is retained is the other half of the same fact — the rep can see that he
 * opened it. Mutual visibility rather than a lock. It is the weaker guarantee
 * and the one that survives contact with the real permission model.
 */

/**
 * One line describing what the rep chose, derived rather than stored.
 *
 * It now conveys status and timing only. It used to also carry what Rohit
 * could and could not see, which is no longer a variable — he can see all of
 * it, on every row, under every option.
 */
function disclosureLine(
  disclosure: Disclosure,
  repName: string,
  now: string
): string {
  const first = repName.split(" ")[0];

  if (disclosure.choice === "rep_handling") {
    const countdown = disclosure.escalatesOn
      ? ` ${formatRemaining(now, disclosure.escalatesOn)}, then it moves to the top of your queue.`
      : "";
    /* Built from the rep's name rather than the stored string, so a fixture
       cannot render an id where a person should be. */
    return `${first} is working this.${countdown}`;
  }

  if (disclosure.choice === "escalated") {
    return disclosure.managerSees.startsWith("Escalated automatically")
      ? disclosure.managerSees
      : `${first} asked you in on ${formatDay(disclosure.chosenAt)}.`;
  }

  /* Neutral pronoun on purpose. Nothing in the fixtures establishes how any of
     these reps refer to themselves, and "The reason" reads as well as "His". */
  const reason = disclosure.dismissalNote ? " The reason is on the record." : "";
  return `${first} dismissed this on ${formatDay(disclosure.chosenAt)}.${reason}`;
}

/** "D Qureshi" — a rep column in a dense list is an initial and a surname. */
function shortName(name?: string): string {
  if (!name) return "";
  const parts = name.split(" ");
  return parts.length < 2 ? name : `${parts[0]![0]} ${parts.slice(1).join(" ")}`;
}

/** Status and any remaining time, in one line. */
function statusLine(signal: ReturnType<typeof getSignalById>) {
  const d = signal?.disclosure;
  if (!d) return "new";
  if (d.choice === "dismissed") return "dismissed · reason on file";
  if (d.choice === "escalated") return "escalated · in your queue";
  return d.escalatesOn
    ? `rep working it · ${formatRemaining(NOW, d.escalatesOn)}`
    : "rep working it";
}

function QueueRow({ item, index = 0 }: { item: QueueItem; index?: number }) {
  const [composing, setComposing] = useState<string | null>(null);
  /*
   * DEFERRING A ROW HAS TO OUTLIVE THE ROW BY ONE ANIMATION.
   *
   * "Not now" dispatched straight to the store, the filter dropped the item,
   * and five deals became four between two frames with nothing to say which
   * one had gone. An exit animation cannot run on an element React has
   * already unmounted, so the row marks itself as leaving, collapses, and
   * dispatches when it is done. The store is still the only thing that knows
   * the row is deferred — this just delays telling it by 200ms.
   *
   * IT IS A TIMER RATHER THAN `onAnimationEnd`, for two reasons and both of
   * them are correctness rather than taste. Under `prefers-reduced-motion` the
   * exit animation is `none`, so the event never fires and the row would sit
   * there having swallowed a click. And React's animation events bubble, so a
   * descendant finishing any animation during the leaving window would have
   * dismissed the row early. A timer that reads the same preference the
   * stylesheet reads cannot do either.
   */
  const [leaving, setLeaving] = useState(false);
  /* Opening the surrounding conversation IS opening the recording, so the
     expansion is what the visibility line keys off. */
  const [opened, setOpened] = useState(false);
  const { resolveSignal, dispatch } = useApp();

  useEffect(() => {
    if (!leaving) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(
      () => dispatch({ type: "dismissQueueRow", signalId: item.signalId }),
      still ? 0 : 200
    );
    return () => window.clearTimeout(id);
  }, [leaving, dispatch, item.signalId]);
  const seeded = getSignalById(item.signalId);
  const signal = seeded ? resolveSignal(seeded) : undefined;
  const deal = getDealById(item.dealId);
  const account = getAccountForDeal(item.dealId);
  if (!signal || !deal || !account) return null;

  const rep = getRepById(deal.ownerId);
  const repFirst = rep?.name.split(" ")[0] ?? "";
  const disclosure = signal.disclosure;
  const openedAt = disclosure?.openedByManagerAt ?? null;
  const escalatedByTime =
    disclosure?.managerSees.startsWith("Escalated automatically") ?? false;

  return (
    <article
      className="queue__row"
      data-leaving={leaving ? "true" : undefined}
      style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
    >
      {/* The rail. When the evidence existed — not when the row was built.
          Every screen in the product carries the same column in the same
          place, which is what makes the timestamp read as the product's
          organising fact rather than as metadata. */}
      <div className="queue__rail">
        <span className="queue__rail-day">{formatDay(signal.detectedAt)}</span>
        <span className="queue__rail-clock">{formatClock(signal.detectedAt)}</span>
      </div>

      <div className="queue__body">
        <div className="queue__row-head">
          <h2 className="queue__deal">{account.name}</h2>
          <span className="queue__owner">
            {rep?.name} ·{" "}
            <span className="queue__amount">{formatMoney(deal.amount)}</span>
          </span>
        </div>

        {disclosure ? (
          <p className="queue__disclosure">
            {(() => {
              const line = disclosureLine(disclosure, rep?.name ?? "", NOW);
              /* Split the countdown out so the elapsed-time part carries --time
                 and the rest stays neutral. Rule 2. */
              const m = line.match(
                /^(.*?)(\d+ (?:hours?|days?) remaining|Overdue)(.*)$/
              );
              if (!m) return line;
              return (
                <>
                  {m[1]}
                  <span className="queue__countdown">{m[2]}</span>
                  {m[3]}
                </>
              );
            })()}
          </p>
        ) : null}

        {/* Evidence on the left, the decision on the right. Each row used to
            be one prose column with the entire right half of the canvas
            empty; the split is what makes a queue of four decisions fill a
            desktop screen without anything being padded out to fill it. */}
        <div className="queue__split">
          <div className="queue__evidence">
            <p className="queue__happened">{item.whatHappened}</p>

            {/*
              The same receipt the rep sees. No locked variant, no partial
              state, no difference by option — Rohit has full access and the
              interface says so by simply showing him the evidence.
            */}
            <div className="queue__receipt">
              <Receipt evidence={signal.evidence} onExpand={setOpened} />
            </div>

            {/*
              The retained half of the old promise. Past tense when it has
              already happened, which is the state worth showing — a promise
              about future visibility is a claim, a recorded open is a fact.
              Not a warning. Caption weight, muted ink, no icon.
            */}
            {openedAt ? (
              <p className="queue__seen">
                You opened this on {formatDay(openedAt)}. {repFirst} can see that.
              </p>
            ) : opened ? (
              <p className="queue__seen">
                {repFirst} will see that you opened this.
              </p>
            ) : null}

            {disclosure?.dismissalNote ? (
              <blockquote className="queue__reason">
                {disclosure.dismissalNote}
                <span className="queue__reason-attribution">{rep?.name}</span>
              </blockquote>
            ) : null}

            {escalatedByTime ? (
              <p className="queue__escalated-note">
                {repFirst} had {formatWindow(signal.escalationWindowHours)} and
                the clock ran out.
              </p>
            ) : null}
          </div>

          <div className="queue__act">
            <p className="queue__intervention">
              <span className="queue__intervention-label">
                {/* Only when she chose to bring him in. If the clock forced it,
                    she asked for nothing and the product should not put words
                    in her mouth. */}
                {disclosure?.choice === "escalated" && !escalatedByTime
                  ? `${repFirst} has asked you to`
                  : "Worth doing"}
              </span>
              {item.recommendedIntervention}
            </p>

            <div className="queue__actions">
              {item.actions.map((action, index) => {
                const isDefer = index === item.actions.length - 1;
                /* The recommendation is visible in the button hierarchy, not
                   only in the prose above it. Three identical outlines told him
                   nothing. */
                const variant = isDefer
                  ? "ghost"
                  : index === 0
                    ? "primary"
                    : "secondary";
                return (
                  <Button
                    key={action}
                    variant={variant}
                    onClick={() =>
                      isDefer ? setLeaving(true) : setComposing(action)
                    }
                  >
                    {action}
                  </Button>
                );
              })}
            </div>

            {/* Same pattern as the drafted email on the deal view: shown in
                full, never sent from anywhere in this prototype. */}
            {composing ? (
              <div className="compose">
                <p className="compose__label">{composing}</p>
                <p className="compose__body">{item.recommendedIntervention}</p>
                <div className="compose__actions">
                  <Button
                    variant="secondary"
                    compact
                    onClick={() => setComposing(null)}
                  >
                    Close
                  </Button>
                  <span className="compose__note">
                    Nothing sends from this prototype.
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

/** The cap. Five, and the screen says why. */
const EXPANDED = 5;

/**
 * COMMIT AT RISK.
 *
 * The brief says managers need this for planning and forecasting. The queue
 * answered the operational half and left the forecasting half as a sentence in
 * the footer, which made the screen's most novel information its quietest.
 *
 * THE FIGURE IS THE LARGEST THING ON THE SCREEN, in the mono face, because it
 * is the one number Rohit cannot get anywhere else. Everything under it is
 * apparatus.
 *
 * THE BAR TAKES INK, NOT THE ACCENT, and that is a deliberate reading of the
 * rule rather than an oversight. The accent marks where you can act; this bar
 * is a diagnosis. Filling it with the one colour reserved for action would put
 * a severity colour on a forecast, which is the single thing this product
 * refuses hardest — a teal bar that grows as things get worse is a traffic
 * light with one bulb. Track is the hairline, fill is ink, and the proportion
 * carries itself.
 *
 * No legend, no axis, no gridline, no second series.
 */
function AtRisk({ queued }: { queued: number }) {
  const risk = getForecastAtRisk(DANIEL.id);
  const share = risk.totalCommit > 0 ? risk.atRisk / risk.totalCommit : 0;

  /* The reasons, counted. A deal can meet more than one test, so these sum to
     more than the deal count and the sentence says "reasons" rather than
     implying a partition. */
  const counts = risk.deals.reduce<Record<string, number>>((acc, row) => {
    for (const reason of row.reasons) {
      const key = reason.startsWith("quiet") ? "quiet" : reason;
      acc[key] = (acc[key] ?? 0) + 1;
    }
    return acc;
  }, {});

  /* The tests, as rows. They were a run-on sentence carrying three counts, and
     a deal can meet more than one — so "2 of them meet at least one test: 2
     with a signal nobody has decided about, 2 with nothing in the diary" read
     as an arithmetic error rather than as the overlap it is. Two rows against
     one stated total say the same thing and cannot be misread. */
  const tests: { label: string; count: number }[] = [
    { label: "A signal nobody has decided about", count: counts["undecided signal"] ?? 0 },
    { label: "Nothing in the diary", count: counts["nothing booked"] ?? 0 },
    {
      label: `Quiet for more than ${risk.silenceThresholdDays} days`,
      count: counts.quiet ?? 0,
    },
  ].filter((row) => row.count > 0);

  /* The book, as rows. Three money figures were buried mid-sentence in a
     paragraph a manager has to read twice to pull a number out of. */
  const book: { label: string; value: string; strong?: boolean }[] = [
    { label: "Carrying", value: formatMoney(TEAM_FORECAST.currentForecast) },
    { label: "Against quota", value: formatMoney(TEAM_FORECAST.quota) },
    {
      label: "Without this Commit",
      value: formatMoney(TEAM_FORECAST.currentForecast - risk.atRisk),
      strong: true,
    },
  ];

  return (
    <section className="atrisk">
      {/* The title heads the PANEL rather than the left column. Both columns
          then start level under it, which is the whole of why this block used
          to read as two unrelated stacks: the right-hand paragraph was placed
          on a grid row and bottom-aligned against the figure, so it began at a
          height nothing else on the panel shared. */}
      <h2 className="t-section atrisk__title">Commit at risk</h2>

      <div className="atrisk__diagnosis">
        <p className="atrisk__figure">{formatMoney(risk.atRisk)}</p>

        <div className="atrisk__bar" role="presentation">
          <div
            className="atrisk__fill"
            style={{ width: `${(share * 100).toFixed(1)}%` }}
          />
        </div>

        <p className="atrisk__basis">
          of <span className="t-mono">{formatMoney(risk.totalCommit)}</span> in
          Commit across <span className="t-mono">{risk.commitDealCount}</span>{" "}
          deals
        </p>

        <p className="atrisk__tests-label">
          <span className="t-mono">{risk.deals.length}</span> of them meet at
          least one test
        </p>

        <dl className="atrisk__rows">
          {tests.map((row) => (
            <div key={row.label} className="atrisk__row">
              <dt className="atrisk__row-label">{row.label}</dt>
              <dd className="atrisk__row-value">{row.count}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="atrisk__meaning">
        {/* The manager's voice, tying it to the meeting he is ten minutes away
            from. Without this the panel is a statistic; with it, it is the
            agenda. This is the one thing here that earns being prose. */}
        <p className="atrisk__line">
          That is the number your nine o'clock is about.{" "}
          <span className="t-mono">{queued}</span> of these are below with a
          decision attached. The rest are on the board and nobody has said
          anything is wrong with them.
        </p>

        {/*
          THE CARRYING FIGURES, moved off the footer and out of the paragraph.

          They used to sit at the bottom of the screen under the queue, which
          made the forecasting half of the brief the quietest thing on the
          manager's screen. Then they sat mid-sentence, which made a reader
          hunt three money figures out of forty words of prose.

          The subtraction is legitimate even though the two numbers come from
          different places: `currentForecast` is an authored team figure
          covering reps this prototype does not model deal by deal, but every
          deal in `risk.atRisk` IS inside Rohit's book, so removing it from the
          total is arithmetic rather than a category error.
        */}
        <dl className="atrisk__rows atrisk__rows--book">
          {book.map((row) => (
            <div key={row.label} className="atrisk__row">
              <dt className="atrisk__row-label">{row.label}</dt>
              <dd
                className={`atrisk__row-value${
                  row.strong ? " atrisk__row-value--strong" : ""
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="atrisk__whole">
          You find that out in the last fortnight of the quarter, when there is
          nothing left to replace it with.
        </p>
      </div>
    </section>
  );
}

export default function ManagerQueue() {
  const { state, resolveSignal } = useApp();
  const [openRow, setOpenRow] = useState<string | null>(null);

  /*
   * ORDERED AND CAPPED.
   *
   * Four expanded cards works; forty does not, and Rohit with eight reps will
   * have more than four flagged in a bad week. But the answer is not a queue
   * that holds forty — that is a dashboard with extra steps and he is back to
   * thirty seconds a deal. The answer is that the cap is deliberate and stated.
   *
   * Same ordering key as the rep pipeline: how little time is left to act.
   */
  const all = getManagerQueue(DANIEL.id)
    .filter((item) => !state.queueDismissed[item.signalId])
    .sort((a, b) => {
      const da = getDealById(a.dealId);
      const db = getDealById(b.dealId);
      if (!da || !db) return 0;
      return getTimeToAct(da) - getTimeToAct(db);
    });

  const queue = all.slice(0, EXPANDED);
  const overflow = all.slice(EXPANDED);

  return (
    <main className="queue">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">{queue.length} deals need you</h1>
          <span className="band__meta">
            {formatWeekday(NOW)} {formatDay(NOW)} · review at 9:00
          </span>
          {/* The cap needs a stated basis. Without this line it looks like a
              limitation; with it, it is a decision. */}
          {/* The cap needs its reason on its face. "Five" without the clause
              reads as all that fired; with it, the number is a decision about
              how long ten minutes is. The overflow row underneath already
              implies this — the clause makes it something a reviewer cannot
              miss. */}
          <p className="band__sub">
            Ordered by how little time is left to act.
          </p>
        </div>
      </header>

      {/* Before the rows, because it is the reason the rows matter. The
          carrying-against-target line sits inside it now rather than in the
          footer, where it read as a caption on a screen it was the context
          for. */}
      <AtRisk queued={queue.length} />

      {queue.length === 0 ? (
        <EmptyState title="Nothing needs you this week.">
          Every deal on the team was checked this morning. None of them have
          moved in a way worth your ten minutes.
        </EmptyState>
      ) : (
        queue.map((item, index) => (
          <QueueRow key={item.signalId} item={item} index={index} />
        ))
      )}

      {overflow.length > 0 ? (
        <section className="rest">
          <h2 className="rest__label">
            {overflow.length} more flagged
            <span className="rest__note">none urgent this week</span>
          </h2>

          {/* One line each, expandable in place. Navigating away to read a
              status is how a triage list becomes a filing cabinet. */}
          {overflow.map((item) => {
            const deal = getDealById(item.dealId);
            const account = getAccountForDeal(item.dealId);
            /* Resolved, not seeded — the disclosure lives in app state, and the
               seeded record still says "new". */
            const seededRow = getSignalById(item.signalId);
            const seeded = seededRow ? resolveSignal(seededRow) : undefined;
            const rep = deal ? getRepById(deal.ownerId) : undefined;
            if (!deal || !account || !seeded) return null;
            const open = openRow === item.signalId;

            return (
              <div key={item.signalId}>
                <button
                  type="button"
                  className="rest__row"
                  aria-expanded={open}
                  onClick={() => setOpenRow(open ? null : item.signalId)}
                >
                  <span className="rest__deal">{account.name}</span>
                  <span className="rest__rep">{shortName(rep?.name)}</span>
                  <span className="rest__amount">
                    {formatMoney(deal.amount)}
                  </span>
                  <span className="rest__status">{statusLine(seeded)}</span>
                </button>

                {open ? <QueueRow item={item} /> : null}
              </div>
            );
          })}
        </section>
      ) : null}

    </main>
  );
}
